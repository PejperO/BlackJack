/*
 * Ekonomia gry: co stół zabiera różnym graczom, co oddają zdrapki i karta gościa i po ilu dniach stać kogo na sklepik.
 * Ręce idą według prawdziwych zasad, a nagrody i ceny są brane z gry, więc po każdej ich zmianie wystarczy uruchomić to od nowa.
 *   node tools/economy.mjs
 */
import { random } from '../js/art/room.js';
import { freshDeck, total, worth } from '../js/game/deck.js';
import { RULES, Round } from '../js/game/round.js';
import { PRIZES, TICKET_EVERY } from '../js/game/seat.js';
import { chart } from '../js/game/strategy.js';
import { HELP, ticket } from '../js/game/ticket.js';
import { SHELVES } from '../js/game/wardrobe.js';

const luck = random(21), dice = (n) => Math.floor(luck() * n);
const HANDS = 1000000, PEOPLE = 2000;

const PLAYERS = {
  'z tabeli': ({ cards }, up, can) => chart(cards, up, can),
  // zna podstawy: rozdziela asy i ósemki, podwaja 10 i 11, a do 15 i 16 często boi się dobrać
  'z głową': ({ cards }, up, can) => {
    const { sum, soft } = total(cards), house = worth(up) === 1 ? 11 : worth(up);
    if (can.split && [1, 8].includes(worth(cards[0]))) return 'split';
    if (can.double && !soft && (sum === 10 || sum === 11) && house < 10) return 'double';
    if (soft) return sum > 17 ? 'stand' : 'hit';
    if (sum < 12) return 'hit';
    return sum > 16 || house < 7 || (sum > 14 && luck() < 0.6) ? 'stand' : 'hit';
  },
  'na czuja': ({ cards }) => (total(cards).sum > 14 ? 'stand' : 'hit'),
};

/** Na rozdanie schodzi najwyżej kilkanaście kart, więc tasuje się sam wierzch: szanse są te same, a liczy się kilka razy szybciej. */
const shoe = freshDeck(dice), TOP = 60;
function topCards() {
  for (let i = shoe.length - 1; i >= shoe.length - TOP; i--) { const j = dice(i + 1); [shoe[i], shoe[j]] = [shoe[j], shoe[i]]; }
  return shoe.slice(-TOP);
}

/** Wyniki wielu rąk w stawkach. poor: gdy w portfelu nie ma już na double ani split. */
function deal(play, poor) {
  return Float32Array.from({ length: HANDS }, () => {
    const round = new Round({ bet: 2, deck: topCards() });
    round.start();
    if (round.phase === 'insurance') round.insure(false);
    while (round.phase === 'play') round.act(play(round.hand, round.up, round.options(poor ? 0 : Infinity)));
    return round.net / 2;
  });
}
const POOLS = Object.fromEntries(Object.entries(PLAYERS).map(([name, play]) => [name, [deal(play, false), deal(play, true)]]));

const average = (list) => list.reduce((sum, value) => sum + value, 0) / list.length;
const middle = (list) => list.sort((a, b) => a - b)[Math.floor(list.length / 2)];
const row = (...cells) => console.log(cells.map((cell, i) => (i ? String(cell).padStart(16) : String(cell).padEnd(28))).join(''));
const prize = () => ticket('bonus', 0, dice).total;

/** Jeden gracz: portfel, zdrapki drapane od razu i coraz mniejsza ratunkowa, gdy skończą się monety. */
class Guest {
  constructor(name, bet) { Object.assign(this, { pools: POOLS[name], bet, balance: RULES.start, played: 0, visits: 0, falls: 0, broke: false }); }

  day() {
    const field = this.visits++ % PRIZES.length;
    this.falls = 0;
    this.balance += PRIZES[field] + (field === PRIZES.length - 1 ? prize() : 0);
  }

  hand() {
    if (this.balance < RULES.min) { this.broke = true; this.balance += HELP[Math.min(this.falls++, HELP.length - 1)]; }
    const bet = Math.floor(Math.max(RULES.min, Math.min(this.bet(this.balance), RULES.max, this.balance)) / 10) * 10, pool = this.pools[this.balance < bet * 2 ? 1 : 0];
    this.balance += Math.round(pool[dice(HANDS)] * bet);
    if (++this.played % TICKET_EVERY === 0) this.balance += prize();
  }
}

const gift = average(Array.from({ length: 200000 }, prize));
console.log(`Zdrapka za ${TICKET_EVERY} rozdań: średnio ${Math.round(gift)}. Karta gościa: ${PRIZES.join(', ')}, razem ${PRIZES.reduce((sum, value) => sum + value)} i zdrapka.\n`);

console.log(`Co przez ${TICKET_EVERY} rozdań dzieje się z portfelem (średnia, a po ± zwykłe wahania):`);
row('', 'na rękę', 'po 100', 'po 500', '500 + zdrapka');
for (const [name, [pool]] of Object.entries(POOLS)) {
  const mean = average(pool), spread = Math.sqrt(average(pool.map((value) => (value - mean) ** 2)) * TICKET_EVERY), gain = (bet) => Math.round(mean * bet * TICKET_EVERY);
  row(name, `${(mean * 100).toFixed(1)}%`, `${gain(100)} ±${Math.round(spread * 100)}`, `${gain(500)} ±${Math.round(spread * 500)}`, Math.round(gain(500) + gift));
}

console.log(`\nJedno posiedzenie od ${RULES.start} monet: ilu graczy choć raz zostaje z niczym i ile ma na koniec ten środkowy:`);
row('', '100 rąk', '200 rąk', '400 rąk');
for (const name of ['z głową', 'na czuja']) {
  for (const [style, bet] of [['po 100', () => 100], ['po 200', () => 200], ['po 500', () => 500], ['ćwierć portfela', (balance) => balance / 4]]) {
    row(`${name}, ${style}`, ...[100, 200, 400].map((hands) => {
      const guests = Array.from({ length: PEOPLE }, () => { const guest = new Guest(name, bet); guest.day(); for (let i = 0; i < hands; i++) guest.hand(); return guest; });
      return `${Math.round(average(guests.map(({ broke }) => Number(broke))) * 100)}% / ${middle(guests.map(({ balance }) => balance))}`;
    }));
  }
}

const prices = Object.values(SHELVES).flatMap((shelf) => Object.values(shelf)).filter(Boolean).sort((a, b) => a - b), marks = [1, 4, 8, 12, prices.length], DAYS = 120;
console.log(`\nSklepik za ${prices.reduce((sum, price) => sum + price)} monet: po ilu dniach stać na tyle rzeczy, gdy ${RULES.start} monet zawsze zostaje na grę:`);
row('', ...marks);
for (const hands of [42, 126]) {
  for (const name of ['z głową', 'na czuja']) {
    const when = marks.map(() => []);
    for (let i = 0; i < PEOPLE / 5; i++) {
      const guest = new Guest(name, () => 100), days = marks.map(() => DAYS);
      for (let day = 1, bought = 0; day <= DAYS && bought < prices.length; day++) {
        guest.day();
        for (let n = 0; n < hands; n++) guest.hand();
        while (bought < prices.length && guest.balance - prices[bought] >= RULES.start) { guest.balance -= prices[bought++]; if (marks.includes(bought)) days[marks.indexOf(bought)] = day; }
      }
      days.forEach((day, n) => when[n].push(day));
    }
    row(`${name}, ${hands} rąk dziennie`, ...when.map((list) => middle(list)));
  }
}
