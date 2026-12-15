// Seeded noise for paper grain and stars. Both wicks share one seed.

export function mulberry32(seed) {
  let state = seed >>> 0;
  return function nextUnit() {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

export function decorSeedFor(sceneSeed, huntSeed) {
  return ((sceneSeed * 97) ^ (huntSeed * 131)) >>> 0;
}
