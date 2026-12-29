# Styl

## Zasady

- Jedna siatka pikseli na całym ekranie. Żadnych obrotów, skalowania ułamkowego ani wygładzania gotowych rysunków.
- Tylko kolory z `js/gfx/palette.js`. Cień to `DARKER`, światło to `LIGHTER`, przejścia to ditering.
- Uwaga na święta: czerwień, zieleń i złoto obok siebie wyglądają jak Boże Narodzenie. Zieleń ma być głęboka
  i chłodna, a cienie śliwkowe.
- Ciepłe światło w środku, śliwkowy mrok na brzegach. Kontury w `n0`, nie w czerni.

## Paleta

Osiem ramp, od najciemniejszego: `n` śliwkowa noc, `r` burgundowy aksamit, `g` złoto, `e` szmaragdowe sukno, `w` drewno,
`i` kość słoniowa, `b` granat, `s` skóra.

## Siatka

Piksel gry to całkowita liczba pikseli ekranu. Pion: co najmniej 180 px gry na szerokość. Poziom: co najmniej 384x216.
