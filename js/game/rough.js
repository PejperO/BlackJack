/*
 * TYMCZASOWE, tylko do testu stylu: szanse z szybkiej symulacji, z błędem rzędu 1-2 punktów.
 * W pełnej grze zastąpią je dokładne obliczenia z testami.
 */
import { RANKS } from '../art/cards.js';
import { SUITS } from '../art/suits.js';

/** Talia 52 kart potasowana algorytmem Fishera-Yatesa na losowości kryptograficznej. */
export function freshDeck() {
  const deck = SUITS.flatMap((suit) => RANKS.map((rank) => ({ rank, suit })));
  const pool = new Uint32Array(1);
  for (let i = deck.length - 1; i > 0; i--) {
    const limit = Math.floor(2 ** 32 / (i + 1)) * (i + 1);
    do crypto.getRandomValues(pool); while (pool[0] >= limit);
    const j = pool[0] % (i + 1);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export const worth = ({ rank }) => (rank === 'A' ? 11 : 'JQK'.includes(rank) ? 10 : Number(rank));

export function total(cards) {
  let sum = 0, aces = 0;
  for (const card of cards) { sum += worth(card); aces += card.rank === 'A'; }
  while (sum > 21 && aces) { sum -= 10; aces--; }
  return { sum, soft: aces > 0 };
}

const wantsMore = ({ sum, soft }, up) => (soft ? sum < 18 || (sum === 18 && up >= 9) : sum < 12 || (sum < 17 && up >= 7) || (sum === 12 && up < 4));

/** Szansa wygranej i średni wynik dla każdego ruchu. */
export function roughOdds(player, up, runs = 1400) {
  const known = [...player, up].map((c) => c.rank + c.suit), rest = freshDeck().filter((c) => !known.includes(c.rank + c.suit));
  const moves = { hit: { win: 0, ev: 0 }, stand: { win: 0, ev: 0 }, double: { win: 0, ev: 0 } };
  for (const [move, result] of Object.entries(moves)) {
    for (let run = 0; run < runs; run++) {
      let at = 0;
      const draw = () => {
        const j = at + Math.floor(Math.random() * (rest.length - at));
        [rest[at], rest[j]] = [rest[j], rest[at]];
        return rest[at++];
      };
      let hole = draw();
      while (worth(hole) + worth(up) === 21) { at = 0; hole = draw(); }
      const hand = [...player];
      if (move !== 'stand') hand.push(draw());
      if (move === 'hit') while (wantsMore(total(hand), worth(up))) hand.push(draw());
      const mine = total(hand).sum, dealer = [up, hole];
      let score = -1;
      if (mine <= 21) {
        while (total(dealer).sum < 17) dealer.push(draw());
        const his = total(dealer).sum;
        score = his > 21 || mine > his ? 1 : mine === his ? 0 : -1;
      }
      if (score > 0) result.win++;
      result.ev += score * (move === 'double' ? 2 : 1);
    }
    result.win = Math.round((result.win / runs) * 100);
    result.ev /= runs;
  }
  const best = Object.keys(moves).reduce((a, b) => (moves[b].ev > moves[a].ev ? b : a));
  return { ...moves, best };
}
