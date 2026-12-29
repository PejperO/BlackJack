import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Store, memory } from '../js/core/store.js';
import { cameo, daytime, hint, menuQuip, money, summaryQuip, verdict, welcome } from '../js/game/coach.js';
import { stackedDeck } from '../js/game/deck.js';
import { Seat } from '../js/game/seat.js';
import { find, quip } from '../js/i18n/index.js';

const always = () => 0, never = () => 0.999;
const sit = (data = {}) => { const store = new Store(memory()); store.set({ balance: 5000, bet: 100, ...data }); return new Seat(store); };
const seatWith = (text, data) => { const seat = sit(data); seat.deal(stackedDeck(text)); return seat; };
const says = (text) => { const seat = seatWith(text); return hint(seat.round, seat.advice).topic; };
const after = (text, moves, data) => { const seat = seatWith(text, data); for (const move of moves) seat.act(move); return seat; };

test('rada pasuje do sytuacji', () => {
  assert.equal(says('10♠ 10♥ 6♦ 9♦'), 'hit.stiff');
  assert.equal(says('10♠ 6♥ 6♦ 9♦'), 'stand.weak');
  assert.equal(says('10♠ 4♥ 2♦ 9♦'), 'close');
  assert.equal(says('10♠ 2♥ 2♦ 9♦'), 'hit.twelve');
  assert.equal(says('5♠ 9♥ 3♦ 9♦'), 'hit.free');
  assert.equal(says('6♠ 6♥ 5♦ 9♦'), 'double.hard');
  assert.equal(says('5♠ 6♥ 5♦ 9♦'), 'double.fives');
  assert.equal(says('5♠ 10♥ 5♦ 9♦'), 'hit.fives');
  assert.equal(says('A♠ 9♥ 7♦ 9♦'), 'hit.soft18');
  assert.equal(says('A♠ 9♥ 4♦ 9♦'), 'hit.soft');
  assert.equal(says('A♠ 9♥ 9♦ 9♣'), 'stand.soft');
  assert.equal(says('K♠ 6♥ Q♦ 9♦'), 'stand.tens');
  assert.equal(says('10♠ 6♥ 9♦ 9♣'), 'stand.strong');
  assert.equal(says('10♠ 8♥ 7♦ 9♦'), 'stand.pat');
  assert.equal(says('A♠ 8♥ A♦ 9♦'), 'split.aces');
  assert.equal(says('8♠ 10♥ 8♦ 9♦'), 'split.eights');
  assert.equal(says('9♠ 6♥ 9♦ 9♣'), 'split.other');
});

test('Bolec ma teksty na każdy temat, który może wybrać', () => {
  const topics = new Set();
  for (let i = 0; i < 2500; i++) {
    const seat = sit();
    seat.deal();
    if (seat.round.phase === 'insurance') seat.insure(i % 3 === 0);
    while (seat.playing) {
      const tip = hint(seat.round, seat.advice), moves = Object.keys(seat.options()).filter((move) => seat.options()[move]);
      topics.add(tip.topic);
      assert.ok(!/\{\w+\}/.test(quip(tip.topic, tip.params)), tip.topic);
      seat.act(i % 2 ? seat.advice.best : moves[i % moves.length]);
    }
    for (const line of [verdict(seat), cameo(seat)]) {
      if (!line) continue;
      topics.add(line.topic);
      assert.ok(!/\{\w+\}/.test(quip(line.topic, line.params)), line.topic);
    }
  }
  assert.ok(topics.size > 35, `tylko ${topics.size} tematów`);
  for (const topic of topics) assert.ok(Array.isArray(find(`say.${topic}`)), topic);
});

test('komentarz po ręce odróżnia ruch od szczęścia', () => {
  const topic = (text, moves, random = never) => verdict(after(text, moves), random).topic;
  assert.equal(topic('10♠ 10♥ 9♦ 8♦', ['stand']), 'good.win');
  assert.equal(topic('10♠ 10♥ 8♦ 9♦', ['stand']), 'good.lose');
  assert.equal(topic('10♠ 10♥ 6♦ 8♦ K♣', ['hit'], always), 'good.bust');
  assert.equal(topic('10♠ 6♥ 3♦ 10♦ K♣', ['stand'], always), 'good.houseBust');
  assert.equal(topic('10♠ 6♥ 5♦ 10♦ 6♣ 5♣', ['hit']), 'push.bad');
  assert.equal(topic('10♠ 6♥ 5♦ 10♦ 6♣ K♣', ['hit']), 'blunder.win');
  assert.equal(topic('10♠ 6♥ 5♦ 10♦ K♣', ['hit']), 'blunder.lose');
  assert.equal(topic('6♠ 6♥ 5♦ 10♦ K♣ 4♣', ['double']), 'doubled.win');
  assert.equal(topic('6♠ 6♥ 5♦ 10♦ 2♣ 4♣', ['double']), 'doubled.lose');
  assert.equal(topic('A♠ 6♥ K♦ 10♦', []), 'natural.win');
  assert.equal(topic('10♠ 10♥ 6♦ A♦', []), 'natural.house');
  assert.equal(topic('10♠ 10♥ 10♦ K♦', ['stand']), 'push.good');
});

test('na żywioł Bolec wychodzi tylko w wyjątkowych sytuacjach', () => {
  const topic = (text, moves, data) => cameo(after(text, moves, data), never)?.topic ?? null;
  assert.equal(topic('10♠ 10♥ 9♦ 8♦', ['stand']), null);
  assert.equal(topic('10♠ 10♥ 8♦ 9♦', ['stand']), null);
  assert.equal(topic('10♠ 10♥ 6♦ 8♦ K♣', ['hit']), null, 'pech po dobrym ruchu to nie sensacja');
  assert.equal(topic('10♠ 6♥ 5♦ 10♦ K♣', ['hit']), 'wild.lose');
  assert.equal(topic('10♠ 6♥ 5♦ 10♦ 6♣ K♣', ['hit']), 'wild.win');
  assert.equal(topic('10♠ 10♥ 6♦ 7♦ 5♣', ['hit']), 'wild.longshot');
  assert.equal(topic('6♠ 6♥ 5♦ 10♦ K♣ 4♣', ['double'], { bet: 300 }), 'wild.big');
  let shown = 0;
  for (let i = 0; i < 1500; i++) {
    const seat = sit();
    seat.deal();
    if (seat.round.phase === 'insurance') seat.insure(false);
    while (seat.playing) seat.act(seat.advice.best);
    if (cameo(seat)) shown++;
  }
  assert.ok(shown / 1500 < 0.16, `przy dobrej grze wychodzi w ${(shown / 15).toFixed(1)}% rąk`);
});

test('kwestie się nie powtarzają, póki nie padną wszystkie', () => {
  const lines = find('say.idle'), heard = lines.map(() => quip('idle'));
  assert.equal(new Set(heard).size, lines.length);
  let last = heard.at(-1);
  for (let i = 0; i < 200; i++) { const next = quip('idle'); assert.notEqual(next, last); last = next; }
});

test('powitania i podsumowania', () => {
  assert.equal(daytime(new Date(2026, 11, 29, 2)), 'night');
  assert.equal(daytime(new Date(2026, 11, 29, 11)), 'work');
  assert.equal(daytime(new Date(2026, 11, 27, 11)), 'any');
  const night = new Date(2026, 11, 29, 1);
  assert.equal(menuQuip(sit(), { first: true }).topic, 'menu.first');
  assert.equal(menuQuip(sit({ balance: 1000 }), { date: night, random: always }).topic, 'menu.night');
  assert.equal(menuQuip(sit({ balance: 50 }), { random: always }).topic, 'menu.poor');
  assert.equal(welcome(seatWith('10♠ 10♥ 9♦ 8♦')).topic, 'welcome.resume');
  for (const grade of ['S', 'A', 'B', 'C', 'D', 'E', null]) for (const net of [100, -100]) assert.ok(Array.isArray(find(`say.${summaryQuip({ grade, net }).topic}`)));
  assert.equal(money(12500), '12 500');
  assert.equal(money(950), '950');
});
