// End-to-end check: spawn the MCP server and talk JSON-RPC to it over stdio.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const serverPath = fileURLToPath(new URL('../mcp/server.js', import.meta.url));

function startServer() {
  const child = spawn(process.execPath, [serverPath], { stdio: ['pipe', 'pipe', 'pipe'] });
  let buffer = '';
  const waiting = new Map();
  child.stdout.on('data', chunk => {
    buffer += chunk.toString('utf8');
    let nl;
    while ((nl = buffer.indexOf('\n')) !== -1) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line) continue;
      const msg = JSON.parse(line);
      if (msg.id !== undefined && waiting.has(msg.id)) {
        waiting.get(msg.id)(msg);
        waiting.delete(msg.id);
      }
    }
  });
  let nextId = 1;
  const request = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      const timer = setTimeout(() => reject(new Error(`timeout waiting for ${method}`)), 10000);
      waiting.set(id, msg => {
        clearTimeout(timer);
        resolve(msg);
      });
      child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
    });
  const notify = (method, params = {}) => child.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n');
  return { child, request, notify };
}

test('MCP server: initialize, list and call every tool, prompt and resource', async () => {
  const { child, request, notify } = startServer();
  try {
    const init = await request('initialize', {
      protocolVersion: '2025-06-18',
      capabilities: {},
      clientInfo: { name: 'test', version: '0.0.0' },
    });
    assert.ok(init.result, JSON.stringify(init.error));
    assert.equal(init.result.serverInfo.name, 'the-best-prompting-machine');
    assert.match(init.result.instructions || '', /upgrade_prompt/);
    notify('notifications/initialized');

    const tools = await request('tools/list');
    const names = tools.result.tools.map(t => t.name).sort();
    assert.deepEqual(names, ['check_upgrade', 'get_domain_guide', 'list_domains', 'upgrade_prompt']);
    const up = tools.result.tools.find(t => t.name === 'upgrade_prompt');
    assert.ok(up.inputSchema.properties.domain.enum.includes('video'));

    const auto = await request('tools/call', { name: 'upgrade_prompt', arguments: { prompt: '帮我做一张音乐节海报' } });
    const autoText = auto.result.content[0].text;
    assert.match(autoText, /<domain_guide id="graphic-design">/);
    assert.match(autoText, /<user_prompt>\n帮我做一张音乐节海报\n<\/user_prompt>/);

    const picked = await request('tools/call', {
      name: 'upgrade_prompt',
      arguments: { prompt: 'make it pop', domain: 'ui-ux', target_tool: 'v0', mode: 'upgrade_and_do' },
    });
    const pickedText = picked.result.content[0].text;
    assert.match(pickedText, /<domain_guide id="ui-ux">/);
    assert.match(pickedText, /目标工具（用户指定）：v0/);
    assert.match(pickedText, /模式：升级后直接做/);

    const none = await request('tools/call', { name: 'upgrade_prompt', arguments: { prompt: '帮我规划三天东京行程' } });
    assert.match(none.result.content[0].text, /没有匹配到/);

    const bad = await request('tools/call', { name: 'upgrade_prompt', arguments: { prompt: 'x', domain: 'cooking' } });
    assert.ok(bad.error || bad.result.isError, 'unknown domain must be rejected');

    const list = await request('tools/call', { name: 'list_domains', arguments: {} });
    assert.equal(list.result.content[0].text.split('\n- ').length, 20);

    const guide = await request('tools/call', { name: 'get_domain_guide', arguments: { domain: 'coding' } });
    assert.match(guide.result.content[0].text, /## 2\. 缺口：谁来补/);

    const prompts = await request('prompts/list');
    assert.deepEqual(prompts.result.prompts.map(p => p.name), ['upgrade']);
    const got = await request('prompts/get', { name: 'upgrade', arguments: { prompt: '写个悬疑短篇' } });
    assert.match(got.result.messages[0].content.text, /<domain_guide id="story">/);

    const resources = await request('resources/list');
    const uris = resources.result.resources.map(r => r.uri);
    assert.ok(uris.includes('upgrader://method'));
    assert.ok(uris.includes('upgrader://domains/video'));
    assert.equal(uris.length, 21);
    const res = await request('resources/read', { uri: 'upgrader://domains/research' });
    assert.match(res.result.contents[0].text, /查资料与调研/);
  } finally {
    child.kill();
  }
});
