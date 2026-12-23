# The Lodestone (rule `lodes`), handover for the release window

Built 23 Dec on `claude/blissful-cannon-5rcmgj` from main v1.195. Not released: no version, `LOG`, `CACHE` or `CLAUDE.md` change. The rule id is `lodes`, not `lode`: that is the Orchard item Lodestone.

## The rule (for `BOSSES.md`)

First depth 4, normal target. Every 4 drops (3 in phase 2) the next of three tricks, always in this order, after a 0.6 s wind-up. The boss badge counts down; the two lamps on the crane's magnet show the next trick (red Clump, blue Flip, yellow Slam).

| Trick | Phase 1 | Phase 2 |
|---|---|---|
| Clump: landed fruit of different kinds drag together and can't merge until the Flip | 4 fruit | 6 fruit, stronger |
| Flip: the kind there is most of (smaller on a tie) shoves its neighbours away | up to 4 fruit, 2.5 s | up to 6 fruit, 3 s, wider, stronger |
| Slam: every landed fruit is pinned, can't move or merge; new drops can merge with each other | 2 drops | 3 drops |

- Clump leaves out the two biggest fruit, unless there are fewer than two other kinds.
- The line timer waits during a Flip and 1 s after. Pinned fruit never count as over the line.
- Rocks, Evil Cherries, pets and Frozen fruit are never charged.
- A Slam lets go when the next trick winds up (fast drops), and everything lets go 1 s after the last drop and when he is beaten.
- 24 drops is 5 tricks in phase 1.

## Where

- `engine.js`: `LOD1`, `LOD2` (all numbers), the block "The Lodestone's magnet game" (`loDrop`, `loGo`, `loTick`, `loPh`), `f.lch` 1 or -1, `f.lpin`, `B_lodes` in `fxLv`, `peek().lo`. The `lor`, `loOk`, `loQ` names belong to the Lorikeet.
- `lodestone.js` (new; in `index.html`, `fxlab.html`, `sw.js` `CORE`): sprites `LDS`, scene `FXS.B_lodes`, arena, map `MPF.lodes`, sounds `ld*` and `HAP`.
- `rogue.js` `BOSS.lodes`; `icons.js` `PXD.lodes` (last block); `rogue-ui.js` `OVY.lodes`; `core.js` `BSKYB.lodes` .85; `fx.js` three events in `B_queen.EVS`; `fxlab.html` card `blodes` (its `META` says 1.197: set the real version).

## Release window

`LOG`, version, `CACHE`, `BOSSES.md`, `ARCH.md` file table, script list in `CLAUDE.md`, tick the list.

## Measured (headless)

- Whole frame at 412x839: 5.4 ms phase 1, 5.6 phase 2 (Vise 4.7 and 6.1, Hourglass 5.9 and 8.0, Queen 11.0 and 13.0). His scene alone averaged 0.3 to 4.6 ms.
- A bot with no build, about 50 jars each: mean score 156 against 173 on The Auditor and 119 on The Quarry. No line deaths from an empty jar. From a nearly full jar the bot lasted 22 to 23 drops against 18 on The Auditor, since the line waits during a Flip. Small samples: not a balance verdict.
- Checked: both phases, 412x839 and 360x740, big build, Queen pair (Whirlpool), out of drops, beaten mid-Slam, game over, Almanac. No page errors.

## To judge

- Pull and shove strength (`att`, `rep`, `reach`) are the first values, never played by hand.
- Beside a Whirlpool, a Slam can pin fruit that are in the air, as they had landed before.
- When there is no room over his head (magnet raised, short screens) his words sit to his left.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 1, 1, 2, 4, 15, 23, 30 (mean 10.7). The old bosses' mean is 12.3.
- First depth now 4, suggested 3. Details: `BALANCE.md` "Boss placement".
