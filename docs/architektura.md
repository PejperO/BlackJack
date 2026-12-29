# Architektura

| Katalog | Co robi |
| --- | --- |
| `js/gfx/` | paleta i powierzchnia do rysowania, bez dostępu do strony |
| `js/art/` | rysunki: karty, Joker, żetony, wnętrze |
| `tools/` | serwer na localhost i zapis rysunków do PNG |
| `docs/` | baza wiedzy projektu |

`Surface` trzyma indeksy palety (0 to przezroczystość). Ten sam kod rysuje w przeglądarce i w Node, dlatego podgląd do
PNG i testy grafiki nie potrzebują przeglądarki.
