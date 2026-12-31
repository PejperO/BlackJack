# Stan prac

Ostatnia aktualizacja: 2026-12-31

**Wersja 1.8.0 działa pod `pejpero.com/BlackJack`, w skrócie `pejpero.com/bj`.** Uwagi autora i pierwszych testerów są wprowadzone.
GitHub Pages serwuje gałąź `main`, więc każdy push na `main` od razu trafia do grających: najpierw testy, potem push.

## Następny krok

1. Kolejne uwagi: przy każdej warto znać telefon, przeglądarkę i to, co było na ekranie. Zmiany dopisuj do `CHANGELOG.md`, a numer
   podnoś w `js/core/version.js`.
2. Jeśli ktoś znów napisze, że gra „chodzi w 30 klatkach", zapytaj o oszczędzanie baterii (w ustawieniach gry i w telefonie) i
   o częstotliwość ekranu. Co już sprawdzono: `decyzje.md`, wersje 1.7 i 1.8.
3. Kiedyś: udostępnianie wyniku znajomym. Piątka dnia (`piatka.md`) to jeden z pomysłów, odłożony przez autora.

## Zrobione

- [x] zasady, sześć uczciwych talii, dokładne szanse, strategia podstawowa, ocena ruchów, sesja i zapis
- [x] styl v2: świece, mrok, krupier bez twarzy, znak PejperO na rewersach, kurtynie i w stopce
- [x] stół dopasowany do telefonu: split do czterech rąk, double, ubezpieczenie, wznawianie przerwanej ręki
- [x] telefon trzyma pion także na boku, a składane telefony mają dobre proporcje złożone i rozłożone
- [x] Bolec, płasko rysowany blondyn, z ponad tysiącem kwestii w każdym języku, pamięta między wizytami, co już mówił; przełącznik PL/EN w menu
- [x] recepcja: Bolec pyta o imię, a potem używa go w każdym temacie; imię jest w teczce, na suknie, na karcie gościa i na paragonie
- [x] zdrapki: za 21 rozdań, odkładane w stos, z licznikiem do następnej, i ratunkowe, każda następna tego samego dnia mniejsza
- [x] ekonomia: portfel rośnie przy każdej stawce i tym szybciej, im więcej odznak, a karty zostają uczciwe (`tools/economy.mjs`)
- [x] karta stałego gościa: bonus przy pierwszym siadaniu każdego dnia, bez kary za przerwę; dzień zaczyna się o 5 rano, a kartę
  z pieczątkami widać też w teczce
- [x] ściąga ze strategią podstawową w Szkółce, otwierana w każdej chwili
- [x] Powtórka: dziesięć sytuacji z listy „Do poćwiczenia", jeden ruch na każdą
- [x] święta i pory roku: pogoda za oknem w menu, ozdoby na świecach, kotce i logo
- [x] małe scenki przy stole raz na kilkanaście rozdań, a krupier bez zajęcia przysypia
- [x] podsumowanie z oceną, wykresem i przeglądem ponumerowanych rąk
- [x] sklepik Bolca: sukna, rewersy, futra kotki i stroje za monety, przymierzane na prawdziwym stole
- [x] teczka gracza: imię, bilans od pierwszej ręki, cztery pełne rzędy odznak, pola do poćwiczenia, sprawdzian uczciwości, zasady i kasowanie zapisu
- [x] zapis całej gry do zapieczętowanego pliku i wczytanie z niego, licznik czasu gry
- [x] ustawienia nad każdą sceną: głośność muzyki i dźwięków, język, pełny ekran, oszczędzanie baterii, ozdoby na święta
- [x] samouczek w siedmiu scenach
- [x] dźwięki, muzyka zależna od miejsca i passy, poziomy zmierzone
- [x] praca bez sieci, aktualizacja przy powrocie do menu, ikony i zrzuty do instalacji, obrazek do udostępniania
- [x] README po angielsku z animacją, lista zmian, licencja, notatki z rynku
- [x] testy w Node i w prawdziwych przeglądarkach (co i jak: koniec `architektura.md`)
- [x] sekret, o którym repo milczy (`wizja.md`)
- [x] kafelek w portfolio na pejpero.com, po polsku i angielsku (jak go odświeżyć: koniec `architektura.md`)

## Czego nie dało się sprawdzić

- Prawdziwego iPhone'a, Androida i składaka. Jest za to Safari z iOS w symulatorze, silnik Safari na Macu i Chrome udający telefon,
  także ze spowolnionym procesorem. Na Androidzie warto zacząć od przycisku Wstecz: ściąga, stół, podsumowanie, menu, wyjście,
  a potem położyć telefon na boku w grze zainstalowanej na ekranie głównym.
- Zapisu do pliku na prawdziwym telefonie: arkusza udostępniania, „Zachowaj w Plikach" i wczytania z powrotem. Sprawdzone jest pobranie
  i wybór pliku w Chrome na komputerze, a na udawanym telefonie i w silniku Safari cała droga poza oknami systemu.
- Dźwięku na ucho. Głośność jest zmierzona, ale o tym, czy jest przyjemnie, zdecyduje autor.
