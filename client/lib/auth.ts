import { sql } from './db';
import * as bcrypt from 'bcryptjs';

export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function getUserByUsername(username: string) {
  const result = await sql`
    SELECT id, username, email, password_hash, created_at FROM users WHERE username = ${username}
  `;
  return result[0] || null;
}

export async function createUser(username: string, email: string, password: string) {
  try {
    const passwordHash = await hashPassword(password);
    const result = await sql`
      INSERT INTO users (username, email, password_hash)
      VALUES (${username}, ${email}, ${passwordHash})
      RETURNING id, username, email, created_at
    `;
    return result[0];
  } catch (error: any) {
    if (error.code === '23505') { // Unique constraint violation
      throw new Error('Username or email already exists');
    }
    throw error;
  }
}

export async function authenticateUser(username: string, password: string) {
  const user = await getUserByUsername(username);
  if (!user) {
    return null;
  }

  const isPasswordValid = await verifyPassword(password, user.password_hash);
  if (!isPasswordValid) {
    return null;
  }

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    createdAt: user.created_at,
  };
}
