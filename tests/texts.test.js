import assert from 'node:assert/strict';
import { test } from 'node:test';
import { royal10, small7 } from '../js/art/font.js';
import { layoutSpeech } from '../js/art/ui.js';
import { CARD_H } from '../js/art/cards.js';
import { BOOKS } from '../js/i18n/index.js';
import { tableLayout } from '../js/scenes/layout.js';
import { DEVICES, screenOf } from './devices.js';

/** Wszystkie teksty jako [ścieżka, tekst]. */
const walk = (node, path = '') => (typeof node === 'string' ? [[path, node]] : Object.entries(node).flatMap(([key, next]) => walk(next, path ? `${path}.${key}` : key)));
const params = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const sample = { sum: '16', up: '10', bust: '62', house: '42', best: 'DOUBLE', book: 'STAND', rival: 'STAND', ins: '31', net: '1250', streak: '5', win: '21', n: '21', total: '1000', balance: '12 500', left: '21', next: '777' };
const filled = (text) => text.replace(/\{(\w+)\}/g, (_, name) => sample[name] ?? '100');

test('oba języki mają te same klucze, a dialogów jest dużo', () => {
  const shape = (node, path = '') => (typeof node === 'string' ? [path] : Array.isArray(node) ? [`${path}[]`] : Object.entries(node).flatMap(([key, next]) => shape(next, `${path}.${key}`)));
  assert.deepEqual(shape(BOOKS.en).sort(), shape(BOOKS.pl).sort());
  for (const [lang, book] of Object.entries(BOOKS)) {
    const lines = walk(book.say).map(([, text]) => text);
    assert.ok(lines.length > 280, `${lang}: ${lines.length} kwestii`);
    assert.equal(new Set(lines).size >= lines.length - 2, true, `${lang}: powtórzone kwestie`);
  }
});

test('parametry w tekstach są znane, a w interfejsie takie same w obu językach', () => {
  for (const [path, text] of walk(BOOKS.pl.say).concat(walk(BOOKS.en.say))) for (const name of params(text)) assert.ok(name in sample, `${path}: {${name}}`);
  const en = new Map(walk({ ...BOOKS.en, say: {} }));
  // tytuły kafelków to warianty długości, więc może ich być różna liczba
  for (const [path, text] of walk({ ...BOOKS.pl, say: {} })) if (!/^menu\.\w+\.0/.test(path)) assert.deepEqual(params(en.get(path)), params(text), path);
});

test('czcionki mają wszystkie potrzebne znaki', () => {
  for (const [lang, book] of Object.entries(BOOKS)) {
    for (const [path, text] of walk(book)) {
      if (path.startsWith('voice') || /Label$|^ui\.(title|sound|music|language|site|odds|best|skip|chip|clear)|^ticket\.wait/.test(path)) continue; // tylko dla czytnika ekranu
      const font = path.startsWith('banner') || /^menu\.\w+\.0/.test(path) ? royal10 : small7;
      for (const ch of filled(text).replaceAll('*', '')) assert.ok(ch === ' ' || font.glyphs.has(ch), `${lang} ${path}: brak znaku "${ch}" w "${text}"`);
    }
  }
});

test('gwiazdki się domykają', () => {
  for (const book of Object.values(BOOKS)) {
    for (const [path, text] of walk(book.say)) {
      assert.equal((text.match(/\*/g) || []).length % 2, 0, `${path}: ${text}`);
      const words = layoutSpeech(filled(text), 94).lines.flat();
      assert.ok(words.every((word) => !word.text.includes('*')), path);
      assert.ok(words.some((word) => !word.strong) || words.length < 6, `${path}: całe zdanie wyróżnione: ${text}`);
    }
  }
});

test('dymki mieszczą się na najmniejszym telefonie', () => {
  for (const [lang, book] of Object.entries(BOOKS)) {
    for (const [path, text] of walk(book.say)) {
      const tight = layoutSpeech(filled(text), 82).lines.length, usual = layoutSpeech(filled(text), 96).lines.length;
      assert.ok(tight <= 4 && usual <= 4, `${lang} ${path}: ${tight} wierszy na 82 px, ${usual} na 96 px: ${text}`);
    }
  }
});

test('żadna kwestia przy stole nie zasłania sumy kart gracza', () => {
  for (const device of DEVICES) {
    const { side, playerY, bubble } = tableLayout(screenOf(device));
    if (side) continue; // suma leży wtedy obok kart
    for (const [lang, { say: { menu, summary, folder, shop, ...table } }] of Object.entries(BOOKS)) {
      for (const [path, text] of walk(table)) {
        const top = bubble.bottom - layoutSpeech(filled(text), bubble.width).height - 14;
        assert.ok(top >= playerY + CARD_H + 5, `${device[0]}, ${lang} ${path}: dymek o ${playerY + CARD_H + 5 - top} px za wysoki: ${text}`);
      }
    }
  }
});
