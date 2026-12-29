/*
 * Miejsce przy stole: portfel, stawka, trwające rozdanie, ocena ruchów i historia. Bez grafiki, więc testy
 * grają całe rozdania bez przeglądarki. Każda zmiana od razu trafia do zapisu, także ręka przerwana w połowie.
 */
import { freshDeck, spell } from './deck.js';
import { insuranceOdds } from './odds.js';
import { RULES, Round } from './round.js';
import { Session } from './session.js';
import { BLUNDER, CLOSE, advise, judge } from './strategy.js';

/** Co tyle rozdań dostaje się zdrapkę. */
export const TICKET_EVERY = 21;

export class Seat {
  constructor(store) {
    this.store = store;
    const number = (name, fallback) => { const value = store.get(name); return value >= 0 && Number.isFinite(value) ? value : fallback; };
    this.balance = number('balance', RULES.start);
    this.bet = number('bet', 50);
    this.played = number('played', 0);
    this.tickets = number('tickets', 0);
    this.notes = store.get('notes', []);
    this.round = Round.from(store.get('round'));
    this.session = new Session(store.get('session'));
    this.view = null;
  }

  save() {
    const { balance, bet, played, tickets, notes, round, session } = this;
    this.store.set({ balance, bet, played, tickets, notes, round: this.playing ? round : null, session });
  }

  /** Czy ręka jest w toku. */
  get playing() { return Boolean(this.round) && this.round.phase !== 'done'; }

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
    const { round, advice } = this, { cards, bet } = round.hand, { loss, grade } = judge(advice, move);
    this.notes.push({ hand: round.active, cards: spell(cards), move, best: advice.best, loss, grade, win: advice.moves[move].win, top: advice.moves[advice.best].win });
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
      this.session.add({
        bet: round.bet, net: round.net, stake: round.stake, insurance: round.insurance, dealer: spell(round.dealer), notes: this.notes,
        hands: round.hands.map(({ cards, bet, result, doubled }) => ({ cards: spell(cards), bet, result, doubled })),
      });
      if (this.balance >= RULES.min) this.bet = Math.min(this.bet, this.limit);
    }
    this.save();
    return events;
  }

  /** Najgorszy ruch zakończonego rozdania: good, slip albo blunder. */
  get worst() { return ['blunder', 'slip'].find((grade) => this.notes.some((note) => note.grade === grade)) || 'good'; }

  /** Monety spoza gry, np. ze zdrapki. Nie liczą się do wyniku sesji. */
  gift(amount) { this.balance += amount; this.bet = Math.max(RULES.min, Math.min(this.bet, this.limit)); this.save(); }

  /** Odbiera zdrapkę: z zapasu ('bonus') albo ratunkową ('rescue'). */
  claim(kind, amount) {
    if (kind === 'bonus') this.tickets = Math.max(0, this.tickets - 1);
    this.gift(amount);
  }

  newSession() { this.session = new Session(); this.save(); }
}
