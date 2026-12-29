# Stan prac

Ostatnia aktualizacja: 2026-12-29

## Etap: test stylu, czeka na ocenę autora

Strona testowa: `node tools/serve.mjs`, potem http://localhost:8021. U góry rozwijany panel testu (sceny, efekty, sukno).

- [x] projekt, silnik rysowania, serwer, baza wiedzy
- [x] paleta, czcionki, karty, żetony, Joker, kot na szuflerze, sala, logo, przyciski
- [x] sceny: menu z trzema kafelkami, stół (grywalna ręka bez rozdzielania par), galeria
- [x] dźwięki z syntezatora, sprężyny, monety, wstrząs, promienie
- [ ] dokładne sprawdzenie na telefonie i desktopie (układ dymka, małe ekrany poniżej 320 px gry wysokości)
- [ ] akceptacja autora

## Następny krok

1. Obejrzeć stronę w pionie (375x812) i w poziomie, poprawić to, co się nakłada albo nie mieści.
2. Pokazać autorowi i **poczekać na uwagi do stylu**. Pełna gra dopiero po akceptacji.

## Potem

1. Zasady gry i talia z testami. `js/game/rough.js` to tymczasowa symulacja szans (błąd 1-2 punkty), do zastąpienia
   dokładnymi obliczeniami dla jednej talii.
2. Strategia podstawowa i ocena ruchów, z testami. Rozdzielanie par.
3. Tryb na żywioł, Szkółka, tutorial „Co to wgl jest BJ", podsumowanie z przeglądem rąk.
4. Zapis stanu, praca offline (PWA), ikony, README po angielsku.
5. Usunąć panel testu z `index.html`, `main.js` i `style.css`. Push, GitHub Pages, wpis w portfolio.
