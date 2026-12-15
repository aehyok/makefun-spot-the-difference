// Small WebAudio voices: find, miss, hint, scene clear, hunt won. No samples.

export function createWickAudio() {
  let context = null;
  let noiseBuffer = null;

  function audioContext() {
    const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Context) return null;
    if (!context) context = new Context();
    if (context.state === 'suspended') context.resume();
    return context;
  }

  function tone(freq, when, duration, type, gain) {
    const ctx = audioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, when);
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), when + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(when);
    osc.stop(when + duration + 0.02);
  }

  function burstNoise(when, duration, gain) {
    const ctx = audioContext();
    if (!ctx) return;
    if (!noiseBuffer) {
      noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(gain, when);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    source.connect(filter);
    filter.connect(amp);
    amp.connect(ctx.destination);
    source.start(when);
    source.stop(when + duration);
  }

  function silent(session) {
    return !session || session.muted || session.frozen;
  }

  return {
    unlock() {
      audioContext();
    },
    playFind(session, combo) {
      if (silent(session)) return;
      const ctx = audioContext();
      if (!ctx) return;
      const root = 494 + Math.min(combo, 8) * 32;
      tone(root, ctx.currentTime, 0.12, 'triangle', 0.06);
      tone(root * 1.25, ctx.currentTime + 0.07, 0.16, 'sine', 0.045);
      tone(root * 1.5, ctx.currentTime + 0.14, 0.18, 'sine', 0.03 + Math.min(combo, 6) * 0.004);
    },
    playMiss(session) {
      if (silent(session)) return;
      const ctx = audioContext();
      if (!ctx) return;
      burstNoise(ctx.currentTime, 0.09, 0.035);
      tone(150, ctx.currentTime, 0.14, 'sine', 0.05);
      tone(96, ctx.currentTime + 0.05, 0.18, 'triangle', 0.04);
    },
    playTick(session) {
      if (silent(session)) return;
      const ctx = audioContext();
      if (!ctx) return;
      tone(740, ctx.currentTime, 0.045, 'sine', 0.028);
    },
    playHint(session) {
      if (silent(session)) return;
      const ctx = audioContext();
      if (!ctx) return;
      tone(880, ctx.currentTime, 0.2, 'sine', 0.04);
      tone(1320, ctx.currentTime + 0.08, 0.22, 'sine', 0.03);
    },
    playAlreadyMarked(session) {
      if (silent(session)) return;
      const ctx = audioContext();
      if (!ctx) return;
      tone(660, ctx.currentTime, 0.06, 'sine', 0.03);
    },
    playSceneClear(session) {
      if (silent(session)) return;
      const ctx = audioContext();
      if (!ctx) return;
      [523, 659, 784, 1046].forEach((freq, index) => {
        tone(freq, ctx.currentTime + index * 0.09, 0.2, 'triangle', 0.06);
      });
    },
    playHuntWon(session) {
      if (silent(session)) return;
      const ctx = audioContext();
      if (!ctx) return;
      [523, 659, 784, 880, 1046].forEach((freq, index) => {
        tone(freq, ctx.currentTime + index * 0.1, 0.28, 'triangle', 0.06);
      });
    },
  };
}
