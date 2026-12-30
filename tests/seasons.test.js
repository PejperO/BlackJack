/* Pory roku i święta: czy ozdoby wieszają się w dobrym dniu i czy nic nimi nie zasłaniamy. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { almanac } from '../js/game/calendar.js';
import { find } from '../js/i18n/index.js';
import { Menu } from '../js/scenes/menu.js';
import { Stage, play, sit, tidy } from './stage.js';

test('ozdoby wieszają się w dobrym dniu', () => {
  const on = (...date) => { const { season, ...feasts } = almanac(new Date(...date)); return [season, ...Object.keys(feasts).filter((name) => feasts[name])].join(' '); };
  assert.equal(on(2026, 11, 19, 12), 'winter');
  assert.equal(on(2026, 11, 24, 18), 'winter xmas');
  assert.equal(on(2026, 11, 31, 4), 'winter xmas');
  assert.equal(on(2026, 11, 31, 23), 'winter xmas newyear');
  assert.equal(on(2027, 0, 1, 0, 5), 'winter xmas newyear');
  assert.equal(on(2027, 0, 2, 3), 'winter xmas newyear', 'noworoczna noc trwa do rana');
  assert.equal(on(2027, 0, 2, 12), 'winter xmas');
  assert.equal(on(2027, 0, 7, 12), 'winter');
  assert.equal(on(2027, 1, 14, 12), 'winter valentine');
  assert.equal(on(2028, 1, 29, 12), 'winter');
  assert.equal(on(2027, 2, 1, 12), 'spring');
  assert.equal(on(2027, 5, 21, 12), 'summer');
  assert.equal(on(2026, 9, 31, 20), 'autumn halloween');
  assert.equal(on(2026, 10, 1, 12), 'autumn');
  for (const season of ['winter', 'spring', 'summer', 'autumn']) assert.ok(find(`say.menu.seasons.${season}`).length > 2);
});

test('menu i stół działają w każde święto, na telefonie i na komputerze', async () => {
  for (const date of [new Date(2026, 11, 31, 23), new Date(2026, 9, 31, 20), new Date(2027, 1, 14, 12), new Date(2027, 6, 1, 12), new Date(2027, 3, 1, 12)]) {
    for (const device of [['stary mały', 320, 460, 2], ['laptop', 1366, 650, 1]]) {
      const menu = new Stage(device, { date });
      menu.open(Menu);
      await menu.run(3, { draw: 6 });
      // świecę da się zdmuchnąć, także tę w dyni
      const { candles, at } = menu.scene, [[x, y]] = at.candles;
      menu.scene.tap(x + 5, y + 4);
      assert.deepEqual(candles.lit, [0, 1]);
      menu.draw();
      const table = await sit('10♠ 6♥ 9♦ 10♣ 10♥', { device, date });
      await play(table, 'deal', 'stand');
      tidy(table);
    }
  }
});
