/*
 * Głowa Bolca: z sytuacji przy stole wybiera temat i minę. Teksty są w i18n, a rysuje go actors/joker.js.
 * hint: rada przed ruchem, reaction: mina zaraz po ruchu, verdict: komentarz po ręce w Szkółce,
 * cameo: wejście w trybie na żywioł, tylko gdy stało się coś wyjątkowego.
 */
import { total, worth } from './deck.js';
import { insuranceOdds } from './odds.js';
import { CLOSE } from './strategy.js';

const percent = (p) => Math.round(p * 100);
const oneOf = (list, random) => list[Math.floor(random() * list.length)];
export const LABEL = { hit: 'HIT', stand: 'STAND', double: 'DOUBLE', split: 'SPLIT' };

/** Rada: { topic, mood, params }. */
export function hint(round, advice) {
  const { cards } = round.hand, { sum, soft } = total(cards), up = worth(round.up), weak = up >= 2 && up <= 6;
  const { best, moves } = advice, can = (move) => move in moves;
  const pair = cards.length === 2 && worth(cards[0]) === worth(cards[1]) ? worth(cards[0]) : 0;
  const second = Math.max(...Object.entries(moves).filter(([move]) => move !== best).map(([, m]) => m.ev));
  const params = {
    sum, up: round.up.rank, best: LABEL[best], bust: percent(advice.bust), house: percent(advice.dealerBust),
    ...Object.fromEntries(Object.entries(moves).map(([move, { win }]) => [move, percent(win)])),
  };
  const topic = () => {
    if (best === 'split') return pair === 1 ? 'split.aces' : pair === 8 ? 'split.eights' : 'split.other';
    if (pair === 10 && can('split')) return 'stand.tens';
    if (best === 'double') {
      if (pair === 5) return 'double.fives';
      if (percent(moves.hit.win) > percent(moves.double.win)) return 'double.paradox';
      return soft ? 'double.soft' : 'double.hard';
    }
    if (moves[best].win < 0.2) return 'doomed';
    if (Math.abs(moves[best].ev - second) < CLOSE) return 'close';
    if (best === 'hit') {
      if (soft) return sum === 18 ? 'hit.soft18' : 'hit.soft';
      if (pair === 5) return 'hit.fives';
      return sum <= 11 ? 'hit.free' : sum === 12 && weak ? 'hit.twelve' : 'hit.stiff';
    }
    if (soft) return 'stand.soft';
    return sum >= 19 ? 'stand.strong' : sum >= 17 ? 'stand.pat' : 'stand.weak';
  };
  const name = topic(), mood = best === 'double' || best === 'split' ? 'happy' : name === 'doomed' || name === 'hit.stiff' ? 'sad' : name === 'close' ? 'wink' : 'smug';
  return { topic: name, mood, params };
}

/** Natychmiastowa mina po ruchu wbrew radzie. */
export function reaction(grade) {
  if (grade === 'blunder') return { topic: 'oops', mood: 'shock' };
  return grade === 'slip' ? { topic: 'hmm', mood: 'smug' } : null;
}

export const insuranceQuip = (cards) => ({ topic: 'insurance.ask', mood: 'wink', params: { ins: percent(insuranceOdds(cards).win) } });

/** Najgorszy zagrany ruch: jego lepsza wersja trafia do komentarza. */
const sin = (notes) => notes.filter((note) => note.grade !== 'good' && note.move !== 'insure').sort((a, b) => b.loss - a.loss)[0];

/** Komentarz po ręce w Szkółce. */
export function verdict(seat, random = Math.random) {
  const { round, notes, session, worst } = seat, { net, hands } = round, bad = sin(notes);
  const params = { net: Math.abs(net), streak: Math.abs(session.streak), best: bad ? LABEL[bad.best] : '' };
  const say = (topic, mood) => ({ topic, mood, params });
  if (round.natural) return round.dealerNatural ? say('natural.push', 'sad') : say('natural.win', 'shock');
  if (round.dealerNatural) return round.insurance ? say('insurance.saved', 'wink') : say('natural.house', 'sad');
  if (worst === 'blunder' && bad) return net > 0 ? say('blunder.win', 'smug') : net < 0 ? say('blunder.lose', 'angry') : say('push.bad', 'smug');
  if (worst === 'slip' && bad && net !== 0) return net > 0 ? say('slip.win', 'wink') : say('slip.lose', 'smug');
  if (net === 0) return hands.length > 1 ? say('splitted.mixed', 'idle') : say('push.good', 'idle');
  if (net > 0) {
    if (net >= 400) return say('big', 'shock');
    if (session.streak >= 3 && random() < 0.6) return say('streak.win', 'happy');
    if (hands.length > 1) return say(hands.every((hand) => hand.result === 'win') ? 'splitted.win' : 'splitted.mixed', 'happy');
    if (hands[0].doubled) return say('doubled.win', 'happy');
    if (total(round.dealer).sum > 21 && random() < 0.7) return say('good.houseBust', 'happy');
    return say('good.win', oneOf(['happy', 'wink', 'happy'], random));
  }
  if (session.streak <= -4 && random() < 0.6) return say('streak.lose', 'sad');
  if (hands.length > 1) return say(hands.some((hand) => hand.result === 'win') ? 'splitted.mixed' : 'splitted.lose', 'sad');
  if (hands[0].doubled) return say('doubled.lose', 'sad');
  if (hands[0].result === 'bust' && random() < 0.7) return say('good.bust', 'sad');
  return say('good.lose', oneOf(['sad', 'idle'], random));
}

/** Wejście na żywioł: null, gdy ręka była zwyczajna. */
export function cameo(seat, random = Math.random) {
  const { round, notes, session, worst } = seat, { net } = round, bad = sin(notes), streak = Math.abs(session.streak);
  // najmniejsza szansa, z jaką zagrana ręka jednak weszła
  const odds = notes.filter((note) => note.move in LABEL).map((note) => note.win), chance = odds.length ? Math.min(...odds) : 1;
  const params = { net: Math.abs(net), streak, best: bad ? LABEL[bad.best] : '', win: percent(chance) };
  const say = (topic, mood) => ({ topic, mood, params });
  if (worst === 'blunder' && bad && net !== 0) return net > 0 ? say('wild.win', 'smug') : say('wild.lose', 'angry');
  if (net > 0 && chance < 0.27) return say('wild.longshot', 'shock');
  if (net >= 500) return say('wild.big', 'shock');
  if (round.natural && net > 0 && random() < 0.35) return say('wild.natural', 'happy');
  if (net > 0 && streak >= 5 && streak % 3 === 2) return say('wild.streak', 'shock');
  if (net < 0 && streak >= 6 && streak % 3 === 0) return say('wild.slump', 'sad');
  return null;
}

/** Pora dnia zmienia powitania: noc, godziny pracy albo zwykła chwila. */
export function daytime(date = new Date()) {
  const hour = date.getHours(), weekday = date.getDay() >= 1 && date.getDay() <= 5;
  if (hour >= 23 || hour < 5) return 'night';
  return weekday && hour >= 8 && hour < 16 ? 'work' : 'any';
}

export function menuQuip(seat, { first = false, date, random = Math.random } = {}) {
  const time = daytime(date), balance = seat.balance;
  if (first) return { topic: 'menu.first', mood: 'wink' };
  if (seat.playing) return { topic: 'menu.resume', mood: 'smug' };
  if (balance >= 3000 && random() < 0.35) return { topic: 'menu.rich', mood: 'shock', params: { balance: money(balance) } };
  if (balance <= 200 && random() < 0.5) return { topic: 'menu.poor', mood: 'sad' };
  return { topic: time !== 'any' && random() < 0.6 ? `menu.${time}` : 'menu.any', mood: oneOf(['wink', 'happy', 'smug'], random) };
}

export function welcome(seat, { first = false, date, random = Math.random } = {}) {
  const time = daytime(date);
  if (seat.playing) return { topic: 'welcome.resume', mood: 'wink' };
  if (first) return { topic: 'welcome.first', mood: 'wink' };
  return { topic: time !== 'any' && random() < 0.5 ? `welcome.${time}` : 'welcome.any', mood: oneOf(['smug', 'wink', 'happy'], random) };
}

export function summaryQuip(session) {
  const { grade, net } = session, side = net > 0 ? 'Win' : 'Lose';
  if (!grade) return { topic: 'summary.short', mood: 'idle' };
  if (grade === 'S') return { topic: `summary.top${side}`, mood: net > 0 ? 'shock' : 'sad' };
  if (grade === 'A' || grade === 'B') return { topic: `summary.good${side}`, mood: net > 0 ? 'happy' : 'wink' };
  if (grade === 'C') return { topic: `summary.mid${side}`, mood: net > 0 ? 'smug' : 'idle' };
  return { topic: `summary.bad${side}`, mood: net > 0 ? 'shock' : 'angry' };
}

/** 12500 -> "12 500" */
export const money = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
