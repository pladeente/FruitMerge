# Orchard scenes inside the jar: batches 1 to 3 of the 44 missing (31 Dec 2026 to 2 Jan 2027)

Art only. Batch 1 was made on main v1.287 (ed90f3d), batch 2 checked on v1.295 (e484e16), batch 3 on v1.304.1 (a09bbcd), all in the one `orchard-scenes.js`. No game file is changed. The user approves each batch before the next is drawn. `orchard-scenes.js` is the art and a working drop-in, `batch-1-clip-1.gif`, `batch-1-clip-2.gif` and `batch-1-whole-jar.gif` show it in the real jar, `batch-1-sheet.png` is the stills (left idle, right acting). The `batch-2-` and `batch-3-` files are the same for those batches.

## Batch 1
| Item | id | Scene key | Scene | Acts on |
|---|---|---|---|---|
| Corkscrew Willow | `cwill` | `cwill` | a willow with a twisted trunk, a steel spring each side; the springs shoot out | `vdrop` coil (its share), `vcoil` |
| Silver Birch | `sbirch` | `sbirch` | a white forked trunk with black marks; the crown shakes, leaves fall | `vdrop` bridge (its share), `vbridge` |
| Haunted Glasshouse | `hglass` | `ghgl` | a violet glasshouse, a dead tree and a ghost inside; the ghost rises | `vdrop` ghost, glass, wgl (its share), `dvx` wgl |
| Puffball Vine | `pufv` | `gpuf` | a puffball, a red balloon and an open seedpod on one vine; spores puff out | `vdrop` balloon, pod, puf (its share), `dvx` puf |
| Old Henhouse | `hhen` | `ghen` | a hen in a coop, twin eggs in straw, one gone off; the hen jumps | `vdrop` ovr, yolk, regg (its share), `dvx` regg, `vyolk` past the first pull |
| Lizard Thicket | `lthick` | `glzd` | a chameleon on a bramble with plums; it turns red, tongue out | `vdrop` cham, thorn, blz (its share), `dvx` blz |
| Northern Lights | `aurora` | `aurora` | curtains of light across the top of the wall, no spot on the ground; they flare | `vdrop` cham (it lifts every one), `aurmg` |
| Bush Garden | `bushg` | `fbush` | a rooster clipped from gum leaves, bottlebrush comb and tail, in a clay pot; the tail stands up | `bushg` |
| Sanctuary | `sanct` | `fsanct` | a school for two in a gum tree, a chick and a cockatoo at the windows; they lean out, the bell rings | `bushg`, `school` |
| Spectral Orchard | `sporch` | `fsporch` | a violet ghost tree with skull fruit through a broken glasshouse, a lizard on its trunk; eyes light up | `sporch`, its two halves' variants, its ×2 (`hit`) |

## Batch 2
All ten scene keys are the item ids and exist already. On the rim too: the first six. Piñata, Bubble Bath, Nesting Dolls and Disco Ball only had a burst at the merge.

| Item | id | Scene | Acts on |
|---|---|---|---|
| Prickly Pear | `ppear` | a pear-shaped cactus, a pink flower, a red fruit on a small pad; the flower opens, spines fly | `ppear` (a popped fruit is kept), `vdrop` thorn (its share) |
| Pogo Stick | `pogo` | a red stick on a spring, leaves at the grips; the spring squashes, then throws it up | `vcoil`, `vdrop` coil (its share) |
| Jack-in-the-Box | `jackbox` | a chameleon in a jester's hat in a violet box; it springs out red, tongue first | `vcoil`, `vdrop` coil (its share) |
| Power Line | `power` | two birch poles, a wire, a red sneaker over it; sparks run along the wire | `vbridge`, `vdrop` bridge (its share) |
| Wrecking Ball | `wreck` | a rubber tree with an iron ball on its bough over a hole; the ball swings | `wreck`, `wkhit` |
| Lava Lamp | `lava` | a lamp on a tree stump; the glass turns pink, the wax rushes up | `vdrop` ghost (it makes every one a Lava Blob), `lavup`, `lavmg` |
| Piñata | `pinata` | a striped paper donkey, a sunflower on its side; its back bursts, cherries fly | `pinata`, `vdrop` glass, pod, pin (its share) |
| Bubble Bath | `bubble` | a tub on gold feet, full of foam; the foam swells, bubbles float off | `bubble`, `vdrop` glass, balloon, bub (its share) |
| Nesting Dolls | `dolls` | a red doll and a small teal one; the red one opens on a gold one | `dolls`, `vdrop` glass, yolk, doll (its share) |
| Disco Ball | `disco` | a mirrorball grown on a stem; the tiles flash, squares of light fly | `disco`, `dscmg`, `vdrop` glass, cham, mir (its share) |

Tall when they act (pogo, jackbox, dolls): on the lower rows their hop covers the foot of the piece above for a moment.

## Batch 3
All ten scene keys are the item ids and exist already. On the rim too: Venus Flytrap, Confetti Cannon, Sleepy Hollow, Stunt Double, Spirit Level. The other five only had a burst at the merge.

| Item | id | Scene | Acts on |
|---|---|---|---|
| Pufferfish | `puffer` | a yellow pufferfish on a string tied to a low holly bush; it blows up round, spikes out | `puffer`, `vdrop` balloon, thorn, pfr (its share) |
| Wine Cellar | `wine` | a bottle and a glass on a barrel; the cork pops, the glass fills | `wine`, `vdrop` ghost, ovr, spi (its share) |
| Soufflé | `souffle` | a soufflé in a white dish on a board; it rises, steam | `souffle`, `vdrop` ovr, balloon, sfl (its share) |
| Venus Flytrap | `flytrap` | a flytrap in a clay pot; it opens and snaps shut | `flytrap`, `vdrop` ovr, thorn, fly (its share) |
| Sourdough Starter | `starter` | a jar of dough under a checked cloth; the dough lifts the cloth, a bud drops off | `starter`, `vdrop` ovr, pod, str (its share) |
| Confetti Cannon | `confetti` | a striped cannon on a wheel; confetti flies | `confetti`, `vdrop` cham, pod, crk (its share) |
| Devilled Eggs | `eggs` | half an egg with horns and a tail on holly; flames each side | `eggs`, `vdrop` yolk, thorn, dev (its share) |
| Sleepy Hollow | `hollow` | a jack-o'-lantern asleep in a nightcap on a hollow stump; it wakes, face lit | `hollow`, `vdrop` ghost, thorn, hdl (its share) |
| Stunt Double | `stunt` | a blue ghost in a crash helmet; a red one slides out from behind | `hyb` dop go, `vdrop` ghost, cham, dop (its share) |
| Spirit Level | `slevel` | a spirit level on a sawhorse, a ghost for the bubble; it splits into two | `hyb` twn go, `vdrop` ghost, yolk, twn (its share) |

The jack-o'-lantern, the pufferfish and the ghosts have faces, as on their icons.

## The look, for the batches after this
- **Cell:** `g.P`, the fruit's own cell (4 px on a 480 wide jar, 3 on a 400). The older diorama's `orQ` is twice that. A piece is 21 to 27 cells wide and up to 28 tall, foot at (0,-1). The cell never shrinks.
- **The object is the one on the item's 24x24 icon**, drawn again as a thing standing in the orchard. A fusion shows something of both halves. No faces on objects.
- **Idle:** two frames, 1.2 a second. Colours mixed 36% toward the jar's wall (`OSW`), outline too, so fruit read in front. A patch of grass under each.
- **Acting:** the same for every item, 9 steps at 12 a second: a hop of 5 cells (`OSH`), full colour, a yellow ring two cells wide. Three poses of its own (`a` = 1, 2, 3). Reduced motion: no hop, only the colour and the ring.
- **Places (`osLay`):** the horizon first, beside the older pieces (it books them in `ORP`, so `orLay` packs both), then a row 30 cells down the field, then another. 7 standing pieces and the lights fit with nothing overlapping.
- **To add one:** an entry in `OSP` (key = the scene key, `k` = the item id, `w`, `h`, `d(o,frame,act)`) and one in `OSE` (when it acts).

## Wiring
1. Copy `orchard-scenes.js` to the root and load it in `index.html` after `splash9.js` (it must come after `fx.js`). Add it to `CORE` in `sw.js`, bump `CACHE`, version and `LOG`.
2. Nothing in the engine has to change. All ten hang on level keys `fxLv` already fills. The file wraps `orDio` and the scenes' own `tick`, `ev` and `hit`; the rim scenes stay as they are.
3. `docs/item-animation-audit.md`, `ART.md` and the wiki lines as usual.

## Know before wiring
- **Which item made a variant is not recorded.** `gen` adds up the odds of every source, so with two Ghost items there is no answer. `osWho` gives one held source the credit by its share of the odds: one variant, one hop. If a true answer is wanted, `gen` would have to roll per source and stamp the id on the fruit, then pass it in `vdrop` (that also changes the seeded rolls: ask first).
- `vcoil` and `vbridge` credit every held source, as the engine's own `ro.fx` does there.
- **Bush Garden and Sanctuary** used to show their halves' older pieces (gum tree, bottlebrush, school: the halves count as held). The file hides those three while the fusion stands in for them. Not hidden when the half itself is held.
- `FXS.cwill`, `FXS.sbirch` and `FXS.aurora` are new, so `A.fire` no longer queues its small icon pop for those three.
- The news box covers the top row while it is up. That is so for the older pieces too.
- Northern Lights is painted after the older pieces, so it tints the top of a tall old tree.

## Tested
In Node with the game's own code: each item alone until it really acted, eight at once with a full jar, beside older pieces, Terraces, a 400 wide jar, a boss jar (Cold Snap), reduced motion. About 0.8 ms a frame headless with eight held, the painted wall included. **Not tested:** a browser, a phone, the phone held sideways, The Splice, the shop.

## The 14 left
- Trail Mix `tmix` (Will-o'-Wisp + Sunflower Row)
- Rock Candy `rcandy` (Fruit Fly Trap + Sugar Glass Pear)
- Opera House `ophouse` (Sugar Glass Pear + Holly Bush)
- New Leaf `nleaf` (Fruit Fly Trap + Kaleidoscope Rose)
- One Basket `obask` (Dandelion Field + Siamese Squash)
- Egg Hunt `ehunt` (Kaleidoscope Rose + Siamese Squash)
- Horse Chestnut `hchest` (Holly Bush + Sunflower Row)
- Grenadine `grena` (Sunflower Row + Siamese Squash)
- On the Fence `ofence` (Silver Birch + Holly Bush)
- Cheese Board `cboard` (Corkscrew Willow + Holly Bush)
- Apple Crumble `crumble` (Scrumping + Termite Mound)
- New Year's Eve `nye` (Firefly Glade + Gunpowder Tree)
- Monster Mash `mash` (Monstera + Mutagen)
- Maple Syrup `syrup` (Maple Tap + Sugar Maple)
