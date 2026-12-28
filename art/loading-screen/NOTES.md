# New start-up loading screen: three frames to pick from (28 Dec 2026)

Stills only. Nothing is animated or wired in, and no game file is changed. The user picks one first. Take `art/` out before this branch goes to main (Pages would publish it).

| File | What it is |
|---|---|
| `all-three.png` | the three side by side, numbered, upright over sideways |
| `1-night-market-*`, `2-full-jar-*`, `3-reapers-road-*` | each frame at 4 times size: 206x422 cells upright, 422x206 sideways, 2 CSS px a cell (411x844 and 844x411, the user's Pixel) |
| `source/` | Python and Node that draw them. `exp.js`, `reap.js` and `dump.js` export the game's own art first (they need the harness in the Reaper's or the Mealybugs' `source/`); paths are the scratch ones |

## The full jar with a boss behind it (29 Dec 2026)
The user, 29 Dec: the characters are not to be the main piece of the game. He asked for items, fruit and some of the bosses, then for the middle one (2) in 3 variants with different backgrounds. So: no characters and no Cocky in these.

| File | What it is |
|---|---|
| `jar-three-bosses.png` | the three side by side |
| `2a-jar-melon-queen-*`, `2b-jar-kraken-*`, `2c-jar-spawn-*` | each at twice CSS size (412x844, 844x412) |

The boss, his place and his hands, arms or slime are the game's own scenes on main (`FXS.B_melon`, `B_kraken`, `B_spawn`), run round our jar by `source/lay.js`: one picture behind the jar, one in front. 3 CSS px a boss cell upright, 2 sideways; everything else 2. Icons are main's, plus the user's newer `fry` and none marked Fault. Drawn new: the jar, its crate, and the Kraken's sea colour and sideways sea bed.
Would move: the boss's own idle (blink, look, drum fingers, sway), fruit and items dropping in as it loads.

## Where the art comes from
- Scalper, Spanna, Dodgy: their own pictures on main at b7c2409 (`scalper.js`, `regular.js`, `swindler.js`), portraits in 1, map sprites in 2.
- Icons: `icons24.js` on main. The user's newer Watermelon Fever (`fever`) comes from the icon audit page, as it was not on main yet. None of the icons used is marked Fault there.
- Fruit: `SPR` in the game. The Reaper: `boss-reaper.js`, second form. Lettering of the credit: the game's font, Jersey 15 (20 px a line keeps it on the grid).
- New here: the title, Cocky at the size of the map's characters, the four from behind (3), the stall, jar, orchard and graveyard.
- The game has three characters on the map. The fourth here is Cocky, the cockatoo mascot (`art/mascot/cockatoo` on `claude/overripe-art-pack`), who is not in the game yet. His small sprite in 2 is that art unchanged.

## The title
1 and 2 keep the fruit letters of `logo.png`, each letter the same fruit, redrawn bigger. 3 changes them to bone and keeps the watermelon O.

## What would move
1. Bulbs chase round the sign, the four laugh and blink (their loops exist), Cocky talks. 15 KB a still, about 80 to 150 KB with the moving parts (estimate).
2. Fruit and items drop in and fill the jar as it loads, letters drip. 15 KB, about 60 to 100 KB (estimate).
3. His eyes flare, fingers drum on the title, cursed items circle, mist drifts. 11 KB, about 60 to 100 KB (estimate).

`logo.png` today is one sheet stepped by a CSS transform, so it can not stutter while the scripts load. The moving parts must work the same way: a still with small sheets over it, never drawn by game code.

## To do once one is picked
Spare edges for other screen shapes, reduced motion still, frames for the loops, notes for wiring in.
