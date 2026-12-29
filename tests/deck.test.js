import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cards, freshDeck, secure, spell, stackedDeck, total } from '../js/game/deck.js';

test('talia ma 52 różne karty', () => {
  const deck = freshDeck();
  assert.equal(deck.length, 52);
  assert.equal(new Set(deck.map((card) => card.rank + card.suit)).size, 52);
});

test('tasowanie nie faworyzuje żadnej karty ani miejsca', () => {
  const runs = 26000, seen = new Map();
  for (let i = 0; i < runs; i++) {
    const deck = freshDeck();
    for (const at of [51, 25, 0]) {
      const key = at + deck[at].rank + deck[at].suit;
      seen.set(key, (seen.get(key) || 0) + 1);
    }
  }
  // chi-kwadrat dla 52 kart: 51 stopni swobody, 110 przekracza się raz na kilkaset tysięcy prób
  for (const at of [51, 25, 0]) {
    let chi = 0;
    for (const [key, n] of seen) if (key.startsWith(String(at))) chi += (n - runs / 52) ** 2 / (runs / 52);
    assert.ok(chi < 110, `miejsce ${at}: chi2 = ${chi.toFixed(1)}`);
  }
});

test('liczby losowe mieszczą się w zakresie', () => {
  for (let i = 0; i < 5000; i++) { const v = secure(7); assert.ok(Number.isInteger(v) && v >= 0 && v < 7); }
});

test('sumy rąk', () => {
  const check = (text, sum, soft = false) => assert.deepEqual(total(cards(text)), { sum, soft }, text);
  check('10♠ 6♥', 16);
  check('A♠ K♥', 21, true);
  check('A♠ A♥', 12, true);
  check('A♠ A♥ 9♦', 21, true);
  check('A♠ A♥ 10♦', 12);
  check('A♠ 6♥ 10♦', 17);
  check('A♠ 5♥ 5♦', 21, true);
  check('A♠ A♥ A♦ A♣ 7♠', 21, true);
  check('K♠ Q♥ J♦', 30);
  check('5♠', 5);
});

test('zapis kart i ustawiona talia', () => {
  const text = 'A♠ 10♥ K♦ 2♣';
  assert.equal(spell(cards(text)), text);
  const deck = stackedDeck(text);
  assert.equal(deck.length, 52);
  assert.equal(new Set(deck.map((card) => card.rank + card.suit)).size, 52);
  assert.equal(spell([deck.pop(), deck.pop(), deck.pop(), deck.pop()]), text);
  assert.throws(() => stackedDeck('A♠ A♠'));
});
