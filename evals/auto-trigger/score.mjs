// Score the auto-trigger runs: did our hook fire, did Claude load the upgrader skill,
// and does the reply (or the plan it wrote) carry the upgrader's delivery block?
// Usage: node score.mjs <outDir> <cases.json>
import { readFileSync, existsSync } from 'node:fs';
const [out, casesFile] = process.argv.slice(2);
const cases = JSON.parse(readFileSync(casesFile, 'utf8'));
const MARKER = /我理解的任务|我的理解|what I understood|here's what I understood|my understanding|【升级后的 prompt】|upgraded prompt/i;
const rows = [];
for (const c of cases) {
  const f = `${out}/${c.id}-${c.arm}.jsonl`;
  if (!existsSync(f)) { rows.push({ ...c, missing: true }); continue; }
  let hook = false, skill = false, marker = false, cost = 0, turns = 0, text = '';
  for (const line of readFileSync(f, 'utf8').split(/\n/)) {
    let j; try { j = JSON.parse(line); } catch { continue; }
    if (j.type === 'system' && j.subtype === 'hook_response' && String(j.output || '').match(/^(prompt-upgrader|the-best-prompting-machine):/)) hook = true;
    if (j.type === 'assistant') for (const b of j.message.content || []) {
      if (b.type === 'tool_use' && b.name === 'Skill' && /upgrader/.test(JSON.stringify(b.input))) skill = true;
      if (b.type === 'tool_use' && /Write|ExitPlanMode/.test(b.name) && MARKER.test(JSON.stringify(b.input))) marker = true;
      if (b.type === 'text') text += b.text + '\n';
    }
    if (j.type === 'result') { cost = j.total_cost_usd || 0; turns = j.num_turns || 0; }
  }
  if (MARKER.test(text)) marker = true;
  rows.push({ ...c, hook, skill, marker, cost, turns, reply: text.trim().replace(/\s+/g, ' ').slice(0, 160) });
}
let total = 0;
for (const r of rows) {
  if (r.missing) { console.log(r.id, r.arm, 'MISSING'); continue; }
  total += r.cost;
  const ok = r.kind === 'pos' ? r.skill : !r.skill;
  console.log([r.id, r.arm, r.kind, `hook=${r.hook}`, `skill=${r.skill}`, `marker=${r.marker}`, ok ? 'OK' : 'MISS', `$${r.cost.toFixed(2)}`].join('  '));
  console.log('    ', r.reply);
}
const groups = new Map();
for (const r of rows.filter(r => !r.missing)) {
  const key = r.arm + " / " + (r.set || r.kind);
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(r);
}
console.log("");
for (const [key, xs] of groups) {
  const want = xs[0].kind === "pos" ? "should trigger" : "should NOT trigger";
  console.log(key.padEnd(22), want.padEnd(19), "skill", xs.filter(r => r.skill).length + "/" + xs.length, " delivery block", xs.filter(r => r.marker).length + "/" + xs.length, " hook fired", xs.filter(r => r.hook).length + "/" + xs.length);
}
console.log("total cost $" + total.toFixed(2));
