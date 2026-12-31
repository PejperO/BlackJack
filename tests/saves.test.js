/* Zapis gry: uszkodzony, stary, z drugiej karty, z pliku. Cokolwiek w nim leży, da się usiąść do stołu i zagrać. */
import assert from 'node:assert/strict';
import { createHash, createHmac } from 'node:crypto';
import { test } from 'node:test';
import { small7 } from '../js/art/font.js';
import { Store, memory } from '../js/core/store.js';
import { hmac, seal, sha256, unseal } from '../js/core/vault.js';
import { lasted } from '../js/game/coach.js';
import { stackedDeck } from '../js/game/deck.js';
import { Ledger } from '../js/game/ledger.js';
import { RULES } from '../js/game/round.js';
import { BREAK, Seat } from '../js/game/seat.js';
import { Folder } from '../js/scenes/folder.js';
import { Menu } from '../js/scenes/menu.js';
import { Summary } from '../js/scenes/summary.js';
import { Table } from '../js/scenes/table.js';
import { DEVICES, WIDE } from './devices.js';
import { Stage, play, sit } from './stage.js';

const KEY = 'blackjack-save';
const kept = (data) => { const storage = memory(); storage.setItem(KEY, typeof data === 'string' ? data : JSON.stringify(data)); return storage; };
const hand = { cards: 'A♠ K♠', bet: 50, result: 'win', doubled: false };
const round = { phase: 'play', bet: 50, dealer: [{ rank: '9', suit: 'heart' }, { rank: '7', suit: 'club' }], deck: [{ rank: '2', suit: 'spade' }], hands: [{ cards: [{ rank: '10', suit: 'spade' }, { rank: '6', suit: 'heart' }], bet: 50 }], active: 0 };

const DAMAGED = [
  '5', '"abc"', '[]', 'null', '{"balance":10', '',
  { balance: 'abc' }, { balance: '500' }, { balance: -50 }, { balance: 100.5 }, { balance: 1e21 }, { balance: null }, { balance: 5 },
  { bet: 55 }, { bet: 0 }, { bet: 9999 }, { bet: -5 }, { bet: 12.5 }, { bet: 'x' }, { tickets: 0.5 }, { played: 2.5 }, { played: 'x' }, { notes: 5 }, { notes: [null, 7] }, { last: 'x' },
  { session: 'x' }, { session: [1, 2] }, { session: { hands: null } }, { session: { count: 1, hands: [{}] } }, { session: { count: 2, curve: null } }, { session: { count: 'x', net: 'y' } }, { session: { count: 3, curve: [0, null, 5] } },
  { session: { count: 1, hands: [{ hands: [hand], dealer: '9♥ 8♦', notes: [], net: 50, bet: 50 }, { hands: [], dealer: '', notes: [] }] } },
  { round: {} }, { round: { ...round, phase: 'xx' } }, { round: { ...round, dealer: [1, 2] } }, { round: { ...round, deck: [1] } }, { round: { ...round, hands: [{ cards: [1, 2], bet: 50 }] } }, { round: { ...round, bet: 'x' } }, { round: { ...round, hands: [{ cards: round.hands[0].cards }] } },
  { round: { ...round, hands: [...round.hands, null] } }, { lang: 'xx' }, { wardrobe: 5 }, { wardrobe: { owned: 'cloth.plum', worn: { cloth: 'xx', coat: 'queen' } } }, { scratch: 5 }, { scratch: { kind: 'bonus', fields: [1], total: 5 }, tickets: 1 },
];

test('z każdym uszkodzonym zapisem da się przejść menu, stół i podsumowanie', async () => {
  for (const data of DAMAGED) {
    const note = JSON.stringify(data).slice(0, 90), stage = new Stage();
    stage.store = new Store(kept(data));
    stage.store.set({ asked: true });
    stage.game.seat = new Seat(stage.store);
    stage.start({ menu: Menu, table: Table, summary: Summary }, 'menu');
    await stage.run(0.6, { draw: 6 });
    stage.game.go('table', { school: true });
    await stage.run(0.5, { draw: 6 });
    if (stage.can('visit')) stage.press('visit');
    else if (stage.scene.paper) {
      stage.press('auto');
      await stage.until(({ paper }) => paper.complete);
      stage.press('take');
    }
    await stage.until(({ paper }) => !paper);
    await stage.run(2);
    stage.decks.push('10♠ 9♥ 9♦ 8♦');
    await play(stage, 'deal', 'stand');
    const { balance, bet, played, tickets, session } = stage.game.seat;
    for (const [name, value] of Object.entries({ balance, bet, played, tickets, count: session.count, net: session.net })) assert.ok(Number.isInteger(value), `${note}: ${name} = ${value}`);
    assert.ok(bet % 10 === 0 && bet >= RULES.min && bet <= RULES.max, `${note}: stawka ${bet}`);
    stage.press('sum');
    await stage.run(2.5, { draw: 6 });
    assert.doesNotMatch(`${stage.written.join(' ')} ${stage.voice}`, /NaN|undefined|null/, note);
  }
});

test('dobry zapis wraca w całości, także ręka w toku', () => {
  assert.equal(new Seat(new Store(kept({ balance: '500' }))).balance, 500);
  assert.equal(new Seat(new Store(kept({ balance: 100.5 }))).balance, 100);
  assert.ok(new Seat(new Store(kept({ round }))).playing);
});

test('druga karta z grą: widać, że zapis jest świeższy, i nic nie przepada', () => {
  const storage = memory(), first = new Seat(new Store(storage)), second = new Seat(new Store(storage));
  second.clearBet();
  assert.ok(first.store.stale && !second.store.stale);
  second.deal(stackedDeck('10♠ 9♥ 10♦ 8♦'));
  second.act('stand');
  first.store.read();
  assert.ok(!first.store.stale);
  const caught = new Seat(first.store);
  assert.deepEqual([caught.balance, caught.played, caught.bet], [second.balance, 1, 10]);
  caught.raise(10);
  assert.ok(second.store.stale, 'i w drugą stronę');
  const blocked = new Store({ getItem() { throw new Error('zablokowane'); }, setItem() { throw new Error('zablokowane'); } });
  blocked.set({ a: 1 });
  assert.ok(!blocked.stale && blocked.get('a') === 1, 'bez pamięci gra po prostu nic nie pamięta');
});

test('po długiej przerwie zaczyna się nowe posiedzenie, ale przerwana ręka czeka', () => {
  const storage = memory(), seat = new Seat(new Store(storage)), later = () => Date.now() + BREAK + 1000;
  seat.deal(stackedDeck('10♠ 9♥ 10♦ 8♦'));
  seat.act('stand');
  assert.equal(new Seat(new Store(storage)).session.count, 1, 'chwila przerwy niczego nie zmienia');
  const fresh = new Seat(new Store(storage), { now: later() });
  assert.deepEqual([fresh.session.count, fresh.balance, fresh.played], [0, seat.balance, 1], 'monety i licznik zostają');
  assert.ok(!seat.rested);
  seat.store.data.last -= BREAK + 1000;
  assert.ok(seat.rested);
  seat.deal(stackedDeck('10♠ 9♥ 6♦ 8♦'));
  const waiting = new Seat(new Store(storage), { now: later() });
  assert.ok(waiting.playing && waiting.session.count === 1);
});

test('zdrapka po wyjściu i powrocie jest ta sama, a po odebraniu przychodzi nowa', async () => {
  const stage = await sit([], { tickets: 2 }), { seat } = stage.game;
  stage.press('ticket');
  const { ticket } = stage.scene.paper;
  for (let i = 0; i < 5; i++) {
    stage.scene.leave();
    stage.scene.enter({});
    await stage.run(0.6);
    stage.press('ticket');
    assert.deepEqual(stage.scene.paper.ticket, ticket);
  }
  const before = seat.balance;
  stage.press('auto');
  await stage.until(({ paper }) => paper.complete);
  stage.press('take');
  await stage.until(({ paper }) => !paper);
  assert.deepEqual([seat.balance, seat.tickets], [before + ticket.total, 1]);
  assert.equal(seat.store.get('scratch', null), null);
});

test('czas gry rośnie, zapisuje się co minutę i na wyjściu, a nie cofa zapisu z drugiej karty', () => {
  const { store, ledger } = new Seat(new Store(kept({ balance: 700 }))), saved = () => new Ledger(new Store(store.storage)).time;
  for (let i = 0; i < 59; i++) ledger.spend(1);
  assert.equal(saved(), 0);
  ledger.spend(1);
  assert.equal(saved(), 60);
  ledger.spend(25);
  ledger.clockOut();
  assert.equal(saved(), 85);
  new Store(store.storage).set({ balance: 9999 });
  ledger.spend(70);
  assert.equal(new Store(store.storage).get('balance'), 9999);
  assert.deepEqual([40, 1500, 12000, 36000, 4000000].map(lasted), ['0m', '25m', '3h 20m', '10h', '1 111h']);
  for (const device of [...DEVICES, ...WIDE]) {
    const { front: { w } } = new Stage(device).open(Folder);
    assert.ok(small7.measure(lasted(35999)) + 11 <= w - 128, `${device[0]}: klepsydra mieści się pod pieczęcią`);
  }
});

/** Plik, który ktoś zapisał w wersji 1.8. Każda następna musi go otworzyć. */
const OLD = 'QkxBQ0tKQUNLIDEK7OC2J8o0Fn6pJwrNoCS2wcdyZJa+AO//eTu9cDXrY3xZy0LU5dVxQVZQtpylLX3JsRYfRI/Cfsjt2xKEX6P3UXoAYk+Y6vxz0hurcS76m7Io/1G2IQNjp2enuf1JwmzLL++cXXS/sO14YhYYCVJ0kYQxvWJHznF88SkhqHKmXsqQ5w==';

test('plik z grą wraca cały, ruszony się nie otwiera, a w środku nie widać monet', () => {
  const text = new TextEncoder().encode('Zażółć gęślą jaźń'.repeat(9)), key = text.slice(0, 20);
  for (const size of [0, 55, 56, 64, 200]) assert.equal(Buffer.from(sha256(text.slice(0, size))).toString('hex'), createHash('sha256').update(text.slice(0, size)).digest('hex'));
  assert.equal(Buffer.from(hmac(key, text)).toString('hex'), createHmac('sha256', key).update(text).digest('hex'));
  const data = { balance: 123456, ledger: { name: 'Żaneta' }, mark: 'abc' }, file = seal(data);
  assert.deepEqual(unseal(file), data);
  assert.ok(!/balance|123456|aneta/.test(Buffer.from(file).toString('latin1')));
  for (const at of [0, 20, 60, file.length - 1]) { const bad = file.slice(); bad[at] ^= 1; assert.equal(unseal(bad), null, `bajt ${at}`); }
  for (const junk of [new Uint8Array(), new TextEncoder().encode(JSON.stringify(data)), file.slice(0, -5)]) assert.equal(unseal(junk), null);
  assert.deepEqual(unseal(new Uint8Array(Buffer.from(OLD, 'base64'))), { balance: 4321, ledger: { name: 'Żaneta', hands: 21 }, mark: 'plik z wersji 1.8' });
});

test('plik przenosi grę do innej przeglądarki, a starszy nie cofa przegranej', async () => {
  const home = new Stage(undefined, { balance: 7000, played: 50, ledger: { name: 'Łucja', hands: 50, time: 7200 }, wardrobe: { owned: ['cloth.plum'], worn: { cloth: 'plum' } } });
  home.start({ folder: Folder, menu: Menu }, 'folder');
  await home.run(3);
  await home.scene.save();
  const [name, bytes] = home.saved, { seat } = home.game;
  assert.match(name, /^blackjack-lucja-\d{4}-\d\d-\d\d\.bolec$/);
  assert.ok(home.says('folder.kept'));
  const pick = async (stage, file = bytes) => { stage.scene.load(); stage.asked(file); await stage.run(1); };
  await pick(home);
  assert.ok(home.says('folder.same'));
  seat.deal(stackedDeck('10♠ 10♥ 8♦ 10♦'));
  seat.act('stand');
  await pick(home);
  assert.ok(home.says('folder.older'));
  assert.equal(seat.balance, 6950);
  const away = new Stage(undefined, { balance: 1000, lang: 'en' });
  away.store.set({ lang: 'en' });
  away.start({ folder: Folder, menu: Menu }, 'folder');
  await away.run(3);
  await pick(away, bytes.slice(1));
  assert.ok(away.says('folder.broken'));
  await pick(away);
  assert.ok(away.says('folder.found', { who: 'Łucja', purse: '7 000' }));
  assert.equal(away.game.seat.balance, 1000, 'najpierw pyta');
  away.scene.load();
  const { seat: { balance, ledger, wardrobe } } = away.game;
  assert.deepEqual([away.name, balance, ledger.name, ledger.time, wardrobe.worn.cloth], ['menu', 7000, 'Łucja', 7200, 'plum']);
  assert.deepEqual([new Store(away.store.storage).get('balance'), away.store.get('lang')], [7000, 'en'], 'język zostaje, bo należy do urządzenia');
});

test('krupier szepcze tylko chwilę, nawet gdy zaraz po stuknięciu idą karty', async () => {
  const stage = await sit('10♠ 9♥ 6♦ 8♦ 5♣'), { scene } = stage;
  scene.tap(scene.at.cx, scene.at.dealerTop + 14);
  assert.equal(scene.whisper, '...');
  stage.press('deal');
  await stage.until(({ phase }) => phase === 'play');
  assert.equal(scene.whisper, '');
});
