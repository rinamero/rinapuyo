import { GamePhase } from '@/types/game';

interface GameOverlayProps {
  phase: GamePhase;
  score: number;
  highScore: number;
  onStart: () => void;
  onResume: () => void;
}

const ACTIVE_PHASES: GamePhase[] = ['falling', 'clearing', 'gravity', 'checking', 'landing'];

export function GameOverlay({ phase, score, highScore, onStart, onResume }: GameOverlayProps) {
  if (ACTIVE_PHASES.includes(phase)) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center z-10 rounded-[17px] backdrop-blur-sm bg-white/82">
      <div className="animate-fade-in flex flex-col items-center gap-5 px-6 text-center">

        {phase === 'idle' && (
          <>
            <div className="animate-float">
              <h1 className="text-4xl font-black tracking-tight"
                style={{
                  background: 'linear-gradient(135deg,#FF85B3 0%,#C084FC 50%,#60A5FA 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                ぷよぷよ
              </h1>
            </div>
            <p className="text-2xl">🐰🐶😸🐻🐧🐼</p>
            {highScore > 0 && (
              <p className="text-xs font-bold text-purple-400">⭐ BEST: {highScore.toLocaleString()}</p>
            )}
            <button onClick={onStart} className="start-btn">
              🎮 スタート
            </button>
            <p className="text-[10px] text-gray-400 leading-relaxed">
              ← → 移動 ／ Z・X 回転 ／ Space 落下
            </p>
          </>
        )}

        {phase === 'paused' && (
          <>
            <p className="text-2xl font-black text-purple-600">⏸ ポーズ中</p>
            <button onClick={onResume} className="resume-btn">
              ▶ 再開
            </button>
          </>
        )}

        {phase === 'gameover' && (
          <>
            <p className="text-2xl font-black text-pink-500">💦 ゲームオーバー</p>
            <div className="flex flex-col items-center gap-1.5">
              <p className="text-3xl font-black text-purple-700">{score.toLocaleString()}</p>
              {score > 0 && score >= highScore && (
                <p className="text-xs font-black text-amber-500">✨ NEW RECORD!</p>
              )}
              <p className="text-xs font-bold text-purple-300">BEST: {highScore.toLocaleString()}</p>
            </div>
            <button onClick={onStart} className="start-btn">
              🔄 リトライ
            </button>
          </>
        )}

      </div>

      <style>{`
        .start-btn {
          padding: 10px 28px;
          border-radius: 999px;
          background: linear-gradient(135deg, #FF85B3, #C084FC);
          color: white;
          font-weight: 900;
          font-size: 14px;
          letter-spacing: 0.05em;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 18px rgba(255,133,179,0.45);
          transition: transform 0.12s, box-shadow 0.12s;
        }
        .start-btn:hover  { transform: scale(1.06); box-shadow: 0 6px 24px rgba(255,133,179,0.6); }
        .start-btn:active { transform: scale(0.96); }
        .resume-btn {
          padding: 10px 28px;
          border-radius: 999px;
          background: linear-gradient(135deg, #C084FC, #60A5FA);
          color: white;
          font-weight: 900;
          font-size: 14px;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 18px rgba(192,132,252,0.4);
          transition: transform 0.12s;
        }
        .resume-btn:hover  { transform: scale(1.06); }
        .resume-btn:active { transform: scale(0.96); }
      `}</style>
    </div>
  );
}
