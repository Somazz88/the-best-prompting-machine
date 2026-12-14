// Build head-to-head inputs: 5 arms x the chosen cases.
// node build-arms.mjs <repo>
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const repo = process.argv[2];
const here = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');
const { loadSkill } = await import(pathToFileURL(path.join(repo, 'mcp/load.js')));
const { route, composeInstruction } = await import(pathToFileURL(path.join(repo, 'mcp/core.js')));
const { method, domains } = loadSkill();
const cases = JSON.parse(readFileSync(path.join(repo, 'evals/cases.json'), 'utf8'));

export const CASES = [1, 3, 4, 10, 11, 13, 14, 17, 20, 21, 22, 27, 28];

// linshenkx "专业优化" template (AGPL-3.0, used only to run the comparison, never copied into the repo)
const ts = readFileSync(path.join(here, 'rivals/user-prompt-professional.ts'), 'utf8');
const unMustache = s => s.replace(/\{\{=<% %>=\}\}(\{\{[^}]*\}\})<%=\{\{ \}\}=%>/g, '$1');
const blocks = [...ts.matchAll(/content: `([\s\S]*?)`\s*\n\s*\}/g)].map(m => unMustache(m[1]));
if (blocks.length !== 2) throw new Error('linshenkx template parse: ' + blocks.length);
const [linSys, linUserTpl] = blocks;
const lyra = readFileSync(path.join(here, 'rivals/lyra.md'), 'utf8').trim();

const arms = {
  ours: c => {
    const r = route(c.prompt, domains);
    return composeInstruction({ method, domains, primaryId: r.primary, secondaryId: r.secondary, prompt: c.prompt, mode: 'upgrade_only' });
  },
  linshenkx: c => `<system>\n${linSys}\n</system>\n\n<user>\n${linUserTpl.replace(/\{\{#helpers\.toJson\}\}\{\{\{originalPrompt\}\}\}\{\{\/helpers\.toJson\}\}/, JSON.stringify(c.prompt))}\n</user>`,
  lyra: c => `<system>\n${lyra}\n</system>\n\n<user>\nDETAIL mode. Target platform: not decided yet. If you need more context, use smart defaults and still deliver the optimized prompt in this reply.\n\n${c.prompt}\n</user>`,
  bolt: c => `<user>\nI want you to improve the user prompt that is wrapped in \`<original_prompt>\` tags.\n\nIMPORTANT: Only respond with the improved prompt and nothing else!\n\n<original_prompt>\n${c.prompt}\n</original_prompt>\n</user>`,
  plain: c => `<user>\nImprove this prompt so that it gets better results from an AI. Return the improved prompt.\n\n${c.prompt}\n</user>`,
};

for (const [arm, make] of Object.entries(arms)) {
  const dir = path.join(here, 'inputs', arm);
  mkdirSync(dir, { recursive: true });
  mkdirSync(path.join(here, 'outputs', arm), { recursive: true });
  for (const n of CASES) {
    const c = cases.find(x => x.n === n);
    writeFileSync(path.join(dir, String(n).padStart(2, '0') + '.txt'), make(c));
  }
  console.log(arm, CASES.length, 'inputs');
}
