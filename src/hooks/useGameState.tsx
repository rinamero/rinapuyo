'use client';

import {
  createContext, useContext, useReducer, useEffect,
  Dispatch, ReactNode,
} from 'react';
import {
  GameState, GameAction, GamePhase,
  CurrentPair, NextPairColors,
} from '@/types/game';
import {
  createEmptyBoard, findGroups, markClearing, applyClearing,
  applyGravity, isGameOver, placePair, rotatePair,
  tryMove, hardDropPair, randomColor,
} from '@/lib/gameLogic';
import { calculateScore } from '@/lib/score';
import { SPAWN_ROW, SPAWN_COL } from '@/lib/constants';

function createInitialPair(): CurrentPair {
  return {
    axisRow: SPAWN_ROW,
    axisCol: SPAWN_COL,
    axisColor: randomColor(),
    childColor: randomColor(),
    rotation: 0,
  };
}

function createNextPairColors(): NextPairColors {
  return { axisColor: randomColor(), childColor: randomColor() };
}

function loadHighScore(): number {
  if (typeof window === 'undefined') return 0;
  return parseInt(localStorage.getItem('puyo-high-score') ?? '0', 10);
}

function saveHighScore(score: number): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('puyo-high-score', String(score));
}

const INITIAL_STATE: GameState = {
  board: createEmptyBoard(),
  currentPair: null,
  nextPair: { axisColor: 'pink', childColor: 'blue' },
  phase: 'idle',
  score: 0,
  highScore: 0,
  chainCount: 0,
  chainDisplay: null,
  previousPhase: null,
};

function spawnPair(nextPair: NextPairColors): CurrentPair {
  return {
    axisRow: SPAWN_ROW,
    axisCol: SPAWN_COL,
    axisColor: nextPair.axisColor,
    childColor: nextPair.childColor,
    rotation: 0,
  };
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {

    case 'START_GAME': {
      return {
        ...INITIAL_STATE,
        board: createEmptyBoard(),
        currentPair: createInitialPair(),
        nextPair: createNextPairColors(),
        phase: 'falling',
        highScore: loadHighScore(),
      };
    }

    case 'PAUSE_TOGGLE': {
      if (state.phase === 'paused') {
        return { ...state, phase: state.previousPhase ?? 'falling', previousPhase: null };
      }
      if (state.phase === 'gameover' || state.phase === 'idle') return state;
      return { ...state, phase: 'paused', previousPhase: state.phase };
    }

    case 'MOVE_LEFT': {
      if (state.phase !== 'falling' || !state.currentPair) return state;
      const moved = tryMove(state.board, state.currentPair, -1, 0);
      return moved ? { ...state, currentPair: moved } : state;
    }

    case 'MOVE_RIGHT': {
      if (state.phase !== 'falling' || !state.currentPair) return state;
      const moved = tryMove(state.board, state.currentPair, 1, 0);
      return moved ? { ...state, currentPair: moved } : state;
    }

    case 'ROTATE_LEFT': {
      if (state.phase !== 'falling' || !state.currentPair) return state;
      return { ...state, currentPair: rotatePair(state.board, state.currentPair, 'left') };
    }

    case 'ROTATE_RIGHT': {
      if (state.phase !== 'falling' || !state.currentPair) return state;
      return { ...state, currentPair: rotatePair(state.board, state.currentPair, 'right') };
    }

    case 'SOFT_DROP': {
      if (state.phase !== 'falling' || !state.currentPair) return state;
      const moved = tryMove(state.board, state.currentPair, 0, 1);
      if (moved) return { ...state, currentPair: moved };
      return { ...state, phase: 'landing' };
    }

    case 'HARD_DROP': {
      if (state.phase !== 'falling' || !state.currentPair) return state;
      const dropped = hardDropPair(state.board, state.currentPair);
      return { ...state, currentPair: dropped, phase: 'landing' };
    }

    case 'TICK': {
      if (state.phase !== 'falling' || !state.currentPair) return state;
      const moved = tryMove(state.board, state.currentPair, 0, 1);
      if (moved) return { ...state, currentPair: moved };
      return { ...state, phase: 'landing' };
    }

    case 'LAND_PAIR': {
      if (!state.currentPair) return state;
      const newBoard = placePair(state.board, state.currentPair);
      const groups = findGroups(newBoard);

      if (groups.length > 0) {
        const markedBoard = markClearing(newBoard, groups);
        return {
          ...state,
          board: markedBoard,
          currentPair: null,
          phase: 'clearing',
          chainCount: 1,
        };
      }

      if (isGameOver(newBoard)) {
        return { ...state, board: newBoard, currentPair: null, phase: 'gameover' };
      }

      return {
        ...state,
        board: newBoard,
        currentPair: spawnPair(state.nextPair),
        nextPair: createNextPairColors(),
        phase: 'falling',
        chainCount: 0,
        chainDisplay: null,
      };
    }

    case 'START_CLEAR': {
      const clearedBoard = applyClearing(state.board);
      const { points } = calculateScore(state.chainCount, action.clearingGroups);
      const newScore = state.score + points;
      return {
        ...state,
        board: clearedBoard,
        score: newScore,
        chainDisplay: state.chainCount,
        phase: 'gravity',
      };
    }

    case 'APPLY_GRAVITY': {
      const newBoard = applyGravity(state.board);
      return { ...state, board: newBoard, phase: 'checking' };
    }

    case 'CHECK_CHAINS': {
      const groups = findGroups(state.board);
      if (groups.length > 0) {
        const markedBoard = markClearing(state.board, groups);
        return {
          ...state,
          board: markedBoard,
          phase: 'clearing',
          chainCount: state.chainCount + 1,
        };
      }

      if (isGameOver(state.board)) {
        return { ...state, phase: 'gameover' };
      }

      return {
        ...state,
        currentPair: spawnPair(state.nextPair),
        nextPair: createNextPairColors(),
        phase: 'falling',
        chainCount: 0,
      };
    }

    case 'GAME_OVER': {
      return { ...state, phase: 'gameover', currentPair: null };
    }

    case 'UPDATE_HIGH_SCORE': {
      const newHigh = Math.max(state.score, state.highScore);
      saveHighScore(newHigh);
      return { ...state, highScore: newHigh };
    }

    default:
      return state;
  }
}

interface GameContextValue {
  state: GameState;
  dispatch: Dispatch<GameAction>;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);

  useEffect(() => {
    dispatch({ type: 'UPDATE_HIGH_SCORE' });
  }, []);

  useEffect(() => {
    if (state.phase === 'gameover') {
      dispatch({ type: 'UPDATE_HIGH_SCORE' });
    }
  }, [state.phase]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGameState(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGameState must be used within GameProvider');
  return ctx;
}
