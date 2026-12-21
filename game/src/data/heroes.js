import { itemBonus } from './items.js';

// Die fünf Clanker. Werte gelten für Stufe 1; pro Stufe +9 %.

export const HEROES = {
  borin: {
    name: 'Borin',
    role: 'Beschützer',
    color: '#4f7cac',
    hp: 165, atk: 14,
    bio: 'Ruhig und unerschütterlich. Borin steht immer vorne, wenn es gefährlich wird.',
    attack: { name: 'Hammerschlag', icon: 'hammer', desc: 'Nahkampf, 100 % Schaden. 25 % Chance zu betäuben.' },
    support: { name: 'Schutzschild', icon: 'shield', desc: 'Schild für einen Verbündeten (30 % von Borins HP). Borin zieht 1 Runde lang alle Angriffe auf sich.' },
    ult: { name: 'Erdbeben', desc: 'Springt hoch und zertrümmert den Boden: 120 % Schaden an allen Gegnern, alle betäubt.' },
  },
  flint: {
    name: 'Flint',
    role: 'Angreifer',
    color: '#e24a2f',
    hp: 105, atk: 22,
    bio: 'Impulsiv, mutig, manchmal komplett übermütig. Flint schlägt zuerst zu und denkt danach.',
    attack: { name: 'Raketenfaust', icon: 'fist', desc: 'Dreifach-Kombo, insgesamt 130 % Schaden.' },
    support: { name: 'Kampfschrei', icon: 'horn', desc: 'Ein Verbündeter macht 2 Runden lang 40 % mehr Schaden.' },
    ult: { name: 'Meteor-Hagel', desc: 'Raketen-Regen: 3 Salven auf alle Gegner, setzt sie in Brand.' },
  },
  lyra: {
    name: 'Lyra',
    role: 'Heilerin',
    color: '#2fc9bf',
    hp: 115, atk: 13,
    bio: 'Klug und ruhig. Lyra versteht die Gruppe besser als jeder andere und flickt alles wieder zusammen.',
    attack: { name: 'Prismastrahl', icon: 'prism', desc: 'Fernkampf-Laser, 90 % Schaden.' },
    support: { name: 'Reparatur', icon: 'wrench', desc: 'Heilt einen Verbündeten um 200 % ihres Angriffs und entfernt Betäubung und Brand.' },
    ult: { name: 'Nano-Regen', desc: 'Heilt alle Verbündeten um 40 % ihrer max. HP und gibt allen einen Schild.' },
  },
  kipp: {
    name: 'Kipp',
    role: 'Ingenieur',
    color: '#f2b632',
    hp: 120, atk: 16,
    bio: 'Grenzenlos neugierig. Manche seiner Erfindungen funktionieren. Manche explodieren.',
    attack: { name: 'Schraubenbombe', icon: 'bomb', desc: 'Wurfbombe: 80 % Schaden am Ziel, 40 % an allen anderen Gegnern.' },
    support: { name: 'Stachelpanzer', icon: 'spikes', desc: 'Ein Verbündeter wirft 2 Runden lang 60 % des Nahkampfschadens zurück.' },
    ult: { name: 'Mega-Bombe', desc: 'Eine riesige Bombe: 200 % Schaden an allen Gegnern.' },
  },
  vex: {
    name: 'Vex',
    role: 'Scharfschützin',
    color: '#5b3fa0',
    hp: 95, atk: 21,
    bio: 'Schnell, clever, frech. Vex trifft alles, was sie sehen kann, und sieht fast alles.',
    attack: { name: 'Präzisionsschuss', icon: 'target', desc: '120 % Schaden, 35 % Krit-Chance. Doppelter Schaden gegen markierte Ziele.' },
    support: { name: 'Nebelwand', icon: 'fog', desc: 'Ein Verbündeter weicht dem nächsten Angriff aus.' },
    ult: { name: 'Zielerfassung', desc: 'Markiert alle Gegner (+35 % Schaden für 2 Runden) und feuert auf jeden einen Schuss.' },
  },
};

export const HERO_ORDER = ['borin', 'flint', 'lyra', 'kipp', 'vex'];

export function heroStats(id, level, gear = []) {
  const h = HEROES[id];
  const f = 1 + 0.09 * (level - 1);
  let hp = h.hp * f, atk = h.atk * f;
  for (const it of gear) {
    if (!it) continue;
    if (it.slot === 'weapon') atk *= 1 + itemBonus(it);
    else hp *= 1 + itemBonus(it);
  }
  return { hp: Math.round(hp), atk: Math.round(atk) };
}

export function xpForLevel(level) {
  return Math.round(40 * level ** 1.25);
}
