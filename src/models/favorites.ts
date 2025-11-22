export interface Favorite {
  id: number;
  userId: number;
  tmdbMovieId: number;
  createdAt: Date;
}

export interface FavoritesResponse {
  page: number;
  total: number;
  results: Favorite[];
}

