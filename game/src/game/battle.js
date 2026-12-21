import * as THREE from 'three';
import { HEROES } from '../data/heroes.js';
import { ENEMIES, enemyStats } from '../data/enemies.js';
import { buildRobot } from '../models/robots.js';
import { buildSheep } from '../models/sheep.js';
import { mat, glow, sphere, cyl, cone, box, at, rot } from '../models/common.js';
import { Actor } from './actor.js';
import * as fx from '../engine/fx.js';
import { sfx, playMusic } from '../engine/audio.js';
import { S as save, track } from './state.js';
import { wait, waitReal, tween, animate, Ease, rand, pick, clock } from '../engine/tween.js';

// Rundenbasierter Kampf im Stil "links gegen rechts".
// Jede Seite hat einen Controller: 'human' oder 'ai'.

const TURBO_MAX = 100;
let uidCounter = 1;

export class Battle {
  constructor({ stage, hud, mode = 'story', level = null, left, right = null, waves = null, waveFn = null, onWave = null, enemyLevel = 1, controllers = { left: 'human', right: 'ai' }, names = {} }) {
    this.stage = stage;
    this.hud = hud;
    this.mode = mode;
    this.level = level;
    this.leftDefs = left;
    this.rightDefs = right;
    this.waves = waves;
    this.waveFn = waveFn; // Endlos-Modus: liefert die Gegner für Welle n (ab 0)
    this.onWave = onWave;
    this.wavesCleared = 0;
    this.mods = {};
    this.boosts = {};
    this.combo = 0;
    this.maxCombo = 0;
    this.bonusCoins = 0;
    this.enemyLevel = enemyLevel;
    this.controllers = controllers;
    this.names = names;
    this.units = [];
    this.turbo = { left: 0, right: 0 };
    this.auto = { left: false, right: false };
    this.round = 0;
    this.waveIndex = 0;
    this.inputSide = null;
    this.selected = null;
    this.turboArmed = false;
    this.busy = false;
    this.over = false;
    this.fled = false;
    this.stats = { kills: 0, damage: 0 };
  }

  // ------------------------------------------------------------ Einheiten

  makeUnit(def, side) {
    let rig, base;
    if (def.kind === 'robot') {
      rig = buildRobot(def.id);
      base = { name: HEROES[def.id].name, maxHp: def.hp, atk: def.atk, armor: 0, crit: 0.08, ai: 'hero' };
    } else {
      rig = buildSheep(def.id);
      const e = ENEMIES[def.id];
      const st = enemyStats(def.id, def.level, def.mul || this.level?.mul);
      base = { name: e.name, maxHp: st.hp, atk: st.atk, armor: e.armor || 0, crit: e.crit || 0.05, ai: e.ai, boss: !!e.boss };
    }
    const actor = new Actor(rig, side, this.stage.scene);
    this.stage.actors.push(actor);
    const u = {
      mul: def.mul,
      uid: uidCounter++, side, kind: def.kind, id: def.id, level: def.level,
      ...base, hp: base.maxHp, shield: 0,
      st: { stun: 0, burn: 0, burnDmg: 0, mark: 0, taunt: 0, atkUp: 0, dodge: 0, spikes: 0, fuse: 0 },
      acted: false, alive: true, actor, turns: 0,
    };
    actor.unit = u;
    this.units.push(u);
    return u;
  }

  side(s) { return this.units.filter(u => u.side === s && u.alive); }
  foes(u) { return this.side(u.side === 'left' ? 'right' : 'left'); }
  allies(u) { return this.side(u.side); }
  other(s) { return s === 'left' ? 'right' : 'left'; }

  layout(side) {
    const list = this.units.filter(u => u.side === side && (u.alive || u.kind === 'robot'));
    const dir = side === 'left' ? -1 : 1;
    const k = this.stage.compact ? 0.62 : 1;
    let x = 1.5 * k;
    list.forEach((u, i) => {
      const w = 1.95 * u.actor.scale * k;
      x += w / 2;
      // Gestaffelt aufstellen, damit man von schräg oben alle gut sieht und antippen kann.
      const z = u.boss ? 0 : list.length === 1 ? 0 : i % 2 === 0 ? -1.15 : 1.15;
      u.slotX = dir * x;
      u.slotZ = z;
      x += w / 2;
    });
    // Zentrieren, falls wenige Einheiten
    const extent = x;
    if (extent < 5.5 * k) list.forEach(u => (u.slotX += dir * (5.5 * k - extent) * 0.35));
    return list;
  }

  // ------------------------------------------------------------ Ablauf

  async run() {
    this.hud.attach(this);
    playMusic(this.mode === 'arena' || this.mode === 'duel' ? 'arena' : this.level?.boss ? 'boss' : 'battle');
    for (const d of this.leftDefs) this.makeUnit(d, 'left');
    const left = this.layout('left');
    left.forEach(u => u.actor.placeAt(u.slotX - 9, u.slotZ));
    await Promise.all(left.map((u, i) => wait(i * 0.12).then(() => u.actor.walkTo(u.slotX, u.slotZ, 1.1, { run: true }))));
    left.forEach(u => u.actor.home.set(u.slotX, 0, u.slotZ));

    const waveDefs = this.waves || [this.rightDefs];
    for (this.waveIndex = 0; this.waveFn || this.waveIndex < waveDefs.length; this.waveIndex++) {
      this.lastWave = !this.waveFn && this.waveIndex === waveDefs.length - 1;
      this.killcamDone = false;
      if (this.waveFn) {
        this.hud.waveLabel(this.waveIndex + 1, Infinity);
        this.purgeDead();
        if (this.waveIndex > 0) await this.heroesReposition();
        const boss = (this.waveIndex + 1) % 5 === 0;
        this.hud.banner(boss ? 'BOSS-WELLE!' : `Welle ${this.waveIndex + 1}`, '', 1.1, boss ? 'right' : 'left');
        playMusic(boss ? 'boss' : 'battle');
        for (const u of this.side('left')) if (this.mods.shieldWave) this.addShield(u, u.maxHp * this.mods.shieldWave);
        if (this.mods.turboWave) this.addTurbo('left', this.mods.turboWave);
      } else if (this.waveIndex > 0) {
        // Kleine Verschnaufpause zwischen den Wellen.
        await wait(0.3);
        this.hud.banner(`Welle ${this.waveIndex + 1}/${waveDefs.length}`, '', 1.1);
        await this.heroesReposition();
      } else if (waveDefs.length > 1) this.hud.waveLabel(1, waveDefs.length);
      await this.spawnWave(this.waveFn ? this.waveFn(this.waveIndex) : waveDefs[this.waveIndex]);
      if (!this.waveFn) this.hud.waveLabel(this.waveIndex + 1, waveDefs.length);
      const storyWave = this.level?.boss ? waveDefs.length - 1 : 0;
      if (this.level?.before && this.waveIndex === storyWave) await this.story(this.level.before);
      const res = await this.fightWave();
      if (res === 'lose' || res === 'fled') return this.finish(false);
      if (this.waveFn) {
        this.wavesCleared = this.waveIndex + 1;
        sfx('levelUp');
        for (const u of this.side('left')) this.heal(u, u.maxHp * 0.12);
        await waitReal(0.7);
        await this.onWave?.(this.wavesCleared, this);
        this.hud.refreshStatus?.();
        if (this.fled) return this.finish(false);
      }
    }
    return this.finish(true);
  }

  // Besiegte Gegner aus Szene und Liste entfernen (wichtig im Endlos-Modus).
  purgeDead() {
    const gone = this.units.filter(u => u.side === 'right' && !u.alive);
    for (const u of gone) { u.actor.dispose(); this.hud.removeUnit?.(u); }
    this.units = this.units.filter(u => !gone.includes(u));
    this.stage.actors = this.stage.actors.filter(a => !gone.some(u => u.actor === a));
  }

  async reviveOne(frac) {
    const u = this.units.find(x => x.side === 'left' && !x.alive);
    if (!u) return;
    u.alive = true;
    u.hp = Math.round(u.maxHp * frac);
    fx.healBurst(u.actor.point(0.5));
    sfx('heal');
    await u.actor.revive();
  }

  async heroesReposition() {
    const left = this.layout('left').filter(u => u.alive);
    await Promise.all(left.map(u => { u.actor.home.set(u.slotX, 0, u.slotZ); return u.actor.walkTo(u.slotX, u.slotZ, 0.5); }));
  }

  async spawnWave(defs) {
    const created = defs.map(d => this.makeUnit(typeof d === 'string' ? { kind: 'sheep', id: d, level: this.enemyLevel + (ENEMIES[d]?.boss ? 1 : 0) } : d, 'right'));
    const list = this.layout('right');
    for (const u of created) {
      if (u.boss) {
        u.actor.placeAt(u.slotX, u.slotZ);
        u.actor.group.position.y = 12;
      } else u.actor.placeAt(u.slotX + 9, u.slotZ);
      u.actor.home.set(u.slotX, 0, u.slotZ);
    }
    await Promise.all(created.map(async (u, i) => {
      if (u.boss) {
        await wait(0.4);
        await tween(u.actor.group.position, { y: 0 }, 0.45, Ease.inQuad);
        sfx('stomp');
        fx.shake(0.6);
        fx.dustRing(u.actor.group.position, 26, 6);
        await u.actor.squashTo(0.7, 0.08);
        await u.actor.squashTo(1, 0.25);
        sfx('baa');
      } else {
        await wait(i * 0.15);
        await u.actor.walkTo(u.slotX, u.slotZ, 1.0, { run: true });
        if (i === 0 && u.kind === 'sheep') sfx('baa');
      }
    }));
    // Alle anderen rechts neu ausrichten (bei Nachschub).
    await Promise.all(list.filter(u => !created.includes(u)).map(u => { u.actor.home.set(u.slotX, 0, u.slotZ); return u.actor.walkTo(u.slotX, u.slotZ, 0.4); }));
  }

  async story(lines) {
    if (!lines?.length) return;
    await this.hud.dialog(lines.map(([who, text]) => {
      let unit = null;
      if (who === 'enemy') unit = this.side('right').find(u => u.boss) || this.side('right')[0];
      else unit = this.units.find(u => u.id === who && u.side === 'left');
      return { who, text, unit, name: who === 'enemy' ? unit?.name ?? 'Schaf' : HEROES[who]?.name ?? who, color: who === 'enemy' ? '#c0392b' : HEROES[who]?.color };
    }));
  }

  async fightWave() {
    while (true) {
      this.round++;
      for (const s of ['left', 'right']) {
        if (this.over) return 'fled';
        const end = this.checkEnd();
        if (end) return end;
        await this.sideTurn(s);
        if (this.fled) return 'fled';
        const end2 = this.checkEnd();
        if (end2) return end2;
      }
    }
  }

  checkEnd() {
    if (this.fled) return 'fled';
    if (!this.side('left').length) return 'lose';
    if (!this.side('right').length) return 'win';
    return null;
  }

  log(...a) { if (import.meta.env.DEV) (window.__log ||= []).push(`[r${this.round}] ` + a.join(' ')); }

  async sideTurn(s) {
    const human = this.controllers[s] === 'human';
    this.log('turn', s, 'L', this.side('left').map(u => u.id + ':' + u.hp).join(','), 'R', this.side('right').map(u => u.id + ':' + u.hp).join(','));
    // Statuseffekte zu Beginn des Zuges.
    for (const u of this.side(s)) {
      u.acted = false;
      if (u.st.taunt > 0) u.st.taunt--;
      if (u.st.burn > 0) {
        u.st.burn--;
        fx.trail(u.actor.point(0.5), 0xff7a1a, 0.8, 0.5);
        await this.applyRaw(u, u.st.burnDmg, 'burn');
        await wait(0.25);
      }
      if (u.st.mark > 0) u.st.mark--;
      if (u.st.atkUp > 0) u.st.atkUp--;
      if (u.st.spikes > 0) u.st.spikes--;
      if (u.st.dodge > 0) u.st.dodge--;
    }
    if (this.checkEnd()) return;
    for (const u of this.side(s)) {
      if (u.st.stun > 0) { u.st.stun--; u.acted = true; u.skipStun = true; } else u.skipStun = false;
      u.actor.stunned = u.st.stun > 0 || u.skipStun;
    }
    this.hud.refreshStatus?.();

    const label = this.mode === 'duel' ? (s === 'left' ? 'Spieler 1' : 'Spieler 2') : human ? 'Dein Zug' : (this.mode === 'arena' ? 'Gegner-Zug' : 'Die Schafe');
    sfx('turn');
    await this.hud.banner(label, this.round === 1 && s === 'left' && this.waveIndex === 0 ? 'Runde 1' : '', 0.8, s);

    if (human && !this.auto[s]) {
      await this.humanTurn(s);
    } else {
      await wait(0.15);
      await this.aiTurn(s);
    }
    for (const u of this.side(s)) { u.acted = false; u.skipStun = false; u.actor.stunned = u.st.stun > 0; u.actor.setRing(null); }
    this.hud.refreshStatus?.();
  }

  // ------------------------------------------------------------ Menschlicher Zug

  humanTurn(s) {
    this.inputSide = s;
    this.selected = null;
    this.turboArmed = false;
    this.refreshRings();
    this.hud.showTurbo(s, this.turbo[s]);
    this.hud.onHumanTurn?.(s, this);
    return new Promise(resolve => {
      this.endHumanTurn = () => {
        this.inputSide = null;
        this.selected = null;
        this.hud.selectUnit(null);
        resolve();
      };
      this.checkHumanDone();
    });
  }

  checkHumanDone() {
    if (!this.inputSide) return;
    const s = this.inputSide;
    if (this.checkEnd() || this.side(s).every(u => u.acted) || this.auto[s]) {
      const finish = this.endHumanTurn;
      this.endHumanTurn = null;
      if (this.auto[s] && !this.checkEnd()) {
        this.inputSide = null;
        this.hud.selectUnit(null);
        this.aiTurn(s).then(() => finish?.());
      } else finish?.();
    }
  }

  refreshRings() {
    for (const u of this.units) {
      if (!u.alive) { u.actor.setRing(null); continue; }
      const s = this.inputSide;
      if (!s) { u.actor.setRing(null); continue; }
      if (this.turboArmed) { u.actor.setRing(u.side === s ? 'turbo' : null); continue; }
      if (this.selected) {
        if (u === this.selected) u.actor.setRing('select');
        else if (u.side !== s) u.actor.setRing('enemy');
        else u.actor.setRing('ally');
      } else {
        u.actor.setRing(u.side === s ? (u.acted ? null : 'select') : null);
      }
    }
  }

  canAct(u) { return u && u.alive && u.side === this.inputSide && !u.acted && !this.busy; }

  // Tippen auf eine Einheit (oder null für leeren Bereich).
  async tap(u) {
    if (!this.inputSide || this.busy) return;
    const s = this.inputSide;
    if (this.turboArmed) {
      if (u && u.alive && u.side === s) { this.turboArmed = false; await this.doAction(u, 'ult', null); }
      else { this.turboArmed = false; this.refreshRings(); }
      return;
    }
    if (!u) { this.selected = null; this.hud.selectUnit(null); this.refreshRings(); return; }
    if (!this.selected) {
      if (this.canAct(u)) { this.select(u); }
      else if (u.side === s && u.acted) { this.hud.toast(`${u.name} war schon dran.`); sfx('error'); }
      return;
    }
    const src = this.selected;
    if (u.side !== s) await this.doAction(src, 'attack', u);
    else await this.doAction(src, 'support', u);
  }

  select(u) {
    this.selected = u;
    sfx('select');
    this.hud.selectUnit(u);
    this.refreshRings();
    u.actor.squashTo(0.88, 0.06).then(() => u.actor.squashTo(1, 0.15));
  }

  armTurbo() {
    const s = this.inputSide;
    if (!s || this.busy || this.turbo[s] < TURBO_MAX) return;
    this.turboArmed = !this.turboArmed;
    this.selected = null;
    this.hud.selectUnit(null);
    sfx(this.turboArmed ? 'turboReady' : 'click');
    this.refreshRings();
    if (this.turboArmed) this.hud.toast('Wähle einen Roboter für seinen Spezialangriff!');
  }

  async doAction(src, kind, tgt) {
    if (this.busy) return;
    this.busy = true;
    this.selected = null;
    this.hud.selectUnit(null);
    for (const u of this.units) u.actor.setRing(null);
    this.hud.hideTutorial?.();
    try {
      if (kind === 'ult') {
        this.turbo[src.side] = 0;
        this.hud.showTurbo(src.side, 0);
        await this.ultimate(src);
      } else {
        src.acted = true;
        if (kind === 'attack') await this.heroAttack(src, tgt);
        else await this.heroSupport(src, tgt);
        this.addTurbo(src.side, 12);
      }
    } catch (e) { console.error(e); }
    this.endCam();
    await this.cleanupDead();
    this.busy = false;
    this.hud.refreshStatus?.();
    if (this.inputSide) {
      this.refreshRings();
      this.checkHumanDone();
    }
  }

  addTurbo(side, v) {
    const before = this.turbo[side];
    this.turbo[side] = Math.min(TURBO_MAX, this.turbo[side] + v);
    if (before < TURBO_MAX && this.turbo[side] >= TURBO_MAX && this.controllers[side] === 'human') sfx('turboReady');
    this.hud.showTurbo(side, this.turbo[side]);
  }

  // ------------------------------------------------------------ KI

  async aiTurn(s) {
    const order = this.side(s);
    // Turbo zuerst, wenn voll.
    if (this.turbo[s] >= TURBO_MAX && order.some(u => u.kind === 'robot')) {
      const robots = order.filter(u => u.kind === 'robot');
      const lowTeam = robots.filter(u => u.hp / u.maxHp < 0.5).length >= 2;
      const pickU = (lowTeam && robots.find(u => u.id === 'lyra')) || robots.find(u => ['kipp', 'flint', 'vex', 'borin'].includes(u.id) && u.id !== 'lyra') || robots[0];
      this.turbo[s] = 0;
      this.hud.showTurbo(s, 0);
      await this.ultimate(pickU);
      await this.cleanupDead();
      if (this.checkEnd()) return;
    }
    for (const u of order) {
      if (!u.alive || u.acted) continue;
      if (this.checkEnd()) return;
      u.acted = true;
      if (u.kind === 'robot') {
        const { kind, target } = this.heroAI(u);
        if (kind === 'attack') await this.heroAttack(u, target);
        else await this.heroSupport(u, target);
        this.addTurbo(s, 12);
      } else {
        await this.sheepAct(u);
      }
      this.endCam();
      await this.cleanupDead();
      await wait(0.12);
    }
  }

  pickTarget(u, prefer = 'random') {
    let foes = this.foes(u);
    if (!foes.length) return undefined;
    // Bereits tödlich Getroffene nicht noch einmal anvisieren.
    if (foes.some(f => f.hp > 0)) foes = foes.filter(f => f.hp > 0);
    const taunt = foes.find(f => f.st.taunt > 0);
    if (taunt) return taunt;
    if (prefer === 'low') return foes.reduce((a, b) => (b.hp < a.hp ? b : a));
    if (prefer === 'front') return foes.reduce((a, b) => (Math.abs(b.slotX) < Math.abs(a.slotX) ? b : a));
    // Leicht gewichtet Richtung schwach
    if (Math.random() < 0.35) return foes.reduce((a, b) => (b.hp / b.maxHp < a.hp / a.maxHp ? b : a));
    return pick(foes);
  }

  heroAI(u) {
    const allies = this.allies(u);
    const low = allies.reduce((a, b) => (b.hp / b.maxHp < a.hp / a.maxHp ? b : a));
    const r = Math.random();
    switch (u.id) {
      case 'lyra': if (low.hp / low.maxHp < 0.6) return { kind: 'support', target: low }; break;
      case 'borin': { const o = allies.filter(a => a !== u && a.shield <= 0 && a.hp / a.maxHp < 0.7); if (o.length && r < 0.6) return { kind: 'support', target: o[0] }; break; }
      case 'flint': { const t = allies.find(a => a.st.atkUp <= 0 && ['vex', 'flint', 'kipp'].includes(a.id)); if (t && r < 0.3) return { kind: 'support', target: t }; break; }
      case 'kipp': { const b = allies.find(a => a.id === 'borin' && a.st.spikes <= 0); if (b && r < 0.3) return { kind: 'support', target: b }; break; }
      case 'vex': if (low.hp / low.maxHp < 0.4 && low.st.dodge <= 0 && r < 0.5) return { kind: 'support', target: low }; break;
    }
    return { kind: 'attack', target: this.pickTarget(u, u.id === 'vex' ? 'low' : 'random') };
  }

  // ------------------------------------------------------------ Timing & Kombo

  isHuman(side) { return this.controllers[side] === 'human' && !this.auto[side]; }

  // Startet den Timing-Ring für einen Angriff. Liefert { w, p }:
  // w = Ausholzeit, damit der Schlag genau auf den Ring trifft (null = kein Ring),
  // p = Promise mit dem Ergebnis { kind: 'atk'|'def', grade } oder null.
  timing(src, tgt, dur = 0.62) {
    const kind = this.isHuman(src.side) ? 'atk' : this.mode !== 'duel' && this.isHuman(tgt.side) ? 'def' : null;
    if (!kind) return { w: null, p: Promise.resolve(null) };
    if (!save.settings.timing) return { w: null, p: Promise.resolve({ kind, grade: 'good', silent: true }) };
    // Die ersten Male langsamer und mit Erklärung.
    const seenKey = kind === 'atk' ? 'timingAtk' : 'timingDef';
    const n = save.seen[seenKey] || 0;
    if (n < 4) {
      save.seen[seenKey] = n + 1;
      dur = Math.max(dur, 1.0);
      this.hud.hint(kind === 'atk' ? 'Tippe, wenn sich der Ring schließt: mehr Schaden!' : 'Tippe, wenn sich der Ring schließt: Block!');
    }
    const p = this.hud.ring(tgt, kind, dur, 1 + (this.mods.window || 0)).then(grade => {
      this.graded(kind, grade, tgt);
      return { kind, grade };
    });
    return { w: dur * fx.baseSpeed.v - 0.1, p };
  }

  graded(kind, grade, tgt) {
    if (grade === 'perfect') {
      save.stats.perfect = (save.stats.perfect || 0) + 1;
      track(kind === 'atk' ? 'perfect' : 'block');
      sfx(kind === 'atk' ? 'perfect' : 'block');
      if (kind === 'def') {
        fx.flashBurst(tgt.actor.point(0.55, 0.5), 0x8fd8ff, 3);
        this.addTurbo(tgt.side, 8);
      }
    } else if (grade === 'good') sfx('good');
    if (grade === 'perfect' || grade === 'good') this.addCombo();
    else if (kind === 'atk') this.breakCombo();
  }

  addCombo() {
    this.combo++;
    if (this.combo > this.maxCombo) {
      this.maxCombo = this.combo;
      track('combo', this.combo);
      save.stats.maxCombo = Math.max(save.stats.maxCombo || 0, this.combo);
    }
    const shout = { 5: 'Läuft!', 10: 'Unaufhaltsam!', 15: 'Vollgas!', 25: 'Legendär!' }[this.combo];
    if (shout) {
      sfx('combo');
      this.hud.shout(shout);
      if (this.inputSide || this.controllers.left === 'human') this.addTurbo(this.inputSide || 'left', 12);
    }
    this.hud.showCombo(this.combo, this.comboBonus());
  }

  breakCombo() {
    this.combo = 0;
    this.hud.showCombo(0, 0);
  }

  comboBonus() { return Math.min(this.combo, 15) * 0.02 * (1 + (this.mods.combo || 0)); }

  endCam() { if (!this.killcam) this.stage.unfocus(0.35); }

  // Letzter Gegner fällt: Zeitlupe und Kamera ganz nah ran.
  checkKillcam(tgt) {
    if (this.killcamDone || tgt.side !== 'right' || tgt.hp > 0) return;
    if (!(this.lastWave || tgt.boss)) return;
    if (this.side('right').some(u => u.hp > 0)) return;
    this.killcamDone = this.killcam = true;
    this.stage.focus(tgt.actor.point(0.6), 0.5, 0.25);
    fx.slowMo(0.22, 0.9).then(() => { this.killcam = false; this.stage.unfocus(0.5); });
  }

  // ------------------------------------------------------------ Schaden & Heilung

  async dealDamage(src, tgt, mult, { crit = src.crit, melee = false, big = false, silent = false, noTurbo = false, q = null, chain = false } = {}) {
    if (!tgt.alive) return 0;
    if (tgt.st.dodge > 0) {
      tgt.st.dodge = 0;
      fx.floatText(tgt.actor.point(1.0), 'AUSGEWICHEN', 'miss');
      sfx('swoosh');
      tgt.actor.dodge();
      return 0;
    }
    let dmg = src.atk * mult * rand(0.9, 1.1);
    if (src.st.atkUp > 0) dmg *= 1.4;
    if (tgt.st.mark > 0) dmg *= 1.35;
    const mods = src.side === 'left' ? this.mods : {};
    if (this.ultSrc === src) dmg *= this.ultPower;
    if (q?.kind === 'atk') dmg *= { perfect: 1.45, good: 1.15 }[q.grade] ?? 0.95;
    if (q?.kind === 'def') dmg *= { perfect: 0.35, good: 0.7 }[q.grade] ?? 1;
    if (this.isHuman(src.side)) dmg *= 1 + this.comboBonus();
    const isCrit = !chain && Math.random() < crit + (mods.crit || 0);
    if (isCrit) dmg *= 1.6;
    dmg *= 1 - (tgt.armor || 0);
    dmg = Math.max(1, Math.round(dmg));
    let absorbed = 0;
    if (tgt.shield > 0) {
      absorbed = Math.min(tgt.shield, dmg);
      tgt.shield -= absorbed;
      if (absorbed) { fx.floatText(tgt.actor.point(1.15), `-${absorbed}`, 'shield'); sfx('metal'); }
    }
    const rest = dmg - absorbed;
    tgt.hp = Math.max(0, tgt.hp - rest);
    if (mods.execute && !tgt.boss && tgt.hp > 0 && tgt.hp / tgt.maxHp < mods.execute) {
      tgt.hp = 0;
      fx.floatText(tgt.actor.point(1.35), 'GESCHOREN!', 'crit-label');
    }
    if (mods.burn && !chain && tgt.hp > 0) { tgt.st.burn = 2; tgt.st.burnDmg = Math.max(tgt.st.burnDmg, src.atk * mods.burn); }
    if (mods.leech && rest > 0 && src.alive) src.hp = Math.min(src.maxHp, src.hp + Math.round(rest * mods.leech));
    if (mods.splash && !chain && this.ultSrc !== src) {
      for (const o of this.foes(src)) if (o !== tgt) this.dealDamage(src, o, mult * mods.splash, { chain: true, noTurbo: true });
    }
    this.checkKillcam(tgt);
    this.stats.damage += src.side === 'left' ? dmg : 0;
    if (!noTurbo) this.addTurbo(tgt.side, 5);
    const p = tgt.actor.point(0.55);
    if (!silent) {
      if (isCrit) {
        fx.floatText(tgt.actor.point(1.05), `${rest}`, 'crit');
        fx.floatText(tgt.actor.point(1.35), 'KRITISCH!', 'crit-label');
        sfx('crit');
        fx.hitStop(0.12);
        fx.shake(0.35);
        fx.screenFlash('#fff', 140, 0.25);
      } else if (rest > 0) {
        fx.floatText(tgt.actor.point(1.0), `${rest}`, big ? 'dmg big' : 'dmg');
        sfx(big ? 'bigHit' : 'hit');
        fx.hitStop(big ? 0.09 : 0.05);
        fx.shake(big ? 0.3 : 0.12);
      }
      fx.sparks(p, tgt.kind === 'sheep' ? 0xffffff : 0xffd27a, isCrit ? 26 : 14, isCrit ? 8 : 5);
      if (tgt.kind === 'sheep') fx.woolPuff(p, new THREE.Color(tgt.actor.rig.color).getHex(), isCrit ? 10 : 5, 2.5);
      fx.flashBurst(p, 0xffffff, isCrit ? 1.5 : 0.9);
    }
    tgt.actor.hurt(big || isCrit);
    // Stachelpanzer
    const thorns = (tgt.st.spikes > 0 ? 0.6 : 0) + (tgt.side === 'left' ? this.mods.thorns || 0 : 0);
    if (melee && thorns > 0 && src.alive) {
      const back = Math.round(dmg * thorns);
      src.hp = Math.max(0, src.hp - back);
      fx.floatText(src.actor.point(1.0), `-${back}`, 'dmg');
      fx.sparks(src.actor.point(0.6), 0xb0ffb0, 10, 4);
      src.actor.hurt(false);
      this.checkKillcam(src);
    }
    this.hud.refreshStatus?.();
    return rest;
  }

  async applyRaw(u, amount, kind) {
    if (!u.alive) return;
    amount = Math.round(amount);
    u.hp = Math.max(0, u.hp - amount);
    fx.floatText(u.actor.point(1.0), `-${amount}`, kind === 'burn' ? 'burn' : 'dmg');
    u.actor.flash(0xff6a1a, 0.8);
    sfx('hit');
    this.hud.refreshStatus?.();
    await this.cleanupDead();
  }

  heal(u, amount) {
    if (!u.alive) return;
    amount = Math.round(amount);
    const real = Math.min(u.maxHp - u.hp, amount);
    u.hp += real;
    fx.floatText(u.actor.point(1.05), `+${amount}`, 'heal');
    fx.healBurst(u.actor.point(0.55));
    u.actor.flash(0x6dffb0, 0.7);
    this.hud.refreshStatus?.();
  }

  addShield(u, amount) {
    u.shield = Math.min(u.maxHp, u.shield + Math.round(amount));
    fx.floatText(u.actor.point(1.15), `+${Math.round(amount)} Schild`, 'shield');
    u.actor.flash(0x6fd6ff, 0.6);
  }

  async cleanupDead() {
    const dying = this.units.filter(u => u.alive && u.hp <= 0);
    if (!dying.length) return;
    for (const u of dying) {
      this.log('dies', u.id, u.side);
      u.alive = false;
      u.st = { stun: 0, burn: 0, burnDmg: 0, mark: 0, taunt: 0, atkUp: 0, dodge: 0, spikes: 0, fuse: 0 };
      u.shield = 0;
      if (u.side === 'right' && u.kind === 'sheep') { this.stats.kills++; track('sheep'); }
      if (u.id === 'gold') {
        const c = 50 + u.level * 10;
        this.bonusCoins += c;
        sfx('coin'); sfx('gem');
        fx.coinBurst(u.actor.point(0.5));
        fx.floatText(u.actor.point(1.4), `+${c} Münzen`, 'gold');
      }
      this.addTurbo(this.other(u.side), 10);
    }
    this.hud.refreshStatus?.();
    await Promise.all(dying.map(u => u.actor.die()));
  }

  // ------------------------------------------------------------ Hilfen für Animationen

  meleeSpot(src, tgt) {
    const gap = 0.85 + 0.55 * tgt.actor.scale + 0.3 * src.actor.scale;
    return { x: tgt.actor.group.position.x - src.actor.dir * gap, z: tgt.actor.group.position.z + 0.05 };
  }

  async meleeRun(src, tgt, dur = null) {
    const spot = this.meleeSpot(src, tgt);
    this.stage.focus(tgt.actor.point(0.5), 0.16, 0.5);
    await src.actor.walkTo(spot.x, spot.z, dur, { run: true });
  }

  muzzle(src) {
    const w = src.actor.rig.weapon;
    if (w) { w.updateWorldMatrix(true, false); return new THREE.Vector3().setFromMatrixPosition(w.matrixWorld); }
    return src.actor.point(0.6, 0.5);
  }

  // ------------------------------------------------------------ Helden-Fähigkeiten

  async heroAttack(src, tgt) {
    if (!tgt?.alive) tgt = this.pickTarget(src);
    if (!tgt) return;
    const a = src.actor;
    switch (src.id) {
      case 'borin': {
        await this.meleeRun(src, tgt);
        const t = this.timing(src, tgt);
        await a.swing('R', t.w ?? 0.22, 0.1);
        const q = await t.p;
        await this.dealDamage(src, tgt, 1.0, { melee: true, big: true, q });
        fx.dustRing(tgt.actor.group.position, 12, 3);
        if (tgt.hp > 0 && !blocked(q) && Math.random() < 0.25) this.stun(tgt);
        await wait(0.2);
        await a.goHome();
        break;
      }
      case 'flint': {
        await this.meleeRun(src, tgt);
        for (let i = 0; i < 3; i++) {
          const arm = i % 2 ? 'L' : 'R';
          if (!tgt.alive || tgt.hp <= 0) break;
          const t = this.timing(src, tgt, i === 2 ? 0.55 : 0.42);
          await a.swing(arm, t.w ?? 0.08, t.w ? 0.1 : 0.06);
          await this.dealDamage(src, tgt, i === 2 ? 0.55 : 0.4, { melee: true, big: i === 2, q: await t.p });
          a.lower(arm, 0.1);
          await wait(0.05);
        }
        await wait(0.15);
        await a.goHome();
        break;
      }
      case 'lyra': {
        const t = this.timing(src, tgt);
        await a.aim('R', t.w ? t.w + 0.1 : 0.2);
        const q = await t.p;
        sfx('laser');
        const from = this.muzzle(src);
        const to = tgt.actor.point(0.55);
        fx.flashBurst(from, 0x6ffff0, 1.2);
        fx.beam(from, to, 0x5ff6e6, 0.14, 0.35);
        await wait(0.08);
        await this.dealDamage(src, tgt, 0.9, { q });
        fx.magicBurst(to, 0x6ffff0, 10);
        await wait(0.25);
        await a.lower('R');
        break;
      }
      case 'kipp': {
        await a.swing('R', 0.18, 0.08);
        sfx('throw');
        const bomb = makeBomb(0.22);
        const to = tgt.actor.point(0.4);
        const t = this.timing(src, tgt, 0.7);
        await fx.projectile(bomb, this.muzzle(src), to, { dur: t.w ? t.w + 0.1 : 0.55, arc: 2.6, spin: 8, trailFn: p => fx.trail(p, 0xffb22a, 0.15, 0.25) });
        const q = await t.p;
        sfx('boom');
        fx.explosion(to, 0.8);
        fx.shake(0.35);
        await this.dealDamage(src, tgt, 0.8, { big: true, q });
        for (const o of this.foes(src)) if (o !== tgt) this.dealDamage(src, o, 0.4, { q, chain: true });
        await wait(0.3);
        a.lower('R');
        break;
      }
      case 'vex': {
        const t = this.timing(src, tgt, 0.7);
        await a.aim('R', 0.25);
        await wait(t.w ? Math.max(0.05, t.w - 0.15) : 0.12);
        const q = await t.p;
        sfx('shot');
        const from = this.muzzle(src);
        const to = tgt.actor.point(0.6);
        fx.flashBurst(from, 0xff4fa3, 1.4);
        fx.beam(from, to, 0xff4fa3, 0.05, 0.2);
        a.group.position.x -= a.dir * 0.25;
        tween(a.group.position, { x: a.home.x }, 0.3, Ease.outQuad);
        const mult = tgt.st.mark > 0 ? 2.4 : 1.2;
        await this.dealDamage(src, tgt, mult, { crit: 0.35, q });
        await wait(0.25);
        await a.lower('R');
        break;
      }
    }
  }

  async heroSupport(src, tgt) {
    const a = src.actor;
    if (!tgt?.alive) tgt = src;
    switch (src.id) {
      case 'borin': {
        await a.raiseBoth(0.18);
        sfx('shield');
        const amount = src.maxHp * 0.3;
        fx.magicBurst(tgt.actor.point(0.6), 0x6fd6ff, 18);
        this.addShield(tgt, amount);
        src.st.taunt = 1;
        fx.floatText(src.actor.point(1.35), 'SPOTT!', 'status');
        await wait(0.35);
        a.lower('R'); a.lower('L');
        break;
      }
      case 'flint': {
        await a.raiseBoth(0.15);
        sfx('buff');
        fx.shake(0.1);
        tgt.st.atkUp = 2;
        fx.floatText(tgt.actor.point(1.2), '+40% ANGRIFF', 'status');
        fx.magicBurst(tgt.actor.point(0.6), 0xff7a3a, 20);
        tgt.actor.flash(0xff7a3a, 0.8);
        await wait(0.35);
        a.lower('R'); a.lower('L');
        break;
      }
      case 'lyra': {
        await a.aim('R', 0.2);
        sfx('heal');
        fx.beam(this.muzzle(src), tgt.actor.point(0.55), 0x6dffb0, 0.1, 0.4);
        await wait(0.1);
        this.heal(tgt, src.atk * 2.0 * (src.st.atkUp > 0 ? 1.4 : 1));
        tgt.st.burn = 0; tgt.st.stun = 0; tgt.actor.stunned = false;
        await wait(0.3);
        a.lower('R');
        break;
      }
      case 'kipp': {
        await a.swing('R', 0.12, 0.08);
        sfx('metal');
        tgt.st.spikes = 2;
        fx.sparks(tgt.actor.point(0.6), 0xb0ffb0, 18, 4);
        fx.floatText(tgt.actor.point(1.2), 'STACHELPANZER', 'status');
        tgt.actor.flash(0x9dff9d, 0.6);
        await wait(0.3);
        a.lower('R');
        break;
      }
      case 'vex': {
        await a.aim('R', 0.15);
        sfx('swoosh');
        fx.smoke(tgt.actor.point(0.4), 0x9a8fb8, 14, 1, 0.9);
        tgt.st.dodge = 2;
        fx.floatText(tgt.actor.point(1.2), 'NEBEL', 'status');
        await wait(0.35);
        a.lower('R');
        break;
      }
    }
  }

  stun(u) {
    if (!u.alive || u.boss && Math.random() < 0.5) return;
    u.st.stun = 1;
    u.actor.stunned = true;
    fx.floatText(u.actor.point(1.3), 'BETÄUBT', 'status');
  }

  async ultimate(src) {
    const a = src.actor;
    const H = HEROES[src.id];
    sfx('turbo');
    await this.stage.focus(a.point(0.5), 0.45, 0.3);
    const mash = this.isHuman(src.side) && save.settings.timing;
    const [, taps] = await Promise.all([this.hud.cutIn(src, H.ult.name, mash ? 1.9 : 1.0), mash ? this.hud.mash(1.8) : 0]);
    this.ultSrc = src;
    this.ultPower = 1 + Math.min(taps, 12) / 12 * 0.4;
    if (this.isHuman(src.side)) track('ult');
    const foes = this.foes(src);
    switch (src.id) {
      case 'borin': {
        const cx = foes.reduce((s, f) => s + f.actor.group.position.x, 0) / foes.length - a.dir * 1.2;
        this.stage.unfocus(0.5);
        await a.raiseBoth(0.15);
        await a.jump(4.2, 0.75, cx);
        sfx('stomp'); sfx('boom');
        fx.shake(0.9);
        fx.screenFlash('#fff2c0', 200, 0.5);
        fx.dustRing(a.group.position, 36, 9);
        fx.explosion(new THREE.Vector3(cx, 0.3, 0), 1.0);
        for (const f of foes) {
          this.dealDamage(src, f, 1.2, { big: true });
          if (f.alive) this.stun(f);
          tween(f.actor.group.position, { y: 0.8 }, 0.15, Ease.outQuad).then(() => tween(f.actor.group.position, { y: 0 }, 0.3, Ease.outBounce));
        }
        await wait(0.6);
        a.lower('R'); a.lower('L');
        await a.jump(1.5, 0.5, a.home.x);
        break;
      }
      case 'flint': {
        this.stage.unfocus(0.5);
        await a.raiseBoth(0.12);
        sfx('rocket');
        fx.smoke(a.point(0.2), 0x888090, 12, 2, 0.8);
        await tween(a.group.position, { y: 9 }, 0.45, Ease.inQuad);
        for (let w = 0; w < 3; w++) {
          const alive = this.foes(src);
          if (!alive.length) break;
          await Promise.all(alive.map(async (f, i) => {
            await wait(i * 0.07);
            const r = makeRocket();
            const to = f.actor.point(0.4);
            const from = new THREE.Vector3(to.x - a.dir * 3 + rand(-1, 1), 10, to.z);
            sfx('rocket');
            await fx.projectile(r, from, to, { dur: 0.38, arc: 0, trailFn: p => { fx.trail(p, 0xff8a2a, 0.28, 0.25); fx.trail(p, 0x777777, 0.35, 0.6, 'puff'); } });
            fx.explosion(to, 0.7);
            sfx('boom');
            fx.shake(0.3);
            await this.dealDamage(src, f, 0.55, { big: true });
            if (f.alive) { f.st.burn = 2; f.st.burnDmg = src.atk * 0.3; }
          }));
          await wait(0.1);
        }
        a.group.position.x = a.home.x;
        await tween(a.group.position, { y: 0 }, 0.4, Ease.outBounce);
        sfx('land');
        a.lower('R'); a.lower('L');
        break;
      }
      case 'lyra': {
        await a.raiseBoth(0.2);
        await tween(a.group.position, { y: 1.2 }, 0.35, Ease.outQuad);
        sfx('heal'); sfx('shield');
        fx.screenFlash('#b6ffe6', 250, 0.45);
        fx.healBurst(a.point(0.6), 0x6dffb0);
        for (const al of this.allies(src)) {
          this.heal(al, al.maxHp * 0.4 * this.ultPower);
          this.addShield(al, al.maxHp * 0.15);
          al.st.burn = 0; al.st.stun = 0; al.actor.stunned = false;
        }
        await wait(0.6);
        await this.stage.unfocus(0.4);
        await tween(a.group.position, { y: 0 }, 0.35, Ease.inOutQuad);
        a.lower('R'); a.lower('L');
        break;
      }
      case 'kipp': {
        this.stage.unfocus(0.5);
        await a.raiseBoth(0.2);
        const bomb = makeBomb(0.7);
        const cx = foes.reduce((s, f) => s + f.actor.group.position.x, 0) / foes.length;
        const to = new THREE.Vector3(cx, 0.7, 0);
        sfx('throw');
        await fx.projectile(bomb, a.point(1.2), to, { dur: 0.9, arc: 4.5, spin: 5, trailFn: p => fx.trail(p, 0xffb22a, 0.3, 0.3) });
        sfx('boom'); sfx('stomp');
        await fx.slowMo(0.3, 0.25);
        fx.explosion(to, 2.0);
        fx.shake(1.0);
        fx.screenFlash('#ffd27a', 250, 0.6);
        for (const f of foes) this.dealDamage(src, f, 2.0, { big: true });
        await wait(0.8);
        a.lower('R'); a.lower('L');
        break;
      }
      case 'vex': {
        this.stage.unfocus(0.5);
        for (const f of foes) {
          f.st.mark = 2;
          fx.floatText(f.actor.point(1.3), 'MARKIERT', 'status');
          fx.magicBurst(f.actor.point(0.6), 0xff4fa3, 10);
        }
        sfx('buff');
        await wait(0.4);
        await a.aim('R', 0.15);
        for (const f of foes) {
          if (!f.alive) continue;
          sfx('shot');
          const from = this.muzzle(src);
          const to = f.actor.point(0.6);
          fx.flashBurst(from, 0xff4fa3, 1.4);
          fx.beam(from, to, 0xff4fa3, 0.06, 0.2);
          await this.dealDamage(src, f, 1.0, { crit: 0.5 });
          await wait(0.18);
        }
        await a.lower('R');
        break;
      }
    }
    this.ultSrc = null;
    if (this.stage.focusState && !this.killcam) await this.stage.unfocus(0.3);
  }

  // ------------------------------------------------------------ Schaf-Aktionen

  async sheepAct(u) {
    const a = u.actor;
    switch (u.ai) {
      case 'melee': {
        const t = this.pickTarget(u);
        await this.meleeRun(u, t);
        const tm = this.timing(u, t);
        await a.swing('R', tm.w ?? 0.18, 0.1);
        await this.dealDamage(u, t, 1.0, { melee: true, q: await tm.p });
        await wait(0.1);
        await a.goHome();
        break;
      }
      case 'charge': {
        const t = this.pickTarget(u, 'front');
        await a.swing();
        const tm = this.timing(u, t, 0.7);
        await this.meleeRun(u, t, tm.w ? tm.w + 0.1 : null);
        await this.dealDamage(u, t, 1.25, { melee: true, big: true, q: await tm.p });
        fx.dustRing(t.actor.group.position, 10, 3);
        await wait(0.1);
        await a.goHome();
        break;
      }
      case 'ranged': {
        const t = this.pickTarget(u);
        await a.swing();
        sfx('throw');
        const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 0), mat(0x8a8580, { rough: 0.9, flat: true }));
        const tm = this.timing(u, t, 0.7);
        await fx.projectile(rock, a.point(0.6, 0.4), t.actor.point(0.6), { dur: tm.w ? tm.w + 0.1 : 0.45, arc: 1.6, spin: 12 });
        await this.dealDamage(u, t, 1.0, { q: await tm.p });
        break;
      }
      case 'healer': {
        const hurt = this.allies(u).filter(x => x.hp / x.maxHp < 0.65).sort((x, y) => x.hp / x.maxHp - y.hp / y.maxHp)[0];
        if (hurt) {
          await a.swing();
          sfx('heal');
          fx.beam(a.point(0.9, 0.5), hurt.actor.point(0.6), 0xd36bff, 0.1, 0.35);
          await wait(0.1);
          this.heal(hurt, u.atk * 1.6);
        } else {
          const t = this.pickTarget(u);
          const tm = this.timing(u, t);
          await a.swing('R', tm.w ?? 0.18, 0.1);
          const q = await tm.p;
          sfx('laser');
          fx.beam(a.point(0.9, 0.5), t.actor.point(0.6), 0xd36bff, 0.1, 0.3);
          fx.magicBurst(t.actor.point(0.6), 0xd36bff, 14);
          await this.dealDamage(u, t, 0.6, { q });
          if (t.alive && !blocked(q)) { t.st.burn = 2; t.st.burnDmg = u.atk * 0.4; fx.floatText(t.actor.point(1.3), 'VERFLUCHT', 'status'); }
        }
        break;
      }
      case 'bomber': {
        if (u.st.fuse <= 0) {
          u.st.fuse = 1;
          sfx('chestShake');
          fx.floatText(a.point(1.3), 'ZÜNDET!', 'status');
          a.rig.extra.spark?.scale.setScalar(2);
          a.flash(0xff5a1a, 1);
          await a.squashTo(0.8, 0.1);
          await a.squashTo(1, 0.2);
          break;
        }
        const t = this.pickTarget(u);
        await this.meleeRun(u, t);
        a.flash(0xffffff, 1);
        const tm = this.timing(u, t);
        await a.squashTo(1.35, tm.w ? tm.w + 0.1 : 0.12);
        const q = await tm.p;
        sfx('boom');
        fx.explosion(a.point(0.5), 1.3);
        fx.shake(0.6);
        await this.dealDamage(u, t, 1.6, { big: true, q });
        for (const o of this.foes(u)) if (o !== t) this.dealDamage(u, o, 0.5, { q });
        u.hp = 0;
        a.group.visible = false;
        u.alive = false;
        a.alive = false;
        this.stats.kills++;
        track('sheep');
        break;
      }
      case 'assassin': {
        const t = this.pickTarget(u, 'low');
        fx.smoke(a.point(0.4), 0x2c2a35, 10, 1, 0.7);
        sfx('swoosh');
        a.group.visible = false;
        await wait(0.2);
        const spot = this.meleeSpot(u, t);
        a.group.position.set(spot.x, 0, spot.z);
        a.group.visible = true;
        fx.smoke(a.point(0.4), 0x2c2a35, 10, 1, 0.7);
        const tm = this.timing(u, t, 0.5);
        await a.swing('R', tm.w ?? 0.18, 0.1);
        await this.dealDamage(u, t, 1.0, { melee: true, q: await tm.p });
        await wait(0.15);
        fx.smoke(a.point(0.4), 0x2c2a35, 8, 1, 0.6);
        a.group.position.copy(a.home);
        fx.smoke(a.point(0.4), 0x2c2a35, 8, 1, 0.6);
        break;
      }
      case 'freezer': {
        const t = this.pickTarget(u);
        const tm = this.timing(u, t);
        await a.swing('R', tm.w ?? 0.18, 0.1);
        const q = await tm.p;
        sfx('laser');
        fx.beam(a.point(0.7, 0.5), t.actor.point(0.55), 0x9fe8ff, 0.14, 0.35);
        await wait(0.1);
        fx.magicBurst(t.actor.point(0.6), 0xcff3ff, 16);
        await this.dealDamage(u, t, 0.9, { q });
        if (t.alive && !blocked(q) && Math.random() < 0.35) this.stun(t);
        break;
      }
      case 'runner': {
        if (u.turns === 0) {
          sfx('baa');
          fx.floatText(a.point(1.3), 'MÄH-HAHA!', 'status');
          await a.jump(0.9, 0.35);
          break;
        }
        fx.floatText(a.point(1.3), 'TSCHÜSS!', 'status');
        sfx('swoosh');
        await a.walkTo(a.x + 10, a.group.position.z, 0.8, { run: true });
        u.alive = false;
        a.alive = false;
        a.group.visible = false;
        break;
      }
      case 'boss_bock': await this.bossBock(u); break;
      case 'boss_hexe': await this.bossHexe(u); break;
      case 'boss_baron': await this.bossBaron(u); break;
    }
    u.turns++;
  }

  // Mittleres Ziel: dort erscheint der Ring bei Flächenangriffen.
  middle(u) { const f = this.foes(u); return f[Math.floor(f.length / 2)]; }

  async bossBock(u) {
    const a = u.actor;
    if (u.turns % 3 === 0) {
      // Stampfen: alle treffen.
      fx.floatText(a.point(1.1), 'STAMPFEN!', 'status');
      const tm = this.timing(u, this.middle(u), 0.8);
      await a.jump(2.2, tm.w ? Math.max(0.3, tm.w - 0.16) : 0.55);
      const q = await tm.p;
      sfx('stomp');
      fx.shake(0.8);
      fx.dustRing(a.group.position, 34, 8);
      for (const t of this.foes(u)) {
        this.dealDamage(u, t, 0.8, { big: true, q });
        if (t.alive && !blocked(q) && Math.random() < 0.3) this.stun(t);
      }
      await wait(0.5);
    } else {
      const t = this.pickTarget(u, 'front');
      await a.swing();
      const tm = this.timing(u, t, 0.7);
      await this.meleeRun(u, t, tm.w ? tm.w + 0.1 : null);
      await this.dealDamage(u, t, 1.4, { melee: true, big: true, q: await tm.p });
      fx.dustRing(t.actor.group.position, 14, 4);
      await wait(0.15);
      await a.goHome();
    }
  }

  async bossHexe(u) {
    const a = u.actor;
    const pattern = u.turns % 3;
    if (pattern === 1 && this.side('right').length < 3) {
      fx.floatText(a.point(1.1), 'HERBEI, MEINE LÄMMER!', 'status');
      await a.swing();
      sfx('baa');
      fx.magicBurst(a.point(0.9, 0.5), 0x8dff5a, 26);
      const add = this.side('right').length === 1 ? ['bombe', 'wolle'] : ['wolle'];
      await this.spawnWave(add.map(id => ({ kind: 'sheep', id, level: this.enemyLevel, mul: u.mul })));
    } else if (pattern === 0) {
      fx.floatText(a.point(1.1), 'FLUCH!', 'status');
      const tm = this.timing(u, this.middle(u), 0.7);
      await a.swing('R', tm.w ?? 0.18, 0.1);
      const q = await tm.p;
      sfx('laser');
      fx.screenFlash('#3a1f5a', 250, 0.4);
      for (const t of this.foes(u)) {
        fx.magicBurst(t.actor.point(0.6), 0x8dff5a, 12);
        this.dealDamage(u, t, 0.5, { q });
        if (t.alive && !blocked(q)) { t.st.burn = 2; t.st.burnDmg = u.atk * 0.35; }
      }
      await wait(0.5);
    } else {
      const t = this.pickTarget(u, 'low');
      const tm = this.timing(u, t);
      await a.swing('R', tm.w ?? 0.18, 0.1);
      const q = await tm.p;
      sfx('laser');
      fx.beam(a.point(1.0, 0.5), t.actor.point(0.55), 0x8dff5a, 0.2, 0.4);
      await this.dealDamage(u, t, 1.3, { big: true, q });
    }
  }

  async bossBaron(u) {
    const a = u.actor;
    const pattern = u.turns % 3;
    if (pattern === 0) {
      fx.floatText(a.point(1.1), 'LASER-WOLLE!', 'status');
      const tm = this.timing(u, this.middle(u), 0.75);
      await a.squashTo(0.85, tm.w ? tm.w + 0.1 : 0.2);
      const q = await tm.p;
      sfx('laser');
      const from = this.muzzle(u);
      for (const t of this.foes(u)) {
        fx.beam(from, t.actor.point(0.55), 0xff3b3b, 0.18, 0.45);
        this.dealDamage(u, t, 0.85, { q });
      }
      fx.shake(0.4);
      await a.squashTo(1, 0.2);
      await wait(0.4);
    } else if (pattern === 1) {
      fx.floatText(a.point(1.1), 'RAKETEN!', 'status');
      for (let i = 0; i < 3; i++) {
        const t = this.pickTarget(u);
        if (!t || this.over) break;
        const r = makeRocket(0xff3b3b);
        const to = t.actor.point(0.45);
        sfx('rocket');
        const tm = this.timing(u, t, 0.6);
        await fx.projectile(r, this.muzzle(u), to, { dur: tm.w ? tm.w + 0.1 : 0.4, arc: 2.5, trailFn: p => { fx.trail(p, 0xff3b3b, 0.25, 0.25); fx.trail(p, 0x666666, 0.3, 0.5, 'puff'); } });
        fx.explosion(to, 0.6);
        sfx('boom');
        await this.dealDamage(u, t, 0.7, { big: true, q: await tm.p });
        await this.cleanupDead();
      }
    } else {
      fx.floatText(a.point(1.1), 'REPARATUR!', 'status');
      sfx('shield');
      this.heal(u, u.maxHp * 0.04);
      this.addShield(u, u.maxHp * 0.08);
      const t = this.pickTarget(u, 'front');
      await this.meleeRun(u, t);
      const tm = this.timing(u, t);
      await a.swing('R', tm.w ?? 0.18, 0.1);
      await this.dealDamage(u, t, 1.2, { melee: true, big: true, q: await tm.p });
      await a.goHome();
    }
  }

  // ------------------------------------------------------------ Ende

  async finish(win) {
    this.over = true;
    this.inputSide = null;
    for (const u of this.units) u.actor.setRing(null);
    const dead = this.units.filter(u => u.side === 'left' && !u.alive).length;
    const stars = win ? (dead === 0 ? 3 : dead === 1 ? 2 : 1) : 0;
    if (win) {
      sfx('victory');
      fx.confetti(new THREE.Vector3(-3, 3, 0), 70);
      this.side('left').forEach((u, i) => u.actor.celebrate(i * 0.12));
    } else if (!this.fled) {
      sfx('defeat');
      this.side('right').forEach((u, i) => u.actor.celebrate?.(i * 0.12));
    }
    await waitReal(win ? 1.4 : 1.0);
    return { win, stars, waves: this.wavesCleared, bonusCoins: this.bonusCoins, maxCombo: this.maxCombo, fled: this.fled, dead, rounds: this.round, kills: this.stats.kills, leftIds: this.units.filter(u => u.side === 'left').map(u => u.id), winner: win ? 'left' : 'right' };
  }

  flee() {
    this.fled = true;
    this.over = true;
    // Läuft gerade eine Aktion, beendet checkHumanDone() den Zug danach.
    if (!this.busy) this.endHumanTurn?.();
  }
}

// Perfekt geblockt: keine Nebenwirkungen wie Betäubung oder Fluch.
function blocked(q) { return q?.kind === 'def' && q.grade === 'perfect'; }

// ---------------------------------------------------------------- Projektil-Modelle

function makeBomb(r) {
  const g = new THREE.Group();
  g.add(sphere(r, mat(0x24242c, { metal: 0.6, rough: 0.3 }), 0.02));
  g.add(at(cyl(r * 0.12, r * 0.12, r * 0.6, mat(0x8a6a3a), 0), 0, r * 1.1, 0));
  g.add(at(sphere(r * 0.25, glow(0xffb22a, 3.5), 0), 0, r * 1.45, 0));
  return g;
}

function makeRocket(color = 0xe24a2f) {
  const g = new THREE.Group();
  const body = rot(cyl(0.09, 0.09, 0.5, mat(color, { metal: 0.4 }), 0.012), 0, 0, Math.PI / 2);
  const tip = at(rot(cone(0.09, 0.2, mat(0xffc23d), 0.01), 0, 0, -Math.PI / 2), 0.35, 0, 0);
  g.add(body, tip);
  return g;
}
