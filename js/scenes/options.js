/* Ustawienia: panel nad dowolną sceną, także w środku rozdania. Scena pod spodem żyje dalej, tylko jej przyciski milczą. */
import { decorate } from '../art/look.js';
import { small7 } from '../art/font.js';
import { button, iconButton, plaque, switcher, tongues } from '../art/ui.js';
import { audio } from '../core/audio.js';
import { LOUD, prefs } from '../core/prefs.js';
import { DARKER } from '../gfx/palette.js';
import { language, setLanguage, t } from '../i18n/index.js';

/** Szerokość wprost z najwęższego telefonu, więc panel wszędzie wygląda tak samo. STEP: od kreski do kreski na suwaku. */
const W = 168, SIDE = 9, ROW = 23, STEP = 8;
/** Ikony głośności: gdy coś słychać i gdy nie. */
const SIGNS = { music: ['music', 'hush'], effects: ['sound', 'mute'] };
const DEAF = { button: () => ({ hot: false, down: false }), announce() {} };
/** Pełny ekran. Na iPhonie strona nie może o niego poprosić, więc tam tego wiersza nie ma. */
const full = {
  get can() { return Boolean(globalThis.document?.fullscreenEnabled); },
  get on() { return Boolean(globalThis.document?.fullscreenElement); },
  toggle() { (this.on ? document.exitFullscreen() : document.documentElement.requestFullscreen({ navigationUI: 'hide' }))?.catch?.(() => {}); },
};

export class Options {
  /** repaint: co zrobić, gdy zmieniły się ozdoby albo język, a sceny mają je już namalowane. */
  constructor(repaint) { Object.assign(this, { repaint, open: false, held: null, box: null, tracks: {}, before: {} }); }

  show() { this.open = true; this.held = null; }

  /** Zamyka panel. Fałsz: nie był otwarty. */
  fold() { const { open } = this; this.open = false; this.held = null; return open; }

  /** Rysuje scenę, a na niej panel, jeśli jest otwarty. */
  over(scene, s, ui) {
    this.scene = scene;
    scene.draw(s, this.open ? DEAF : ui);
    if (this.open) this.draw(s, ui, scene.game.hover);
  }

  /** Wiersze: nazwa, stan, co robi i pod jakim klawiszem. Suwaki mają samą nazwę. */
  get rows() {
    return [['music'], ['effects'], ['language', language(), () => this.translate(), 'l'], ...(full.can ? [['full', full.on, () => full.toggle(), 'f']] : []),
      ['slow', prefs.slow, () => { prefs.slow = !prefs.slow; }],
      ['festive', prefs.festive, () => { prefs.festive = !prefs.festive; decorate(); this.repaint(); }]];
  }

  /** typed: gracz ma klawiaturę, więc warto mu powiedzieć o skrótach. */
  draw(s, ui, typed) {
    const { rows } = this, h = 58 + rows.length * ROW + (typed ? 12 : 0), x = Math.round((s.w - W) / 2), y = Math.round((s.h - h) / 2), right = x + W - SIDE;
    this.box = [x, y, W, h];
    s.tint(0, 0, s.w, s.h, DARKER, 0.62);
    s.blit(plaque(W, h), x, y);
    small7.center(s, t('options.title'), x + W / 2, y + 9, 'g5');
    s.rect(x + SIDE, y + 20, W - SIDE * 2, 1, 'g1');
    rows.forEach(([name, on, press, key], i) => {
      const top = y + 26 + i * ROW, box = [x + 4, top, W - 8, ROW - 1];
      if (!press) { this.slider(s, ui, name, x + SIDE, top); return; }
      small7.draw(s, t(`options.${name}`), x + SIDE + 1, top + 7, 'i3');
      if (name === 'language') { s.blit(tongues(on, ui.button('option-language', box, t('ui.language'), press, { keys: [key] })), right - 35, top + 1); return; }
      const label = `${t(`options.${name}Label`)}: ${t(on ? 'options.onLabel' : 'options.offLabel')}`;
      s.blit(switcher(on, ui.button(`option-${name}`, box, label, press, { keys: key ? [key] : [], native: name === 'full' })), right - 26, top + 2);
    });
    if (typed) small7.center(s, t('options.keys'), x + W / 2, y + h - 40, 'n5');
    ui.announce(t('options.title'));
    const [bx, by] = [x + W / 2 - 40, y + h - 28];
    s.blit(button({ w: 80, h: 22, label: t('options.done'), small: true, ...ui.button('option-done', [bx, by, 80, 22], t('options.done'), () => this.fold(), { keys: ['escape', 'enter', ','] }) }), bx, by);
  }

  /** Drugi język, od razu wszędzie. Kto akurat coś mówił, mówi to jeszcze raz albo milknie. */
  translate() {
    const { scene } = this;
    setLanguage(language() === 'pl' ? 'en' : 'pl');
    this.repaint();
    if (scene.translated) scene.translated(); else scene.joker?.hush();
  }

  /** Głośność: ikona, która wycisza tylko to jedno, minus, dziesięć kresek do złapania palcem i plus. Nazwa leży nad niskimi kreskami. */
  slider(s, ui, name, left, top) {
    const level = audio.level(name), track = left + 47, say = (way) => t(`options.${way}Label`, { what: t(`options.${name}`), level });
    const press = (id, icon, x, label, act, off = false) => { s.blit(iconButton(icon, ui.button(`${name}-${id}`, [x - 2, top - 1, 23, 22], label, act, { off })), x, top); };
    press('mute', SIGNS[name][level ? 0 : 1], left, say(level ? 'mute' : 'wake'), () => this.silence(name));
    press('less', 'minus', left + 24, say('less'), () => this.set(name, level - 1), !level);
    press('more', 'plus', track + LOUD * STEP + 4, say('more'), () => this.set(name, level + 1), level === LOUD);
    small7.draw(s, t(`options.${name}`), track, top, level ? 'i3' : 'n5');
    for (let i = 0; i < LOUD; i++) {
      const tall = 5 + i, x = track + i * STEP;
      s.rect(x, top + 19 - tall, STEP - 1, tall, 'n0').rect(x + 1, top + 20 - tall, STEP - 3, tall - 2, i < level ? (i < 7 ? 'g3' : 'g4') : 'n3');
    }
    this.tracks[name] = [track, top - 1, LOUD * STEP, ROW - 1];
  }

  /** Wycisza samą muzykę albo same efekty, a potem przywraca tak głośno, jak było. */
  silence(name) {
    const level = audio.level(name);
    if (level) this.before[name] = level;
    this.set(name, level ? 0 : this.before[name] || prefs[name] || LOUD);
  }

  set(name, value) {
    const level = Math.max(0, Math.min(LOUD, value));
    if (level === audio.level(name)) return;
    audio.tune(name, level);
    if (name === 'effects') audio.play('chip');
  }

  /** Suwak łapie się wszędzie, gdzie stoją kreski. Stuknięcie obok panelu go zamyka. */
  tap(x, y) {
    if (!this.box) return; // panel otwarty przed chwilą, jeszcze go nie widać
    const inside = ([left, top, w, h], more = 0) => x >= left - more && x < left + w + more && y >= top && y < top + h;
    if (!inside(this.box)) { this.fold(); return; }
    this.held = Object.keys(this.tracks).find((name) => inside(this.tracks[name], 2)) ?? null;
    this.drag(x);
  }

  drag(x) { if (this.held) this.set(this.held, Math.ceil((x - this.tracks[this.held][0]) / STEP)); }

  drop() { this.held = null; }
}
