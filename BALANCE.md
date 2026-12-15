# Balance findings (run bot)

Measured with `tools/bot` (how it plays: `DESIGN.md` "Whole-run bot"). Keep the numbers here so nothing is measured twice: re-run an item only when it or a mechanic it uses changes, and note the version beside its row. The earlier pass (v1.173.1, 56 setups of 30 runs, the cuts to Bird of Prey, Birdseed, Rottnest, Ringtail, Bell Miner, Magpie and the Piggy Bank stack, the Ghost Bat raised) is in `DESIGN.md` "Balance pass".

The rule to check (the user, 15 Dec): the higher the rarity, the stronger the item: Common < Uncommon < Rare < Fusion I < Legendary, and Fusion II stronger than Fusion I without breaking the game.

## Still to measure (the next balance window)

1. Read the item sweep below; re-run the outliers at 100 runs (`node rbot.js` with a setups file of just those) before changing anything, since 20 runs carry about ±0.4.
2. `sF2.json`, 40 runs: each v1.175 fusion against its parts (Fusion II must beat its two Fusion Is; Wheel of Fortune and Supercell are the likeliest to be too strong; Sanctuary measured 6.36 against Bush Garden 6.29 in v1.173, so it needs a buff).
3. `sT.json`, 20 runs: tools and active charms (the item sweep never uses them, so they read as weak there).
4. Then propose the changes to the user (list first), apply, and re-measure only what changed.
