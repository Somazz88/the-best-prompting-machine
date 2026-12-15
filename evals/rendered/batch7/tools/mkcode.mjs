// Prepare code-only fix jobs (no frames, no tools). Usage: node mkcode.mjs <B> <jobsOut> <spec.json>
// spec: [{id, html, request}] -> revc/<id>.json
import fs from 'node:fs';
import path from 'node:path';
const [B, jobsOut, specFile] = process.argv.slice(2);
const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
const tpl = fs.readFileSync(`${B}/reviser-code-prompt.txt`, 'utf8');
fs.mkdirSync(`${B}/revc`, { recursive: true });
const jobs = spec.map(s => {
  const input = tpl.replace('{{REQUEST}}', s.request).replace('{{CODE}}', fs.readFileSync(s.html, 'utf8'));
  fs.writeFileSync(`${B}/revc/${s.id}.input.txt`, input);
  return { id: s.id + '-code', out: path.resolve(`${B}/revc/${s.id}.json`), input, tools: '' };
});
fs.writeFileSync(jobsOut, JSON.stringify(jobs, null, 1));
console.log('jobs', jobs.length);
