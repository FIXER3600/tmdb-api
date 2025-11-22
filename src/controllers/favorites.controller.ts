import { addFavorite, listFavorites, removeFavorite } from "../repositories/favoriteRepo";
import { Request, Response } from 'express';
import { tmdb } from "../services/tmdb";
import { FavoritesResponse } from "../models/favorites";

export async function addFav(req: Request, res: Response) {
  const userId = (req as any).userId as number;
  const id = Number(req.params.id);
  await addFavorite(userId, id);
  res.status(201).json({ tmdb_movie_id: id });
}

export async function listFavs(req: Request, res: Response<FavoritesResponse>) {
  const userId = (req as any).userId as number;
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 20);
  const { items, total } = await listFavorites(userId, page, limit);
  const results = await Promise.all(
    (items as any[]).map((r) => tmdb.getDetails(Number(r.tmdb_movie_id)))
  );
  res.set('X-Total-Count', String(total));
  res.json({ page, total, results });
}

export async function removeFav(req: Request, res: Response) {
  const userId = (req as any).userId as number;
  const id = Number(req.params.id);
  await removeFavorite(userId, id);
  res.status(204).send();
}
