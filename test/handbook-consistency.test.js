// The guides must teach the same rule as SKILL.md step 4: only facts that the
// user alone knows are left as placeholders; taste and convention are decided;
// what the target tool can look up becomes its first step. Models copy the
// examples more than they follow the rules, so the examples are checked too.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const domainDir = path.join(root, 'skills/upgrader/domains');
const guides = readdirSync(domainDir)
  .filter(f => /^\d\d-.*\.md$/.test(f))
  .map(f => ({ file: f, text: readFileSync(path.join(domainDir, f), 'utf8').replace(/\r/g, '') }));

function section(text, n) {
  const start = text.indexOf(`\n## ${n}.`);
  if (start < 0) return '';
  // the next numbered section; example prompts may contain their own "## " headings
  const m = text.slice(start + 5).search(new RegExp(`\\n## (?:${n + 1}\\.|参考)`));
  const next = m < 0 ? -1 : start + 5 + m;
  return text.slice(start, next < 0 ? undefined : next);
}

// The prompt inside each "**升级版**" example: the code block that follows it.
function examplePrompts(text) {
  return [...section(text, 7).matchAll(/\*\*升级版\*\*[^\n]*\n+(`{3,})[^\n]*\n([\s\S]*?)\n\1(?:\n|$)/g)].map(m => m[2]);
}

// "Ask" with no owner is how the old guides said it. Each gap now says who fills it.
const VAGUE_ASK = /必问|没说就问|没说清就问|不确定就问|拿不准就问|没给就问|没给必问|就问[；。，]/;

const BRANCH = [
  /二选一|三选一|任选其一/,
  /【请你定|【请选/,
  /【[^】\n]*[A-C][.．、][^】\n]*[B-C][.．、][^】\n]*】/,
  /\[[^\]\n]*\b(?:or|OR)\b[^\]\n]*\]/,
  /\b(?:you choose|you decide|ask me|ask the user)\b/i,
];

function placeholders(prompt) {
  const zh = prompt.match(/【[^】\n]*】/g) || [];
  const upper = prompt.match(/\[[A-Z][A-Z0-9 _/'-]{2,}(?::[^\]\n]*)?\]/g) || [];
  const verbs = (prompt.match(/\[[^\]]{1,300}\]/g) || []).filter(b => /\b(?:fill in|paste|please|tell me|confirm|describe|your)\b/i.test(b) && !upper.includes(b));
  return [...new Set([...zh, ...upper, ...verbs])];
}

test('each guide has two example prompts', () => {
  for (const g of guides) assert.equal(examplePrompts(g.text).length, 2, g.file);
});

test('guides say who fills each gap, never a bare "ask"', () => {
  const bad = [];
  for (const g of guides) {
    g.text.split('\n').forEach((line, i) => {
      if (VAGUE_ASK.test(line)) bad.push(`${g.file}:${i + 1}  ${line.slice(0, 80)}`);
    });
  }
  assert.deepEqual(bad, [], 'Rewrite as 请用户补 (fact only the user knows), 默认：… (taste, decide it), or 让工具先查 (the tool can look it up):\n' + bad.join('\n'));
});

test('example prompts work as pasted: no either/or left for the user', () => {
  const bad = [];
  for (const g of guides) {
    examplePrompts(g.text).forEach((p, k) => {
      for (const re of BRANCH) {
        const m = p.match(re);
        if (m) bad.push(`${g.file} example ${k + 1}: ${m[0].slice(0, 60)}`);
      }
    });
  }
  assert.deepEqual(bad, [], bad.join('\n'));
});

test('example prompts leave at most 3 distinct placeholders', () => {
  const bad = [];
  for (const g of guides) {
    examplePrompts(g.text).forEach((p, k) => {
      const ph = placeholders(p);
      if (ph.length > 3) bad.push(`${g.file} example ${k + 1}: ${ph.length} — ${ph.map(x => x.slice(0, 24)).join(' | ')}`);
    });
  }
  assert.deepEqual(bad, [], bad.join('\n'));
});

test('SKILL.md delivers in the new format', () => {
  const skill = readFileSync(path.join(root, 'skills/upgrader/SKILL.md'), 'utf8');
  for (const h of ['【升级后的 prompt】', '【我替你定了】', '【只有你知道】', '【怎么验】']) assert.ok(skill.includes(h), h);
  for (const old of ['【改了什么】', '【我假设了】', '【要你定】']) assert.ok(!skill.includes(old), old);
});

test('README opening example has nothing left to fill in', () => {
  for (const f of ['README.md', 'README.en.md']) {
    const text = readFileSync(path.join(root, f), 'utf8');
    // the first code block is what the user typed; the prompt is the next one
    const first = [...text.matchAll(/```[^\n]*\n([\s\S]*?)\n```/g)].map(m => m[1]).find(b => !/^(你说|You say)/.test(b.trim()));
    assert.ok(first, f);
    assert.deepEqual(placeholders(first), [], f);
    for (const re of BRANCH) assert.ok(!re.test(first), `${f}: ${re}`);
  }
});
