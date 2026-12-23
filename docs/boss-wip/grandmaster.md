# The Grandmaster (`rival`), handover

Rules, scene and code locations: `BOSSES.md` "The Grandmaster". Built from main 7b62258 on `claude/serene-gates-ipxhh0`. Not released: no version bump, no `LOG` entry, no `CACHE` bump, `CLAUDE.md` untouched.

## The user's go (23 Dec)
"Build to your recommendations": the spec's rule plus five changes: his bar counts sizes and not points, he never blocks a pair of the size he holds, phase 2 turns at most 3 smaller fruit, he never overfills the jar, never paired with The Swarm. First depth 3.

## What changed where
- New file `boss-rival.js` (all his art, scene, arena, sounds, map). It is in `index.html`, `fxlab.html` and `sw.js` `CORE`.
- `engine.js`: state `rv`, the `rv*` functions before `phase2()`, `blk` on merges, his bar and the Phase 2 tag in the HUD, the drop hook, `drawF` for Black fruit, `zK` holds his zoom through the defeat.
- `rogue.js` `BOSS.rival`, `CLASH`. `core.js` `BSKYB.rival`, `teleRun`. `rogue-ui.js` game over reason `mate`. `icons.js` `PXD.rival`. `fxlab.html` card `brival`.

## Numbers
Run bot, seeds `bot0` to `bot59`, tools on, him forced on every boss jar of depths 3 to 7, 1.7 s between drops on boss jars (the bot's usual 0.7 s is faster than a person), both kinds of bot:

| | Jars | He wins | Jar lost in any way | Average depth |
|---|---|---|---|---|
| Other bosses, same seeds | 205 | | 11% | 5.54 |
| **Every 2nd drop, then every drop, bar 10 (in the game)**, bot takes Black fruit back | 209 | 3.8% | 10.5% | 5.54 |
| the same, bot never aims at Black fruit | 186 | 18.8% | 21% | 4.98 |
| Every 2nd, then every drop, bar 8: takes back / never aims | 184 / 153 | 7.6% / 26.1% | 14% / 27% | 5.08 / 4.39 |
| Every 2nd drop in both phases, bar 8 | 223 / 196 | 4.0% / 11.2% | 8.5% / 15% | 5.82 / 5.23 |
| Every 3rd, then every 2nd drop, bar 8 (the first build) | 213 / 195 | 0.9% / 8.7% | 9% / 14% | 5.57 / 5.26 |

The aim (the user, 23 Dec, asked if the first build was too easy): about 1 in 20 against careful play and 1 in 6 against careless play, with careful play losing no more jars than on other bosses.

Frame time (update and draw, headless, 412x839): 2.1 ms, 2.4 ms with a crowded rim. The Collector 3.9, The Gambler 4.2 in the same test.

## Changed since the go
- He moves every 2nd drop, then after every drop in phase 2 (was every 3rd, then every 2nd), and his bar needs 10 (was 15).
- He plays faster while he owes more than one move: his move takes about 2.4 s, so quick drops used to starve him.
- The "Taken back" label shows at most once a second, since phase 2 gives more to take back.
- The mouse leaves the cabinet and climbs onto his head when he is beaten: Jar cleared hides the cabinet.

## Audit (every sprite frame at 6x to 12x, 23 Dec)
Body (6 poses), cabinet (7 door and mouse states), hands, wig, mouse (4 frames), all 11 Black fruit plain and gold, icon beside four others. Fixed: the mouse read as a white blob (now brown with a pale belly, all feet drawn), the white bishop on the cabinet had no head shape, the keyholes sat on stray cells, wig ribbon stubs, the crown of his bald head had a hard line across it. Second pass found nothing.

## For the release
Version, `LOG`, `CACHE`, the ticks in `CLAUDE.md`, "30 bosses" to 31 where `CLAUDE.md` says it. `CLASH` and the `BOSS` lines sit beside those of other boss branches: keep both sides in a merge.

## Seen, not his, not touched
One exception in one of about 45 random-build jars, in The Gambler's scene (`fx.js` `B_gamble`, the last loop of `bg`): `F.SYK[f%5]` gets a negative index if a slot spins in the first 0.16 s of the scene's clock (`t+ex*.01` with `ex` = -16). Read from the code, not reproduced.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 0, 2, 2, 4, 15, 19, 29 (mean 10.3). The old bosses' mean is 12.3.
- Never aims at a Black fruit: 6, 11, 9, 17, 35, 39, 50 (mean 23.8).
- First depth now 3, suggested 3. Details: `BALANCE.md` "Boss placement".
