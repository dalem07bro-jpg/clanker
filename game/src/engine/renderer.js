import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { clock } from './tween.js';

// Ein Renderer für das ganze Spiel. Szenen (Stage) werden umgeschaltet.
export const R = {
  renderer: null,
  canvas: null,
  stage: null,
  composer: null,
  bloomPass: null,
  renderPass: null,
  envMap: null,
  quality: 'high',
  width: 1,
  height: 1,
  fps: 60,
  onFrame: new Set(),
};

export function initRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  R.renderer = renderer;
  R.canvas = canvas;

  const pmrem = new THREE.PMREMGenerator(renderer);
  R.envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  try {
    R.quality = localStorage.getItem('clanker-quality') || defaultQuality();
  } catch { R.quality = defaultQuality(); }

  window.addEventListener('resize', resize);
  resize();

  let last = performance.now();
  let fpsAcc = 0, fpsN = 0;
  const frame = now => {
    const dtReal = Math.min(0.05, (now - last) / 1000);
    last = now;
    fpsAcc += dtReal; fpsN++;
    if (fpsAcc > 1) { R.fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; }
    const dt = clock.tick(dtReal);
    for (const f of R.onFrame) f(dt, dtReal);
    if (R.stage) {
      R.stage.update?.(dt, dtReal);
      render();
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function defaultQuality() {
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && window.innerWidth < 1100);
  return mobile ? 'medium' : 'high';
}

export function setQuality(q) {
  R.quality = q;
  try { localStorage.setItem('clanker-quality', q); } catch {}
  resize();
}

function pixelRatio() {
  const dpr = window.devicePixelRatio || 1;
  if (R.quality === 'low') return Math.min(dpr, 1);
  if (R.quality === 'medium') return Math.min(dpr, 1.5);
  return Math.min(dpr, 2);
}

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  R.width = w; R.height = h;
  R.renderer.setPixelRatio(pixelRatio());
  R.renderer.setSize(w, h, false);
  R.renderer.shadowMap.enabled = R.quality !== 'low';
  if (R.composer) {
    R.composer.setPixelRatio(pixelRatio());
    R.composer.setSize(w, h);
  }
  R.stage?.resize?.(w, h);
}

function ensureComposer(stage) {
  if (!R.composer) {
    R.composer = new EffectComposer(R.renderer);
    R.renderPass = new RenderPass(stage.scene, stage.camera);
    R.bloomPass = new UnrealBloomPass(new THREE.Vector2(R.width / 2, R.height / 2), 0.6, 0.45, 1.2);
    R.composer.addPass(R.renderPass);
    R.composer.addPass(R.bloomPass);
    R.composer.addPass(new OutputPass());
    R.composer.setPixelRatio(pixelRatio());
    R.composer.setSize(R.width, R.height);
  }
  R.renderPass.scene = stage.scene;
  R.renderPass.camera = stage.camera;
}

function render() {
  const s = R.stage;
  if (R.quality === 'high' || R.quality === 'medium') {
    ensureComposer(s);
    R.bloomPass.strength = s.bloom ?? 0.5;
    R.composer.render();
  } else {
    R.renderer.render(s.scene, s.camera);
  }
}

export function setStage(stage) {
  if (R.stage === stage) return;
  R.stage?.onExit?.();
  R.stage = stage;
  stage.resize?.(R.width, R.height);
  stage.onEnter?.();
}

// Rechnet einen 3D-Punkt in Bildschirmkoordinaten (CSS-Pixel) um.
const _v = new THREE.Vector3();
export function toScreen(pos, camera = R.stage?.camera) {
  _v.copy(pos).project(camera);
  return {
    x: (_v.x * 0.5 + 0.5) * R.width,
    y: (-_v.y * 0.5 + 0.5) * R.height,
    visible: _v.z < 1,
  };
}

const textureCache = new Map();
export function loadTexture(url) {
  if (textureCache.has(url)) return textureCache.get(url);
  const tex = new THREE.TextureLoader().load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(url, tex);
  return tex;
}
