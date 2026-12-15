// Two judge folders (j1, j2): neutral group ids, shuffled order, random A/B for j1, swapped for j2.
// Pairs: draft vs fix for each item the reviser changed; identical-pair controls K1 (N1 draft) and K2 (M1 draft).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const B = process.argv[2];
const changed = process.argv[3].split(',');
const cases = JSON.parse(fs.readFileSync(`${B}/cases.json`, 'utf8'));
const byId = Object.fromEntries(cases.map(c => [c.id, c]));
const pairs = [
  ...changed.map(id => ({ item: id, x: `${id}-draft`, y: `${id}-fix` })),
  { item: 'K1', base: 'N1', x: 'N1-draft', y: 'N1-draft' },
  { item: 'K2', base: 'M1', x: 'M1-draft', y: 'M1-draft' },
];
const shuffled = pairs.map(p => [crypto.randomInt(1e9), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const key = {};
const tpl = fs.readFileSync(`${B}/judge-prompt.txt`, 'utf8');
const jobs = [];
for (const j of ['j1', 'j2']) {
  fs.mkdirSync(`${B}/judge/${j}`, { recursive: true });
  key[j] = {};
  let groups = '';
  shuffled.forEach((p, i) => {
    const g = `G${i + 1}`;
    if (j === 'j1') p.flip = crypto.randomInt(2) === 1;
    const flip = j === 'j1' ? p.flip : !p.flip;
    const [a, b] = flip ? [p.y, p.x] : [p.x, p.y];
    fs.copyFileSync(`${B}/sheets/${a}.png`, `${B}/judge/${j}/${g}-A.png`);
    fs.copyFileSync(`${B}/sheets/${b}.png`, `${B}/judge/${j}/${g}-B.png`);
    key[j][g] = { item: p.item, A: a, B: b };
    const c = byId[p.base || p.item];
    groups += `## ${g}\n用户原话：${c.prompt}\n` + (c.checks ? '要求清单：\n' + c.checks.map((t, k) => `${k + 1}. ${t}`).join('\n') + '\n' : '要求清单：无\n') + '\n';
  });
  const prompt = tpl.replace('{{N}}', String(shuffled.length)).replace('{{GROUPS}}', groups.trim());
  fs.writeFileSync(`${B}/judge/${j}/prompt.txt`, prompt);
  jobs.push({ id: j, out: path.resolve(`${B}/judge/verdicts-${j}.json`), input: prompt, tools: 'Read', cwd: path.resolve(`${B}/judge/${j}`) });
}
fs.writeFileSync(`${B}/judge/key.json`, JSON.stringify(key, null, 1));
fs.writeFileSync(`${B}/judge-jobs.json`, JSON.stringify(jobs, null, 1));
console.log('groups', shuffled.length);
