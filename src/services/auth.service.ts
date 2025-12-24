import bcrypt from 'bcrypt';
import { pool } from '../config/database';
import { generateTokens, verifyAccessToken, verifyRefreshToken } from '../config/jwt';
import { User, TokenPayload } from '../types/auth.types';

const SALT_ROUNDS = 10;

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function comparePasswords(plainPassword: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(plainPassword, hashedPassword);
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const query = `
    SELECT id, email, name, role, password
    FROM admins
    WHERE email = $1
  `;

  const result = await pool.query(query, [email]);

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0];
}

export async function findUserById(id: string): Promise<User | null> {
  const query = `
    SELECT id, email, name, role
    FROM admins
    WHERE id = $1
  `;

  const result = await pool.query(query, [id]);

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0];
}

export { generateTokens, verifyAccessToken, verifyRefreshToken };
