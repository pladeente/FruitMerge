# Tygar, the loan shark (30 Dec 2026)

Art only. Nothing in the game uses it, no game file is changed. Drawn against v1.285. Never merge this branch: `art/` on main would be published by Pages. Copy the files over instead.

He is a tiger shark, from Dee's notebook page of 30 Dec: "Distant shot, shark under street lamp flipping a coin. Zooms in, Ey lad." He takes the place of the "Loan Shark, carp with a fin taped on" in `docs/characters-plan.md`.

| File | What it is |
|---|---|
| `tygar-art.js` | `TYGA`: every picture, in the format of `regular.js` and `swindler.js` (P, R, F, A, S, W). 285 KB, 71 KB zipped |
| `tygar-lines.js` | `TYGL`: his lines, laid out as in `lines.js`. **Only "Ey lad." is Dee's, every other line is a suggestion** |
| `preview/tygar-visit.js` | A stand-in visit (`NPW.tygar`) used to play him in the real game. Its coins, prices and box texts are made up |
| `preview/npc-hooks.js` | The six small changes to `npc.js` the street and the wall need |
| `src/` | The Python that draws it all. `python3 export.py out.js` (about 45 s), `python3 audit.py out.js`, `python3 poses.py rest,say1 4 4` for a sheet |
| `cast.png`, `moods.png`, `shots-sideways.png`, `shots-upright.png`, `map.png`, `clip-*.mp4` | Pictures and clips |

## Who he is
Tiger shark marks: short square snout, dark bars on the head, fin, tail and hands, pale belly, gill slits, hooked teeth. Navy pinstripe suit, tiger silk tie and hat band, two gold rings, white spats. His dorsal fin comes up through a slit in his trilby. A case of coins. Where the Scalper has the hen, Spanna the ibis and Dodgy the babies, he has a **remora** (the fish that sticks to sharks) with a coin stuck to its sucker.

## The order of the shots (12 ticks a second)

| Shot | Pictures | Ticks |
|---|---|---|
| 1. The street, far off | `faroff_s/u` (lamp out), `far_s/u` (lit), with `wee0` to `wee_look` on top at `W.s.wee` / `W.u.wee` | `W.flicker`: out 5, on 1, out 2, on 1, on 1. Then `S.far`, 45: two flips of the coin, he catches it, his eyes light up under the brim |
| 2. The zoom | The same picture with `wee_look`, 1 to 3.4 times (`W.zoom`), about the middle of his head (`W.head`, cells of the `wee` picture), landing on the portrait's head | 7 |
| 3. "Ey lad." | `near_s/u` (the wall) behind the portrait, in place of the dark sheet over the map | The talk, as the others |
| 4. The case | `S.opencoat` 30, `S.openidle`, then the game's own zoom | As the others |
| 5. The offer | `close_s/u` and its patches | Until Leave or Done |
| 6. After | `S.shutcoat`, then a mood and a line, then `S.bye` | `bye` 73: hat, sinks, the fin and hat swim off, the remora hurries after |

A tap skips the street (in the preview hooks).

## Sizes, against the other three

| | The others | Tygar |
|---|---|---|
| Portraits | 136x114 | 136x114, 56 frames |
| Close-ups | 270x144 and 161x306, 12 spare cells every side | The same |
| Map | 18x17 | 18x17, 13 frames |
| Loops | idle, gag, talk, tip, tipend, laugh, opencoat, shutcoat, openidle, opentalk, sale, nosale, bye, map_*, close_talk, close_pal, close_poke | All of these, plus `far`, `owe`, `late`, `close_late` |
| Way in | Straight to the portrait over the darkened map | **New:** the street, the zoom, the wall |
| `far_`, `faroff_`, `near_` | None | 270x144 and 161x306 |
| `wee` | None | 54x68, 6 frames, soles on row 64 |

`npc.js` reads `S.wait` (idle and gag together) and `id`: `tygar-visit.js` sets both, as `npc.js` does for the other two.

## The close-up
- `W.places`: 0 the loan, 1 what you hand over (stitched, no tag), 2 what he hands you. 28x28 windows, a 24 icon sits 2 in. `W.price` is the number on tags 0 and 2, as the Scalper's.
- Patches: `chosen0` to `chosen2`, `gone0`, `gone2` (the tag struck out), `iou` (the slip, its corner at `W.iou`, the number about 14 right and 16 down), `talk`, `oh`, `shut`, `grin`, `frown`, `rem_*` for the remora. Upright also `eye_left`, `eye_right`, `eye_blink`, `eye_dead`.
- `loan`: 24x24, the coins for window 0.
- `W.box`, `W.btn` are the same as Spanna's and Dodgy's. `W.pal` is where to tap the remora.

## Moods
`sale` (he bites a coin to test it, then laughs), `nosale`, `owe` (two fingers at his eyes: he is watching you), `late` (his eyes go black), `laugh` (at a page that starts Haha).

## Checked
- Played in the real game (v1.285, headless Chromium) at 844x411 and 411x844, first shot to last, no page errors. On the map too.
- Every portrait, map and `wee` frame: outline closed, nothing on the canvas edge (`audit.py`). The dithered shadow under `wee` is meant.
- Fixed on the way: the fin read as a horn, the first small figure was too rough, the coins as nuggets, weak bars, case corners over the outline.
- The clips are the game's own canvas, frame by frame. The box text in them is redrawn by the recorder in the same font and places, so its edges differ a hair from the phone.
- Not checked: a real phone, Reduce motion (his street is skipped there), sounds (he has none), frame rate.
- Weakest: the cut at the end of the zoom. The small figure is blown up 3.4 times, so it is coarse for about a quarter of a second before the portrait takes over, and the street changes to a brick wall.

## Open rules, for Dee (nothing here is decided)
1. What happens if you can not pay by the boss?
2. How many coins does he lend, and what do you pay back? (The preview shows 10 and 15, from the old plan.)
3. How much does the debt go up each jar, and does it stop somewhere?
4. The swap: what does it cost, and who picks the item you hand over?
5. "Must be encountered": met in this run, or ever, as in the Almanac?
6. Is the debt taken by itself, or do you have to find him again to pay?
7. Can he turn up while you still owe him, and does he lend again?
8. Does the street play every time, or only the first time in a run?

Rating: a loan with interest is not simulated gambling, and the coin flip decides nothing. Keep it that way (`docs/characters-plan.md`, "Rating").
