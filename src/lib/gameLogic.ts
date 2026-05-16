import { Board, CurrentPair, Puyo, PuyoColor, ClearGroup, Rotation } from '@/types/game';
import {
  BOARD_ROWS, BOARD_COLS, ROTATION_OFFSETS,
  SPAWN_ROW, SPAWN_COL, COLORS, BUFFER_ROW,
} from '@/lib/constants';

export function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_ROWS }, () =>
    Array.from({ length: BOARD_COLS }, (): Puyo => ({ color: null, isClearing: false, isFalling: false }))
  );
}

export function cloneBoard(board: Board): Board {
  return board.map(row => row.map(cell => ({ ...cell })));
}

export function randomColor(): Exclude<PuyoColor, null> {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

export function getChildPosition(pair: CurrentPair): { row: number; col: number } {
  const offset = ROTATION_OFFSETS[pair.rotation];
  return { row: pair.axisRow + offset.rowDelta, col: pair.axisCol + offset.colDelta };
}

function isValidCell(board: Board, row: number, col: number): boolean {
  if (row < 0 || row >= BOARD_ROWS || col < 0 || col >= BOARD_COLS) return false;
  return board[row][col].color === null;
}

export function isPairValid(board: Board, pair: CurrentPair): boolean {
  const child = getChildPosition(pair);
  return (
    isValidCell(board, pair.axisRow, pair.axisCol) &&
    isValidCell(board, child.row, child.col)
  );
}

export function tryMove(
  board: Board,
  pair: CurrentPair,
  colDelta: number,
  rowDelta: number,
): CurrentPair | null {
  const moved: CurrentPair = {
    ...pair,
    axisRow: pair.axisRow + rowDelta,
    axisCol: pair.axisCol + colDelta,
  };
  return isPairValid(board, moved) ? moved : null;
}

export function rotatePair(
  board: Board,
  pair: CurrentPair,
  direction: 'left' | 'right',
): CurrentPair {
  const newRotation = ((pair.rotation + (direction === 'right' ? 1 : 3)) % 4) as Rotation;
  const rotated: CurrentPair = { ...pair, rotation: newRotation };

  if (isPairValid(board, rotated)) return rotated;

  for (const colKick of [-1, 1]) {
    const kicked: CurrentPair = { ...rotated, axisCol: rotated.axisCol + colKick };
    if (isPairValid(board, kicked)) return kicked;
  }

  return pair;
}

export function hardDropPair(board: Board, pair: CurrentPair): CurrentPair {
  let current = pair;
  for (;;) {
    const moved = tryMove(board, current, 0, 1);
    if (moved === null) break;
    current = moved;
  }
  return current;
}

export function hasLanded(board: Board, pair: CurrentPair): boolean {
  return tryMove(board, pair, 0, 1) === null;
}

export function placePair(board: Board, pair: CurrentPair): Board {
  const newBoard = cloneBoard(board);
  const child = getChildPosition(pair);
  newBoard[child.row][child.col] = { color: pair.childColor, isClearing: false, isFalling: false };
  newBoard[pair.axisRow][pair.axisCol] = { color: pair.axisColor, isClearing: false, isFalling: false };
  return newBoard;
}

export function findGroups(board: Board): ClearGroup[] {
  const visited = Array.from({ length: BOARD_ROWS }, () => new Array(BOARD_COLS).fill(false));
  const groups: ClearGroup[] = [];
  const directions = [
    { r: -1, c: 0 }, { r: 1, c: 0 },
    { r: 0, c: -1 }, { r: 0, c: 1 },
  ];

  for (let row = 0; row < BOARD_ROWS; row++) {
    for (let col = 0; col < BOARD_COLS; col++) {
      if (visited[row][col]) continue;
      const color = board[row][col].color;
      if (color === null) continue;

      const cells: Array<{ row: number; col: number }> = [];
      const queue: Array<{ row: number; col: number }> = [{ row, col }];
      visited[row][col] = true;

      while (queue.length > 0) {
        const current = queue.shift()!;
        cells.push(current);
        for (const dir of directions) {
          const nr = current.row + dir.r;
          const nc = current.col + dir.c;
          if (nr < 0 || nr >= BOARD_ROWS || nc < 0 || nc >= BOARD_COLS) continue;
          if (visited[nr][nc]) continue;
          if (board[nr][nc].color !== color) continue;
          visited[nr][nc] = true;
          queue.push({ row: nr, col: nc });
        }
      }

      if (cells.length >= 4) {
        groups.push({ color, cells });
      }
    }
  }

  return groups;
}

export function markClearing(board: Board, groups: ClearGroup[]): Board {
  const newBoard = cloneBoard(board);
  for (const group of groups) {
    for (const cell of group.cells) {
      newBoard[cell.row][cell.col] = { ...newBoard[cell.row][cell.col], isClearing: true };
    }
  }
  return newBoard;
}

export function applyClearing(board: Board): Board {
  return board.map(row =>
    row.map(cell =>
      cell.isClearing ? { color: null, isClearing: false, isFalling: false } : cell
    )
  );
}

export function applyGravity(board: Board): Board {
  const newBoard = createEmptyBoard();

  for (let col = 0; col < BOARD_COLS; col++) {
    const puyos: Puyo[] = [];
    for (let row = BOARD_ROWS - 1; row >= 0; row--) {
      if (board[row][col].color !== null) {
        puyos.push({ ...board[row][col], isFalling: false });
      }
    }
    let fillRow = BOARD_ROWS - 1;
    for (const puyo of puyos) {
      newBoard[fillRow][col] = puyo;
      fillRow--;
    }
  }

  return newBoard;
}

export function isGameOver(board: Board): boolean {
  return board[BUFFER_ROW][SPAWN_COL].color !== null;
}

export function extractClearingGroups(board: Board): ClearGroup[] {
  const grouped = new Map<string, ClearGroup>();
  for (let row = 0; row < BOARD_ROWS; row++) {
    for (let col = 0; col < BOARD_COLS; col++) {
      const cell = board[row][col];
      if (!cell.isClearing || cell.color === null) continue;
      const key = cell.color;
      if (!grouped.has(key)) {
        grouped.set(key, { color: cell.color, cells: [] });
      }
      grouped.get(key)!.cells.push({ row, col });
    }
  }
  return Array.from(grouped.values());
}
