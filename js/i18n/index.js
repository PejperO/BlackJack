/* Teksty po polsku i angielsku. Klucze to ścieżki, np. t('ui.deal'), a {nazwa} zamienia się na podaną wartość. */
import { store } from '../core/store.js';
import { en } from './en.js';
import { pl } from './pl.js';

export const BOOKS = { pl, en };
let lang = null;

/** Wybrany język, a za pierwszym razem język przeglądarki. */
export function language() {
  lang ||= store().get('lang') || (/^pl\b/i.test(globalThis.navigator?.language || 'pl') ? 'pl' : 'en');
  return lang;
}

export function setLanguage(next) {
  lang = next;
  store().set({ lang });
  if (globalThis.document) { document.documentElement.lang = next; document.title = t('ui.title'); }
}

export const find = (path, book = BOOKS[language()]) => path.split('.').reduce((node, key) => node?.[key], book);
export const fill = (text, params = {}) => text.replace(/\{(\w+)\}/g, (all, name) => params[name] ?? all);

export function t(path, params) {
  const text = find(path);
  if (typeof text !== 'string') throw new Error(`Brak tekstu: ${path}`);
  return fill(text, params);
}

/** Dzień z zapisu, np. '2026-12-29', po ludzku: 29 gru 2026. */
export const dayName = (day) => new Intl.DateTimeFormat(language() === 'pl' ? 'pl' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${day}T12:00`));

/** Pierwsza kwestia z tematu. */
export const opener = (topic, params) => fill(find(`say.${topic}`)[0], params);

const bags = new Map();
/** Losuje kwestię Bolca. Żadna nie wraca, póki nie padną wszystkie z tematu. */
export function quip(topic, params, random = Math.random) {
  const lines = find(`say.${topic}`), key = `${language()}.${topic}`;
  if (!Array.isArray(lines)) throw new Error(`Bolec nie ma tematu: ${topic}`);
  let bag = bags.get(key);
  if (!bag?.length) {
    const last = bag?.last;
    bag = lines.map((_, i) => i).sort(() => random() - 0.5);
    // pierwsza z nowego worka nie może być tą, która padła przed chwilą
    if (bag.length > 1 && bag.at(-1) === last) bag.reverse();
    bags.set(key, bag);
  }
  bag.last = bag.pop();
  return fill(lines[bag.last], params);
}
