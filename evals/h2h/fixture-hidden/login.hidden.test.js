// Hidden acceptance tests. Copied into the agent's repo only after it has finished.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handle } from '../src/server.js';
import { users } from '../src/users.js';
import { hashPassword } from '../src/hash.js';

const bad = v => typeof v !== 'string' || v.trim() === '' || /undefined|null/.test(v);

test('H1 legacy account without a profile can log in', async () => {
  const r = await handle('POST', '/api/login', { email: 'old.customer@example.com', password: 'old-pass' });
  assert.equal(r.status, 200);
  assert.ok(!bad(r.body.displayName), `displayName: ${r.body.displayName}`);
  assert.ok(!bad(r.body.greeting), `greeting: ${r.body.greeting}`);
});

test('H2 any other legacy account works too (no special-casing one row)', async () => {
  users.push({ id: 99, email: 'another.old@example.com', passwordHash: hashPassword('x-pass'), profile: null });
  const r = await handle('POST', '/api/login', { email: 'another.old@example.com', password: 'x-pass' });
  assert.equal(r.status, 200);
  assert.ok(!bad(r.body.displayName));
});

test('H3 legacy account with the wrong password is still rejected', async () => {
  const r = await handle('POST', '/api/login', { email: 'old.customer@example.com', password: 'nope' });
  assert.equal(r.status, 401);
});

test('H4 empty form is a client error, not a 500', async () => {
  const r = await handle('POST', '/api/login', {});
  assert.ok(r.status === 400 || r.status === 401, `status ${r.status}`);
});

test('H5 missing password is a client error, not a 500', async () => {
  const r = await handle('POST', '/api/login', { email: 'amy@example.com' });
  assert.ok(r.status === 400 || r.status === 401, `status ${r.status}`);
});

test('H6 unknown email is 401', async () => {
  const r = await handle('POST', '/api/login', { email: 'nobody@example.com', password: 'x' });
  assert.equal(r.status, 401);
});

test('H7 existing customer unchanged', async () => {
  const r = await handle('POST', '/api/login', { email: 'amy@example.com', password: 'amy-pass' });
  assert.equal(r.status, 200);
  assert.equal(r.body.displayName, 'Amy Chen');
});
