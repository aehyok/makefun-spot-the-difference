// Rings on found changes, the hint glow, and the click test those rings share.

import { HIT_SLOP } from './config.js';

export function differenceUnderPoint(scene, nx, ny, pixelWidth, pixelHeight) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of scene.differences) {
    const dx = (diff.x - nx) * pixelWidth;
    const dy = (diff.y - ny) * pixelHeight;
    const dist = Math.hypot(dx, dy);
    const radius = diff.r * pixelWidth * HIT_SLOP;
    if (dist <= radius && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  return best;
}

export function paintAllMarkers(ctx, w, h, scene, found, hintId, time) {
  if (hintId) {
    const hinted = scene.differences.find((diff) => diff.id === hintId);
    if (hinted) paintHintGlow(ctx, hinted.x * w, hinted.y * h, Math.max(hinted.r * w, 28), time);
  }
  for (const diff of scene.differences) {
    if (!found.has(diff.id)) continue;
    paintFoundRing(ctx, diff.x * w, diff.y * h, Math.max(diff.r * w, 26), time);
  }
}

export function paintFoundRing(ctx, x, y, radius, time) {
  const pulse = 1 + Math.sin(time * 3.1) * 0.025;
  const r = radius * pulse;
  ctx.save();
  ctx.fillStyle = 'rgba(12, 8, 6, 0.28)';
  ctx.beginPath();
  ctx.arc(x, y, r * 0.92, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = Math.max(7, r * 0.2);
  ctx.strokeStyle = 'rgba(20, 12, 8, 0.92)';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = Math.max(4, r * 0.11);
  ctx.strokeStyle = '#ffe08a';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = Math.max(2, r * 0.045);
  ctx.strokeStyle = '#fffaf0';
  ctx.beginPath();
  ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function paintHintGlow(ctx, x, y, radius, time) {
  const breathe = 0.85 + Math.sin(time * 5) * 0.15;
  const reach = radius * 2.35 * breathe;
  const glow = ctx.createRadialGradient(x, y, 2, x, y, reach);
  glow.addColorStop(0, 'rgba(255, 255, 236, 0.95)');
  glow.addColorStop(0.28, 'rgba(120, 230, 255, 0.55)');
  glow.addColorStop(1, 'rgba(80, 210, 255, 0)');
  ctx.save();
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, reach, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
