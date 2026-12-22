# Item animation audit (22 Dec 2026)

Read and report only: no game code or art was changed. Done on main at v1.188.

**What was checked:** every charm's animation in the jar (357 charms: 164 with a scene of their own, 77 fusions, the rest on shared scenes, merge auras, engine merge effects or the generic pop), the charm-slot animation that plays on the charm bar when a charm triggers (`ANIM` in `rogue-ui.js`), the 19 starting jars' art, and the 36 tools.

**How:** no browser could be installed in this container, so the game's own scripts (`icons.js`, `rogue.js`, `core.js`, `draw.js`, `fx.js`, `jars.js`) and the preview page's script (`fxlab.html`) were run headless in Node with a canvas library. Each charm played its preview card (201 charms have one) or, failing that, a generic card that holds the charm and scores three merges on it (156). Every frame was compared with the same jar without the charm, at the phone's size (388 x 725). That gives how much of the jar the animation changes at its peak, how long it is visible, any errors, and its extra drawing time. The idle and peak frames were then looked at for the flagged ones.

**Judged from code only:** the tools (their effects run inside `makeGame`, which needs the whole app), the charm-slot animations (CSS), and every charm whose generic card drew nothing (pets, Orchardist and the engine's merge effects such as Bullseye, Lucky and Crit, which the engine draws itself).

**Not checked:** bosses (not items), pets' skill tree portraits, the shop and crate art, and the real phone. Drawing times here are from a software canvas, so compare them with each other, not with the 5 ms boss budget.

`item-animation-audit.png` beside this file shows the flagged ones, in the same groups.

## Results in short

- **No errors:** none of the 357 scenes threw an error or failed to draw.
- **Every fusion has a fused scene of its own** (all 77).
- **Missing, no scene of its own:** 61 charms only get the generic token pop (a few coins or a small icon floating up, sometimes a word such as WIN! or FINISH!). 9 of them have no flourish at all.
- **Charm-slot animation:** 3 broken, 6 missing.
- **Too faint at phone size:** 6.
- **Unclear:** 3 charms share one scene, so they can't be told apart.
- **Costliest to draw:** 6 set pieces cost 10 to 17 times the median scene.
- **Preview page:** 2 cards show nothing although the game draws the effect.
- **Tools:** 6 have no visual of their own (code only).
- **Jars:** nothing flagged.

## Do these first

1. **The broken charm-slot moves** (group 2): a one-word fix each.
2. **The 6 faint ones** (group 3): small scenes that do exist but can't be seen.
3. **The 61 charms with no scene** (group 1): the big job. Best done in batches by theme (the bombs, the seeds, the pets' charms, the economy charms).

## 1. Missing: no scene of their own (61)

These charms fall through to `fxPop`: a few small tokens (coins or the charm's colours) float up from the merge, sometimes with a word. It shows the charm fired but not what it does, and it looks the same for all of them. The standard says every item gets a scene.

Alchemy, Ashes, Balcony, Battery, Berry Bowl, Big Basket, Big Break, Bloom Bomb, Blue Cheese, Citrus Squeeze, Cross-Pollination, Crowd Pleaser, Demolition, Domino, Drumroll, Dynamo, Finisher, Fruit Salad, Gardener, Geode, Golden Berry, Golden Touch, Harvest Moon, Ice Sculptor, Joker Seed, Juggler, Jump Start, Kindling, Landslide, Masquerade, Overdrive, Pay Dirt, Pebble Polish, Pet Collar, Pet Treats, Pinball, Pip Squeak, Rapid Fire, Recycler, Ricochet, Rootstock, Scratch Card, Short Fuse, Showman, Spark Plug, Sweet Tooth, Tip Jar, Tremor, Tropical Punch, Truffle Hunt, Wild Card, Zest Bomb.

**No flourish at all (9):** Big Appetite, Compost Bin, Coupon, Lingering, Loose Change, Savings Account, Seed Bank, Seed Packet, Toolsmith. Most are shop or economy charms (Coupon, Savings Account, Seed Packet, Seed Bank, Loose Change, Toolsmith) that rarely fire in the jar, so a jar scene matters less there; Big Appetite, Compost Bin and Lingering do act in play.

## 2. Charm-slot animation (the charm bar)

| Charms | Problem | Fix |
|---|---|---|
| Supercell, Powder Keg, Slot Machine | Their move is `shake`, and `style.css` has no `m-shake` keyframes, so the icon doesn't move when they trigger (the particles still fly) | Use an existing move (`rattle` or `jiggle`), or add `m-shake` |
| Cracked Mirror, Iron Pact, Lights Out, Tarot Deck, Pressure Cooker, Heart of Stone | No `ANIM` entry, so they get the default hop with no particles | Add entries |
| Photo Finish, Limelight | White particles (`r:#ffffff`), likely lost on the cream slot (code only) | A coloured core, as the art rules ask |

## 3. Too faint or not visible at phone size

| Item | What shows | Seen in |
|---|---|---|
| Quick Hands | Nothing: the speed lines from the drop don't show at all | preview card |
| Safety Net | A faint hatch in the top corners, hidden once fruit fill them | preview card |
| Gold Leaf (gold trail) | Two or three flakes on the falling gold fruit | preview card |
| Juicer | Small pale juice flecks on the cream glass | preview card |
| Gold Standard | A thin grey bar on the rim | generic card (its real state may draw more) |
| Grafter | A thin dark stick on the rim | generic card (its real state may draw more) |

## 4. Unclear: shared scenes

Crescendo, Chain Reaction and Knockout all play the same comic-book hits (`comic`), so the player can't tell which one fired. Encore and Bonfire use their own scenes under other names (`enc`, `bon`): no problem.

## 5. Costliest scenes to draw

Extra drawing time a frame on the software canvas (median scene 0.7 ms): Spectral Orchard 12.64 ms, Stonehenge 11.43 ms, Wheel of Fortune 10.4 ms, Stage Fright 10.2 ms, Hanging Gardens 8 ms, Zen Garden 7.54 ms. All are big set pieces, so some cost is expected; worth a check with `?perf` on the phone, and caching their static parts as images where they aren't yet.

## 6. Preview page (fxlab.html) cards that show nothing

- **Fireworks:** the card passes `boom:{p,on}` without `fw`, and the scene only launches rockets when `fw` is set. The game sends `fw`, so the game is fine; only the preview is blank.
- **Hedge Fund** (the `hfund` card, not `f8hedge`): passes Compound Interest with `hf` and no `fhedge`, so nothing draws. The other Hedge Fund card (`f8hedge`) passes `fhedge`.

## 7. Tools (judged from code only)

- **Own effect:** Cyclone, Sleight of Hand, Bloom, Fine Mesh, Medusa, Golden Hand, Hibachi and the Paring Knife (swipe), Whistle (the cat walks in), Cash Out (ring).
- **The fruit changes, with a burst of particles:** Ripen, Twin, Shears, Harvest, Midas, Petrify, Shatter, Lead Weight, Rewind, Sieve.
- **Visible by nature:** Shake, Whirl, Rumble, Tilt, Moon Boots, Slingshot (aim line), Doubles, Cherry Bomb and Lodestar (the held fruit turns into a bomb or magnet).
- **No visual of their own:** Swap, Free Sample and Double Down (only the Next box or the drop count changes), Stopwatch (a text line), Anchor (borrows the Sticky look, so an anchored fruit reads like the Syrup's sticky fruit), Blender (no effect in the tool itself; Smoothie's "Blended!" is the charm's).
- **Not traced:** Long Arm.

## 8. Starting jars

All 18 jars with art drew without errors; Classic is plain on purpose. Most have moving parts; Kennel and Relay didn't move between the two moments sampled (they may only react to events). The Hourglass Jar's glass uses its own drawing path and wasn't rendered here. Nothing flagged.

## Every charm

Peak = pixels of the jar the animation changes at its biggest moment (at phone size). ms = extra drawing time a frame on the software canvas.

| Charm | id | How it shows | Judged from | Peak | ms | Flag |
|---|---|---|---|---|---|---|
| Abacus | `abacus` | merge aura | render (generic state) | 2812 | 1.34 |  |
| Alchemy | `alch` | generic pop | render (generic state) | 424 | 1.01 | Missing: no scene, generic pop |
| All In | `allin` | fused scene fallin+fwfort | render (preview card) | 6912 | 0.73 |  |
| Alpha | `alpha` | fused scene falpha | render (preview card) | 11568 | 0.46 |  |
| Amphitheatre | `amph` | fused scene cstage+fshow+famph | render (preview card) | 36220 | 2.54 |  |
| Ashes | `ash` | generic pop | code (generic state drew nothing) | 144 | 0.18 | Missing: no scene, generic pop |
| Avalanche | `aval` | fused scene faval | render (preview card) | 10684 | 1.65 |  |
| Balcony | `balc` | generic pop | render (generic state) | 456 | 0.34 | Missing: no scene, generic pop |
| Ballast | `ball` | scene | render (preview card) | 128 | 0.84 |  |
| Balloon Vine | `bvine` | scene | render (preview card) | 59844 | 1.28 |  |
| Battery | `battery` | generic pop | render (generic state) | 388 | 0.46 | Missing: no scene, generic pop |
| Beehive | `hive` | scene | render (preview card) | 53580 | 1.29 |  |
| Bell Miner | `bmin` | scene | render (generic state) | 808 | 0.84 |  |
| Berry Bowl | `bbowl` | generic pop | render (generic state) | 432 | 0.84 | Missing: no scene, generic pop |
| Berry Patch | `berry` | scene | render (preview card) | 53060 | 1.12 |  |
| Berry Picker | `picker` | merge effect in the engine | code (generic state drew nothing) | 0 | 0.4 |  |
| Big Appetite | `appetite` | generic pop, no flourish | code (generic state drew nothing) | 0 | 0.32 | Missing: no scene, plain pop |
| Big Bang | `bigbang` | fused scene gbang | render (preview card) | 17304 | 1.09 |  |
| Big Basket | `bag` | generic pop | code (generic state drew nothing) | 0 | 0.31 | Missing: no scene, generic pop |
| Big Break | `bbrk` | generic pop | render (generic state) | 2848 | 0.23 | Missing: no scene, generic pop |
| Big Spender | `spender` | scene | render (generic state) | 1208 | 2.44 |  |
| Bird of Prey | `bprey` | fused scene falc+fprey | code (generic state drew nothing) | 0 | 0.39 |  |
| Birdbath | `bbath` | scene | render (generic state) | 1448 | 0.36 |  |
| Birdseed | `bseed` | fused scene ckt+fseed | code (generic state drew nothing) | 0 | 0.45 |  |
| Bite Size | `bite` | scene | render (generic state) | 1516 | 1.77 |  |
| Bloom Bomb | `bbomb` | generic pop | render (generic state) | 456 | 0.59 | Missing: no scene, generic pop |
| Blue Cheese | `bcheese` | generic pop | render (generic state) | 472 | 1.05 | Missing: no scene, generic pop |
| Blue Ribbon | `ribbon` | merge aura | render (generic state) | 1560 | 1.14 |  |
| Boarding School | `school` | scene | render (generic state) | 59692 | 0.85 |  |
| Bonfire | `bonfire` | shares bon | render (preview card) | 6892 | 2.13 |  |
| Bottlebrush | `bbrush` | scene | render (generic state) | 60104 | 1.46 |  |
| Bramble Hedge | `bhedge` | scene | render (preview card) | 54420 | 1.16 |  |
| Briar Patch | `briar` | scene | render (generic state) | 400 | 1.11 |  |
| Brinkmanship | `brink` | scene | render (preview card) | 17460 | 4.31 |  |
| Bromeliad Bed | `brom` | scene | render (preview card) | 56268 | 0.92 |  |
| Brushtail Possum | `bpos` | scene | render (generic state) | 952 | 0.7 |  |
| Bullseye | `bull` | merge effect in the engine | code (generic state drew nothing) | 0 | 0.35 |  |
| Bumper Crop | `bump` | scene | render (preview card) | 56836 | 1.45 |  |
| Bush Garden | `bushg` | fused scene fbush | code (generic state drew nothing) | 0 | 0.51 |  |
| Busy Bee | `bee` | pet (drawn by the pet system) | code | 0 | 0.6 |  |
| Butterfly Garden | `bfly` | fused scene fbfly | render (preview card) | 12688 | 1.04 |  |
| Carnival | `carnival` | fused scene gcarn | render (preview card) | 9732 | 0.88 |  |
| Catapult | `cpult` | fused scene gcpult | render (preview card) | 4336 | 0.58 |  |
| Centre Stage | `cstage` | scene | render (preview card) | 34956 | 1.51 |  |
| Chain Blast | `cblast` | scene boom | code (generic state drew nothing) | 132 | 0.69 |  |
| Chain Reaction | `chain` | shares comic | code (generic state drew nothing) | 0 | 0.33 | Unclear: plays Crescendo's comic hits |
| Chameleon Plum | `cplum` | scene | render (preview card) | 62240 | 1.12 |  |
| Change Ringing | `cring` | fused scene bmin+fring | code (generic state drew nothing) | 0 | 0.28 |  |
| Cherry Orchard | `corch` | scene | render (preview card) | 57384 | 1.05 |  |
| Cherry Pit | `pit` | merge effect in the engine | code (generic state drew nothing) | 0 | 0.9 |  |
| Chimera | `chim` | scene | render (generic state) | 1408 | 0.84 |  |
| Chrysalis | `chrys` | pet (drawn by the pet system) | code | 0 | 0.48 |  |
| Cider Mill | `mill` | fused scene fmill | render (preview card) | 12288 | 1.49 |  |
| Cider Press | `cider` | merge effect in the engine | code (generic state drew nothing) | 0 | 0.55 |  |
| Circus | `circus` | fused scene lori+fcirc | code (generic state drew nothing) | 0 | 0.23 |  |
| Citrus Blast | `citblast` | fused scene gcit | render (preview card) | 8116 | 0.62 |  |
| Citrus Grove | `citrus` | scene | render (preview card) | 56812 | 1.11 |  |
| Citrus Squeeze | `csq` | generic pop | render (generic state) | 648 | 0.61 | Missing: no scene, generic pop |
| Clean Plate | `tidy` | scene | render (preview card) | 3868 | 1.85 |  |
| Climbing Ivy | `ivy` | fused scene wire+wall+fivy | render (preview card) | 12548 | 1.72 |  |
| Close Enough | `close` | shares s4close | render (preview card) | 2772 | 0.68 |  |
| Cluster Bomb | `cluster` | fused scene gclus | render (preview card) | 9716 | 0.59 |  |
| Cockatoo | `ckt` | scene | render (generic state) | 924 | 0.64 |  |
| Companion Planting | `comp` | scene | render (preview card) | 54636 | 1.01 |  |
| Compost | `compost` | scene | render (preview card) | 19728 | 2.49 |  |
| Compost Bin | `cbin` | generic pop, no flourish | code (generic state drew nothing) | 200 | 0.65 | Missing: no scene, plain pop |
| Compote | `compote` | scene | render (generic state) | 824 | 1.15 |  |
| Compound Interest | `cint` | scene | render (preview card) | 7484 | 4.79 |  |
| Cornucopia | `horn` | scene | render (preview card) | 1956 | 3.31 |  |
| Coupon | `coupon` | generic pop, no flourish | render (generic state) | 232 | 0.4 | Missing: no scene, plain pop |
| Cracked Mirror | `cmir` | own effect (curse overlay) | render (preview card) | 3944 | 0.77 | Missing charm-slot move |
| Crescendo | `cresc` | shares comic | render (preview card) | 9316 | 0.82 | Unclear: shared with Chain Reaction and Knockout |
| Crop Rotation | `crop` | scene | render (preview card) | 52084 | 1.48 |  |
| Cross-Pollination | `xpol` | generic pop | render (generic state) | 496 | 0.82 | Missing: no scene, generic pop |
| Crowd Pleaser | `crowd` | generic pop | render (generic state) | 204 | 0.4 | Missing: no scene, generic pop |
| Crumbs | `crumbs` | scene | render (generic state) | 1272 | 1.07 |  |
| Crystal Cave | `ccave` | fused scene gccave | render (preview card) | 6436 | 1.07 |  |
| Currawong | `curr` | scene | render (generic state) | 1328 | 0.79 |  |
| Curveball | `curve` | scene | render (preview card) | 620 | 0.47 |  |
| Dandelion Clock | `dand` | scene | render (preview card) | 95348 | 0.86 |  |
| Dandelion Field | `dfield` | scene | render (preview card) | 54708 | 1.37 |  |
| Dawn Chorus | `dawn` | fused scene early+fdawn | code (generic state drew nothing) | 0 | 0.33 |  |
| Demolition | `demo` | generic pop | code (generic state drew nothing) | 132 | 0.28 | Missing: no scene, generic pop |
| Dive Bomb | `dbomb` | fused scene swoop+enc+fdbomb | code (generic state drew nothing) | 0 | 0.88 |  |
| Doggy Bag | `dbag` | scene | render (generic state) | 864 | 0.84 |  |
| Domino | `dom` | generic pop | render (generic state) | 704 | 0.89 | Missing: no scene, generic pop |
| Double Blossom | `dblos` | scene | render (preview card) | 55856 | 0.92 |  |
| Double or Nothing | `dnoth` | scene | render (preview card) | 1668 | 0.9 |  |
| Double Take | `dtake` | shares s4dt | render (preview card) | 4384 | 0.72 |  |
| Drumroll | `droll` | generic pop | render (generic state) | 1316 | 0.14 | Missing: no scene, generic pop |
| Dynamo | `dynamo` | generic pop | render (generic state) | 552 | 0.59 | Missing: no scene, generic pop |
| Early Bird | `early` | scene | render (preview card) | 1684 | 0.82 |  |
| Echo | `echo` | shares s4echo | render (preview card) | 5804 | 1.13 |  |
| Eden | `eden` | fused scene feden | render (preview card) | 18676 | 4.66 |  |
| Encore | `encore` | shares enc | render (preview card) | 5640 | 0.7 |  |
| Family Tree | `ftree` | scene | render (generic state) | 3056 | 2.86 |  |
| Fat Wallet | `wallet` | merge aura | render (generic state) | 2100 | 1.45 |  |
| Feast | `feast` | fused scene ffeast | render (preview card) | 6980 | 4.34 |  |
| Feeding Frenzy | `frenzy` | fused scene fry+ffrenzy | render (preview card) | 11728 | 2.1 |  |
| Fertile Ground | `fertile` | shares s4fert | render (preview card) | 2636 | 0.79 |  |
| Finisher | `fin` | generic pop | render (generic state) | 2148 | 0.62 | Missing: no scene, generic pop |
| Firefly Glade | `glade` | scene | render (preview card) | 52796 | 1.07 |  |
| Fireworks | `boom` | scene | render (preview card) | 0 | 0.51 | Preview card blank |
| Flock | `flock` | scene | render (generic state) | 3976 | 0.68 |  |
| Floor Show | `fshow` | scene | render (preview card) | 120324 | 1.05 |  |
| Flying Fox | `ffox` | scene | render (generic state) | 1820 | 1.09 |  |
| Fondue | `fondue` | fused scene gfondue | render (preview card) | 4252 | 0.71 |  |
| Forecast | `fore` | scene | render (preview card) | 54980 | 1.26 |  |
| Fort Knox | `fknox` | fused scene gknox | render (preview card) | 8892 | 0.47 |  |
| Fortune Teller | `fortune` | scene | render (preview card) | 55248 | 1.03 |  |
| Four Seasons | `seasons` | scene | render (preview card) | 59052 | 1.04 |  |
| Four-Leaf Clover | `fourleaf` | fused scene fclover+fwfort | render (preview card) | 10440 | 1.24 |  |
| Frost Pocket | `fpock` | scene | render (preview card) | 50276 | 1.39 |  |
| Fruit Fly Trap | `ftrap` | scene | render (preview card) | 54796 | 0.98 |  |
| Fruit Salad | `fsalad` | generic pop | render (generic state) | 432 | 0.72 | Missing: no scene, generic pop |
| Full Deck | `fdeck` | fused scene gdeck | render (preview card) | 13052 | 1.47 |  |
| Full House | `crew` | scene | render (preview card) | 14100 | 2.04 |  |
| Gardener | `gard` | generic pop | render (generic state) | 640 | 0.86 | Missing: no scene, generic pop |
| Gargoyle | `garg` | scene | render (preview card) | 1228 | 0.49 |  |
| Geode | `geode` | generic pop | render (generic state) | 812 | 0.86 | Missing: no scene, generic pop |
| Ghost Bat | `gbat` | scene | render (generic state) | 2012 | 1.01 |  |
| Glass Blade | `glass` | shares s4glass | render (preview card) | 4136 | 0.76 |  |
| Glasshouse Graft | `ggraft` | scene | render (preview card) | 55724 | 1.37 |  |
| Gobbler | `gobble` | shares s4gob | render (preview card) | 4592 | 0.8 |  |
| Gold Digger | `gdig` | fused scene ggdig | render (preview card) | 9308 | 1.23 |  |
| Gold Leaf | `leaf` | own effect (curse overlay) | render (preview card) | 108 | 0.86 | Too faint: two flakes on a falling gold fruit |
| Gold Plating | `gplate` | scene | render (preview card) | 540 | 0.52 |  |
| Gold Standard | `gstd` | scene | render (generic state) | 232 | 0.22 | Too faint: A thin grey bar (with a generic state) |
| Golden Age | `gage` | fused scene fgage | render (preview card) | 14364 | 1.8 |  |
| Golden Apple Tree | `gapple` | scene | render (preview card) | 57036 | 1.61 |  |
| Golden Berry | `gberry` | generic pop | render (generic state) | 472 | 0.62 | Missing: no scene, generic pop |
| Golden Goose | `goose` | fused scene fgoose | render (preview card) | 6388 | 0.9 |  |
| Golden Hour | `ghour` | scene | render (preview card) | 53948 | 1.13 |  |
| Golden Rain | `grain` | scene | render (preview card) | 7532 | 1.12 |  |
| Golden Touch | `gold` | generic pop | render (generic state) | 784 | 0.81 | Missing: no scene, generic pop |
| Gourd Vine | `gourd` | scene | render (preview card) | 55032 | 0.57 |  |
| Grafter | `graft` | scene | render (generic state) | 540 | 1.1 | Too faint: A thin dark stick (with a generic state) |
| Grafting Vine | `vine` | scene | render (preview card) | 56864 | 0.94 |  |
| Grand Finale | `gfin` | fused scene comic+fgfin | render (preview card) | 18764 | 1.86 |  |
| Greenhouse | `green` | fused scene fgreen | render (preview card) | 11948 | 2.05 |  |
| Gum Tree | `gumt` | scene | render (generic state) | 59920 | 0.93 |  |
| Gunpowder Tree | `gtree` | scene | render (preview card) | 57344 | 1.11 |  |
| Hall Pass | `hpass` | scene | render (generic state) | 1960 | 2 |  |
| Hallmark | `hall` | scene | render (preview card) | 2832 | 2.44 |  |
| Hanging Gardens | `hgard` | fused scene fhgard | render (preview card) | 17260 | 8 | Costly: 8 ms extra a frame here |
| Harvest Festival | `hfest` | fused scene fhfest | render (preview card) | 15224 | 1.08 |  |
| Harvest Moon | `hmoon` | generic pop | render (generic state) | 2784 | 0.5 | Missing: no scene, generic pop |
| Hat Trick | `htrick` | shares s4hat | render (preview card) | 6056 | 0.98 |  |
| Haunted Glasshouse | `hglass` | fused scene ghgl | code (generic state drew nothing) | 0 | 0.12 |  |
| Haunted Orchard | `haunt` | scene | render (preview card) | 57004 | 1.11 |  |
| Headliner | `headline` | fused scene enc+fhead | render (preview card) | 5412 | 0.31 |  |
| Heart of Stone | `hstone` | scene | render (preview card) | 4228 | 0.68 | Missing charm-slot move |
| Heavyweight | `heavy` | scene | render (preview card) | 2892 | 0.73 |  |
| Hedge Fund | `hfund` | fused scene cint+fhedge | render (preview card) | 0 | 2.3 | Preview card blank |
| Hedgehog | `hog` | pet (drawn by the pet system) | code | 0 | 0.36 |  |
| Heirloom | `heir` | merge aura | code (generic state drew nothing) | 148 | 1.58 |  |
| High Wire | `wire` | scene | render (preview card) | 5600 | 1.23 |  |
| Hoarder | `hoard` | merge aura | render (generic state) | 2388 | 1.86 |  |
| Holly Bush | `holly` | scene | render (preview card) | 55932 | 1.23 |  |
| Honey Pot | `honey` | merge aura | render (generic state) | 1352 | 1.75 |  |
| Honeycomb | `hcomb` | fused scene fhcomb | render (preview card) | 17452 | 2.14 |  |
| Horseshoe | `shoe` | scene | render (preview card) | 2340 | 1.1 |  |
| Hot Bed | `hotbed` | scene | render (preview card) | 54576 | 0.89 |  |
| Hot Streak | `hot` | scene | render (preview card) | 33516 | 1.87 |  |
| Hothouse | `hothouse` | scene | render (preview card) | 54812 | 1.44 |  |
| Hybrid Vigour | `hvig` | scene | render (generic state) | 2092 | 2.52 |  |
| Hybrid Vigour II | `hvig2` | scene hvig | code (generic state drew nothing) | 0 | 0.37 |  |
| Hybrid Vigour III | `hvig3` | scene hvig | code (generic state drew nothing) | 0 | 0.42 |  |
| Hybrid Vigour IV | `hvig4` | scene hvig | code (generic state drew nothing) | 0 | 0.46 |  |
| Ice Sculptor | `isculpt` | generic pop | render (generic state) | 464 | 0.44 | Missing: no scene, generic pop |
| Iron Pact | `ipact` | own effect (curse overlay) | render (preview card) | 1904 | 1.06 | Missing charm-slot move |
| Jam | `jam` | fused scene fjam | render (preview card) | 8464 | 2.05 |  |
| Joker Seed | `joker` | generic pop | render (generic state) | 260 | 0.52 | Missing: no scene, generic pop |
| Juggler | `juggle` | generic pop | render (generic state) | 560 | 0.4 | Missing: no scene, generic pop |
| Juicer | `juicer` | scene | render (preview card) | 788 | 0.46 | Too faint: Juice flecks are small and pale on the cream glass |
| Jump Start | `jstart` | generic pop | render (generic state) | 708 | 0.72 | Missing: no scene, generic pop |
| Kaleidoscope Rose | `krose` | scene | render (preview card) | 55344 | 0.99 |  |
| Keepsake | `keep` | fused scene fkeep | render (preview card) | 8628 | 0.95 |  |
| Kindling | `kindl` | generic pop | render (generic state) | 512 | 0.9 | Missing: no scene, generic pop |
| Kintsugi | `kintsugi` | scene | render (generic state) | 384 | 0.36 |  |
| Knockout | `knock` | shares comic | render (preview card) | 12156 | 0.57 | Unclear: plays Crescendo's comic hits |
| Ladybird | `lady` | pet (drawn by the pet system) | code | 0 | 0.31 |  |
| Landslide | `lslide` | generic pop | code (generic state drew nothing) | 176 | 0.59 | Missing: no scene, generic pop |
| Late Harvest | `lateh` | scene | render (preview card) | 56592 | 1.81 |  |
| Lemon Terrace | `lterr` | scene | render (preview card) | 58492 | 1.3 |  |
| Lights Out | `lout` | own effect (curse overlay) | render (preview card) | 3600 | 1.15 | Missing charm-slot move |
| Limbo | `limbo` | scene | render (preview card) | 4920 | 1.83 |  |
| Limelight | `lime` | scene | render (preview card) | 139420 | 5.6 |  |
| Lingering | `linger` | generic pop, no flourish | render (generic state) | 388 | 0.24 | Missing: no scene, plain pop |
| Lizard Thicket | `lthick` | fused scene glzd | code (generic state drew nothing) | 0 | 0.23 |  |
| Lob | `lob` | scene curve | render (generic state) | 208 | 0.57 |  |
| Lodestone | `lode` | scene | render (preview card) | 52964 | 1.25 |  |
| Loose Change | `lchange` | generic pop, no flourish | render (generic state) | 232 | 0.49 | Missing: no scene, plain pop |
| Low Tide | `low` | scene | render (preview card) | 35228 | 2.42 |  |
| Lucky Clover | `lucky` | merge effect in the engine | code (generic state drew nothing) | 0 | 0.64 |  |
| Magpie | `magpie` | scene | render (preview card) | 1684 | 0.69 |  |
| Maple Tap | `mtap` | scene | render (preview card) | 56972 | 1.47 |  |
| Marathon | `marathon` | scene fmar | render (preview card) | 68960 | 2.31 |  |
| Marmalade | `marm` | fused scene fmarm | render (preview card) | 13224 | 2 |  |
| Masquerade | `masq` | generic pop | render (generic state) | 288 | 0.72 | Missing: no scene, generic pop |
| Masquerade Ball | `mball` | fused scene fmball | render (preview card) | 19728 | 4.85 |  |
| Medley | `medley` | merge effect in the engine | code (generic state drew nothing) | 0 | 0.65 |  |
| Melon Fever | `fever` | scene | render (preview card) | 4456 | 1.2 |  |
| Melon Mania | `mania` | fused scene heavy+fmania | render (preview card) | 10212 | 0.76 |  |
| Menagerie | `zoo` | fused scene fzoo | render (preview card) | 15576 | 2.19 |  |
| Metronome | `metro` | scene | render (preview card) | 852 | 0.7 |  |
| Mimic | `mimic` | scene | render (generic state) | 840 | 1.31 |  |
| Mockingbird | `mockb` | fused scene curr+fmock | code (generic state drew nothing) | 0 | 0.63 |  |
| Mole | `mole` | pet (drawn by the pet system) | code | 0 | 0.58 |  |
| Momentum | `moment` | shares s4mom | render (preview card) | 2368 | 0.32 |  |
| Money Tree | `mtree` | scene | render (preview card) | 56948 | 1.23 |  |
| Monoculture | `mono` | scene | render (preview card) | 54680 | 1.01 |  |
| Monstera | `monst` | scene | render (generic state) | 62060 | 0.82 |  |
| Morning Dew | `dew` | scene | render (preview card) | 49412 | 0.76 |  |
| Mushroom Ring | `mring` | scene | render (preview card) | 52940 | 0.73 |  |
| Mutagen | `mutag` | scene | render (generic state) | 53536 | 0.85 |  |
| Nectar | `nectar` | fused scene fnect | render (preview card) | 10536 | 3.5 |  |
| Nursery | `nurs` | merge aura | render (generic state) | 3576 | 1.59 |  |
| Old Henhouse | `hhen` | fused scene ghen | code (generic state drew nothing) | 0 | 0.47 |  |
| Old Oak | `oak` | scene | render (preview card) | 6160 | 0.69 |  |
| Orange Blossom | `oblos` | scene | render (preview card) | 55764 | 0.8 |  |
| Orchardist | `orch` | scene | code (generic state drew nothing) | 0 | 0.45 |  |
| Orchestra | `orchs` | fused scene forchs | render (preview card) | 19332 | 4.93 |  |
| Overdrive | `drive` | generic pop | render (generic state) | 352 | 0.61 | Missing: no scene, generic pop |
| Pack Leader | `pack` | merge aura | render (generic state) | 1708 | 1.11 |  |
| Party Popper | `popper` | scene | render (generic state) | 272 | 0.45 |  |
| Passerby | `passer` | pet (drawn by the pet system) | code | 0 | 0.33 |  |
| Pay Dirt | `pdirt` | generic pop | render (generic state) | 1168 | 0.74 | Missing: no scene, generic pop |
| Pea Shooter | `pea` | scene | render (generic state) | 584 | 0.65 |  |
| Pear Espalier | `espal` | scene | render (preview card) | 59212 | 1.02 |  |
| Pebble Polish | `ppol` | generic pop | code (generic state drew nothing) | 92 | 0.35 | Missing: no scene, generic pop |
| Peregrine Falcon | `falc` | scene | render (generic state) | 2152 | 0.48 |  |
| Pet Bowl | `bowl` | scene | render (preview card) | 3868 | 2.62 |  |
| Pet Caterpillar | `pet` | pet (drawn by the pet system) | code | 0 | 0.21 |  |
| Pet Collar | `collar` | generic pop | render (generic state) | 392 | 0.56 | Missing: no scene, generic pop |
| Pet Treats | `treats` | generic pop | render (generic state) | 288 | 0.54 | Missing: no scene, generic pop |
| Philosopher's Stone | `phil` | fused scene fphil | render (preview card) | 10160 | 1.07 |  |
| Phoenix | `phoenix` | scene | render (preview card) | 7408 | 1.05 |  |
| Photo Finish | `clutch` | scene | render (preview card) | 67824 | 2.43 |  |
| Pick Your Own | `pyo` | scene | render (preview card) | 64744 | 0.82 |  |
| Picnic | `picnic` | fused scene fpicnic | render (preview card) | 10448 | 3.41 |  |
| Piggy Bank | `piggy` | scene | render (preview card) | 1500 | 0.62 |  |
| Pinball | `pinball` | generic pop | code (generic state drew nothing) | 100 | 0.5 | Missing: no scene, generic pop |
| Pip Collector | `pip` | scene | render (preview card) | 4312 | 2.8 |  |
| Pip Squeak | `psq` | generic pop | render (generic state) | 1200 | 0.07 | Missing: no scene, generic pop |
| Playground | `play` | fused scene fplay | render (preview card) | 16816 | 6.16 |  |
| Pollen Count | `pcount` | merge aura | code (generic state drew nothing) | 0 | 0.62 |  |
| Polyculture | `poly` | merge aura | render (generic state) | 2812 | 1.4 |  |
| Powder Keg | `pkeg` | fused scene fpkeg | render (preview card) | 18424 | 6.08 | Broken charm-slot move |
| Pressure Cooker | `pcook` | own effect (curse overlay) | render (preview card) | 2748 | 0.66 | Missing charm-slot move |
| Prospector | `prosp` | scene | render (preview card) | 53524 | 0.9 |  |
| Puffball Vine | `pufv` | fused scene gpuf | code (generic state drew nothing) | 0 | 0.24 |  |
| Quick Hands | `quick` | scene | render (preview card) | 96 | 1.02 | Too faint: No speed lines show at all |
| Quokka | `qok` | scene | code (generic state drew nothing) | 0 | 0.55 |  |
| Rabbit's Foot | `foot` | scene | render (generic state) | 2424 | 2.83 |  |
| Rainbow Lorikeet | `lori` | scene | code (generic state drew nothing) | 0 | 0.45 |  |
| Rapid Fire | `rfire` | generic pop | render (generic state) | 528 | 0.43 | Missing: no scene, generic pop |
| Recycler | `recyc` | generic pop | render (generic state) | 552 | 0.91 | Missing: no scene, generic pop |
| Rich Mulch | `mulch` | scene | render (preview card) | 54940 | 1.31 |  |
| Rich Soil | `soil` | scene | render (preview card) | 53100 | 5.07 |  |
| Ricochet | `ricochet` | generic pop | render (generic state) | 408 | 0.28 | Missing: no scene, generic pop |
| Ringtail Possum | `rpos` | scene | render (generic state) | 944 | 0.34 |  |
| Ripening | `ripe` | shares s4ripe | render (preview card) | 756 | 0.56 |  |
| Rock Garden | `rgard` | scene | render (preview card) | 52200 | 1.37 |  |
| Root Cellar | `cellar` | scene | render (preview card) | 53984 | 0.86 |  |
| Rootstock | `root` | generic pop | render (generic state) | 632 | 0.68 | Missing: no scene, generic pop |
| Rottnest | `rottn` | fused scene qok+cstage+frott | code (generic state drew nothing) | 0 | 0.69 |  |
| Rubber Tree | `rubber` | scene | render (preview card) | 56156 | 1.02 |  |
| Safety Net | `net` | scene | render (preview card) | 1472 | 0.94 | Too faint: Corner net is a faint hatch, lost once fruit fill the corners |
| Sanctuary | `sanct` | fused scene fsanct | code (generic state drew nothing) | 0 | 0.44 |  |
| Savings Account | `bank` | generic pop, no flourish | render (generic state) | 232 | 0.44 | Missing: no scene, plain pop |
| Scratch Card | `scratch` | generic pop | render (generic state) | 1620 | 1 | Missing: no scene, generic pop |
| Scrumping | `scrump` | scene | render (preview card) | 59424 | 1.21 |  |
| Séance | `seance` | scene | render (generic state) | 1432 | 1.07 |  |
| Second Helping | `second` | scene | render (preview card) | 55136 | 0.42 |  |
| Seed Bank | `sbank` | generic pop, no flourish | code (generic state drew nothing) | 192 | 0.69 | Missing: no scene, plain pop |
| Seed Drill | `drill` | scene | render (preview card) | 58544 | 1.14 |  |
| Seed Packet | `packet` | generic pop, no flourish | code (generic state drew nothing) | 196 | 0.47 | Missing: no scene, plain pop |
| Seed Rain | `srain` | scene | render (preview card) | 52668 | 1.12 |  |
| Seed Vault | `svault` | fused scene fsvault | render (preview card) | 16972 | 1.47 |  |
| Seedpod Tree | `podt` | scene | render (preview card) | 60448 | 1.39 |  |
| Sharpshooter | `sharp` | fused scene gsharp | render (preview card) | 6116 | 0.87 |  |
| Short Fuse | `shortf` | generic pop | code (generic state drew nothing) | 112 | 0.59 | Missing: no scene, generic pop |
| Showman | `show` | generic pop | code (generic state drew nothing) | 120 | 0.15 | Missing: no scene, generic pop |
| Shrapnel | `shrap` | scene boom | code (generic state drew nothing) | 112 | 0.38 |  |
| Siamese Squash | `squash` | scene | render (preview card) | 55604 | 0.68 |  |
| Singularity | `sing` | fused scene fsing | render (preview card) | 18640 | 5.23 |  |
| Sinkhole | `sink` | scene | render (preview card) | 53780 | 1.08 |  |
| Skyline | `sky` | merge aura | render (generic state) | 472 | 1.01 |  |
| Skyscraper | `skyscr` | fused scene fsky | render (preview card) | 14800 | 0.94 |  |
| Slot Machine | `slotm` | fused scene fslotm | render (preview card) | 14932 | 3.31 | Broken charm-slot move |
| Slow Cook | `slow` | scene | render (preview card) | 1724 | 1.24 |  |
| Small Fry | `fry` | scene | render (preview card) | 3432 | 2.03 |  |
| Smoothie | `smoothie` | fused scene juicer+fsmoo | render (preview card) | 8480 | 1.44 |  |
| Snack Pack | `snack` | fused scene fsnack | render (preview card) | 16048 | 1.3 |  |
| Snake Eyes | `snake` | scene | render (preview card) | 2400 | 0.68 |  |
| Snowball | `snow` | scene | render (preview card) | 2628 | 0.62 |  |
| Spark Bush | `sbush` | scene | render (preview card) | 55276 | 1.21 |  |
| Spark Plug | `spark` | generic pop | render (generic state) | 704 | 0.76 | Missing: no scene, generic pop |
| Specimen Board | `spec` | scene | render (generic state) | 2172 | 1.66 |  |
| Spectral Orchard | `sporch` | fused scene fsporch | render (preview card) | 22780 | 12.64 | Costly: 12.64 ms extra a frame here |
| Sprout | `sprout` | merge effect in the engine | code (generic state drew nothing) | 0 | 0.43 |  |
| Stage Fright | `fright` | scene | render (preview card) | 30372 | 10.2 | Costly: 10.2 ms extra a frame here |
| Still Water | `still` | fused scene tidy+low+fstill | render (preview card) | 39248 | 5.76 |  |
| Stonehenge | `sthenge` | fused scene fsthenge | render (preview card) | 28304 | 11.43 | Costly: 11.43 ms extra a frame here |
| Stowaway | `stow` | scene | render (preview card) | 1288 | 0.55 |  |
| Strawberry Runners | `runner` | scene | render (preview card) | 54516 | 0.78 |  |
| Sugar Glass Pear | `sglass` | scene | render (preview card) | 53684 | 1.26 |  |
| Sugar Maple | `smaple` | scene | render (preview card) | 57068 | 1.01 |  |
| Sunflower Row | `sunf` | scene | render (preview card) | 58888 | 0.46 |  |
| Supercell | `scell` | fused scene fscell | render (preview card) | 22868 | 3.82 | Broken charm-slot move |
| Supernova | `nova` | scene | render (preview card) | 63636 | 1.27 |  |
| Sweet Spot | `crit` | merge effect in the engine | code (generic state drew nothing) | 0 | 0.39 |  |
| Sweet Tooth | `stooth` | generic pop | render (generic state) | 472 | 0.69 | Missing: no scene, generic pop |
| Swoop | `swoop` | scene | code (generic state drew nothing) | 0 | 0.34 |  |
| Tarot Deck | `tarot` | own effect (curse overlay) | render (preview card) | 4548 | 1.39 | Missing charm-slot move |
| Termite Mound | `term` | scene | render (preview card) | 54400 | 0.66 |  |
| Terraces | `terr` | scene | render (preview card) | 55036 | 0.93 |  |
| The Mint | `mint` | fused scene fmint | render (preview card) | 9248 | 1 |  |
| The Splice | `splice` | scene | render (generic state) | 1956 | 1.88 |  |
| Tiki Bar | `tiki` | scene | render (preview card) | 6236 | 0.84 |  |
| Time Machine | `tmach` | fused scene ftmach | render (preview card) | 17956 | 5.28 |  |
| Tip Jar | `tjar` | generic pop | render (generic state) | 600 | 0.59 | Missing: no scene, generic pop |
| Toolshed | `tsh` | scene | render (generic state) | 1988 | 1.39 |  |
| Toolshed II | `tsh2` | scene tsh | code (generic state drew nothing) | 0 | 0.33 |  |
| Toolshed III | `tsh3` | scene tsh | code (generic state drew nothing) | 0 | 0.48 |  |
| Toolsmith | `tsmith` | generic pop, no flourish | render (generic state) | 220 | 0.8 | Missing: no scene, plain pop |
| Treasure Hunter | `hunter` | fused scene magpie+fhunter | render (preview card) | 14948 | 1.28 |  |
| Treat Tree | `treat` | scene | render (preview card) | 55952 | 0.87 |  |
| Tremor | `tremor` | generic pop | render (generic state) | 300 | 0.62 | Missing: no scene, generic pop |
| Trick Shot | `trick` | merge effect in the engine | code (generic state drew nothing) | 0 | 0.28 |  |
| Triple Yolk | `tyolk` | scene | render (generic state) | 520 | 0.68 |  |
| Tropical Breeze | `tbrz` | scene | render (preview card) | 53440 | 1.11 |  |
| Tropical Punch | `tpunch` | generic pop | render (generic state) | 992 | 0.73 | Missing: no scene, generic pop |
| Truant's Note | `tnote` | scene | render (preview card) | 4100 | 2.85 |  |
| Truffle Hunt | `truffle` | generic pop | render (generic state) | 612 | 0.65 | Missing: no scene, generic pop |
| Twin Stem | `tstem` | scene | render (preview card) | 56924 | 0.99 |  |
| Valencia Grove | `valen` | scene | render (preview card) | 58072 | 0.77 |  |
| Vineyard | `vineyd` | scene | render (preview card) | 59376 | 1.08 |  |
| Vintage | `vintage` | merge aura | render (generic state) | 1556 | 0.91 |  |
| Volcano | `volcano` | fused scene | render (preview card) | 17716 | 2.52 |  |
| Volunteer Seedlings | `vol` | scene | render (preview card) | 51800 | 0.71 |  |
| Wallflower | `wall` | scene | render (preview card) | 5664 | 0.63 |  |
| Weeding | `weed` | scene | render (preview card) | 55636 | 1.06 |  |
| Well Fed | `wfed` | scene | render (generic state) | 1428 | 1.97 |  |
| Wheel of Fortune | `wfort` | fused scene fwfort | render (preview card) | 12344 | 10.4 | Costly: 10.4 ms extra a frame here |
| Whipbird | `whip` | scene | render (generic state) | 2252 | 0.36 |  |
| White Flag | `flag` | scene | render (preview card) | 1256 | 1.29 |  |
| Wild Card | `wcard` | generic pop | render (generic state) | 288 | 0.52 | Missing: no scene, generic pop |
| Wildfire | `wildfire` | fused scene hot+comic+fwild | render (preview card) | 23676 | 2.47 |  |
| Will-o'-Wisp | `wisp` | scene | render (preview card) | 53640 | 1.04 |  |
| Wind Sock | `wsock` | scene | render (preview card) | 53088 | 0.98 |  |
| Windfall | `wfall` | scene | render (preview card) | 57724 | 1.26 |  |
| Workshop | `wshop` | fused scene gwshop | render (preview card) | 7532 | 0.6 |  |
| Zen Garden | `zen` | fused scene | render (preview card) | 24604 | 7.54 | Costly: 7.54 ms extra a frame here |
| Zest | `zest` | merge effect in the engine | code (generic state drew nothing) | 0 | 0.53 |  |
| Zest Bomb | `zbomb` | generic pop | code (generic state drew nothing) | 140 | 0.63 | Missing: no scene, generic pop |
