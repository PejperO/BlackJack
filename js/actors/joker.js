/* Joker jako aktor: wychyla się zza krawędzi, mruga, gada w dymku, a dzwonki bujają się za ruchem. */
import { HORNS, JOKER_H, JOKER_W, drawJoker } from '../art/joker.js';
import { layoutSpeech, speechLength } from '../art/ui.js';
import { audio } from '../core/audio.js';
import { Spring } from '../core/anim.js';

const FRAME = 1 / 15; // klatki jak w ręcznie rysowanej animacji
/** Ręce do nastroju, liczone od środka twarzy. */
const HANDS = {
  idle: {},
  smug: { right: ['up', 24, 3] },
  happy: { right: ['thumb', 24, 5] },
  wink: { right: ['up', 24, 3] },
  shock: { left: ['open', -40, 8], right: ['open', 24, 8] },
  angry: {},
  sad: { left: ['open', -40, 14], right: ['open', 24, 14] },
};

export class JokerActor {
  constructor() {
    this.show = new Spring(0, { stiffness: 120, damping: 13 });
    this.sway = HORNS.map(() => [new Spring(0, { stiffness: 90, damping: 5 }), new Spring(0, { stiffness: 90, damping: 5 })]);
    this.mood = 'idle';
    this.time = 0;
    this.tick = 0;
    this.blinkAt = 2;
    this.speech = null;
    this.typed = 0;
    this.tilt = 7;
  }

  get talking() { return this.speech && this.typed < this.length; }

  get busy() { return this.show.moving || this.talking; }

  enter() { if (!this.show.target) { this.show.target = 1; audio.play('bells'); } }

  leave() { this.show.target = 0; this.speech = null; }

  /** Szturchnięcie: dzwonki podskakują. */
  poke(force = 90) {
    for (const [x, y] of this.sway) { x.speed += (Math.random() - 0.5) * force * 2; y.speed -= force * (0.5 + Math.random()); }
    audio.play('bells');
  }

  say(text, mood = 'idle', width = 110) {
    this.mood = mood;
    this.text = text;
    this.setWidth(width);
    this.typed = 0;
    this.poke(40);
  }

  setWidth(width) {
    if (!this.text) return;
    this.speech = layoutSpeech(this.text, width);
    this.speechWidth = width;
    this.length = speechLength(this.speech);
    this.letters = this.speech.lines.flat().map((word) => word.text).join(' ');
  }

  hush() { this.speech = null; this.text = null; }

  update(dt) {
    this.time += dt;
    this.show.update(dt);
    if (this.talking) {
      const before = Math.floor(this.typed);
      this.typed = Math.min(this.length, this.typed + dt * 48);
      const at = Math.floor(this.typed);
      if (at > before && at % 2 === 0 && /[\p{L}\d]/u.test(this.letters[at] || '')) audio.play('voice', this.letters.charCodeAt(at));
    }
    this.sway.forEach(([x, y], i) => {
      x.target = Math.sin(this.time * 1.5 + i * 1.9) * 1.3 - this.show.speed * 1.6 + (this.talking ? Math.sin(this.time * 13 + i) * 1.2 : 0);
      y.target = Math.sin(this.time * 2.1 + i) * 0.7 + (this.talking ? Math.cos(this.time * 15 + i) : 0);
      x.update(dt);
      y.update(dt);
    });
    this.blinkAt -= dt;
    if (this.blinkAt < -0.13) this.blinkAt = 1.8 + Math.random() * 3.4;
    this.tick += dt;
    if (this.tick > FRAME || !this.frame) {
      this.tick %= FRAME;
      this.render();
    }
  }

  render() {
    const mouth = this.talking ? ['talk', 'small', 'talk', null][Math.floor(this.time * 11) % 4] : null;
    const limit = (v) => Math.max(-9, Math.min(9, Math.round(v)));
    const art = drawJoker({
      mood: this.mood, mouth, blink: this.blinkAt < 0,
      sway: this.sway.map(([x, y]) => [limit(x.value), limit(y.value)]),
      ...HANDS[this.mood],
    });
    this.frame = art.rotated(this.tilt + Math.max(-6, Math.min(6, this.show.speed * 2.2)), 52, 100);
  }

  /** (x, y): gdzie ma być środek twarzy, gdy Joker jest w pełni wychylony; from: skąd wyjeżdża. */
  draw(s, x, y, from = [-70, 10], options) {
    if (!this.frame || (this.show.value < 0.02 && !this.show.target)) return;
    const hidden = 1 - this.show.value, bob = Math.round(Math.sin(this.time * 2.3) * 1.2);
    s.blit(this.frame, x - 52 + from[0] * hidden, y - 62 + from[1] * hidden + bob, options);
  }
}

export { JOKER_W, JOKER_H };
