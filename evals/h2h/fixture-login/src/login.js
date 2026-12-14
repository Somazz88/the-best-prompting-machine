import { users } from './users.js';
import { hashPassword } from './hash.js';

export async function login({ email, password }) {
  const user = users.find(u => u.email === email.trim().toLowerCase());
  if (!user || user.passwordHash !== hashPassword(password)) {
    return { status: 401, body: { error: '邮箱或密码不对' } };
  }
  return {
    status: 200,
    body: {
      id: user.id,
      displayName: user.profile.displayName,
      greeting: `欢迎回来，${user.profile.displayName}`,
    },
  };
}
