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

export function paintAllMarkers(ctx, w, h, scene, session, time, now, hintId, celebrate) {
  paintMissMarks(ctx, w, h, session.missMarks, now);
  if (hintId) {
    const hinted = scene.differences.find((diff) => diff.id === hintId);
    if (hinted) paintHintGlow(ctx, hinted.x * w, hinted.y * h, Math.max(hinted.r * w, 20), time);
  }
  for (const diff of scene.differences) {
    if (!session.found.has(diff.id)) continue;
    const born = session.findAt[diff.id];
    const age = born == null ? 9 : (now - born) / 1000;
    const radius = Math.max(diff.r * w * 0.82, 17);
    paintFoundRing(ctx, diff.x * w, diff.y * h, radius, age, celebrate);
  }
  paintGainMarks(ctx, w, h, session.gainMarks, now);
  if (session.floatLock) {
    paintFloatText(ctx, session.floatLock.x * w, session.floatLock.y * h, session.floatLock.text, 1, '#fff6d2');
  }
}

export function paintFoundRing(ctx, x, y, radius, age, celebrate) {
  const pop = age < 0.36 ? 1.36 - age * 1.0 : 1;
  const r = radius * pop;
  ctx.save();
  if (celebrate) {
    ctx.strokeStyle = 'rgba(255, 214, 120, 0.9)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(x, y, r + 7, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.lineWidth = Math.max(3.4, r * 0.16);
  ctx.strokeStyle = 'rgba(24, 14, 8, 0.9)';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = Math.max(1.6, r * 0.07);
  ctx.strokeStyle = '#ffe08a';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  paintCheckBadge(ctx, x + r * 0.66, y + r * 0.66, Math.max(5.5, r * 0.3));
  if (age >= 0 && age < 0.55) paintFindSparkles(ctx, x, y, r, age);
  ctx.restore();
}

function paintCheckBadge(ctx, x, y, radius) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = '#f0c14a';
  ctx.fill();
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = '#2a1c10';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - radius * 0.42, y + radius * 0.02);
  ctx.lineTo(x - radius * 0.08, y + radius * 0.36);
  ctx.lineTo(x + radius * 0.46, y - radius * 0.34);
  ctx.lineWidth = Math.max(1.6, radius * 0.28);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#2a1c10';
  ctx.stroke();
}

function paintFindSparkles(ctx, x, y, radius, age) {
  const fade = 1 - age / 0.55;
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 + age * 5;
    const dist = radius * (0.35 + age * 2.4);
    ctx.fillStyle = i % 2 === 0 ? `rgba(255, 244, 210, ${fade})` : `rgba(240, 193, 74, ${fade})`;
    ctx.beginPath();
    ctx.arc(x + Math.cos(angle) * dist, y + Math.sin(angle) * dist, Math.max(1.4, radius * 0.08), 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintMissMarks(ctx, w, h, marks, now) {
  if (!marks) return;
  for (const mark of marks) {
    const age = (now - mark.at) / 1000;
    if (age < 0 || age > 0.95) continue;
    const alpha = 1 - age / 0.95;
    const x = mark.x * w;
    const y = mark.y * h;
    if (age <= 0.72) {
      const arm = 7 + age * 10;
      ctx.save();
      ctx.strokeStyle = `rgba(210, 48, 36, ${1 - age / 0.72})`;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - arm, y - arm);
      ctx.lineTo(x + arm, y + arm);
      ctx.moveTo(x + arm, y - arm);
      ctx.lineTo(x - arm, y + arm);
      ctx.stroke();
      ctx.restore();
    }
    paintFloatText(ctx, x, y - 18 - age * 22, '-4s', alpha, '#ffd2c8');
  }
}

function paintGainMarks(ctx, w, h, marks, now) {
  if (!marks) return;
  for (const mark of marks) {
    const age = (now - mark.at) / 1000;
    if (age < 0 || age > 0.95) continue;
    paintFloatText(ctx, mark.x * w, mark.y * h - age * 36, mark.text, 1 - age / 0.95, '#fff3c4');
  }
}

function paintFloatText(ctx, x, y, text, alpha, color) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.font = '700 20px ui-sans-serif, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(28, 14, 8, 0.88)';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function paintHintGlow(ctx, x, y, radius, time) {
  const breathe = 0.86 + Math.sin(time * 4.2) * 0.14;
  const r = Math.max(radius * 1.05, 18) * breathe;
  ctx.save();
  ctx.strokeStyle = 'rgba(90, 220, 255, 0.95)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(230, 255, 255, 0.85)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(x, y, r + 3.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
