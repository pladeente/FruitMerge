# Boss run maps (art only, not wired in)

New boss maps drawn after the v1.188 map set. Each file wraps itself so it drops into `mapset.js` as `MPF.<id>`, with the tools in `mapkit.js`. Dee says go before anything goes in.

## The Mooleywonk: `art/maps/moo-map.js`

- **What it is:** the Hawkesbury at dusk. Sandstone ridges with gums, a mangrove mudflat with oyster-lease posts and a beached dinghy, and at the bottom the murky brown-olive river with a drowned gum and ribbon weed. The path ends on the bank at the water's edge.
- **Played as an urban legend, like the jar:** on the walk he is only a faint shape gliding under the river (his jar silhouette, clipped to the water, on a 36 s round: in from the right, a turn under the drowned gum, out again lower down, unseen the rest of the time) or two eyes in the mangrove shade (14 s cycle).
- **At the boss stop:** the shape dissolves in a dither (0.8 s), the water beside the bank goes dark, two eyes open in it, and his kelp head rises out of the river in shadow, face on, at the jar's true size. The waterline across him is ragged with a ripple ring, never a straight cut. His hair drifts (12 frames at 6 fps), the eyes are drawn live and turn to the player, and he blinks on a 4 s cycle.
- **Start jar gag:** `MAPS.moo.go={dur:1.35}` and `pl:plMoo`. A lock of his hair lashes out of the water, winds round the player, tugs and drags it into the river, then a ripple ring and a bubble. The game passes `st.go` and starts the jar `go.dur` after the press, the same as the Auditor.
- **Drawn by his own sprite core:** the head, the silhouette and the lock come from `MWK` (art/bosses/mooleywonk.js). That file must load before the map runs. Without MWK the map still draws, with no Mooleywonk.
- **Form:** the file wraps itself so it drops into mapset.js as `MPF.moo` (it registers `MPF.moo` when `MPF` exists, otherwise runs straight away, as in the preview). Boss id `moo`, as in the jar notes (`ARENA.B_moo`). The game also needs the `BOSS.moo` entry and depth band from the Mooleywonk wiring before this map is reachable.
- **Frame time (headless, warm):** 0.13 ms. The first frame of his rise costs about 2 ms while his frames are cached.
- **Checked:** contact sheets of the walk, the rise and the Start gag at 4x to 5x, and the live preview page with no errors. Not checked on a phone or in the game.

Pictures: `moo-map.png` (the whole map on the walk, the rise and the Start gag) and `moo-stop.gif` (the boss stop and the gag).
