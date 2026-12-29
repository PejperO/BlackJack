/* Ekran powitalny: nocne okno, logo, Joker z pytaniem i trzy kafelki. */
import { JokerActor } from '../actors/joker.js';
import { logo } from '../art/logo.js';
import { CANDLE, FLAMES } from '../art/props.js';
import { curtain, glow, nightWindow, random, valance, wainscot, wallpaper } from '../art/room.js';
import { drawBubble, tile } from '../art/ui.js';
import { Clock } from '../core/anim.js';
import { LIGHTER } from '../gfx/palette.js';
import { Surface } from '../gfx/surface.js';

const TILES = [
  { id: 'wild', ramp: 'r', icon: 'fire', title: 'GRAJ NA ŻYWIOŁ', sub: 'czysta gra, zero litości' },
  { id: 'school', ramp: 'e', icon: 'school', title: 'SZKÓŁKA', sub: 'procenty i Joker na karku' },
  { id: 'what', ramp: 'b', icon: 'what', title: ['CO TO WGL JEST BJ?', 'CO TO WGL BJ?', 'CO TO BJ?'], sub: 'szybki kurs od zera' },
];

export class Menu {
  constructor(game) {
    this.game = game;
    this.clock = new Clock();
    this.joker = new JokerActor();
    this.joker.tilt = -7;
  }

  get busy() { return this.clock.busy || this.joker.busy; }

  enter() {
    this.clock.clear();
    this.joker.hush();
    this.joker.show.jump(0);
    this.clock.wait(350).then(() => {
      this.joker.enter();
      return this.clock.wait(450);
    }).then(() => this.joker.say('Siema! To na co masz *ochotę?*', 'wink', this.at.bubble));
  }

  leave() { this.clock.clear(); }

  resize({ w, h, portrait }) {
    const s = this.back = new Surface(w, h), scale = portrait ? (h < 316 ? 2 : 3) : 3, title = logo(scale);
    const at = this.at = { title };
    if (portrait) {
      const tileH = h < 316 ? 41 : 46, gap = 4, y0 = h - 3 * tileH - 2 * gap - 7, sill = y0 + 8;
      wallpaper(s, 0, 0, w, h);
      this.window = [14, 8, w - 28, sill - 10];
      wainscot(s, 0, sill, w, h - sill);
      at.tiles = TILES.map((_, i) => [6, y0 + i * (tileH + gap), w - 12, tileH]);
      at.logo = [Math.round((w - title.w) / 2), Math.max(16, Math.round((y0 - 60 - title.h) / 2) + 8)];
      at.joker = [w - 45, y0 - 24];
      at.bubble = w - 100 - 16;
      at.bubbleBox = [8, y0 - 48];
      at.candles = [];
    } else {
      const left = Math.round(w * 0.52), tileW = Math.min(196, w - left - 22), tileH = 48, gap = 6;
      wallpaper(s, 0, 0, w, h);
      wainscot(s, 0, h - 46, w, 46);
      this.window = [16, 8, left - 32, h - 50];
      const y0 = Math.round((h - 3 * tileH - 2 * gap) / 2) + 8;
      const x0 = left + Math.round((w - left - tileW) / 2) - 2;
      at.tiles = TILES.map((_, i) => [x0, y0 + i * (tileH + gap), tileW, tileH]);
      at.logo = [Math.round((left - title.w) / 2), 20];
      at.joker = [Math.round(left / 2) + 42, h - 47];
      at.bubble = 74;
      at.bubbleBox = [Math.round(left / 2) - 84, h - 80];
      at.candles = [[left - 2, h - 64], [w - 14, h - 64]];
    }
    const [wx, wy, ww, wh] = this.window;
    s.blit(nightWindow(ww, wh), wx, wy);
    for (const [x, y] of at.candles) glow(s, x + 4, y - 4, 34, 34, { soft: 1, strength: 0.75 });
    // gwiazdy, które migoczą ponad namalowanymi
    const rnd = random(9);
    this.stars = Array.from({ length: 16 }, () => [wx + 12 + rnd() * (ww - 24), wy + 12 + rnd() * (wh * 0.62), rnd() * 6]);

    const side = curtain(portrait ? Math.round(w * 0.21) : 46, h, portrait ? 0.4 : 0.58);
    this.front = new Surface(w, h);
    this.front.blit(side, 0, 0);
    if (portrait) this.front.blit(side, w - side.w, 0, { flipX: true });
    else this.front.blit(side, wx + ww + 14 - side.w, 0, { flipX: true });
    this.front.blit(valance(w, portrait ? 14 : 13), 0, 0);
    this.joker.setWidth(at.bubble);
  }

  update(dt) {
    this.clock.update(dt);
    this.joker.update(dt);
  }

  draw(s, ui) {
    const { at } = this, t = this.game.time;
    s.px.set(this.back.px);
    for (const [x, y, phase] of this.stars) {
      const light = Math.sin(t * 1.7 + phase);
      if (light > 0.55) s.set(x, y, 'i4');
      if (light > 0.93) s.set(x + 1, y, 'b4').set(x - 1, y, 'b4').set(x, y + 1, 'b4').set(x, y - 1, 'b4');
    }
    this.comet(s, t);
    for (const [x, y] of at.candles) {
      s.blit(CANDLE, x, y).blit(FLAMES[[0, 1, 2, 1][Math.floor(t * 7 + x) % 4]], x, y - 7);
    }
    s.blit(this.front, 0, 0);

    // logo lekko pływa, a co kilka sekund przechodzi po nim błysk
    const [lx, ly0] = at.logo, ly = ly0 + Math.round(Math.sin(t * 1.3) * 1.4);
    s.shadow(at.title, lx + 2, ly + 4).blit(at.title, lx, ly);
    const sweep = (t % 5) * 190 - 40;
    if (sweep < at.title.w + 90) {
      for (let y = 0; y < at.title.h; y++) {
        for (let x = Math.max(0, Math.floor(sweep - y * 0.7)); x < Math.min(at.title.w, sweep - y * 0.7 + 11); x++) {
          if (at.title.px[y * at.title.w + x]) s.set(lx + x, ly + y, LIGHTER[LIGHTER[s.get(lx + x, ly + y)]]);
        }
      }
    }

    this.joker.draw(s, ...at.joker, [40, 70]);
    TILES.forEach((info, i) => {
      const [x, y, w, h] = at.tiles[i];
      const state = ui.button(`tile-${info.id}`, at.tiles[i], `${[].concat(info.title)[0]}: ${info.sub}`, () => this.pick(info.id), { keys: [String(i + 1)] });
      const art = tile({ w, h, ...info, ...state });
      s.shadow(art, x + 1, y + 3).blit(art, x, y);
    });
    if (this.joker.speech && this.joker.show.value > 0.6) {
      const [x, y] = at.bubbleBox;
      drawBubble(s, x, y, this.joker.speech, { shown: Math.floor(this.joker.typed), tail: 'right', tailAt: 14 });
    }
  }

  /** Co kilkanaście sekund spada gwiazda. */
  comet(s, t) {
    const age = t % 13 - 6;
    if (age < 0 || age > 0.7) return;
    const [wx, wy, ww] = this.window, x = wx + ww * 0.25 + age * 120, y = wy + 22 + age * 46;
    for (let i = 0; i < 9; i++) {
      const px = Math.round(x - i * 2), py = Math.round(y - i * 0.77);
      if (px > wx + 5 && px < wx + ww - 6) s.set(px, py, i < 2 ? 'i4' : i < 5 ? 'b4' : 'b3');
    }
  }

  tap(x, y) {
    const [jx, jy] = this.at.joker;
    if (Math.abs(x - jx) < 26 && y > jy - 50 && y < jy + 20) this.joker.poke(140);
  }

  pick(id) {
    if (id === 'what') {
      this.joker.say('Kurs dorobię, jak *klepniesz styl!*', 'happy', this.at.bubble);
      return;
    }
    this.game.go('table', { school: id === 'school' });
  }
}
