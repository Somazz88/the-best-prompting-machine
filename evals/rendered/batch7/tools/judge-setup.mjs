// Judge calls: one per arm (look, code), each with that arm's changed items (draft vs fix) + one identical-pair control
// (draft of the first item in fixed order that is not in the call). Two judges: j1 random order and A/B, j2 same order, A/B swapped.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const B = process.argv[2];
const order = ['Q1', 'Q2', 'Q3', 'Q4', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8'];
const cases = JSON.parse(fs.readFileSync(`${B}/cases.json`, 'utf8'));
const byId = Object.fromEntries(cases.map(c => [c.id, c]));
const status = JSON.parse(fs.readFileSync(`${B}/status.json`, 'utf8'));
const tpl = fs.readFileSync(`${B}/judge-prompt.txt`, 'utf8');
const key = {}, jobs = [];
for (const arm of ['look', 'code']) {
  const items = order.filter(id => status[id][arm] === 'FIX');
  if (!items.length) continue;
  const ctl = order.find(id => !items.includes(id));
  const pairs = [
    ...items.map(id => ({ item: id, arm, x: `${id}-draft`, y: `${id}-${arm}` })),
    { item: `K-${arm}`, base: ctl, arm, x: `${ctl}-draft`, y: `${ctl}-draft` },
  ];
  const shuffled = pairs.map(p => [crypto.randomInt(1e9), p]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  for (const j of ['j1', 'j2']) {
    const call = `${j}-${arm}`;
    const dir = `${B}/judge/${call}`;
    fs.mkdirSync(dir, { recursive: true });
    key[call] = {};
    let groups = '';
    shuffled.forEach((p, i) => {
      const g = `G${i + 1}`;
      if (j === 'j1') p.flip = crypto.randomInt(2) === 1;
      const flip = j === 'j1' ? p.flip : !p.flip;
      const [a, b] = flip ? [p.y, p.x] : [p.x, p.y];
      fs.copyFileSync(`${B}/sheets/${a}.png`, `${dir}/${g}-A.png`);
      fs.copyFileSync(`${B}/sheets/${b}.png`, `${dir}/${g}-B.png`);
      key[call][g] = { item: p.item, arm, A: a, B: b };
      const c = byId[p.base || p.item];
      groups += `## ${g}\n用户原话：${c.prompt}\n` + (c.checks ? '要求清单：\n' + c.checks.map((t, k) => `${k + 1}. ${t}`).join('\n') + '\n' : '要求清单：无\n') + '\n';
    });
    const prompt = tpl.replace('{{N}}', String(shuffled.length)).replace('{{GROUPS}}', groups.trim());
    fs.writeFileSync(`${dir}/prompt.txt`, prompt);
    jobs.push({ id: call, out: path.resolve(`${B}/judge/verdicts-${call}.json`), input: prompt, tools: 'Read', cwd: path.resolve(dir) });
  }
  console.log(arm, 'groups', shuffled.length, 'control', ctl);
}
fs.writeFileSync(`${B}/judge/key.json`, JSON.stringify(key, null, 1));
fs.writeFileSync(`${B}/judge-jobs.json`, JSON.stringify(jobs, null, 1));
