# The mascot: red-tailed black cockatoo

Dee's pick, 23 Dec 2026, to replace the fruit fly. Art only, nothing is wired in. He is the Cockatoo pet's front view in black with a little red tail behind one hip; his side view (standing, biting, flying) is his own drawing, from side-on photos. The pet itself is not changed.

| File | What it is |
|---|---|
| `cocky.js` | The 25 sprites in the `FXD` format, the palette `FXBP.rk` and the frame times `RKA` |
| `red-tailed-cockatoo-sheet.png` | Every frame, named |
| `mascot-talking.gif`, `mascot-moves.gif` | On a real jar at real size (1080 px wide phone), and enlarged |
| `mascot-hover.gif`, `mascot-backflip.gif`, `mascot-hop.gif` | The three moves added 24 Dec, on the jar and enlarged |
| `side-before-now.png` | The side view before and after Dee's fix |

## Wiring

1. Paste `cocky.js` in after `fx.js` (or add it as a file: `index.html`, and `CORE` in `sw.js`). It only adds keys that start `rk`. Checked against v1.197 and v1.200.1: no sprite key or global clashes.
2. Draw him as a pet is drawn: `fxS(c,'rkFS',x,y,g.P)`, with x the middle and y the feet. Use `g.P`, so his pixels match the fruit. Side sprites face left: `{fl:true}` turns them right.
3. **Talking:** play `RKA.talk` while the text types, then hold `rkFS`. **Blink:** `rkFB` for .15 s every 2 to 5 s. **Headbang:** `rkFU` and `rkFG` at 6 a second for 1.4 s.
4. **Flying:** `rkF0` and `rkF1` at 10 a second with `{ay:.73}`. **Bite:** `rkSD`, one cell up and down at 8 a second. **Landing:** `rkSU` for .8 s, then `rkFS`. `FXS.ckt` already does all of this, so a copy with the `ck` keys swapped for `rk` works as it is.
5. **Hover (on the spot, facing the player):** `RKA.hover`, `rkH0` to `rkH3`, with `{ay:.64}`. Move him by `dy` cells each frame, so he lifts as the wings push down.
6. **Backflip:** `RKA.flip` once, `rkX0` to `rkX6` with `{ay:.645}`, from `rkF1` and back to `rkF0`. `dy` is his rise in cells. Every tumbling pose is drawn, so never use `r` to turn him.
7. **Hop:** `RKA.hop`. Each frame is drawn at his spot plus `dx`, `dy` cells. After each loop move his spot by `step` (13 cells left). Going right, use `{fl:true}` and turn `dx` and `step` around. Rest on `rkSU` between a few hops. His feet stay planted while they are on the ground.
8. On a dark panel give him a one-cell pale edge (`#b9a6e6`), or the black gets lost. The talking GIF shows it.

## Checked

Every frame: outline closed, no stray pixels, seen enlarged and at real size. Baked by the game's own `fxI` (v1.197), every cell matches. The moves GIF is the pet's own scene code playing his sprites. The hover, flip and hop are played by `RKA` through `fxS`. Not checked: a real phone, and him on a tip card, since that doesn't exist yet.

**Known:** the front view (sit, talk, headbang, hover) has the pet's pointed crest and the side view (fly, flip, hop, bite) has the rounder one, so the crest changes shape when he turns. Dee hasn't been asked for a new front view yet.

Left for later (Dee): winking, the top hat, and his lines.
