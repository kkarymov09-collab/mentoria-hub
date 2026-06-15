// Геймификация: перевод XP в уровни героя.
// Каждый следующий уровень требует на 100 XP больше предыдущего:
// L1: 0, L2: 100, L3: 250, L4: 450, L5: 700 ... (нарастающим итогом).

export interface LevelInfo {
  level: number;
  xpIntoLevel: number; // сколько XP набрано внутри текущего уровня
  xpForLevel: number; // сколько нужно для следующего уровня
  progress: number; // 0..1
  totalXp: number;
}

const RANKS = [
  'Новичок',
  'Ученик',
  'Искатель',
  'Знаток',
  'Мастер',
  'Эксперт',
  'Наставник',
  'Легенда',
];

function xpThreshold(level: number): number {
  // суммарный XP, нужный чтобы достичь данного уровня (level>=1)
  let total = 0;
  for (let l = 1; l < level; l++) total += l * 100;
  return total;
}

export function getLevelInfo(totalXp: number): LevelInfo {
  let level = 1;
  while (xpThreshold(level + 1) <= totalXp) level++;
  const base = xpThreshold(level);
  const next = xpThreshold(level + 1);
  const xpForLevel = next - base;
  const xpIntoLevel = totalXp - base;
  return {
    level,
    xpIntoLevel,
    xpForLevel,
    progress: xpForLevel > 0 ? xpIntoLevel / xpForLevel : 0,
    totalXp,
  };
}

export function getRank(level: number): string {
  return RANKS[Math.min(level - 1, RANKS.length - 1)];
}
