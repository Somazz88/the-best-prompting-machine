// Prepare look-and-fix jobs. Usage: node mkrev.mjs <B> <jobsOut> <spec.json>
// spec: [{id, html, frames, request}] -> rev/<id>/t0.5.jpg..t7.5.jpg (frames 15,45,...,225) + job with reviser prompt on stdin
import fs from 'node:fs';
import path from 'node:path';
const [B, jobsOut, specFile] = process.argv.slice(2);
const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
const tpl = fs.readFileSync(`${B}/reviser-prompt.txt`, 'utf8');
const jobs = [];
for (const s of spec) {
  const dir = path.resolve(`${B}/rev/${s.id}`);
  fs.mkdirSync(dir, { recursive: true });
  for (let k = 0; k < 8; k++) {
    const f = String(15 + 30 * k).padStart(4, '0') + '.jpg';
    fs.copyFileSync(path.join(s.frames, f), path.join(dir, `t${k}.5.jpg`));
  }
  const code = fs.readFileSync(s.html, 'utf8');
  const input = tpl.replace('{{REQUEST}}', s.request).replace('{{CODE}}', code);
  fs.writeFileSync(`${B}/rev/${s.id}.input.txt`, input);
  jobs.push({ id: s.id, out: path.resolve(`${B}/rev/${s.id}.json`), input, tools: 'Read', cwd: dir });
}
fs.writeFileSync(jobsOut, JSON.stringify(jobs, null, 1));
console.log('jobs', jobs.length, jobs.map(j => j.id).join(','));
