// Ausrüstung: pro Roboter eine Waffe (+Angriff) und eine Panzerung (+HP).

export const RARITIES = [
  { id: 'common', name: 'Gewöhnlich', color: '#9aa3a6', bonus: 0.08 },
  { id: 'rare', name: 'Selten', color: '#4b8fb5', bonus: 0.18 },
  { id: 'epic', name: 'Episch', color: '#8f6aa8', bonus: 0.32 },
  { id: 'legend', name: 'Legendär', color: '#f0b83a', bonus: 0.5 },
];

const NAMES = {
  borin: {
    weapon: ['Schrotthammer', 'Stahlhammer', 'Donnerhammer', 'Funkenkern-Hammer'],
    armor: ['Blechschild', 'Nietenschild', 'Bollwerk-Schild', 'Ewiger Wall'],
  },
  flint: {
    weapon: ['Rostfäuste', 'Turbofäuste', 'Vulkanfäuste', 'Sonnenfäuste'],
    armor: ['Leichtpanzer', 'Renn-Chassis', 'Glutpanzer', 'Phönix-Chassis'],
  },
  lyra: {
    weapon: ['Lötkolben', 'Prismalinse', 'Sternlicht-Emitter', 'Aurora-Kern'],
    armor: ['Isolierhülle', 'Keramikhülle', 'Nebelhülle', 'Engelsflügel'],
  },
  kipp: {
    weapon: ['Knallfrosch', 'Schraubenbombe', 'Plasmagranate', 'Schwarzes Loch'],
    armor: ['Arbeitsoverall', 'Werkstattpanzer', 'Tesla-Rüstung', 'Erfinder-Exoskelett'],
  },
  vex: {
    weapon: ['Spuckrohr', 'Präzisionsgewehr', 'Schattengewehr', 'Kometenbüchse'],
    armor: ['Tarnmantel', 'Ninja-Weste', 'Phantom-Mantel', 'Mitternachtsmantel'],
  },
};

let counter = Date.now() % 100000;

export function makeItem(heroId, slot, rarity) {
  return {
    uid: `it${(counter++).toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`,
    heroId, slot, rarity,
    name: NAMES[heroId][slot][rarity],
    level: 0,
  };
}

export function itemBonus(it) {
  return RARITIES[it.rarity].bonus + it.level * 0.03;
}

export function upgradeCost(it) {
  return Math.round((60 + it.level * 70) * (1 + it.rarity * 0.6));
}

export const MAX_ITEM_LEVEL = 5;

export function itemName(it) { return NAMES[it.heroId][it.slot][it.rarity]; }

// Kisten: Wahrscheinlichkeiten je Seltenheit.
export const CHESTS = {
  wood: { name: 'Holzkiste', cost: { coins: 250 }, odds: [0.7, 0.25, 0.05, 0], items: 1, coins: [40, 90], color: '#b07a45' },
  gold: { name: 'Goldkiste', cost: { gems: 60 }, odds: [0.1, 0.5, 0.32, 0.08], items: 2, coins: [150, 300], gems: [0, 10], color: '#f2c14e' },
  legend: { name: 'Funkenkiste', cost: { gems: 180 }, odds: [0, 0.2, 0.55, 0.25], items: 3, coins: [400, 700], gems: [10, 30], color: '#8f6aa8' },
};

export function rollRarity(odds) {
  let r = Math.random();
  for (let i = 0; i < odds.length; i++) {
    if ((r -= odds[i]) <= 0) return i;
  }
  return 0;
}
