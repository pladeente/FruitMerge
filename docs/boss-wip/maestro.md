# The Maestro (rule `beat`), handover for the release window

Built 23 Dec on `claude/ecstatic-wozniak-ilcenk` from main v1.195. Not released: no version, `LOG`, `CACHE` or `CLAUDE.md` change.

## The rule (for `BOSSES.md`)

First depth 3, target ×0.85. He judges the tap, not the merge (the user, 23 Dec).

| | Phase 1 | Phase 2 (half the target) |
|---|---|---|
| Tempo | 102 | 136, from the next bar line |
| A tap counts as on the beat within | 0.12 s | 0.10 s |
| Rests | none | every 4th bar, about 1.8 s |

- On the beat: the fruit falls at once, full score.
- Off the beat: the fruit waits for the next beat (a rest included) and its merges score half.
- Tapped in a rest: it waits until the rest ends and its merges score 0.
- Every merge until the next drop counts with that drop. An earlier drop on the beat still scores in full during a rest.
- Count-in: 4 beats, about 4 s from the start of the jar. Drops in it fall freely and score in full.
- The gap between drops is 0.25 s on his jar (0.55 s elsewhere), so every beat of phase 2 can be used.
- A second tap while a fruit waits does nothing. The Clockwork Jar's timer and The Clock's stop while it waits. A fruit The Clock lets go of counts as off the beat.
- 0.03 s is taken off each tap for the lag between screen and finger (`BEL`).
- The badge shows the beat (1 to 4, ! in a rest), unless another boss has a countdown there. The tag line shows the tempo, then the verdict.
- The clock stops with the game (pause, Pick Your Own). Loading a saved jar starts the count-in again.

## Where

- `boss-maestro.js` (new; in `index.html`, `fxlab.html`, `sw.js` `CORE`): the kit `NBK`, sprites `MAE`, the beat clock `MAEM`, arena and scene `FXS.B_beat`, sounds `betick`, `bewait`, `bescr`, `beend` and `HAP`, `OVY.beat`, `NBM`, map `MPF.beat`.
- `NBK` and `NBM` are shared with The Weaver, The Grandmaster, The Portrait and The Sky Whale. Both are guarded (the first file loaded brings them), so two boss files can each hold a copy. At release, one shared file would be tidier.
- `engine.js`: `BEW`, `BEL`, `beTap`, `beTick`, `beNr` (beside `bossTick`), `B_beat` in `fxLv`, a 4th argument to `up` (`au`: The Clock's drop), the merge check before `gain(p)`, `peek().be`.
- `rogue.js` `BOSS.beat`; `icons.js` `PXD.beat`; `core.js` `BSKYB.beat` .97; `app.js` badge text; `fxlab.html` card `bbeat` (its `META` says 1.197: set the real version).

## Changed from the Duet art

The baton fist, the angry eyes and the neck redrawn; a thumbs up for a tap on the beat in place of the pointing hand; a new ballroom wide enough for the zoomed out strips (windows, drapes, sconces, moonlight); the ghost dancers moved out from behind the gloves. On The Orchard Queen's jar the ballroom is left out so her orchard and face show.

## Music, later

The beat runs silently with a soft tick. `MAEM` already holds the player for the user's songs: load them with `MAEM.load` and pass an audio context to `MAEM.tick` in `beTick`. Turn `betick` down or off then.

## Measured

- Run bot, 60 seeded runs each, the same boss at every depth from 3 to 7, tools on. Share of boss jars cleared (95% margin): The Maestro 90.7% (±3.9) with 90% of taps on the beat, 92.2% (±3.5) with 75%, 86.2% (±4.7) with 50%. The Storm 97.3%, The Clock 91.6%, The Twins 88.5%, The Tide 88.1%. The margins overlap, so this places him among them and no finer. The bot waits for the beat with no trouble; a person may not.
- Real time at 412x839: a frame draws in 0.8 ms (median), 6.9 ms at worst, steady 60 fps (The Taxman 2.0 and 6.9, The Vise 0.8 and 3.5). Stepping the page by hand without yielding shows stalls of 300 to 500 ms: that is queued drawing being flushed, not the scene.
- Checked: 23 logic checks (on, off, rest, count-in, last drop, The Clock, keyboard), all 19 jars, both phases, real touches, pause, five charms, 412x839 and 360x740, Orchard Queen pairs (The Clock, The Storm, The Miser), map, Almanac, game over, reduced motion, preview card. No page errors.

## Release window

`LOG`, version, `CACHE`, `BOSSES.md`, `ARCH.md` file table, script list in `CLAUDE.md`, tick the list.

## To judge

- The timing windows and the 0.03 s lag have never been tried by hand on a phone.
- On a 360 px wide phone the top of his horn is behind the score bar. His face is clear.
- Beside The Orchard Queen he covers part of her face.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 0, 0, 0, 2, 8, 12, 19 (mean 6.0). The old bosses' mean is 12.3.
- 50% of taps: 1, 0, 0, 3, 10, 16, 22 (mean 7.6).
- First depth now 3, suggested 2. Details: `BALANCE.md` "Boss placement".
