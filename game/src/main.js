import './styles.css';
import { initRenderer, setQuality } from './engine/renderer.js';
import { initAudio } from './engine/audio.js';
import { load } from './game/state.js';
import { makePortraits } from './models/portraits.js';
import { HERO_ORDER } from './data/heroes.js';
import { ENEMIES } from './data/enemies.js';
import * as screens from './ui/screens.js';
import { LEVELS } from './data/levels.js';
import * as G from './game/state.js';
import { clock } from './engine/tween.js';
import * as fx from './engine/fx.js';
const { showTitle } = screens;
if (import.meta.env.DEV) window.__dev = { screens, LEVELS, G, clock, fx, setQuality };

// Einstiegspunkt.
const S = load();
initRenderer(document.getElementById('game'));
initAudio(S.settings);
makePortraits(HERO_ORDER, Object.keys(ENEMIES));

// Bilder vorladen, dann starten.
const imgs = ['meadow', 'forest', 'fortress', 'arena', 'village', 'worldmap'];
Promise.all(imgs.map(n => new Promise(res => { const i = new Image(); i.onload = i.onerror = res; i.src = `img/${n}.jpg`; }))).then(() => {
  document.getElementById('loading').classList.add('hide');
  setTimeout(() => document.getElementById('loading').remove(), 500);
  showTitle();
});

// iOS: Doppeltipp-Zoom und Kontextmenü verhindern.
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('contextmenu', e => e.preventDefault());
