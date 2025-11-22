import { Router } from "express";
import { addFav, listFavs, removeFav } from "../controllers/favorites.controller";
import { authGuard } from "../middleware/auth";

export const favoritesRouter = Router();
favoritesRouter.get('/', authGuard, listFavs);
favoritesRouter.post('/:id', authGuard, addFav);
favoritesRouter.delete('/:id', authGuard, removeFav);
