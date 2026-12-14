// Runs the code checker (mcp/check.js) over every arm's answers and counts what it finds.
// node check-arms.mjs <repo> <cases.json> <outputs dir> [arm,arm,...]
// <outputs dir>/<arm>/<id>.md ; <cases.json> is [{ id, prompt }].
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [repo, casesPath, dir, armList] = process.argv.slice(2);
const { checkUpgrade } = await import(pathToFileURL(path.join(repo, 'mcp/check.js')));
const cases = JSON.parse(readFileSync(casesPath, 'utf8'));
const arms = armList ? armList.split(',') : readdirSync(dir).filter(d => existsSync(path.join(dir, d)) && !d.includes('.'));
const median = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
for (const arm of arms) {
  const rules = {};
  const notes = [];
  const where = {};
  let n = 0;
  for (const c of cases) {
    const f = path.join(dir, arm, c.id + '.md');
    if (!existsSync(f)) continue;
    n++;
    const r = checkUpgrade(c.prompt, readFileSync(f, 'utf8'));
    notes.push(r.stats.notesSize);
    for (const i of r.issues) {
      const k = (i.level === 'error' ? '✗ ' : '! ') + i.rule;
      rules[k] = (rules[k] || 0) + 1;
      (where[k] ||= []).push(c.id);
    }
  }
  const errors = Object.entries(rules).filter(([k]) => k.startsWith('✗')).reduce((s, [, v]) => s + v, 0);
  console.log(`${arm.padEnd(10)} answers ${n}  errors ${errors}  notes median ${median(notes)}  ` + Object.entries(rules).map(([k, v]) => `${k} ${v} [${where[k].join(',')}]`).join('; '));
}
