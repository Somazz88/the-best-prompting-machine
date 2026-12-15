// Pull the html code block out of each build result -> html/<id>.html; print cost and model per build.
import fs from 'node:fs';
const B = process.argv[2];
let total = 0;
for (const f of fs.readdirSync(`${B}/build`).filter(f => f.endsWith('.json')).sort()) {
  const id = f.replace('.json', '');
  const j = JSON.parse(fs.readFileSync(`${B}/build/${f}`, 'utf8'));
  total += j.total_cost_usd || 0;
  const m = (j.result || '').match(/```html\s*\n([\s\S]*?)\n```/);
  if (m) fs.writeFileSync(`${B}/html/${id}.html`, m[1]);
  console.log(id.padEnd(9), m ? 'html ' + m[1].length : 'NO HTML ' + String(j.result || j.error).slice(0, 120), (j.total_cost_usd || 0).toFixed(3), Object.keys(j.modelUsage || {}).join(','));
}
console.log('build cost total', total.toFixed(2));
