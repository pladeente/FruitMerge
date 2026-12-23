# The Kraken (rule `kraken`), handover for the release window

Built 23 Dec on `claude/awesome-lamport-9c1aau` from main v1.195. Not released: no version, `LOG`, `CACHE` or `CLAUDE.md` change. The user has not played it yet.

## The rule (for `BOSSES.md`)

First depth 3, normal target. Never drawn as one of The Orchard Queen's pair or as the second rule on Ripeness 8 (like The Hourglass): its arms and head need the whole sky. It can be a mini boss.

- **Phase 1:** every 4th drop shifts size while it falls: its own size, one bigger, its own, one smaller, 0.2 s each. It keeps the size it has when it first touches a fruit or the floor.
- **Phase 2:** every 3rd drop, and the shifting fruit also shifts in your hand. The cycle carries on in the air from where you let go. The other fruit stay as they are.
- The boss badge counts down (Shift). An arm taps the fruit that will shift, which is tinted in the Kraken's colour. No words when it locks (the user, 23 Dec: the Kraken doesn't speak): only the lock sound and its pleased squint.
- A rock never shifts: the turn waits for the next fruit. The free second fruit of Doubles and Double Blossom keeps its own size. Rewind gives the turn back. A Cherry can not get smaller.
- The arms, the squeeze and the flinch are only a picture: they never move fruit.

A fall to the floor of an empty jar takes 0.85 s at 412x839, so a phase 1 fruit usually lands one bigger in the top quarter, its own size in the upper middle, one smaller in the lower half, and its own size on the floor.

## Where

- `engine.js`: the block "The Kraken" (`KKS`, `kkE`, `kkUp`, `kkAt`, `kkL`, `kkDrop`, `kkBack`, `kkTick`), state `kkN kkF kkH kkA kkP`, `B_kraken` in `fxLv`, the badge in `bossR`, `peek().kk`. `vTick` now also runs for a fruit with `shf` (the old Chameleon shift only ran for special fruit). `kbig` fires at a merge of size 6 or more.
- `kraken.js` (new; in `index.html`, `fxlab.html`, `sw.js` `CORE`): sprites `KRK`, scene `FXS.B_kraken`, arena, defeat (2.9 s), map `MPF.kraken`, sounds `kk*` and `HAP`.
- `rogue.js` `BOSS.kraken` and `k!=='kraken'` in the two pools in `RG.rules` (the Masks branch edits the same two lines: keep both). `icons.js` `PXD.kraken` (last block). `rogue-ui.js` `OVY.kraken`. `core.js` `BSKYB.kraken` 1.1. `fxlab.html` card `bkraken` (its `META` says 1.198: set the real version).

## Release window

`LOG`, version, `CACHE`, `BOSSES.md`, `ARCH.md` file table, script list in `CLAUDE.md`, any count of the bosses, tick the list. Awards that ask for every boss now include it.

## Changed from the Duet art

- The trench is redrawn: light shafts, wreck, walls, anglerfish, fish, kelp, coral, seabed, ink.
- The defeat starts sooner, so the ink and the pale skin show before "Jar cleared!" covers them.
- The change to phase 2 flashes red, green, red once, no faster (safe for flashes).
- Arms uncurl to reach (they used to fold into a closed loop). The tint is lighter, so the fruit stays readable.
- A bottom arm tip slides under the jar when a Cherry or Strawberry is in that corner (it hid them).
- On short or narrow phones its cell is a little smaller, so its crown clears the score bar.
- Map: fish and jellyfish redrawn, the Kraken 8 cells higher so the marker is off its face.

## Measured and checked (headless, 23 Dec)

- Scene cost, median: 2.4 ms phase 1, 2.4 to 3.5 ms phase 2 (Queen 0.8, Reaper 0.6 by the same test; the Duet notes said 5.5).
- Rule stepped by hand: counts 4 and 3, the hand cycle, rocks waiting, Rewind, Doubles, out of drops, beaten with a fruit in the air, as a mini boss, with the Slingshot, Time Machine and a Ghost, and on the Clockwork Jar. Not one Kraken in 300 Ripeness 8 finals.
- Frame by frame in the real jar: rise, idle, tap, fall, lock, big merge, phase 2, defeat. Crown clears the bar at nine sizes from 360x640 to 768x1024. Big build, reduced motion, map walk and entrance, Almanac, game over, scene lab. No page errors.

## To judge

- Difficulty: gentle on purpose, a wrong size can still merge. Run bot: at the end of this file.
- The sounds were written without being heard.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 0, 1, 0, 4, 13, 21, 26 (mean 9.3). The old bosses' mean is 12.3.
- First depth now 3, suggested 2. Details: `BALANCE.md` "Boss placement".
