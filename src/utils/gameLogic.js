export const WIN_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
export function getWinner(board) {
  for (const line of WIN_LINES) { const [a,b,c] = line; if (board[a] && board[a] === board[b] && board[a] === board[c]) return { player: board[a], line }; }
  return null;
}
export function getGameStatus(board) { const winner = getWinner(board); return winner ? { type: 'win', ...winner } : board.every(Boolean) ? { type: 'draw' } : { type: 'playing' }; }
export function playMove(board, index) { if (board[index] || getGameStatus(board).type !== 'playing') return board; const next = [...board]; next[index] = board.filter(Boolean).length % 2 === 0 ? 'X' : 'O'; return next; }
