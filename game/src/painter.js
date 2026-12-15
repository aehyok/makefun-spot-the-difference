// Shared ink, gradients, cobbles and brick. Props and backdrops both use these.

import { mulberry32 } from './random.js';

export function pathRoundRect(ctx, x, y, w, h, r) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function fillRoundRect(ctx, x, y, w, h, r, style) {
  pathRoundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = style;
  ctx.fill();
}

export function strokeRoundRect(ctx, x, y, w, h, r, width, style) {
  pathRoundRect(ctx, x, y, w, h, r);
  ctx.lineWidth = width;
  ctx.strokeStyle = style;
  ctx.stroke();
}

export function fillEllipse(ctx, x, y, rx, ry, style) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.4, rx), Math.max(0.4, ry), 0, 0, Math.PI * 2);
  ctx.fillStyle = style;
  ctx.fill();
}

export function strokeEllipse(ctx, x, y, rx, ry, width, style) {
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.4, rx), Math.max(0.4, ry), 0, 0, Math.PI * 2);
  ctx.lineWidth = width;
  ctx.strokeStyle = style;
  ctx.stroke();
}

export function fillCircle(ctx, x, y, r, style) {
  fillEllipse(ctx, x, y, r, r, style);
}

export function fillPoly(ctx, points, style, strokeWidth) {
  if (points.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = style;
  ctx.fill();
  if (strokeWidth) {
    ctx.lineWidth = strokeWidth;
    ctx.strokeStyle = 'rgba(32, 22, 14, 0.88)';
    ctx.stroke();
  }
}

export function inkStroke(ctx, width) {
  ctx.lineWidth = width;
  ctx.strokeStyle = 'rgba(32, 22, 14, 0.9)';
  ctx.stroke();
}

export function linearFill(ctx, x0, y0, x1, y1, stops) {
  const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  return gradient;
}

export function radialFill(ctx, x, y, r0, r1, stops) {
  const gradient = ctx.createRadialGradient(x, y, r0, x, y, Math.max(r0 + 0.5, r1));
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  return gradient;
}

const AIRBORNE = new Set([
  'lantern', 'bird', 'butterfly', 'pennant', 'banner', 'hanging', 'steam',
  'crack', 'tag', 'flock', 'bunting', 'windowlight', 'clock', 'signboard', 'net', 'reflect',
]);

export function withProp(view, prop, draw) {
  const { ctx, w, h } = view;
  const s = (prop.s ?? 1) * Math.min(w, h);
  ctx.save();
  ctx.translate(prop.x * w, prop.y * h);
  if (!prop.noshadow && !AIRBORNE.has(prop.kind)) {
    ctx.fillStyle = 'rgba(28, 16, 10, 0.22)';
    ctx.beginPath();
    ctx.ellipse(s * 0.01, s * 0.05, s * 0.055, s * 0.016, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.rotate(prop.rot ?? 0);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  draw(ctx, s);
  ctx.restore();
}

export function paintGrain(ctx, w, h, seed, count, alpha) {
  const rand = mulberry32(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const light = rand() > 0.55;
    ctx.fillStyle = light ? `rgba(255, 244, 220, ${alpha})` : `rgba(40, 24, 12, ${alpha})`;
    ctx.fillRect(rand() * w, rand() * h, 1.4, 1.4);
  }
  ctx.restore();
}

export function paintVignette(ctx, w, h) {
  const gradient = radialFill(ctx, w * 0.5, h * 0.45, Math.min(w, h) * 0.2, Math.max(w, h) * 0.72, [
    [0, 'rgba(0,0,0,0)'],
    [1, 'rgba(24, 12, 8, 0.32)'],
  ]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
}

export function paintCobbleField(ctx, x, y, w, h, base, seed) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const rand = mulberry32(seed);
  for (let i = 0; i < 90; i++) {
    const cx = x + rand() * w;
    const cy = y + rand() * h;
    ctx.fillStyle = `rgba(28, 16, 10, ${0.06 + rand() * 0.12})`;
    fillEllipse(ctx, cx, cy, 6 + rand() * 10, 3.5 + rand() * 4);
  }
}

export function paintBrickWall(ctx, x, y, w, h, brick, mortar, seed) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = mortar;
  ctx.fillRect(x, y, w, h);
  const rand = mulberry32(seed);
  const brickH = Math.max(8, h / 16);
  const brickW = brickH * 2.15;
  let row = 0;
  for (let yy = y; yy < y + h; yy += brickH + 2) {
    const offset = (row % 2) * (brickW * 0.5);
    for (let xx = x - brickW + offset; xx < x + w; xx += brickW + 2) {
      const tone = rand();
      ctx.fillStyle = tone > 0.82 ? shiftHex(brick, 18) : tone < 0.12 ? shiftHex(brick, -16) : brick;
      ctx.fillRect(xx, yy, brickW, brickH);
    }
    row += 1;
  }
  ctx.restore();
}

export function paintWoodPlanks(ctx, x, y, w, h, base, seed, horizontal) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const rand = mulberry32(seed);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  const gap = horizontal ? h / 11 : w / 14;
  if (horizontal) {
    for (let yy = y; yy < y + h; yy += gap) {
      ctx.strokeStyle = `rgba(48, 28, 14, ${0.18 + rand() * 0.2})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.lineTo(x + w, yy + Math.sin(yy) * 1.5);
      ctx.stroke();
    }
  } else {
    for (let xx = x; xx < x + w; xx += gap) {
      ctx.strokeStyle = `rgba(48, 28, 14, ${0.15 + rand() * 0.2})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(xx, y);
      ctx.lineTo(xx + 2, y + h);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = 'rgba(92, 58, 28, 0.22)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 22; i++) {
    const gx = x + rand() * w;
    const gy = y + rand() * h;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + (horizontal ? 10 + rand() * 16 : 2), gy + (horizontal ? 0.4 : 8 + rand() * 10));
    ctx.stroke();
  }
  ctx.restore();
}

export function paintWaterBands(ctx, x, y, w, h, time, top, bottom) {
  const gradient = linearFill(ctx, x, y, x, y + h, [
    [0, top],
    [1, bottom],
  ]);
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, w, h);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  for (let i = 0; i < 7; i++) {
    const yy = y + 8 + i * (h / 7);
    ctx.beginPath();
    ctx.moveTo(x, yy);
    for (let xx = x; xx <= x + w; xx += 16) {
      const wave = Math.sin(xx * 0.02 + time * 1.4 + i) * 3;
      ctx.lineTo(xx, yy + wave);
    }
    ctx.strokeStyle = `rgba(255, 244, 220, ${0.08 + (i % 2) * 0.06})`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const gx = x + ((i * 83) % Math.max(1, w));
    const gy = y + 6 + ((i * 47) % Math.max(1, h - 10));
    const spark = 0.18 + Math.sin(time * 2.2 + i) * 0.12;
    ctx.fillStyle = `rgba(255, 255, 255, ${spark})`;
    ctx.fillRect(gx, gy, 2, 2);
  }
  ctx.restore();
}

function shiftHex(hex, amount) {
  const value = hex.replace('#', '');
  const num = Number.parseInt(value, 16);
  const r = clampChannel(((num >> 16) & 255) + amount);
  const g = clampChannel(((num >> 8) & 255) + amount);
  const b = clampChannel((num & 255) + amount);
  return `rgb(${r}, ${g}, ${b})`;
}

function clampChannel(value) {
  return Math.max(0, Math.min(255, value));
}
