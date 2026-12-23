# The Grandmaster (`rival`), handover

Rules, scene and code locations: `BOSSES.md` "The Grandmaster". Built from main 7b62258 on `claude/serene-gates-ipxhh0`. Not released: no version bump, no `LOG` entry, no `CACHE` bump, `CLAUDE.md` untouched.

## The user's go (23 Dec)
"Build to your recommendations": the spec's rule plus five changes: his bar counts sizes and not points, he never blocks a pair of the size he holds, phase 2 turns at most 3 smaller fruit, he never overfills the jar, never paired with The Swarm. First depth 3.

## What changed where
- New file `boss-rival.js` (all his art, scene, arena, sounds, map). It is in `index.html`, `fxlab.html` and `sw.js` `CORE`.
- `engine.js`: state `rv`, the `rv*` functions before `phase2()`, `blk` on merges, his bar and the Phase 2 tag in the HUD, the drop hook, `drawF` for Black fruit, `zK` holds his zoom through the defeat.
- `rogue.js` `BOSS.rival`, `CLASH`. `core.js` `BSKYB.rival`, `teleRun`. `rogue-ui.js` game over reason `mate`. `icons.js` `PXD.rival`. `fxlab.html` card `brival`.

## Numbers
Run bot, seeds `bot0` to `bot59`, tools on, him forced on every boss jar of depths 3 to 7, 1.7 s between drops on boss jars (the bot's usual 0.7 s is faster than a person), his bar at 8:

| | Jars | He wins | Jar lost in any way | Average depth |
|---|---|---|---|---|
| Other bosses, same seeds | 205 | | 11% | 5.54 |
| Him, the bot takes Black fruit back | 213 | 0.9% | 9% | 5.57 |
| Him, the bot never aims at Black fruit | 195 | 8.7% | 14% | 5.26 |

The aim was about 1 in 10. Only the second bot gets there. A bar of 6 gave an estimated 3% and 21%, but two Black size 5 fruit would then win in one merge. He drops about 4 times a jar.

Frame time (update and draw, headless, 412x839): 2.1 ms, 2.4 ms with a crowded rim. The Collector 3.9, The Gambler 4.2 in the same test.

## Changed since the go
- His bar needs 8, not 15 (measured, the estimate was far too high).
- He plays faster while he owes more than one move: his move takes about 2.4 s, so quick drops used to starve him.
- The mouse leaves the cabinet and climbs onto his head when he is beaten: Jar cleared hides the cabinet.

## Audit (every sprite frame at 6x to 12x, 23 Dec)
Body (6 poses), cabinet (7 door and mouse states), hands, wig, mouse (4 frames), all 11 Black fruit plain and gold, icon beside four others. Fixed: the mouse read as a white blob (now brown with a pale belly, all feet drawn), the white bishop on the cabinet had no head shape, the keyholes sat on stray cells, wig ribbon stubs, the crown of his bald head had a hard line across it. Second pass found nothing.

## For the release
Version, `LOG`, `CACHE`, the ticks in `CLAUDE.md`, "30 bosses" to 31 where `CLAUDE.md` says it. `CLASH` and the `BOSS` lines sit beside those of other boss branches: keep both sides in a merge.

## Seen, not his, not touched
One exception in one of about 45 random-build jars, in The Gambler's scene (`fx.js` `B_gamble`, the last loop of `bg`): `F.SYK[f%5]` gets a negative index if a slot spins in the first 0.16 s of the scene's clock (`t+ex*.01` with `ex` = -16). Read from the code, not reproduced.
