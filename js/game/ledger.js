/*
 * Teczka gracza: imię, czas przy grze, co się wydarzyło od pierwszej ręki, odznaki i pola ściągi, na których trafiają się błędy.
 * Obok tego, co wypadło, liczy też, co powinno wypaść przy uczciwej talii, więc każdy może sprawdzić kasyno.
 */
import { cards, total } from './deck.js';
import { rate } from './session.js';
import { DISGRACE } from './strategy.js';

/** Odznaki w kolejności z teczki, po sześć w rzędzie: na początek, z kart, za głowę, za wytrwałość. */
export const BADGES = [
  'course', 'natural', 'cat', 'buyer', 'scratch', 'bare',
  'streak', 'pair', 'double', 'five', 'jack', 'miracle',
  'book', 'top', 'flawless', 'finger', 'comeback', 'quad',
  'guest', 'regular', 'thousand', 'rich', 'collector',
];
/** Ostatnie miejsce w ostatnim rzędzie. Leży zakryte, dopóki ktoś tej odznaki nie zdobędzie. */
export const EXTRA = 'cellar';
export const ALL = [...BADGES, EXTRA];
/** Progi odznak. guest to zarazem liczba pól na karcie stałego gościa. */
export const GOALS = {
  cat: 21, scratch: 10, bare: 10, streak: 5, double: 10, five: 5, miracle: 0.2, book: 21, top: 21, flawless: 100, comeback: 2000, quad: 4,
  guest: 7, regular: 100, thousand: 1001, rich: 10000,
};
/** Blackjack z dwóch pierwszych kart: 2 · (24/312) · (96/311). */
const NATURAL = 4608 / 97032;
/** Od tylu rozdań porównanie z teorią ma sens. */
export const SAMPLE = 50;
/** Tyle odchyleń od średniej jeszcze nikogo nie powinno dziwić. Dalej trafia raz na sto teczek. */
const ODD = 3;
/** Najwyższy dług pola. Jeden błąd to dwa, dobry ruch spłaca jeden. */
const DEBT = 3;
/**
 * Do wersji 1.3 stół miał jedną talię i trochę inną tabelę, a zaległości z tamtych gier leżą w zapisie pod nazwą debts.
 * Kolejne liczby mówią, w którym wierszu dzisiejszej ściągi jest każdy z jej ówczesnych wierszy.
 */
const MOVED = [0, 1, 2, 3, 4, 5, 6, 6, 7, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
/** Tyle punktów wykresu wystarczy na całe życie. Gdy się zapełni, zostaje co drugi. */
const POINTS = 120;

const COUNTS = [
  'hands', 'wins', 'pushes', 'losses', 'naturals', 'houses', 'decisions', 'right', 'blunders', 'best', 'run', 'streak', 'clean', 'pets',
  'broken', 'brokenDue', 'brokenVar', 'landed', 'landedDue', 'landedVar', 'visits', 'falls', 'scratched', 'refused', 'doubled', 'paid', 'time',
];
/** Czas gry zapisuje się co tyle sekund i na wyjściu. */
const MINUTE = 60;
/** Najdłuższe imię w teczce. */
export const LONGEST = 12;

/** Imię po ludzku: same litery z naszej klawiatury, pierwsza wielka, reszta małe. */
export function neat(text) {
  const letters = (String(text).toLowerCase().match(/[a-ząćęłńóśźż]/g) || []).slice(0, LONGEST).join('');
  return letters.charAt(0).toUpperCase() + letters.slice(1);
}

/** Dzień z zegara gracza, np. '2026-12-29'. */
export const today = (date = new Date()) => [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
/** O tej godzinie w grze zaczyna się nowy dzień, więc granie po północy należy jeszcze do wczoraj. */
const DAWN = 5;
/** Dzień w grze. Liczą się nim pieczątki i zdrapki ratunkowe, a daty w teczce są z kalendarza. */
export const gameDay = (date = new Date()) => { const day = new Date(date); day.setHours(day.getHours() - DAWN); return today(day); };
const isDay = (text) => /^\d{4}-\d\d-\d\d$/.test(text);

const natural = (text) => { const list = cards(text); return list.length === 2 && total(list).sum === 21; };

export class Ledger {
  #fresh = 0; // sekundy, których jeszcze nie ma w zapisie

  constructor(store) { this.store = store; this.load(); }

  /** Czyta teczkę z zapisu i bierze z niej tylko to, co ma sens. */
  load() {
    const saved = this.store.get('ledger') || {};
    for (const name of COUNTS) this[name] = Number.isFinite(saved[name]) && saved[name] > 0 ? saved[name] : 0;
    // since: pierwsza ręka, visit: ostatnia pieczątka stałego gościa, fallAt: ostatnie bankructwo
    for (const name of ['since', 'visit', 'fallAt']) this[name] = isDay(saved[name]) ? saved[name] : null;
    this.fell = Boolean(saved.fell);
    // null: nikt jeszcze nie pytał, pusty tekst: gość bez imienia
    this.name = typeof saved.name === 'string' ? neat(saved.name) : null;
    this.net = Number.isFinite(saved.net) ? saved.net : 0;
    // wykres zysku: punkt co tyle rozdań, ile mówi every
    const drawn = Array.isArray(saved.curve) && saved.curve.length && saved.curve.every(Number.isFinite) && saved.every >= 1;
    Object.assign(this, drawn ? { curve: saved.curve, every: saved.every } : { curve: [0], every: 1 });
    this.badges = Object.fromEntries(ALL.filter((id) => isDay(saved.badges?.[id])).map((id) => [id, saved.badges[id]]));
    this.unseen = ALL.filter((id) => this.badges[id] && [saved.unseen].flat().includes(id));
    this.paid = Math.min(this.paid, this.earned);
    const old = Object.entries(saved.debts || {}).map(([field, debt]) => [MOVED[Math.floor(field / 10)] * 10 + (field % 10), debt]);
    this.owed = Object.fromEntries((saved.owed ? Object.entries(saved.owed) : old).filter(([field, debt]) => /^\d+$/.test(field) && debt > 0 && debt <= DEBT));
    this.news = []; // odznaki, których stół jeszcze nie ogłosił
  }

  toJSON() { const { store, news, ...data } = this; return data; }

  save() { this.store.set({ ledger: this.toJSON() }); }

  /** Kolejne sekundy przy grze. */
  spend(seconds) {
    this.time += seconds;
    this.#fresh += seconds;
    if (this.#fresh >= MINUTE) this.clockOut();
  }

  /** Dopisuje czas do zapisu. Gdy w drugiej karcie zapisał coś ktoś inny, ustępuje, żeby nie cofnąć mu portfela. */
  clockOut() {
    this.time = Math.round(this.time);
    if (this.#fresh && !this.store.stale) this.save();
    this.#fresh = 0;
  }

  /** Czy nikt tu jeszcze nic nie zapisał. */
  get blank() { return !this.store.get('ledger'); }

  earn(id) {
    if (this.badges[id]) return;
    this.badges[id] = today();
    this.unseen.push(id);
    this.news.push(id);
    this.save();
  }

  /** Ile jest już odznak. */
  get earned() { return Object.keys(this.badges).length; }

  /** Za ile z nich kasyno nie dało jeszcze premii. */
  get unpaid() { return this.earned - this.paid; }

  /** Wpisuje imię do teczki. Pusty tekst znaczy, że gość woli zostać bez imienia. */
  rename(name) { this.name = neat(name); this.save(); }

  /** Dopisuje zakończone rozdanie w postaci z game/seat.js. wealth: ile monet jest teraz w portfelu, watched: czy Bolec patrzył. */
  add({ net, dealer, hands, notes }, wealth = 0, watched = true) {
    const moves = notes.filter(({ move }) => move !== 'insure' && move !== 'decline'), final = moves.at(-1);
    this.since ||= today();
    this.hands++;
    this.net += net;
    if (this.hands % this.every === 0) this.curve.push(this.net);
    if (this.curve.length > POINTS) { this.curve = this.curve.filter((_, i) => i % 2 === 0); this.every *= 2; }
    this[net > 0 ? 'wins' : net < 0 ? 'losses' : 'pushes']++;
    this.best = Math.max(this.best, net);
    if (net) this.run = net > 0 ? this.run + 1 : 0; // remis nie przerywa passy
    this.streak = Math.max(this.streak, this.run);
    if (hands.length === 1 && natural(hands[0].cards)) this.naturals++;
    if (natural(dealer)) this.houses++;
    // po STAND gracz nic już nie zmieni, więc pokazana szansa musi się zgadzać z tym, ile rąk naprawdę weszło
    for (const { hand, move, win } of moves) {
      if (move !== 'stand') continue;
      this.landedDue += win;
      this.landedVar += win * (1 - win);
      if (hands[hand]?.result === 'win') this.landed++;
    }
    // tak samo krupier: za dużo ma wtedy, gdy w ogóle gra, czyli gdy gracz nie przebił
    if ((final?.move === 'stand' || final?.move === 'double') && final.house >= 0 && hands.some(({ result }) => result !== 'bust')) {
      this.brokenDue += final.house;
      this.brokenVar += final.house * (1 - final.house);
      if (total(cards(dealer)).sum > 21) this.broken++;
    }
    for (const { grade, field, move } of notes) {
      const good = grade === 'good';
      this.decisions++;
      if (good) this.right++; else if (grade === 'blunder') this.blunders++;
      this.clean = good ? this.clean + 1 : 0;
      for (const id of ['book', 'flawless']) if (this.clean >= GOALS[id]) this.earn(id);
      if (field >= 0) this.owe(field, good);
      if (move === 'decline') this.refused++;
    }
    const won = hands.filter(({ result }) => result === 'win');
    this.doubled += won.filter(({ doubled }) => doubled).length;
    for (const [id, met] of Object.entries({
      natural: hands[0].result === 'blackjack',
      jack: hands[0].result === 'blackjack' && /J[♠♣]/.test(hands[0].cards),
      pair: hands.length > 1 && won.length === hands.length,
      quad: hands.length >= GOALS.quad,
      five: won.some((hand) => cards(hand.cards).length >= GOALS.five),
      double: this.doubled >= GOALS.double,
      bare: this.refused >= GOALS.bare,
      streak: this.run >= GOALS.streak,
      finger: watched && net < 0 && moves.some(({ loss }) => loss >= DISGRACE),
      miracle: moves.some(({ hand, move, win }) => move !== 'split' && win < GOALS.miracle && hands[hand]?.result === 'win'),
      regular: this.hands >= GOALS.regular,
      thousand: this.hands >= GOALS.thousand,
      comeback: this.fell && wealth >= GOALS.comeback,
      rich: wealth >= GOALS.rich,
    })) if (met) this.earn(id);
    this.save();
  }

  /** Błąd zaznacza pole na ściądze, a dwa dobre ruchy w tej samej sytuacji zdejmują znak. */
  owe(field, good) {
    const debt = Math.min(DEBT, (this.owed[field] || 0) + (good ? -1 : 2));
    if (debt > 0) this.owed[field] = debt; else delete this.owed[field];
  }

  /** Pola, na których najczęściej coś nie wychodzi. */
  get weak() { return Object.entries(this.owed).sort((a, b) => b[1] - a[1]).map(([field]) => Number(field)); }

  /** Kotka pogłaskana. */
  pet() { this.pets++; this.save(); if (this.pets >= GOALS.cat) this.earn('cat'); }

  /** Zdrapka zdrapana. */
  scratch() { this.scratched++; this.save(); if (this.scratched >= GOALS.scratch) this.earn('scratch'); }

  /** Ile razy dziś Bolec ratował już portfel. */
  get fallen() { return this.fallAt === gameDay() ? this.falls : 0; }

  /** Bolec dał zdrapkę ratunkową. Od tej chwili można się odbić od dna. */
  fall() {
    Object.assign(this, { falls: this.fallen + 1, fallAt: gameDay(), fell: true });
    this.save();
  }

  /** Dzisiejsza wizyta: zwraca numer pola na karcie, od zera. Przerwa niczego nie kasuje, a po pełnej karcie zaczyna się nowa. */
  sign() {
    const field = this.visits % GOALS.guest;
    this.visits++;
    this.visit = gameDay();
    this.save();
    if (field === GOALS.guest - 1) this.earn('guest');
    return field;
  }

  /** Teczka przejrzana, żadna odznaka nie jest już nowa. */
  see() { if (this.unseen.length) { this.unseen = []; this.save(); } }

  /** Jak daleko do odznaki: [ile jest, ile trzeba], a gdy nie ma czego liczyć, null. wealth: ile monet jest w portfelu. */
  progress(id, wealth = 0) {
    const have = {
      cat: this.pets, scratch: this.scratched, bare: this.refused, streak: this.run, double: this.doubled, book: this.clean, flawless: this.clean,
      guest: this.visits, regular: this.hands, thousand: this.hands, rich: wealth, comeback: this.fell ? wealth : undefined,
    }[id];
    return have === undefined ? null : [Math.min(have, GOALS[id]), GOALS[id]];
  }

  get accuracy() { return this.decisions ? this.right / this.decisions : 1; }

  get grade() { return rate(this, 30); }

  /** Czy kasyno oszukuje: [co, ile było, ile powinno być, typowa różnica]. */
  get fair() {
    const { hands, naturals, houses } = this, due = hands * NATURAL, spread = Math.sqrt(due * (1 - NATURAL));
    return [['mine', naturals, due, spread], ['house', houses, due, spread], ...['broken', 'landed'].map((name) => [name, this[name], this[`${name}Due`], Math.sqrt(this[`${name}Var`])])];
  }

  /** Czy któraś liczba odstaje bardziej, niż zwykle potrafi przypadek. */
  get odd() { return this.fair.some(([, was, due, spread]) => Math.abs(was - due) > ODD * spread + 0.5); }
}
