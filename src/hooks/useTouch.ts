'use client';

import { useEffect, useRef, RefObject, Dispatch } from 'react';
import { GameAction } from '@/types/game';

interface TouchState {
  startX: number;
  startY: number;
  startTime: number;
}

const SWIPE_THRESHOLD = 30;
const TAP_MAX_MOVE = 10;
const TAP_MAX_DURATION = 200;

export function useTouch(
  targetRef: RefObject<HTMLElement | null>,
  dispatch: Dispatch<GameAction>,
): void {
  const touchRef = useRef<TouchState | null>(null);
  const lastDispatchXRef = useRef<number>(0);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      touchRef.current = { startX: t.clientX, startY: t.clientY, startTime: Date.now() };
      lastDispatchXRef.current = t.clientX;
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (!touchRef.current) return;
      const t = e.touches[0];
      const dx = t.clientX - lastDispatchXRef.current;
      const dy = t.clientY - touchRef.current.startY;

      if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
        dispatch({ type: dx > 0 ? 'MOVE_RIGHT' : 'MOVE_LEFT' });
        lastDispatchXRef.current = t.clientX;
      } else if (dy > SWIPE_THRESHOLD && Math.abs(dy) > Math.abs(dx)) {
        dispatch({ type: 'SOFT_DROP' });
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!touchRef.current) return;
      const duration = Date.now() - touchRef.current.startTime;
      const t = e.changedTouches[0];
      const dx = Math.abs(t.clientX - touchRef.current.startX);
      const dy = Math.abs(t.clientY - touchRef.current.startY);

      if (dx < TAP_MAX_MOVE && dy < TAP_MAX_MOVE && duration < TAP_MAX_DURATION) {
        const rect = (e.target as HTMLElement).getBoundingClientRect();
        const tapX = t.clientX - rect.left;
        dispatch({ type: tapX < rect.width / 2 ? 'ROTATE_LEFT' : 'ROTATE_RIGHT' });
      }

      touchRef.current = null;
    };

    el.addEventListener('touchstart', onTouchStart, { passive: false });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd);

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [targetRef, dispatch]);
}
