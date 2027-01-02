# Balance findings (run bot)

Measured with `tools/bot` (how it plays: `DESIGN.md` "Whole-run bot"). Keep the numbers here so nothing is measured twice: re-run an item only when it or a mechanic it uses changes, and note the version beside its row. The earlier pass (v1.173.1, 56 setups of 30 runs, the cuts to Bird of Prey, Birdseed, Rottnest, Ringtail, Bell Miner, Magpie and the Piggy Bank stack, the Ghost Bat raised) is in `DESIGN.md` "Balance pass".

The rule to check (the user, 15 Dec): the higher the rarity, the stronger the item: Common < Uncommon < Rare < Fusion I < Legendary, and Fusion II stronger than Fusion I without breaking the game.

## The new tools (v1.307, 2 Jan)

Whole runs, average bot, same 12 seeds, one tool held from the start (`bot/sT.json`), depth reached. No tool 5.39, Ripen 5.21 (24 runs). Snow Globe 5.61, Kitchen Scales 5.47, Claw Machine 5.28, Burning Glass 5.25, Freeze Frame 5.25, Skewer 5.22, U-Bend 5.22, Time Capsule 5.14, Bowling Ball 5.08, Trapdoor 4.83. 0 to 2 wins each, so 12 runs only show that none is broken or far too strong. The bot plays them plainly (`NEWT` in `rbot.js`): it does not build a line for the Skewer, and a strike pays only with other tools held. Judge them in play. Two jars that stood still came out of this sweep (Freeze Frame with no free spot found), fixed before release.

**The user (2 Jan): these ten tools might be a little overpowered.** Nothing is changed for it yet. The bot does not show it (every tool within 0.6 depth of none, on 12 runs), but it plays them plainly and a person aims far better, so its numbers can not settle it. When balance comes back, look at these first: charge (8 to 10 now), Skewer's 5 fruit, Burning Glass's two sizes, Time Capsule's two sizes, Freeze Frame's 3 fruit, and a strike that fills every other tool. Measure with a build and other tools held, not alone.

## Lou and Big Bev (1 Jan 2027, v1.304)

64 seeds each, Ripeness 1, the same seeds with and without one visit at depth 3 (58 runs got that far). Base: depth 6.08, 13 wins of 58. The bot always makes its good pulls: on a phone the third is hard.

| Visit | Depth against base | Wins of 58 |
|---|---|---|
| Lou, 1 good pull | +0.54 (±0.18) | 17 |
| Lou, 2 good | +1.10 (±0.18) | 34 |
| Lou, 3 good, no Cursed | +1.10 (±0.21) | 32 |
| Lou, 3 good, Cursed only | +1.19 (±0.20) | 34 |
| A random Uncommon instead | -0.26 (±0.20) | 12 |
| Bev, 3 / 6 / 10 levels for free | +0.14 / +0.32 / +0.49 (±0.17) | 17 / 18 / 14 (of 57) |
| Bev eats the rarest Orchard item | +0.13 (±0.17) | 14 |

- **Bev is not too strong.** Free levels are the most she could be worth, the real trade is inside the noise.
- **Lou is strong from two good pulls up, and the third adds nothing.** Choosing is the strength, not rarity: the bot took Glass Blade in 54 of 58 with two, Limbo in 45 with three (both ×3 Mult), Iron Pact every time from the Cursed ones. She is met about once in 9 full runs.
- **The user, 1 Jan: fine as she is, because she is so rarely met** (about 1.5% a depth). Do not nerf her from these numbers.
- On 32 of the seeds: Lou with three good pulls but no Glass Blade or Limbo +0.68 (±0.21), 10 wins against 7, so about half of her strength is those two. Bev with all 10 levels on one fruit +0.60 (±0.20) against +0.41 shared out.

## Earlier measurements (in `DESIGN.md`, oldest first)

Different bots and older item rules, so only the last one compares with the sweep below. The rest record what was decided and why.

| Date | Version | What | Bot | `DESIGN.md` section |
|---|---|---|---|---|
| 13 Nov | v1.23 | Seeds | jar bot | "Seeds measurement" |
| 13 Nov | v1.26 | Small fruit | jar bot | "Small fruit measurement" |
| 14 Nov | v1.31.1 | Upgrades | jar bot | "Upgrades measurement" |
| 16 Nov | v1.34 | Stage 2 items | jar bot | "Stage 2 measurement" |
| 17 Nov | v1.39 | Tools | tool bot | "Tool bot and v1.39 fixes", "Measurement (bot, 17 Nov)" |
| 18 Nov | v1.47.1 | Pool expansion | jar bot | "Bot pass for the pool expansion" |
| 24 Nov | v1.74.1 | Charms | jar bot | "Bot measurement (v1.74.1)" |
| 30 Nov | v1.129 | Fusion bends | first run bot | "Run bot measurement (v1.129)" |
| 1 Dec | v1.133 to v1.136 | Orchard items | run bot | "Run bot over the v1.133 to v1.136 Orchard items" |
| 2 Dec | v1.131 | Batch 3 and 4 | run bot | "Run bot over v1.131" |
| 15 Dec | v1.173.1 | 56 setups, 30 runs, outliers cut | whole-run bot | "Balance pass" (**comparable** with the sweep below, but 30 runs against 20) |
| (always) | | Goals and general method | | "Balance goals", "Balance measurement (bot)" |

## Real runs (database export, 22 Dec: 186 runs by two players, v1.39 to v1.186.3)

Quits (8) left out. "Since v1.80" because the rules before it were very different. Small numbers: read them as a direction, not a measurement.

- **Ripeness 1 since v1.80:** 66 runs, 11 wins (17%), half of all runs end by depth 3. Before v1.80 all runs together won 29%.
- **Ripeness 1 since v1.150:** 30 runs, 4 wins (13%). 3 of the 4 are the Jester Jar (3 of 6). Every other jar: 1 win in 24.
- **Where they die (Ripeness 1, since v1.80, no Jester):** of the runs that reach a depth, this many clear it: depth 1 93%, 2 67%, 3 65%, 4 64%, 5 75%, 6 75%, 7 100%, 8 88%. Depths 2 to 4 are the wall. A run that gets past depth 6 nearly always wins.
- **How close:** the median lost jar had 81% of its target, 19 of 66 had 90% or more. Targets 10% lower would have cleared 15 of the 66 lost jars, 20% lower 28.
- **Coins:** 5 left at death (median), so the money is spent, not hoarded. A run dies at depth 2 with 2 charms, at depth 3 with 3, at depths 4 and 5 with 4 or 5. Winners end with 5 or 6.
- **How runs end:** 170 out of drops, 8 over the line. Difficulty is the score target, not the pile.
- **Ripeness 6 to 8:** 46 runs, 3 wins, 30% die on depth 1.

## Ripeness, starting jars and coins (22 Dec, v1.189, pets and tools on)

`tools/bot/sJS.json`, no errors. Depth = depths cleared, 8 is a win.

| Setup | Runs | Mean depth | ± | Wins % | Past 1 % | Past 2 % | Past 4 % | Past 6 % |
|---|---|---|---|---|---|---|---|---|
| R1 | 50 | 4.87 | 0.28 | 6 | 96 | 88 | 74 | 32 |
| R2 | 50 | 4.39 | 0.26 | 6 | 100 | 90 | 62 | 22 |
| R3 | 50 | 3.91 | 0.31 | 6 | 94 | 72 | 56 | 20 |
| R4 | 50 | 2.85 | 0.32 | 2 | 78 | 60 | 34 | 10 |
| R5 | 50 | 1.99 | 0.22 | 0 | 74 | 50 | 14 | 0 |
| R6 | 50 | 2.41 | 0.25 | 0 | 74 | 56 | 22 | 4 |
| R7 | 50 | 1.97 | 0.23 | 0 | 74 | 44 | 12 | 2 |
| R8 | 50 | 1.84 | 0.20 | 0 | 76 | 46 | 10 | 0 |
| Jar: kit | 50 | 4.55 | 0.23 | 2 | 100 | 92 | 72 | 24 |
| Jar: bare | 50 | 3.26 | 0.26 | 0 | 96 | 82 | 28 | 14 |
| Jar: see | 50 | 5.30 | 0.25 | 8 | 98 | 96 | 78 | 40 |
| Jar: clock | 50 | 7.02 | 0.25 | 52 | 100 | 94 | 92 | 84 |
| Jar: giant | 50 | 4.16 | 0.26 | 4 | 98 | 88 | 54 | 22 |
| Jar: moon | 50 | 4.63 | 0.26 | 8 | 98 | 96 | 60 | 24 |
| Jar: hour | 50 | 4.25 | 0.22 | 0 | 98 | 96 | 54 | 14 |
| Jar: green | 50 | 4.24 | 0.24 | 4 | 98 | 88 | 60 | 16 |
| Jar: kennel | 50 | 4.68 | 0.24 | 6 | 100 | 94 | 68 | 18 |
| Jar: quarry | 50 | 4.17 | 0.27 | 4 | 96 | 90 | 58 | 22 |
| Jar: jester | 50 | 5.00 | 0.29 | 10 | 98 | 90 | 76 | 38 |
| Jar: relay | 50 | 5.11 | 0.30 | 10 | 96 | 92 | 74 | 38 |
| Jar: market | 50 | 4.56 | 0.24 | 2 | 100 | 94 | 66 | 20 |
| Jar: graft | 50 | 5.42 | 0.25 | 14 | 100 | 100 | 76 | 44 |
| Jar: hard | 50 | 1.47 | 0.10 | 0 | 98 | 26 | 2 | 0 |
| Jar: rand | 50 | 5.23 | 0.28 | 8 | 98 | 94 | 72 | 38 |
| Jar: terra | 50 | 3.23 | 0.29 | 0 | 82 | 74 | 42 | 6 |
| Jar: blend | 50 | 4.88 | 0.30 | 12 | 98 | 90 | 70 | 32 |

- The big step is Ripeness 3 to 5 (3 fewer drops, then shop prices up 1). 5 to 8 can not be told apart at 50 runs.
- Hardcore, Terrarium and Crate are the hardest jars. The Clockwork Jar's wins are probably the bot dropping faster than a person can: do not balance on it.

What moves Ripeness 1 on the Classic Jar (raw runs in `res-2026-12-22-coins.json`, `PRE`, nothing changed in the game; all batches pooled, the first batch alone flattered the coins):

| Setup | Runs | Mean depth | ± | Wins % | Past 1 % | Past 2 % | Past 4 % | Past 6 % |
|---|---|---|---|---|---|---|---|---|
| As it is | 250 | 4.59 | 0.12 | 4 | 97 | 91 | 67 | 27 |
| Every jar pays 1 more (4, 5, 7) | 100 | 5.03 | 0.19 | 7 | 99 | 93 | 79 | 35 |
| Every jar pays 2 more (5, 6, 8) | 240 | 5.26 | 0.13 | 14 | 99 | 94 | 76 | 38 |
| 2 more, and targets about 12 to 15% lower on depths 2 to 4 | 100 | 5.50 | 0.17 | 11 | 99 | 96 | 82 | 46 |
| Start with 8 coins | 100 | 5.07 | 0.17 | 4 | 100 | 94 | 81 | 32 |
| Targets 10% lower | 100 | 4.89 | 0.19 | 5 | 98 | 93 | 70 | 32 |
| Targets 20% lower | 100 | 5.53 | 0.18 | 9 | 99 | 95 | 84 | 47 |

2 more coins a jar: +0.7 depth (± 0.18) and wins from 4% to 14%. Easier targets on depths 2 to 4 on top: not proven (+0.2 ± 0.2).

**The Ripeness ladder, both with 2 more coins a jar** (40 runs a row; strong = starts with `hunter` and `gfin`; old = today's ladder, new = the research's, level 4 left out because the bot never sells):

| Ripeness | Runs | Mean depth | ± | Wins % | Past 1 % | Past 2 % | Past 4 % | Past 6 % |
|---|---|---|---|---|---|---|---|---|
| 1, old | 40 | 4.68 | 0.33 | 10 | 98 | 90 | 60 | 30 |
| 1 strong, old | 40 | 7.77 | 0.12 | 90 | 100 | 100 | 100 | 95 |
| 2, old | 40 | 5.16 | 0.33 | 18 | 98 | 92 | 70 | 38 |
| 2 strong, old | 40 | 7.37 | 0.27 | 80 | 100 | 98 | 90 | 88 |
| 3, old | 40 | 4.63 | 0.30 | 2 | 100 | 90 | 70 | 20 |
| 3, new | 40 | 4.41 | 0.32 | 10 | 95 | 90 | 58 | 20 |
| 3 strong, old | 40 | 7.02 | 0.32 | 72 | 98 | 95 | 88 | 82 |
| 3 strong, new | 40 | 7.30 | 0.27 | 78 | 100 | 100 | 88 | 88 |
| 4, old | 40 | 2.66 | 0.33 | 0 | 72 | 60 | 40 | 5 |
| 4 strong, old | 40 | 7.22 | 0.27 | 75 | 100 | 98 | 90 | 85 |
| 5, old | 40 | 2.49 | 0.33 | 0 | 70 | 55 | 30 | 5 |
| 5, new | 40 | 3.73 | 0.30 | 2 | 90 | 82 | 48 | 10 |
| 5 strong, old | 40 | 7.33 | 0.18 | 68 | 100 | 100 | 98 | 88 |
| 5 strong, new | 40 | 7.05 | 0.28 | 65 | 100 | 98 | 90 | 82 |
| 6, old | 40 | 3.23 | 0.34 | 0 | 85 | 68 | 38 | 15 |
| 6, new | 40 | 3.80 | 0.28 | 0 | 95 | 88 | 50 | 18 |
| 6 strong, old | 40 | 6.76 | 0.34 | 62 | 98 | 92 | 88 | 75 |
| 6 strong, new | 40 | 7.23 | 0.21 | 68 | 100 | 100 | 95 | 80 |
| 7, old | 40 | 2.23 | 0.26 | 0 | 80 | 55 | 18 | 0 |
| 7, new | 40 | 3.33 | 0.22 | 0 | 95 | 85 | 40 | 0 |
| 7 strong, old | 40 | 7.52 | 0.13 | 65 | 100 | 100 | 100 | 92 |
| 7 strong, new | 40 | 6.67 | 0.27 | 50 | 100 | 100 | 85 | 70 |
| 8, old | 40 | 2.11 | 0.32 | 0 | 70 | 42 | 20 | 5 |
| 8, new | 40 | 3.52 | 0.21 | 0 | 95 | 90 | 40 | 0 |
| 8 strong, old | 40 | 6.54 | 0.27 | 32 | 100 | 100 | 88 | 62 |
| 8 strong, new | 40 | 7.09 | 0.24 | 40 | 100 | 98 | 90 | 88 |

- The new ladder is fairer early: at 5, 7 and 8 only 5 to 10% fail to clear depth 1, against 20 to 30%.
- Strong builds: no clear difference at 40 runs.
- **The bot only gets a fusion by luck** (it takes a ready one from a crate, never plans one): 24% of its Ripeness 1 runs that reach depth 5 hold one, 65% of the real ones. Trust it on depths 1 to 4; for the late game use the strong start and the real runs.

**Applied in v1.190 (the user's go, 22 Dec, on main):** 2 more coins a jar and the new ladder, with charms that can't be sold at Ripeness 4 (the bot never sells, so it can't measure that one). Depth targets themselves (`RSC`) left alone.

**Boom items, old against new** (v1.190, 60 runs a row, about 0.2 either way, Booms aimed at the biggest cluster, `res-2026-12-22-boom.json`):

| Starts with | Old depth | Old wins % | New depth | New wins % |
|---|---|---|---|---|
| Nothing | 4.57 | 0 | 4.99 | 8 |
| Fireworks | 3.47 | 0 | 5.04 | 5 |
| Fireworks + Chain Blast | 3.34 | 2 | 4.44 | 2 |
| Fireworks + Bloom Bomb | 2.52 | 0 | 3.99 | 3 |
| Fireworks + Short Fuse | 3.53 | 2 | 4.69 | 0 |
| Gunpowder Tree | 3.05 | 2 | 2.46 | 2 |
| Volcano | 5.97 | 18 | 6.98 | 55 |
| Cluster Bomb + Fireworks | 3.91 | 0 | 4.89 | 2 |
| Big Bang + Fireworks | 3.53 | 2 | 5.07 | 10 |
| Powder Keg | 6.53 | 53 | 6.97 | 63 |

The rework took Booms from about a depth worse than an empty start to level with it. Volcano (18% to 55% wins) is now near Powder Keg. Gunpowder Tree still cost about 2 depths, because its Booms destroyed fruit without counting as merges. With them counting (added the same day, 100 runs): 5.05 depths, 9% wins, depth 1 losses 25% to 1%.

**Partner items, fixed bot** (v1.190, Ripeness 1, tools on, 100 runs a row, `res-2026-12-22-partners-fixed.json`; replaces the weak list's rows for these):

| Starts with | Mean depth | Partner alone | Wins % |
|---|---|---|---|
| Nothing | 4.61 | | 9 |
| Séance + Haunted Orchard | 4.46 | 5.19 | 0 |
| Kintsugi + Glasshouse Graft | 4.67 | 4.77 | 3 |
| Triple Yolk + Twin Stem | 4.96 | 4.85 | 2 |
| Mimic + Chameleon Plum | 5.34 | 5.79 | 8 |
| The Splice + Haunted Orchard + Glasshouse Graft | 4.40 | 4.73 | 1 |

About 0.2 either way a row. None of the five adds anything on top of its partner, and each takes a charm slot. Séance is the clearest (0.7 lower), the rest are too close to call.

**Bot fault found 22 Dec, fixed the same day (`rbot.js`):** every setup that starts with an Orchard item put it in a charm slot instead of the Orchard. The item worked, but the run had one charm slot fewer, and a start with both halves of an Orchard fusion got stuck at the first crate that offered it (depth 1, `orch2` rows). So **every Orchard item row measured before this (15 Dec sweep, 22 Dec first half, the weak list's Séance, Kintsugi, Triple Yolk, Mimic and Gunpowder Tree, and `res-2026-12-22-partners.json`) reads too low**. The overnight sweep of 22 Dec replaces them. Charm, tool, jar and Ripeness rows are not affected.

**All eight levels on v1.190** (100 runs a row, no errors, before the Boom rework; `res-2026-12-22-ladder-v1.190.json`; strong = starts with `hunter` and `gfin`):

| Ripeness | Mean depth | ± | Past depth 1 % | Past 4 % | Wins % | Strong start: wins % |
|---|---|---|---|---|---|---|
| 1 | 4.94 | 0.20 | 97 | 66 | 9 | 86 |
| 2 | 5.21 | 0.21 | 98 | 73 | 11 | 88 |
| 3 | 4.57 | 0.18 | 97 | 72 | 4 | 71 |
| 4 | 4.51 | 0.17 | 100 | 70 | 1 | 75 |
| 5 | 4.13 | 0.18 | 97 | 56 | 2 | 74 |
| 6 | 3.89 | 0.17 | 98 | 54 | 0 | 56 |
| 7 | 3.28 | 0.13 | 97 | 35 | 0 | 50 |
| 8 | 3.35 | 0.15 | 96 | 36 | 0 | 29 |

The ladder now falls evenly (4.9 to 3.3 depths) and no level loses more than 4% of runs on depth 1 (it was up to 30%). Strong builds still win 29% at Ripeness 8 (32% before), so the late targets stay. Level 4 reads too easy: the bot never sells.

**The weak list again, tools and active charms on** (v1.189, Ripeness 1, no pet, 100 runs a row, `res-2026-12-22-weak-rares.json`):

| Starts with | Mean depth | ± | Wins % |
|---|---|---|---|
| Passerby | 6.62 | 0.15 | 29 |
| Golden Rain | 6.62 | 0.20 | 45 |
| Limelight | 6.13 | 0.16 | 19 |
| Supernova | 6.00 | 0.19 | 21 |
| Chameleon Plum + Mimic | 4.45 | 0.15 | 1 |
| Tiki Bar | 4.36 | 0.18 | 1 |
| Dynamo | 4.16 | 0.18 | 3 |
| Nothing | 4.14 | 0.19 | 2 |
| Gobbler | 4.10 | 0.16 | 1 |
| Phoenix | 4.05 | 0.20 | 5 |
| Hat Trick | 4.03 | 0.19 | 1 |
| Brinkmanship | 3.89 | 0.18 | 1 |
| Hall Pass | 3.85 | 0.17 | 0 |
| The Splice | 3.79 | 0.18 | 1 |
| Glasshouse Graft + Kintsugi | 3.73 | 0.15 | 0 |
| Twin Stem + Triple Yolk | 3.66 | 0.14 | 0 |
| Fireworks + Chain Blast | 3.26 | 0.12 | 0 |
| Fireworks | 3.10 | 0.14 | 0 |
| Haunted Orchard + Séance | 3.09 | 0.16 | 0 |
| Gunpowder Tree | 2.47 | 0.17 | 0 |
| Fireworks + Bloom Bomb | 2.12 | 0.15 | 0 |

- Golden Rain, Passerby, Limelight and Supernova are strong once used (19 to 45% wins): no buff.
- The bot can't judge Gobbler (it never sells), Hall Pass (never skips), Brinkmanship (doesn't stay over the line on purpose), the Boom items (it can't aim a Boom fruit, `DESIGN.md`) or The Splice alone (it needs Orchard variants).
- **Brinkmanship, v1.305 (escapes pay), old against new on the same 40 seeds (1 Jan 2027):** alone, average bot: depth 5.83 to 5.87, wins 4 to 5. With Harvest, great bot: no run changed, 5.92 and 12 wins. Only 4 of 80 runs changed at all, since the bot does not go over the line on purpose, so its strength in the hands of a player is not measured: two escapes in each jar would be +×0.5 a jar.
- Rows with two items include the partner's own effect. The partners alone are being measured before any buff.

## Item sweep, all 352 items (night of 22 to 23 Dec, v1.191 rules, fixed bot, Ripeness 1, tools and active charms used, Booms aimed)

15,784 runs, 40 to 45 an item (205 for no item), no failed runs left. `res-2026-12-23-items.json`, each run `[depth, win, error]`. About ±0.3 a row: gaps under 0.6 are not real. **No item: 4.70 depths, 6% wins.** This replaces both earlier sweeps for tier and rank.

| Tier | Items | Mean depth | Median | Mean wins % |
|---|---|---|---|---|
| Common | 90 | 4.86 | 4.83 | 5 |
| Uncommon | 136 | 4.97 | 4.98 | 7 |
| Rare | 31 | 4.94 | 4.76 | 9 |
| Legendary | 11 | 6.03 | 6.30 | 29 |
| Cursed | 6 | 5.11 | 5.21 | 10 |
| Fusion I | 66 | 5.55 | 5.55 | 16 |
| Fusion II | 11 | 6.47 | 6.54 | 40 |

**Two bot faults found and fixed on 23 Dec.** Wheel of Fortune crashed the item valuing (its 15 runs and 1 of Four-Leaf Clover were redone). Pick Your Own holds play until a fruit is picked and the bot never picked, so it read 0.00 here and on 15 Dec. Its row is 40 new runs. The rest of the night still had the fault, so any run where the bot bought Pick Your Own stalled there.

**How to read a low score.** An item that does nothing for the bot takes a slot, which alone costs up to about 0.9 (Gold Plating with no gold 3.8). Many items started without what they need (Honeycomb without a bee, Feast without a pet, Cluster Bomb without a Boom, Geode without rocks). 16 of them were measured again with it:

**Fair test: with the partner they need** (23 Dec, 40 runs a row, about 0.5 either way, `res-2026-12-23-fair.json`, bot fixed for Pick Your Own; no item reads 5.09 and 6% wins on it, 205 runs, against 4.70 overnight, so set these about 0.2 to 0.4 lower beside the overnight rows):

| Item | Mean depth | Wins % | Partner alone (overnight) |
|---|---|---|---|
| Honeycomb | 7.38 | 70 | Busy Bee 5.0 |
| Feast | 6.11 | 15 | Pet Caterpillar 5.5 |
| Cluster Bomb | 5.10 | 8 | Fireworks 4.9 |
| Citrus Blast | 4.98 | 0 | Fireworks 4.9 |
| Big Bang | 5.58 | 10 | Fireworks 4.9 |
| Alpha | 6.06 | 15 | Pet Caterpillar and Busy Bee, see last row |
| Dawn Chorus | 7.02 | 52 | Magpie 5.9 |
| Fondue | 4.73 | 5 | Mushroom Ring 4.5 |
| Crystal Cave | 5.21 | 10 | Rock Garden 3.8 |
| Geode | 4.31 | 5 | Rock Garden 3.8 |
| Gargoyle | 5.13 | 8 | Rock Garden 3.8 |
| Hallmark | 5.08 | 8 | Golden Apple Tree 5.9 |
| Gold Plating | 5.48 | 12 | Golden Apple Tree 5.9 |
| Chimera | 4.54 | 0 | Haunted Orchard 5.3 |
| The Splice | 4.56 | 5 | Haunted Orchard 5.3 |
| Fort Knox | 6.58 | 35 | Golden Apple Tree 5.9 |
| Alpha base | 5.82 | 12 | (the two pets without Alpha) |

**Noise** (95%): 0.5 depths an item, wins 6 points either way near 5%, 12 near 20%, 15 near 50%. By tier: Common 5.5% wins (0.9 either way), Uncommon 7.1% (1.0), Rare 9.1% (3.9), no item 5.9% (3.2). No item and Common are level. Uncommon beats Common by 0.12 depths, real but too small to feel. No Rare is below no item by more than the noise.

**Seeded runs** (`seeded:1` in a setup, the user's idea, 23 Dec): run i of every setup gets the same shops, crates, bosses and fruit order. No item against itself on the same 100 seeds: correlation 0.37, so the gap between two setups is 21% less noisy, worth about a third fewer runs. No item against Abacus: 0.12, so it helps little once a strong item changes the run. Best for old against new of the same item. A gap at 200 runs each: about 0.35 either way unseeded, 0.27 seeded. Abacus again, seeded: 6.86 and 51% wins against 5.04 and 8%.

**New bosses, new seeds (v1.197):** the 14 new bosses change which bosses a seed brings, so runs from before v1.197 are not comparable with later ones, even on the same seeds. For old against new, both versions need the same bosses: merge main into the branch first, then measure the old and the new item again.

**Approved by the user 23 Dec, built as v1.196, on main since v1.201, results in the section "Item buffs, old against new".** Buffs: Chimera (variants merge a size up or down too), The Splice (every variant a double), Séance (that merge goes up two sizes), Kintsugi (halves join into one gold fruit, a gold merge), Triple Yolk (pulls until none of the size are left), Hat Trick (a third nearby jumps in when two merge), Mimic (copies any size), Zen Garden (two touching rocks join into a boulder worth three), Old Henhouse (pulls in two), Citrus Blast (destroyed Citrus count as merges), Briar Patch (popped fruit count as merges), Bloom Bomb (the Boom turns into a Wildcard). Nerfs: Abacus +0.35 a seed level (was 0.5), Treasure Hunter +1 a gold fruit (was 1.5). Test each old against new with `seeded:1`.

### Every item, by tier (mean depth / wins %)

- **Common, pet:** Bell Miner 5.9/13, Rainbow Lorikeet 5.8/11, Ladybird 5.2/13.
- **Common, charm:** Juicer 5.8/9, Zest 5.6/10, Rapid Fire 5.6/9, Gold Leaf 5.5/20, Berry Picker 5.4/8, Honey Pot 5.4/4, Big Basket 5.3/16, Pollen Count 5.3/4, Small Fry 5.3/7, Rabbit's Foot 5.3/0, Wallflower 5.2/4, Floor Show 5.1/2, Rootstock 5.1/10, Scratch Card 5.0/11, Bullseye 5.0/11, Piggy Bank 5.0/2, Doggy Bag 5.0/2, Ripening 5.0/7, Gardener 5.0/2, Chain Reaction 4.9/9, Pet Treats 4.9/4, Early Bird 4.9/2, Coupon 4.9/4, Juggler 4.9/11, Pet Bowl 4.9/0, Specimen Board 4.8/4, Berry Bowl 4.8/4, Finisher 4.8/2, Demolition 4.8/7, Shrapnel 4.7/4, Tip Jar 4.7/2, Photo Finish 4.7/7, Citrus Squeeze 4.7/2, Spark Plug 4.7/2, Truffle Hunt 4.7/2, Balcony 4.7/4, Quick Hands 4.7/0, Seed Packet 4.6/0, Pay Dirt 4.6/7, Jump Start 4.6/0, Ballast 4.5/0, Pet Collar 4.5/7, Toolshed 4.5/2, Wild Card 4.5/2, Short Fuse 4.5/0, Loose Change 4.4/0, Lob 4.4/2, Golden Berry 4.4/0, Snake Eyes 4.4/2, Sweet Tooth 4.4/0, Hybrid Vigour 4.4/9, Pebble Polish 4.3/2, Ricochet 4.3/4, Tremor 4.3/0, Big Break 4.3/0, Lucky Clover 4.2/2, Compost Bin 4.2/9, Tropical Punch 4.1/4, Pip Squeak 4.1/2.
- **Common, Orchard:** Sugar Maple 5.4/9, Citrus Grove 5.4/9, Siamese Squash 5.4/13, Lemon Terrace 5.4/7, Will-o'-Wisp 5.3/13, Kaleidoscope Rose 5.2/9, Orange Blossom 5.2/7, Sunflower Row 5.2/9, Frost Pocket 5.1/9, Lodestone 5.1/9, Berry Patch 5.1/9, Fruit Fly Trap 5.0/7, Dandelion Field 5.0/7, Monoculture 5.0/7, Holly Bush 4.9/2, Sugar Glass Pear 4.9/2, Vineyard 4.8/7, Bottlebrush 4.8/4, Windfall 4.8/2, Forecast 4.8/4, Maple Tap 4.7/4, Cherry Orchard 4.7/9, Strawberry Runners 4.7/4, Morning Dew 4.6/9, Mushroom Ring 4.5/2, Wind Sock 4.5/7, Crop Rotation 4.4/7, Rock Garden 3.8/0.
- **Uncommon, charm:** Drumroll 6.7/33, Glass Blade 6.3/22, Chrysalis 6.0/18, Cross-Pollination 6.0/16, Birdbath 6.0/20, Swoop 5.9/16, Low Tide 5.8/13, Hoarder 5.7/7, Polyculture 5.7/11, Crescendo 5.7/13, Hot Streak 5.7/18, Cherry Pit 5.6/8, Pip Collector 5.6/13, Knockout 5.6/11, Encore 5.5/9, Flock 5.5/13, Vintage 5.4/13, Orchardist 5.4/9, Big Spender 5.4/16, Nursery 5.3/9, Well Fed 5.3/9, Family Tree 5.2/11, Showman 5.2/2, Heavyweight 5.2/7, Echo 5.2/7, Crumbs 5.2/7, Horseshoe 5.1/18, Fruit Salad 5.1/2, Sprout 5.1/4, Compound Interest 5.1/2, Pack Leader 5.0/7, Golden Touch 5.0/2, Overdrive 5.0/0, Fat Wallet 5.0/4, Skyline 5.0/4, Fireworks 4.9/7, Compote 4.9/4, Zest Bomb 4.9/0, Big Appetite 4.8/4, Medley 4.8/5, Harvest Moon 4.8/7, Clean Plate 4.8/7, Battery 4.8/7, Centre Stage 4.7/7, Joker Seed 4.7/2, Metronome 4.7/9, Blue Cheese 4.7/4, Double or Nothing 4.7/0, Cider Press 4.7/0, Pea Shooter 4.7/4, Bite Size 4.7/7, Crowd Pleaser 4.6/0, Truant's Note 4.6/2, Ashes 4.6/2, Alchemy 4.6/2, Domino 4.6/2, Gold Standard 4.6/4, Fertile Ground 4.5/0, Party Popper 4.5/0, Toolsmith 4.5/0, Ice Sculptor 4.5/4, Slow Cook 4.5/7, Grafter 4.5/5, Gargoyle 4.5/2, Double Take 4.5/4, Kindling 4.5/2, Savings Account 4.4/7, Momentum 4.4/4, Safety Net 4.4/4, Trick Shot 4.4/0, Lingering 4.4/2, Seed Bank 4.4/0, Recycler 4.3/4, Landslide 4.3/0, Compost 4.3/9, Chain Blast 4.2/4, Bonfire 4.2/0, Curveball 4.1/0, Geode 4.1/2, Hallmark 4.1/2, Masquerade 4.1/0, Bloom Bomb 3.9/2, Gold Plating 3.8/0, Briar Patch 3.8/2.
- **Uncommon, Orchard:** Chameleon Plum 5.9/18, Seedpod Tree 5.6/4, Gum Tree 5.6/13, Termite Mound 5.6/9, Weeding 5.5/9, Prospector 5.4/7, Treat Tree 5.4/13, Beehive 5.4/7, Grafting Vine 5.4/7, Second Helping 5.3/11, Hot Bed 5.3/12, Bumper Crop 5.3/9, Haunted Orchard 5.3/7, Monstera 5.3/9, Four Seasons 5.1/4, Money Tree 5.1/9, Sinkhole 5.1/11, Double Blossom 5.1/7, Firefly Glade 5.1/7, Volunteer Seedlings 5.1/16, Rubber Tree 5.0/7, Dandelion Clock 5.0/9, Spark Bush 5.0/7, Golden Hour 5.0/15, Valencia Grove 4.9/7, Mutagen 4.9/9, Late Harvest 4.9/7, Balloon Vine 4.8/0, Bramble Hedge 4.8/9, Hothouse 4.8/4, Twin Stem 4.8/0, Companion Planting 4.7/4, Tropical Breeze 4.7/11, Seed Rain 4.7/7, Gunpowder Tree 4.6/2, Glasshouse Graft 4.6/2, Pick Your Own 4.6/5, Scrumping 4.5/0, Seed Drill 4.3/7.
- **Uncommon, pet:** Magpie 5.9/16, Ringtail Possum 5.6/13, Pet Caterpillar 5.5/16, Quokka 5.4/11, Ghost Bat 5.3/20, Brushtail Possum 5.3/13, Currawong 5.2/11, Whipbird 5.2/7, Busy Bee 5.0/9, Flying Fox 5.0/13, Cockatoo 4.8/4, Hedgehog 4.7/0, Mole 4.3/0.
- **Rare, charm:** Limbo 6.6/33, Abacus 6.3/49, Melon Fever 6.0/27, Full House 5.7/16, Sweet Spot 5.6/11, Old Oak 5.4/13, Snowball 5.3/18, Mimic 5.3/9, Blue Ribbon 5.1/2, Triple Yolk 4.9/0, Tiki Bar 4.8/2, Brinkmanship 4.8/7, Hall Pass 4.6/0, Dynamo 4.5/2, Stage Fright 4.5/2, Kintsugi 4.5/4, Gobbler 4.5/2, Séance 4.5/4, Close Enough 4.4/2, High Wire 4.4/4, Pinball 4.3/2, Hat Trick 4.3/2.
- **Rare, Orchard:** Golden Apple Tree 5.9/22, Rich Soil 5.0/13, Pear Espalier 4.9/4, Rich Mulch 4.6/4, Gourd Vine 4.6/0, Root Cellar 4.3/4, Terraces 4.3/4, Bromeliad Bed 4.3/4.
- **Rare, pet:** Peregrine Falcon 5.3/9.
- **Legendary, charm:** Golden Rain 7.2/69, Passerby 7.1/56, Supernova 6.7/29, Stowaway 6.6/44, Cornucopia 6.5/36, Heirloom 6.3/29, Limelight 6.0/27, White Flag 5.9/20, Phoenix 5.3/7, The Splice 4.4/9, Chimera 4.3/0.
- **Cursed, charm:** Iron Pact 5.9/18, Cracked Mirror 5.6/15, Lights Out 5.4/12, Pressure Cooker 5.0/5, Heart of Stone 4.7/8, Tarot Deck 4.0/2.
- **Fusion I, pet:** Treasure Hunter 7.3/78, Bird of Prey 6.9/38, Rottnest 6.4/24, Mockingbird 6.0/24, Feeding Frenzy 6.0/20, Birdseed 5.9/22, Circus 5.8/11, Change Ringing 5.7/16, Butterfly Garden 5.7/9, Menagerie 5.7/7, Nectar 4.9/2.
- **Fusion I, charm:** Orchestra 7.2/73, Greenhouse 6.8/40, Seed Vault 6.7/33, Wildfire 6.6/29, Headliner 6.6/38, Picnic 6.6/33, Avalanche 6.6/32, Volcano 6.5/49, Sharpshooter 6.5/27, Grand Finale 6.5/38, Keepsake 6.4/44, Philosopher's Stone 6.3/27, Amphitheatre 6.3/15, Still Water 6.2/18, Snack Pack 6.2/11, Melon Mania 6.2/33, Smoothie 6.1/7, Jam 6.0/10, Marmalade 5.9/15, Dive Bomb 5.9/7, The Mint 5.6/22, Marathon 5.6/13, Four-Leaf Clover 5.6/20, Skyscraper 5.5/12, Climbing Ivy 5.5/18, Hedge Fund 5.4/10, Golden Goose 5.4/16, Full Deck 5.3/2, Cider Mill 5.3/5, Time Machine 5.2/4, Carnival 5.1/10, All In 5.0/5, Slot Machine 4.9/0, Catapult 4.9/2, Playground 4.9/0, Fort Knox 4.8/8, Gold Digger 4.8/2, Workshop 4.8/5, Alpha 4.7/2, Dawn Chorus 4.7/4, Harvest Festival 4.6/10, Big Bang 4.6/8, Fondue 4.5/0, Crystal Cave 4.5/2, Cluster Bomb 4.5/2, Feast 4.4/2, Citrus Blast 4.3/0, Honeycomb 4.2/2, Zen Garden 4.1/0.
- **Fusion I, Orchard:** Lizard Thicket 5.3/4, Haunted Glasshouse 5.2/4, Bush Garden 4.8/4, Fortune Teller 4.8/12, Puffball Vine 4.7/9, Old Henhouse 4.5/4.
- **Fusion II, charm:** Golden Age 7.4/76, Supercell 7.3/64, Eden 7.1/76, Powder Keg 7.0/69, Wheel of Fortune 6.9/51, Hanging Gardens 6.5/31, Masquerade Ball 6.4/24, Singularity 6.1/11, Stonehenge 5.8/11.
- **Fusion II, Orchard:** Spectral Orchard 5.6/18, Sanctuary 5.1/7.

## Item buffs, old against new (23 Dec, v1.196, 100 shared seeds each, Ripeness 1, item held from the first jar)

Depths cleared, wins in brackets. The difference is paired by seed, with its 95% margin. Raw runs: `tools/bot/res-2026-12-23-buffs.json`. No errors in 2,800 runs. Measured before the 14 new bosses (v1.197). On main since v1.201.

| Item | Old | New | Difference |
|---|---|---|---|
| Briar Patch | 3.95 (1%) | 4.93 (3%) | **+0.98 ±0.41** |
| Bloom Bomb | 4.13 (1%) | 4.64 (0%) | **+0.50 ±0.32** |
| Chimera | 4.49 (2%) | 4.84 (2%) | +0.34 ±0.34 |
| Zen Garden | 5.10 (5%) | 5.24 (8%) | +0.14 ±0.38 |
| Triple Yolk | 4.52 (2%) | 4.64 (1%) | +0.11 ±0.33 |
| Old Henhouse | 5.19 (6%) | 5.30 (7%) | +0.11 ±0.38 |
| Mimic | 5.36 (8%) | 5.45 (10%) | +0.09 ±0.34 |
| Citrus Blast | 5.12 (2%) | 5.12 (3%) | 0.00 ±0.26 |
| The Splice | 4.64 (2%) | 4.62 (0%) | -0.02 ±0.36 |
| Kintsugi | 4.78 (1%) | 4.76 (3%) | -0.02 ±0.25 |
| Séance | 4.79 (3%) | 4.60 (3%) | -0.19 ±0.34 |
| Hat Trick | 4.62 (3%) | 4.22 (0%) | -0.40 ±0.35 |
| Abacus (nerf) | 7.07 (45%) | 6.87 (36%) | -0.20 ±0.38 |
| Treasure Hunter (nerf) | 7.54 (77%) | 7.45 (74%) | -0.13 ±0.31 |

- **Clearly better:** Briar Patch and Bloom Bomb. Chimera probably.
- **No change the bot can show:** the other nine buffs. Hat Trick may be worse (at the edge of the noise, one of 14 tests).
- **Nerfs too small:** Abacus still wins more than the Rare target (15 to 25%), Treasure Hunter more than the Fusion target (25 to 40%).
- **Next (its own window):** a second pass on the nine, a look at why Hat Trick fell, and a stronger nerf for the two. The bends change how the items play, so the user's own play counts too.

## One jar at a time: why the item buffs did not show (24 Dec, v1.201)

`tools/bot/jar.js`: one jar, 60 shared seeds (40 for the lower table), the item with the Orchard item it needs, against the same Orchard without it. Score at depth 3, with its 95% margin. It repeats exactly, so it sees what whole runs cannot. It says nothing about builds.

| Item | Without | Old rule | New rule | New against without | Fires a jar |
|---|---|---|---|---|---|
| Hat Trick | 206 | 204 | 189 | **-17 ±8** | 1.8 |
| Séance | 204 | 206 | 205 | +1 ±5 | 0.17 |
| Kintsugi | 206 | 206 | 208 | +2 ±3 | 0.13 |
| Triple Yolk | 213 | 214 | 216 | +3 ±5 | 0.5 |
| Mimic | 308 | 318 | 331 | **+22 ±19** | 1.4 |
| The Splice (Ghost, Chameleon) | 301 | 287 | 231 | **-70 ±18** | every variant |
| Zen Garden | 206 | 211 | 222 | **+15 ±13** | 1.0 boulder |
| Old Henhouse | 206 | 219 | 219 | **+13 ±9** | 0.95 second pull |

| The Splice, one source | Without | New against without |
|---|---|---|
| Ghost only | 203 | -7 ±8 |
| Chameleon only | 312 | **-62 ±29** |
| Balloon only | 201 | +5 ±12 |
| Double Yolk only | 211 | +3 ±8 |
| Citrus Blast (Fireworks, Citrus Grove held) | 256 | **+434 ±42** |

- **Hat Trick costs points.** Three fruit become one in one merge. Four fruit in three merges is what two sizes up normally takes, so each Hat Trick skips merges that would have scored, 1.7 fewer a jar. The buff made it fire more, so it lost more.
- **The Splice costs points through the Chameleon.** The best variant becomes a Bramble Lizard, whose thorn pops 1.75 of your own fruit a jar for nothing.
- **Séance and Kintsugi almost never fire** (once in 6 to 8 jars): a Ghost nearly always meets its size on the way down, and Glass only shatters under a bigger falling fruit.
- **Citrus Blast is strong.** It read 0.00 in whole runs because it brings no Boom fruit of its own and the run started without any.

### Second pass, built 24 Dec, v1.203 (the user's go)

Same test, 60 seeds. Rules: `RULES.md` "Second pass, v1.203".

| Item | v1.201 against without | v1.203 against without | Fires a jar |
|---|---|---|---|
| Hat Trick (merges twice, both score) | -17 ±8 | **+9 ±9** | 1.8 |
| The Splice (its own variant first; Ghost, Chameleon) | -70 ±18 | +5 ±16 | every variant |
| Séance (every Ghost sinks and calls) | +1 ±5 | **+11 ±8** | 1.5 (was 0.17) |
| Kintsugi (shatters under any landing) | +2 ±3 | +4 ±4 | 0.18 (was 0.13) |
| Triple Yolk (then one size smaller) | +3 ±5 | +7 ±8 | 1.5 extra pulls |
| Old Henhouse (pulls until none are left) | +13 ±9 | +13 ±9 | 1.6 extra pulls |
| Zen Garden (a boulder swallows rocks) | +15 ±13 | +18 ±14 | 1.4 joins |

- **The Splice** no longer costs points, but the double is worth little on top: only Thorny gains clearly (about +60, it becomes a Chameleon). A thorn after a Chameleon's merge, as first built, still cost 44: it broke the Chameleon chain. Now it pops at once, only smaller fruit.
- **Séance** needed `canM` changed: a Ghost merges there with its own size before the Ghost rule is read.
- **Kintsugi** is undercounted: of 44 Glass in 24 jars only 5 had a fruit land on them, because the bot never aims for Glass. A player can.
- 308 boss jars (43 bosses and none, 7 loadouts): no errors.
- **The two nerfs on whole runs** (average bot, 50 seeds, item held from the first jar): **Abacus** at +0.2 wins 18% ±11 (6.33 depths), inside the Rare target of 15 to 25%. **Treasure Hunter** at +0.5 still wins 64% ±13 (6.98), Fusion target 25 to 40%. What wins is its magpie, see the next section.

### Treasure Hunter, part by part (24 Dec, average bot, held from the first jar)

Gold drops 1 in 6 (as shipped) 64% ±13 (50 runs), 1 in 8 62% ±10 (100), 1 in 10 49% ±10 (100). With 1 in 10 and one part off (50 runs, the same seeds won 52% with all parts): no size skip 60%, no Mult 44%, no One for Joy 54%, **no magpie visits 12%** (-1.47 ±0.45 depths). Magpie slower, gold drops at 1 in 6: every 8 drops 57% ±10, **every 9 (a plain Magpie's pace) 42% ±10** (99 runs, one lost to a script error in The Mirror's scene, fixed). **Every 9 is in the game since v1.204.**

### Orchestra, part by part (24 Dec, same bot, 50 seeds, target 40 to 50%: the user)

As it is 70% ±13. Without Metronome's longer combos 68%, the full tune 62%, Crescendo's x2 60%, Drumroll's Mult 54%. **Its four charms held separately 76%**: the fusion adds nothing over its parts, the combination is what is strong.
Two fixes tried: Drumroll +0.1 everywhere: Orchestra 68% ±13, the four charms 70% ±13, Drumroll alone 12% ±9 (42% ±14 at +0.2, same 50 seeds: -1.16 ±0.43 depths, so 0.1 is too far). Only Orchestra weaker (half of Drumroll, combos x1.5): 66% ±9 (100 runs). Neither is enough.
Second round (100 runs each): half of Drumroll, combos x1.5, the tune at x1: 61% ±10. **The same with combos alive for 1.75 s, not 2.5: 53% ±10**, the closest to 40 to 50%. In the game since v1.204. Drumroll alone at +0.15: 13% ±9 (60 runs), as weak as at 0.1, so leave it at +0.2 until the full sweep measures it on more runs.

## Boss placement (night of 23 to 24 Dec, v1.197, seeded)

**How hard each boss is, at a glance (start here; v1.200 depths).** The number is the share of jars the bot loses, mean of depths 1 to 7. ↑ = harder for a person than the bot says (it hides things or rushes you), ↓ = easier for a person (the bot does not plan around it).

- **Easy, depths 1 to 4 (8):** Auditor 1.6, Swarm 4.2, Storm 5.3, Wilt 5.8, Weaver 7.3, Fog 8.7, Vise 8.9, Taxman 9.
- **Medium, from 1 or 2 to 7 (21):** Maestro 6↑, Leech 6.7↑, Clock 7.8↑, Blackout 8.1↑, Kraken 9.3, Tide 9.6, Padlock 9.6, Grandmaster 10.3, Miser 10.3, Mirror 10.5, Slick 10.6, Lodestone 10.7, Rot 10.8, Lid 11.3, Syrup 11.4, Portrait 11.8, Gambler 12.6, Slime Mould 13.3, Twins 14, Glutton 14.3, Anansi 32.3↓.
- **Hard, from 3 or 4 to 7 (11):** Masks 8.8↑, Sky Whale 21.6, Quarry 22.7, Hourglass 24.4, Bleak Night 24.9↓, Negative 25.2, Helix 27.4, Pruner 28.1, Thief 29.8, Cold Snap 33.2, Mooleywonk 53.8↓ (the user, 27 Dec: not hard, the bot can not time him).
- **Final bosses, depth 8 only:** Reaper 25, Orchard Queen 40, Melon Queen 51 (measured at depth 8, 89 jars each).
- **By depth, all regular bosses:** the targets climb, so one boss goes from about 1% lost at depth 1 to 30% or more at depth 7. Compare bosses in the same column of the table.
- **Changed since (v1.237):** the Glutton, Anansi, the Miser, Mooleywonk, the Sky Whale and Slime Mould, see "First six bosses, old against new".
- **A changed boss is not measured any more:** say so here, and run it again with `tools/bot/bosses.js`. The Pruner was measured as it is since v1.184.

Share of boss jars LOST, in %. 78,109 jars, no script errors, none stuck. 700 seeded bot runs (tools on, the bosses of v1.195) saved every boss jar at its start, then every boss was put on the same saved jars: 252 a depth (218 at depth 7). Bold = new, italic = a new boss played another way, Depths = where the game brings a boss since v1.200 (every boss was tested at every depth). Margins (95%) for one depth: about 2 points at 2%, 4 at 10%, 6 at 50%. For the mean: 1 to 2. Counts and reasons: `tools/bot/res-2026-12-24-bosses.json`. How it runs: `tools/bot/README.md`.

| Boss | Depths | d1 | d2 | d3 | d4 | d5 | d6 | d7 | Mean |
|---|---|---|---|---|---|---|---|---|---|
| The Auditor | 1 to 4 | 0 | 0 | 0 | 0 | 1 | 2 | 8 | 1.6 |
| The Swarm | 1 to 4 | 1 | 1 | 1 | 4 | 6 | 7 | 10 | 4.2 |
| The Storm | 1 to 4 | 0 | 0 | 0 | 2 | 6 | 12 | 17 | 5.3 |
| The Wilt | 1 to 4 | 0 | 0 | 0 | 2 | 6 | 14 | 17 | 5.8 |
| **The Maestro** | 2 to 7 | 0 | 0 | 0 | 2 | 8 | 12 | 19 | 6.0 |
| The Leech | 2 to 7 | 0 | 0 | 1 | 2 | 8 | 16 | 19 | 6.7 |
| *The Maestro, 90% of taps on the beat* |  | 0 | 0 | 0 | 2 | 9 | 15 | 21 | 6.8 |
| **The Weaver** | 1 to 4 | 1 | 1 | 2 | 3 | 9 | 18 | 17 | 7.3 |
| *The Maestro, 50% of taps* |  | 1 | 0 | 0 | 3 | 10 | 16 | 22 | 7.6 |
| The Clock | 2 to 7 | 2 | 0 | 2 | 2 | 9 | 18 | 22 | 7.8 |
| The Blackout | 2 to 7 | 0 | 0 | 1 | 2 | 9 | 22 | 22 | 8.1 |
| The Fog | 1 to 4 | 1 | 1 | 2 | 3 | 10 | 21 | 24 | 8.7 |
| **The Masks** | 4 to 7 | 0 | 2 | 2 | 6 | 10 | 20 | 22 | 8.8 |
| The Vise | 1 to 4 | 0 | 1 | 1 | 5 | 11 | 19 | 25 | 8.9 |
| The Taxman | 1 to 4 | 1 | 2 | 2 | 4 | 12 | 19 | 22 | 9.0 |
| **The Kraken** | 2 to 7 | 0 | 1 | 0 | 4 | 13 | 21 | 26 | 9.3 |
| The Tide | 2 to 7 | 0 | 1 | 1 | 6 | 12 | 21 | 27 | 9.6 |
| The Padlock | 1 to 7 | 1 | 2 | 2 | 5 | 11 | 21 | 25 | 9.6 |
| *The Masks, aims only at the pile on screen* |  | 1 | 1 | 2 | 6 | 15 | 21 | 26 | 10.2 |
| **The Grandmaster** | 2 to 7 | 0 | 2 | 2 | 4 | 15 | 19 | 29 | 10.3 |
| The Miser | 2 to 7 | 1 | 1 | 1 | 5 | 14 | 23 | 27 | 10.3 |
| The Mirror | 1 to 7 | 0 | 2 | 1 | 6 | 12 | 20 | 32 | 10.5 |
| The Slick | 2 to 7 | 0 | 1 | 1 | 4 | 11 | 21 | 37 | 10.6 |
| **The Lodestone** | 2 to 7 | 1 | 1 | 2 | 4 | 15 | 23 | 30 | 10.7 |
| The Rot | 2 to 7 | 1 | 3 | 3 | 6 | 12 | 24 | 27 | 10.8 |
| The Lid | 2 to 7 | 2 | 2 | 3 | 7 | 11 | 21 | 33 | 11.3 |
| The Syrup | 1 to 7 | 2 | 4 | 3 | 6 | 15 | 24 | 26 | 11.4 |
| **The Portrait** | 2 to 7 | 2 | 3 | 2 | 5 | 13 | 23 | 35 | 11.8 |
| The Gambler | 2 to 7 | 2 | 2 | 4 | 6 | 15 | 25 | 34 | 12.6 |
| **Slime Mould** | 2 to 7 | 2 | 4 | 2 | 6 | 18 | 29 | 33 | 13.3 |
| The Twins | 2 to 7 | 2 | 2 | 4 | 8 | 18 | 29 | 36 | 14.0 |
| The Glutton | 1 to 7 | 1 | 2 | 3 | 7 | 17 | 32 | 38 | 14.3 |
| **The Sky Whale** | 3 to 7 | 6 | 4 | 6 | 15 | 27 | 43 | 49 | 21.6 |
| The Quarry | 3 to 7 | 6 | 7 | 8 | 17 | 29 | 45 | 48 | 22.7 |
| *The Grandmaster, never aims at a Black fruit* |  | 6 | 11 | 9 | 17 | 35 | 39 | 50 | 23.8 |
| The Hourglass | 3 to 7 | 7 | 6 | 8 | 16 | 33 | 46 | 55 | 24.4 |
| **Bleak Night** | 4 to 7 | 11 | 9 | 13 | 16 | 29 | 44 | 52 | 24.9 |
| **The Negative** | 4 to 7 | 12 | 15 | 19 | 23 | 29 | 36 | 43 | 25.2 |
| *Mooleywonk, waits out every swim* |  | 10 | 10 | 12 | 18 | 33 | 43 | 52 | 25.4 |
| **Helix** | 4 to 7 | 8 | 4 | 10 | 21 | 35 | 54 | 60 | 27.4 |
| The Pruner | 3 to 7 | 10 | 8 | 14 | 22 | 38 | 49 | 56 | 28.1 |
| The Thief | 4 to 7 | 3 | 5 | 10 | 22 | 41 | 59 | 69 | 29.8 |
| **Anansi** | 2 to 7 | 27 | 38 | 33 | 33 | 31 | 31 | 33 | 32.3 |
| Cold Snap | 4 to 7 | 12 | 8 | 10 | 27 | 48 | 62 | 66 | 33.2 |
| **Mooleywonk** | 4 to 7 | 34 | 33 | 43 | 50 | 64 | 74 | 79 | 53.8 |

Finals at depth 8 (89 jars each, about 10 points either way): The Reaper 25, The Orchard Queen 40, The Melon Queen 51.

**The Reaper's Mark of Death (v1.212, 24 Dec, seeded).** 31 whole-run builds saved at depth 8, each played with 4 seeds (124 jars), same jars and fruit order for every row. He takes 2 drops in all but the first row.

| Drops to merge it | Jars lost | Marks made, saved, taken | Wins turned into losses | Lost by a bot that aims for the mark |
|---|---|---|---|---|
| marks that cost nothing | 25.8 | 49, 5, 6 | | 25.0 |
| 5 | 25.8 | 49, 5, 6 | 0 | 25.0 |
| 4 | 26.6 | 50, 5, 7 | 1 | 25.8 |
| **3 (the user's pick, v1.212.1)** | 27.4 | 53, 4, 13 | 2 | 26.6 |

The Mark hardly costs jars at any of these: 70 of the 124 reach phase 3, and most of those end before the count runs out. The differences are too small to rank 4 against 3. Taking more than 2 drops was not measured.

**The tiers, built in v1.200 (24 Dec).** The user: bosses should get harder as the depths go on. A first depth alone does not do that, easy bosses never leave the draw. So each boss gets a last depth too:
- Easy, depths 1 to 4: Auditor, Swarm, Storm, Wilt, Fog, Vise, Taxman, Weaver.
- Medium, depths 2 to 7: Rot, Gambler, Twins, Miser, Tide, Slick, Lid, Clock, Blackout, Leech, Kraken, Grandmaster, Lodestone, Portrait, Slime Mould, Anansi, Maestro. Glutton, Syrup, Padlock and Mirror from depth 1.
- Hard, to depth 7: Sky Whale, Quarry, Hourglass, Pruner from 3. Masks, Bleak Night, Negative, Helix, Thief, Cold Snap, Mooleywonk from 4. The user set The Pruner (3) and Mooleywonk (4).
- Drawn over 2,000 runs: a hard boss at depths 1 to 7 in 0, 0, 13, 29, 36, 35 and 36% of runs. Win rates with the tiers in whole runs are not measured yet.

**Read with the table:**

- **Anansi's flat 33% is the bot.** It never aims for his Pear or Pineapple: 399 of his 558 losses had the full target. Without those, 1, 1, 2, 5, 11, 20 and 27% at depths 1 to 7, about like The Tide.
- **Mooleywonk:** 54% lost dropping through his swims, 25% waiting them out. Even waiting, he is as hard as The Hourglass. A person lands between.
- **Losing after the target:** Helix's bar and the Grandmaster's fill on a drop or right after it, before that fruit has merged. The pile keeps scoring while they celebrate, so the score passed the target in 49 of Helix's 384 wins and 13 of the Grandmaster's 85. Seen by replaying. Not changed: ask the user whether those jars should count as cleared.
- **Against each boss's own notes** (`docs/boss-wip`): agree for The Sky Whale (The Quarry), The Grandmaster, The Maestro, The Masks (The Fog, The Tide) and The Lodestone. **Bleak Night is harder than noted:** level with The Glutton there, here 35% against 23% at depths 4 to 7, mostly overflow. **Helix too:** she wins 34% of jars at depths 4 to 7 (19, 29, 42, 48), the aim was 1 in 4 and her notes had 26%. The Negative wins the race about 21% of the time at each depth from 4 to 7, the notes had 9 to 30%. The Weaver is a little easier than The Syrup, the notes had them level. The Portrait is a little harder than noted, level with The Rot.
- **What the bot cannot measure (the user, 24 Dec: The Masks are meant to be difficult):** it reads the whole pile at all times and drops every 1.7 s without hurry. So bosses that hide things or rush you read too easy: The Masks (it sees both piles, `masksforget` too), The Blackout, The Maestro, The Clock, The Leech, a little The Fog. Place those by feel, not by this table. The Masks' target was also cut to x.75 to match The Fog and The Tide for a bot: at the full target it beat them in 18% of hard jars against The Fog's 32%.
- **Limits:** the bot does not plan around a boss, so a careful person loses less, most of all to Bleak Night, Anansi and Mooleywonk. The jar's zoom ran on the real clock that night, so about 1 jar in 10 would go the other way on a repeat. That is noise, it favours no boss. Fixed in `bosses.js` since: 114 of 114 jars now repeat exactly. `rbot.js` still has it.

## Spawn (25 Dec, v1.215)

**The user's pick after this test: toxin every 2nd drop, 1.5% for the toxin, 3% for a toad (37% lost).** That is what v1.215 has. First agreed: every drop, 0.5% and 1%.

The bot on 25 saved depth 8 runs (Ripeness 1, bosses of v1.195 on the way), each played 6 times with other dice, 150 jars a row, the same jars for every boss. Only 25 builds, so about 8 points either way.

| Boss | Lost | How |
|---|---|---|
| The Reaper | 27% | drops 40, over the line 1 |
| The Orchard Queen | 41% | drops 42, over 10, her bosses 9 |
| The Melon Queen | 54% | over 58, drops 23 (with her later drops of v1.215) |
| **Spawn as first agreed** | **76%** | drops 64, 25 toads 50, his bar never |

- **Why:** the toxin, not the toads. Fruit on the floor always touches it, so the whole bottom row loses a size every drop and nothing big can be built. Without the toxin he loses the bot 14% of its jars. The toad limit at 30: still 76%. Half as many strikes (`per` 8, `max` 3): still 76%.
- **His bar never decides a jar:** 33% on average, 48% at most. The sums made before the build said 73 to 105%.
- **Stuns:** 5.6 a jar, about 1 every 4 drops. The bot does not aim at toads. `spawnstun` tries to and got no more (5.5, 73% lost), so what a person can do with aimed merges is not measured.

| Change tried | Lost | Bar, mean and highest | How |
|---|---|---|---|
| Toxin every 2nd drop | 37% | 21, 40 | drops 41, toads 14 |
| Toxin every 3rd drop | 27% | 17, 34 | drops 32, toads 7, over 1 |
| Toxin takes 1 fruit a drop | 17% | 13, 32 | drops 25, toads 1 |
| Toxin takes 2 fruit a drop | 42% | 22, 36 | drops 48, toads 15 |
| Every 2nd drop, toxin 1%, toad 2% | 38% | 42, 73 | drops 44, toads 13 |
| **Every 2nd drop, toxin 1.5%, toad 3%** | **37%** | **64, 100** | drops 28, toads 14, bar 13 |
| Every 2nd drop, toxin 2%, toad 4% | 45% | 76, 100 | bar 61, drops 6, toads 1 |

`pe` in `BOSS.spawn` = the toxin works every that many drops.

**Jars with more than 24 drops (28 Dec, v1.266).** An empty jar with a target nobody can reach, 12 seeds a row, one drop every 1.7 s, no items. How many of the 12 he ended himself, and at which drops:

| Drops | Aims at matches, before | after | Drops anywhere, before | after |
|---|---|---|---|---|
| 24 | 0 | 0 | 4 | 4 |
| 30 | 10 (26 to 31) | 0 | 12 (21 to 30) | 3 (29) |
| 36 | 12 (25 to 31) | 1 (35) | 12 (23 to 29) | 12 (33 to 37) |
| 42 | 12 (27 to 31) | 10 (39 to 43) | 12 (23 to 29) | 11 (37 to 41) |

## Item sweep, first half (22 Dec, v1.189, 175 of 352 items, 20 runs each, about 0.4 either way)

`res-2026-12-22-items-1.json`. Pets on, tools and active charms never used, old coins. Nothing = 3.8. The overnight sweep of 22 Dec replaces it (all 352 items, v1.190 or later, fixed bot): use that one, this is only here so nothing is lost.

- **Best:** Abacus 6.6, Chrysalis 6.5, Limbo 6.4 (7 wins of 20, the most), Cross-Pollination 5.9, Drumroll 5.8, Pip Collector 5.8, Heavyweight 5.7, Melon Fever 5.6.
- **Worst:** Bloom Bomb 1.7, Fireworks 2.8, Chain Blast 2.9 (all three reworked in v1.190), Landslide 3.1, Jump Start 3.1, Zest Bomb 3.1, Shrapnel 3.2, Battery 3.3, Juggler 3.3, Pay Dirt 3.3, Snake Eyes 3.3.
- The 38 Orchard items in it read too low (the bot fault above).

## Research against Balatro (22 Dec, another session, shared by the user)

Nothing in it is approved. Checked against the raw item results here: the medians hold. What it adds:

- **Rarity odds are fine:** a given Rare is offered about 0.10 times a run, 0.09 in Balatro. Leave the offers alone.
- **Weak items at the bottom of each tier:** 10 of 22 Rares (Mimic, Gobbler, Kintsugi, Hall Pass, Brinkmanship, Hat Trick, Tiki Bar, Dynamo, Triple Yolk, Séance) and 6 of 11 Legendaries sit below the median Common. **But Passerby, Supernova, Limelight and Golden Rain are active charms, and that sweep never used them,** so only Phoenix and The Splice are really measured. Re-run all 16 at 100 runs with tools on before proposing buffs.
- **Ripeness is front-loaded:** a flat +25% and 3 fewer drops kill runs on depth 1 and barely touch a strong build (60 to 88% wins at Ripeness 2 to 7, 25% at 8). Balatro's harder stakes climb instead.
- **Ladder to test:** 3 = targets climb to x1.5 at depth 8, 4 = 30% of shop charms can not be sold, 5 = 2 fewer drops, 7 = targets climb to x2.5, the rest as now. No +1 shop cost, no lost charm slot. The bot never sells, so it can not measure level 4.
- Test every ladder with a normal and a strong start (`hunter`, `gfin`): a normal start can not tell 5 to 8 apart.
- Its suggested tier medians: Common 4.2, Uncommon 4.6, Rare 5.1, Fusion I 5.5, Legendary 6.0.

## First six bosses, old against new (v1.237, 27 Dec)
Same saved jars (depths 2 to 7), v1.236 against v1.237, jars lost in %. "Helps" = a build with two sources of the fruit that is the way out, "feeds" = two or more of the ones that feed him. Tool: `tools/bot/oldnew.js`. 84 jars each, the Sky Whale's helps and feeds 168. The bot does not play round any of it, so a person who knows the fruit does better in "helps" and loses less in "feeds". No script errors.

| Boss | Plain, old | new | Helps, old | new | Feeds, old | new |
|---|---|---|---|---|---|---|
| The Glutton | 19 | 24 | 24 | 25 | 17 | 29 |
| Mooleywonk (see below) | 58 | 60 | - | - | 42 | 46 |
| The Sky Whale | 27 | 26 | 24 | 23 | 30 | 31 |
| Slime Mould | 17 | 17 | 16 | 18 | 16 | 17 |
| Anansi | 38 | 44 | 33 | 33 | 29 | 52 |
| The Miser | 11 | 12 | 10 | 8 | 10 | 16 |

- **Changed after the first pass:** Thorny popped a Cloud of any size (24 to 21). Now it only pops one of size 3, else it takes a size off.
- **Mooleywonk's numbers do not count (the user, 27 Dec):** he is not hard, the bot can not see or time his animation, so it drops into his swims and his grabs. Never change him, or any boss you read by watching, on bot numbers. His Boom way out was taken out altogether, so his "helps" column is empty and the others can only be harder.
- **To watch:** Anansi against Wildcards. The drops of 1 to 2 points (Whale, Miser) are 1 to 3 jars, within chance.

## Second six bosses, old against new (v1.238, 27 Dec)
As the first six: same saved jars (depths 2 to 7), v1.237 against v1.238, jars lost in %, 84 each (168 for the Gambler's plain and the Storm's helps, 252 for the Quarry's and the Wilt's helps). Items for the builds: Twins helps `smaple`, feeds `podt,sunf,tstem,squash`. Rot `glade`, `monst,lateh,ftrap,smaple`. Quarry `sbush`, `prosp,lode`. Storm `podt,sunf`, `sbush,smaple`. Gambler `mtree`, `prosp,vine`. Wilt `bvine,dfield`, `ggraft,sglass,lateh,ftrap`. No script errors.

| Boss | Plain, old | new | Helps, old | new | Feeds, old | new |
|---|---|---|---|---|---|---|
| The Twins | 19 | 24 | 20 | 20 | 23 | 29 |
| The Rot | 13 | 24 | 18 | 25 | 18 | 32 |
| The Quarry | 26 | 35 | 28 | 28 | 26 | 29 |
| The Storm | 7 | 8 | 5 | 11 | 7 | 10 |
| The Gambler | 18 | 17 (chance: 7 jars against 5) | 17 | 18 | 11 | 18 |
| The Wilt | 6 | 10 | 9 | 9 | 10 | 13 |

- **Changed after the first pass:** the Quarry (27 to 23) and the Wilt (9 to 6) came out easier in the helps builds. Weakening the way out changed nothing, and with the reaction off he was still easier: the cause was the new phase 2 acting every 4 drops where today it is every 3. Back at every 3, both are level or harder. Lesson: a new phase 2 move keeps the old pace. Also kept: a Charged merge leaves two small rocks, and in phase 2 a Balloon buys the Wilt's target one drop only.
- **To watch:** the Rot rose most, but stands level with the Twins and below the Quarry (35). The bot does not keep fruit off the mould, a person can.
- **Frame cost, old and new, same jar, Ripeness 8, median ms headless:** Twins 3.3 and 3.8, Rot 3.1 and 3.7, Quarry 1.7 and 1.8, Storm 1.0 and 1.1, Gambler 1.8 and 1.7, Wilt 1.3 and 1.4.

## Third six bosses, old against new (v1.239, 27 Dec)
The same way: v1.238 against v1.239, 84 jars each (depths 2 to 7), jars lost in %. Items for the builds: Hourglass helps `mtap`, feeds `term,ggraft`. Clock `lode`, `sbush,sink`. Tide `bvine,dfield`, `glade,treat`. Lid `volcano`, `rgard,bvine`. Vise `rgard`, `ggraft,mtap`. Blackout `glade`, `sbush,cplum`. No script errors.

| Boss | Plain, old | new | Helps, old | new | Feeds, old | new |
|---|---|---|---|---|---|---|
| The Hourglass | 30 | 27 | 25 | 25 | 36 | 36 |
| The Clock | 8 | 11 | 13 | 14 | 15 | 11 |
| The Tide | 13 | 12 | 14 | 12 | 13 | 14 |
| The Lid | 18 | 17 | 2 | 5 | 18 | 26 |
| The Vise | 10 | 13 | 15 | 15 | 13 | 14 |
| The Blackout | 11 | 8 | 12 | 12 | 6 | 4 |

- **Every difference but one is chance** (at most 7 jars against 3). The Lid with rocks and Balloons is harder (8 jars only the new one lost, 1 only the old).
- **Changed after the first pass:** the Hourglass came out easier (30 to 25, 25 to 20, 36 to 30): the two halves of an undone fruit scored again. They now score nothing on their next merge. The Blackout's swap could put a fruit beside its own match: it no longer can.
- **What the bot can not tell us:** it sees every fruit in the dark, drops every 1.7 s so The Clock's timer (2 s and up) never catches it, and reads neither the big hand nor the hand on the Lid. For a person these three moves cost more than the table shows. To judge by playing.
- **To look at with the user:** a rock jams a Vise wall for 3 drops, which is a lot for a rock build that drops many.
- **Frame cost, old and new, phase 2 at Ripeness 8, median ms headless:** Hourglass 3.6 and 3.6, Clock 0.9 and 0.9, Tide 0.9 and 0.8, Lid 1.0 and 0.8, Vise 1.1 and 0.9, Blackout 2.1 and 1.8.

## Item sweep (15 Dec, v1.174.2 code plus the v1.175 work in progress, which changed no measured item's rule; 333 setups, 20 runs each, 6660 runs, no errors)

Each setup starts a whole run holding one item (no pets bought, so a pet start is the only pet). Score = depth reached (8 = final boss, a jar is a third), wins = runs that beat the final boss. Baseline (no item): **4.57** (±0.41), 0 wins of 20. Noise: ±0.3 to 0.5 at 20 runs, so gaps under about 0.6 are not real. The baseline beats most single Commons because a weak start item takes a slot the bot would fill with a better shop pick: compare items with each other, not with the baseline.

### Key findings (read these first)

- **Rarity order:** charms hold it up to Fusion I: Common 4.18, Uncommon 4.25, Rare 4.46, Fusion I 4.90 (Fusion I pets 5.67). Common and Uncommon are level (no step between them).
- **Legendaries break it:** they average 4.40, below Fusion I and level with Rare. Only Heirloom (5.90), Stowaway (5.63) and Cornucopia (5.28) play like Legendaries. Six sit at or below the no-item baseline: The Splice 3.13, Passerby 3.48 (the bot never pressed Use in this sweep; used, it measured 5.96 against 4.18 for no item, 100 runs each, 16 Dec: see "Passerby"), Supernova 3.73, Limelight 3.80, Golden Rain 3.95, Phoenix 4.07. Some of this is the bot (it never aims for what Limelight or Supernova reward), so check each one's rule before buffing.
- **Fusion II:** Sanctuary 4.10, below both of its parts (Bush Garden 4.27, Boarding School 4.45). Needs a real buff.
- **Orchard items** read low at every tier (3.75 to 4.10). They change drop odds, which this bot cannot exploit, and several add rocks. Treat their numbers as a bot limit, not a verdict, until the bot plays to its drops.
- **Weakest overall:** Bloom Bomb 1.80, Shrapnel 2.82, Fireworks 2.85, Joker Seed 2.95, Séance 2.95, Workshop 2.97, Harvest Festival 3.00, Quick Hands 3.00. The bomb build is the weakest family (the user's "underpowered builds"; Powder Keg and Singularity are meant to help it).
- **Strongest:** Treasure Hunter 6.50 (9 wins of 20), Change Ringing 6.47, Keepsake 6.45, Grand Finale 6.40, Philosopher's Stone 6.27, Heirloom 5.90. None looks broken (no item wins more than half its runs).
- **Bot limits:** it never uses tools or active charms (those read weak here; `sT.json` measures them), never buys pets beyond a pet start, and does not steer drops.

### Tier means

| Tier | Kind | Items | Mean depth |
|---|---|---|---|
| Common | Orchard | 27 | 3.75 |
| Common | charm | 57 | 4.18 |
| Common | pet | 3 | 4.43 |
| Uncommon | Orchard | 40 | 3.76 |
| Uncommon | charm | 82 | 4.25 |
| Uncommon | pet | 13 | 4.53 |
| Rare | Orchard | 8 | 4.00 |
| Rare | charm | 21 | 4.46 |
| Rare | pet | 1 | 4.87 |
| Fusion I | Orchard | 6 | 3.97 |
| Fusion I | charm | 45 | 4.90 |
| Fusion I | pet | 11 | 5.67 |
| Legendary | charm | 11 | 4.40 |
| Cursed | charm | 6 | 4.69 |
| Fusion II | Orchard | 1 | 4.10 |

### Every item, by tier (best first)

**Common**

| Item | id | Kind | Depth | ± | Wins |
|---|---|---|---|---|---|
| Chain Reaction | `chain` | charm | 5.37 | 0.40 | 1/20 |
| Juicer | `juicer` | charm | 5.25 | 0.36 | 0/20 |
| Wallflower | `wall` | charm | 5.20 | 0.37 | 2/20 |
| Honey Pot | `honey` | charm | 5.12 | 0.35 | 1/20 |
| Piggy Bank | `piggy` | charm | 5.07 | 0.46 | 4/20 |
| Zest | `zest` | charm | 5.05 | 0.31 | 0/20 |
| Small Fry | `fry` | charm | 4.98 | 0.34 | 0/20 |
| Finisher | `fin` | charm | 4.82 | 0.27 | 0/20 |
| Rapid Fire | `rfire` | charm | 4.78 | 0.27 | 0/20 |
| Pet Treats | `treats` | charm | 4.75 | 0.27 | 1/20 |
| Bullseye | `bull` | charm | 4.70 | 0.32 | 0/20 |
| Big Basket | `bag` | charm | 4.70 | 0.31 | 0/20 |
| Ripening | `ripe` | charm | 4.70 | 0.35 | 1/20 |
| Bell Miner | `bmin` | pet | 4.67 | 0.45 | 1/20 |
| Citrus Grove | `citrus` | Orchard | 4.65 | 0.39 | 1/20 |
| Pollen Count | `pcount` | charm | 4.62 | 0.34 | 0/20 |
| Truffle Hunt | `truffle` | charm | 4.57 | 0.24 | 0/20 |
| Seed Packet | `packet` | charm | 4.55 | 0.34 | 0/20 |
| Sugar Glass Pear | `sglass` | Orchard | 4.55 | 0.39 | 1/20 |
| Orange Blossom | `oblos` | Orchard | 4.55 | 0.42 | 1/20 |
| Rainbow Lorikeet | `lori` | pet | 4.53 | 0.33 | 0/20 |
| Doggy Bag | `dbag` | charm | 4.52 | 0.31 | 0/20 |
| Sugar Maple | `smaple` | Orchard | 4.52 | 0.35 | 1/20 |
| Tip Jar | `tjar` | charm | 4.47 | 0.31 | 0/20 |
| Photo Finish | `clutch` | charm | 4.45 | 0.30 | 0/20 |
| Berry Bowl | `bbowl` | charm | 4.43 | 0.25 | 0/20 |
| Pebble Polish | `ppol` | charm | 4.40 | 0.40 | 1/20 |
| Sunflower Row | `sunf` | Orchard | 4.38 | 0.43 | 0/20 |
| Tropical Punch | `tpunch` | charm | 4.35 | 0.38 | 0/20 |
| Pip Squeak | `psq` | charm | 4.35 | 0.28 | 0/20 |
| Siamese Squash | `squash` | Orchard | 4.35 | 0.40 | 0/20 |
| Pet Bowl | `bowl` | charm | 4.33 | 0.35 | 0/20 |
| Pet Collar | `collar` | charm | 4.28 | 0.24 | 0/20 |
| Floor Show | `fshow` | charm | 4.27 | 0.38 | 0/20 |
| Ballast | `ball` | charm | 4.25 | 0.37 | 0/20 |
| Gold Leaf | `leaf` | charm | 4.23 | 0.42 | 0/20 |
| Rabbit's Foot | `foot` | charm | 4.23 | 0.32 | 1/20 |
| Early Bird | `early` | charm | 4.20 | 0.37 | 1/20 |
| Spark Plug | `spark` | charm | 4.15 | 0.29 | 0/20 |
| Gardener | `gard` | charm | 4.15 | 0.44 | 0/20 |
| Toolshed | `tsh` | charm | 4.12 | 0.33 | 0/20 |
| Fruit Fly Trap | `ftrap` | Orchard | 4.10 | 0.41 | 0/20 |
| Lodestone | `lode` | Orchard | 4.08 | 0.41 | 1/20 |
| Ladybird | `lady` | pet | 4.08 | 0.34 | 0/20 |
| Berry Patch | `berry` | Orchard | 4.07 | 0.30 | 0/20 |
| Berry Picker | `picker` | charm | 4.05 | 0.27 | 0/20 |
| Snake Eyes | `snake` | charm | 4.03 | 0.28 | 0/20 |
| Jump Start | `jstart` | charm | 4.03 | 0.34 | 0/20 |
| Juggler | `juggle` | charm | 3.93 | 0.48 | 1/20 |
| Coupon | `coupon` | charm | 3.92 | 0.35 | 1/20 |
| Compost Bin | `cbin` | charm | 3.92 | 0.36 | 0/20 |
| Scratch Card | `scratch` | charm | 3.92 | 0.46 | 1/20 |
| Specimen Board | `spec` | charm | 3.90 | 0.44 | 0/20 |
| Strawberry Runners | `runner` | Orchard | 3.88 | 0.33 | 0/20 |
| Bottlebrush | `bbrush` | Orchard | 3.88 | 0.34 | 0/20 |
| Tremor | `tremor` | charm | 3.87 | 0.38 | 0/20 |
| Balcony | `balc` | charm | 3.87 | 0.42 | 0/20 |
| Windfall | `wfall` | Orchard | 3.85 | 0.38 | 0/20 |
| Lemon Terrace | `lterr` | Orchard | 3.82 | 0.37 | 0/20 |
| Lucky Clover | `lucky` | charm | 3.80 | 0.35 | 0/20 |
| Pay Dirt | `pdirt` | charm | 3.77 | 0.39 | 0/20 |
| Maple Tap | `mtap` | Orchard | 3.77 | 0.40 | 0/20 |
| Dandelion Field | `dfield` | Orchard | 3.73 | 0.38 | 0/20 |
| Frost Pocket | `fpock` | Orchard | 3.70 | 0.38 | 0/20 |
| Will-o'-Wisp | `wisp` | Orchard | 3.70 | 0.43 | 0/20 |
| Loose Change | `lchange` | charm | 3.68 | 0.35 | 0/20 |
| Golden Berry | `gberry` | charm | 3.65 | 0.32 | 0/20 |
| Vineyard | `vineyd` | Orchard | 3.58 | 0.36 | 0/20 |
| Crop Rotation | `crop` | Orchard | 3.53 | 0.41 | 0/20 |
| Sweet Tooth | `stooth` | charm | 3.52 | 0.45 | 0/20 |
| Rootstock | `root` | charm | 3.47 | 0.48 | 0/20 |
| Big Break | `bbrk` | charm | 3.43 | 0.47 | 0/20 |
| Kaleidoscope Rose | `krose` | Orchard | 3.35 | 0.36 | 0/20 |
| Wild Card | `wcard` | charm | 3.33 | 0.31 | 0/20 |
| Demolition | `demo` | charm | 3.32 | 0.41 | 0/20 |
| Citrus Squeeze | `csq` | charm | 3.30 | 0.37 | 0/20 |
| Monoculture | `mono` | Orchard | 3.30 | 0.44 | 0/20 |
| Holly Bush | `holly` | Orchard | 3.25 | 0.41 | 0/20 |
| Short Fuse | `shortf` | charm | 3.18 | 0.31 | 0/20 |
| Rock Garden | `rgard` | Orchard | 3.17 | 0.45 | 0/20 |
| Cherry Orchard | `corch` | Orchard | 3.13 | 0.39 | 0/20 |
| Hybrid Vigour | `hvig` | charm | 3.03 | 0.33 | 0/20 |
| Quick Hands | `quick` | charm | 3.00 | 0.29 | 0/20 |
| Forecast | `fore` | Orchard | 2.90 | 0.38 | 0/20 |
| Shrapnel | `shrap` | charm | 2.82 | 0.23 | 0/20 |
| Morning Dew | `dew` | Orchard | 2.82 | 0.37 | 0/20 |
| Mushroom Ring | `mring` | Orchard | 2.67 | 0.43 | 0/20 |

**Uncommon**

| Item | id | Kind | Depth | ± | Wins |
|---|---|---|---|---|---|
| Drumroll | `droll` | charm | 6.23 | 0.31 | 3/20 |
| Pip Collector | `pip` | charm | 5.87 | 0.32 | 2/20 |
| Hot Streak | `hot` | charm | 5.77 | 0.32 | 4/20 |
| Glass Blade | `glass` | charm | 5.77 | 0.40 | 1/20 |
| Swoop | `swoop` | charm | 5.50 | 0.32 | 2/20 |
| Quokka | `qok` | pet | 5.47 | 0.35 | 2/20 |
| Low Tide | `low` | charm | 5.42 | 0.28 | 0/20 |
| Chrysalis | `chrys` | charm | 5.33 | 0.38 | 2/20 |
| Hoarder | `hoard` | charm | 5.23 | 0.29 | 0/20 |
| Whipbird | `whip` | pet | 5.22 | 0.43 | 4/20 |
| Nursery | `nurs` | charm | 5.18 | 0.29 | 1/20 |
| Big Spender | `spender` | charm | 5.10 | 0.35 | 2/20 |
| Flock | `flock` | charm | 5.05 | 0.36 | 1/20 |
| Birdbath | `bbath` | charm | 5.05 | 0.41 | 1/20 |
| Cross-Pollination | `xpol` | charm | 5.05 | 0.46 | 2/20 |
| Knockout | `knock` | charm | 5.00 | 0.40 | 1/20 |
| Sprout | `sprout` | charm | 4.93 | 0.40 | 1/20 |
| Seedpod Tree | `podt` | Orchard | 4.93 | 0.30 | 1/20 |
| Crescendo | `cresc` | charm | 4.93 | 0.34 | 0/20 |
| Medley | `medley` | charm | 4.93 | 0.29 | 0/20 |
| Crumbs | `crumbs` | charm | 4.90 | 0.37 | 1/20 |
| Companion Planting | `comp` | Orchard | 4.90 | 0.32 | 2/20 |
| Magpie | `magpie` | pet | 4.85 | 0.38 | 2/20 |
| Orchardist | `orch` | charm | 4.78 | 0.27 | 0/20 |
| Cockatoo | `ckt` | pet | 4.77 | 0.26 | 0/20 |
| Vintage | `vintage` | charm | 4.77 | 0.32 | 0/20 |
| Fat Wallet | `wallet` | charm | 4.77 | 0.28 | 0/20 |
| Truant's Note | `tnote` | charm | 4.75 | 0.30 | 0/20 |
| Horseshoe | `shoe` | charm | 4.75 | 0.50 | 1/20 |
| Prospector | `prosp` | Orchard | 4.70 | 0.42 | 0/20 |
| Compost | `compost` | charm | 4.68 | 0.47 | 0/20 |
| Ringtail Possum | `rpos` | pet | 4.62 | 0.29 | 1/20 |
| Currawong | `curr` | pet | 4.62 | 0.39 | 0/20 |
| Echo | `echo` | charm | 4.60 | 0.29 | 0/20 |
| Busy Bee | `bee` | pet | 4.60 | 0.40 | 0/20 |
| Hedgehog | `hog` | pet | 4.52 | 0.38 | 1/20 |
| Pack Leader | `pack` | charm | 4.52 | 0.39 | 0/20 |
| Momentum | `moment` | charm | 4.52 | 0.38 | 1/20 |
| Double Take | `dtake` | charm | 4.50 | 0.30 | 1/20 |
| Gold Standard | `gstd` | charm | 4.48 | 0.38 | 0/20 |
| Termite Mound | `term` | Orchard | 4.47 | 0.29 | 0/20 |
| Boarding School | `school` | Orchard | 4.45 | 0.29 | 0/20 |
| Heavyweight | `heavy` | charm | 4.40 | 0.37 | 0/20 |
| Clean Plate | `tidy` | charm | 4.38 | 0.46 | 0/20 |
| Cider Press | `cider` | charm | 4.38 | 0.38 | 0/20 |
| Skyline | `sky` | charm | 4.37 | 0.32 | 1/20 |
| Twin Stem | `tstem` | Orchard | 4.35 | 0.34 | 0/20 |
| Weeding | `weed` | Orchard | 4.35 | 0.30 | 0/20 |
| Pet Caterpillar | `pet` | pet | 4.33 | 0.32 | 0/20 |
| Brushtail Possum | `bpos` | pet | 4.33 | 0.33 | 1/20 |
| Big Appetite | `appetite` | charm | 4.33 | 0.35 | 0/20 |
| Blue Cheese | `bcheese` | charm | 4.33 | 0.44 | 0/20 |
| Slow Cook | `slow` | charm | 4.33 | 0.27 | 0/20 |
| Well Fed | `wfed` | charm | 4.33 | 0.34 | 0/20 |
| Compound Interest | `cint` | charm | 4.32 | 0.45 | 1/20 |
| Golden Touch | `gold` | charm | 4.32 | 0.42 | 0/20 |
| Golden Hour | `ghour` | Orchard | 4.32 | 0.30 | 0/20 |
| Mutagen | `mutag` | Orchard | 4.30 | 0.26 | 0/20 |
| Gold Plating | `gplate` | charm | 4.28 | 0.35 | 0/20 |
| Family Tree | `ftree` | charm | 4.25 | 0.45 | 0/20 |
| Geode | `geode` | charm | 4.22 | 0.24 | 0/20 |
| Fruit Salad | `fsalad` | charm | 4.20 | 0.45 | 2/20 |
| Ghost Bat | `gbat` | pet | 4.18 | 0.42 | 2/20 |
| Seed Bank | `sbank` | charm | 4.17 | 0.36 | 0/20 |
| Money Tree | `mtree` | Orchard | 4.13 | 0.41 | 1/20 |
| Fertile Ground | `fertile` | charm | 4.13 | 0.42 | 1/20 |
| Lingering | `linger` | charm | 4.10 | 0.40 | 0/20 |
| Scrumping | `scrump` | Orchard | 4.08 | 0.39 | 1/20 |
| Late Harvest | `lateh` | Orchard | 4.07 | 0.39 | 1/20 |
| Pea Shooter | `pea` | charm | 4.07 | 0.33 | 0/20 |
| Domino | `dom` | charm | 4.05 | 0.45 | 0/20 |
| Bite Size | `bite` | charm | 4.02 | 0.40 | 0/20 |
| Chameleon Plum | `cplum` | Orchard | 4.02 | 0.42 | 0/20 |
| Gum Tree | `gumt` | Orchard | 4.00 | 0.36 | 0/20 |
| Valencia Grove | `valen` | Orchard | 4.00 | 0.33 | 0/20 |
| Centre Stage | `cstage` | charm | 3.98 | 0.41 | 0/20 |
| Crowd Pleaser | `crowd` | charm | 3.97 | 0.35 | 0/20 |
| Dandelion Clock | `dand` | Orchard | 3.95 | 0.36 | 0/20 |
| Recycler | `recyc` | charm | 3.93 | 0.41 | 0/20 |
| Cherry Pit | `pit` | charm | 3.92 | 0.31 | 0/20 |
| Mole | `mole` | pet | 3.92 | 0.30 | 0/20 |
| Double or Nothing | `dnoth` | charm | 3.92 | 0.25 | 0/20 |
| Hothouse | `hothouse` | Orchard | 3.92 | 0.34 | 0/20 |
| Bramble Hedge | `bhedge` | Orchard | 3.90 | 0.36 | 0/20 |
| Grafter | `graft` | charm | 3.88 | 0.29 | 0/20 |
| Double Blossom | `dblos` | Orchard | 3.88 | 0.37 | 0/20 |
| Bumper Crop | `bump` | Orchard | 3.87 | 0.37 | 0/20 |
| Showman | `show` | charm | 3.82 | 0.31 | 0/20 |
| Savings Account | `bank` | charm | 3.82 | 0.42 | 1/20 |
| Volunteer Seedlings | `vol` | Orchard | 3.82 | 0.32 | 0/20 |
| Alchemy | `alch` | charm | 3.80 | 0.31 | 0/20 |
| Kindling | `kindl` | charm | 3.80 | 0.40 | 0/20 |
| Hallmark | `hall` | charm | 3.80 | 0.42 | 0/20 |
| Second Helping | `second` | Orchard | 3.80 | 0.33 | 0/20 |
| Haunted Orchard | `haunt` | Orchard | 3.75 | 0.35 | 0/20 |
| Battery | `battery` | charm | 3.72 | 0.37 | 0/20 |
| Compote | `compote` | charm | 3.72 | 0.44 | 1/20 |
| Beehive | `hive` | Orchard | 3.72 | 0.55 | 1/20 |
| Hot Bed | `hotbed` | Orchard | 3.72 | 0.27 | 0/20 |
| Gargoyle | `garg` | charm | 3.70 | 0.38 | 0/20 |
| Seed Rain | `srain` | Orchard | 3.70 | 0.29 | 0/20 |
| Party Popper | `popper` | charm | 3.67 | 0.32 | 0/20 |
| Treat Tree | `treat` | Orchard | 3.65 | 0.34 | 0/20 |
| Toolsmith | `tsmith` | charm | 3.63 | 0.37 | 1/20 |
| Bonfire | `bonfire` | charm | 3.62 | 0.42 | 0/20 |
| Metronome | `metro` | charm | 3.60 | 0.39 | 0/20 |
| Glasshouse Graft | `ggraft` | Orchard | 3.58 | 0.35 | 0/20 |
| Overdrive | `drive` | charm | 3.57 | 0.45 | 0/20 |
| Masquerade | `masq` | charm | 3.55 | 0.30 | 0/20 |
| Ice Sculptor | `isculpt` | charm | 3.52 | 0.36 | 0/20 |
| Safety Net | `net` | charm | 3.52 | 0.40 | 0/20 |
| Flying Fox | `ffox` | pet | 3.52 | 0.56 | 2/20 |
| Landslide | `lslide` | charm | 3.52 | 0.38 | 0/20 |
| Sinkhole | `sink` | Orchard | 3.52 | 0.37 | 0/20 |
| Seed Drill | `drill` | Orchard | 3.48 | 0.42 | 0/20 |
| Grafting Vine | `vine` | Orchard | 3.47 | 0.28 | 0/20 |
| Briar Patch | `briar` | charm | 3.45 | 0.36 | 0/20 |
| Harvest Moon | `hmoon` | charm | 3.40 | 0.40 | 1/20 |
| Encore | `encore` | charm | 3.38 | 0.40 | 0/20 |
| Four Seasons | `seasons` | Orchard | 3.38 | 0.36 | 0/20 |
| Polyculture | `poly` | charm | 3.38 | 0.40 | 0/20 |
| Spark Bush | `sbush` | Orchard | 3.35 | 0.35 | 0/20 |
| Balloon Vine | `bvine` | Orchard | 3.35 | 0.46 | 1/20 |
| Firefly Glade | `glade` | Orchard | 3.32 | 0.38 | 0/20 |
| Ashes | `ash` | charm | 3.30 | 0.39 | 0/20 |
| Chain Blast | `cblast` | charm | 3.25 | 0.26 | 0/20 |
| Rubber Tree | `rubber` | Orchard | 3.20 | 0.58 | 0/20 |
| Monstera | `monst` | Orchard | 3.12 | 0.34 | 0/20 |
| Zest Bomb | `zbomb` | charm | 3.10 | 0.28 | 0/20 |
| Tropical Breeze | `tbrz` | Orchard | 3.08 | 0.43 | 0/20 |
| Gunpowder Tree | `gtree` | Orchard | 3.00 | 0.49 | 0/20 |
| Joker Seed | `joker` | charm | 2.95 | 0.38 | 0/20 |
| Fireworks | `boom` | charm | 2.85 | 0.34 | 0/20 |
| Bloom Bomb | `bbomb` | charm | 1.80 | 0.39 | 0/20 |
| Pick Your Own | `pyo` | Orchard | 0.00 | 0.00 | 0/20 |

**Rare**

| Item | id | Kind | Depth | ± | Wins |
|---|---|---|---|---|---|
| Abacus | `abacus` | charm | 6.73 | 0.43 | 8/20 |
| Melon Fever | `fever` | charm | 6.03 | 0.41 | 4/20 |
| Stage Fright | `fright` | charm | 5.38 | 0.37 | 1/20 |
| Sweet Spot | `crit` | charm | 5.28 | 0.33 | 1/20 |
| Limbo | `limbo` | charm | 5.27 | 0.47 | 1/20 |
| Golden Apple Tree | `gapple` | Orchard | 5.15 | 0.45 | 2/20 |
| Blue Ribbon | `ribbon` | charm | 5.05 | 0.28 | 0/20 |
| Peregrine Falcon | `falc` | pet | 4.87 | 0.33 | 1/20 |
| High Wire | `wire` | charm | 4.68 | 0.42 | 0/20 |
| Full House | `crew` | charm | 4.67 | 0.40 | 0/20 |
| Rich Soil | `soil` | Orchard | 4.65 | 0.43 | 1/20 |
| Snowball | `snow` | charm | 4.63 | 0.51 | 3/20 |
| Old Oak | `oak` | charm | 4.58 | 0.41 | 0/20 |
| Close Enough | `close` | charm | 4.55 | 0.37 | 1/20 |
| Root Cellar | `cellar` | Orchard | 4.35 | 0.43 | 1/20 |
| Mimic | `mimic` | charm | 4.13 | 0.35 | 0/20 |
| Gobbler | `gobble` | charm | 4.07 | 0.34 | 1/20 |
| Kintsugi | `kintsugi` | charm | 3.93 | 0.33 | 0/20 |
| Hall Pass | `hpass` | charm | 3.85 | 0.31 | 0/20 |
| Terraces | `terr` | Orchard | 3.80 | 0.36 | 0/20 |
| Rich Mulch | `mulch` | Orchard | 3.80 | 0.38 | 0/20 |
| Brinkmanship | `brink` | charm | 3.78 | 0.31 | 0/20 |
| Hat Trick | `htrick` | charm | 3.73 | 0.33 | 0/20 |
| Pear Espalier | `espal` | Orchard | 3.60 | 0.38 | 0/20 |
| Tiki Bar | `tiki` | charm | 3.60 | 0.27 | 0/20 |
| Gourd Vine | `gourd` | Orchard | 3.53 | 0.35 | 0/20 |
| Dynamo | `dynamo` | charm | 3.53 | 0.33 | 0/20 |
| Triple Yolk | `tyolk` | charm | 3.28 | 0.29 | 0/20 |
| Bromeliad Bed | `brom` | Orchard | 3.15 | 0.35 | 0/20 |
| Séance | `seance` | charm | 2.95 | 0.30 | 0/20 |

**Fusion I**

| Item | id | Kind | Depth | ± | Wins |
|---|---|---|---|---|---|
| Treasure Hunter | `hunter` | pet | 6.50 | 0.54 | 9/20 |
| Change Ringing | `cring` | pet | 6.47 | 0.32 | 5/20 |
| Keepsake | `keep` | charm | 6.45 | 0.42 | 7/20 |
| Grand Finale | `gfin` | charm | 6.40 | 0.25 | 0/20 |
| Philosopher's Stone | `phil` | charm | 6.27 | 0.36 | 7/20 |
| Still Water | `still` | charm | 6.22 | 0.37 | 3/20 |
| Birdseed | `bseed` | pet | 6.15 | 0.34 | 1/20 |
| Greenhouse | `green` | charm | 6.10 | 0.50 | 4/20 |
| Wildfire | `wildfire` | charm | 6.03 | 0.27 | 2/20 |
| Golden Goose | `goose` | charm | 5.98 | 0.35 | 1/20 |
| Melon Mania | `mania` | charm | 5.90 | 0.41 | 2/20 |
| Avalanche | `aval` | charm | 5.88 | 0.55 | 4/20 |
| Snack Pack | `snack` | charm | 5.83 | 0.32 | 3/20 |
| Rottnest | `rottn` | pet | 5.82 | 0.38 | 4/20 |
| Smoothie | `smoothie` | charm | 5.82 | 0.31 | 1/20 |
| Seed Vault | `svault` | charm | 5.80 | 0.40 | 2/20 |
| Marmalade | `marm` | charm | 5.78 | 0.38 | 3/20 |
| Amphitheatre | `amph` | charm | 5.77 | 0.26 | 1/20 |
| Menagerie | `zoo` | pet | 5.75 | 0.29 | 2/20 |
| Bird of Prey | `bprey` | pet | 5.73 | 0.49 | 4/20 |
| Circus | `circus` | pet | 5.72 | 0.28 | 2/20 |
| Marathon | `marathon` | charm | 5.70 | 0.33 | 1/20 |
| The Mint | `mint` | charm | 5.70 | 0.37 | 4/20 |
| Cider Mill | `mill` | charm | 5.67 | 0.36 | 0/20 |
| Mockingbird | `mockb` | pet | 5.55 | 0.27 | 0/20 |
| Feeding Frenzy | `frenzy` | pet | 5.47 | 0.27 | 0/20 |
| Jam | `jam` | charm | 5.47 | 0.38 | 2/20 |
| Sharpshooter | `sharp` | charm | 5.43 | 0.39 | 2/20 |
| Four-Leaf Clover | `fourleaf` | charm | 5.15 | 0.33 | 1/20 |
| Skyscraper | `skyscr` | charm | 5.13 | 0.50 | 3/20 |
| Volcano | `volcano` | charm | 5.03 | 0.29 | 0/20 |
| Climbing Ivy | `ivy` | charm | 4.98 | 0.36 | 2/20 |
| All In | `allin` | charm | 4.92 | 0.27 | 1/20 |
| Hedge Fund | `hfund` | charm | 4.88 | 0.41 | 0/20 |
| Nectar | `nectar` | pet | 4.85 | 0.41 | 0/20 |
| Playground | `play` | charm | 4.83 | 0.30 | 0/20 |
| Carnival | `carnival` | charm | 4.67 | 0.41 | 2/20 |
| Dive Bomb | `dbomb` | charm | 4.42 | 0.46 | 1/20 |
| Gold Digger | `gdig` | charm | 4.40 | 0.35 | 0/20 |
| Butterfly Garden | `bfly` | pet | 4.37 | 0.36 | 1/20 |
| Zen Garden | `zen` | charm | 4.35 | 0.22 | 0/20 |
| Dawn Chorus | `dawn` | charm | 4.33 | 0.29 | 0/20 |
| Puffball Vine | `pufv` | Orchard | 4.32 | 0.20 | 0/20 |
| Big Bang | `bigbang` | charm | 4.30 | 0.38 | 0/20 |
| Bush Garden | `bushg` | Orchard | 4.27 | 0.44 | 0/20 |
| Crystal Cave | `ccave` | charm | 4.20 | 0.41 | 0/20 |
| Full Deck | `fdeck` | charm | 4.07 | 0.33 | 0/20 |
| Old Henhouse | `hhen` | Orchard | 4.05 | 0.36 | 0/20 |
| Honeycomb | `hcomb` | charm | 4.00 | 0.41 | 1/20 |
| Fortune Teller | `fortune` | Orchard | 3.97 | 0.48 | 1/20 |
| Citrus Blast | `citblast` | charm | 3.95 | 0.30 | 0/20 |
| Feast | `feast` | charm | 3.92 | 0.36 | 0/20 |
| Fondue | `fondue` | charm | 3.68 | 0.46 | 0/20 |
| Catapult | `cpult` | charm | 3.67 | 0.45 | 0/20 |
| Lizard Thicket | `lthick` | Orchard | 3.65 | 0.51 | 0/20 |
| Haunted Glasshouse | `hglass` | Orchard | 3.60 | 0.38 | 0/20 |
| Headliner | `headline` | charm | 3.57 | 0.40 | 0/20 |
| Alpha | `alpha` | charm | 3.53 | 0.45 | 1/20 |
| Cluster Bomb | `cluster` | charm | 3.35 | 0.38 | 0/20 |
| Fort Knox | `fknox` | charm | 3.20 | 0.30 | 0/20 |
| Harvest Festival | `hfest` | charm | 3.00 | 0.27 | 0/20 |
| Workshop | `wshop` | charm | 2.97 | 0.37 | 0/20 |

**Legendary**

| Item | id | Kind | Depth | ± | Wins |
|---|---|---|---|---|---|
| Heirloom | `heir` | charm | 5.90 | 0.38 | 2/20 |
| Stowaway | `stow` | charm | 5.63 | 0.47 | 4/20 |
| Cornucopia | `horn` | charm | 5.28 | 0.50 | 3/20 |
| Chimera | `chim` | charm | 4.75 | 0.34 | 1/20 |
| White Flag | `flag` | charm | 4.63 | 0.44 | 1/20 |
| Phoenix | `phoenix` | charm | 4.07 | 0.48 | 0/20 |
| Golden Rain | `grain` | charm | 3.95 | 0.31 | 0/20 |
| Limelight | `lime` | charm | 3.80 | 0.43 | 0/20 |
| Supernova | `nova` | charm | 3.73 | 0.39 | 0/20 |
| Passerby | `passer` | charm | 3.48 | 0.38 | 0/20 |
| The Splice | `splice` | charm | 3.13 | 0.38 | 0/20 |

**Cursed**

| Item | id | Kind | Depth | ± | Wins |
|---|---|---|---|---|---|
| Iron Pact | `ipact` | charm | 5.48 | 0.37 | 0/20 |
| Cracked Mirror | `cmir` | charm | 5.10 | 0.46 | 2/20 |
| Pressure Cooker | `pcook` | charm | 4.80 | 0.37 | 0/20 |
| Lights Out | `lout` | charm | 4.60 | 0.51 | 1/20 |
| Heart of Stone | `hstone` | charm | 4.33 | 0.48 | 1/20 |
| Tarot Deck | `tarot` | charm | 3.80 | 0.38 | 0/20 |

**Fusion II**

| Item | id | Kind | Depth | ± | Wins |
|---|---|---|---|---|---|
| Sanctuary | `sanct` | Orchard | 4.10 | 0.38 | 0/20 |


## Pet review (v1.177, 16 Dec): the 17 top skills, old against new

Setups `tools/bot/sPets.json`: each pet alone, the bot learning the top skill's branch first (`br`, new in `rbot.js`), 40 runs each on main (v1.176.4) and on v1.177; Technicolour and Pied Piper again at 100 runs. Mean depth; "top" = runs that learned the top skill.

| Pet, top skill | old | new | diff | wins old/new | top old/new |
|---|---|---|---|---|---|
| Caterpillar, Monarch | 5.51 | 5.69 | +0.18 | 3/4 | 25/27 |
| Bee, Queen Bee | 5.07 | 4.76 | -0.31 | 2/3 | 27/23 |
| Mole, Mole King | 4.90 | 4.64 | -0.26 | 1/1 | 28/21 |
| Hedgehog, Pincushion | 4.49 | 4.50 | +0.01 | 1/1 | 22/22 |
| Magpie, Master Thief | 5.51 | 5.17 | -0.33 | 5/4 | 31/28 |
| Ghost Bat, Full Moon | 4.41 | 5.09 | +0.68 | 2/4 | 24/28 |
| Flying Fox, Big Wings | 4.99 | 4.99 | 0 | 3/2 | 29/28 |
| Brushtail, Top Dog | 4.42 | 5.20 | +0.78 | 3/4 | 15/20 |
| Ringtail, Ringleader | 5.94 | 5.70 | -0.24 | 10/11 | 33/30 |
| Cockatoo, Vandal | 5.22 | 5.62 | +0.40 | 4/8 | 40/37 |
| Cockatoo, Headbanger | 5.03 | 5.47 | +0.43 | 0/3 | 26/31 |
| Lorikeet, Technicolour (100 runs) | 6.28 | 6.53 | +0.25 | 24/31 | |
| Falcon, Fastest Bird | 5.60 | 5.73 | +0.13 | 2/6 | 33/33 |
| Currawong, Pied Piper (100 runs) | 5.40 | 5.29 | -0.11 | 9/7 | |
| Bell Miner, Bell Tower | 5.29 | 5.31 | +0.02 | 5/2 | 28/30 |
| Quokka, Island Life | 5.62 | 5.28 | -0.35 | 4/3 | 37/35 |
| Ladybird, Seven Spot | 5.28 | 4.84 | -0.44 | 5/2 | 27/23 |
| All 680 runs | 5.26 | 5.29 | +0.03 | | |

Reading: the review is neutral overall. Noise is about ±0.4 at 40 runs; the two past it at 40 runs (Technicolour +0.70, Pied Piper -0.86) settled to +0.25 and -0.11 at 100. The weakest pets before (Ghost Bat, Brushtail) moved up to the middle. No cuts. The Lorikeet is the strongest pet alone with or without the change (6.3 to 6.5 against about 5.3), as is the Ringtail at 5.7 to 5.9 (the user's note of 10 Dec already calls it too strong); both are for the pet balance pass, not this change.

## Pet balance pass (v1.178, 16 Dec)

100 runs a setup, setups in the scratchpad's `sPB.json` style: `loriN/r` starts with N lorikeets and bans more (`ban:['lori','circus']`), learning Rainbow first; `free` may buy more. The bot now records stack copies (`qs`). No pet: 4.08 (5 wins).

| Setup | v1.177 | v1.178 | wins old/new |
|---|---|---|---|
| Lorikeet ×1, Technicolour | 6.14 | 5.81 | 17/11 |
| Lorikeet ×3, Technicolour | 6.78 | 6.82 | 42/48 |
| Lorikeet ×5, Technicolour | 7.20 | 7.38 | 55/66 |
| Lorikeet ×1, Squabble | 5.14 | | 3 |
| Lorikeet ×3, Squabble | 6.47 | | 26 |
| Lorikeet ×5, Squabble | 7.37 | | 75 |
| Lorikeet free, Technicolour | 6.28 | 6.49 (cap only) | 26/27 |
| Ringtail, Grip | 5.32 | 5.24 | 6/6 |
| Ringtail, Drey | 5.91 | 5.57 | 19/9 |
| Ringtail, Family | 5.66 | 5.34 | 20/8 |
| Brushtail, Raider | 4.93 | 4.76 | 7/10 |
| Brushtail, Night Shift | 4.84 | 4.96 | 6/9 |
| Brushtail, Tame | 5.02 | 5.34 | 11/8 |

Reading: one lorikeet with Technicolour was the outlier (6.14, a 4-coin common), not the stack; one copy alone with Squabble is 5.14. Technicolour now caps the Wildcard by size (5 with one lorikeet, a size more each, any with 5) and pays ×1.1 a lorikeet instead of ×1.25 (cap alone: 5.91, 6.94, 7.24), so the climb from one copy to five is steeper, as the user asked (a stack of 5 is hard to get). Bot setups start with the whole stack at depth 1, so the 5-copy rows overstate real runs (free runs reach 5 copies in 3 to 10%). Possums (the user's note of 10 Dec, sizes split at 4/5): the Ringtail falls from 5.63 to 5.38 across its branches, the Brushtail rises from 4.93 to 5.02; both sit by the pet mean (5.29). The Brushtail is still the lower of the two: v1.178.1 (the user, 16 Dec): every 7 drops instead of 8, not measured. The Ringtail's countdown badge still counted from 5 after v1.173.1 made it every 6; fixed.

## Passerby (v1.177.1, 16 Dec)

The user's note of 10 Dec: the Ringtail made it pointless. Measured used (`tools:true`, 100 runs, v1.177): Passerby 5.96 (22 wins), no item with the same bot 4.18 (6 wins). So it was never weak when used; the overlap with the possums was the problem. v1.177.1 gives it no charm slot and Curiosity (the cat ripens a fruit with no twin up to the nearest bigger size in the jar), and fixes two old faults: the cat never drew, and a twin wedged between bigger fruit never merged. Used, 100 runs: 6.85 (44 wins), up from 5.96 (22 wins); no item 4.18. It is now the strongest Legendary measured (Heirloom 5.90 and Stowaway 5.63 were measured unused, without tools), which suits a 15-coin rare that has to be pressed. If it plays too strong: 8 charge instead of 6.

## Whole builds (26 Dec, v1.233.2)

`tools/bot/builds.js`, 41 builds, 6 jars each, from a pile four jars old. Numbers per build: `docs/synergy-map.md`. For the balance step, nothing changed yet:

- **An empty jar was the wrong test for height.** The pile stays for the whole run. After four plain jars about 69% of merges are made with the pile at the gold line, so High Wire alone is worth about ×1.8 to ×2.1 there. In an empty jar it is worth nothing. All `jar.js` numbers for height items are too low.
- **Cornucopia is the engine to watch.** With Rich Soil and Weeding a jar lasted 68 drops, not 24 (×14.9). With Finisher and Rich Soil, 53 drops (×10.9).
- **Strong together, ordinary alone:** Shake with Tremor, Battery, Overdrive and Crowd Pleaser (×18.7, none over ×2 alone), Iron Pact with Stage Fright (×10.5), Rabbit's Foot with the chance charms (×10).
- **Little or nothing even in their own build:** Blue Cheese and Ice Sculptor (×0.74 with Mushroom Ring and Frost Pocket), Kintsugi (×1.04, almost never fires), Clean Plate from an old pile (×1.12).
- **The bot's habit:** it drops everything on its twin, so special fruit merge before they do anything. `w:'plant'` fixes that for builds. Older numbers for the variant Orchard items carry the fault.

## Difficulty curve, curses and contracts (28 Dec, v1.260)

Classic Jar, seeded, pets, tools, aimed Booms, the three bots on the same seeds. Interactive on the wiki's Balance page (`tools/bot/graph.py`). Raw runs: `tools/bot/res-2026-12-28-*.json`. **Whole-run numbers made between v1.233.1 and this pass are too low:** the bot stopped at a crate when its slots were full and the run counted as lost (fixed in `rbot.js`; players were never affected).

**Depths reached today, 120 seeds each (about 0.3 either way, 0.2 for the beginner):**

| Bot | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |
|---|---|---|---|---|---|---|---|---|
| Strong | 5.4 | 5.4 | 4.6 | 4.5 | 4.1 | 4.0 | 3.6 | 3.4 |
| Average | 5.2 | 4.9 | 4.5 | 4.5 | 4.0 | 4.1 | 3.5 | 3.3 |
| Beginner | 2.2 | 2.2 | 2.0 | 2.0 | 1.9 | 1.9 | 1.6 | 1.5 |

- Harder in steps, not in a curve: 1 to 2, 3 to 4 and 5 to 6 add almost nothing.
- Strong and average runs end mostly on boss jars, from depth 5 (a quarter to a third lost). Beginners end on normal jars at depths 2 and 3, where there is no curse.

**Curses on whole runs** (60 seeds, strong and average, R1, 5 and 8): none at all +0.27 depths (0.16 either way); mild at depths 1 and 2, medium 3 to 5, hard from 6: +0.29. So the order does as much as taking them out. One boss jar at a time (345 jars a curse) no curse costs more than 0.8 drops: Slugs, Locusts, Earwigs 0.7 to 0.8, Overgrowth and Scale 0.5, most others nothing the bot can show.

**Easier starts at Ripeness 1 to 3** (50 seeds a bot, change in depths, all three Ripenesses together):

| Change | Strong | Average | Beginner |
|---|---|---|---|
| Mild curses, 2 more coins and 1 more charm in the shop | +0.9 | +0.7 | +0.3 |
| Targets 15% lower | +0.4 | +0.5 | +0.8 |
| 2 more coins a jar | +0.6 | +0.5 | +0.1 |
| 2 more drops a jar | +0.4 | +0.3 | +0.2 |
| Mild curses only | +0.6 | +0.2 | -0.1 |
| 1 more charm in the shop | +0.3 | +0.1 | +0.1 |

**The mix** (targets 15, 10, 5% lower and 2, 1, 0 more coins at R1, 2, 3, mild curses at R1 and 2, harder curses later from R3; 50 seeds): strong 6.5, 6.0, 4.7, 4.6, 4.3, 4.2, 3.6, 3.6; average 6.1, 5.7, 4.7, 4.7, 4.2, 3.9, 3.7, 3.6; beginner 2.9, 2.9, 2.2, 2.0, 1.8, 1.7, 1.5, 1.5. R1 and 2 work, R3 is then a cliff, the top stays flat.

**The easier start, final, in the game since v1.262** (the mix, but R3 has targets 10% lower and 1 more coin; R3 on 80 seeds, the rest from the mix, whose rules are the same there):

| Bot | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |
|---|---|---|---|---|---|---|---|---|
| Strong | 6.5 | 6.0 | 5.3 | 4.6 | 4.3 | 4.2 | 3.6 | 3.6 |
| Average | 6.1 | 5.7 | 5.0 | 4.7 | 4.2 | 3.9 | 3.7 | 3.6 |
| Beginner | 2.9 | 2.9 | 2.4 | 2.0 | 1.8 | 1.7 | 1.5 | 1.5 |

R3 against today: strong +0.68 (0.42 either way), average +0.46 (0.35), beginner +0.37 (0.28). The cliff is gone. The top is still flat, so a climb that gets steeper needs harder R6 to 8, not an easier start (`docs/ripeness-8-plan.md`).

**Contracts, one jar with and without** (about 300 normal jars each, depths 2 to 8, average bot; drops it costs, then how many more jars in 100 are lost):

| Contract | Drops | More lost | Pays |
|---|---|---|---|
| Short Day | 6.1 | 9 | 4 coins |
| Big Game | 4.4 | 14 | wooden crate |
| High Bar | 4.2 | 11 | 5 coins |
| Rubble | 3.7 | 11 | wooden crate |
| Overwatered | 3.1 | 7 | 3 coins |
| Looking Glass | 3.1 | 6 | 3 coins |
| Earwigs | 1.7 | 6 | seed level |
| Sticky Fingers | 1.2 | 4 | seed level |
| Overgrowth, Locusts, Slugs, Scale, Aphids, Hermit Crab, Blight | 0.9 to 1.2 | 2 to 3 | 3 to 5 coins, seed level or crate |
| Mealybugs, Crown Rot, Worms | 0.7 to 0.8 | 1 | 4 coins, 2 coins + 1 an Orchard item |
| All the others | 0.5 or less | 0 | |

- Free for the bot for a reason that does not hold for a person: Blindfold, Bramble and Fruit Bats (it never looks at the Next box or the view), Rush Job (it never waits).
- Signing on whole runs (strong bot, 60 seeds, wins signing none / all / only the easier ones): R1 12 / 23 / 18, R5 1 / 2 / 1, and half the R5 runs that signed everything ended on a contract jar. Overall pay is right.
- In the game since v1.262: up: Overwatered 3 to 5 coins, Short Day 4 to 5, Looking Glass 3 to 4, Big Game a crate and 2 coins. Down: Aphids 5 to 4, Cuckoo and Gall Wasp 4 to 3, Cross-Pollination a seed level to 3 coins.

## Golden Fry (v1.268, 29 Dec)

`tools/bot/jar.js`, one jar at depth 3, 40 shared seeds, against no items (205 points). One jar, so nothing about runs or coins.

| Held | Score |
|---|---|
| Small Fry | ×1.31 |
| Small Fry and Golden Berry, unfused | ×1.32 |
| Golden Fry at ×2 (the first idea) | ×1.38 |
| **Golden Fry at ×3 (in the game)** | **×1.76**, 1.35 gold fruit a jar |
| with Horseshoe | ×1.90, 2.7 gold fruit |
| with Hallmark | ×1.89 |
| Bite Size, Small Fry and Golden Berry | ×2.03 |
| Bite Size and Golden Fry | ×2.95 |
| Others from two Commons: Marathon, Sharpshooter, Jam | ×2.09, ×2.44, ×2.99 |

The user (28 Dec): a fusion's power should follow how hard it is to get, so one from two Commons sits lowest. Both halves offered in the shop at least once in a run (the wiki's odds for one charm multiplied, no crates, no steering): two Commons 66%, Common and Uncommon 28%, two Uncommons 12%, Common and Rare 7%, Uncommon and Rare 3%.

**Three and four items (the user, 1 Jan 2027): no step of their own. Weaker or stronger by the rarity of the parts and how likely it is to get them all.** Same odds, every part multiplied (two Rares 0.8%, a Legendary only comes from crates, so those stay above):

| Fusion | Parts | All offered in a run | Strength to aim for |
|---|---|---|---|
| Auction House | C, C, U | 23% | between Common and Uncommon, and two Uncommons |
| Fruit Platter | C, C, U, U | 8% | as Common and Rare |
| Growing Season | U, U, U | 4% | as Uncommon and Rare |
| Pinball Machine | C, U, R, and Slingshot held | 2% | between Uncommon and Rare, and two Rares |
| Happy Hour | C, U from the Orchard, R | 2% | the same |

The parts also take 3 or 4 slots until they are fused, so at equal odds the one with more parts gets a little more.

## The first four variant charms (v1.270, 29 Dec)

`tools/bot/jar.js`, one jar at depth 3, 30 to 40 shared seeds. For Glass and Balloons the bot was made to aim (drops a bigger fruit on a Glass, sends a Balloon up beside its twin). Growth is Mult gained in one jar, kept for the run.

| Held | Growth a jar |
|---|---|
| Pip Collector (no Orchard item needed) | +0.19 |
| Compost with Bramble Hedge and Holly Bush | +0.14 |
| Vintage | +0.08 |
| Smash Hit, one Glass source, then two | +0.16, +0.22 |
| High Flyer, two Balloon sources | +0.15 |
| Cactus Garden, one Thorny source | +0.16 to +0.17 |
| Cactus Garden, two sources, then with Briar Patch | +0.28, +0.60 |

- At +0.15, Smash Hit made +0.10 to +0.13 and High Flyer +0.09, below charms that need no aim, so both went to +0.25 (aimed items a little higher, the user, 27 Dec).
- Double Bubble fires about 0.3 times a jar with two sources: a twin has to come within 5 drops. ×4 gave +2% to a jar, so it is ×8. A player who holds a Balloon back will see it more.
- To watch: Cactus Garden with Briar Patch, the fastest of the four.
- Not measured: whole runs.

## Still to measure (the next balance window)

0. **Items that take skill (the user, 27 Dec):** the Slingshot, the Paring Knife and others that must be aimed or timed "need to be a little higher", since using them takes an action that can fail. Set them by hit rate from real runs (`tools/synergy/plays.js`, "TOOLS": share of a target a try and a hit), not by the bot, which hardly aims them.
1. Read the item sweep above; re-run the outliers at 100 runs (`node rbot.js` with a setups file of just those) before changing anything, since 20 runs carry about ±0.4.
2. `sF2.json`, 40 runs: each v1.175 fusion against its parts (Fusion II must beat its two Fusion Is; Wheel of Fortune and Supercell are the likeliest to be too strong; Sanctuary measured 6.36 against Bush Garden 6.29 in v1.173, so it needs a buff).
3. `sT.json`, 20 runs: tools and active charms (the item sweep never uses them, so they read as weak there).
4. Then propose the changes to the user (list first), apply, and re-measure only what changed.

## Chameleon rework (v1.181, 16 Dec)

The run bot (`tools/bot`, 60 runs a setup, no pets), the old build (main, v1.180.4) against the new, mean depth reached (standard error about 0.2):

| Setup | Old | New |
|---|---|---|
| None | 3.82 | 4.26 |
| Chameleon Plum | 3.74 | 4.12 |
| Kaleidoscope Rose | 4.01 | 3.92 |
| Lizard Thicket | 3.47 | 3.89 |
| Chameleon Plum + Mimic | 3.44 | 3.81 |

- The two None rows are the same game (0.44 apart): that is the noise. Against its own baseline every setup is within noise in both builds, so the rework is neither too strong nor a trap for the bot.
- The bot does not play for the mood (it never keeps the pile high for the red ×3), so a player who does will get more out of it than these rows show. Watch for a Chameleon build that lives at red: if it is too strong, lower red to ×2.5 or count the disguise from the second biggest fruit.
- Raw results: the session scratchpad only (not kept).

## Chameleon stays a Chameleon (v1.181.1, 16 Dec)

The fruit a Chameleon merge makes is a Chameleon too (the user). Run bot, 60 runs a setup, no pets, v1.181 (main) against v1.181.1 (standard error about 0.2):

| Setup | v1.181 | v1.181.1 |
|---|---|---|
| None | 3.81 | 4.07 |
| Chameleon Plum | 4.15 | 4.62 |
| Lizard Thicket | 4.06 | 4.06 |
| Chameleon Plum + Mimic | 3.77 | 4.43 |

- Pooling the four no-item runs of 16 Dec (3.82, 4.26, 3.81, 4.07: about 3.99), Chameleon Plum went from about +0.15 (v1.181) to about +0.6 (v1.181.1): a real gain, about 2.5 standard errors. That puts it among the good commons, not an outlier: in the 15 Dec sweep the best commons were +0.9 to +1.7 over their baseline (Drollery, Pip, Hot Streak, Glass).
- Lizard Thicket did not move (its Chameleons are a smaller share among its Thorny and Bramble Lizard fruit). Mimic with it gained the most (+0.66), as expected: every Mimic merge now leaves a Chameleon.
- The bot still does not play for the mood, so a player can get more.

## Real runs, the export of 26 Dec

213 finished runs from 17 Nov to 26 Dec, two players, about 70 game versions, 35 wins (26 at Ripeness 1, none at Ripeness 8). 191 ended out of drops, 11 over the line, 11 were quit. The export itself is never committed (account data).

Held at the end, wins out of runs: Cash Out 21 of 46, Blender 16 of 29, Free Sample 15 of 27, Grafting Vine 14 of 18, Ripen 12 of 23, Bloom 9 of 10, Beehive 8 of 12, Greenhouse 8 of 9, Ladybird 8 of 19. Pairs: Cash Out with Free Sample 10 of 11, Cash Out with Grafting Vine 9 of 9, Blender with Cash Out 9 of 13, Free Sample with Grafting Vine 8 of 10. **Read with care:** a long run holds more items whatever they do, and the versions differ.

**What a record has:** final charms, Orchard, tools, upgrades, seeds, depth and jar, boss, curses, contract, target, last jar's score, total, coins, Ripeness, starting jar, version, tool uses, skips.

**What it lacked:** when each item was picked up, the score and target of every jar, what was fused or sold and when, how far a charm had grown, bag items used, what the shop offered. Since v1.234 all of it is in `runlog` (`ARCH.md` "The run's diary"), for runs begun after the update and once the rules are published.

**These numbers miss a kind of loss:** the old rules refused every run ended by a boss's own way of winning (The Negative's race, the Grandmaster's checkmate, Helix's and Spawn's bars, Spawn's toads), so those bosses look easier here than they are.

## Fourth five bosses, old against new (v1.242, 27 Dec)
The same way: v1.241 against v1.242, 84 jars each (depths 1 to 8), jars lost in %. Items for the builds: Swarm helps `sbush`, feeds `treat,smaple,monst`. Taxman `haunt,wisp`, `prosp,mtree,monst`. Pruner `rgard`, `monst` and Wildcards (`vine`). Thief `glade`, `prosp,cplum`. Auditor `cplum`, `treat,tstem`. No script errors.

| Boss | Plain, old | new | Helps, old | new | Feeds, old | new |
|---|---|---|---|---|---|---|
| The Swarm | 4 | 1 | 0 | 1 | 2 | 1 |
| The Taxman | 8 | 10 | 14 | 10 | 7 | 8 |
| The Pruner | 35 | 32 | 38 | 36 | 35 | 44 |
| The Thief | 36 | 41 | 41 | 38 | 25 | 30 |
| The Auditor | 0 | 1 | 0 | 0 | 0 | 4 |

- **None is easier beyond chance:** the widest gap that way is 6 jars only the old one lost against 2. The Pruner fed with his fruit is harder: 12 jars only the new one lost against 4.
- **The Swarm and The Auditor stay soft for the bot** (1 to 4% lost). The eggs, the tag and the receipt ask a person to change plans, and the bot plays on as if they were not there, so it can not say how they feel. To judge by playing.

## Two finals, old against new (v1.243, 27 Dec)
The Reaper and Spawn made harder (the user: both beat the bot less than an average depth 7 boss). v1.242.2 against v1.243, the same 137 saved builds of depths 5 to 8 put on depth 8, with the target cut (to 50% for The Reaper, 30% for Spawn) so the bot loses about half. **So compare old with new here, never these numbers with other bosses'.** 252 jars plain, 126 with his fruit (Reaper `ggraft,monst`, Spawn `glade,smaple`). No script errors.

| Boss | Plain, old | new | Feeds, old | new |
|---|---|---|---|---|
| The Reaper | 58 | 63 | 57 | 61 |
| Spawn | 50 | 56 | 44 | 47 |

- **Beyond chance on the plain jars:** The Reaper 21 jars only the new one lost against 8, Spawn 20 against 7. With their fruit the gaps are smaller (9 against 4, 8 against 5): too few jars to be sure.
- **The moves as first listed did nothing:** The Reaper 58 to 60, Spawn 50 to 50. A fruit taken or shrunk is room in the jar. So a fruit The Reaper takes costs a drop too, and Spawn spits every 3 drops (was 5), each turn of it worth 5%, with his toxin at 2% and his toads at 4% (from 1.5 and 3).
- **Tried for Spawn, 168 jars each (old 49):** toxin 2% and toads 4%: 54. Limit of 20 toads: 52. 1 toad in 3 strikes: 51. Toads 4% and 1 in 3: 49. The spit at 8% instead of 5%: the same.
- The bot does not try to merge the fruit he wants or spits on, so a person who does should lose less than this. To judge by playing.

## Night sweep of the new items, and fixes tried (30 to 31 Dec, v1.285, built in v1.286)
Whole runs, Ripeness 1 unless said, items held from the first jar, no pets, the same seeds for all. 144 setups (`tools/bot/night2`) with 15 runs, both ends of the list with 30. Results per seed: `tools/bot/res-2026-12-31-night2.json`. "Against nothing" is depths, seed by seed. Nothing held won 2 of 30.

| Held | Wins | Against nothing |
|---|---|---|
| Golden Delicious, Gold Standard, Magpie | 19 of 30 | +1.5 ±0.4 |
| Egg Hunt, True Colours | 17 of 30 | +1.3 ±0.3 |
| Confetti Cannon, True Colours | 13 of 30 | +1.3 ±0.3 |
| Confetti Cannon | 11 of 30 | +0.9 ±0.3 |
| Jack-in-the-Box, High Wire | 10 of 30 | +0.8 ±0.4 |
| Stowaway | 14 of 30 | +0.6 ±0.4 |
| Egg Hunt / Chameleon Plum / Disco Ball / Stunt Double | 5 to 8 of 30 | +0.5 ±0.3 each |
| Climbing Ivy, Jack-in-the-Box, Northern Lights, True Colours | 18, 15 and 2 of 25 on Ripeness 1, 2 and 8 | |
| Breathing Room, 3 charms at most (nothing at 3 at most) | 3 of 15 (1 of 15) | +0.2 (-1.6) |
| Three ordinary charms (Hall Pass, Juicer, Honey) | 1 of 15 | -0.2 ±0.5 |
| Devilled Eggs / The Splice / Rock Candy / Venus Flytrap | 1 or 2 of 30 | -0.4 to -0.6 ±0.35 |
| Lemonade | 3 of 30 | -0.8 ±0.3 |
| Technically a Berry | 1 of 30 | -0.8 ±0.3 |

- **Do not trust the first 15 runs of a leader:** on 15 new seeds Stunt Double, Disco Ball, Egg Hunt alone, Chameleon Plum and Northern Lights with High Wire fell from about +1.2 to about 0. A fix tried only on the seeds where an item was lucky looks better than it is.
- **The gold set needs all three:** Golden Delicious alone 0, with Magpie +0.6, with Gold Standard 0. Left as it is (a Rare and two Uncommons).
- **The build of four has no one culprit:** without Northern Lights -0.9 ±0.4, without any other one 0.3 or less.

| Fix tried | Wins, before and after | Depths | |
|---|---|---|---|
| Confetti Cannon: the Cherry is a Chameleon half the time | 11 to 5 of 30, with True Colours 13 to 12 | -0.7 ±0.35, -0.5 ±0.3 | **Built, v1.286** |
| Lemonade gives a gold Apple | 3 to 4 of 30 | +0.6 ±0.2 | **Built, v1.286, stays Uncommon (the user)** |
| Gold Standard up to +3 | 19 to 13 of 30 | -0.3 ±0.1 | Works, not built |
| Fruit in the air does not hold the gold line, Jack-in-the-Box and High Wire | 10 to 8 of 30 | -0.5 ±0.3 | Not sure, not built. No effect on the build of four |
| A Spirit gains ×0.5 each time it grows | 4 to 5 of 30 | +0.3 ±0.2 | Not sure |
| High Wire and Climbing Ivy ×2.5; red Chameleons ×2.5; Magpie +0.5; True Colours up to +3; Rock Candy and Venus Flytrap grow every 2 | | about 0 | No effect with this bot, which seldom stacks high |

### Stacking high on purpose (31 Dec)

One jar, 8 seeds, a bot that keeps its pile at the gold line (most merges happen with the pile there). Score against the same jar with nothing held. The last column is the set with that one item taken out. Rough numbers: they show which item carries a set, not small gaps. Chameleons still shared one colour here (before v1.287).

| Set | Score | With one taken out |
|---|---|---|
| Climbing Ivy, Jack-in-the-Box, Northern Lights, True Colours (the user's build) | ×21.4 | Ivy ×5.8, Northern Lights ×12.8, Jack-in-the-Box ×16.4, True Colours ×19.0 |
| Egg Hunt, High Wire, True Colours | ×11.0 | Egg Hunt ×1.9, High Wire ×5.8, True Colours ×9.2 |
| Disco Ball, High Wire, True Colours | ×8.6 | Disco Ball ×1.9, High Wire ×4.6, True Colours ×6.7 |
| Jack-in-the-Box, High Wire, True Colours | ×7.5 | Jack-in-the-Box ×1.9, High Wire ×2.6, True Colours ×5.5 |
| Northern Lights, High Wire, Helium | ×6.6 | Northern Lights ×1.9, High Wire ×3.0, Helium ×7.0 |

| Change tried | The user's build | Egg Hunt | Disco Ball | Jack-in-the-Box | Northern Lights |
|---|---|---|---|---|---|
| None | ×21.4 | ×11.0 | ×8.6 | ×7.5 | ×6.6 |
| Red Chameleons ×2.5 | ×18.8 | ×9.8 | ×7.7 | ×6.7 | ×5.8 |
| High Wire and Climbing Ivy ×2.5 | ×18.3 | ×9.5 | ×7.5 | ×6.4 | ×5.6 |
| Fruit in the air does not hold the gold line | ×18.9 | | | | |

- Alone, stacked high: Egg Hunt ×4.5, Climbing Ivy ×4.4, Disco Ball ×3.3, Northern Lights ×2.8, Jack-in-the-Box ×2.2, High Wire ×1.9.
- **The high pile is the build:** red Chameleons (×3) and High Wire or Climbing Ivy (×3) reward the same pile, so they multiply. No one number fixes that: each cut takes about an eighth. None built.

### Each Chameleon its own colour (v1.287, 31 Dec), old against new

Whole runs, 30 seeds, the same for both, held from the first jar (average bot, no pets, no tools). Over all seven sets: -0.08 ±0.07 depths. Nothing got clearly weaker or stronger, so no number was changed.

| Held | Wins of 30 | Depths, new against old | New against nothing held |
|---|---|---|---|
| Nothing | 5 to 4 | 0 | |
| Chameleon Plum | 3 to 3 | -0.2 ±0.2 | +0.7 ±0.4 |
| Kaleidoscope Rose | 3 to 4 | +0.2 ±0.15 | +0.5 ±0.4 |
| Northern Lights | 5 to 5 | 0 ±0.25 | +0.8 ±0.4 |
| Disco Ball | 4 to 2 | -0.1 ±0.1 | +0.5 ±0.4 |
| Chameleon Plum, High Wire | 3 to 2 | -0.1 ±0.2 | +0.7 ±0.3 |
| Egg Hunt, True Colours | 16 to 11 | -0.2 ±0.2 | +1.8 ±0.4 |
| Climbing Ivy, Jack-in-the-Box, Northern Lights, True Colours | 21 to 16 | -0.1 ±0.15 | +1.7 ±0.4 |

One jar, stacked high on purpose (as above), score against nothing held: the user's build ×21.4 to ×19.0, Egg Hunt's set ×11.0 to ×9.9, Disco Ball's ×8.6 to ×7.7, Jack-in-the-Box's ×7.5 to ×6.9, Northern Lights' ×6.6 to ×6.4. About a tenth less for the tall Chameleon builds.

To judge by playing, not by this: anything aimed or timed (Venus Flytrap, Rock Candy, Devilled Eggs), and Technically a Berry with more Berry charms (beside Berry Picker and Jam it added nothing). Not covered: Boarding School, higher levels of Hybrid Vigour and Toolshed.

## The twelve hybrids (v1.279, 30 Dec)

One jar (`jar.js`, 24 seeds, no charms), every 4th drop forced to be that fruit, against a jar with none. A bot that does not aim. Each lands near the variants it is made of, so none was changed.

| Fruit | Score | For comparison, same rate |
|---|---|---|
| Painted Egg | ×2.12 | Chameleon ×1.91, Party Popper ×2.14 |
| Pomegranate | ×1.28 | Seedpod ×1.03, Double Yolk ×1.06 |
| Pip Ghost | ×1.15 | Ghost ×0.98 |
| Doppelgänger | ×1.14 | Ghost ×0.98 |
| Autumn Leaf | ×1.11 | |
| Amethyst | ×1.09 | |
| Twin Spirits | ×1.03 | |
| Hot Air Balloon | ×1.02 | |
| Barbed Wire, Chandelier, Mousetrap | ×1.01, ×1.00, ×1.00 | |
| Conker | ×0.77 | Thorny ×0.83 (thorns pay through Cactus Garden and Briar Patch) |

The Splice, any double (v1.279) against its four (v1.278), 20 seeds, two variant items held: ×0.94 / ×1.03, ×1.17 / ×1.18, ×1.02 / ×1.02, ×1.01 / ×0.99, ×1.00 / ×1.00 (new / old). No change in strength.

## Odd Couple passes variants on (v1.281, 30 Dec)
`jar.js`, 24 shared seeds, against the same Orchard without it.

| Orchard | Score | Passed on, a jar | Pairs, a jar |
|---|---|---|---|
| Mutagen, Haunted Orchard, Seedpod Tree | ×1.11 | 8.0 | 1.38 |
| Haunted Orchard, Chameleon Plum | ×1.12 | 6.2 | 0.62 |
| Mutagen | ×1.02 | 4.2 | 0.08 |
| One variant only | ×0.96 (Thorny) to ×1.03 | 1.1 to 5.1 | 0 |

Before: 3 pairs in 24 jars, ×0.98 to ×1.00.

## The twelve hybrid fusions (v1.280, 30 Dec)
`tools/bot/jar.js`, one jar at depth 3 from empty, 24 shared seeds, against holding nothing. No whole runs yet.

| Fusion | Score | Its two halves together |
|---|---|---|
| Egg Hunt | ×1.72 | ×1.31 |
| Stunt Double | ×1.52 | ×1.30 |
| New Leaf | ×1.48 | ×1.34 |
| Grenadine | ×1.11 | ×1.03 |
| Trail Mix | ×1.05 | ×1.01 |
| Spirit Level | ×1.04 | ×1.02 |
| One Basket | ×1.02 | ×1.01 |
| Horse Chestnut | ×1.00 | ×1.00 |
| Rock Candy | ×0.99 | ×1.03 |
| On the Fence | ×0.91 | ×1.01 |
| Opera House | ×0.90 | ×0.95 |
| Cheese Board | ×0.88 | ×0.94 |

- **The three with a Chameleon lead** (a plain Chameleon is strong alone too). Egg Hunt is above Confetti Cannon (×1.67).
- **The Thorny ones score below an empty build alone.** Their pops count as merges now, but the bot held none of the charms that pay for a pop (Cactus Garden, Briar Patch, Ashes). With the new rule Sleepy Hollow is ×0.94 (was ×0.90), Venus Flytrap ×0.93 (was ×0.91).

## Batch 7 of the 64 ideas (v1.283, 30 Dec)
One jar at depth 3 from empty, 24 shared seeds, an average bot that does not aim (`jar.js`, with Cuttings' pick made and Egg Timer used whenever it is charged). Still Life also on a pile four jars old, 12 seeds (`builds.js`), because an empty jar has few big fruit.

| Charm, with | Against the same without it |
|---|---|
| Breathing Room alone (4 empty slots, ×3) / with Juicer + Chain Reaction (2 empty, ×2) | ×2.91 / ×1.97 |
| Breathing Room with Stowaway (4 empty, counted twice: ×9) | ×8.79 |
| Cuttings on Juicer / on Chain Reaction / on Still Life (empty jar) | ×1.56 / ×1.14 / ×1.01 |
| Egg Timer alone / with Chain Reaction | ×1.16 / ×1.33 |
| Still Life, empty jar / full pile / full pile with Rich Soil | ×1.04 / ×1.62 / ×1.39 |

Egg Timer rang 43 times in 24 jars, mostly at ×3.5 to ×4.5. The bot spent only 25 of them before the jar ended and never held one for a big merge, so a person gets more.

Whole runs, 24 shared seeds, average bot, held from the start, no pets (`rbot.js`): Breathing Room reached depth 5.25 with 1 win(s), Full House 6.04 with 6, Still Life 5.42 with 4, nothing 5.06 with 3. The bot fills every slot, which switches Breathing Room off, so its number says little: it needs a player who keeps slots empty.

To judge in play: Breathing Room with two or three charms and Stowaway, and whether Egg Timer's 10 seconds feel right.

## Batch 6 of the 64 ideas (v1.282, 30 Dec)
`tools/bot/jar.js`, one jar at depth 3 from empty, 24 shared seeds (16 for the Legendaries), an average bot that does not aim for any of them.

| Charm, with | Against the same without it |
|---|---|
| Upside-Down Cake alone / Cherry Orchard / Small Fry + Nursery | ×3.86 / ×4.65 / ×5.91 |
| Upside-Down Cake, Honey + Crumbs + Juicer (points from charms are not turned over) | ×2.08 |
| Upside-Down Cake, Rich Soil + Weeding / those + Heavyweight | ×1.67 / ×1.27 |
| Other Legendaries alone: Cornucopia / Stowaway / Heirloom | ×2.35 / ×1.70 / ×1.22 |
| Stowaway, Honey + Crumbs + Juicer | ×2.50 |
| Stepladder alone / with Chain Reaction | ×1.52 / ×1.65 |
| Technically a Berry alone / Berry Picker + Jam / those + Citrus Grove | ×1.00 / ×1.64 / ×1.89 |
| Golden Delicious alone / Gold Standard + Magpie | ×1.08 / ×1.53 |
| Underdog alone / Weeding | ×1.30 / ×1.94 |
| Antiques Fair with Rainy Day Fund, Juicer and Honey, all at their first price | ×1.52 |
| First Pancake | ×1.12 in its first jar, one seed level kept for good |
| Musical Chairs alone / with Underdog | ×1.00 / ×1.05 |
| Rainy Day Fund, Lemonade | not in this test: one pays when sold, the other needs a boss |

Whole runs, 24 shared seeds, average bot, held from the start, no pets (`rbot.js`): Upside-Down Cake reached depth 6.07 with 3 wins, Stowaway 6.86 with 12, Cornucopia 6.25 with 6, nothing 5.38 with 2. So the big number in one bare jar does not carry a run: points from charms and seeds are not turned over, and the bot does not build around it. No change made.

To judge in play: Upside-Down Cake with a small fruit build, Technically a Berry with Berry Picker and Jam, and how often Lemonade pays.
## Batch 5 of the 64 ideas (v1.278, 30 Dec)
`tools/bot/jar.js`, one jar at depth 3 from empty, 24 shared seeds, a bot that does not aim for variants. "Grew" is what a jar adds for the rest of the run. No whole runs yet.

| Charm, with | Against the same without it | Grew in a jar |
|---|---|---|
| Breeder's Licence, Mutagen + Seedpod Tree + Haunted Orchard | ×1.50 | |
| Breeder's Licence, Seedpod Tree + Balloon Vine | ×1.29 | |
| Herbarium, the two / the three Orchard items | ×1.19 / ×1.17 | +×0.17 / +×0.30, once a run for each kind |
| Parasitic, the two / the three | ×1.09 / ×1.05 | +×0.03 |
| Odd Couple, the two / the three | ×1.00 / ×0.98 | it fired 3 times in 24 jars: rare for a bot that does not aim |
| Low Profile | ×1.12 | +0.05 left at the end of a jar |
| Practice Makes Perfect | ×1.07 | first jar only, it grows with the run's merges |
| Shopping List | ×1.04 | +0.15 in 19 of 24 jars |
| Beckoning Cat, Lucky Clover / Double or Nothing | ×1.04 / ×1.17 | +0.16 / +0.36 |
| Elbow Grease, Window Shopping | no tools or shop in this test | +0.04 a use, +0.1 a reroll |

To judge in play: whether Odd Couple comes up often enough, and Beckoning Cat with a 1 in 2 chance held for a whole run.

## Batch 4 of the 64 ideas (v1.275, 29 Dec)
`tools/bot/jar.js`, one jar at depth 3 from empty, 24 shared seeds, against holding nothing.

| Fusion | Score | Its two halves together |
|---|---|---|
| Confetti Cannon | ×1.67 | ×1.30 |
| Sourdough Starter | ×1.11 | ×1.05 |
| Monster Mash | ×1.07 | ×1.10 |
| New Year's Eve | ×1.07 | ×1.08 |
| Apple Crumble | ×1.06 | ×1.02 |
| Wine Cellar | ×1.03 | ×1.06 |
| Devilled Eggs | ×0.96 | ×1.00 |
| Soufflé | ×0.94 | ×1.03 |
| Venus Flytrap | ×0.91 | ×0.95 |
| Sleepy Hollow | ×0.90 | ×0.94 |

| Charm, with | Score without it | With it | Grew |
|---|---|---|---|
| True Colours, Confetti Cannon | ×1.67 | ×1.89 | +0.21 |
| Pea Shooter, Confetti Cannon | ×1.67 | ×1.68 | |
| Growth Spurt, Wine Cellar | ×1.03 | ×1.11 | +0.09 |
| Growth Spurt, Soufflé | ×0.94 | ×1.02 | +0.07 |
| Growth Spurt, Sleepy Hollow | ×0.90 | ×0.94 | +0.06 |
| Growth Spurt, Monster Mash | ×1.07 | ×1.16 | +0.05 |
| Growth Spurt, Venus Flytrap | ×0.91 | ×0.92 | +0.04 |

- **Confetti Cannon is the strong one**, in line with Jack-in-the-Box and Northern Lights (×1.60): every Cracker leaves a Chameleon behind.
- **Sleepy Hollow and Venus Flytrap lose score alone:** the fruit they pop are removed, not merged. The charms that pay for it (Cactus Garden, Briar Patch, Bonfire, Compost) were not held here.
- The bot does not aim: it never leaves a Soufflé alone on purpose, or drops a Rocket where it lights the most fruit.
- 24 seeds is a rough measure: a few hundredths either way is noise.

## Batch 3 of the 64 ideas (v1.273, 29 Dec)
`tools/bot/jar.js`, one jar at depth 3 from empty, 24 shared seeds, against holding nothing. "Grew" is the Mult a charm earned in that one jar.

| Fusion | Score | Its two halves together |
|---|---|---|
| Disco Ball | ×1.45 | ×1.35 |
| Nesting Dolls | ×1.13 | ×1.02 |
| Pufferfish | ×1.06 | ×0.94 |
| Piñata | ×0.98 | ×1.04 |
| Bubble Bath | ×0.96 | ×0.99 |

| Charm, with | Score without it | With it | Grew |
|---|---|---|---|
| True Colours, Jack-in-the-Box | ×1.60 | ×1.86 (was ×2.01) | +0.18 (was +0.29) |
| True Colours, Northern Lights | ×1.60 | ×1.81 (was ×1.90) | +0.18 (was +0.25) |
| True Colours, Disco Ball | ×1.45 | ×1.72 | +0.16 |
| True Colours, Kaleidoscope Rose | ×1.29 | ×1.44 | +0.11 |
| Second Breakfast, Nesting Dolls | ×1.13 | ×1.31 | +0.25 |
| Second Breakfast, Siamese Squash | ×1.04 | ×1.10 | +0.11 |
| Loose Seeds, Piñata | ×0.98 | ×1.12 | +0.18 |
| Loose Seeds, Sunflower Row | ×1.00 | ×1.05 | +0.08 |
| Ghost Stories, Lava Lamp | ×1.04 | ×1.08 | +0.07 |
| Ghost Stories, Will-o'-Wisp | ×1.00 | ×1.07 | +0.03 |
| Growth Spurt, Monstera | ×1.04 | ×1.08 | +0.05 |
| Growth Spurt, Fruit Fly Trap | ×1.00 | ×1.01 | +0.01 |
| For comparison: Cactus Garden, Holly Bush | ×1.00 | ×1.07 | +0.10 |
| For comparison: Smash Hit, Glasshouse Graft | ×0.99 | ×1.06 | +0.08 |
| For comparison: High Flyer, Dandelion Field | ×1.00 | ×1.02 | +0.04 |

- **True Colours was lowered before release (the user, 29 Dec):** yellow +0.06 to +0.04, red +0.12 to +0.06, green stays +0.03. "Was" in the table is before. Beside Kaleidoscope Rose and Disco Ball nothing changed: from an empty jar the pile stays low and every Chameleon merges green.
- **Growth Spurt is slow for this bot:** it merges its Overripe fruit before they grow. A person who leaves them, or holds Fertile Ground, gets more.
- The bot does not aim a big fruit at a Piñata or a Mirrorball, and never lines fruit up round one.

## Batch 2 of the 64 ideas (v1.272, 29 Dec)
`tools/bot/jar.js`, one jar at depth 3 from empty, 24 shared seeds, against holding nothing. A fusion is beside its two halves held together.

| Held | Score | | Held | Score |
|---|---|---|---|---|
| Corkscrew Willow | ×0.99 | | Silver Birch | ×1.00 |
| Corkscrew Willow and Rubber Tree | ×0.96 | | **Pogo Stick** | ×0.98 |
| Corkscrew Willow and Kaleidoscope Rose | ×1.16 | | **Jack-in-the-Box** | ×1.60 |
| Silver Birch and Lodestone | ×1.00 | | **Power Line** | ×1.03 |
| Kaleidoscope Rose and Dandelion Field | ×1.28 | | **Northern Lights** | ×1.60 |
| Sinkhole and Rubber Tree | ×1.01 | | **Wrecking Ball** | ×1.10 |
| Will-o'-Wisp and Dandelion Field | ×1.01 | | **Lava Lamp** | ×1.04 |

`check.js` on piles that are already there (`KITS=high,odd`, 6 seeds each, tall then mixed): Willow ×1.02 and ×1.05, Birch ×1.00 and ×1.05, Pogo ×1.03 and ×1.05, Jack ×1.35 and ×2.14, Northern Lights ×1.25 and ×1.77, Wrecking Ball ×1.04 and ×1.24, Lava Lamp ×1.00 and ×1.03, Power Line ×1.08 and ×0.99, Tether ×1.04 and ×1.09, Polarity ×1.00 and ×1.04. Every one fires, no errors.

- **Too few seeds to tell ×0.95 from ×1.05:** only Jack, Northern Lights and Wrecking Ball stand clear of the noise.
- **v1.277, Coiled springs 3 times** (one jar, 24 seeds, old then new): Corkscrew Willow ×1.00, ×1.00. Pogo Stick ×0.99, ×1.05 (before, a bug let each fruit spring only once). Jack-in-the-Box ×1.49, ×1.46.
- **The bot does not set these up:** it never leaves a Coiled fruit for its springs, puts two matches on a Bridge or picks what to tie. A person who does gets more from Pogo Stick, Birch, Power Line and Tether. To judge by playing before any change.
- **Jack-in-the-Box and Northern Lights are the strong ones:** ×3 on every Chameleon merge, and what is left behind is a Chameleon again. Beside Recess (×1.52) and Maple Syrup (×1.63).

## Batch 1 of the 64 ideas (v1.271, 29 Dec)
`tools/bot/jar.js`, one jar at depth 3 from empty, 24 shared seeds, mean score against holding nothing. A fusion is beside its two halves held together. Whole runs are not measured.

| Held | Score | | Held | Score |
|---|---|---|---|---|
| Pip Squeak and Nursery | ×1.39 | | **Recess** | ×1.52 |
| Will-o'-Wisp and Ghost Bat | ×1.05 | | **Belfry** | ×1.14 |
| Maple Tap and Sugar Maple | ×1.51 | | **Maple Syrup** | ×1.63 |
| Sugar Glass Pear and Demolition | ×1.01 | | **China Shop** | ×1.02 |
| Holly Bush and Windfall | ×0.99 | | **Prickly Pear** | ×0.99 |
| Balloon sources alone | ×0.96 | | **with Helium** | ×1.52 |
| Big Basket (+3 drops) | ×1.09 | | **Full Punnet** (7.5 free drops a jar) | ×1.38 |

On tall piles (`KITS=high,over`, 10 seeds): Balloon Festival ×1.39 under the line and ×1.90 over it, Balcony with a Balloon source ×1.75 and ×1.63. At Mult ×1 Balcony's flat 40 points weigh the most, with a build ×2.5 multiplies everything.

- **China Shop went from +0.1 to +0.2 Mult a Glass**, before release: at +0.1 it was under Smash Hit's +0.25, which is one Uncommon. The bot breaks 0.2 Glass a jar, it does not aim, so ×1.02 says nothing about a player who does.
- **Full Punnet is strong for an Uncommon**, and 1 in 4 is the user's own number, so it stays. Watch it with Bite Size and Horseshoe.
- Helium's points are flat: big at Mult ×1, less later.
- Not measurable with this bot: Trigger Finger (it does not hurry) and Day Off (it does not skip). Prickly Pear gives 1.4 pops a jar and its fruit back, worth more with Cactus Garden, Bonfire or Ashes.

## Daily missions (31 Dec, v1.294)

How often one whole run gets it done, on Ripeness 1 with the Classic Jar: 45 runs of the average bot, 45 of the great bot, 30 of the simple bot (it uses no tools and buys no seeds or upgrades, so those read 0 for it). No bot goes looking for a mission, and a mission's count carries over from run to run in a day, so a player does better than this.

| Tier | Mission, measured as | Simple | Average | Great |
|---|---|---|---|---|
| Easy | 15 merges that touched nothing first | 100% | 100% | 100% |
| Easy | Combo of 5 | 97% | 98% | 87% |
| Easy | 20 Oranges | 63% | 89% | 93% |
| Easy | 2 crates | 87% | 98% | 96% |
| Easy | 2 bosses | 87% | 98% | 96% |
| Easy | 6 jars | 87% | 98% | 96% |
| Easy | 10 drops left | 100% | 100% | 100% |
| Easy | 5 fruit or fewer left | 67% | 100% | 100% |
| Easy | ×10 Mult | 17% | 96% | 100% |
| Medium | Combo of 8 | 67% | 80% | 33% |
| Medium | Boss without a tool | 100% | 40% | 44% |
| Medium | 20 pet moves | 17% | 47% | 80% |
| Medium | 5,000 points in one merge | 0% | 31% | 64% |
| Medium | A fusion | 10% | 29% | 38% |
| Medium | 3 Pineapples | 10% | 24% | 44% |
| Medium | 15 merges in the top half | 17% | 36% | 7% |
| Medium | 3 kinds of variant | 7% | 24% | 22% |
| Medium | 3 gold fruit | 17% | 18% | 16% |
| Hard | A win (any jar, Ripeness 1) | 0% | 29% | 51% |
| Hard | Combo of 12 | 10% | 27% | 4% |
| Hard | A Watermelon | 0% | 4% | 16% |
| Hard | A double variant | 3% | 9% | 9% |
| Hard | Two gold together | 3% | 7% | 4% |
| Hard | A Coiled fruit in the air | 0% | 7% | 7% |
| Hard | A gold Apple | 0% | 7% | 4% |

The user's two examples, the Coiled fruit in the air and the gold Apple, are among the hardest there are, so both pay 20.

### The 31 of v1.302 (1 Jan 2027)

Measured by Duet on its design branch, not here: 285 runs, the game in Node with drawing off, 10 to 33 runs a row, Ripeness 1, so 15 points either way mean nothing. The two that need the depth 5 boss can not be done in the daily run. Measure again with the real bot if one looks wrong.

| Tier | Mission | Not aiming, average / great | Going for it | Scratchy |
|---|---|---|---|---|
| Easy | Sell 3 charms or tools. | bots never sell | anyone can |  |
| Easy | Reroll the shop 5 times. | 0% / 65% | anyone can |  |
| Easy | Skip 2 jars. | bots never skip | anyone can |  |
| Easy | Leave the shop with 0 coins. | 10% / 40% | anyone can |  |
| Easy | Start a jar with 15 coins or more. | 20% / 0% (the simple bot, which spends little, 90%) | anyone can |  |
| Easy | Make 6 merges with the first 6 drops of a jar. | 82% / 91% |  |  |
| Easy | Clear 3 jars holding 2 Orchard items or more. | 100% / 90% |  |  |
| Easy | Drop 10 fruit in 10 seconds. | not a fair test, a bot drops at its own pace | anyone can: the wait after a drop is 0.55 s |  |
| Medium | Beat a boss holding 3 pets. | 37% / 67% | 100% |  |
| Medium | Beat the depth 3 boss holding 3 charms or fewer. | 0% / 0% | 58% (2 charms at most) |  |
| Medium | Beat the depth 2 boss without making an Apple (6) or bigger. | 45% / 48% |  |  |
| Medium | Make 6 merges in a row, each a size bigger than the last. | 20% / 43% |  |  |
| Medium | Score 500 points with one merge at less than ×5 Mult. | 25% / 33% |  |  |
| Medium | Clear a jar with 12 fruit or more in it. | 30% / 6% |  |  |
| Medium | Skip 4 jars in one run, then beat a boss. | 0% / 0% | 90% |  |
| Medium | Merge 3 Overripe fruit, Seedpods or Double Yolks (by the day). | Overripe 9% / 9%, Seedpod 3% / 0%, Double Yolk 20% / 15% | Overripe 42%, Seedpod 25%, Double Yolk 42% (Terrarium Jar: 36%, 55%, 27%) |  |
| Medium | Destroy 8 fruit in one jar. | 0% / 6% | 42% |  |
| Medium | Use your tools 10 times in one jar. | 50% / 40% | 50% |  |
| Medium | Merge 3 fruit you threw off a wall. | an estimate: the bots can not throw. Slingshot is in the shop in 82% of runs (the wiki), the Moon Jar starts with it |  |  |
| Medium | Clear a jar at depth 2 or deeper without a combo. | 12% / 58% |  |  |
| Medium | Let the pile go over the line, then clear that jar. | 15% / 0% | up to 42% (a build that piles high) |  |
| Hard | Beat the depth 5 boss with nothing but pets as your charms. | 0% / 0% | 75% (buys nothing but pets), 50% (pets first) | yes |
| Hard | Beat the depth 3 boss holding more Orchard items than charms. | 0% / 0% | 67% at depth 3 (1 charm at most) | yes |
| Hard | Beat the depth 5 boss holding only Common charms. | 8% / 0% | 50% | yes |
| Hard | Clear a jar where half the fruit you dropped were variants. | 9% / 12% | 75% (Terrarium Jar: 55%) | yes |
| Hard | Win a run with 4 jars skipped. | 0% / 0% | 20% | yes |
| Hard | Clear a jar with 3 rocks in it. | 0% / 0% | 33% (Quarry Jar: 18%, merges break the rocks there) | yes |
| Hard | Clear a jar with 2 gold fruit still in it. | 0% / 0% | 33% | yes |
| Hard | Score a depth 3 boss's whole target with one merge. | 9% / 31% |  |  |
| Hard | Beat the depth 3 boss with 5 drops or fewer. | 12% / 54% |  |  |
| Hard | Win a run without using a tool. | bots use their tools | 58% (the great bot with no tools) |  |
