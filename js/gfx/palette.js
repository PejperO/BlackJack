/*
 * Paleta "royal casino". Cała gra jest rysowana wyłącznie tymi kolorami.
 *
 * Kolory są ułożone w rampy od najciemniejszego do najjaśniejszego. Cień i światło to przejście
 * o stopień w dół albo w górę rampy, a nie przezroczystość, więc nic nie wychodzi poza paletę.
 */

export const RAMPS = {
  // śliwkowa noc: kontury, cienie, tło
  n: ['#130a1a', '#211129', '#35193f', '#50285a', '#75457c', '#a473a3'],
  // burgundowy aksamit
  r: ['#380a20', '#5c0f2a', '#8a1934', '#b92b3e', '#e04f4b', '#f7936f'],
  // stare złoto i światło świec
  g: ['#4c2614', '#874a19', '#c27c22', '#eeb03a', '#fcd86a', '#fff4bb'],
  // szmaragdowe sukno
  e: ['#07211f', '#0c372f', '#125140', '#1b6e4e', '#389662', '#7fca84'],
  // drewno
  w: ['#22100f', '#3c1c17', '#5f3022', '#8a4c2e', '#b87643', '#dca767'],
  // kość słoniowa: karty, papier, twarze
  i: ['#7d5a58', '#b68f7a', '#e2c7a0', '#f7e8c8', '#fffaec'],
  // królewski granat
  b: ['#12102f', '#1f2052', '#333a85', '#5470c2', '#97bdec'],
  // skóra
  s: ['#a85f4a', '#dd946d', '#f6bf92', '#ffe0ba'],
};

/** Nazwa koloru -> indeks. 0 to przezroczystość. */
export const C = { _: 0 };
/** Indeks -> [r, g, b] */
export const RGB = [[0, 0, 0]];

for (const [ramp, colors] of Object.entries(RAMPS)) {
  colors.forEach((hex, i) => {
    C[ramp + i] = RGB.length;
    RGB.push([1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)));
  });
}

export const COLORS = RGB.length;

/** Tabela przejść: domyślnie każdy kolor zostaje sobą. */
export function lut(change = {}) {
  const table = new Uint8Array(256).map((_, i) => i);
  for (const [from, to] of Object.entries(change)) table[C[from]] = C[to];
  return table;
}

function step(by, ends) {
  const table = lut();
  for (const [ramp, colors] of Object.entries(RAMPS)) {
    colors.forEach((_, i) => {
      const to = i + by;
      table[C[ramp + i]] = colors[to] ? C[ramp + to] : ends(ramp, i);
    });
  }
  return table;
}

/** Stopień ciemniej; najciemniejsze schodzą do śliwkowej nocy. */
export const DARKER = step(-1, (ramp) => (ramp === 'n' ? C.n0 : C.n1));
/** Dwa stopnie ciemniej. */
export const DARKEST = DARKER.map((c) => DARKER[c]);
/** Stopień jaśniej; najjaśniejsze zostają. */
export const LIGHTER = step(1, (ramp, i) => C[ramp + i]);
/** Wszystko na biało: błysk trafienia. */
export const FLASH = lut().map((c) => (c ? C.i4 : 0));

/** Podmiana całej rampy, np. koloru sukna albo stroju: swap({ e: 'r' }). */
export function swap(pairs) {
  const table = lut();
  for (const [from, to] of Object.entries(pairs)) {
    const last = RAMPS[to].length - 1;
    RAMPS[from].forEach((_, i) => { table[C[from + i]] = C[to + Math.min(i, last)]; });
  }
  return table;
}
