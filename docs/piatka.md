# Piątka dnia (pomysł odłożony na później)

Pięć rozdań z talii, którą układa data, więc tego dnia każdy gra tymi samymi kartami. Raz dziennie, bez podpowiedzi, zawsze za tyle
samo. Na koniec wynik, wynik Bolca na tych samych kartach i przycisk do wysłania wyniku znajomym. Dalej wszystko statycznie, bez
serwera.

## Ustalone

- Osobny portfel na niby i osobny zapis, więc Piątka nie rusza monet, sesji ani odznak z głównej gry. Portfel jest tak duży, żeby
  starczyło na każdy double i split, a gracz widzi tylko, ile jest na plusie albo minusie. Nagrodą za całą Piątkę jest jedna zdrapka.
- Losowanie z daty musi dawać te same karty w każdej przeglądarce i na zawsze, bo każda zmiana rozdałaby graczom różne karty.
  Pilnować ma tego test ze wzorcem: konkretna data i konkretne karty.
- Bolec gra zawsze według swoich rad. Na 400 dniach wychodził średnio na zero, a co drugi dzień kończył na minusie, więc da się go
  ograć. Jego wynik liczy się kilka milisekund, raz dziennie, i zapisuje.
- Przerwana Piątka czeka do końca dnia. Nie ma kary za opuszczony dzień ani serii.
- Menu ma już trzy kafelki i ikony u góry, więc wejście musi być małe i niczego nie spychać na małych telefonach.
- Wysyłanie przez `navigator.share`, a gdzie go nie ma, kopiowanie do schowka. Tylko gdy gracz sam kliknie i bez zdradzania kart.

## Szkic `js/game/daily.js`

Sprawdzony na próbę z wersją 1.0.0. Do dorobienia: `day()` z licznikiem w `Ledger`, `home.wardrobe` (żeby Piątka miała kupiony
wygląd), scena, wejście z menu i teksty w obu językach.

```js
/*
 * Piątka dnia: pięć rozdań z talii, którą układa data, więc tego dnia wszyscy grają tymi samymi kartami.
 * Raz dziennie, bez podpowiedzi i zawsze za tyle samo. Ma osobny portfel i osobny zapis, a do głównego trafia zdrapka.
 */
import { Store, memory } from '../core/store.js';
import { freshDeck } from './deck.js';
import { Ledger, gameDay } from './ledger.js';
import { Seat } from './seat.js';

export const FIVE = 5;
/** Portfel na niby: tyle, żeby nigdy nie zabrakło na double i split. Gracz widzi tylko, ile jest na plusie albo minusie. */
export const PURSE = 100000;
const BET = 100;

/**
 * Losowanie, które z tego samego napisu zawsze daje te same liczby (FNV-1a i mulberry32). Zmiana czegokolwiek w tej funkcji
 * rozda innym graczom inne karty, dopóki wszyscy nie dostaną nowej wersji.
 */
export function seeded(text) {
  let seed = 2166136261;
  for (const ch of text) seed = Math.imul(seed ^ ch.charCodeAt(0), 16777619);
  const next = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let n = Math.imul(seed ^ (seed >>> 15), seed | 1);
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61);
    return (n ^ (n >>> 14)) >>> 0;
  };
  return (n) => { const limit = Math.floor(2 ** 32 / n) * n; for (;;) { const value = next(); if (value < limit) return value % n; } };
}

/** Talia na rozdanie n (od zera) danego dnia. Nikt jej nie dobiera, tasuje ją data. */
export const deckOf = (day, n) => freshDeck(seeded(`${day}/${n}`));

export class Daily extends Seat {
  /** home: główny portfel. Tam idzie nagroda i wpis w teczce. */
  constructor(store, home, day = gameDay()) {
    super(store, { now: day, ledger: home.ledger });
    this.home = home;
  }

  /** Nowy dzień to nowa piątka. Zaczęta wczoraj przepada, ale dopiero wtedy, gdy ktoś wróci do menu. */
  load(day = gameDay()) {
    const { store } = this;
    if (store.get('day') !== day) store.set({ day, balance: PURSE, bet: BET, played: 0, tickets: 0, notes: null, round: null, session: null, rival: null });
    super.load(0); // przerwa w ciągu dnia niczego tu nie kończy
    this.day = day;
    this.session.least = 1; // w pięciu rozdaniach bywa mało decyzji, a ocena i tak się należy
  }

  get over() { return this.session.count >= FIVE; }

  /** Wynik na plusie albo minusie. */
  get net() { return this.session.net; }

  /** Monety z tego portfela nie są prawdziwe, więc nie dają odznak. */
  get wealth() { return 0; }

  deal(deck = deckOf(this.day, this.session.count)) {
    if (this.over) throw new Error('Dzisiejsza piątka jest już zagrana');
    return super.deal(deck);
  }

  after(events) {
    super.after(events);
    if (this.playing || !this.over) return events;
    this.ledger.day();
    this.home.tickets++;
    this.home.save();
    return events;
  }

  /** Ile na tych samych kartach ugrał Bolec, który zawsze słucha swoich rad. */
  get rival() {
    const saved = this.store.get('rival');
    if (Number.isFinite(saved)) return saved;
    const bolec = new Daily(new Store(memory()), { ledger: new Ledger(new Store(memory())), tickets: 0, save() {} }, this.day);
    while (!bolec.over) {
      bolec.deal();
      if (bolec.round.phase === 'insurance') bolec.insure(false);
      while (bolec.playing) bolec.act(bolec.advice.best);
    }
    this.store.set({ rival: bolec.net });
    return bolec.net;
  }
}
```
