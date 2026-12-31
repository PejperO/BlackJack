# Dziennik decyzji

Najnowsze na górze. Każdy wpis: co i dlaczego.

## 2026-12-31, wersja 1.8

Autor chciał dopełnić grę o oczywistości z Candlelight Casino, swojej drugiej gry, która sama wyrosła z tego kodu. Weszło to, co
niczego nie zmienia przy stole: zapis w pliku, licznik czasu, ustawienia, równy rytm klatek i szybsze światło. Nie weszły bar, goście,
zlecenia, fabuła i inne gry, bo to dalej ma być blackjack na pięć minut, ani nowe odznaki, bo rzędy są pełne.

- **Zapis w pliku działa tak samo jak w kasynie, tylko plik jest inny.** Ma własny nagłówek i końcówkę `.bolec`, więc jednej gry nie
  da się wczytać do drugiej.
- **Plik jest zaszyfrowany i zapieczętowany.** Chodzi o to, żeby nikt nie wrzucił go do czatu z prośbą o milion monet ani nie poprawił
  w notatniku. To nie jest ochrona przed kimś, kto przeczyta kod, bo kod jest jawny i działa u gracza. Taką dałby tylko serwer, a jego
  ma nie być. Kto oszuka, oszuka siebie: monet nie da się kupić ani na nic wymienić.
- **Starszego zapisu tej samej gry nie da się wczytać**, bo inaczej każdą przegraną cofałoby się plikiem. Nowszy poznaje się po liczbie
  rozdań. Po skasowaniu gry stary plik wchodzi, bo wtedy to kopia zapasowa.
- **Najpierw widać, czyj to zapis i ile ma monet, a wczytuje dopiero drugie stuknięcie.** Inaczej jeden zły plik zabrałby całą grę.
- **Na telefonie plik idzie przez arkusz udostępniania**, więc można go od razu wysłać na inne urządzenie, a na komputerze do pobranych.
  Bez `accept` przy wyborze, bo telefony nie znają naszej końcówki i wyszarzyłyby plik.
- **Czas liczy się od tej wersji.** Wcześniej nikt go nie mierzył, a zgadywanie z liczby rozdań byłoby zmyślaniem. Gra zostawiona sama
  sobie się nie liczy: po dwóch minutach bez dotknięcia klepsydra staje.
- **Zębatka zajęła miejsce nutki, a głośnik został.** Piąta ikona nie mieści się przy stole na najwęższym telefonie. Wyciszenie wszystkiego
  musi być pod ręką, bo gra się w kolejce, a samą muzykę ucisza się raz na zawsze. Na klawiaturze dalej robi to G.
- **Suwaki tylko ściszają.** Pełny suwak to głośność zmierzona dla całej gry (`tools/loudness.js`). Głośniej mogłoby charczeć
  z głośnika telefonu.
- **Oszczędzanie baterii, czyli 30 klatek, jest do włączenia, a nie domyślne.** Tester brał już raz spokojną grę za 30 klatek i nie był
  to komplement.
- **Wyłączone ozdoby zostawiają pogodę za oknem.** Śnieg w zimie to pora roku, a nie święto.
- **Jeden równy rytm klatek zamiast oszczędzania w spokojnych chwilach.** Tak wyszło w kasynie, gdzie autor widział przycinanie na monitorze
  120 Hz: odstępy między klatkami skakały między 8, 17 i 33 ms. Oko nie liczy klatek, tylko widzi, że rytm się zmienia. Dlatego gra
  rysuje co któreś odświeżenie, zawsze to samo, i nigdy mniej niż 60 na sekundę. To odwołuje część decyzji z 1.7: gra nie bierze już
  każdej klatki szybkiego ekranu, gdy coś się rusza. Klatki bez zmian dalej nie idą na ekran.
- **Światło świec liczy się raz, a nie pięć razy.** Każda sala ma pięć odcieni i dla każdego liczyło się od nowa. Teraz sala stołu powstaje
  w około 2 ms zamiast 10 na Macu, a więc o tyle samo razy szybciej na telefonie. Obraz jest co do piksela ten sam, porównany na
  wszystkich ekranach z testów.
- **Przycisk na papierze działa, gdy widać jego większą część.** Zapis i wczytanie leżą w środku teczki, a strzałka w dół, zachodząc na nie
  kilkoma pikselami, wyłączała cały przycisk. Wyszło w `check.mjs`. Teraz strzałka po prostu leży wyżej.

## 2026-12-30, wersja 1.7

- **Wrażenie 30 klatek nie brało się z wydajności.** W ruchu gra rysuje 60 klatek, a na sześć razy wolniejszym procesorze 59. Celowo
  zwalniała do 20, gdy nic się nie działo, a Bolec ruszał się 15 razy na sekundę, jak w kreskówce. Razem dawało to nierówny ruch.
  Do tego na ekranie 120 Hz rysowała co drugą klatkę, a na 100 Hz gubiła co szóstą. Oszczędzanie zostaje, ale dopiero po 30 s ciszy.
- **Klatka, na której nic się nie zmieniło, nie idzie na ekran.** Przy 60 klatkach spokojny stół zjadał na Macu około 22% jednego rdzenia
  zamiast wcześniejszych 13%, a prawie połowa klatek była powtórzeniem poprzedniej. Bez nich jest 16%. W menu za oknem coś spada,
  więc tam zmienia się każda. Co trzydziesta powtórzona i tak idzie: telefon potrafi wyczyścić płótno gry leżącej w tle, a nieruchoma
  teczka zostałaby wtedy czarna aż do dotknięcia.
- **Małe scenki przy stole, jedna na kilkanaście rozdań.** To odpowiedź na uwagę testera o monotonii, bez nowych trybów i bez niczego
  do zrobienia. Rozgrywają się na krawędzi stołu, gdzie nie ma kart ani przycisków, trwają kilka sekund i lecą dalej, gdy ktoś
  rozda następną rękę. Liczą się rozdania, a nie czas, więc nie ma na co czekać. Każda wraca dopiero wtedy, gdy były już pozostałe.
- **Za scenki nie ma monet ani odznaki.** Mają być drobiazgiem, który ktoś kiedyś zauważy, a nie kolejną listą do odhaczenia.
- **W samouczku i w Powtórce scenek nie ma**, bo tam się słucha i liczy. Nie widzi ich też nikt, kto prosi system o mniej ruchu.
- **Krupier przysypia po 40 s bez dotknięcia**, a każde stuknięcie go budzi. Gra porzucona na biurku też ma wyglądać na żywą.
- **Ręka w historii ma numer, a nie godzinę.** Tester gubił się w długiej liście i sam zauważył, że godzina nie pomoże, bo w minucie
  mieści się kilka rozdań. Numer stoi nad wynikiem, więc karty mają tyle samo miejsca co wcześniej, i zostaje ten sam po przełączeniu
  na same błędy.
- **„i” w kółku znaczy w grze jedno: stuknij, a Bolec wyjaśni.** Jest przy cenie błędów, przy pechu i przy karcie gościa. Wyjaśnienia
  już były, tylko nic ich nie zdradzało. Cały wiersz jest przyciskiem, bo w sam znaczek palec by nie trafił.
  Pierwsze stuknięcie zawsze wyjaśnia, a żarty przychodzą przy następnych (od 1.7.1).
- **Opis odznaki leży na karteczce, a zdanie o 500 monetach obok monety pod spodem.** Wcześniej były jednym blokiem tekstu i wyglądały,
  jakby premia dotyczyła tylko klikniętej odznaki.
- **Karta gościa leży też w teczce, zaraz pod liczbami.** Autor nie pamiętał, czy odebrał dzisiejszą pieczątkę, a karta pokazuje się
  przy stole tylko raz dziennie. Teczka to miejsce na wszystko, co jest „o mnie”, a pierwszą część widać po otwarciu na każdym
  telefonie, bez przewijania. Tu się ją tylko ogląda: pieczątkę przybija się dalej przy stole, żeby nie było dwóch miejsc na to samo.
- **Licznik do zdrapki zostaje pod tą, która już czeka.** Wcześniej zdrapka zajmowała jego miejsce i wyglądało to, jakby rozdania
  przestały się liczyć. W pionie to ona podjeżdża w górę, a nie licznik w dół, bo niżej w Szkółce zaczyna się czapka Bolca.
- **Spóźnione kliknięcie podbijało stawkę.** Przeglądarka dosyła kliknięcie za palcem zwykle po chwili, ale gdy dotknięcie budzi dźwięk,
  nawet po sekundzie. Po „BIORĘ” na karcie gościa trafiało wtedy w żeton 100, który leży pod spodem. Teraz liczy się tylko
  kliknięcie w to, czego ten palec naprawdę dotknął. Wyszło przypadkiem, na zapchanym komputerze, więc jest na to próba w `check.mjs`.
- **Fala w teczce wchodziła pod panel.** W poziomie kartka z liczbami się nie przewija, a na niskim oknie (np. 1366×657 z paskami
  przeglądarki) była wyższa niż miejsce nad panelem. Teraz wiersze stoją tam ciaśniej, a wykres jest tak niski, jak trzeba.

## 2026-12-30, wersja 1.6

- **Powtórka to jeden ruch na sytuację, bez dogrywania ręki.** Dziesięć pytań trwa około minuty, więc mieści się w kolejce, a dobry
  ruch nigdy nie kończy się napisem „KASYNO GÓRĄ", który uczyłby czegoś odwrotnego.
- **Karty w Powtórce są ustawione i stół mówi to wprost.** Dlatego nie ma w niej monet, statystyk ani odznak, a zwykłe rozdania
  zostają losowe. Zmienia się tylko lista „Do poćwiczenia".
- **Najgorsze pole wraca do skutku, zanim przyjdzie kolej na następne.** Gdy każde szło po razie, przy długiej liście po wyniku 9/10
  nic z niej nie znikało. Gdy lista jest pusta albo krótka, resztę dopełniają pułapki, w które wpada prawie każdy.
- **Po pomyłce dalej puszcza tylko dobry ruch.** Bolec tłumaczy, szanse leżą na stole, a ręka sama zapamiętuje, gdzie kliknąć.
- **Przycisk w Szkółce jest tylko przed pierwszym rozdaniem i tylko wtedy, gdy jest co powtarzać.** Potem ROZDAJ ma całe miejsce dla
  siebie. W teczce Powtórka czeka zawsze.
- **Przycinanie w teczce.** Zgłosił je tester, bez urządzenia. Kółko przestawiało papier skokami po 40 px i nie działało z kursorem
  nad odznaką, a pod palcem przeglądarka co klatkę przestawiała około 28 niewidocznych przycisków. Teraz papier dojeżdża do celu,
  a przyciski czekają, aż stanie. Zmierzone w Chrome ze spowolnionym procesorem, nie na prawdziwym telefonie.
- **Piątka dnia odłożona.** Autor chce kiedyś pójść w stronę udostępniania, ale nie teraz i niekoniecznie w tej postaci.
- **Szkółka zostaje przy tych samych monetach.** Tester pytał o wyłączenie zarabiania albo osobną walutę. Podpowiedzi dają najwyżej
  około 1% stawki na ręce, a drugą walutę trzeba by każdemu tłumaczyć. Autor też jest przeciw.

- **Święta i pory roku to same ozdoby.** Bolec miał teksty na święta, a sala cały rok wyglądała tak samo. Nie doszedł żaden przycisk,
  żadna nagroda ani nic, co można przegapić, bo gra ma być przerwą, a nie kalendarzem obowiązków.
- **Ozdoby wiszą dłużej niż samo święto**: od 20 grudnia do Trzech Króli i przez ostatni tydzień października. Kto zagląda raz
  w tygodniu, też ma je zobaczyć. Fajerwerki są tylko w sylwestra i Nowy Rok, a dzień zaczyna się tu o 5 rano, więc trwają całą noc.
- **Ozdoby wchodzą na rzeczy, które już stoją w sali.** Świece dostają stroik albo dynię, kotka czapkę, a okno pogodę. Dzięki temu
  nic nie zasłania kart ani przycisków i działa na każdym ekranie. Korona ze sklepiku zostaje na głowie, bo ktoś za nią zapłacił.
- **Pogodę widać tylko w menu.** Przy stole nie ma okna, a coś, co się tam rusza, odciągałoby wzrok od kart.
- **Kto prosi system o mniej ruchu, ma niebo bez płatków i fajerwerków.** Ozdoby, które stoją, zostają.

## 2026-12-30, wersja 1.5.2

- **Przerwa między imionami jest ważniejsza niż to, żeby kwestia nie wracała.** Gdy w temacie zostały same kwestie z imieniem, Bolec
  mówił je jedną po drugiej, średnio raz na 46 rozdań w Szkółce. Teraz rozkłada je po całym temacie, a gdy mimo to zostaną na koniec,
  powtarza najdawniejszą bez imienia. Wykrył to test, który przechodził trzy razy na cztery, bo losował za mało kwestii.
- **Test, który czasem pada, to błąd do znalezienia, a nie do powtórzenia.** Ten akurat miał rację.

## 2026-12-30, ustawienia strony i wypychanie

- **Push po każdym skończonym etapie, bez pytania.** Tak chce autor. Dotąd na stronę szły całe wersje naraz. Testy przed pushem zostają,
  bo `main` to od razu żywa gra.
- **Gra jest dostępna tylko przez HTTPS.** Kto wpisał adres z samym `http://`, zostawał na nieszyfrowanej stronie, a tam przeglądarki
  nie uruchamiają `sw.js`, więc granie bez sieci nie działało. Autor poprosił o „Enforce HTTPS" w ustawieniach Pages tego repo. W plikach
  tego nie widać.
- **Zapis spod `http://` nie przechodzi na HTTPS.** Dla przeglądarki to dwie różne strony, więc kto grał pod starym adresem, zaczyna od
  zera. Nie przenosimy go, bo wszystkie nasze linki prowadzą przez HTTPS i dotyczy to najwyżej kogoś, kto wpisał adres ręcznie.

## 2026-12-30, wersja 1.5.1

- **Dzień w grze zaczyna się o 5 rano, a nie o północy.** Kto zagrał po północy, zużywał w nocy pieczątkę nowego dnia i rano nic
  na niego nie czekało. Autor zapytał, dlaczego jej nie ma, skoro jest nowy dzień. Teraz noc należy jeszcze do wczoraj. Piąta to też
  godzina, o której Bolec kończy z nocnymi tekstami (`daytime` w `coach.js`). Tym samym dniem (`gameDay` w `ledger.js`) liczą się
  zdrapki ratunkowe, a daty w teczce zostają z kalendarza, bo mają się zgadzać z tym, co ktoś widzi na telefonie.
- **Na karcie gościa stoi, od której czeka nowa pieczątka.** W wersji 1.5 imię zajęło miejsce zasady i nie było jej gdzie przeczytać.
  Napis razem z najdłuższym imieniem ma 131 px, a na najwęższym telefonie mieści się 138.
- **Po przerwanej ręce karta gościa przychodzi przed następnym rozdaniem.** Przerwana ręka ma pierwszeństwo, ale karta czekała
  wtedy aż do następnego siadania. Na telefonie przerywa się co chwilę, więc pieczątki brakowało akurat tym, którzy wracają. Karta
  nie wyskakuje sama zaraz po ręce, bo zabierałaby przycisk spod palca i ucinała Bolca w pół zdania. Swoją pierwszą dalej poznaje
  się dopiero przy siadaniu.
- **Numery wersji ustala ten, kto pisze kod.** Autor nie chce się w to wtrącać. Poprawki i drobne zmiany podnoszą trzecią liczbę,
  nowe rzeczy drugą.

## 2026-12-30, wersja 1.5

- **Bolec pyta o imię raz, przed pierwszym wejściem do menu.** Autor chciał, żeby imię podawało się na dzień dobry i szło do teczki.
  Kto nie chce, naciska „Bez imienia" i nikt już o to nie pyta, a zmienić zdanie można ołówkiem w teczce. Ci, którzy grali wcześniej,
  też dostają to pytanie, ale Bolec mówi wtedy, że powinien był spytać dawno. Imię leży w przeglądarce, jak cała reszta zapisu.
- **Klawiatura do imienia jest nasza.** Systemowa zasłania pół ekranu, przesuwa stronę, poprawia imiona po swojemu i nie pasuje do
  pikseli. Nasza ma rząd polskich liter tylko po polsku. Na komputerze działa też zwykła, razem z prawym Altem.
- **Imię ma najwyżej 12 liter i 54 px.** Tyle zajmuje „Przemysława", najszersze prawdziwe imię, na jakie trafiliśmy. Przy szerszych
  kilkadziesiąt kwestii robiło dymek na cztery wiersze, który zasłaniał sumę ręki.
- **Bolec woła po imieniu najwyżej co trzeci raz.** Kwestie z imieniem są w każdym temacie, ale w każdym zdaniu brzmiałby jak
  telemarketer. Imię stoi zawsze w mianowniku i bez rodzaju, bo odmiany i płci nie da się zgadnąć.
- **Odznak jest razem z ukrytą dokładnie cztery rzędy po sześć.** Rzędy mają temat: na początek, z kart, za głowę, za wytrwałość.
  Ostatnie miejsce leży zakryte, dopóki ktoś go nie odkryje. Żadna nie wymaga grania dzień po dniu ani w określonej porze, a odznaka
  za trzy siódemki odpadła, bo trafia się raz na kilka tysięcy rozdań.
- **Monety rosną z odznakami, a nie ze stawką.** Autorowi dalej wydawało się, że portfel ciągnie w dół, i symulacja przyznała mu
  rację. Kto obstawiał ćwierć portfela, po stu rozdaniach w połowie przypadków był na minusie, bo wahania rosły razem ze stawką,
  a prezenty nie. Do tego typowa zdrapka dawała 400 monet przy średniej 561, którą robiły rzadkie duże wygrane. Teraz najmniejsze
  zdrapki są większe, każda odznaka daje raz 500 monet (także te zdobyte dawniej) i powiększa wszystkie zdrapki za 21 rozdań o 5%.
  Zdrapka daje średnio 622 monety bez odznak, 1005 z połową i 1375 z kompletem.
- **Co to dało,** gdy ktoś gra z głową i siada z tysiącem monet (w nawiasie wersja 1.4):

  | Stawka | serie po 21 rozdań na minusie mimo zdrapki | na minusie po 100 rozdaniach | środkowy wynik po 100 |
  | --- | --- | --- | --- |
  | 100 | 9% (19%) | 0% (5%) | 6250 (3290) |
  | ćwierć portfela | 36% (44%) | 9% (51%) | 5290 (1215) |

  Cały sklepik kosztuje tyle samo, ale starcza na niego po dziesięciu dniach po pięć minut, a nie po piętnastu, siedemnastu.
  Kto od tysiąca monet wali po 500, dalej w dwóch posiedzeniach na trzy choć raz zostaje z niczym.
- **Premia nie zależy od stawki i wypłaca się raz.** Inaczej opłacałoby się grać za maksa albo kasować teczkę.

## 2026-12-30, wersja 1.4

- **Sześć talii zamiast jednej.** Autor chce szans jak w legalnym kasynie i wybrał sześć, gdy zobaczył liczby. Wszystkie tasuje się
  razem przed każdym rozdaniem, więc liczenia kart dalej nie ma. Średni wynik na rozdanie, w stawkach: gra z tabeli -0,40% (przy
  jednej talii było +0,17%), z głową -1,4%, na czuja -5,2%. Pierwsza liczba jest policzona ze wszystkich układów, reszta z 27 mln
  rozdań na gracza.
- **Tabela strategii jest teraz ta sama co przy prawdziwym stole.** Zmieniło się 14 pól, na przykład na ósemce już się nie podwaja,
  a jedenastka na asa to HIT.
- **Bolec mówi zawsze to samo co ściąga.** Przy jednej talii dokładny rachunek czasem wygrywał z tabelą, głównie przy 16 z małych
  kart na dziesiątkę, i trzeba było to tłumaczyć. Przy sześciu inny ruch bywa lepszy najwyżej o dwie setne stawki, więc wyjątki
  i teksty o nich wypadły. Granie z tabeli nigdy nie jest błędem.
- **STAND na 16 przeciw dziesiątce nie jest już błędem.** HIT jest lepszy o 0,006 stawki, czyli to prawie rzut monetą, i tak mówi
  Bolec.
- **Ręce krupiera liczą się bez powtórek.** Przy sześciu taliach dawny rachunek trwał do 170 ms na szybkim komputerze, więc telefon
  by się zacinał. Te same karty w innej kolejności to ta sama ręka, więc `routes` w `odds.js` układa je raz. Średnio jest 2,5 ms,
  a najgorzej 40, czyli tyle co dawniej przy jednej talii, z identycznym wynikiem.
- **Zdrapka za 21 rozdań daje średnio 561 monet, a nie 533.** Miarą jest dalej ktoś, kto gra na czuja i zawsze za 500, a sześć talii
  zabiera mu trochę więcej.
- **Telefon trzyma pion, także gdy ktoś leży na boku.** Autor o to poprosił, bo obrócona gra robiła się śmieszna. Zwykła strona nie
  może zablokować ekranu, przeglądarki pozwalają na to najwyżej zainstalowanej grze i tam o to prosimy (`hold`). Wszędzie indziej,
  gdy system obróci stronę, gra obraca się z powrotem i stoi tak, jak telefon. Zostaje tylko krótka animacja systemu.
- **Telefon to ekran dotykowy, którego krótszy bok ma mniej niż 600 px.** Tablet, rozłożony składak i komputer obracają się jak
  dawniej, bo układ poziomy ma tam dość miejsca, a rozłożony iPhone Duo sam z siebie jest szerszy niż wyższy.
- **Składaki mają swoje ekrany w `tests/devices.js`.** Rozmiary iPhone'a Duo podaje WebKit (382x580 złożony, 669x867 i 951x585
  rozłożony), a Foldów są przeliczone z pikseli. Poprawki wymagał tylko prawie kwadratowy Fold: dostawał układ poziomy, mały i pusty,
  a teraz bierze pionowy, w którym wszystko jest większe.
- **Bolec ma ciało głęboko poniżej krawędzi.** Autor zobaczył w menu na komputerze, gdzie kończy się rysunek. Teraz jest o 22 px
  dłuższy, a w menu na telefonie stoi za kafelkiem. W podsumowaniu i teczce na komputerze przesunął się w głąb ekranu, bo krawędź
  ucinała mu rękę. Pilnuje tego test we `flow.test.js`.
- **Zaległości z teczki są przenumerowane.** Pole to numer wiersza ściągi, a wiersze się przesunęły. Stare leżą w zapisie pod nazwą
  `debts` i przy wczytaniu przechodzą przez `MOVED` w `ledger.js`. Następna zmiana wierszy będzie wymagała tego samego.

## 2026-12-30, wersja 1.3

- **Bolec narysowany od nowa: blondyn, płasko.** Autorowi nie pasował do klimatu, zwłaszcza czapka, która udawała coś realnego.
  Rogi były rurkami cieniowanymi na okrągło w czterech tonach, a reszta gry (kot, figury na kartach, jego własny kołnierz) jest
  płaska. Teraz wszystko na nim ma dwa tony, twarz ma kolor skóry jak figury, a oczy to ciemne owale z błyskiem.
- **Czapka zamiast kaptura.** Kaptur opinał twarz jak kominiarka i zostawiał z włosów wąską lamówkę. Czapka siedzi na głowie, więc
  widać całą blond czuprynę. Wzorem była ikona czapki ze sklepiku.
- **Ubranie jest o ton ciemniejsze.** Przy świecach najjaśniejsze mają być twarz, włosy i dzwonki. Strój domino dostał za to
  jaśniejsze rampy, bo jego czarna połowa zlewała się z mrokiem.
- **Prawy róg nie może sięgać dalej niż 37 px od środka twarzy na wysokości sumy ręki.** Szerszy zasłaniał tabliczkę na iPhonie SE.
  Pilnuje tego test w `table.test.js`.

## 2026-12-30, wersja 1.2

- **Przy stole żadnych ulg.** Autor chce szans jak w legalnym kasynie, więc pomoc przychodzi tylko spoza stołu. Przy okazji
  wyszło, że jedna talia jest dla gracza trochę łaskawsza niż sześć, którymi zwykle grają kasyna. Stąd wersja 1.4.
- **Portfel ma rosnąć, więc większe są prezenty, a nie szanse.** Autor zauważył, że na dłuższą metę każdy kończy na zdrapkach
  ratunkowych i nie ma za co kupować w sklepiku. Symulacja (`tools/economy.mjs`) pokazała, że winna jest nie średnia strata, tylko
  wahania. Stół zabiera 1% stawki komuś, kto gra z głową, i 5% komuś, kto gra na czuja, za to 21 rozdań po 100 potrafi dać plus albo
  minus 500. Zdrapka za 21 rozdań daje teraz średnio 533 monety zamiast 174, a pełna karta gościa 5377 zamiast 2177.
- **Miarą zdrapki jest najgorszy gracz.** 21 rozdań na czuja i zawsze za 500 kosztuje średnio 525 monet, więc tyle mniej więcej
  zdrapka oddaje. Przy każdej niższej stawce portfel z czasem rośnie. Pilnuje tego test w `tests/seat.test.js`.
- **Co to dało:** przy stawce 100 w dłuższym posiedzeniu bankrutuje 3-4% graczy, a nie 23-35%. Na cały sklepik starcza po dwóch,
  trzech tygodniach po pięć minut dziennie, a nie po sześciu, ośmiu. Kto od tysiąca monet wali po 500, dalej kończy z niczym
  w ośmiu posiedzeniach na dziesięć, więc cena za maksa bez opamiętania została.
- **Zdrapka nie zależy od stawki.** Wtedy najbardziej opłacałoby się grać za maksa.
- **Bolec mówi „jutro", a nie „następnym razem".** Autor zrozumiał z tego, że pieczątek może być kilka dziennie. Jest jedna na dzień,
  a zasada stoi na karcie.

## 2026-12-29, wersja 1.1

- **Sekret jest opisany tylko w kodzie.** Autor chce, żeby wiedzieli o nim wyłącznie wtajemniczeni, więc nie ma go w żadnym opisie,
  także tutaj. Co wolno powiedzieć, mówi `wizja.md`.
- **Środkowy palec jest o trzy piksele krótszy.** Po poprzedniej poprawce wyszedł autorowi za długi. Teraz wystaje z pięści o osiem
  pikseli zamiast jedenastu i dalej czyta się od razu, bo robią to symetria i ruch, a nie długość. Długość to jedna stała, `FINGER`
  w `art/joker.js`. Po jej zmianie trzeba poprawić też położenie ręki w `HANDS` (`actors/joker.js`), bo liczy się od czubka palca.
- **Obrazek na kafelek w portfolio też rysuje gra.** Pierwszy powstał osobno i zestarzał się w kilka godzin, bo doszły sklepik,
  teczka i drugi przycisk dźwięku. Teraz odświeża go jedno polecenie (koniec `architektura.md`).

## 2026-12-29, uwagi pierwszych testerów

- **Środkowy palec wyjeżdża z pięści.** Autorowi wyglądał nienaturalnie i dało się go wziąć za wskazujący. Teraz widać grzbiet
  dłoni, po obu stronach zgięte palce, a środkowy jest grubszy i dłuższy. Najpierw wjeżdża sama pięść, potem palec wysuwa się
  z niej jak na korbkę, w rytm terkotu, który już był w dźwięku. Symetria i ruch mówią, o który palec chodzi.
- **Muzyka ma swój wyłącznik.** Same efekty dało się włączyć od początku, ale ta sama ikona po kolei przechodziła przez trzy tryby
  i nikt tego nie odkrył. Teraz w rogu są dwie ikony, nuta i głośnik, każda robi jedną rzecz. Nuta przy wyciszonej grze
  włącza dźwięk, a głośnik pamięta, czy muzyka grała.
- **Teczka gracza: jedno miejsce na wszystko, co trwa dłużej niż jedno posiedzenie.** Tester chciał ogólnego bilansu, a podobne
  gry chwalone są za osiągnięcia. W teczce jest bilans od pierwszej ręki z wykresem, odznaki, pola do poćwiczenia, zasady stołu
  i kilka zdań o prywatności. Leży w rogu menu i nikomu nie wchodzi w drogę: nową odznakę ogłasza tylko mała plakietka między
  rozdaniami.
- **Bilans liczy samą grę, bez zdrapek i prezentów.** Portfel mówi, ile można wydać, a bilans, jak naprawdę idzie z kasynem.
- **Odznak jest dwanaście i żadna nie wymaga grania dzień po dniu.** Za cierpliwość, dobre ruchy i rzadkie układy, a jedna za ruch
  tak zły, że Bolcowi zabrakło słów. Seria dni z karą za przerwę zamieniłaby zabijacz czasu w obowiązek.
- **Nic nigdy nie blokuje grania.** Tester chciał kary za przegranie wszystkiego, nawet monet dopiero następnego dnia, ale sam
  zauważył, że ktoś, kto gra w kolejce, już na coś czeka. Karą jest więc coraz mniejsza zdrapka ratunkowa: 500, 300, a potem
  100 monet, następnego dnia znowu 500. Przy stawce 10 ostatnia starcza na dziesięć rozdań, a kto wali po 500, ma ją na chwilę.
- **Zdrapki odkładają się w stos.** Co 21 rozdań dochodzi jedna, na ikonie widać liczbę, najwyżej 99+. Po zdrapaniu można od razu
  wziąć następną. Przy pustym portfelu najpierw idzie zapas, a ratunkowa dopiero wtedy, gdy nic nie zostało.
- **Sklepik Bolca sprzedaje tylko wygląd.** Monety miały do czegoś służyć, ale cokolwiek, co zmienia karty albo szanse, zepsułoby
  uczciwość i naukę. Są więc cztery półki: sukno, rewers kart, futro kotki i strój Bolca, na każdej jedna rzecz za darmo i cztery
  do kupienia, razem za około 27 tysięcy monet. Najtańsza kosztuje 300, więc pierwszy zakup zdarza się szybko, a na królową
  zbiera się długo.
- **W sklepiku nie ma katalogu, jest prawdziwy stół.** Każdą rzecz przymierza się od razu na swoim miejscu i za darmo, a bez zakupu
  wszystko wraca. Dzięki temu nikt nie kupuje w ciemno, a sklepik nie potrzebuje osobnych obrazków.
- **Bolec nie bierze ostatnich stu monet.** Inaczej dałoby się wydać wszystko, a potem brać zdrapkę ratunkową, która jest dla tych,
  co przegrali. No i po zakupach zawsze jest za co zagrać.
- **Sklepik jest w menu, a nie przy stole.** W trakcie gry nic do niego nie namawia. Czerwona kropka świeci tylko do pierwszej
  wizyty i dopiero wtedy, gdy ktoś już zagrał i ma za co kupić.
- **Karta stałego gościa zamiast serii dni.** Pieczątka i monety przy pierwszym siadaniu każdego dnia, od 300 do 1777, a z siódmą
  także zdrapka. Dni nie muszą być z rzędu, więc przerwa niczego nie zabiera. Kto siada pierwszy raz w życiu, najpierw gra, a kartę
  poznaje dopiero przy następnym siadaniu. Datę bierzemy z telefonu gracza i nie pilnujemy, czy ktoś jej nie przestawia: gra jest
  dla niego, nie przeciw niemu.
- **„Czy kasyno oszukuje?"** Najczęstsza skarga pod grami w blackjacka to ustawione karty. Teczka zestawia, ile czego było, z tym,
  ile powinno być przy uczciwej talii, więc każdy może to sprawdzić na własnych rękach.
- **Bolec mówi najwięcej tam, gdzie słychać go najczęściej.** Tester chciał więcej tekstów, więc najpierw policzyliśmy na 12 tysiącach
  rąk, które tematy wracają. Powtórka przychodziła po 45 do 60 rękach, dziś najwcześniej po 117. Doszły też nowe okazje: wynik o jedno
  oczko, 20 przegrane z 21, pięć kart bez przebicia, trzy siódemki, wysiedziana wygrana, najwyższa stawka, dni tygodnia i święta.
- **Bolec pamięta między wizytami, co już mówił.** Przy partiach po pięć minut losowanie od nowa za każdym razem dawało w kółko te same
  żarty, choćby było ich tysiąc. Lista leży pod osobnym kluczem, więc żart nie przepisuje całego zapisu gry.
- **Po 40 rękach Bolec zauważa, że miało być pięć minut, a po 120 radzi przerwę.** Raz na 40 rąk i jednym zdaniem, bez okienek.
  Żarty o passach nie namawiają do odrabiania strat, przeciwnie, przypominają, że karty nie mają pamięci.
- **Adres modułu ma odcisk wydania.** Aktualizacja przy powrocie do menu działała w Chrome, ale na iPhonie ta sama karta dalej
  uruchamiała starą grę, ile razy by jej nie odświeżyć: Safari trzyma moduły z `modulepreload`, dopóki karta żyje. Testerzy mogli
  więc nie widzieć tego, o co sami prosili. Teraz `sw.js` zapisuje stronę z mapą importów, w której każdy moduł ma nowy adres po
  każdej zmianie. Wydania się nie mieszają, a gra dalej nie potrzebuje builda. Znalazł to dopiero symulator, bo lokalny serwer
  pomija `modulepreload`. Dlatego aktualizację sprawdzamy na serwerze z `--live`, który podaje pliki tak jak GitHub Pages.
- **README pokazuje grę w ruchu.** Animacja mówi więcej niż opis, a nad nią jest link, bo kto trafia na repo, najpierw chce
  zagrać. Nagrywa ją `tools/assets.mjs` z prawdziwych scen, więc po zmianie rysunków wystarczy go uruchomić. Świece w niej nie migoczą,
  bo to podwajało plik.
- **Wykres ma najwyżej 120 punktów.** Gdy się zapełni, zostaje co drugi, więc zapis nie rośnie z liczbą rozegranych rąk.

## 2026-12-29, przed oficjalnym wydaniem

- **Całość zostaje statyczna.** Autor powiedział wprost: bez bazy danych i serwera, ma być przyjazna dla sieci. Wszystko, co gra
  pamięta, leży w przeglądarce gracza, a na GitHub Pages idą same pliki.
- **Błąd nie zatrzymuje gry.** Portfel i ręka zapisują się przy każdym ruchu, więc po wyjątku scena wstaje od nowa z zapisu
  (`recover` w `main.js`). Drugi błąd z rzędu prowadzi do menu, trzeci porzuca przerwaną rękę i sesję, bo pewnie to one szkodzą,
  a monety zostają. Wcześniej wyjątek w połowie rozdania zostawiał stół bez przycisków.
- **Zapis przechodzi kontrolę.** Uszkodzone karty w przerwanej ręce wieszały grę na stałe, bo liczenie szans nigdy się nie
  kończyło. Teraz z zapisu wraca tylko to, co ma sens, a reszta zaczyna od zera.
- **Druga karta z grą nie kasuje postępu.** Stara karta trzymała portfel w pamięci i jedno kliknięcie zapisywało go na nowszym.
  Teraz po powrocie do karty gra porównuje zapis i bierze świeższy.
- **Gdy gra nie wstanie, strona mówi dlaczego.** Stara przeglądarka i urwane pobieranie kończyły się ciemnym ekranem. Skrypt w
  `index.html` jest celowo w starym JavaScripcie, bo ma zadziałać tam, gdzie reszta nie działa.
- **Po sześciu godzinach przerwy zaczyna się nowe posiedzenie.** Na telefonie grę się zamyka, zamiast klikać PODSUMUJ, więc jeden
  paragon potrafił zbierać ręce z całego tygodnia. Przerwana ręka czeka mimo to.
- **Nowa wersja wchodzi przy powrocie do menu.** Wcześniej poprawkę było widać dopiero przy drugim otwarciu gry. Teraz `sw.js`
  mówi stronie, że pobrał coś nowego, a ta wczytuje się od nowa za zasuniętą kurtyną. Ręki nikomu nie przerywa, a okienka
  „odśwież stronę" nie trzeba.
- **Zdrapka jest zapisana, zanim ktoś ją zdrapie.** Wcześniej wyjście i powrót losowały nową, więc dało się wybrać najlepszą.

## 2026-12-29, gra na żywo

- **Push na `main` i sprawdzanie na żywej stronie bez pytania.** Autor na to pozwolił, byle po testach. Gdy coś się popsuje:
  powiedzieć o tym i naprawić.
- **Gra uruchomiona z ikony na iPhonie ma własną wysokość.** System daje takiej stronie okno niższe o pasek stanu (793 zamiast
  852 px) i na dole zostawał ciemny pas. Okno rośnie do całego ekranu dopiero wtedy, gdy dokument ma `100vh` i nie jest przycięty,
  stąd reguła `display-mode: standalone` w `style.css`. W zwykłym Safari `100vh` jest za wysokie, więc tam zostaje 100%.

## 2026-12-29, uwagi autora po graniu na telefonie

- **Stosik na stole sam idzie za stawką.** Rysował osobną kwotę, przepisywaną tylko wtedy, gdy była pusta, więc dołożone żetony
  było widać dopiero po ROZDAJ. Testy tego nie złapały, bo sprawdzały liczbę w środku gry. Teraz stosik liczy się z tego, co leży
  na stole (`onTable`), dołożony żeton kładzie się na wierzch, a testy czytają kwotę z narysowanej klatki (`stage.shows`).
- **Po ręce stawka sama wraca z portfela na stół.** Zawsze widać, o ile zagra się następną, bez zgadywania.
- **Palec działa przy puszczeniu przycisku, a nie przy kliknięciu.** Gdy dwa kciuki dotykają ekranu naraz, ani Safari, ani Chrome
  nie wysyła kliknięcia za żaden z nich: słychać stuk, a żetonu nie przybywa. Kliknięcie dosłane za palcem jest pomijane, a mysz,
  klawiatura i czytnik ekranu działają po staremu. Nie blokujemy go przez `preventDefault`, bo VoiceOver mógłby przestać działać.
- **Muzyka gra tam, gdzie telefon ją odda.** Bas i pady leżały poniżej 400 Hz, a tego mały głośnik prawie nie gra, więc samo
  podkręcenie nic by nie dało. Doszło elektryczne pianino w środku pasma, kontrabas z szarpnięciem struny i wyraźniejsze miotełki.
  Z telefonu słychać teraz średnio -26 LUFS zamiast -35, czyli dla ucha mniej więcej dwa razy głośniej.
- **Przy wygranej i w chwilach napięcia muzyka schodzi na drugi plan** (`DUCK` w `audio.js`). Dzięki temu może być głośniejsza
  na co dzień, a fanfary nie gryzą się z akordem, który akurat gra.
- **Poziomy w LUFS:** blackjack -14, wygrana -19, przegrana -21, żetony -23, muzyka średnio -24, kliknięcie -30, najechanie -31.
  Głuche stuki (karta, STAND, pieczątka) mają też składnik powyżej 1 kHz, bo inaczej na telefonie znikały.
- **Bolec przedstawia się pełnym zdaniem**: „tu Bolec", „jestem Bolec". Samo „Siema, Bolec!" brzmiało, jakby tak nazywał się gracz.
- **Po polsku ZA DUŻO, nie BUST.** Zrozumie to każdy bez słownika. Na środku stołu jeden wiersz, bo dwa zasłaniały karty i sumę.
  Dopisek przy sumie jest przez to szerszy, więc nie wystaje w lewo poza karty: tam sięga dzwonek Bolca.
- **Bolec ma środkowy palec, ale rzadko.** Pokazuje go po przegranej ręce z ruchem, który kosztował co najmniej 0,4 stawki
  (dobieranie na 17 i więcej, double na 16), i za czwartym szturchnięciem z rzędu. Częściej przestałoby śmieszyć.
- **Palec wskazujący wyleciał.** W tej skali każdy pojedynczy palec wygląda jak środkowy, także z odstawionym kciukiem.
  Przy powitaniach i radach Bolec celuje w stół pistoletem z palców.
- **Zdrapki tłumaczą się same.** Autor nie wiedział, kiedy się pojawiają i po co są. Między rozdaniami w miejscu biletu widać
  teraz, za ile rozdań będzie następny („za 7"), a po stuknięciu Bolec mówi resztę. Sam złoty pasek pod licznikiem monet nikomu
  nic nie mówił. Gdy bilet już leży, Bolec każe w niego stuknąć.
- **Ściąga w Szkółce mieści się na jednym ekranie**, bez zakładek i przewijania: 23 wiersze, bo sąsiednie sumy grane tak samo są
  sklejone. Budują ją te same tabele, z których radzi Bolec (`SHEET` w `strategy.js`), więc nie mogą się rozjechać.
- **Pod ściągą gra stoi w miejscu**, nawet z kartą w powietrzu. Dlatego można ją otworzyć w każdej chwili, a wraca się do dokładnie
  tego samego ruchu. Wstecz na telefonie najpierw chowa ściągę, dopiero potem odchodzi od stołu.
- **Wstecz nie wyrzuca już z gry po dłuższej przerwie.** Safari i Chrome pomijają wpisy w historii, które strona dodała bez udziału
  gracza, a gra dokładała wpis w odpowiedzi na samo Wstecz. Kto czytał ściągę ponad 10 sekund i cofnął dwa razy, lądował poza grą.
  Teraz wpisy powstają tylko zaraz po dotknięciu, od razu na całą drogę do menu. Sprawdzone w Safari na iOS w symulatorze, strzałką
  i palcem od krawędzi. Dla Chrome na Androidzie jest tylko model jego zasad w testach.
- **Dotknięcie przy bocznej krawędzi telefonu nie zamyka ściągi.** Gest Wstecz zaczyna się od dotknięcia, które przeglądarka najpierw
  oddaje stronie. Ściąga brała je za stuknięcie obok karty, zamykała się, a Wstecz cofało jeszcze raz, od razu od stołu.
- **Ściąga od razu świeci na pole dla ręki na stole**, a palec albo mysz czyta każde inne. Kolory są takie jak na przyciskach,
  a litery dla tych, którzy ich nie odróżniają. Zamiast kasynowych skrótów Dh i Ds pod D jest pasek w kolorze ruchu zapasowego.
- **Gdy dokładny rachunek przegłosuje tabelę, ściąga mówi to wprost** („Z tymi kartami lepiej STAND"). Zdarza się to na przykład
  przy szesnastce z małych kart przeciw dyszce i bez wyjaśnienia wyglądałoby na błąd.
- **Na żywioł ściągi nie ma**, bo to gra bez podpowiedzi, a w samouczku byłaby za wcześnie. Bolec wspomina o niej raz, po pierwszym
  błędzie, a jej ikona mruga, dopóki ktoś jej nie otworzy.
- **Stosik mieści dziewięć żetonów, nie osiem.** Stawka 490 miała wszystkie żetony dopiero w liczbie, a nie w stosiku. Znalazł to
  losowy gracz z testów.
- **Serwer do pracy pomija `modulepreload`, a GitHub Pages nie.** Safari po odświeżeniu dalej grało w starą wersję, więc poprawka
  wyglądała na telefonie, jakby nie działała. Na prawdziwej stronie lista zostaje, bo skraca pierwsze wczytanie.
- **Najpierw testerzy, potem portfolio.** Autor woli szybko puścić grę do ludzi i zbierać uwagi, niż szlifować ją dalej po cichu.
- **Krótki adres `/bj` mieszka w portfolio, nie w tym repo.** Autor chciał krótkiego linku do rozsyłania. Zewnętrzny skracacz
  ukryłby, że gra jest od niego, a na domenie były już takie skróty (`/poker`, `/tysiac`). W repo PejperO.github.io jest
  `public/bj.html` z przekierowaniem i podglądem linku, a `public/404.html` łapie inne pisownie, np. `/blackjack`, bo GitHub Pages
  rozróżnia wielkość liter. Źródła leżą na gałęzi `ft_react`, gotowa strona na `page`, więc każda zmiana idzie do obu.
- **Licencja: PolyForm Strict i osobna zgoda na ocenę przy rekrutacji.** Autor chce, żeby można było popatrzeć, uczyć się i odpalić
  grę u siebie, ale nie zarabiać na niej ani wrzucać jej gdzie indziej, nawet z podpisem. Licencje z listy GitHuba (MIT, GPL i reszta)
  na to pozwalają, więc odpadły. Sama PolyForm Strict obejmuje tylko cele niekomercyjne, a rekruter działa dla firmy, stąd
  dopisek na początku pliku. Tekst PolyForm jest dosłowny i tak ma zostać.

## 2026-12-29, od działającej gry do gotowej

- **Stuknięcie, które popędza karty, nie może zagrać następnego ruchu.** Palec stukający w ekran trafiał w przycisk, który
  właśnie się pojawił. Po popędzaniu przyciski czekają 0,35 s; kto nie popędza, nie czeka wcale.
- **Wstecz cofa do menu, a nie wyrzuca z gry.** Na telefonie to odruch, a zamknięta karta to stracony gracz.
- **Dwa kciuki naraz to nie powiększanie.** Przyciski mają `touch-action: none`, bo przy szybkiej grze strona sama by się
  przybliżała.
- **Przełącznik wyciszenia w iPhonie wycisza też grę**, a muzyka z innej aplikacji gra dalej (`audioSession: ambient`). Gra ma
  pasować do czekania na spotkanie.
- **Ogranicznik zamiast zwykłej kompresji dźwięku.** Domyślny kompresor przeglądarki spłaszczał ciche efekty, a najgłośniejszych
  i tak nie pilnował.
- **Praca bez sieci bez drugiej listy plików.** `sw.js` czyta odnośniki z `index.html`, więc nie da się zapomnieć o pliku.
  Pułapka: odpowiedzi trzeba w workerze przeczytać do końca, bo inaczej przy tylu plikach naraz Chrome staje w miejscu.
- **Na localhoście praca bez sieci jest wyłączona**, żeby przy zmianach nie wracały stare pliki.
- **Ikony i obrazek do udostępniania rysuje gra** (`node tools/assets.mjs`). Zmiana Bolca zmienia też ikonę.
- **Sprawdzanie w przeglądarkach bez Playwrighta.** Chrome steruje się przez DevTools, a silnikiem Safari przez kilkadziesiąt
  linii Swifta. Dzięki temu projekt nadal nie ma ani jednej zależności.
- **Uszkodzony albo stary zapis przerwanej ręki jest pomijany.** Wcześniej taki zapis blokował stół na dobre.
- **Skończona ręka ma jedną sumę.** As w trakcie gry pokazuje obie wartości („8/18"), ale przy rozliczeniu trzeba od razu
  widzieć, kto wygrał, więc zostaje samo „18".
- **Bolec nie siedzi na liście rąk.** W pionie zasłaniał karty, a przy krótkiej grze nie było czego przewinąć, żeby odszedł.
  Teraz schodzi po przeczytanym dymku, a stuknięcie w liczbę na paragonie przywołuje go z wyjaśnieniem tej liczby.
- **Bolec ustępuje kilku rękom.** W pionie się schyla, w poziomie odsuwa w bok. Przy czterech rękach na laptopie jego dzwonek
  zasłaniał minus i „-500" wyglądało jak wygrana.

## 2026-12-29, po uwagach do testu stylu

- **Ciemniej i tajemniczo: zgoda z autorem.** Na dopaminę działa kontrast i nagła nagroda, a nie stała jaskrawość. Gdy sala
  jest przygaszona, karty, złoto i wygrana świecą mocniej. Światło dają tylko świece, a po wygranej strzelają w górę.
- **Lampa wyleciała, są świece.** Zapowiadaliśmy królestwo przy świecach, a rysowaliśmy lampę. To była niekonsekwencja.
- **Znak PejperO w trzech miejscach:** rewers karty (tylko terminal, z mrugającym kursorem), kurtyna startowa i stopka menu
  (pełne logo). Na rewersie nie psuje klimatu, bo prawdziwe kasyna też drukują swój znak na kartach.
- **Kurtyna na start** ma też drugi cel: przeglądarka pozwala grać dźwięk dopiero po dotknięciu strony.
- **Bez „fury"**, a nazwy ruchów zostają angielskie także po polsku, bo tak się mówi w kasynie.
- **Ubezpieczenie jest, surrendera nie ma.** Żart Bolca ma pokrycie w matematyce: ubezpieczenie zawsze ma ujemną wartość
  oczekiwaną, więc w Szkółce liczy się jako błąd, a w podsumowaniu ma swoją linijkę.
- **Dokładne szanse zamiast symulacji.** `odds.js` liczy wszystkie układy pozostałej talii. Jedna decyzja to kilka milisekund,
  a wynik jest co do ułamka procenta, więc Bolec nigdy nie kłamie.
- **Ocena ruchu po utraconej wartości, nie po tabeli.** Ruch wbrew tabeli, który kosztuje grosze, to drobiazg (`slip`), a nie
  wpadka (`blunder`). Progi są w `strategy.js`.
- **Procent na przycisku to szansa na wygraną, a remis nie jest wygraną.** Dlatego w około 15% rozdań koronka stoi przy ruchu
  z niższym procentem: częściej remisuje, gra o dwie stawki albo nie dokłada monet do przegranej. Bolec mówi wtedy, skąd ta
  różnica (tematy `why` w i18n), a test w `coach.test.js` pilnuje, żeby jego wyjaśnienie zgadzało się z rachunkiem.
- **Zasady jak przy dobrym stole:** krupier stoi na każdym 17, blackjack płaci 3 do 2, double jest na dowolne dwie karty, także po
  splicie. Bezbłędna gra prawie nic nie kosztuje, więc w podsumowaniu „cena błędów" mówi prawdę.
- **Zdrapki od Bolca** (ze Scritchy Scratchy): jedna za każde 21 rozdań i jedna ratunkowa, gdy skończą się monety. Zawsze coś
  dają, bo to prezent, a nie zakład. Nie liczą się do wyniku sesji.
- **Wygrana w kolorze złotym, przegrana szara albo burgundowa.** Bez zieleni i czerwieni obok siebie, bo robi się choinka.
- **Teksty Bolca bez rodzaju gramatycznego gracza.** Nie wiemy, kto gra. Stąd „zbambusione" zamiast „zbambusiłeś".
- **Na telefonie wszystko na środku.** W teście karty były odsunięte o 8 px od Bolca, napis BLACKJACK szerszy od ekranu, a płótno
  wystawało tylko z prawej. Wyglądało to jak ucięty prawy bok.
- **Samouczek to prawdziwy stół z ułożoną talią**, a nie osobna animacja. Gracz klika te same przyciski, które potem spotka w
  grze, a zmiana wyglądu stołu od razu zmienia też samouczek.
- **Muzyka generowana na bieżąco**, bez plików. Nie zapętla się co do nuty, więc po godzinie nie męczy, i nie ma licencji
  do pilnowania.

## 2026-12-29, start

- **Balatro jako wzór czucia, nie wyglądu.** Autor je uwielbia, ale nie chce kopii. Lista w `styl.md`.
- **Baza wiedzy w repo** (`CLAUDE.md` i `docs/`). Autor chce, żeby zupełnie nowa sesja, także na innym koncie, mogła
  ruszyć od słowa „kontynuuj" i żeby szczegóły nie ginęły z kontekstu.
- **Czysty JS bez builda i zależności**, tak samo jak PokerCalculator i thousand-scorekeeper. GitHub Pages serwuje repo
  wprost pod `pejpero.com/BlackJack/`, a wpis w portfolio dopisuje się w repo PejperO.github.io (`public/portfolio.json`).
- **Własny silnik pixel artu na indeksach palety.** Obraz to tablica numerów kolorów, zamieniana na RGB na samym końcu.
  Dzięki temu światło i cień są przejściem po rampie zamiast przezroczystością, nic nie wychodzi poza paletę, a zmiana
  koloru to podmiana tabeli. Rysunki powstają w kodzie, więc nie ma plików graficznych ani licencji do pilnowania.
- **Karty tasowane od nowa przed każdą ręką.** Tak rozumiemy „automatyczny szufler, bez liczenia kart". Do wersji 1.3 grała jedna
  talia, potem sześć.
- **Praca na gałęzi `art-style`**, `main` zostaje czysty, dopóki autor nie przyjmie gry.
