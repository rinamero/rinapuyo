import type { PuyoColor } from '@/types/game';

export const BOARD_ROWS = 13;
export const BOARD_COLS = 6;
export const VISIBLE_ROWS = 12;
export const BUFFER_ROW = 0;

export const SPAWN_ROW = 1;
export const SPAWN_COL = 2;

export const FALL_INTERVAL_MS = 500;
export const SOFT_DROP_MS = 50;

export const CLEAR_ANIMATION_MS = 400;
export const GRAVITY_ANIMATION_MS = 200;
export const CHAIN_POPUP_MS = 800;

export const COLORS: ReadonlyArray<Exclude<PuyoColor, null>> = [
  'pink', 'yellow', 'purple', 'brown', 'blue', 'green',
];

// 1連鎖=インデックス0(0), 2連鎖=インデックス1(8), ...
export const CHAIN_BONUS = [0, 8, 16, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448, 480, 512];

// ぷよ数-4 をインデックスとして使用 (4個=0, 5=2, 6=3, ...)
export const GROUP_BONUS = [0, 2, 3, 4, 5, 6, 7, 10];

// インデックス=色数 (1色=0, 2色=3, ...)
export const COLOR_BONUS = [0, 0, 3, 6, 12, 24];

// rotation (0=上,1=右,2=下,3=左) → 従ぷよの相対位置
export const ROTATION_OFFSETS = [
  { rowDelta: -1, colDelta: 0 },
  { rowDelta: 0,  colDelta: 1 },
  { rowDelta: 1,  colDelta: 0 },
  { rowDelta: 0,  colDelta: -1 },
] as const;
