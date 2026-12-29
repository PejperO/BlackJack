/*
 * Płótno i siatka pikseli. Piksel gry to zawsze całkowita liczba pikseli ekranu, więc nic się nie rozmywa.
 */
import { RGB } from '../gfx/palette.js';
import { Surface } from '../gfx/surface.js';

/** Najmniejszy obszar, w którym układ się mieści. Od niego zależy, jak duży może być piksel. */
const MIN = { portrait: [180, 276], landscape: [384, 212] };

/** Rozmiar siatki dla ekranu o podanej liczbie pikseli. */
export function grid(dw, dh) {
  const portrait = dh > dw, [mw, mh] = MIN[portrait ? 'portrait' : 'landscape'];
  const pixel = Math.max(1, Math.floor(Math.min(dw / mw, dh / mh)));
  return { portrait, pixel, w: Math.ceil(dw / pixel), h: Math.ceil(dh / pixel) };
}

export class Screen {
  constructor(canvas, controls) {
    this.canvas = canvas;
    this.controls = controls;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.colors = new Uint32Array(256);
    RGB.forEach(([r, g, b], i) => { this.colors[i] = (255 << 24 | b << 16 | g << 8 | r) >>> 0; });
    // wcięcia na notch i pasek domowy telefonu: gra rysuje tło pod nimi, ale nie kładzie tam przycisków
    this.probe = document.createElement('i');
    this.probe.style.cssText = 'position:absolute;inset:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
    canvas.parentElement.prepend(this.probe);
    // po obrocie telefonu wcięcia potrafią zmienić się później niż rozmiar, dlatego patrzymy też na nie
    const observer = new ResizeObserver(() => this.fit());
    for (const el of [canvas.parentElement, this.probe]) observer.observe(el);
    addEventListener('resize', () => this.fit());
    this.fit();
  }

  fit() {
    const box = this.canvas.parentElement, dpr = window.devicePixelRatio || 1;
    const dw = Math.max(1, Math.round(box.clientWidth * dpr)), dh = Math.max(1, Math.round(box.clientHeight * dpr));
    const { portrait, pixel, w, h } = grid(dw, dh), unit = pixel / dpr; // piksel gry w jednostkach CSS
    const style = getComputedStyle(this.probe);
    const [top, right, bottom, left] = ['Top', 'Right', 'Bottom', 'Left'].map((side) => Math.ceil(parseFloat(style[`padding${side}`]) / unit) || 0);
    const key = [w, h, unit, top, right, bottom, left].join();
    if (this.key === key) return;
    Object.assign(this, { key, unit, w, h, portrait, safe: { top, right, bottom, left } });
    if (!this.surface || this.surface.w !== w || this.surface.h !== h) {
      this.surface = new Surface(w, h);
      this.canvas.width = w;
      this.canvas.height = h;
      this.image = this.ctx.createImageData(w, h);
      this.out = new Uint32Array(this.image.data.buffer);
    }
    // niepełny piksel gry wystaje po równo z obu stron, żeby obraz był na środku
    const x = `${-Math.floor((w * pixel - dw) / 2) / dpr}px`, y = `${-Math.floor((h * pixel - dh) / 2) / dpr}px`;
    Object.assign(this.canvas.style, { width: `${w * unit}px`, height: `${h * unit}px`, left: x, top: y });
    Object.assign(this.controls.style, { left: x, top: y });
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
