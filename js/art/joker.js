/*
 * Joker: składany z części, żeby mógł się ruszać. Rogi czapki to giętkie rurki z dzwonkami na końcach,
 * twarz jest narysowana na sztywno, a oczy, brwi i usta podmienia nastrój.
 */
import { C, swap } from '../gfx/palette.js';
import { Surface } from '../gfx/surface.js';
import { look } from './look.js';
import { SUITS } from './styles.js';

const JOKER_W = 104;
const JOKER_H = 110;
/** Środek twarzy na płótnie Jokera. */
const CX = 52, CY = 62;

const RED = ['r0', 'r1', 'r2', 'r3', 'r4'];
const BLUE = ['b0', 'b1', 'b2', 'b3', 'b4'];

const LEGEND = {
  k: 'n0', K: 'n2',
  1: 'r1', 2: 'r2', 3: 'r3', 4: 'r4', 5: 'r5',
  L: 'i4', I: 'i3', i: 'i2', d: 'i1', D: 'i0',
  g: 'g1', G: 'g2', Y: 'g3', W: 'g4', O: 'g5',
  e: 'e4', E: 'e3', F: 'e5', n: 'n1', p: 'r5', q: 'r4', m: 'r0', t: 'r4', u: 'n3', U: 'n4',
};

/** Giętka rurka wzdłuż krzywej, cieniowana jak walec oświetlony z lewej u góry. */
function tube(s, [ax, ay], [bx, by], [cx, cy], r0, r1, ramp) {
  const best = new Float32Array(s.w * s.h).fill(1.0001);
  const colors = ramp.map((name) => C[name]);
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, u = 1 - t;
    const x = u * u * ax + 2 * u * t * bx + t * t * cx, y = u * u * ay + 2 * u * t * by + t * t * cy;
    const r = r0 + (r1 - r0) * t;
    for (let py = Math.max(0, Math.floor(y - r)); py <= Math.min(s.h - 1, y + r); py++) {
      for (let px = Math.max(0, Math.floor(x - r)); px <= Math.min(s.w - 1, x + r); px++) {
        const dx = (px + 0.5 - x) / r, dy = (py + 0.5 - y) / r, d = dx * dx + dy * dy, at = py * s.w + px;
        if (d > 1 || d >= best[at]) continue;
        best[at] = d;
        const light = -(dx * 0.55 + dy * 0.83);
        const level = light > 0.62 ? 4 : light > 0.12 ? 3 : light > -0.45 ? 2 : 1;
        s.px[at] = colors[level];
      }
    }
  }
}

const BELL = Surface.from(`
...kkkk...
..kWOWYk..
.kWOWYYGk.
kWOWYYYGGk
kWWYYYYGGk
kkkkkkkkkk
kGYYkkYGgk
.kGGkkGgk.
..kggggk..
...kkkk...`, LEGEND);

const HOOD = `
.........kkkkkkkkk
......kkk333333333
....kk333333333333
...k33444333333333
..k334443333333333
..k344433333333333
.k3443333333333333
.k34433333kkkkkkkk
.k3433kkkkYYYYYYYY
k3433kYYYYWWWYYYYW
k343kYWWYYYYYYYYYY
k343kYYYYGYYYYYGYY
k333kGYYGkGYYGkGYY
k333kkGGkIkGGkIkGG
k333kIkkIIIkkIIIkk
k333kIIIIIIIIIIIII
k333kIIIIILLLLLLLL
k333kIIIILLLLLLLLL
k333kIIILLLLLLLLLL
k333kIIILLLLLLLLLL
k333kIIILLLLLLLLLL
k333kIIILLLLLLLLLL
k233kiIIILLLLLLLLL
k233kiIIIILLLLLLLL
k233kiIIIIILLLLLLL
k233kiIIIIIIILLLLL
k233kiIIIIIIIIIIII
k2333kiIIIIIIIIIII
.k233kiIIIIIIIIIII
.k233kiiIIIIIIIIII
.k2233kiIIIIIIIIII
..k2233kiiIIIIIIII
..k22233kiiIIIIIII
...k22233kiiiIIIII
....k22233kkiiiiii
.....kk22233kkkddd
.......kk22222kkkk
.........kkkkk2222
..............kkkk`;
/** Od tego wiersza w dół kaptur przykrywa nasadę środkowego rogu. */
const BAND = 7;

/** Kryza: płatki [kolor, cień, punkty, koniec z dzwonkiem], liczone od środka twarzy, lewa strona i środek. */
const PETALS = [
  ['g3', 'g2', [[-9, 16], [-21, 17], [-31, 31], [-18, 32], [-7, 24]], [-31, 31]],
  ['r4', 'r3', [[-3, 16], [-14, 17], [-18, 38], [-8, 31], [-2, 24]], [-18, 38]],
];

/** Tułów, w większości schowany za krawędzią ekranu albo panelem. */
const BODY = `
................kkkkkkkkkkkk
............kkkk222222222222
.........kkk3333322222222222
.......kk3334433333222222222
.....kk33344333333333322222k
....k3334433333323333333333k
...k33344333333222333333333Y
..k333443333332222233333333k
..k334433333322222223333333k
.k3334333333332222233333333W
.k3344333333333222333333333Y
k33343333323333323333333333k
k33343333222333333333333333k
k33433332222233333333233333W
k33433322222223333332223333Y
k33433332222233333322222333k
k33333333222333333222222233k
k23333333323333333322222333W
k23333333333333333332223333Y
k22333333333333333333233333k`;

/** Rękawiczki, wszystkie dla dłoni po prawej stronie rysunku. */
const HANDS = {
  // palce zaciśnięte na krawędzi
  grip: `
.kkk.kkk.kkk.kkk.
kLLLkLLLkLLLkLLLk
kLLIkLLIkLLIkLLIk
kLLIkLLIkLLIkLLIk
kLIIkLIIkLIIkLIik
kLIikLIikLIikLIik
kIIikIIikIIikIiik
.kkk.kkk.kkk.kkk.`,
  // pistolet z palców, wycelowany w stół: mrugnięcie do gracza
  aim: `
.....kkk...........
....kLLLk..........
....kLLIk..........
....kLLIkkkkkkkkk..
...kLLLLLLLLLLLLLk.
...kLLLLLLLLLLLLIk.
...kLLLLLIkkkkkkk..
...kLLLLLLLLIk.....
...kLLLLIkkkk......
...kLLLLLLLLIk.....
...kLLLLIkkkk......
....kLLLLLIIk......
.....kYYYYYYGk.....
.....kYWYYYGGk.....
......kkkkkkk......`,
  // kciuk w górę
  thumb: `
.....kkk......
....kLLLk.....
....kLLIk.....
....kLLIk.....
...kLLLIkkkk..
.kkLLLLIkLLLk.
kLLLLLLkLLLLIk
kLLLLLLLkkkkkk
kLLLLLLkLLLLIk
kLLLLLLLkkkkkk
kLLLLLLkLLLIik
kLLLLLIIkkkkk.
.kIIIIkLLLIik.
..kiiiikkkkk..
..kYYYYYYYGk..
..kYWYYYYGGk..
...kkkkkkkk...`,
  // otwarta dłoń: no i co, rozkładam ręce
  open: `
.......kk.kk....
..kk..kLLkLLk...
.kLLk.kLLkLLkkk.
.kLLIkkLLkLLkLLk
..kLLkkLLkLLkLLk
..kLLIkLLkLIkLIk
...kLLkLLLLLLLIk
kkkkLLLLLLLLLLIk
kLLLkLLLLLLLLIik
.kLLLLLLLLLLLIk.
..kLLLLLLLLLIik.
...kILLLLLLIik..
....kiIIIIiik...
....kYYYYYYGk...
....kYWYYYGGk...
.....kkkkkkk....`,
};

const EYES = {
  open: `
.kkkkk.
kkkkkkk
kLLEEEk
kLELkEk
kLEkkEk
kLekkek
kLLeFek
.KLLLK.
..KKK..`,
  happy: `
.......
.......
..kkk..
.kkkkk.
kkk.kkk
kk...kk
.......
.......
.......`,
  smug: `
.......
.......
kkkkkkk
kiiiiik
kkkkkkk
kLEkkEk
kLekkek
.KLeFK.
..KKK..`,
  wide: `
..kkk..
.kLLLk.
kLLLLLk
kLLkkLk
kLLkkLk
kLLLLLk
kLLLLLk
.kLLLk.
..kkk..`,
  closed: `
.......
.......
.......
.......
kk...kk
.kkkkk.
..kkk..
.......
.......`,
};

const BROWS = {
  flat: ['.......', '.KKKKK.', 'KKKKKKK'],
  up: ['..KKKK.', '.KKKKKK', 'KK.....'],
  angry: ['KKK....', '.KKKKK.', '...KKKK'],
  sad: ['....KKK', '.KKKKK.', 'KKKK...'],
};

const MOUTHS = {
  smile: `
k..........k
kk........kk
.kkkkkkkkkk.
...kiiiik...`,
  smirk: `
..........kk
.........kkd
k.....kkkkd.
.kkkkkkkd...`,
  grin: `
kkkkkkkkkkkk
kLLLiLLiLLLk
kLLLiLLiLLLk
.kmmmmmmmmk.
.kmmttttmmk.
..kkttttkk..
....kkkk....`,
  talk: `
..kkkkkkkk..
.kLLLLLLLLk.
.kmmmmmmmmk.
..kmttttmk..
...kkkkkk...`,
  small: `
....kkkk....
...kmmmmk...
...kmttmk...
....kkkk....`,
  shock: `
....kkkk....
...kmmmmk...
..kmmmmmmk..
..kmmmmmmk..
..kmttttmk..
...kttttk...
....kkkk....`,
  wavy: `
.kk...kk....
k..k.k..k..k
....k....kk.`,
};

/** Nastrój: oczy lewe i prawe, brwi lewa i prawa z przesunięciem w pionie, usta. */
const MOODS = {
  idle: { eyes: ['open', 'open'], brows: ['flat', 'flat'], lift: [0, 0], mouth: 'smile' },
  smug: { eyes: ['smug', 'smug'], brows: ['flat', 'up'], lift: [2, -1], mouth: 'smirk' },
  happy: { eyes: ['happy', 'happy'], brows: ['up', 'up'], lift: [-1, -1], mouth: 'grin' },
  wink: { eyes: ['open', 'happy'], brows: ['up', 'flat'], lift: [-2, 0], mouth: 'smirk' },
  shock: { eyes: ['wide', 'wide'], brows: ['up', 'up'], lift: [-2, -2], mouth: 'shock' },
  angry: { eyes: ['smug', 'smug'], brows: ['angry', 'angry'], lift: [3, 3], mouth: 'wavy' },
  sad: { eyes: ['open', 'open'], brows: ['sad', 'sad'], lift: [-1, -1], mouth: 'wavy' },
  rude: { eyes: ['smug', 'smug'], brows: ['angry', 'angry'], lift: [3, 3], mouth: 'grin' },
  cheeky: { eyes: ['happy', 'happy'], brows: ['up', 'up'], lift: [-1, -1], mouth: 'grin' },
};

const sprite = (rows) => Surface.from(rows, LEGEND);
const parts = (set) => Object.fromEntries(Object.entries(set).map(([name, rows]) => [name, sprite(rows)]));
const eyes = parts(EYES), brows = parts(BROWS), mouths = parts(MOUTHS);

const redToBlue = swap({ r: 'b' });
/** Lewa połowa plus odbicie, w którym czerwień przechodzi w granat. */
function halves(rows) {
  const left = sprite(rows), s = new Surface(left.w * 2, left.h);
  return s.blit(left, 0, 0).blit(left, left.w, 0, { flipX: true, map: redToBlue });
}

const hood = halves(HOOD), body = halves(BODY);
const face = hood.crop(0, BAND, hood.w, hood.h - BAND);
const hands = parts(HANDS);

/** O ile pikseli środkowy palec wystaje z pięści, gdy jest już cały na wierzchu. */
export const FINGER = 11;
/**
 * Środkowy palec, na najgorsze ruchy i dla tych, co szturchają: grzbiet dłoni, a po obu stronach zgięte palce.
 * Przy zerze to zwykła pięść, więc palec może wyjechać z niej jak na korbkę. Zapas ponad FINGER jest na rozpęd.
 */
for (let n = 0; n <= FINGER + 3; n++) {
  hands[`finger${n}`] = sprite([
    '..........kk.........',
    '.........kLLk........',
    // zgięcie w połowie palca
    ...Array.from({ length: n }, (_, i) => (i === 5 ? '........kLiiIk.......' : '........kLLLIk.......')),
    '....kkkkLLLIkkkk.....',
    '.kkkLLLkLLLIkLLLk....',
    'kLLkLLIkLLLIkLLIk....',
    'kLLkLLIkLLLIkLLIkkk..',
    'kLIkLLIkLLLIkLLIkLLk.',
    'kLLdLLLdLLLLdLLLkLLIk',
    'kLLdLLLdLLLLdLLLkLLIk',
    'kLLLLLLLLLLLLLLLkLLIk',
    'kLLLLLLLLLLLLLLLLLIik',
    'kiLLLLLLLLLLLLLLLIik.',
    '.kiILLLLLLLLLLIIiik..',
    '..kkYYYYYYYYYYYGkk...',
    '...kYWYYYYYYYYGGk....',
    '....kkkkkkkkkkkk.....',
  ]);
}
const smallBell = sprite(['.kkk.', 'kWOYk', 'kYYGk', 'kGkgk', '.kkk.']);
const mark = sprite(['.4.', '343', '333', '323', '.2.']);
const nose = sprite(['.iI.', 'iIIi', 'diid', '.dd.']);
const blush = sprite(['.pp.', 'pppp', '.pp.']);

const collar = (() => {
  const s = new Surface(72, 48), ox = 36, oy = 8 - 16;
  const petal = (color, shade, points, tip, mirror) => {
    const p = new Surface(s.w, s.h), side = mirror ? -1 : 1;
    const at = ([x, y]) => [ox + side * x, oy + y];
    p.poly(points.map(at), color);
    // dolna połowa płatka w cieniu
    p.poly([points[2], points[3], points[4], points[0]].map(at), shade);
    s.blit(p.outlined('n0'), -1, -1, { map: mirror ? redToBlue : null });
    const [tx, ty] = at(tip);
    s.blit(smallBell, tx - 2.5, ty - 2);
  };
  for (const part of PETALS) { petal(...part, false); petal(...part, true); }
  const front = new Surface(s.w, s.h);
  front.poly([[ox - 8, oy + 17], [ox + 8, oy + 17], [ox + 6, oy + 27], [ox, oy + 37], [ox - 6, oy + 27]], 'g3');
  front.poly([[ox + 2, oy + 17], [ox + 8, oy + 17], [ox + 6, oy + 27], [ox, oy + 37]], 'g2');
  s.blit(front.outlined('n0'), -1, -1);
  s.blit(smallBell, ox - 2.5, oy + 36);
  // obręcz przy szyi
  const ring = new Surface(28, 3).panel(0, 0, 28, 3, 'g3', 1);
  ring.rect(3, 0, 10, 1, 'g4').rect(1, 2, 26, 1, 'g2');
  s.blit(ring.outlined('n0'), ox - 15, oy + 14);
  return s;
})();

/** Rogi czapki: nasada, punkt gięcia i koniec, liczone od środka twarzy. */
export const HORNS = [
  { base: [-9, -15], bend: [-26, -42], tip: [-38, -9], r: [8.5, 2.6], ramp: RED },
  { base: [9, -15], bend: [26, -42], tip: [38, -9], r: [8.5, 2.6], ramp: BLUE },
  { base: [0, -13], bend: [3, -48], tip: [19, -40], r: [8.5, 2.6], ramp: RED },
];

/**
 * Rysuje Jokera.
 * sway: wychylenie dzwonków [[dx, dy], ...] w kolejności HORNS; blink: zamknięte oczy;
 * mouth: usta inne niż w nastroju (mówienie); glance: przesunięcie oczu;
 * left, right: rękawiczka [nazwa, x, y] po danej stronie. x: odstęp od środka twarzy, y: w dół. Rękaw sam do niej sięga.
 */
export function drawJoker({ mood = 'idle', blink = false, mouth = null, sway = null, glance = 0, left = null, right = null } = {}) {
  const s = new Surface(JOKER_W, JOKER_H), { eyes: eyeSet, brows: browSet, lift, mouth: rest } = MOODS[mood], map = SUITS[look.suit];
  const limb = (...shape) => {
    const p = new Surface(JOKER_W, JOKER_H);
    tube(p, ...shape);
    s.blit(p.outlined('n0'), -1, -1, { map });
  };
  const horn = (i) => {
    const { base, bend, tip, r, ramp } = HORNS[i], [dx, dy] = sway ? sway[i] : [0, 0];
    const at = ([x, y], k) => [CX + x + dx * k, CY + y + dy * k];
    limb(at(base, 0), at(bend, 0.45), at(tip, 1), ...r, ramp);
    s.blit(BELL, CX + tip[0] + dx - 5, CY + tip[1] + dy - 2);
  };
  const arm = (hand, side) => {
    const [name, gap, down] = hand, glove = hands[name], x = CX + (side < 0 ? -gap - glove.w : gap), y = CY + down;
    const wrist = [x + glove.w / 2, y + glove.h - 1], shoulder = [CX + side * 21, CY + 37];
    const elbow = [Math.max(shoulder[0] * side, wrist[0] * side) * side + side * 5, CY + 50];
    limb(shoulder, elbow, wrist, 6.5, 4.6, side < 0 ? RED : BLUE);
    s.blit(glove, x, y, { flipX: side < 0 });
  };

  horn(0);
  horn(1);
  s.blit(body, CX - body.w / 2, CY + 27, { map });
  if (left) arm(left, -1);
  if (right) arm(right, 1);
  s.blit(collar, CX - collar.w / 2, CY + 8, { map });
  s.blit(hood, CX - hood.w / 2, CY - 20, { map });
  horn(2);
  s.blit(face, CX - hood.w / 2, CY - 20 + BAND, { map });

  s.blit(blush, CX - 12, CY + 6).blit(blush, CX + 8, CY + 6);
  s.blit(mark, CX - 9, CY + 6);
  const eye = (i) => eyes[blink && eyeSet[i] !== 'happy' ? 'closed' : eyeSet[i]];
  s.blit(eye(0), CX - 11 + glance, CY - 3);
  s.blit(eye(1), CX + 4 + glance, CY - 3);
  s.blit(brows[browSet[0]], CX - 11, CY - 7 + lift[0]);
  s.blit(brows[browSet[1]], CX + 4, CY - 7 + lift[1], { flipX: true });
  s.blit(nose, CX - 2, CY + 4);
  const lips = mouths[mouth || rest];
  s.blit(lips, CX - 6, CY + 9 - (lips.h > 6 ? 1 : 0));
  return s;
}
