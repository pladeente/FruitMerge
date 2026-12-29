# Batch 2 of the ideas (29 Dec 2026, the user: "build all ten")

Delete this file when batch 2 is on main. The user's answers of 29 Dec: a magnetic Bridge pulls in the match of any fruit touching it (yes). Coiled, Bridge and Static are new fruit variants and count everywhere, **old awards included** (two players only, progress does not matter).

Order: 1 Coiled (Corkscrew Willow, Pogo Stick, Jack-in-the-Box), 2 Bridge and Static (Silver Birch, Polarity, Power Line), 3 Tether, 4 Northern Lights, Wrecking Ball, Lava Lamp. Each group: rules, scene, icon, jar check both ways up, wiki lines, commit. Then the bot, `BALANCE.md`, the release.

| id | Item | Row | From | Rule |
|---|---|---|---|---|
| `cwill` | Corkscrew Willow | Orchard, Uncommon 6 | | 1 in 10 fruit is Coiled (`coil`). On the next drop after it lands it springs to the line once, merges on the way, never over the line in the air, counts as the top of the pile for a Chameleon |
| `pogo` | Pogo Stick | Orchard fusion | cwill + rubber | 1 in 8 Coiled, springs on every drop until it merges, +x0.25 on that merge a spring, up to x3 |
| `jackbox` | Jack-in-the-Box | Orchard fusion | cwill + krose | 1 in 8 Coiled, a Chameleon in the air, hangs 2 s at the top, pays by the top of its jump |
| `sbirch` | Silver Birch | Orchard, Uncommon 6 | | 1 in 12 a Bridge (`bridge`). Two matching fruit touching it merge through it, 3 times, then plain. Touching a Magnet it is a Magnet too (pulls in the match of a fruit that touches it), touching Static it is Static |
| `polar` | Polarity | tool, 5 charge | | Magnets turn Static (`static`) and back. None of either in the jar: the held fruit becomes Static. Static pushes other sizes away, never its own |
| `power` | Power Line | Orchard fusion | sbirch + lode | 1 in 10 a Bridge, each a Magnet, touching Bridges work as one |
| `tether` | Tether | tool, 5 charge | | Tap two fruit. The string shortens every drop. One merges: the string moves to the new fruit. Both the same size: pulled in until they merge |
| `aurora` | Northern Lights | Orchard fusion | krose + dfield | 1 in 10 a Chameleon that floats to the top and pays by its own height |
| `wreck` | Wrecking Ball | Orchard fusion | sink + rubber | Every 7th fruit: Heavy, bounces 4 times, merges it causes before it stops x2 |
| `lava` | Lava Lamp | Orchard fusion | wisp + dfield | 1 in 10 a blob: sinks through the pile, floats back up, round again for 6 drops, merges with its size on the way |

Scenes (the user's go): Polarity red and blue sparks off each flipped fruit. Silver Birch silver sparks along the Bridge, its shine a step duller each use. Corkscrew Willow a spring under the fruit, wood curls fall. Tether a real string that sags, tightens, snaps. Rim pieces: Pogo Stick hops, Jack-in-the-Box lid flies open, Power Line a power pole that sparks, Wrecking Ball a crane swings its chain, Lava Lamp a glowing lamp. Northern Lights: small green, yellow and red lights rise from its merge.

## Where a variant lives
`engine.js`: `VSP` (sources), `VSPS` (the set: awards, Mutagen, Chimera), `SPC` colour, `vTick`, `trigger` (on landing), `vDrop` (once a drop), `ovl` (over the line), `chMood`, the merge push (`sps`), `bPop` and `nxS` for doubles. `draw.js`: `VLOOK` and the look from line 214. `fx.js`: `VORD` (line 8689). `rogue.js`: `CH`, `TL`, awards `vd.<variant>`. `rogue-ui.js`: `ANIM`, `BBF`. A tool: `TL`, `use()` and `okTg` in `engine.js`.

## Done so far
- 29 Dec: all ten rules are in `engine.js` (helpers above `vFx`: `coGo`, `coTk`, `brTk`, `brGo`, `thTk`, `vNew`, `flo`) and `rogue.js`, tested by hand up and sideways. Events for the scenes: `vcoil` `vtop` `vbridge` `polar` `tether` `tsnap` `lavup` `wreck`; state `vnew` (`S` = the strings, `A` = the first fruit tapped). Test sideways with a density of 2: at 1 the line is off the screen
