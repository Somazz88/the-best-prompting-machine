// Run each case once through `claude -p` with the plugin loaded for that run only.
// Usage: node run.mjs <repoDir> <skillOnlyDir> <emptyWorkDir> <outDir> <cases.json>
// <skillOnlyDir> is a copy of the plugin with hooks/ left out: the arm that shows what the hook adds.
// --setting-sources project keeps your own user settings, hooks and plugins out of the run.
// Plan mode stops a run from building anything; it writes its plan under ~/.claude/plans.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const [repo, skillOnly, work, out, casesFile] = process.argv.slice(2);
const cases = JSON.parse(readFileSync(casesFile, 'utf8'));
mkdirSync(out, { recursive: true });
function runOne(c) {
  return new Promise(resolve => {
    const pluginDir = c.arm.startsWith('hook') ? repo : skillOnly;
    const args = ['-p', c.prompt, '--plugin-dir', pluginDir, '--setting-sources', 'project', '--strict-mcp-config',
      '--permission-mode', 'plan', '--model', 'sonnet', '--output-format', 'stream-json', '--verbose', '--include-hook-events'];
    const p = spawn(process.env.CLAUDE_BIN || 'claude', args, { cwd: work, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    let buf = '';
    p.stdout.on('data', d => { buf += d; });
    p.stderr.on('data', d => { buf += d; });
    const t = setTimeout(() => p.kill(), 300000);
    p.on('close', code => { clearTimeout(t); writeFileSync(`${out}/${c.id}-${c.arm}.jsonl`, buf); console.log(c.id, c.arm, 'exit', code); resolve(); });
  });
}
const queue = [...cases];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await runOne(queue.shift()); }));
