# Architektura

| Katalog | Co robi |
| --- | --- |
| `js/gfx/` | paleta i `Surface`, czyli obraz z indeksów palety, bez dostępu do strony |
| `js/art/` | rysunki: czcionki, karty, figury, Joker, żetony, sala, przyciski, efekty |
| `js/actors/` | rzeczy, które żyją: karta na sprężynach, Joker, kot na szuflerze |
| `js/core/` | ekran i skala, zegar i sprężyny, przyciski, dźwięk |
| `js/scenes/` | menu, stół, galeria |
| `js/game/` | zasady i szanse (na razie tymczasowe `rough.js`) |
| `js/main.js` | pętla, przejścia za kotarą, panel testu stylu |
| `tools/` | serwer na localhost i zapis rysunków do PNG |

- Scena ma `enter(options)`, `leave()`, `resize(screen)`, `update(dt)`, `draw(surface, ui)`, `tap(x, y)` i `busy`.
  Gdy `busy` jest fałszem, pętla zwalnia do 20 klatek, żeby oszczędzać baterię.
- Przyciski to przezroczyste `<button>` nad płótnem. Scena woła `ui.button(...)` w każdej klatce i dostaje stan
  `{ hot, down }`, a wygląd rysuje sama. Dzięki temu działa klawiatura i czytnik ekranu.
- Scenariusze (rozdanie, wypłata) to funkcje `async` czekające na `Clock`. `clock.clear()` porzuca je razem ze sceną.
- Rysunki i sceny działają też w Node, więc klatkę gry da się zapisać do PNG bez przeglądarki (`tools/png.mjs`).
