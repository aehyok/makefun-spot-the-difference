// Boots Twinwick, runs the lamp clock, and routes clicks to either wick.

import { createWickAudio } from './audio.js';
import { bindHuntKeys, bindLanternPointer } from './input.js';
import { differenceUnderPoint } from './markers.js';
import { paintBothLanterns } from './render.js';
import { auditTwinwickScenes } from './scenes.js';
import { readShotQuery } from './shots.js';
import {
  applyMissPenalty,
  confirmHunt,
  countDifferencesRemaining,
  createHuntSession,
  currentScene,
  finishSceneClear,
  markDifferenceFound,
  restartScene,
  returnToGate,
  startCampaign,
  tickSceneClock,
  togglePause,
  useHintOnUnfoundDifference,
} from './session.js';
import {
  renderHuntStatus,
  renderLampClock,
  renderRemainCounter,
  renderSceneHeading,
  renderSceneOverlay,
  renderScoreCombo,
} from './hud.js';

const audio = createWickAudio();
const session = createHuntSession(readShotQuery(globalThis.location.search));
let lastFrame = 0;
let lastPointerAt = 0;
let phaseSeen = session.phase;

export function bootTwinwick() {
  const problems = auditTwinwickScenes();
  if (problems.length) throw new Error(problems.join('; '));
  bindLanternPointer(document.querySelector('#left-canvas'), (nx, ny, w, h) => onPanelPointerDown(nx, ny, w, h));
  bindLanternPointer(document.querySelector('#right-canvas'), (nx, ny, w, h) => onPanelPointerDown(nx, ny, w, h));
  bindHuntKeys(onHuntKey);
  document.querySelector('#hint-button').addEventListener('click', () => onHintPressed(performance.now()));
  document.querySelector('#mute-button').addEventListener('click', () => onMutePressed());
  publishTwinwickHandle();
  requestAnimationFrame(frameTwinwick);
}

function frameTwinwick(now) {
  const dt = lastFrame === 0 ? 0 : Math.min(40, now - lastFrame);
  lastFrame = now;
  if (!session.frozen) {
    if (session.phase === 'card' && now >= session.cardUntil) session.phase = 'play';
    if (session.phase === 'clearing' && now >= session.clearingUntil) finishSceneClear(session);
    tickSceneClock(session, dt, now);
    session.paintTime = now / 1000;
    noteOilTick(session);
  }
  notePhaseChange();
  paintHuntFrame(now);
  syncHuntReadout(now);
  requestAnimationFrame(frameTwinwick);
}

function paintHuntFrame(now) {
  paintBothLanterns(session, now);
}

function noteOilTick(session) {
  if (session.phase !== 'play' || session.remainMs > 10000 || session.remainMs <= 0) {
    session.lastTickSecond = -1;
    return;
  }
  const second = Math.ceil(session.remainMs / 1000);
  if (second === session.lastTickSecond) return;
  session.lastTickSecond = second;
  audio.playTick(session);
}

function syncHuntReadout(now) {
  document.querySelector('#app').dataset.phase = session.phase;
  renderRemainCounter(session);
  renderLampClock(session, now);
  renderScoreCombo(session, now);
  renderSceneHeading(session);
  renderHuntStatus(session);
  renderSceneOverlay(session, {
    confirm() { onConfirmPressed(performance.now()); },
    restart() { onRestartPressed(performance.now()); },
    gate() { returnToGate(session); },
  });
}

function onPanelPointerDown(nx, ny, pixelWidth, pixelHeight) {
  const now = performance.now();
  if (now - lastPointerAt < 200) return;
  lastPointerAt = now;
  audio.unlock();
  if (session.phase !== 'play') return;
  wakeFromShot();
  const diff = differenceUnderPoint(currentScene(session), nx, ny, pixelWidth, pixelHeight);
  if (!diff) {
    applyMissPenalty(session, now, nx, ny);
    audio.playMiss(session);
    return;
  }
  if (session.found.has(diff.id)) {
    audio.playAlreadyMarked(session);
    return;
  }
  markDifferenceFound(session, diff, now);
  audio.playFind(session, session.combo);
}

function onHintPressed(now) {
  audio.unlock();
  wakeFromShot();
  if (useHintOnUnfoundDifference(session, now)) audio.playHint(session);
}

function onMutePressed() {
  audio.unlock();
  session.muted = !session.muted;
}

function onRestartPressed(now) {
  audio.unlock();
  if (session.phase === 'win' || session.phase === 'title') startCampaign(session, now);
  else restartScene(session, now);
}

function onMenuPressed() {
  if (session.phase === 'fail' || session.phase === 'win' || session.phase === 'clear') {
    returnToGate(session);
    return;
  }
  togglePause(session);
}

function onConfirmPressed(now) {
  audio.unlock();
  wakeFromShot();
  confirmHunt(session, now);
}

function onHuntKey(key) {
  const now = performance.now();
  if (key === 'h') onHintPressed(now);
  else if (key === 'm') onMutePressed();
  else if (key === 'r') onRestartPressed(now);
  else if (key === 'escape') onMenuPressed();
  else onConfirmPressed(now);
}

function wakeFromShot() {
  if (!session.frozen) return;
  session.frozen = false;
  if (session.hintId && session.hintUntil === Number.POSITIVE_INFINITY) {
    session.hintUntil = performance.now() + 2800;
  }
}

function notePhaseChange() {
  if (session.phase === phaseSeen) return;
  const previous = phaseSeen;
  phaseSeen = session.phase;
  if (session.phase === 'clear' && previous === 'clearing') audio.playSceneClear(session);
  if (session.phase === 'win') audio.playHuntWon(session);
}

function publishTwinwickHandle() {
  globalThis.twinwick = {
    session,
    debugState() {
      const scene = currentScene(session);
      return {
        phase: session.phase,
        scene: scene.title,
        sceneIndex: session.sceneIndex,
        remain: countDifferencesRemaining(session),
        found: session.found.size,
        total: scene.differences.length,
        score: session.score,
        combo: session.combo,
        hints: session.hintsLeft,
        remainMs: session.remainMs,
        hintId: session.hintId,
        frozen: session.frozen,
        misses: session.misses,
      };
    },
    spots() {
      return currentScene(session).differences.map((diff) => ({
        id: diff.id,
        x: diff.x,
        y: diff.y,
        r: diff.r,
        found: session.found.has(diff.id),
      }));
    },
    unfoundSpots() {
      return currentScene(session).differences
        .filter((diff) => !session.found.has(diff.id))
        .map((diff) => ({ id: diff.id, x: diff.x, y: diff.y }));
    },
    clickNormalized(nx, ny) {
      const canvas = document.querySelector('#left-canvas');
      const rect = canvas.getBoundingClientRect();
      onPanelPointerDown(nx, ny, rect.width, rect.height);
      syncHuntReadout(performance.now());
    },
    press(key) {
      onHuntKey(key);
      syncHuntReadout(performance.now());
    },
    advance(ms) {
      wakeFromShot();
      const now = performance.now();
      tickSceneClock(session, ms, now);
      if (session.phase === 'card') session.cardUntil = now - 1;
      if (session.phase === 'clearing') session.clearingUntil = now - 1;
      if (session.phase === 'card' && now >= session.cardUntil) session.phase = 'play';
      if (session.phase === 'clearing' && now >= session.clearingUntil) finishSceneClear(session);
      notePhaseChange();
      syncHuntReadout(now);
    },
  };
}

bootTwinwick();
