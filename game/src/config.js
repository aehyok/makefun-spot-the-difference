// Tunables for Twinwick: points, clock pressure, and how a hint feels.

export const GAME_TITLE = 'Twinwick';

export const MISS_TIME_PENALTY_MS = 4000;
export const MISS_SCORE_PENALTY = 25;
export const HINT_SCORE_COST = 20;
export const HINT_GLOW_MS = 2800;
export const CLEAR_LINGER_MS = 760;
export const CARD_HOLD_MS = 1300;
export const FIND_BASE_POINTS = 90;
export const COMBO_STEP_POINTS = 35;
export const LEVEL_STEP_POINTS = 20;
export const TIME_BONUS_PER_SECOND = 10;
export const PERFECT_WICK_BONUS = 250;
export const HIT_SLOP = 1.08;

export function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function findPoints(combo, sceneIndex) {
  return FIND_BASE_POINTS + combo * COMBO_STEP_POINTS + sceneIndex * LEVEL_STEP_POINTS;
}

export function formatLampClock(ms) {
  const safe = Math.max(0, ms);
  const totalSeconds = Math.ceil(safe / 1000 - 1e-6);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}
