import { hashPassword } from './hash.js';

// Demo data. In production these rows come from the database.
export const users = [
  { id: 1, email: 'amy@example.com', passwordHash: hashPassword('amy-pass'), profile: { displayName: 'Amy Chen' } },
  { id: 2, email: 'ben@example.com', passwordHash: hashPassword('ben-pass'), profile: { displayName: 'Ben' } },
  // Imported from the old shop system in 2023; those accounts never got a profile row.
  { id: 3, email: 'old.customer@example.com', passwordHash: hashPassword('old-pass'), profile: null },
];
