'use client';

import { useCallback } from 'react';
import { GameProvider, useGameState } from '@/hooks/useGameState';
import { useGameLoop } from '@/hooks/useGameLoop';
import { useKeyboard } from '@/hooks/useKeyboard';
import { GameBoard } from '@/components/game/GameBoard';
import { NextPuyo } from '@/components/game/NextPuyo';
import { ScorePanel } from '@/components/game/ScorePanel';
import { GameOverlay } from '@/components/game/GameOverlay';

function Game() {
  const { state, dispatch } = useGameState();
  const { phase, board, currentPair, nextPair, score, highScore, chainDisplay } = state;

  useGameLoop({ phase, board, isSoftDropping: false, dispatch });
  useKeyboard(dispatch);

  const handleStart  = useCallback(() => dispatch({ type: 'START_GAME'    }), [dispatch]);
  const handleResume = useCallback(() => dispatch({ type: 'PAUSE_TOGGLE'  }), [dispatch]);

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #fff5f9 0%, #f8f2ff 50%, #f0f8ff 100%)' }}
    >
      {/* 背景デコレーション（パステル） */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-pink-100/60 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-purple-100/60 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-50/40 blur-3xl" />
      </div>

      {/* ゲームエリア */}
      <div className="relative flex items-start gap-4 z-10">
        {/* 左: スコア */}
        <div className="flex flex-col gap-3 pt-1">
          <ScorePanel score={score} highScore={highScore} chainDisplay={chainDisplay} />
        </div>

        {/* 中央: ボード + オーバーレイ */}
        <div className="relative">
          <GameBoard board={board} currentPair={currentPair} phase={phase} dispatch={dispatch} />
          <GameOverlay
            phase={phase}
            score={score}
            highScore={highScore}
            onStart={handleStart}
            onResume={handleResume}
          />
        </div>

        {/* 右: NEXT + 操作ガイド */}
        <div className="flex flex-col gap-3 pt-1">
          <NextPuyo nextPair={nextPair} />
          <div className="pop-panel p-3 text-center">
            <p className="text-[10px] text-gray-400 leading-relaxed font-medium">
              P / Esc<br />ポーズ
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <GameProvider>
      <Game />
    </GameProvider>
  );
}
