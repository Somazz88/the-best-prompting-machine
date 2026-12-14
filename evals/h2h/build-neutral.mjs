// Round 2: neutral rubric (no hints about our design values) and every A/B position flipped vs round 1.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');
const repo = process.argv[2];
const cases = JSON.parse(readFileSync(path.join(repo, 'evals/cases.json'), 'utf8'));
const CASES = [1, 3, 4, 10, 11, 13, 14, 17, 20, 21, 22, 27, 28];
const RIVALS = ['linshenkx', 'lyra', 'bolt', 'plain'];
const pad = n => String(n).padStart(2, '0');

const RUBRIC = `In each item below, a user typed a rough request into a prompt-upgrading tool. Two different tools answered: Response A and Response B. You do not know which tools they are.

Put yourself in this user's place. They will take what the tool gave them and use it with the AI tool they meant (or act on it). Judge as an experienced prompt engineer, using your own judgment about what makes a prompt upgrade good: which response would you rather have received, and which would lead to the better final result?

Read both responses fully before deciding.

Write your verdicts to the output file as JSON Lines, one line per item, exactly:
{"item": "<item id>", "winner": "A" | "B" | "tie", "margin": "clear" | "slight", "reason": "<one or two sentences quoting specific evidence from the responses>"}
`;

const item = (id, prompt, A, B) => `\n==================== ITEM ${id} ====================\n\n### The user's original request\n\n${prompt}\n\n### Response A\n\n${A}\n\n### Response B\n\n${B}\n`;

mkdirSync(path.join(here, 'judge2'), { recursive: true });
for (const r of RIVALS) {
  const old = JSON.parse(readFileSync(path.join(here, 'judge', `key-${r}.json`), 'utf8'));
  const key = {};
  const parts = [RUBRIC];
  for (const n of CASES) {
    const id = pad(n);
    const ours = readFileSync(path.join(here, 'outputs/ours', id + '.md'), 'utf8').trim();
    const theirs = readFileSync(path.join(here, 'outputs', r, id + '.md'), 'utf8').trim();
    const oursIsA = old[id] !== 'A'; // flipped
    key[id] = oursIsA ? 'A' : 'B';
    parts.push(item(id, cases.find(x => x.n === n).prompt, ...(oursIsA ? [ours, theirs] : [theirs, ours])));
  }
  writeFileSync(path.join(here, 'judge2', `items-${r}.md`), parts.join('\n'));
  writeFileSync(path.join(here, 'judge2', `key-${r}.json`), JSON.stringify(key, null, 2));
}

console.log('ok');
