# Boss maps: how they plug in (18 Dec 2026)

All 34 boss maps are drawn: the 30 bosses in rogue.js (twins, fog, glut, sticky, lock, mirror, hour, swarm, rot, tax, clock, gamble, miser, ice, stone, prune, storm, thief, tide, wilt, dark, collect, slick, lid, audit, vise, vamp, melon, queen, reaper) and the four new bosses (kraken, lode, slime, bleak). Each file sets `MAPS.<id>` and replaces the current entry for that boss in maps.js.

## Files
- `map-hooks.js`: overrides `mpBg`, `mpSpr`, `mpSg`, `mpSP`, `mpDraw` so a map can bring `world()`, `fore()`, `sign(k)` and sprites with a ready canvas (`cv`) and `bk:1` (drawn behind signs, player and fore). Maps without these draw exactly as before.
- `map-kit.js` (`MK`): shared drawing kit (sky, terraces, walls, lane, signs, clouds, props) and `MK.boss(o)`, which captures a boss from its own jar scene (`FXS.B_<id>`) at 1 boss cell = 1 map cell, so every boss keeps its true size relative to the others.
- `<id>-map.js`: one file per boss.
- `MK.setK(col)` sets the outline colour for what is drawn until `MK.setK()` resets it. Bleak Night (grey) and Slime Mould (dark green) use it so no purple outline shows.

## Wiring into the game
1. In index.html load, after maps.js: `map-hooks.js`, `map-kit.js`, then the map files (or fold them into maps.js in that order).
   The four new bosses' maps need their boss files from art/bosses/ loaded first (kraken, lodestone, slime-mould, bleak-night and their scenes, after fx.js) and their BOSS entries in rogue.js. Each map file only captures from `FXS.B_<id>`, so wire the boss before its map.
2. Add the new files to `sw.js` CORE and bump CACHE.
3. Nothing else changes: stop positions, path and sign sizes are the same, so taps land where they did.

## Looping (Dee's ask: nothing may visibly restart)
- Clouds, mist, leaves, forms, bugs and balloons drift and wrap only while fully off the map (`MK.drift`, `MK.clouds`).
- Everything else runs on whole cycles of the continuous map time (sines, `floor(t*f)%n`), including lightning, cuckoo, gears (one tooth per cycle) and clock hands (one turn a minute).
- Each boss loop is N captured frames; the last 6 dissolve into the first with a Bayer dither, as the jar fades do.
- Fixed 18 Dec: `MK.boss().frame()` now wraps the frame index when asked for an earlier time than it started at (mpSP samples t 0.2 to 3.7 while the live clock is far ahead). Before this the sign placement could throw on a map opened after a long session.

## Frame time (headless, 8 device px a cell, median of 120 frames after the boss loop is cached)
| map | new ms | current ms |
|---|---|---|
| twins | 0.16 | 0.10 |
| fog | 0.15 | 0.18 |
| glut | 0.17 | 0.10 |
| sticky | 0.17 | 0.14 |
| lock | 0.23 | 0.16 |
| mirror | 0.64 | 0.31 |
| hour | 0.21 | 0.11 |
| swarm | 1.38 | 0.58 |
| rot | 0.22 | 0.21 |
| tax | 0.51 | 0.18 |
| clock | 0.28 | 0.16 |
| gamble | 0.17 | 0.10 to 0.2 |
| miser | 0.20 | |
| ice | 0.35 | |
| stone | 0.16 | |
| prune | 0.18 | |
| storm | 0.38 | |
| thief | 0.26 | |
| tide | 0.30 | |
| wilt | 0.28 | |
| dark | 0.30 | |
| collect | 0.21 | |
| slick | 0.32 | |
| lid | 0.24 | |
| audit | 0.22 | |
| vise | 0.29 | |
| vamp | 0.22 | |
| melon | 0.32 | |
| queen | 0.38 | |
| reaper | 0.27 | |
| kraken | 0.29 | 0.23 (plain map) |
| lode | 0.35 | 0.16 (plain map) |
| slime | 0.30 | 0.20 (plain map) |
| bleak | 0.24 | 0.20 (plain map) |

The current maps for the 30 old bosses run 0.10 to 0.58 ms.

One-time costs: the world bake is 200 to 600 ms in the Node canvas shim (expect much less in Chrome). Boss loop frames are captured as they first show, at most about 10 ms a frame while behind and 4 ms otherwise, for the first few seconds.

## Per boss
- **Fog** wraith from its jar scene rising from a fog pool; graveyard, mist banks, wisps, crow, lamp.
- **Glutton** whole worm body spans the floor (it is that big in the jar); bug-size forest floor at sunset.
- **Syrup** imp from its bottle; maple wood, sugar shack, tapped trees dripping.
- **Padlock** uses the game's own `lock` sprite on the vault door plus the gremlin mini scene (M_lock), since the boss has no body of its own.
- **Mirror** hall from B_mirror with the clown in the glass, barker from M_mirror; carnival.
- **Hourglass** is huge (82 x 78 cells with its storm) so the player stands in front of its base at the boss stop.
- **Swarm** jar cloud is a speck field that captures as noise, so the gnat cloud is drawn on the map (150 gnats round a paper nest) and the Swarm's own jar sprites fly and crawl past (wasp, fly, moth, dragonfly, locust, beetle, cricket, spider via `fxI`).
- **Rot** frog held in its idle pose with `fix` (its leap is a jar move); toadstool bog.
- **Taxman**: ATO tower (bg layer) and the Taxman (front layer) as two captures with their jar spacing kept.
- **Clock** owl clock hangs on a carved cuckoo case; the tower's hands turn once a minute.

- **Gambler** to **Reaper**: each world matches its jar arena (casino strip, counting house, frozen pass, quarry, topiary garden, heath storm, old quarter, storm coast, badland, blackout suburb, museum, oil field, jungle temple, business plaza, canyon, bayou, melon patch, autumn orchard, wheat field).
- **Tide** serpent is cropped to drop the jar's own moon, so the map's lighthouse sky stays clear.
- **Wilt** sun, like the Hourglass, covers part of the floor path at its true size.
- **Blackout** needs `lv:()=>({dk:0})` so the jar's darkness doesn't capture.
- **Kraken**: the deep sea bed, a galleon, kelp, an anglerfish and the trench. It is the biggest boss and covers the floor and lower middle shelf. Its capture is the heaviest of all (about 88 ms a frame in Node, 45 frames at tk 2), so expect some stutter in the first 8 s on a slow phone. Its colour bands never repeat exactly, so the loop leans on a 10-frame dissolve (`m:10`).
- **Lodestone**: a scrapyard at dusk with Old Rusty's headlight eyes, the crane magnet and the NO MAGNETS sign. A small boss, true size.
- **Slime Mould**: from the final redesign. Only the `back` layer (the stump) is captured with `pg:.6` so its mould shows. The thread to the score bar is left off the map.
- **Bleak Night**: fully grey, still and quiet, as in Dee's drawing. The moon (bg0) is huge at its true size. Built from the bleak-night files as they stood at 10:30Z on 18 Dec, while that boss was still being tweaked: if the scene changes, re-check the capture box.

## Not checked
- Not run in a real browser or on a phone, and not in the game: the harness is Node with a canvas shim. The live preview page loads the game's real scripts, which is the first real-browser test.

## Update, Dec 18 (Masks and steadier pixels)
- New: maps/masks-map.js, The Masks' theatre. The performers are drawn straight from TMK (theatre-masks.js), so that file must load before the map. If TMK is missing the stage just stays empty. Steady 0.20 ms a frame.
- map-kit.js boss(): a one-frame flicker filter ("steady"). A cell that goes A to B and straight back to A, with B close to A, keeps A. This stops the shimmer that came from shrinking jar art. Turn it off per map with steady:0. Also new: o.around(f) wraps the scene's ticks (the Kraken uses it).
- Kraken map: the colour cycle now loops every 22.5 s, the same as the arm sway (was 28 s, so it never lined up). Captured at 1 tick per frame, 135 frames. The first lap costs about 25 ms per captured frame while it builds, then it is cached.
- Slime map: rechecked against the 11:20 stepped-frame files, loop now 47 frames. No flicker left.
