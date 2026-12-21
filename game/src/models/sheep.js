import * as THREE from 'three';
import { mat, glow, box, sphere, cyl, cone, torus, group, at, rot, scl } from './common.js';

// Prozedurale Schafe. Vorderseite +z, Füße bei y = 0.

function woolCluster(color, w = 1, h = 0.8, l = 1.2, puff = 0.32) {
  const g = new THREE.Group();
  const m = mat(color, { rough: 1, metal: 0 });
  const m2 = mat(new THREE.Color(color).multiplyScalar(0.86).getHex(), { rough: 1, metal: 0 });
  g.add(scl(sphere(0.5, m, 0.035, 18), w * 0.95, h * 1.05, l * 0.9));
  const n = 16;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const b = (i % 2 ? 0.35 : -0.15) + Math.sin(i * 2.3) * 0.25;
    const x = Math.cos(a) * 0.5 * w * Math.cos(b);
    const z = Math.sin(a) * 0.55 * l * Math.cos(b);
    const y = Math.sin(b) * 0.45 * h + 0.05;
    const r = puff * (0.8 + ((i * 37) % 10) / 25);
    g.add(at(sphere(r, i % 3 ? m : m2, 0.03, 12), x, y, z));
  }
  for (let i = 0; i < 5; i++) g.add(at(sphere(puff * 0.95, m, 0.03, 12), (i - 2) * 0.18 * w, h * 0.42, (i % 2 ? 0.15 : -0.15) * l));
  return g;
}

function cartoonEye(size, angry = 0.35) {
  const g = new THREE.Group();
  g.add(scl(sphere(size, mat(0xffffff, { rough: 0.3, metal: 0 }), 0.012, 14), 1, 1.15, 0.7));
  const pupil = at(sphere(size * 0.5, mat(0x111111, { rough: 0.2, metal: 0 }), 0, 10), 0, -size * 0.1, size * 0.55);
  g.add(pupil);
  g.add(at(sphere(size * 0.16, mat(0xffffff, { emissive: 0xffffff, ei: 0.6 }), 0, 8), size * 0.18, size * 0.1, size * 0.95));
  const brow = at(rot(box(size * 2.1, size * 0.45, size * 0.4, mat(0x1b1426), 0.02, 0), 0, 0, angry), 0, size * 1.15, size * 0.3);
  g.add(brow);
  g.userData.brow = brow;
  return g;
}

export const SHEEP_LOOKS = {
  wolle: { wool: 0xe6dfd2, face: 0x3b3440 },
  schleuder: { wool: 0xf1e3c4, face: 0x4a3a33, acc: 'sling' },
  bock: { wool: 0xd8d2c6, face: 0x2e2a33, acc: 'helmet', size: 1.12 },
  zauber: { wool: 0xb79be6, face: 0x3a2d55, acc: 'wizard' },
  bombe: { wool: 0xffe2e2, face: 0x5b3a3a, acc: 'bomb', size: 0.82 },
  ninja: { wool: 0x2c2a35, face: 0x15131b, acc: 'ninja' },
  eis: { wool: 0xcff3ff, face: 0x2f4a5b, acc: 'crystal' },
  gold: { wool: 0xffc22e, face: 0x6b4312, acc: 'crown', size: 0.95 },
  boss_bock: { wool: 0xe9e1d2, face: 0x2a2530, acc: 'horns_big', size: 1.75 },
  boss_hexe: { wool: 0x8b5fd6, face: 0x2b1f44, acc: 'witch', size: 1.6 },
  boss_baron: { wool: 0xfff6dc, face: 0x2a2530, acc: 'mecha', size: 1.45 },
};

export function buildSheep(type) {
  const look = SHEEP_LOOKS[type] || SHEEP_LOOKS.wolle;
  const root = new THREE.Group();
  const hips = new THREE.Group();
  root.add(hips);
  const s = look.size || 1;
  const legMat = mat(look.face, { rough: 0.7, metal: 0.05 });
  let baseY = 0.42;

  // Mecha-Unterbau für den Baron.
  let mechaLegs = null;
  if (look.acc === 'mecha') {
    baseY = 0.95;
    const steel = mat(0x8a93a3, { metal: 0.8, rough: 0.25 });
    const brass = mat(0xd9a441, { metal: 0.7, rough: 0.3 });
    const base = at(box(1.4, 0.35, 1.3, steel, 0.12), 0, 0.82, 0);
    base.add(at(sphere(0.14, glow(0xff3b3b, 3)), 0, 0, 0.66));
    root.add(base);
    mechaLegs = [];
    for (const [x, z] of [[-0.55, 0.45], [0.55, 0.45], [-0.55, -0.45], [0.55, -0.45]]) {
      const p = new THREE.Group();
      p.position.set(x, 0.75, z);
      p.add(at(cyl(0.11, 0.13, 0.62, steel), 0, -0.32, 0));
      p.add(at(box(0.32, 0.12, 0.4, brass, 0.05), 0, -0.68, 0.05));
      p.add(sphere(0.14, brass));
      root.add(p);
      mechaLegs.push(p);
    }
    hips.userData.mechaBase = base;
  }
  hips.position.y = baseY;

  const body = woolCluster(look.wool);
  body.position.y = 0.38;
  hips.add(body);

  const legs = [];
  if (!mechaLegs) {
    for (const [x, z] of [[-0.25, 0.32], [0.25, 0.32], [-0.25, -0.32], [0.25, -0.32]]) {
      const p = new THREE.Group();
      p.position.set(x, 0.05, z);
      p.add(at(cyl(0.07, 0.06, 0.42, legMat, 0.02), 0, -0.2, 0));
      p.add(at(cyl(0.085, 0.085, 0.08, mat(0x1b1426), 0.0), 0, -0.4, 0.01));
      hips.add(p);
      legs.push(p);
    }
  }

  const head = new THREE.Group();
  head.position.set(0, 0.72, 0.78);
  hips.add(head);
  const faceM = mat(look.face, { rough: 0.6, metal: 0.05 });
  head.add(scl(sphere(0.3, faceM, 0.03, 18), 0.95, 1, 1.15));
  head.add(at(scl(sphere(0.2, faceM, 0.025, 14), 1.05, 0.8, 1), 0, -0.1, 0.22));
  head.add(at(sphere(0.035, mat(0x111111), 0, 8), -0.07, -0.05, 0.42));
  head.add(at(sphere(0.035, mat(0x111111), 0, 8), 0.07, -0.05, 0.42));
  const eyes = [at(cartoonEye(0.105), -0.13, 0.1, 0.22), at(cartoonEye(0.105, -0.35), 0.13, 0.1, 0.22)];
  eyes[0].children[3].rotation.z = -0.35; // Augenbrauen spiegeln
  eyes[1].children[3].rotation.z = 0.35;
  head.add(...eyes);
  // Ohren.
  const earL = at(rot(scl(sphere(0.12, faceM, 0.02, 10), 1.6, 0.55, 0.8), 0, 0, 0.5), -0.33, 0.06, -0.02);
  const earR = at(rot(scl(sphere(0.12, faceM, 0.02, 10), 1.6, 0.55, 0.8), 0, 0, -0.5), 0.33, 0.06, -0.02);
  head.add(earL, earR);
  // Woll-Locke auf dem Kopf.
  const woolM = mat(look.wool, { rough: 0.95, metal: 0 });
  head.add(at(sphere(0.16, woolM, 0.025, 12), 0, 0.27, -0.02));
  head.add(at(sphere(0.12, woolM, 0.025, 12), -0.12, 0.24, 0.05));
  head.add(at(sphere(0.12, woolM, 0.025, 12), 0.12, 0.24, 0.05));

  const extra = {};
  switch (look.acc) {
    case 'helmet': {
      const steel = mat(0x8a93a3, { metal: 0.85, rough: 0.25 });
      head.add(at(scl(sphere(0.33, steel, 0.03, 18), 1, 0.7, 1.05), 0, 0.17, -0.02));
      for (const sx of [-1, 1]) {
        const horn = at(rot(torus(0.16, 0.06, mat(0xc9b28a, { rough: 0.6, metal: 0.05 }), Math.PI * 1.5), 0, sx * Math.PI / 2, 0), sx * 0.34, 0.08, -0.05);
        head.add(horn);
      }
      break;
    }
    case 'crown': {
      const goldM = mat(0xffe27a, { metal: 0.9, rough: 0.15, emissive: 0x8a5a00, ei: 0.5 });
      head.add(at(cyl(0.2, 0.18, 0.1, goldM, 0.015), 0, 0.42, 0));
      for (let i = 0; i < 5; i++) head.add(at(cone(0.055, 0.17, goldM, 0.012), Math.cos(i * 1.256) * 0.16, 0.53, Math.sin(i * 1.256) * 0.16));
      break;
    }
    case 'horns_big': {
      const hornM = mat(0xb08a5a, { rough: 0.55, metal: 0.05 });
      for (const sx of [-1, 1]) {
        const horn = at(rot(torus(0.22, 0.09, hornM, Math.PI * 1.6), 0, sx * Math.PI / 2, 0.4), sx * 0.36, 0.12, -0.08);
        head.add(horn);
      }
      head.add(at(cone(0.16, 0.22, mat(0xffd23d, { metal: 0.8, rough: 0.2 })), 0, 0.42, 0));
      for (let i = 0; i < 5; i++) head.add(at(cone(0.05, 0.14, mat(0xffd23d, { metal: 0.8, rough: 0.2 }), 0.01), Math.cos(i * 1.256) * 0.14, 0.42, Math.sin(i * 1.256) * 0.14));
      break;
    }
    case 'wizard':
    case 'witch': {
      const hatM = mat(look.acc === 'witch' ? 0x2b1f44 : 0x4b2f8a, { rough: 0.6, metal: 0.05 });
      const brim = at(cyl(0.42, 0.42, 0.04, hatM, 0.015, 24), 0, 0.3, 0);
      const top = at(rot(cone(0.26, 0.62, hatM, 0.02), -0.2, 0, 0.15), 0, 0.6, -0.05);
      head.add(brim, top);
      head.add(at(sphere(0.06, glow(0xffe066, 2.5), 0), 0.08, 0.92, -0.12));
      // Stab.
      const staff = new THREE.Group();
      staff.position.set(0.55, 0.1, 0.35);
      staff.add(at(cyl(0.03, 0.03, 1.1, mat(0x6b4a2b, { rough: 0.8, metal: 0 }), 0.012), 0, 0.2, 0));
      const gem = at(sphere(0.11, glow(look.acc === 'witch' ? 0x8dff5a : 0xd36bff, 2.6), 0.0), 0, 0.8, 0);
      staff.add(gem);
      hips.add(staff);
      extra.staff = staff; extra.gem = gem;
      break;
    }
    case 'bomb': {
      const bomb = at(sphere(0.28, mat(0x222228, { metal: 0.6, rough: 0.3 }), 0.03), 0, 0.95, -0.1);
      bomb.add(at(cyl(0.025, 0.025, 0.2, mat(0x8a6a3a), 0.0), 0, 0.33, 0));
      const spark = at(sphere(0.06, glow(0xffb22a, 3.5), 0), 0, 0.45, 0);
      bomb.add(spark);
      hips.add(bomb);
      extra.spark = spark;
      break;
    }
    case 'ninja': {
      head.add(at(scl(torus(0.29, 0.05, mat(0xd8343e, { rough: 0.6, metal: 0 }), Math.PI * 2, 0.012), 1, 1, 1.05), 0, 0.12, 0.02).rotateX(Math.PI / 2 - 0.15));
      const tailM = mat(0xd8343e, { rough: 0.6, metal: 0 });
      head.add(at(rot(box(0.08, 0.32, 0.03, tailM, 0.02, 0.01), 0.5, 0, 0.4), 0.06, 0.02, -0.3));
      const blade = new THREE.Group();
      blade.position.set(-0.45, 0.4, -0.1);
      blade.add(rot(box(0.05, 0.9, 0.1, mat(0xdfe6f0, { metal: 0.9, rough: 0.15 }), 0.02), 0.2, 0, 0.6));
      hips.add(blade);
      break;
    }
    case 'sling': {
      const sling = new THREE.Group();
      sling.position.set(0.5, 0.35, 0.45);
      const wood = mat(0x8a5a2b, { rough: 0.8, metal: 0 });
      sling.add(at(cyl(0.035, 0.035, 0.4, wood, 0.012), 0, 0, 0));
      sling.add(at(rot(cyl(0.03, 0.03, 0.25, wood, 0.012), 0, 0, 0.6), -0.07, 0.27, 0));
      sling.add(at(rot(cyl(0.03, 0.03, 0.25, wood, 0.012), 0, 0, -0.6), 0.07, 0.27, 0));
      hips.add(sling);
      head.add(at(rot(cyl(0.3, 0.32, 0.1, mat(0x6b8f3a, { rough: 0.8, metal: 0 }), 0.015), 0.1, 0, 0), 0, 0.27, 0));
      break;
    }
    case 'crystal': {
      const cm = glow(0x9fe8ff, 1.6);
      for (let i = 0; i < 4; i++) hips.add(at(rot(cone(0.08, 0.38, cm, 0.015), (i - 1.5) * 0.3, 0, (i - 1.5) * 0.25), (i - 1.5) * 0.18, 0.95, -0.1));
      break;
    }
    case 'mecha': {
      head.add(at(cone(0.16, 0.22, mat(0xffd23d, { metal: 0.8, rough: 0.2 })), 0, 0.42, 0));
      head.add(at(box(0.3, 0.12, 0.05, glow(0xff3b3b, 2.6), 0.03, 0.01), 0.12, 0.1, 0.36));
      const cannon = new THREE.Group();
      cannon.position.set(0.7, 0.55, 0.1);
      cannon.add(at(rot(cyl(0.12, 0.16, 0.8, mat(0x55606e, { metal: 0.8, rough: 0.3 })), Math.PI / 2, 0, 0), 0, 0, 0.3));
      cannon.add(at(sphere(0.09, glow(0xff3b3b, 3), 0), 0, 0, 0.72));
      hips.add(cannon);
      extra.cannon = cannon;
      break;
    }
  }

  root.scale.setScalar(s);
  return {
    root, hips, head, body, legs, mechaLegs, eyes, ears: [earL, earR], torso: body,
    armL: null, armR: null, legL: null, legR: null,
    kind: 'sheep', id: type, extra,
    height: (baseY + 1.25) * s,
    weapon: extra.gem || extra.cannon || head,
    color: '#' + new THREE.Color(look.wool).getHexString(),
  };
}
