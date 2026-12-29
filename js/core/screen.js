/*
 * Płótno i siatka pikseli. Piksel gry to zawsze całkowita liczba pikseli ekranu, więc nic się nie rozmywa.
 */
import { RGB } from '../gfx/palette.js';
import { Surface } from '../gfx/surface.js';

/** Najmniejszy obszar, w którym układ się mieści. Od niego zależy, jak duży może być piksel. */
const MIN = { portrait: [180, 276], landscape: [384, 212] };

export class Screen {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.colors = new Uint32Array(256);
    RGB.forEach(([r, g, b], i) => { this.colors[i] = (255 << 24 | b << 16 | g << 8 | r) >>> 0; });
    this.listeners = [];
    new ResizeObserver(() => this.fit()).observe(canvas.parentElement);
    this.fit();
  }

  onResize(listener) { this.listeners.push(listener); }

  fit() {
    const box = this.canvas.parentElement, dpr = window.devicePixelRatio || 1;
    const dw = Math.max(1, Math.round(box.clientWidth * dpr)), dh = Math.max(1, Math.round(box.clientHeight * dpr));
    const portrait = dh > dw;
    const [mw, mh] = MIN[portrait ? 'portrait' : 'landscape'];
    const pixel = Math.max(1, Math.floor(Math.min(dw / mw, dh / mh)));
    const w = Math.ceil(dw / pixel), h = Math.ceil(dh / pixel);
    this.unit = pixel / dpr; // piksel gry w jednostkach CSS
    if (this.surface && this.surface.w === w && this.surface.h === h) return;
    Object.assign(this, { w, h, portrait, surface: new Surface(w, h) });
    this.canvas.width = w;
    this.canvas.height = h;
    this.canvas.style.width = `${w * this.unit}px`;
    this.canvas.style.height = `${h * this.unit}px`;
    this.image = this.ctx.createImageData(w, h);
    this.out = new Uint32Array(this.image.data.buffer);
    for (const listener of this.listeners) listener();
  }

  /** Pokazuje powierzchnię; dx, dy to wstrząs ekranu. */
  present(dx = 0, dy = 0) {
    const { surface: { px }, out, colors, w, h } = this;
    if (dx || dy) {
      for (let y = 0; y < h; y++) {
        const from = Math.max(0, Math.min(h - 1, y - dy)) * w;
        for (let x = 0; x < w; x++) out[y * w + x] = colors[px[from + Math.max(0, Math.min(w - 1, x - dx))]];
      }
    } else for (let i = 0; i < px.length; i++) out[i] = colors[px[i]];
    this.ctx.putImageData(this.image, 0, 0);
  }

  /** Zdarzenie myszy albo palca -> punkt na siatce gry. */
  point(event) {
    const box = this.canvas.getBoundingClientRect();
    return [(event.clientX - box.left) / this.unit, (event.clientY - box.top) / this.unit];
  }
}
