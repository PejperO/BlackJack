/* Sesja przy stole: historia rąk, ocena gry i rachunek, ile było w tym umiejętności, a ile szczęścia. */

/** Średni wynik bezbłędnej gry według naszych zasad, w stawkach na rozdanie. Na minusie, bo przewagę ma stół. */
export const EDGE = -0.004;
const KEEP = 120; // tyle ostatnich rąk da się przejrzeć

const EMPTY = { count: 0, decisions: 0, right: 0, slips: 0, blunders: 0, cost: 0, wagered: 0, net: 0, streak: 0, best: 0, wins: 0, losses: 0, pushes: 0, naturals: 0 };

/** Ocena od S do E. Liczy się trafność, a grube błędy bolą podwójnie. least: od ilu decyzji jest co oceniać. */
export function rate({ decisions, right, blunders }, least) {
  if (decisions < least) return null;
  const points = (right - blunders * 0.5) / decisions;
  return points >= 0.97 ? 'S' : points >= 0.9 ? 'A' : points >= 0.8 ? 'B' : points >= 0.67 ? 'C' : points >= 0.5 ? 'D' : 'E';
}

/** Czy rozdanie z zapisu ma wszystko, czego potrzebuje podsumowanie. */
const whole = (record) => Array.isArray(record?.hands) && record.hands.length > 0 && record.hands.every((hand) => typeof hand?.cards === 'string') && typeof record.dealer === 'string' && Array.isArray(record.notes);

export class Session {
  /** saved: poprzednia sesja z zapisu. Bierzemy z niej tylko to, co ma sens. */
  constructor(saved) {
    Object.assign(this, EMPTY, { hands: [], curve: [0] });
    for (const name of Object.keys(EMPTY)) if (Number.isFinite(saved?.[name])) this[name] = saved[name];
    if (Array.isArray(saved?.hands)) this.hands = saved.hands.filter(whole);
    if (Array.isArray(saved?.curve) && saved.curve.length && saved.curve.every(Number.isFinite)) this.curve = [...saved.curve];
  }

  /** Dopisuje zakończone rozdanie: { bet, net, hands, dealer, notes }. */
  add(record) {
    this.count++;
    this.net += record.net;
    this.wagered += record.bet;
    this.best = Math.max(this.best, record.net);
    if (record.net > 0) { this.wins++; this.streak = Math.max(0, this.streak) + 1; }
    else if (record.net < 0) { this.losses++; this.streak = Math.min(0, this.streak) - 1; }
    else this.pushes++;
    if (record.hands[0].result === 'blackjack') this.naturals++;
    for (const note of record.notes) {
      this.decisions++;
      this.cost += note.loss * record.bet;
      if (note.grade === 'good') this.right++;
      else if (note.grade === 'slip') this.slips++;
      else this.blunders++;
    }
    this.hands.push(record);
    if (this.hands.length > KEEP) this.hands.shift();
    this.curve.push(this.net);
    if (this.curve.length > 400) this.curve = this.curve.filter((_, i) => i % 2 === 0 || i === this.curve.length - 1);
  }

  get accuracy() { return this.decisions ? this.right / this.decisions : 1; }

  /** Ile średnio wyszłoby z taką grą. Reszta wyniku to szczęście albo pech. */
  get expected() { return this.wagered * EDGE - this.cost; }

  get luck() { return this.net - this.expected; }

  get grade() { return rate(this, this.least || 5); }

  get mistakes() { return this.hands.filter((record) => record.notes.some((note) => note.grade !== 'good')); }
}
