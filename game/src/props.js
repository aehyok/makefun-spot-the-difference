// Foreground objects for both wicks. A variant only changes the right-hand picture.

import {
  fillCircle,
  fillEllipse,
  fillPoly,
  fillRoundRect,
  inkStroke,
  strokeEllipse,
  withProp,
} from './painter.js';

const DRAW = {
  awning: drawAwning,
  loaves: drawLoaves,
  pot: drawPot,
  cat: drawCat,
  bicycle: drawBicycle,
  signboard: drawSignboard,
  basket: drawBasket,
  lantern: drawLantern,
  crate: drawCrate,
  rope: drawRope,
  bird: drawBird,
  boat: drawBoat,
  butterfly: drawButterfly,
  can: drawCan,
  leaf: drawLeaf,
  crack: drawCrack,
  tag: drawTag,
  stall: drawStall,
  banner: drawBanner,
  vendor: drawVendor,
  skewers: drawSkewers,
  hanging: drawHanging,
  steam: drawSteam,
  mat: drawMat,
  clock: drawClock,
  fountain: drawFountain,
  statue: drawStatue,
  tree: drawTree,
  flock: drawFlock,
  pennant: drawPennant,
  lamppost: drawLamppost,
  flowers: drawFlowers,
  jar: drawJar,
  bush: drawBush,
  doormat: drawDoormat,
  kettle: drawKettle,
  windowlight: drawWindowLight,
  fruit: drawFruit,
  barrel: drawBarrel,
  net: drawNet,
  buoy: drawBuoy,
  bunting: drawBunting,
  shelf: drawShelf,
  reflect: drawReflect,
};

export function drawProp(view, prop) {
  const fn = DRAW[prop.kind];
  if (!fn) throw new Error(`unknown prop ${prop.kind}`);
  withProp(view, prop, (ctx, s) => fn(ctx, s, prop, view.time || 0));
}

function drawAwning(ctx, s, prop) {
  const stripe = prop.stripe || '#d4654a';
  const clothW = s * 0.2;
  const clothH = s * 0.055;
  const bands = 6;
  for (let i = 0; i < bands; i++) {
    ctx.fillStyle = i % 2 === 0 ? stripe : '#f4e2c4';
    ctx.fillRect(-clothW / 2 + (clothW / bands) * i, -clothH, clothW / bands + 0.5, clothH);
  }
  ctx.strokeStyle = 'rgba(32,22,14,0.85)';
  ctx.lineWidth = Math.max(1.5, s * 0.006);
  ctx.strokeRect(-clothW / 2, -clothH, clothW, clothH);
  ctx.fillStyle = stripe;
  for (let i = 0; i < bands; i++) {
    const x = -clothW / 2 + (clothW / bands) * (i + 0.5);
    ctx.beginPath();
    ctx.arc(x, 0, clothW / bands / 2, 0, Math.PI);
    ctx.fill();
  }
  inkStroke(ctx, Math.max(1.4, s * 0.005));
}

function drawLoaves(ctx, s, prop) {
  const count = prop.count ?? 3;
  const tint = prop.tint || '#e2b06a';
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * s * 0.045;
    fillEllipse(ctx, x, 0, s * 0.028, s * 0.016, tint);
    strokeEllipse(ctx, x, 0, s * 0.028, s * 0.016, 1.4, 'rgba(80,40,16,0.7)');
    ctx.strokeStyle = 'rgba(120,60,20,0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x - s * 0.012, -s * 0.004);
    ctx.quadraticCurveTo(x, -s * 0.012, x + s * 0.012, -s * 0.004);
    ctx.stroke();
  }
}

function drawPot(ctx, s, prop) {
  const bloom = prop.bloom || '#d4607a';
  const pattern = prop.pattern || 'plain';
  fillEllipse(ctx, 0, s * 0.04, s * 0.05, s * 0.014, 'rgba(40,24,12,0.22)');
  const clay = prop.clay || '#c46a45';
  fillPoly(ctx, [
    [-s * 0.034, s * 0.018],
    [s * 0.034, s * 0.018],
    [s * 0.026, s * 0.058],
    [-s * 0.026, s * 0.058],
  ], clay, Math.max(1.3, s * 0.004));
  if (pattern === 'stripes') {
    ctx.strokeStyle = '#f2d2b0';
    ctx.lineWidth = 1.5;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * s * 0.012, s * 0.026);
      ctx.lineTo(i * s * 0.01, s * 0.05);
      ctx.stroke();
    }
  } else if (pattern === 'dots') {
    ctx.fillStyle = '#f2d2b0';
    fillCircle(ctx, -s * 0.01, s * 0.036, s * 0.004, '#f2d2b0');
    fillCircle(ctx, s * 0.01, s * 0.042, s * 0.004, '#f2d2b0');
  }
  fillEllipse(ctx, 0, s * 0.012, s * 0.032, s * 0.01, '#6a8f4e');
  fillEllipse(ctx, -s * 0.02, -s * 0.01, s * 0.016, s * 0.01, '#5f8a48');
  fillEllipse(ctx, s * 0.02, -s * 0.008, s * 0.016, s * 0.01, '#6d9a52');
  fillCircle(ctx, 0, -s * 0.028, s * 0.016, bloom);
  fillCircle(ctx, -s * 0.016, -s * 0.02, s * 0.012, bloom);
  fillCircle(ctx, s * 0.016, -s * 0.018, s * 0.012, bloom);
  fillCircle(ctx, 0, -s * 0.028, s * 0.005, '#fff1c4');
}

function drawCat(ctx, s, prop) {
  const body = prop.body || '#3c2c28';
  fillEllipse(ctx, 0, s * 0.04, s * 0.07, s * 0.016, 'rgba(40,20,10,0.25)');
  ctx.beginPath();
  if (prop.tail === 'wrap') {
    ctx.moveTo(-s * 0.04, s * 0.01);
    ctx.quadraticCurveTo(-s * 0.11, s * 0.05, -s * 0.05, s * 0.045);
  } else {
    ctx.moveTo(-s * 0.045, 0);
    ctx.quadraticCurveTo(-s * 0.1, -s * 0.08, -s * 0.02, -s * 0.09);
  }
  ctx.strokeStyle = body;
  ctx.lineWidth = s * 0.016;
  ctx.stroke();
  fillEllipse(ctx, 0, 0, s * 0.07, s * 0.038, body);
  strokeEllipse(ctx, 0, 0, s * 0.07, s * 0.038, 1.4, 'rgba(20,12,8,0.55)');
  fillEllipse(ctx, s * 0.05, -s * 0.028, s * 0.032, s * 0.028, body);
  fillPoly(ctx, [
    [s * 0.03, -s * 0.05],
    [s * 0.04, -s * 0.078],
    [s * 0.052, -s * 0.046],
  ], body, 1);
  fillPoly(ctx, [
    [s * 0.058, -s * 0.048],
    [s * 0.074, -s * 0.074],
    [s * 0.078, -s * 0.042],
  ], body, 1);
  fillCircle(ctx, s * 0.04, -s * 0.03, s * 0.004, '#f3e2c0');
  fillCircle(ctx, s * 0.062, -s * 0.03, s * 0.004, '#f3e2c0');
  fillCircle(ctx, s * 0.05, -s * 0.02, s * 0.003, '#e7a090');
  ctx.strokeStyle = 'rgba(243, 226, 192, 0.8)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(s * 0.07, -s * 0.028);
  ctx.lineTo(s * 0.1, -s * 0.034);
  ctx.moveTo(s * 0.07, -s * 0.02);
  ctx.lineTo(s * 0.1, -s * 0.016);
  ctx.stroke();
  if (prop.collar && prop.collar !== 'none') {
    ctx.strokeStyle = prop.collar;
    ctx.lineWidth = Math.max(3, s * 0.016);
    ctx.beginPath();
    ctx.arc(s * 0.05, -s * 0.016, s * 0.02, 0.15, Math.PI - 0.15);
    ctx.stroke();
    fillCircle(ctx, s * 0.05, -s * 0.004, s * 0.006, '#f0c14a');
  }
}

function drawBicycle(ctx, s, prop) {
  const frame = prop.frame || '#2f4f55';
  const y = s * 0.01;
  strokeEllipse(ctx, -s * 0.07, y, s * 0.032, s * 0.032, 2.2, '#2a2118');
  strokeEllipse(ctx, s * 0.07, y, s * 0.032, s * 0.032, 2.2, '#2a2118');
  ctx.strokeStyle = frame;
  ctx.lineWidth = Math.max(2, s * 0.008);
  ctx.beginPath();
  ctx.moveTo(-s * 0.07, y);
  ctx.lineTo(0, y);
  ctx.lineTo(s * 0.03, y - s * 0.04);
  ctx.lineTo(-s * 0.02, y - s * 0.04);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(s * 0.07, y);
  ctx.moveTo(s * 0.03, y - s * 0.04);
  ctx.lineTo(s * 0.055, y - s * 0.055);
  ctx.stroke();
  if (prop.bell !== false) {
    fillCircle(ctx, s * 0.05, y - s * 0.058, s * 0.01, prop.bellTint || '#f0c14a');
    strokeEllipse(ctx, s * 0.05, y - s * 0.058, s * 0.01, s * 0.01, 1.2, '#2a2118');
  }
  fillEllipse(ctx, -s * 0.01, y - s * 0.02, s * 0.02, s * 0.012, '#d4654a');
}

function drawSignboard(ctx, s, prop) {
  const w = s * (prop.wide || 0.16);
  const h = s * 0.055;
  fillRoundRect(ctx, -w / 2, -h / 2, w, h, 4, prop.board || '#6b3a2c');
  strokeRoundSafe(ctx, -w / 2, -h / 2, w, h);
  ctx.fillStyle = prop.ink || '#f6ead6';
  ctx.font = `700 ${Math.max(13, s * 0.04)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(prop.label || 'HEARTH', 0, 1);
}

function strokeRoundSafe(ctx, x, y, w, h) {
  ctx.strokeStyle = 'rgba(32,22,14,0.8)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(x, y, w, h);
}

function drawBasket(ctx, s, prop) {
  fillEllipse(ctx, 0, s * 0.01, s * 0.04, s * 0.02, '#c48a45');
  strokeEllipse(ctx, 0, s * 0.01, s * 0.04, s * 0.02, 1.4, '#5a3218');
  const count = prop.count ?? 3;
  for (let i = 0; i < count; i++) {
    fillCircle(ctx, (i - 1) * s * 0.016, -s * 0.008, s * 0.012, '#e2b06a');
  }
}

function drawLantern(ctx, s, prop, time) {
  const glass = prop.glass || '#f2b14a';
  const flicker = 0.75 + Math.sin(time * 4 + s) * 0.25;
  ctx.translate(Math.sin(time * 1.5 + (prop.x || 0) * 8) * s * 0.005, 0);
  ctx.strokeStyle = '#2a2118';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.07);
  ctx.lineTo(0, -s * 0.045);
  ctx.stroke();
  fillPoly(ctx, [
    [-s * 0.02, -s * 0.048],
    [s * 0.02, -s * 0.048],
    [s * 0.014, -s * 0.034],
    [-s * 0.014, -s * 0.034],
  ], '#3a2c22', 1);
  const glow = ctx.createRadialGradient(0, 0, s * 0.008, 0, 0, s * 0.09);
  glow.addColorStop(0, `rgba(255, 232, 170, ${0.72 * flicker})`);
  glow.addColorStop(0.42, `rgba(255, 176, 70, ${0.28 * flicker})`);
  glow.addColorStop(1, 'rgba(255, 150, 40, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.09, 0, Math.PI * 2);
  ctx.fill();
  fillRoundRect(ctx, -s * 0.016, -s * 0.03, s * 0.032, s * 0.046, 3, glass);
  strokeRoundSafe(ctx, -s * 0.016, -s * 0.03, s * 0.032, s * 0.046);
  ctx.strokeStyle = 'rgba(255,244,210,0.7)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-s * 0.006, -s * 0.02);
  ctx.lineTo(-s * 0.006, s * 0.008);
  ctx.moveTo(-s * 0.016, -s * 0.01);
  ctx.lineTo(s * 0.016, -s * 0.01);
  ctx.moveTo(-s * 0.016, s * 0.006);
  ctx.lineTo(s * 0.016, s * 0.006);
  ctx.stroke();
  fillPoly(ctx, [
    [-s * 0.012, s * 0.016],
    [s * 0.012, s * 0.016],
    [0, s * 0.04],
  ], '#6b3a2c', 1);
}

function drawCrate(ctx, s, prop) {
  const shade = prop.shade || '#b5814a';
  const w = s * 0.055;
  const h = s * 0.045;
  fillRoundRect(ctx, -w / 2, -h / 2, w, h, 2, shade);
  ctx.strokeStyle = 'rgba(60,32,14,0.75)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.beginPath();
  ctx.moveTo(-w / 2, 0);
  ctx.lineTo(w / 2, 0);
  ctx.moveTo(0, -h / 2);
  ctx.lineTo(0, h / 2);
  ctx.stroke();
  if (prop.mark) {
    ctx.fillStyle = '#f6ead6';
    ctx.font = `700 ${Math.max(9, s * 0.02)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(prop.mark, 0, 1);
  }
}

function drawRope(ctx, s, prop) {
  ctx.strokeStyle = prop.tint || '#c2a06a';
  ctx.lineWidth = Math.max(3, s * 0.014);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(0, i * s * 0.008, s * 0.034 - i * s * 0.004, s * 0.016, 0, 0.2, Math.PI * 1.85);
    ctx.stroke();
  }
  ctx.strokeStyle = '#8a6840';
  ctx.lineWidth = Math.max(2, s * 0.008);
  ctx.beginPath();
  ctx.moveTo(s * 0.03, s * 0.01);
  ctx.quadraticCurveTo(s * 0.05, s * 0.02, s * 0.04, s * 0.04);
  ctx.stroke();
}

function drawBird(ctx, s, prop, time) {
  const tint = prop.tint || '#f4f0e6';
  const flap = Math.sin(time * 5 + (prop.x || 0) * 12) * s * 0.01;
  const face = prop.face || 1;
  ctx.save();
  ctx.scale(face, 1);
  fillEllipse(ctx, 0, 0, s * 0.028, s * 0.016, tint);
  fillEllipse(ctx, s * 0.02, -s * 0.008, s * 0.012, s * 0.01, tint);
  fillPoly(ctx, [
    [s * 0.03, -s * 0.008],
    [s * 0.048, -s * 0.004],
    [s * 0.03, 0],
  ], '#e2a040', 0);
  ctx.fillStyle = prop.wing || '#d8d0c4';
  ctx.beginPath();
  ctx.moveTo(-s * 0.01, 0);
  ctx.quadraticCurveTo(-s * 0.02, -s * 0.03 - flap, s * 0.01, -s * 0.004);
  ctx.fill();
  fillCircle(ctx, s * 0.024, -s * 0.01, s * 0.0025, '#2a2118');
  ctx.restore();
}

function drawBoat(ctx, s, prop, time) {
  const hull = prop.hull || '#8c4a32';
  const flag = prop.flag || '#e2b14a';
  const wave = Math.sin(time * 1.6) * s * 0.004;
  ctx.save();
  ctx.translate(0, wave);
  fillPoly(ctx, [
    [-s * 0.11, 0],
    [s * 0.11, 0],
    [s * 0.07, s * 0.045],
    [-s * 0.07, s * 0.045],
  ], hull, Math.max(1.4, s * 0.004));
  if (prop.stripe) {
    ctx.strokeStyle = '#f6ead6';
    ctx.lineWidth = Math.max(3, s * 0.012);
    ctx.beginPath();
    ctx.moveTo(-s * 0.045, s * 0.02);
    ctx.lineTo(s * 0.045, s * 0.02);
    ctx.stroke();
  }
  fillRoundRect(ctx, -s * 0.03, -s * 0.03, s * 0.05, s * 0.032, 2, '#f0d2a8');
  strokeRoundSafe(ctx, -s * 0.03, -s * 0.03, s * 0.05, s * 0.032);
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-s * 0.02, 0);
  ctx.lineTo(-s * 0.02, -s * 0.16);
  ctx.stroke();
  if (prop.flag !== 'off') {
    const flutter = Math.sin(time * 3) * s * 0.01;
    fillPoly(ctx, [
      [-s * 0.02, -s * 0.15],
      [s * 0.03 + flutter, -s * 0.125],
      [-s * 0.02, -s * 0.1],
    ], flag, 1);
  }
  ctx.fillStyle = 'rgba(42,28,16,0.75)';
  ctx.font = `700 ${Math.max(9, s * 0.02)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.fillText('MOTH', s * 0.01, s * 0.03);
  ctx.restore();
}

function drawPennant(ctx, s, prop, time) {
  const flutter = Math.sin(time * 3.2) * s * 0.01;
  fillPoly(ctx, [
    [-s * 0.015, -s * 0.03],
    [s * 0.05 + flutter, 0],
    [-s * 0.015, s * 0.032],
  ], prop.flag || '#e23b3b', 1.4);
}

function drawButterfly(ctx, s, prop, time) {
  const wing = prop.wing || '#d4607a';
  const flap = 0.45 + Math.sin(time * 8) * 0.35;
  ctx.fillStyle = wing;
  ctx.beginPath();
  ctx.ellipse(-s * 0.012, -s * 0.004, s * 0.016 * flap, s * 0.012, -0.4, 0, Math.PI * 2);
  ctx.ellipse(s * 0.012, -s * 0.004, s * 0.016 * flap, s * 0.012, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2a2118';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.016);
  ctx.lineTo(0, s * 0.016);
  ctx.stroke();
}

function drawCan(ctx, s) {
  fillEllipse(ctx, 0, s * 0.035, s * 0.07, s * 0.02, 'rgba(40,24,12,0.22)');
  fillRoundRect(ctx, -s * 0.045, -s * 0.02, s * 0.08, s * 0.055, 8, '#3f8f9a');
  strokeRoundSafe(ctx, -s * 0.045, -s * 0.02, s * 0.08, s * 0.055);
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fillRect(-s * 0.03, -s * 0.008, s * 0.012, s * 0.03);
  ctx.strokeStyle = '#21484e';
  ctx.lineWidth = Math.max(3, s * 0.012);
  ctx.beginPath();
  ctx.moveTo(s * 0.02, 0);
  ctx.quadraticCurveTo(s * 0.05, -s * 0.028, s * 0.055, -s * 0.04);
  ctx.stroke();
  fillCircle(ctx, s * 0.055, -s * 0.042, s * 0.012, '#2a6a72');
  ctx.beginPath();
  ctx.arc(-s * 0.038, s * 0.004, s * 0.024, Math.PI * 0.45, Math.PI * 1.55);
  ctx.stroke();
}

function drawLeaf(ctx, s, prop) {
  const tint = prop.tint || '#3f7a40';
  ctx.fillStyle = tint;
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.05, s * 0.022, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(20,40,16,0.7)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-s * 0.03, s * 0.012);
  ctx.lineTo(s * 0.03, -s * 0.016);
  ctx.stroke();
}

function drawCrack(ctx, s) {
  ctx.strokeStyle = 'rgba(42, 28, 20, 0.85)';
  ctx.lineWidth = Math.max(1.6, s * 0.006);
  ctx.beginPath();
  ctx.moveTo(-s * 0.01, -s * 0.04);
  ctx.lineTo(s * 0.008, -s * 0.01);
  ctx.lineTo(-s * 0.012, s * 0.012);
  ctx.lineTo(s * 0.016, s * 0.04);
  ctx.moveTo(s * 0.008, -s * 0.01);
  ctx.lineTo(s * 0.03, -s * 0.02);
  ctx.stroke();
}

function drawTag(ctx, s, prop) {
  fillRoundRect(ctx, -s * 0.016, -s * 0.012, s * 0.032, s * 0.024, 2, prop.tint || '#f0c14a');
  strokeRoundSafe(ctx, -s * 0.016, -s * 0.012, s * 0.032, s * 0.024);
  ctx.fillStyle = '#2a2118';
  ctx.font = `700 ${Math.max(8, s * 0.016)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ROW', 0, 1);
}

function drawStall(ctx, s, prop) {
  const cloth = prop.cloth || '#c4503a';
  const stripe = prop.stripe || '#f4e2c4';
  fillEllipse(ctx, 0, s * 0.12, s * 0.16, s * 0.03, 'rgba(20,10,6,0.25)');
  ctx.fillStyle = '#6b4228';
  ctx.fillRect(-s * 0.14, -s * 0.02, s * 0.018, s * 0.16);
  ctx.fillRect(s * 0.122, -s * 0.02, s * 0.018, s * 0.16);
  const roofW = s * 0.32;
  const roofH = s * 0.07;
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i % 2 === 0 ? cloth : stripe;
    ctx.fillRect(-roofW / 2 + (roofW / 7) * i, -s * 0.1, roofW / 7 + 0.4, roofH);
  }
  ctx.strokeStyle = 'rgba(32,22,14,0.8)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(-roofW / 2, -s * 0.1, roofW, roofH);
  fillRoundRect(ctx, -s * 0.13, s * 0.02, s * 0.26, s * 0.045, 3, '#e6c49a');
  strokeRoundSafe(ctx, -s * 0.13, s * 0.02, s * 0.26, s * 0.045);
  const wares = prop.wares || '#c4503a';
  for (let i = 0; i < 5; i++) {
    fillCircle(ctx, -s * 0.09 + i * s * 0.045, s * 0.038, s * 0.012, i % 2 === 0 ? wares : '#e2b06a');
    fillCircle(ctx, -s * 0.094 + i * s * 0.045, s * 0.034, s * 0.004, 'rgba(255,255,255,0.4)');
  }
  if (prop.bundle) {
    fillCircle(ctx, 0, s * 0.042, s * 0.02, prop.bundle);
    fillCircle(ctx, -s * 0.006, s * 0.036, s * 0.006, 'rgba(255,255,255,0.55)');
  }
  ctx.strokeStyle = 'rgba(90, 52, 28, 0.45)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-s * 0.133, s * 0.01);
  ctx.lineTo(-s * 0.128, s * 0.12);
  ctx.moveTo(s * 0.128, -s * 0.01);
  ctx.lineTo(s * 0.133, s * 0.1);
  ctx.stroke();
}

function drawBanner(ctx, s, prop) {
  const cloth = prop.cloth || '#8c3a3a';
  fillPoly(ctx, [
    [-s * 0.05, -s * 0.06],
    [s * 0.05, -s * 0.06],
    [s * 0.05, s * 0.05],
    [0, s * 0.08],
    [-s * 0.05, s * 0.05],
  ], cloth, Math.max(1.4, s * 0.004));
  ctx.strokeStyle = '#5a2a18';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-s * 0.055, -s * 0.06);
  ctx.lineTo(s * 0.055, -s * 0.06);
  ctx.stroke();
  if (prop.emblem === 'diamond') {
    fillPoly(ctx, [
      [0, -s * 0.02],
      [s * 0.018, s * 0.005],
      [0, s * 0.03],
      [-s * 0.018, s * 0.005],
    ], '#f6ead6', 0);
  } else {
    fillCircle(ctx, 0, s * 0.004, s * 0.016, '#f6ead6');
    fillCircle(ctx, 0, s * 0.004, s * 0.006, cloth);
  }
}

function drawVendor(ctx, s, prop) {
  const scarf = prop.scarf || '#d4654a';
  fillEllipse(ctx, 0, s * 0.08, s * 0.05, s * 0.014, 'rgba(20,10,6,0.28)');
  fillRoundRect(ctx, -s * 0.03, -s * 0.01, s * 0.06, s * 0.09, 8, prop.coat || '#2c3a44');
  fillCircle(ctx, 0, -s * 0.045, s * 0.026, '#e6c2a4');
  fillCircle(ctx, -s * 0.01, -s * 0.046, s * 0.003, '#2a2118');
  fillCircle(ctx, s * 0.01, -s * 0.046, s * 0.003, '#2a2118');
  ctx.strokeStyle = '#a06858';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, -s * 0.04, s * 0.008, 0.25, Math.PI - 0.25);
  ctx.stroke();
  fillEllipse(ctx, 0, -s * 0.06, s * 0.028, s * 0.016, prop.hat || '#2a2118');
  ctx.fillStyle = scarf;
  ctx.beginPath();
  ctx.moveTo(-s * 0.03, -s * 0.02);
  ctx.quadraticCurveTo(0, s * 0.045, s * 0.042, s * 0.02);
  ctx.lineTo(s * 0.02, -s * 0.028);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(32,22,14,0.7)';
  ctx.lineWidth = 1.3;
  ctx.stroke();
}

function drawSkewers(ctx, s, prop) {
  const count = prop.count ?? 3;
  fillRoundRect(ctx, -s * 0.06, s * 0.01, s * 0.12, s * 0.025, 3, '#5a4030');
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * s * 0.028;
    ctx.strokeStyle = '#e6d2b0';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x, -s * 0.03);
    ctx.lineTo(x, s * 0.02);
    ctx.stroke();
    fillCircle(ctx, x, -s * 0.02, s * 0.008, '#c4503a');
    fillCircle(ctx, x, -s * 0.004, s * 0.007, '#e2b06a');
  }
}

function drawHanging(ctx, s, prop, time) {
  ctx.translate(Math.sin((time || 0) * 1.7 + (prop.x || 0) * 9) * s * 0.005, 0);
  ctx.strokeStyle = '#2a2118';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.06);
  ctx.lineTo(0, -s * 0.03);
  ctx.stroke();
  if (prop.goods === 'pepper') {
    for (let i = -1; i <= 1; i++) {
      ctx.fillStyle = i === 0 ? '#d64545' : '#c43838';
      ctx.beginPath();
      ctx.ellipse(i * s * 0.016, s * 0.01, s * 0.01, s * 0.022, 0.2 * i, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    fillEllipse(ctx, 0, s * 0.005, s * 0.03, s * 0.012, '#8aa4b0');
    fillPoly(ctx, [
      [s * 0.02, 0],
      [s * 0.04, -s * 0.01],
      [s * 0.04, s * 0.012],
    ], '#8aa4b0', 0);
    fillCircle(ctx, -s * 0.012, -s * 0.002, s * 0.003, '#2a2118');
  }
}

function drawSteam(ctx, s, _prop, time) {
  for (let i = 0; i < 3; i++) {
    const rise = ((time * 0.35 + i * 0.33) % 1);
    const alpha = 0.25 + (1 - rise) * 0.4;
    ctx.strokeStyle = `rgba(244, 236, 228, ${alpha})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    const x = (i - 1) * s * 0.016;
    ctx.moveTo(x, s * 0.02);
    ctx.quadraticCurveTo(x + s * 0.02, -rise * s * 0.04, x, -s * 0.02 - rise * s * 0.05);
    ctx.stroke();
  }
}

function drawMat(ctx, s, prop) {
  const w = s * 0.12;
  const h = s * 0.05;
  fillRoundRect(ctx, -w / 2, -h / 2, w, h, 3, '#6b3a32');
  ctx.strokeStyle = '#f0d2a8';
  ctx.lineWidth = 1.4;
  if (prop.pattern === 'dots') {
    for (let row = -1; row <= 1; row++) {
      for (let col = -2; col <= 2; col++) {
        fillCircle(ctx, col * s * 0.018, row * s * 0.012, s * 0.004, '#f0d2a8');
      }
    }
  } else {
    ctx.beginPath();
    for (let i = -2; i <= 2; i++) {
      ctx.moveTo(i * s * 0.02 - s * 0.012, h / 2 - 2);
      ctx.lineTo(i * s * 0.02, -h / 2 + 2);
      ctx.lineTo(i * s * 0.02 + s * 0.012, h / 2 - 2);
    }
    ctx.stroke();
  }
}

function drawClock(ctx, s, prop) {
  fillCircle(ctx, 0, 0, s * 0.055, '#f6ead6');
  strokeEllipse(ctx, 0, 0, s * 0.055, s * 0.055, 3, '#2a2118');
  ctx.strokeStyle = '#2a2118';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * s * 0.04, Math.sin(angle) * s * 0.04);
    ctx.lineTo(Math.cos(angle) * s * 0.048, Math.sin(angle) * s * 0.048);
    ctx.stroke();
  }
  const minute = prop.minute ?? 10;
  const hour = prop.hour ?? 10;
  drawHand(ctx, s, ((hour % 12) + minute / 60) / 12, s * 0.03, 3);
  drawHand(ctx, s, minute / 60, s * 0.044, 2);
  fillCircle(ctx, 0, 0, s * 0.006, '#c4503a');
}

function drawHand(ctx, s, turn, length, width) {
  const angle = turn * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#2a2118';
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(angle) * length, Math.sin(angle) * length);
  ctx.stroke();
  void s;
}

function drawFountain(ctx, s, prop, time) {
  const spray = prop.spray ?? 1;
  fillEllipse(ctx, 0, s * 0.04, s * 0.1, s * 0.028, prop.rim || '#d8c4a0');
  strokeEllipse(ctx, 0, s * 0.04, s * 0.1, s * 0.028, 1.6, '#5a4632');
  fillEllipse(ctx, 0, s * 0.03, s * 0.07, s * 0.018, '#3d7e8a');
  if (prop.jewel) {
    fillCircle(ctx, 0, s * 0.03, s * 0.014, prop.jewel);
    fillCircle(ctx, -s * 0.004, s * 0.026, s * 0.004, 'rgba(255,255,255,0.7)');
  }
  const jets = 5;
  for (let i = 0; i < jets; i++) {
    const x = (i - (jets - 1) / 2) * s * 0.02;
    const height = s * 0.08 * spray * (1 - Math.abs(i - 2) * 0.12);
    const wobble = Math.sin(time * 3 + i) * s * 0.004;
    ctx.strokeStyle = 'rgba(210, 240, 245, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, s * 0.02);
    ctx.quadraticCurveTo(x + wobble, s * 0.02 - height * 0.6, x * 0.3, s * 0.02 - height);
    ctx.stroke();
  }
}

function drawStatue(ctx, s, prop) {
  fillRoundRect(ctx, -s * 0.04, s * 0.02, s * 0.08, s * 0.04, 2, '#cbb89a');
  fillRoundRect(ctx, -s * 0.016, -s * 0.05, s * 0.032, s * 0.07, 6, '#d9c7a6');
  fillCircle(ctx, 0, -s * 0.07, s * 0.016, '#d9c7a6');
  if (prop.held === 'lantern') {
    fillRoundRect(ctx, s * 0.02, -s * 0.04, s * 0.02, s * 0.028, 2, '#f2b14a');
    strokeRoundSafe(ctx, s * 0.02, -s * 0.04, s * 0.02, s * 0.028);
  } else {
    fillRoundRect(ctx, s * 0.018, -s * 0.03, s * 0.026, s * 0.02, 1, '#6b3a32');
    ctx.strokeStyle = '#f0d2a8';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(s * 0.022, -s * 0.024);
    ctx.lineTo(s * 0.04, -s * 0.024);
    ctx.moveTo(s * 0.022, -s * 0.018);
    ctx.lineTo(s * 0.038, -s * 0.018);
    ctx.stroke();
  }
}

function drawTree(ctx, s, prop) {
  const crown = prop.crown ?? 1;
  fillRoundRect(ctx, -s * 0.012, s * 0.02, s * 0.024, s * 0.08, 2, '#5a3a28');
  fillEllipse(ctx, 0, -s * 0.02 * crown, s * 0.08 * crown, s * 0.06 * crown, '#2f6a40');
  fillEllipse(ctx, -s * 0.04, s * 0.005, s * 0.05, s * 0.04, '#3d7a48');
  fillEllipse(ctx, s * 0.045, 0, s * 0.05, s * 0.038, '#347244');
  if (prop.fruit) {
    fillCircle(ctx, -s * 0.032, -s * 0.028, s * 0.018, prop.fruit);
    fillCircle(ctx, -s * 0.014, -s * 0.04, s * 0.014, prop.fruit);
    fillCircle(ctx, -s * 0.044, -s * 0.018, s * 0.013, prop.fruit);
    fillCircle(ctx, -s * 0.036, -s * 0.034, s * 0.005, 'rgba(255,255,255,0.5)');
  }
}

function drawFlock(ctx, s, prop, time) {
  const count = prop.count ?? 3;
  const wing = prop.wing || '#b7c0c8';
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * s * 0.045;
    ctx.save();
    ctx.translate(x, i % 2 === 0 ? 0 : s * 0.012);
    drawBird(ctx, s * 0.75, { tint: prop.tint || '#e4e8ee', wing, face: prop.face || (i % 2 === 0 ? 1 : -1), x: i }, time);
    ctx.restore();
  }
}

function drawLamppost(ctx, s, prop, time) {
  const glass = prop.glass || '#f2b14a';
  ctx.strokeStyle = '#2a2118';
  ctx.lineWidth = Math.max(2, s * 0.01);
  ctx.beginPath();
  ctx.moveTo(0, s * 0.1);
  ctx.lineTo(0, -s * 0.02);
  ctx.lineTo(s * 0.01, -s * 0.05);
  ctx.stroke();
  const flicker = 0.7 + Math.sin(time * 3.4) * 0.3;
  const glow = ctx.createRadialGradient(s * 0.01, -s * 0.05, 1, s * 0.01, -s * 0.05, s * 0.05);
  glow.addColorStop(0, `rgba(255, 210, 120, ${0.45 * flicker})`);
  glow.addColorStop(1, 'rgba(255, 180, 60, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(s * 0.01, -s * 0.05, s * 0.05, 0, Math.PI * 2);
  ctx.fill();
  fillCircle(ctx, s * 0.012, -s * 0.05, s * 0.016, glass);
  strokeEllipse(ctx, s * 0.012, -s * 0.05, s * 0.016, s * 0.016, 1.3, '#2a2118');
}

function drawFlowers(ctx, s, prop) {
  fillEllipse(ctx, 0, s * 0.01, s * 0.08, s * 0.03, '#4a6a32');
  const colors = prop.pattern === 'white'
    ? ['#f7f3ea', '#fffaf2', '#e7dcc8', '#f4f0e6']
    : ['#d4607a', '#f0c14a', '#f4f0e6', '#c4503a'];
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * s * 0.02;
    const y = (i % 2) * s * 0.01;
    fillCircle(ctx, x, y, s * 0.012, colors[i % colors.length]);
    fillCircle(ctx, x, y, s * 0.004, '#fff1c4');
  }
}

function drawJar(ctx, s, prop) {
  const tint = prop.tint || '#d8ebe6';
  fillRoundRect(ctx, -s * 0.016, -s * 0.02, s * 0.032, s * 0.04, 3, tint);
  strokeRoundSafe(ctx, -s * 0.016, -s * 0.02, s * 0.032, s * 0.04);
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.fillRect(-s * 0.008, -s * 0.012, s * 0.006, s * 0.02);
}

function drawBush(ctx, s, prop) {
  const tint = prop.tint || '#3f7a40';
  fillEllipse(ctx, -s * 0.02, 0, s * 0.03, s * 0.02, tint);
  fillEllipse(ctx, s * 0.02, s * 0.004, s * 0.028, s * 0.018, '#346838');
  fillEllipse(ctx, 0, -s * 0.012, s * 0.026, s * 0.018, '#4d8a4a');
  fillEllipse(ctx, s * 0.008, -s * 0.02, s * 0.014, s * 0.01, '#5a9454');
}

function drawDoormat(ctx, s) {
  fillRoundRect(ctx, -s * 0.04, -s * 0.012, s * 0.08, s * 0.024, 2, '#8c5a3c');
  ctx.strokeStyle = '#5a3218';
  ctx.lineWidth = 1;
  ctx.strokeRect(-s * 0.04, -s * 0.012, s * 0.08, s * 0.024);
}

function drawKettle(ctx, s, prop) {
  fillEllipse(ctx, 0, s * 0.01, s * 0.03, s * 0.02, prop.body || '#3a3e44');
  strokeEllipse(ctx, 0, s * 0.01, s * 0.03, s * 0.02, 1.4, '#1c2024');
  ctx.strokeStyle = '#2a2118';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(s * 0.02, 0);
  ctx.quadraticCurveTo(s * 0.05, -s * 0.01, s * 0.04, s * 0.02);
  ctx.stroke();
  fillEllipse(ctx, 0, -s * 0.012, s * 0.012, s * 0.006, '#5a6068');
}

function drawWindowLight(ctx, s, prop) {
  const lit = prop.lit !== false;
  const glow = prop.glow || (lit ? '#f2c56a' : '#2a3344');
  fillRoundRect(ctx, -s * 0.02, -s * 0.028, s * 0.04, s * 0.056, 2, glow);
  ctx.strokeStyle = '#1c140e';
  ctx.lineWidth = 2;
  ctx.strokeRect(-s * 0.02, -s * 0.028, s * 0.04, s * 0.056);
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.028);
  ctx.lineTo(0, s * 0.028);
  ctx.moveTo(-s * 0.02, 0);
  ctx.lineTo(s * 0.02, 0);
  ctx.stroke();
}

function drawFruit(ctx, s, prop) {
  const tint = prop.tint || '#c4503a';
  fillEllipse(ctx, 0, s * 0.02, s * 0.055, s * 0.016, 'rgba(40,20,10,0.22)');
  const spots = [[-0.022, 0.004], [0.018, 0.008], [0, -0.016], [0.02, -0.01], [-0.008, 0.012]];
  for (const [x, y] of spots) {
    fillCircle(ctx, s * x, s * y, s * 0.016, tint);
    fillCircle(ctx, s * x - s * 0.005, s * y - s * 0.005, s * 0.004, 'rgba(255,255,255,0.4)');
  }
}

function drawBarrel(ctx, s, prop) {
  const shade = prop.shade || '#8c5a32';
  fillEllipse(ctx, 0, s * 0.03, s * 0.04, s * 0.014, 'rgba(30,16,8,0.25)');
  fillEllipse(ctx, 0, -s * 0.02, s * 0.032, s * 0.014, '#c48a4a');
  fillRoundRect(ctx, -s * 0.032, -s * 0.02, s * 0.064, s * 0.05, 4, shade);
  ctx.strokeStyle = '#5a3218';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-s * 0.032, -s * 0.004);
  ctx.lineTo(s * 0.032, -s * 0.004);
  ctx.moveTo(-s * 0.032, s * 0.016);
  ctx.lineTo(s * 0.032, s * 0.016);
  ctx.stroke();
}

function drawNet(ctx, s) {
  ctx.strokeStyle = 'rgba(214, 196, 160, 0.85)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-s * 0.06, -s * 0.04 + i * s * 0.018);
    ctx.quadraticCurveTo(0, -s * 0.01 + i * s * 0.02, s * 0.07, -s * 0.03 + i * s * 0.016);
    ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(-s * 0.04 + i * s * 0.03, -s * 0.05);
    ctx.quadraticCurveTo(-s * 0.02 + i * s * 0.028, 0, -s * 0.03 + i * s * 0.03, s * 0.04);
    ctx.stroke();
  }
}

function drawBuoy(ctx, s, prop) {
  const tint = prop.tint || '#d64545';
  fillEllipse(ctx, 0, s * 0.03, s * 0.03, s * 0.01, 'rgba(20,30,40,0.25)');
  fillCircle(ctx, 0, 0, s * 0.028, tint);
  ctx.fillStyle = '#f6ead6';
  ctx.fillRect(-s * 0.028, -s * 0.006, s * 0.056, s * 0.012);
  strokeEllipse(ctx, 0, 0, s * 0.028, s * 0.028, 1.4, '#2a2118');
}

function drawBunting(ctx, s, prop) {
  const tint = prop.tint || '#c4503a';
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-s * 0.12, -s * 0.02);
  ctx.lineTo(s * 0.12, s * 0.01);
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const x = -s * 0.09 + i * s * 0.045;
    const y = -s * 0.014 + i * s * 0.006;
    fillPoly(ctx, [
      [x - s * 0.012, y],
      [x + s * 0.012, y],
      [x, y + s * 0.028],
    ], i % 2 === 0 ? tint : '#f4e2c4', 1);
  }
}

function drawShelf(ctx, s) {
  ctx.fillStyle = '#6b442c';
  ctx.fillRect(-s * 0.012, -s * 0.02, s * 0.014, s * 0.08);
  ctx.fillRect(s * 0.1, -s * 0.02, s * 0.014, s * 0.08);
  ctx.fillStyle = '#a87848';
  ctx.fillRect(-s * 0.02, -s * 0.02, s * 0.16, s * 0.012);
  ctx.fillRect(-s * 0.02, s * 0.03, s * 0.16, s * 0.012);
  ctx.fillStyle = 'rgba(40,24,12,0.2)';
  ctx.fillRect(-s * 0.02, -s * 0.008, s * 0.16, s * 0.008);
}

function drawReflect(ctx, s, prop) {
  ctx.fillStyle = prop.tint || 'rgba(214, 232, 236, 0.72)';
  ctx.beginPath();
  ctx.moveTo(-s * 0.05, -s * 0.004);
  ctx.lineTo(s * 0.05, -s * 0.004);
  ctx.lineTo(s * 0.032, s * 0.016);
  ctx.lineTo(-s * 0.032, s * 0.016);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 248, 226, 0.8)';
  ctx.fillRect(-s * 0.026, -s * 0.001, s * 0.04, s * 0.004);
}
