import { pool } from "../config/db";

export async function addFavorite(userId: number, tmdbMovieId: number) {
  await pool.execute(
    'INSERT IGNORE INTO favorites (user_id, tmdb_movie_id) VALUES (?, ?)',
    [userId, tmdbMovieId]
  );
}

export async function removeFavorite(userId: number, tmdbMovieId: number) {
  await pool.execute('DELETE FROM favorites WHERE user_id = ? AND tmdb_movie_id = ?', [
    userId,
    tmdbMovieId,
  ]);
}

export async function listFavorites(userId: number, page = 1, limit = 20) {
  const offset = (page - 1) * limit;
  const [rows] = await pool.query(
    `SELECT tmdb_movie_id
   FROM favorites
   WHERE user_id = ?
   ORDER BY created_at DESC
   LIMIT ${limit} OFFSET ${offset}`,
    [userId]
  );
  const [countRows] = await pool.query('SELECT FOUND_ROWS() as total');
  const total = (countRows as any[])[0].total as number;
  return { items: rows as any[], total };
}
