import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildRobot } from './robots.js';
import { buildSheep } from './sheep.js';

// Rendert Porträts der 3D-Modelle einmalig in Bilder (für Karten und Listen).

const cache = new Map();

export function makePortraits(heroIds, sheepIds = []) {
  const size = 192;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  } catch { return; }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.setSize(size, size, false);
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new THREE.PerspectiveCamera(28, 1, 0.1, 50);

  const shoot = (key, rig, yaw, frameH, look) => {
    const scene = new THREE.Scene();
    scene.environment = env;
    scene.environmentIntensity = 0.5;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x554466, 1.3));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(-3, 5, 6);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0xbfe6ff, 1.6);
    rim.position.set(3, 3, -4);
    scene.add(rim);
    rig.root.rotation.y = yaw;
    scene.add(rig.root);
    // Rahmen von oben messen, damit kein Kopf abgeschnitten wird.
    const top = new THREE.Box3().setFromObject(rig.root).max.y;
    const lookY = top + frameH * look;
    const dist = (frameH / 2) / Math.tan(THREE.MathUtils.degToRad(14));
    cam.position.set(0, lookY, dist);
    cam.lookAt(0, lookY, 0);
    renderer.setClearColor(0x000000, 0);
    renderer.render(scene, cam);
    cache.set(key, canvas.toDataURL('image/png'));
  };

  for (const id of heroIds) {
    const rig = buildRobot(id);
    shoot(id, rig, 0.45, rig.height * 0.85, -0.47);
  }
  for (const id of sheepIds) {
    const rig = buildSheep(id);
    shoot('sheep:' + id, rig, -0.6, rig.height * 1.15, -0.49);
  }
  pm.dispose();
  renderer.dispose();
  renderer.forceContextLoss?.();
}

export function portrait(key) {
  return cache.get(key) || '';
}
