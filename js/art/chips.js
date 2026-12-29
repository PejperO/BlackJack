/* Żetony: z góry na tacce i w locie, z boku w stosikach. */
import { Surface } from '../gfx/surface.js';
import { tiny5 } from './font.js';

/** Nominały od najniższego. Wszystkie są wielokrotnością 10, więc wypłata 3:2 zawsze wychodzi w całych monetach. */
export const CHIPS = [
  { value: 10, edge: 'b2', dark: 'b1', light: 'b3', face: 'b1', spot: 'i3', text: 'i4' },
  { value: 50, edge: 'r3', dark: 'r1', light: 'r4', face: 'r1', spot: 'i3', text: 'i4' },
  { value: 100, edge: 'n3', dark: 'n1', light: 'n4', face: 'n1', spot: 'g4', text: 'g5' },
  { value: 500, edge: 'g3', dark: 'g1', light: 'g4', face: 'r1', spot: 'r2', text: 'g5' },
];

const SIZE = 24;

/** Żeton z góry, 24x26: dwa dolne piksele to grubość. */
export function chipTop({ value, edge, dark, light, face, spot, text }) {
  const s = new Surface(SIZE, SIZE + 2), mid = (SIZE - 1) / 2;
  const zone = (x, y) => Math.hypot(x - mid, y - mid);
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) if (zone(x, y) <= 12) s.set(x, y + 2, 'n0');
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const r = zone(x, y), dx = x - mid, dy = y - mid;
      if (r > 12) continue;
      let c = 'n0';
      if (r <= 11.1) {
        // osiem jasnych pól na obwodzie
        const turn = ((Math.atan2(dy, dx) / Math.PI) * 4 + 8.5) % 1;
        c = Math.abs(turn - 0.5) < 0.21 ? spot : dx + dy < -7 ? light : edge;
      }
      if (r <= 8.2) c = dark;
      if (r <= 7.3) c = face;
      s.set(x, y, c);
    }
  }
  const label = String(value);
  tiny5.draw(s, label, Math.round(mid + 0.5 - tiny5.measure(label) / 2), 10, 'n0');
  tiny5.draw(s, label, Math.round(mid + 0.5 - tiny5.measure(label) / 2), 9, text);
  return s;
}

/** Żeton z boku, 22x13, do układania w stosik co 4 px. turn przesuwa pola na krawędzi. */
export function chipSide({ edge, dark, light, face, spot }, turn = 0) {
  const s = new Surface(22, 13), cx = 10.5;
  for (let d = 4; d >= 0; d--) s.ellipse(cx, 4 + d, 10.9, 4.3, 'n0');
  for (let d = 3; d >= 1; d--) {
    for (let x = 1; x <= 20; x++) {
      const y = Math.round(4 + d + 3.6 * Math.sqrt(Math.max(0, 1 - ((x - cx) / 10.4) ** 2)));
      const stripe = (x + turn) % 7 < 3;
      s.set(x, y, stripe ? spot : x < 5 ? light : x > 15 ? dark : edge);
    }
  }
  s.ellipse(cx, 4, 10, 3.6, edge).ellipse(cx, 4, 6.6, 2.1, dark).ellipse(cx, 4, 5.4, 1.5, face);
  for (const [x, y] of [[2, 3], [2, 4], [18, 4], [19, 3], [9, 1], [10, 1], [11, 1], [9, 7], [10, 7], [11, 7]]) s.set(x, y, spot);
  return s;
}

/** Rozmienia kwotę na żetony, od najwyższych. */
export function change(amount) {
  const out = [];
  for (let i = CHIPS.length - 1; i >= 0; i--) {
    while (amount >= CHIPS[i].value) { out.push(i); amount -= CHIPS[i].value; }
  }
  return out;
}

/** Ile jest wart stosik. */
export const worth = (chips) => chips.reduce((sum, i) => sum + CHIPS[i].value, 0);

/** Wyższego stosu krupier nie stawia. Tyle żetonów potrzebuje najbardziej drobna stawka, czyli 490. */
const TALL = 9;

/**
 * Stosik po zmianie kwoty. Dołożone żetony kładą się na wierzch, więc widać, że go przybyło, a gdy zrobi się
 * za wysoki albo kwota zmaleje, krupier rozmienia go od nowa na jak najgrubsze.
 */
export function restack(chips, amount) {
  const more = change(amount - worth(chips));
  return amount >= worth(chips) && chips.length + more.length <= TALL ? [...chips, ...more] : change(amount).slice(0, TALL);
}

/** Klatki obracającej się monety. */
export const COIN = [
  `
..kkkk..
.kWOWYk.
kWYYYYGk
kOYWGYGk
kWYWGYGk
kYYYYYGk
.kYGGGk.
..kkkk..`, `
..kkkk..
..kOWYk.
.kOYYYGk
.kWYWYGk
.kWYWYGk
.kYYYYGk
..kYGGk.
..kkkk..`, `
...kk...
..kWGk..
..kOGk..
..kWGk..
..kWGk..
..kYGk..
..kYGk..
...kk...`, `
..kkkk..
.kYWOk..
kGYYYOk.
kGYWYWk.
kGYWYWk.
kGYYYYk.
.kGGYk..
..kkkk..`,
].map((rows) => Surface.from(rows, { k: 'n0', O: 'g5', W: 'g4', Y: 'g3', G: 'g2' }));
