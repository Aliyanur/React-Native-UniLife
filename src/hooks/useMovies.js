import { useCallback, useEffect, useState } from 'react';
import { searchMovies } from '../services/movieService';
import { SAMPLE_MOVIES } from '../utils/constants';

export default function useMovies(query) {
  const [state, setState] = useState({ movies: SAMPLE_MOVIES, loading: false, error: '' });
  useEffect(() => { let current = true; const timer = setTimeout(async () => { setState(s => ({ ...s, loading: true, error: '' })); try { const movies = await searchMovies(query || ''); if (current) setState({ movies, loading: false, error: '' }); } catch (error) { if (current) setState(s => ({ ...s, loading: false, error: error.message })); } }, 300); return () => { current = false; clearTimeout(timer); }; }, [query]);
  const clearError = useCallback(() => setState(s => ({ ...s, error: '' })), []);
  return { ...state, clearError };
}
