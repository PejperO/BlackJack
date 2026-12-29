/* Zdrapka od Bolca: ikona na stole i duża karta z trzema polami. */
import { Surface } from '../gfx/surface.js';
import { royal10, small7 } from './font.js';
import { pip } from './suits.js';
import { cached } from './ui.js';

const STAR = Surface.from(`
...O...
...O...
OOOWOOO
.OWWWO.
..OWO..
.OO.OO.
.O...O.`, { O: 'g5', W: 'g4' });

/** Bilecik z perforacją, 28x19. */
export const TICKET_ICON = (() => {
  const s = new Surface(28, 19);
  s.panel(0, 0, 28, 19, 'n0', 2).panel(1, 1, 26, 17, 'g2', 1).panel(1, 1, 25, 16, 'g4', 1).rect(3, 3, 22, 13, 'r2').rect(3, 3, 22, 1, 'r1');
  for (let y = 3; y < 16; y += 2) s.set(9, y, 'g3');
  s.blit(pip('spade', 'g4'), 3, 6, { clip: [3, 3, 6, 13] }).blit(STAR, 14, 6);
  // wcięcia na bokach jak w prawdziwym bilecie
  for (const y of [5, 9, 13]) for (const x of [0, 27]) s.set(x, y, 0).set(x, y + 1, 0);
  return s;
})();

/** Miejsce na następną zdrapkę: ile rozdań zostało, a pod spodem pasek. felt: nadruk na suknie, inaczej tabliczka na ścianie. */
export function ticketSlot(text, part, felt) {
  const w = TICKET_ICON.w + 2, { h } = TICKET_ICON, full = Math.round((w - 6) * part), [edge, back, rail, ink] = felt ? ['e4', 'e0', 'e2', 'e5'] : ['n4', 'n0', 'n2', 'i1'];
  return cached(`slot|${text}|${full}|${felt}`, () => {
    const s = new Surface(w, h);
    s.panel(0, 0, w, h, edge, 2).panel(1, 1, w - 2, h - 2, back, 1).rect(3, h - 5, w - 6, 2, rail).rect(3, h - 5, full, 2, 'g3');
    if (full) s.rect(2 + full, h - 5, 1, 2, 'g5');
    for (const y of [5, 9, 13]) for (const x of [0, w - 1]) s.set(x, y, 0).set(x, y + 1, 0);
    small7.center(s, text, w / 2, 4, ink);
    return s;
  });
}

/** Folia: złoto w skośne pasy ze znakami kart. */
export function foil(w, h, seed = 0) {
  return cached(`foil|${w}|${h}|${seed}`, () => {
    const s = new Surface(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) s.set(x, y, (x + y + seed) % 9 < 2 ? 'g4' : (x + y * 3) % 5 === 0 ? 'g2' : 'g3');
    const suits = ['spade', 'heart', 'club', 'diamond'];
    for (let row = 0, n = seed; row * 13 < h; row++) for (let x = (row & 1 ? 4 : 11); x < w - 4; x += 15) s.blit(pip(suits[n++ % 4], 'g1'), x, row * 13 + 4);
    return s.rect(0, 0, w, 1, 'g5').rect(0, h - 1, w, 1, 'g1').rect(w - 1, 0, 1, h, 'g2');
  });
}

/** Karta zdrapki z pustymi polami; fields: [x, y, w, h] względem karty. */
export function paper(w, h, title, sub, fields) {
  return cached(`ticket|${w}|${h}|${title}|${sub}`, () => {
    const s = new Surface(w, h);
    s.panel(0, 0, w, h, 'n0', 4).panel(1, 1, w - 2, h - 2, 'g2', 3).panel(1, 1, w - 3, h - 3, 'g4', 3).panel(3, 3, w - 6, h - 6, 'n0', 2);
    for (let y = 4; y < h - 4; y++) {
      for (let x = 4; x < w - 4; x++) {
        const u = (x + y) % 10, v = (((x - y) % 10) + 10) % 10;
        s.set(x, y, u === 0 && v === 0 ? 'g1' : u === 0 || v === 0 ? 'r1' : 'r2');
      }
    }
    // perforacja na bokach
    for (let y = 9; y < h - 8; y += 7) for (const x of [0, w - 3]) s.rect(x, y, 3, 3, 0);
    for (let y = 8; y < h - 8; y += 7) { s.rect(3, y, 1, 5, 'n0').rect(w - 4, y, 1, 5, 'n0'); }
    s.panel(12, 7, w - 24, 23, 'n0', 2).panel(13, 8, w - 26, 21, 'r0', 1);
    s.blit(STAR, 18, 12).blit(STAR, w - 25, 12);
    royal10.center(s, title, w / 2, 11, 'n0');
    royal10.center(s, title, w / 2, 10, 'g4');
    small7.center(s, sub, w / 2, 21, 'i2');
    for (const [x, y, fw, fh] of fields) s.panel(x - 2, y - 2, fw + 4, fh + 4, 'n0', 2).panel(x - 1, y - 1, fw + 2, fh + 2, 'g2', 1).rect(x, y, fw, fh, 'i3').rect(x, y, fw, 1, 'i2');
    return s;
  });
}
