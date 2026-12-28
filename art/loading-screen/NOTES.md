# New start-up loading screen: three frames to pick from (28 Dec 2026)

Stills only. Nothing is animated or wired in, and no game file is changed. The user picks one first. Take `art/` out before this branch goes to main (Pages would publish it).

| File | What it is |
|---|---|
| `all-three.png` | the three side by side, numbered, upright over sideways |
| `1-night-market-*`, `2-full-jar-*`, `3-reapers-road-*` | each frame at 4 times size: 206x422 cells upright, 422x206 sideways, 2 CSS px a cell (411x844 and 844x411, the user's Pixel) |
| `source/` | Python and Node that draw them. `exp.js`, `reap.js` and `dump.js` export the game's own art first (they need the harness in the Reaper's or the Mealybugs' `source/`); paths are the scratch ones |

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
