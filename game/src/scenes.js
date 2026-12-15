// Five wick-scenes. Left picture is the base look. Right picture applies each variant.

import { paintBackdrop } from './backdrops.js';
import { HIT_SLOP } from './config.js';
import { drawProp } from './props.js';
import { decorSeedFor } from './random.js';

const SCENES = [
  bunStreet(),
  saltglassPier(),
  glasshouseAisle(),
  twoWickMarket(),
  bellcourtSquare(),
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
    blurb: 'The morning bake, caught in both wicks.',
    seconds: 80,
    hints: 3,
    seed: 101,
    backdrop: 'bun',
    differences: [
      { id: 'bun-awning', x: 0.7, y: 0.44, r: 0.055 },
      { id: 'bun-loaves', x: 0.7, y: 0.6, r: 0.05 },
      { id: 'bun-bloom', x: 0.16, y: 0.7, r: 0.055 },
      { id: 'bun-cat', x: 0.3, y: 0.86, r: 0.06 },
      { id: 'bun-bell', x: 0.86, y: 0.74, r: 0.05 },
    ],
    props: [
      { kind: 'signboard', x: 0.28, y: 0.42, label: 'HEARTH', wide: 0.2 },
      { kind: 'awning', x: 0.7, y: 0.46, stripe: '#d4654a', diff: 'bun-awning', variant: { stripe: '#2f6f6a' } },
      { kind: 'loaves', x: 0.7, y: 0.6, count: 3, diff: 'bun-loaves', variant: { count: 2 } },
      { kind: 'pot', x: 0.16, y: 0.7, bloom: '#d4607a', diff: 'bun-bloom', variant: { bloom: '#e2b143' } },
      { kind: 'pot', x: 0.9, y: 0.66, bloom: '#f4f0e6', pattern: 'stripes' },
      { kind: 'cat', x: 0.3, y: 0.86, collar: '#c23b3b', tail: 'up', diff: 'bun-cat', variant: { collar: 'none', tail: 'wrap' } },
      { kind: 'bicycle', x: 0.8, y: 0.8, bell: true, diff: 'bun-bell', variant: { bell: false } },
      { kind: 'basket', x: 0.5, y: 0.84, count: 3 },
      { kind: 'doormat', x: 0.44, y: 0.8 },
      { kind: 'lantern', x: 0.18, y: 0.48, glass: '#f2b14a' },
      { kind: 'bush', x: 0.08, y: 0.74, tint: '#3f7a40' },
    ],
  };
}

function saltglassPier() {
  return {
    id: 'saltglass-pier',
    title: 'Saltglass Pier',
    blurb: 'Tide out, two wicks, one gull that will not sit still.',
    seconds: 70,
    hints: 2,
    seed: 202,
    backdrop: 'pier',
    differences: [
      { id: 'pier-flag', x: 0.3, y: 0.36, r: 0.05 },
      { id: 'pier-gull', x: 0.59, y: 0.36, r: 0.048 },
      { id: 'pier-lantern', x: 0.86, y: 0.42, r: 0.05 },
      { id: 'pier-stripe', x: 0.32, y: 0.54, r: 0.05 },
      { id: 'pier-crate', x: 0.7, y: 0.8, r: 0.05 },
      { id: 'pier-rope', x: 0.18, y: 0.84, r: 0.05 },
    ],
    props: [
      { kind: 'boat', x: 0.32, y: 0.52, flag: 'off', stripe: false, diff: 'pier-stripe', variant: { stripe: true } },
      { kind: 'pennant', x: 0.3, y: 0.36, flag: '#e23b3b', diff: 'pier-flag', variant: { flag: '#2f8f86' } },
      { kind: 'boat', x: 0.72, y: 0.5, s: 0.75, flag: '#f4f0e6', hull: '#3d5c6e', stripe: false },
      { kind: 'bird', x: 0.59, y: 0.36, tint: '#f7f4ee', wing: '#d9d3c8', face: 1, diff: 'pier-gull', variant: { face: -1, wing: '#5c6a72' } },
      { kind: 'bird', x: 0.14, y: 0.3, s: 0.8, tint: '#f7f4ee', face: -1 },
      { kind: 'lantern', x: 0.86, y: 0.42, glass: '#f2b14a', diff: 'pier-lantern', variant: { glass: '#3faf78' } },
      { kind: 'crate', x: 0.48, y: 0.8, shade: '#c4925a' },
      { kind: 'crate', x: 0.54, y: 0.78, shade: '#a97440' },
      { kind: 'crate', x: 0.7, y: 0.8, shade: '#b5814a', only: 'right', diff: 'pier-crate' },
      { kind: 'rope', x: 0.18, y: 0.84, diff: 'pier-rope', variant: { hidden: true } },
      { kind: 'jar', x: 0.4, y: 0.76, tint: '#d5ebe4' },
    ],
  };
}

function glasshouseAisle() {
  return {
    id: 'glasshouse',
    title: 'Glasshouse Aisle',
    blurb: 'Damp glass, and one bloom that will not match.',
    seconds: 62,
    hints: 2,
    seed: 303,
    backdrop: 'glass',
    differences: [
      { id: 'glass-bloom', x: 0.5, y: 0.42, r: 0.05 },
      { id: 'glass-pot', x: 0.32, y: 0.74, r: 0.05 },
      { id: 'glass-can', x: 0.16, y: 0.78, r: 0.052 },
      { id: 'glass-leaf', x: 0.64, y: 0.56, r: 0.046 },
      { id: 'glass-wing', x: 0.74, y: 0.26, r: 0.042 },
      { id: 'glass-crack', x: 0.84, y: 0.36, r: 0.04 },
      { id: 'glass-tag', x: 0.44, y: 0.6, r: 0.04 },
    ],
    props: [
      { kind: 'pot', x: 0.5, y: 0.46, s: 1.35, bloom: '#d4607a', diff: 'glass-bloom', variant: { bloom: '#7a5cc4' } },
      { kind: 'pot', x: 0.32, y: 0.74, pattern: 'stripes', bloom: '#f0c14a', diff: 'glass-pot', variant: { pattern: 'dots' } },
      { kind: 'pot', x: 0.78, y: 0.7, pattern: 'plain', bloom: '#f4f0e6' },
      { kind: 'pot', x: 0.22, y: 0.58, s: 0.9, bloom: '#e07a8a', pattern: 'dots' },
      { kind: 'pot', x: 0.86, y: 0.58, s: 0.85, bloom: '#f0c14a', pattern: 'stripes' },
      { kind: 'bush', x: 0.3, y: 0.5, s: 0.85, tint: '#3d7a44' },
      { kind: 'can', x: 0.16, y: 0.78, s: 1.2, diff: 'glass-can', variant: { rot: 0.95 } },
      { kind: 'leaf', x: 0.64, y: 0.56, diff: 'glass-leaf', variant: { hidden: true } },
      { kind: 'leaf', x: 0.58, y: 0.5, s: 0.8, tint: '#2f6a38' },
      { kind: 'bush', x: 0.7, y: 0.62, tint: '#3f7a40' },
      { kind: 'butterfly', x: 0.4, y: 0.28, wing: '#f0c14a' },
      { kind: 'butterfly', x: 0.74, y: 0.26, wing: '#d4607a', only: 'right', diff: 'glass-wing' },
      { kind: 'crack', x: 0.84, y: 0.36, only: 'right', diff: 'glass-crack' },
      { kind: 'tag', x: 0.44, y: 0.6, tint: '#f0c14a', diff: 'glass-tag', variant: { tint: '#3faf78' } },
      { kind: 'jar', x: 0.88, y: 0.74, tint: '#d5ebe4' },
    ],
  };
}

function twoWickMarket() {
  return {
    id: 'two-wick-market',
    title: 'Two-Wick Market',
    blurb: 'Night trade under a pair of moons. Count the lanterns twice.',
    seconds: 55,
    hints: 1,
    seed: 404,
    backdrop: 'market',
    differences: [
      { id: 'market-lantern', x: 0.27, y: 0.32, r: 0.048 },
      { id: 'market-banner', x: 0.5, y: 0.16, r: 0.05 },
      { id: 'market-skewers', x: 0.7, y: 0.58, r: 0.05 },
      { id: 'market-cat', x: 0.38, y: 0.42, r: 0.05 },
      { id: 'market-hanging', x: 0.16, y: 0.5, r: 0.048 },
      { id: 'market-steam', x: 0.58, y: 0.44, r: 0.044 },
      { id: 'market-scarf', x: 0.84, y: 0.66, r: 0.05 },
      { id: 'market-mat', x: 0.3, y: 0.86, r: 0.048 },
    ],
    props: [
      { kind: 'stall', x: 0.3, y: 0.58, cloth: '#c4503a', stripe: '#f4e2c4' },
      { kind: 'stall', x: 0.7, y: 0.6, cloth: '#2f6f6a', stripe: '#e7d3b0' },
      { kind: 'banner', x: 0.5, y: 0.16, cloth: '#8c3a3a', emblem: 'circle', diff: 'market-banner', variant: { emblem: 'diamond' } },
      { kind: 'lantern', x: 0.2, y: 0.3, glass: '#f2b14a' },
      { kind: 'lantern', x: 0.27, y: 0.32, glass: '#d64545', diff: 'market-lantern', variant: { glass: '#f2b14a' } },
      { kind: 'lantern', x: 0.36, y: 0.28, glass: '#f2b14a' },
      { kind: 'lantern', x: 0.62, y: 0.3, glass: '#f2b14a' },
      { kind: 'lantern', x: 0.78, y: 0.34, glass: '#f2b14a' },
      { kind: 'cat', x: 0.38, y: 0.42, s: 0.9, collar: '#f0c14a', tail: 'up', diff: 'market-cat', variant: { hidden: true } },
      { kind: 'hanging', x: 0.16, y: 0.5, goods: 'fish', diff: 'market-hanging', variant: { goods: 'pepper' } },
      { kind: 'hanging', x: 0.8, y: 0.48, goods: 'pepper' },
      { kind: 'kettle', x: 0.58, y: 0.52 },
      { kind: 'steam', x: 0.58, y: 0.44, diff: 'market-steam', variant: { hidden: true } },
      { kind: 'skewers', x: 0.7, y: 0.58, count: 3, diff: 'market-skewers', variant: { count: 4 } },
      { kind: 'vendor', x: 0.84, y: 0.66, scarf: '#d4654a', diff: 'market-scarf', variant: { scarf: '#2a8f86' } },
      { kind: 'mat', x: 0.3, y: 0.86, pattern: 'chevron', diff: 'market-mat', variant: { pattern: 'dots' } },
      { kind: 'crate', x: 0.48, y: 0.78, shade: '#8a5a34' },
      { kind: 'jar', x: 0.24, y: 0.62, tint: '#e7d8c0' },
      { kind: 'jar', x: 0.34, y: 0.62, tint: '#d5ebe4' },
      { kind: 'basket', x: 0.62, y: 0.66, count: 3 },
      { kind: 'signboard', x: 0.3, y: 0.5, label: 'SALT', wide: 0.12, board: '#3a241c' },
    ],
  };
}

function bellcourtSquare() {
  return {
    id: 'bellcourt',
    title: 'Bellcourt Square',
    blurb: 'The clock argues with itself. So does the fountain.',
    seconds: 48,
    hints: 1,
    seed: 505,
    backdrop: 'square',
    differences: [
      { id: 'square-clock', x: 0.32, y: 0.24, r: 0.05 },
      { id: 'square-spray', x: 0.66, y: 0.56, r: 0.05 },
      { id: 'square-flock', x: 0.16, y: 0.4, r: 0.048 },
      { id: 'square-flowers', x: 0.74, y: 0.84, r: 0.05 },
      { id: 'square-window', x: 0.32, y: 0.5, r: 0.042 },
      { id: 'square-statue', x: 0.5, y: 0.68, r: 0.048 },
      { id: 'square-tree', x: 0.86, y: 0.34, r: 0.052 },
      { id: 'square-lamp', x: 0.08, y: 0.58, r: 0.046 },
      { id: 'square-banner', x: 0.44, y: 0.36, r: 0.044 },
    ],
    props: [
      { kind: 'clock', x: 0.32, y: 0.24, s: 1.25, minute: 10, hour: 10, diff: 'square-clock', variant: { minute: 35 } },
      { kind: 'fountain', x: 0.66, y: 0.62, spray: 0.85, diff: 'square-spray', variant: { spray: 1.45 } },
      { kind: 'flock', x: 0.16, y: 0.4, count: 1, diff: 'square-flock', variant: { count: 3 } },
      { kind: 'flowers', x: 0.74, y: 0.84, pattern: 'blooms', diff: 'square-flowers', variant: { pattern: 'plain' } },
      { kind: 'windowlight', x: 0.32, y: 0.5, lit: true, diff: 'square-window', variant: { lit: false } },
      { kind: 'statue', x: 0.5, y: 0.68, s: 1.7, held: 'book', diff: 'square-statue', variant: { held: 'lantern' } },
      { kind: 'tree', x: 0.86, y: 0.4, s: 1.35, crown: 1, diff: 'square-tree', variant: { crown: 1.35 } },
      { kind: 'lamppost', x: 0.08, y: 0.62, only: 'left', diff: 'square-lamp' },
      { kind: 'lamppost', x: 0.92, y: 0.6, glass: '#f2b14a' },
      { kind: 'banner', x: 0.44, y: 0.36, s: 0.8, cloth: '#8c3a3a', emblem: 'circle', diff: 'square-banner', variant: { emblem: 'diamond' } },
      { kind: 'bush', x: 0.56, y: 0.4, s: 0.8, tint: '#2f5a40' },
      { kind: 'crate', x: 0.9, y: 0.78, shade: '#a97440' },
    ],
  };
}
