# Tygar, the loan shark (30 Dec 2026, second scene and seagull 1 Jan 2027)

**Changed on 1 Jan 2027. If you copied anything before that, copy again:** `tygar-art.js`, `tygar-lines.js`, `preview/tygar-visit.js` and `preview/npc-hooks.js` all changed. Old picture names still work, except `bye10` to `bye13`, which are gone.
- The remora is now a **seagull** (Dee). Its pictures kept the names `rem1` to `rem3` and `rem_*`. The line list `fish` is now `gull`, and `under` is gone.
- The goodbye is new (Dee): he swims off, the seagull pops up looking the way he went, then turns and stares at you. **No line, no text box.**
- New second scene: **the collection**, below.

Art only. Nothing in the game uses it, no game file is changed. Drawn against v1.285. Never merge this branch: `art/` on main would be published by Pages. Copy the files over instead.

He is a tiger shark, from Dee's notebook page of 30 Dec: "Distant shot, shark under street lamp flipping a coin. Zooms in, Ey lad." He takes the place of the "Loan Shark, carp with a fin taped on" in `docs/characters-plan.md`.

| File | What it is |
|---|---|
| `tygar-art.js` | `TYGA`: every picture, in the format of `regular.js` and `swindler.js` (P, R, F, A, S, W). 418 KB, 106 KB zipped |
| `tygar-lines.js` | `TYGL`: his lines, laid out as in `lines.js`. **Only "Ey lad." is Dee's, every other line is a suggestion** |
| `preview/tygar-visit.js` | A stand-in visit (`NPW.tygar`) used to play him in the real game. Its coins, prices and box texts are made up |
| `preview/npc-hooks.js` | The nine small changes to `npc.js`: the first six for the street and the wall, the last three for the collection (a line that picks its own loop, and rain behind him) |
| `src/` | The Python that draws it all. `python3 export.py out.js` (about 45 s), `python3 audit.py out.js`, `python3 poses.py rest,say1 4 4` for a sheet |
| `cast.png`, `moods*.png`, `shots-*.png`, `map.png`, `clip-*.mp4` (`collection` in the name: the second scene) | Pictures and clips |

## Who he is
Tiger shark marks: short square snout, dark bars on the head, fin, tail and hands, pale belly, gill slits, hooked teeth. Navy pinstripe suit, tiger silk tie and hat band, two gold rings, white spats. His dorsal fin comes up through a slit in his trilby. A case of coins. Where the Scalper has the hen, Spanna the ibis and Dodgy the babies, he has a **seagull** (a silver gull: white, grey back, red bill and legs), sat in his coins with one in its bill.

## The order of the shots (12 ticks a second)

| Shot | Pictures | Ticks |
|---|---|---|
| 1. The street, far off | `faroff_s/u` (lamp out), `far_s/u` (lit), with `wee0` to `wee_look` on top at `W.s.wee` / `W.u.wee` | `W.flicker`: out 5, on 1, out 2, on 1, on 1. Then `S.far`, 45: two flips of the coin, he catches it, his eyes light up under the brim |
| 2. The zoom | The same picture with `wee_look`, 1 to 3.4 times (`W.zoom`), about the middle of his head (`W.head`, cells of the `wee` picture), landing on the portrait's head | 7 |
| 3. "Ey lad." | `near_s/u` (the wall) behind the portrait, in place of the dark sheet over the map | The talk, as the others |
| 4. The case | `S.opencoat` 30, `S.openidle`, then the game's own zoom | As the others |
| 5. The offer | `close_s/u` and its patches | Until Leave or Done |
| 6. After | `S.shutcoat`, then a mood and a line, then `S.bye` | `bye`: hat, sinks, the fin and hat swim off, 9 ticks of nothing, `pop1`, `pop2`, `pop3` (looks after him), `stare` (at you, one slow blink). The visit sets `byeT` past the end so no line is said |

A tap skips the street (in the preview hooks).

## The second scene: the collection

He comes back because you did not pay. Dee: "angry and disappointed that he didn't get his money, this is where Tygar takes all the users money (also making them go into debt), and the item."

It uses the same talk, zoom and close-up code. `TYGC` in `preview/tygar-visit.js` is `TYGA` with the `c_` loops put in place of the friendly ones (`c_talk` becomes `talk`, and so on) and `take_s/u` in place of `close_s/u`. No second art file.

| Shot | Pictures | Ticks |
|---|---|---|
| 1. An empty street in the rain | `far_`, `faroff_`, `rain` (64x64, tiles, moved 3 left and 9 down a tick) | Lit 14, off 1, on 2, off 4 |
| 2. He is under the lamp | `wee_mad` | On 14, off 1, on 2, off 6 |
| 3. Two eyes in the dark, close | `near_` under a dark sheet, `S.c_dark` | 21, one blink |
| 4. Let down | `c_talk`, `c_wait`: he holds your IOU, shakes his head | Three lines |
| 5. Angry | `c_rage`, 45, once: he shakes, bites the slip, rips it, roars at 1.1 times the size. Then `c_mad` | One line |
| 6. The case | `c_opencoat`, `c_openidle`, the game's zoom | 28 |
| 7. The coins | `take_s/u`, `tc0` to `tc3` (a coin turning, 12x12), `t_debt` (the plaque goes red) | 2.4 s. The number runs from what you had, through 0, to what you now owe |
| 8. The item | `t_grab1`, `t_grab2`, `t_grab1`, `t_grab3` with the item going up 0, 0, 14, 30 cells, then `t_gone` (claw marks) | 14 |
| 9. After | `c_shutcoat`, one line, `c_bye`: the same swim and the same stare | |

- `W.s.take` / `W.u.take`: `plaque` its corner, `num` where the number goes inside it, `item` the window's corner (a 24 icon sits 2 in).
- Patches of `take_`: `t_talk`, `t_oh`, `t_grin`, `t_blink` (upright), `t_debt`, `t_gone`, `t_grab1` to `t_grab3`. The seagull's `rem_*` fit both close-ups (checked by `export.py`).
- The 23 coins you had and the 15 you owe in the clips are made up. In `rogue.js` some places read coins as `Math.max(0, R.coins)` and there is already an IOU that pays itself back from the jar's reward: decide which of the two carries the debt.

## Sizes, against the other three

| | The others | Tygar |
|---|---|---|
| Portraits | 136x114 | 136x114, 84 frames |
| Close-ups | 270x144 and 161x306, 12 spare cells every side | The same |
| Map | 18x17 | 18x17, 13 frames |
| Loops | idle, gag, talk, tip, tipend, laugh, opencoat, shutcoat, openidle, opentalk, sale, nosale, bye, map_*, close_talk, close_pal, close_poke | All of these, plus `far`, `owe`, `late`, `close_late` |
| Way in | Straight to the portrait over the darkened map | **New:** the street, the zoom, the wall |
| `far_`, `faroff_`, `near_` | None | 270x144 and 161x306 |
| `wee` | None | 54x68, 7 frames, soles on row 64 |

`npc.js` reads `S.wait` (idle and gag together) and `id`: `tygar-visit.js` sets both, as `npc.js` does for the other two.

## The close-up
- `W.places`: 0 the loan, 1 what you hand over (stitched, no tag), 2 what he hands you. 28x28 windows, a 24 icon sits 2 in. `W.price` is the number on tags 0 and 2, as the Scalper's.
- Patches: `chosen0` to `chosen2`, `gone0`, `gone2` (the tag struck out), `iou` (the slip, its corner at `W.iou`, the number about 14 right and 16 down), `talk`, `oh`, `shut`, `grin`, `frown`, `rem_*` for the seagull. Upright also `eye_left`, `eye_right`, `eye_blink`, `eye_dead`.
- `loan`: 24x24, the coins for window 0.
- `W.box`, `W.btn` are the same as Spanna's and Dodgy's. `W.pal` is where to tap the seagull.

## Moods
`sale` (he bites a coin to test it, then laughs), `nosale`, `owe` (two fingers at his eyes: he is watching you), `late` (his eyes go black), `laugh` (at a page that starts Haha).

## Checked
- Both scenes played in the real game (v1.285, headless Chromium) at 844x411 and 411x844, first shot to last, no page errors. `npc.js` is the same file on main at v1.300.3.
- Every portrait, map and `wee` frame: outline closed, nothing on the canvas edge (`audit.py`). The dithered shadow under `wee` is meant, and the eyes in the dark have no outline.
- The clips are the game's own canvas, frame by frame. The box text in them is redrawn by the recorder in the same font and places, so its edges differ a hair from the phone.
- Not checked: a real phone, Reduce motion (the streets are skipped there), sounds (he has none), frame rate, and the rain's cost on the phone.
- Weakest: the cut at the end of the first scene's zoom. The small figure is blown up 3.4 times, so it is coarse for about a quarter of a second. The second scene hides the same cut in the dark.

## Open rules, for Dee (nothing here is decided)
Answered on 1 Jan: if you can not pay, he takes all your coins, puts you into debt, and takes the item.
1. How far into debt: what you still owed him, or more? Is there a floor?
2. In debt, can you still shop, or does everything you earn go to him first?
3. What if the item is already sold, fused or used up? Does he take another, or only coins?
4. If you borrowed coins and took no item, does he take an item anyway, and which?
5. How many coins does he lend, what do you pay back, and how fast does it grow? (The preview shows 10 and 15.)
6. The swap: what does it cost, and who picks the item you hand over?
7. "Must be encountered": met in this run, or ever, as in the Almanac?
8. If you can pay, is it taken by itself, or do you have to find him?
9. Does he come straight after the boss, or at the next stop? Can he lend to you again after this?

Rating: a loan with interest is not simulated gambling, and the coin flip decides nothing. Keep it that way (`docs/characters-plan.md`, "Rating").
