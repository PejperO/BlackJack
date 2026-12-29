/* Dźwięki kasyna składane w locie z prostych tonów i szumu, bez żadnych plików. */

const KEY = 'blackjack-sound';
const rand = (from, to) => from + Math.random() * (to - from);
/** Pentatonika: kolejne stopnie zawsze brzmią razem dobrze. */
const SCALE = [0, 2, 4, 7, 9];
const note = (step, base = 523.25) => base * 2 ** ((SCALE[((step % 5) + 5) % 5] + 12 * Math.floor(step / 5)) / 12);

class Sound {
  constructor() {
    try { this.on = localStorage.getItem(KEY) !== 'off'; } catch { this.on = true; }
  }

  /** Przeglądarka pozwala grać dopiero po dotknięciu strony. */
  unlock() {
    if (!this.on) return;
    if (!this.ctx) {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      this.ctx = new Context();
      const squash = this.ctx.createDynamicsCompressor();
      this.out = this.ctx.createGain();
      this.out.gain.value = 0.55;
      this.out.connect(squash).connect(this.ctx.destination);
      const noise = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate), data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      this.noise = noise;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  toggle() {
    this.on = !this.on;
    try { localStorage.setItem(KEY, this.on ? 'on' : 'off'); } catch { /* tryb prywatny */ }
    if (this.on) this.unlock(); else this.ctx?.suspend();
    return this.on;
  }

  envelope(at, attack, decay, gain) {
    const g = this.ctx.createGain(), t = this.ctx.currentTime + at;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    g.connect(this.out);
    return [g, t, t + attack + decay + 0.02];
  }

  tone(freq, { to = freq, type = 'triangle', at = 0, attack = 0.003, decay = 0.1, gain = 0.15, cut = 0 } = {}) {
    const [g, start, stop] = this.envelope(at, attack, decay, gain), osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (to !== freq) osc.frequency.exponentialRampToValueAtTime(to, stop);
    if (cut) {
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = cut;
      osc.connect(filter).connect(g);
    } else osc.connect(g);
    osc.start(start);
    osc.stop(stop);
  }

  hiss(freq, { to = freq, type = 'bandpass', q = 0.8, at = 0, attack = 0.002, decay = 0.05, gain = 0.15 } = {}) {
    const [g, start, stop] = this.envelope(at, attack, decay, gain), src = this.ctx.createBufferSource(), filter = this.ctx.createBiquadFilter();
    src.buffer = this.noise;
    src.loop = true;
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(freq, start);
    if (to !== freq) filter.frequency.exponentialRampToValueAtTime(to, stop);
    src.connect(filter).connect(g);
    src.start(start, Math.random() * 0.5);
    src.stop(stop);
  }

  play(name, value) {
    if (!this.on || !this.ctx || this.ctx.state !== 'running') return;
    SOUNDS[name](this, value);
  }
}

const SOUNDS = {
  click(a) { a.tone(560, { to: 380, decay: 0.05, gain: 0.16 }); a.hiss(4500, { type: 'highpass', decay: 0.015, gain: 0.06 }); },
  slide(a) { a.hiss(1700, { to: 5200, attack: 0.02, decay: 0.09, gain: 0.26 }); },
  land(a) { a.tone(180, { to: 80, type: 'sine', decay: 0.07, gain: 0.34 }); a.hiss(900, { type: 'lowpass', decay: 0.03, gain: 0.16 }); },
  flip(a) { a.hiss(2600, { type: 'highpass', decay: 0.025, gain: 0.18 }); a.tone(330, { to: 560, decay: 0.06, gain: 0.1 }); },
  chip(a) {
    for (const at of [0, rand(0.03, 0.05)]) {
      for (const f of [2637, 3951, 5613]) a.tone(f * rand(0.97, 1.03), { type: 'sine', at, decay: rand(0.05, 0.1), gain: 0.06 });
      a.hiss(6500, { type: 'highpass', at, decay: 0.012, gain: 0.1 });
    }
  },
  /** Kolejny stopień nabijania punktów. */
  count(a, step = 0) {
    a.tone(note(step), { type: 'square', decay: 0.12, gain: 0.07, cut: 2600 });
    a.tone(note(step) * 2, { decay: 0.16, gain: 0.07 });
  },
  coin(a, step = 0) {
    a.tone(note(step, 1046.5), { type: 'square', decay: 0.05, gain: 0.04, cut: 5000 });
    a.tone(note(step + 2, 1046.5), { at: 0.045, decay: 0.2, gain: 0.08 });
  },
  shuffle(a) { for (let i = 0; i < 13; i++) a.hiss(rand(2200, 3600), { at: i * 0.028 + rand(0, 0.008), decay: 0.022, gain: 0.2 }); },
  curtain(a) { a.hiss(260, { to: 1300, attack: 0.16, decay: 0.3, gain: 0.2, q: 0.5 }); },
  win(a) {
    [0, 1, 2, 3, 5].forEach((step, i) => {
      a.tone(note(step), { type: 'square', at: i * 0.075, decay: 0.16, gain: 0.07, cut: 3200 });
      a.tone(note(step) * 1.5, { at: i * 0.075, decay: 0.24, gain: 0.08 });
    });
  },
  blackjack(a) {
    const tune = [[392, 0], [523.25, 0.11], [659.25, 0.22], [783.99, 0.33], [659.25, 0.47], [783.99, 0.57], [1046.5, 0.7]];
    tune.forEach(([f, at], i) => {
      const last = i === tune.length - 1;
      a.tone(f, { type: 'square', at, decay: last ? 0.9 : 0.18, gain: 0.09, cut: 3400 });
      a.tone(f / 2, { type: 'triangle', at, decay: last ? 0.9 : 0.2, gain: 0.14 });
      if (last) for (const k of [1.25, 1.5, 2]) a.tone(f * k, { at, decay: 1, gain: 0.05 });
    });
    for (let i = 0; i < 22; i++) a.tone(note(Math.floor(rand(5, 15))), { type: 'sine', at: 0.75 + i * 0.045, decay: 0.16, gain: 0.035 });
  },
  push(a) { for (const at of [0, 0.13]) a.tone(392, { type: 'square', at, decay: 0.1, gain: 0.08, cut: 1800 }); },
  lose(a) { [329.6, 311.1, 293.7, 261.6].forEach((f, i) => a.tone(f, { to: i === 3 ? 196 : f, type: 'square', at: i * 0.13, decay: i === 3 ? 0.4 : 0.13, gain: 0.08, cut: 1300 })); },
  bust(a) { a.hiss(1400, { to: 90, type: 'lowpass', decay: 0.4, gain: 0.4 }); a.tone(260, { to: 48, type: 'sawtooth', decay: 0.42, gain: 0.13, cut: 900 }); },
  /** Głos Jokera: krótkie mruknięcie na literę. */
  voice(a, code = 0) { a.tone(250 + (code % 11) * 17, { to: 235 + (code % 7) * 24, type: 'square', decay: 0.045, gain: 0.05, cut: 1500 }); },
  bells(a) { for (let i = 0; i < 6; i++) a.tone([3136, 3520, 4186, 4699][i % 4] * rand(0.98, 1.02), { type: 'sine', at: rand(0, 0.22), decay: 0.14, gain: 0.035 }); },
  purr(a) { for (let i = 0; i < 26; i++) a.hiss(150, { type: 'lowpass', at: i * 0.044, attack: 0.012, decay: 0.03, gain: 0.5 * Math.sin(((i + 1) / 27) * Math.PI) }); },
};

export const audio = new Sound();
