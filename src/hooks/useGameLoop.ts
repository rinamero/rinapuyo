'use client';

import { useEffect, useRef, Dispatch } from 'react';
import { GameAction, GamePhase, Board } from '@/types/game';
import { extractClearingGroups } from '@/lib/gameLogic';
import {
  FALL_INTERVAL_MS, SOFT_DROP_MS,
  CLEAR_ANIMATION_MS, GRAVITY_ANIMATION_MS,
} from '@/lib/constants';

interface UseGameLoopOptions {
  phase: GamePhase;
  board: Board;
  isSoftDropping: boolean;
  dispatch: Dispatch<GameAction>;
}

export function useGameLoop({ phase, board, isSoftDropping, dispatch }: UseGameLoopOptions): void {
  const phaseRef = useRef(phase);
  const boardRef = useRef(board);
  phaseRef.current = phase;
  boardRef.current = board;

  // falling: 定期ティック
  useEffect(() => {
    if (phase !== 'falling') return;
    const interval = isSoftDropping ? SOFT_DROP_MS : FALL_INTERVAL_MS;
    const id = setInterval(() => {
      if (phaseRef.current === 'falling') dispatch({ type: 'TICK' });
    }, interval);
    return () => clearInterval(id);
  }, [phase, isSoftDropping, dispatch]);

  // landing: 即座に配置
  useEffect(() => {
    if (phase !== 'landing') return;
    dispatch({ type: 'LAND_PAIR' });
  }, [phase, dispatch]);

  // clearing: アニメーション後に消去実行
  useEffect(() => {
    if (phase !== 'clearing') return;
    const groups = extractClearingGroups(boardRef.current);
    const id = setTimeout(() => {
      if (phaseRef.current === 'clearing') {
        dispatch({ type: 'START_CLEAR', clearingGroups: groups });
      }
    }, CLEAR_ANIMATION_MS);
    return () => clearTimeout(id);
  }, [phase, dispatch]);

  // gravity: アニメーション後に重力適用
  useEffect(() => {
    if (phase !== 'gravity') return;
    const id = setTimeout(() => {
      if (phaseRef.current === 'gravity') dispatch({ type: 'APPLY_GRAVITY' });
    }, GRAVITY_ANIMATION_MS);
    return () => clearTimeout(id);
  }, [phase, dispatch]);

  // checking: 即座に連鎖チェック
  useEffect(() => {
    if (phase !== 'checking') return;
    dispatch({ type: 'CHECK_CHAINS' });
  }, [phase, dispatch]);
}
