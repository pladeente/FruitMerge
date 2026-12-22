# Twelve new unlockable backgrounds (22 Dec 2026)

Dee asked for 6 static and 6 animated backgrounds based on the game's builds, items, tools, charms and Orchard items, unlocks to be decided later. Art only: nothing in the game is changed. Preview: open `new-backgrounds-preview.html` in a browser (every scene plays live at phone size, with a Boss zoom toggle), or see `new-backgrounds-sheet.png`.

## The twelve

| id | Name | Kind | Based on | What moves |
|---|---|---|---|---|
| `cave` | Crystal Cave | Static | Crystal Cave, Geode, Pebble Polish | |
| `vault` | The Vault | Static | Fort Knox, The Mint, Piggy Bank, Compound Interest | |
| `zen` | Zen Garden | Static | Zen Garden, Rock Garden, Still Water | |
| `pantry` | The Pantry | Static | Jam, Marmalade, Compote, Cider Press, Honey Pot | |
| `tarot` | Fortune Teller | Static | Tarot Deck, Fortune Teller, Wheel of Fortune | |
| `glass` | Glasshouse | Static | Greenhouse, Hothouse, Glasshouse Graft, Monstera, Watering Can | |
| `circus` | Big Top | Animated | Circus, Carnival, Playground, Menagerie | bulbs blink, ferris wheel turns, pennant flutters, balloons bob and one floats away every 14 s, stars twinkle |
| `volcano` | Volcano | Animated | Volcano, Powder Keg, Short Fuse, Cherry Bomb, Big Bang | lava rivers flow, crater fountain, smoke plume, three lava bombs, the keg's fuse sparks |
| `hive` | Beehive | Animated | Beehive, Honeycomb, Busy Bee, Queen Bee | workers fly loops, the queen walks her row, honey drips grow and fall, a shine crosses the honey |
| `clock` | Clockwork | Animated | Time Machine, Clockwork Jar, Metronome, Stopwatch | five meshing gears, clock hands, pendulum, metronome, hourglass sand, a steam puff every 7 s |
| `slots` | Slot Machine | Animated | Slot Machine, Double or Nothing, All In, Lucky Clover | lever pull and reels every 7 s, every third pull three melons with flashing bulbs and spilling coins, chasing bulbs, neon clover flicker |
| `shroom` | Mushroom Ring | Animated | Mushroom Ring, Spectral Orchard, Firefly Glade | glowing mushrooms breathe, spores rise, fireflies, a snail on the log |

## Files

- `bg-kit.js`: the shared kit from the 18 Dec pixel redraw, byte for byte the same file (on the redraw's branch too). Load it once.
- `bg2-kit.js`: four more helpers for these scenes (`bxCry` crystal, `bxRock` rock fill, `bxHal` dithered glow for `bgSky`, `bxSpk` sparkle).
- `bg-<id>.js`: one scene each, each sets `BGF.<id>`. They use only what `draw.js` already has (`bgCel`, `bgSky`, `bgPx`, `bgLay`, `bgClump`, `BY4`, `hsh`, `RMO`, `BGF`) plus the two kits.

## Wiring (for later, after Dee picks unlocks)

1. Append `bg-kit.js` (if the redraw is not in yet), `bg2-kit.js` and the twelve files to the end of `draw.js`, or load them as files right after it (then add them to `CORE` in `sw.js` and to `ARCH.md`).
2. Add to `COS.bg` in `rogue.js`, each with `k` set to its id so `BGF` draws it. Suggested chip colours: `cave:{n:'Crystal Cave',c:['#2a1c40','#c78cf2'],k:'cave'}`, `vault:{n:'The Vault',c:['#8090a4','#ffd84a'],k:'vault'}`, `zen:{n:'Zen Garden',c:['#fde6cc','#e04a2a'],k:'zen'}`, `pantry:{n:'The Pantry',c:['#f2e4c8','#d8283a'],k:'pantry'}`, `tarot:{n:'Fortune Teller',c:['#2e1c58','#ffd84a'],k:'tarot'}`, `glass:{n:'Glasshouse',c:['#c4e8f4','#3f8a3a'],k:'glass'}`, `circus:{n:'Big Top',c:['#0c1440','#e8384a'],k:'circus',a:1}`, `volcano:{n:'Volcano',c:['#4a1024','#ff7a1a'],k:'volcano',a:1}`, `hive:{n:'Beehive',c:['#f0a020','#3a1c06'],k:'hive',a:1}`, `clock:{n:'Clockwork',c:['#2a1a12','#e8c060'],k:'clock',a:1}`, `slots:{n:'Slot Machine',c:['#4a0c1a','#ffd84a'],k:'slots',a:1}`, `shroom:{n:'Mushroom Ring',c:['#12283a','#e8283a'],k:'shroom',a:1}`.
3. Unlocks: Dee decides (awards with `un`, `LOCK`, titles).
4. Release steps as usual: `LOG` entry (name the backgrounds, no details), version bump, `sw.js` `CACHE` bump, the game test with each one in Classic, a Rogue jar, a boss jar, the Looks swatch and reduced motion.

## Checks done

Rendered with the game's own background code under @napi-rs/canvas (no browser here): phone size (400 x 740, line at 270), boss zoom (.72), the 96 px Looks swatch (one pixel a cell), and reduced motion (everything holds still). 1200 frames each with no errors.

Frame time, median / 95th percentile ms, warm, 400 x 740 at 2x: cave 0.01/0.02, vault 0.01/0.01, zen 0.01/0.01, pantry 0.00/0.00, tarot 0.00/0.01, glass 0.00/0.01, circus 0.15/0.29, volcano 0.18/0.38, hive 0.05/0.09, clock 0.12/0.25, slots 0.12/0.22, shroom 0.06/0.09.
First build of the cached scene, once per screen size: 40 to 250 ms, Crystal Cave the slowest (Treehouse is 183 ms on the same machine). Big Top caches 2 frames (50 ms each), Volcano 4 (lava flow, about 50 ms each) and Mushroom Ring 3 (about 95 ms each), each built the first time it shows; the rest cache one.

Below the line each scene goes dark by 34 cells and the sky gradient carries on from there, so the jar reads.
