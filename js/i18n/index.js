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

/** Numery kwestii, które już padły, osobno dla tematu i języka. Pamiętane między wizytami, bo kto wpada na pięć minut, słyszałby w kółko te same. */
const said = () => store('blackjack-said');

/** Kwestia Bolca na temat. Żadna nie wraca, póki nie padną wszystkie. pick wybiera z numerów, które zostały. */
function tell(topic, params, pick) {
  const lines = find(`say.${topic}`), key = `${language()}.${topic}`;
  if (!Array.isArray(lines)) throw new Error(`Bolec nie ma tematu: ${topic}`);
  let used = [said().get(key)].flat().filter((i) => i in lines);
  const left = () => [...lines.keys()].filter((i) => !used.includes(i));
  if (!left().length) used = lines.length > 1 ? used.slice(-1) : []; // nowa kolejka nie zaczyna się od tej, która padła przed chwilą
  const i = pick(left());
  said().set({ [key]: [...used.filter((n) => n !== i), i] });
  return fill(lines[i], params);
}

/** Losowa kwestia z tematu. */
export const quip = (topic, params, random = Math.random) => tell(topic, params, (left) => left[Math.floor(random() * left.length)]);

/** Pierwsza kwestia z tematu, najlepsza na pierwszy raz. */
export const opener = (topic, params) => tell(topic, params, () => 0);

/** Nowa kartoteka: Bolec zaczyna od początku. */
export function forgetLines() { said().data = {}; said().set({}); }
