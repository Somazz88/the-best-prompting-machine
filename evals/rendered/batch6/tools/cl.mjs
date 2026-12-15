// Runs `claude -p` jobs with stdin input, a few at a time. Usage: node cl.mjs <jobs.json> <concurrency>
// jobs: [{id, out, input, system?, tools?:"" | "Read", cwd?}]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const [jobsFile, conc = '4'] = process.argv.slice(2);
const jobs = JSON.parse(fs.readFileSync(jobsFile, 'utf8')).filter(j => !fs.existsSync(j.out));
const run = j => new Promise(res => {
  const args = ['-p', '--model', 'opus', '--output-format', 'json', '--setting-sources', 'project', '--strict-mcp-config', '--tools', j.tools ?? ''];
  if (j.tools) args.push('--allowedTools', j.tools);
  if (j.system) args.push('--system-prompt', j.system);
  const p = spawn('claude', args, { cwd: j.cwd, windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] });
  let out = '', err = '';
  p.stdout.on('data', d => out += d); p.stderr.on('data', d => err += d);
  p.on('close', code => {
    fs.writeFileSync(j.out, out || JSON.stringify({ error: err, code }));
    let cost = '?'; try { cost = JSON.parse(out).total_cost_usd.toFixed(3); } catch {}
    console.log(new Date().toISOString().slice(11, 19), j.id, 'exit', code, 'cost', cost); res();
  });
  p.stdin.end(j.input);
});
const queue = [...jobs];
await Promise.all(Array.from({ length: +conc }, async () => { while (queue.length) await run(queue.shift()); }));
