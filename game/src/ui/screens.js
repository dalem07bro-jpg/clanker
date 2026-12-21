import * as THREE from 'three';
import { R, setStage, toScreen, setQuality } from '../engine/renderer.js';
import { tween, animate, wait, waitReal, Ease, clock, rand } from '../engine/tween.js';
import * as fx from '../engine/fx.js';
import { sfx, playMusic, setSound, setMusic } from '../engine/audio.js';
import { Stage } from '../game/stage.js';
import { Actor } from '../game/actor.js';
import { Battle } from '../game/battle.js';
import { Hud } from './hud.js';
import { buildRobot } from '../models/robots.js';
import { buildSheep } from '../models/sheep.js';
import { buildChest } from '../models/chest.js';
import { portrait } from '../models/portraits.js';
import { HEROES, HERO_ORDER, heroStats, xpForLevel } from '../data/heroes.js';
import { ENEMIES } from '../data/enemies.js';
import { LEVELS, CHAPTERS } from '../data/levels.js';
import { RARITIES, CHESTS, upgradeCost, MAX_ITEM_LEVEL, itemName } from '../data/items.js';
import * as G from '../game/state.js';
import { LEAGUES, leagueOf, opponents, myUnits, duelUnits } from '../game/arena.js';
import { BOOST_RARITY, TOWER_BGS, rollBoosts, towerWave, towerRewards } from '../game/tower.js';
import { ic } from './icons.js';
import { el, esc, fmt, countUp, modal, sleep } from './dom.js';

const S = () => G.S;
const UI = () => document.getElementById('ui');

function clearUI() {
  UI().innerHTML = '';
}

// ---------------------------------------------------------------- Menü-Bühne

let menuStage = null;
function menu() {
  if (!menuStage) menuStage = new Stage('village');
  return menuStage;
}

function lineup(stage, ids, { xs = null, yaw = 0.35, z = 0 } = {}) {
  stage.clearActors();
  const list = ids.map((id, i) => {
    const rig = id.startsWith('sheep:') ? buildSheep(id.slice(6)) : buildRobot(id);
    const a = new Actor(rig, 'left', stage.scene);
    const y = Array.isArray(yaw) ? yaw[i] : yaw;
    a.baseYaw = y;
    rig.root.rotation.y = y;
    const x = xs ? xs[i] : (i - (ids.length - 1) / 2) * 2.3;
    a.placeAt(x, Array.isArray(z) ? z[i] : z);
    stage.actors.push(a);
    a.id = id;
    return a;
  });
  return list;
}

// Tippen auf Figuren in Menüs.
function actorAt(stage, x, y) {
  let best = null;
  for (const a of stage.actors) {
    if (!a.group.visible) continue;
    const foot = toScreen(a.point(0).setY(0));
    const head = toScreen(a.point(1).setY(a.rig.height));
    const h = foot.y - head.y, w = h * 0.7;
    if (Math.abs(x - foot.x) < w / 2 && y > head.y && y < foot.y) best = a;
  }
  return best;
}

const HELLO = {
  borin: ['Bereit.', 'Ich stehe vorne.', 'Hmm.', 'Für Schrottstadt.'],
  flint: ['Los geht\'s!', 'Wer will Ärger?', 'Ich bin bereit! Immer!', 'Zu langsam!'],
  lyra: ['Alle Systeme grün.', 'Pass auf dich auf.', 'Ich flick dich schon.', 'Hallo du!'],
  kipp: ['Willst du was explodieren sehen?', 'Ich hab eine Idee!', 'Ups.', 'Bomben? Bomben!'],
  vex: ['...', 'Ziel erfasst.', 'Ich sehe alles.', 'Langweilig.'],
};

function wireTaps(stage, root) {
  const handler = e => {
    if (e.target !== root && !e.target.classList.contains('tap-layer')) return;
    const a = actorAt(stage, e.clientX, e.clientY);
    if (!a || a.busyTap) return;
    a.busyTap = true;
    sfx(a.rig.kind === 'sheep' ? 'baa' : 'jump');
    const lines = HELLO[a.id];
    if (lines) {
      const b = el('div', 'speech from-left', esc(lines[Math.floor(Math.random() * lines.length)]));
      root.appendChild(b);
      const p = toScreen(a.point(1).setY(a.rig.height + 0.7));
      b.style.transform = `translate(${p.x}px, ${p.y}px) translate(-30%, -100%)`;
      setTimeout(() => b.remove(), 1600);
    }
    a.raiseBoth(0.12);
    a.jump(1.2, 0.5).then(() => { a.lower('R'); a.lower('L'); a.busyTap = false; });
    fx.sparks(a.point(0.2), 0xffe14a, 10, 3);
  };
  root.addEventListener('pointerdown', handler);
}

// ---------------------------------------------------------------- Ressourcenleiste

function topbar({ back = null, title = '', trophies = false } = {}) {
  const bar = el('div', 'topbar');
  if (back) {
    const b = el('button', 'btn small gray back-btn', '◀ Zurück');
    b.onclick = () => { sfx('click'); back(); };
    bar.appendChild(b);
  } else {
    bar.appendChild(el('div', 'player-chip', `<span class="av">${ic('robot')}</span>${esc(S().name)}`));
  }
  if (title) bar.appendChild(el('h2', 'outline-text', esc(title))).style.fontSize = '26px';
  bar.appendChild(el('div', 'spacer'));
  if (trophies) bar.appendChild(el('div', 'res trophy', `<span class="ic">${ic('trophy')}</span><span class="v-t">${fmt(S().arena.trophies)}</span>`));
  const coins = el('div', 'res coins', `<span class="ic">${ic('coin')}</span><span class="v-c">${fmt(S().coins)}</span>`);
  const gems = el('div', 'res gems', `<span class="ic">${ic('gem')}</span><span class="v-g">${fmt(S().gems)}</span>`);
  bar.append(coins, gems);
  let lc = S().coins, lg = S().gems;
  const off = G.onChange(() => {
    if (!bar.isConnected) return off();
    if (S().coins !== lc) { countUp(coins.querySelector('.v-c'), lc, S().coins, 600); coins.classList.remove('bump'); void coins.offsetWidth; coins.classList.add('bump'); lc = S().coins; }
    if (S().gems !== lg) { countUp(gems.querySelector('.v-g'), lg, S().gems, 600); gems.classList.remove('bump'); void gems.offsetWidth; gems.classList.add('bump'); lg = S().gems; }
    const t = bar.querySelector('.v-t'); if (t) t.textContent = fmt(S().arena.trophies);
  });
  return bar;
}

function starsHtml(n, total = 3) {
  return `<span class="stars">${Array.from({ length: total }, (_, i) => `<span class="${i < n ? 'on' : 'off'}">★</span>`).join('')}</span>`;
}

// ---------------------------------------------------------------- Titel

export function showTitle() {
  clearUI();
  const st = menu();
  st.setBackground('meadow');
  setStage(st);
  playMusic('menu');
  const ids = ['kipp', 'lyra', 'borin', 'flint', 'vex'];
  const actors = lineup(st, ids, { xs: [-4.6, -2.4, 0, 2.4, 4.6], yaw: [0.5, 0.3, 0, -0.3, -0.5], z: [-0.6, 0.1, 0.6, 0.1, -0.6] });
  actors.forEach((a, i) => { a.group.position.y = 8; tween(a.group.position, { y: 0 }, 0.5 + i * 0.08, Ease.outBounce).then(() => fx.dustRing(a.group.position, 10, 2)); });
  const root = el('div', 'title-screen tap-layer');
  root.innerHTML = `
    <div style="text-align:center">
      <div class="logo">${'CLANKER'.split('').map(c => `<span>${c}</span>`).join('')}</div>
      <div class="tagline outline-text">Fünf Roboter. Eine Armee wütender Schafe.</div>
    </div>
    <div class="tap-start outline-text">Tippe zum Starten</div>`;
  UI().appendChild(root);
  wireTaps(st, root);
  const go = () => {
    root.removeEventListener('click', go);
    sfx('select');
    showHub();
  };
  setTimeout(() => root.addEventListener('click', go), 600);
}

// ---------------------------------------------------------------- Hub

export function showHub() {
  clearUI();
  const st = menu();
  st.setBackground('village');
  setStage(st);
  playMusic('menu');
  const team = S().team.slice(0, 3);
  const xs = (window.innerHeight > window.innerWidth ? [-2.1, 0, 2.1] : [-4.4, -2.3, -0.2]).slice(0, team.length);
  const actors = lineup(st, team, { xs, yaw: [0.55, 0.35, 0.2], z: [0.3, -0.4, 0.4] });
  actors.forEach((a, i) => a.celebrate(0.3 + i * 0.15));

  const root = el('div', 'hub tap-layer');
  root.appendChild(topbar());
  const next = Math.min(S().unlocked, LEVELS.length - 1);
  const lv = LEVELS[next];
  const lg = LEAGUES[leagueOf(S().arena.trophies)];
  const actions = el('div', 'hub-actions');
  actions.innerHTML = `
    <button class="mode-card story"><h2>STORY</h2><p>Kapitel ${lv.chapter}: ${esc(CHAPTERS[lv.chapter - 1].name)}<br>Level ${lv.id} · ${G.totalStars()}/${LEVELS.length * 3} ★</p><span class="mc-ic">${ic('map')}</span></button>
    <button class="mode-card tower"><h2>SCHAFSTURM</h2><p>Endlose Wellen<br>${S().tower.best ? `Rekord: Welle ${S().tower.best}` : 'Wie weit kommst du?'}</p><span class="mc-ic">${ic('storm')}</span></button>
    <button class="mode-card arena"><h2>ARENA</h2><p>PvP · ${ic(lg.icon)} ${esc(lg.name)}<br>${ic('trophy')} ${fmt(S().arena.trophies)}</p><span class="mc-ic">${ic('swords')}</span></button>`;
  actions.querySelector('.story').onclick = () => { sfx('select'); showMap(); };
  actions.querySelector('.arena').onclick = () => {
    sfx('select');
    if (S().unlocked < 3) { toastMsg('Die Arena öffnet nach Level 1-3!'); return; }
    showArena();
  };
  actions.querySelector('.tower').onclick = () => {
    sfx('select');
    if (S().unlocked < 2) { toastMsg('Der Schafsturm öffnet nach Level 1-2!'); return; }
    showTeamSelect({ tower: true });
  };
  if (S().unlocked < 2) actions.querySelector('.tower').insertAdjacentHTML('beforeend', '<span class="badge">ab 1-2</span>');
  if (S().unlocked < 3) actions.querySelector('.arena').insertAdjacentHTML('beforeend', '<span class="badge">ab 1-3</span>');
  root.appendChild(actions);

  root.appendChild(el('div', 'hub-team', `Team-Stärke: <b style="color:var(--gold)">${fmt(G.teamPower())}</b>`));

  const nav = el('div', 'bottom-nav');
  const chestsOwned = Object.values(S().chests).reduce((a, b) => a + b, 0);
  nav.innerHTML = `
    <button class="nav-btn" data-n="heroes">${ic('robot')}<span>Helden</span></button>
    <button class="nav-btn" data-n="chests">${ic('chest')}<span>Kisten</span>${chestsOwned ? `<i class="dot">${chestsOwned}</i>` : ''}</button>
    <button class="nav-btn" data-n="missions">${ic('list')}<span>Missionen</span>${G.missionsOpen() ? `<i class="dot">${G.missionsOpen()}</i>` : ''}</button>
    <button class="nav-btn" data-n="daily">${ic('calendar')}<span>Bonus</span>${G.dailyAvailable() ? '<i class="dot">!</i>' : ''}</button>
    <button class="nav-btn" data-n="settings">${ic('gear')}<span>Optionen</span></button>`;
  nav.onclick = e => {
    const b = e.target.closest('.nav-btn');
    if (!b) return;
    sfx('click');
    ({ heroes: () => showHeroes(), chests: () => showChests(), missions: () => showMissions(), daily: () => showDaily(), settings: () => showSettings() })[b.dataset.n]();
  };
  root.appendChild(nav);
  if (window.innerHeight > window.innerWidth) root.appendChild(el('div', 'rotate-hint', ic('phone') + ' Quer halten für die beste Ansicht'));
  UI().appendChild(root);
  wireTaps(st, root);
  if (G.dailyAvailable() && !S().seen.dailyAuto) { S().seen.dailyAuto = G.todayKey(); }
  if (G.dailyAvailable() && S().seen.dailyShown !== G.todayKey()) { S().seen.dailyShown = G.todayKey(); G.save(); setTimeout(showDaily, 700); }
}

function toastMsg(text) {
  const t = el('div', 'hud-toast show', esc(text));
  t.style.position = 'fixed';
  UI().appendChild(t);
  setTimeout(() => t.remove(), 2100);
}

// ---------------------------------------------------------------- Karte

export function showMap() {
  clearUI();
  const st = menu();
  setStage(st);
  const root = el('div', 'map-screen');
  const inner = el('div', 'map-inner');
  inner.innerHTML = `<img src="img/worldmap.jpg" alt="">`;
  // Pfad
  const pts = LEVELS.map(l => l.pos);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1] * (768 / 1376) * (1376 / 768)).join(' ');
  inner.insertAdjacentHTML('beforeend', `<svg class="map-path" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ')}"/></svg>`);
  for (const c of CHAPTERS) {
    const first = LEVELS.find(l => l.chapter === c.id);
    const tag = el('div', 'chapter-tag', `${c.id}. ${esc(c.name)}`);
    const pos = [[20, 84], [62, 76], [88, 88]][c.id - 1];
    tag.style.left = pos[0] + '%'; tag.style.top = pos[1] + '%';
    tag.style.color = c.color;
    inner.appendChild(tag);
  }
  LEVELS.forEach((l, i) => {
    const locked = i > S().unlocked;
    const n = el('button', `node ${l.boss ? 'boss' : ''} ${locked ? 'locked' : ''} ${i === S().unlocked ? 'current' : ''}`);
    n.style.left = l.pos[0] + '%';
    n.style.top = l.pos[1] + '%';
    n.innerHTML = `${locked ? ic('lock') : l.boss ? ic('ram') : (i % 8) + 1}${!locked ? `<span class="stars">${starsHtml(G.levelStars(i))}</span>` : ''}`;
    n.onclick = () => {
      if (locked) { sfx('error'); toastMsg('Schließe zuerst die vorherigen Level ab!'); return; }
      sfx('select');
      levelPopup(l);
    };
    inner.appendChild(n);
  });
  root.appendChild(inner);
  UI().appendChild(root);
  const bar = topbar({ back: showHub });
  bar.classList.add('map-ui');
  UI().appendChild(bar);
  // Zum aktuellen Level scrollen
  requestAnimationFrame(() => {
    const cur = LEVELS[S().unlocked];
    root.scrollLeft = Math.max(0, inner.clientWidth * cur.pos[0] / 100 - root.clientWidth / 2);
  });
  // Erstes Mal: Prolog
  if (!S().seen.prolog) {
    S().seen.prolog = 1;
    G.save();
    const m = modal(`<h2>Schrottstadt in Gefahr!</h2><p class="sub" style="color:#dcd6c6;font-size:17px;line-height:1.4">Die Schafe aus dem Finsterwald haben den <b style="color:var(--gold)">Funkenkern</b> gestohlen, der Schrottstadt mit Energie versorgt.<br><br>Borin und Flint ziehen los, um ihn zurückzuholen. Quer durch die Wollwiesen, den Finsterwald und bis hinauf zur Schafsburg von <b style="color:#ff8a7a">Baron Bockwolle</b>.</p><div class="center"><button class="btn green">Auf geht's!</button></div>`, 'panel');
    m.box.querySelector('.btn').onclick = () => { sfx('select'); m.close(); };
  }
}

function levelPopup(l) {
  const types = [...new Set(l.waves.flat())];
  const m = modal(`
    <h2>${esc(l.id)} · ${esc(l.name)}</h2>
    <div class="sub">${esc(CHAPTERS[l.chapter - 1].name)} · Gegner-Stufe ${l.enemyLevel} · ${l.waves.length} ${l.waves.length > 1 ? 'Wellen' : 'Welle'}</div>
    <div class="center">${starsHtml(G.levelStars(l.index))}</div>
    <div class="enemy-row">${types.map(t => `<div class="enemy-chip ${ENEMIES[t].boss ? 'boss' : ''}"><img src="${portrait('sheep:' + t)}" width="56" height="56" alt=""><b>${esc(ENEMIES[t].name)}</b></div>`).join('')}</div>
    <div class="reward-row"><span class="reward">${ic('coin')} ${l.coins}</span><span class="reward">${ic('star')} ${l.xp} EP</span>${!G.levelStars(l.index) ? `<span class="reward">${ic('gem')} ${l.gems}</span>` : ''}${l.unlock && !S().heroes[l.unlock].unlocked ? `<span class="reward">${ic('robot')} ${HEROES[l.unlock].name}</span>` : ''}${l.boss && !G.levelStars(l.index) ? `<span class="reward">${ic('chest')} Goldkiste</span>` : ''}</div>
    <div class="center"><button class="btn green big">Los!</button></div>`, 'panel');
  m.box.querySelector('.btn').onclick = () => { sfx('select'); m.close(); showTeamSelect({ level: l }); };
}

// ---------------------------------------------------------------- Teamauswahl

export function showTeamSelect({ level = null, opponent = null, duel = null, tower = false }) {
  clearUI();
  const bg = level ? level.bg : tower ? TOWER_BGS[0] : 'arena';
  const st = new Stage(bg);
  setStage(st);
  const isDuel = !!duel;
  const pool = isDuel ? HERO_ORDER : G.unlockedHeroes();
  let team = isDuel ? (duel.p === 1 ? S().team.filter(id => pool.includes(id)).slice(0, 3) : HERO_ORDER.filter(h => !duel.p1.includes(h)).slice(0, 3)) : S().team.filter(id => pool.includes(id)).slice(0, 3);
  if (!team.length) team = pool.slice(0, 3);
  const duelLevel = isDuel ? Math.max(1, Math.round(G.unlockedHeroes().reduce((a, id) => a + S().heroes[id].level, 0) / G.unlockedHeroes().length)) : 0;

  // Vorschau: eigene Helden links, Gegner rechts.
  const preview = () => {
    st.clearActors();
    team.forEach((id, i) => {
      const a = new Actor(buildRobot(id), 'left', st.scene);
      a.placeAt(-2.2 - i * 2.0, i % 2 ? 0.9 : -1.15);
      st.actors.push(a);
    });
    let right = [];
    if (level) right = level.waves[0].map(t => buildSheep(t));
    else if (opponent) right = opponent.units.map(u => buildRobot(u.id));
    else if (tower) right = ['wolle', 'gold', 'bock'].map(t => buildSheep(t));
    right.forEach((rig, i) => {
      const a = new Actor(rig, 'right', st.scene);
      a.placeAt(2.4 + i * 1.95 * a.scale, i % 2 ? 0.9 : -1.15);
      st.actors.push(a);
    });
  };
  preview();

  const root = el('div', 'team-screen');
  const back = () => (level ? showMap() : tower ? showHub() : showArena());
  root.appendChild(topbar({ back }));
  const head = el('div', 'team-head');
  head.innerHTML = `<h2 class="outline-text">${isDuel ? `Spieler ${duel.p}: Wähle dein Team` : level ? esc(level.id + ' · ' + level.name) : tower ? 'Schafsturm' : 'Gegen ' + esc(opponent.name)}</h2><div class="outline-text" style="font-size:15px">${tower ? 'Nach jeder Welle wählst du eine Verstärkung. ' : ''}Wähle bis zu 3 Roboter${isDuel ? ` · alle auf Stufe ${duelLevel}` : ''}</div>`;
  root.appendChild(head);
  const foot = el('div', 'team-foot');
  root.appendChild(foot);
  const render = () => {
    const power = isDuel ? 0 : G.teamPower(team);
    foot.innerHTML = `
      ${!isDuel ? `<div class="power outline-text">Team-Stärke <b>${fmt(power)}</b>${opponent ? ` <span style="color:var(--muted)">vs ${fmt(opponent.power)}</span>` : ''}</div>` : ''}
      <div class="hero-cards">${pool.map(id => {
        const H = HEROES[id];
        const idx = team.indexOf(id);
        const lvl = isDuel ? duelLevel : S().heroes[id].level;
        return `<button class="hero-card ${idx >= 0 ? 'sel' : ''}" data-id="${id}" style="--hc:${H.color}"><span class="hl">${lvl}</span>${idx >= 0 ? `<span class="hnum">${idx + 1}</span>` : ''}<img class="portrait" src="${portrait(id)}" alt=""><div class="hn">${esc(H.name)}</div><div class="hr">${esc(H.role)}</div></button>`;
      }).join('')}</div>
      <div class="center"><button class="btn green big go" ${team.length ? '' : 'disabled'}>${isDuel && duel.p === 1 ? 'Weiter ▶' : 'KÄMPFEN!'}</button></div>`;
    foot.querySelectorAll('.hero-card').forEach(c => c.onclick = () => {
      const id = c.dataset.id;
      const i = team.indexOf(id);
      if (i >= 0) team.splice(i, 1);
      else if (team.length < 3) team.push(id);
      else { team.shift(); team.push(id); }
      sfx('click');
      if (!isDuel) { S().team = [...team]; G.save(); }
      preview();
      render();
    });
    foot.querySelector('.go').onclick = () => {
      if (!team.length) return;
      sfx('select');
      if (isDuel && duel.p === 1) return showTeamSelect({ duel: { p: 2, p1: [...team] } });
      if (isDuel) return startDuel(st, duel.p1, [...team], duelLevel);
      if (tower) return startTower(st, [...team]);
      if (level) return startStory(st, level, [...team]);
      return startArena(st, opponent, [...team]);
    };
  };
  render();
  UI().appendChild(root);
}

// ---------------------------------------------------------------- Kampf

function battleShell(st, battleOpts) {
  clearUI();
  st.clearActors();
  const hudRoot = el('div', '');
  hudRoot.id = 'hud';
  UI().appendChild(hudRoot);
  let battle;
  const hud = new Hud(hudRoot, {
    onPause: () => {
      clock.paused = true;
      const m = modal(`<h2>Pause</h2><div class="center" style="margin-top:14px;flex-direction:column;align-items:center"><button class="btn green resume">Weiterspielen</button><button class="btn red quit">Aufgeben</button></div>`, 'panel', () => { clock.paused = false; });
      m.box.querySelector('.resume').onclick = () => { sfx('click'); m.close(); };
      m.box.querySelector('.quit').onclick = () => { sfx('click'); m.close(); battle.flee(); };
    },
    speed: S().settings.speed,
    onSpeed: s => { fx.baseSpeed.v = s; clock.timeScale = s; S().settings.speed = s; G.save(); },
  });
  fx.baseSpeed.v = S().settings.speed; clock.timeScale = S().settings.speed;
  battle = new Battle({ stage: st, hud, ...battleOpts });
  if (import.meta.env.DEV) window.__battle = battle;
  return { battle, hud };
}

async function startStory(st, level, team) {
  // Ab und zu mischt sich ein Goldschaf unter die Gegner.
  const waves = level.waves.map(w => [...w]);
  if (level.index > 1 && Math.random() < 0.18) {
    const w = waves.find(x => !x.some(t => ENEMIES[t].boss));
    if (w) { if (w.length >= 3) w[w.length - 1] = 'gold'; else w.push('gold'); }
  }
  const { battle, hud } = battleShell(st, {
    mode: 'story', level,
    left: myUnits(team),
    waves,
    enemyLevel: level.enemyLevel,
  });
  const res = await battle.run();
  fx.baseSpeed.v = 1; clock.timeScale = 1;
  if (res.fled) { hud.destroy(); return showMap(); }
  S().stats.battles++;
  if (res.win) {
    S().stats.wins++;
    S().stats.sheep += res.kills;
    const first = !G.levelStars(level.index);
    if (first && level.after) await battle.story(level.after);
    G.finishLevel(level.index, res.stars);
    G.track('win');
    const coins = (first ? level.coins : Math.round(level.coins * 0.6)) + res.bonusCoins;
    const gems = first ? level.gems : 0;
    S().coins += coins;
    S().gems += gems;
    const xp = {};
    for (const id of team) xp[id] = { before: { ...S().heroes[id] }, ups: G.addHeroXp(id, level.xp) };
    const loot = [];
    if (first && level.boss) { S().chests.gold++; loot.push('gold'); }
    else if (Math.random() < 0.3) { S().chests.wood++; loot.push('wood'); }
    let unlocked = null;
    if (first && level.unlock && G.unlockHero(level.unlock)) unlocked = level.unlock;
    G.save();
    hud.destroy();
    await resultScreen({ win: true, stars: res.stars, maxCombo: res.maxCombo, coins, gems, xp, team, loot, unlocked, xpGain: level.xp,
      buttons: [
        ['Weiter', 'green', () => (level.index + 1 < LEVELS.length && !(unlocked) ? showMap() : showMap())],
        ['Nochmal', 'blue', () => showTeamSelect({ level })],
      ],
      extra: level.index === LEVELS.length - 1 && first ? '<p style="font-size:18px">Du hast die Story geschafft! Der Funkenkern ist zurück in Schrottstadt.<br>Jetzt wartet die Arena!</p>' : '',
    });
  } else {
    G.save();
    hud.destroy();
    await resultScreen({ win: false, tip: 'Tipp: Werte deine Roboter im Helden-Menü auf, öffne Kisten oder spiele frühere Level für EP.', buttons: [['Nochmal', 'green', () => showTeamSelect({ level })], ['Zur Karte', 'gray', showMap]] });
  }
}

async function startArena(st, opp, team) {
  const { battle, hud } = battleShell(st, { mode: 'arena', left: myUnits(team), right: opp.units });
  const res = await battle.run();
  fx.baseSpeed.v = 1; clock.timeScale = 1;
  const A = S().arena;
  if (res.fled) res.win = false;
  const before = A.trophies;
  const leagueBefore = leagueOf(before);
  let delta, coins = 0;
  if (res.win) {
    delta = opp.win + Math.min(10, A.streak * 2);
    A.wins++; A.streak++;
    G.track('win'); G.track('arena');
    coins = 60 + leagueOf(A.trophies) * 25;
    S().coins += coins;
    if (Math.random() < 0.25) { S().chests.wood++; }
  } else {
    delta = -opp.lose;
    A.losses++; A.streak = 0;
  }
  A.trophies = Math.max(0, A.trophies + delta);
  A.best = Math.max(A.best, A.trophies);
  A.seed = (A.seed ?? 1) + 1;
  // Liga-Belohnungen
  const leagueAfter = leagueOf(A.trophies);
  let leagueUp = null;
  if (leagueAfter > leagueBefore && !A.claimed.includes(leagueAfter)) {
    A.claimed.push(leagueAfter);
    const r = LEAGUES[leagueAfter].reward;
    S().coins += r.coins || 0;
    S().gems += r.gems || 0;
    if (r.chest) S().chests[r.chest]++;
    leagueUp = leagueAfter;
  }
  const xp = {};
  if (res.win) for (const id of team) xp[id] = { before: { ...S().heroes[id] }, ups: G.addHeroXp(id, 30 + leagueAfter * 10) };
  G.save();
  hud.destroy();
  await resultScreen({
    win: res.win, stars: res.win ? res.stars : 0, maxCombo: res.maxCombo, coins, xp, team, xpGain: 30 + leagueAfter * 10,
    trophies: { before, delta },
    extra: leagueUp != null ? `<p style="font-size:20px">Aufstieg! ${ic(LEAGUES[leagueUp].icon)} <b style="color:${LEAGUES[leagueUp].color}">${LEAGUES[leagueUp].name}</b><br>Belohnung: ${LEAGUES[leagueUp].reward.coins} ${ic('coin')} · ${LEAGUES[leagueUp].reward.gems} ${ic('gem')}${LEAGUES[leagueUp].reward.chest ? ' · ' + ic('chest') + ' ' + CHESTS[LEAGUES[leagueUp].reward.chest].name : ''}</p>` : '',
    buttons: [['Weiter', 'green', showArena]],
  });
}

// ---------------------------------------------------------------- Schafsturm

async function startTower(st, team) {
  // Startet etwas unter der eigenen Stufe und wird dann schnell schwerer.
  const avg = team.reduce((a, id) => a + S().heroes[id].level, 0) / team.length;
  const base = Math.max(1, avg * 0.85) - (3 - team.length);
  const { battle, hud } = battleShell(st, {
    mode: 'tower',
    left: myUnits(team),
    waveFn: i => towerWave(i + 1, base),
    onWave: async (n, b) => {
      G.track('tower', n);
      G.save();
      await pickBoost(b, n);
      // Alle fünf Wellen wechselt die Umgebung.
      if (n % 5 === 0 && !b.fled) {
        fx.screenFlash('#fff', 500, 1);
        st.setBackground(TOWER_BGS[(n / 5) % TOWER_BGS.length]);
      }
    },
  });
  const res = await battle.run();
  fx.baseSpeed.v = 1; clock.timeScale = 1;
  const T = S().tower;
  const before = T.best;
  const rw = towerRewards(res.waves, before, battle.mods.coin || 0);
  const coins = rw.coins + res.bonusCoins;
  T.runs++;
  T.best = Math.max(T.best, res.waves);
  S().stats.battles++;
  S().stats.sheep += res.kills;
  S().coins += coins;
  S().gems += rw.gems;
  if (rw.chest) S().chests[rw.chest]++;
  const xp = {};
  if (rw.xp) for (const id of team) xp[id] = { before: { ...S().heroes[id] }, ups: G.addHeroXp(id, rw.xp) };
  G.save();
  hud.destroy();
  const record = res.waves > before;
  const picked = Object.entries(battle.boosts);
  await resultScreen({
    win: res.waves > 0, title: record ? 'NEUER REKORD!' : `${res.waves} ${res.waves === 1 ? 'Welle' : 'Wellen'}`, maxCombo: res.maxCombo,
    coins, gems: rw.gems, xp, team, xpGain: rw.xp, loot: rw.chest ? [rw.chest] : [],
    extra: `<p style="font-size:18px;margin:6px 0">${record ? `${res.waves} ${res.waves === 1 ? 'Welle' : 'Wellen'} geschafft` : `Dein Rekord: Welle ${T.best}`} · ${(n => `${n} ${n === 1 ? 'Verstärkung' : 'Verstärkungen'}`)(picked.reduce((a, [, n]) => a + n, 0))} · ${res.kills} Schafe</p>`,
    buttons: [['Nochmal', 'green', () => showTeamSelect({ tower: true })], ['Zurück', 'gray', showHub]],
  });
}

// Drei Karten zur Wahl. Der Kampf wartet so lange.
function pickBoost(battle, wave) {
  const list = rollBoosts(battle);
  return new Promise(resolve => {
    const ov = el('div', 'boost-pick');
    ov.innerHTML = `<h2 class="outline-text">Welle ${wave} geschafft!</h2><div class="outline-text">Wähle eine Verstärkung</div>
      <div class="boost-cards">${list.map((b, i) => {
        const R_ = BOOST_RARITY[b.r];
        const have = battle.boosts[b.id] || 0;
        return `<button class="boost-card r${b.r}" data-i="${i}" style="--rc:${R_.color};animation-delay:${i * 0.09}s"><small>${R_.name}</small><span class="bi">${ic(b.icon)}</span><b>${esc(b.name)}</b><p>${esc(b.desc)}</p>${have ? `<i>Stufe ${have + 1}</i>` : ''}</button>`;
      }).join('')}</div>
      <button class="btn small gray bank">Aufhören und Belohnung mitnehmen</button>`;
    UI().appendChild(ov);
    const done = () => { ov.classList.add('bye'); setTimeout(() => ov.remove(), 220); resolve(); };
    let used = false;
    // Kurze Sperre, damit Kampf-Tipper nicht aus Versehen eine Karte wählen.
    const ready = performance.now() + 450;
    ov.querySelectorAll('.boost-card').forEach(c => c.onclick = async () => {
      if (used || performance.now() < ready) return;
      used = true;
      const b = list[+c.dataset.i];
      battle.boosts[b.id] = (battle.boosts[b.id] || 0) + 1;
      c.classList.add('picked');
      sfx(b.r === 2 ? 'legendary' : 'buff');
      await sleep(320);
      done();
      b.apply(battle);
      for (const u of battle.side('left')) fx.magicBurst(u.actor.point(0.5), BOOST_RARITY[b.r].color, 12);
    });
    ov.querySelector('.bank').onclick = () => {
      if (used || performance.now() < ready) return;
      used = true;
      sfx('coin');
      battle.flee();
      done();
    };
  });
}

async function startDuel(st, p1, p2, level) {
  const { battle, hud } = battleShell(st, { mode: 'duel', left: duelUnits(p1, level), right: duelUnits(p2, level), controllers: { left: 'human', right: 'human' } });
  const res = await battle.run();
  fx.baseSpeed.v = 1; clock.timeScale = 1;
  hud.destroy();
  if (res.fled) return showArena();
  await resultScreen({ win: true, title: res.win ? 'Spieler 1 gewinnt!' : 'Spieler 2 gewinnt!', stars: 0, team: [], buttons: [['Revanche', 'green', () => showTeamSelect({ duel: { p: 1 } })], ['Zurück', 'gray', showArena]] });
}

function resultScreen({ win, stars = 0, coins = 0, gems = 0, xp = {}, team = [], loot = [], unlocked = null, buttons = [], tip = '', trophies = null, extra = '', title = null, xpGain = 0, maxCombo = 0 }) {
  return new Promise(resolve => {
    const r = el('div', 'result ' + (win ? 'win' : 'lose'));
    r.innerHTML = `<div class="result-box panel">
      <h1>${esc(title || (win ? 'SIEG!' : 'NIEDERLAGE'))}</h1>
      ${win && stars ? `<div class="big-stars">${[0, 1, 2].map(i => `<span class="big-star" data-i="${i}">★</span>`).join('')}</div>` : ''}
      ${trophies ? `<div class="reward-row"><span class="reward" style="font-size:26px">${ic('trophy')} <span class="tro">${fmt(trophies.before)}</span> <span style="color:${trophies.delta >= 0 ? 'var(--green)' : 'var(--red)'}">${trophies.delta >= 0 ? '+' : ''}${trophies.delta}</span></span></div>` : ''}
      ${coins || gems ? `<div class="reward-row">${coins ? `<span class="reward">${ic('coin')} <span class="cv">0</span></span>` : ''}${gems ? `<span class="reward">${ic('gem')} ${gems}</span>` : ''}</div>` : ''}
      ${team.length && Object.keys(xp).length ? `<div class="xp-list">${team.map(id => {
        const h = S().heroes[id];
        const x = xp[id];
        return `<div class="xp-item"><img src="${portrait(id)}" width="56" height="56" alt=""><div class="nm">${esc(HEROES[id].name)} <small>St. ${h.level}</small></div><div class="xp-bar"><div style="width:${x ? (x.before.xp / xpForLevel(x.before.level)) * 100 : 0}%" data-to="${(h.xp / xpForLevel(h.level)) * 100}"></div></div>${x?.ups.length ? '<div class="lvup">STUFE AUF!</div>' : `<small>+${xpGain} EP</small>`}</div>`;
      }).join('')}</div>` : ''}
      ${loot.length ? `<div class="loot-row">${loot.map(c => `<span class="reward">${ic('chest')} ${CHESTS[c].name}</span>`).join('')}</div>` : ''}
      ${unlocked ? `<div class="reward-row"><span class="reward" style="font-size:20px;background:${HEROES[unlocked].color}"><img src="${portrait(unlocked)}" width="48" height="48" alt=""> ${esc(HEROES[unlocked].name)} ist dabei!</span></div>` : ''}
      ${maxCombo >= 3 ? `<div class="best-combo">${ic('fire')} Beste Kombo: <b>${maxCombo}×</b></div>` : ''}
      ${extra}
      ${tip ? `<p style="color:var(--muted)">${esc(tip)}</p>` : ''}
      <div class="center btns"></div>
    </div>`;
    UI().appendChild(r);
    const btns = r.querySelector('.btns');
    for (const [label, color, fn] of buttons) {
      const b = el('button', `btn ${color}`, esc(label));
      b.onclick = () => { sfx('click'); r.remove(); resolve(); fn(); };
      btns.appendChild(b);
    }
    // Animationen
    (async () => {
      for (let i = 0; i < stars; i++) {
        await sleep(350);
        const s = r.querySelector(`.big-star[data-i="${i}"]`);
        s?.classList.add('on');
        sfx('star');
      }
      await sleep(200);
      const cv = r.querySelector('.cv');
      if (cv) { sfx('coin'); countUp(cv, 0, coins, 800); }
      r.querySelectorAll('.xp-bar div').forEach(d => { requestAnimationFrame(() => (d.style.width = d.dataset.to + '%')); });
      if (Object.values(xp).some(x => x.ups.length)) { await sleep(500); sfx('levelUp'); }
      if (unlocked) { await sleep(300); sfx('legendary'); }
    })();
  });
}

// ---------------------------------------------------------------- Helden

export function showHeroes(selId = null) {
  clearUI();
  const st = menu();
  st.setBackground('village');
  setStage(st);
  playMusic('menu');
  const ids = HERO_ORDER;
  let sel = selId || G.unlockedHeroes()[0];
  const root = el('div', 'heroes-screen tap-layer');
  root.appendChild(topbar({ back: showHub, title: 'Helden' }));
  const tabs = el('div', 'hero-tabs');
  const panel = el('div', 'hero-panel panel');
  root.append(tabs, panel);
  UI().appendChild(root);
  wireTaps(st, root);

  const showModel = () => {
    const portraitMode = window.innerHeight > window.innerWidth;
    const a = lineup(st, [sel], { xs: [portraitMode ? 0 : -2.8], yaw: 0.4, z: 1.5 })[0];
    a.group.position.y = 3;
    tween(a.group.position, { y: 0 }, 0.4, Ease.outBounce);
  };

  const render = () => {
    tabs.innerHTML = ids.map(id => {
      const H = HEROES[id], h = S().heroes[id];
      return `<button class="hero-tab ${id === sel ? 'sel' : ''} ${h.unlocked ? '' : 'locked'}" data-id="${id}" style="--hc:${H.color}"><img src="${portrait(id)}" alt="">${h.unlocked ? '' : `<span class="lk">${ic('lock')}</span>`}</button>`;
    }).join('');
    tabs.querySelectorAll('.hero-tab').forEach(t => t.onclick = () => {
      sfx('click');
      if (!S().heroes[t.dataset.id].unlocked) { toastMsg(`${HEROES[t.dataset.id].name} schließt sich dir in der Story an.`); return; }
      sel = t.dataset.id;
      showModel();
      render();
    });
    const H = HEROES[sel], h = S().heroes[sel];
    const stt = G.heroCurrentStats(sel);
    const need = xpForLevel(h.level);
    const trainCost = Math.round(70 * h.level ** 1.3);
    const gear = G.heroGear(sel);
    const inv = S().items.filter(i => i.heroId === sel && i.uid !== h.weapon && i.uid !== h.armor).sort((a, b) => b.rarity - a.rarity || b.level - a.level);
    panel.style.setProperty('--hc', H.color);
    panel.innerHTML = `
      <div class="hp-title"><h2>${esc(H.name)}</h2><span>${esc(H.role)} · Stufe ${h.level}</span></div>
      <div class="xp-bar" style="height:12px"><div style="width:${(h.xp / need) * 100}%"></div></div>
      <small style="color:var(--muted)">${h.level >= 30 ? 'Maximalstufe' : `${fmt(h.xp)} / ${fmt(need)} EP`}</small>
      <div class="stat-row"><div class="stat"><small>Leben</small><b>${ic('heart')} ${fmt(stt.hp)}</b></div><div class="stat"><small>Angriff</small><b>${ic('swords')} ${fmt(stt.atk)}</b></div><div class="stat"><small>Stärke</small><b>${ic('power')} ${fmt(G.heroPower(sel))}</b></div></div>
      <div class="center"><button class="btn small blue train" ${h.level >= 30 || S().coins < trainCost ? 'disabled' : ''}>Trainieren +1 Stufe <span class="cost">${ic('coin')} ${fmt(trainCost)}</span></button></div>
      <p style="color:#dcd6c6;font-size:14px;margin:8px 0">${esc(H.bio)}</p>
      <div class="ability"><span class="ai">${ic(H.attack.icon)}</span><div><b>${esc(H.attack.name)}</b><p>${esc(H.attack.desc)}</p></div></div>
      <div class="ability"><span class="ai">${ic(H.support.icon)}</span><div><b>${esc(H.support.name)}</b><p>${esc(H.support.desc)}</p></div></div>
      <div class="ability ult"><span class="ai">${ic('bolt')}</span><div><b>${esc(H.ult.name)}</b> <small style="color:var(--gold)">Turbo</small><p>${esc(H.ult.desc)}</p></div></div>
      <div class="section-title">Ausrüstung</div>
      <div class="gear-row">${gear.map(it => itemHtml(it, true)).join('')}</div>
      <div class="section-title">Inventar (${inv.length})</div>
      ${inv.length ? `<div class="inv">${inv.map(it => itemHtml(it, false)).join('')}</div>` : '<p style="color:var(--muted);font-size:14px">Leer. Öffne Kisten, um neue Ausrüstung zu finden!</p>'}`;
    panel.querySelector('.train').onclick = () => {
      if (S().coins < trainCost) return;
      S().coins -= trainCost;
      h.level++;
      h.xp = 0;
      G.save();
      sfx('levelUp');
      const a = st.actors[0];
      fx.healBurst(a.point(0.5), 0xffd23d);
      a.celebrate();
      render();
    };
    panel.querySelectorAll('[data-equip]').forEach(b => b.onclick = () => { sfx('metal'); G.equip(sel, b.dataset.equip); const a = st.actors[0]; fx.sparks(a.point(0.5), 0xffd27a, 16, 4); render(); });
    panel.querySelectorAll('[data-up]').forEach(b => b.onclick = () => { if (G.upgradeItem(b.dataset.up)) { sfx('levelUp'); fx.sparks(st.actors[0].point(0.5), 0xffd23d, 20, 5); } else sfx('error'); render(); });
    panel.querySelectorAll('[data-scrap]').forEach(b => b.onclick = () => { const v = G.scrapItem(b.dataset.scrap); if (v) { sfx('coin'); toastMsg(`Verschrottet: +${v} Münzen`); } render(); });
  };
  showModel();
  render();
}

function itemHtml(it, equipped) {
  if (!it) return '<div class="item" style="--rc:#555">Leer</div>';
  const R_ = RARITIES[it.rarity];
  const bonus = Math.round((R_.bonus + it.level * 0.03) * 100);
  const cost = upgradeCost(it);
  return `<div class="item ${equipped ? 'equipped' : ''} ${R_.id}" style="--rc:${R_.color}">
    <span class="ilv">${it.level ? '+' + it.level : ''}</span>
    <div class="ir">${it.slot === 'weapon' ? ic('swords') + ' Waffe' : ic('shield') + ' Panzer'} · ${R_.name}</div>
    <div class="in">${esc(itemName(it))}</div>
    <div class="ib">+${bonus}% ${it.slot === 'weapon' ? 'Angriff' : 'Leben'}</div>
    <div class="item-actions">
      ${equipped ? (it.level < MAX_ITEM_LEVEL ? `<button class="btn small" data-up="${it.uid}" ${S().coins < cost ? 'disabled' : ''}>${ic('up')} ${fmt(cost)}</button>` : '<small style="color:var(--gold)">MAX</small>') : `<button class="btn small green" data-equip="${it.uid}">Anlegen</button><button class="btn small gray" data-scrap="${it.uid}">${ic('scrap')}</button>`}
    </div></div>`;
}

// ---------------------------------------------------------------- Kisten

const CHEST_Y = 1.7;

export function showChests() {
  clearUI();
  const st = menu();
  st.setBackground('village');
  setStage(st);
  st.clearActors();
  let chest = null;
  let opening = false;
  let chestY = CHEST_Y;
  const placeChest = type => {
    chest?.root.removeFromParent();
    chest = buildChest(type);
    chest.root.position.set(0, 0, 1.0);
    chest.root.rotation.y = -0.35;
    chest.root.scale.setScalar(1.25);
    st.scene.add(chest.root);
    chest.root.position.y = 6;
    tween(chest.root.position, { y: CHEST_Y }, 0.5, Ease.outBack).then(() => fx.sparks(new THREE.Vector3(0, CHEST_Y, 1), 0xffd27a, 14, 4));
  };
  const spin = dt => {
    if (!chest) return;
    if (!opening) chest.root.rotation.y = -0.35 + Math.sin(clock.time * 1.2) * 0.12;
    chest.root.position.y += (chestY + Math.sin(clock.time * 2) * 0.12 - chest.root.position.y) * Math.min(1, dt * 4);
  };
  st.updaters.clear();
  st.updaters.add(spin);
  placeChest('wood');

  const root = el('div', 'chest-screen');
  root.appendChild(topbar({ back: () => { chest?.root.removeFromParent(); st.updaters.clear(); showHub(); }, title: 'Kisten' }));
  const shop = el('div', 'chest-shop');
  root.appendChild(shop);
  UI().appendChild(root);

  const render = () => {
    shop.innerHTML = Object.entries(CHESTS).map(([k, c]) => {
      const own = S().chests[k];
      const odds = c.odds.map((o, i) => o ? `${RARITIES[i].name} ${Math.round(o * 100)}%` : '').filter(Boolean).join(' · ');
      const cost = c.cost.coins ? `${ic('coin')} ${fmt(c.cost.coins)}` : `${ic('gem')} ${fmt(c.cost.gems)}`;
      const afford = c.cost.coins ? S().coins >= c.cost.coins : S().gems >= c.cost.gems;
      return `<div class="chest-card panel" style="--cc:${c.color}" data-k="${k}"><h3>${esc(c.name)}</h3><div class="own">Im Besitz: <b>${own}</b> · ${c.items} Teil${c.items > 1 ? 'e' : ''}</div><div class="odds">${odds}</div>
        ${own ? `<button class="btn green open">Öffnen!</button>` : ''}<button class="btn small ${afford ? '' : ''} buy" ${afford ? '' : 'disabled'}>Kaufen <span class="cost">${cost}</span></button></div>`;
    }).join('');
    shop.querySelectorAll('.chest-card').forEach(card => {
      const k = card.dataset.k;
      card.onpointerenter = () => { if (!opening && chest && chest.type !== k) { placeChest(k); chest.type = k; } };
      card.querySelector('.buy').onclick = () => {
        if (G.buyChest(k)) { sfx('coin'); placeChest(k); chest.type = k; render(); } else sfx('error');
      };
      const o = card.querySelector('.open');
      if (o) o.onclick = () => openChestAnim(k);
    });
  };

  const openChestAnim = async k => {
    if (opening) return;
    opening = true;
    S().chests[k]--;
    placeChest(k);
    chest.type = k;
    shop.style.display = 'none';
    await waitReal(0.6);
    // Wackeln
    for (let i = 0; i < 9; i++) {
      sfx('chestShake');
      const amt = 0.05 + i * 0.015;
      await tween(chest.root.rotation, { z: (i % 2 ? 1 : -1) * amt }, 0.07 - i * 0.003);
      if (i % 3 === 2) fx.sparks(new THREE.Vector3(0, CHEST_Y + 1.3, 1.2), 0xffd27a, 6, 3);
    }
    chest.root.rotation.z = 0;
    const loot = G.openChest(k);
    const best = Math.max(...loot.filter(l => l.kind === 'item').map(l => l.item.rarity), 0);
    sfx(best >= 3 ? 'legendary' : 'chestOpen');
    fx.shake(0.4);
    fx.screenFlash(best >= 3 ? '#ffd27a' : best >= 2 ? '#d7a8ff' : '#ffffff', 300, 0.7);
    tween(chest.lidPivot.rotation, { x: -1.9 }, 0.35, Ease.outBack);
    chestY = 0.2;
    const rayColor = [0xfff1c2, 0x8fd0ff, 0xd7a8ff, 0xffc83d][best];
    chest.rayMat.color.set(rayColor).multiplyScalar(2);
    tween(chest.rayMat, { opacity: 0.55 }, 0.3);
    const spinRays = d => (chest.rays.rotation.y += d * 0.8);
    st.updaters.add(spinRays);
    fx.explosion(new THREE.Vector3(0, CHEST_Y + 1.4, 1.2), 0.6);
    fx.confetti(new THREE.Vector3(0, CHEST_Y + 2, 1), 50);
    await waitReal(0.6);

    const ov = el('div', 'loot-overlay');
    ov.innerHTML = `<div class="loot-cards"></div><button class="btn green big" style="opacity:0">Super!</button>`;
    root.appendChild(ov);
    const cards = ov.querySelector('.loot-cards');
    for (const l of loot) {
      let html;
      if (l.kind === 'item') {
        const R_ = RARITIES[l.item.rarity];
        html = `<div class="loot-card ${R_.id}" style="--rc:${R_.color}"><img src="${portrait(l.item.heroId)}" width="64" height="64" alt=""><div class="lc-r">${R_.name}</div><div class="lc-n">${esc(itemName(l.item))}</div><div class="lc-s">${l.item.slot === 'weapon' ? ic('swords') + ' +' : ic('shield') + ' +'}${Math.round(R_.bonus * 100)}% · ${esc(HEROES[l.item.heroId].name)}</div>${l.equipped ? '<div class="lc-new">Automatisch angelegt!</div>' : ''}</div>`;
        sfx(l.item.rarity >= 2 ? 'gem' : 'coin');
      } else if (l.kind === 'coins') {
        html = `<div class="loot-card" style="--rc:#ffc83d"><div class="lc-ic">${ic('coin')}</div><div class="lc-n">${fmt(l.amount)}</div><div class="lc-s">Münzen</div></div>`;
        sfx('coin');
      } else {
        html = `<div class="loot-card" style="--rc:#e64bd0"><div class="lc-ic">${ic('gem')}</div><div class="lc-n">${fmt(l.amount)}</div><div class="lc-s">Juwelen</div></div>`;
        sfx('gem');
      }
      cards.insertAdjacentHTML('beforeend', html);
      await waitReal(0.45);
    }
    const ok = ov.querySelector('.btn');
    ok.style.opacity = 1;
    ok.onclick = () => {
      sfx('click');
      ov.remove();
      st.updaters.delete(spinRays);
      chest.rayMat.opacity = 0;
      opening = false;
      chestY = CHEST_Y;
      shop.style.display = '';
      placeChest(k);
      chest.type = k;
      render();
    };
  };
  render();
}

// ---------------------------------------------------------------- Arena

export function showArena() {
  clearUI();
  const st = menu();
  st.setBackground('arena');
  setStage(st);
  playMusic('arena');
  const team = S().team;
  lineup(st, team, { xs: [-5.2, -3.2, -1.2].slice(0, team.length), yaw: 0.6, z: [0.3, -0.4, 0.4] });
  const root = el('div', 'arena-screen');
  root.appendChild(topbar({ back: showHub, trophies: true }));
  const A = S().arena;
  const li = leagueOf(A.trophies);
  const L = LEAGUES[li], N = LEAGUES[li + 1];
  const prog = N ? (A.trophies - L.min) / (N.min - L.min) : 1;
  const opps = opponents();
  root.insertAdjacentHTML('beforeend', `
    <div class="league panel" style="--lc:${L.color}">
      <div class="shield">${ic(L.icon)}</div>
      <div><h2>${esc(L.name)}</h2><div>${ic('trophy')} ${fmt(A.trophies)}${N ? ` / ${fmt(N.min)} für ${esc(N.name)}` : ' · Höchste Liga!'}</div><div class="prog"><div style="width:${prog * 100}%"></div></div><small style="color:var(--muted)">Siege ${A.wins} · Niederlagen ${A.losses}${A.streak > 1 ? ` · ${ic('fire')} ${A.streak}er-Serie` : ''}</small></div>
    </div>
    <div class="opps">${opps.map((o, i) => `
      <div class="opp panel">
        <div class="on">${esc(o.name)}</div><div class="ot">${ic('trophy')} ${fmt(o.trophies)} · Stufe ${o.units[0].level}</div>
        <div class="oteam">${o.units.map(u => `<img src="${portrait(u.id)}" alt="${esc(HEROES[u.id].name)}" title="${esc(HEROES[u.id].name)}">`).join('')}</div>
        <div class="opw ${['easy', '', 'hard'][i]}">Stärke ${fmt(o.power)} · ${['Leicht', 'Ebenbürtig', 'Schwer'][i]}</div>
        <button class="btn ${['green', 'blue', 'red'][i]}" data-i="${i}">Kämpfen <span class="cost">+${o.win}${ic('trophy')}</span></button>
      </div>`).join('')}</div>
    <div class="center" style="margin-top:14px">
      <button class="btn small gray refresh">${ic('reload')} Neue Gegner</button>
      <button class="btn small purple duel">${ic('duo')} Lokales Duell (2 Spieler)</button>
    </div>
    <p style="color:var(--muted);font-size:13px;text-align:center;max-width:620px">Arena-Kämpfe: Dein Trupp gegen die Trupps anderer Clanker-Bosse, gesteuert von der KI. Mit „Lokales Duell“ spielt ihr zu zweit an einem Gerät.</p>`);
  root.querySelectorAll('.opp .btn').forEach(b => b.onclick = () => { sfx('select'); showTeamSelect({ opponent: opps[+b.dataset.i] }); });
  root.querySelector('.refresh').onclick = () => {
    if (S().coins < 20) { sfx('error'); toastMsg('Neue Gegner kosten 20 Münzen.'); return; }
    S().coins -= 20; A.seed = (A.seed ?? 1) + 7; G.save(); sfx('click'); showArena();
  };
  root.querySelector('.refresh').insertAdjacentHTML('beforeend', ` <span class="cost">${ic('coin')} 20</span>`);
  root.querySelector('.duel').onclick = () => { sfx('select'); showTeamSelect({ duel: { p: 1 } }); };
  UI().appendChild(root);
}

// ---------------------------------------------------------------- Bonus & Optionen

export function showDaily() {
  const idx = G.dailyIndex();
  const avail = G.dailyAvailable();
  const icon = r => ic(r.coins ? 'coin' : r.gems ? 'gem' : 'chest');
  const label = r => (r.coins ? fmt(r.coins) : r.gems ? fmt(r.gems) : CHESTS[r.chest].name);
  const m = modal(`
    <h2>Täglicher Bonus</h2>
    <div class="sub">Komm jeden Tag wieder. Am 7. Tag wartet eine Goldkiste!</div>
    <div class="daily-grid">${G.DAILY_REWARDS.map((r, i) => `<div class="day ${i < idx || (!avail && i === idx) ? 'done' : ''} ${avail && i === idx ? 'today' : ''}"><div>Tag ${i + 1}</div><div class="d-ic">${icon(r)}</div><b>${label(r)}</b></div>`).join('')}</div>
    <div class="center">${avail ? '<button class="btn green big claim">Abholen!</button>' : '<button class="btn gray">Morgen wieder!</button>'}</div>`, 'panel');
  const c = m.box.querySelector('.claim');
  const g = m.box.querySelector('.gray');
  if (g) g.onclick = () => m.close();
  if (c) c.onclick = () => {
    const res = G.claimDaily();
    if (!res) return;
    sfx(res.reward.gems ? 'gem' : res.reward.chest ? 'chestOpen' : 'coin');
    fx.screenFlash('#ffd27a', 200, 0.35);
    m.close();
    setTimeout(showHub, 260);
  };
}

export function showMissions() {
  const M = G.missions();
  const m = modal('', 'panel');
  const render = () => {
    m.box.innerHTML = `
      <h2>Tägliche Missionen</h2>
      <div class="sub">Schaffst du alle drei, gibt es eine Holzkiste dazu. Morgen kommen neue.</div>
      ${M.list.map((x, i) => {
        const d = G.MISSIONS[x.id];
        const done = G.missionDone(x);
        return `<div class="mission ${x.claimed ? 'claimed' : done ? 'done' : ''}"><span class="mi">${ic(d.icon)}</span><div class="mt"><b>${esc(d.text(d.goal))}</b><div class="xp-bar"><div style="width:${x.prog / d.goal * 100}%"></div></div><small>${x.prog} / ${d.goal}</small></div>${x.claimed ? `<span class="mr">${ic('check')}</span>` : `<button class="btn small ${done ? 'green' : 'gray'}" data-i="${i}" ${done ? '' : 'disabled'}>${d.reward.coins ? `${ic('coin')} ${d.reward.coins}` : `${ic('gem')} ${d.reward.gems}`}</button>`}</div>`;
      }).join('')}
      <div class="center" style="margin-top:14px"><button class="btn green close">Fertig</button></div>`;
    m.box.querySelector('.close').onclick = () => { sfx('click'); m.close(); showHub(); };
    m.box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      const res = G.claimMission(+b.dataset.i);
      if (!res) return;
      sfx(res.bonus ? 'legendary' : res.reward.gems ? 'gem' : 'coin');
      if (res.bonus) toastMsg('Alle Missionen geschafft: +1 Holzkiste!');
      render();
    });
  };
  render();
}

export function showSettings() {
  const s = S().settings;
  const m = modal(`
    <h2>Optionen</h2>
    <div class="setting">Soundeffekte <button class="toggle ${s.sound ? 'on' : ''}" data-k="sound"></button></div>
    <div class="setting">Musik <button class="toggle ${s.music ? 'on' : ''}" data-k="music"></button></div>
    <div class="setting"><span>Timing-Ring<br><small style="color:var(--muted)">Im richtigen Moment tippen</small></span> <button class="toggle ${s.timing ? 'on' : ''}" data-k="timing" aria-label="Timing-Ring"></button></div>
    <div class="setting">Grafik <div class="seg">${['low', 'medium', 'high'].map(q => `<button data-q="${q}" class="${R.quality === q ? 'on' : ''}">${{ low: 'Niedrig', medium: 'Mittel', high: 'Hoch' }[q]}</button>`).join('')}</div></div>
    <div class="setting">Spielername <input class="pname" maxlength="16" value="${esc(S().name)}" style="font:inherit;font-size:16px;padding:6px 10px;border-radius:10px;border:2px solid #120e22;width:160px"></div>
    <div class="setting" style="border:0;color:var(--muted);font-size:14px">Statistik: ${S().stats.battles} Kämpfe · ${S().stats.wins} Siege · ${S().stats.sheep} Schafe verjagt · ${S().stats.perfect} perfekte Treffer · beste Kombo ${S().stats.maxCombo}×</div>
    <div class="center" style="margin-top:12px"><button class="btn red small reset">Spielstand löschen</button><button class="btn green done">Fertig</button></div>`, 'panel');
  m.box.querySelectorAll('.toggle').forEach(t => t.onclick = () => {
    const k = t.dataset.k;
    s[k] = !s[k];
    t.classList.toggle('on', s[k]);
    if (k === 'sound') setSound(s[k]); else if (k === 'music') setMusic(s[k]);
    G.save();
    sfx('click');
  });
  m.box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
    setQuality(b.dataset.q);
    m.box.querySelectorAll('[data-q]').forEach(x => x.classList.toggle('on', x === b));
    sfx('click');
  });
  m.box.querySelector('.pname').onchange = e => { S().name = e.target.value.trim().slice(0, 16) || 'Clanker-Boss'; G.save(); };
  m.box.querySelector('.reset').onclick = () => {
    const c = modal(`<h2>Wirklich löschen?</h2><div class="sub">Dein ganzer Fortschritt geht verloren.</div><div class="center"><button class="btn red yes">Ja, löschen</button><button class="btn gray no">Abbrechen</button></div>`, 'panel');
    c.box.querySelector('.no').onclick = () => c.close();
    c.box.querySelector('.yes').onclick = () => { G.reset(); c.close(); m.close(); setTimeout(showTitle, 260); };
  };
  m.box.querySelector('.done').onclick = () => { sfx('click'); m.close(); showHub(); };
}
