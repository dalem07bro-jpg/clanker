// Kleines Promise-basiertes Animationssystem.
// Alle Tweens laufen über clock.tick(); timeScale erlaubt Zeitlupe und Hit-Stop.

export const Ease = {
  linear: t => t,
  inQuad: t => t * t,
  outQuad: t => 1 - (1 - t) * (1 - t),
  inOutQuad: t => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2),
  inCubic: t => t * t * t,
  outCubic: t => 1 - (1 - t) ** 3,
  inOutCubic: t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  outBack: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2; },
  inBack: t => { const c1 = 1.70158, c3 = c1 + 1; return c3 * t * t * t - c1 * t * t; },
  outElastic: t => {
    if (t === 0 || t === 1) return t;
    return 2 ** (-10 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1;
  },
  outBounce: t => {
    const n1 = 7.5625, d1 = 2.75;
    if (t < 1 / d1) return n1 * t * t;
    if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
    if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  },
};

const tasks = new Set();

export const clock = {
  timeScale: 1,
  time: 0,
  hitStop: 0,
  paused: false,
  tick(dtReal) {
    if (this.paused) return 0;
    let dt = dtReal * this.timeScale;
    if (this.hitStop > 0) { this.hitStop -= dtReal; dt = 0; }
    this.time += dt;
    for (const t of [...tasks]) t(dt, dtReal);
    return dt;
  },
};

// Führt fn(dt) pro Frame aus, bis fn true zurückgibt.
export function every(fn) {
  return new Promise(resolve => {
    const task = (dt, dtReal) => {
      if (fn(dt, dtReal)) { tasks.delete(task); resolve(); }
    };
    tasks.add(task);
  });
}

// Dauerhafter Updater (z.B. Idle-Animation). Gibt eine Stopp-Funktion zurück.
export function loop(fn) {
  const task = dt => fn(dt);
  tasks.add(task);
  return () => tasks.delete(task);
}

export function wait(sec) {
  let t = 0;
  return every(dt => (t += dt) >= sec);
}

// Wartet in Echtzeit (ignoriert Zeitlupe).
export function waitReal(sec) {
  let t = 0;
  return every((dt, dtReal) => (t += dtReal) >= sec);
}

// tween(obj, {x: 1, y: 2}, 0.3, Ease.outQuad)
export function tween(target, to, dur = 0.3, ease = Ease.outQuad, onUpdate) {
  const from = {};
  for (const k in to) from[k] = target[k];
  let t = 0;
  if (dur <= 0) {
    Object.assign(target, to);
    onUpdate?.(1);
    return Promise.resolve();
  }
  return every(dt => {
    t = Math.min(dur, t + dt);
    const k = ease(t / dur);
    for (const key in to) target[key] = from[key] + (to[key] - from[key]) * k;
    onUpdate?.(k);
    return t >= dur;
  });
}

// Animiert einen Wert 0..1 und ruft fn(k) auf.
export function animate(dur, fn, ease = Ease.linear) {
  let t = 0;
  return every(dt => {
    t = Math.min(dur, t + dt);
    fn(ease(t / dur), t);
    return t >= dur;
  });
}

export function lerp(a, b, t) { return a + (b - a) * t; }
export function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
export function rand(a, b) { return a + Math.random() * (b - a); }
export function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
