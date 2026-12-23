# Bleak Night (id `bleak`), done, waiting for the release

Move the "Rule" and "Scene" parts to `BOSSES.md` at the release, then delete this file.

## Rule (from depth 4, target x0.6, normal boss)
- **Black and white:** everything but gold loses its colour. The score strip and the phase tag keep theirs.
- **Heavy drop:** a falling fruit falls 2.4 times faster (2600 against 1100, cap 1500, both x K) and stops dead on the first fruit or floor under it. No roll, no bounce, no added weight. Walls are not a landing. When what it rests on goes, it falls and stops dead again. Shake, Whirl, Rumble, Tilt, pets, blasts and a merge that grows into it still move it.
- **Seeds:** every seed counts as the lowest seed level you own. A size with no seed still has none. Charms that count the seeds you hold are untouched.
- **Phase 2, Anhedonia:** every 3rd drop (counted from the start of phase 2, badge "Face") it takes a settled fruit's face, 3 at most. That fruit is blank and cannot merge until a merge happens next to it (both radii plus 14 x K) or it turns gold. Never the fruit just dropped, a golden fruit, a rock, a special fruit or a Watermelon. Midas and Golden Hand can target a faceless fruit.
- Never paired with The Slick, The Storm or The Syrup (`CLASH`).

## Scene
A tired full moon with spiral eyes behind four pines, slow bats, mist in phase 2. Written up at the top of the scene in `boss-bleak.js`. Beaten: the faces are home 0.9 s after the win (the engine empties the jar at 1.1 s), it sinks and the colour comes back.

## What changed where
- `boss-bleak.js` (new): drawing kit `BKN`, `FXS.B_bleak`, its arena, sounds (`bthud`, `btake`, `bgive`), `OVY.bleak`, the map `MPF.bleak`. Loaded in `index.html` after `rogue-ui.js`, in `fxlab.html` after `fx.js`, listed in `sw.js` `CORE`.
- `engine.js`: the `bk` block above `bossTick` (`bkS` what carries a fruit, `bkL` landing, `bkF` let go, `bkM` a merge, `bkGo` take a face, `bkG` give it back, `bkTick`), the physics lines that read `bk`, `noMerge` (`f.af`), `okTg`, `bossR`, `fxLv`, `rc` (`bk`), the jar reset, `drawF` (the blank ball), and the grey pass before the banners.
- `rogue.js`: `BOSS.bleak`, `CLASH`, `RG.sdLo`, `RG.sdB` (used by `RG.score`), `slo` in the run hooks, the live "(Lv n now)" in the boss text.
- `icons.js`: `bleak`. `fxlab.html`: card `bbleak` (its version says 1.197: set it to the release's).

## Balance (23 Dec)
114 boss jars saved from bot runs with tools (depths 4 to 7), each played once under every version. Share of jars lost, give or take about 4 points:

| Version | Lost | Overflows |
|---|---|---|
| Bleak Night, full target | 44.7% | 17 |
| without the heavy drop, full target | 24.6% | 0 |
| **target x0.6 (in the game)** | **15.8%** | 12 |
| target x0.5 | 16.7% | 13 |
| x0.6 and fruit slide off glancing hits | 16.7% | 10 |
| The Glutton / The Syrup / The Rot / The Tide / The Wilt / The Auditor | 15.8 / 12.3 / 10.5 / 9.6 / 6.1 / 0.9% | 1 in all |

What is left at x0.6 is mostly overflow. The bot does not aim for gaps, so a person should lose less.

## Checked
All 19 jars with Shake, Whirl and Rumble, as a mini boss, under the Orchard Queen with The Rot and The Tide, with set piece charms, 412 and 360 px, the map, the preview card. No page errors. 2.7 ms a frame at 1x (The Tide 3.6, the Queen 5.1).

## For the user to judge
- How often the pile overflows. If it feels unfair, let glancing hits slide off (`.4` to `.8` in `bkS` and the two landing checks in the contact loop): at full target that cut overflows from 17 to 4.
- No music yet.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 11, 9, 13, 16, 29, 44, 52 (mean 24.9). The old bosses' mean is 12.3.
- First depth now 4, suggested 4. Details: `BALANCE.md` "Boss placement".
