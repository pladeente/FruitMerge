# Jar picker: Jester jar style samples (22 Dec 2026)
**Chosen style (Dee, 22 Dec 2026): 32x32.** Dee will make the other jars himself in this style.
Two takes for Dee to choose a style from. Same 28-frame loop (~3.4 s), hand-drawn grids in src/ (run j64.py / j32.py, common.py writes the GIFs).
Loop: 8 bells under the harlequin valance light one per drop (every 8th), the next fruit is a "?" mystery ball (Next box hidden), on the 8th the cap jingles, the cushion flashes gold and teal, a Wildcard pops in with a rainbow ring and shuffles Cherry > Grape > Lemon > Lime > Cherry (any family) with confetti, then it puffs back to "?".
Palette: the game's jar palette (JSP red/gold/purple/teal, k outline). The Cherry is the game's own 12px sprite; the other fruit are drawn for this.
Files: jester-64.gif, jester-32.gif (native, transparent), jester-64-x8.gif, jester-32-x16.gif (512px on the picker card colour), jester-compare.gif (both at 256px side by side).
Nothing in the repo changed.

## All 19 jars at 32x32 (22 Dec 2026)
32/<jar>.gif (native, transparent) and 32/<jar>-x16.gif (512px on the card colour) for: classic, kit, bare (Crate), see, clock, giant, moon, hour, green, kennel, quarry, jester, relay, market, graft, terra (Terrarium), hard, rand, blend. all-19-jars.gif is the contact sheet in picker order. Source: src/jars32.py (16-frame loops at 120 ms; Jester keeps its 28-frame loop). Identical frames back to back get merged in the GIF, so playback is the same.
