export interface Movie {
  id: number;
  title: string;
  release_date: string;
  overview: string;
  poster_path: string | null;
}

export interface MoviesResponse {
  page: number;
  total_pages: number;
  results: Movie[];
}

