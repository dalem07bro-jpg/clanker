// Synthetische Soundeffekte und eine kleine prozedurale Musik (WebAudio, keine Dateien).

let ctx = null, master = null, sfxGain = null, musicGain = null;
const cfg = { sound: true, music: true };

export function initAudio(settings) {
  Object.assign(cfg, settings);
  const unlock = () => {
    ensure();
    if (ctx?.state === 'suspended') ctx.resume();
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock);
}

function ensure() {
  if (ctx) return ctx;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch { return null; }
  master = ctx.createGain(); master.gain.value = 0.8; master.connect(ctx.destination);
  sfxGain = ctx.createGain(); sfxGain.gain.value = cfg.sound ? 0.9 : 0; sfxGain.connect(master);
  musicGain = ctx.createGain(); musicGain.gain.value = 0; musicGain.connect(master);
  if (pendingMusic) startMusic(pendingMusic);
  return ctx;
}

export function setSound(on) { cfg.sound = on; if (sfxGain) sfxGain.gain.value = on ? 0.9 : 0; }
export function setMusic(on) {
  cfg.music = on;
  if (musicGain) musicGain.gain.setTargetAtTime(on ? 0.22 : 0, ctx.currentTime, 0.3);
}

let noiseBuf = null;
function noise() {
  if (!noiseBuf) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = ctx.createBufferSource();
  s.buffer = noiseBuf;
  return s;
}

function env(g, t, a, peak, d, end = 0.0001) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(end, t + a + d);
}

function tone({ type = 'sine', f = 440, f2 = null, dur = 0.2, vol = 0.3, attack = 0.005, delay = 0, dest = sfxGain, detune = 0 }) {
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.detune.value = detune;
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  env(g, t, attack, vol, dur);
  o.connect(g).connect(dest);
  o.start(t);
  o.stop(t + attack + dur + 0.05);
  return o;
}

function noiseHit({ dur = 0.2, vol = 0.4, freq = 1200, q = 1, type = 'lowpass', f2 = null, delay = 0 }) {
  const t = ctx.currentTime + delay;
  const s = noise();
  const flt = ctx.createBiquadFilter();
  flt.type = type; flt.frequency.setValueAtTime(freq, t); flt.Q.value = q;
  if (f2) flt.frequency.exponentialRampToValueAtTime(f2, t + dur);
  const g = ctx.createGain();
  env(g, t, 0.004, vol, dur);
  s.connect(flt).connect(g).connect(sfxGain);
  s.start(t, Math.random() * 0.5);
  s.stop(t + dur + 0.05);
}

const SFX = {
  click() { tone({ type: 'triangle', f: 900, f2: 1300, dur: 0.06, vol: 0.18 }); },
  select() { tone({ type: 'triangle', f: 520, f2: 780, dur: 0.1, vol: 0.2 }); tone({ type: 'sine', f: 1040, dur: 0.08, vol: 0.1, delay: 0.05 }); },
  swoosh() { noiseHit({ dur: 0.22, vol: 0.25, freq: 600, f2: 3000, type: 'bandpass', q: 2 }); },
  hit() { noiseHit({ dur: 0.12, vol: 0.5, freq: 1800, f2: 300 }); tone({ type: 'square', f: 180, f2: 60, dur: 0.12, vol: 0.25 }); },
  bigHit() { noiseHit({ dur: 0.3, vol: 0.7, freq: 2500, f2: 150 }); tone({ type: 'sawtooth', f: 120, f2: 35, dur: 0.35, vol: 0.4 }); },
  perfect() { [1047, 1568, 2093].forEach((f, i) => tone({ type: 'triangle', f, dur: 0.16, vol: 0.2, delay: i * 0.035 })); },
  good() { tone({ type: 'triangle', f: 880, dur: 0.1, vol: 0.15 }); },
  block() { tone({ type: 'square', f: 700, f2: 1500, dur: 0.12, vol: 0.14 }); tone({ type: 'triangle', f: 2600, dur: 0.3, vol: 0.14 }); noiseHit({ dur: 0.1, vol: 0.4, freq: 5000, type: 'highpass' }); },
  combo() { [784, 988, 1175, 1568].forEach((f, i) => tone({ type: 'square', f, dur: 0.12, vol: 0.1, delay: i * 0.05 })); },
  mash() { tone({ type: 'square', f: 400 + Math.random() * 500, dur: 0.05, vol: 0.12 }); },
  metal() { tone({ type: 'square', f: 1400, f2: 900, dur: 0.12, vol: 0.12 }); tone({ type: 'triangle', f: 2300, dur: 0.18, vol: 0.1, delay: 0.01 }); noiseHit({ dur: 0.08, vol: 0.3, freq: 4000, type: 'highpass' }); },
  crit() { SFX.bigHit(); tone({ type: 'square', f: 880, f2: 1760, dur: 0.2, vol: 0.15, delay: 0.05 }); },
  laser() { tone({ type: 'sawtooth', f: 1800, f2: 300, dur: 0.3, vol: 0.18 }); tone({ type: 'sine', f: 2400, f2: 600, dur: 0.25, vol: 0.12 }); },
  shot() { noiseHit({ dur: 0.15, vol: 0.6, freq: 3000, f2: 400 }); tone({ type: 'square', f: 300, f2: 80, dur: 0.15, vol: 0.25 }); },
  throw() { noiseHit({ dur: 0.3, vol: 0.2, freq: 400, f2: 1500, type: 'bandpass', q: 3 }); },
  boom() { noiseHit({ dur: 0.8, vol: 0.9, freq: 1200, f2: 60 }); tone({ type: 'sine', f: 90, f2: 30, dur: 0.7, vol: 0.6 }); },
  heal() { [660, 880, 1100, 1320].forEach((f, i) => tone({ type: 'sine', f, dur: 0.25, vol: 0.14, delay: i * 0.06 })); },
  shield() { tone({ type: 'triangle', f: 300, f2: 900, dur: 0.35, vol: 0.2 }); tone({ type: 'sine', f: 1200, dur: 0.3, vol: 0.08, delay: 0.1 }); },
  buff() { [440, 554, 659, 880].forEach((f, i) => tone({ type: 'square', f, dur: 0.12, vol: 0.08, delay: i * 0.05 })); },
  rocket() { noiseHit({ dur: 0.5, vol: 0.3, freq: 800, f2: 2500, type: 'bandpass', q: 1 }); },
  stomp() { tone({ type: 'sine', f: 70, f2: 30, dur: 0.5, vol: 0.7 }); noiseHit({ dur: 0.5, vol: 0.5, freq: 400, f2: 80 }); },
  jump() { tone({ type: 'square', f: 300, f2: 700, dur: 0.15, vol: 0.12 }); },
  land() { tone({ type: 'sine', f: 120, f2: 50, dur: 0.15, vol: 0.3 }); },
  step() { tone({ type: 'sine', f: 140 + Math.random() * 30, f2: 70, dur: 0.05, vol: 0.12 }); },
  baa() {
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain(), flt = ctx.createBiquadFilter();
    const lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = 'sawtooth';
    const base = 320 + Math.random() * 160;
    o.frequency.setValueAtTime(base, t);
    o.frequency.linearRampToValueAtTime(base * 0.85, t + 0.45);
    lfo.frequency.value = 28; lg.gain.value = 22;
    lfo.connect(lg).connect(o.frequency);
    flt.type = 'bandpass'; flt.frequency.value = 1100; flt.Q.value = 3;
    env(g, t, 0.03, 0.22, 0.45);
    o.connect(flt).connect(g).connect(sfxGain);
    o.start(t); lfo.start(t); o.stop(t + 0.55); lfo.stop(t + 0.55);
  },
  poof() { noiseHit({ dur: 0.35, vol: 0.35, freq: 900, f2: 200 }); tone({ type: 'sine', f: 500, f2: 1200, dur: 0.15, vol: 0.12 }); },
  robotDown() { tone({ type: 'sawtooth', f: 600, f2: 60, dur: 0.8, vol: 0.2 }); noiseHit({ dur: 0.4, vol: 0.3, freq: 3000, type: 'highpass', delay: 0.2 }); },
  coin() { tone({ type: 'square', f: 988, dur: 0.07, vol: 0.12 }); tone({ type: 'square', f: 1319, dur: 0.2, vol: 0.12, delay: 0.07 }); },
  gem() { [1319, 1760, 2093].forEach((f, i) => tone({ type: 'sine', f, dur: 0.18, vol: 0.12, delay: i * 0.05 })); },
  star() { [784, 1047, 1319].forEach((f, i) => tone({ type: 'triangle', f, dur: 0.22, vol: 0.18, delay: i * 0.04 })); },
  levelUp() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone({ type: 'square', f, dur: 0.18, vol: 0.12, delay: i * 0.08 })); },
  victory() { [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36], [784, 0.52], [1047, 0.64]].forEach(([f, d]) => { tone({ type: 'square', f, dur: 0.2, vol: 0.12, delay: d }); tone({ type: 'triangle', f: f / 2, dur: 0.25, vol: 0.14, delay: d }); }); },
  defeat() { [[392, 0], [370, 0.25], [349, 0.5], [262, 0.8]].forEach(([f, d]) => tone({ type: 'triangle', f, dur: 0.4, vol: 0.18, delay: d })); },
  turbo() { tone({ type: 'sawtooth', f: 200, f2: 1600, dur: 0.6, vol: 0.2 }); tone({ type: 'square', f: 400, f2: 3200, dur: 0.6, vol: 0.06 }); },
  turboReady() { [880, 1175, 1568].forEach((f, i) => tone({ type: 'triangle', f, dur: 0.15, vol: 0.14, delay: i * 0.07 })); },
  chestShake() { tone({ type: 'square', f: 180 + Math.random() * 60, dur: 0.06, vol: 0.1 }); noiseHit({ dur: 0.06, vol: 0.15, freq: 1500 }); },
  chestOpen() { SFX.boom(); [523, 784, 1047, 1568, 2093].forEach((f, i) => tone({ type: 'sine', f, dur: 0.4, vol: 0.12, delay: 0.1 + i * 0.07 })); },
  legendary() { [523, 659, 784, 1047, 1319, 1568, 2093].forEach((f, i) => tone({ type: 'triangle', f, dur: 0.5, vol: 0.12, delay: i * 0.06 })); },
  turn() { tone({ type: 'triangle', f: 660, f2: 990, dur: 0.15, vol: 0.15 }); },
  error() { tone({ type: 'square', f: 200, f2: 150, dur: 0.15, vol: 0.12 }); },
};

export function sfx(name) {
  if (!cfg.sound || !ensure() || ctx.state !== 'running') return;
  try { SFX[name]?.(); } catch {}
}

// ---------------------------------------------------------------- Musik

let pendingMusic = null, musicTimer = null, currentTheme = null;

const THEMES = {
  menu: { bpm: 96, root: 60, prog: [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]], lead: [0, 4, 7, 9, 7, 4, 2, 4], wave: 'triangle' },
  battle: { bpm: 132, root: 57, prog: [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -1, 2]], lead: [0, 3, 7, 10, 7, 3, 5, 7], wave: 'square' },
  boss: { bpm: 144, root: 52, prog: [[0, 3, 7], [1, 5, 8], [-2, 2, 5], [-1, 3, 6]], lead: [0, 7, 3, 8, 7, 5, 3, 1], wave: 'sawtooth' },
  arena: { bpm: 138, root: 59, prog: [[0, 4, 7], [-1, 2, 7], [-3, 0, 4], [-5, -1, 2]], lead: [7, 4, 0, 4, 9, 7, 4, 2], wave: 'square' },
};

const mtof = m => 440 * 2 ** ((m - 69) / 12);

export function playMusic(theme) {
  if (currentTheme === theme) return;
  currentTheme = theme;
  if (!ctx) { pendingMusic = theme; return; }
  startMusic(theme);
}

function startMusic(theme) {
  pendingMusic = null;
  clearInterval(musicTimer);
  const T = THEMES[theme];
  if (!T) return;
  musicGain.gain.setTargetAtTime(cfg.music ? 0.22 : 0, ctx.currentTime, 0.5);
  const step = 60 / T.bpm / 2; // Achtel
  let n = 0;
  let next = ctx.currentTime + 0.1;
  const schedule = () => {
    while (next < ctx.currentTime + 0.4) {
      const bar = Math.floor(n / 8) % T.prog.length;
      const chord = T.prog[bar];
      const i = n % 8;
      const t = next - ctx.currentTime;
      // Bass auf 1 und 5
      if (i === 0 || i === 4) tone({ type: 'triangle', f: mtof(T.root - 24 + chord[0]), dur: step * 3.5, vol: 0.35, delay: t, dest: musicGain });
      // Arpeggio
      tone({ type: T.wave, f: mtof(T.root + chord[i % 3] + (i > 3 ? 12 : 0)), dur: step * 0.8, vol: 0.07, delay: t, dest: musicGain });
      // Melodie jede zweite Achtel in geraden Takten
      if (bar % 2 === 1 && i % 2 === 0) tone({ type: 'sine', f: mtof(T.root + 12 + T.lead[(i + bar) % 8]), dur: step * 1.6, vol: 0.12, delay: t, dest: musicGain });
      // Hi-Hat
      if (theme !== 'menu' || i % 2 === 1) {
        const tt = ctx.currentTime + t;
        const s = noise(); const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7000;
        const g = ctx.createGain(); env(g, tt, 0.002, i % 4 === 2 ? 0.08 : 0.04, 0.05);
        s.connect(f).connect(g).connect(musicGain); s.start(tt, Math.random() * 0.5); s.stop(tt + 0.08);
      }
      // Kick
      if (theme !== 'menu' && (i === 0 || i === 4 || (theme === 'boss' && i === 6))) tone({ type: 'sine', f: 120, f2: 40, dur: 0.18, vol: 0.5, delay: t, dest: musicGain });
      n++;
      next += step;
    }
  };
  schedule();
  musicTimer = setInterval(schedule, 120);
}

export function stopMusic() {
  currentTheme = null;
  clearInterval(musicTimer);
  if (musicGain) musicGain.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
}
