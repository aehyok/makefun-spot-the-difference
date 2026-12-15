// Hunt state: remaining changes, the lamp clock, score, hints and scene flow.

import {
  CARD_HOLD_MS,
  CLEAR_LINGER_MS,
  HINT_GLOW_MS,
  HINT_SCORE_COST,
  MISS_SCORE_PENALTY,
  MISS_TIME_PENALTY_MS,
  PERFECT_WICK_BONUS,
  TIME_BONUS_PER_SECOND,
  clampNumber,
  findPoints,
} from './config.js';
import { sceneAt, sceneCount } from './scenes.js';

export function createHuntSession(shot) {
  const session = blankSession();
  if (shot && shot.mode === 'play') {
    placeShotMidHunt(session, shot);
    return session;
  }
  if (shot && (shot.mode === 'win' || shot.mode === 'end')) {
    session.sceneIndex = sceneCount() - 1;
    beginScene(session);
    session.phase = 'win';
    session.score = 5480;
    session.bestCombo = 6;
    session.frozen = true;
    session.paintTime = 9;
    return session;
  }
  beginScene(session);
  session.phase = 'title';
  return session;
}

export function countDifferencesRemaining(session) {
  const scene = currentScene(session);
  let remain = 0;
  for (const diff of scene.differences) {
    if (!session.found.has(diff.id)) remain += 1;
  }
  return remain;
}

export function markDifferenceFound(session, diff, now) {
  if (session.phase !== 'play' || session.found.has(diff.id)) return 0;
  session.found.add(diff.id);
  session.findAt[diff.id] = now;
  session.combo += 1;
  if (session.combo > session.bestCombo) session.bestCombo = session.combo;
  const points = findPoints(session.combo, session.sceneIndex);
  session.score += points;
  session.lastGain = points;
  session.note = session.combo >= 2 ? `+${points}  ·  combo ×${session.combo}` : `+${points}`;
  session.noteUntil = now + 700;
  session.gainMarks.push({ x: diff.x, y: diff.y - 0.02, text: `+${points}`, at: now });
  if (session.gainMarks.length > 8) session.gainMarks.shift();
  if (session.hintId === diff.id) session.hintId = null;
  if (countDifferencesRemaining(session) === 0) {
    session.phase = 'clearing';
    session.clearingUntil = now + CLEAR_LINGER_MS;
  }
  return points;
}

export function useHintOnUnfoundDifference(session, now) {
  if (session.phase !== 'play') return false;
  if (session.hintsLeft <= 0) {
    session.note = 'No hints left';
    session.noteUntil = now + 800;
    return false;
  }
  const next = currentScene(session).differences.find((diff) => !session.found.has(diff.id));
  if (!next) return false;
  session.hintsLeft -= 1;
  session.hintsUsed += 1;
  session.hintId = next.id;
  session.hintUntil = now + HINT_GLOW_MS;
  session.score = Math.max(0, session.score - HINT_SCORE_COST);
  session.note = 'Hint glowing';
  session.noteUntil = now + 900;
  return true;
}

export function applyMissPenalty(session, now, nx, ny) {
  if (session.phase !== 'play') return;
  session.combo = 0;
  session.misses += 1;
  session.sceneMisses += 1;
  session.score = Math.max(0, session.score - MISS_SCORE_PENALTY);
  session.remainMs = Math.max(0, session.remainMs - MISS_TIME_PENALTY_MS);
  session.note = 'Miss — combo lost, oil spilled';
  session.noteUntil = now + 900;
  session.missUntil = now + 420;
  if (nx != null && ny != null) {
    session.missMarks.push({ x: nx, y: ny, at: now });
    if (session.missMarks.length > 8) session.missMarks.shift();
  }
  if (session.remainMs <= 0) {
    session.remainMs = 0;
    session.phase = 'fail';
  }
}

export function tickSceneClock(session, dtMs, now) {
  if (session.frozen || session.phase !== 'play') return;
  session.remainMs -= dtMs;
  if (session.hintId && now >= session.hintUntil) session.hintId = null;
  if (session.remainMs <= 0) {
    session.remainMs = 0;
    session.phase = 'fail';
    session.note = 'The oil ran out';
    session.noteUntil = now + 1200;
  }
}

export function finishSceneClear(session) {
  if (session.phase !== 'clearing') return;
  const secondsLeft = Math.floor(session.remainMs / 1000);
  session.bankedTimeBonus = secondsLeft * TIME_BONUS_PER_SECOND;
  session.bankedPerfect = session.sceneMisses === 0 && session.hintsUsed === 0 ? PERFECT_WICK_BONUS : 0;
  session.score += session.bankedTimeBonus + session.bankedPerfect;
  session.phase = 'clear';
}

export function continueAfterClear(session, now) {
  if (session.sceneIndex >= sceneCount() - 1) {
    session.phase = 'win';
    return;
  }
  session.sceneIndex += 1;
  openSceneCard(session, now);
}

export function togglePause(session) {
  if (session.phase === 'play') {
    session.phase = 'pause';
    return;
  }
  if (session.phase === 'pause') session.phase = 'play';
}

export function restartScene(session, now) {
  session.frozen = false;
  session.score = session.sceneScoreSnapshot;
  openSceneCard(session, now);
}

export function retryScene(session, now) {
  restartScene(session, now);
}

export function startCampaign(session, now) {
  session.frozen = false;
  session.score = 0;
  session.bestCombo = 0;
  session.misses = 0;
  session.sceneIndex = 0;
  openSceneCard(session, now);
}

export function returnToGate(session) {
  session.frozen = false;
  session.score = 0;
  session.bestCombo = 0;
  session.misses = 0;
  session.sceneIndex = 0;
  beginScene(session);
  session.phase = 'title';
}

export function confirmHunt(session, now) {
  if (session.phase === 'title' || session.phase === 'win') {
    startCampaign(session, now);
    return;
  }
  if (session.phase === 'card') {
    session.phase = 'play';
    return;
  }
  if (session.phase === 'fail') {
    retryScene(session, now);
    return;
  }
  if (session.phase === 'clear') {
    continueAfterClear(session, now);
    return;
  }
  if (session.phase === 'pause') session.phase = 'play';
}

export function currentScene(session) {
  return sceneAt(session.sceneIndex);
}

export function hintIsShowing(session, now) {
  if (!session.hintId) return false;
  if (session.frozen) return true;
  return now < session.hintUntil;
}

export function beginScene(session) {
  const scene = currentScene(session);
  session.found = new Set();
  session.hintsLeft = scene.hints;
  session.hintsUsed = 0;
  session.hintId = null;
  session.hintUntil = 0;
  session.remainMs = scene.seconds * 1000;
  session.combo = 0;
  session.sceneMisses = 0;
  session.sceneScoreSnapshot = session.score;
  session.lastGain = 0;
  session.bankedTimeBonus = 0;
  session.bankedPerfect = 0;
  session.note = '';
  session.noteUntil = 0;
  session.missUntil = 0;
  session.findAt = {};
  session.missMarks = [];
  session.gainMarks = [];
  session.floatLock = null;
  session.cardUntil = 0;
  session.clearingUntil = 0;
}

export function openSceneCard(session, now) {
  beginScene(session);
  session.phase = 'card';
  session.cardUntil = now + CARD_HOLD_MS;
}

function blankSession() {
  return {
    phase: 'title',
    sceneIndex: 0,
    found: new Set(),
    hintsLeft: 0,
    hintsUsed: 0,
    hintId: null,
    hintUntil: 0,
    remainMs: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    misses: 0,
    sceneMisses: 0,
    sceneScoreSnapshot: 0,
    lastGain: 0,
    bankedTimeBonus: 0,
    bankedPerfect: 0,
    note: '',
    noteUntil: 0,
    missUntil: 0,
    findAt: {},
    missMarks: [],
    gainMarks: [],
    floatLock: null,
    lastTickSecond: -1,
    seed: 1,
    frozen: false,
    paintTime: 0,
    cardUntil: 0,
    clearingUntil: 0,
    muted: false,
  };
}

function placeShotMidHunt(session, shot) {
  const last = sceneCount() - 1;
  session.sceneIndex = clampNumber(shot.level == null ? 3 : shot.level, 0, last);
  session.seed = shot.seed || 1;
  beginScene(session);
  const scene = currentScene(session);
  const room = Math.max(0, scene.differences.length - 2);
  const want = shot.found == null ? Math.min(3, room) : shot.found;
  const markCount = clampNumber(want, 0, room);
  for (let i = 0; i < markCount; i++) {
    const id = scene.differences[i].id;
    session.found.add(id);
    session.findAt[id] = 0;
  }
  const full = scene.seconds * 1000;
  session.remainMs = shot.time == null ? Math.round(full * 0.62) : Math.max(0, shot.time * 1000);
  session.score = 420 + session.sceneIndex * 460 + markCount * 160;
  session.combo = markCount >= 2 ? Math.min(4, markCount) : 0;
  session.bestCombo = Math.max(session.combo, markCount);
  session.phase = 'play';
  session.frozen = true;
  session.paintTime = 6.4 + session.seed * 0.37;
  if (shot.hint) {
    const next = scene.differences.find((diff) => !session.found.has(diff.id));
    if (next) {
      session.hintId = next.id;
      session.hintUntil = Number.POSITIVE_INFINITY;
    }
  }
  if (shot.pop && markCount > 0) {
    const last = scene.differences[markCount - 1];
    const points = findPoints(Math.max(1, session.combo), session.sceneIndex);
    session.floatLock = {
      x: last.x,
      y: Math.max(0.08, last.y - 0.075),
      text: `+${points}`,
    };
  }
}
