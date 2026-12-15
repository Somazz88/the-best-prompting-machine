// The Claude Code plugin: manifest and marketplace entry. Since 0.4.0 it ships no hook, so it only upgrades when asked.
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

test('the plugin ships no hook, so it never rewrites a message on its own', () => {
  // 0.3.2 and earlier added a UserPromptSubmit reminder to every message. Rendered-output checks
  // (evals/rendered/) did not show the auto-upgraded results beating the user's own words, so it was removed.
  assert.ok(!existsSync(path.join(root, 'hooks/hooks.json')), 'hooks/hooks.json would be loaded by default');
  assert.ok(!('hooks' in plugin), 'no inline hooks in plugin.json');
  assert.ok(!pkg.files.includes('hooks'));
  assert.doesNotMatch(plugin.description, /automatic|never have to ask/i);
  const skill = readFileSync(path.join(root, 'skills/upgrader/SKILL.md'), 'utf8');
  assert.match(skill.split('---')[1], /only when the user explicitly asks/, 'the skill only triggers on an explicit ask');
});
