/*
 * Dokładne szanse. Nic tu nie jest losowane: liczymy wszystkie możliwe karty gracza i krupiera przy znanym składzie talii.
 *
 * Gdy krupier ma asa albo dziesiątkę, to już sprawdził, że nie ma blackjacka. Ta wiedza zmienia szanse na zakrytą kartę,
 * a przez nią także na każdą kartę, którą dobierze gracz, więc oba rozkłady ją uwzględniają.
 */
import { worth } from './deck.js';

/** Wagi do klucza składu talii: po 5 stanów (0-4 sztuki) na wartości 1-9 i 17 na dziesiątki. */
const WEIGHT = [0, 1, 5, 25, 125, 625, 3125, 15625, 78125, 390625, 1953125];

const counts = new Uint8Array(11); // ile kart danej wartości jeszcze nie widać (razem z zakrytą krupiera)
let left = 0, key = 0, up = 0, barred = 0, houses = new Map();
const out = new Float64Array(6); // krupier: 17, 18, 19, 20, 21, bust

const take = (c) => { counts[c]--; left--; key -= WEIGHT[c]; };
const put = (c) => { counts[c]++; left++; key += WEIGHT[c]; };

/** Krupier dobiera do 17. sum: suma z asem liczonym jako 1. */
function dealerDraws(sum, ace, chance, rest) {
  const scale = chance / rest;
  for (let c = 1; c <= 10; c++) {
    const n = counts[c];
    if (!n) continue;
    const next = sum + c, soft = (ace || c === 1) && next <= 11, score = soft ? next + 10 : next;
    if (score > 21) out[5] += n * scale;
    else if (score >= 17) out[score - 17] += n * scale;
    else {
      counts[c]--;
      dealerDraws(next, ace || c === 1, n * scale, rest - 1);
      counts[c]++;
    }
  }
}

/** Rozkład wyników krupiera przy obecnym składzie talii. */
function house() {
  let result = houses.get(key);
  if (result) return result;
  out.fill(0);
  const pool = left - (barred ? counts[barred] : 0);
  for (let c = 1; c <= 10; c++) {
    const n = counts[c];
    if (!n || c === barred) continue;
    const sum = up + c, ace = up === 1 || c === 1, score = ace && sum <= 11 ? sum + 10 : sum;
    if (score >= 17) out[score - 17] += n / pool;
    else {
      counts[c]--;
      dealerDraws(sum, ace, n / pool, left - 1);
      counts[c]++;
    }
  }
  result = Float64Array.from(out);
  houses.set(key, result);
  return result;
}

/** Szansa, że następna karta gracza ma wartość c. */
function chance(c) {
  if (!barred) return counts[c] / left;
  if (c === barred) return counts[c] / (left - 1);
  const pool = left - counts[barred];
  return (counts[c] * (pool - 1)) / (pool * (left - 1));
}

const score = (sum, ace) => (ace && sum <= 11 ? sum + 10 : sum);
const outcome = (win = 0, push = 0, lose = 0, ev = win - lose) => ({ win, push, lose, ev });
const add = (to, from, p) => { to.win += from.win * p; to.push += from.push * p; to.lose += from.lose * p; to.ev += from.ev * p; };
const LOST = outcome(0, 0, 1);

function standing(points) {
  const h = house();
  let win = h[5], lose = 0;
  for (let i = 0; i < 5; i++) if (i + 17 < points) win += h[i]; else if (i + 17 > points) lose += h[i];
  return outcome(win, points >= 17 ? h[points - 17] : 0, lose);
}

function hitting(sum, ace, memo) {
  const result = outcome();
  for (let c = 1; c <= 10; c++) {
    if (!counts[c]) continue;
    const p = chance(c);
    if (sum + c > 21) { add(result, LOST, p); continue; }
    take(c);
    add(result, playing(sum + c, ace || c === 1, memo), p);
    put(c);
  }
  return result;
}

/** Najlepsza gra samym dobieraniem i staniem. */
function playing(sum, ace, memo) {
  const known = memo.get(key);
  if (known) return known;
  const points = score(sum, ace), soft = points !== sum;
  let result;
  if (points === 21) result = standing(21);
  else {
    result = hitting(sum, ace, memo);
    // na 11 i mniej oraz na miękkim 17 i mniej stanie nigdy nie jest lepsze, więc nie warto go liczyć
    if (points >= (soft ? 18 : 12)) {
      const stay = standing(points);
      if (stay.ev >= result.ev) result = stay;
    }
  }
  memo.set(key, result);
  return result;
}

function doubling(sum, ace) {
  const result = outcome();
  for (let c = 1; c <= 10; c++) {
    if (!counts[c]) continue;
    const p = chance(c);
    if (sum + c > 21) { add(result, LOST, p); continue; }
    take(c);
    add(result, standing(score(sum + c, ace || c === 1)), p);
    put(c);
  }
  result.ev = 2 * (result.win - result.lose);
  return result;
}

/** Jedna z rozdzielonych rąk, na razie z samą kartą pair. again: ile razy wolno jeszcze rozdzielić. */
function splitting(pair, again) {
  const result = outcome(), memo = new Map();
  for (let c = 1; c <= 10; c++) {
    if (!counts[c]) continue;
    const p = chance(c), sum = pair + c, ace = pair === 1 || c === 1;
    take(c);
    let best;
    if (pair === 1) best = standing(score(sum, true));
    else {
      best = playing(sum, ace, memo);
      const double = doubling(sum, ace);
      if (double.ev > best.ev) best = double;
      // piątek i dziesiątek nikt rozsądny nie rozdziela drugi raz
      if (c === pair && again > 0 && pair !== 5 && pair !== 10) {
        const more = splitting(pair, again - 1);
        if (2 * more.ev > best.ev) best = { ...more, ev: 2 * more.ev };
      }
    }
    put(c);
    add(result, best, p);
  }
  return result;
}

/** Ustawia talię bez kart, które widać na stole. */
function set(visible, upCard) {
  counts.fill(4);
  counts[0] = 0;
  counts[10] = 16;
  left = 52;
  key = 0;
  for (let c = 1; c <= 10; c++) key += counts[c] * WEIGHT[c];
  for (const card of visible) take(worth(card));
  up = worth(upCard);
  barred = up === 1 ? 10 : up === 10 ? 1 : 0;
  houses = new Map();
}

/**
 * Szanse dla każdego dozwolonego ruchu. win, push, lose: prawdopodobieństwa, ev: średni zysk w stawkach.
 * others: karty z pozostałych rozdzielonych rąk, splits: ile razy wolno jeszcze rozdzielić.
 */
export function odds({ cards, dealer, others = [], double = true, split = false, splits = 3 }) {
  set([...cards, dealer, ...others], dealer);
  const sum = cards.reduce((n, card) => n + worth(card), 0), ace = cards.some((card) => worth(card) === 1);
  const moves = { hit: hitting(sum, ace, new Map()), stand: standing(score(sum, ace)) };
  if (double) moves.double = doubling(sum, ace);
  if (split) {
    const one = splitting(worth(cards[0]), splits - 1);
    moves.split = { ...one, ev: 2 * one.ev };
  }
  let bust = 0;
  for (let c = 1; c <= 10; c++) if (sum + c > 21) bust += chance(c);
  return { moves, bust, dealerBust: house()[5] };
}

/** Szansa, że krupier z asem ma pod spodem dziesiątkę, i średni zysk z ubezpieczenia w stawkach. */
export function insuranceOdds(cards) {
  const tens = 16 - cards.filter((card) => worth(card) === 10).length, win = tens / (51 - cards.length);
  return { win, ev: (3 * win - 1) / 2 };
}
