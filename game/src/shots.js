// URL screenshot mode. ?shot=play&seed=1 freezes a mid-hunt frame.

export function readShotQuery(search) {
  const raw = search.startsWith('?') ? search.slice(1) : search;
  const params = new URLSearchParams(raw);
  const shot = params.get('shot');
  if (!shot) return null;
  return {
    mode: shot,
    seed: wholeNumber(params.get('seed'), 1),
    level: params.has('level') ? wholeNumber(params.get('level'), 0) : null,
    found: params.has('found') ? wholeNumber(params.get('found'), 0) : null,
    time: params.has('time') ? finiteNumber(params.get('time')) : null,
    hint: params.get('hint') === '1',
    pop: params.get('pop') === '1',
  };
}

function wholeNumber(value, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(0, Math.floor(number));
}

function finiteNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
