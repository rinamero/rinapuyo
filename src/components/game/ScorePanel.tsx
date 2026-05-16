'use client';

import { useEffect, useRef, useState } from 'react';

interface ScorePanelProps {
  score: number;
  highScore: number;
  chainDisplay: number | null;
}

const CHAIN_LABELS: Record<number, string> = {
  2: '2れんさ!!', 3: '3れんさ!!!', 4: '4れんさ!!!!', 5: '5れんさ!!!!!',
  6: '6れんさ!!!!!!', 7: '7れんさ!!!!!!!'
};

export function ScorePanel({ score, highScore, chainDisplay }: ScorePanelProps) {
  const [bump, setBump] = useState(false);
  const prevRef = useRef(score);

  useEffect(() => {
    if (score !== prevRef.current) {
      prevRef.current = score;
      setBump(true);
      const id = setTimeout(() => setBump(false), 320);
      return () => clearTimeout(id);
    }
  }, [score]);

  const chainLabel = chainDisplay != null
    ? (CHAIN_LABELS[chainDisplay] ?? `${chainDisplay}れんさ!`)
    : null;

  return (
    <div className="pop-panel p-4 flex flex-col gap-4 min-w-[112px]">
      {/* スコア */}
      <div>
        <p className="text-[10px] font-bold tracking-widest text-pink-400 uppercase mb-1">Score</p>
        <p key={score} className={`text-xl font-black tabular-nums text-purple-700 ${bump ? 'animate-score-bump' : ''}`}>
          {score.toLocaleString()}
        </p>
      </div>

      {/* ハイスコア */}
      <div>
        <p className="text-[10px] font-bold tracking-widest text-pink-400 uppercase mb-1">Best ⭐</p>
        <p className="text-sm font-bold tabular-nums text-purple-400">
          {highScore.toLocaleString()}
        </p>
      </div>

      {/* 連鎖表示 */}
      <div className="h-10 flex items-center justify-center overflow-hidden">
        {chainLabel && (
          <span
            key={chainDisplay}
            className="animate-chain-popup text-xs font-black whitespace-nowrap"
            style={{
              background: 'linear-gradient(135deg,#FF85B3,#C084FC,#60A5FA)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 4px rgba(255,133,179,0.7))',
            }}
          >
            {chainLabel}
          </span>
        )}
      </div>
    </div>
  );
}
