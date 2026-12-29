/* Podgląd rysunków do oceny stylu: karty, nastroje Jokera i paleta. W gotowej grze go nie będzie. */
import { CARD_H, CARD_W, RANKS } from '../art/cards.js';
import { small7 } from '../art/font.js';
import { MOODS, drawJoker } from '../art/joker.js';
import { SUITS } from '../art/suits.js';
import { backOf, faceOf } from '../actors/card.js';
import { RAMPS } from '../gfx/palette.js';
import { Surface } from '../gfx/surface.js';

export class Gallery {
  constructor(game) { Object.assign(this, { game, busy: false, page: 'cards', suit: 0 }); }

  enter({ page = 'cards' } = {}) { this.page = page; this.resize(this.screen); }

  leave() {}

  update() {}

  tap() { if (this.page === 'cards') { this.suit = (this.suit + 1) % 4; this.resize(this.screen); } }

  resize(screen) {
    this.screen = screen;
    const { w, h } = screen, s = this.back = new Surface(w, h, this.page === 'cards' ? 'e2' : 'n2');
    if (this.page === 'cards') {
      const cols = Math.max(4, Math.min(7, Math.floor((w - 4) / (CARD_W + 4)))), x0 = Math.round((w - cols * (CARD_W + 4)) / 2) + 2;
      [...RANKS.map((rank) => faceOf({ rank, suit: SUITS[this.suit] })), backOf()].forEach((art, i) => {
        const x = x0 + (i % cols) * (CARD_W + 4), y = 28 + Math.floor(i / cols) * (CARD_H + 5);
        s.shadow(art, x + 1, y + 2).blit(art, x, y);
      });
      small7.draw(s, 'dotknij: kolejny kolor', 6, 10, 'e5');
    } else if (this.page === 'joker') {
      const cols = w > h ? 4 : 2, cw = Math.floor(w / cols);
      Object.keys(MOODS).forEach((mood, i) => {
        s.blit(drawJoker({ mood }), (i % cols) * cw + Math.round((cw - 104) / 2), 8 + Math.floor(i / cols) * 100, {});
      });
    } else {
      const rows = Object.entries(RAMPS), size = Math.min(28, Math.floor((w - 12) / 6)), rh = Math.floor((h - 34) / rows.length);
      rows.forEach(([name, colors], row) => colors.forEach((_, i) => s.panel(6 + i * size, 28 + row * rh, size - 2, rh - 3, name + i, 1)));
    }
  }

  draw(s) { s.px.set(this.back.px); }
}
