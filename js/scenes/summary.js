/*
 * Podsumowanie: paragon z kasyna. Liczby wskakują po kolei, na koniec spada pieczątka z oceną, a niżej
 * jest lista zagranych rąk z zaznaczonymi błędami. Paragon przewija się palcem, kółkiem albo strzałką.
 */
import { JokerActor } from '../actors/joker.js';
import { Candles } from '../actors/candles.js';
import { royal10, small7 } from '../art/font.js';
import { Particles } from '../art/fx.js';
import { SHIELD, curve, miniHand, stamp, strip } from '../art/receipt.js';
import { illuminate, panel, wainscot, wallpaper } from '../art/room.js';
import { button, plaque } from '../art/ui.js';
import { audio } from '../core/audio.js';
import { Clock } from '../core/anim.js';
import { LABEL, money, summaryQuip } from '../game/coach.js';
import { cards as parse, total } from '../game/deck.js';
import { find, t } from '../i18n/index.js';
import { Surface } from '../gfx/surface.js';
import { corner } from './corner.js';

const signed = (n) => (n > 0 ? `+${money(n)}` : n < 0 ? `-${money(-n)}` : '0');
/** Tusz pieczątki dla każdej oceny. */
const INKS = { S: ['g1', 'g2'], A: ['e3', 'e4'], B: ['e3', 'e4'], C: ['b3', 'b4'], D: ['r3', 'r4'], E: ['r3', 'r4'], '?': ['n3', 'n4'] };
const STATS = 143; // wysokość części z liczbami

export class Summary {
  constructor(game) {
    this.game = game;
    this.clock = new Clock();
    this.joker = new JokerActor();
    this.candles = new Candles(1);
    this.fx = new Particles();
    this.scroll = 0;
    this.speed = 0;
  }

  get busy() { return this.clock.busy || this.joker.busy || this.fx.busy || this.age < 4 || Math.abs(this.speed) > 1 || this.held !== null; }

  enter({ school = false } = {}) {
    const { seat } = this.game;
    Object.assign(this, { school, session: seat.session, age: 0, scroll: 0, speed: 0, held: null, only: false, rows: 0, stamped: 0, poked: null });
    audio.scene('summary');
    this.clock.clear();
    this.candles.light();
    this.joker.vanish();
    this.write();
    this.clock.wait(500).then(() => this.reveal());
  }

  leave() { this.clock.clear(); this.joker.hush(); }

  /** Do menu; następna gra to już nowa sesja. */
  exit() { this.game.seat.newSession(); this.game.go('menu'); }

  async reveal() {
    for (this.rows = 1; this.rows < 6; this.rows++) { audio.play('type'); await this.clock.wait(170); }
    this.drawn = this.age;
    await this.clock.wait(520);
    this.stamped = this.age;
    audio.play('stamp');
    this.game.shake(4, 0.3);
    this.game.buzz([25, 30, 50]);
    if (['S', 'A'].includes(this.session.grade)) { this.fx.confetti(this.sheet.x + this.sheet.w - 40, this.sheet.y + 46, 36); audio.play('win', 3); }
    await this.clock.wait(520);
    this.joker.enter();
    await this.clock.wait(260);
    if (this.scroll < 20) this.joker.quip(summaryQuip(this.session)); else this.joker.leave();
  }

  /** Dotknięcie w trakcie pokazuje wszystko od razu. */
  rush() { if (this.rows && !this.stamped) this.hurry = true; }

  resize(screen) {
    const { w, h, portrait, safe } = this.screen = screen, s = new Surface(w, h);
    this.portrait = portrait;
    this.floor = Math.round(safe.bottom * 0.6);
    this.panelY = h - 48 - this.floor;
    wallpaper(s, 0, 0, w, h);
    wainscot(s, 0, this.panelY - 40, w, 60);
    const left = safe.left + 6, top = safe.top + 27;
    if (portrait) {
      const width = Math.min(w - 12, 240);
      this.sheet = { x: Math.round((w - width) / 2), y: top, w: width, h: this.panelY - top };
      this.list = null;
    } else {
      const width = Math.min(200, Math.floor((w - 24 - safe.left - safe.right) / 2)), gap = 10, x = Math.round((w - width * 2 - gap) / 2);
      this.sheet = { x, y: top - 4, w: width, h: this.panelY - top + 4 };
      this.list = { x: x + width + gap, y: top - 4, w: width, h: this.panelY - top + 4 };
    }
    const lights = [{ x: w / 2, y: h * 0.42, rx: w * 0.75, ry: h * 0.55, power: 0.62 }, { x: left + 14, y: safe.top + 10, rx: 80, ry: 70, power: 0.6 }];
    this.back = panel(illuminate(s, lights, { ambient: 0.2, clip: [0, 0, w, this.panelY] }), this.panelY, h - this.panelY);
    this.at = {
      // w poziomie Bolec wychyla się zza rogu ekranu przed panel, żeby nie zasłaniać listy
      joker: portrait ? [25, this.panelY - 27] : [w - safe.right - 33, h - this.floor - 30], from: portrait ? [-76, 14] : [76, 30],
      bubble: portrait ? { x: 78, bottom: this.panelY - 4, width: Math.min(120, w - 102), tail: 'left' } : { x: w - safe.right - 196, bottom: this.panelY + 6, width: 104, tail: 'right' },
      mid: portrait ? Math.round(w / 2) : Math.round((w - safe.right - 84 + safe.left) / 2),
      icons: [w - 4 - safe.right, safe.top + 4], title: [left, safe.top + 8],
    };
    this.joker.tilt = portrait ? 7 : -7;
    this.joker.setWidth(this.at.bubble.width);
    if (this.session) this.write();
  }

  /* ---------- lista rąk ---------- */

  /** Lista rąk maluje się raz na osobnej powierzchni, a potem tylko się przesuwa. */
  write() {
    const w = (this.list || this.sheet)?.w;
    if (!w) return;
    const records = (this.only ? this.session.mistakes : this.session.hands).slice().reverse(), parts = records.map((record) => this.entry(record, w));
    const body = parts.reduce((sum, part) => sum + part.h, 0) || 26;
    this.head = 26;
    this.paper = strip(w, this.head + body + 14, { top: Boolean(this.list) });
    let y = this.head;
    for (const part of parts) { this.paper.blit(part, 0, y); y += part.h; }
    if (!parts.length) small7.center(this.paper, t('summary.none'), w / 2, y + 6, 'e3');
    this.scroll = Math.min(this.scroll, this.limit);
  }

  entry({ hands, dealer, net, notes, insurance }, w) {
    const rows = hands.length, wrong = notes.filter((note) => note.grade !== 'good');
    const lines = wrong.flatMap((note) => small7.wrap(note.move === 'insure' ? t('summary.insurance') : t('summary.better', { move: LABEL[note.move], sum: total(parse(note.cards)).sum, best: LABEL[note.best] }), w - 34));
    const s = new Surface(w, rows * 19 + lines.length * 10 + 7), right = w - 8, half = Math.floor((w - 60) / 2);
    s.rect(8, 0, w - 16, 1, 'i2');
    hands.forEach(({ cards }, i) => miniHand(s, parse(cards), 9, 4 + i * 19, half));
    const house = parse(dealer), y = 4 + ((rows - 1) * 19) / 2;
    miniHand(s, house, 9 + half + 10, y, half);
    small7.draw(s, ':', 9 + half + 3, y + 5, 'i0');
    const text = signed(net), ink = net > 0 ? 'e3' : net < 0 ? 'r3' : 'i0';
    small7.draw(s, text, right - small7.measure(text), y + 5, ink);
    if (insurance) s.blit(SHIELD, right - small7.measure(text) - 10, y + 5);
    lines.forEach((line, i) => {
      if (!i) s.rect(10, rows * 19 + 5, 5, 5, 'r4').rect(11, rows * 19 + 6, 3, 3, 'r3');
      small7.draw(s, line, 20, rows * 19 + 4 + i * 10, 'r2');
    });
    return s;
  }

  /** Ile da się przewinąć. */
  get limit() {
    const long = this.list ? this.paper.h - this.list.h : STATS + this.paper.h - this.sheet.h;
    return Math.max(0, long + 4);
  }

  move(to) {
    const next = Math.max(0, Math.min(this.limit, to));
    if (Math.floor(next / 19) !== Math.floor(this.scroll / 19)) audio.play('tick');
    this.scroll = next;
    // Bolec schodzi z drogi, gdy ktoś chce poczytać, także wtedy, gdy nie ma już czego przewijać
    if ((next > 24 || to > next) && this.joker.here) this.joker.leave();
  }

  /** Czy Bolec siedzi na liście rąk. W poziomie ma swój róg. */
  get covers() { return this.portrait && this.sheet.y + STATS + this.paper.h - 14 - this.scroll > this.at.joker[1] - 44; }

  explain(topic) { this.joker.enter(); this.joker.quip({ topic: `summary.explain.${topic}`, mood: 'smug' }); }

  /** Co wyjaśnić po stuknięciu w tym miejscu paragonu. */
  topic(x, y) {
    const { x: left, y: top, w } = this.sheet, row = y - top + (this.list ? 0 : this.scroll);
    if (this.clock.busy || x < left || x > left + w || y < top || row > STATS) return null;
    return ['cost', 'luck'][Math.floor((row - 58) / 12)] || 'rest';
  }

  tap(x, y) {
    if (this.joker.hit(...this.at.joker, x, y)) { this.explain('rest'); return; }
    // palec na jadącej liście tylko ją zatrzymuje
    this.poked = Math.abs(this.speed) < 1 ? { y, topic: this.topic(x, y) } : null;
    this.held = y;
    this.speed = 0;
  }

  drag(x, y) {
    if (this.held === null) return;
    if (this.poked && Math.abs(y - this.poked.y) > 3) this.poked = null;
    const by = this.held - y;
    this.speed = this.speed * 0.4 + by * 60 * 0.6;
    this.move(this.scroll + by);
    this.held = y;
  }

  drop() {
    if (this.poked?.topic) this.explain(this.poked.topic);
    this.held = this.poked = null;
  }

  wheel(by) { this.move(this.scroll + by * 0.4); }

  /* ---------- klatka ---------- */

  update(dt) {
    const step = this.hurry ? dt * 4 : dt;
    if (this.stamped) this.hurry = false;
    this.age += step;
    this.clock.update(step);
    this.joker.update(dt);
    this.candles.update(dt);
    this.fx.update(dt);
    // przeczytany dymek znika, a Bolec razem z nim, jeśli zasłania listę
    if (this.joker.here && !this.joker.talking && this.joker.quiet > 6) { if (this.covers) this.joker.leave(); else this.joker.hush(); }
    if (this.held === null && Math.abs(this.speed) > 1) { this.move(this.scroll + this.speed * dt); this.speed *= Math.exp(-dt * 4.2); }
  }

  draw(s, ui) {
    const { at, sheet, list, panelY, session, game: { time } } = this, { w } = s;
    s.px.set(this.back.px);
    const rise = Math.max(0, 1 - this.age * 2.4) ** 2 * sheet.h; // paragon wysuwa się od dołu
    if (list) {
      const clip = [0, list.y, w, list.h];
      this.stats(s, sheet.x, sheet.y + rise, [0, sheet.y, w, sheet.h], true);
      this.hands(s, ui, list.x, list.y + rise - this.scroll, clip);
    } else {
      const clip = [0, sheet.y, w, sheet.h], y = sheet.y + rise - this.scroll;
      this.hands(s, ui, sheet.x, y + STATS, clip);
      this.stats(s, sheet.x, y, clip, false);
    }
    this.fx.draw(s);
    s.blit(this.back.crop(0, panelY - 4, w, s.h - panelY + 4), 0, panelY - 4);
    royal10.draw(s, t('summary.title'), at.title[0], at.title[1] + 1, 'n0');
    royal10.draw(s, t('summary.title'), at.title[0], at.title[1], 'g4');
    this.arrow(s, ui, time);
    corner(s, ui, this.game, at.icons, {});
    if (this.portrait) this.bolec(s, panelY);

    const cx = at.mid, span = Math.min(w - 12, 260), one = Math.round((span - 3) * 0.42), y = panelY + 12;
    const quit = [Math.round(cx - span / 2), y, one, 31], more = [Math.round(cx - span / 2) + one + 3, y, span - one - 3, 31];
    let state = ui.button('quit', quit, t('ui.menuLabel'), () => this.exit(), { keys: ['escape'] });
    s.blit(button({ w: one, h: 31, ramp: 'n', label: t('ui.menu'), ...state }), quit[0], quit[1]);
    state = ui.button('more', more, t('ui.more'), () => this.game.go('table', { school: this.school }), { keys: ['enter', ' '] });
    s.blit(button({ w: more[2], h: 31, ramp: 'g', label: t('ui.more'), ...state }), more[0], more[1]);
    if (!this.portrait) this.bolec(s, s.h);
    ui.announce(`${t('summary.title')}. ${find(`summary.ranks.${session.grade || 'none'}`)}. ${t('summary.right')}: ${session.right}/${session.decisions}. ${t('summary.result')}: ${session.net}.`);
  }

  bolec(s, floor) {
    const { at } = this;
    this.joker.draw(s, ...at.joker, at.from, { clip: [0, 0, s.w, floor] });
    this.joker.drawSpeech(s, at.bubble, at.joker[1] + 10);
  }

  /** Górna część paragonu z liczbami. */
  stats(s, x, y, clip, alone) {
    const { session, rows, age, stamped } = this, w = this.sheet.w, cost = Math.round(session.cost), luck = session.net + cost;
    const p = strip(w, alone ? Math.max(STATS + 6, this.sheet.h + 6) : STATS, { bottom: false });
    small7.center(p, 'PejperO CASINO', w / 2, 9, 'i0');
    p.rect(8, 19, w - 16, 1, 'i1');
    const line = (n, label, value, ink = 'n2') => {
      if (rows <= n) return;
      const ly = 24 + n * 12, text = String(value);
      small7.draw(p, label, 9, ly, 'n3');
      small7.draw(p, text, 118 - small7.measure(text), ly, ink);
      for (let dot = 12 + small7.measure(label); dot < 115 - small7.measure(text); dot += 3) p.set(dot, ly + 6, 'i1');
    };
    line(0, t('summary.hands'), session.count);
    if (rows > 1) this.score(p, 9, 35);
    line(2, t('summary.right'), session.decisions ? `${session.right}/${session.decisions}` : '-', session.accuracy >= 0.8 ? 'e3' : 'r3');
    line(3, t('summary.cost'), cost ? `-${money(cost)}` : '0', cost ? 'r3' : 'e3');
    line(4, t(luck < 0 ? 'summary.bad' : 'summary.luck'), signed(luck), luck < 0 ? 'r3' : 'e3');
    if (rows > 5) {
      const text = signed(session.net), ink = session.net > 0 ? 'e3' : session.net < 0 ? 'r3' : 'n2';
      p.rect(8, 84, 111, 1, 'n3');
      small7.draw(p, t('summary.result').toUpperCase(), 9, 90, 'n1');
      royal10.draw(p, text, 118 - royal10.measure(text), 88, ink);
      curve(p, session.curve, 9, 106, w - 20, 26, Math.min(1, (age - this.drawn) * 1.6));
    }
    s.shadow(p, x + 3, y + 3, { clip }).blit(p, x, y, { clip });
    if (stamped) {
      const since = age - stamped, letter = session.grade || '?', [ink, soft] = INKS[letter], art = stamp(letter, ink, soft), sx = x + 118 + Math.round((w - 118 - art.w) / 2), sy = y + 24;
      const rank = find(`summary.ranks.${session.grade || 'none'}`).split(' ');
      if (since < 0.07) s.blit(art.scale2x(), sx - 26, sy - 30, { clip }); else s.blit(art, sx, sy, { clip });
      if (since > 0.1) rank.forEach((word, i) => this.center(s, word, sx + art.w / 2, sy + 53 + i * 9, ink, clip));
    }
  }

  /** Tekst małą czcionką przycięty do widocznej części paragonu. */
  center(s, text, x, y, ink, [, top, , height]) { if (y >= top && y + 7 <= top + height) small7.center(s, text, x, y, ink); }

  /** Wygrane, remisy i przegrane jako pasek. */
  score(p, x, y) {
    const { wins, pushes, losses, count } = this.session, full = 109, parts = [[wins, 'e3', 'e4'], [pushes, 'i0', 'i1'], [losses, 'r3', 'r4']];
    p.rect(x, y, full, 11, 'n2');
    let at = 0;
    for (const [n, color, lit] of parts) {
      const wide = Math.round(((at + n) / Math.max(1, count)) * full) - Math.round((at / Math.max(1, count)) * full), from = x + Math.round((at / Math.max(1, count)) * full);
      if (n) p.rect(from, y + 1, wide, 9, color).rect(from, y + 1, wide, 1, lit);
      if (n && wide > small7.measure(String(n)) + 3) small7.center(p, String(n), from + wide / 2, y + 2, 'i4');
      at += n;
    }
  }

  hands(s, ui, x, y, clip) {
    const { paper, only, session } = this, { w } = paper;
    s.shadow(paper, x + 3, y + 3, { clip }).blit(paper, x, y, { clip });
    const top = clip[1], bottom = top + clip[3];
    if (y + 6 < top || y + 22 > bottom) return;
    small7.draw(s, t('summary.you'), x + 9, y + 10, 'n1');
    small7.draw(s, t('summary.dealer'), x + 19 + Math.floor((w - 60) / 2), y + 10, 'n1');
    if (!session.mistakes.length) return;
    const label = t(only ? 'summary.all' : 'summary.wrong'), bw = small7.measure(label) + 10, box = [Math.round(x + w - bw - 7), Math.round(y + 6), bw, 15];
    const state = ui.button('only', [box[0] - 3, box[1] - 4, bw + 6, 23], label, () => { this.only = !this.only; this.write(); }, { keys: ['b'] });
    s.blit(plaque(bw, 15, { fill: state.hot || state.down ? 'r3' : only ? 'n2' : 'r2', edge: 'n0' }), box[0], box[1]);
    small7.draw(s, label, box[0] + 5, box[1] + 4, 'i4');
  }

  /** Strzałka mówi, że niżej jest coś jeszcze. */
  arrow(s, ui, time) {
    const { limit, scroll, stamped } = this;
    if (!stamped || limit - scroll < 12 || this.joker.speech) return;
    const box = this.list || this.sheet, x = Math.round(this.list ? box.x + box.w / 2 - 9 : box.x + box.w - 22), y = this.panelY - 25 + Math.round(Math.abs(Math.sin(time * 3)) * -3);
    const state = ui.button('down', [x, this.panelY - 28, 20, 22], t('summary.scroll'), () => { this.speed = 330; }, { keys: ['arrowdown', 'pagedown'] });
    s.blit(plaque(18, 18, { fill: state.hot ? 'r3' : 'r2', edge: 'g3' }), x, y);
    for (let i = 0; i < 5; i++) s.rect(x + 4 + i, y + 6 + i, 10 - i * 2, 1, 'g5');
  }
}
