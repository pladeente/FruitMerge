# The loading screen: the full jar (picked by the user, 29 Dec)

Art and notes only. Nothing here is wired into the game yet. Watch `loading-upright.mp4` and `loading-sideways.mp4`, or open `preview.html` through a server (tap to replay, `?still` for reduced motion).

**What happens:** the letters of OVERRIPE drop in one by one, "by Dante Ghetsis" comes up, fruit and items pour into the jar, the characters hop when the Watermelon lands, the last four land on the rim and Cocky flies in. 3.3 s upright, 2.85 s sideways (the old one is 3.06 s). If the game is not ready it idles: juice drips, letters bob, clouds drift, everyone keeps their map loop.

## Files
Take them from the branch `claude/loading-screen-art-dkfdg9`: the copies in the project folder have extra data added to the pictures.
| File | What | Size |
|---|---|---|
| `load-film.js` | the film: who is at the bottom (`CAST`), their places (`SLOT`), the player (`LF`), the baked motion (`LF.film`) | 36 KB, 12 KB zipped |
| `load-up.png`, `load-side.png` | one sheet each way up: the orchard with spare edges for other screens, and every part | 39 KB, 38 KB (only the one in use holds up the film) |
| `load-cast.png` | the small characters, one row each | 2 KB |

## Wiring it in
`python3 source/wire.py <folder of the game>` makes the edits and stops if a line it needs has changed (written against main at b7c2409, v1.263.4). Copy the four files above to the repo root first. What it changes:
1. `index.html`: preloads the sheets instead of `logo.png`, empties `#spl`, loads `load-film.js` before the inline script, and that script plays `LF` in place of the logo. `SPL` keeps the same shape (`t0`, `len`, `skip`, `on`, `end`, `bar`), so `boot.js` and `app.js` are untouched. Skip on tap or key, `?dev`, the turned page and the 1.5 s safety net are kept.
2. `sw.js`: the four files go into `CORE`. By hand: the `CACHE` bump, the version, a `LOG` line.
3. Keep `logo.png`: the menus still use it. The old `#spl i`, `#spl canvas` and `#spl>u` rules in `style.css` are no longer needed.
Then `ARCH.md` line 196 (how the splash loads) needs new words.

Tested in a copy of the game in Chromium, processor slowed 4 times: upright, sideways, the page turned by Screen direction, and reduced motion. No errors, all 70 scripts load, menu up after 6.4 s upright and 5.9 s sideways against 6.2 and 6.2 with the old splash. Not seen on a real phone.

## Adding a character along the bottom
The bottom row is a list, so a new one is one more name. The character needs what the map ones have (`F`, `R`, `P` and the loops `S.map_idle` and, if there is one, `S.map_tip`, frames named `m_*`, about 18x17).

    node source/cast.js <folder of the game> <folder with load-film.js> scalper.js:SCP:m_tip regular.js:REGA:m_stand swindler.js:SWNA:m_wave newone.js:NEWA:m_stand

Each is `file : name of its data : pose when motion is off`. It rewrites `load-cast.png` and the `CAST` lines, nothing else. The first name takes the first place, and so on.
- Places are ready for **9** both ways (`SLOT` at the top of the player): upright they fill the left of the crate, then along its front under the bar; sideways they line up leftwards on the grass. Tried with 9: nobody covers the bar or each other.
- To move someone, change their `[x, y]` in `SLOT` (cells, top left of the frame). For more than 9 add places.
- They breathe, blink and hop by themselves.

## Where the art is from
Fruit, icons and characters: the game's main (v1.263.4). The cockatoo: the mascot art. The letters, orchard, jar and crate were drawn for this screen.
If the user redraws an icon or fruit used here, the sheets need remaking with `source/build.py` (it needs the exported art, see `../source`). `phys.py` first makes the pile's fall (`traj0.json`, `traj1.json`, too big to keep here; the result is baked in `film.json`). Icons used: dice, honey, crwn, cbomb, lucky, kintsugi.
