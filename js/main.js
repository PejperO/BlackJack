/* Start gry: pętla, przejścia między scenami, wejście i panel testu stylu. */
import { curtain } from './art/room.js';
import { iconButton } from './art/ui.js';
import { audio } from './core/audio.js';
import { ease } from './core/anim.js';
import { Hotspots } from './core/hotspots.js';
import { Screen } from './core/screen.js';
import { swap } from './gfx/palette.js';
import { Gallery } from './scenes/gallery.js';
import { Menu } from './scenes/menu.js';
import { Table } from './scenes/table.js';

const canvas = document.getElementById('screen');
const screen = new Screen(canvas);
const ui = new Hotspots(document.getElementById('controls'), screen, { onPress: () => { audio.unlock(); audio.play('click'); } });
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const game = {
  time: 0,
  quake: null,
  /** Wstrząs ekranu; wyłączony, gdy ktoś prosi system o mniej ruchu. */
  shake(force, seconds) { if (!calm.matches) this.quake = { force, left: seconds, all: seconds }; },
  /** Przejście za kotarą: zasłania, podmienia scenę, odsłania. */
  go(name, options) {
    if (this.change) return;
    audio.play('curtain');
    this.change = { name, options, age: 0, done: false };
  },
};
const scenes = { menu: new Menu(game), table: new Table(game), gallery: new Gallery(game) };
let current = scenes.menu, name = 'menu', drape, last = 0, touched = 0;

function resize() {
  for (const scene of Object.values(scenes)) scene.resize(screen);
  drape = curtain(Math.round(screen.w * 0.58), screen.h, 2.4);
}
screen.onResize(resize);
resize();
current.enter();

function transition(dt) {
  const { change } = game;
  if (!change) return 0;
  change.age += dt;
  if (!change.done && change.age > 0.38) {
    change.done = true;
    current.leave();
    name = change.name;
    current = scenes[name];
    current.enter(change.options);
  }
  if (change.age > 0.95) game.change = null;
  return change.age < 0.38 ? ease.out(change.age / 0.38) : 1 - ease.inOut(Math.min(1, Math.max(0, (change.age - 0.46) / 0.49)));
}

function frame(now) {
  requestAnimationFrame(frame);
  // gdy nic się nie dzieje, wystarczy 20 klatek na świece i oddech kota
  if (!current.busy && !game.change && now - touched > 900 && now - last < 48) return;
  const dt = Math.min(0.05, (now - last) / 1000), s = screen.surface;
  last = now;
  game.time += dt;
  const closed = transition(dt);
  ui.enabled = !game.change;
  current.update(dt);
  ui.begin();
  current.draw(s, ui);
  const sound = ui.button('sound', [s.w - 23, 4, 19, 19], audio.on ? 'Wycisz' : 'Włącz dźwięk', () => audio.toggle(), { keys: ['m'] });
  s.blit(iconButton(audio.on ? 'sound' : 'mute', sound), s.w - 23, 4);
  if (name !== 'menu') s.blit(iconButton('exit', ui.button('exit', [s.w - 44, 4, 19, 19], 'Wróć do menu', () => game.go('menu'), { keys: ['escape'] })), s.w - 44, 4);
  ui.end();
  if (closed) {
    const away = Math.round(drape.w * (1 - closed));
    s.blit(drape, -away, 0).blit(drape, s.w - drape.w + away, 0, { flipX: true });
  }
  let dx = 0, dy = 0;
  if (game.quake) {
    const { force, all } = game.quake, now2 = (game.quake.left -= dt) / all;
    if (now2 <= 0) game.quake = null;
    else [dx, dy] = [0, 0].map(() => Math.round((Math.random() * 2 - 1) * force * now2));
  }
  screen.present(dx, dy);
}
requestAnimationFrame(frame);

addEventListener('pointerdown', () => { touched = performance.now(); audio.unlock(); });
addEventListener('pointermove', () => { touched = performance.now(); });
addEventListener('keydown', () => { touched = performance.now(); audio.unlock(); });
canvas.addEventListener('pointerdown', (event) => { if (!game.change) current.tap(...screen.point(event)); });

// ---------- panel testu stylu, zniknie w gotowej grze ----------
const FELTS = { green: null, red: swap({ e: 'r' }), blue: swap({ e: 'b' }), plum: swap({ e: 'n' }) };
document.getElementById('lab').addEventListener('click', ({ target }) => {
  const { go, page, school, fx, felt } = target.dataset;
  if (go) game.go(go, { page, school: school === '1' });
  if (felt) { scenes.table.felt = FELTS[felt]; scenes.table.resize(screen); if (name !== 'table') game.go('table', { school: true }); }
  if (fx && name === 'table') scenes.table.preview(fx);
  else if (fx) { game.go('table', { school: true }); setTimeout(() => scenes.table.preview(fx), 1100); }
  if (target.tagName === 'BUTTON') target.closest('details').open = false;
});
