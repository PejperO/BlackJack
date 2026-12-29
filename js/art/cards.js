/* Karty 44x62: awers, rewers i kolejne klatki obracania. */
import { C } from '../gfx/palette.js';
import { Surface } from '../gfx/surface.js';
import { court } from './courts.js';
import { royal10 } from './font.js';
import { INK, emblem, pip } from './suits.js';

export const CARD_W = 44;
export const CARD_H = 62;
export const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

/** Czysty kartonik: kontur, ciepłe światło z lewej u góry, cień z prawej u dołu. */
function blank(fill = 'i3', light = 'i4', shade = 'i2') {
  const s = new Surface(CARD_W, CARD_H);
  s.panel(0, 0, CARD_W, CARD_H, 'n0', 3);
  s.panel(1, 1, CARD_W - 2, CARD_H - 2, shade, 2);
  s.panel(1, 1, CARD_W - 3, CARD_H - 3, light, 2);
  s.panel(2, 2, CARD_W - 4, CARD_H - 4, fill, 1);
  return s;
}

function index(rank, suit) {
  const s = new Surface(13, 19), { ink } = INK[suit];
  if (rank === '10') {
    // osobny, węższy rysunek, żeby zmieścił się w pasku widocznym spod następnej karty
    royal10.draw(s, '1', -1, 0, ink);
    s.blit(Surface.from(['.####.', '##..##', '##..##', '##..##', '##..##', '##..##', '##..##', '##..##', '##..##', '.####.'], { '#': ink }), 5, 0);
  } else royal10.draw(s, rank, 0, 0, ink);
  const w = rank === '10' ? 11 : royal10.measure(rank);
  s.blit(pip(suit), Math.round((w - 7) / 2), 12);
  return s;
}

/** Awers. blink: figura z zamkniętymi oczami. */
export function drawFace(rank, suit, { blink = false } = {}) {
  const s = blank(), corner = index(rank, suit);
  if ('JQK'.includes(rank)) {
    const art = court(rank, suit, blink);
    s.blit(art, CARD_W - 3 - art.w, CARD_H - 3 - art.h, { clip: [2, 2, CARD_W - 4, CARD_H - 4] });
  } else if (rank === 'A') {
    // as ma złotą obwódkę, bo to najlepsza karta w talii
    const art = emblem(suit, 21).outlined('g3', true).outlined('g1');
    s.blit(art, CARD_W - 5 - art.w, CARD_H - 6 - art.h);
    for (const [x, y] of [[35, 9], [39, 14], [31, 14]]) s.set(x, y, 'g3').set(x - 1, y, 'g4').set(x + 1, y, 'g4').set(x, y - 1, 'g4').set(x, y + 1, 'g4');
  } else {
    s.blit(emblem(suit, 17), 14, 23);
    s.blit(corner, CARD_W - 4 - corner.w, CARD_H - 5 - corner.h, { flipX: true, flipY: true });
  }
  s.blit(corner, 4, 5);
  return s;
}

export function drawBack() {
  const s = blank('i3');
  s.panel(3, 3, CARD_W - 6, CARD_H - 6, 'r1', 1);
  s.panel(4, 4, CARD_W - 8, CARD_H - 8, 'g2', 1);
  s.rect(5, 5, CARD_W - 10, CARD_H - 10, 'r2');
  for (let y = 5; y < CARD_H - 5; y++) {
    for (let x = 5; x < CARD_W - 5; x++) {
      const u = (x + y + 1) % 8, v = (x - y + 80) % 8;
      if (u === 0 || v === 0) s.set(x, y, 'r1');
      if (u === 0 && v === 0) s.set(x, y, 'g3');
      if (u === 4 && v === 4) s.set(x, y, 'r3');
    }
  }
  // medalion z koroną
  s.ellipse(21.5, 30.5, 12.4, 12.4, 'g1').ellipse(21.5, 30.5, 11.4, 11.4, 'g3').ellipse(21.5, 30.5, 9.9, 9.9, 'r0').ellipse(21.5, 30, 9.4, 9.2, 'r1');
  s.blit(Surface.from(`
.......O.......
......OWO......
O.....WYW.....O
W....WYYYW....W
WW...WYYYW...WW
YWW.WYYYYYW.WWY
YYWWYYYYYYYWWYY
YYYYYYYYYYYYYYY
GYYYYYYYYYYYYYG
GGGGGGGGGGGGGGG
WjWWjWWjWWjWWjW
ggggggggggggggg`, { O: 'g5', W: 'g4', Y: 'g3', G: 'g2', g: 'g1', j: 'r4' }), 14, 24);
  return s;
}

/** Klatka obrotu: karta ściśnięta w poziomie do szerokości w. */
export function squeeze(card, w) {
  if (w >= card.w) return card;
  const s = new Surface(card.w, card.h), x0 = Math.round((card.w - w) / 2);
  for (let x = 0; x < w; x++) {
    const from = x === 0 ? 0 : x === w - 1 ? card.w - 1 : Math.min(card.w - 2, Math.max(1, Math.round((x + 0.5) * (card.w / w) - 0.5)));
    for (let y = 0; y < card.h; y++) s.px[y * s.w + x0 + x] = card.px[y * card.w + from];
  }
  if (w <= 2) s.rect(x0, 1, Math.max(1, w), card.h - 2, C.i2);
  return s;
}
