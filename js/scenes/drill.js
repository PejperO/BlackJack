/*
 * Powtórka: dziesięć ułożonych sytuacji, w każdej jeden ruch i żadnych procentów. Po pomyłce stół zamienia się w Szkółkę: Bolec mówi
 * dlaczego, przy kartach stają szanse, a dalej puszcza dopiero dobry ruch. Portfel, statystyki i odznaki o tym nie wiedzą, bo karty
 * są ustawione. Zmienia się tylko lista do poćwiczenia w teczce.
 */
import { CARD_H } from '../art/cards.js';
import { royal10, small7 } from '../art/font.js';
import { BEAD, beads, plaque } from '../art/ui.js';
import { audio } from '../core/audio.js';
import { LENGTH, plan, situation } from '../game/drill.js';
import { judge } from '../game/strategy.js';
import { t } from '../i18n/index.js';
import { C } from '../gfx/palette.js';
import { corner } from './corner.js';
import { LOOKS, dye } from './felt.js';
import { Sandbox } from './sandbox.js';

/** Od tylu dobrych odpowiedzi jest się z czego cieszyć. */
const FINE = 7;

export class Drill extends Sandbox {
  /** back: skąd ktoś przyszedł i dokąd wróci, folder albo table. */
  enter({ back = 'folder' } = {}) {
    Object.assign(this, { back, fields: [], marks: [], missed: false, row: 0, ending: false });
    this.setUp();
    audio.scene('table');
    this.clock.wait(450).then(() => this.speak({ topic: this.weak ? 'drill.hello' : 'drill.traps', mood: 'wink' }));
  }

  exit() { this.game.go(this.back, { school: true }); }

  get exitLabel() { return t('drill.exitLabel'); }

  /** Teczka, w której są zapisane pomyłki. Portfel jest na niby, ale ona jest prawdziwa. */
  get ledger() { return this.game.seat.ledger; }

  /** Ile pól jest teraz na liście do poćwiczenia. */
  get weak() { return this.ledger.weak.length; }

  /** Nikt tu nie gra na monety, więc na stole nic nie leży. */
  get onTable() { return 0; }

  /* ---------- przebieg ---------- */

  start() {
    if (this.phase !== 'bet' || this.game.time < this.guard) return;
    Object.assign(this, { fields: plan(this.ledger.owed), marks: [], row: 0, ending: false, before: this.weak });
    this.shine = 0;
    this.next();
  }

  /** Następna sytuacja, a po ostatniej wynik. */
  async next() {
    this.open('busy');
    this.sweep();
    this.missed = false;
    this.tip = null;
    this.voice = '';
    if (this.marks.length === LENGTH) { this.finish(); return; }
    this.renew();
    const events = this.seat.deal(situation(this.fields[this.marks.length]));
    this.cat.shuffle();
    this.house.feel('calm', 0);
    await this.clock.wait(this.gone.length ? 330 : 240);
    await this.run(events);
  }

  /** O ubezpieczenie nikt nie pyta, bo to nie jest pole na ściądze. */
  ask() { this.run(this.seat.insure(false)); }

  async peek() {}

  /** Przed ruchem Bolec milczy. Szanse liczą się już teraz, żeby odpowiedź była od razu po kliknięciu. */
  advise() { this.joker.hush(); this.joker.mood = 'idle'; return this.seat.advice; }

  act(move) {
    const { seat, phase, missed, game: { time } } = this;
    if (phase !== 'play' || time < this.guard || !seat.options()[move]) return;
    const { advice } = seat;
    if (missed) {
      if (move === advice.best) this.next(); else audio.play('push');
      return;
    }
    const good = judge(advice, move).grade === 'good';
    this.ledger.owe(this.fields[this.marks.length], good);
    this.ledger.save();
    this.marks.push(good);
    if (good) this.praise(); else this.correct();
  }

  async praise() {
    const [hand] = this.hands;
    this.open('busy');
    this.row++;
    Object.assign(hand, { tone: 'gold', pop: 1 });
    this.label(t('drill.yes'), hand.x + hand.width / 2, hand.y + 30, 'good');
    this.fx.sparks(hand.x, hand.y, hand.width, CARD_H, 12);
    audio.play('win', this.row);
    this.game.buzz(15);
    this.joker.quip({ topic: 'drill.good', mood: this.row % 3 ? 'wink' : 'happy' });
    await this.clock.wait(620);
    this.next();
  }

  translated() {
    super.translated();
    if (this.missed && this.phase === 'play') super.advise(this.hands[0]);
  }

  /** Pomyłka: od tej chwili ta ręka wygląda jak w Szkółce, a przejść dalej można tylko ruchem z koroną. */
  correct() {
    const [hand] = this.hands;
    this.row = 0;
    this.missed = true;
    this.guard = this.game.time + 0.35;
    Object.assign(hand, { tone: 'bad', pop: 1 });
    audio.play('push');
    this.game.shake(2, 0.2);
    this.game.buzz(40);
    super.advise(hand);
  }

  finish() {
    const right = this.marks.filter(Boolean).length, all = right === LENGTH, clear = this.before > 0 && !this.weak;
    this.ending = true;
    this.open('bet');
    this.banner = { lines: [`${right}/${LENGTH}`], age: 0, hold: Infinity, look: right < FINE ? LOOKS.push : null, top: this.at.portrait ? 6 : 3 };
    if (right >= FINE) this.party(all);
    if (all) this.shine = Infinity;
    audio.play(all ? 'blackjack' : right >= FINE ? 'win' : 'push', 4);
    this.speak({ topic: `drill.${all ? 'perfect' : clear ? 'clear' : right >= FINE ? 'fine' : 'poor'}`, mood: all ? 'shock' : right >= FINE ? 'happy' : 'smug', params: { n: right } });
  }

  /* ---------- klatka ---------- */

  choices() {
    const { seat, phase, missed } = this, play = phase === 'play', advice = play && missed ? seat.advice : null;
    return { can: play ? seat.options() : {}, advice, wanted: advice?.best };
  }

  drawPanel(s, ui) {
    if (this.phase !== 'bet') this.drawMoves(s, ui);
    else if (!this.ending) this.drawOne(s, ui, 'start', t('drill.start'), () => this.start());
    else {
      this.drawTwo(s, ui, [
        { id: 'again', ramp: 'g', label: t('drill.again'), act: () => this.start(), keys: ['enter', ' '] },
        { id: 'back', ramp: 'n', label: t(`drill.${this.back}`), act: () => this.exit(), keys: ['q'] },
      ]);
    }
  }

  /** Na pustym suknie leżą zasady, także ta, że karty są tu ustawione. */
  drawPrint(s) {
    if (this.banner) return;
    const { at } = this, y = Math.round((at.dealerY + at.playerY + CARD_H) / 2) - 12, ink = dye()?.[C.e4] ?? 'e4';
    royal10.center(s, t('drill.title'), at.cx, y - 6, ink);
    ['drill.count', 'drill.one', 'drill.fixed'].forEach((name, i) => small7.center(s, t(name), at.cx, y + 10 + i * 11, ink));
  }

  /** W miejscu portfela: po paciorku na każdą sytuację. */
  drawHud(s, ui) {
    const { at: { hud: [x, y], icons }, marks, phase, missed, ending, game } = this, step = marks.length, live = phase !== 'bet' && !missed && !ending;
    s.blit(plaque(LENGTH * BEAD + 6, 19), x, y);
    beads(s, x + 4, y + 6, Array.from({ length: LENGTH }, (_, i) => (i < step ? (marks[i] ? 'good' : 'bad') : i === step && live ? 'now' : 'empty')), game.time);
    corner(s, ui, game, icons, { exit: () => this.exit(), exitLabel: this.exitLabel });
  }
}
