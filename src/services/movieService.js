import { SAMPLE_MOVIES } from '../utils/constants';
const API_ROOT = 'https://api.themoviedb.org/3';
const imageUrl = (path) => path ? (path.startsWith('http') ? path : `https://image.tmdb.org/t/p/w500${path}`) : null;
function normalize(movie) { return { ...movie, id: String(movie.id), poster_path: imageUrl(movie.poster_path) }; }
export async function searchMovies(query, apiKey = process.env.EXPO_PUBLIC_TMDB_API_KEY) {
  if (!query.trim()) return SAMPLE_MOVIES;
  if (!apiKey) return SAMPLE_MOVIES.filter(movie => movie.title.toLowerCase().includes(query.trim().toLowerCase()));
  const response = await fetch(`${API_ROOT}/search/movie?api_key=${encodeURIComponent(apiKey)}&query=${encodeURIComponent(query)}&include_adult=false`);
  if (!response.ok) throw new Error(response.status === 401 ? 'TMDB rejected the API key. Check your .env configuration.' : `Movie search failed (${response.status}).`);
  const data = await response.json(); return (data.results || []).map(normalize);
}
export async function getMovieDetails(id, apiKey = process.env.EXPO_PUBLIC_TMDB_API_KEY) {
  if (!apiKey) return SAMPLE_MOVIES.find(movie => String(movie.id) === String(id)) || SAMPLE_MOVIES[0];
  const response = await fetch(`${API_ROOT}/movie/${encodeURIComponent(id)}?api_key=${encodeURIComponent(apiKey)}`);
  if (!response.ok) throw new Error(`Could not load movie details (${response.status}).`);
  return normalize(await response.json());
}
export const hasMovieApiKey = Boolean(process.env.EXPO_PUBLIC_TMDB_API_KEY);
