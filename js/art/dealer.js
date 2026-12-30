/*
 * Krupier: postać w cylindrze, której twarzy nikt nie widział. Widać kontur w świetle świec i oczy.
 */
import { Surface } from '../gfx/surface.js';
import { SNOUT } from './props.js';

export const DEALER_W = 74;
const DEALER_H = 50;
const MID = 36.5;

const mirror = (points) => points.map(([x, y]) => [MID * 2 - x, y]);

function silhouette(rim) {
  const s = new Surface(DEALER_W, DEALER_H);
  // barki i płaszcz
  s.poly([[2, 50], [5, 41], [14, 36], [25, 33], [48, 33], [59, 36], [68, 41], [71, 50]], 'n1');
  // twarz w cieniu ronda
  s.ellipse(MID - 0.5, 22, 11, 11, 'n0');
  // postawiony kołnierz
  const collar = [[18, 50], [20, 38], [23, 24], [27, 27], [33, 40], [36, 50]];
  s.poly(collar, 'n1').poly(mirror(collar), 'n1');
  const fold = [[27, 50], [25, 33], [24, 26], [27, 28], [33, 40], [36, 50]];
  s.poly(fold, 'r0').poly(mirror(fold), 'r0');
  // koszula i mucha
  s.poly([[33, 41], [40, 41], [37, 50], [36, 50]], 'i0');
  s.poly([[29, 38], [36, 41], [29, 44]], 'r2').poly([[44, 38], [37, 41], [44, 44]], 'r2').rect(35, 40, 3, 3, 'r3');
  // cylinder
  s.panel(24, 0, 25, 14, 'n1', 1).rect(24, 9, 25, 3, 'r1').rect(24, 9, 25, 1, 'r2');
  s.ellipse(MID - 0.5, 14, 19.5, 2.6, 'n1');
  s.rect(26, 15, 21, 2, 'n0');

  // światło z obu stron łapie krawędzie
  const out = s.outlined('n0').crop(1, 1, DEALER_W, DEALER_H);
  for (let y = 0; y < DEALER_H; y++) {
    const row = [...Array(DEALER_W).keys()].filter((x) => s.get(x, y));
    if (!row.length) continue;
    for (const x of [row[0], row.at(-1)]) out.set(x, y, rim);
    if (y > 40) for (const x of [row[0] + 1, row.at(-1) - 1]) out.set(x, y, 'g0');
  }
  for (let x = 25; x < 49; x++) out.set(x, 0, 'g0');
  return out;
}

const BODY = ['g1', 'g0', 'g1'].map(silhouette);
/** Tu kończy się rondo cylindra. */
const BRIM = 17;
/** Cylinder osobno i reszta osobno, na wypadek gdyby coś go uniosło. */
const PARTS = BODY.map((body) => [body.crop(0, 0, DEALER_W, BRIM), body.crop(0, BRIM, DEALER_W, DEALER_H - BRIM)]);

const L = { o: 'g5', O: 'g4', g: 'g2', d: 'g1' };
const eye = (rows) => Surface.from(rows, L);
/** Oczy: lewe, prawe powstaje z odbicia. */
const EYES = {
  calm: eye(['.....', 'dgggd', 'gOoOg', '.ddd.']),
  sharp: eye(['dg...', '.gOgd', '.dOog', '..dd.']),
  wide: eye(['.gOg.', 'gOoOg', 'OoooO', 'gOoOg', '.gOg.']),
  smile: eye(['.gOg.', 'gO.Og', 'd...d']),
  closed: eye(['.....', '.....', 'ddddd']),
};

/**
 * Rysuje krupiera. (x, y): lewy górny róg, look: [-1..1, 0..1] dokąd patrzy, flicker: klatka świecy.
 * hat: o ile pikseli uniósł się cylinder, lodger: dokąd patrzy ten, kto pod nim mieszka, od -1 do 1, a null znaczy, że zamknął oczy.
 */
export function drawDealer(s, x, y, { eyes = 'calm', look = [0, 0], flicker = 0, clip = null, hat = 0, lodger = 0 } = {}) {
  const frame = flicker % BODY.length;
  if (hat > 0) {
    const [top, rest] = PARTS[frame], crown = y + BRIM;
    s.rect(x + 27, crown - hat, 20, hat, 'n0');
    s.blit(SNOUT, x + 32, crown - 5, { clip });
    if (lodger !== null) s.set(x + 34 + lodger, crown - 3, 'n0').set(x + 38 + lodger, crown - 3, 'n0');
    s.blit(top, x, y - hat, { clip }).blit(rest, x, crown, { clip });
  } else s.blit(BODY[frame], x, y, { clip });
  drawEyes(s, x + 28, y + 20, { eyes, look, clip });
}

/** Same oczy w ciemności, 18 px szerokości. */
export function drawEyes(s, x, y, { eyes = 'calm', look = [0, 0], clip = null } = {}) {
  const art = EYES[eyes], top = y + Math.round(look[1]) - (art.h > 4 ? 1 : 0);
  s.blit(art, x + Math.round(look[0]), top, { clip });
  s.blit(art, x + 13 + Math.round(look[0]), top, { clip, flipX: true });
}
