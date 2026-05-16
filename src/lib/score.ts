import { ClearGroup } from '@/types/game';
import { CHAIN_BONUS, GROUP_BONUS, COLOR_BONUS } from '@/lib/constants';

export interface ScoreResult {
  points: number;
  totalCleared: number;
}

export function calculateScore(chainCount: number, groups: ClearGroup[]): ScoreResult {
  if (groups.length === 0) return { points: 0, totalCleared: 0 };

  const totalCleared = groups.reduce((sum, g) => sum + g.cells.length, 0);

  const chainBonus = CHAIN_BONUS[Math.min(chainCount - 1, CHAIN_BONUS.length - 1)] ?? 0;

  const groupBonusSum = groups.reduce((sum, g) => {
    const idx = Math.min(g.cells.length - 4, GROUP_BONUS.length - 1);
    return sum + (GROUP_BONUS[Math.max(0, idx)] ?? 0);
  }, 0);

  const uniqueColors = new Set(groups.map(g => g.color)).size;
  const colorBonus = COLOR_BONUS[Math.min(uniqueColors, COLOR_BONUS.length - 1)] ?? 0;

  const totalBonus = Math.max(1, chainBonus + groupBonusSum + colorBonus);
  const points = totalCleared * 10 * totalBonus;

  return { points, totalCleared };
}
