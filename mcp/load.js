// Node-side loader: reads the skill files from disk.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { parseFrontmatter, summaryOf } from './core.js';

const here = path.dirname(fileURLToPath(import.meta.url));
export const SKILL_DIR = path.resolve(here, '..', 'skills', 'upgrader');

export function loadSkill(dir = SKILL_DIR) {
  const method = readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
  const domainDir = path.join(dir, 'domains');
  const domains = readdirSync(domainDir)
    .filter(f => /^\d\d-.+\.md$/.test(f))
    .sort()
    .map(file => {
      const raw = readFileSync(path.join(domainDir, file), 'utf8');
      const { meta, body } = parseFrontmatter(raw);
      return {
        id: meta.id,
        file,
        name: meta.name,
        name_en: meta.name_en,
        keywords: Array.isArray(meta.keywords) ? meta.keywords : [],
        summary: summaryOf(body),
        body,
      };
    });
  return { method, domains };
}
