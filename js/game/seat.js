/*
 * Miejsce przy stole: portfel, stawka, trwające rozdanie, ocena ruchów i historia. Bez grafiki, więc testy
 * grają całe rozdania bez przeglądarki. Każda zmiana od razu trafia do zapisu, także ręka przerwana w połowie.
 */
import { freshDeck, spell } from './deck.js';
import { GOALS, Ledger, gameDay } from './ledger.js';
import { insuranceOdds } from './odds.js';
import { RULES, Round } from './round.js';
import { Session } from './session.js';
import { BLUNDER, CLOSE, advise, judge, locate } from './strategy.js';
import { ticket } from './ticket.js';
import { RESERVE, Wardrobe } from './wardrobe.js';

/** Co tyle rozdań dostaje się zdrapkę. */
export const TICKET_EVERY = 21;
/** Premia za odznakę, wypłacana raz. */
export const PREMIUM = 500;
/** Karta stałego gościa: ile monet jest wart każdy kolejny dzień. Z ostatnim polem przychodzi też zdrapka. */
export const PRIZES = [300, 400, 500, 600, 800, 1000, 1777];
/** Po takiej przerwie (w ms) siada się do stołu na nowo, więc podsumowanie dotyczy jednego posiedzenia, a nie całego tygodnia. */
export const BREAK = 6 * 3600e3;

/** Liczba monet z zapisu albo fallback, gdy leży tam coś, czego nie da się wydać. */
export const whole = (value, fallback) => { const n = Math.floor(value); return n >= 0 && n <= Number.MAX_SAFE_INTEGER ? n : fallback; };

export class Seat {
  constructor(store, { now, ledger = new Ledger(store) } = {}) {
    this.store = store;
    this.ledger = ledger;
    this.wardrobe = new Wardrobe(store);
    this.load(now);
  }

  /** Najniższa i najwyższa stawka przy tym stole. */
  get min() { return RULES.min; }
  get max() { return RULES.max; }

  /** Bierze z zapisu to, co w nim jest. */
  load(now = Date.now()) {
    const { store, ledger } = this;
    this.balance = whole(store.get('balance'), RULES.start);
    this.bet = Math.max(this.min, Math.min(this.max, Math.floor(whole(store.get('bet'), 50) / 10) * 10));
    this.played = whole(store.get('played'), 0);
    this.tickets = whole(store.get('tickets'), 0);
    this.notes = [store.get('notes')].flat().filter((note) => note?.grade);
    this.round = Round.from(store.get('round'));
    this.session = new Session(!this.round && now - whole(store.get('last'), now) > BREAK ? null : store.get('session'));
    this.view = null;
    this.fit();
    ledger.load();
    this.wardrobe.load();
    // kto grał, zanim pojawiły się teczki, nie zaczyna od pustej
    if (ledger.blank) for (const record of this.session.hands) ledger.add(record);
    this.shopped();
  }

  /** Czyta zapis jeszcze raz, bo mogła go zmienić druga karta z grą. */
  reload() { this.store.read(); this.load(); }

  save() {
    const { balance, bet, played, tickets, notes, round, session } = this;
    this.store.set({ balance, bet, played, tickets, notes, round: this.playing ? round : null, session, last: Date.now() });
  }

  /** Czy ręka jest w toku. */
  get playing() { return Boolean(this.round) && this.round.phase !== 'done'; }

  /** Czy od ostatniej ręki minęło tyle czasu, że to już nowe posiedzenie. */
  get rested() { return !this.playing && this.session.count > 0 && Date.now() - this.store.get('last', Date.now()) > BREAK; }

  /** Majątek, który liczy się do odznak. */
  get wealth() { return this.balance; }

  /** Nie ma nawet na najniższą stawkę. */
  get broke() { return !this.playing && this.balance < this.min; }

  get limit() { return Math.min(this.max, Math.floor(this.balance / 10) * 10); }

  /** Stawka na miarę portfela, ale nie niższa niż najniższa. W trakcie ręki czeka, bo część monet leży na stole. */
  fit() { if (!this.playing) this.bet = Math.max(this.min, Math.min(this.bet, this.limit)); }

  raise(value) {
    const next = Math.min(this.limit, this.bet + value), changed = next !== this.bet;
    this.bet = next;
    this.save();
    return changed;
  }

  clearBet() { this.bet = this.min; this.save(); }

  deal(deck = freshDeck()) {
    if (this.playing || this.broke) throw new Error('Nie można teraz rozdać');
    this.fit();
    this.balance -= this.bet;
    this.round = new Round({ bet: this.bet, deck });
    this.notes = [];
    const events = this.round.start();
    // bez monet na ubezpieczenie kasyno nawet nie pyta
    if (this.round.phase === 'insurance' && this.balance < this.bet / 2) events.push(...this.round.insure(false));
    return this.after(events);
  }

  insure(yes) {
    const { round } = this, { win, ev } = insuranceOdds(round.hands[0].cards), loss = yes ? Math.max(0, -ev) : 0;
    this.notes.push({
      hand: 0, cards: spell(round.hands[0].cards), move: yes ? 'insure' : 'decline', best: 'decline',
      loss: loss < CLOSE ? 0 : loss, grade: yes ? (loss < BLUNDER ? 'slip' : 'blunder') : 'good', win: yes ? win : 1 - win,
    });
    if (yes) this.balance -= round.bet / 2;
    return this.after(round.insure(yes));
  }

  options() { return this.round ? this.round.options(this.balance) : {}; }

  /** Szanse i rada dla bieżącej decyzji. Liczone raz na decyzję. */
  get advice() {
    const { round } = this;
    if (!round || round.phase !== 'play') return null;
    this.view ||= advise({
      cards: round.hand.cards, dealer: round.up, can: this.options(),
      others: round.hands.flatMap((hand, i) => (i === round.active ? [] : hand.cards)),
      splits: RULES.hands - round.hands.length,
    });
    return this.view;
  }

  act(move) {
    if (!this.options()[move]) throw new Error(`Ruch niedozwolony: ${move}`);
    const { round, advice } = this, { cards, bet } = round.hand, { loss, grade } = judge(advice, move), { row, column } = locate(cards, round.up, this.options());
    this.notes.push({
      hand: round.active, cards: spell(cards), move, best: advice.best, loss, grade, win: advice.moves[move].win, top: advice.moves[advice.best].win,
      house: advice.dealerBust, field: row * 10 + column,
    });
    if (move === 'double' || move === 'split') this.balance -= bet;
    return this.after(round.act(move));
  }

  after(events) {
    this.view = null;
    const { round } = this;
    if (round.phase === 'done') {
      this.balance = Math.min(this.balance + round.pay, Number.MAX_SAFE_INTEGER);
      this.tick();
      const record = {
        bet: round.bet, net: round.net, stake: round.stake, insurance: round.insurance, dealer: spell(round.dealer), notes: this.notes,
        hands: round.hands.map(({ cards, bet, result, doubled }) => ({ cards: spell(cards), bet, result, doubled })),
      };
      this.session.add(record);
      this.ledger.add(record, this.wealth, this.watched);
      if (this.watched && this.session.count >= GOALS.top && this.session.grade === 'S') this.ledger.earn('top');
      if (this.balance >= this.min) this.bet = Math.min(this.bet, this.limit);
    }
    this.save();
    return events;
  }

  /** Skończone rozdanie przybliża do zdrapki. */
  tick() {
    this.played++;
    if (this.played % TICKET_EVERY === 0) this.tickets++;
  }

  /** Czy Bolec widzi, co się tu wyprawia. */
  get watched() { return true; }

  /** Najgorszy ruch zakończonego rozdania: good, slip albo blunder. */
  get worst() { return ['blunder', 'slip'].find((grade) => this.notes.some((note) => note.grade === grade)) || 'good'; }

  /** Czy należy się dzisiejsza pieczątka. Ktoś, kto siada tu pierwszy raz w życiu, najpierw niech zagra. */
  get due() { return this.played > 0 && !this.playing && this.ledger.visit !== gameDay(); }

  /** Podbija kartę stałego gościa i daje monety. Zwraca numer pola, od zera. */
  sign() {
    const field = this.ledger.sign();
    if (field === PRIZES.length - 1) this.tickets++;
    this.gift(PRIZES[field]);
    return field;
  }

  /** Monety spoza gry, np. ze zdrapki. Nie liczą się do wyniku sesji. */
  gift(amount) { this.balance += amount; this.fit(); this.save(); }

  /** Wypłaca premię za tyle odznak, za które kasyno jeszcze nie zapłaciło. Zwraca, ile to monet. */
  premium(count = this.ledger.unpaid) {
    this.ledger.paid += count;
    this.ledger.save();
    this.gift(count * PREMIUM);
    return count * PREMIUM;
  }

  /** Czy stać gracza na rzecz za tyle i zostanie jeszcze na grę. */
  affords(price) { return this.balance - price >= RESERVE; }

  /** Czy w sklepiku jest coś na kieszeń gracza, czego jeszcze nie ma. */
  get tempted() { return this.played > 0 && this.wardrobe.wanted.some((price) => this.affords(price)); }

  /** Kupuje i od razu zakłada rzecz ze sklepiku. To nie przegrana, więc nie liczy się do wyniku. */
  buy(slot, id) {
    const { wardrobe } = this, price = wardrobe.price(slot, id);
    if (wardrobe.has(slot, id) || !this.affords(price)) return false;
    wardrobe.add(slot, id);
    this.gift(-price);
    this.shopped();
    return true;
  }

  /** Odznaki za zakupy. Należą się też za te sprzed czasu, gdy się pojawiły. */
  shopped() {
    const { ledger, wardrobe } = this;
    if (wardrobe.owned.size) ledger.earn('buyer');
    if (!wardrobe.wanted.length) ledger.earn('collector');
  }

  /** Zdrapka z zapasu ('bonus') albo ratunkowa ('rescue'). Zapisana od razu, więc po wyjściu i powrocie to dalej ta sama. */
  scratch(kind) {
    const saved = this.store.get('scratch');
    if (saved?.kind === kind && saved.fields?.length === 3 && saved.total > 0) return saved;
    const { fallen, earned } = this.ledger, fresh = ticket(kind, { fallen, badges: earned });
    this.store.set({ scratch: fresh });
    return fresh;
  }

  /** Odbiera zdrapkę. */
  claim(kind, amount) {
    if (kind === 'bonus') this.tickets = Math.max(0, this.tickets - 1);
    else this.ledger.fall();
    this.ledger.scratch();
    this.store.set({ scratch: null });
    this.gift(amount);
  }

  newSession() { this.session = new Session(); this.save(); }

  /** Zapomina wszystko oprócz języka, jakby nikt tu jeszcze nie grał. */
  forget() {
    const { store } = this, lang = store.get('lang');
    store.data = {};
    store.set({ lang });
    this.load();
  }

  /* ---------- zapis w pliku ---------- */

  /** Cała gra do zapisania w pliku. Znak losuje się raz i mówi potem, że dwa zapisy to ta sama gra na dwóch urządzeniach. */
  pack() {
    const { store, ledger } = this;
    ledger.clockOut();
    if (typeof store.get('mark') !== 'string') store.set({ mark: Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => n.toString(16).padStart(2, '0')).join('') });
    return { ...store.data };
  }

  /**
   * Co zrobić z zapisem z pliku: good, same (dokładnie to, co tu), older (ta sama gra sprzed kilku rozdań, więc wczytanie cofnęłoby
   * przegraną) albo broken. O tym, który jest nowszy, decyduje liczba rozdań przy obu stołach, a przy tej samej czas gry.
   */
  weigh(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data) || typeof data.mark !== 'string') return 'broken';
    const { store, ledger, balance } = this, hands = whole(data.ledger?.hands, 0);
    if (data.mark !== store.get('mark') || hands > ledger.hands) return 'good';
    if (hands < ledger.hands) return 'older';
    return whole(data.balance, 0) === balance ? 'same' : whole(data.ledger?.time, 0) > ledger.time ? 'good' : 'older';
  }

  /** Bierze grę z pliku zamiast tej, która jest. Język zostaje, bo należy do urządzenia. */
  unpack(data) {
    const { store } = this, lang = store.get('lang');
    store.data = {};
    store.set({ ...data, lang });
    this.load();
  }
}
