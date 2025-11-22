import { pool } from "../config/db";

export async function logLogin(userId: number, ip: string | undefined, userAgent: string | undefined) {
  await pool.execute(
    'INSERT INTO login_logs (user_id, ip, user_agent) VALUES (?, ?, ?)',
    [userId, ip || null, userAgent || null]
  );
}

export async function listLoginLogs(userId: number, page = 1, limit = 20) {
  const offset = (page - 1) * limit;
  const sql = `
  SELECT * 
  FROM login_logs
  WHERE user_id = ? 
  ORDER BY logged_at DESC 
  LIMIT ${Number(limit)} OFFSET ${Number(offset)}
`;
  const [rows] = await pool.query(sql, [userId]);
  const [countRows] = await pool.query('SELECT FOUND_ROWS() as total');
  const total = (countRows as any[])[0].total as number;
  return { loginLogs: rows as any[], total };
}
