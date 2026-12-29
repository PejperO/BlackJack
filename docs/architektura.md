# Architektura

| Katalog | Co robi |
| --- | --- |
| `js/gfx/` | paleta i `Surface`, czyli obraz z indeksów palety, bez dostępu do strony |
| `js/art/` | rysunki: czcionki, karty, figury, Bolec, krupier, żetony, sala, przyciski, zdrapka, paragon, logo |
| `js/actors/` | rzeczy, które żyją: karta na sprężynach, Bolec, krupier, kotka na szuflerze, świece |
| `js/core/` | ekran i skala, zegar i sprężyny, przyciski, dźwięk i muzyka, zapis |
| `js/game/` | zasady, dokładne szanse, strategia, sesja, portfel (`seat.js`), zdrapki i głowa Bolca (`coach.js`) |
| `js/i18n/` | wszystkie teksty po polsku i angielsku |
| `js/scenes/` | kurtyna, menu, stół, samouczek, podsumowanie |
| `js/main.js` | pętla, przejścia za kurtyną, wejście |
| `js/dev.js` | skróty do testów, ładowane tylko na localhoście |
| `tests/` | testy w Node; `stage.js` to scena bez przeglądarki, w której test klika przyciski jak gracz |
| `tools/` | serwer na localhost i zapis rysunków do PNG |

## Jak to płynie

`Seat` (portfel, stawka, bieżące rozdanie) woła `Round` (zasady). Każde działanie zwraca listę zdarzeń, np. `card`, `turn`,
`bust`, `settle`. `Table` pokazuje je po kolei (`STEPS` na końcu `table.js`), a potem oddaje głos graczowi. Stan gry jest więc
gotowy od razu, a animacja tylko go dogania: zamknięcie strony w połowie ręki niczego nie psuje.

- Scena ma `enter(options)`, `leave()`, `resize(screen)`, `update(dt)`, `draw(surface, ui)`, `tap(x, y)` i `busy`, a gdy trzeba, też
  `drag`, `drop`, `wheel` i `rush` (dotknięcie w trakcie animacji). Gdy `busy` jest fałszem, pętla zwalnia do 20 klatek.
- Stół to `Felt` (sala, karty, efekty) i na nim `Table` (przebieg gry). `Lesson` dziedziczy po `Table` i podmienia tylko talię,
  portfel oraz to, co mówi Bolec.
- Przyciski to przezroczyste `<button>` nad płótnem. Scena woła `ui.button(...)` w każdej klatce i dostaje stan
  `{ hot, down }`, a wygląd rysuje sama. Dzięki temu działa klawiatura i czytnik ekranu.
- Scenariusze (rozdanie, wypłata, samouczek) to funkcje `async` czekające na `Clock`. `clock.clear()` porzuca je razem ze sceną:
  przerwane obietnice nigdy się nie kończą, więc nic nie dogra się w tle.
- Rysunki i sceny działają też w Node, więc klatkę gry da się zapisać do PNG bez przeglądarki (`tools/png.mjs`).

## Dodawanie rzeczy

- **Kwestia Bolca**: dopisz ją do tematu w `i18n/pl.js` i odpowiednik w `en.js`. Testy pilnują kluczy, znaków i długości: na
  najmniejszym telefonie dymek ma 82 px, czyli najlepiej trzy wiersze. Nowy temat wybiera `coach.js`.
- **Dźwięk**: funkcja w `SOUNDS` (`core/audio.js`), potem `audio.play('nazwa', wartość)`.
- **Scena**: klasa w `js/scenes/`, wpis w `scenes` w `main.js`, przejście przez `game.go('nazwa', opcje)`.

## Wymuszanie sytuacji

Na localhoście w konsoli jest `dev`, a to samo działa z adresu:

- `dev.next('A♠ 10♥ K♦ 7♣')`: następne rozdanie z tych kart w kolejności gracz, krupier, gracz, krupier zakryta, a dalej dobierane.
- `?go=school&deck=8♠,6♥,8♦,10♣&balance=1000&bet=50&lang=en`, a `go` to `wild`, `school`, `lesson`, `summary` albo `menu`.
- `dev.set({ balance: 5 })`, `dev.set({ tickets: 1 })`, `dev.reset()`.

W testach to samo robi `stage.decks.push('…')`.
