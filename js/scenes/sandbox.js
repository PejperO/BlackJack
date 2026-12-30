/*
 * Stół na niby, wspólny dla samouczka i powtórki: prawdziwe zasady i przyciski, ale ułożone karty i portfel, którego nikt nie zapamięta.
 */
import { button } from '../art/ui.js';
import { Store, memory } from '../core/store.js';
import { Seat } from '../game/seat.js';
import { Table } from './table.js';

export class Sandbox extends Table {
  get seat() { return this.sandbox; }

  /** Nowy portfel na niby. */
  renew() { this.sandbox = new Seat(new Store(memory())); }

  /** Czysty stół. */
  setUp() {
    this.renew();
    this.clean();
    this.settleDown();
    this.candles.light();
    this.joker.vanish();
    Object.assign(this, { school: true, paper: null, sheet: null, tip: null, aside: false, lost: false, asked: 0, voice: '', staked: 0 });
    this.open('bet');
  }

  /** Bez ściągi: w samouczku jest na nią za wcześnie, a w powtórce byłaby gotową odpowiedzią. */
  get help() { return {}; }

  /** Premie za odznaki czekają przy prawdziwym stole. */
  get generous() { return false; }

  /** Tu się słucha i liczy, więc nic nie odciąga uwagi. */
  get playful() { return false; }

  ante() {}
  warm() {}
  reward() {}
  drawPrint() {}
  drawBeads() {}
  drawSlot() {}

  /** Jeden szeroki przycisk na środku panelu. Zwraca jego pole. */
  drawOne(s, ui, id, label, act, off = false) {
    const { at } = this, w = at.portrait ? at.content - 12 : 150, box = [Math.round(at.cx - w / 2), at.panelY + 12, w, 31];
    const state = ui.button(id, box, label, act, { off, keys: [' ', 'enter'] });
    s.blit(button({ w, h: 31, ramp: 'g', label, off, best: !off && !state.down && this.game.time % 1.8 < 0.16, ...state }), box[0], box[1]);
    return box;
  }

  /** Dwa przyciski na koniec, { id, ramp, label, spoken, act, keys }: w pionie jeden pod drugim, w poziomie obok siebie. */
  drawTwo(s, ui, buttons) {
    const { at } = this, { portrait, rows: [r1, r2] } = at, y = at.panelY + 12, w = portrait ? at.content - 12 : 150, x = Math.round(portrait ? at.cx - w / 2 : at.cx - w - 2);
    buttons.forEach(({ id, ramp, label, spoken = label, act, keys }, i) => {
      const box = !i ? [x, y, w, r1] : portrait ? [x, y + r1 + 2, w, r2] : [x + w + 4, y, w, r1], state = ui.button(id, box, spoken, act, { keys });
      s.blit(button({ w, h: box[3], ramp, label, best: !i && this.game.time % 1.8 < 0.16, ...state }), box[0], box[1]);
    });
  }
}
