/* Ozdoby na święta: dynia, stroik przy świecach, lampki na lambrekinie, czapki kotki i śnieg na dachach. Kiedy co wisi, mówi game/calendar.js. */
import { Surface } from '../gfx/surface.js';
import { hem, random } from './room.js';

const LEGEND = {
  k: 'n0', g: 'g1', G: 'g2', Y: 'g3', W: 'g4', O: 'g5', r: 'r2', R: 'r3', q: 'r4', p: 'r5', e: 'e2', E: 'e3', f: 'e4', F: 'e5',
  L: 'i4', I: 'i3', i: 'i2', b: 'b2', B: 'b3', N: 'n3', n: 'n2', w: 'w2',
};
const sprite = (rows) => Surface.from(rows, LEGEND);

/* ---------- Halloween ---------- */

const JACK = `
........kkk........
.......kFfk........
......kFfk.........
....kkkkfkkkkkk....
...kYGGgGGGgGGgk...
..kYGGgGGGGGgGGgk..
.kYGGdgGGGGGgdGGgk.
.kYGdodGGGGGdodGgk.
kYGGdOodGGGdoOdGGgk
kGGdoOOodGdoOOodGgk
kGGdddddGGGdddddGgk
kGGgGGGGdodGGGGgGgk
kGdGGGGGdddGGGGGdgk
kGdodddGGGGGdddodgk
.kGdoOodddddoOodgk.
.kgGdoOOodoOOodGgk.
..kgGdddoOoddGGgk..
...kkgggdddgggkk...
.....kkkkkkkkk.....`;
/** Wydrążona dynia. Klatki: płomień w środku jaśniej, ciemniej i zgaszony. */
export const PUMPKIN = [['g4', 'g5'], ['g3', 'g4'], ['n0', 'n1']].map(([edge, core]) => Surface.from(JACK, { ...LEGEND, d: 'g0', o: edge, O: core }));

/* ---------- Boże Narodzenie ---------- */

/** Gałązki świerku z bombkami u stóp świec: przy jednej i przy trzech. */
export const WREATH = sprite(`
......k........k......
..kk.kfk.kkkk.kfkk.k..
.kfEkkEfkqpqkkfEkEkfk.
kEfeEfeEkRqqkEefEfeEfk
.kEfEekWkkrkkkWkeEfEk.
kfEekkEekfEEkfeEkkEefk
.kkkfkkkkkkkkkkkkfkkk.
....k............k....`);
export const GARLAND = sprite(`
....k.....k............k.....k....
.k.kfk.k.kfk.kkkk..k..kfk.k.kfk.k.
kfkEfkkfkEfkkqpqkkkfkkfEkfkkfEkfk.
kEfeEfEefeEfkRqqkfEEfkEefeEkEfeEfk
.kfEekkkEfeEekrkkEfeEfEekkkfEeEfk.
kfEekqpqkEeEfEkfEefEEeEkBBbkEefEfk
.kkfkRqqkkEfkkEfkkEfkkfkbBbkfEkkk.
...k.krkk.kk.kk.kk.kk.k.kbk.kk....`);

/** Lampki na lambrekinie, tuż pod frędzlami: [x, y, kolor]. */
export function bulbs(w, drop) {
  const count = Math.round(w / 11);
  return Array.from({ length: count }, (_, i) => { const x = Math.round((i + 0.5) * (w / count)); return [x, hem(x, w, drop) + 6, i % 4]; });
}
const GLOW = [['r4', 'r5'], ['g3', 'g5'], ['b3', 'b4'], ['e4', 'e5']], DIM = ['r2', 'g1', 'b2', 'e3'];
/** Lampki mrugają kolorami po kolei. off: ktoś pogasił światło. */
export function drawBulbs(s, places, time, off = false) {
  for (const [x, y, color] of places) {
    const on = !off && Math.floor(time * 1.6 + color) % 4 !== 0, [edge, core] = on ? GLOW[color] : [DIM[color], DIM[color]];
    s.rect(x - 1, y - 1, 3, 1, 'n0').rect(x - 2, y, 5, 3, 'n0').rect(x - 1, y + 3, 3, 1, 'n0').rect(x - 1, y, 3, 3, edge).rect(x, y, 1, 2, core);
  }
}

/** Śnieg na wszystkim, na co mógłby spaść z góry: czapa na każdej krawędzi, nad którą jest pusto. */
export function snowed(art, free = 6) {
  const s = art.copy(), rnd = random(5), empty = (x, y) => y < 0 || !art.px[y * art.w + x];
  for (let x = 0; x < s.w; x++) {
    const deep = rnd() < 0.7 ? 2 : 3;
    for (let y = 1; y < s.h; y++) {
      if (empty(x, y) || !Array.from({ length: free }, (_, i) => empty(x, y - 1 - i)).every(Boolean)) continue;
      for (let i = 0; i < deep; i++) s.set(x, y + i, i === deep - 1 ? 'b4' : 'i4');
      if (empty(x, y - 1)) s.set(x, y - 1, 'n0');
    }
  }
  return s;
}

/** Czapki kotki: [rysunek, x, y] względem niej. */
export const CAPS = {
  xmas: [sprite(`
....kkkk....
...kqqRRkk..
..kqRRRRRRk.
.kqRRRRRkkLk
.kRRRRRrkLLk
kLLLLLLLLkk.
kIiIiIiIik..
.kkkkkkkk...`), 5, -5],
  halloween: [sprite(`
......kk....
.....kNNk...
.....kNnk...
....kNNnk...
....kNNNnk..
...kWYYYGk..
.kkNNNNNnkk.
kNNNNNNNNnnk
.kkkkkkkkkk.`), 4, -6],
  newyear: [sprite(`
....kk...
...kWOk..
...kkYk..
...kqBk..
..kqBqqk.
..kBqqBk.
.kqqBqqBk
.kBqqBqqk
..kkkkkk.`), 6, -6],
};
