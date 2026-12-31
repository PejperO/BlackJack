/*
 * Skróty do testów, tylko na localhoście. W konsoli:
 *   dev.next('A♠ 10♥ K♦ 7♣')  następne rozdanie z tych kart: gracz, krupier, gracz, krupier zakryta, dobierane
 *   dev.go('table', { school: true }), dev.set({ balance: 5 }), dev.reset()
 *   dev.skit('mouse')         mała scenka przy stole od razu: coin, moth, hat albo mouse
 *   dev.offline(true) włącza pracę bez internetu, a dev.offline(false) ją sprząta
 * To samo z adresu: ?go=school&deck=A♠,10♥,K♦,7♣&balance=1000&bet=50&lang=en&name=Ola, a ?date=2026-12-31T23:50 przestawia zegar gry
 */
import { stackedDeck } from './game/deck.js';
import { setLanguage } from './i18n/index.js';

export function dev({ game, scenes, screen, ui, show, now }) {
  const queue = [], api = {
    game, scenes, screen, ui, show, now, queue,
    next(...hands) { queue.push(...hands); return queue.length; },
    go(name, options) { game.change = null; show(name, options); },
    set({ balance, bet, played, tickets, name }) {
      const { seat } = game;
      if (balance !== undefined) seat.balance = balance;
      if (bet !== undefined) seat.bet = bet;
      if (played !== undefined) seat.played = played;
      if (tickets !== undefined) seat.tickets = tickets;
      if (name !== undefined) seat.ledger.rename(name);
      seat.save();
      return seat.balance;
    },
    skit(name) { scenes[now()].skits.play(name); },
    reset() { for (const key of ['blackjack-save', 'blackjack-said', 'blackjack-prefs']) localStorage.removeItem(key); location.reload(); },
    async offline(on) {
      if (on) { await navigator.serviceWorker.register('sw.js'); return (await navigator.serviceWorker.ready).active.state; }
      for (const worker of await navigator.serviceWorker.getRegistrations()) await worker.unregister();
      return caches.delete('blackjack');
    },
  };
  game.rig = () => { const hand = queue.shift(); return hand ? stackedDeck(hand) : undefined; };
  window.dev = api;
  const query = new URLSearchParams(location.search);
  if (query.has('date')) {
    const Real = Date, late = Real.now() - new Real(query.get('date').includes('T') ? query.get('date') : `${query.get('date')}T21:00`);
    globalThis.Date = class extends Real { constructor(...args) { super(...(args.length ? args : [Real.now() - late])); } static now() { return Real.now() - late; } };
  }
  if (query.has('lang')) setLanguage(query.get('lang'));
  if (query.has('deck')) for (const hand of query.getAll('deck')) api.next(hand.replaceAll(',', ' '));
  const number = (key) => (query.has(key) ? Number(query.get(key)) : undefined);
  api.set({ balance: number('balance'), bet: number('bet'), played: number('played'), tickets: number('tickets'), name: query.get('name') ?? undefined });
  const go = query.get('go');
  if (go) api.go(...{ wild: ['table', {}], school: ['table', { school: true }] }[go] || [go, {}]);
}
