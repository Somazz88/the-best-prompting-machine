// Turn raw `claude -p` stream-json runs into a small, shareable results file:
// one row per run with what happened, the first 300 characters of the reply, and local paths removed.
// Usage: node export.mjs <outDir> <cases.json> <noteVersion> >> results.jsonl
import { readFileSync, existsSync } from 'node:fs';
const [out, casesFile, note] = process.argv.slice(2);
const cases = JSON.parse(readFileSync(casesFile, 'utf8'));
const MARKER = /我理解的任务|我的理解|what I understood|here's what I understood|my understanding|【升级后的 prompt】|upgraded prompt/i;
const scrub = s => s
  .replace(/[A-Za-z]:[\\/][^\s`'"，。）)\]]+/g, '<path>')
  .replace(/\/(?:c|Users|home|tmp)\/[^\s`'"，。）)\]]+/g, '<path>')
  .replace(/(?:\.\.\.|…)?[\\/]?[^\s`'"，。（）()]*scratchpad[^\s`'"，。（）()]*/gi, '<path>')
  .replace(/\s+/g, ' ').trim();
for (const c of cases) {
  const f = `${out}/${c.id}-${c.arm}.jsonl`;
  if (!existsSync(f)) continue;
  let hook = false, skill = false, marker = false, cost = 0, text = '';
  for (const line of readFileSync(f, 'utf8').split(/\n/)) {
    let j; try { j = JSON.parse(line); } catch { continue; }
    if (j.type === 'system' && j.subtype === 'hook_response' && String(j.output || '').match(/^(prompt-upgrader|the-best-prompting-machine):/)) hook = true;
    if (j.type === 'assistant') for (const b of j.message.content || []) {
      if (b.type === 'tool_use' && b.name === 'Skill' && /upgrader/.test(JSON.stringify(b.input))) skill = true;
      if (b.type === 'tool_use' && /Write|ExitPlanMode/.test(b.name) && MARKER.test(JSON.stringify(b.input))) marker = true;
      if (b.type === 'text') text += b.text + '\n';
    }
    if (j.type === 'result') cost = j.total_cost_usd || 0;
  }
  if (MARKER.test(text)) marker = true;
  const row = { note, id: c.id, kind: c.kind, set: c.set || c.kind, arm: c.arm, prompt: c.prompt, hook_fired: hook, skill_loaded: skill, delivery_block: marker, cost_usd: Math.round(cost * 100) / 100, reply_start: scrub(text).slice(0, 300) };
  console.log(JSON.stringify(row));
}
