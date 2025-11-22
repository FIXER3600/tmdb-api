import { pool } from "../config/db";

export async function logView(userId: number, tmdbMovieId: number) {
  await pool.execute('INSERT INTO view_logs (user_id, tmdb_movie_id) VALUES (?, ?)', [
    userId,
    tmdbMovieId,
  ]);
}

export async function listViewLogs(userId: number, page = 1, limit = 20) {
  const offset = (page - 1) * limit;
  const sql = `
  SELECT * 
  FROM view_logs 
  WHERE user_id = ? 
  ORDER BY viewed_at DESC 
  LIMIT ${Number(limit)} OFFSET ${Number(offset)}
`;

  const [rows] = await pool.query(sql, [userId]);
  const [countRows] = await pool.query('SELECT FOUND_ROWS() as total');
  const total = (countRows as any[])[0].total as number;
  return { viewLogs: rows as any[], total };
}

