# Changelog

The version number is printed at the bottom of the player's file in the game. Nobody has to update anything: the game
fetches a new version in the background and switches to it on the way back to the menu.

## 1.8.0 (31 December 2026)

### New

- The whole game fits in a file. There are two new buttons in your file: one saves everything, from the coins to the badges and
  the name, and the other brings it back on another phone or computer. Before anything is replaced, you see whose save it is
  and how many coins are in it. The file is sealed, so a change made outside the game only breaks it, and an older save of the
  same game is turned down, because it would take back the hands you have lost since.
- An hourglass next to your balance counts the time you have spent playing. It starts with this version, and a game left alone
  does not count.
- Settings, under the cog in the corner: separate volume for the music and the sounds, the language, full screen, a battery saver
  and a switch for the holiday decorations. They open in the middle of a hand too, and the cards wait underneath.

### Changed

- The speaker in the corner mutes everything, and the music on its own has moved under the cog. On a keyboard M still mutes
  everything and G just the music.
- Even motion. The game used to draw more frames when something moved and fewer when it did not, and on fast screens the eye
  catches the change rather than the number. Now it keeps one steady rhythm of at least 60 frames a second, and a game left
  alone slows down after two minutes instead of half a minute.
- The table is ready sooner after a start or a rotation. The candlelight is worked out in a quarter of the time and looks exactly
  the same.
- Prizes above a thousand on scratch cards are easier to read, with a space where it belongs.

### Fixed

- Buttons in your file and in the summary work as soon as you can see most of them, also under the small arrow. They used to
  ignore the finger until the arrow was out of the way.
- Before the first hand the bar with wins and losses in your file is empty, not black.

## 1.7.1 (30 December 2026)

### Fixed

- Tapping the small "i" in the summary explains the number first. The jokes come after that.

## 1.7.0 (30 December 2026)

### New

- Your guest card can be looked at any time. It is the first thing under the numbers in your file: the stamps you have, the
  prizes still ahead and one line saying whether today's stamp is in or still waiting at the table. Tap it and Bolec explains
  how it works.
- The room has a life of its own. Every dozen hands or so something small happens behind the cards, usually with the cat in
  it, and in training Bolec may have a word to say about it. It takes a few seconds, covers nothing and never holds up a hand.
  Leave the dealer without work for a while and he nods off.

### Changed

- Every hand in the summary has its number, so it is easy to find again in a long list. It keeps the number when only the
  mistakes are shown.
- The cost of mistakes and the luck in the summary have a small "i" next to them. Tapping them has always made Bolec explain,
  only nothing gave it away.
- The description of a badge sits on a note of its own that points at the badge. What every badge pays is now a separate line
  with a coin.
- A scratch card you are saving no longer hides the way to the next one. The small counter stays right under it and lights up
  after every hand.
- Smoother motion. The game now uses every frame a fast screen has to offer instead of stopping at 60, no longer skips frames
  unevenly on 100 Hz monitors, and Bolec and the weather behind the window move twice to three times as often as before. Left
  alone for half a minute, it still slows down to save the battery.

### Fixed

- The balance chart in your file no longer sinks behind the bottom panel in a low browser window, and neither do the dates
  under it.
- On a busy device a browser may deliver a tap late, after the thing you tapped is already gone. Taking the coins from the
  guest card could then quietly add 100 to the bet. Now a late tap does nothing.

## 1.6.0 (30 December 2026)

### New

- The room keeps up with the calendar. Behind the menu window it snows in winter, petals drift by in spring, fireflies come
  out in summer and leaves fall in autumn. For Christmas the candles get a wreath, the logo gets snow and Shuffles the cat gets
  a hat, on New Year's Eve there are fireworks over the town, and in the last week of October something grins next to the
  word JACK. Bolec has noticed too.
- A drill for the moves you keep getting wrong: ten situations taken from the practice list in your file, one move each, about
  a minute in all. Get one wrong and Bolec explains it with the odds on the table before you go on. It waits next to DEAL in
  training and in your file. The cards are set up on purpose and the table says so, which is why no coins, statistics or
  badges depend on it.

### Fixed

- Your file and the summary scroll smoothly. With a mouse wheel the paper used to jump 40 pixels at a time, and it did not move
  at all while the pointer was over a badge. Under a finger the browser now has about a third less to do.

## 1.5.2 (30 December 2026)

### Fixed

- Bolec no longer says your name in two lines out of three. It happened when a topic was running out of lines and only the
  ones with a name in them were left.

## 1.5.1 (30 December 2026)

### Changed

- A new day now starts at 5 am instead of midnight, for the guest card and for rescue cards. A late night still counts as
  the evening before, so there is a fresh stamp waiting in the morning. The card itself says so too.

### Fixed

- Coming back to a hand you had left on the table no longer costs you that day's stamp. The guest card now turns up once
  the hand is over, right before the next deal.

## 1.5.0 (30 December 2026)

### New

- Bolec asks for your name at the door. It goes on your file, on the felt in front of your chair, on the guest card and
  on the receipt, and he uses it in 277 new lines in each language. You can keep it to yourself, or change it later in the
  file. Like everything else, it never leaves your browser.
- Four full rows of badges, 24 in all: for hands won after a double, for a hundred right moves in a row, for a thousand and
  one hands and more. One of them keeps quiet about what it is for.

### Changed

- The wallet now grows faster the longer you play. Every badge pays 500 coins once, also the ones you already have, and
  makes every scratch card for 21 hands 5% bigger. An average card is worth 622 coins without a single badge and 1,375 with
  all of them. Until now it was always 561.
- Small scratch cards are not as small as they used to be, so fewer evenings end below where they started. The cards, the
  odds and the prices in the shop are the same as before.

## 1.4.0 (30 December 2026)

### Changed

- The table now deals from six decks instead of one, like most casinos do. They are still shuffled together before every
  hand, so there is nothing to count. With perfect play the house keeps about 0.4% of every bet. Until now the player was
  ahead by a hair.
- The cheat sheet and Bolec teach the standard six-deck strategy, the one worth knowing at a real table. Fourteen fields
  are different: an 8 is never doubled any more, and 11 against an ace is a HIT.
- Standing on 16 against a ten no longer counts as a mistake. With six decks it is as good as a coin flip.
- A scratch card for 21 hands pays a little more, 561 coins on average, to make up for what six decks take.
- On a phone the game now always stays upright, so you can lie on your side and the table does not turn over. Tablets,
  computers and unfolded foldables can still be turned.
- On an almost square screen, like that of some unfolded phones, everything is bigger.

### Fixed

- Bolec no longer ends in mid-air. In the menu you could see where the drawing stopped, and on a computer the edge of the
  screen cut off his arm in the summary and in the player's file.

## 1.3.0 (30 December 2026)

### Changed

- Bolec has a new look. He is blond now, wears a proper cap instead of a hood, and is drawn as flat as the faces on the
  cards. When he shows the finger for being poked, he sticks his tongue out too.

## 1.2.0 (30 December 2026)

### Changed

- The wallet now grows as you play, while the cards and the odds stay exactly as fair as they were. A scratch card for 21
  hands pays 533 coins on average instead of 174, and a full guest card is worth 5,377 coins instead of 2,177.
- Bolec says plainly that the guest card gets one stamp a day.

## 1.1.0 (29 December 2026)

### New

- A secret. This list will not say more, and neither will Bolec.

### Changed

- Bolec's middle finger is a little shorter. The message is the same.

## 1.0.0 (29 December 2026)

The first testers played it and said what was missing. This is the result.

### New

- A file on every player: the lifetime balance with a chart, twelve badges, the cheat sheet fields you keep getting wrong,
  and a check of whether the casino plays fair.
- A guest card with a stamp and coins for every day you drop by, in a row or not.
- Bolec's shop: table cloths, card backs, cat coats and outfits for coins.
- Scratch cards stack up and wait until you feel like scratching.
- A switch for the music alone.
- Over five hundred new lines for Bolec in each language, and a memory for the ones he has already told.

### Changed

- Going broke has a price: the rescue card is worth 500 coins the first time, then 300, then 100, and 500 again tomorrow.
  It never stops you from playing.
- Nobody will mistake Bolec's middle finger for another one any more.
- A new version arrives on the way back to the menu instead of on the next visit.

### Fixed

- Safari kept running the old version in an open tab after an update, no matter how often it was reloaded.
- A damaged save, a crash in the middle of a hand or a second open tab could cost you coins or freeze the table.
- The game left a dark strip at the bottom when started from the iPhone home screen.
- When the game cannot start, the page now says why and offers another try instead of staying dark.

## 0.9.0 (29 December 2026)

The first public version, sent to a handful of testers: the plain game, training with exact odds and a cheat sheet, a
two-minute course, the receipt with every hand, scratch cards, music, offline play, Polish and English.
