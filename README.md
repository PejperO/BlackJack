# BlackJack

A cosy pixel art blackjack for the few minutes before a meeting. It runs in the browser, it was made for phones first,
and it comes with **Bolec**, a joker who teaches you basic strategy and trash-talks you either way. In Polish and
English.

### [▶ Play it at pejpero.com/bj](https://pejpero.com/bj)

Free, with no ads, no accounts and nothing to install.

![Two phones: splitting eights in training with Bolec's hints, and a blackjack followed by a scratch card](images/play.gif)

## Three ways in

- **Play it wild:** the plain casino game with no hints. Bolec only drops by when you do something outrageous or get
  outrageously lucky.
- **Training:** every move shows its exact chance of winning, the cards show the risk of going bust, and Bolec says what
  he would do, and then what he thinks of what you did. A cheat sheet with the whole strategy is one tap away. It lights
  up the field for the hand you are holding, and the game waits underneath. The moves you keep getting wrong come back in
  a one-minute drill: ten situations, one move each.
- **Blackjack 101:** a two-minute course for people who have never played, at the real table with a stacked deck.

After a session you get a casino receipt: a grade, the share of right moves, what the mistakes cost, how much of it was
luck, and every hand you played.

![The menu, the receipt after a session, the player's file and Bolec's shop](images/screens.png)

## Something to come back for

- **Your name.** Bolec asks for it at the door, writes it on your file, your guest card and the felt in front of your chair,
  and then uses it against you. You can also keep it to yourself.
- **Your file** keeps the lifetime balance, the time you have spent at the table, 24 badges and the spots on the cheat sheet
  you still get wrong. It also answers the question every casino hears: it compares your hands with what an honest deck
  should have given you.
- **A save file.** The whole game can be saved to a file and opened on another phone or computer. It is sealed, so editing it
  only breaks it, and an older save will not undo the hands you have lost since.
- **The guest card** gets a stamp and some coins when you first sit down each day. The days need not be in a row, so a
  break costs nothing. A day starts at 5 am, so a late night still counts as the evening before. The card is always there to
  look at in your file.
- **Scratch cards** come every 21 hands and stack up until you feel like scratching. On average they give back more than the
  table takes, and every badge pays 500 coins and makes them 5% bigger. The wallet grows faster the longer you play, and
  the odds stay untouched.
- **Bolec's shop** takes coins for table cloths, card backs, cat coats and new outfits. They change the look and never the
  odds.
- **The seasons.** Snow, petals, fireflies or leaves behind the menu window, whichever is due, and a room dressed up for
  Halloween, Christmas and New Year's Eve.
- **Small things happen.** Every dozen hands or so there is a little scene behind the cards, usually with the cat in it. It
  covers nothing, and nobody waits for it to end.
- **Bolec** has over a thousand lines in each language and remembers which ones you have heard.
- **A secret.** There is one. That is all you get.

Nothing here makes you wait. When the coins run out, Bolec hands you a rescue card and you play on. It is smaller every
time you go broke on the same day and full again tomorrow.

It is play money only: coins cannot be bought and win nothing. There is no server either. Everything the game remembers,
your name included, stays in your browser, unless you save it to a file yourself.

## Table rules

| Rule | At this table |
| --- | --- |
| Cards | six decks, shuffled together before every hand, so there is nothing to count |
| Dealer | stands on every 17 and checks for blackjack |
| Blackjack | pays 3 to 2 |
| Double | on any two cards, also after a split |
| Split | up to four hands, split aces get one card each |
| Insurance | offered, and Bolec has an opinion about it |
| Surrender | never an option |
| Bets | 10 to 500 |

The shuffle is a Fisher-Yates driven by `crypto.getRandomValues`, and the dealer never cheats. The odds are those of a real
casino: with perfect play the house keeps about 0.4% of every bet, and from a player who goes by gut feeling about 5%.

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
- **Layout** is worked out for every screen, from a small old phone to a foldable and an ultrawide monitor. A phone keeps
  the table upright even when you play lying on your side: browsers will not let a page lock the screen, so the game
  turns itself back.
- **Sound** is synthesised with Web Audio, including music that never repeats note for note and thickens when you are on
  a winning streak. It has a volume of its own in the settings, for those who only want the chips to click.
- **Odds** are exact, not simulated: every way the cards left in six decks can play out is counted in a few milliseconds.

| Folder | What is inside |
| --- | --- |
| `js/game` | rules, odds, strategy, session, and Bolec's head |
| `js/scenes` | curtain, reception, menu, table, tutorial, summary, player's file, shop, settings |
| `js/art`, `js/actors` | drawings and the things that move |
| `js/core`, `js/gfx` | screen, input, animation, sound, saves, renderer |
| `js/i18n` | every line in Polish and English |
| `tests`, `tools` | tests, local server, icons and screenshots |
| `docs` | design notes and decisions, in Polish |

The pictures above come from the same code, run in Node with `node tools/assets.mjs`. Code comments are in Polish, and
[CHANGELOG.md](CHANGELOG.md) lists what is new.

## License

The source is open to read, but this is not open source. Look around, learn from it, clone it and play it at home.
Do not sell it, publish it anywhere else or reuse its parts, not even with credit. Companies may clone and run it to
assess the author's work when hiring. The exact terms are the [PolyForm Strict License with that one extra
permission](LICENSE).
