// Identical scenery behind both wicks. Nothing in here is allowed to differ by side.

import { mulberry32 } from './random.js';
import {
  fillCircle,
  fillEllipse,
  fillPoly,
  linearFill,
  paintBrickWall,
  paintCobbleField,
  paintWaterBands,
  paintWoodPlanks,
} from './painter.js';

export function paintBackdrop(ctx, w, h, scene, time, decorSeed) {
  if (scene.backdrop === 'bun') paintBunStreet(ctx, w, h, decorSeed);
  else if (scene.backdrop === 'pier') paintSaltglassPier(ctx, w, h, time, decorSeed);
  else if (scene.backdrop === 'glass') paintGlasshouse(ctx, w, h, decorSeed);
  else if (scene.backdrop === 'market') paintTwoWickMarket(ctx, w, h, time, decorSeed);
  else paintBellcourt(ctx, w, h, decorSeed);
}

function paintBunStreet(ctx, w, h, seed) {
  const rand = mulberry32(seed);
  ctx.fillStyle = linearFill(ctx, 0, 0, 0, h, [
    [0, '#f6c79a'],
    [0.42, '#f8e2c4'],
    [1, '#e7d3b4'],
  ]);
  ctx.fillRect(0, 0, w, h);
  fillCircle(ctx, w * 0.82, h * 0.16, Math.min(w, h) * 0.07, '#fff1c8');
  fillCircle(ctx, w * 0.82, h * 0.16, Math.min(w, h) * 0.1, 'rgba(255, 236, 190, 0.35)');
  for (let i = 0; i < 4; i++) {
    const x = w * (0.12 + rand() * 0.7);
    const y = h * (0.08 + rand() * 0.16);
    fillEllipse(ctx, x, y, w * 0.08, h * 0.03, 'rgba(255,255,255,0.35)');
  }
  ctx.strokeStyle = 'rgba(90, 50, 40, 0.45)';
  ctx.lineWidth = 1.4;
  for (const [bx, by] of [[0.14, 0.12], [0.2, 0.09], [0.55, 0.1]]) {
    ctx.beginPath();
    ctx.moveTo(w * bx, h * by);
    ctx.quadraticCurveTo(w * (bx + 0.014), h * (by - 0.014), w * (bx + 0.028), h * by);
    ctx.stroke();
  }
  fillPoly(ctx, [
    [w * 0.08, h * 0.4],
    [w * 0.2, h * 0.28],
    [w * 0.34, h * 0.4],
  ], '#e7b48a', 0);
  paintBrickWall(ctx, w * 0.1, h * 0.4, w * 0.8, h * 0.38, '#c98462', '#e7c8ae', seed + 3);
  ctx.fillStyle = '#f3ddc4';
  ctx.fillRect(w * 0.14, h * 0.36, w * 0.72, h * 0.08);
  ctx.fillStyle = '#6b3a2c';
  ctx.fillRect(w * 0.22, h * 0.32, w * 0.06, h * 0.08);
  fillEllipse(ctx, w * 0.25, h * 0.3, w * 0.02, h * 0.012, 'rgba(90,90,90,0.25)');
  ctx.fillStyle = '#3a241c';
  ctx.fillRect(w * 0.36, h * 0.5, w * 0.16, h * 0.28);
  ctx.fillStyle = '#f0d2a8';
  ctx.fillRect(w * 0.38, h * 0.54, w * 0.05, h * 0.08);
  ctx.fillRect(w * 0.45, h * 0.54, w * 0.05, h * 0.08);
  ctx.fillStyle = '#2a1c18';
  roundWindow(ctx, w * 0.62, h * 0.52, w * 0.16, h * 0.16);
  ctx.fillStyle = '#8a5a3c';
  ctx.fillRect(w * 0.62, h * 0.68, w * 0.16, h * 0.025);
  for (let i = 0; i < 4; i++) {
    fillCircle(ctx, w * (0.65 + i * 0.035), h * 0.675, w * 0.01, i % 2 ? '#d4607a' : '#f0c14a');
  }
  ctx.fillStyle = '#6b3a2c';
  ctx.fillRect(w * 0.18, h * 0.22, w * 0.03, h * 0.12);
  fillEllipse(ctx, w * 0.195, h * 0.16, w * 0.028, h * 0.02, 'rgba(90,90,90,0.28)');
  ctx.fillStyle = '#f2c56a';
  ctx.globalAlpha = 0.35;
  ctx.fillRect(w * 0.385, h * 0.545, w * 0.04, h * 0.07);
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#5a3828';
  ctx.font = `700 ${Math.max(12, w * 0.02)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.fillText('WICK OVEN', w * 0.5, h * 0.4);
  paintCobbleField(ctx, 0, h * 0.78, w, h * 0.22, '#b9a48c', seed + 9);
  ctx.fillStyle = '#d8c4aa';
  ctx.fillRect(w * 0.3, h * 0.76, w * 0.28, h * 0.035);
}

function roundWindow(ctx, x, y, w, h) {
  ctx.fillStyle = '#2a1c18';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#f0d8bc';
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
}

function paintSaltglassPier(ctx, w, h, time, seed) {
  ctx.fillStyle = linearFill(ctx, 0, 0, 0, h * 0.55, [
    [0, '#8ec4e0'],
    [0.45, '#f3d7b4'],
    [0.78, '#f7e7cf'],
    [1, '#d5ebe8'],
  ]);
  ctx.fillRect(0, 0, w, h * 0.56);
  fillCircle(ctx, w * 0.78, h * 0.22, Math.min(w, h) * 0.055, '#fff6df');
  fillCircle(ctx, w * 0.78, h * 0.22, Math.min(w, h) * 0.09, 'rgba(255, 236, 190, 0.35)');
  fillEllipse(ctx, w * 0.22, h * 0.16, w * 0.14, h * 0.035, 'rgba(255,255,255,0.72)');
  fillEllipse(ctx, w * 0.38, h * 0.12, w * 0.1, h * 0.028, 'rgba(255,255,255,0.55)');
  fillEllipse(ctx, w * 0.58, h * 0.18, w * 0.16, h * 0.03, 'rgba(255,255,255,0.5)');
  ctx.strokeStyle = 'rgba(48, 40, 36, 0.5)';
  ctx.lineWidth = 1.4;
  for (const [bx, by] of [[0.1, 0.1], [0.15, 0.08], [0.46, 0.09], [0.68, 0.11]]) {
    ctx.beginPath();
    ctx.moveTo(w * bx, h * by);
    ctx.quadraticCurveTo(w * (bx + 0.012), h * (by - 0.012), w * (bx + 0.024), h * by);
    ctx.stroke();
  }
  fillEllipse(ctx, w * 0.18, h * 0.48, w * 0.16, h * 0.05, '#7fa892');
  fillEllipse(ctx, w * 0.4, h * 0.5, w * 0.2, h * 0.04, '#6e9c8c');
  fillEllipse(ctx, w * 0.62, h * 0.46, w * 0.18, h * 0.045, '#8fb4a0');
  ctx.fillStyle = '#d8d2c4';
  ctx.fillRect(w * 0.55, h * 0.4, w * 0.012, h * 0.08);
  fillCircle(ctx, w * 0.556, h * 0.395, w * 0.012, '#f2b14a');
  fillEllipse(ctx, w * 0.62, h * 0.46, w * 0.12, h * 0.03, 'rgba(255,255,255,0.28)');
  fillPoly(ctx, [
    [w * 0.08, h * 0.5],
    [w * 0.14, h * 0.4],
    [w * 0.2, h * 0.5],
  ], '#f4efe4', 0);
  fillPoly(ctx, [
    [w * 0.9, h * 0.5],
    [w * 0.95, h * 0.42],
    [w * 1.0, h * 0.5],
  ], '#e7e2d4', 0);
  paintWaterBands(ctx, 0, h * 0.52, w, h * 0.2, time, '#5f9eaa', '#1d4e5c');
  ctx.fillStyle = 'rgba(255, 236, 200, 0.32)';
  ctx.beginPath();
  ctx.ellipse(w * 0.86, h * 0.58, w * 0.045, h * 0.012, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 248, 230, 0.4)';
  ctx.fillRect(w * 0.84, h * 0.575, w * 0.04, h * 0.004);
  paintWoodPlanks(ctx, 0, h * 0.68, w, h * 0.32, '#a87848', seed + 4, true);
  ctx.fillStyle = '#6b4a2c';
  for (const x of [0.12, 0.4, 0.58, 0.88]) {
    ctx.fillRect(w * x, h * 0.4, w * 0.018, h * 0.32);
    fillEllipse(ctx, w * x + w * 0.009, h * 0.4, w * 0.016, h * 0.012, '#5a3a22');
  }
  ctx.strokeStyle = 'rgba(90, 60, 30, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.12, h * 0.62);
  ctx.lineTo(w * 0.9, h * 0.64);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(230, 214, 180, 0.7)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(w * 0.4, h * (0.42 + i * 0.02));
    ctx.quadraticCurveTo(w * 0.5, h * (0.5 + i * 0.015), w * 0.58, h * (0.44 + i * 0.02));
    ctx.stroke();
  }
  for (const x of [0.12, 0.4, 0.58, 0.88]) {
    fillEllipse(ctx, w * x, h * 0.6, w * 0.03, h * 0.012, 'rgba(20, 50, 60, 0.28)');
  }
  ctx.fillStyle = '#4a3018';
  ctx.font = `700 ${Math.max(12, w * 0.02)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.fillText('BERTH', w * 0.48, h * 0.64);
}

function paintGlasshouse(ctx, w, h, seed) {
  ctx.fillStyle = linearFill(ctx, 0, 0, 0, h, [
    [0, '#d7efd4'],
    [0.45, '#e7f3df'],
    [1, '#cfd8c4'],
  ]);
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fillRect(w * 0.08, h * 0.1, w * 0.84, h * 0.78);
  ctx.strokeStyle = 'rgba(70, 110, 80, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(w * 0.08, h * 0.1, w * 0.84, h * 0.78);
  ctx.beginPath();
  ctx.moveTo(w * 0.08, h * 0.1);
  ctx.lineTo(w * 0.5, h * 0.02);
  ctx.lineTo(w * 0.92, h * 0.1);
  ctx.stroke();
  ctx.lineWidth = 1.5;
  for (let i = 1; i < 6; i++) {
    const x = w * (0.08 + i * 0.14);
    ctx.beginPath();
    ctx.moveTo(x, h * 0.1);
    ctx.lineTo(x, h * 0.88);
    ctx.stroke();
  }
  for (let i = 1; i < 4; i++) {
    const y = h * (0.1 + i * 0.18);
    ctx.beginPath();
    ctx.moveTo(w * 0.08, y);
    ctx.lineTo(w * 0.92, y);
    ctx.stroke();
  }
  paintCobbleField(ctx, w * 0.1, h * 0.78, w * 0.8, h * 0.2, '#cfc8b8', seed + 6);
  ctx.fillStyle = '#6d8a62';
  ctx.fillRect(w * 0.12, h * 0.8, w * 0.22, h * 0.08);
  ctx.fillRect(w * 0.66, h * 0.8, w * 0.22, h * 0.08);
  ctx.fillStyle = '#8d6a48';
  ctx.fillRect(w * 0.1, h * 0.46, w * 0.8, h * 0.012);
  ctx.fillRect(w * 0.1, h * 0.64, w * 0.8, h * 0.012);
  const speck = mulberry32(seed + 21);
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  for (let i = 0; i < 48; i++) {
    ctx.fillRect(w * (0.1 + speck() * 0.8), h * (0.12 + speck() * 0.7), 2, 2);
  }
  ctx.strokeStyle = '#3d6a40';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.1, h * 0.2);
  ctx.quadraticCurveTo(w * 0.16, h * 0.42, w * 0.1, h * 0.7);
  ctx.moveTo(w * 0.9, h * 0.18);
  ctx.quadraticCurveTo(w * 0.82, h * 0.4, w * 0.91, h * 0.68);
  ctx.stroke();
  ctx.fillStyle = '#4d8a4a';
  for (let i = 0; i < 7; i++) {
    fillEllipse(ctx, w * (0.1 + (i % 3) * 0.015), h * (0.24 + i * 0.06), w * 0.02, h * 0.012, '#3f7a40');
    fillEllipse(ctx, w * (0.9 - (i % 3) * 0.012), h * (0.22 + i * 0.06), w * 0.018, h * 0.011, '#4d8a4a');
  }
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = '#fff6d2';
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.02);
  ctx.lineTo(w * 0.34, h * 0.78);
  ctx.lineTo(w * 0.66, h * 0.78);
  ctx.fill();
  ctx.restore();
}

function paintTwoWickMarket(ctx, w, h, time, seed) {
  const rand = mulberry32(seed);
  ctx.fillStyle = linearFill(ctx, 0, 0, 0, h, [
    [0, '#0c1022'],
    [0.32, '#241834'],
    [0.52, '#8a3a32'],
    [0.7, '#1a1214'],
    [1, '#120e0c'],
  ]);
  ctx.fillRect(0, 0, w, h);
  const moon = ctx.createRadialGradient(w * 0.2, h * 0.16, 6, w * 0.2, h * 0.16, Math.min(w, h) * 0.18);
  moon.addColorStop(0, 'rgba(255, 244, 214, 0.45)');
  moon.addColorStop(1, 'rgba(255, 244, 214, 0)');
  ctx.fillStyle = moon;
  ctx.beginPath();
  ctx.arc(w * 0.2, h * 0.16, Math.min(w, h) * 0.18, 0, Math.PI * 2);
  ctx.fill();
  fillCircle(ctx, w * 0.2, h * 0.16, Math.min(w, h) * 0.07, '#f6edd4');
  fillCircle(ctx, w * 0.2, h * 0.16, Math.min(w, h) * 0.045, '#fff8e8');
  fillCircle(ctx, w * 0.3, h * 0.2, Math.min(w, h) * 0.028, '#f0c9a0');
  for (let i = 0; i < 28; i++) {
    const twinkle = 0.35 + Math.sin(time * 2 + i) * 0.15;
    ctx.fillStyle = `rgba(255, 244, 220, ${twinkle})`;
    ctx.fillRect(rand() * w, rand() * h * 0.4, 2, 2);
  }
  ctx.fillStyle = '#1a1218';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.48);
  ctx.lineTo(w * 0.12, h * 0.4);
  ctx.lineTo(w * 0.22, h * 0.48);
  ctx.lineTo(w * 0.34, h * 0.36);
  ctx.lineTo(w * 0.5, h * 0.48);
  ctx.lineTo(w * 0.66, h * 0.38);
  ctx.lineTo(w * 0.8, h * 0.48);
  ctx.lineTo(w, h * 0.42);
  ctx.lineTo(w, h * 0.56);
  ctx.lineTo(0, h * 0.56);
  ctx.fill();
  for (let i = 0; i < 5; i++) {
    const x = w * (0.03 + i * 0.2);
    ctx.fillStyle = i % 2 === 0 ? '#3a2420' : '#4a2c24';
    ctx.fillRect(x, h * 0.52, w * 0.16, h * 0.16);
    ctx.fillStyle = i === 2 ? '#f2c56a' : '#f0b56a';
    ctx.fillRect(x + w * 0.03, h * 0.56, w * 0.03, h * 0.035);
    ctx.fillRect(x + w * 0.09, h * 0.56, w * 0.03, h * 0.035);
    ctx.strokeStyle = 'rgba(40, 18, 10, 0.55)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + w * 0.03, h * 0.56, w * 0.03, h * 0.035);
    ctx.strokeRect(x + w * 0.09, h * 0.56, w * 0.03, h * 0.035);
  }
  ctx.fillStyle = '#1a100e';
  ctx.fillRect(w * 0.1, h * 0.48, w * 0.018, h * 0.05);
  ctx.fillRect(w * 0.5, h * 0.46, w * 0.016, h * 0.05);
  fillEllipse(ctx, w * 0.11, h * 0.46, w * 0.022, h * 0.01, 'rgba(226, 214, 204, 0.28)');
  fillEllipse(ctx, w * 0.508, h * 0.44, w * 0.026, h * 0.012, 'rgba(226, 214, 204, 0.22)');
  paintCobbleField(ctx, 0, h * 0.7, w, h * 0.3, '#3a2a24', seed + 11);
  for (const pool of [0.28, 0.7]) {
    const glow = ctx.createRadialGradient(w * pool, h * 0.78, 8, w * pool, h * 0.78, w * 0.16);
    glow.addColorStop(0, 'rgba(255, 176, 80, 0.28)');
    glow.addColorStop(1, 'rgba(255, 140, 40, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(w * pool - w * 0.16, h * 0.62, w * 0.32, h * 0.28);
  }
  ctx.strokeStyle = 'rgba(80, 50, 30, 0.8)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(w * 0.08, h * 0.22);
  ctx.lineTo(w * 0.92, h * 0.22);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const x = w * (0.1 + i * 0.07);
    const flicker = 0.55 + Math.sin(time * 4 + i) * 0.25;
    fillCircle(ctx, x, h * 0.22, 3.5, `rgba(255, 206, 120, ${flicker})`);
  }
}

function paintBellcourt(ctx, w, h, seed) {
  ctx.fillStyle = linearFill(ctx, 0, 0, 0, h, [
    [0, '#24344e'],
    [0.45, '#e0a06a'],
    [0.7, '#f0d2b0'],
    [1, '#c8b49a'],
  ]);
  ctx.fillRect(0, 0, w, h);
  fillCircle(ctx, w * 0.74, h * 0.4, Math.min(w, h) * 0.055, '#ffd7a8');
  fillCircle(ctx, w * 0.74, h * 0.4, Math.min(w, h) * 0.1, 'rgba(255, 170, 110, 0.28)');
  fillEllipse(ctx, w * 0.16, h * 0.14, w * 0.11, h * 0.026, 'rgba(255, 220, 190, 0.38)');
  fillEllipse(ctx, w * 0.42, h * 0.1, w * 0.13, h * 0.022, 'rgba(70, 54, 78, 0.28)');
  ctx.fillStyle = '#1c2433';
  ctx.fillRect(0, h * 0.46, w, h * 0.08);
  for (let i = 0; i < 6; i++) {
    const x = w * (0.02 + i * 0.16);
    ctx.fillStyle = i % 2 === 0 ? '#2a3548' : '#323e52';
    ctx.fillRect(x, h * 0.34, w * 0.14, h * 0.2);
    ctx.fillStyle = '#f2c56a';
    ctx.fillRect(x + w * 0.03, h * 0.38, w * 0.025, h * 0.04);
    ctx.fillRect(x + w * 0.08, h * 0.38, w * 0.025, h * 0.04);
  }
  paintBrickWall(ctx, w * 0.22, h * 0.12, w * 0.2, h * 0.66, '#b08968', '#d9c2a6', seed + 2);
  ctx.fillStyle = '#8c6a48';
  ctx.beginPath();
  ctx.moveTo(w * 0.2, h * 0.16);
  ctx.lineTo(w * 0.32, h * 0.05);
  ctx.lineTo(w * 0.44, h * 0.16);
  ctx.fill();
  fillCircle(ctx, w * 0.32, h * 0.24, Math.min(w, h) * 0.07, '#cbb89a');
  ctx.fillStyle = '#6d5438';
  ctx.fillRect(w * 0.18, h * 0.4, w * 0.16, h * 0.025);
  paintCobbleField(ctx, 0, h * 0.74, w, h * 0.26, '#b7a48e', seed + 8);
  ctx.fillStyle = '#3d6e78';
  fillEllipse(ctx, w * 0.66, h * 0.7, w * 0.08, h * 0.02);
  ctx.fillStyle = '#8a6848';
  ctx.fillRect(w * 0.08, h * 0.72, w * 0.12, h * 0.018);
  ctx.fillRect(w * 0.84, h * 0.73, w * 0.1, h * 0.016);
  ctx.fillStyle = '#6d5438';
  ctx.fillRect(w * 0.1, h * 0.7, w * 0.012, h * 0.03);
  ctx.fillRect(w * 0.18, h * 0.7, w * 0.012, h * 0.03);
  ctx.fillRect(w * 0.86, h * 0.71, w * 0.01, h * 0.028);
  ctx.fillRect(w * 0.93, h * 0.71, w * 0.01, h * 0.028);
  for (let i = 0; i < 6; i++) {
    const x = w * (0.24 + (i % 3) * 0.05);
    const y = h * (0.18 + Math.floor(i / 3) * 0.08);
    ctx.fillStyle = i % 2 === 0 ? '#f2c56a' : '#2a3344';
    ctx.fillRect(x, y, w * 0.02, h * 0.03);
  }
}
