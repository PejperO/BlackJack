# Wizja

Spisane z opisu autora gry (2026-12-29). To jest punkt odniesienia, gdy trzeba o czymś zdecydować.

## Po co

Chwilowy zabijacz czasu zamiast doomscrollingu: na telefonie albo na służbowym laptopie w oczekiwaniu na spotkanie.
Ma być szybko, kolorowo i z maksimum dopaminy, bo inaczej nie zastąpi scrollowania.

## Klimat

- Paleta **royal casino**, grafika **cosy pixel art**. Unikatowa, estetyczna, przyjemna dla oka.
- Gra nie udaje realizmu.
- Animacje też w pixel arcie. Efekty dźwiękowe jak w kasynie.
- Autor bardzo lubi **Balatro**. Bierzemy z niego czucie, nie wygląd: nikt nie może powiedzieć „wygląda jak Balatro".
  Co bierzemy, a czego nie, jest w `styl.md`.

## Uczciwość

Prawdziwe losowanie kart z talii. Zakładamy automatyczny szufler: talia jest świeżo potasowana co rękę, więc żadnych
siedmiu talii i liczenia kart.

## Ekran powitalny

Gra wita pytaniem, co właściwie chcemy robić. Trzy kafelki od góry:

### 1. Graj na żywioł

Tryb domyślny, czysta gra kasynowa bez podpowiedzi i bez procentów. Jokera na ekranie nie ma. Pojawia się dopiero na
koniec ręki, i to tylko w wyjątkowych sytuacjach:

- zagranie mocno wbrew strategii: „no, zbambusiłeś",
- akcja z niskimi szansami, która jednak weszła.

Ton: motywacja albo trashtalk. Na koniec podsumowanie jak w Szkółce i do tego przegląd zagranych rąk, żeby je sobie
przypomnieć i zobaczyć, co poszło dobrze, a co źle.

### 2. Szkółka

Normalna gra, ale przy każdym ruchu widać procenty według standardowej strategii: hit daje tyle, stand tyle.
Z boku ekranu **wychyla się Joker**, miła dla oka postać, i w dymkach:

- podpowiada przed ruchem: „no, ja bym klikał hit",
- po dobrym ruchu, który nie wszedł: „uuaa, nie pykło, ale statystyka mówi, że zrobiłeś dobrze",
- po słabym ruchu, który wszedł: „udało się, ale ruch zły, czyste szczęście, mimo wygranej to nieładnie".

Ma motywować, trochę przeszkadzać i trashtalkować, a przy okazji uczyć procentów na żywioł, w trakcie gry.
Wyjście przyciskiem **Podsumuj**: szybka ocena, czy grało się dobrze, czy źle, i jak to wyszło matematycznie.

### 3. Co to wgl jest BJ

Szybki tutorial dla niewtajemniczonych: o co chodzi w blackjacku. Krótki, efektowny, fajny.

## Monety

Można obstawiać w limitach stołu. Limity są stałe, bo przy nauce zmienianie ich nie ma sensu. Monety są po to, żeby dało
się podwajać i śledzić zyski i straty.

## Jak pracujemy

- Najpierw test palety i grafiki na localhoście. Autor patrzy, ewentualnie poprawiamy, i dopiero na tej podstawie powstaje
  całość, ciurkiem do końca.
- Przerywać autorowi tylko przy ważnych decyzjach, które dużo zmieniają, albo gdy naprawdę nie da się iść dalej.
- Bez pośpiechu i bez oszczędzania na testach. Można delegować podwykonawcom i pisać własne skrypty.
- Commity naturalne i przemyślane. Wszystko sprawdzone na localhoście, zanim cokolwiek zostanie wypchnięte.
- Dopiero gotowa gra: push, włączenie GitHub Pages w repo i wpis w portfolio.
