import { createHash } from 'node:crypto';

export function hashPassword(password) {
  return createHash('sha256').update(String(password)).digest('hex');
}
