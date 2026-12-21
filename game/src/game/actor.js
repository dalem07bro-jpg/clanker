import * as THREE from 'three';
import { tween, animate, wait, Ease, rand, clock } from '../engine/tween.js';
import { blobShadow, collectFlashables } from '../models/common.js';
import * as fx from '../engine/fx.js';
import { sfx } from '../engine/audio.js';

// Sichtbare Figur im Kampf: Idle-Animation, Laufen, Treffer, Tod, Auswahlring.

const ringGeo = new THREE.RingGeometry(0.78, 0.95, 48);
ringGeo.rotateX(-Math.PI / 2);

export class Actor {
  constructor(rig, side, scene) {
    this.rig = rig;
    this.side = side;
    this.dir = side === 'left' ? 1 : -1;
    this.baseYaw = side === 'left' ? 0.85 : -0.85;
    this.group = new THREE.Group();
    this.group.add(rig.root);
    rig.root.rotation.y = this.baseYaw;
    this.scale = rig.root.scale.x;
    const r = (rig.kind === 'sheep' ? 0.75 : 0.85) * this.scale;
    this.shadow = blobShadow(r * 1.1);
    this.group.add(this.shadow);
    this.ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
    this.ring.position.y = 0.03;
    this.ring.scale.setScalar(r * 1.2);
    this.group.add(this.ring);
    this.flashMats = collectFlashables(rig.root);
    this.flashT = 0; this.flashColor = new THREE.Color();
    this.home = new THREE.Vector3();
    this.t = rand(0, 10);
    this.blinkT = rand(1, 4);
    this.walking = 0;
    this.alive = true;
    this.stunned = false;
    this.ringMode = null;
    this.busy = false;
    this.lean = 0;
    this.squash = 1;
    this.hipsBaseY = rig.hips.position.y;
    this.bubble = null;
    scene.add(this.group);
  }

  get x() { return this.group.position.x; }

  placeAt(x, z) {
    this.home.set(x, 0, z);
    this.group.position.set(x, 0, z);
  }

  // Punkt am Körper (0 = Füße, 1 = Kopf) in Weltkoordinaten.
  point(frac = 0.55, forward = 0) {
    const h = this.rig.height;
    return new THREE.Vector3(this.group.position.x + forward * this.dir, h * frac, this.group.position.z + 0.2);
  }

  update(dt) {
    const r = this.rig;
    this.t += dt;
    const t = this.t;
    if (!this.alive) return;
    // Atmen / Schweben
    if (r.hover) {
      r.hips.position.y = this.hipsBaseY + Math.sin(t * 2.4) * 0.08;
      if (r.ring) r.ring.rotation.z += dt * 3;
    } else if (this.walking <= 0) {
      r.hips.position.y = this.hipsBaseY + Math.sin(t * 3) * 0.025;
    }
    if (r.torso && r.kind === 'robot') r.torso.rotation.x = Math.sin(t * 3) * 0.02 + this.lean;
    if (r.kind === 'sheep') {
      r.body.scale.set(1 + Math.sin(t * 3) * 0.02, this.squash * (1 + Math.sin(t * 3 + 1) * 0.03), 1);
      r.head.rotation.x = Math.sin(t * 1.7) * 0.06 + this.lean * 0.5;
      if (r.ears) { r.ears[0].rotation.x = Math.sin(t * 4) * 0.15; r.ears[1].rotation.x = Math.sin(t * 4 + 1) * 0.15; }
      r.hips.rotation.x = this.lean;
    }
    if (r.armL && this.walking <= 0 && !this.busy) {
      r.armL.rotation.x += (Math.sin(t * 3) * 0.06 - r.armL.rotation.x) * Math.min(1, dt * 8);
      r.armR.rotation.x += (-Math.sin(t * 3) * 0.06 - r.armR.rotation.x) * Math.min(1, dt * 8);
      r.armL.rotation.z += (0.08 - r.armL.rotation.z) * Math.min(1, dt * 8);
      r.armR.rotation.z += (-0.08 - r.armR.rotation.z) * Math.min(1, dt * 8);
    }
    if (r.flames) for (const f of r.flames) f.scale.set(1, 0.7 + Math.random() * 0.6, 1);
    if (r.orb) r.orb.scale.setScalar(1 + Math.sin(t * 6) * 0.2);
    if (r.extra?.gem) r.extra.gem.scale.setScalar(1 + Math.sin(t * 5) * 0.15);
    if (r.extra?.spark) r.extra.spark.scale.setScalar(0.6 + Math.random() * 0.8);
    if (r.chimney && Math.random() < dt * 3) fx.smoke(new THREE.Vector3().setFromMatrixPosition(r.chimney.matrixWorld).add(new THREE.Vector3(0, 0.6, 0)), 0x8a8590, 1, 0.4, 0.25);
    // Blinzeln
    this.blinkT -= dt;
    if (r.eyes && this.blinkT < 0) {
      const blinkPhase = -this.blinkT;
      const s = blinkPhase < 0.12 ? 0.1 : 1;
      for (const e of r.eyes) e.scale.y = s;
      if (blinkPhase > 0.12) this.blinkT = rand(2, 5);
    }
    // Betäubt: Sterne
    if (this.stunned && Math.random() < dt * 6) fx.stunStars(this.point(1.02));
    // Treffer-Blitz
    if (this.flashT > 0) {
      this.flashT = Math.max(0, this.flashT - dt * 5);
      for (const m of this.flashMats) m.emissive.copy(this.flashColor).multiplyScalar(this.flashT * 0.8);
    }
    // Ring
    if (this.ringMode) {
      const pulse = 0.6 + Math.sin(t * 6) * 0.3;
      this.ring.material.opacity = pulse;
      this.ring.rotation.y += dt;
    } else this.ring.material.opacity *= 0.8;
  }

  setRing(mode) {
    this.ringMode = mode;
    const colors = { select: 0xffe14a, enemy: 0xff4a4a, ally: 0x5dff9a, turbo: 0xff8af0, acted: 0x777777 };
    if (mode) this.ring.material.color.setHex(colors[mode]).multiplyScalar(mode === 'acted' ? 1 : 1.6);
  }

  flash(color = 0xffffff, amount = 1) {
    this.flashColor.set(color);
    this.flashT = amount;
  }

  // ------------------------------------------------------------ Bewegung

  async walkTo(x, z = this.group.position.z, dur = null, { run = false } = {}) {
    const from = this.group.position.clone();
    const dist = Math.abs(x - from.x) + Math.abs(z - from.z);
    if (dist < 0.01) return;
    dur = dur ?? Math.max(0.25, dist / (run ? 11 : 6));
    const r = this.rig;
    const back = Math.sign(x - from.x) !== this.dir && Math.abs(x - from.x) > 0.1;
    this.walking = 1;
    let stepAcc = 0;
    const freq = run ? 16 : 12;
    await animate(dur, (k, tt) => {
      this.group.position.x = from.x + (x - from.x) * k;
      this.group.position.z = from.z + (z - from.z) * k;
      const ph = tt * freq;
      if (r.legL) { r.legL.rotation.x = Math.sin(ph) * 0.6; r.legR.rotation.x = -Math.sin(ph) * 0.6; }
      if (r.legs?.length) r.legs.forEach((l, i) => (l.rotation.x = Math.sin(ph + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * 0.6));
      if (r.mechaLegs) r.mechaLegs.forEach((l, i) => (l.rotation.x = Math.sin(ph * 0.6 + i * 1.5) * 0.35));
      if (r.armL && !this.busy) { r.armL.rotation.x = -Math.sin(ph) * 0.5; r.armR.rotation.x = Math.sin(ph) * 0.5; }
      if (!r.hover) r.hips.position.y = this.hipsBaseY + Math.abs(Math.sin(ph)) * 0.08;
      r.root.rotation.y = back ? -this.baseYaw * 0.4 : this.baseYaw;
      this.lean = back ? -0.05 : 0.12 * (run ? 1.6 : 1);
      stepAcc += 1;
      if (Math.floor(ph / Math.PI) !== Math.floor((ph - freq * 0.016) / Math.PI) && r.kind === 'robot' && !r.hover) sfx('step');
    }, Ease.inOutQuad);
    this.walking = 0;
    this.lean = 0;
    r.root.rotation.y = this.baseYaw;
    if (r.legL) { r.legL.rotation.x = 0; r.legR.rotation.x = 0; }
    r.legs?.forEach(l => (l.rotation.x = 0));
    r.mechaLegs?.forEach(l => (l.rotation.x = 0));
  }

  goHome(dur) { return this.walkTo(this.home.x, this.home.z, dur); }

  // Sprung (optional mit Zielposition). onApex wird am höchsten Punkt aufgerufen.
  async jump(height = 2, dur = 0.6, toX = null, onApex = null) {
    const fromX = this.group.position.x;
    const tx = toX ?? fromX;
    sfx('jump');
    await this.squashTo(0.75, 0.08);
    let apex = false;
    await animate(dur, k => {
      this.group.position.x = fromX + (tx - fromX) * k;
      this.group.position.y = Math.sin(k * Math.PI) * height;
      this.rig.root.rotation.x = 0;
      if (!apex && k >= 0.5) { apex = true; onApex?.(); }
    });
    this.group.position.y = 0;
    sfx('land');
    await this.squashTo(0.7, 0.06);
    await this.squashTo(1, 0.12);
  }

  async squashTo(s, dur) {
    const r = this.rig.root;
    const base = this.scale;
    const st = { v: r.scale.y / base };
    await tween(st, { v: s }, dur, Ease.outQuad, () => {
      r.scale.set(base * (1 + (1 - st.v) * 0.5), base * st.v, base * (1 + (1 - st.v) * 0.5));
    });
  }

  // Ausholen und Zuschlagen mit dem Waffenarm.
  async swing(arm = 'R', windup = 0.18, strike = 0.1) {
    const a = arm === 'R' ? this.rig.armR : this.rig.armL;
    if (!a) {
      // Schafe: Kopf zurück, dann nach vorn rammen.
      await tween(this, { lean: -0.35 }, windup, Ease.outQuad);
      await tween(this, { lean: 0.45 }, strike, Ease.inQuad);
      tween(this, { lean: 0 }, 0.25, Ease.outQuad);
      return;
    }
    this.busy = true;
    sfx('swoosh');
    await tween(a.rotation, { x: -2.6, z: 0 }, windup, Ease.outQuad);
    await tween(a.rotation, { x: -0.3 }, strike, Ease.inQuad);
    setTimeout(() => (this.busy = false), 250);
  }

  async aim(arm = 'R', dur = 0.2) {
    const a = arm === 'R' ? this.rig.armR : this.rig.armL;
    if (!a) return;
    this.busy = true;
    await tween(a.rotation, { x: -1.5 }, dur, Ease.outBack);
  }

  async lower(arm = 'R', dur = 0.25) {
    const a = arm === 'R' ? this.rig.armR : this.rig.armL;
    if (a) await tween(a.rotation, { x: 0 }, dur, Ease.outQuad);
    this.busy = false;
  }

  async raiseBoth(dur = 0.2) {
    const r = this.rig;
    if (!r.armL) return this.squashTo(0.85, dur);
    this.busy = true;
    await Promise.all([tween(r.armL.rotation, { x: -2.8, z: 0.3 }, dur, Ease.outBack), tween(r.armR.rotation, { x: -2.8, z: -0.3 }, dur, Ease.outBack)]);
  }

  // Treffer-Reaktion.
  async hurt(big = false) {
    if (!this.alive) return;
    this.flash(0xffffff, 1);
    const g = this.group;
    const from = g.position.x;
    const push = (big ? 0.55 : 0.28) * -this.dir;
    this.lean = -0.35;
    await tween(g.position, { x: from + push }, 0.08, Ease.outQuad);
    tween(this, { lean: 0 }, 0.3, Ease.outBack);
    await tween(g.position, { x: this.walking ? g.position.x : this.home.x }, 0.25, Ease.outQuad);
  }

  dodge() {
    const g = this.group;
    const from = g.position.x;
    return (async () => {
      await tween(g.position, { x: from - this.dir * 0.8, y: 0.4 }, 0.12, Ease.outQuad);
      await tween(g.position, { x: this.home.x, y: 0 }, 0.25, Ease.inOutQuad);
    })();
  }

  async die() {
    this.alive = false;
    this.setRing(null);
    this.hideBubble();
    const r = this.rig;
    const g = this.group;
    if (r.kind === 'sheep') {
      // Schaf fliegt mit Wollwolke davon.
      sfx('poof');
      sfx('baa');
      const p = this.point(0.5);
      fx.woolPuff(p, new THREE.Color(r.color).getHex(), 20, 4);
      const vx = -this.dir * rand(3, 5);
      const vy = rand(7, 9);
      let y = 0, x = g.position.x, vyy = vy;
      await animate(1.0, (k, tt) => {
        vyy -= 22 * 0.016;
        g.position.x = x + vx * tt * 1.5;
        g.position.y = Math.max(-4, vy * tt - 11 * tt * tt);
        r.root.rotation.z += 0.25;
        r.root.rotation.x += 0.18;
        const s = this.scale * (1 - k * 0.4);
        r.root.scale.setScalar(s);
        this.shadow.material.opacity = 1 - k;
      });
      g.visible = false;
    } else {
      sfx('robotDown');
      fx.sparks(this.point(0.7), 0xffd27a, 20, 5);
      fx.smoke(this.point(0.8), 0x3a3540, 12, 1, 0.7);
      await tween(r.root.rotation, { z: -this.dir * 1.35 }, 0.5, Ease.outBounce);
      for (const m of this.flashMats) { m.color.multiplyScalar(0.45); }
      this.smokeTimer = setInterval(() => { if (g.visible && !this.alive) fx.smoke(this.point(0.3, -0.3 * this.dir), 0x3a3540, 1, 0.5, 0.4); }, 300);
    }
  }

  async revive() {
    clearInterval(this.smokeTimer);
    this.alive = true;
    for (const m of this.flashMats) m.color.multiplyScalar(1 / 0.45);
    await tween(this.rig.root.rotation, { z: 0 }, 0.4, Ease.outBack);
  }

  async celebrate(delay = 0) {
    await wait(delay);
    if (!this.alive) return;
    for (let i = 0; i < 2; i++) {
      this.raiseBoth(0.15);
      await this.jump(1.0, 0.45);
    }
    this.lower('R'); this.lower('L');
  }

  // Sprechblase (DOM) über der Figur.
  showBubble(text, layer) {
    this.hideBubble();
    const el = document.createElement('div');
    el.className = 'speech ' + (this.side === 'left' ? 'from-left' : 'from-right');
    el.textContent = text;
    layer.appendChild(el);
    this.bubble = el;
  }

  hideBubble() {
    this.bubble?.remove();
    this.bubble = null;
  }

  dispose() {
    clearInterval(this.smokeTimer);
    this.hideBubble();
    this.group.removeFromParent();
  }
}
