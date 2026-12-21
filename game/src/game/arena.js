import { HERO_ORDER, heroStats } from '../data/heroes.js';
import { S, teamPower, heroCurrentStats } from './state.js';

// PvP-Arena: Ligen, Trophäen und Gegner-Trupps anderer Clanker-Bosse.

export const LEAGUES = [
  { name: 'Schrott-Liga', min: 0, color: '#c08a5a', icon: 'bolthead', reward: { coins: 0 } },
  { name: 'Bronze', min: 150, color: '#e0915a', icon: 'bronze', reward: { coins: 300, gems: 20 } },
  { name: 'Silber', min: 400, color: '#cfd6e6', icon: 'silver', reward: { coins: 600, gems: 40, chest: 'gold' } },
  { name: 'Gold', min: 800, color: '#ffc83d', icon: 'goldmedal', reward: { coins: 1000, gems: 60, chest: 'gold' } },
  { name: 'Platin', min: 1300, color: '#6fe7ff', icon: 'platin', reward: { coins: 1500, gems: 100, chest: 'legend' } },
  { name: 'Diamant', min: 1900, color: '#b47cff', icon: 'diamond', reward: { coins: 2500, gems: 150, chest: 'legend' } },
  { name: 'Legende', min: 2600, color: '#ff5a8a', icon: 'crown', reward: { coins: 4000, gems: 250, chest: 'legend' } },
];

export function leagueOf(trophies) {
  let l = 0;
  for (let i = 0; i < LEAGUES.length; i++) if (trophies >= LEAGUES[i].min) l = i;
  return l;
}

const NAMES = ['RostRitter', 'Bolzen99', 'Zahnrad-Zora', 'MechaMax', 'Schraubenkönig', 'Kabelsalat', 'Funkenflug', 'Blechbüchse', 'TurboTina', 'Ölwechsel', 'Nietenkalle', 'Volt-Vroni', 'Kurbelkai', 'SchaltkreisSam', 'Dampfdieter', 'Lötlisa', 'Chromjoe', 'Pixelpaul', 'Akku-Anni', 'Sprungfeder'];

function rnd(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Drei Gegner: leichter, ebenbürtig, stärker.
export function opponents() {
  const myPower = teamPower(S.team);
  const avgLvl = S.team.reduce((a, id) => a + S.heroes[id].level, 0) / Math.max(1, S.team.length);
  const seed = (S.arena.seed ?? 1) * 7919 + S.arena.wins * 31 + S.arena.losses * 17;
  const r = rnd(seed);
  const trophies = S.arena.trophies;
  const names = [...NAMES];
  return [0.82, 1.0, 1.18].map((f, i) => {
    const pool = [...HERO_ORDER];
    const team = [];
    while (team.length < 3) team.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
    // Stufe so wählen, dass die Stärke ungefähr passt.
    let lvl = Math.max(1, Math.round(avgLvl * f + (r() - 0.5)));
    const gearBonus = 0.08 + 0.05 * leagueOf(trophies) + (f - 1) * 0.3;
    const units = team.map(id => {
      const st = heroStats(id, lvl);
      return { kind: 'robot', id, level: lvl, hp: Math.round(st.hp * (1 + gearBonus)), atk: Math.round(st.atk * (1 + gearBonus * 0.8)) };
    });
    const power = units.reduce((a, u) => a + Math.round(u.hp * 0.6 + u.atk * 6), 0);
    return {
      name: names.splice(Math.floor(r() * names.length), 1)[0] + (r() < 0.4 ? Math.floor(r() * 99) : ''),
      trophies: Math.max(0, Math.round(trophies + (f - 1) * 250 + (r() - 0.5) * 60)),
      units,
      power,
      diff: i,
      win: [22, 30, 38][i],
      lose: [20, 15, 10][i],
    };
  });
}

export function myUnits(team = S.team) {
  return team.map(id => {
    const st = heroCurrentStats(id);
    return { kind: 'robot', id, level: S.heroes[id].level, hp: st.hp, atk: st.atk };
  });
}

export function duelUnits(team, level) {
  return team.map(id => {
    const st = heroStats(id, level);
    return { kind: 'robot', id, level, hp: st.hp, atk: st.atk };
  });
}
