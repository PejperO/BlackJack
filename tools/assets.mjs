/*
 * Rysuje z gry wszystko, co musi być plikiem: ikony, obrazek do udostępniania i zrzuty do README.
 *   node tools/assets.mjs
 */
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { fullLogo } from '../js/art/brand.js';
import { drawJoker } from '../js/art/joker.js';
import { glow, random, wallpaper } from '../js/art/room.js';
import { freshDeck } from '../js/game/deck.js';
import { Surface } from '../js/gfx/surface.js';
import { Menu } from '../js/scenes/menu.js';
import { Summary } from '../js/scenes/summary.js';
import { Table } from '../js/scenes/table.js';
import { Stage, play } from '../tests/stage.js';
import { savePNG } from './png.mjs';

Math.random = random(21); // za każdym razem te same mrugnięcia i konfetti
const file = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
for (const folder of ['icons', 'images']) mkdirSync(file(folder), { recursive: true });

/* ---------- ikony ---------- */

/** Twarz Bolca z bliska. Mieści się w kole, do którego Android przycina ikony. */
const icon = (size) => {
  const s = new Surface(size, size);
  wallpaper(s, 0, 0, size, size);
  glow(s, size / 2, size / 2, size * 0.62, size * 0.62, { soft: 0.8 });
  return s.blit(drawJoker({ mood: 'wink' }).rotated(-6, 52, 62), size / 2 - 52, size / 2 - 56);
};
savePNG(file('icons/icon-512.png'), icon(64), 8);
savePNG(file('icons/icon-192.png'), icon(64), 3);
savePNG(file('icons/icon-180.png'), icon(60), 3);

/** Bolec w szesnastu pikselach, na kartę przeglądarki. */
const TINY = `
................
......kkkkk.....
.kkkkkrrrGgk....
kRRrrkrrrkkkkkk.
kRkkrrrrrdbbBBbk
kGgkkrrrrdbbkkbk
.kk.kRgggggbkkGg
...kRgGggGggbk.k
...krikiikiibk..
...krikiikiibk..
...kriiiiiiibk..
...krirrrrribk..
...kkrirrriibk..
....kkiiiibbk...
......kkkkkk....
................`;
savePNG(file('icons/favicon.png'), Surface.from(TINY, { k: 'n0', r: 'r3', R: 'r4', d: 'r2', b: 'b3', B: 'b4', G: 'g4', g: 'g3', i: 'i4' }), 2);

/* ---------- sceny ---------- */

const PHONE = ['iPhone 14', 390, 664, 3];

async function table(deck, moves, seconds, { school = false, device = PHONE, ...save } = {}) {
  const stage = new Stage(device, { lang: 'en', met: true, asked: true, ...save });
  stage.decks.push(deck);
  stage.open(Table, { school });
  await stage.run(0.6);
  if (moves.length) await play(stage, 'deal', ...moves); else stage.press('deal');
  await stage.run(seconds);
  return stage;
}

/** Klatka z chwili, gdy na środku stoi BLACKJACK. */
async function natural(options) {
  const stage = await table('A♠ 9♥ K♦ 7♣', [], 0, options);
  await stage.until(({ banner }) => banner?.age > 0.85);
  return stage;
}

// obrazek przy linku w komunikatorze: 1200x630, sam stół bez przycisków
const wide = await natural({ school: true, device: ['og', 1200, 768, 1] });
wide.scene.joker.hush();
wide.scene.drawHud = wide.scene.drawSlot = () => {};
const og = wide.draw().crop(0, 0, 400, 210), mark = fullLogo({ frame: 'g3', ink: 'g4', word: 'i3' });
og.shadow(mark, 400 - mark.w - 7, 210 - mark.h - 5).blit(mark, 400 - mark.w - 8, 210 - mark.h - 6);
savePNG(file('images/og.png'), og, 3);

const menu = new Stage(PHONE, { lang: 'en' });
menu.open(Menu);
await menu.run(3.2);

const school = await table('8♠ 6♥ 8♦ 10♣', [], 5, { school: true });

const summary = new Stage(PHONE, { lang: 'en', balance: 1000, bet: 50 }), { seat } = summary.game, luck = random(78);
for (let i = 0; i < 24; i++) {
  seat.deal(freshDeck((n) => Math.floor(luck() * n)));
  if (seat.round.phase === 'insurance') seat.insure(false);
  while (seat.playing) seat.act(i === 21 && seat.options().hit ? 'hit' : seat.advice.best);
}
summary.open(Summary);
await summary.run(6);

const shots = [menu.draw(), school.draw(), (await natural()).draw(), summary.draw()], [{ w, h }] = shots, gap = 10;
const strip = new Surface((w + gap) * shots.length - gap, h);
shots.forEach((shot, i) => strip.blit(shot, i * (w + gap), 0));
savePNG(file('images/screens.png'), strip, 2);
