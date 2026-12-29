# Rynek

Co mają podobne gry, na co narzekają gracze i co z tego bierzemy. Stan na 2026-12-29, na podstawie opisów i opinii w sklepach,
stron gier i artykułów. Przy grach z App Store: ocena i liczba głosów.

## Wnioski

- **Największa przewaga to brak reklam, zakupów i kont.** O to jest najwięcej skarg w całej kategorii, a nas to nie dotyczy
  z założenia.
- **Druga skarga to „ustawione karty".** Samo zapewnienie nikogo nie przekona, więc teczka pokazuje liczby gracza obok tych, które
  powinny wyjść.
- **Chwalone są drobiazgi, które nie wchodzą w drogę:** monety po bankructwie, osiągnięcia, wygląd do wyboru, statystyki błędów.
- **Nasze miejsce jest pomiędzy trenażerem a grą dla zabawy.** Pierwsze uczą i na tym kończą, drugie bawią, a uczą przy okazji.

## Trenażery strategii

| Gra | Co ma |
| --- | --- |
| [Blackjack Strategy Trainer 21](https://apps.apple.com/app/id6773344208), 4,8/6 | ręce z błędami wracają częściej, celność według rodzaju ręki, cele i serie dni, kolorowa tabela, reklamy |
| [Blackjack Trainer 101](https://apps.apple.com/us/app/id348323010), 4,8/7 tys. | podświetlona tabela, historia stu rąk, najczęstsze błędy za opłatą |
| [Blackjack Gym](https://apps.apple.com/app/id6757368948), 5,0/5 | bez reklam, ręka dnia, motywy do odblokowania, osiągnięcia, obrazek do wysłania |

## Blackjack dla zabawy

| Gra | Co ma |
| --- | --- |
| [Blackjack od Green Panda](https://apps.apple.com/us/app/blackjack/id1060018255), 4,7/50 tys. | osiągnięcia |
| [Blackjack od HitGrab](https://apps.apple.com/us/app/id1170103060), 4,7/3,2 tys. | codzienne nagrody |

Do tego dwie duże gry, w których patrzyliśmy głównie na opinie: [TapTapBoom](https://apps.apple.com/us/app/blackjack/id366459988)
(4,6/38 tys.) i [Tripledot](https://apps.apple.com/ca/app/blackjack/id1472419762) (4,5/8,6 tys.).

W opiniach gracze **narzekają** na reklamy, „ustawione" karty, płacenie za żetony, karę za wyjście w środku ręki, brak zasad w samej grze
i aktualizacje, które coś zabierają. **Chwalą** darmowe monety po przegraniu wszystkiego, osiągnięcia, naukę strategii, wygląd
i proste sterowanie.

## W przeglądarce

- [Pixel Blackjack](https://casualpixel.itch.io/pixel-blackjack) (4,8/14) jest najbliżej nas: piksele, ponad sto trofeów, rewersy
  i stoły do wyboru, a po bankructwie automat z monetami.
- Są też [BlackJack Deluxe](https://lukemcdonald.itch.io/blackjack) i [FreeGames](https://freegames.org/blackjack/), ten drugi
  darmowy i bez reklam wideo w trakcie gry.
- [Hand Daily](https://handdaily.itch.io/hand-daily) to poker raz dziennie: wszyscy dostają te same karty, a wynik wysyła się w emoji.
- [Dungeons & Degenerate Gamblers](https://store.steampowered.com/app/2400510) robi z blackjacka przygodę z budowaniem talii. To
  inna gra niż pięć minut w kolejce.

## Co z tego trafiło do gry

- **Teczka gracza**: bilans od początku, dwanaście odznak, pola ściągi z błędami i sprawdzian uczciwości.
- **Karta stałego gościa** zamiast serii dni. Seria działa na strachu przed stratą, a to ma być przerwa, nie obowiązek.
- **Sklepik Bolca** z samym wyglądem. Nic, co kupione, nie zmienia kart ani szans.
- **Zdrapki w stosie** i ratunkowa po bankructwie, coraz mniejsza tego samego dnia.
- **Zasady w grze**: w teczce i w samouczku. Wyjście w środku ręki nic nie kosztuje, ręka czeka.

## Odrzucone

Reklamy i zakupy, konta, rankingi i wszystko, co wymaga serwera, zakłady poboczne, liczenie kart, powiadomienia, podkręcanie rąk
pod gracza, serie z karą za opuszczony dzień.

## Na później

- **Piątka dnia.** Pięć rozdań z talii ułożonej z daty, więc tego dnia każdy gra tymi samymi kartami, bez serwera. Osobny portfel na
  niby (tyle, żeby starczyło na każdy double i split), stała stawka, bez podpowiedzi, w nagrodę zdrapka. Obok wyniku stoi to, co na tych samych
  kartach ugrał Bolec, który zawsze słucha swoich rad. Losowanie z daty musi zostać takie samo na zawsze, bo każda zmiana
  rozdałaby graczom różne karty. Klasa dziedzicząca po `Seat` wystarcza, sprawdzone na próbę: przez 400 dni Bolec wychodził średnio
  na zero, a policzenie jego wyniku trwa kilka milisekund.
- **Wynik do wysłania znajomym**, po Piątce dnia, bo dopiero wtedy jest co porównywać. Bez zdradzania kart, jak w Wordle: raz dziennie,
  to samo dla wszystkich i [wynik, który niczego nie psuje innym](https://www.gamedeveloper.com/marketing/josh-wardle-reflects-on-the-the-unconventional-road-to-wordle-s-success).
- **Ręce z błędami częściej w Szkółce.** Trenażery to mają, ale u nas talia jest zawsze uczciwa. Musiałby to być osobny, jawny tryb.

## Listy przed wydaniem

Z tych korzystaliśmy przy ostatnim przeglądzie: [testy gry](https://www.abratabia.com/game-testing/qa-checklist.php),
[gry w przeglądarce](https://poki.com/blog/building-web-browser-games-2026), [wydanie](https://bugnet.io/game-launch-checklist/),
[strona jak aplikacja](https://web.dev/articles/pwa-checklist), [dostępność](https://gameaccessibilityguidelines.com/basic/).
