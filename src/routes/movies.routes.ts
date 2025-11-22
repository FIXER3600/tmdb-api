import { Router } from "express";
import { listMovies, movieDetails, searchMovies } from "../controllers/movies.controller";
import { authGuard } from "../middleware/auth";

export const moviesRouter = Router();
moviesRouter.get('/search', authGuard, searchMovies);
moviesRouter.get('/', authGuard, listMovies);
moviesRouter.get('/:id', authGuard, movieDetails);

