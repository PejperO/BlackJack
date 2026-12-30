/* Zdrapki od Bolca: dwie kwoty i mnożnik. Zawsze wygrywają, bo to prezent, a nie zakład. */
import { secure } from './deck.js';

/** Ratunkowa po bankructwie. Pierwsza danego dnia jest największa, każda następna mniejsza, ale na najniższe stawki starcza zawsze. */
export const HELP = [500, 300, 100];
/** Kombinacje warte dokładnie tyle, ile ma być. */
const RESCUE = {
  500: [[50, 50, 5], [200, 50, 2], [150, 100, 2], [80, 20, 5], [60, 40, 5], [30, 20, 10], [40, 10, 10]],
  300: [[50, 10, 5], [40, 20, 5], [20, 10, 10], [100, 50, 2], [90, 60, 2], [80, 20, 3], [70, 30, 3]],
  100: [[10, 10, 5], [15, 5, 5], [30, 20, 2], [40, 10, 2], [25, 25, 2], [5, 5, 10]],
};
/**
 * [wartość, waga]. Zwykła zdrapka daje od 200 do 6000 monet, średnio 561. Tyle przez 21 rozdań zabiera stół komuś, kto gra na
 * czuja i zawsze za 500, więc przy każdej niższej stawce portfel z czasem rośnie, a karty mogą zostać uczciwe (tools/economy.mjs).
 */
const COINS = [[50, 35], [80, 29], [100, 18], [150, 12], [300, 6]];
const TIMES = [[2, 56], [3, 28], [5, 12], [10, 4]];

function pick(table, random) {
  let at = random(table.reduce((sum, [, weight]) => sum + weight, 0));
  return table.find(([, weight]) => (at -= weight) < 0)[0];
}

/** kind: 'rescue' albo 'bonus', fallen: które to już dziś bankructwo, licząc od zera. */
export function ticket(kind, fallen = 0, random = secure) {
  const list = RESCUE[HELP[Math.min(fallen, HELP.length - 1)]];
  const [a, b, times] = kind === 'rescue' ? list[random(list.length)] : [pick(COINS, random), pick(COINS, random), pick(TIMES, random)];
  return { kind, fields: [a, b, times], total: (a + b) * times };
}
