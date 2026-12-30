# BlackJack

Przeglądarkowy blackjack w cosy pixel arcie, z Jokerem imieniem Bolec, który uczy podstawowej strategii i trashtalkuje.
Szybki zabijacz czasu, przede wszystkim na telefon, docelowo pod `pejpero.com/BlackJack`.

## Zaczynasz nową sesję albo słyszysz „kontynuuj"

1. Przeczytaj `docs/stan.md`: co jest zrobione, co w toku i jaki jest następny krok.
2. Zajrzyj do reszty `docs/` wtedy, gdy temat tego wymaga (tabela niżej).
3. Rób następny krok ze `stan.md`. Nie proś o ponowne tłumaczenie projektu, wszystko jest tutaj.

| Plik | Co w nim jest |
| --- | --- |
| `docs/stan.md` | stan prac, następny krok, otwarte pytania |
| `docs/wizja.md` | czego chce autor gry: tryby, Bolec, klimat, zasady współpracy |
| `docs/decyzje.md` | dziennik decyzji z powodami |
| `docs/styl.md` | paleta, siatka pikseli, wymiary, zasady rysowania |
| `docs/architektura.md` | moduły, przepływ danych, jak coś dodać, jak wymusić układ kart |
| `docs/rynek.md` | co mają podobne gry, co z tego bierzemy, a czego nie, pomysły na później |
| `docs/piatka.md` | opis i szkic Piątki dnia, pomysłu odłożonego na później |

## Baza wiedzy to pamięć projektu

- Aktualizuj ją w tym samym commicie co zmiana, której dotyczy. `stan.md` po każdym skończonym etapie.
- Nowa decyzja albo uwaga autora: wpis w `decyzje.md`, a jeśli zmienia wymagania, to też w `wizja.md`.
- Zapisuj to, czego nie widać w kodzie: powody, odrzucone pomysły, pułapki. Nieaktualne usuwaj.
- Repo jest publiczne: żadnych danych prywatnych, tokenów ani ścieżek z czyjegoś komputera.
- W grze jest sekret i ma nim zostać. W README, docs, liście zmian, commitach i na zrzutach wolno najwyżej napisać, że istnieje.

## Zasady kodu

- Czysty HTML, CSS i JavaScript (moduły ES). Bez zależności i bez builda, GitHub Pages serwuje pliki wprost z repo.
- Ścieżki zawsze względne, bo gra działa w podkatalogu domeny.
- Nazwy w kodzie po angielsku, komentarze i teksty w grze po polsku, README i commity po angielsku.
- Zasady, strategia i sceny bez dostępu do strony przy imporcie, żeby dało się je testować w Node.
- Każdy tekst w obu językach (`js/i18n`). Kwestie Bolca bez rodzaju gramatycznego gracza.
- Testy obejmują minimum: najczęstsze sytuacje i błędy, które mają realną szansę się zdarzyć. Żadnego wymyślania egzotycznych
  przypadków ani psucia gry na siłę. Do nowej rzeczy jeden test, a przed pushem raz `node --test` i `check.mjs`.
- Po każdym skończonym etapie: testy, commit i `git push origin main` bez pytania, a potem sprawdzenie na żywej stronie.
- Najpierw telefon w pionie, potem reszta. Układ sprawdza `tests/layout.test.js` na liście prawdziwych urządzeń.
- Wszystko, co rysowane na płótnie, używa tylko kolorów z `js/gfx/palette.js` i jednej siatki pikseli.

## Polecenia

```bash
node tools/serve.mjs         # http://localhost:8021, z --lan widać też z telefonu
node --test                  # testy
node tools/browser/check.mjs # gra w prawdziwym Chrome i silniku Safari, bez otwierania okien
node tools/modules.mjs       # po dodaniu albo usunięciu pliku w js/
node tools/assets.mjs        # ikony i obrazki od nowa, po zmianie rysunków
node tools/economy.mjs       # jak rośnie portfel, po zmianie nagród, cen albo zasad
```
