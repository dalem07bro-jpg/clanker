import * as THREE from 'three';
import { clock, every, tween, animate, Ease, rand, wait } from './tween.js';
import { R, toScreen } from './renderer.js';

// Partikel, Projektile, Kamera-Wackeln, schwebende Zahlen.

let scene = null;
let particleSystem = null;

function softTexture(kind) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  if (kind === 'star') {
    g.translate(32, 32);
    g.fillStyle = '#fff';
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 11 : 30;
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.fill();
  } else {
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    if (kind === 'puff') {
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(0.55, 'rgba(255,255,255,0.9)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
    } else {
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(0.25, 'rgba(255,255,255,0.8)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
    }
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Ein Partikelsystem pro Material-Art (additiv / normal), gerendert als Points mit eigenem Shader.
class Particles {
  constructor(max, texture, additive) {
    this.max = max;
    this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 4);
    this.size = new Float32Array(max);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.col, 4));
    this.geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: texture }, scale: { value: 400 } },
      vertexShader: `
        attribute float size; attribute vec4 color; varying vec4 vColor; uniform float scale;
        void main() {
          vColor = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * scale / -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform sampler2D map; varying vec4 vColor;
        void main() {
          vec4 t = texture2D(map, gl_PointCoord);
          gl_FragColor = vec4(vColor.rgb, vColor.a * t.a);
          if (gl_FragColor.a < 0.01) discard;
        }`,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      toneMapped: false,
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 10;
    this.list = [];
  }
  spawn(p) {
    if (this.list.length >= this.max) this.list.shift();
    this.list.push(p);
  }
  update(dt) {
    const L = this.list;
    for (let i = L.length - 1; i >= 0; i--) {
      const p = L[i];
      p.age += dt;
      if (p.age >= p.life) { L.splice(i, 1); continue; }
      p.vy -= p.grav * dt;
      const drag = Math.max(0, 1 - p.drag * dt);
      p.vx *= drag; p.vy *= drag; p.vz *= drag;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.floor && p.y < 0.05) { p.y = 0.05; p.vy *= -0.4; p.vx *= 0.7; }
    }
    for (let i = 0; i < this.max; i++) {
      const p = L[i];
      if (!p) { this.size[i] = 0; this.col[i * 4 + 3] = 0; continue; }
      const k = p.age / p.life;
      this.pos[i * 3] = p.x; this.pos[i * 3 + 1] = p.y; this.pos[i * 3 + 2] = p.z;
      this.col[i * 4] = p.r; this.col[i * 4 + 1] = p.g; this.col[i * 4 + 2] = p.b;
      this.col[i * 4 + 3] = p.a * (k < 0.15 ? k / 0.15 : 1 - Math.max(0, (k - p.fadeStart) / (1 - p.fadeStart)));
      this.size[i] = p.size * (1 + (p.grow || 0) * k);
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;
    this.geo.attributes.size.needsUpdate = true;
  }
}

const systems = {};

export function initFx(targetScene) {
  scene = targetScene;
  if (!systems.glow) {
    systems.glow = new Particles(700, softTexture('glow'), true);
    systems.puff = new Particles(400, softTexture('puff'), false);
    systems.star = new Particles(200, softTexture('star'), true);
    R.onFrame.add(dt => {
      for (const k in systems) systems[k].update(dt);
      updateShake(dt);
    });
  }
  for (const k in systems) {
    systems[k].points.removeFromParent();
    scene.add(systems[k].points);
  }
}

export function setParticleScale(px) {
  for (const k in systems) systems[k].mat.uniforms.scale.value = px;
}

const tmpColor = new THREE.Color();
function emit(sys, o) {
  tmpColor.set(o.color ?? 0xffffff);
  const mul = o.intensity ?? 1;
  systems[sys].spawn({
    x: o.x, y: o.y, z: o.z ?? 0,
    vx: o.vx ?? 0, vy: o.vy ?? 0, vz: o.vz ?? 0,
    grav: o.grav ?? 0, drag: o.drag ?? 1.5,
    r: tmpColor.r * mul, g: tmpColor.g * mul, b: tmpColor.b * mul, a: o.alpha ?? 1,
    size: o.size ?? 0.3, grow: o.grow ?? 0,
    life: o.life ?? 0.6, age: 0, fadeStart: o.fadeStart ?? 0.4, floor: o.floor,
  });
}

// ---------------------------------------------------------------- Effekt-Rezepte

export function sparks(pos, color = 0xffd27a, n = 18, power = 6) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, e = rand(-0.3, 1.2);
    const s = rand(0.4, 1) * power;
    emit('glow', { x: pos.x, y: pos.y, z: pos.z, vx: Math.cos(a) * Math.cos(e) * s, vy: Math.sin(e) * s + 2, vz: Math.sin(a) * Math.cos(e) * s * 0.6, grav: 14, drag: 1.2, color, intensity: 2.2, size: rand(0.12, 0.25), life: rand(0.3, 0.7), floor: true });
  }
}

export function flashBurst(pos, color = 0xffffff, size = 2.2) {
  emit('glow', { x: pos.x, y: pos.y, z: pos.z + 0.2, color, intensity: 2.5, size, grow: 0.8, life: 0.22, fadeStart: 0.1 });
}

export function woolPuff(pos, color = 0xffffff, n = 14, power = 3.5) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = rand(0.3, 1) * power;
    emit('puff', { x: pos.x + rand(-0.2, 0.2), y: pos.y + rand(-0.2, 0.3), z: pos.z, vx: Math.cos(a) * s, vy: rand(0.5, 3), vz: Math.sin(a) * s * 0.5, grav: 3, drag: 3, color, size: rand(0.35, 0.7), grow: 0.6, life: rand(0.6, 1.1), fadeStart: 0.5 });
  }
}

export function smoke(pos, color = 0x55505a, n = 10, power = 1.5, size = 0.6) {
  for (let i = 0; i < n; i++) {
    emit('puff', { x: pos.x + rand(-0.3, 0.3), y: pos.y + rand(-0.1, 0.3), z: pos.z + rand(-0.2, 0.2), vx: rand(-1, 1) * power, vy: rand(0.6, 2) * power, vz: rand(-0.3, 0.3), grav: -0.5, drag: 2, color, alpha: 0.75, size: rand(size * 0.6, size), grow: 1.4, life: rand(0.8, 1.5), fadeStart: 0.3 });
  }
}

export function explosion(pos, scale = 1) {
  flashBurst(pos, 0xfff1c2, 2.3 * scale);
  for (let i = 0; i < 26 * scale; i++) {
    const a = Math.random() * Math.PI * 2, s = rand(1, 6) * scale;
    emit('glow', { x: pos.x, y: pos.y, z: pos.z, vx: Math.cos(a) * s, vy: rand(1, 6) * scale, vz: Math.sin(a) * s * 0.4, grav: 6, drag: 2.5, color: i % 3 ? 0xff7a1a : 0xffd04a, intensity: 2, size: rand(0.4, 0.9) * scale, grow: 0.5, life: rand(0.35, 0.7) });
  }
  smoke({ x: pos.x, y: pos.y + 0.3, z: pos.z }, 0x3a3540, 14 * scale, 2 * scale, 1.1 * scale);
  sparks(pos, 0xffc05a, 16 * scale, 8 * scale);
}

export function healBurst(pos, color = 0x6dffb0) {
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2;
    emit('star', { x: pos.x + Math.cos(a) * rand(0.2, 0.7), y: pos.y + rand(-0.6, 0.6), z: pos.z + Math.sin(a) * 0.3, vy: rand(1, 2.5), grav: -0.5, drag: 1, color, intensity: 1.8, size: rand(0.15, 0.3), life: rand(0.7, 1.2) });
  }
  flashBurst(pos, color, 2.4);
}

export function magicBurst(pos, color = 0xc86bff, n = 24) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = rand(1, 4);
    emit('star', { x: pos.x, y: pos.y, z: pos.z, vx: Math.cos(a) * s, vy: Math.sin(a) * s, grav: 0, drag: 3, color, intensity: 2, size: rand(0.15, 0.32), life: rand(0.5, 0.9) });
  }
  flashBurst(pos, color, 2.2);
}

export function trail(pos, color, size = 0.3, life = 0.35, sys = 'glow') {
  emit(sys, { x: pos.x, y: pos.y, z: pos.z, vx: rand(-0.3, 0.3), vy: rand(-0.3, 0.3), color, intensity: sys === 'glow' ? 2 : 1, size, grow: sys === 'puff' ? 1 : -0.5, life, alpha: sys === 'puff' ? 0.6 : 1 });
}

export function confetti(pos, n = 60) {
  const colors = [0xff5a5a, 0xffd23d, 0x4fd1ff, 0x7dff6a, 0xff6bd6];
  for (let i = 0; i < n; i++) {
    emit('star', { x: pos.x + rand(-4, 4), y: pos.y + rand(0, 2), z: pos.z + rand(-1, 1), vx: rand(-2, 2), vy: rand(3, 8), grav: 6, drag: 1.5, color: colors[i % colors.length], intensity: 1.4, size: rand(0.15, 0.3), life: rand(1.5, 2.5), fadeStart: 0.7 });
  }
}

export function dustRing(pos, n = 20, power = 4, color = 0xc9b28a) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    emit('puff', { x: pos.x, y: 0.15, z: pos.z, vx: Math.cos(a) * power, vy: rand(0.3, 1), vz: Math.sin(a) * power * 0.5, drag: 3.5, color, alpha: 0.8, size: rand(0.4, 0.7), grow: 1, life: rand(0.5, 0.9) });
  }
}

export function stunStars(pos) {
  for (let i = 0; i < 3; i++) emit('star', { x: pos.x + Math.cos(i * 2.1) * 0.35, y: pos.y, z: pos.z + Math.sin(i * 2.1) * 0.2, vy: 0.2, color: 0xffe14a, intensity: 2, size: 0.22, life: 0.5, fadeStart: 0.6 });
}

export function coinBurst(pos, n = 26) {
  for (let i = 0; i < n; i++) {
    emit('glow', { x: pos.x, y: pos.y, z: pos.z, vx: rand(-4, 4), vy: rand(4, 10), vz: rand(-1, 1), grav: 16, drag: 0.6, color: 0xffc02e, intensity: 1.8, size: rand(0.25, 0.42), life: rand(0.9, 1.5), fadeStart: 0.7, floor: true });
  }
}

// Schwebeteilchen passend zur Umgebung (Pollen, Glühwürmchen, Funkenflug).
const AMBIENT = {
  meadow: { rate: 3, sys: 'puff', color: [0xfff7c8, 0xffffff, 0xffd0e4], size: [0.05, 0.12], vx: [0.3, 1], vy: [-0.15, 0.25], life: [5, 8] },
  forest: { rate: 6, sys: 'glow', color: [0x6ffff0, 0xb6ff7a], size: [0.1, 0.22], vx: [-0.3, 0.3], vy: [-0.1, 0.35], life: [3, 6] },
  fortress: { rate: 9, sys: 'glow', color: [0xff7a2a, 0xffb84a], size: [0.07, 0.17], vx: [0.2, 1.2], vy: [0.6, 1.6], life: [3, 5] },
  arena: { rate: 5, sys: 'puff', color: [0xffd9a0, 0xffe9c8], size: [0.05, 0.11], vx: [-0.5, 0.5], vy: [0.05, 0.3], life: [4, 6] },
  village: { rate: 4, sys: 'glow', color: [0xffb84a, 0xff8a3a], size: [0.06, 0.13], vx: [-0.2, 0.5], vy: [0.3, 0.9], life: [3, 5] },
};
export function ambient(kind, dt) {
  const a = AMBIENT[kind];
  if (!a || !scene || Math.random() > a.rate * dt) return;
  emit(a.sys, { x: rand(-9, 9), y: rand(0, 4.5), z: rand(-3, 1.5), vx: rand(...a.vx), vy: rand(...a.vy), drag: 0, color: a.color[Math.floor(Math.random() * a.color.length)], intensity: a.sys === 'glow' ? 1.8 : 1, alpha: 0.8, size: rand(...a.size), life: rand(...a.life), fadeStart: 0.6 });
}

// ---------------------------------------------------------------- Projektile

// Fliegt ein Objekt im Bogen von a nach b. trailFn wird pro Frame aufgerufen.
export async function projectile(obj, from, to, { dur = 0.5, arc = 1.5, spin = 0, trailFn = null } = {}) {
  scene.add(obj);
  obj.position.copy(from);
  const p = new THREE.Vector3();
  let acc = 0;
  await animate(dur, k => {
    p.lerpVectors(from, to, k);
    p.y += Math.sin(k * Math.PI) * arc;
    const prev = obj.position.clone();
    obj.position.copy(p);
    if (spin) obj.rotation.z += spin * 0.016;
    else if (k > 0) {
      const d = p.clone().sub(prev);
      if (d.lengthSq() > 1e-6) obj.rotation.z = Math.atan2(d.y, d.x);
    }
    acc += 1;
    if (trailFn && acc % 1 === 0) trailFn(obj.position);
  }, Ease.linear);
  obj.removeFromParent();
}

// Leuchtender Strahl zwischen zwei Punkten.
export async function beam(from, to, color = 0x6ffff0, width = 0.18, dur = 0.35) {
  const len = from.distanceTo(to);
  const geo = new THREE.CylinderGeometry(width, width, len, 10, 1, true);
  geo.rotateZ(Math.PI / 2);
  const core = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(3), toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  const inner = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(3), toneMapped: false, transparent: true, depthWrite: false }));
  inner.scale.set(1, 0.4, 0.4);
  const g = new THREE.Group();
  g.add(core, inner);
  g.position.lerpVectors(from, to, 0.5);
  const d = to.clone().sub(from);
  g.rotation.z = Math.atan2(d.y, d.x);
  g.rotation.y = -Math.atan2(d.z, Math.hypot(d.x, d.y));
  scene.add(g);
  await animate(dur, k => {
    const w = k < 0.2 ? k / 0.2 : 1 - (k - 0.2) / 0.8;
    g.scale.set(1, Math.max(0.01, w), Math.max(0.01, w));
    core.material.opacity = w;
    inner.material.opacity = w;
  });
  g.removeFromParent();
  geo.dispose();
}

// ---------------------------------------------------------------- Kamera

const shakeState = { amt: 0, offset: new THREE.Vector3() };
export function shake(amount = 0.25) {
  shakeState.amt = Math.max(shakeState.amt, amount);
}
function updateShake(dt) {
  if (shakeState.amt > 0.001) {
    shakeState.offset.set(rand(-1, 1) * shakeState.amt, rand(-1, 1) * shakeState.amt, 0);
    shakeState.amt *= Math.pow(0.0015, dt);
  } else shakeState.offset.set(0, 0, 0);
}
// Wird von der Bühne auf die Kameraposition addiert.
export const shakeOffset = shakeState.offset;

export function hitStop(sec = 0.07) {
  clock.hitStop = Math.max(clock.hitStop, sec);
}

export async function slowMo(scale = 0.25, sec = 0.6) {
  clock.timeScale = scale * baseSpeed.v;
  let t = 0;
  await every((dt, dtReal) => (t += dtReal) >= sec);
  clock.timeScale = baseSpeed.v;
}

export const baseSpeed = { v: 1 };

// ---------------------------------------------------------------- DOM-Texte

let layer = null;
export function setFxLayer(el) { layer = el; }

export function floatText(pos3, text, cls = 'dmg') {
  if (!layer) return;
  const s = toScreen(pos3);
  const el = document.createElement('div');
  el.className = 'ftext ' + cls;
  el.textContent = text;
  el.style.left = s.x + 'px';
  el.style.top = s.y + 'px';
  el.style.setProperty('--dx', `${rand(-30, 30)}px`);
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1400);
}

export function screenFlash(color = '#fff', dur = 180, opacity = 0.7) {
  const el = document.createElement('div');
  el.className = 'screen-flash';
  el.style.background = color;
  el.style.setProperty('--o', opacity);
  el.style.animationDuration = dur + 'ms';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), dur + 50);
}

export { wait };
