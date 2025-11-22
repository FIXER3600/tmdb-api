import { pool } from '../config/db';
import { User } from '../models/user';

export async function createUser(name: string, email: string, passwordHash: string) {
  const [result] = await pool.execute(
    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
    [name, email, passwordHash]
  );
  return (result as any).insertId as number;
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  if ((rows as any[]).length === 0) return null;
  const row = (rows as any[])[0];
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    passwordHash: row.password_hash,
    createdAt: row.created_at,
  } as User;
}

