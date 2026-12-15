// Five wick-scenes. Left picture is the base look. Right picture applies each variant.

import { paintBackdrop } from './backdrops.js';
import { HIT_SLOP } from './config.js';
import { drawProp } from './props.js';
import { decorSeedFor } from './random.js';

const SCENES = [
  bunStreet(),
  saltglassPier(),
  glasshouseAisle(),
  bellcourtSquare(),
  twoWickMarket(),
];

export function sceneCatalog() {
  return SCENES;
}

export function sceneCount() {
  return SCENES.length;
}

export function sceneAt(index) {
  return SCENES[index];
}

export function resolveLook(prop, side) {
  if (prop.only && prop.only !== side) return null;
  if (side !== 'right' || !prop.variant) return prop;
  return Object.assign({}, prop, prop.variant);
}

export function paintScenePanel(ctx, w, h, scene, side, time, huntSeed) {
  const decorSeed = decorSeedFor(scene.seed, huntSeed);
  paintBackdrop(ctx, w, h, scene, time, decorSeed);
  const view = { ctx, w, h, time };
  for (const prop of scene.props) {
    const look = resolveLook(prop, side);
    if (!look || look.hidden) continue;
    drawProp(view, look);
  }
}

export function auditTwinwickScenes() {
  const problems = [];
  for (const scene of SCENES) {
    const ids = new Set();
    for (const diff of scene.differences) {
      if (ids.has(diff.id)) problems.push(`${scene.id} duplicate ${diff.id}`);
      ids.add(diff.id);
      if (diff.x < 0.04 || diff.x > 0.96 || diff.y < 0.04 || diff.y > 0.96) {
        problems.push(`${diff.id} sits on the frame`);
      }
    }
    const used = new Set();
    for (const prop of scene.props) {
      if (!prop.kind) problems.push(`${scene.id} prop missing kind`);
      if (!prop.diff) continue;
      if (!ids.has(prop.diff)) problems.push(`${scene.id} prop diff ${prop.diff} missing`);
      used.add(prop.diff);
    }
    for (const id of ids) {
      if (!used.has(id)) problems.push(`${scene.id} unused diff ${id}`);
    }
    const width = 620;
    const height = 620;
    for (let i = 0; i < scene.differences.length; i++) {
      for (let j = i + 1; j < scene.differences.length; j++) {
        const a = scene.differences[i];
        const b = scene.differences[j];
        const dist = Math.hypot((a.x - b.x) * width, (a.y - b.y) * height);
        const need = (a.r + b.r) * width * HIT_SLOP;
        if (dist < need) problems.push(`${a.id} overlaps ${b.id}`);
      }
    }
  }
  return problems;
}

function bunStreet() {
  return {
    id: 'bun-street',
    title: 'Bun Street Stoop',
    blurb: 'Dawn on the stoop. Match the bake, the stripe, and the small things.',
    seconds: 88,
    hints: 3,
    seed: 101,
    backdrop: 'bun',
    differences: [
      { id: 'bun-sign', x: 0.3, y: 0.36, r: 0.05 },
      { id: 'bun-awning', x: 0.72, y: 0.4, r: 0.1 },
      { id: 'bun-loaves', x: 0.72, y: 0.64, r: 0.05 },
      { id: 'bun-bloom', x: 0.14, y: 0.66, r: 0.048 },
      { id: 'bun-collar', x: 0.4, y: 0.825, r: 0.05 },
      { id: 'bun-bell', x: 0.885, y: 0.72, r: 0.04 },
    ],
    props: [
      { kind: 'bunting', x: 0.5, y: 0.24, tint: '#c4503a' },
      { kind: 'signboard', x: 0.3, y: 0.36, label: '4', wide: 0.12, diff: 'bun-sign', variant: { label: '9' } },
      { kind: 'awning', x: 0.72, y: 0.43, stripe: '#d4654a', diff: 'bun-awning', variant: { stripe: '#2f6f6a' } },
      { kind: 'loaves', x: 0.72, y: 0.64, count: 3, tint: '#f0c56a', diff: 'bun-loaves', variant: { tint: '#8a4a28' } },
      { kind: 'pot', x: 0.14, y: 0.66, bloom: '#d4607a', diff: 'bun-bloom', variant: { bloom: '#e2b143' } },
      { kind: 'pot', x: 0.9, y: 0.64, bloom: '#f4f0e6', pattern: 'stripes' },
      { kind: 'cat', x: 0.36, y: 0.84, collar: '#c23b3b', tail: 'up', diff: 'bun-collar', variant: { collar: '#2f8f86' } },
      { kind: 'bicycle', x: 0.84, y: 0.78, bell: true, bellTint: '#f0c14a', diff: 'bun-bell', variant: { bellTint: '#d64545' } },
      { kind: 'basket', x: 0.52, y: 0.84, count: 3 },
      { kind: 'doormat', x: 0.48, y: 0.78 },
      { kind: 'lantern', x: 0.18, y: 0.5, glass: '#f2b14a' },
      { kind: 'bush', x: 0.08, y: 0.74, tint: '#3f7a40' },
      { kind: 'bush', x: 0.58, y: 0.74, s: 0.8, tint: '#2f6a38' },
      { kind: 'crate', x: 0.6, y: 0.86, shade: '#b5814a', mark: 'R' },
      { kind: 'jar', x: 0.24, y: 0.8, tint: '#d5ebe4' },
      { kind: 'fruit', x: 0.5, y: 0.7, tint: '#c4503a' },
      { kind: 'barrel', x: 0.08, y: 0.86, shade: '#8c5a32' },
      { kind: 'flowers', x: 0.94, y: 0.84, s: 0.75 },
    ],
  };
}

function saltglassPier() {
  return {
    id: 'saltglass-pier',
    title: 'Saltglass Pier',
    blurb: 'Morning tide. The flag, the hull, and a reflection in the water disagree.',
    seconds: 76,
    hints: 2,
    seed: 202,
    backdrop: 'pier',
    differences: [
      { id: 'pier-flag', x: 0.32, y: 0.34, r: 0.06 },
      { id: 'pier-gull', x: 0.56, y: 0.28, r: 0.046 },
      { id: 'pier-lantern', x: 0.86, y: 0.38, r: 0.046 },
      { id: 'pier-stripe', x: 0.32, y: 0.52, r: 0.05 },
      { id: 'pier-crate', x: 0.7, y: 0.78, r: 0.046 },
      { id: 'pier-reflect', x: 0.74, y: 0.6, r: 0.07 },
      { id: 'pier-buoy', x: 0.92, y: 0.56, r: 0.042 },
    ],
    props: [
      { kind: 'boat', x: 0.32, y: 0.5, flag: 'off', stripe: false, diff: 'pier-stripe', variant: { stripe: true } },
      { kind: 'pennant', x: 0.3, y: 0.34, flag: '#e23b3b', diff: 'pier-flag', variant: { flag: '#2f8f86' } },
      { kind: 'boat', x: 0.74, y: 0.48, s: 0.78, flag: '#f4f0e6', hull: '#3d5c6e', stripe: false },
      { kind: 'bird', x: 0.56, y: 0.28, tint: '#f7f4ee', wing: '#d9d3c8', face: 1, diff: 'pier-gull', variant: { face: -1, wing: '#3d6a88' } },
      { kind: 'bird', x: 0.12, y: 0.24, s: 0.75, tint: '#f7f4ee', face: -1 },
      { kind: 'bird', x: 0.42, y: 0.2, s: 0.65, tint: '#f7f4ee', face: 1 },
      { kind: 'lantern', x: 0.86, y: 0.38, glass: '#f2b14a', diff: 'pier-lantern', variant: { glass: '#3faf78' } },
      { kind: 'crate', x: 0.4, y: 0.82, shade: '#c4925a', mark: 'S' },
      { kind: 'crate', x: 0.56, y: 0.82, shade: '#a97440', mark: 'A' },
      { kind: 'crate', x: 0.7, y: 0.78, shade: '#d2a36a', mark: 'M', diff: 'pier-crate', variant: { shade: '#5a3420' } },
      { kind: 'reflect', x: 0.74, y: 0.6, diff: 'pier-reflect', variant: { hidden: true } },
      { kind: 'rope', x: 0.18, y: 0.84 },
      { kind: 'rope', x: 0.86, y: 0.86, s: 0.8 },
      { kind: 'jar', x: 0.28, y: 0.78, tint: '#d5ebe4' },
      { kind: 'barrel', x: 0.2, y: 0.76 },
      { kind: 'barrel', x: 0.8, y: 0.8, shade: '#6b4428' },
      { kind: 'net', x: 0.5, y: 0.44, s: 1.15 },
      { kind: 'buoy', x: 0.14, y: 0.58, tint: '#d64545' },
      { kind: 'buoy', x: 0.92, y: 0.56, s: 0.85, tint: '#f0c14a', diff: 'pier-buoy', variant: { tint: '#3faf78' } },
      { kind: 'basket', x: 0.64, y: 0.86, count: 3 },
    ],
  };
}

function glasshouseAisle() {
  return {
    id: 'glasshouse',
    title: 'Glasshouse Aisle',
    blurb: 'Noon in the glass. The colour, the turn, and one bloom among the rest.',
    seconds: 66,
    hints: 2,
    seed: 303,
    backdrop: 'glass',
    differences: [
      { id: 'glass-bloom', x: 0.5, y: 0.34, r: 0.048 },
      { id: 'glass-pot', x: 0.26, y: 0.72, r: 0.046 },
      { id: 'glass-can', x: 0.14, y: 0.82, r: 0.072 },
      { id: 'glass-leaf', x: 0.66, y: 0.48, r: 0.044 },
      { id: 'glass-wing', x: 0.78, y: 0.2, r: 0.042 },
      { id: 'glass-jar', x: 0.86, y: 0.62, r: 0.044 },
      { id: 'glass-tag', x: 0.4, y: 0.54, r: 0.04 },
      { id: 'glass-bud', x: 0.16, y: 0.49, r: 0.042 },
    ],
    props: [
      { kind: 'shelf', x: 0.32, y: 0.58, s: 1.2 },
      { kind: 'shelf', x: 0.7, y: 0.58, s: 1.15 },
      { kind: 'pot', x: 0.5, y: 0.36, s: 1.45, bloom: '#d4607a', diff: 'glass-bloom', variant: { bloom: '#7a5cc4' } },
      { kind: 'pot', x: 0.26, y: 0.68, s: 1.2, pattern: 'stripes', bloom: '#f0c14a', clay: '#c46a45', diff: 'glass-pot', variant: { clay: '#2a6f8a', pattern: 'dots' } },
      { kind: 'pot', x: 0.74, y: 0.7, pattern: 'plain', bloom: '#f4f0e6' },
      { kind: 'pot', x: 0.16, y: 0.52, s: 0.9, bloom: '#e07a8a', pattern: 'dots', diff: 'glass-bud', variant: { bloom: '#f0c14a' } },
      { kind: 'pot', x: 0.88, y: 0.46, s: 0.9, bloom: '#f0c14a', pattern: 'stripes' },
      { kind: 'pot', x: 0.36, y: 0.46, s: 0.8, bloom: '#f7f1e4', pattern: 'plain' },
      { kind: 'pot', x: 0.34, y: 0.3, s: 0.7, bloom: '#f4f0e6', pattern: 'plain' },
      { kind: 'pot', x: 0.62, y: 0.24, s: 0.68, bloom: '#7eb6a0', pattern: 'dots' },
      { kind: 'leaf', x: 0.22, y: 0.32, s: 0.7, tint: '#2f6a38' },
      { kind: 'leaf', x: 0.8, y: 0.32, s: 0.65, tint: '#3f7a40' },
      { kind: 'bush', x: 0.58, y: 0.62, s: 0.95, tint: '#3d7a44' },
      { kind: 'bush', x: 0.42, y: 0.42, s: 0.7, tint: '#2f6a38' },
      { kind: 'can', x: 0.14, y: 0.82, s: 1.15, diff: 'glass-can', variant: { rot: 0.6 } },
      { kind: 'leaf', x: 0.66, y: 0.48, s: 1.15, tint: '#3f7a40', diff: 'glass-leaf', variant: { tint: '#c45a3a' } },
      { kind: 'leaf', x: 0.56, y: 0.44, s: 0.8, tint: '#2f6a38' },
      { kind: 'leaf', x: 0.74, y: 0.56, s: 0.8, tint: '#3f7a40' },
      { kind: 'butterfly', x: 0.78, y: 0.2, wing: '#f0c14a', diff: 'glass-wing', variant: { wing: '#d4607a' } },
      { kind: 'butterfly', x: 0.24, y: 0.22, s: 0.9, wing: '#7eb6a0' },
      { kind: 'jar', x: 0.86, y: 0.62, s: 1.55, tint: '#d5ebe4', diff: 'glass-jar', variant: { tint: '#e07a3a' } },
      { kind: 'jar', x: 0.6, y: 0.74, tint: '#e7d8c0' },
      { kind: 'tag', x: 0.4, y: 0.54, s: 1.15, tint: '#f0c14a', diff: 'glass-tag', variant: { tint: '#3faf78' } },
      { kind: 'tag', x: 0.7, y: 0.38, s: 0.9, tint: '#e7d8c0' },
      { kind: 'fruit', x: 0.48, y: 0.8, s: 0.85, tint: '#c4503a' },
      { kind: 'flowers', x: 0.92, y: 0.82, s: 0.8 },
    ],
  };
}

function twoWickMarket() {
  return {
    id: 'two-wick-market',
    title: 'Two-Wick Market',
    blurb: 'Night trade under two moons. One bundle, one fruit pile, and the banner disagree.',
    seconds: 48,
    hints: 1,
    seed: 404,
    backdrop: 'market',
    differences: [
      { id: 'market-lantern', x: 0.26, y: 0.28, r: 0.044 },
      { id: 'market-banner', x: 0.5, y: 0.14, r: 0.048 },
      { id: 'market-skewers', x: 0.72, y: 0.56, r: 0.052 },
      { id: 'market-collar', x: 0.44, y: 0.385, r: 0.046 },
      { id: 'market-hanging', x: 0.16, y: 0.46, r: 0.046 },
      { id: 'market-kettle', x: 0.56, y: 0.5, r: 0.044 },
      { id: 'market-scarf', x: 0.86, y: 0.66, r: 0.048 },
      { id: 'market-mat', x: 0.28, y: 0.86, r: 0.062 },
      { id: 'market-bundle', x: 0.3, y: 0.642, r: 0.042 },
      { id: 'market-fruit', x: 0.58, y: 0.74, r: 0.046 },
    ],
    props: [
      { kind: 'bunting', x: 0.5, y: 0.22, s: 1.05, tint: '#f0c14a' },
      { kind: 'stall', x: 0.3, y: 0.6, cloth: '#c4503a', stripe: '#f4e2c4', wares: '#c4503a', bundle: '#6a3a28', diff: 'market-bundle', variant: { bundle: '#d7e2c8' } },
      { kind: 'stall', x: 0.72, y: 0.62, cloth: '#2f6f6a', stripe: '#e7d3b0', wares: '#e2b06a' },
      { kind: 'banner', x: 0.5, y: 0.14, cloth: '#8c3a3a', emblem: 'circle', diff: 'market-banner', variant: { emblem: 'diamond' } },
      { kind: 'lantern', x: 0.16, y: 0.26, glass: '#f2b14a' },
      { kind: 'lantern', x: 0.26, y: 0.28, glass: '#d64545', diff: 'market-lantern', variant: { glass: '#f2b14a' } },
      { kind: 'lantern', x: 0.36, y: 0.26, glass: '#f2b14a' },
      { kind: 'lantern', x: 0.62, y: 0.28, glass: '#f2b14a' },
      { kind: 'lantern', x: 0.8, y: 0.32, glass: '#f2b14a' },
      { kind: 'cat', x: 0.4, y: 0.4, s: 0.95, collar: '#f0c14a', tail: 'up', diff: 'market-collar', variant: { collar: '#2a8f86' } },
      { kind: 'hanging', x: 0.16, y: 0.46, goods: 'fish', diff: 'market-hanging', variant: { goods: 'pepper' } },
      { kind: 'hanging', x: 0.84, y: 0.46, goods: 'pepper' },
      { kind: 'kettle', x: 0.56, y: 0.5, s: 1.5, body: '#3a3e44', diff: 'market-kettle', variant: { body: '#8c3a3a' } },
      { kind: 'steam', x: 0.56, y: 0.42 },
      { kind: 'skewers', x: 0.72, y: 0.56, count: 3, diff: 'market-skewers', variant: { count: 4 } },
      { kind: 'vendor', x: 0.86, y: 0.66, scarf: '#d4654a', diff: 'market-scarf', variant: { scarf: '#2a8f86' } },
      { kind: 'mat', x: 0.28, y: 0.86, pattern: 'chevron', diff: 'market-mat', variant: { pattern: 'dots' } },
      { kind: 'crate', x: 0.48, y: 0.78, shade: '#8a5a34', mark: 'N' },
      { kind: 'jar', x: 0.22, y: 0.66, tint: '#e7d8c0' },
      { kind: 'jar', x: 0.34, y: 0.66, tint: '#d5ebe4' },
      { kind: 'basket', x: 0.62, y: 0.72, count: 3 },
      { kind: 'signboard', x: 0.3, y: 0.48, label: 'SALT', wide: 0.14, board: '#3a241c' },
      { kind: 'fruit', x: 0.46, y: 0.68, tint: '#c4503a' },
      { kind: 'fruit', x: 0.58, y: 0.74, s: 0.85, tint: '#e2b06a', diff: 'market-fruit', variant: { tint: '#4f8f62' } },
      { kind: 'barrel', x: 0.1, y: 0.78 },
      { kind: 'flowers', x: 0.94, y: 0.84, s: 0.7 },
      { kind: 'rope', x: 0.7, y: 0.88, s: 0.75 },
    ],
  };
}

function bellcourtSquare() {
  return {
    id: 'bellcourt',
    title: 'Bellcourt Square',
    blurb: 'Dusk in the square. The clock, a jewel in the basin, and one gull disagree.',
    seconds: 54,
    hints: 1,
    seed: 505,
    backdrop: 'square',
    differences: [
      { id: 'square-clock', x: 0.32, y: 0.2, r: 0.058 },
      { id: 'square-jewel', x: 0.74, y: 0.67, r: 0.04 },
      { id: 'square-flock', x: 0.12, y: 0.3, r: 0.07 },
      { id: 'square-flowers', x: 0.86, y: 0.86, r: 0.075 },
      { id: 'square-window', x: 0.32, y: 0.48, r: 0.042 },
      { id: 'square-statue', x: 0.53, y: 0.65, r: 0.055 },
      { id: 'square-fruit', x: 0.84, y: 0.34, r: 0.06 },
      { id: 'square-lamp', x: 0.09, y: 0.55, r: 0.044 },
      { id: 'square-bird', x: 0.72, y: 0.15, r: 0.042 },
    ],
    props: [
      { kind: 'clock', x: 0.32, y: 0.2, s: 1.2, minute: 10, hour: 10, diff: 'square-clock', variant: { minute: 35 } },
      { kind: 'fountain', x: 0.74, y: 0.64, spray: 1, rim: '#e4d2b0', jewel: '#f0c14a', diff: 'square-jewel', variant: { jewel: '#7eb6d6' } },
      { kind: 'flock', x: 0.12, y: 0.3, count: 3, wing: '#b7c0c8', diff: 'square-flock', variant: { wing: '#d4654a' } },
      { kind: 'flowers', x: 0.86, y: 0.86, pattern: 'blooms', diff: 'square-flowers', variant: { pattern: 'white' } },
      { kind: 'windowlight', x: 0.32, y: 0.48, lit: true, glow: '#f2c56a', diff: 'square-window', variant: { glow: '#7eb6d6' } },
      { kind: 'statue', x: 0.48, y: 0.72, s: 1.75, held: 'book', diff: 'square-statue', variant: { held: 'lantern' } },
      { kind: 'tree', x: 0.88, y: 0.38, s: 1.4, crown: 1, fruit: '#c4503a', diff: 'square-fruit', variant: { fruit: '#f0c14a' } },
      { kind: 'lamppost', x: 0.08, y: 0.6, glass: '#f2b14a', diff: 'square-lamp', variant: { glass: '#d64545' } },
      { kind: 'lamppost', x: 0.93, y: 0.62, glass: '#f2b14a' },
      { kind: 'signboard', x: 0.52, y: 0.4, label: 'HALL', wide: 0.14, board: '#3a241c' },
      { kind: 'banner', x: 0.64, y: 0.24, s: 0.7, cloth: '#8c3a3a', emblem: 'circle' },
      { kind: 'bush', x: 0.58, y: 0.44, s: 0.75, tint: '#2f5a40' },
      { kind: 'crate', x: 0.9, y: 0.78, shade: '#a97440', mark: 'B' },
      { kind: 'barrel', x: 0.18, y: 0.8 },
      { kind: 'flowers', x: 0.22, y: 0.86, s: 0.75 },
      { kind: 'bird', x: 0.72, y: 0.15, s: 0.85, tint: '#e4e8ee', wing: '#c5ced6', face: -1, diff: 'square-bird', variant: { face: 1, wing: '#d4654a' } },
      { kind: 'jar', x: 0.4, y: 0.8, tint: '#d5ebe4' },
    ],
  };
}
