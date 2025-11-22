import { Movie, MoviesResponse } from "../models/movie";
import { logView } from "../repositories/viewLogRepo";
import { paginationSchema } from "../schemas/pagination";
import { tmdb } from "../services/tmdb";
import { Request, Response } from 'express';

export async function searchMovies(req: Request, res: Response) {
  const query = String(req.query.q || '');
  const { page, limit } = paginationSchema.parse({
    page: req.query.page,
    limit: req.query.limit,
  });
  if (!query) return res.status(400).json({ error: 'Missing query param q' });

  const data = await tmdb.searchMovies(query, page);
  res.set('X-Total-Count', String(data.total_results ?? 0));
  res.json({ page, total_pages: data.total_pages, results: data.results.slice(0, limit) });
}

export async function listMovies(req: Request, res: Response<MoviesResponse>) {
  const { page, limit } = paginationSchema.parse({
    page: req.query.page,
    limit: req.query.limit,
  });
  const data = await tmdb.listPopular(page);
  res.set('X-Total-Count', String(data.total_results ?? 0));
  res.json({ page, total_pages: data.total_pages, results: data.results.slice(0, limit) });
}

export async function movieDetails(req: Request, res: Response<Movie[]>) {
  const id = Number(req.params.id);
  const data = await tmdb.getDetails(id);
  const userId = (req as any).userId;
  if (userId) await logView(userId, id);
  res.json(data);
}

