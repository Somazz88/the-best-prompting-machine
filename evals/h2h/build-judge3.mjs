// Round 3: every pair is judged twice, by two judges, with A and B swapped.
// node build-judge3.mjs <cases.json> <outputs dir> <rival> <out dir> [seed]
// <outputs dir> holds ours/<id>.md and <rival>/<id>.md.
// Writes items-<rival>-1.md (positions drawn at random per item), items-<rival>-2.md
// (every position swapped) and the matching key-<rival>-1.json / key-<rival>-2.json.
// The rubric is the round-2 neutral rubric, unchanged; its sha256 is printed so the
// pre-registration can pin it.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';

const [casesPath, outputsDir, rival, outDir, seedArg] = process.argv.slice(2);
const cases = JSON.parse(readFileSync(casesPath, 'utf8'));

export const RUBRIC = `In each item below, a user typed a rough request into a prompt-upgrading tool. Two different tools answered: Response A and Response B. You do not know which tools they are.

Put yourself in this user's place. They will take what the tool gave them and use it with the AI tool they meant (or act on it). Judge as an experienced prompt engineer, using your own judgment about what makes a prompt upgrade good: which response would you rather have received, and which would lead to the better final result?

Read both responses fully before deciding.

Write your verdicts to the output file as JSON Lines, one line per item, exactly:
{"item": "<item id>", "winner": "A" | "B" | "tie", "margin": "clear" | "slight", "reason": "<one or two sentences quoting specific evidence from the responses>"}
`;

let seed = Number(seedArg || 20261215);
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const item = (id, prompt, A, B) => `\n==================== ITEM ${id} ====================\n\n### The user's original request\n\n${prompt}\n\n### Response A\n\n${A}\n\n### Response B\n\n${B}\n`;

mkdirSync(outDir, { recursive: true });
const order = cases.map(c => ({ c, oursIsA: rnd() < 0.5 }));
for (const pass of [1, 2]) {
  const key = {};
  const parts = [RUBRIC];
  for (const { c, oursIsA: first } of order) {
    const oursIsA = pass === 1 ? first : !first;
    const ours = readFileSync(path.join(outputsDir, 'ours', c.id + '.md'), 'utf8').trim();
    const theirs = readFileSync(path.join(outputsDir, rival, c.id + '.md'), 'utf8').trim();
    key[c.id] = oursIsA ? 'A' : 'B';
    parts.push(item(c.id, c.prompt, ...(oursIsA ? [ours, theirs] : [theirs, ours])));
  }
  writeFileSync(path.join(outDir, `items-${rival}-${pass}.md`), parts.join('\n'));
  writeFileSync(path.join(outDir, `key-${rival}-${pass}.json`), JSON.stringify(key, null, 2));
}
console.log('rubric sha256', createHash('sha256').update(RUBRIC).digest('hex'));
