/*
 * Strategia podstawowa dla naszego stołu (jedna talia, krupier stoi na każdym 17, podwajanie po rozdzieleniu)
 * i ocena ruchów. Tabela to ta, której się uczy w kasynach, a dokładne szanse rozstrzygają ręce trzykartowe i dłuższe.
 */
import { total, worth } from './deck.js';
import { odds } from './odds.js';

/*
 * Kolumny: odkryta karta krupiera 2-9, 10, A.
 * h: hit, s: stand, d: double albo hit, D: double albo stand, p: split, '-': graj jak zwykłą sumę.
 */
const HARD = {
  8: 'hhhddhhhhh',
  9: 'dddddhhhhh',
  10: 'ddddddddhh',
  11: 'dddddddddd',
  12: 'hhssshhhhh',
  13: 'ssssshhhhh',
  14: 'ssssshhhhh',
  15: 'ssssshhhhh',
  16: 'ssssshhhhh',
};
const SOFT = {
  13: 'hhdddhhhhh',
  14: 'hhdddhhhhh',
  15: 'hhdddhhhhh',
  16: 'hhdddhhhhh',
  17: 'dddddhhhhh',
  18: 'sDDDDsshhs',
  19: 'ssssDsssss',
};
const PAIRS = {
  1: 'pppppppppp',
  2: 'pppppphhhh',
  3: 'ppppppphhh',
  4: '--ppp-----',
  6: 'pppppp----',
  7: 'ppppppp-s-',
  8: 'pppppppppp',
  9: 'ppppp-pp--',
};

/** Ruch z tabeli. can: które ruchy są teraz dozwolone. */
export function chart(cards, dealer, can) {
  const column = worth(dealer) === 1 ? 9 : worth(dealer) - 2, { sum, soft } = total(cards);
  if (can.split) {
    const code = (PAIRS[worth(cards[0])] || '----------')[column];
    if (code === 'p') return 'split';
    if (code === 's') return 'stand';
    if (code === 'h') return 'hit';
  }
  const code = soft ? (sum < 13 ? 'h' : SOFT[sum]?.[column] || 's') : sum < 8 ? 'h' : HARD[sum]?.[column] || 's';
  if (code === 'd') return can.double ? 'double' : 'hit';
  if (code === 'D') return can.double ? 'double' : 'stand';
  return code === 'h' ? 'hit' : 'stand';
}

/** Poniżej tej różnicy (w stawkach) dwa ruchy są tak samo dobre i liczy się ten z tabeli. */
export const CLOSE = 0.02;
/** Od tej różnicy ruch jest mocno wbrew strategii. */
export const BLUNDER = 0.08;
/** A od tej Bolcowi brakuje słów: dobieranie na 17 i więcej, double na 16. */
export const DISGRACE = 0.4;

/**
 * Pełny obraz decyzji: szanse na każdy dozwolony ruch i ten, który radzi strategia.
 * Przy wyborze tabela wygrywa, chyba że dokładny rachunek dla tych konkretnych kart wyraźnie mówi co innego.
 */
export function advise({ cards, dealer, others = [], can, splits = 3 }) {
  const { moves, bust, dealerBust } = odds({ cards, dealer, others, double: can.double, split: can.split, splits });
  const top = Object.keys(moves).reduce((a, b) => (moves[b].ev > moves[a].ev ? b : a));
  const book = chart(cards, dealer, can);
  return { moves, bust, dealerBust, best: moves[top].ev - moves[book].ev < CLOSE ? book : top, book, top };
}

/** Ocena zagranego ruchu. loss: ile stawki średnio kosztował względem najlepszego. Granie z tabeli nigdy nie jest błędem. */
export function judge(advice, move) {
  const loss = move === advice.best || move === advice.book ? 0 : Math.max(0, advice.moves[advice.top].ev - advice.moves[move].ev);
  return { loss: loss < CLOSE ? 0 : loss, grade: loss < CLOSE ? 'good' : loss < BLUNDER ? 'slip' : 'blunder' };
}
