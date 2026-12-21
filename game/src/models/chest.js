import * as THREE from 'three';
import { mat, glow, box, cyl, sphere, at, rot } from './common.js';

// Schatzkiste mit aufklappbarem Deckel und Lichtstrahlen.

export function buildChest(type = 'wood') {
  const colors = {
    wood: { body: 0x9a5f2e, band: 0x6b6f7a, gem: 0x6fe7ff },
    gold: { body: 0xd9a441, band: 0x8a4fd6, gem: 0xff5ad6 },
    legend: { body: 0x5b2fa0, band: 0xffc83d, gem: 0x6dffb0 },
  }[type];
  const root = new THREE.Group();
  const bodyM = mat(colors.body, { rough: type === 'wood' ? 0.75 : 0.35, metal: type === 'wood' ? 0.05 : 0.6 });
  const bandM = mat(colors.band, { metal: 0.8, rough: 0.25 });

  const base = at(box(2.2, 1.1, 1.4, bodyM, 0.1, 0.04), 0, 0.55, 0);
  root.add(base);
  for (const x of [-0.75, 0.75]) root.add(at(box(0.18, 1.14, 1.45, bandM, 0.04, 0.02), x, 0.56, 0));
  root.add(at(box(2.24, 0.14, 1.44, bandM, 0.04, 0.02), 0, 1.06, 0));
  const inner = at(box(2.0, 0.1, 1.2, glow(0xffd27a, 2.5), 0.02, 0), 0, 1.08, 0);
  root.add(inner);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 1.12, -0.7);
  root.add(lidPivot);
  const lid = new THREE.Group();
  lid.position.set(0, 0, 0.7);
  lidPivot.add(lid);
  const half = (r, len, m) => {
    const g = new THREE.CylinderGeometry(r, r, len, 24, 1, false, -Math.PI / 2, Math.PI);
    g.rotateZ(Math.PI / 2);
    g.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(g, m);
    mesh.castShadow = true;
    mesh.scale.set(1, 0.55, 1);
    return mesh;
  };
  lid.add(half(0.7, 2.2, bodyM));
  for (const x of [-0.75, 0.75]) lid.add(at(half(0.73, 0.18, bandM), x, 0, 0));
  // Halbzylinder-Optik: untere Hälfte verdeckt der Korpus.
  const lock = at(box(0.36, 0.42, 0.16, bandM, 0.05, 0.02), 0, -0.05, 0.72);
  lock.add(at(sphere(0.09, glow(colors.gem, 3), 0.0), 0, 0.02, 0.09));
  lid.add(lock);

  // Lichtstrahlen
  const rays = new THREE.Group();
  rays.position.set(0, 1.1, 0);
  const rayMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe6a0).multiplyScalar(2), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  for (let i = 0; i < 9; i++) {
    const r = new THREE.Mesh(new THREE.ConeGeometry(0.35, 6, 4, 1, true), rayMat);
    r.position.y = 3;
    const holder = new THREE.Group();
    holder.rotation.z = (i - 4) * 0.22;
    holder.rotation.y = i * 0.7;
    holder.add(r);
    rays.add(holder);
  }
  root.add(rays);

  return { root, lidPivot, rays, rayMat, inner };
}
