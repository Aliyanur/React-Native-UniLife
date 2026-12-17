import { describe, it, expect, jest } from '@jest/globals';
import React from 'react';
import { act, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react-native';
import { AppProvider } from '../src/context/AppContext';
import { Button } from '../src/components/common/UI';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useStorage } from '../src/hooks';
import { getGameStatus, getWinner, playMove } from '../src/utils/gameLogic';
import { validateTask } from '../src/utils/validation';
import { INITIAL_TASKS, SAMPLE_MOVIES } from '../src/utils/constants';
import { reducer } from '../src/context/AppContext';
import { searchMovies } from '../src/services/movieService';

describe('task form validation', () => {
  it('requires a useful title and validates date format', () => {
    expect(validateTask({ title: '  ', dueDate: '' })).toEqual({ title: 'Add a task title.' });
    expect(validateTask({ title: 'AB', dueDate: 'tomorrow' })).toEqual({ title: 'Use at least 3 characters.', dueDate: 'Use YYYY-MM-DD.' });
    expect(validateTask({ title: 'Write essay', dueDate: '2026-12-22' })).toEqual({});
  });
});

describe('reusable controls', () => {
  it('fires a button action when pressed', async () => {
    const onPress = jest.fn();
    await render(<AppProvider><Button title="Save task" onPress={onPress} /></AppProvider>);
    await fireEvent.press(screen.getByText('Save task'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('local storage hook', () => {
  it('loads saved state and persists updates', async () => {
    AsyncStorage.getItem.mockResolvedValueOnce(JSON.stringify('saved value'));
    const { result } = await renderHook(() => useStorage('@test/key', 'initial value'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.value).toBe('saved value');
    await act(async () => { await result.current.save('updated value'); });
    expect(AsyncStorage.setItem).toHaveBeenCalledWith('@test/key', JSON.stringify('updated value'));
  });
});

describe('global state reducer', () => {
  it('adds, completes, edits, and deletes tasks', () => {
    let state = { tasks: INITIAL_TASKS, favoriteMovies: [], favoriteQuotes: [] };
    state = reducer(state, { type: 'TASK_ADD', task: { id: 'new', title: 'Study', completed: false } });
    state = reducer(state, { type: 'TASK_TOGGLE', id: 'new' });
    expect(state.tasks.find(task => task.id === 'new').completed).toBe(true);
    state = reducer(state, { type: 'TASK_UPDATE', task: { id: 'new', title: 'Study biology', completed: true } });
    expect(state.tasks.find(task => task.id === 'new').title).toBe('Study biology');
    state = reducer(state, { type: 'TASK_DELETE', id: 'new' });
    expect(state.tasks.some(task => task.id === 'new')).toBe(false);
  });

  it('toggles movie and quote favorites without duplicates', () => {
    let state = { tasks: [], favoriteMovies: [], favoriteQuotes: [] };
    const movie = SAMPLE_MOVIES[0]; const quote = { id: 'q', text: 'Keep going', author: 'UniLife' };
    state = reducer(state, { type: 'MOVIE_TOGGLE', movie });
    state = reducer(state, { type: 'QUOTE_TOGGLE', quote });
    expect(state.favoriteMovies).toHaveLength(1); expect(state.favoriteQuotes).toHaveLength(1);
    state = reducer(state, { type: 'MOVIE_TOGGLE', movie });
    state = reducer(state, { type: 'QUOTE_TOGGLE', quote });
    expect(state.favoriteMovies).toHaveLength(0); expect(state.favoriteQuotes).toHaveLength(0);
  });
});

describe('movie service', () => {
  it('filters local sample movies when no API key is available', async () => {
    const results = await searchMovies('inception', '');
    expect(results).toHaveLength(1); expect(results[0].title).toBe('Inception');
  });

  it('maps TMDB results and surfaces API errors', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce({ ok: true, json: async () => ({ results: [{ id: 8, title: 'Test film', poster_path: '/poster.jpg' }] }) });
    const results = await searchMovies('test', 'test-key');
    expect(results[0].id).toBe('8'); expect(results[0].poster_path).toContain('/poster.jpg');
    global.fetch = jest.fn().mockResolvedValueOnce({ ok: false, status: 401 });
    await expect(searchMovies('test', 'bad-key')).rejects.toThrow('TMDB rejected the API key');
  });
});

describe('Tic-Tac-Toe rules', () => {
  it('detects a winning line', () => {
    const board = ['X','X','X','O','O',null,null,null,null];
    expect(getWinner(board)).toEqual({ player: 'X', line: [0,1,2] });
    expect(getGameStatus(board).type).toBe('win');
  });

  it('detects a draw and blocks moves after game end', () => {
    const board = ['X','O','X','X','O','O','O','X','X'];
    expect(getGameStatus(board).type).toBe('draw');
    expect(playMove(board, 0)).toEqual(board);
  });

  it('alternates players and ignores occupied squares', () => {
    const first = playMove(Array(9).fill(null), 4); const same = playMove(first, 4); const second = playMove(same, 0);
    expect(first[4]).toBe('X'); expect(same).toEqual(first); expect(second[0]).toBe('O');
  });
});
