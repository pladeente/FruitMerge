# Mooleywonk: handover for the release window

Done 23 Dec 2026, waiting on `claude/lucid-galileo-ck9v6n`. Full description: `BOSSES.md` "Mooleywonk".

## What changed where
- New file `boss-moo.js` (drawing kit, scene, arena, sounds, map, `OVY` row), script tags in `index.html` (after `rogue-ui.js`) and `fxlab.html` (after `fx.js`), added to `CORE` in `sw.js`. `CACHE` is not bumped.
- `rogue.js`: `BOSS.moo` before `melon`, `['moo','clock']` in `CLASH`. `icons.js`: `PXD.moo` before `vamp`. `core.js`: `BSKYB.moo`.
- `engine.js`: `moH`, `moS`, `moQ`, `moD` beside `vdr`, `MOO`, `moDrop`, `moTake`, `moTick` before `bossTick`, the drop hook, the swim count after `jd++`, `mbig` in the merge, `B_moo` in `fxLv`, `moo` in `peek()`, and the two clocks held while he swims (the Clockwork Jar).
- `fxlab.html`: card `bmoo` (`META` says `next`: put the release's version in).
- Docs: `BOSSES.md`, `ARCH.md` (file row), `RULES.md` (31 bosses: count again when several bosses merge).

## For the user to set
- First depth: 3 and no target discount are placeholders. The user places all 15 bosses once they are in.

## Where it differs from the art branch
- A fruit caught on the swim disappears and he can take any number (the user). The art carried one. He swims at a steady pace.
- A swim waits until he has dragged off what he holds, so there are never two of him.
- The hair over the rim is redrawn, the shape in the jar's murk is darker so it can be seen, the roar's bubbles keep off his face, silt is dithered.
- The map is the art pack's `art/maps/moo-map.js` with only its wrapper and header changed. It keeps the first, fainter shape colours (`PAL.silm`).

## Measured
- Phase 1: 15.9% of 1080 drops taken with nothing held (1 in 6 is 16.7%). Phase 2: 32.5% of 406, and 45.9% of 122 with one or more held.
- The phase 2 cost matched the points of a merge of two in all 8 catches printed, and the jar score never went below 0.
- Simulated (not the run bot), 24 drops: about 6 fruit lost if you wait out each swim, about 12 if you ignore them.
- Drawing a frame, headless, in play: 0.9 ms median, 2.1 ms at the 95th percentile, 7.3 ms worst. The map: 0.26 ms.
- No page errors: at 412 and 360 px, a 7 charm build, with each of the other 30 bosses' rules on top (phase 1), the Clockwork Jar, Slingshot throws, all 24 drops taken, the map's Start jar, the Almanac, the preview card.

- High Shot: never taken in the sky, 15 of 15 marked ones taken on the way down. His swim decides when it comes down: into the swim it is taken, after he has gone it gets away (fixed 23 Dec, it used to go by when it was thrown).
- Long Arm: marked fruit are taken in 0.08 s or less after the drop, down to the pile, except where the fruit is dropped touching its match: it merges first (11 of 35 in the test, placed next to matches often). The user, 23 Dec: Long Arm is an escape, keep it.
- Rocks (with The Quarry's rule): 0 of 33 taken, 9 of them during a swim, in both phases. All 111 fruit beside them were taken when marked.

## Not tested
- On a phone. The odds while he holds two or more on their own.

## To check at the release
- A new boss changes which bosses an old seed or a run in progress draws for depths not reached yet.
- The award for meeting every boss now needs this one too.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 34, 33, 43, 50, 64, 74, 79 (mean 53.8). The old bosses' mean is 12.3.
- Waits out every swim: 10, 10, 12, 18, 33, 43, 52 (mean 25.4).
- First depth now 3, suggested 4. Details: `BALANCE.md` "Boss placement".
