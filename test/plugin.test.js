// The Claude Code plugin: manifest, marketplace entry and the prompt hook that makes upgrading automatic.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = p => JSON.parse(readFileSync(path.join(root, p), 'utf8'));
const pkg = json('package.json');
const plugin = json('.claude-plugin/plugin.json');
const market = json('.claude-plugin/marketplace.json');
const hooks = json('hooks/hooks.json');

test('plugin manifest matches the package', () => {
  assert.equal(plugin.name, 'the-best-prompting-machine');
  assert.equal(plugin.version, pkg.version);
  assert.equal(plugin.license, pkg.license);
  assert.ok(!('engines' in plugin), 'engines breaks Claude Code before 2.1.76');
  assert.ok(existsSync(path.join(root, 'skills/upgrader/SKILL.md')), 'the default skills/ scan must find the upgrader');
});

test('marketplace lists the plugin under the same name, from the repo root', () => {
  assert.equal(market.plugins.length, 1);
  assert.equal(market.plugins[0].name, plugin.name);
  assert.equal(market.plugins[0].source, './');
  assert.notEqual(market.name, plugin.name.replace(/-/g, ''), 'pick a marketplace name users will not clash with');
});

test('the prompt hook prints a fixed reminder and needs nothing installed', () => {
  const entry = hooks.hooks.UserPromptSubmit[0].hooks[0];
  assert.equal(entry.type, 'command');
  // `cat` exists in Git Bash and is an alias in PowerShell, so the hook runs on a machine without Node.
  assert.equal(entry.command, 'cat "${CLAUDE_PLUGIN_ROOT}/hooks/auto-upgrade.txt"');
  const note = readFileSync(path.join(root, 'hooks/auto-upgrade.txt'), 'utf8');
  assert.match(note, /^the-best-prompting-machine:/);
  assert.match(note, /the-best-prompting-machine:upgrader/, 'plugin skills are namespaced');
  assert.ok(/^[\x20-\x7e\n]*$/.test(note), 'ASCII only, so no shell can mangle it');
  assert.ok(note.length < 1200, `the note is added to every message, keep it short (${note.length})`);
  for (const skip of ['small edits', 'questions', 'follow-ups', 'did not type']) assert.ok(note.includes(skip), skip);
});
