import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CARD_H, CARD_W } from '../js/art/cards.js';
import { grid } from '../js/core/screen.js';
import { spread, tableLayout } from '../js/scenes/layout.js';

/** [nazwa, szerokość CSS, wysokość CSS, gęstość, wcięcia w CSS px]. W Safari i Chrome paski zabierają część wysokości. */
export const DEVICES = [
  ['iPhone SE Safari', 375, 553, 2], ['iPhone SE pełny', 375, 667, 2], ['iPhone 13 mini', 375, 629, 3], ['iPhone 14 Safari', 390, 664, 3],
  ['iPhone 14 z ekranu głównego', 390, 844, 3, { top: 47, bottom: 34 }], ['iPhone 15 Pro Safari', 393, 659, 3], ['iPhone 15 Pro z ekranu głównego', 393, 852, 3, { top: 59, bottom: 34 }],
  ['iPhone Pro Max', 430, 739, 3], ['iPhone Pro Max z ekranu głównego', 430, 932, 3, { top: 59, bottom: 34 }],
  ['Pixel 7', 412, 732, 2.625], ['Pixel 7 pełny', 412, 915, 2.625, { top: 30 }], ['Galaxy S', 360, 612, 3], ['Galaxy S pełny', 360, 800, 3], ['mały Android', 360, 560, 2], ['stary mały', 320, 460, 2], ['Fold złożony', 344, 740, 3], ['Fold otwarty', 690, 829, 2.5],
  ['tablet pion', 768, 954, 2], ['okno na pół ekranu', 960, 1000, 1],
];
export const WIDE = [
  ['laptop 1440', 1440, 780, 2], ['laptop 1366', 1366, 650, 1], ['pełne HD', 1920, 950, 1], ['małe okno', 1024, 600, 1], ['tablet poziom', 1024, 698, 2],
  ['iPhone 14 poziom', 844, 340, 3, { left: 47, right: 47 }], ['iPhone 14 poziom pełny', 844, 390, 3, { left: 47, right: 47, bottom: 21 }], ['Galaxy poziom', 800, 312, 3], ['ultrapanorama', 2560, 1080, 1],
];

export function screenOf([, cw, ch, dpr, safe = {}]) {
  const { portrait, pixel, w, h } = grid(Math.round(cw * dpr), Math.round(ch * dpr)), unit = pixel / dpr;
  return { w, h, portrait, unit, safe: Object.fromEntries(['top', 'right', 'bottom', 'left'].map((side) => [side, Math.ceil((safe[side] || 0) / unit)])) };
}

test('siatka: piksel gry jest całkowity, a obraz wypełnia ekran', () => {
  for (const device of [...DEVICES, ...WIDE]) {
    const [name, cw, ch, dpr] = device, dw = Math.round(cw * dpr), dh = Math.round(ch * dpr), { pixel, w, h } = grid(dw, dh);
    assert.ok(Number.isInteger(pixel) && pixel >= 1, name);
    assert.ok(w * pixel >= dw && w * pixel < dw + pixel && h * pixel >= dh && h * pixel < dh + pixel, name);
  }
});

test('stół mieści się na każdym ekranie, a karty się nie zasłaniają', () => {
  for (const device of [...DEVICES, ...WIDE]) {
    const [name] = device, screen = screenOf(device), at = tableLayout(screen), { w, h, safe } = screen;
    const note = `${name} ${w}x${h}`;
    assert.ok(at.arcY >= safe.top + 20 && at.dealerY > at.arcY, note);
    assert.ok(at.playerY >= at.dealerY + CARD_H + 3, `${note}: rzędy kart ${at.dealerY} i ${at.playerY}`);
    assert.ok(at.playerY + CARD_H + (at.portrait ? 9 : 0) <= at.panelY, `${note}: karty wchodzą na panel`);
    assert.ok(at.panelY + 12 + at.rows[0] + (at.rows[1] ? at.rows[1] + 2 : 0) <= h - at.floor + 1, `${note}: przyciski poza ekranem`);
    assert.ok(at.portrait || at.bubble.width >= 78, `${note}: dymek ${at.bubble.width}`);
    if (at.portrait) assert.ok(at.bubble.width >= 78 && at.bubble.x + at.bubble.width + 16 <= w, `${note}: dymek`);
    const [sx, sy] = at.stack;
    assert.ok(sx >= 4 && sx + 28 <= w && sy < at.panelY, `${note}: żetony`);
  }
});

test('ręka krupiera i gracza stoją na środku i nie wychodzą poza ekran', () => {
  for (const device of [...DEVICES, ...WIDE]) {
    const screen = screenOf(device), at = tableLayout(screen);
    for (let n = 1; n <= 9; n++) {
      const [box] = spread([n], 0, at);
      assert.ok(Math.abs(box.x + box.width / 2 - screen.w / 2) <= 1, `${device[0]}: ${n} kart nie na środku`);
      assert.ok(box.x >= 0 && box.x + box.width <= screen.w);
    }
  }
});

test('do czterech rąk po rozdzieleniu widać każdą', () => {
  for (const device of [...DEVICES, ...WIDE]) {
    const screen = screenOf(device), at = tableLayout(screen), note = `${device[0]} ${screen.w}`;
    for (const sizes of [[2, 1], [2, 2], [5, 4], [3, 1, 1], [2, 4, 1], [3, 3, 4], [2, 1, 1, 1], [3, 3, 2, 1], [3, 3, 3, 4], [5, 3, 1, 1]]) {
      for (let active = 0; active < sizes.length; active++) {
        const boxes = spread(sizes, active, at);
        assert.ok(boxes[0].x >= 2 && boxes.at(-1).x + boxes.at(-1).width <= screen.w - 2, `${note}: ${sizes} poza ekranem`);
        for (let i = 1; i < boxes.length; i++) assert.ok(boxes[i].x - boxes[i - 1].x >= 14, `${note}: ${sizes}, ręka ${i - 1} zasłonięta`);
        assert.ok(boxes[active].width <= CARD_W + 16 * 8 && (sizes[active] < 2 || boxes[active].step >= 9), `${note}: ${sizes} aktywna ${active} ma krok ${boxes[active].step}`);
      }
    }
  }
});
