/*
 * Zdrapka: dwie kwoty i mnożnik pod złotą folią. Zdrapuje się palcem, okruchy lecą, a pole, które jest już
 * prawie czyste, odsłania się samo. Zawsze wygrywa, bo to prezent od Bolca, a nie zakład.
 */
import { royal10, small7 } from '../art/font.js';
import { Particles } from '../art/fx.js';
import { gilded } from '../art/logo.js';
import { foil, paper } from '../art/ticket.js';
import { button } from '../art/ui.js';
import { audio } from '../core/audio.js';
import { Spring } from '../core/anim.js';
import { TICKET_EVERY } from '../game/seat.js';
import { ticket } from '../game/ticket.js';
import { t } from '../i18n/index.js';
import { DARKER } from '../gfx/palette.js';

const DONE = 0.52; // tyle zdrapanej folii odsłania resztę
const BRUSH = 6;

export class Scratch {
  constructor(table, kind, finish) {
    Object.assign(this, { table, kind, finish, age: 0, last: null, auto: 0, busy: true });
    this.ticket = ticket(kind);
    this.masks = [null, null, null];
    this.clean = [0, 0, 0];
    this.open = [false, false, false];
    this.flash = [0, 0, 0];
    this.drop = new Spring(1, { stiffness: 120, damping: 14 });
    this.drop.target = 0;
    this.fx = new Particles();
    this.result = 0;
    audio.play('ticket');
  }

  get complete() { return this.open.every(Boolean); }

  resize({ w, h, portrait }) {
    const { at } = this.table;
    if (portrait) {
      const cw = Math.min(172, w - 12), half = Math.floor((cw - 30) / 2), ch = Math.min(150, at.panelY - 60 - at.hud[1]);
      const low = ch < 142 ? 28 : 34;
      Object.assign(this, { w: cw, h: ch, x: Math.round((w - cw) / 2), y: Math.max(at.hud[1], Math.round((at.panelY - 56 - ch) / 2)) });
      this.fields = [[11, 38, half, low], [cw - 11 - half, 38, half, low], [11, 38 + low + 10, cw - 22, low]];
      this.sumY = 38 + low * 2 + 10 + Math.round((ch - 38 - low * 2 - 10 - 14) / 2);
    } else {
      const cw = 236, ch = 104, fw = 64;
      Object.assign(this, { w: cw, h: ch, x: Math.min(w - cw - 6, Math.round(w / 2 - cw / 2 + 58)), y: Math.max(8, Math.round((at.panelY - ch) / 2) - 6) });
      this.fields = [0, 1, 2].map((i) => [14 + i * (fw + 8), 38, fw, 36]);
      this.sumY = 82;
    }
    // folia zachowuje to, co już zdrapane, tylko gdy rozmiar pola się nie zmienił
    this.fields.forEach(([, , fw, fh], i) => {
      if (this.masks[i]?.length !== fw * fh) { this.masks[i] = new Uint8Array(fw * fh).fill(this.open[i] ? 0 : 1); this.clean[i] = this.open[i] ? 1 : 0; }
    });
  }

  press(x, y) { this.last = [x, y]; this.rub(x, y); }

  drag(x, y) {
    if (!this.last) return;
    const [px, py] = this.last, steps = Math.max(1, Math.ceil(Math.hypot(x - px, y - py) / 3));
    for (let i = 1; i <= steps; i++) this.rub(px + ((x - px) * i) / steps, py + ((y - py) * i) / steps);
    this.last = [x, y];
  }

  lift() { this.last = null; }

  /** Zdrapuje postrzępione kółko wokół punktu. */
  rub(px, py) {
    this.fields.forEach(([fx, fy, w, h], i) => {
      if (this.open[i]) return;
      const cx = px - this.x - fx, cy = py - this.y - fy, mask = this.masks[i];
      if (cx < -BRUSH || cy < -BRUSH || cx > w + BRUSH || cy > h + BRUSH) return;
      let gone = 0;
      for (let y = Math.max(0, Math.floor(cy - BRUSH)); y < Math.min(h, cy + BRUSH); y++) {
        for (let x = Math.max(0, Math.floor(cx - BRUSH)); x < Math.min(w, cx + BRUSH); x++) {
          const d = Math.hypot(x - cx, (y - cy) * 1.25) + ((x * 7 + y * 13) % 5) * 0.45;
          if (d < BRUSH && mask[y * w + x]) { mask[y * w + x] = 0; gone++; }
        }
      }
      if (!gone) return;
      this.clean[i] += gone / (w * h);
      audio.play('scratch', gone);
      this.table.game.buzz(6);
      for (let n = 0; n < Math.min(4, gone / 9); n++) this.fx.add('foil', px, py, { vx: (Math.random() - 0.5) * 70, vy: -20 - Math.random() * 50, gravity: 260, life: 0.6 });
      if (this.clean[i] > DONE) this.uncover(i);
    });
  }

  uncover(i) {
    if (this.open[i]) return;
    const [x, y, w, h] = this.fields[i];
    this.open[i] = true;
    this.masks[i].fill(0);
    this.flash[i] = 0.12;
    this.fx.sparks(this.x + x, this.y + y, w, h, 10, 0.3);
    audio.play('count', this.open.filter(Boolean).length * 2);
    if (this.complete) { this.result = 0.001; audio.play('stamp'); this.table.game.shake(3, 0.25); this.table.game.buzz([20, 30, 40]); }
  }

  /** Leniwa wersja: pola odsłaniają się po kolei. */
  hurry() { this.auto ||= 0.01; }

  update(dt) {
    this.age += dt;
    this.drop.update(dt);
    this.fx.update(dt);
    this.flash = this.flash.map((v) => Math.max(0, v - dt));
    if (this.result) this.result += dt;
    if (this.auto) {
      this.auto += dt;
      const i = Math.floor(this.auto / 0.28) - 1;
      if (i >= 0 && i < 3) this.uncover(i);
    }
    // wynik widać co najmniej chwilę, ale szybkie stuknięcie nie przepada
    if (this.taken && this.result > 0.45) this.finish(this.ticket.total);
  }

  draw(s, ui) {
    const { table, ticket: { fields, total } } = this, { at, joker } = table;
    s.tint(0, 0, s.w, s.h, DARKER).tint(0, 0, s.w, s.h, DARKER, 0.5);
    table.drawJoker(s);
    joker.drawSpeech(s, at.bubble, at.joker[1] + 10);
    const x = this.x, y = this.y - Math.round(this.drop.value * (this.h + 40)), sub = t(`ticket.${this.kind}`, { n: TICKET_EVERY });
    const base = paper(this.w, this.h, t('ticket.title'), sub, this.fields);
    s.shadow(base, x + 3, y + 5).blit(base, x, y);
    this.fields.forEach(([fx, fy, w, h], i) => {
      const text = i < 2 ? String(fields[i]) : `×${fields[i]}`, mid = x + fx + w / 2, top = y + fy + Math.round((h - 10) / 2);
      royal10.center(s, text, mid, top + 1, 'i1');
      royal10.center(s, text, mid, top, i < 2 ? 'n2' : 'r3');
      if (this.open[i]) { if (this.flash[i]) s.rect(x + fx, y + fy, w, h, 'i4'); return; }
      const cover = foil(w, h, i * 3), mask = this.masks[i];
      for (let j = 0, n = 0; j < h; j++) for (let k = 0; k < w; k++, n++) if (mask[n]) s.set(x + fx + k, y + fy + j, cover.px[n]);
    });
    const mid = x + this.w / 2;
    if (this.result) {
      const grow = Math.min(1, this.result * 5), sum = gilded(String(total), { scale: 2, depth: 3 });
      s.blit(sum, mid - sum.w / 2, y + this.sumY - 8 - Math.round((1 - grow) * 14));
    } else {
      const [a, b] = this.fields;
      royal10.center(s, '+', x + (a[0] + a[2] + b[0]) / 2, y + a[1] + a[3] / 2 - 5, 'g5');
      if (this.age % 1.6 < 1.1) smallHint(s, t(table.game.hover ? 'ticket.mouse' : 'ticket.hint'), mid, y + this.sumY);
    }
    this.fx.draw(s);
    const bw = Math.min(at.content - 12, 168), box = [Math.round(at.cx - bw / 2), at.panelY + 12 + Math.round((at.rows[0] + at.rows[1] - 31) / 2), bw, 31];
    s.blit(table.rooms.glow[1].crop(0, at.panelY, s.w, s.h - at.panelY), 0, at.panelY);
    if (this.complete) {
      const state = ui.button('take', box, t('ticket.take', { total }), () => { this.taken = true; }, { keys: [' ', 'enter'] });
      s.blit(button({ w: bw, h: 31, ramp: 'g', label: t('ticket.take', { total }), ...state }), box[0], box[1]);
    } else {
      const state = ui.button('auto', box, t('ticket.auto'), () => this.hurry(), { keys: [' ', 'enter'] });
      s.blit(button({ w: bw, h: 31, ramp: 'n', label: t('ticket.auto'), ...state }), box[0], box[1]);
    }
  }
}

const smallHint = (s, text, x, y) => { small7.center(s, text, x, y + 1, 'n0'); small7.center(s, text, x, y, 'g4'); };
