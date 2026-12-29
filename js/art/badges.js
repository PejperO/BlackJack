/* Odznaki z teczki: złote medale z obrazkiem, a niezdobyte jako puste miejsca po pieczątce na papierze. */
import { C, RGB } from '../gfx/palette.js';
import { Surface } from '../gfx/surface.js';
import { small7 } from './font.js';
import { cached, plaque } from './ui.js';

const L = {
  k: 'n0', K: 'n1', n: 'n3', r: 'r2', R: 'r3', q: 'r4', p: 'r5', g: 'g1', G: 'g2', Y: 'g3', W: 'g4', O: 'g5',
  i: 'i2', I: 'i3', L: 'i4', d: 'i1', e: 'e3', E: 'e4', F: 'e5', b: 'b2', B: 'b3', C: 'b4', w: 'w3', x: 'w4', X: 'w5',
};
const icon = (rows) => Surface.from(rows, L);

/** [emalia, obrazek] */
const MEDALS = {
  // czapka absolwenta
  course: ['b', icon(`
.......k.......
.....kkqkk.....
...kkqRRRRkk...
.kkqRRRYRRRRkk.
kqRRRRRYYYYRRRk
.kkRRRRRRRRYkk.
...kkRRRRkkY...
...knkkkknkY...
...kKnnnnKkW...
....kkkkkkYWG..
.........kYGG..
..........kk...`)],
  // as pik
  natural: ['r', icon(`
.iiiiiiii..
iLLLLLLLLi.
iLKLLLLLLI.
iLKKLLLLLI.
iLLLLKLLLI.
iLLLKKKLLI.
iLLKKKKKLI.
iLLKKKKKLI.
iLLLLKLLLI.
iLLLKKKLLI.
iLLLLLLLLI.
.IIIIIIII..`)],
  // Talia
  cat: ['e', icon(`
.k.........k.
kXk.......kXk
kXXk.kkk.kXXk
kXpXkXxXkXpXk
kXXXXXxXXXXXk
kXXXXXXXXXXXk
kXkkXXXXXkkXk
kXXXkXXXkXXXk
kXLLLLpLLLLXk
.kXLLkLkLLXk.
..kkLLLLLkk..
....kkkkk....`)],
  // za ruch, na który brakuje słów
  finger: ['n', icon(`
.....kkk......
....kLLIk.....
....kLLIk.....
....kLLIk.....
.kkkkLLIkkkk..
kLkLkLLIkLIk..
kLkLkLLIkLIkkk
kLdLdLLLdLLkLk
kLLLLLLLLLLkLk
kLLLLLLLLLLLIk
.kiLLLLLLLIik.
..kYYYYYYYGk..`)],
  // płomień
  streak: ['n', icon(`
.....q.....
.....qq....
....qRq..q.
...qRRq.qq.
..qRRRRqRq.
.qRRYRRRRRq
.qRRYYRRYRq
qRRYYYYYYRq
qRYYWWYYYRq
qRYWWOWWYRq
.qRYWOOWYq.
..qqYWWYq..
....qqqq...`)],
  // książka z zakładką
  book: ['r', icon(`
.kkkkkkkkkk.
kCBBBBBBBBIk
kCBWWWWWBBIk
kCBBBBBBBBIk
kCBBWWWBBBIk
kCBBBBBBBBIk
kCBBBBBBBBIk
kCBBBBBBBBIk
kCbbbbbbbbIk
kCILqqILLLik
.kkkqqkkkkk.
....qRq.....`)],
  // czterolistna koniczyna
  miracle: ['n', icon(`
..kkk.kkk..
.kFEEkEEEk.
kFEEEkEEEEk
kEEEEkEEEek
kkEEEeEEekk
..kkeeekk..
kkEEEeEEekk
kFEEEkEEEek
kEEEEkeEEek
.kEEk.keek.
..kk.k.kk..
.....kk....
......kk...`)],
  // rozdzielona para
  pair: ['b', icon(`
kkkkkk.......
kLLLLk.kkkkkk
kLqqLk.kLLLLk
kqqqqk.kLKLLk
kqqqqk.kKKKLk
kLqqLk.kKKKLk
kLLLLk.kLKLLk
kLLLLk.kKKKLk
kkkkkk.kLLLLk
.......kkkkkk`)],
  // sto rozdań
  regular: ['e', (() => {
    const s = new Surface(17, 9);
    small7.draw(s, '100', 1, 2, 'n0');
    small7.draw(s, '100', 1, 1, 'g5');
    return s;
  })()],
  // karta stałego gościa z pieczątkami
  guest: ['b', icon(`
.kkkkkkkkkkk.
kLLLLLLLLLLLk
kLRRLEELYYLLk
kLRRLEELYYLLk
kLLLLLLLLLLLk
kLBBLRRLEELLk
kLBBLRRLEELLk
kLLLLLLLLLLLk
kIIIIIIIIIIIk
.kkkkkkkkkkk.`)],
  // w dół, a potem do góry
  comeback: ['n', icon(`
........FFFFF
.........FFFF
q........EFFF
qq......EF.FF
.qq....EF...F
.Rq...EF.....
..Rq.EF......
..RqqEF......
...RqE.......
...RqE.......
....R........`)],
  cellar: ['r', icon(`
k.........k
kk.......kk
.kk.....kk.
.kkkkkkkkk.
..kkkkkkk..
..kkkkkkk..
..kOkkkOk..
..kqOkOqk..
..kkkkkkk..
..kkkkkkk..
...kkkkk...
....kkk....`)],
  // gruba ryba
  rich: ['b', icon(`
.....kkkk.....
...kkYYYYkk..k
..kYWWYYYYGkkY
.kYWWYYYYYYGYY
kYkkWYYGYYYYYG
kYkLYYGYYYGYGk
kYYYYYYGYYYGYk
.kYYYYGYYYGkYG
..kGYYYYYGkkkY
...kkGGGkk...k
.....kkk......`)],
};

const SIZE = 25, MID = 12;
/** Najbliższy odcień papieru dla obrazka na pustym miejscu: jaśniejsze zostaje tłem, ciemniejsze to ślad. */
const FAINT = RGB.map(([r, g, b], i) => (!i ? 0 : r * 0.3 + g * 0.59 + b * 0.11 > 150 ? C.i3 : C.i1));

/** Medal 25x25. earned: zdobyty, inaczej tylko ślad na papierze. */
export function medal(id, earned = true) {
  return cached(`medal|${id}|${earned}`, () => {
    const s = new Surface(SIZE, SIZE), [ramp, art] = MEDALS[id], low = ramp === 'n' ? 1 : 0;
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const dx = x - MID, dy = y - MID, r = Math.hypot(dx, dy), lit = dx + dy;
        if (r > 12.3) continue;
        if (!earned) { if (r > 11.2) s.set(x, y, 'i1'); else s.set(x, y, 'i2'); continue; }
        s.set(x, y, r > 11.4 ? 'n0' : r > 9.2 ? (lit < -9 ? 'g5' : lit < 2 ? 'g4' : lit < 10 ? 'g3' : 'g2') : r > 8.4 ? 'g1' : lit < -4 ? ramp + (2 + low) : ramp + (1 + low));
      }
    }
    return s.blit(art, Math.round((SIZE - art.w) / 2), Math.round((SIZE - art.h) / 2), earned ? {} : { map: FAINT });
  });
}

/** Tabliczka z nową odznaką, która na chwilę wjeżdża nad stół. */
export function award(id, title, name) {
  return cached(`award|${id}|${title}|${name}`, () => {
    const w = SIZE + 15 + Math.max(small7.measure(title), small7.measure(name)), s = new Surface(w, SIZE + 6);
    s.blit(plaque(w, SIZE + 6), 0, 0).blit(medal(id), 4, 3);
    small7.draw(s, title, SIZE + 8, 7, 'i2');
    small7.draw(s, name, SIZE + 8, 18, 'n0');
    small7.draw(s, name, SIZE + 8, 17, 'g4');
    return s;
  });
}
