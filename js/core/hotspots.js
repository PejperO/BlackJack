/*
 * Przyciski gry to prawdziwe, przezroczyste <button> położone nad płótnem: działa klawiatura, czytnik ekranu
 * i dotyk, a wygląd rysuje scena. Scena woła button() w każdej klatce; niezawołane znikają.
 */

/** O tyle CSS px palec może się zsunąć z przycisku przed puszczeniem. */
const SLIP = 10;
/** Tyle ms po stuknięciu przeglądarka potrafi dosłać kliknięcie za ten sam palec. */
const ECHO = 700;

export class Hotspots {
  /** on: { hover, down, press } wołane przy najechaniu, dotknięciu i zadziałaniu przycisku. voice: element czytany na głos. */
  constructor(root, screen, voice, on = {}) {
    Object.assign(this, { root, screen, voice, on, spots: new Map(), enabled: true, tapped: -ECHO });
    addEventListener('keydown', (event) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      const key = event.key.toLowerCase(), focused = root.contains(document.activeElement);
      // Enter i spacja na wybranym tabulatorem przycisku mają zadziałać na nim
      if (focused && (key === 'enter' || key === ' ')) return;
      for (const spot of this.spots.values()) {
        if (!spot.keys.includes(key) || spot.off) continue;
        event.preventDefault();
        spot.flash = performance.now() + 110;
        this.press(spot);
        return;
      }
    });
  }

  begin() { for (const spot of this.spots.values()) spot.used = false; }

  /** href zamienia przycisk w odnośnik do innej strony. */
  button(id, [x, y, w, h], label, action, { off = false, keys = [], href = '' } = {}) {
    let spot = this.spots.get(id);
    if (!spot) {
      spot = { el: this.create(href), down: false, hot: false, flash: 0, box: '' };
      this.listen(spot);
      this.root.append(spot.el);
      this.spots.set(id, spot);
    }
    const { unit } = this.screen, box = [x, y, w, h].map((v) => `${Math.round(v * unit * 100) / 100}px`).join(' ');
    if (spot.box !== box) {
      spot.box = box;
      [spot.el.style.left, spot.el.style.top, spot.el.style.width, spot.el.style.height] = box.split(' ');
    }
    if (spot.label !== label) { spot.label = label; spot.el.setAttribute('aria-label', label); }
    if (spot.off !== off) { spot.off = off; spot.el.disabled = off; if (off) spot.hot = spot.down = false; }
    Object.assign(spot, { used: true, action, keys });
    return { hot: !off && spot.hot, down: !off && (spot.down || spot.flash > performance.now()) };
  }

  create(href) {
    const el = document.createElement(href ? 'a' : 'button');
    if (href) Object.assign(el, { href, target: '_blank', rel: 'noopener' });
    else el.type = 'button';
    return el;
  }

  /**
   * Palec działa od razu przy puszczeniu, bo gdy dotykają dwa naraz, przeglądarka nie wysyła kliknięcia za żaden z nich.
   * Mysz, klawiatura, czytnik ekranu i odnośniki zostają przy zwykłym kliknięciu.
   */
  listen(spot) {
    const { el } = spot;
    el.addEventListener('pointerup', (event) => {
      if (event.pointerType === 'mouse' || el.href || !spot.down || !this.over(el, event)) return;
      this.tapped = performance.now();
      this.press(spot);
    });
    el.addEventListener('click', (event) => {
      const echo = !el.href && performance.now() - this.tapped < ECHO; // ten palec już zadziałał
      if (!echo) this.press(spot);
      // po kliknięciu fokus wraca do gry, żeby skróty z klawiatury działały dalej
      if (event.detail) el.blur();
    });
    el.addEventListener('pointerdown', () => { spot.down = true; this.on.down?.(); });
    for (const type of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(type, () => { spot.down = false; });
    el.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') { spot.hot = true; this.on.hover?.(); } });
    el.addEventListener('pointerleave', () => { spot.hot = false; });
    el.addEventListener('focus', () => { if (el.matches(':focus-visible')) this.on.hover?.(); });
    el.addEventListener('contextmenu', (event) => event.preventDefault());
  }

  /** Czy palec puścił jeszcze nad przyciskiem. */
  over(el, { clientX, clientY }) {
    const { left, right, top, bottom } = el.getBoundingClientRect();
    return clientX > left - SLIP && clientX < right + SLIP && clientY > top - SLIP && clientY < bottom + SLIP;
  }

  press(spot) {
    if (!this.enabled || spot.off) return;
    this.on.press?.();
    spot.action?.();
  }

  end() {
    let lost = false;
    for (const [id, spot] of this.spots) {
      if (spot.used) continue;
      lost ||= spot.el === document.activeElement;
      spot.el.remove();
      this.spots.delete(id);
    }
    // gdy zniknął przycisk wybrany klawiaturą, wybór przechodzi na pierwszy dostępny
    if (lost) [...this.spots.values()].find((spot) => !spot.off)?.el.focus();
  }

  /** Stan gry dla czytnika ekranu. */
  announce(text) { if (this.voice.textContent !== text) this.voice.textContent = text; }
}
