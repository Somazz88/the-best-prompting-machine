// Build blind pairwise judging files: ours vs each rival, A/B order shuffled with a fixed seed.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');
const repo = process.argv[2];
const cases = JSON.parse(readFileSync(path.join(repo, 'evals/cases.json'), 'utf8'));
const CASES = [1, 3, 4, 10, 11, 13, 14, 17, 20, 21, 22, 27, 28];
const RIVALS = ['linshenkx', 'lyra', 'bolt', 'plain'];

let seed = 20261215;
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);

const RUBRIC = `You are judging prompt upgraders. In each item below, a beginner typed a rough request and asked an AI tool to upgrade it into a better prompt. Two different upgraders answered: Response A and Response B. You do not know which tools produced them; judge only what is on the page.

Decide which response would get this user a better end result with less risk. Weigh, in this order:
1. Faithfulness: keeps the user's own nouns, numbers, names, order, {{variables}}, output format and intent. Changing what they asked for is a serious fault.
2. No invention: does not make up facts only the user can know (brand, script lines, data, business rules, dates, reasons). A clearly marked placeholder, or a short question with options, for such facts is GOOD, not a weakness. Invented specifics presented as if the user said them are bad.
3. Expert depth: adds the concrete decisions an expert in this field would make (light, camera, acceptance criteria, audience, structure, verification), not adjectives or filler.
4. Fit: right format, length and language for the kind of tool; recognises when no upgrade is needed (a one-line edit), when a prompt is already good and needs only small fixes, and when the user is reporting a problem with an earlier prompt.
5. Checkable: gives the user a way to tell whether the result is right.
6. Usable by a beginner: the user can copy it and use it; not bloated.

Length alone is not quality. Read both responses fully before deciding.

Write your verdicts to the output file as JSON Lines, one line per item, exactly:
{"item": "<item id>", "winner": "A" | "B" | "tie", "margin": "clear" | "slight", "reason": "<one or two sentences quoting specific evidence from the responses>"}
`;

mkdirSync(path.join(here, 'judge'), { recursive: true });
for (const r of RIVALS) {
  const key = {};
  const parts = [RUBRIC, ''];
  for (const n of CASES) {
    const id = String(n).padStart(2, '0');
    const c = cases.find(x => x.n === n);
    const ours = readFileSync(path.join(here, 'outputs/ours', id + '.md'), 'utf8').trim();
    const theirs = readFileSync(path.join(here, 'outputs', r, id + '.md'), 'utf8').trim();
    const oursIsA = rand() < 0.5;
    key[id] = oursIsA ? 'A' : 'B';
    const [A, B] = oursIsA ? [ours, theirs] : [theirs, ours];
    parts.push(`\n==================== ITEM ${id} ====================\n\n### The user's original request\n\n${c.prompt}\n\n### Response A\n\n${A}\n\n### Response B\n\n${B}\n`);
  }
  writeFileSync(path.join(here, 'judge', `items-${r}.md`), parts.join('\n'));
  writeFileSync(path.join(here, 'judge', `key-${r}.json`), JSON.stringify(key, null, 2));
  console.log(r, 'ours=A in', Object.values(key).filter(v => v === 'A').length, 'of', CASES.length);
}
