'use client';

import { useEffect, useRef, useCallback, Dispatch } from 'react';
import { GameAction } from '@/types/game';

export function useKeyboard(dispatch: Dispatch<GameAction>): void {
  const softDropRef = useRef(false);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const gameKeys = ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', ' ', 'z', 'Z', 'x', 'X'];
    if (gameKeys.includes(e.key)) e.preventDefault();

    switch (e.key) {
      case 'ArrowLeft':
      case 'a':
      case 'A':
        dispatch({ type: 'MOVE_LEFT' });
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        dispatch({ type: 'MOVE_RIGHT' });
        break;
      case 'ArrowDown':
        if (!softDropRef.current) {
          softDropRef.current = true;
          dispatch({ type: 'SOFT_DROP' });
        }
        break;
      case 'z':
      case 'Z':
        dispatch({ type: 'ROTATE_LEFT' });
        break;
      case 'x':
      case 'X':
      case 'ArrowUp':
        dispatch({ type: 'ROTATE_RIGHT' });
        break;
      case ' ':
        dispatch({ type: 'HARD_DROP' });
        break;
      case 'p':
      case 'P':
      case 'Escape':
        dispatch({ type: 'PAUSE_TOGGLE' });
        break;
    }
  }, [dispatch]);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      softDropRef.current = false;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);
}
