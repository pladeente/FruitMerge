# Slime Mould: handover for the release window

Done 23 Dec 2026, waiting on `claude/confident-maxwell-o4yz6c`. Full description: `BOSSES.md` "Slime Mould".

## What changed where
- New file `boss-slime.js` (scene, arena, sounds, map, `OVY` row), script tags in `index.html` (after `rogue-ui.js`) and `fxlab.html` (after `fx.js`), added to `CORE` in `sw.js`. `CACHE` is not bumped.
- `rogue.js`: `BOSS.slime` after `vamp`. `icons.js`: `PXD.slime` before `vamp` (the art pack's grid with its yellow and green swapped, to match the boss: yellow slime, green eyes).
- `engine.js`: `sb*` state beside `vdr`, `sbOk`/`sbTop`/`sbPick`/`sbTick` before `bossTick`, the drop hook, the cut before `gain(p)`, `B_slime` in `fxLv`, `slb` and `sbS` in `peek()`.
- `fxlab.html`: card `bslime` (`META` says `next`: put the release's version in).
- Docs: `BOSSES.md`, `ARCH.md` (file row), `RULES.md` (31 bosses: count again when several bosses merge).

## Where it differs from the art branch's spec
- Phase 2 takes the whole merge, not half (the user's go, 23 Dec). No target discount.
- Blob radius 9% to 17% of the jar's width (the art's size), not 12% to 22%.
- The rule waits for the fruit to land and crawls with the picture. In the art's draft the rule jumped and the picture caught up 2 s later.
- The blob is redrawn: gaps so the fruit shows, uneven pods, drips, feelers for the next crawl.

## Measured
- 70 bot runs that ignored the blob: 13% of points were made under it in phase 1, 28% in phase 2. At half then all, that is about 17% of a jar. Dodging it costs less.
- Same pair merged inside and outside a blob: half in phase 1 (rounded down for what it eats), 0 in phase 2, full outside.
- Whole frame, headless: about 1.7 ms median, 5 ms at the 95th percentile (The Slick in the same test: 2.3 and 51).
- Played without page errors: Classic, Giant, Hourglass, Clockwork and Seesaw jars, with The Vise's rule on top, in The Orchard Queen's pair with The Slick and The Syrup (both phases) and The Vise (phase 1 only, it runs too slowly headless), with an 8 charm build, at 412 and 360 px.

## To check at the release
- A new boss changes which bosses an old seed or a run in progress draws for depths not reached yet.
- The award Know-It-All ("Meet every boss") now needs this one too.
- The Orchard Queen with The Vise is slow headless (about 90 ms a frame) with or without this boss: an old problem, not looked into.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 2, 4, 2, 6, 18, 29, 33 (mean 13.3). The old bosses' mean is 12.3.
- First depth now 5, suggested 4. Details: `BALANCE.md` "Boss placement".
