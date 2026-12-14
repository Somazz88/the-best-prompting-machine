// Round 3 tally. node tally3.mjs <judge dir> <rival> [<rival> ...]
// Each item has two verdicts, from two judges, with A and B swapped between them.
// Ours wins an item only if both judges pick ours; loses only if both pick the rival;
// anything else (they disagree, or either says tie) is a tie.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [dir, ...rivals] = process.argv.slice(2);
const read = f => readFileSync(path.join(dir, f), 'utf8');
const verdicts = f => Object.fromEntries(read(f).split('\n').filter(l => l.trim()).map(l => JSON.parse(l)).map(v => [v.item, v]));
const side = (v, oursAt) => (!v || v.winner === 'tie' ? 'tie' : v.winner === oursAt ? 'ours' : 'rival');

const out = {};
for (const r of rivals) {
  const k1 = JSON.parse(read(`key-${r}-1.json`));
  const k2 = JSON.parse(read(`key-${r}-2.json`));
  const v1 = verdicts(`verdicts-${r}-1.jsonl`);
  const v2 = verdicts(`verdicts-${r}-2.jsonl`);
  const items = {};
  const count = { ours: 0, rival: 0, tie: 0 };
  const position = { judgeSaysA: 0, judgeSaysB: 0, judgeSaysTie: 0 };
  for (const id of Object.keys(k1)) {
    const a = side(v1[id], k1[id]);
    const b = side(v2[id], k2[id]);
    const result = a === b && a !== 'tie' ? a : 'tie';
    count[result]++;
    for (const v of [v1[id], v2[id]]) position[v?.winner === 'A' ? 'judgeSaysA' : v?.winner === 'B' ? 'judgeSaysB' : 'judgeSaysTie']++;
    items[id] = { result, pass1: a, pass2: b, reason1: v1[id]?.reason, reason2: v2[id]?.reason };
  }
  out[r] = { count, position, items };
  console.log(`${r}: ours ${count.ours} / rival ${count.rival} / tie ${count.tie}   (judges picked A ${position.judgeSaysA}, B ${position.judgeSaysB}, tie ${position.judgeSaysTie})`);
}
writeFileSync(path.join(dir, 'tally.json'), JSON.stringify(out, null, 2));
