/* Zdrapki od Bolca: dwie kwoty i mnożnik. Zawsze wygrywają, bo to prezent, a nie zakład. */
import { secure } from './deck.js';

/** Kombinacje warte równo 1000, na nowy start po bankructwie. */
const RESCUE = [[100, 100, 5], [50, 50, 10], [300, 200, 2], [400, 100, 2], [150, 50, 5], [80, 20, 10], [60, 40, 10], [20, 180, 5], [250, 250, 2]];
/** [wartość, waga] */
const COINS = [[10, 30], [20, 30], [30, 18], [50, 14], [100, 8]];
const TIMES = [[2, 56], [3, 28], [5, 12], [10, 4]];

function pick(table, random) {
  let at = random(table.reduce((sum, [, weight]) => sum + weight, 0));
  return table.find(([, weight]) => (at -= weight) < 0)[0];
}

export function ticket(kind, random = secure) {
  const [a, b, times] = kind === 'rescue' ? RESCUE[random(RESCUE.length)] : [pick(COINS, random), pick(COINS, random), pick(TIMES, random)];
  return { kind, fields: [a, b, times], total: (a + b) * times };
}
