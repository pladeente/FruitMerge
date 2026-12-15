# Balance findings (run bot)

Measured with `tools/bot` (how it plays: `DESIGN.md` "Whole-run bot"). Keep the numbers here so nothing is measured twice: re-run an item only when it or a mechanic it uses changes, and note the version beside its row. The earlier pass (v1.173.1, 56 setups of 30 runs, the cuts to Bird of Prey, Birdseed, Rottnest, Ringtail, Bell Miner, Magpie and the Piggy Bank stack, the Ghost Bat raised) is in `DESIGN.md` "Balance pass".

The rule to check (the user, 15 Dec): the higher the rarity, the stronger the item: Common < Uncommon < Rare < Fusion I < Legendary, and Fusion II stronger than Fusion I without breaking the game.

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

## Still to measure (the next balance window)

1. Read the item sweep below; re-run the outliers at 100 runs (`node rbot.js` with a setups file of just those) before changing anything, since 20 runs carry about ±0.4.
2. `sF2.json`, 40 runs: each v1.175 fusion against its parts (Fusion II must beat its two Fusion Is; Wheel of Fortune and Supercell are the likeliest to be too strong; Sanctuary measured 6.36 against Bush Garden 6.29 in v1.173, so it needs a buff).
3. `sT.json`, 20 runs: tools and active charms (the item sweep never uses them, so they read as weak there).
4. Then propose the changes to the user (list first), apply, and re-measure only what changed.
