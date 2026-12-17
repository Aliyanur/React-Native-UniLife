import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { INITIAL_TASKS, QUOTES, STORAGE_KEY } from '../utils/constants';
import { validateTask } from '../utils/validation';

const AppContext = createContext(null);
const initialState = { hydrated: false, tasks: INITIAL_TASKS, favoriteMovies: [], favoriteQuotes: [], profile: { name: 'Nurai', major: 'Business Administration', year: '3rd year', email: 'nuray@university.edu', avatar: null }, theme: { mode: 'light' }, preferences: { notifications: false } };
export function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE': return { ...initialState, ...action.payload, profile: { ...initialState.profile, ...action.payload.profile, name: 'Nurai' }, hydrated: true };
    case 'HYDRATE': return { ...initialState, ...action.payload, profile: { ...initialState.profile, ...action.payload.profile, name: 'Nurai', email: 'nuray@university.edu' }, hydrated: true };
    case 'TASK_ADD': return { ...state, tasks: [action.task, ...state.tasks] };
    case 'TASK_UPDATE': return { ...state, tasks: state.tasks.map(task => task.id === action.task.id ? action.task : task) };
    case 'TASK_DELETE': return { ...state, tasks: state.tasks.filter(task => task.id !== action.id) };
    case 'TASK_TOGGLE': return { ...state, tasks: state.tasks.map(task => task.id === action.id ? { ...task, completed: !task.completed } : task) };
    case 'MOVIE_TOGGLE': return { ...state, favoriteMovies: state.favoriteMovies.some(item => item.id === action.movie.id) ? state.favoriteMovies.filter(item => item.id !== action.movie.id) : [action.movie, ...state.favoriteMovies] };
    case 'QUOTE_TOGGLE': return { ...state, favoriteQuotes: state.favoriteQuotes.some(item => item.id === action.quote.id) ? state.favoriteQuotes.filter(item => item.id !== action.quote.id) : [action.quote, ...state.favoriteQuotes] };
    case 'PROFILE_UPDATE': return { ...state, profile: { ...state.profile, ...action.profile } };
    case 'THEME_SET': return { ...state, theme: { mode: action.mode } };
    case 'PREFERENCE_SET': return { ...state, preferences: { ...state.preferences, [action.key]: action.value } };
    case 'RESET': return { ...initialState, tasks: [], profile: { ...initialState.profile, major: '', year: '', avatar: null }, hydrated: true };
    default: return state;
  }
}
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  useEffect(() => { let active = true; (async () => { try { const saved = await AsyncStorage.getItem(STORAGE_KEY); if (active) dispatch({ type: 'HYDRATE', payload: saved ? JSON.parse(saved) : {} }); } catch { if (active) dispatch({ type: 'HYDRATE', payload: {} }); } })(); return () => { active = false; }; }, []);
  useEffect(() => { if (state.hydrated) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ tasks: state.tasks, favoriteMovies: state.favoriteMovies, favoriteQuotes: state.favoriteQuotes, profile: state.profile, theme: state.theme, preferences: state.preferences })).catch(() => {}); }, [state]);
  const addTask = useCallback(values => { const errors = validateTask(values); if (Object.keys(errors).length) return errors; dispatch({ type: 'TASK_ADD', task: { ...values, id: `${Date.now()}`, title: values.title.trim(), completed: false } }); return null; }, []);
  const updateTask = useCallback(values => { const errors = validateTask(values); if (Object.keys(errors).length) return errors; dispatch({ type: 'TASK_UPDATE', task: { ...values, title: values.title.trim() } }); return null; }, []);
  const value = useMemo(() => ({ ...state, dispatch, addTask, updateTask, deleteTask: id => dispatch({ type: 'TASK_DELETE', id }), toggleTask: id => dispatch({ type: 'TASK_TOGGLE', id }), toggleMovie: movie => dispatch({ type: 'MOVIE_TOGGLE', movie }), toggleQuote: quote => dispatch({ type: 'QUOTE_TOGGLE', quote }), updateProfile: profile => dispatch({ type: 'PROFILE_UPDATE', profile }), setTheme: mode => dispatch({ type: 'THEME_SET', mode }), setPreference: (key, value) => dispatch({ type: 'PREFERENCE_SET', key, value }), clearData: async () => { await AsyncStorage.multiRemove([STORAGE_KEY, '@unilife/movie-query']); dispatch({ type: 'RESET' }); }, quotes: QUOTES }), [state, addTask, updateTask]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp() { const context = useContext(AppContext); if (!context) throw new Error('useApp must be used inside AppProvider'); return context; }
export const useTasks = () => { const { tasks, addTask, updateTask, deleteTask, toggleTask } = useApp(); return { tasks, addTask, updateTask, deleteTask, toggleTask }; };
export const useFavorites = () => { const app = useApp(); return { favoriteMovies: app.favoriteMovies, favoriteQuotes: app.favoriteQuotes, toggleMovie: app.toggleMovie, toggleQuote: app.toggleQuote }; };
export const useTheme = () => { const { theme, setTheme } = useApp(); return { theme, setTheme }; };
