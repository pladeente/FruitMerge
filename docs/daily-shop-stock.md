# The daily shop's stock, numbered (27 Dec 2026)

The numbers on the pictures sent to the user. **The user agreed to the split and the prices (27 Dec).** The 32 marked Shop are in the game since v1.245 (`DSP` in `rogue.js`, `shop-backs.js`, `shop-looks.js`). The 21 marked Award each have one since v1.269 (last section). The rule: what shows off a feat or a boss is an award, what is only nice to look at is for sale.

Where the art is: backgrounds, players, pictures and frames 37 to 44 on `claude/overripe-art-pack` (`art/backgrounds`, `art/players/players.js`, `art/profile`), frames 45 to 49 on `claude/awesome-heisenberg-64yxr6` (`art/social/frames.js`). Skins 50 to 53 are in the game, three of them sold in the shop, Rogues' Gallery opened by its award (`SOON` is empty). Wiring: `bg-kit.js` is already in the game, `bg-clock.js` declares `CKB` (taken, rename it), `pictures.js` and `frames.js` need `kit.js` first. Not numbered: 18 Ripeness 8 pictures, the Hardcore set and 12 titles, all meant for awards.

Prices in Buds (the user, 27 Dec, second pass): picture 300, map player 700, background 1100, fruit skin 1300, frame 1500 (a flex: it shows on the leaderboard and there are few). All 32 cost 28,600: 596 days winning every daily (48 a day), 715 days at 40 a day.

| No. | Key | Name | Where |
|---|---|---|---|
| 1 | `bg.cave` | Crystal Cave | Shop |
| 2 | `bg.vault` | The Vault | Shop |
| 3 | `bg.zen` | Zen Garden | Shop |
| 4 | `bg.pantry` | The Pantry | Shop |
| 5 | `bg.tarot` | Fortune Teller | Award |
| 6 | `bg.glass` | Glasshouse | Shop |
| 7 | `bg.circus` | Big Top | Shop |
| 8 | `bg.volcano` | Volcano | Award |
| 9 | `bg.hive` | Beehive | Shop |
| 10 | `bg.clock` | Clockwork | Award |
| 11 | `bg.slots` | Slot Machine | Shop |
| 12 | `bg.shroom` | Mushroom Ring | Shop |
| 13 | `pl.gard` | Green Thumb | Shop |
| 14 | `pl.bomb` | Short Fuse | Award |
| 15 | `pl.piggy` | Piggy Bank | Shop |
| 16 | `pl.slot` | One-Armed Bandit | Shop |
| 17 | `pl.jester` | Wild Card | Shop |
| 18 | `pl.cater` | Pet Caterpillar | Award |
| 19 | `pl.miner` | Prospector | Award |
| 20 | `pl.alch` | Alchemist | Award |
| 21 | `pl.windup` | Clockwork | Shop |
| 22 | `pl.shroom` | Fairy Ring | Shop |
| 23 | `pl.dand` | Dandelion Clock | Shop |
| 24 | `pl.phoenix` | Phoenix | Award |
| 25 | `pf.piggy` | Piggy Bank | Shop |
| 26 | `pf.clover` | Lucky Clover | Shop |
| 27 | `pf.fuse` | Short Fuse | Shop |
| 28 | `pf.streak` | Hot Streak | Award |
| 29 | `pf.mtree` | Money Tree | Shop |
| 30 | `pf.glade` | Firefly Glade | Shop |
| 31 | `pf.mring` | Mushroom Ring | Shop |
| 32 | `pf.battery` | Battery | Shop |
| 33 | `pf.metro` | Metronome | Shop |
| 34 | `pf.knock` | Knockout | Award |
| 35 | `pf.sling` | Trick Shot | Award |
| 36 | `pf.phoenix` | Phoenix | Award |
| 37 | `fm.jack` | Jackpot | Shop |
| 38 | `fm.gear` | Clockwork | Shop |
| 39 | `fm.hive` | Honeycomb | Shop |
| 40 | `fm.void` | Event Horizon | Award |
| 41 | `fm.laurel` | Victory Laurel | Award |
| 42 | `fm.web` | Anansi's Web | Award |
| 43 | `fm.rot` | Overripe | Award |
| 44 | `fm.storm` | Thunderhead | Award |
| 45 | `fm.vine` | Overgrowth | Shop |
| 46 | `fm.rind` | Rind Royale | Shop |
| 47 | `fm.hell` | Hellfire | Award |
| 48 | `fm.frost` | Cold Snap | Award |
| 49 | `fm.krak` | Kraken's Grip | Award |
| 50 | `fs.cut` | Fresh Cut | Shop |
| 51 | `fs.sweet` | Sweet Tooth | Shop |
| 52 | `fs.tide` | Low Tide | Shop |
| 53 | `fs.rogues` | Rogues' Gallery | Award |

## Awards for the 21 kept looks (built 29 Dec, v1.269)

The user (29 Dec): awards may need Endless, above all for the coolest looks, and may ask for something very specific and niche. Nothing from before v1.269 counts: each award reads a count that began with it (`rgEv` in `rogue.js`: `kb.<boss>` = bosses beaten, the rest per run or jar in `R.st` and `R.jst`). Solo runs and the daily only. The awards are in `ACH` ("the kept looks"), the drawings in `award-looks.js`. Numbers: the skilled run bot (seeded, 29 Dec) and the export of 29 Dec; what the bot can not aim for (the Kraken, Cold Snap, both walls) is judged by hand. What the bot reached without aiming for it (skill 3, 6 to 14 runs a build): 6 drops in a row with Fortune Teller, 4 sizes of gold with Philosopher's Stone, 3 rocks with Crystal Cave, 4 of Time Machine's 6, 6 fruit in one black hole, 6 jars in a row with a combo of 5, one merge worth a whole target in more than half of the runs before depth 9.

| No. | Look | Award | What you do | Title | Tier |
|---|---|---|---|---|---|
| 41 | Victory Laurel, frame | Victory Lap | Beat the depth 24 boss, the third final boss of a run | Thrice Crowned | Legendary |
| 40 | Event Horizon, frame | No Escape | At depth 9 or deeper, have one Singularity black hole merge 6 fruit at once | Spaghettified | Legendary |
| 24 | Phoenix, player | Rise and Rise Again | Phoenix saves you 14 times in one run (one a jar at most) | Reborn | Legendary |
| 47 | Hellfire, frame | Ninth Circle | Beat the depth 9 boss holding 2 Cursed charms | Damned | Legendary |
| 8 | Volcano, background | Krakatoa | Volcano (or Singularity) gains +25 Mult in one run (250 fruit destroyed) | Volcanologist | Legendary |
| 53 | Rogues' Gallery, fruit skin | Rogues' Gallery | Beat every boss, finals included, counted from this update | Most Wanted | Legendary |
| 35 | Trick Shot, picture | Off Both Walls | Throw a fruit that bounces off both walls, then merges before it touches anything else | Trickster | Epic |
| 34 | Knockout, picture | One-Hit Wonder | At depth 9 or deeper, score a boss's whole target with a single merge, and beat it | Heavy Hitter | Epic |
| 36 | Phoenix, picture | Twice Burned | Overflow twice in one boss jar, be saved both times, and beat the boss | Firewalker | Epic |
| 14 | Short Fuse, player | Down to the Wire | Reach a boss's target with a Boom blast when you have 1 drop or none left (a Boom fruit is free, so it never uses the last one) | Bomb Squad | Epic |
| 10 | Clockwork, background | Deja Vu | Holding Time Machine, merge all 6 of the replayed drops in one jar | Timekeeper | Epic |
| 20 | Alchemist, player | Lead to Gold | Have gold fruit of 6 different sizes in the jar at once | 24 Carat | Epic |
| 28 | Hot Streak, picture | Heating Up | Reach a combo of 5 or more in 12 jars in a row | On Fire | Epic |
| 5 | Fortune Teller, background | It Was Foretold | Holding Fortune Teller, 8 drops in a row in one jar each merge with the first thing they touch | Soothsayer | Epic |
| 19 | Prospector, player | Motherlode | Turn 4 rocks into gold fruit in one jar (Geode, Crystal Cave or Philosopher's Stone) | Forty-Niner | Epic |
| 18 | Pet Caterpillar, player | One of Everything | Your caterpillar eats a Cherry, a Strawberry, a Grape, a Lemon and an Orange, in that order, in one run (other meals between are fine) | Plump | Epic |
| 49 | Kraken's Grip, frame | Dead Reckoning | Beat The Kraken after 3 shifting fruit merged with the first fruit they touched | Kraken Tamer | Epic |
| 42 | Anansi's Web, frame | Tall Tale | Beat Anansi in phase 2 with a Rockmelon (10) or bigger as the fruit he collects | Storyteller | Epic |
| 48 | Cold Snap, frame | Cold Shoulder | Beat Cold Snap after 3 Frozen fruit landed without freezing anything | Snowflake | Epic |
| 43 | Overripe, frame | Penicillin | Beat The Rot with 8 mouldy fruit in the jar | Mould Breaker | Epic |
| 44 | Thunderhead, frame | Lightning Rod | Beat The Storm after merging the marked fruit in time for every lightning bolt, 2 or more | Grounded | Epic |

Facts behind it: a boss can not be asked for in Endless, one boss is met about 1 run in 5, and The Storm only comes at depths 1 to 4. A jar ends the moment the target is reached. Targets at Ripeness 1: depth 5 boss about 4,300, depth 12 about 460,000, depth 16 about 7.4 million. The caterpillar picks its meal at random from what it can eat, and needs Big Appetite for sizes 4 and 5. Kraken, Anansi and Rogues' Gallery were in the older draft of 24 (`DESIGN.md` "Awards for the 14 new bosses"): these lines replace them, and Sudden Death there loses its frame.
