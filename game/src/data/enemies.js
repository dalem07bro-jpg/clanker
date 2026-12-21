// Die Schaf-Fraktion des Finsterwalds. Werte gelten für Stufe 1; pro Stufe +11 %.

export const ENEMIES = {
  wolle: { name: 'Wollknäuel', hp: 58, atk: 11, ai: 'melee', desc: 'Rammt mit dem Kopf. Mehr Wolle als Verstand.' },
  schleuder: { name: 'Schleuderschaf', hp: 46, atk: 12, ai: 'ranged', desc: 'Schießt Steine aus sicherer Entfernung.' },
  bock: { name: 'Panzerbock', hp: 105, atk: 10, ai: 'charge', armor: 0.25, desc: 'Gepanzert. Nimmt 25 % weniger Schaden.' },
  zauber: { name: 'Zauberschaf', hp: 52, atk: 10, ai: 'healer', desc: 'Heilt andere Schafe oder verflucht Roboter.' },
  bombe: { name: 'Bomben-Lamm', hp: 34, atk: 26, ai: 'bomber', desc: 'Läuft los und explodiert. Schnell besiegen!' },
  ninja: { name: 'Schattenschaf', hp: 50, atk: 15, ai: 'assassin', crit: 0.3, desc: 'Greift immer den schwächsten Roboter an.' },
  eis: { name: 'Frostschaf', hp: 66, atk: 11, ai: 'freezer', desc: 'Eisstrahl mit 35 % Chance zu betäuben.' },
  gold: { name: 'Goldschaf', hp: 50, atk: 8, ai: 'runner', desc: 'Voller Münzen! Haut nach einer Runde ab, also schnell sein.' },
  boss_bock: { name: 'Bock der Große', hp: 430, atk: 16, ai: 'boss_bock', boss: true, armor: 0.15, desc: 'Der stärkste Bock der Wiesen. Stampft den Boden kaputt.' },
  boss_hexe: { name: 'Hexe Morwolla', hp: 480, atk: 15, ai: 'boss_hexe', boss: true, desc: 'Verflucht ganze Trupps und ruft Lämmer zur Hilfe.' },
  boss_baron: { name: 'Baron Bockwolle', hp: 640, atk: 17, ai: 'boss_baron', boss: true, armor: 0.2, desc: 'Herrscher der Schafsburg, in seinem Mecha-Anzug.' },
};

// mul: zusätzliche Faktoren aus Story-Level oder Schafsturm-Welle.
export function enemyStats(type, level, mul = null) {
  const e = ENEMIES[type];
  const f = 1 + 0.11 * (level - 1);
  return { hp: Math.round(e.hp * f * (mul?.hp ?? 1)), atk: Math.round(e.atk * f * (mul?.atk ?? 1)) };
}
