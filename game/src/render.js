// Fit both canvases and paint the twin pictures, then rings.

import { paintGrain, paintVignette } from './painter.js';
import { paintAllMarkers } from './markers.js';
import { decorSeedFor } from './random.js';
import { paintScenePanel } from './scenes.js';
import { currentScene, hintIsShowing } from './session.js';

export function fitHuntCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(rect.width * dpr));
  const h = Math.max(1, Math.round(rect.height * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  return { w, h };
}

export function paintBothLanterns(session, now) {
  paintLantern(document.querySelector('#left-canvas'), session, 'left', now);
  paintLantern(document.querySelector('#right-canvas'), session, 'right', now);
}

function paintLantern(canvas, session, side, now) {
  const { w, h } = fitHuntCanvas(canvas);
  if (w < 2 || h < 2) return;
  const ctx = canvas.getContext('2d');
  const scene = currentScene(session);
  const time = session.paintTime || 0;
  ctx.save();
  if (!session.frozen && now < session.missUntil) {
    const kick = (session.missUntil - now) / 420;
    ctx.translate(Math.sin(now * 0.085) * 5 * kick, 0);
  }
  paintScenePanel(ctx, w, h, scene, side, time, session.seed || 1);
  paintGrain(ctx, w, h, decorSeedFor(scene.seed, session.seed || 1) + 17, 150, 0.09);
  paintVignette(ctx, w, h);
  const hintId = hintIsShowing(session, now) ? session.hintId : null;
  const celebrate = session.phase === 'clearing' || session.phase === 'clear';
  paintAllMarkers(ctx, w, h, scene, session, time, now, hintId, celebrate);
  ctx.restore();
}
