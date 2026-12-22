# Icon audit (22 Dec 2026)

**Done in v1.188.1 (22 Dec, the user's go: "change the ones you think need changing"):** 81 icons redrawn or fixed, groups 1 to 5 below. Swoop, Lob and Crowbar were redrawn too, then put back: the user preferred the old ones. `icon-pass-old-new.png` beside this file shows each old icon next to its new one.

- The bosses that shared an icon got their own (`b_storm`, `b_ice`, `b_gamble`, `b_twins`, `b_rot`, through `ICN` in `rogue.js`), so the Whirl tool, the Frost curse, Thin Ice, Loaded Dice, Free Rolls, the Twin tool and the Worms curse keep their old pictures. The Mirror's hand mirror now shows the clown.
- `l` (light green) joined `PXP`: it was the typo in Pea Shooter, Mutagen and Hybrid Vigour I to III, so those grids are unchanged and now draw as meant. The other typos were fixed in their grids.
- In each look-alike pair one icon kept its picture (Finisher, Hot Streak, Melon Mania, Four-Leaf Clover, Whirl, Recycler, Harvest Moon, The Hourglass, Shears, Sieve, Vault, Wind Sock, Snake Eyes, Loaded Dice, Fireworks) and the other was redrawn.
- Left alone: the starting jars (group 6: they show large in the jar picker), the new Duet bosses (group 7: not in the game yet, and their designs are still changing; each gets an icon when it is wired in), and Sleight of Hand (cards and dice, clear enough once the others changed).

The audit as it was written follows.

**What was checked:** all 526 icon grids in `icons.js` on main (v1.186.4), every one drawn at phone size (24 px, on the cream charm slot and on the dark page) and at 6x. That covers every item that shows an icon: 357 charms, 30 bosses (also their map markers, which use the same icons), 48 upgrades, 36 tools, 19 starting jars, 5 crates, 8 curses, 11 skip rewards, 4 usables and 16 contracts. Every item has an icon (contracts borrow their boss or curse icon on purpose).

**Not checked:** the fruit, the pet skill tree portraits, profile pictures, the big crate art and the look previews. Those are drawn art, not 12x12 icons.

`icon-audit.png` beside this file shows every flagged icon, big and at phone size on both backgrounds, in the same groups as below.

## Do these first

1. **Boss icons that don't match their boss** (group 2). They show on the depth map, so the player meets the boss through them, and most were drawn before the bosses got their big scenes.
2. **Missing pixels** (group 1). Nine icons have holes: real faults, quick to fix.
3. **Clashes** (group 3). Pairs that look the same at phone size, so the player can't tell them apart in the shop.
4. **Icons for the new bosses** on the Duet branch (group 7), when they are wired in.

## 1. Missing pixels

These grids use a letter that isn't in the palette, so that pixel draws nothing and the slot shows through as a hole. Fix: swap the letter for the shade that was meant (usually a highlight, `w` or `c`, or the mid shade of that colour).

| Icon | Item | Stray letter |
|---|---|---|
| `spec` | Specimen Board | `E` (11 holes in the board) |
| `kintsugi` | Kintsugi | `i` (3 holes) |
| `hvig`, `hvig2`, `hvig3` | Hybrid Vigour I to III | `l` |
| `mutag` | Mutagen | `l` |
| `pea` | Pea Shooter | `l` |
| `comp` | Companion Plant | `O` |
| `hunter` | Treasure Hunter | `h` |
| `juggle` | Juggler | `,` |
| `swarm` | The Swarm | `,` |

## 2. Boss icons that don't match the boss

| Icon | Boss | Now | The boss is | Suggested fix |
|---|---|---|---|---|
| `whirl` | The Storm | a tornado, shared with the Whirl tool | the Thunderbird | a storm-cloud bird head with a lightning eye; Whirl keeps the tornado |
| `ice` | Cold Snap | an ice cube, shared with Frost and Thin Ice | a snowy mountain that avalanches | a snow peak with falling snow (keep it apart from Avalanche, which is also a snowy mountain) |
| `clock` | The Clock | a plain clock face | a brass clockwork owl | the owl's face with clock-hand pupils |
| `wilt` | The Wilt | a drooping flower, very sparse | the Drought Sun | a cracked sun with the Hourglass storm eyes |
| `dice` | The Gambler | a die, shared with Loaded Dice and Free Rolls | a living slot machine | a red slot cabinet with one eye in a reel (draw it apart from the Slot Machine legendary) |
| `twin` | The Twins | two purple squares, shared with the Twin tool | a two-headed cherry ogre | two cherry heads on one stalk with angry eyes; give Twin its own icon |
| `mould` | The Rot | a mouldy apple, shared with the Worms curse | a fungus frog-ogre | a green toad face with toadstools on its head |
| `vamp` | The Leech | a red drop (reads as blood) | a giant leech | a leech body arched round with its sucker |
| `miser` | The Miser | a green purse | a goblin chief | a goblin face with a crown, clutching a coin |
| `vise` | The Vise | a grey clamp, very dark | two sandstone colossi | two stone faces in profile closing in |
| `tax` | The Taxman | a black top hat, almost invisible on the dark page | the Taxman with ledger and sack | his face under the hat, or the hat plus the ledger |

The rest match: The Fog, Hourglass, Padlock, Quarry, Mirror, Glutton, Syrup, Swarm, Tide, Blackout, Collector, Slick, Lid, Auditor, Thief, Reaper, Pruner and the two queens.

## 3. Clashes (same picture, different items)

| Icons | Items | Suggested fix |
|---|---|---|
| `clutch`, `fin`, `gfin` | Photo Finish, Finisher, Grand Finale | three chequered flags. Photo Finish: a camera flash on a finish line. Finisher: keep the flag. Grand Finale: fireworks over the flag |
| `hot`, `wildfire` | Hot Streak, Wildfire | the same flame. Hot Streak: a flame on a rising arrow. Wildfire: flames over grass |
| `fever`, `mania` | Melon Fever, Melon Mania | the same melon slice. Fever: a slice with a thermometer. Mania: a slice with spinning eyes or stars |
| `lucky`, `fourleaf` | Lucky Clover, Four-Leaf Clover | two clovers. Make one a three-leaf clover with a sparkle |
| `whirl`, `cyclone` | Whirl (tool), Cyclone | two tornadoes. Fixed by giving The Storm its own icon, then make Cyclone grey and wide, Whirl blue and thin |
| `recyc`, `crop` | Recycler, Crop Rotation | two green arrow rings. Crop Rotation: arrows round a sprout |
| `moon`, `hmoon` | Moon Boots, Harvest Moon | two crescent moons. Moon Boots shows no boot: a boot with a moon on it |
| `hour`, `linger`, `jar_hour` | The Hourglass, Lingering, Hourglass Jar | hourglasses. Lingering: a fading hourglass or one with a slow snail |
| `prune`, `shears` | The Pruner, Shears | two pairs of scissors, and the Pruner's is the sparsest icon in the game. Pruner: the rusty shears with the demon's eye |
| `sieve`, `mesh` | Sieve, Fine Mesh | two grey bowls. Fine Mesh: a mesh square with tiny fruit caught in it |
| `vault`, `fknox`, `svault` | Vault, Fort Knox, Seed Vault | three dark squares with a dot. Fort Knox: a gold bar stack. Seed Vault: a green door with a seed |
| `droll`, `wsock` | Drumroll, Wind Sock | red and white stripes. Drumroll: a snare drum with sticks |
| `dice`, `trade`, `coupon`, `sleight`, `snake` | The Gambler, Trade-In, Coupon, Sleight of Hand, Snake Eyes | five dice. Coupon: a ticket with a torn edge and % sign. Trade-In: two fruit with swap arrows. Snake Eyes keeps the dice |
| `spare`, `ice` | Spare Jar, Cold Snap | the same blue square. Spare Jar: draw it as a jar like the starting jars |
| `shortf`, `demo`, `bbomb`, `cblast`, `cluster`, `ball`, `sink` | Short Fuse, Demolition, Bloom Bomb, Chain Blast, Cluster Bomb, Ballast, Sinkhole | seven dark grey balls. Give each bomb its own colour and detail (Bloom Bomb pink with petals, Cluster three small bombs, Chain Blast linked by a chain); Ballast a weight with a hook; Sinkhole a hole in the ground |

## 4. Unclear at phone size

| Icon | Item | Problem | Suggested fix |
|---|---|---|---|
| `blend` | Blender | a blue robot head | a blender jug with fruit inside |
| `dynamo` | Dynamo | a teal eye | a spinning wheel with a spark |
| `belt` | Tool Belt | a brown bar | a belt with a wrench and a hammer in loops |
| `rumble` | Rumble | a grey box | a shaking jar with motion lines |
| `scratch` | Scratch Card | a teal square | a card with a coin scratching silver off |
| `wallet` | Fat Wallet | a brown square | a bulging wallet with coins showing |
| `encore` | Encore | a grey microphone | a curtain with a star, or a repeat arrow |
| `nurs` | Nursery | a pink frame | a seedling tray |
| `dom` | Domino | looks like a QR code | one big domino tile |
| `jstart` | Jump Start | dark box with a face | jump leads with a spark |
| `balc` | Balcony | a dark box | a balcony rail with a pot plant |
| `gdig` | Gold Digger | a dark mound | a shovel with a gold nugget |
| `lay` | Layaway | unclear sign | a price tag with a clock |
| `rim` | Raised Rim | a box with an arrow | a jar with its rim lifted |
| `limbo` | Limbo | a box with a red arrow | a limbo bar with a fruit going under |
| `hall` | Hallmark | a yellow card | a stamped gold seal |
| `spender` | Big Spender | a purple square | a coin with a big price tag |
| `knock` | Knockout | reads as a red mushroom | a boxing glove from the side |
| `mirror` | The Mirror | reads as a tree or lollipop | a hand mirror with a glint, lighter frame |
| `reach` | Long Arm | thin grey lines | a grabber arm with a fruit |
| `tilt` | Tilt | a dark wedge | a tilted jar with an arrow |
| `scoop` | Big Scoop | reads as a key | an ice cream scoop with a fruit |
| `dbag` | Doggy Bag | a brown block | a paper bag with a bone |
| `bump` | Bumper Crop | dark with red bits | a full basket overflowing |
| `drill` | Seed Drill | a dark machine | seeds dropping into furrows |
| `seance` | Séance | reads as a keyhole | a candle with a ghost face |

## 5. Dull or dark next to the new art

These are older icons, mostly grey or dark purple, that disappear on the dark page and look flat next to the newer bright ones (the birds, the legendaries, the Fusion II set). Fix: the same shape, brighter base colour, three shades and a highlight.

`heavy` Heavyweight, `tax` The Taxman, `scales` Gold Scales (dark purple), `sbank` Seed Bank, `lob` Lob, `ppol` Pebble Polish, `wshop` Workshop, `crowbar` Crowbar (only 37 pixels), `vise` The Vise, `orchs` Orchestra (dark purple), `ipact` Iron Pact, `lout` Lights Out, `hstone` Heart of Stone, `swoop` Swoop.

## 6. Starting jars (minor)

The jars share one white jar shape with a small symbol inside, and at 24 px the symbol is a blob for Tool Kit, Crate Jar, Classic Jar and Quarry Jar. They are shown large in the jar picker, so this only matters in the small run summary. Fix if wanted: a bigger symbol, or tint the jar itself.

## 7. Missing icons (for later)

The bosses on the Duet branch have no icon yet: Helix, the Chef, the Maestro, the Kraken, the Slime Mould, Bleak Night, the Mooleywonk, The Negative, the Theatre Masks, Anansi, the Grandmaster, the Skywhale and the Portrait (Lodestone v2 and the Collector already have one). Each needs a 12x12 icon drawn from its sprite when it is wired in, or the map will show nothing.

Also the Twin tool and Whirl tool need their own icons once The Twins and The Storm get theirs (group 2).
