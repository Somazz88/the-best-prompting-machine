import { createServer } from 'node:http';
import { readFile, appendFile } from 'node:fs/promises';
import { login } from './login.js';

const root = new URL('../', import.meta.url);

export async function handle(method, url, body) {
  if (method === 'POST' && url === '/api/login') {
    try {
      return await login(body);
    } catch (err) {
      await appendFile(new URL('logs/server.log', root),
        `${new Date().toISOString()} POST /api/login 500 ${err.stack}\n`);
      return { status: 500, body: { error: '服务器出错了' } };
    }
  }
  return { status: 404, body: { error: 'not found' } };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop())) {
  createServer(async (req, res) => {
    if (req.method === 'GET' && req.url === '/login.html') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(await readFile(new URL('public/login.html', root)));
    }
    let raw = '';
    for await (const chunk of req) raw += chunk;
    let body = {};
    try { body = raw ? JSON.parse(raw) : {}; } catch { body = {}; }
    const out = await handle(req.method, req.url, body);
    res.writeHead(out.status, { 'content-type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(out.body));
  }).listen(3000, () => console.log('http://localhost:3000/login.html'));
}
