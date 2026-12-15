import fs from 'node:fs';
const B = process.argv[2];
const key = JSON.parse(fs.readFileSync(`${B}/judge/key.json`, 'utf8'));
const cases = JSON.parse(fs.readFileSync(`${B}/cases.json`, 'utf8'));
const V = {};
for (const j of ['j1', 'j2']) {
  const r = JSON.parse(fs.readFileSync(`${B}/judge/verdicts-${j}.json`, 'utf8'));
  console.log(j, 'turns', r.num_turns, 'cost', r.total_cost_usd.toFixed(3));
  const m = r.result.match(/```(?:json)?\s*\n([\s\S]*?)\n```/);
  V[j] = JSON.parse(m[1]);
}
// arm-level view: for each judge, group -> {arm: checks}, prefer arm
const res = {};
for (const j of ['j1', 'j2']) for (const [g, k] of Object.entries(key[j])) {
  const v = V[j][g];
  const it = (res[k.item] ??= { checks: {}, prefer: {}, reason: {} });
  if (v.checks) { it.checks[j] = { [k.A]: v.checks.A, [k.B]: v.checks.B }; }
  it.prefer[j] = v.prefer === '平' ? '平' : k[v.prefer];
  it.reason[j] = `${g}: ${v.reason}`;
}
let totRaw = 0, totUp = 0; const lines = [];
for (const [item, it] of Object.entries(res)) {
  const p = Object.values(it.prefer);
  const verdict = p[0] === p[1] && p[0] !== '平' ? `两位都选 ${p[0]}` : `平（${p.join(' / ')}）`;
  let ck = '';
  if (it.checks.j1) {
    const arms = Object.keys(it.checks.j1);
    const both = Object.fromEntries(arms.map(a => [a, it.checks.j1[a].map((x, i) => x && it.checks.j2[a][i] ? 1 : 0)]));
    ck = arms.map(a => `${a}: ${both[a].join('')} (=${both[a].reduce((s, x) => s + x, 0)})`).join('  ');
    if (item.startsWith('C')) { totRaw += both[`${item}-raw`].reduce((s, x) => s + x, 0); totUp += both[`${item}-up`].reduce((s, x) => s + x, 0); }
  }
  lines.push(`${item}  ${verdict}  ${ck}\n   j1 ${it.reason.j1}\n   j2 ${it.reason.j2}`);
}
console.log(lines.sort().join('\n'));
console.log(`C 组两位都判做到的要求：原话 ${totRaw} / 升级 ${totUp}（共 15 条）`);
