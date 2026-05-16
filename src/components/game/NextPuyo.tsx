import { NextPairColors } from '@/types/game';
import { PuyoCell } from './PuyoCell';

interface NextPuyoProps {
  nextPair: NextPairColors;
}

export function NextPuyo({ nextPair }: NextPuyoProps) {
  return (
    <div className="pop-panel p-4">
      <p className="text-[10px] font-bold tracking-widest text-pink-400 mb-3 uppercase">Next</p>
      <div
        className="flex flex-col items-center gap-2"
        style={{ '--cell-size': '34px' } as React.CSSProperties}
      >
        <PuyoCell puyo={{ color: nextPair.childColor, isClearing: false, isFalling: false }} />
        <PuyoCell puyo={{ color: nextPair.axisColor,  isClearing: false, isFalling: false }} />
      </div>
    </div>
  );
}
