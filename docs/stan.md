# Stan prac

Ostatnia aktualizacja: 2026-12-30

**Wersja 1.3.0 działa pod `pejpero.com/BlackJack`, w skrócie `pejpero.com/bj`.** Uwagi autora i pierwszych testerów są wprowadzone.
GitHub Pages serwuje gałąź `main`, więc każdy push na `main` od razu trafia do grających: najpierw testy, potem push.

## Następny krok

1. Uwagi testerów. Przy każdej warto znać telefon, przeglądarkę i to, co było na ekranie. Zmiany dopisuj do `CHANGELOG.md`, a numer
   podnoś w `js/core/version.js`.
2. Następna większa rzecz, jeśli autor zechce: Piątka dnia i wynik do wysłania znajomym. Opis i szkic w `piatka.md`.

## Pytanie do autora: jedna talia czy sześć

Autor chce szans jak w legalnym kasynie. Wszystkie zasady naszego stołu są prawdziwe, ale kasyna grają zwykle sześcioma taliami, a my
jedną. Średni wynik na rękę, w stawkach, przy tych samych zasadach (po 5-15 mln rozdań):

| Kto gra | jedna talia (jest) | sześć talii |
| --- | --- | --- |
| bezbłędnie, z tabeli | +0,1% | -0,4% |
| z głową | -1,0% | -1,3% |
| na czuja | -5,0% | -5,2% |

Za szóstką przemawia też nauka: tabela strategii byłaby ta sama co przy prawdziwym stole, dziś różni się w kilkunastu polach. Zmiana
dotyka `deck.js`, `odds.js`, tabeli w `strategy.js`, stałej `NATURAL` w `ledger.js`, tekstów o zasadach i README. Bez zgody autora
tego nie ruszać, bo powiedział też, że szans nie zmieniamy.

## Zrobione

- [x] zasady, uczciwa talia, dokładne szanse, strategia podstawowa, ocena ruchów, sesja i zapis
- [x] styl v2: świece, mrok, krupier bez twarzy, znak PejperO na rewersach, kurtynie i w stopce
- [x] stół dopasowany do telefonu: split do czterech rąk, double, ubezpieczenie, wznawianie przerwanej ręki
- [x] Bolec, płasko rysowany blondyn, z ponad tysiącem kwestii w każdym języku, pamięta między wizytami, co już mówił; przełącznik PL/EN w menu
- [x] zdrapki: za 21 rozdań, odkładane w stos, i ratunkowe, każda następna tego samego dnia mniejsza
- [x] ekonomia: portfel z czasem rośnie przy każdej stawce, a karty zostają uczciwe (`tools/economy.mjs`)
- [x] karta stałego gościa: bonus przy pierwszym siadaniu każdego dnia, bez kary za przerwę
- [x] ściąga ze strategią podstawową w Szkółce, otwierana w każdej chwili
- [x] podsumowanie z oceną, wykresem i przeglądem rąk
- [x] sklepik Bolca: sukna, rewersy, futra kotki i stroje za monety, przymierzane na prawdziwym stole
- [x] teczka gracza: bilans od pierwszej ręki, dwanaście odznak, pola do poćwiczenia, sprawdzian uczciwości, zasady i kasowanie zapisu
- [x] samouczek w siedmiu scenach
- [x] dźwięki, muzyka zależna od miejsca i passy, poziomy zmierzone
- [x] praca bez sieci, aktualizacja przy powrocie do menu, ikony i zrzuty do instalacji, obrazek do udostępniania
- [x] README po angielsku z animacją, lista zmian, licencja, notatki z rynku
- [x] testy w Node i w prawdziwych przeglądarkach (co i jak: koniec `architektura.md`)
- [x] sekret, o którym repo milczy (`wizja.md`)
- [x] kafelek w portfolio na pejpero.com, po polsku i angielsku (jak go odświeżyć: koniec `architektura.md`)

## Czego nie dało się sprawdzić

- Prawdziwego iPhone'a i Androida. Jest za to Safari z iOS w symulatorze, silnik Safari na Macu i Chrome udający telefon, także ze
  spowolnionym procesorem. Na Androidzie warto zacząć od przycisku Wstecz: ściąga, stół, podsumowanie, menu, wyjście.
- Dźwięku na ucho. Głośność jest zmierzona, ale o tym, czy jest przyjemnie, zdecyduje autor.
