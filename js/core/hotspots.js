/*
 * Przyciski gry to prawdziwe, przezroczyste <button> położone nad płótnem: działa klawiatura, czytnik ekranu
 * i dotyk, a wygląd rysuje scena. Scena woła button() w każdej klatce; niezawołane znikają.
 */
export class Hotspots {
  constructor(root, screen, { onPress } = {}) {
    Object.assign(this, { root, screen, onPress, spots: new Map(), enabled: true });
    addEventListener('keydown', (event) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      const key = event.key.toLowerCase();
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

  button(id, [x, y, w, h], label, action, { off = false, keys = [] } = {}) {
    let spot = this.spots.get(id);
    if (!spot) {
      const el = document.createElement('button');
      spot = { el, down: false, hot: false, flash: 0, box: '' };
      el.type = 'button';
      el.addEventListener('click', () => this.press(spot));
      el.addEventListener('pointerdown', () => { spot.down = true; });
      for (const type of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(type, () => { spot.down = false; });
      el.addEventListener('pointerenter', (event) => { spot.hot = event.pointerType === 'mouse'; });
      el.addEventListener('pointerleave', () => { spot.hot = false; });
      this.root.append(el);
      this.spots.set(id, spot);
    }
    const { unit } = this.screen, box = [x, y, w, h].map((v) => `${Math.round(v * unit * 100) / 100}px`).join(' ');
    if (spot.box !== box) {
      spot.box = box;
      [spot.el.style.left, spot.el.style.top, spot.el.style.width, spot.el.style.height] = box.split(' ');
    }
    if (spot.label !== label) { spot.label = label; spot.el.setAttribute('aria-label', label); }
    if (spot.off !== off) { spot.off = off; spot.el.disabled = off; }
    Object.assign(spot, { used: true, action, keys });
    return { hot: !off && spot.hot, down: !off && (spot.down || spot.flash > performance.now()) };
  }

  press(spot) {
    if (!this.enabled || spot.off) return;
    this.onPress?.();
    spot.action();
  }

  end() {
    for (const [id, spot] of this.spots) if (!spot.used) { spot.el.remove(); this.spots.delete(id); }
  }
}
