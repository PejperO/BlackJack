/* Zapis w przeglądarce. Bez dostępu do pamięci (tryb prywatny) gra działa, tylko nic nie pamięta. */

const KEY = 'blackjack-save'; // inne gry na tej samej domenie mają swoje klucze

export class Store {
  constructor(storage) {
    this.storage = storage;
    this.data = {};
    try { this.data = JSON.parse(storage.getItem(KEY)) || {}; } catch { /* brak zapisu albo uszkodzony */ }
  }

  get(name, fallback) { return this.data[name] ?? fallback; }

  set(changes) {
    Object.assign(this.data, changes);
    try { this.storage.setItem(KEY, JSON.stringify(this.data)); } catch { /* brak miejsca albo tryb prywatny */ }
  }
}

/** Pamięć na czas otwartej strony: do testów i trybu prywatnego. */
export function memory() {
  const map = new Map();
  return { getItem: (key) => map.get(key) ?? null, setItem: (key, value) => { map.set(key, value); } };
}

let shared = null;
export function store() {
  if (!shared) {
    let storage;
    try { storage = globalThis.localStorage; } catch { /* zablokowana */ }
    shared = new Store(storage || memory());
  }
  return shared;
}
