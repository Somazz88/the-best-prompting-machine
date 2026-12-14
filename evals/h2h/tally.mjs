// Unblind the judges' verdicts and tally ours vs each rival.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');
const DIR = process.argv[2] || 'judge';
const RIVALS = ['linshenkx', 'lyra', 'bolt', 'plain'];
const out = { perRival: {}, perCase: {} };
for (const r of RIVALS) {
  const f = path.join(here, DIR, `verdicts-${r}.jsonl`);
  if (!existsSync(f)) { console.log(r, 'missing'); continue; }
  const key = JSON.parse(readFileSync(path.join(here, DIR, `key-${r}.json`), 'utf8'));
  const lines = readFileSync(f, 'utf8').split('\n').map(s => s.trim()).filter(Boolean).map(s => JSON.parse(s));
  const t = { win: 0, tie: 0, loss: 0, clearWin: 0, clearLoss: 0, items: [] };
  for (const v of lines) {
    const id = String(v.item).replace(/\D/g, '').padStart(2, '0');
    const ours = key[id];
    if (!ours) { console.log(r, 'unknown item', v.item); continue; }
    const res = v.winner === 'tie' ? 'tie' : v.winner === ours ? 'win' : 'loss';
    t[res]++;
    if (res === 'win' && v.margin === 'clear') t.clearWin++;
    if (res === 'loss' && v.margin === 'clear') t.clearLoss++;
    t.items.push({ id, res, margin: v.margin, reason: v.reason });
    (out.perCase[id] ||= {})[r] = res + (v.margin === 'clear' ? '' : '~');
  }
  out.perRival[r] = t;
  console.log(`${r.padEnd(10)} n=${lines.length}  win ${t.win} (clear ${t.clearWin})  tie ${t.tie}  loss ${t.loss} (clear ${t.clearLoss})`);
}
console.log('\ncase  ' + RIVALS.map(r => r.padEnd(10)).join(''));
for (const id of Object.keys(out.perCase).sort()) console.log(id.padEnd(6) + RIVALS.map(r => (out.perCase[id][r] || '').padEnd(10)).join(''));
writeFileSync(path.join(here, DIR, 'tally.json'), JSON.stringify(out, null, 2));
