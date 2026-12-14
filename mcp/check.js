// Deterministic checks on an upgraded prompt: the parts of SKILL.md step 8
// that code can judge better than the model judging itself.
// No Node imports here: scripts/build.js inlines this file into web/index.html.

// Either/or left inside the prompt for the user to resolve before pasting it.
// Not here: "you choose", "ask me", "ask the user". Inside a prompt the "you" is the
// target tool, so those hand a decision to the tool or tell an agent when to come back,
// which SKILL.md step 4 asks for ("找不到再问我"). They leave nothing for the user to fill.
export const BRANCH_PATTERNS = [
  /二选一|三选一|任选其一/,
  /【请你定|【请选/,
  /【[^】\n]*[A-C][.．、][^】\n]*[B-C][.．、][^】\n]*】/,
  /\[[^\]\n]*\b(?:or|OR)\b[^\]\n]*\]/,
  /\b\d{1,2}:\d{1,2}\s*(?:or|或者?)\s*\d{1,2}:\d{1,2}\b/,
];

// Words that state no decision (SKILL.md step 7).
export const FILLER = [
  'masterpiece', 'best quality', 'award-winning', 'award winning', 'stunning', 'ultra-detailed', 'ultra detailed',
  'trending on artstation', 'hyper-realistic', 'hyperrealistic', '8k', '4k uhd',
  '高质量', '完美', '杰作', '超高清', '大师级',
];

// Distinct fill-in slots: 【…】, [UPPERCASE: …], or brackets that ask the user to fill something in.
export function placeholders(prompt) {
  const zh = prompt.match(/【[^】\n]*】/g) || [];
  const upper = prompt.match(/\[[A-Z][A-Z0-9 _/'-]{2,}(?::[^\]\n]*)?\]/g) || [];
  const verbs = (prompt.match(/\[[^\]]{1,300}\]/g) || [])
    .filter(b => /\b(?:fill in|paste|please|tell me|confirm|describe|your)\b/i.test(b) && !upper.includes(b));
  return [...new Set([...zh, ...upper, ...verbs])];
}

// The prompt itself: every code block from the prompt heading up to the first
// notes heading (some answers split a prompt into a system part and a user
// part). With no code block: the text after the heading, or the whole reply.
const PROMPT_HEAD = /【升级后的 ?prompt】|upgraded prompt|optimi[sz]ed prompt|improved prompt|优化后的 ?prompt/i;
const NOTES_HEAD = /^\s*(?:【[^】]+】|\*\*[^*\n]+\*\*[:：]?\s*$|#{1,4}\s)/;
const FENCE = /^\s*(`{3,})/;

export function extractPrompt(reply) {
  const lines = String(reply).replace(/\r/g, '').split('\n');
  const head = lines.findIndex(l => PROMPT_HEAD.test(l));
  const from = head < 0 ? 0 : head + 1;
  const blocks = [];
  let fence = '';
  let buf = [];
  for (let i = from; i < lines.length; i++) {
    const l = lines[i];
    if (fence) {
      if (l.trim() === fence) {
        blocks.push(buf.join('\n'));
        buf = [];
        fence = '';
      } else buf.push(l);
      continue;
    }
    const open = l.match(FENCE);
    if (open) { fence = open[1]; continue; }
    if (blocks.length && NOTES_HEAD.test(l)) break;
  }
  if (blocks.length) return blocks.join('\n\n');
  return lines.slice(from).join('\n');
}

// CJK characters count one each, other words count one each.
export function size(s) {
  const cjk = (s.match(/[㐀-鿿]/g) || []).length;
  const words = (s.replace(/[㐀-鿿]/g, ' ').match(/[A-Za-z0-9][\w'’-]*/g) || []).length;
  return cjk + words;
}

const norm = s => s.replace(/\s+/g, ' ').trim();

export function checkUpgrade(original, upgraded, { maxPlaceholders = 3, maxNotes = 450 } = {}) {
  const src = String(original ?? '').replace(/\r/g, '');
  const reply = String(upgraded ?? '').replace(/\r/g, '');
  const prompt = extractPrompt(reply);
  const p = norm(prompt);
  const issues = [];
  const add = (level, rule, message) => issues.push({ level, rule, message });

  for (const v of new Set(src.match(/\{\{[^{}]+\}\}/g) || [])) {
    if (!p.includes(norm(v))) add('error', 'variable_lost', `原话里的变量 ${v} 不在升级后的 prompt 里 / variable ${v} is missing`);
  }
  const tags = new Set([...src.matchAll(/<\/?([A-Za-z_][\w-]*)(?:\s[^<>]*)?>/g)].map(m => m[1]));
  for (const t of tags) {
    if (!new RegExp(`</?${t}[\\s>]`).test(prompt)) add('error', 'tag_lost', `原话里的标签 <${t}> 不见了 / tag <${t}> is missing`);
  }
  // JSON in the request carries sample values ("..."), not the user's own words.
  const srcNoJson = src.replace(/\{[^{}]*\}/g, ' ');
  // A quote right after "改 / rewrite / translate…" is the text to be changed, not words to keep.
  // "改成 / change it to" is the opposite: the quote is the exact new wording.
  // Material is set off by a colon or a line break; a quote inside the sentence stays protected.
  const EDIT_VERB = /改|润色|优化|重写|翻译|rewrite|edit|improve|polish|fix|translate/i;
  const SET_TO = /改成|改为|换成|写成|改叫|就用|change (?:it )?to|replace (?:it )?with|rename (?:it )?to|make it say/i;
  const quotes = [...srcNoJson.matchAll(/「([^」\n]{2,200})」|“([^”\n]{2,200})”|"([^"\n]{2,200})"/g)]
    .filter(m => {
      const before = srcNoJson.slice(Math.max(0, m.index - 30), m.index);
      const material = EDIT_VERB.test(before) && /[：:\n]\s*$/.test(before);
      return SET_TO.test(before) || !material;
    })
    .map(m => m[1] || m[2] || m[3])
    .filter(q => /[\p{L}\p{N}]/u.test(q));
  for (const q of new Set(quotes)) {
    if (!p.includes(norm(q))) add('warn', 'quote_changed', `引号里的原话「${q}」没有原样出现 / quoted text "${q}" is not kept verbatim`);
  }
  const srcNoVars = src.replace(/\{\{[^{}]+\}\}/g, ' ');
  for (const n of new Set(srcNoVars.match(/\d+(?:[.,:]\d+)*/g) || [])) {
    if (!p.includes(n)) add('warn', 'number_missing', `原话里的数字 ${n} 不在 prompt 里，确认是故意改的 / number ${n} from the request is not in the prompt`);
  }
  for (const re of BRANCH_PATTERNS) {
    const m = prompt.match(re);
    if (m) add('error', 'branch', `prompt 里留了要用户先选的地方：${m[0].slice(0, 60)} / an either-or is left for the user`);
  }
  const ph = placeholders(prompt);
  if (ph.length > maxPlaceholders) {
    add('warn', 'too_many_placeholders', `${ph.length} 个待填的格子（建议不超过 ${maxPlaceholders} 个，只留只有用户知道的事实）/ ${ph.length} fill-in slots`);
  }
  const lowSrc = src.toLowerCase();
  const filler = FILLER.filter(w => prompt.toLowerCase().includes(w) && !lowSrc.includes(w));
  if (filler.length) add('warn', 'filler', `空话词：${filler.join('、')}，换成具体的决定 / filler words: ${filler.join(', ')}`);
  const notes = size(reply) - size(prompt);
  if (notes > maxNotes) {
    add('warn', 'long_notes', `prompt 之外的说明有 ${notes} 字/词，偏长（建议 ${maxNotes} 以内）/ the notes around the prompt are long`);
  }

  return {
    ok: !issues.some(i => i.level === 'error'),
    issues,
    stats: { placeholders: ph.length, promptSize: size(prompt), notesSize: Math.max(0, notes) },
  };
}

export function formatCheck(result) {
  const head = result.ok ? '没有硬伤 / no blocking issues' : '有硬伤，先改 / blocking issues found';
  const lines = result.issues.map(i => `${i.level === 'error' ? '✗' : '!'} [${i.rule}] ${i.message}`);
  return [`${head}（待填格子 ${result.stats.placeholders} 个 / ${result.stats.placeholders} fill-in slots）`, ...lines].join('\n');
}
