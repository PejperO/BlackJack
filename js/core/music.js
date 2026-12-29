/*
 * Muzyka w tle, układana na bieżąco: przydymiony lounge w d-moll i trzask świec. Nic się nie zapętla co do nuty,
 * więc po godzinie nie męczy. Każda warstwa ma swoją głośność, a miejsce w grze decyduje, które słychać.
 */
import { rand } from './synth.js';

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
const BEAT = 60 / 74, SWING = 0.62; // druga ósemka lekko spóźniona

/** Takt: [bas, akord, dźwięki melodii]. */
const BARS = {
  Dm9: [38, [53, 57, 60, 64], [74, 77, 81, 84]],
  DmC: [36, [53, 57, 60, 64], [76, 77, 81, 86]],
  Bb: [34, [50, 53, 57, 62], [74, 77, 81, 82]],
  A7: [33, [49, 55, 58, 64], [73, 76, 79, 82]],
  Gm9: [31, [53, 57, 58, 62], [74, 77, 79, 81]],
  C9: [36, [52, 58, 62, 67], [74, 76, 79, 82]],
  F: [41, [52, 57, 60, 67], [72, 76, 79, 81]],
  Em: [40, [52, 55, 58, 62], [74, 76, 79, 82]],
};
const FORM = ['Dm9', 'DmC', 'Bb', 'A7', 'Dm9', 'DmC', 'Bb', 'A7', 'Gm9', 'C9', 'F', 'Bb', 'Em', 'A7', 'Dm9', 'A7'];
/** Rytmy melodii w ósemkach taktu. */
const PHRASES = [[0, 3, 6], [1, 2, 5], [0, 5], [3, 4, 7], [2], [0, 2, 3], []];

/** Głośność warstw w różnych miejscach gry. */
const PLACES = {
  splash: { pad: 0, bass: 0, bell: 0, brush: 0, fire: 1 },
  menu: { pad: 1, bass: 0.55, bell: 1, brush: 0, fire: 0.8 },
  table: { pad: 0.6, bass: 0.8, bell: 0.5, brush: 0.5, fire: 0.45 },
  lesson: { pad: 0.7, bass: 0.5, bell: 0.8, brush: 0.25, fire: 0.45 },
  summary: { pad: 0.9, bass: 0.6, bell: 0.7, brush: 0, fire: 0.6 },
};

export class Music {
  constructor(synth, out) {
    const { ctx } = synth;
    Object.assign(this, { synth, ctx, out, step: 0, next: 0, crackle: 0, place: 'splash', heat: 0 });
    // pogłos sali: szum wygasający przez dwie sekundy
    const length = Math.floor(ctx.sampleRate * 2), room = ctx.createBuffer(2, length, ctx.sampleRate);
    for (const channel of [0, 1]) {
      const data = room.getChannelData(channel);
      for (let i = 0, last = 0; i < length; i++) { last += ((Math.random() * 2 - 1) - last) * 0.35; data[i] = last * (1 - i / length) ** 3; }
    }
    this.hall = ctx.createConvolver();
    this.hall.buffer = room;
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    this.hall.connect(wet).connect(out);
    this.layers = {};
    for (const name of Object.keys(PLACES.menu)) {
      const gain = this.layers[name] = ctx.createGain();
      gain.gain.value = 0;
      gain.connect(out);
      if (name !== 'bass' && name !== 'fire') gain.connect(this.hall);
    }
    // cichy pomruk ognia
    const hum = ctx.createBufferSource(), low = ctx.createBiquadFilter(), soft = ctx.createGain();
    hum.buffer = synth.noise;
    hum.loop = true;
    low.type = 'lowpass';
    low.frequency.value = 240;
    soft.gain.value = 0.05;
    hum.connect(low).connect(soft).connect(this.layers.fire);
    hum.start();
    this.hum = hum;
    this.mix();
  }

  /** place: gdzie jest gracz, heat: od 0 do 3, rośnie z passą wygranych. */
  set(place, heat = 0) {
    if (this.place === place && this.heat === heat) return;
    Object.assign(this, { place, heat });
    this.mix();
  }

  mix() {
    const levels = PLACES[this.place];
    for (const [name, gain] of Object.entries(this.layers)) {
      const level = name === 'brush' && this.heat ? levels.brush + this.heat * 0.25 : levels[name];
      gain.gain.setTargetAtTime(level, this.ctx.currentTime, 0.8);
    }
  }

  /** Dokłada nuty na najbliższe pół sekundy. Wołane kilka razy na sekundę. */
  tick(ahead = 0.6) {
    const now = this.ctx.currentTime;
    if (this.next < now) { this.next = now + 0.08; this.crackle = Math.max(this.crackle, now); }
    while (this.crackle < now + ahead) {
      this.pop(this.crackle - now);
      this.crackle += -Math.log(1 - Math.random()) * 0.21;
    }
    while (this.next < now + ahead) {
      this.play(this.step, this.next - now);
      this.next += BEAT * (this.step % 2 ? 1 - SWING : SWING);
      this.step++;
    }
  }

  pop(at) {
    const big = Math.random() < 0.12;
    this.synth.hiss(rand(1100, 5200), { at, q: 2, attack: 0.001, decay: big ? rand(0.02, 0.05) : rand(0.004, 0.014), gain: big ? 0.09 : rand(0.02, 0.055), out: this.layers.fire });
  }

  /** Jedna ósemka. */
  play(step, at) {
    const { synth, layers, heat } = this, beat = step % 8, bar = Math.floor(step / 8), [bass, chord, tune] = BARS[FORM[bar % FORM.length]], length = BEAT * 4;
    if (beat === 0) {
      for (const note of chord) for (const detune of [-7, 6]) synth.tone(hz(note), { type: 'sawtooth', at, attack: 1.1, decay: length * 0.95, gain: 0.014, cut: 620, detune, out: layers.pad });
      if (bar % 2 === 0) this.phrase = [PHRASES[Math.floor(Math.random() * PHRASES.length)], Math.floor(Math.random() * 4)];
    }
    // bas z alikwotem o oktawę wyżej, żeby było go słychać także z głośnika telefonu
    const root = beat === 0 ? bass : beat === 4 ? bass + (Math.random() < 0.7 ? 7 : 12) : beat === 7 && Math.random() < 0.3 ? bass + 5 : 0;
    if (root) {
      synth.tone(hz(root), { type: 'triangle', at, attack: 0.012, decay: beat === 0 ? 1.1 : 0.7, gain: 0.15, cut: 500, out: layers.bass });
      synth.tone(hz(root + 12), { type: 'sine', at, attack: 0.01, decay: 0.5, gain: 0.05, out: layers.bass });
    }
    const [rhythm, start] = this.phrase, n = rhythm.indexOf(beat);
    if (n >= 0 && Math.random() < 0.86) this.bell(tune[(start + n * (bar % 4 < 2 ? 1 : 3)) % tune.length] - (Math.random() < 0.25 ? 12 : 0), at, 0.05);
    if (beat % 2 === 0) synth.hiss(7200, { type: 'highpass', at, attack: 0.004, decay: beat % 4 === 2 ? 0.13 : 0.05, gain: beat % 4 === 2 ? 0.03 : 0.014, out: layers.brush });
    else if (heat || Math.random() < 0.4) synth.hiss(8600, { type: 'highpass', at, attack: 0.003, decay: 0.04, gain: 0.012, out: layers.brush });
    // passa wygranych dokłada przebiegającą figurę
    if (heat > 1 && this.place === 'table') this.bell(chord[(step * 3) % 4] + 12, at, 0.018 + heat * 0.004);
  }

  /** Pozytywka: czysty ton i krótki dzwoneczek nad nim. */
  bell(note, at, gain) {
    const { synth, layers: { bell } } = this;
    synth.tone(hz(note), { type: 'sine', at, attack: 0.004, decay: 1.5, gain, out: bell });
    synth.tone(hz(note) * 3.01, { type: 'sine', at, attack: 0.002, decay: 0.28, gain: gain * 0.22, out: bell });
    synth.tone(hz(note), { type: 'triangle', at, attack: 0.004, decay: 0.35, gain: gain * 0.3, cut: 1800, out: bell });
  }
}
