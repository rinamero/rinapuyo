export type PuyoColor = 'pink' | 'yellow' | 'purple' | 'brown' | 'blue' | 'green' | null;

export interface Puyo {
  color: PuyoColor;
  isClearing: boolean;
  isFalling: boolean;
}

export type Board = Puyo[][];

export type Rotation = 0 | 1 | 2 | 3;

export interface CurrentPair {
  axisRow: number;
  axisCol: number;
  axisColor: Exclude<PuyoColor, null>;
  childColor: Exclude<PuyoColor, null>;
  rotation: Rotation;
}

export interface NextPairColors {
  axisColor: Exclude<PuyoColor, null>;
  childColor: Exclude<PuyoColor, null>;
}

export interface ClearGroup {
  color: Exclude<PuyoColor, null>;
  cells: Array<{ row: number; col: number }>;
}

export type GamePhase =
  | 'idle'
  | 'falling'
  | 'landing'
  | 'clearing'
  | 'gravity'
  | 'checking'
  | 'gameover'
  | 'paused';

export interface GameState {
  board: Board;
  currentPair: CurrentPair | null;
  nextPair: NextPairColors;
  phase: GamePhase;
  score: number;
  highScore: number;
  chainCount: number;
  chainDisplay: number | null;
  previousPhase: GamePhase | null;
}

export type GameAction =
  | { type: 'START_GAME' }
  | { type: 'PAUSE_TOGGLE' }
  | { type: 'MOVE_LEFT' }
  | { type: 'MOVE_RIGHT' }
  | { type: 'ROTATE_LEFT' }
  | { type: 'ROTATE_RIGHT' }
  | { type: 'SOFT_DROP' }
  | { type: 'HARD_DROP' }
  | { type: 'TICK' }
  | { type: 'LAND_PAIR' }
  | { type: 'START_CLEAR'; clearingGroups: ClearGroup[] }
  | { type: 'APPLY_GRAVITY' }
  | { type: 'CHECK_CHAINS' }
  | { type: 'SPAWN_NEXT' }
  | { type: 'GAME_OVER' }
  | { type: 'UPDATE_HIGH_SCORE' };
