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

/** Kolumny tabeli. */
export const DEALER = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'A'];
const columnOf = (card) => (worth(card) + 8) % 10;

/** Kod z tabeli. kind: hard to zwykła suma, soft to suma z asem za 11, a pair to para i wtedy value jest wartością jednej karty. */
function cell(kind, value, column) {
  if (kind === 'pair') {
    const code = PAIRS[value]?.[column] ?? '-';
    return code === '-' ? cell('hard', value * 2, column) : code;
  }
  if (kind === 'soft') return value < 13 ? 'h' : SOFT[value]?.[column] || 's';
  return value < 8 ? 'h' : HARD[value]?.[column] || 's';
}

const MOVE = { h: 'hit', s: 'stand', d: 'double', D: 'double', p: 'split' };
/** Co zagrać zamiast double, gdy nie można podwoić. */
export const FALLBACK = { d: 'hit', D: 'stand' };
/** Kod z tabeli -> ruch. double: czy można podwoić. */
export const decode = (code, double = true) => (!double && FALLBACK[code]) || MOVE[code];

/** Ruch z tabeli. can: które ruchy są teraz dozwolone. */
export function chart(cards, dealer, can) {
  const { sum, soft } = total(cards), column = columnOf(dealer);
  return decode(can.split ? cell('pair', worth(cards[0]), column) : cell(soft ? 'soft' : 'hard', sum, column), can.double);
}

/** Cała tabela do pokazania graczowi: [{ kind, values, codes }]. Sąsiednie wiersze grane tak samo są sklejone. */
export const SHEET = [];
for (const [kind, values] of [['hard', [20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5]], ['soft', [20, 19, 18, 17, 16, 15, 14, 13]], ['pair', [1, 10, 9, 8, 7, 6, 5, 4, 3, 2]]]) {
  for (const value of values) {
    const codes = DEALER.map((_, column) => cell(kind, value, column)).join(''), last = SHEET.at(-1);
    if (last?.kind === kind && last.codes === codes) last.values.push(value); else SHEET.push({ kind, values: [value], codes });
  }
}

/** Pole tabeli dla tej ręki: { row, column }. Sumy spoza tabeli gra się jak jej skrajne wiersze. */
export function locate(cards, dealer, can) {
  const { sum, soft } = total(cards), kind = can.split ? 'pair' : soft ? 'soft' : 'hard';
  const value = can.split ? worth(cards[0]) : Math.min(20, Math.max(soft ? 13 : 5, sum));
  return { row: SHEET.findIndex((row) => row.kind === kind && row.values.includes(value)), column: columnOf(dealer) };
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
