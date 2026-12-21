import { R, toScreen } from '../engine/renderer.js';
import { HEROES } from '../data/heroes.js';
import { ENEMIES } from '../data/enemies.js';
import { sfx } from '../engine/audio.js';
import { waitReal, every } from '../engine/tween.js';
import * as fx from '../engine/fx.js';
import { el, esc } from './dom.js';
import { ic } from './icons.js';

// Kampf-HUD: Balken über den Figuren, Turbo-Kern, Fähigkeiten, Dialoge, Eingabe.

export class Hud {
  constructor(root, { onPause, onAuto, onSpeed, speed = 1 } = {}) {
    this.root = root;
    this.cb = { onPause, onAuto, onSpeed };
    this.bars = new Map();
    root.innerHTML = `
      <div class="hud-fx"></div>
      <div class="hud-bars"></div>
      <svg class="hud-drag"><defs><marker id="arrowhead" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#fff"/></marker></defs><line x1="0" y1="0" x2="0" y2="0" marker-end="url(#arrowhead)"/></svg>
      <div class="hud-top">
        <button class="hbtn hud-pause" aria-label="Pause">${ic('pause')}</button>
        <div class="hud-wave"></div>
        <div class="hud-right">
          <button class="hbtn hud-auto">AUTO</button>
          <button class="hbtn hud-speed">1×</button>
        </div>
      </div>
      <div class="hud-toast"></div>
      <div class="hud-banner"><div class="hb-main"></div><div class="hb-sub"></div></div>
      <div class="hud-card"></div>
      <button class="turbo turbo-left"><svg viewBox="0 0 100 100"><circle class="tb-bg" cx="50" cy="50" r="44"/><circle class="tb-fill" cx="50" cy="50" r="44"/></svg><span class="tb-icon">${ic('bolt')}</span><span class="tb-label">TURBO</span></button>
      <button class="turbo turbo-right"><svg viewBox="0 0 100 100"><circle class="tb-bg" cx="50" cy="50" r="44"/><circle class="tb-fill" cx="50" cy="50" r="44"/></svg><span class="tb-icon">${ic('bolt')}</span><span class="tb-label">TURBO</span></button>
      <div class="hud-dialog"></div>
      <div class="hud-tutorial"><div class="tut-hand">${ic('hand')}</div><div class="tut-text"></div></div>
      <div class="hud-cutin"></div>
      <div class="hud-combo"><b></b><span>KOMBO</span><em></em></div>
      <div class="hud-shout"></div>
      <div class="hud-rings"></div>
      <div class="hud-mash"><b>TIPPEN! TIPPEN!</b><div><i></i></div></div>
      <div class="hud-bubbles"></div>
      <div class="hud-input"></div>
    `;
    this.$ = sel => root.querySelector(sel);
    fx.setFxLayer(this.$('.hud-fx'));
    this.$('.hud-pause').onclick = () => { sfx('click'); this.cb.onPause?.(); };
    this.$('.hud-auto').onclick = () => {
      sfx('click');
      const s = this.battle?.inputSide || (this.battle?.mode === 'duel' ? null : 'left');
      const side = s || 'left';
      if (!this.battle) return;
      this.battle.auto[side] = !this.battle.auto[side];
      if (this.battle.mode !== 'duel') this.battle.auto.left = this.battle.auto[side];
      this.$('.hud-auto').classList.toggle('on', this.battle.auto[side]);
      this.battle.checkHumanDone();
    };
    this.speed = speed;
    this.$('.hud-speed').textContent = speed + '×';
    this.$('.hud-speed').onclick = () => {
      sfx('click');
      this.speed = this.speed === 1 ? 2 : this.speed === 2 ? 3 : 1;
      this.$('.hud-speed').textContent = this.speed + '×';
      this.cb.onSpeed?.(this.speed);
    };
    for (const s of ['left', 'right']) {
      this.$(`.turbo-${s}`).onclick = () => { if (this.battle?.inputSide === s) this.battle.armTurbo(); else sfx('error'); };
    }
    this.setupInput();
    this.onKey = e => { if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat && this.quickTap) { e.preventDefault(); this.quickTap(); } };
    window.addEventListener('keydown', this.onKey);
    this.frame = () => this.update();
    R.onFrame.add(this.frame);
  }

  destroy() {
    R.onFrame.delete(this.frame);
    window.removeEventListener('keydown', this.onKey);
    this.battle = null;
    this.dead = true;
    this.root.innerHTML = '';
  }

  attach(battle) {
    this.battle = battle;
    this.$('.turbo-right').style.display = battle.controllers.right === 'human' ? '' : 'none';
    this.$('.turbo-left').style.display = battle.controllers.left === 'human' ? '' : 'none';
    this.showTurbo('left', 0);
    this.showTurbo('right', 0);
  }

  // ------------------------------------------------------------ Timing-Ring & Kombo

  // Zeigt einen Ring, der sich in dur Sekunden schließt. Ergebnis: perfect | good | miss | none.
  async ring(unit, kind, dur, ease = 1) {
    if (this.dead) return 'none';
    const node = el('div', `tring ${kind}`, '<i class="tr-out"></i><i class="tr-in"></i>');
    this.$('.hud-rings').appendChild(node);
    const out = node.querySelector('.tr-out');
    let t = 0, grade = null;
    this.quickTap = () => {
      if (t < 0.12 || grade) return;
      const rem = dur - t;
      grade = rem <= 0.085 * ease ? 'perfect' : rem <= 0.2 * ease ? 'good' : 'miss';
    };
    const mine = this.quickTap;
    await every(dt => {
      // Läuft in Spielzeit, aber vom Tempo-Knopf unabhängig.
      t += dt / fx.baseSpeed.v;
      const p = toScreen(unit.actor.point(0.5));
      node.style.transform = `translate(${p.x}px, ${p.y}px)`;
      out.style.transform = `scale(${1 + Math.max(0, 1 - t / dur) * 2.4})`;
      node.classList.toggle('hot', dur - t < 0.2 * ease);
      return !!grade || t >= dur + 0.1 || this.dead;
    });
    if (this.quickTap === mine) this.quickTap = null;
    grade ??= 'none';
    node.classList.add('done', grade);
    const label = { atk: { perfect: 'PERFEKT!', good: 'GUT!', miss: 'ZU FRÜH' }, def: { perfect: 'BLOCK!', good: 'ABGEWEHRT', miss: 'ZU FRÜH' } }[kind][grade];
    if (label) fx.floatText(unit.actor.point(1.45), label, 'grade ' + grade + ' ' + kind);
    setTimeout(() => node.remove(), 300);
    return grade;
  }

  // Zählt schnelle Tipper während der Turbo-Einblendung.
  async mash(dur) {
    if (this.dead) return 0;
    const box = this.$('.hud-mash');
    const bar = box.querySelector('i');
    let n = 0;
    bar.style.width = '0%';
    box.classList.add('show');
    this.quickTap = () => {
      n++;
      sfx('mash');
      fx.shake(0.05 + n * 0.01);
      bar.style.width = Math.min(100, n / 12 * 100) + '%';
      box.classList.toggle('max', n >= 12);
    };
    await waitReal(dur);
    this.quickTap = null;
    box.classList.remove('show', 'max');
    return n;
  }

  showCombo(n, bonus) {
    const c = this.$('.hud-combo');
    if (!c) return;
    if (n < 2) { c.classList.remove('show'); return; }
    c.querySelector('b').textContent = n + '×';
    c.querySelector('em').textContent = `+${Math.round(bonus * 100)} % Schaden`;
    c.style.setProperty('--heat', Math.min(1, n / 15));
    c.classList.remove('bump');
    void c.offsetWidth;
    c.classList.add('show', 'bump');
  }

  shout(text) {
    const s = this.$('.hud-shout');
    if (!s) return;
    s.textContent = text;
    s.classList.remove('show');
    void s.offsetWidth;
    s.classList.add('show');
  }

  hint(text) {
    if (this.dead) return;
    const h = el('div', 'hud-hint', esc(text));
    this.root.querySelector('.hud-hint')?.remove();
    this.root.appendChild(h);
    setTimeout(() => h.remove(), 1900);
  }

  removeUnit(u) {
    this.bars.get(u.uid)?.node.remove();
    this.bars.delete(u.uid);
  }

  // ------------------------------------------------------------ Balken

  ensureBar(u) {
    let b = this.bars.get(u.uid);
    if (b) return b;
    const node = el('div', `ubar ${u.side} ${u.boss ? 'boss' : ''}`);
    node.innerHTML = `
      <div class="ub-name">${esc(u.name)} <span class="ub-lvl">${u.level}</span></div>
      <div class="ub-hp"><div class="ub-lag"></div><div class="ub-fill"></div><div class="ub-shield"></div><span class="ub-num"></span></div>
      <div class="ub-status"></div>`;
    this.$('.hud-bars').appendChild(node);
    b = { node, fill: node.querySelector('.ub-fill'), lag: node.querySelector('.ub-lag'), shield: node.querySelector('.ub-shield'), num: node.querySelector('.ub-num'), status: node.querySelector('.ub-status'), lagV: 1 };
    this.bars.set(u.uid, b);
    return b;
  }

  refreshStatus() {
    if (!this.battle) return;
    for (const u of this.battle.units) {
      const b = this.ensureBar(u);
      const pct = Math.max(0, u.hp / u.maxHp);
      b.fill.style.width = pct * 100 + '%';
      b.fill.classList.toggle('low', pct < 0.3);
      b.shield.style.width = Math.min(1, u.shield / u.maxHp) * 100 + '%';
      b.num.textContent = `${Math.ceil(u.hp)}${u.shield > 0 ? ' +' + Math.round(u.shield) : ''}`;
      const icons = [];
      if (u.st.stun > 0 || u.skipStun) icons.push(`<i title="Betäubt">${ic('stun')}</i>`);
      if (u.st.burn > 0) icons.push(`<i title="Brennt">${ic('fire')}</i>`);
      if (u.st.mark > 0) icons.push(`<i title="Markiert">${ic('target')}</i>`);
      if (u.st.taunt > 0) icons.push(`<i title="Spott">${ic('taunt')}</i>`);
      if (u.st.atkUp > 0) icons.push(`<i title="Angriff +40 %">${ic('up')}</i>`);
      if (u.st.dodge > 0) icons.push(`<i title="Ausweichen">${ic('fog')}</i>`);
      if (u.st.spikes > 0) icons.push(`<i title="Stachelpanzer">${ic('spikes')}</i>`);
      if (u.st.fuse > 0) icons.push(`<i title="Explodiert gleich!">${ic('bomb')}</i>`);
      const html = icons.join('');
      if (b.icons !== html) { b.icons = html; b.status.innerHTML = html; }
      b.node.classList.toggle('dead', !u.alive);
      b.node.classList.toggle('acted', u.side === this.battle.inputSide && u.acted && u.alive);
    }
  }

  update() {
    if (!this.battle) return;
    const placed = [];
    for (const u of this.battle.units) {
      const b = this.ensureBar(u);
      const a = u.actor;
      if (!u.alive && !a.group.visible) { b.node.style.display = 'none'; continue; }
      b.node.style.display = '';
      const p = toScreen(a.point(1.0).setY(a.group.position.y + a.rig.height * (a.rig.kind === 'sheep' ? 1.0 : 1.03) + 0.15));
      // Balken, die sich überdecken würden, nach oben schieben (Breite und Höhe grob).
      const w = b.w ||= b.node.offsetWidth || 112;
      let shift = 0;
      if (u.alive) {
        for (let n = 0; n < 4; n++) {
          const hit = placed.find(q => Math.abs(q.x - p.x) < (q.w + w) / 2 + 2 && Math.abs(q.y - (p.y - shift)) < 34);
          if (!hit) break;
          shift = p.y - hit.y + 34;
        }
        placed.push({ x: p.x, y: p.y - shift, w });
      }
      b.shift = (b.shift ?? shift) + (shift - (b.shift ?? shift)) * 0.2;
      b.node.style.transform = `translate(${p.x}px, ${p.y - b.shift}px) translate(-50%, -100%)`;
      const pct = Math.max(0, u.hp / u.maxHp);
      b.lagV += (pct - b.lagV) * 0.06;
      if (b.lagV < pct) b.lagV = pct;
      b.lag.style.width = b.lagV * 100 + '%';
      if (a.bubble) {
        const q = toScreen(a.point(1.0).setY(a.rig.height + 0.9));
        a.bubble.style.transform = `translate(${q.x}px, ${q.y}px) translate(${u.side === 'left' ? '-20%' : '-80%'}, -100%)`;
      }
    }
    if (this.tutTarget) {
      const p = toScreen(this.tutTarget.actor.point(0.5));
      this.$('.tut-hand').style.transform = `translate(${p.x}px, ${p.y}px)`;
    }
  }

  // ------------------------------------------------------------ Turbo

  showTurbo(side, v) {
    const btn = this.$(`.turbo-${side}`);
    if (!btn) return;
    const c = btn.querySelector('.tb-fill');
    const len = 2 * Math.PI * 44;
    c.style.strokeDasharray = len;
    c.style.strokeDashoffset = len * (1 - v / 100);
    btn.classList.toggle('full', v >= 100);
    btn.classList.toggle('armed', !!this.battle?.turboArmed && this.battle.inputSide === side);
  }

  // ------------------------------------------------------------ Karten & Texte

  selectUnit(u) {
    const card = this.$('.hud-card');
    if (!u || u.kind !== 'robot') { card.classList.remove('show'); return; }
    const H = HEROES[u.id];
    card.innerHTML = `
      <div class="hc-head" style="--c:${H.color}"><b>${esc(H.name)}</b> <span>${esc(H.role)}</span><button class="hc-x" aria-label="Abbrechen">✕</button></div>
      <div class="hc-row atk"><span class="hc-ic">${ic(H.attack.icon)}</span><div><b>${esc(H.attack.name)}</b> <em>Gegner antippen</em><p>${esc(H.attack.desc)}</p></div></div>
      <div class="hc-row sup"><span class="hc-ic">${ic(H.support.icon)}</span><div><b>${esc(H.support.name)}</b> <em>Verbündeten antippen</em><p>${esc(H.support.desc)}</p></div></div>`;
    card.querySelector('.hc-x').onclick = e => { e.stopPropagation(); this.battle?.tap(null); };
    card.classList.add('show');
    card.classList.toggle('right', u.side === 'right');
  }

  toast(text) {
    const t = this.$('.hud-toast');
    t.textContent = text;
    t.classList.remove('show');
    void t.offsetWidth;
    t.classList.add('show');
  }

  waveLabel(n, total) {
    this.$('.hud-wave').textContent = total === Infinity ? `Welle ${n}` : total > 1 ? `Welle ${n}/${total}` : '';
  }

  async banner(text, sub = '', dur = 0.9, side = 'left') {
    const b = this.$('.hud-banner');
    b.querySelector('.hb-main').textContent = text;
    b.querySelector('.hb-sub').textContent = sub;
    b.className = 'hud-banner show ' + side;
    await waitReal(dur);
    b.classList.remove('show');
  }

  async cutIn(u, ultName, dur = 1.0) {
    const H = HEROES[u.id];
    const c = this.$('.hud-cutin');
    c.innerHTML = `<div class="ci-band" style="--c:${H.color}"><div class="ci-name">${esc(H.name)}</div><div class="ci-ult">${esc(ultName)}</div></div>`;
    c.style.setProperty('--cut', dur + 's');
    c.className = 'hud-cutin show ' + u.side;
    await waitReal(dur);
    c.classList.remove('show');
  }

  dialog(lines) {
    const box = this.$('.hud-dialog');
    return new Promise(resolve => {
      let i = 0;
      let typing = null;
      const show = () => {
        if (i >= lines.length) {
          box.classList.remove('show');
          for (const l of lines) l.unit?.actor.hideBubble();
          box.onclick = null;
          resolve();
          return;
        }
        const l = lines[i];
        for (const x of lines) x.unit?.actor.hideBubble();
        const right = l.who === 'enemy';
        box.className = 'hud-dialog show ' + (right ? 'right' : 'left');
        box.innerHTML = `<div class="dl-name" style="--c:${l.color}">${esc(l.name)}</div><div class="dl-text"></div><div class="dl-next">▶</div><button class="dl-skip">Überspringen</button>`;
        box.querySelector('.dl-skip').onclick = e => { e.stopPropagation(); i = lines.length; clearInterval(typing); show(); };
        if (l.unit) {
          l.unit.actor.squashTo(0.85, 0.08).then(() => l.unit.actor.squashTo(1, 0.2));
          if (l.who === 'enemy') sfx('baa');
        }
        const t = box.querySelector('.dl-text');
        let n = 0;
        clearInterval(typing);
        typing = setInterval(() => {
          n += 2;
          t.textContent = l.text.slice(0, n);
          if (n >= l.text.length) { clearInterval(typing); typing = null; }
        }, 22);
        sfx('click');
      };
      box.onclick = () => {
        if (typing) { clearInterval(typing); typing = null; box.querySelector('.dl-text').textContent = lines[i].text; return; }
        i++;
        show();
      };
      show();
    });
  }

  tutorial(text, unit = null) {
    const t = this.$('.hud-tutorial');
    t.querySelector('.tut-text').textContent = text;
    t.classList.add('show');
    this.tutTarget = unit;
    t.querySelector('.tut-hand').style.display = unit ? '' : 'none';
  }

  hideTutorial() {
    this.$('.hud-tutorial').classList.remove('show');
    this.tutTarget = null;
  }

  // Wird zu Beginn eines menschlichen Zuges aufgerufen.
  onHumanTurn(side, battle) {
    const tut = battle.level?.tut;
    if (!tut || battle.round > 1 || battle.waveIndex > 0) return;
    const heroes = battle.side(side);
    if (tut === 'attack') {
      this.tutorial('Tippe auf einen Roboter und dann auf ein Schaf, um anzugreifen!', heroes[0]);
      this.tutStep = 'attack';
    } else if (tut === 'support') {
      this.tutorial('Tippe auf Borin und dann auf Flint: Borin gibt ihm einen Schild.', heroes.find(h => h.id === 'borin'));
    } else if (tut === 'turbo') {
      battle.turbo[side] = 100;
      this.showTurbo(side, 100);
      this.tutorial('Der Turbo-Kern ist voll! Tippe auf den Turbo-Knopf und dann auf einen Roboter.', null);
    }
  }

  // ------------------------------------------------------------ Eingabe

  setupInput() {
    const layer = this.$('.hud-input');
    const line = this.$('.hud-drag line');
    const svg = this.$('.hud-drag');
    let down = null;

    const hit = (x, y) => {
      if (!this.battle) return null;
      let best = null, bestD = Infinity;
      for (const u of this.battle.units) {
        if (!u.alive || !u.actor.group.visible) continue;
        const a = u.actor;
        const foot = toScreen(a.point(0).setY(a.group.position.y));
        const head = toScreen(a.point(1).setY(a.group.position.y + a.rig.height));
        const h = Math.max(40, foot.y - head.y);
        const w = Math.max(50, h * (u.kind === 'sheep' ? 0.9 : 0.6));
        const cx = foot.x, cy = (foot.y + head.y) / 2;
        const dx = Math.abs(x - cx) / (w / 2), dy = Math.abs(y - cy) / (h / 2 + 10);
        const d = Math.max(dx, dy);
        if (d < 1.15 && d < bestD) { best = u; bestD = d; }
      }
      return best;
    };

    layer.addEventListener('pointerdown', e => {
      if (this.quickTap) { this.quickTap(); return; }
      const b = this.battle;
      if (!b || !b.inputSide || b.busy) return;
      const u = hit(e.clientX, e.clientY);
      down = { x: e.clientX, y: e.clientY, unit: u, dragging: false, hadSel: !!b.selected || b.turboArmed };
      if (!b.selected && !b.turboArmed && u && b.canAct(u)) {
        b.select(u);
        down.dragging = true;
        const p = toScreen(u.actor.point(0.5));
        line.setAttribute('x1', p.x); line.setAttribute('y1', p.y);
        line.setAttribute('x2', p.x); line.setAttribute('y2', p.y);
      }
      layer.setPointerCapture?.(e.pointerId);
    });
    layer.addEventListener('pointermove', e => {
      if (!down?.dragging) return;
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      if (moved > 12) {
        svg.classList.add('show');
        line.setAttribute('x2', e.clientX); line.setAttribute('y2', e.clientY);
        const t = hit(e.clientX, e.clientY);
        line.classList.toggle('enemy', !!t && t.side !== this.battle.inputSide);
        line.classList.toggle('ally', !!t && t.side === this.battle.inputSide);
      }
    });
    const up = e => {
      svg.classList.remove('show');
      if (!down || !this.battle) { down = null; return; }
      const b = this.battle;
      const u = hit(e.clientX, e.clientY);
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      const d = down;
      down = null;
      if (d.dragging) {
        if (u && u !== d.unit && moved > 12) b.tap(u);
        else if (u === d.unit && moved > 12) b.tap(u);
        else if (!u && moved > 40) b.tap(null);
        return;
      }
      if (u === d.unit || moved < 15) b.tap(u);
    };
    layer.addEventListener('pointerup', up);
    layer.addEventListener('pointercancel', () => { down = null; svg.classList.remove('show'); });
  }
}
