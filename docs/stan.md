# Stan prac

Ostatnia aktualizacja: 2026-12-29

**Gra jest skończona i działa pod `pejpero.com/BlackJack`, w skrócie `pejpero.com/bj`.** Uwagi autora po graniu na telefonie są
wprowadzone, a autor rozsyła link do pierwszych testerów. GitHub Pages serwuje gałąź `main`, więc każdy push na `main` od razu trafia do grających: najpierw
testy, potem push.

## Następny krok

1. Uwagi testerów. Przy każdej warto znać telefon, przeglądarkę i to, co było na ekranie.
2. Dokładniejsze testy, które autor odłożył na później: przede wszystkim gest Wstecz od krawędzi przy otwartej ściądze w Safari na
   iOS (poprawka ma na razie tylko test w Node) i pełne `node tools/browser/check.mjs` po tej poprawce.
3. Na żywej stronie sprawdzone w Chrome i silniku Safari: wczytanie, cała ręka i podgląd linku, a w Chrome także praca bez sieci.
   Zostały dźwięk i ikona na ekranie głównym prawdziwego telefonu.
4. Wpis w portfolio, gdy autor da znać: `public/portfolio.json` w repo PejperO.github.io, w obu językach, w stylu pozostałych wpisów.

## Zrobione

- [x] zasady, uczciwa talia, dokładne szanse, strategia podstawowa, ocena ruchów, sesja i zapis
- [x] styl v2: świece, mrok, krupier bez twarzy, znak PejperO na rewersach, kurtynie i w stopce
- [x] stół dopasowany do telefonu: split do czterech rąk, double, ubezpieczenie, wznawianie przerwanej ręki
- [x] Bolec z ponad tysiącem kwestii w każdym języku, pamięta między wizytami, co już mówił; przełącznik PL/EN w menu
- [x] zdrapki: za 21 rozdań, odkładane w stos, i ratunkowe, każda następna tego samego dnia mniejsza
- [x] karta stałego gościa: bonus przy pierwszym siadaniu każdego dnia, bez kary za przerwę
- [x] ściąga ze strategią podstawową w Szkółce, otwierana w każdej chwili
- [x] podsumowanie z oceną, wykresem i przeglądem rąk
- [x] sklepik Bolca: sukna, rewersy, futra kotki i stroje za monety, przymierzane na prawdziwym stole
- [x] teczka gracza: bilans od pierwszej ręki, dwanaście odznak, pola do poćwiczenia, sprawdzian uczciwości, zasady i kasowanie zapisu
- [x] samouczek w siedmiu scenach
- [x] dźwięki, muzyka zależna od miejsca i passy, poziomy zmierzone
- [x] praca bez sieci, ikony, obrazek do udostępniania, README po angielsku, licencja
- [x] testy w Node i w prawdziwych przeglądarkach (co i jak: koniec `architektura.md`)

## Czego nie dało się sprawdzić

- Prawdziwego iPhone'a i Androida. Jest za to Safari z iOS w symulatorze, silnik Safari na Macu i Chrome udający telefon, także ze
  spowolnionym procesorem. Na Androidzie warto zacząć od przycisku Wstecz: ściąga, stół, podsumowanie, menu, wyjście.
- Dźwięku na ucho. Głośność jest zmierzona, ale o tym, czy jest przyjemnie, zdecyduje autor.
