# BlackJack

A cosy pixel art blackjack for the few minutes before a meeting. It runs in the browser, it was made for phones first,
and it comes with **Bolec**, a joker who teaches you basic strategy and trash-talks you either way. In Polish and
English.

![Menu, training, a blackjack and the summary](images/screens.png)

## Three ways in

- **Play it wild:** the plain casino game with no hints. Bolec only drops by when you do something outrageous or get
  outrageously lucky.
- **Training:** every move shows its exact chance of winning, the cards show the risk of going bust, and Bolec says what
  he would do, and then what he thinks of what you did. A cheat sheet with the whole strategy is one tap away. It lights
  up the field for the hand you are holding, and the game waits underneath.
- **Blackjack 101:** a two-minute course for people who have never played, at the real table with a stacked deck.

After a session you get a casino receipt: a grade, the share of right moves, what the mistakes cost, how much of it was
luck, and every hand you played.

It is play money only. Coins cannot be bought and win nothing. When they run out, Bolec hands you a scratch card worth a
fresh start, and every 21 hands you earn another one just for playing.

## Table rules

| Rule | At this table |
| --- | --- |
| Deck | one deck of 52 cards, shuffled before every hand, so there is nothing to count |
| Dealer | stands on every 17 and checks for blackjack |
| Blackjack | pays 3 to 2 |
| Double | on any two cards, also after a split |
| Split | up to four hands, split aces get one card each |
| Insurance | offered, and Bolec has an opinion about it |
| Surrender | never an option |
| Bets | 10 to 500 |

The shuffle is a Fisher-Yates driven by `crypto.getRandomValues`, and the dealer never cheats. With perfect play the game
is about even: the player's edge is roughly 0.2% of the bet.

## Running it

There is nothing to install or build. Browsers load JavaScript modules only from a server, so start a small one with
Node 22 or newer:

```bash
node tools/serve.mjs
```

Add `--lan` to open the game on a phone in the same network. On a real host the game also works offline after the first
visit, and it can be added to the home screen.

Tests need no browser either: they press the buttons of real scenes, frame by frame.

```bash
node --test
```

A second check plays the game in headless Chrome and in WebKit, the engine behind Safari. It covers what Node cannot see:
touch, sound, the back button, rotation and offline play. The WebKit half needs a Mac with the Xcode command line tools.

```bash
node tools/browser/check.mjs
```

## How it is made

Plain HTML, CSS and JavaScript modules with no dependencies. The game itself has no picture or sound files:

- **Graphics** are drawn in code on a small canvas of palette indices, with 44 colours in 8 ramps. Light and shadow are
  steps along a ramp, so candlelight never leaves the palette, and one game pixel is always a whole number of screen
  pixels.
- **Sound** is synthesised with Web Audio, including music that never repeats note for note and thickens when you are on
  a winning streak.
- **Odds** are exact, not simulated: every way the remaining deck can play out is counted in a few milliseconds.

| Folder | What is inside |
| --- | --- |
| `js/game` | rules, odds, strategy, session, and Bolec's head |
| `js/scenes` | curtain, menu, table, tutorial, summary |
| `js/art`, `js/actors` | drawings and the things that move |
| `js/core`, `js/gfx` | screen, input, animation, sound, renderer |
| `js/i18n` | every line in Polish and English |
| `tests`, `tools` | tests, local server, icons and screenshots |
| `docs` | design notes and decisions, in Polish |

Code comments are in Polish.

## License

The source is open to read, but this is not open source. Look around, learn from it, clone it and play it at home.
Do not sell it, publish it anywhere else or reuse its parts, not even with credit. Companies may clone and run it to
assess the author's work when hiring. The exact terms are the [PolyForm Strict License with that one extra
permission](LICENSE).
