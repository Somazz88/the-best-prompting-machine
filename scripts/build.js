// Builds everything that is generated from skills/upgrader/:
//   dist/system-prompt.md   short core, fits the 8,000-character instruction box of a custom GPT
//   dist/upgrader-full.md   core + all 20 domain guides, one knowledge file for GPTs / Gems / Projects
//   dist/domains.json       domain metadata (id, names, summary, keywords) for other routers
//   web/index.html          the single-file web page
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { loadSkill } from '../mcp/load.js';
import { parseFrontmatter } from '../mcp/core.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = p => path.join(root, p);
const { method, domains } = loadSkill();
const methodBody = parseFrontmatter(method).body.trim();

const DOMAIN_DIR_LINE = '领域细节在 `domains/` 目录，每个领域一个文件；第 2 步选定领域后再读对应的文件，不用全读。';
if (!methodBody.includes(DOMAIN_DIR_LINE)) throw new Error('SKILL.md changed: update DOMAIN_DIR_LINE in scripts/build.js');

mkdirSync(out('dist'), { recursive: true });

// 1. system prompt for GPTs / Gems / Projects instructions
const systemPrompt = [
  methodBody.replace(
    DOMAIN_DIR_LINE,
    '领域细节在知识文件 `upgrader-full.md` 里，每个领域一节，标题是「领域：<文件名>」。第 2 步选定领域后，到知识文件里读对应那一节；没有知识文件时，只用本说明的通用步骤。',
  ),
  '',
  '回复用用户的语言。Reply in the user\'s language.',
].join('\n');
if (systemPrompt.length > 8000) throw new Error(`dist/system-prompt.md is ${systemPrompt.length} characters, over the 8,000 limit`);
writeFileSync(out('dist/system-prompt.md'), systemPrompt + '\n');

// 2. one-file knowledge base
const full = [
  '# The Best Prompting Machine · 升级器（完整版）',
  '',
  '这个文件 = 升级方法 + 20 份领域手册。可以作为 GPTs / Gemini Gems / Claude Projects 的知识文件，也可以整份贴给任何 AI。',
  '',
  '---',
  '',
  methodBody,
  ...domains.map(d => `\n\n---\n\n# 领域：${d.file} · ${d.name} / ${d.name_en}\n\n${d.body.trim()}`),
].join('\n');
writeFileSync(out('dist/upgrader-full.md'), full + '\n');

// 3. metadata
writeFileSync(
  out('dist/domains.json'),
  JSON.stringify(domains.map(({ id, file, name, name_en, summary, keywords }) => ({ id, file, name, name_en, summary, keywords })), null, 2) + '\n',
);

// 4. web page
const data = JSON.stringify({ method, domains: domains.map(({ id, file, name, name_en, summary, keywords, body }) => ({ id, file, name, name_en, summary, keywords, body })) })
  .replace(/</g, '\\u003c');
const core = ['mcp/core.js', 'mcp/check.js'].map(f => readFileSync(out(f), 'utf8').replace(/^export /gm, '')).join('\n');
const template = readFileSync(out('web/template.html'), 'utf8');
if (!template.includes('__DATA__') || !template.includes('/*__CORE__*/')) throw new Error('web/template.html is missing a placeholder');
const html = template.replace('__DATA__', () => data).replace('/*__CORE__*/', () => core);
writeFileSync(out('web/index.html'), html);

const kb = n => `${(n / 1024).toFixed(0)} KB`;
console.log(`dist/system-prompt.md  ${systemPrompt.length} chars`);
console.log(`dist/upgrader-full.md  ${full.length} chars`);
console.log(`dist/domains.json      ${domains.length} domains`);
console.log(`web/index.html         ${kb(Buffer.byteLength(html))}`);
