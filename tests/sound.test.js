/* Wyłączniki dźwięku, cały dźwięk i sama muzyka, oraz panel ustawień. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { find, language } from '../js/i18n/index.js';
import { Menu } from '../js/scenes/menu.js';
import { DEVICES } from './devices.js';
import { Stage, play, sit } from './stage.js';

const KEY = 'blackjack-sound', saved = new Map();
globalThis.localStorage = { getItem: (key) => saved.get(key) ?? null, setItem: (key, value) => { saved.set(key, value); } };
let copy = 0;
/** Dźwięk po ponownym otwarciu gry: moduł czyta zapis przy wczytaniu. */
const reopen = async () => (await import(`../js/core/audio.js?copy=${copy++}`)).audio;

test('muzykę wycisza się osobno, a głośnik pamięta, czy grała', async () => {
  let audio = await reopen();
  assert.deepEqual([audio.on, audio.tuned], [true, true], 'na dzień dobry gra wszystko');
  audio.toggleMusic();
  assert.deepEqual([audio.on, audio.tuned], [true, false], 'zostają efekty');
  audio = await reopen();
  assert.deepEqual([audio.on, audio.tuned], [true, false], 'także po ponownym otwarciu');
  audio.toggle();
  assert.deepEqual([audio.on, audio.tuned], [false, false], 'cisza');
  audio = await reopen();
  audio.toggle();
  assert.deepEqual([audio.on, audio.tuned], [true, false], 'muzyka dalej wyłączona');
  audio.toggle();
  audio.toggleMusic();
  assert.deepEqual([audio.on, audio.tuned], [true, true], 'nuta włącza wszystko');
});

test('dawny zapis wyłączonego dźwięku i śmieci w zapisie', async () => {
  for (const [word, on, tuned] of [['off', false, false], ['fx', true, false], ['all', true, true], ['constructor', true, true], ['', true, true]]) {
    saved.set(KEY, word);
    const audio = await reopen();
    assert.deepEqual([audio.on, audio.tuned], [on, tuned], word);
  }
});

test('ustawienia: suwaki, ozdoby i panel, który zasłania przyciski sceny', async () => {
  saved.clear();
  const { audio } = await import('../js/core/audio.js'), { prefs } = await import('../js/core/prefs.js'), { feast } = await import('../js/art/look.js');
  const stage = new Stage(DEVICES[0], { date: new Date(2026, 11, 24, 20) });
  audio.set(true, true);
  stage.open(Menu);
  await stage.run(0.5);
  stage.press('options');
  assert.ok(stage.can('option-done') && !stage.spots.has('tile-wild'), 'pod panelem nic się nie klika');
  const { options } = stage.game, [x, y] = options.tracks.music, levels = () => [audio.level('music'), audio.level('effects')];
  stage.press('music-less');
  assert.deepEqual(levels(), [9, 10], 'ścisza samą muzykę');
  stage.press('music-mute');
  assert.deepEqual([...levels(), audio.silent], [0, 10, false], 'zostają same efekty');
  stage.press('music-mute');
  assert.deepEqual(levels(), [9, 10], 'i wraca tak głośno, jak była');
  options.tap(x - 2, y + 5);
  assert.ok(!audio.tuned, 'na początku suwaka muzyka milknie');
  options.drag(x + 35, y + 5);
  options.drop();
  assert.deepEqual(levels(), [5, 10]);
  assert.ok(feast.xmas);
  stage.press('option-festive');
  assert.deepEqual([feast.xmas, feast.season, prefs.festive], [false, 'winter', false], 'ozdoby znikają, a śnieg za oknem zostaje');
  stage.press('option-festive');
  options.tap(3, 3);
  assert.ok(stage.can('tile-wild') && feast.xmas, 'stuknięcie obok panelu go zamyka');
  stage.press('sound');
  assert.deepEqual([...levels(), audio.silent], [0, 0, true], 'głośnik w rogu wycisza wszystko');
  stage.press('sound');
  assert.deepEqual(levels(), [5, 10]);
});

test('język zmieniony w środku ręki: rada Bolca wraca po angielsku, a karty leżą, jak leżały', async () => {
  const stage = await sit('10♠ 6♥ 6♦ 10♦ 5♣', { school: true });
  await play(stage, 'deal');
  const { scene, game: { seat } } = stage, cards = scene.hands[0].cards.length, advice = scene.joker.text;
  stage.press('options');
  stage.press('option-language');
  stage.press('option-done');
  assert.deepEqual([language(), scene.hands[0].cards.length, seat.playing], ['en', cards, true]);
  assert.ok(scene.joker.text !== advice && scene.joker.text === scene.tip.text && stage.can('stand'));
  assert.ok(scene.hands[0].note.startsWith(find('ui.bust')), scene.hands[0].note);
});
