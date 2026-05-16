import { Puyo, PuyoColor } from '@/types/game';

interface PuyoCellProps {
  puyo: Puyo;
  isActive?: boolean;
  isGhost?: boolean;
  zIndex?: number;
}

const D  = 'rgba(30,15,50,0.88)';   // 輪郭・目
const W  = 'rgba(255,255,255,0.96)'; // メインハイライト
const W2 = 'rgba(255,255,255,0.5)';  // サブハイライト

const SVG_PROPS = {
  viewBox: '0 0 40 40',
  className: 'absolute inset-0 w-full h-full',
  xmlns: 'http://www.w3.org/2000/svg',
  overflow: 'visible' as const,
  style: { pointerEvents: 'none' as const },
};

// 共通の目パーツ（大きなくりくり目）
function Eye({ cx, cy }: { cx: number; cy: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r="5.2" fill={D} />
      <circle cx={cx + 2.2} cy={cy - 2.5} r="2.3" fill={W} />
      <circle cx={cx + 3.2} cy={cy - 1} r="0.9" fill={W2} />
    </>
  );
}

// ほっぺの赤み
function Blush({ lx, ly, rx, ry }: { lx: number; ly: number; rx: number; ry: number }) {
  return (
    <>
      <ellipse cx={lx} cy={ly} rx="4.2" ry="2.6" fill="rgba(255,140,140,0.42)" />
      <ellipse cx={rx} cy={ry} rx="4.2" ry="2.6" fill="rgba(255,140,140,0.42)" />
    </>
  );
}

// ===== ピンク → うさぎ 🐰 =====
function RabbitFace() {
  return (
    <svg {...SVG_PROPS}>
      {/* 長い耳（ぷよ円内に収まる楕円） */}
      <ellipse cx="14" cy="12" rx="5.8" ry="11.5" fill={D} opacity="0.78" />
      <ellipse cx="14" cy="12" rx="3.4" ry="9"    fill="#ffb8cc" />
      <ellipse cx="26" cy="12" rx="5.8" ry="11.5" fill={D} opacity="0.78" />
      <ellipse cx="26" cy="12" rx="3.4" ry="9"    fill="#ffb8cc" />
      {/* 目 */}
      <Eye cx={13} cy={27} />
      <Eye cx={27} cy={27} />
      {/* ほっぺ */}
      <Blush lx={7} ly={31} rx={33} ry={31} />
      {/* 鼻 */}
      <ellipse cx="20" cy="33" rx="2.4" ry="1.7" fill="#ff7fa8" />
      {/* 口 */}
      <line x1="20" y1="33" x2="20" y2="35.5" stroke={D} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M17,35.5 Q20,38.5 23,35.5" fill="none" stroke={D} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

// ===== 黄色 → 犬 🐶 =====
function DogFace() {
  return (
    <svg {...SVG_PROPS}>
      {/* 垂れ耳（左右に広がるパス） */}
      <path d="M8,11 C2,13 2,27 7,32 Q11,35 14,26 L14,18 Z" fill={D} opacity="0.62" />
      <path d="M9,13 C4,15 4,26 8,31 Q11,33 13,26 L13,20 Z" fill="rgba(200,140,40,0.38)" />
      <path d="M32,11 C38,13 38,27 33,32 Q29,35 26,26 L26,18 Z" fill={D} opacity="0.62" />
      <path d="M31,13 C36,15 36,26 32,31 Q29,33 27,26 L27,20 Z" fill="rgba(200,140,40,0.38)" />
      {/* 目 */}
      <Eye cx={13} cy={20} />
      <Eye cx={27} cy={20} />
      {/* マズル */}
      <ellipse cx="20" cy="30" rx="8.5" ry="5.8" fill="rgba(255,255,255,0.28)" />
      {/* 鼻 */}
      <ellipse cx="20" cy="27.5" rx="4.2" ry="3"   fill={D} />
      <ellipse cx="18.4" cy="26.5" rx="1.5" ry="1" fill={W2} />
      {/* 笑顔 */}
      <path d="M13,33 Q20,38.5 27,33" fill="rgba(0,0,0,0.15)" stroke={D} strokeWidth="1.6" strokeLinecap="round" />
      {/* 舌 */}
      <ellipse cx="20" cy="36.5" rx="4"   ry="3"   fill="#ff6b8a" />
      <line x1="20" y1="33.5" x2="20" y2="37"   stroke="#d04060" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

// ===== 紫 → 猫 😸 =====
function CatFace() {
  return (
    <svg {...SVG_PROPS}>
      {/* 尖り耳（円内の三角形） */}
      <polygon points="7,17 13,4 19,17" fill={D} opacity="0.78" />
      <polygon points="9,17 13,9 17,17" fill="#e4ccff" />
      <polygon points="21,17 27,4 33,17" fill={D} opacity="0.78" />
      <polygon points="23,17 27,9 31,17" fill="#e4ccff" />
      {/* 目（スリット瞳の猫目） */}
      <circle cx="13" cy="23" r="5.2" fill={D} />
      <ellipse cx="13" cy="23" rx="1.5" ry="4" fill="#5a3090" />
      <circle cx="15.2" cy="20.5" r="2"   fill={W} />
      <circle cx="16"   cy="22.5" r="0.8" fill={W2} />
      <circle cx="27" cy="23" r="5.2" fill={D} />
      <ellipse cx="27" cy="23" rx="1.5" ry="4" fill="#5a3090" />
      <circle cx="29.2" cy="20.5" r="2"   fill={W} />
      <circle cx="30"   cy="22.5" r="0.8" fill={W2} />
      {/* 鼻（小さなピンク三角） */}
      <polygon points="18.5,29.5 20,27.5 21.5,29.5" fill="#ff6b8a" />
      {/* 口 */}
      <line x1="20" y1="29.5" x2="20" y2="31.5" stroke={D} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M16.5,31.5 Q18.5,34 20,31.5 Q21.5,34 23.5,31.5"
        fill="none" stroke={D} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* ひげ左 */}
      <line x1="2"  y1="27"   x2="14" y2="28.5" stroke={D} strokeWidth="1"   strokeLinecap="round" opacity="0.55" />
      <line x1="2"  y1="30.5" x2="14" y2="30"   stroke={D} strokeWidth="1"   strokeLinecap="round" opacity="0.55" />
      <line x1="2"  y1="33.5" x2="14" y2="31.5" stroke={D} strokeWidth="1"   strokeLinecap="round" opacity="0.55" />
      {/* ひげ右 */}
      <line x1="26" y1="28.5" x2="38" y2="27"   stroke={D} strokeWidth="1"   strokeLinecap="round" opacity="0.55" />
      <line x1="26" y1="30"   x2="38" y2="30.5" stroke={D} strokeWidth="1"   strokeLinecap="round" opacity="0.55" />
      <line x1="26" y1="31.5" x2="38" y2="33.5" stroke={D} strokeWidth="1"   strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

// ===== 茶色 → クマ 🐻 =====
function BearFace() {
  return (
    <svg {...SVG_PROPS}>
      {/* 丸い耳 */}
      <circle cx="10" cy="9" r="7"   fill={D} opacity="0.72" />
      <circle cx="10" cy="9" r="4.2" fill="rgba(130,75,25,0.65)" />
      <circle cx="30" cy="9" r="7"   fill={D} opacity="0.72" />
      <circle cx="30" cy="9" r="4.2" fill="rgba(130,75,25,0.65)" />
      {/* 目 */}
      <Eye cx={13} cy={21} />
      <Eye cx={27} cy={21} />
      {/* マズル（明るい楕円） */}
      <ellipse cx="20" cy="31" rx="9" ry="6.2" fill="rgba(255,255,255,0.26)" />
      {/* 鼻 */}
      <ellipse cx="20" cy="28"   rx="3.5" ry="2.6" fill={D} />
      <ellipse cx="18.7" cy="27.2" rx="1.2" ry="0.9" fill={W2} />
      {/* にっこり */}
      <path d="M15,33.5 Q20,38 25,33.5" fill="none" stroke={D} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

// ===== 青 → ペンギン 🐧 =====
function PenguinFace() {
  return (
    <svg {...SVG_PROPS}>
      {/* 白いお腹パッチ */}
      <ellipse cx="20" cy="26" rx="12" ry="13.5" fill="rgba(255,255,255,0.84)" />
      {/* 目 */}
      <Eye cx={13} cy={20} />
      <Eye cx={27} cy={20} />
      {/* ほっぺ */}
      <Blush lx={7} ly={24} rx={33} ry={24} />
      {/* くちばし：上嘴（アーチ） */}
      <path d="M11,31 Q20,23 29,31 Z" fill="#FF9500" />
      {/* くちばし：下嘴（アーチ） */}
      <path d="M12,31 Q20,40 28,31 Z" fill="#E07800" />
      {/* 上嘴ハイライト */}
      <ellipse cx="21" cy="27" rx="2" ry="1" fill="rgba(255,220,130,0.6)" transform="rotate(-15,21,27)" />
      {/* 中央の境界線 */}
      <line x1="11" y1="31" x2="29" y2="31" stroke="#BF5500" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

// ===== 緑 → パンダ 🐼 =====
function PandaFace() {
  return (
    <svg {...SVG_PROPS}>
      {/* 丸い耳 */}
      <circle cx="10" cy="9" r="7"   fill={D} opacity="0.88" />
      <circle cx="10" cy="9" r="3.5" fill="rgba(50,35,70,0.4)" />
      <circle cx="30" cy="9" r="7"   fill={D} opacity="0.88" />
      <circle cx="30" cy="9" r="3.5" fill="rgba(50,35,70,0.4)" />
      {/* 目のパッチ（大きな黒楕円・パンダの特徴） */}
      <ellipse cx="13" cy="22" rx="7.8" ry="6.6" fill={D} transform="rotate(-16,13,22)" />
      <ellipse cx="27" cy="22" rx="7.8" ry="6.6" fill={D} transform="rotate(16,27,22)" />
      {/* 白目 */}
      <circle cx="13" cy="22" r="4.3" fill="white" />
      <circle cx="27" cy="22" r="4.3" fill="white" />
      {/* 瞳 */}
      <circle cx="14.2" cy="22.5" r="2.6" fill={D} />
      <circle cx="15.5" cy="21"   r="1.1" fill={W} />
      <circle cx="28.2" cy="22.5" r="2.6" fill={D} />
      <circle cx="29.5" cy="21"   r="1.1" fill={W} />
      {/* 鼻 */}
      <ellipse cx="20" cy="30"   rx="2.8" ry="2"   fill={D} />
      <ellipse cx="19.2" cy="29.3" rx="0.9" ry="0.6" fill={W2} />
      {/* にっこり */}
      <path d="M16,33 Q20,37.5 24,33" fill="none" stroke={D} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function PuyoFace({ color }: { color: Exclude<PuyoColor, null> }) {
  switch (color) {
    case 'pink':   return <RabbitFace />;
    case 'yellow': return <DogFace />;
    case 'purple': return <CatFace />;
    case 'brown':  return <BearFace />;
    case 'blue':   return <PenguinFace />;
    case 'green':  return <PandaFace />;
  }
}

export function PuyoCell({ puyo, isActive = false, isGhost = false, zIndex = 0 }: PuyoCellProps) {
  if (puyo.color === null) {
    return <div className="cell-empty" />;
  }

  return (
    <div
      className={[
        'puyo-cell',
        puyo.isClearing ? 'animate-puyo-pop' : '',
        isActive      ? 'animate-puyo-land' : '',
      ].join(' ')}
      data-color={puyo.color}
      style={{ opacity: isGhost ? 0.28 : 1, position: 'relative', zIndex }}
    >
      <PuyoFace color={puyo.color} />
    </div>
  );
}
