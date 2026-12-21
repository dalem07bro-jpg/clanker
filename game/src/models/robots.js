import * as THREE from 'three';
import { mat, glow, box, sphere, cyl, cone, torus, capsule, group, at, rot, scl } from './common.js';

// Prozedurale Roboter. Vorderseite zeigt nach +z, Füße bei y = 0.
// Jeder Builder liefert ein Rig mit Gelenken für Animationen.

const DARK = 0x2b2f3a;
const STEEL = 0x8a93a3;

function rigBase() {
  const root = new THREE.Group();
  const hips = new THREE.Group();
  root.add(hips);
  return { root, hips };
}

function leg(len, w, color, footColor) {
  const pivot = new THREE.Group();
  const upper = at(box(w, len, w, mat(color), 0.06), 0, -len / 2, 0);
  const foot = at(box(w * 1.35, w * 0.55, w * 1.7, mat(footColor), 0.07), 0, -len - w * 0.15, w * 0.25);
  pivot.add(upper, foot);
  return pivot;
}

function eye(r, color) {
  const g = new THREE.Group();
  const white = sphere(r, glow(color, 2.6), 0.018, 14);
  g.add(white);
  return g;
}

// ---------------------------------------------------------------- Borin
function buildBorin() {
  const { root, hips } = rigBase();
  const body = mat(0x4f7cac, { metal: 0.45, rough: 0.35 });
  const trim = mat(0xd9b44a, { metal: 0.6, rough: 0.3 });
  const dark = mat(DARK, { metal: 0.3 });
  hips.position.y = 0.72;

  const legL = at(leg(0.5, 0.36, DARK, 0x3c5f88), -0.38, 0.05, 0);
  const legR = at(leg(0.5, 0.36, DARK, 0x3c5f88), 0.38, 0.05, 0);
  hips.add(legL, legR);

  const torso = new THREE.Group();
  torso.position.y = 0.2;
  hips.add(torso);
  const chest = at(box(1.45, 1.05, 1.0, body, 0.22, 0.04), 0, 0.55, 0);
  const belly = at(box(1.15, 0.35, 0.85, dark, 0.12), 0, 0.02, 0);
  const plate = at(box(0.8, 0.5, 0.12, trim, 0.08), 0, 0.6, 0.5);
  const core = at(sphere(0.13, glow(0x6fe7ff, 3)), 0, 0.6, 0.58);
  torso.add(chest, belly, plate, core);

  const head = new THREE.Group();
  head.position.set(0, 1.12, 0.05);
  torso.add(head);
  const helm = at(box(0.7, 0.5, 0.62, body, 0.18), 0, 0.22, 0);
  const visor = at(box(0.56, 0.14, 0.1, glow(0x6fe7ff, 2.8), 0.05, 0.015), 0, 0.24, 0.31);
  const crest = at(box(0.12, 0.22, 0.5, trim, 0.05), 0, 0.52, -0.02);
  head.add(helm, visor, crest);

  // Rechter Arm: Hammer.
  const armR = new THREE.Group();
  armR.position.set(0.88, 0.85, 0);
  torso.add(armR);
  armR.add(at(sphere(0.3, trim), 0, 0, 0));
  armR.add(at(box(0.32, 0.6, 0.32, dark, 0.08), 0, -0.4, 0));
  const hammer = new THREE.Group();
  hammer.position.set(0, -0.78, 0.0);
  hammer.add(at(rot(cyl(0.07, 0.07, 0.7, dark), Math.PI / 2, 0, 0), 0, 0, 0.25));
  hammer.add(at(rot(cyl(0.3, 0.3, 0.62, body, 0.03), 0, 0, Math.PI / 2), 0, 0, 0.62));
  hammer.add(at(rot(cyl(0.32, 0.32, 0.1, trim, 0.02), 0, 0, Math.PI / 2), 0.31, 0, 0.62));
  hammer.add(at(rot(cyl(0.32, 0.32, 0.1, trim, 0.02), 0, 0, Math.PI / 2), -0.31, 0, 0.62));
  armR.add(hammer);

  // Linker Arm: Schild.
  const armL = new THREE.Group();
  armL.position.set(-0.88, 0.85, 0);
  torso.add(armL);
  armL.add(at(sphere(0.3, trim), 0, 0, 0));
  armL.add(at(box(0.32, 0.6, 0.32, dark, 0.08), 0, -0.4, 0));
  const shield = at(box(0.16, 1.0, 0.85, body, 0.1, 0.035), -0.2, -0.55, 0.15);
  shield.add(at(box(0.05, 0.5, 0.42, trim, 0.04, 0.0), -0.08, 0, 0));
  armL.add(shield);

  return { root, hips, torso, head, armL, armR, legL, legR, weapon: hammer, scale: 1.0, height: 2.15, color: '#4f7cac' };
}

// ---------------------------------------------------------------- Flint
function buildFlint() {
  const { root, hips } = rigBase();
  const red = mat(0xe24a2f, { metal: 0.35, rough: 0.32 });
  const yellow = mat(0xffc23d, { metal: 0.4, rough: 0.35 });
  const dark = mat(DARK);
  hips.position.y = 0.78;

  const legL = at(leg(0.55, 0.22, DARK, 0xb83820), -0.22, 0.0, 0);
  const legR = at(leg(0.55, 0.22, DARK, 0xb83820), 0.22, 0.0, 0);
  hips.add(legL, legR);

  const torso = new THREE.Group();
  torso.position.y = 0.15;
  hips.add(torso);
  torso.add(at(box(0.9, 0.75, 0.66, red, 0.2, 0.035), 0, 0.42, 0));
  torso.add(at(box(0.6, 0.18, 0.5, dark, 0.06), 0, 0.02, 0));
  torso.add(at(rot(box(0.5, 0.12, 0.08, yellow, 0.04), 0, 0, 0.5), 0, 0.5, 0.34));
  torso.add(at(rot(box(0.5, 0.12, 0.08, yellow, 0.04), 0, 0, -0.5), 0, 0.5, 0.34));
  // Düsen-Rucksack.
  const jet = new THREE.Group();
  jet.position.set(0, 0.45, -0.38);
  jet.add(at(rot(cyl(0.12, 0.15, 0.45, dark), 0.2, 0, 0), -0.18, 0, 0));
  jet.add(at(rot(cyl(0.12, 0.15, 0.45, dark), 0.2, 0, 0), 0.18, 0, 0));
  const flameMat = glow(0xff8a2a, 2.4);
  const f1 = at(rot(cone(0.1, 0.35, flameMat, 0), Math.PI, 0, 0), -0.18, -0.38, -0.04);
  const f2 = at(rot(cone(0.1, 0.35, flameMat, 0), Math.PI, 0, 0), 0.18, -0.38, -0.04);
  jet.add(f1, f2);
  torso.add(jet);

  const head = new THREE.Group();
  head.position.set(0, 0.86, 0.02);
  torso.add(head);
  head.add(at(box(0.62, 0.5, 0.56, red, 0.2), 0, 0.2, 0));
  head.add(at(box(0.5, 0.16, 0.08, dark, 0.05, 0.012), 0, 0.2, 0.28));
  head.add(at(scl(eye(0.065, 0xfff27a), 1, 1, 0.6), -0.12, 0.21, 0.32));
  head.add(at(scl(eye(0.065, 0xfff27a), 1, 1, 0.6), 0.12, 0.21, 0.32));
  // Irokesen-Flosse.
  for (let i = 0; i < 3; i++) head.add(at(rot(cone(0.09, 0.32 - i * 0.05, yellow, 0.015), -0.4, 0, 0), 0, 0.5 - i * 0.03, 0.12 - i * 0.16));

  function fistArm(side) {
    const a = new THREE.Group();
    a.position.set(side * 0.58, 0.62, 0);
    a.add(at(sphere(0.16, yellow), 0, 0, 0));
    a.add(at(box(0.18, 0.4, 0.18, dark, 0.06), 0, -0.25, 0));
    const fist = new THREE.Group();
    fist.position.set(0, -0.58, 0.05);
    fist.add(sphere(0.25, red, 0.03));
    fist.add(at(rot(cyl(0.2, 0.2, 0.14, yellow, 0.02), Math.PI / 2, 0, 0), 0, 0, 0.18));
    a.add(fist);
    a.userData.fist = fist;
    return a;
  }
  const armL = fistArm(-1), armR = fistArm(1);
  torso.add(armL, armR);

  return { root, hips, torso, head, armL, armR, legL, legR, flames: [f1, f2], weapon: armR.userData.fist, height: 1.85, color: '#e24a2f' };
}

// ---------------------------------------------------------------- Lyra
function buildLyra() {
  const { root, hips } = rigBase();
  const white = mat(0xeef4f7, { metal: 0.2, rough: 0.25 });
  const teal = mat(0x2fc9bf, { metal: 0.35, rough: 0.3 });
  const dark = mat(DARK);
  hips.position.y = 0.95;

  // Schwebering statt Beinen.
  const ring = at(rot(torus(0.36, 0.07, glow(0x5ff6e6, 2.2), Math.PI * 2, 0.0), Math.PI / 2, 0, 0), 0, -0.48, 0);
  const thruster = at(cone(0.24, 0.3, teal, 0.02), 0, -0.36, 0);
  thruster.rotation.x = Math.PI;
  hips.add(ring, thruster);

  const torso = new THREE.Group();
  hips.add(torso);
  torso.add(scl(at(sphere(0.48, white, 0.035, 24), 0, 0.18, 0), 1, 1.12, 0.95));
  torso.add(at(rot(torus(0.47, 0.05, teal, Math.PI * 2, 0.012), Math.PI / 2, 0, 0), 0, 0.12, 0));
  torso.add(at(sphere(0.11, glow(0x5ff6e6, 3)), 0, 0.3, 0.44));

  const head = new THREE.Group();
  head.position.set(0, 0.82, 0);
  torso.add(head);
  head.add(scl(sphere(0.34, white, 0.03, 22), 1.1, 0.95, 1));
  head.add(at(scl(sphere(0.25, dark, 0.0, 18), 1.2, 0.75, 0.6), 0, 0.0, 0.22));
  head.add(at(scl(eye(0.075, 0x6ffff0), 1, 1.2, 0.5), -0.1, 0.02, 0.36));
  head.add(at(scl(eye(0.075, 0x6ffff0), 1, 1.2, 0.5), 0.1, 0.02, 0.36));
  head.add(at(cyl(0.02, 0.02, 0.35, dark, 0.01), 0, 0.45, 0));
  const orb = at(sphere(0.07, glow(0xff7ad9, 3)), 0, 0.65, 0);
  head.add(orb);

  function arm(side) {
    const a = new THREE.Group();
    a.position.set(side * 0.5, 0.42, 0);
    a.add(sphere(0.12, teal));
    a.add(at(capsule(0.09, 0.32, white), 0, -0.25, 0));
    a.add(at(sphere(0.12, teal), 0, -0.5, 0));
    return a;
  }
  const armL = arm(-1), armR = arm(1);
  torso.add(armL, armR);
  const emitter = at(sphere(0.07, glow(0x5ff6e6, 3)), 0, -0.6, 0.02);
  armR.add(emitter);

  return { root, hips, torso, head, armL, armR, legL: null, legR: null, hover: true, ring, orb, weapon: emitter, height: 1.95, color: '#2fc9bf' };
}

// ---------------------------------------------------------------- Kipp
function buildKipp() {
  const { root, hips } = rigBase();
  const yel = mat(0xf2b632, { metal: 0.3, rough: 0.4 });
  const brown = mat(0x7a4b2a, { metal: 0.1, rough: 0.7 });
  const dark = mat(DARK);
  const steel = mat(STEEL, { metal: 0.8, rough: 0.25 });
  hips.position.y = 0.5;

  const legL = at(leg(0.32, 0.24, DARK, 0xc98b1c), -0.26, 0.05, 0);
  const legR = at(leg(0.32, 0.24, DARK, 0xc98b1c), 0.26, 0.05, 0);
  hips.add(legL, legR);

  const torso = new THREE.Group();
  torso.position.y = 0.1;
  hips.add(torso);
  torso.add(at(box(0.95, 0.72, 0.75, yel, 0.16, 0.035), 0, 0.36, 0));
  torso.add(at(box(0.7, 0.14, 0.08, brown, 0.04), 0, 0.12, 0.4));
  // Rucksack mit Schornstein.
  const pack = at(box(0.7, 0.62, 0.38, brown, 0.1), 0, 0.42, -0.5);
  pack.add(at(cyl(0.08, 0.1, 0.45, dark), 0.2, 0.45, 0));
  pack.add(at(rot(torus(0.13, 0.04, steel), 0, Math.PI / 2, 0), -0.2, 0.1, -0.2));
  torso.add(pack);

  const head = new THREE.Group();
  head.position.set(0, 0.75, 0.05);
  torso.add(head);
  head.add(at(box(0.85, 0.55, 0.6, yel, 0.2), 0, 0.22, 0));
  // Große Schutzbrille.
  for (const s of [-1, 1]) {
    const g = at(rot(cyl(0.17, 0.17, 0.16, steel, 0.02), Math.PI / 2, 0, 0), s * 0.19, 0.27, 0.32);
    g.add(at(rot(cyl(0.12, 0.12, 0.02, glow(0x8ff0ff, 2.4), 0), 0, 0, 0), 0, 0.09, 0));
    head.add(g);
  }
  head.add(at(box(0.85, 0.06, 0.06, brown, 0.02, 0.0), 0, 0.27, 0.0));
  head.add(at(rot(cyl(0.02, 0.02, 0.3, dark, 0.01), 0, 0, 0.3), -0.25, 0.6, 0));
  head.add(at(sphere(0.05, glow(0xff5a5a, 3)), -0.3, 0.76, 0));

  function arm(side) {
    const a = new THREE.Group();
    a.position.set(side * 0.58, 0.55, 0);
    a.add(sphere(0.13, steel));
    a.add(at(box(0.16, 0.42, 0.16, dark, 0.05), 0, -0.25, 0));
    a.add(at(sphere(0.15, yel), 0, -0.5, 0));
    return a;
  }
  const armL = arm(-1), armR = arm(1);
  torso.add(armL, armR);
  // Schraubenschlüssel.
  const wrench = new THREE.Group();
  wrench.position.set(0, -0.55, 0.1);
  wrench.add(at(rot(box(0.1, 0.65, 0.08, steel, 0.03), 0.4, 0, 0), 0, 0.05, 0.18));
  const jaw = at(rot(torus(0.12, 0.05, steel, Math.PI * 1.4), 0.4, 0, 0.9), 0, 0.33, 0.32);
  wrench.add(jaw);
  armR.add(wrench);

  return { root, hips, torso, head, armL, armR, legL, legR, weapon: wrench, chimney: pack, height: 1.6, color: '#f2b632' };
}

// ---------------------------------------------------------------- Vex
function buildVex() {
  const { root, hips } = rigBase();
  const purple = mat(0x5b3fa0, { metal: 0.4, rough: 0.3 });
  const black = mat(0x1d1a29, { metal: 0.5, rough: 0.35 });
  const pink = mat(0xff4fa3, { metal: 0.2, rough: 0.4 });
  hips.position.y = 0.92;

  const legL = at(leg(0.66, 0.18, 0x1d1a29, 0x5b3fa0), -0.17, 0.0, 0);
  const legR = at(leg(0.66, 0.18, 0x1d1a29, 0x5b3fa0), 0.17, 0.0, 0);
  hips.add(legL, legR);

  const torso = new THREE.Group();
  torso.position.y = 0.12;
  hips.add(torso);
  torso.add(at(scl(box(0.7, 0.8, 0.5, purple, 0.18, 0.03), 1, 1, 1), 0, 0.4, 0));
  torso.add(at(box(0.48, 0.2, 0.42, black, 0.06), 0, 0.0, 0));
  // Schal.
  const scarf = at(rot(torus(0.3, 0.09, pink, Math.PI * 2, 0.02), Math.PI / 2, 0, 0), 0, 0.8, 0);
  const tail = at(rot(box(0.18, 0.55, 0.06, pink, 0.04), 0.3, 0, 0.2), 0.12, 0.6, -0.33);
  torso.add(scarf, tail);

  const head = new THREE.Group();
  head.position.set(0, 0.95, 0);
  torso.add(head);
  head.add(scl(at(sphere(0.3, purple, 0.03, 22), 0, 0.18, 0), 1, 0.9, 1));
  head.add(at(scl(sphere(0.2, black, 0, 16), 1.2, 0.8, 0.7), 0, 0.18, 0.18));
  const bigEye = at(scl(eye(0.1, 0xff4fa3), 1, 1, 0.5), 0, 0.19, 0.31);
  head.add(bigEye);
  head.add(at(rot(cone(0.06, 0.38, black, 0.015), 0, 0, 0.5), -0.2, 0.5, -0.05));
  head.add(at(rot(cone(0.06, 0.38, black, 0.015), 0, 0, -0.5), 0.2, 0.5, -0.05));

  function arm(side) {
    const a = new THREE.Group();
    a.position.set(side * 0.43, 0.62, 0);
    a.add(sphere(0.11, black));
    a.add(at(capsule(0.075, 0.38, purple), 0, -0.28, 0));
    a.add(at(sphere(0.1, black), 0, -0.56, 0));
    return a;
  }
  const armL = arm(-1), armR = arm(1);
  torso.add(armL, armR);
  // Langes Gewehr in beiden Händen.
  const rifle = new THREE.Group();
  rifle.position.set(-0.1, -0.56, 0.18);
  rifle.add(at(rot(box(0.1, 0.12, 1.2, black, 0.03), 0, 0, 0), 0, 0, 0.25));
  rifle.add(at(rot(cyl(0.035, 0.035, 0.5, black, 0.012), Math.PI / 2, 0, 0), 0, 0.02, 1.05));
  rifle.add(at(rot(cyl(0.06, 0.06, 0.28, purple, 0.012), Math.PI / 2, 0, 0), 0, 0.12, 0.35));
  const muzzle = at(sphere(0.04, glow(0xff4fa3, 3), 0), 0, 0.02, 1.32);
  rifle.add(muzzle);
  armR.add(rifle);

  return { root, hips, torso, head, armL, armR, legL, legR, weapon: muzzle, rifle, height: 2.1, color: '#5b3fa0' };
}

const BUILDERS = { borin: buildBorin, flint: buildFlint, lyra: buildLyra, kipp: buildKipp, vex: buildVex };

export function buildRobot(id) {
  const rig = BUILDERS[id]();
  rig.kind = 'robot';
  rig.id = id;
  return rig;
}

export const ROBOT_IDS = Object.keys(BUILDERS);
