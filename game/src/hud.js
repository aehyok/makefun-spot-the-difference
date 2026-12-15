// DOM readout: how many changes stay hidden, the lamp clock, score and overlays.

import { formatLampClock } from './config.js';
import { sceneCount } from './scenes.js';
import { countDifferencesRemaining, currentScene } from './session.js';

let overlayKey = '';

export function renderRemainCounter(session) {
  const remain = countDifferencesRemaining(session);
  const count = document.querySelector('#remain-count');
  const next = String(remain);
  if (count.textContent !== next) {
    count.textContent = next;
    count.classList.remove('pop');
    void count.offsetWidth;
    count.classList.add('pop');
  }
  const marked = document.querySelector('#marked-count');
  const scene = currentScene(session);
  const markedText = session.found.size === 1 ? '1 found' : `${session.found.size} found`;
  if (marked.textContent !== markedText) marked.textContent = markedText;
  const label = document.querySelector('#remain-label');
  label.textContent = remain === 1 ? 'hidden' : 'hidden';
  void scene;
}

export function renderLampClock(session, now) {
  const clock = document.querySelector('#clock-time');
  clock.textContent = formatLampClock(session.remainMs);
  clock.classList.toggle('urgent', session.remainMs <= 20000 && session.remainMs > 10000);
  clock.classList.toggle('critical', session.remainMs <= 10000 && session.phase !== 'title');
  const scene = currentScene(session);
  const full = Math.max(1, scene.seconds * 1000);
  const ratio = Math.max(0, Math.min(1, session.remainMs / full));
  const fill = document.querySelector('#oil-fill');
  fill.style.width = `${ratio * 100}%`;
  fill.classList.toggle('low', ratio <= 0.28);
  const stage = document.querySelector('#stage');
  stage.classList.toggle('miss-flash', now < session.missUntil);
  void now;
}

export function renderScoreCombo(session, now) {
  const score = document.querySelector('#score-value');
  score.textContent = session.score.toLocaleString('en-US');
  const combo = document.querySelector('#combo-readout');
  combo.textContent = session.combo >= 2 ? `Combo ×${session.combo}` : '';
  const note = document.querySelector('#flash-note');
  const show = session.note && now < session.noteUntil;
  note.textContent = show ? session.note : '';
  const hints = document.querySelector('#hint-readout');
  hints.textContent = session.hintsLeft === 1 ? '1 hint' : `${session.hintsLeft} hints`;
  const hintButton = document.querySelector('#hint-button');
  hintButton.disabled = session.phase !== 'play' || session.hintsLeft <= 0;
  const muteButton = document.querySelector('#mute-button');
  muteButton.textContent = session.muted ? 'Muted' : 'Sound';
  muteButton.setAttribute('aria-pressed', session.muted ? 'true' : 'false');
}

export function renderSceneHeading(session) {
  const scene = currentScene(session);
  document.querySelector('#scene-name').textContent = scene.title;
  document.querySelector('#scene-index').textContent = `Scene ${session.sceneIndex + 1} of ${sceneCount()}`;
  renderScenePips(session);
}

export function renderScenePips(session) {
  const root = document.querySelector('#scene-pips');
  const count = sceneCount();
  if (root.childElementCount !== count) {
    root.replaceChildren();
    for (let i = 0; i < count; i++) root.append(document.createElement('span'));
  }
  [...root.children].forEach((dot, index) => {
    dot.className = index < session.sceneIndex ? 'pip done' : index === session.sceneIndex ? 'pip now' : 'pip';
  });
}

export function renderHuntStatus(session) {
  const status = document.querySelector('#hunt-status');
  const text = `${countDifferencesRemaining(session)} still hidden. ${session.found.size} marked. Time ${formatLampClock(session.remainMs)}. Score ${session.score}.`;
  if (status.textContent !== text) status.textContent = text;
}

export function renderSceneOverlay(session, actions) {
  document.querySelector('#wick-crest').hidden = session.phase !== 'title';
  document.querySelector('#lane-preview').hidden = session.phase !== 'title';
  const stars = document.querySelector('#card-stars');
  stars.hidden = session.phase !== 'win';
  if (session.phase === 'title') {
    document.querySelector('#lane-preview').textContent = 'Dawn · Morning · Noon · Dusk · Night';
  }
  if (session.phase === 'win') stars.textContent = wickStars(session);
  const key = overlaySignature(session);
  if (key === overlayKey) return;
  overlayKey = key;
  const veil = document.querySelector('#veil');
  const open = overlayPhase(session.phase);
  veil.hidden = !open;
  if (!open) return;
  const copy = overlayCopy(session);
  document.querySelector('#card-kicker').textContent = copy.kicker;
  document.querySelector('#card-title').textContent = copy.title;
  document.querySelector('#card-body').textContent = copy.body;
  const keys = document.querySelector('#card-keys');
  keys.textContent = copy.keys;
  const actionsHost = document.querySelector('#card-actions');
  actionsHost.replaceChildren();
  for (const action of copy.actions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = action.secondary ? 'wick-button secondary' : 'wick-button';
    button.textContent = action.label;
    button.addEventListener('click', () => actions[action.run]());
    actionsHost.append(button);
  }
}

export function resetOverlayCache() {
  overlayKey = '';
}

function overlayPhase(phase) {
  return phase === 'title' || phase === 'pause' || phase === 'card' || phase === 'clear' || phase === 'fail' || phase === 'win';
}

function overlaySignature(session) {
  if (!overlayPhase(session.phase)) return 'play';
  return [
    session.phase,
    session.sceneIndex,
    session.score,
    session.bankedTimeBonus,
    session.bankedPerfect,
    countDifferencesRemaining(session),
  ].join(':');
}

function overlayCopy(session) {
  const scene = currentScene(session);
  const remain = countDifferencesRemaining(session);
  if (session.phase === 'title') {
    return {
      kicker: 'Spot the difference',
      title: 'Twinwick',
      body: 'Two lanterns look down the same street. The pictures should match. Click every change on either wick before the oil burns out. Five scenes, and the lane gets meaner.',
      keys: 'Enter start · click a change · H hint · M mute · R restart · Esc menu',
      actions: [{ label: 'Light the wicks', run: 'confirm' }],
    };
  }
  if (session.phase === 'card') {
    return {
      kicker: `Scene ${session.sceneIndex + 1} of ${sceneCount()}`,
      title: scene.title,
      body: `${scene.blurb} ${scene.differences.length} changes are hidden. Lamp oil: ${formatLampClock(scene.seconds * 1000)}.`,
      keys: 'Enter to begin looking',
      actions: [{ label: 'Begin looking', run: 'confirm' }],
    };
  }
  if (session.phase === 'pause') {
    return {
      kicker: 'Paused',
      title: 'The lane waits',
      body: `${remain} still hidden on ${scene.title}.`,
      keys: 'Esc resume · R restart scene',
      actions: [
        { label: 'Resume', run: 'confirm' },
        { label: 'Restart scene', run: 'restart', secondary: true },
        { label: 'Leave to the gate', run: 'gate', secondary: true },
      ],
    };
  }
  if (session.phase === 'clear') {
    const last = session.sceneIndex >= sceneCount() - 1;
    const bits = [`Time bonus +${session.bankedTimeBonus}`];
    if (session.bankedPerfect) bits.push(`Perfect wick +${session.bankedPerfect}`);
    return {
      kicker: scene.title,
      title: 'Scene cleared',
      body: `${bits.join(' · ')}. Score ${session.score.toLocaleString('en-US')}.`,
      keys: 'Enter continues',
      actions: [{ label: last ? 'See both wicks agree' : 'Next scene', run: 'confirm' }],
    };
  }
  if (session.phase === 'fail') {
    return {
      kicker: 'Lamp out',
      title: 'The oil ran out',
      body: `${scene.title} still hides ${remain}. Relight this scene and try the pair again.`,
      keys: 'Enter relights · Esc leaves',
      actions: [
        { label: 'Relight this scene', run: 'confirm' },
        { label: 'Leave to the gate', run: 'gate', secondary: true },
      ],
    };
  }
  return {
    kicker: 'Hunt complete',
    title: 'Both wicks agree',
    body: `Score ${session.score.toLocaleString('en-US')}. Best combo ×${Math.max(1, session.bestCombo)}. Misses ${session.misses}. The lane matches, top to bottom.`,
    keys: 'Enter walks the lane again',
    actions: [{ label: 'Walk the lane again', run: 'confirm' }],
  };
}

function wickStars(session) {
  const count = session.misses === 0 ? 3 : session.misses <= 4 ? 2 : 1;
  return `${'★'.repeat(count)}${'☆'.repeat(3 - count)}`;
}
