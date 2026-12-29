/* Losowy gracz: klika byle co, obraca telefon w trakcie i pogania karty, a rachunek i tak musi się zgadzać. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEVICES, WIDE } from './devices.js';
import { calm, sit, tidy } from './stage.js';

const HANDS = 120;
const devices = [...DEVICES, ...WIDE], pick = (list) => list[Math.floor(Math.random() * list.length)], chance = (p) => Math.random() < p;

for (const school of [false, true]) {
  test(`${HANDS} losowych rąk ${school ? 'w Szkółce' : 'na żywioł'}`, async () => {
    const stage = await sit([], { school, balance: 5000, bet: 100 }), { seat } = stage.game, start = seat.balance;
    let gifts = 0;
    for (let step = 0; seat.session.count < HANDS; step++) {
      assert.ok(step < 9000, `gra utknęła w fazie ${stage.scene.phase}`);
      if (chance(0.03)) stage.resize(pick(devices));
      if (chance(0.3)) stage.draw();
      const { scene } = stage, can = (...ids) => ids.filter((id) => stage.can(id));
      if (scene.phase === 'busy' || stage.game.time < scene.guard) {
        if (chance(0.2)) scene.rush();
        await stage.run(0.15);
      } else if (scene.paper) {
        const before = seat.balance;
        stage.press('auto');
        await stage.until(({ paper }) => paper.complete);
        stage.press('take');
        await stage.until(({ paper }) => !paper);
        gifts += seat.balance - before;
        await stage.run(0.2);
      } else if (scene.phase === 'insurance') stage.press(pick(['insure', 'decline']));
      else if (scene.phase === 'play') stage.press(pick(can('hit', 'stand', 'stand', 'double', 'split', 'split')));
      else {
        if (chance(0.5)) await stage.until(calm);
        if (scene.paper) continue;
        if (!scene.clock.busy) {
          tidy(stage, `ręka ${seat.session.count}`);
          assert.equal(seat.balance, start + gifts + seat.session.net, `ręka ${seat.session.count}: rachunek sesji`);
          if (chance(0.5)) stage.press(pick(can('chip-10', 'chip-50', 'chip-100', 'chip-500', 'bet-clear')));
        }
        stage.press(pick(can('deal', 'deal', 'deal', 'ticket')));
      }
    }
  });
}
