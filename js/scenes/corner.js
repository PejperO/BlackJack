/* Ikony w prawym górnym rogu: dźwięk, ustawienia, wyjście, ściąga i język. Wspólne dla wszystkich scen. */
import { iconButton, tongues } from '../art/ui.js';
import { audio } from '../core/audio.js';
import { language, setLanguage, t } from '../i18n/index.js';

/** Pole do trafienia palcem jest większe niż rysunek: sięga krawędzi ekranu. */
const reach = (x, top, w, last = false) => [x - 1, top - 4, w + (last ? 5 : 2), 25];

/**
 * [right, top]: prawy górny róg na ikony. exit: co zrobić po wyjściu, exitLabel: jego opis, sheet: otwiera ściągę, fresh: ściągi nikt
 * jeszcze nie widział, onLanguage: co po zmianie języka, typing: litery służą teraz do pisania, więc nie są skrótami.
 */
export function corner(s, ui, game, [right, top], { exit = null, exitLabel = t('ui.menuLabel'), sheet = null, fresh = false, onLanguage = null, typing = false } = {}) {
  const { silent } = audio, keys = (letter) => ({ keys: typing ? [] : [letter] });
  game.typing = typing; // skróty M i G działają wszędzie, więc trzyma je main.js
  let x = right - 19;
  s.blit(iconButton(silent ? 'mute' : 'sound', ui.button('sound', reach(x, top, 19, true), t(silent ? 'ui.soundOff' : 'ui.soundOn'), () => audio.toggle())), x, top);
  x -= 21;
  s.blit(iconButton('gear', ui.button('options', reach(x, top, 19), t('options.openLabel'), () => game.options.show(), keys(','))), x, top);
  if (exit) {
    x -= 21;
    s.blit(iconButton('exit', ui.button('exit', reach(x, top, 19), exitLabel, exit, { keys: ['escape'] })), x, top);
  }
  if (sheet) {
    x -= 21;
    const state = ui.button('sheet', reach(x, top, 19), t('sheet.openLabel'), sheet, keys('t'));
    s.blit(iconButton('sheet', { ...state, hot: state.hot || (fresh && game.time % 2.2 < 0.22) }), x, top);
  }
  if (onLanguage) {
    x -= 37;
    const now = language(), state = ui.button('language', reach(x, top, 35), t('ui.language'), () => { setLanguage(now === 'pl' ? 'en' : 'pl'); onLanguage(); }, keys('l'));
    s.blit(tongues(now, state), x, top);
  }
}
