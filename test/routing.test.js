import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadSkill } from '../mcp/load.js';
import { route, composeInstruction } from '../mcp/core.js';

const { method, domains } = loadSkill();
const load = name => JSON.parse(readFileSync(new URL('../evals/' + name, import.meta.url), 'utf8'));
// routing-holdout.json was written after the keywords were tuned on routing-cases.json; it is kept as a regression set.
// routing-round3.json is the round-3 set; three of its 20 missed before the keywords were extended after that round.
const cases = [...load('routing-cases.json'), ...load('routing-holdout.json'), ...load('routing-round3.json')];

test('every domain module loads with id, name and keywords', () => {
  assert.equal(domains.length, 20);
  for (const d of domains) {
    assert.ok(d.id, `${d.file} has no id`);
    assert.ok(d.name, `${d.file} has no name`);
    assert.ok(d.keywords.length >= 20, `${d.file} has only ${d.keywords.length} keywords`);
    assert.ok(d.summary, `${d.file} has no 适用 line`);
    for (const h of ['## 1.', '## 2.', '## 3.', '## 4.', '## 5.', '## 6.', '## 7.', '## 8.', '## 参考']) {
      assert.ok(d.body.includes(h), `${d.file} is missing section ${h}`);
    }
  }
  assert.equal(new Set(domains.map(d => d.id)).size, 20, 'domain ids must be unique');
});

test('SKILL.md routing table names every domain file', () => {
  for (const d of domains) assert.ok(method.includes(d.file), `SKILL.md does not mention ${d.file}`);
});

for (const c of cases) {
  test(`route: ${c.prompt}`, () => {
    const r = route(c.prompt, domains);
    assert.ok(
      c.expect.includes(r.primary),
      `got ${r.primary} (top: ${r.ranked.slice(0, 3).map(x => `${x.id}=${x.score}[${x.hits.join(',')}]`).join(' ')}), want ${c.expect.join(' | ')}`,
    );
  });
}

test('composed instruction carries the method, the domain guide and the prompt', () => {
  const r = route('帮我写封邮件给老板说项目要延期', domains);
  const text = composeInstruction({ method, domains, primaryId: r.primary, secondaryId: r.secondary, prompt: '帮我写封邮件给老板说项目要延期' });
  assert.ok(text.includes('<method>'));
  assert.ok(text.includes('<domain_guide id="writing">'));
  assert.ok(text.includes('<user_prompt>\n帮我写封邮件给老板说项目要延期\n</user_prompt>'));
  assert.ok(!text.includes('name: upgrader'), 'frontmatter should be stripped');
});

test('quoted text is the user\'s material, not the job', () => {
  // the title alone would score as a fact-check
  const r = route('帮我做个B站视频封面，标题是「一个月瘦十斤是真的吗」，要抓眼球', domains);
  assert.notEqual(r.primary, 'research');
});

test('on a tie, the narrower job beats the broader one it sits inside', () => {
  const r = route('我们公司年会要放一个45秒的开场视频，帮我出个分镜', domains);
  assert.equal(r.primary, 'storyboard');
});
