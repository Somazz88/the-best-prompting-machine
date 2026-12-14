// Builds the input each arm gets for a list of user requests.
// node build-run.mjs <repo> <cases.json> <arms, comma-separated> <out dir> <rivals dir>
// <cases.json>: [{ "id": "N01", "prompt": "..." }, ...]
// Writes <out dir>/<arm>/<id>.txt. The rival templates (Lyra, bolt.new's enhancer)
// are read from <rivals dir> and never copied into this repo: see rivals/README.md.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const [repo, casesPath, armList, outDir, rivalsDir] = process.argv.slice(2);
const { loadSkill } = await import(pathToFileURL(path.join(repo, 'mcp/load.js')));
const { route, composeInstruction } = await import(pathToFileURL(path.join(repo, 'mcp/core.js')));
const { method, domains } = loadSkill();
const cases = JSON.parse(readFileSync(casesPath, 'utf8'));

const arms = {
  ours: c => {
    const r = route(c.prompt, domains);
    return composeInstruction({ method, domains, primaryId: r.primary, secondaryId: r.secondary, prompt: c.prompt, mode: 'upgrade_only' });
  },
  lyra: c => {
    const lyra = readFileSync(path.join(rivalsDir, 'lyra.md'), 'utf8').trim();
    return `<system>\n${lyra}\n</system>\n\n<user>\nDETAIL mode. Target platform: not decided yet. If you need more context, use smart defaults and still deliver the optimized prompt in this reply.\n\n${c.prompt}\n</user>`;
  },
  bolt: c => `<user>\nI want you to improve the user prompt that is wrapped in \`<original_prompt>\` tags.\n\nIMPORTANT: Only respond with the improved prompt and nothing else!\n\n<original_prompt>\n${c.prompt}\n</original_prompt>\n</user>`,
};

for (const arm of armList.split(',')) {
  if (!arms[arm]) throw new Error('unknown arm ' + arm);
  const dir = path.join(outDir, arm);
  mkdirSync(dir, { recursive: true });
  for (const c of cases) writeFileSync(path.join(dir, c.id + '.txt'), arms[arm](c));
  console.log(arm, cases.length, 'inputs');
}
