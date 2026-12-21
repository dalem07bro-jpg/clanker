import { HEROES, HERO_ORDER, heroStats, xpForLevel } from '../data/heroes.js';
import { STARTER_HEROES, LEVELS } from '../data/levels.js';
import { makeItem, CHESTS, rollRarity, upgradeCost, MAX_ITEM_LEVEL } from '../data/items.js';

// Spielstand: Fortschritt, Währungen, Helden, Ausrüstung. Gespeichert im localStorage.

const KEY = 'clanker2-save';

function fresh() {
  const s = {
    v: 2,
    name: 'Clanker-Boss',
    coins: 300,
    gems: 60,
    heroes: {},
    items: [],
    stars: {},
    unlocked: 0,
    team: [...STARTER_HEROES],
    arena: { trophies: 0, best: 0, wins: 0, losses: 0, streak: 0, claimed: [] },
    daily: { last: '', streak: 0 },
    chests: { wood: 1, gold: 0, legend: 0 },
    settings: { sound: true, music: true, timing: true, speed: 1 },
    tower: { best: 0, runs: 0 },
    missions: { day: '', list: [], bonus: false },
    seen: {},
    stats: { battles: 0, wins: 0, sheep: 0, perfect: 0, maxCombo: 0 },
  };
  for (const id of HERO_ORDER) {
    s.heroes[id] = { unlocked: STARTER_HEROES.includes(id), level: 1, xp: 0, weapon: null, armor: null };
    for (const slot of ['weapon', 'armor']) {
      const it = makeItem(id, slot, 0);
      s.items.push(it);
      s.heroes[id][slot] = it.uid;
    }
  }
  return s;
}

export let S = fresh();

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && data.v === 2) {
        const base = fresh();
        S = { ...base, ...data, arena: { ...base.arena, ...data.arena }, settings: { ...base.settings, ...data.settings }, chests: { ...base.chests, ...data.chests }, tower: { ...base.tower, ...data.tower }, missions: { ...base.missions, ...data.missions }, stats: { ...base.stats, ...data.stats }, seen: { ...data.seen } };
        for (const id of HERO_ORDER) S.heroes[id] = { ...base.heroes[id], ...S.heroes[id] };
      }
    }
  } catch { /* neu starten */ }
  return S;
}

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
  listeners.forEach(f => f());
}

export function reset() {
  S = fresh();
  save();
}

const listeners = new Set();
export function onChange(f) { listeners.add(f); return () => listeners.delete(f); }

// ---------------------------------------------------------------- Helden

export function itemById(uid) { return S.items.find(i => i.uid === uid) || null; }

export function heroGear(id) {
  const h = S.heroes[id];
  return [itemById(h.weapon), itemById(h.armor)];
}

export function heroCurrentStats(id) {
  return heroStats(id, S.heroes[id].level, heroGear(id));
}

export function heroPower(id) {
  const st = heroCurrentStats(id);
  return Math.round(st.hp * 0.6 + st.atk * 6);
}

export function teamPower(team = S.team) {
  return team.reduce((a, id) => a + heroPower(id), 0);
}

export function unlockedHeroes() {
  return HERO_ORDER.filter(id => S.heroes[id].unlocked);
}

export function unlockHero(id) {
  if (S.heroes[id].unlocked) return false;
  S.heroes[id].unlocked = true;
  // Gleich mitnehmen, wenn noch Platz ist.
  if (S.team.length < 3 && !S.team.includes(id)) S.team.push(id);
  // Neue Helden starten nicht ganz bei null.
  const avg = Math.max(1, Math.round(unlockedHeroes().filter(h => h !== id).reduce((a, h) => a + S.heroes[h].level, 0) / Math.max(1, unlockedHeroes().length - 1)));
  S.heroes[id].level = Math.max(1, avg - 1);
  return true;
}

// Gibt eine Liste der erreichten Stufen zurück.
export function addHeroXp(id, amount) {
  const h = S.heroes[id];
  const ups = [];
  h.xp += amount;
  while (h.level < 30 && h.xp >= xpForLevel(h.level)) {
    h.xp -= xpForLevel(h.level);
    h.level++;
    ups.push(h.level);
  }
  if (h.level >= 30) h.xp = 0;
  return ups;
}

export function equip(heroId, uid) {
  const it = itemById(uid);
  if (!it || it.heroId !== heroId) return;
  S.heroes[heroId][it.slot] = uid;
  save();
}

export function upgradeItem(uid) {
  const it = itemById(uid);
  if (!it || it.level >= MAX_ITEM_LEVEL) return false;
  const cost = upgradeCost(it);
  if (S.coins < cost) return false;
  S.coins -= cost;
  it.level++;
  save();
  return true;
}

// Verkauft (verschrottet) ein nicht ausgerüstetes Teil.
export function scrapItem(uid) {
  const it = itemById(uid);
  if (!it) return 0;
  const h = S.heroes[it.heroId];
  if (h.weapon === uid || h.armor === uid) return 0;
  const value = Math.round(25 * (1 + it.rarity * 2) * (1 + it.level * 0.5));
  S.items = S.items.filter(i => i.uid !== uid);
  S.coins += value;
  save();
  return value;
}

// ---------------------------------------------------------------- Kisten

export function openChest(type) {
  const c = CHESTS[type];
  const loot = [];
  const pool = unlockedHeroes();
  for (let i = 0; i < c.items; i++) {
    const heroId = pool[Math.floor(Math.random() * pool.length)];
    const slot = Math.random() < 0.5 ? 'weapon' : 'armor';
    const it = makeItem(heroId, slot, rollRarity(c.odds));
    S.items.push(it);
    // Automatisch ausrüsten, wenn besser.
    const cur = itemById(S.heroes[heroId][slot]);
    const better = !cur || it.rarity > cur.rarity;
    if (better) S.heroes[heroId][slot] = it.uid;
    loot.push({ kind: 'item', item: it, equipped: better });
  }
  const coins = Math.round(c.coins[0] + Math.random() * (c.coins[1] - c.coins[0]));
  S.coins += coins;
  loot.push({ kind: 'coins', amount: coins });
  if (c.gems) {
    const gems = Math.round(c.gems[0] + Math.random() * (c.gems[1] - c.gems[0]));
    if (gems > 0) { S.gems += gems; loot.push({ kind: 'gems', amount: gems }); }
  }
  save();
  return loot;
}

export function buyChest(type) {
  const c = CHESTS[type];
  if (c.cost.coins && S.coins < c.cost.coins) return false;
  if (c.cost.gems && S.gems < c.cost.gems) return false;
  if (c.cost.coins) S.coins -= c.cost.coins;
  if (c.cost.gems) S.gems -= c.cost.gems;
  S.chests[type]++;
  save();
  return true;
}

// ---------------------------------------------------------------- Story

export function levelStars(i) { return S.stars[i] || 0; }
export function totalStars() { return Object.values(S.stars).reduce((a, b) => a + b, 0); }

export function finishLevel(i, stars) {
  const first = !S.stars[i];
  S.stars[i] = Math.max(S.stars[i] || 0, stars);
  if (i + 1 > S.unlocked && i + 1 < LEVELS.length) S.unlocked = i + 1;
  if (i + 1 >= LEVELS.length) S.unlocked = LEVELS.length - 1;
  return first;
}

// ---------------------------------------------------------------- Täglich

export function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const DAILY_REWARDS = [
  { coins: 150 }, { gems: 15 }, { coins: 300 }, { chest: 'wood' }, { gems: 30 }, { coins: 600 }, { chest: 'gold' },
];

export function dailyAvailable() { return S.daily.last !== todayKey(); }

export function claimDaily() {
  if (!dailyAvailable()) return null;
  const y = new Date(); y.setDate(y.getDate() - 1);
  const yKey = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  const streak = S.daily.last === yKey ? S.daily.streak : 0;
  const reward = DAILY_REWARDS[streak % 7];
  if (reward.coins) S.coins += reward.coins;
  if (reward.gems) S.gems += reward.gems;
  if (reward.chest) S.chests[reward.chest]++;
  S.daily = { last: todayKey(), streak: streak + 1 };
  save();
  return { reward, day: streak % 7 };
}

export function dailyIndex() {
  const y = new Date(); y.setDate(y.getDate() - 1);
  const yKey = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  if (S.daily.last === todayKey()) return (S.daily.streak - 1) % 7;
  return S.daily.last === yKey ? S.daily.streak % 7 : 0;
}

// ---------------------------------------------------------------- Missionen

export const MISSIONS = {
  win: { icon: 'trophy', text: n => `Gewinne ${n} Kämpfe`, goal: 3, reward: { coins: 150 } },
  sheep: { icon: 'sheep', text: n => `Besiege ${n} Schafe`, goal: 15, reward: { coins: 180 } },
  perfect: { icon: 'target', text: n => `Lande ${n} perfekte Treffer`, goal: 15, reward: { gems: 12 } },
  block: { icon: 'shield', text: n => `Blocke ${n} Angriffe perfekt`, goal: 8, reward: { gems: 12 } },
  combo: { icon: 'fire', text: n => `Schaffe eine ${n}er-Kombo`, goal: 10, reward: { coins: 200 }, max: true },
  ult: { icon: 'bolt', text: n => `Zünde ${n} Turbo-Angriffe`, goal: 4, reward: { coins: 150 } },
  tower: { icon: 'storm', text: n => `Erreiche Welle ${n} im Schafsturm`, goal: 5, reward: { gems: 15 }, max: true, from: 2 },
  arena: { icon: 'swords', text: n => `Gewinne ${n} Arena-Kämpfe`, goal: 2, reward: { gems: 15 }, from: 3 },
};

export function missions() {
  const M = S.missions;
  if (M.day !== todayKey()) {
    const pool = Object.keys(MISSIONS).filter(k => S.unlocked >= (MISSIONS[k].from || 0));
    const list = [];
    while (list.length < 3) list.push({ id: pool.splice(Math.floor(Math.random() * pool.length), 1)[0], prog: 0, claimed: false });
    S.missions = { day: todayKey(), list, bonus: false };
  }
  return S.missions;
}

export function track(id, n = 1) {
  const m = missions().list.find(x => x.id === id);
  if (!m) return;
  const def = MISSIONS[id];
  m.prog = Math.min(def.goal, def.max ? Math.max(m.prog, n) : m.prog + n);
}

export function missionDone(m) { return m.prog >= MISSIONS[m.id].goal; }
export function missionsOpen() { return missions().list.filter(m => missionDone(m) && !m.claimed).length; }

// Holt die Belohnung ab. Nach der dritten Mission gibt es eine Holzkiste dazu.
export function claimMission(i) {
  const M = missions();
  const m = M.list[i];
  if (!m || m.claimed || !missionDone(m)) return null;
  m.claimed = true;
  const r = MISSIONS[m.id].reward;
  S.coins += r.coins || 0;
  S.gems += r.gems || 0;
  let bonus = false;
  if (!M.bonus && M.list.every(x => x.claimed)) { M.bonus = bonus = true; S.chests.wood++; }
  save();
  return { reward: r, bonus };
}

export { HEROES, upgradeCost, MAX_ITEM_LEVEL };
