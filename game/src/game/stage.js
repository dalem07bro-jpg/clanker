import * as THREE from 'three';
import { R, loadTexture } from '../engine/renderer.js';
import { initFx, setParticleScale, shakeOffset, ambient } from '../engine/fx.js';
import { wait } from '../engine/tween.js';

// 3D-Bühne mit gemaltem Hintergrund. Seitenansicht: Helden links, Gegner rechts.

const BG = {
  meadow: { url: 'img/meadow.jpg', hemi: [0xfff4e0, 0x6a8a4a], sun: 0xfff1d6, sunI: 2.0, ambient: 0.95, fog: 0xcfe6f5, ground: 0.76 },
  forest: { url: 'img/forest.jpg', hemi: [0xb9a8ff, 0x2a4a3a], sun: 0x9fd8ff, sunI: 1.8, ambient: 1.0, fog: 0x2a2450, ground: 0.78, rim: 0x6ffff0 },
  fortress: { url: 'img/fortress.jpg', hemi: [0xffc8a0, 0x4a2a3a], sun: 0xffa36a, sunI: 2.4, ambient: 1.0, fog: 0x6a3050, ground: 0.8, rim: 0xff7a4a },
  arena: { url: 'img/arena.jpg', hemi: [0xffe6c8, 0x5a4a3a], sun: 0xffe2b0, sunI: 2.4, ambient: 1.1, fog: 0x8a7060, ground: 0.8, rim: 0x4fd1ff },
  village: { url: 'img/village.jpg', hemi: [0xffd9a8, 0x5a4a3a], sun: 0xffc98a, sunI: 2.4, ambient: 1.1, fog: 0xffc98a, ground: 0.8, rim: 0xffd27a },
};

const _near = new THREE.Vector3(), _look = new THREE.Vector3();

export class Stage {
  constructor(bgName = 'meadow') {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
    this.halfWidth = 7.8;
    this.groundScreen = 0.78;
    this.camY = 5.4;
    this.focusState = null;
    // Kamerafahrt: k nähert sich weich goal, point ist der Blickpunkt.
    this.zoom = { k: 0, goal: 0, speed: 8, point: new THREE.Vector3(), cur: new THREE.Vector3() };
    this.bloom = 0.55;
    this.actors = [];
    this.updaters = new Set();

    this.scene.environment = R.envMap;
    this.scene.environmentIntensity = 0.35;
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.0);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xffffff, 2.2);
    this.sun.position.set(-5, 10, 8);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    const sc = this.sun.shadow.camera;
    sc.left = -10; sc.right = 10; sc.top = 8; sc.bottom = -4; sc.near = 1; sc.far = 40;
    this.sun.shadow.bias = -0.0015;
    this.sun.shadow.radius = 4;
    this.scene.add(this.sun);
    this.rim = new THREE.DirectionalLight(0xffffff, 1.2);
    this.rim.position.set(4, 5, -6);
    this.scene.add(this.rim);

    // Unsichtbarer Boden, der nur Schatten empfängt.
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.ShadowMaterial({ opacity: 0.25, depthWrite: false }));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    this.setBackground(bgName);
  }

  setBackground(name) {
    const b = BG[name] || BG.meadow;
    this.bgName = name;
    this.bgConf = b;
    const tex = loadTexture(b.url);
    this.bgTex = tex;
    this.scene.background = tex;
    this.hemi.color.set(b.hemi[0]);
    this.hemi.groundColor.set(b.hemi[1]);
    this.hemi.intensity = b.ambient;
    this.sun.color.set(b.sun);
    this.sun.intensity = b.sunI;
    this.rim.color.set(b.rim || 0xffffff);
    this.rim.intensity = b.rim ? 2.0 : 1.0;
    this.groundScreen = b.ground;
    this.fitBackground();
  }

  fitBackground() {
    const tex = this.bgTex;
    if (!tex) return;
    const img = tex.image;
    const imgAspect = img && img.width ? img.width / img.height : 1376 / 768;
    if (!img || !img.width) {
      // Erst nach dem Laden passen.
      const check = setInterval(() => { if (tex.image?.width) { clearInterval(check); this.fitBackground(); } }, 100);
    }
    const aspect = this.camera.aspect;
    tex.matrixAutoUpdate = true;
    if (aspect > imgAspect) {
      tex.repeat.set(1, imgAspect / aspect);
      tex.offset.set(0, (1 - tex.repeat.y) * 0.35);
    } else {
      tex.repeat.set(aspect / imgAspect, 1);
      tex.offset.set((1 - tex.repeat.x) / 2, 0);
    }
    this.bgFit = { rx: tex.repeat.x, ry: tex.repeat.y, ox: tex.offset.x, oy: tex.offset.y };
  }

  resize(w, h) {
    const aspect = w / h;
    this.camera.aspect = aspect;
    this.compact = aspect < 1;
    const halfWidth = this.compact ? this.halfWidth * 0.62 : this.halfWidth;
    const groundScreen = this.compact ? Math.min(this.groundScreen, 0.6) : this.groundScreen;
    // Horizontale Breite halten; auf schmalen Schirmen Kamera zurückziehen.
    let vfov = 2 * Math.atan(Math.tan(Math.atan(halfWidth / 16)) / aspect);
    let dist = 16;
    const maxV = THREE.MathUtils.degToRad(aspect < 1 ? 58 : 40);
    if (vfov > maxV) {
      vfov = maxV;
      dist = halfWidth / (Math.tan(vfov / 2) * aspect);
    }
    this.camera.fov = THREE.MathUtils.radToDeg(vfov);
    this.dist = dist;
    const camY = this.camY * (dist / 16);
    // Neigung so, dass y = 0 bei groundScreen liegt.
    const below = Math.atan(Math.tan(vfov / 2) * (groundScreen - 0.5) * 2);
    const depress = Math.atan(camY / dist);
    const pitch = depress - below;
    this.baseCam = { pos: new THREE.Vector3(0, camY, dist), look: new THREE.Vector3(0, camY - dist * Math.tan(pitch), 0) };
    this.applyCam();
    this.camera.updateProjectionMatrix();
    this.fitBackground();
    setParticleScale(h * 0.5 / Math.tan(vfov / 2));
  }

  applyCam() {
    const { k, cur } = this.zoom;
    const cam = this.camera;
    cam.position.copy(this.baseCam.pos).lerp(_near.set(cur.x, cur.y + 1.2, cur.z + 7), k);
    cam.lookAt(_look.copy(this.baseCam.look).lerp(cur, k));
    cam.position.add(shakeOffset);
    // Hintergrund zoomt etwas schwächer mit, das gibt Tiefe.
    const b = this.bgFit;
    if (b && this.bgTex) {
      const z = k * 0.4;
      const px = THREE.MathUtils.clamp(0.5 + cur.x / 22, 0.1, 0.9);
      this.bgTex.repeat.set(b.rx * (1 - z), b.ry * (1 - z));
      this.bgTex.offset.set(b.ox + b.rx * z * px, b.oy + b.ry * z * 0.4);
    }
  }

  // Kamera fährt an einen Punkt heran.
  focus(point, amount = 0.45, dur = 0.35) {
    const z = this.zoom;
    z.point.copy(point);
    if (z.k < 0.02) z.cur.copy(point);
    z.goal = amount;
    z.speed = 3 / dur;
    this.focusState = true;
    return wait(dur);
  }

  unfocus(dur = 0.4) {
    this.zoom.goal = 0;
    this.zoom.speed = 3 / dur;
    this.focusState = null;
    return wait(dur);
  }

  onEnter() { initFx(this.scene); }

  update(dt, dtReal = dt) {
    const z = this.zoom;
    const f = 1 - Math.exp(-z.speed * dtReal);
    z.k += (z.goal - z.k) * f;
    if (z.goal === 0 && z.k < 0.001) z.k = 0;
    z.cur.lerp(z.point, f);
    this.applyCam();
    if (R.quality !== 'low') ambient(this.bgName, dt);
    for (const a of this.actors) a.update(dt);
    for (const u of this.updaters) u(dt);
  }

  clearActors() {
    for (const a of this.actors) a.dispose();
    this.actors = [];
  }
}
