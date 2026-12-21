import * as THREE from 'three';
import { HEROES } from '../data/heroes.js';
import { ENEMIES, enemyStats } from '../data/enemies.js';
import { buildRobot } from '../models/robots.js';
import { buildSheep } from '../models/sheep.js';
import { mat, glow, sphere, cyl, cone, box, at, rot } from '../models/common.js';
import { Actor } from './actor.js';
import * as fx from '../engine/fx.js';
import { sfx, playMusic } from '../engine/audio.js';
import { wait, waitReal, tween, animate, Ease, rand, pick, clock } from '../engine/tween.js';

// Rundenbasierter Kampf im Stil "links gegen rechts".
// Jede Seite hat einen Controller: 'human' oder 'ai'.

const TURBO_MAX = 100;
let uidCounter = 1;

export class Battle {
  constructor({ stage, hud, mode = 'story', level = null, left, right = null, waves = null, enemyLevel = 1, controllers = { left: 'human', right: 'ai' }, names = {} }) {
    this.stage = stage;
    this.hud = hud;
    this.mode = mode;
    this.level = level;
    this.leftDefs = left;
    this.rightDefs = right;
    this.waves = waves;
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
      const st = enemyStats(def.id, def.level);
      base = { name: e.name, maxHp: st.hp, atk: st.atk, armor: e.armor || 0, crit: e.crit || 0.05, ai: e.ai, boss: !!e.boss };
    }
    const actor = new Actor(rig, side, this.stage.scene);
    this.stage.actors.push(actor);
    const u = {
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
    let x = 2.0 * k;
    list.forEach((u, i) => {
      const w = 1.75 * u.actor.scale * k;
      x += w / 2;
      const z = i % 2 === 0 ? 0.35 : -0.55;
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
    for (this.waveIndex = 0; this.waveIndex < waveDefs.length; this.waveIndex++) {
      if (this.waveIndex > 0) {
        // Kleine Verschnaufpause zwischen den Wellen.
        await wait(0.3);
        this.hud.banner(`Welle ${this.waveIndex + 1}/${waveDefs.length}`, '', 1.1);
        await this.heroesReposition();
      } else if (waveDefs.length > 1) this.hud.waveLabel(1, waveDefs.length);
      await this.spawnWave(waveDefs[this.waveIndex]);
      this.hud.waveLabel(this.waveIndex + 1, waveDefs.length);
      const storyWave = this.level?.boss ? waveDefs.length - 1 : 0;
      if (this.level?.before && this.waveIndex === storyWave) await this.story(this.level.before);
      const res = await this.fightWave();
      if (res === 'lose' || res === 'fled') return this.finish(false);
    }
    return this.finish(true);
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
    this.busy = false;
    await this.cleanupDead();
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
      await this.cleanupDead();
      await wait(0.12);
    }
  }

  pickTarget(u, prefer = 'random') {
    let foes = this.foes(u);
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

  // ------------------------------------------------------------ Schaden & Heilung

  async dealDamage(src, tgt, mult, { crit = src.crit, melee = false, big = false, silent = false, noTurbo = false } = {}) {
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
    const isCrit = Math.random() < crit;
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
    if (melee && tgt.st.spikes > 0 && src.alive) {
      const back = Math.round(dmg * 0.6);
      src.hp = Math.max(0, src.hp - back);
      fx.floatText(src.actor.point(1.0), `-${back}`, 'dmg');
      fx.sparks(src.actor.point(0.6), 0xb0ffb0, 10, 4);
      src.actor.hurt(false);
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
      if (u.side === 'right' && u.kind === 'sheep') this.stats.kills++;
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

  async meleeRun(src, tgt) {
    const spot = this.meleeSpot(src, tgt);
    await src.actor.walkTo(spot.x, spot.z, null, { run: true });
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
        const swing = a.swing('R', 0.22, 0.09);
        await swing;
        await this.dealDamage(src, tgt, 1.0, { melee: true, big: true });
        fx.dustRing(tgt.actor.group.position, 12, 3);
        if (tgt.alive && Math.random() < 0.25) this.stun(tgt);
        await wait(0.2);
        await a.goHome();
        break;
      }
      case 'flint': {
        await this.meleeRun(src, tgt);
        for (let i = 0; i < 3; i++) {
          const arm = i % 2 ? 'L' : 'R';
          await a.swing(arm, 0.08, 0.06);
          if (!tgt.alive) break;
          await this.dealDamage(src, tgt, i === 2 ? 0.55 : 0.4, { melee: true, big: i === 2 });
          a.lower(arm, 0.1);
          await wait(0.05);
        }
        await wait(0.15);
        await a.goHome();
        break;
      }
      case 'lyra': {
        await a.aim('R', 0.2);
        sfx('laser');
        const from = this.muzzle(src);
        const to = tgt.actor.point(0.55);
        fx.flashBurst(from, 0x6ffff0, 1.2);
        fx.beam(from, to, 0x5ff6e6, 0.14, 0.35);
        await wait(0.08);
        await this.dealDamage(src, tgt, 0.9);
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
        await fx.projectile(bomb, this.muzzle(src), to, { dur: 0.55, arc: 2.6, spin: 8, trailFn: p => fx.trail(p, 0xffb22a, 0.15, 0.25) });
        sfx('boom');
        fx.explosion(to, 0.8);
        fx.shake(0.35);
        await this.dealDamage(src, tgt, 0.8, { big: true });
        for (const o of this.foes(src)) if (o !== tgt) this.dealDamage(src, o, 0.4, { silent: false });
        await wait(0.3);
        a.lower('R');
        break;
      }
      case 'vex': {
        await a.aim('R', 0.25);
        await wait(0.12);
        sfx('shot');
        const from = this.muzzle(src);
        const to = tgt.actor.point(0.6);
        fx.flashBurst(from, 0xff4fa3, 1.4);
        fx.beam(from, to, 0xff4fa3, 0.05, 0.2);
        a.group.position.x -= a.dir * 0.25;
        tween(a.group.position, { x: a.home.x }, 0.3, Ease.outQuad);
        const mult = tgt.st.mark > 0 ? 2.4 : 1.2;
        await this.dealDamage(src, tgt, mult, { crit: 0.35 });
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
    await this.hud.cutIn(src, H.ult.name);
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
          this.heal(al, al.maxHp * 0.4);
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
    if (this.stage.focusState) await this.stage.unfocus(0.3);
  }

  // ------------------------------------------------------------ Schaf-Aktionen

  async sheepAct(u) {
    const a = u.actor;
    switch (u.ai) {
      case 'melee': {
        const t = this.pickTarget(u);
        await this.meleeRun(u, t);
        await a.swing();
        await this.dealDamage(u, t, 1.0, { melee: true });
        await wait(0.1);
        await a.goHome();
        break;
      }
      case 'charge': {
        const t = this.pickTarget(u, 'front');
        await a.swing();
        await this.meleeRun(u, t);
        await this.dealDamage(u, t, 1.25, { melee: true, big: true });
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
        await fx.projectile(rock, a.point(0.6, 0.4), t.actor.point(0.6), { dur: 0.45, arc: 1.6, spin: 12 });
        await this.dealDamage(u, t, 1.0);
        break;
      }
      case 'healer': {
        const hurt = this.allies(u).filter(x => x.hp / x.maxHp < 0.65).sort((x, y) => x.hp / x.maxHp - y.hp / y.maxHp)[0];
        await a.swing();
        if (hurt) {
          sfx('heal');
          fx.beam(a.point(0.9, 0.5), hurt.actor.point(0.6), 0xd36bff, 0.1, 0.35);
          await wait(0.1);
          this.heal(hurt, u.atk * 1.6);
        } else {
          const t = this.pickTarget(u);
          sfx('laser');
          fx.beam(a.point(0.9, 0.5), t.actor.point(0.6), 0xd36bff, 0.1, 0.3);
          fx.magicBurst(t.actor.point(0.6), 0xd36bff, 14);
          await this.dealDamage(u, t, 0.6);
          if (t.alive) { t.st.burn = 2; t.st.burnDmg = u.atk * 0.4; fx.floatText(t.actor.point(1.3), 'VERFLUCHT', 'status'); }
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
        sfx('boom');
        fx.explosion(a.point(0.5), 1.3);
        fx.shake(0.6);
        await this.dealDamage(u, t, 1.6, { big: true });
        for (const o of this.foes(u)) if (o !== t) this.dealDamage(u, o, 0.5);
        u.hp = 0;
        a.group.visible = false;
        u.alive = false;
        a.alive = false;
        this.stats.kills++;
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
        await a.swing();
        await this.dealDamage(u, t, 1.0, { melee: true });
        await wait(0.15);
        fx.smoke(a.point(0.4), 0x2c2a35, 8, 1, 0.6);
        a.group.position.copy(a.home);
        fx.smoke(a.point(0.4), 0x2c2a35, 8, 1, 0.6);
        break;
      }
      case 'freezer': {
        const t = this.pickTarget(u);
        await a.swing();
        sfx('laser');
        fx.beam(a.point(0.7, 0.5), t.actor.point(0.55), 0x9fe8ff, 0.14, 0.35);
        await wait(0.1);
        fx.magicBurst(t.actor.point(0.6), 0xcff3ff, 16);
        await this.dealDamage(u, t, 0.9);
        if (t.alive && Math.random() < 0.35) this.stun(t);
        break;
      }
      case 'boss_bock': await this.bossBock(u); break;
      case 'boss_hexe': await this.bossHexe(u); break;
      case 'boss_baron': await this.bossBaron(u); break;
    }
    u.turns++;
  }

  async bossBock(u) {
    const a = u.actor;
    if (u.turns % 3 === 0) {
      // Stampfen: alle treffen.
      fx.floatText(a.point(1.1), 'STAMPFEN!', 'status');
      await a.jump(2.2, 0.55);
      sfx('stomp');
      fx.shake(0.8);
      fx.dustRing(a.group.position, 34, 8);
      for (const t of this.foes(u)) {
        this.dealDamage(u, t, 0.8, { big: true });
        if (t.alive && Math.random() < 0.3) this.stun(t);
      }
      await wait(0.5);
    } else {
      const t = this.pickTarget(u, 'front');
      await a.swing();
      await this.meleeRun(u, t);
      await this.dealDamage(u, t, 1.4, { melee: true, big: true });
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
      await this.spawnWave(add.map(id => ({ kind: 'sheep', id, level: this.enemyLevel })));
    } else if (pattern === 0) {
      fx.floatText(a.point(1.1), 'FLUCH!', 'status');
      await a.swing();
      sfx('laser');
      fx.screenFlash('#3a1f5a', 250, 0.4);
      for (const t of this.foes(u)) {
        fx.magicBurst(t.actor.point(0.6), 0x8dff5a, 12);
        this.dealDamage(u, t, 0.5);
        if (t.alive) { t.st.burn = 2; t.st.burnDmg = u.atk * 0.35; }
      }
      await wait(0.5);
    } else {
      const t = this.pickTarget(u, 'low');
      await a.swing();
      sfx('laser');
      fx.beam(a.point(1.0, 0.5), t.actor.point(0.55), 0x8dff5a, 0.2, 0.4);
      await this.dealDamage(u, t, 1.3, { big: true });
    }
  }

  async bossBaron(u) {
    const a = u.actor;
    const pattern = u.turns % 3;
    if (pattern === 0) {
      fx.floatText(a.point(1.1), 'LASER-WOLLE!', 'status');
      await a.squashTo(0.9, 0.2);
      sfx('laser');
      const from = this.muzzle(u);
      for (const t of this.foes(u)) {
        fx.beam(from, t.actor.point(0.55), 0xff3b3b, 0.18, 0.45);
        this.dealDamage(u, t, 0.85);
      }
      fx.shake(0.4);
      await a.squashTo(1, 0.2);
      await wait(0.4);
    } else if (pattern === 1) {
      fx.floatText(a.point(1.1), 'RAKETEN!', 'status');
      for (let i = 0; i < 3; i++) {
        const t = this.pickTarget(u);
        if (!t) break;
        const r = makeRocket(0xff3b3b);
        const to = t.actor.point(0.45);
        sfx('rocket');
        await fx.projectile(r, this.muzzle(u), to, { dur: 0.4, arc: 2.5, trailFn: p => { fx.trail(p, 0xff3b3b, 0.25, 0.25); fx.trail(p, 0x666666, 0.3, 0.5, 'puff'); } });
        fx.explosion(to, 0.6);
        sfx('boom');
        await this.dealDamage(u, t, 0.7, { big: true });
        await this.cleanupDead();
      }
    } else {
      fx.floatText(a.point(1.1), 'REPARATUR!', 'status');
      sfx('shield');
      this.heal(u, u.maxHp * 0.08);
      this.addShield(u, u.maxHp * 0.12);
      const t = this.pickTarget(u, 'front');
      await this.meleeRun(u, t);
      await a.swing();
      await this.dealDamage(u, t, 1.2, { melee: true, big: true });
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
    return { win, stars, fled: this.fled, dead, rounds: this.round, kills: this.stats.kills, leftIds: this.units.filter(u => u.side === 'left').map(u => u.id), winner: win ? 'left' : 'right' };
  }

  flee() {
    this.fled = true;
    this.over = true;
    this.endHumanTurn?.();
  }
}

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
