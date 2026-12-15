import fs from 'node:fs';
const B = process.argv[2];
const key = JSON.parse(fs.readFileSync(`${B}/judge/key.json`, 'utf8'));
let cost = 0;
const V = {};
for (const call of Object.keys(key)) {
  const r = JSON.parse(fs.readFileSync(`${B}/judge/verdicts-${call}.json`, 'utf8'));
  cost += r.total_cost_usd;
  console.log(call, 'turns', r.num_turns, 'cost', r.total_cost_usd.toFixed(3));
  const m = r.result.match(/```(?:json)?\s*\n([\s\S]*?)\n```/);
  V[call] = JSON.parse(m[1]);
}
console.log('judging cost', cost.toFixed(3));
const res = {};
for (const [call, groups] of Object.entries(key)) {
  const j = call.split('-')[0];
  for (const [g, k] of Object.entries(groups)) {
    const v = V[call][g];
    const id = `${k.arm}:${k.item}`;
    const it = (res[id] ??= { checks: {}, prefer: {}, reason: {} });
    const same = k.A === k.B;
    if (v.checks) it.checks[j] = same ? { A: v.checks.A, B: v.checks.B } : { [k.A]: v.checks.A, [k.B]: v.checks.B };
    it.prefer[j] = v.prefer === '平' ? '平' : (same ? v.prefer : k[v.prefer]);
    it.reason[j] = `${g}: ${v.reason}`;
  }
}
const lines = [];
for (const [id, it] of Object.entries(res)) {
  const p = [it.prefer.j1, it.prefer.j2];
  const verdict = p[0] === p[1] && p[0] !== '平' ? `两位都选 ${p[0]}` : `平（${p.join(' / ')}）`;
  let ck = '';
  if (it.checks.j1 && it.checks.j2) {
    const arms = Object.keys(it.checks.j1);
    const both = Object.fromEntries(arms.map(a => [a, it.checks.j1[a].map((x, i) => x && it.checks.j2[a][i] ? 1 : 0)]));
    ck = arms.map(a => `${a}: ${both[a].join('')} (=${both[a].reduce((s, x) => s + x, 0)})`).join('  ');
  }
  lines.push(`${id}  ${verdict}  ${ck}\n   j1 ${it.reason.j1}\n   j2 ${it.reason.j2}`);
}
console.log(lines.sort().join('\n'));
