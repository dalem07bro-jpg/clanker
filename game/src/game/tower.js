// Schafsturm: endlose Wellen. Nach jeder Welle wählt man eine von drei Verstärkungen.

export const TOWER_BGS = ['meadow', 'forest', 'fortress', 'arena'];

const alive = b => b.units.filter(u => u.side === 'left' && u.alive);
const team = b => b.units.filter(u => u.side === 'left');
const add = (b, k, v) => (b.mods[k] = (b.mods[k] || 0) + v);

// r: 0 = gewöhnlich, 1 = selten, 2 = episch. max: wie oft wählbar.
export const BOOSTS = [
  { id: 'atk', r: 0, icon: 'swords', name: 'Scharfe Kanten', desc: 'Alle machen 18 % mehr Schaden.', apply: b => team(b).forEach(u => (u.atk = Math.round(u.atk * 1.18))) },
  { id: 'hp', r: 0, icon: 'heart', name: 'Dickes Blech', desc: '+20 % Leben für alle.', apply: b => team(b).forEach(u => { const p = Math.round(u.maxHp * 0.2); u.maxHp += p; if (u.alive) u.hp += p; }) },
  { id: 'heal', r: 0, icon: 'wrench', name: 'Boxenstopp', desc: 'Alle heilen sofort 45 % Leben.', when: b => alive(b).some(u => u.hp < u.maxHp * 0.8), apply: b => alive(b).forEach(u => b.heal(u, u.maxHp * 0.45)) },
  { id: 'crit', r: 0, icon: 'target', name: 'Zielwasser', desc: '+12 % Chance auf kritische Treffer.', max: 4, apply: b => add(b, 'crit', 0.12) },
  { id: 'coin', r: 0, icon: 'coin', name: 'Wollhandel', desc: '+30 % Münzen am Ende des Laufs.', max: 3, apply: b => add(b, 'coin', 0.3) },
  { id: 'shield', r: 1, icon: 'shield', name: 'Startschild', desc: 'Jede Welle startet mit 18 % Schild.', max: 3, apply: b => add(b, 'shieldWave', 0.18) },
  { id: 'turbo', r: 1, icon: 'bolt', name: 'Überladung', desc: '+30 Turbo zu Beginn jeder Welle.', max: 3, apply: b => add(b, 'turboWave', 30) },
  { id: 'burn', r: 1, icon: 'fire', name: 'Heiße Drähte', desc: 'Jeder Treffer setzt Gegner in Brand.', max: 2, apply: b => add(b, 'burn', 0.25) },
  { id: 'thorns', r: 1, icon: 'spikes', name: 'Stachelblech', desc: 'Nahkämpfer bekommen 40 % Schaden zurück.', max: 2, apply: b => add(b, 'thorns', 0.4) },
  { id: 'window', r: 1, icon: 'timer', name: 'Ruhige Hand', desc: 'Perfektes Timing wird deutlich leichter.', max: 2, apply: b => add(b, 'window', 0.45) },
  { id: 'leech', r: 2, icon: 'magnet', name: 'Energiesauger', desc: '15 % des Schadens heilt den Angreifer.', max: 2, apply: b => add(b, 'leech', 0.15) },
  { id: 'splash', r: 2, icon: 'blast', name: 'Kettenreaktion', desc: 'Treffer machen 25 % Schaden an allen anderen.', max: 2, apply: b => add(b, 'splash', 0.25) },
  { id: 'combo', r: 2, icon: 'chain', name: 'Kombo-König', desc: 'Kombos geben doppelt so viel Schaden.', max: 1, apply: b => add(b, 'combo', 1) },
  { id: 'execute', r: 2, icon: 'shears', name: 'Schafscherer', desc: 'Normale Schafe unter 20 % Leben fallen sofort um.', max: 1, apply: b => add(b, 'execute', 0.2) },
  { id: 'revive', r: 2, icon: 'battery', name: 'Ersatzbatterie', desc: 'Ein kaputter Roboter kommt mit 60 % Leben zurück.', when: b => team(b).some(u => !u.alive), apply: b => b.reviveOne(0.6) },
];

export const BOOST_RARITY = [
  { name: 'Gewöhnlich', color: '#737c80', weight: 6 },
  { name: 'Selten', color: '#3d7899', weight: 3.2 },
  { name: 'Episch', color: '#7d5a94', weight: 1.5 },
];

export function rollBoosts(battle, n = 3) {
  const taken = battle.boosts;
  const pool = BOOSTS.filter(x => (taken[x.id] || 0) < (x.max ?? 99) && (!x.when || x.when(battle)));
  const out = [];
  while (out.length < n && pool.length) {
    // Ein kaputter Roboter macht die Ersatzbatterie viel wahrscheinlicher.
    const w = x => BOOST_RARITY[x.r].weight * (x.id === 'revive' ? 4 : 1);
    let r = Math.random() * pool.reduce((a, x) => a + w(x), 0);
    let i = 0;
    while (i < pool.length - 1 && (r -= w(pool[i])) > 0) i++;
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}

const BOSSES = ['boss_bock', 'boss_hexe', 'boss_baron'];
// Ab welcher Welle ein Schaf auftauchen darf.
const FROM = { wolle: 1, schleuder: 1, bock: 3, zauber: 4, bombe: 6, ninja: 7, eis: 9 };

// wave zählt ab 1.
export function towerWave(wave, baseLevel) {
  const level = Math.max(1, Math.round(baseLevel + (wave - 1) * 0.75));
  // Wächst schneller als die Verstärkungen, damit jeder Lauf einmal endet.
  const mul = { hp: 1.1 ** (wave - 1), atk: 1.1 * 1.085 ** (wave - 1) };
  const d = id => ({ kind: 'sheep', id, level, mul });
  const pool = Object.keys(FROM).filter(id => wave >= FROM[id]);
  const any = () => pool[Math.floor(Math.random() * pool.length)];
  if (wave % 5 === 0) {
    const boss = { ...d(BOSSES[(wave / 5 - 1) % 3]), level: Math.max(1, level - 2), mul: { hp: mul.hp ** 0.55, atk: mul.atk ** 0.75 } };
    return wave >= 10 ? [boss, d(any())] : [boss];
  }
  const list = Array.from({ length: wave < 3 ? 2 : 3 }, () => d(any()));
  if (wave > 1 && Math.random() < 0.2) list[list.length - 1] = d('gold');
  return list;
}

export function towerRewards(waves, best, coinMod = 0) {
  return {
    coins: Math.round((waves * 22 + waves * waves * 1.5) * (1 + coinMod)),
    gems: Math.max(0, waves - best) * 3,
    xp: waves * 14,
    chest: waves >= 15 ? 'gold' : waves >= 5 ? 'wood' : null,
  };
}
