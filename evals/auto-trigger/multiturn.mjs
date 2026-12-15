// Multi-turn check: does the hook upgrade a new rough request inside a real project, and leave
// follow-ups, small edits and questions alone? Each case gets its own copy of a small project
// (or an empty folder), turn 1 runs with `claude -p`, later turns continue it with --resume.
// File edits are allowed inside that copy only; Bash is off. Nothing touches your own settings.
// Usage: node multiturn.mjs <pluginDir> <fixtureDir> <outDir> <cases-multiturn.json>
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import path from 'node:path';
const [plugin, fixture, out, casesFile] = process.argv.slice(2);
const cases = JSON.parse(readFileSync(casesFile, 'utf8'));
mkdirSync(out, { recursive: true });
const run = (cwd, prompt, resume) => new Promise(resolve => {
  const args = ['-p', prompt, '--plugin-dir', plugin, '--setting-sources', 'project', '--strict-mcp-config',
    '--permission-mode', 'acceptEdits', '--disallowedTools', 'Bash', '--model', 'sonnet',
    '--output-format', 'stream-json', '--verbose', '--include-hook-events', ...(resume ? ['--resume', resume] : [])];
  const p = spawn(process.env.CLAUDE_BIN || 'claude', args, { cwd, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
  let buf = '';
  p.stdout.on('data', d => { buf += d; });
  p.stderr.on('data', d => { buf += d; });
  const t = setTimeout(() => p.kill(), 420000);
  p.on('close', () => { clearTimeout(t); resolve(buf); });
});
async function one(c) {
  const cwd = path.join(out, 'work-' + c.id);
  mkdirSync(cwd, { recursive: true });
  if (c.where === 'repo') cpSync(fixture, cwd, { recursive: true });
  let sid = null;
  for (const [i, t] of c.turns.entries()) {
    const buf = await run(cwd, t.prompt, sid);
    writeFileSync(path.join(out, `${c.id}-t${i + 1}.jsonl`), buf);
    for (const line of buf.split('\n')) { try { const j = JSON.parse(line); if (j.session_id) sid = j.session_id; } catch {} }
    console.log(c.id, 'turn', i + 1, 'session', sid ? 'ok' : 'missing');
  }
}
const queue = [...cases];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await one(queue.shift()); }));
