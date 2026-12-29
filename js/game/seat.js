/*
 * Miejsce przy stole: portfel, stawka, trwające rozdanie, ocena ruchów i historia. Bez grafiki, więc testy
 * grają całe rozdania bez przeglądarki. Każda zmiana od razu trafia do zapisu, także ręka przerwana w połowie.
 */
import { freshDeck, spell } from './deck.js';
import { Ledger, today } from './ledger.js';
import { insuranceOdds } from './odds.js';
import { RULES, Round } from './round.js';
import { Session } from './session.js';
import { BLUNDER, CLOSE, advise, judge, locate } from './strategy.js';
import { ticket } from './ticket.js';
import { RESERVE, Wardrobe } from './wardrobe.js';

/** Co tyle rozdań dostaje się zdrapkę. */
export const TICKET_EVERY = 21;
/** Karta stałego gościa: ile monet jest wart każdy kolejny dzień. Z ostatnim polem przychodzi też zdrapka. */
export const PRIZES = [100, 150, 200, 250, 300, 400, 777];
/** Po takiej przerwie (w ms) siada się do stołu na nowo, więc podsumowanie dotyczy jednego posiedzenia, a nie całego tygodnia. */
export const BREAK = 6 * 3600e3;

export class Seat {
  constructor(store, { now, ledger = new Ledger(store) } = {}) {
    this.store = store;
    this.ledger = ledger;
    this.wardrobe = new Wardrobe(store);
    this.load(now);
  }

  /** Bierze z zapisu to, co w nim jest. */
  load(now = Date.now()) {
    const { store, ledger } = this;
    const whole = (name, fallback) => { const value = Math.floor(store.get(name)); return value >= 0 && value <= Number.MAX_SAFE_INTEGER ? value : fallback; };
    this.balance = whole('balance', RULES.start);
    this.bet = Math.max(RULES.min, Math.min(RULES.max, Math.floor(whole('bet', 50) / 10) * 10));
    this.played = whole('played', 0);
    this.tickets = whole('tickets', 0);
    this.notes = [store.get('notes')].flat().filter((note) => note?.grade);
    this.round = Round.from(store.get('round'));
    this.session = new Session(!this.round && now - whole('last', now) > BREAK ? null : store.get('session'));
    this.view = null;
    ledger.load();
    this.wardrobe.load();
    // kto grał, zanim pojawiły się teczki, nie zaczyna od pustej
    if (ledger.blank) for (const record of this.session.hands) ledger.add(record);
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
  get broke() { return !this.playing && this.balance < RULES.min; }

  get limit() { return Math.min(RULES.max, Math.floor(this.balance / 10) * 10); }

  raise(value) {
    const next = Math.min(this.limit, this.bet + value), changed = next !== this.bet;
    this.bet = next;
    this.save();
    return changed;
  }

  clearBet() { this.bet = RULES.min; this.save(); }

  deal(deck = freshDeck()) {
    if (this.playing || this.broke) throw new Error('Nie można teraz rozdać');
    this.bet = Math.max(RULES.min, Math.min(this.bet, this.limit));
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
      this.balance += round.pay;
      this.played++;
      if (this.played % TICKET_EVERY === 0) this.tickets++;
      const record = {
        bet: round.bet, net: round.net, stake: round.stake, insurance: round.insurance, dealer: spell(round.dealer), notes: this.notes,
        hands: round.hands.map(({ cards, bet, result, doubled }) => ({ cards: spell(cards), bet, result, doubled })),
      };
      this.session.add(record);
      this.ledger.add(record, this.wealth);
      if (this.balance >= RULES.min) this.bet = Math.min(this.bet, this.limit);
    }
    this.save();
    return events;
  }

  /** Najgorszy ruch zakończonego rozdania: good, slip albo blunder. */
  get worst() { return ['blunder', 'slip'].find((grade) => this.notes.some((note) => note.grade === grade)) || 'good'; }

  /** Czy należy się dzisiejsza pieczątka. Ktoś, kto siada tu pierwszy raz w życiu, najpierw niech zagra. */
  get due() { return this.played > 0 && !this.playing && this.ledger.visit !== today(); }

  /** Podbija kartę stałego gościa i daje monety. Zwraca numer pola, od zera. */
  sign() {
    const field = this.ledger.sign();
    if (field === PRIZES.length - 1) this.tickets++;
    this.gift(PRIZES[field]);
    return field;
  }

  /** Monety spoza gry, np. ze zdrapki. Nie liczą się do wyniku sesji. */
  gift(amount) { this.balance += amount; this.bet = Math.max(RULES.min, Math.min(this.bet, this.limit)); this.save(); }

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
    return true;
  }

  /** Zdrapka z zapasu ('bonus') albo ratunkowa ('rescue'). Zapisana od razu, więc po wyjściu i powrocie to dalej ta sama. */
  scratch(kind) {
    const saved = this.store.get('scratch');
    if (saved?.kind === kind && saved.fields?.length === 3 && saved.total > 0) return saved;
    const fresh = ticket(kind, this.ledger.fallen);
    this.store.set({ scratch: fresh });
    return fresh;
  }

  /** Odbiera zdrapkę. */
  claim(kind, amount) {
    if (kind === 'bonus') this.tickets = Math.max(0, this.tickets - 1);
    else this.ledger.fall();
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
}
