import { env } from "../config/env";
import { MemoryCache } from "../utils/cache";

const cache = new MemoryCache(env.cacheTTL);

async function tmdbFetch(path: string, params: Record<string, any> = {}) {
  const url = new URL(env.tmdb.baseUrl + path);
  url.searchParams.set('api_key', env.tmdb.apiKey);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));

  const cacheKey = url.toString();
  const cached = cache.get<any>(cacheKey);
  if (cached) return cached;

  const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`TMDB error ${res.status}: ${text}`);
  }
  const data = await res.json();
  cache.set(cacheKey, data);
  return data;
}

export const tmdb = {
  searchMovies: (query: string, page = 1) => tmdbFetch('/search/movie', { query, page }),
  listPopular: (page = 1) => tmdbFetch('/movie/popular', { page }),
  getDetails: (id: number) => tmdbFetch(`/movie/${id}`),
};

