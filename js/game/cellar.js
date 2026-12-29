/*
 * Miejsce przy drugim stole. Portfel i teczka są te same co na górze, ale stawka, przerwana ręka i passa mają tu
 * własne życie: licznik zdrapek nie rusza, a posiedzenie z góry niczego nie zauważa.
 */
import { Round, RULES } from './round.js';
import { Seat, whole } from './seat.js';
import { Session } from './session.js';

/** Najniższa stawka. */
export const FEE = 1000;

export class CellarSeat extends Seat {
  get min() { return FEE; }
  get max() { return Infinity; }

  load() {
    const { store } = this, { bet, notes, round } = store.get('cellar') || {};
    this.balance = whole(store.get('balance'), RULES.start);
    this.bet = Math.max(this.min, Math.floor(whole(bet, this.min) / 10) * 10);
    this.notes = [notes].flat().filter((note) => note?.grade);
    this.round = Round.from(round);
    this.session = new Session();
    this.played = this.tickets = 0;
    this.view = null;
    this.fit();
  }

  save() {
    const { balance, bet, notes, round } = this;
    this.store.set({ balance, cellar: { bet, notes, round: this.playing ? round : null } });
  }

  tick() {}

  get due() { return false; }

  get watched() { return false; }
}

/** Czy wpuszczą: jest za co usiąść albo czeka przerwana ręka. */
export const admits = ({ balance, store }) => balance >= FEE || Boolean(Round.from(store.get('cellar')?.round));
