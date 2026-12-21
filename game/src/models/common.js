import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Gemeinsame Bausteine für prozedurale Modelle: Materialien, Umriss (Inverted Hull),
// Grundformen.

const matCache = new Map();

export function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (matCache.has(key) && !opts.unique) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
    color,
    roughness: opts.rough ?? 0.45,
    metalness: opts.metal ?? 0.25,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.ei ?? 1,
    flatShading: !!opts.flat,
    transparent: !!opts.transparent,
    opacity: opts.opacity ?? 1,
  });
  if (!opts.unique) matCache.set(key, m);
  return m;
}

// Leuchtendes Material (Augen, Kerne). Werte > 1 erzeugen Bloom.
export function glow(color, intensity = 2.2) {
  return new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), toneMapped: false });
}

const outlineMats = new Map();
function outlineMat(thick) {
  if (outlineMats.has(thick)) return outlineMats.get(thick);
  const m = new THREE.MeshBasicMaterial({ color: 0x1b1426, side: THREE.BackSide });
  m.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>\n transformed += normalize(normal) * ${thick.toFixed(4)};`
    );
  };
  m.customProgramCacheKey = () => 'outline' + thick;
  outlineMats.set(thick, m);
  return m;
}

export const settings = { outlines: true };

// Fügt einen dunklen Umriss hinzu (Comic-Look).
export function outline(mesh, thick = 0.035) {
  if (!settings.outlines) return mesh;
  const o = new THREE.Mesh(mesh.geometry, outlineMat(thick));
  o.userData.isOutline = true;
  o.raycast = () => {};
  mesh.add(o);
  return mesh;
}

const geoCache = new Map();
function cached(key, make) {
  if (!geoCache.has(key)) geoCache.set(key, make());
  return geoCache.get(key);
}

export function box(w, h, d, material, r = 0.08, ol = 0.03) {
  const g = cached(`rb${w}|${h}|${d}|${r}`, () => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)));
  const m = new THREE.Mesh(g, material);
  m.castShadow = true;
  if (ol) outline(m, ol);
  return m;
}

export function sphere(r, material, ol = 0.03, seg = 20) {
  const g = cached(`sp${r}|${seg}`, () => new THREE.SphereGeometry(r, seg, Math.round(seg * 0.75)));
  const m = new THREE.Mesh(g, material);
  m.castShadow = true;
  if (ol) outline(m, ol);
  return m;
}

export function cyl(rt, rb, h, material, ol = 0.025, seg = 18) {
  const g = cached(`cy${rt}|${rb}|${h}|${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg));
  const m = new THREE.Mesh(g, material);
  m.castShadow = true;
  if (ol) outline(m, ol);
  return m;
}

export function cone(r, h, material, ol = 0.025, seg = 18) {
  const g = cached(`co${r}|${h}|${seg}`, () => new THREE.ConeGeometry(r, h, seg));
  const m = new THREE.Mesh(g, material);
  m.castShadow = true;
  if (ol) outline(m, ol);
  return m;
}

export function torus(r, t, material, arc = Math.PI * 2, ol = 0.02) {
  const g = cached(`to${r}|${t}|${arc}`, () => new THREE.TorusGeometry(r, t, 10, 24, arc));
  const m = new THREE.Mesh(g, material);
  m.castShadow = true;
  if (ol) outline(m, ol);
  return m;
}

export function capsule(r, len, material, ol = 0.025) {
  const g = cached(`ca${r}|${len}`, () => new THREE.CapsuleGeometry(r, len, 6, 14));
  const m = new THREE.Mesh(g, material);
  m.castShadow = true;
  if (ol) outline(m, ol);
  return m;
}

export function group(...children) {
  const g = new THREE.Group();
  for (const c of children) g.add(c);
  return g;
}

export function at(obj, x = 0, y = 0, z = 0) {
  obj.position.set(x, y, z);
  return obj;
}

export function rot(obj, x = 0, y = 0, z = 0) {
  obj.rotation.set(x, y, z);
  return obj;
}

export function scl(obj, x = 1, y = x, z = x) {
  obj.scale.set(x, y, z);
  return obj;
}

// Weicher runder Schatten unter Figuren.
let shadowTex;
export function blobShadow(radius = 0.8) {
  if (!shadowTex) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    grd.addColorStop(0, 'rgba(0,0,0,0.55)');
    grd.addColorStop(0.6, 'rgba(0,0,0,0.25)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    shadowTex = new THREE.CanvasTexture(c);
  }
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 2, radius * 2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.01;
  m.renderOrder = -1;
  return m;
}

// Sammelt alle Standard-Materialien eines Modells für Treffer-Blitze.
export function collectFlashables(root) {
  const list = [];
  root.traverse(o => {
    if (o.isMesh && !o.userData.isOutline && o.material?.isMeshStandardMaterial) list.push(o);
  });
  // Eigene Materialkopien, damit Blitze nur diese Figur betreffen.
  const clones = new Map();
  for (const m of list) {
    if (!clones.has(m.material)) {
      const c = m.material.clone();
      clones.set(m.material, c);
    }
    m.material = clones.get(m.material);
  }
  return [...clones.values()];
}
