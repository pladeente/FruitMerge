# Twelve more map players (22 Dec 2026, art only)

Dee asked for about a dozen animated player sprites that walk the depth map, themed on builds, items, tools, charms and orchards, unlocks to be decided later. They are drawn and checked but **not wired into the game**.

## Files
- `players.js`: the twelve sprites as `PLS` entries, the same format as the 20 players in `maps.js` (map cells, steps 0 to 2, an idle loop at 12 fps, feet at the bottom middle). It uses the helpers in `maps.js` and `pets.js`, so it only has to load after `maps.js`.
- `previews/walk-sheet.gif`: all twelve walking with the game's step and bob.
- `previews/idle-sheet.gif`: all twelve running their idle loops (8 seconds).
- `previews/on-maps.png`: a still of all twelve on twelve real boss maps, drawn by the game's own `mpDraw`.
- Project files `overripe/art/players/`: one GIF per sprite walking stop 2 to the boss stop on a real map and then idling one full loop (`map-<id>.gif`), and all twelve together (`on-maps.gif`). Kept out of the repo for size.

## The twelve
| id | name | build it is themed on | idle |
|---|---|---|---|
| gard | Green Thumb | Gardener, Seed Packet, Orchardist | lifts its watering can and waters the seedling on its straw hat, which buds and blooms, then the petals drift off |
| bomb | Short Fuse | Short Fuse, Fireworks, the bombs | the spark sputters, it trembles and sweats, the spark goes out in smoke, it sighs, then the fuse crackles alight and it grins |
| piggy | Piggy Bank | Piggy Bank, Savings Account, Compound Interest | a coin spins down into its slot, it jiggles with a clink and blushes |
| slot | One-Armed Bandit | Slot Machine, Snake Eyes, Double or Nothing | pulls its own lever, the reels spin and stop on three cherries one by one, lights flash, coins spill out |
| jester | Wild Card | Wild Card, Joker Seed, Masquerade, the Jester Jar | juggles a cherry, a lemon and a blueberry over its head, then winks with a jingle |
| cater | Pet Caterpillar | Pet Caterpillar, Chrysalis, Big Appetite (drawn after the game's own caterpillar) | a leaf drifts down and it chomps it to nothing |
| miner | Prospector | Prospector, Pay Dirt, Gold Digger, Geode | swings its pickaxe, strikes sparks, a nugget flies up and it catches it under its hard hat |
| alch | Alchemist | Alchemy, Philosopher's Stone, Mutagen | shakes its flask green, purple, gold, turns to gold itself, then a puff turns it back |
| windup | Clockwork | Clockwork Jar, Metronome, Time Machine | winds down and slumps asleep, the key spins and it springs up with a boing (its key turns as it walks: `wi:1`) |
| shroom | Fairy Ring | Mushroom Ring, Puffball Vine, Compost | its cap wobbles, it sneezes a cloud of glowing spores, a tiny toadstool pops up beside it and sinks back |
| dand | Dandelion Clock | Dandelion Clock, Dandelion Field, Seed Rain | a breeze blows its seeds away one by one until it is bald and embarrassed, then the fluff grows back |
| phoenix | Phoenix | the Phoenix legendary, Bonfire, Wildfire | half-cell detail like the hard-award players (`z:2`); flaps, bursts into a white-hot blaze, collapses into glowing ash, then pops back out of the ashes and shakes off |

Unlock ideas, for Dee to choose from: the Phoenix suits a hard award (like the Golden Cherry and the Watermelon); the others could each go to an award for winning with the build they are named after (Short Fuse for a win with three bombs, Piggy Bank for a run ending with a big bank, One-Armed Bandit for a Slot Machine jackpot, and so on).

## Wiring in (when Dee says)
1. Fold `players.js` into `maps.js` after `PLS` (or load it after `maps.js` in `index.html`, and add it to `sw.js` `CORE`).
2. Add names to `COS.pl` in `rogue.js`: `gard:{n:'Green Thumb'}`, `bomb:{n:'Short Fuse'}`, `piggy:{n:'Piggy Bank'}`, `slot:{n:'One-Armed Bandit'}`, `jester:{n:'Wild Card'}`, `cater:{n:'Pet Caterpillar'}`, `miner:{n:'Prospector'}`, `alch:{n:'Alchemist'}`, `windup:{n:'Clockwork'}`, `shroom:{n:'Fairy Ring'}`, `dand:{n:'Dandelion Clock'}`, `phoenix:{n:'Phoenix'}`, each with the award that opens it.
3. A `LOG` entry, version bump and `CACHE` bump as for any release. Nothing else changes: the map draw code reads `w`, `h`, `z`, `L`, `nb`, `q` and `wi` already.

## How they were checked
No browser could be installed here, so the game's own scripts (`icons.js` to `mapset.js` plus `players.js`) were run in Node with a canvas library (`@napi-rs/canvas`), and every picture was drawn by the game's own `mpCh` and `mpDraw`.
- Every unique frame of every sprite (12 to 148 each) on a contact sheet at 5 to 12x, standing, both steps and the whole idle loop: outlines closed, faces readable, nothing floating or cut.
- A script check of every frame: no pixel touches the edge of the frame canvas (the `PLM` margin), no unknown colour letters, no errors thrown.
- Each sprite walked from stop 2 to the boss stop on a real boss map (twins, fog, glut, sticky, lock, mirror, hour, swarm, rot, tax, clock, gamble), passing behind and in front of signs and set pieces as the game draws them.
- Not yet seen on a phone or in a real browser.
