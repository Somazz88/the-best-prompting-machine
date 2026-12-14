import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkUpgrade, extractPrompt, placeholders, formatCheck } from '../mcp/check.js';

const rules = r => r.issues.map(i => i.rule);

test('takes the prompt from the delivery format, including a split system/user prompt', () => {
  const reply = '【升级后的 prompt】\n```\nA {{x}}\n```\n\n【我替你定了】\n- 画幅：9:16\n```\nnot the prompt\n```';
  assert.equal(extractPrompt(reply), 'A {{x}}');
  const split = '**Your Optimized Prompt:**\n\nSystem:\n\n```\nrules\n```\n\nUser:\n\n````\n{{question}}\n````\n\n**What Changed:**\n```\nno\n```';
  assert.equal(extractPrompt(split), 'rules\n\n{{question}}');
  assert.equal(extractPrompt('just a prompt'), 'just a prompt');
});

test('a lost variable or tag is an error', () => {
  const src = '根据订单 {{order_info}} 回答 <question>…</question>，只输出 JSON：{"reply": "..."}';
  const good = checkUpgrade(src, '```\n订单：{{order_info}}\n<question>\n{{q}}\n</question>\n```');
  assert.ok(good.ok, formatCheck(good));
  const bad = checkUpgrade(src, '```\n订单：{{order}}\n```');
  assert.ok(!bad.ok);
  assert.deepEqual(rules(bad).filter(r => r !== 'number_missing').sort(), ['tag_lost', 'variable_lost']);
  assert.ok(!rules(good).includes('quote_changed'), 'JSON sample values are not user quotes');
});

test('either/or left in the prompt is an error', () => {
  for (const p of ['[aspect ratio: 16:9 or 9:16]', '数字水彩质感（或写实插画风，二选一）', '口径：【请你定：A. 含税 B. 不含税】', '画幅 16:9 或 9:16']) {
    const r = checkUpgrade('做个视频', '```\n' + p + '\n```');
    assert.ok(rules(r).includes('branch'), p);
    assert.ok(!r.ok, p);
  }
  assert.ok(checkUpgrade('做个视频', '```\n画幅 9:16，8 秒\n```').ok);
  // "you" in a prompt is the target tool: handing it a choice, or telling it when to ask, is not a branch.
  for (const p of ['Pick a mainstream hosted backend (you choose; say which and why).', 'If the logs do not show it, ask me and say where you looked.', 'If the order number is missing, ask the user for it.']) {
    assert.ok(!rules(checkUpgrade('build an app', '```\n' + p + '\n```')).includes('branch'), p);
  }
});

test('quoted lines and numbers from the request are checked', () => {
  const r = checkUpgrade('海报写「周五晚八点开业」，价格 99', '```\n海报文字：周五开业。价格 99。\n```');
  assert.deepEqual(rules(r), ['quote_changed']);
  // A quote that the user asks to have rewritten is material, not words to keep.
  const edit = checkUpgrade('帮我改下这个客服机器人的指令：「你是客服，回答用户问题。」', '```\n# 角色\n你是这家店的客服……\n```');
  assert.ok(!rules(edit).includes('quote_changed'));
  // …but "change it to" quotes the exact new wording, which must survive.
  for (const req of ['把标题改成「周五晚八点开业」', '改一下海报，标题写「周五晚八点开业」', 'Change the headline to "Open late on Friday"']) {
    assert.ok(rules(checkUpgrade(req, '```\nHeadline: open Friday night\n```')).includes('quote_changed'), req);
  }
  const n = checkUpgrade('登录页报错 500', '```\n修好登录页的报错\n```');
  assert.deepEqual(rules(n), ['number_missing']);
});

test('counts distinct fill-in slots, Chinese and English', () => {
  assert.equal(placeholders('【店名】【店名】【日期】 [PASTE: headline] [Describe your card] [1, 2]').length, 4);
  const r = checkUpgrade('x', '```\n【a】【b】【c】【d】\n```');
  assert.ok(rules(r).includes('too_many_placeholders'));
  assert.ok(r.ok, 'too many slots is a warning, not an error');
});

test('filler words count only when the user did not ask for them', () => {
  assert.ok(rules(checkUpgrade('一只猫', '```\na cat, masterpiece, 8k\n```')).includes('filler'));
  assert.ok(!rules(checkUpgrade('一只猫，要 8k', '```\na cat, 8k\n```')).includes('filler'));
});

test('long notes around the prompt are flagged', () => {
  const notes = '说明'.repeat(300);
  const r = checkUpgrade('x', '```\nprompt\n```\n' + notes);
  assert.ok(rules(r).includes('long_notes'));
});
