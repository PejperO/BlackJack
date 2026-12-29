/* Rzeczy ruchome i stojące w sali: szufler, kot, świece, lampa. */
import { Surface } from '../gfx/surface.js';

const LEGEND = {
  k: 'n0', K: 'n1',
  1: 'w1', 2: 'w2', 3: 'w3', 4: 'w4', 5: 'w5',
  g: 'g1', G: 'g2', Y: 'g3', W: 'g4', O: 'g5',
  r: 'r2', R: 'r3', q: 'r4', p: 'r5',
  e: 'e2', E: 'e3', f: 'e4', F: 'e5',
  L: 'i4', I: 'i3', i: 'i2', d: 'i1',
  a: 's0', b: 's1', c: 's2', C: 's3',
  B: 'b3', n: 'n2', N: 'n3',
};
const sprite = (rows) => Surface.from(rows, LEGEND);

/** Automatyczny szufler: drewno, mosiądz, korona i szczelina, z której wyjeżdżają karty. */
export const SHUFFLER = (() => {
  const s = new Surface(42, 27);
  s.panel(3, 0, 36, 4, 'n0', 1).panel(4, 1, 34, 2, 'g3', 0).rect(5, 1, 20, 1, 'g4').rect(5, 1, 7, 1, 'g5').rect(28, 2, 10, 1, 'g2');
  s.rect(0, 3, 42, 20, 'n0').rect(1, 4, 40, 18, 'w3').rect(1, 4, 40, 1, 'w4').rect(1, 4, 1, 18, 'w4').rect(39, 5, 2, 17, 'w2').rect(2, 21, 39, 1, 'w2');
  for (const [x, y, w] of [[6, 13, 9], [20, 20, 12], [27, 5, 10], [3, 19, 6]]) s.rect(x, y, w, 1, 'w2');
  s.rect(3, 6, 23, 5, 'n0').rect(4, 7, 21, 3, 'n1').rect(4, 10, 21, 1, 'g1');
  s.blit(sprite(`
.k......k......k.
kYk....kWk....kYk
kWYk..kWYYk..kYYk
kWYYkkWYYYYkkYYYk
kWYYYYYYYYYYYYYGk
kYYYYYYYYYYYYYYGk
kGGGGGGGGGGGGGGGk
.kkkkkkkkkkkkkkk.`), 6, 12);
  s.blit(sprite(`
...kkkkk...
..kWWYYYk..
.kWkkkkkGk.
kWkLLLLIkGk
kYkLLkIIkGk
kYkLLkIIkGk
kYkLLIkIkgk
kYkIIIIikgk
.kGkkkkkgk.
..kGGGggk..
...kkkkk...`), 28, 5);
  s.blit(sprite('.kk...kk.\nkfFk.kRqk\nkEfk.krRk\n.kk...kk.'), 29, 17);
  s.panel(2, 22, 38, 5, 'n0', 1).rect(3, 23, 36, 1, 'g4').rect(3, 24, 36, 1, 'g3').rect(3, 25, 36, 1, 'g2');
  return s;
})();

/** Kot śpi na szuflerze, bo ciepły. Klatki: wydech, wdech, zastrzygł uchem, obudzony. */
const CAT_BODY = `
......kk....kk....................
.....kbck..kcbk...................
.....kbcbkkbcbk......kkkkkkk......
....kbbbbbbbbbbk..kkkbabbabbkkk...
....kbbabbabbbbkkkbbbabbabbabbbk..
...kbbbbbbbbbbbbkbabbabbabbabbabk.
...kbkkbbbbkkbbbkbabbabbabbabbabbk
...kbbbkbbkbbbbbkbbabbabbabbabbabk
...kbpbbqqbbbpbbkbbbbbbbbbbbbabbak
...kCCCkCCkCCCCkbbbbbbbbbbbbbbbbbk
....kCCCCCCCCCkCCCCbbbbbbbbbbbbbbk
.....kkkCCCCkkCCCCCCkbbbbbbbbkkkbk
...kCCCCkkkkkCCCCCCkkkkkkkkkkbbbk.
...kkkkkkkkkkkkkkkkbbbabbabbbbkk..
..................kkkkkkkkkkkk....`;
export const CAT = [
  sprite(CAT_BODY),
  sprite(CAT_BODY.replace('.....kbcbkkbcbk......kkkkkkk......', '.....kbcbkkbcbk....kkkkkkkkkkk....')
    .replace('....kbbbbbbbbbbk..kkkbabbabbkkk...', '....kbbbbbbbbbbk.kkbbbabbabbabbkk..')),
  sprite(CAT_BODY.replace('......kk....kk....', '......kk..........').replace('.....kbck..kcbk...', '.....kbck.kkkkk...')),
  sprite(CAT_BODY.replace('...kbkkbbbbkkbbbkb', '...kbkkkbbkkkbbbkb').replace('...kbbbkbbkbbbbbkb', '...kbkFkbbkFkbbbkb')
    .replace('...kbpbbqqbbbpbbkb', '...kbkkkqqkkkbbbkb')),
];

export const CANDLE = sprite(`
..kkkkk..
.kLLLIik.
.kLIIIik.
.kLIIIdk.
.kLIIIdk.
.kLIIIdk.
.kLIIIdk.
.kLIIIdk.
.kLIIIdk.
kkkkkkkkk
kWYYYYYGk
kkGYYYGkk
..kkYkk..
...kYk...
..kkYkk..
.kWYYYGk.
kWYYYYGGk
kkkkkkkkk`);

export const FLAMES = [`
....q....
...qY....
...qYq...
..qYWYq..
..qYOYq..
..qWOWq..
...YOY...
....k....`, `
.........
....q....
...qYq...
...qYYq..
..qYOYq..
..qWOWq..
...YOY...
....k....`, `
.....q...
....Yq...
...qYq...
..qYWYq..
..qYOYq..
..qWOWq..
...YOY...
....k....`].map(sprite);

/** Witrażowa lampa nad stołem. */
export function lamp() {
  const w = 76, h = 34, s = new Surface(w, h), mid = (w - 1) / 2;
  const glass = [['r2', 'r3', 'r4'], ['g2', 'g3', 'g4'], ['e2', 'e3', 'e4'], ['g2', 'g3', 'g4']];
  const half = (y) => 7 + 29 * Math.sin(Math.min(1, (y - 5) / 22) * Math.PI * 0.5) ** 1.15;
  for (let y = 6; y < 27; y++) {
    const r = half(y);
    for (let x = Math.ceil(mid - r); x <= mid + r; x++) {
      const u = (x - mid) / r, slice = Math.floor((Math.asin(Math.max(-1, Math.min(1, u))) / Math.PI + 0.5) * 9.99);
      const edge = Math.floor((Math.asin(Math.max(-1, Math.min(1, (x + 1 - mid) / r))) / Math.PI + 0.5) * 9.99) !== slice;
      const row = y < 13 ? 0 : y < 20 ? 1 : 2, pane = glass[(slice + row * 2) % 4];
      const seam = y === 13 || y === 20;
      const light = Math.abs(u) < 0.3 && y > 14 ? 2 : Math.abs(u) > 0.8 ? 0 : 1;
      s.set(x, y, edge || seam ? 'g0' : pane[Math.min(2, light + (y > 22 && Math.abs(u) < 0.8 ? 1 : 0))]);
    }
  }
  const out = s.outlined('n0').crop(1, 1, w, h);
  // zwieńczenie i mosiężna obręcz z frędzlami
  out.panel(mid - 6, 2, 13, 5, 'n0', 1).panel(mid - 5, 3, 11, 3, 'g3', 1).rect(mid - 4, 3, 5, 1, 'g5');
  out.rect(mid - 1, 0, 3, 3, 'g2').rect(mid - 1, 0, 1, 3, 'g4');
  out.panel(0, 26, w, 4, 'n0', 1).rect(1, 27, w - 2, 1, 'g4').rect(1, 28, w - 2, 1, 'g2');
  for (let x = 3; x < w - 3; x += 3) out.rect(x, 30, 1, 2 + (x % 2), 'g3').rect(x, 32 + (x % 2), 1, 1, 'g1');
  return out;
}
