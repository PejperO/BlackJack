/*
 * Stół. W teście stylu da się już zagrać rękę: obstawić, dobierać, stać i podwajać.
 * Rozdzielanie par, dokładne szanse i podsumowanie dojdą w pełnej grze.
 */
import { CardActor } from '../actors/card.js';
import { Shuffler } from '../actors/cat.js';
import { JokerActor } from '../actors/joker.js';
import { CARD_H, CARD_W } from '../art/cards.js';
import { CHIPS, COIN, change, chipSide, chipTop } from '../art/chips.js';
import { royal10, small7 } from '../art/font.js';
import { Particles, drawBanner, rays } from '../art/fx.js';
import { CANDLE, FLAMES, lamp } from '../art/props.js';
import { curtain, glow, panel, table, valance, wallpaper } from '../art/room.js';
import { badge, button, drawBubble, plaque } from '../art/ui.js';
import { audio } from '../core/audio.js';
import { Clock, Spring } from '../core/anim.js';
import { freshDeck, roughOdds, total, worth } from '../game/rough.js';
import { C, swap } from '../gfx/palette.js';
import { Surface } from '../gfx/surface.js';

const LIMITS = { min: 10, max: 500 };
const tops = CHIPS.map(chipTop);
const sides = CHIPS.map((chip) => [0, 3, 5].map((turn) => chipSide(chip, turn)));
const LAMP = lamp();
const LOOKS = { lose: swap({ g: 'n' }), bust: swap({ g: 'r', r: 'n' }), push: swap({ g: 'b', r: 'b' }) };
const MOVES = [
  { id: 'hit', ramp: 'e', label: 'HIT', sub: 'dobierz', keys: ['h'] },
  { id: 'stand', ramp: 'r', label: 'STAND', sub: 'zostań', keys: ['s'] },
  { id: 'double', ramp: 'g', label: 'DOUBLE', sub: 'podwój', keys: ['d'] },
  { id: 'split', ramp: 'b', label: 'SPLIT', sub: 'rozdziel', keys: ['p'] },
];
const pickOne = (list) => list[Math.floor(Math.random() * list.length)];

const TIPS = {
  hit: ['No, ja bym klikał *HIT*.', '*HIT*, śmiało. Stanie tu to proszenie się o kłopoty.', 'Dobieraj, *HIT*. Matma nie gryzie.'],
  stand: ['Stój, *STAND*. Niech krupier się poci.', 'Ręce przy sobie i *STAND*.', '*STAND*. Teraz jego problem.'],
  double: ['*DOUBLE!* Takich okazji się nie przepuszcza.', 'Podwajaj, *DOUBLE*, póki gorące!'],
};
const VERDICTS = {
  goodWin: ['No i *tak się to robi*. Książkowo.', 'Statystyka się kłania. *Piękny ruch.*'],
  goodLoss: ['Uuaa, nie pykło! Ale *statystyka mówi*, że zrobiłeś dobrze.', 'Pech, nie błąd. Zagrałbym *tak samo*.'],
  badWin: ['Udało się, ale to *czyste szczęście*. Nieładnie.', 'Wygrana jest, ale *ruch był zły*. Ja to widziałem.'],
  badLoss: ['No, *zbambusiłeś*. Było słuchać Jokera.', 'I po co to było? *Matma ostrzegała.*'],
  blackjack: ['*BLACKJACK!* Tego się nie uczy, to się ma.'],
  push: ['Remis. *Nikt nie płacze*, gramy dalej.'],
};

export class Table {
  constructor(game) {
    this.game = game;
    this.clock = new Clock();
    this.fx = new Particles();
    this.shuffler = new Shuffler();
    this.joker = new JokerActor();
    this.balance = 1000;
    this.shownBalance = 1000;
    this.bet = 50;
    this.pop = new Spring(0, { stiffness: 300, damping: 11 }); // podskok licznika monet
    this.reset();
  }

  reset() {
    this.player = { cards: [], shown: null, tone: 'neutral' };
    this.dealer = { cards: [], shown: null, tone: 'neutral' };
    this.old = [];
    this.phase = 'bet';
    this.banner = null;
    this.odds = null;
    this.stake = 0;
    this.labels = [];
    this.shine = 0;
  }

  get busy() {
    return this.clock.busy || this.fx.busy || this.joker.busy || this.shuffler.busy || Boolean(this.banner) || this.pop.moving
      || [...this.player.cards, ...this.dealer.cards, ...this.old].some((card) => card.moving);
  }

  enter({ school = false } = {}) {
    this.clock.clear();
    this.reset();
    this.school = school;
    this.joker.hush();
    this.joker.show.jump(0);
    this.place();
    if (school) {
      this.clock.wait(500).then(() => {
        this.joker.enter();
        this.joker.say('Postaw coś i klikaj *ROZDAJ*. Będę patrzył ci na ręce.', 'smug', this.at.bubble);
      });
    }
  }

  leave() { this.clock.clear(); }

  /* ---------- układ i tło ---------- */

  resize(screen) {
    this.screen = screen;
    const { w, h, portrait } = screen, at = this.at = {};
    const s = this.back = new Surface(w, h);
    if (portrait) {
      const tight = h < 318;
      Object.assign(at, { row1: tight ? 27 : 31, row2: tight ? 22 : 25, arcY: tight ? 32 : 42, sag: 13 });
      at.panelY = h - (at.row1 + at.row2 + 17);
      at.dealerY = at.arcY + 14;
      at.shuffler = [w - 45, at.arcY + 3];
      wallpaper(s, 0, 0, w, at.arcY + 24);
    } else {
      Object.assign(at, { row1: 31, row2: 0, arcY: 33, sag: 20, panelY: h - 46 });
      at.dealerY = Math.round(at.arcY + 11 + Math.max(0, (at.panelY - at.arcY - 146) * 0.35));
      at.shuffler = [w - 104, at.arcY + 8];
      wallpaper(s, 0, 0, w, at.arcY + 30);
      for (const x of [66, w - 128]) glow(s, x + 4, at.arcY - 16, 30, 30, { soft: 1, strength: 0.8 });
    }
    table(s, {
      arcY: at.arcY, sag: at.sag, bottom: at.panelY,
      light: { x: w / 2, y: (at.dealerY + at.panelY) / 2, rx: portrait ? w * 0.62 : w * 0.42, ry: (at.panelY - at.arcY) * 0.56 },
    });
    if (this.felt) s.px.forEach((c, i) => { s.px[i] = this.felt[c]; });
    panel(s, at.panelY, h - at.panelY);

    this.front = null;
    if (!portrait) {
      const side = curtain(44, at.panelY + 1, 0.6);
      this.front = new Surface(w, h).blit(side, 0, 0).blit(side, w - side.w, 0, { flipX: true }).blit(valance(w, 12), 0, 0);
      // panel przykrywa dół kotar
    }
    this.place();
  }

  /** Miejsca zależne od trybu: w Szkółce z boku stoi Joker. */
  place() {
    if (!this.screen) return;
    const { at, school, screen: { w, h, portrait } } = this;
    at.cx = Math.round(w / 2) + (school ? (portrait ? 8 : 16) : 0);
    if (portrait) {
      const free = at.panelY - at.dealerY - CARD_H * 2, corner = school ? 68 : 8;
      at.playerY = at.dealerY + CARD_H + Math.max(8, Math.min(30, Math.round((free - corner) * (school ? 0.8 : 0.55))));
      at.joker = [25, at.panelY - 27];
      at.jokerFrom = [-76, 14];
      at.bubble = w - 78 - 18;
      at.bubbleBox = [78, Math.min(at.panelY - 60, at.playerY + CARD_H + 7)];
      at.tail = { tail: 'left', tailAt: 26 };
      at.stack = [w - 30, at.playerY + CARD_H - 30];
    } else {
      at.playerY = at.panelY - CARD_H - 7;
      at.joker = [76, at.panelY - 26];
      at.jokerFrom = [-70, 12];
      at.bubble = Math.min(132, Math.round(w / 2) - 116);
      at.bubbleBox = [50, at.arcY + 13];
      at.tail = { tail: 'down', tailAt: 34 };
      at.stack = [at.cx + 104, at.playerY + CARD_H - 16];
    }
    at.spawn = [at.shuffler[0] - 4, at.shuffler[1] + 2];
    at.balance = [4, 4];
    this.arrange(true);
    this.joker.setWidth(at.bubble);
  }

  /** Rozkłada karty rąk; sprężyny dowiozą je na miejsce. */
  arrange(now = false) {
    const lay = (hand, y, wide) => {
      const n = hand.cards.length, step = n < 2 ? 0 : Math.min(n === 2 ? wide : 20, Math.floor(74 / (n - 1)));
      const left = Math.round(this.at.cx - (CARD_W + step * (n - 1)) / 2);
      hand.right = left + CARD_W + step * (n - 1);
      hand.y = y;
      hand.cards.forEach((card, i) => {
        card.moveTo(left + i * step, y);
        if (now) { card.x.jump(card.x.target); card.y.jump(y); }
      });
    };
    lay(this.dealer, this.at.dealerY, CARD_W + 3);
    lay(this.player, this.at.playerY, 24);
  }

  /* ---------- przebieg ręki ---------- */

  chip(i) {
    if (this.phase !== 'bet') return;
    const next = Math.min(LIMITS.max, this.bet + CHIPS[i].value, this.balance);
    audio.play(next === this.bet ? 'push' : 'chip');
    this.bet = next;
  }

  clearBet() { if (this.phase === 'bet') { this.bet = LIMITS.min; audio.play('chip'); } }

  async deal() {
    if (this.phase !== 'bet' || this.bet > this.balance) return;
    this.sweep();
    this.phase = 'deal';
    this.banner = null;
    this.joker.hush();
    if (!this.school) this.joker.leave();
    this.good = true;
    this.stake = this.bet;
    this.balance -= this.bet;
    this.shownBalance = this.balance;
    this.deck = freshDeck();
    this.shuffler.shuffle();
    audio.play('chip');
    await this.clock.wait(this.old.length ? 330 : 240);
    await this.give(this.player);
    await this.give(this.dealer);
    await this.give(this.player);
    await this.give(this.dealer, { hidden: true });
    await this.clock.wait(260);
    if (total(this.player.cards.map((c) => c.card)).sum === 21) return this.finish();
    if (total(this.dealer.cards.map((c) => c.card)).sum === 21) return this.finish();
    this.turn();
  }

  /** Karta z szuflera na stół. */
  async give(hand, { hidden = false } = {}) {
    const actor = new CardActor(this.deck.pop(), ...this.at.spawn);
    hand.cards.push(actor);
    this.arrange();
    audio.play('slide');
    actor.bump(120);
    this.clock.wait(250).then(() => {
      audio.play('land');
      this.fx.puff(actor.x.target, actor.y.target + CARD_H - 2, CARD_W);
      return hidden ? null : this.reveal(hand, actor);
    });
    await this.clock.wait(hidden ? 150 : 210); // następna karta rusza, zanim ta się odwróci
  }

  async reveal(hand, actor) {
    audio.play('flip');
    await actor.flip(this.clock);
    const open = hand.cards.filter((card) => card.turn >= 1).map((card) => card.card), sum = total(open);
    hand.shown = sum.soft && sum.sum < 21 && open.length > 1 ? `${sum.sum - 10}/${sum.sum}` : String(sum.sum);
    hand.pop = 1;
    if (hand === this.player) audio.play('count', this.player.cards.length - 1);
  }

  turn() {
    this.phase = 'play';
    const mine = this.player.cards.map((c) => c.card);
    if (this.school) {
      this.odds = roughOdds(mine, this.dealer.cards[0].card);
      if (mine.length > 2 && this.odds.best === 'double') this.odds.best = this.odds.hit.ev > this.odds.stand.ev ? 'hit' : 'stand';
      this.joker.say(pickOne(TIPS[this.odds.best]), this.odds.best === 'double' ? 'happy' : 'smug', this.at.bubble);
    } else {
      this.odds = roughOdds(mine, this.dealer.cards[0].card, 500);
    }
  }

  async move(id) {
    if (this.phase !== 'play') return;
    const { odds } = this;
    // w tym teście za zły ruch uznajemy stratę ponad 8% stawki względem najlepszego
    if (odds && odds[id].ev < odds[odds.best].ev - 0.08) this.good = false;
    this.phase = 'wait';
    this.odds = null;
    this.joker.hush();
    if (id === 'double') {
      this.balance -= this.stake;
      this.shownBalance = this.balance;
      this.stake *= 2;
      audio.play('chip');
    }
    if (id !== 'stand') {
      await this.give(this.player);
      await this.clock.wait(330);
    }
    const { sum } = total(this.player.cards.map((c) => c.card));
    if (sum > 21) return this.finish();
    if (id === 'hit' && sum < 21) return this.turn();
    return this.dealerTurn();
  }

  async dealerTurn() {
    const hole = this.dealer.cards[1];
    await this.clock.wait(120);
    await this.reveal(this.dealer, hole);
    await this.clock.wait(300);
    while (total(this.dealer.cards.map((c) => c.card)).sum < 17) {
      await this.give(this.dealer);
      await this.clock.wait(330);
    }
    return this.finish();
  }

  async finish() {
    this.phase = 'end';
    const mine = this.player.cards.map((c) => c.card), his = this.dealer.cards.map((c) => c.card);
    const a = total(mine).sum, b = total(his).sum;
    const natural = a === 21 && mine.length === 2, hisNatural = b === 21 && his.length === 2;
    if (this.dealer.cards[1].turn < 1 && a <= 21) { await this.reveal(this.dealer, this.dealer.cards[1]); await this.clock.wait(260); }
    if (natural && !hisNatural) await this.celebrate('blackjack');
    else if (a > 21) await this.fail('bust');
    else if (b > 21 || a > b) await this.celebrate('win');
    else if (a === b) await this.tie();
    else await this.fail('lose');
    this.phase = 'bet';
    if (this.bet > this.balance) this.bet = Math.max(LIMITS.min, Math.floor(this.balance / 10) * 10);
    if (this.balance < LIMITS.min) this.balance = this.shownBalance = 1000;
  }

  /** Wygrana nabija się po kolei: karta, karta, suma, mnożnik, monety. */
  async celebrate(kind) {
    const natural = kind === 'blackjack', pay = Math.round(this.stake * (natural ? 2.5 : 2));
    this.dealer.cards.forEach((card) => { card.dim = true; });
    let step = 0;
    for (const card of this.player.cards) {
      card.bump(150);
      card.flash = 0.07;
      this.label(`+${worth(card.card)}`, card.x.target + CARD_W / 2, card.y.target - 6);
      audio.play('count', step++);
      await this.clock.wait(natural ? 190 : 125);
    }
    this.player.tone = 'gold';
    this.player.pop = 1;
    if (natural) {
      await this.clock.wait(170);
      this.game.shake(5, 0.4);
      this.shine = 2.6;
      this.fx.confetti(this.at.cx, this.at.playerY + 10, 46);
      this.shuffler.wake(3);
      this.fx.hearts(this.at.shuffler[0] + 14, this.at.shuffler[1] - 14);
    } else this.shine = 1.1;
    this.banner = { text: natural ? 'BLACKJACK!' : 'WYGRANA!', age: 0 };
    audio.play(kind);
    this.fx.sparks(this.player.cards[0].x.target, this.at.playerY, this.player.right - this.player.cards[0].x.target, CARD_H, natural ? 26 : 12);
    this.verdict(natural ? 'blackjack' : this.good ? 'goodWin' : 'badWin');
    await this.clock.wait(natural ? 620 : 300);
    await this.payout(pay, natural ? 16 : 9);
  }

  /** Monety lecą z żetonów do licznika, każda go podbija. */
  async payout(amount, coins) {
    const from = this.shownBalance, [sx, sy] = this.at.stack, [bx, by] = this.at.balance;
    this.balance += amount;
    const flights = Array.from({ length: coins }, async (_, i) => {
      await this.clock.wait(i * 55);
      const coin = { x: sx + 8, y: sy - 4 };
      const bend = [sx - 30 - Math.random() * 50, sy - 70 - Math.random() * 30];
      this.flying.add(coin);
      await this.clock.run(430, (t) => {
        const u = 1 - t;
        coin.x = u * u * sx + 2 * u * t * bend[0] + t * t * (bx + 8);
        coin.y = u * u * sy + 2 * u * t * bend[1] + t * t * (by + 8);
        coin.t = t;
      });
      this.flying.delete(coin);
      this.shownBalance = Math.round(from + (amount * (i + 1)) / coins);
      this.pop.speed = 60;
      audio.play('coin', i);
    });
    this.stake = 0;
    await Promise.all(flights);
    this.shownBalance = this.balance;
  }

  flying = new Set();

  async fail(kind) {
    this.player.tone = 'bad';
    this.player.pop = 1;
    this.player.cards.forEach((card) => { card.dim = true; });
    if (kind === 'bust') this.game.shake(3, 0.3);
    audio.play(kind);
    this.banner = { text: kind === 'bust' ? 'FURA!' : 'NIE TYM RAZEM', age: 0, look: LOOKS[kind], scale: kind === 'bust' ? 2 : 1 };
    this.stake = 0;
    this.verdict(this.good ? 'goodLoss' : 'badLoss');
    await this.clock.wait(500);
  }

  async tie() {
    audio.play('push');
    this.banner = { text: 'REMIS', age: 0, look: LOOKS.push };
    this.verdict('push');
    this.balance += this.stake;
    this.shownBalance = this.balance;
    this.stake = 0;
    await this.clock.wait(400);
  }

  /** W Szkółce Joker komentuje zawsze. Na żywioł wpada tylko wtedy, gdy ruch był zły. */
  verdict(kind) {
    if (!this.school && !kind.startsWith('bad')) return;
    const mood = { goodWin: 'happy', goodLoss: 'sad', badWin: 'smug', badLoss: 'angry', blackjack: 'shock', push: 'idle' }[kind];
    this.joker.enter();
    this.joker.say(pickOne(VERDICTS[kind]), mood, this.at.bubble);
  }

  label(text, x, y) { this.labels.push({ text, x, y, age: 0 }); }

  /** Stare karty zjeżdżają ze stołu. */
  sweep() {
    this.old = [...this.player.cards, ...this.dealer.cards];
    this.old.forEach((card, i) => { card.moveTo(-90 - i * 6, this.at.dealerY - 30); card.dim = false; });
    if (this.old.length) audio.play('slide');
    this.player = { cards: [], shown: null, tone: 'neutral' };
    this.dealer = { cards: [], shown: null, tone: 'neutral' };
    this.labels = [];
  }

  /** Efekty na żądanie z panelu testowego. */
  async preview(kind) {
    this.clock.clear();
    this.flying.clear();
    this.reset();
    this.stake = this.bet;
    this.balance = this.shownBalance;
    const hands = {
      win: [['K', 'heart'], ['Q', 'spade'], ['9', 'club'], ['8', 'diamond']],
      blackjack: [['A', 'spade'], ['K', 'heart'], ['10', 'club'], ['7', 'diamond']],
      bust: [['J', 'club'], ['6', 'heart'], ['Q', 'diamond'], ['8', 'spade'], ['9', 'diamond']],
      push: [['10', 'heart'], ['9', 'spade'], ['K', 'club'], ['9', 'heart']],
    }[kind].map(([rank, suit]) => ({ rank, suit }));
    const [a, b, c, d, e] = hands;
    const put = (hand, cards) => { hand.cards = cards.filter(Boolean).map((card) => Object.assign(new CardActor(card, 0, 0), { turn: 1 })); };
    put(this.player, [a, b, e]);
    put(this.dealer, [c, d]);
    this.arrange(true);
    for (const hand of [this.player, this.dealer]) hand.shown = String(total(hand.cards.map((card) => card.card)).sum);
    this.good = kind !== 'bust' || Math.random() < 0.5;
    this.phase = 'end';
    await this.clock.wait(260);
    await this.finish();
  }

  /* ---------- klatka ---------- */

  update(dt) {
    this.clock.update(dt);
    this.fx.update(dt);
    this.shuffler.update(dt);
    this.joker.update(dt);
    this.pop.update(dt);
    this.shine = Math.max(0, this.shine - dt);
    for (const hand of [this.player, this.dealer]) {
      hand.pop = Math.max(0, (hand.pop || 0) - dt * 5);
      for (const card of hand.cards) card.update(dt);
    }
    for (const card of this.old) card.update(dt);
    this.old = this.old.filter((card) => card.x.value > -60);
    for (const label of this.labels) label.age += dt;
    this.labels = this.labels.filter((label) => label.age < 0.7);
    if (this.banner) this.banner.age += dt;
  }

  draw(s, ui) {
    const { at, screen: { w, portrait } } = this, t = this.game.time;
    s.px.set(this.back.px);
    if (!portrait) for (const x of [66, w - 128]) s.blit(CANDLE, x, at.arcY - 13).blit(FLAMES[[0, 1, 2, 1][Math.floor(t * 7 + x) % 4]], x, at.arcY - 20);
    s.blit(LAMP, Math.round(w / 2 - LAMP.w / 2 + Math.sin(t * 0.9) * 0.8), portrait ? at.arcY - 38 : at.arcY - 30);
    this.shuffler.draw(s, ...at.shuffler);
    if (this.shine > 0) rays(s, at.cx, at.playerY + CARD_H / 2, t * 0.9, Math.min(1, this.shine * 2) * (portrait ? 105 : 125));

    this.drawPrint(s);
    this.drawStack(s);
    for (const card of this.old) card.draw(s, t);
    for (const hand of [this.dealer, this.player]) {
      for (const card of hand.cards) card.draw(s, t);
      if (hand.shown) {
        const art = badge(hand.shown, hand.tone);
        s.blit(art, hand.right + 3, hand.y + (hand === this.dealer ? 32 : 5) - Math.round(hand.pop * 5));
      }
    }
    this.fx.draw(s);
    this.joker.draw(s, ...at.joker, at.jokerFrom, { clip: [0, 0, w, at.panelY] });
    if (this.front) s.blit(this.front, 0, 0);
    this.drawPanel(s, ui);

    for (const { text, x, y, age } of this.labels) {
      const up = Math.round(14 * Math.min(1, age * 4));
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) royal10.center(s, text, x + dx, y - up + dy, 'n0');
      royal10.center(s, text, x, y - up, 'g4');
    }
    if (this.banner) {
      const { text, age, look, scale = 2 } = this.banner;
      drawBanner(s, text, at.cx, at.playerY - 7 * scale - 6, age, { scale, map: look });
    }
    if (this.joker.speech && this.joker.show.value > 0.6) {
      drawBubble(s, ...at.bubbleBox, this.joker.speech, { shown: Math.floor(this.joker.typed), ...at.tail });
    }
    this.drawBalance(s, t);
    for (const { x, y, t: at2 = 0 } of this.flying) s.blit(COIN[Math.floor(at2 * 12) % 4], x - 4, y - 4);
  }

  /** Zasady nadrukowane na suknie, jak na prawdziwym stole. */
  drawPrint(s) {
    if (this.player.cards.length || this.old.length) return;
    const { at } = this, y = Math.round((at.dealerY + at.playerY + CARD_H) / 2) - 12, ink = this.felt ? this.felt[C.e4] : C.e4;
    royal10.center(s, 'BLACKJACK', at.cx, y - 6, ink);
    small7.center(s, 'płaci 3 do 2', at.cx, y + 10, ink);
    small7.center(s, 'krupier dobiera do 17', at.cx, y + 21, ink);
  }

  drawStack(s) {
    const [x, y] = this.at.stack, amount = this.stake || (this.phase === 'bet' ? this.bet : 0);
    if (!amount) return;
    const list = change(amount), shown = list.slice(0, 9);
    s.shadow(sides[0][0], x + 1, y + 2);
    shown.forEach((chip, i) => s.blit(sides[chip][(i * 7) % 3], x + (i % 3 === 1 ? 1 : 0), y - i * 4));
    const text = String(amount), w = small7.measure(text) + 8;
    s.blit(plaque(w, 13, { edge: 'g2' }), x + 11 - w / 2, y + 13);
    small7.draw(s, text, Math.round(x + 11 - w / 2) + 4, y + 16, 'g4');
  }

  drawBalance(s, t) {
    const [x, y] = this.at.balance, text = String(this.shownBalance).replace(/\B(?=(\d{3})+$)/g, ' ');
    const w = royal10.measure(text) + 24, lift = Math.round(Math.max(-1, Math.min(3, this.pop.value)));
    s.blit(plaque(w, 19), x, y - lift);
    s.blit(COIN[this.pop.moving ? Math.floor(t * 14) % 4 : 0], x + 5, y + 5 - lift);
    royal10.draw(s, text, x + 17, y + 6 - lift, 'n0');
    royal10.draw(s, text, x + 17, y + 5 - lift, this.pop.moving ? 'g5' : 'g4');
  }

  drawPanel(s, ui) {
    const { at, screen: { w, portrait }, phase, odds } = this, y = at.panelY + 12;
    if (phase === 'bet') {
      const wide = portrait ? w - 12 : 104, span = portrait ? 38 : 34;
      const total4 = span * 4 + 20, x0 = portrait ? Math.round((w - total4) / 2) + 3 : Math.round((w - total4 - wide - 8) / 2);
      CHIPS.forEach((chip, i) => {
        const off = this.bet + chip.value > this.balance && this.bet >= this.balance;
        const box = [x0 + i * span, y + 1, 26, 28], state = ui.button(`chip-${chip.value}`, box, `Dołóż ${chip.value}`, () => this.chip(i), { off, keys: [String(i + 1)] });
        const lift = state.down ? -1 : state.hot ? 2 : 0;
        s.shadow(tops[i], box[0] + 2, box[1] + 3).blit(tops[i], box[0] + 1, box[1] + 1 - lift);
      });
      const cx = x0 + 4 * span, state = ui.button('bet-clear', [cx, y + 5, 20, 20], `Stawka od nowa: ${LIMITS.min}`, () => this.clearBet(), { keys: ['c'] });
      s.blit(plaque(20, 20, { fill: state.hot ? 'r2' : 'n1', edge: 'g2' }), cx, y + 5 + (state.down ? 1 : 0));
      small7.center(s, '×', cx + 10, y + 11 + (state.down ? 1 : 0), 'g4');
      const box = portrait ? [6, y + at.row1 + 2, w - 12, at.row2] : [cx + 28, y, wide, at.row1];
      const deal = ui.button('deal', box, `Rozdaj za ${this.bet}`, () => this.deal(), { keys: [' ', 'enter'] });
      s.blit(button({ w: box[2], h: box[3], ramp: 'g', label: 'ROZDAJ', ...deal }), box[0], box[1]);
      return;
    }
    const off = phase !== 'play', two = this.player.cards.length === 2;
    const cols = portrait ? 2 : 4, bw = portrait ? Math.floor((w - 12 - 3) / 2) : Math.min(94, Math.floor((w - 100) / 4));
    const x0 = Math.round((w - bw * cols - 3 * (cols - 1)) / 2);
    MOVES.forEach((info, i) => {
      const row = portrait ? i >> 1 : 0, col = portrait ? i & 1 : i;
      const box = [x0 + col * (bw + 3), y + row * (at.row1 + 2), bw, row ? at.row2 : at.row1];
      const closed = off || info.id === 'split' || (info.id === 'double' && (!two || this.balance < this.stake));
      const percent = this.school && odds && !closed ? odds[info.id].win : null;
      const best = this.school && !closed && odds?.best === info.id;
      const state = ui.button(info.id, box, percent === null ? `${info.label}, ${info.sub}` : `${info.label}, ${info.sub}, szansa ${percent}%`, () => this.move(info.id), { off: closed, keys: info.keys });
      const art = button({ w: box[2], h: box[3], ...info, sub: row ? '' : info.sub, small: portrait && row === 1, percent, best, off: closed, ...state });
      s.blit(art, box[0], box[1]);
      if (best) {
        // korona nad ruchem zgodnym ze strategią
        const hop = Math.round(Math.abs(Math.sin(this.game.time * 4)) * 2);
        s.blit(MARK, box[0] + Math.round(box[2] / 2) - 6, box[1] - 6 - hop);
      }
    });
  }

  tap(x, y) {
    if (this.shuffler.hit(...this.at.shuffler, x, y)) {
      this.shuffler.pet();
      this.fx.hearts(this.at.shuffler[0] + 14, this.at.shuffler[1] - 12);
      return;
    }
    const card = [...this.dealer.cards, ...this.player.cards].reverse().find((actor) => actor.contains(x, y));
    if (card) { card.bump(120); audio.play('land'); return; }
    const [jx, jy] = this.at.joker;
    if (this.joker.show.target && Math.abs(x - jx) < 26 && Math.abs(y - jy) < 45) this.joker.poke(150);
  }
}

const MARK = Surface.from(`
k...kk...k..
Wk.kWWk.kWk.
WWkWWWWkWWk.
WWWWYYWWWYk.
YYYYYYYYYYk.
kkkkkkkkkkk.`.replaceAll('\n', '\n.'), { k: 'n0', W: 'g4', Y: 'g3' }).outlined('n0');
