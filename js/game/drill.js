/*
 * Powtórka: które pola ściągi przećwiczyć i jak ułożyć karty, żeby wyszło akurat to pole. Najpierw idą te, na których gracz się myli,
 * a resztę dopełniają pułapki, w które wpada prawie każdy.
 */
import { SUITS, secure, spell, stackedDeck, total } from './deck.js';
import { DEALER, SHEET } from './strategy.js';

/** Tyle sytuacji ma jedna powtórka. */
export const LENGTH = 10;

/** Pułapki: rodzaj ręki, wartość z wiersza ściągi i karty krupiera. Każda kosztuje, jeśli zagrać na wyczucie. */
const TRAPS = [
  ['hard', 16, '2 3 7 8 9 10'], ['hard', 12, '2 3'], ['hard', 11, '9 10'], ['hard', 10, '9 10'], ['hard', 9, '4 5 6 7'],
  ['soft', 18, '4 5 6 9 10'], ['soft', 17, '5 6 9'], ['soft', 16, '5 6'],
  ['pair', 1, '10'], ['pair', 10, '5 6'], ['pair', 9, '7 8 9'], ['pair', 8, '9 10 A'], ['pair', 7, '7'], ['pair', 6, '2 6'], ['pair', 5, '6 9'], ['pair', 4, '5 6'], ['pair', 3, '4 7'], ['pair', 2, '4 7'],
].flatMap(([kind, value, ups]) => ups.split(' ').map((up) => SHEET.findIndex((row) => row.kind === kind && row.values.includes(value)) * 10 + DEALER.indexOf(up)));

function shuffled(list, random) {
  const mixed = [...list];
  for (let i = mixed.length - 1; i > 0; i--) { const j = random(i + 1); [mixed[i], mixed[j]] = [mixed[j], mixed[i]]; }
  return mixed;
}

/**
 * Pola na jedną powtórkę. owed: długi z teczki. Najgorsze pole wraca tyle razy, ile dobrych ruchów brakuje do skreślenia go z listy,
 * dopiero potem jest miejsce na następne. Po jednym razie z każdego nic by z długiej listy nie zeszło.
 */
export function plan(owed, random = secure) {
  const mine = Object.entries(owed).map(([field, debt]) => [Number(field), debt]).filter(([field]) => SHEET[Math.floor(field / 10)]).sort((a, b) => b[1] - a[1]);
  const list = mine.flatMap(([field, debt]) => Array(debt).fill(field));
  list.push(...shuffled(TRAPS.filter((field) => !list.includes(field)), random));
  let order = list.slice(0, LENGTH);
  // to samo dwa razy z rzędu niczego nie uczy
  do order = shuffled(order, random); while (order.some((field, i) => field === order[i - 1]));
  return order;
}

/**
 * Talia, z której wyjdzie akurat to pole. Reszta kart jest potasowana jak zawsze, tylko krupier nie może mieć od razu blackjacka,
 * bo wtedy nie byłoby żadnego ruchu.
 */
export function situation(field, random = secure) {
  const { kind, values } = SHEET[Math.floor(field / 10)], any = (list) => list[random(list.length)];
  const card = (value) => ({ rank: value === 10 ? any(['10', 'J', 'Q', 'K']) : value === 1 ? 'A' : String(value), suit: any(SUITS) });
  // zwykła suma to dwie różne karty bez asa, bo para ma na ściądze osobny wiersz
  const sums = kind === 'hard' && values.flatMap((sum) => [2, 3, 4, 5, 6, 7, 8, 9].filter((low) => low * 2 < sum && sum - low <= 10).map((low) => [low, sum - low]));
  const mine = shuffled(sums ? any(sums) : kind === 'soft' ? [1, any(values) - 11] : [values[0], values[0]], random).map(card), up = card(((field % 10) + 1) % 10 + 1);
  let deck;
  do deck = stackedDeck(spell([mine[0], up, mine[1]]), random); while (total([up, deck.at(-4)]).sum === 21);
  return deck;
}
