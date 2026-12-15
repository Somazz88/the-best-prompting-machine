// Builds two judge folders (j1, j2) with neutral group ids, shuffled order, random A/B for j1 and swapped for j2.
import fs from 'node:fs';
import crypto from 'node:crypto';
const B = process.argv[2];
const cases = JSON.parse(fs.readFileSync(`${B}/cases.json`, 'utf8'));
const byId = Object.fromEntries(cases.map(c => [c.id, c]));
const pairs = [
  ...cases.map(c => ({ item: c.id, x: `${c.id}-raw`, y: `${c.id}-up` })),
  { item: 'K1', base: 'P1', x: 'P1-raw', y: 'P1-raw2' },
  { item: 'K2', base: 'C1', x: 'C1-raw', y: 'C1-raw2' },
];
const shuffled = pairs.map(p => [crypto.randomInt(1e9), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const key = {};
const tpl = fs.readFileSync(`${B}/judge-prompt.txt`, 'utf8');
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
  fs.writeFileSync(`${B}/judge/${j}/prompt.txt`, tpl.replace('{{N}}', String(shuffled.length)).replace('{{GROUPS}}', groups.trim()));
}
fs.writeFileSync(`${B}/judge/key.json`, JSON.stringify(key, null, 1));
console.log('groups', shuffled.length);
