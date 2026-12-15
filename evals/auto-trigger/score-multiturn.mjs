// Score multiturn.mjs runs: for every turn, did the hook fire, did Claude load the upgrader,
// and was that what the case expected? Only events after this turn's hook count, so an
// upgrade in turn 1 is never credited to turn 2.
// Usage: node score-multiturn.mjs <outDir> <cases-multiturn.json> [--json]
import { readFileSync, existsSync } from 'node:fs';
const [out, casesFile, flag] = process.argv.slice(2);
const cases = JSON.parse(readFileSync(casesFile, 'utf8'));
const scrub = s => s.replace(/[A-Za-z]:[\\/][^\s`'"，。）)\]]+/g, '<path>').replace(/\s+/g, ' ').trim();
const rows = [];
for (const c of cases) c.turns.forEach((t, i) => {
  const f = `${out}/${c.id}-t${i + 1}.jsonl`;
  if (!existsSync(f)) return;
  let hook = false, skill = false, cost = 0, text = '';
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    let j; try { j = JSON.parse(line); } catch { continue; }
    if (j.type === 'system' && j.subtype === 'hook_response' && String(j.output || '').match(/^(prompt-upgrader|the-best-prompting-machine):/)) { hook = true; skill = false; text = ''; }
    if (j.type === 'assistant') for (const b of j.message.content || []) {
      if (b.type === 'tool_use' && b.name === 'Skill' && /upgrader/.test(JSON.stringify(b.input))) skill = true;
      if (b.type === 'text') text += b.text + ' ';
    }
    if (j.type === 'result') cost = j.total_cost_usd || 0;
  }
  rows.push({ id: c.id, turn: i + 1, where: c.where, prompt: t.prompt, expect_upgrade: t.expect, hook_fired: hook, skill_loaded: skill, as_expected: skill === t.expect, cost_usd: Math.round(cost * 100) / 100, reply_start: scrub(text).slice(0, 300) });
});
if (flag === '--json') { for (const r of rows) console.log(JSON.stringify(r)); process.exit(0); }
for (const r of rows) console.log(`${r.id} t${r.turn} ${r.where.padEnd(5)} expect=${r.expect_upgrade ? 'upgrade' : 'leave  '} skill=${r.skill_loaded} hook=${r.hook_fired} ${r.as_expected ? 'OK' : 'WRONG'}  $${r.cost_usd}  ${r.prompt}`);
const pos = rows.filter(r => r.expect_upgrade), neg = rows.filter(r => !r.expect_upgrade);
console.log(`\nshould upgrade: ${pos.filter(r => r.skill_loaded).length}/${pos.length}   should leave alone: ${neg.filter(r => !r.skill_loaded).length}/${neg.length}   cost $${rows.reduce((a, r) => a + r.cost_usd, 0).toFixed(2)}`);
