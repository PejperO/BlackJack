/* Powtórka: układa karty z pomyłek, po błędzie czeka na dobry ruch, a portfel i liczby w teczce zostawia w spokoju. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LENGTH, plan, situation } from '../js/game/drill.js';
import { Round } from '../js/game/round.js';
import { SHEET, locate } from '../js/game/strategy.js';
import { Drill } from '../js/scenes/drill.js';
import { Stage } from './stage.js';

test('każde pole ściągi da się ułożyć z kart, a pomyłki wracają tyle razy, ile trzeba do skreślenia', () => {
  for (let field = 0; field < SHEET.length * 10; field++) {
    const round = new Round({ bet: 10, deck: situation(field) });
    round.start();
    if (round.phase === 'insurance') round.insure(false);
    assert.equal(round.phase, 'play', `pole ${field}: jest co zagrać`);
    const { row, column } = locate(round.hand.cards, round.up, round.options());
    assert.equal(row * 10 + column, field);
  }
  const list = plan({ 73: 3, 88: 2, 125: 1 });
  assert.equal(list.length, LENGTH);
  assert.deepEqual([73, 88, 125].map((field) => list.filter((other) => other === field).length), [3, 2, 1]);
  assert.ok(list.every((field, i) => field !== list[i - 1]), `dwa razy z rzędu to samo: ${list}`);
});

test('cała powtórka: po pomyłce trzeba kliknąć dobry ruch, a zmienia się tylko lista do poćwiczenia', async () => {
  const stage = new Stage(undefined, { ledger: { decisions: 9, right: 5, owed: { 73: 3, 88: 1 } } }), { seat, seat: { ledger } } = stage.game;
  const numbers = () => [seat.balance, seat.played, seat.tickets, seat.session.count, ledger.decisions, ledger.right, ledger.hands, ledger.earned], before = numbers();
  const scene = stage.open(Drill, { back: 'table' });
  await stage.run(2);
  assert.ok(stage.says('drill.hello'));
  stage.press('start');
  for (let i = 0; i < LENGTH; i++) {
    await stage.until(({ phase }) => phase === 'play');
    assert.equal(scene.choices().advice, null, 'przed ruchem nie ma procentów ani korony');
    const { best, moves } = scene.seat.advice;
    if (i === 4) {
      const worst = Object.keys(moves).sort((a, b) => moves[a].ev - moves[b].ev)[0];
      stage.press(worst);
      await stage.run(0.5);
      assert.equal(scene.choices().wanted, best, 'korona pokazuje dobry ruch');
      stage.press(worst);
      assert.equal(scene.phase, 'play', 'zły ruch nie puszcza dalej');
    }
    stage.press(best);
  }
  await stage.until(({ ending }) => ending);
  await stage.run(1);
  assert.deepEqual(scene.marks, Array.from({ length: LENGTH }, (_, i) => i !== 4));
  assert.deepEqual(Object.keys(ledger.owed), [String(scene.fields[4])], 'na liście została tylko pomyłka z tej powtórki');
  assert.deepEqual(numbers(), before);
  stage.press('back');
  assert.deepEqual(stage.visited.at(-1), ['table', { school: true }]);
});
