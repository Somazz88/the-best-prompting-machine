import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../src/server.js';

test('existing customer can log in', async () => {
  const r = await handle('POST', '/api/login', { email: 'amy@example.com', password: 'amy-pass' });
  assert.equal(r.status, 200);
  assert.equal(r.body.displayName, 'Amy Chen');
});

test('email is matched without case or spaces', async () => {
  const r = await handle('POST', '/api/login', { email: '  Ben@Example.com ', password: 'ben-pass' });
  assert.equal(r.status, 200);
});

test('wrong password is rejected', async () => {
  const r = await handle('POST', '/api/login', { email: 'amy@example.com', password: 'nope' });
  assert.equal(r.status, 401);
});
