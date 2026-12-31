# Architektura

| Katalog | Co robi |
| --- | --- |
| `js/gfx/` | paleta i `Surface`, czyli obraz z indeksów palety, bez dostępu do strony |
| `js/art/` | rysunki: czcionki, karty, figury, Bolec, krupier, żetony, sala, przyciski, zdrapka, ściąga, paragon, odznaki, naklejka z imieniem, logo |
| `js/actors/` | rzeczy, które żyją: karta na sprężynach, Bolec, krupier, kotka na szuflerze, świece, pogoda za oknem i małe scenki, w których to wszystko gra razem |
| `js/core/` | ekran i skala, zegar i sprężyny, rytm klatek, przyciski, Wstecz, dźwięk i muzyka, zapis, ustawienia urządzenia (`prefs.js`), pliki gracza (`files.js`) i ich pieczęć (`vault.js`) |
| `js/game/` | zasady, dokładne szanse, strategia, sesja, portfel (`seat.js`), teczka gracza (`ledger.js`), szafa z ozdobami (`wardrobe.js`), kalendarz świąt (`calendar.js`), Powtórka (`drill.js`), zdrapki i głowa Bolca (`coach.js`) |
| `js/i18n/` | wszystkie teksty po polsku i angielsku |
| `js/scenes/` | kurtyna, recepcja (`hello.js`, pytanie o imię), menu, stół, samouczek, podsumowanie, teczka i sklepik, nad stołem zdrapka, karta gościa i ściąga, a nad każdą sceną ustawienia |
| `js/main.js` | pętla, przejścia za kurtyną, wejście |
| `js/dev.js` | skróty do testów, ładowane tylko na localhoście |
| `sw.js` | praca bez internetu |
| `icons/`, `images/` | ikony, obrazek do udostępniania, zrzuty do okienka instalacji oraz zrzuty i animacja do README, wszystko narysowane przez grę |
| `tests/` | testy w Node; `stage.js` to scena bez przeglądarki, w której test klika przyciski jak gracz |
| `tools/` | serwer, zapis do PNG i GIF, obrazki, lista modułów, pomiar głośności i `browser/`, czyli gra w prawdziwych przeglądarkach |

## Jak to płynie

`Seat` (portfel, stawka, bieżące rozdanie) woła `Round` (zasady). Każde działanie zwraca listę zdarzeń, np. `card`, `turn`,
`bust`, `settle`. `Table` pokazuje je po kolei (`STEPS` na końcu `table.js`), a potem oddaje głos graczowi. Stan gry jest więc
gotowy od razu, a animacja tylko go dogania: zamknięcie strony w połowie ręki niczego nie psuje.

- Scena ma `enter(options)`, `leave()`, `resize(screen)`, `update(dt)`, `draw(surface, ui)`, `tap(x, y)` i `busy`, a gdy trzeba, też
  `drag`, `drop`, `hover`, `wheel`, `rush` (dotknięcie w trakcie animacji), `covered` (czy coś leży na wierzchu), `fold`
  (chowa to) i `translated` (zmienił się język, więc to, co ktoś właśnie mówi, ma wrócić w nowym albo ucichnąć).
- Stół to `Felt` (sala, karty, efekty) i na nim `Table` (przebieg gry). `Sandbox` (`sandbox.js`) to ten sam stół z portfelem na niby
  i kartami układanymi z góry. Dziedziczą po nim samouczek (`Lesson`) i Powtórka (`Drill`), więc żadne z nich nie rusza zapisu.
- Powtórka: `plan(owed)` z `game/drill.js` wybiera dziesięć pól ściągi, a `situation(field)` układa talię, z której wyjdzie to pole.
  Jedyne, co zapisuje, to `ledger.owe(field, good)`, czyli listę do poćwiczenia.
- Tam, gdzie na kwotę jest mało miejsca, pisze ją `brief` (`game/coach.js`), a gdzie indziej `money`.
- Małe scenki (`actors/skits.js`) mają własny zegar, więc nie zatrzymują rozdania ani ono ich. Stół liczy im rozdania (`count`)
  i daje znać o spokojnych chwilach (`amuse` w `table.js`). `playful` mówi, czy przy danym stole w ogóle są.
- Zdrapka (`scratch.js`), karta stałego gościa (`visit.js`) i ściąga (`sheet.js`) to nakładki należące do stołu. Dopóki leżą, stół
  rysuje się bez przycisków, a pod otwartą ściągą nie płynie nawet jego zegar. Dwie pierwsze dziedziczą po `Slip` (`slip.js`) i leżą
  w polu `paper` stołu.
- Monety spoza kart daje zawsze `Seat`: `scratch` i `claim` (zdrapki), `sign` (karta gościa), `premium` (odznaki), `gift` (cokolwiek).
  Portfel zapisuje się od razu, a stół dogania go w `earned()`: lecą monety i rośnie licznik.
- Podsumowanie i teczka dziedziczą po `Papers` (`papers.js`): papier, przewijanie, Bolec w rogu i przyciski na dole. Papier maluje
  się raz w `write()`, a to, co da się na nim nacisnąć, teczka trzyma w `spots`. Kółko i strzałki ustawiają cel (`goal`), do którego
  papier dojeżdża, więc w teście po `wheel` trzeba poczekać (`stage.wheel`). Gdy papier jedzie (`moving`), przyciski, które na nim
  leżą, nie są przestawiane. Leżą zawsze pod resztą, np. pod strzałką w dół, a spod panelu działa tyle przycisku, ile wystaje (`reach`).
- `Ledger` (teczka) ma własny wpis w zapisie i dostaje każde skończone rozdanie od `Seat`. Odznakę daje `earn(id)`: trafia do
  `news`, skąd ogłasza ją stół (`honour` w `table.js`), i do `unseen`, od którego świeci kropka w menu. `paid` mówi, za ile odznak
  kasyno już zapłaciło, więc premię dostaje się raz, także za odznaki zdobyte gdzie indziej niż przy stole.
- Czas gry to `ledger.time`, w sekundach. Liczy go pętla (`spend`), dopóki ktoś dotknął gry w ostatnich dwóch minutach (`GONE`
  w `main.js`), a do zapisu trafia co minutę i na wyjściu (`clockOut`).
- Zapis w pliku: `Seat` pakuje całą grę (`pack`), ocenia zapis z pliku (`weigh`: dobry, ten sam, starszy, zepsuty) i bierze go zamiast
  obecnego (`unpack`). Szyfruje i pieczętuje `core/vault.js`, a z telefonem albo dyskiem rozmawia `core/files.js`. **Formatu pliku nie
  wolno zmienić**, bo ktoś ma już taki u siebie. Nowy sposób dostaje nowy nagłówek i działa obok starego. Pilnuje tego prawdziwy plik
  z wersji 1.8 w `tests/saves.test.js`.
- Ustawienia (`scenes/options.js`) należą do `game`, a nie do sceny. Pętla rysuje wszystko przez `game.options.over(scena, …)`: gdy panel
  jest otwarty, scena pod spodem żyje dalej, tylko jej przyciski milczą. Same wartości trzyma `core/prefs.js` pod kluczem
  `blackjack-prefs`. Należą do urządzenia, więc nie jadą w pliku z zapisem i przeżywają zaczynanie od zera.
- Imię leży w `ledger.name`: `null` znaczy, że nikt jeszcze nie pytał, a pusty tekst, że gość woli zostać bez imienia. `address()`
  w `js/i18n` mówi Bolcowi, jak wołać gracza, i odzywa się przed każdą sceną w `show()`.
- Ozdoby ze sklepiku: `Wardrobe` pamięta, co kupione i założone, `art/styles.js` ma wzory, a `art/look.js` mówi, co widać teraz.
  Rysunki pytają o `look` w chwili malowania, więc wszystko, co trzymają na później, musi mieć wystrój w kluczu. `show()` w `main.js`
  zakłada wystrój z zapisu przed każdą sceną, dlatego przymiarka bez zakupu znika sama. Sala maluje się raz, a inne sukno to
  podmiana kolorów na gotowym obrazie (`roomsWith` w `felt.js`).
- Święta i pory roku: `almanac()` z `game/calendar.js` mówi, co jest dziś, a `decorate()` z `art/look.js` wpisuje to do `feast` przed
  każdą sceną. Świece, kotka i menu pytają o `feast` w chwili malowania. Tło menu maluje się raz na rozmiar ekranu, więc kto zostawi
  grę otwartą na noc, w której zmienia się pora roku, zobaczy nowe dachy dopiero po odświeżeniu.
- `Shop` dziedziczy po `Felt`, czyli stoi na prawdziwym stole. Wybraną rzecz trzyma w `tried`, a wygląd dogania ją w animacji.
- Co Bolec powie, wybiera `game/coach.js` (temat i mina), a którą kwestię, `quip` w `js/i18n`: żadna nie wraca, póki nie padną wszystkie
  z tematu, a imię pada najwyżej co trzeci raz (gdy te zasady się kłócą, wygrywa druga). Numery tych, które już padły, leżą pod kluczem `blackjack-said`, osobno od zapisu gry
  (`blackjack-save`), dźwięku (`blackjack-sound`) i ustawień (`blackjack-prefs`).
- Przyciski to przezroczyste `<button>` nad płótnem. Scena woła `ui.button(...)` w każdej klatce i dostaje stan
  `{ hot, down }`, a wygląd rysuje sama. Dzięki temu działa klawiatura i czytnik ekranu. To, co pyta o plik, udostępnia albo włącza
  pełny ekran, dostaje `native: true`, bo na takie rzeczy przeglądarka zgadza się tylko przy prawdziwym kliknięciu.
- Scenariusze (rozdanie, wypłata, samouczek) to funkcje `async` czekające na `Clock`. `clock.clear()` porzuca je razem ze sceną:
  przerwane obietnice nigdy się nie kończą, więc nic nie dogra się w tle.
- Rysunki i sceny działają też w Node, więc klatkę gry da się zapisać do PNG bez przeglądarki (`tools/png.mjs`).
- `Screen` (`core/screen.js`) mierzy miejsce, wybiera układ i rozmiar piksela (`grid`) i przelicza dotknięcia na siatkę gry (`point`).
  Na telefonie leżącym na boku obraca całe `#game` z powrotem do pionu (`turn`: 0, 90 albo 270) razem z wcięciami, więc sceny o niczym
  nie wiedzą. Kto szuka miejsca na ekranie sam, tak jak `pixel` w `check.mjs`, musi ten obrót uwzględnić.
- Rytm klatek trzyma `core/pace.js`: co któreś odświeżenie ekranu, zawsze to samo, tak żeby wyszło co najmniej 60 na sekundę, a przy
  oszczędzaniu baterii i w grze zostawionej na dwie minuty 30. Na ekran idą tylko te klatki, w których coś się zmieniło,
  i co trzydziesta z pozostałych (`present`). Bolec zmienia pozę najwyżej 30 razy na sekundę i tylko wtedy, gdy jest inna niż
  poprzednia, bo jego rysowanie jest najdroższe w całej grze.
- Na każdy krok do menu (ściąga, stół, podsumowanie) leży w historii przeglądarki jeden wpis, więc Wstecz cofa o krok, zamiast
  zamykać grę: woła `fold()` sceny, a gdy nie było czego schować, `exit()`. Wpisów pilnuje `core/trail.js`. Dokłada je tylko
  zaraz po dotknięciu i od razu na całą drogę, bo te dodane bez udziału gracza przeglądarki przy Wstecz pomijają.
- Zapis (`core/store.js`) to jeden wpis w pamięci przeglądarki. `stale` mówi, czy zmieniła go druga karta z grą. Wszystko, co z niego
  wraca, przechodzi kontrolę w `Seat`, `Session` i `Round.from`, a listę uszkodzonych zapisów ma `tests/saves.test.js`.
- Światło świec liczy się raz na salę, a pięć jej odcieni (drżenie płomieni, mrok, blask) bierze z niego (`shades` w `art/room.js`).
- Wyjątek w pętli albo w scenariuszu łapie `recover` w `main.js` i stawia scenę od nowa z zapisu. Błędów nie widać przez to gołym
  okiem, ale trafiają do konsoli, a `check.mjs` pilnuje, żeby konsola była czysta.
- `sw.js` nie ma własnej listy plików: czyta odnośniki z `index.html`, w tym `modulepreload`. Nowe pliki pobiera w całości
  dopiero kilka sekund po otwarciu gry i podmienia komplet naraz. Gdy coś się zmieniło, wysyła stronie `fresh`, a ta wczytuje się
  od nowa przy najbliższym powrocie do menu. Strona w pamięci nie jest kopią `index.html`: zamiast `modulepreload` ma mapę importów,
  która dokleja do adresu każdego modułu odcisk wydania (`stamp`).

## Dodawanie rzeczy

- **Kwestia Bolca**: dopisz ją do tematu w `i18n/pl.js` i odpowiednik w `en.js`. Testy pilnują kluczy, znaków i długości: przy stole
  na najmniejszym telefonie dymek ma 82 px, czyli najlepiej trzy wiersze, a w menu tylko 64. Nowy temat wybiera `coach.js`.
  `{name}` to imię gracza, zawsze w mianowniku. Każdy temat ma mieć kwestie z imieniem i bez, bo tych pierwszych nie słyszy ten,
  kto się nie przedstawił.
- **Dźwięk**: funkcja w `SOUNDS` (`core/audio.js`), potem `audio.play('nazwa', wartość)`.
- **Scena**: klasa w `js/scenes/`, wpis w `scenes` w `main.js`, przejście przez `game.go('nazwa', opcje)`. Metoda `exit()`, jeśli
  jest, odpowiada za Escape i Wstecz, a liczbę kroków do menu trzeba wtedy dopisać do `STEPS` w `core/trail.js`.
- **Plik w `js/`**: po dodaniu albo usunięciu `node tools/modules.mjs`, bo z listy w `index.html` korzysta też praca bez sieci.
  Zapomnianą listę złapie `tests/files.test.js`.
- **Odznaka**: nazwa w `BADGES` i warunek w `ledger.js`, rysunek w `art/badges.js`, nazwa z opisem w `badges` w obu językach.
  W rzędzie jest ich sześć, a rzędy mają być pełne, więc nowe dochodzą szóstkami. Potem `node tools/economy.mjs`, bo każda to monety.
- **Rzecz do sklepiku**: wzór w `art/styles.js`, cena w `SHELVES` (`game/wardrobe.js`), a nazwa w `shop.items` i kwestia Bolca
  w `say.shop` w obu językach, wszędzie pod tym samym kluczem i w kolejności od najtańszej. Braki złapie `tests/shop.test.js`.
- **Święto**: dni w `FEASTS` (`game/calendar.js`), rysunek w `art/seasons.js`, a miejsce tam, gdzie rysuje się rzecz, która je nosi
  (`actors/candles.js`, `actors/cat.js`, `scenes/menu.js`). Podgląd: `?date=2026-12-24`.
- **Scenka przy stole**: metoda w `Skits` i jej nazwa w `NAMES`, a kwestie Bolca w `say.skit` pod tą samą nazwą. Podgląd:
  `dev.skit('mouse')` przy stole. Nic w niej nie może wejść na karty ani zależeć od tego, czy się skończy.
- **Ustawienie**: wartość w `PLAIN` (`core/prefs.js`), wiersz w `rows` (`scenes/options.js`) i nazwa w `options` w obu językach. Panel
  jest już na styk: z sześcioma wierszami i podpowiedzią dla klawiatury ma 208 px, a najniższy ekran w poziomie 212.
- **Przycisk**: pole dotyku ma mieć co najmniej 26 CSS px i nie zachodzić na sąsiadów, także gdy rysunek jest mniejszy.
  Na papierze, który da się przesuwać, dostaje `slide: true`. Pilnuje tego `tests/buttons.test.js` na wszystkich ekranach z `tests/devices.js`. Znak, którego czcionka nie ma, wywraca testy scen.

## Wymuszanie sytuacji

Na localhoście w konsoli jest `dev`, a to samo działa z adresu:

- `dev.next('A♠ 10♥ K♦ 7♣')`: następne rozdanie z tych kart w kolejności gracz, krupier, gracz, krupier zakryta, a dalej dobierane.
- `?go=school&deck=8♠,6♥,8♦,10♣&balance=1000&bet=50&lang=en&name=Ola`, a `go` to `wild`, `school`, `lesson`, `summary`, `folder`,
  `shop`, `hello` albo `menu`. Puste `&name=` to gość, który nie chciał się przedstawić, więc gra go już o to nie pyta.
- `?date=2026-12-31T23:50` przestawia zegar gry, więc widać ozdoby, powitania i pieczątkę z tego dnia. Sama data to godzina 21.
- `dev.set({ balance: 5 })`, `dev.set({ tickets: 1 })`, `dev.reset()`.
- `dev.offline(true)` włącza na localhoście pracę bez sieci, a `dev.offline(false)` ją sprząta. Normalnie jest tu wyłączona,
  żeby przy zmianach nie wracały stare pliki.

W testach to samo robi `stage.decks.push('…')`.

## Sprawdzanie

| Polecenie | Co sprawdza |
| --- | --- |
| `node --test` | zasady, szanse, teksty, układ na ekranach z `tests/devices.js`, całe rozdania i przejścia między scenami, 240 losowych rąk; około pół minuty |
| `node tools/browser/check.mjs` | to, czego Node nie zobaczy: dotyk, dźwięk, Wstecz, obrót, klawiaturę, zapis w pliku i pracę bez sieci w Chrome oraz w silniku Safari; niecała minuta |
| `node tools/economy.mjs` | jak rośnie portfel różnych graczy i po ilu dniach stać ich na sklepik; do uruchomienia po zmianie nagród, cen albo zasad |
| `tools/loudness.js` | głośność każdego dźwięku i muzyki, także z głośnika telefonu; instrukcja w pliku |

Losowy gracz ma w nazwie testu swoje ziarno. `SEED=123 node --test tests/random.test.js` powtarza dokładnie tę partię, która
się wywróciła.

`check.mjs` niczego nie otwiera na ekranie i nie rusza myszy. Z `--shots folder` zapisuje zrzuty, a przy błędzie także zdjęcie
chwili, w której się wywrócił.

Wstecz sprawdza się prawdziwym przyciskiem przeglądarki (`page.back()` w silniku Safari) i po przerwie dłuższej niż 10 sekund,
bo `history.back()` ze skryptu niczego nie pomija i błędu nie pokaże. Między stuknięciem a dołożeniem wpisu test nie może nic
czytać ze strony: w WebKit zaciera to ślad dotknięcia. Chrome sterowany z zewnątrz nie ma przycisku Wstecz, więc jego zasady są
tylko odwzorowane w `tests/trail.test.js`.

Wbudowana przeglądarka aplikacji Claude nie rejestruje `sw.js` („An unknown error occurred when fetching the script"), także wtedy,
gdy strona jest w porządku. Pracę bez sieci sprawdza się w prawdziwym Chrome.

`tools/serve.mjs` podaje stronę bez `modulepreload`, żeby po zmianie w kodzie wystarczyło odświeżyć. Safari trzyma takie moduły
także po odświeżeniu i nie pyta o nie serwera, dopóki nie zamknie się karty. Test na telefonie potrafi przez to sprawdzać stary kod.
Na żywej stronie odpowiada za to odcisk wydania w `sw.js`, a pilnuje tego `check.mjs update` na serwerze z `--live`.

Gra uruchomiona z ikony to dla iPhone'a osobny program: inne okno, bez pasków Safari i z własnym zapisem. W symulatorze dodaje się
ją przez „Udostępnij" i „Do ekranu głównego", a świeży kod wczytuje `xcrun simctl terminate <UDID> com.apple.webapp`.

Prawdziwe Safari z iOS jest w symulatorze z Xcode. Gra z komputera ma tam adres `http://localhost:8021`, działają skróty
z adresu, a etykiety przycisków („Rozdaj za 150") da się odczytać jako tekst. Tego, co zależy od samego urządzenia, czyli
wibracji, przełącznika wyciszenia i brzmienia głośnika, symulator nie pokaże.

## Kafelek w portfolio

Mieszka w repo PejperO.github.io: gałąź `ft_react` to źródła, a `page` to zbudowana strona, którą serwuje GitHub Pages.

1. Obrazek, gdy oba repo leżą obok siebie: `node tools/assets.mjs ../PejperO.github.io/public/assets/projects/blackjack.png`.
2. Opis po angielsku i po polsku jest w `public/portfolio.json`. Plik ma windowsowe końce linii, więc zapisuj go bez ich zmiany.
3. `npm run build`, potem zmienione pliki z `dist` na gałąź `page`, ale bez `CNAME`, i push obu gałęzi.
