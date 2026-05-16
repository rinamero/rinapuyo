'use client';

import { useRef, useMemo } from 'react';
import { Board, CurrentPair, GamePhase, Puyo, GameAction } from '@/types/game';
import { hardDropPair, getChildPosition } from '@/lib/gameLogic';
import { VISIBLE_ROWS } from '@/lib/constants';
import { PuyoCell } from './PuyoCell';
import { useTouch } from '@/hooks/useTouch';
import { Dispatch } from 'react';

interface GameBoardProps {
  board: Board;
  currentPair: CurrentPair | null;
  phase: GamePhase;
  dispatch: Dispatch<GameAction>;
}

interface DisplayCell {
  puyo: Puyo;
  isActive: boolean;
  isGhost: boolean;
}

function buildDisplayBoard(board: Board, currentPair: CurrentPair | null): DisplayCell[][] {
  const display: DisplayCell[][] = board.slice(1, 1 + VISIBLE_ROWS).map(row =>
    row.map(puyo => ({ puyo: { ...puyo }, isActive: false, isGhost: false }))
  );

  if (!currentPair) return display;

  const ghostPair  = hardDropPair(board, currentPair);
  const ghostChild = getChildPosition(ghostPair);

  for (const pos of [
    { row: ghostPair.axisRow, col: ghostPair.axisCol },
    { row: ghostChild.row,    col: ghostChild.col },
  ]) {
    const dr = pos.row - 1;
    if (dr >= 0 && dr < VISIBLE_ROWS) {
      const color = (pos.row === ghostPair.axisRow && pos.col === ghostPair.axisCol)
        ? currentPair.axisColor : currentPair.childColor;
      display[dr][pos.col] = { puyo: { color, isClearing: false, isFalling: false }, isActive: false, isGhost: true };
    }
  }

  const child = getChildPosition(currentPair);
  for (const pos of [
    { row: currentPair.axisRow, col: currentPair.axisCol, color: currentPair.axisColor },
    { row: child.row,           col: child.col,           color: currentPair.childColor },
  ]) {
    const dr = pos.row - 1;
    if (dr >= 0 && dr < VISIBLE_ROWS) {
      display[dr][pos.col] = { puyo: { color: pos.color, isClearing: false, isFalling: false }, isActive: true, isGhost: false };
    }
  }

  return display;
}

export function GameBoard({ board, currentPair, phase, dispatch }: GameBoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  useTouch(boardRef, dispatch);

  const displayBoard = useMemo(
    () => buildDisplayBoard(board, phase === 'falling' ? currentPair : null),
    [board, currentPair, phase]
  );

  return (
    <div ref={boardRef} className="rainbow-frame">
      <div
        className={`game-board-grid rounded-[17px] overflow-hidden ${phase === 'gameover' ? 'animate-board-gameover' : ''}`}
        style={{ background: 'linear-gradient(170deg, #fdf8ff 0%, #f5eeff 100%)' }}
      >
        {displayBoard.map((row, rowIdx) =>
          row.map((cell, colIdx) => (
            <PuyoCell
              key={`${rowIdx}-${colIdx}`}
              puyo={cell.puyo}
              isActive={cell.isActive}
              isGhost={cell.isGhost}
              zIndex={VISIBLE_ROWS - rowIdx}
            />
          ))
        )}
      </div>
    </div>
  );
}
