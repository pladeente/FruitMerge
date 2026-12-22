# Overripe profile art, batch 3 (22 Dec 2026)

New profile cosmetics, all themed on the game's items, jars and builds. **Art only: nothing here is wired into the game**, and no game file changed.
Open `preview.html` from the repo (it uses the game's own `font.css`) to see everything animated at the game's timings. `gifs/` and `sheets/` hold the same as GIFs and still contact sheets.

| File | What it is |
|---|---|
| `kit.js` | `PFA`, the small drawing kit every picture and frame uses (signed-distance shapes, shading from the upper left with a dark outline, ramps). Paste once above `AVD` when wiring in |
| `pictures.js` | `AVD2`: 31 profile pictures in the `AVD` code format (`{bg, N:32, F, t, d(px,f)}`, like Masked), each with `n`, its display name. Helpers `AVP` and `AVR8` |
| `frames.js` | `FMD3`: 9 profile frames in the `FMD` format (`{W,H,X0,Y0,F,d(px,f)}`, 8 fps), each with `n`. Helper `FMP` |
| `titles.css` | 13 animated title looks, one class each (`tx-...`) |
| `preview.html` | Everything live at real sizes: pictures at 88 and 44 px, frames at 62 and 132 px round any picture, titles beside the shared Legendary look they would replace, a leaderboard mock-up |
| `gifs/` | `pictures.gif`, `ripeness8-jars.gif`, `frames.gif`, `hardcore-set.gif` |
| `sheets/` | Every animation frame of each picture (`pic_<id>.png`, 10 px a cell with a 44 px copy) and frame (`frame_<id>.png`) |

Global names are new to the game (`PFA`, `AVP`, `AVR8`, `AVD2`, `FMP`, `FMD3`; `PK` and `PXK` are taken, so the kit is `PFA`). Keyframe names (`tx...`) don't clash with `style.css`.

## Profile pictures: charms, Orchard and play styles (12)

All 32-cell pictures shown at half size, like Masked and Ultra Instinct Cherry. Each is named after a real item so the unlock can come from that item.

| id | Name | Theme | What moves |
|---|---|---|---|
| `piggy` | Piggy Bank | money builds | a coin drops into the slot, the pig dips and blinks |
| `clover` | Lucky Clover | luck | sways, a dewdrop glints, gold sparkles |
| `fuse` | Short Fuse | bomb builds | the fuse spark flares and throws embers, the bomb shivers |
| `streak` | Hot Streak | combos | a flaming cherry streaks along, flames flicker |
| `mtree` | Money Tree | Orchard | coins glint in turn, one drops and lands on the pile |
| `glade` | Firefly Glade | Orchard | a firefly hovers, its tail glows brighter and dimmer, others blink |
| `mring` | Mushroom Ring | Orchard | the toadstool bobs, spores drift up |
| `battery` | Battery | charging tools | charge bars fill, a bolt lights and sparks jump |
| `metro` | Metronome | timing | the arm swings and ticks at each end |
| `knock` | Knockout | big fruit, Heavyweight | a boxing glove winds back and punches, a burst on impact |
| `sling` | Trick Shot | throwing, the Slingshot | pulls a cherry back, fires it, reloads |
| `phoenix` | Phoenix | Legendary charm | beats its burning wings, crest and tail flicker, embers |

## Ripeness 8 pictures, one for each starting jar (18, plus `hard8` for the Hardcore Jar)

Each is for winning on Ripeness 8 with that jar. All share two gold twinkles in opposite corners, half a loop apart (`AVR8`), so they read as one set. They are close-ups, not the jar picker's jar art.

| id | Jar | Name | What moves |
|---|---|---|---|
| `r8_classic` | Classic | Cherry Royalty | the cherry pair in a gold crown, bobbing in turn |
| `r8_kit` | Tool Kit | Master Mechanic | wrench and hammer over a turning gear, a glint runs down them |
| `r8_bare` | Crate | Crate Diver | the crate rattles, the lid pops on a glow, two eyes peek out |
| `r8_see` | Seesaw | Balancing Act | an Orange rolls along a tipping plank |
| `r8_clock` | Clockwork | Right on Time | a gold pocket watch, the second hand sweeps round |
| `r8_giant` | Giant | Big Fruit Energy | a giant grinning Orange breathes, a tiny Cherry wobbles on top |
| `r8_moon` | Moon | Moonwalker | a sleepy crescent moon in a nightcap, a Grape floats up and down |
| `r8_hour` | Hourglass | Sands of Time | fruit-coloured sand trickles through the neck |
| `r8_green` | Greenhouse | Green Thumb | a potted flower opens and closes under the glass |
| `r8_kennel` | Kennel | Top Dog | a dachshund pup with a gold tag flaps its ears, pants and blinks |
| `r8_quarry` | Quarry | Rock Breaker | a pickaxe strikes a rock, it cracks and shows gold |
| `r8_jester` | Jester | Court Jester | a jester's bells swing, he winks |
| `r8_relay` | Relay | Combo Keeper | a chequered flag ripples, speed streaks fly past |
| `r8_market` | Market | Market Mogul | coins hop out of a money sack under an awning |
| `r8_graft` | Graft | Grafted | a half Cherry, half Lemon fruit sways, a glint runs down the seam |
| `r8_terra` | Terrarium | Bottled Garden | the fruit under a glass dome flicks through its variants |
| `r8_rand` | Random | Roll the Dice | a die tumbles in through its faces and lands on six |
| `r8_blend` | Blender | Smoothie Master | a smoothie swirls, the blade spins, the buttons blink |

The Hardcore Jar's Ripeness 8 picture is `hard8`, in the Hardcore set below, so all 19 jars have one.

## Profile frames (8, plus the Hardcore one)

Same format as Fusion II (`f2`), so `fmB`, `fmE` and `avH` take them as they are. Every band is the usual 3 cells with an outline on both sides; nothing draws inside the picture past its 1-cell margin (`FMP` clears it).

| id | Name | W x H | X0, Y0 | Theme | What moves |
|---|---|---|---|---|---|
| `jack` | Jackpot | 32 x 42 | 7, 16 | Slot Machine, Scratch Card, High Roller | marquee bulbs chase round, the reels spin and stop on 7-7-7 one by one, the lever pulls, the cabinet flashes |
| `gear` | Clockwork | 34 x 44 | 8, 12 | Clockwork Jar, Metronome | a big gear drives a small one, a pendulum swings below |
| `hive` | Honeycomb | 32 x 42 | 7, 14 | Busy Bee, Honey Pot | a skep on top, honey drips swell and fall, a bee flies a lap |
| `void` | Event Horizon | 34 x 40 | 8, 12 | Singularity | a black hole in its spinning ring, sparks orbit, stars spiral in |
| `laurel` | Victory Laurel | 34 x 44 | 8, 12 | winning runs | a shine climbs the laurel leaves, the ribbon tails flutter, the star turns |
| `web` | Anansi's Web | 34 x 44 | 8, 16 | the Collector | the band is a web that sways, dew glints, a spider drops and climbs back, a wrapped catch hangs on it |
| `rot` | Overripe | 32 x 42 | 7, 12 | Compost, the Rot | a soft mottled band with mould, juice drips, a fruit fly loops |
| `storm` | Thunderhead | 34 x 44 | 8, 16 | Supercell, Spark Plug, the Storm | a storm cloud on top, lightning forks down the side, a spark races round, rain |

The five frames from 18 Dec (Overgrowth, Rind Royale, Hellfire, Cold Snap, Kraken's Grip, in `art/social` on the Duet branch) are separate and still unwired too.

## Animated titles (12 Legendary titles get their own look)

Today every Legendary title (tr 4) shares one look, `t4` (a rainbow gradient). These give twelve of them a look of their own, the way Crikey! (`tcr`) and Ascended (`tui`) already have. Nothing is removed: the other Legendary titles keep `t4`, and these keep their names and awards.

| Title | Award | Class | The look |
|---|---|---|---|
| Overripe | Juiced: win on Ripeness 8 | `tx-ovr` | yellow going khaki and brown in creeping bands, a juice drop falls, a fly loops |
| Midas | make Golden Age | `tx-mid` | solid gold, a white shine steps across, a twinkle |
| Stormcaller | make Supercell | `tx-stc` | slate letters that flash white and blue twice, rain |
| Event Horizon | make Singularity | `tx-evh` | black letters with a pulsing violet rim, pulled in and let go, a spark in orbit |
| Phantom | make Spectral Orchard | `tx-phn` | pale ghost letters that fade in and out and drift |
| Demolitionist | make Powder Keg | `tx-dem` | orange letters that shake as a burst of sparks goes off |
| Watermelon Royalty | Melon Legend: 500 Watermelons | `tx-wmr` | rind stripes rolling over a pink flesh line, a gold crown that glints |
| El Dorado | El Dorado: 1,500 gold fruit | `tx-eld` | gold letters with glitter twinkling on and off |
| Bane of Bosses | Monster Hunter: 500 bosses | `tx-bob` | blood-red letters that beat like a heart, a drip |
| Rock Star | Rock and Roll Hall of Fame | `tx-rks` | a pink neon sign that buzzes and blinks off |
| Immortal | Centurion: 100 wins | `tx-imm` | white-gold letters with specks of light rising |
| Druid | make Stonehenge | `tx-drd` | moss-green letters with a band of rune light passing |

Why these twelve: they are the Legendary titles with the clearest picture to animate (a storm, a black hole, a ghost, gold, a melon), and they cover the hardest awards (Ripeness 8, 100 wins, 500 bosses). Keeper, First Gardener, High Roller, Babylon, The Masked, Golden, Climber, Spotless, Self-Made, Iron Stomach, Dice Roller, Professor, Unstoppable, No Show, Geneticist, and Glasshouse Keeper keep the shared look (Crikey! already has its own).

All of them use hard colour stops, 1 px outlines with no blur and stepped motion, so they sit with the pixel art. Each stops moving under reduced motion.

## The Hardcore set: win on Ripeness 8 with the Hardcore Jar

| Part | id | Name |
|---|---|---|
| Picture | `hard8` | Bare Bones: a cracked skull on crossed bones, its red eyes burning brighter and dimmer, the jaw chatters, one gold tooth glints (the jar starts with no coins), embers rise |
| Frame | `bones` | Bare Bones: a black iron band with gold rivets and corner caps, the skull and crossbones on top with the same burning eyes, chains swinging from the bottom corners, embers |
| Title | `tx-hbb` | Bare Bones: bone letters shaded below, a red underglow that burns brighter and dimmer like the eyes, a chatter, embers |

"Bare Bones" is a new title (no award uses it yet). It follows From Nothing (Self-Made) and Iron Stomach on the same jar.

## Wiring in (for when you say go)

1. **Pictures:** paste `kit.js` (`PFA`) above `AVD` in `icons.js`, then `AVP`, `AVR8` and the `AVD2` entries into `AVD` (drop `n`, it goes in `COS.pf`). Add each to `COS.pf` in `rogue.js` as `{n:'...',a:1}`. `avB`, `avE` and `avH` already draw `N:32` code pictures.
2. **Frames:** paste `FMP` and the `FMD3` entries into `FMD` in `app.js` and add them to `COS.fm` as `{n:'...',a:1}`. `FMP` needs `PFA`, so the kit must load before `app.js` (it does if it sits in `icons.js`). `fmB` passes colour strings straight through.
3. **Titles:** append `titles.css` to `style.css`. In `ttlR` (`social.js`), return the title's own class in place of `' t4'`, for example from a map `{'Overripe':' tx-ovr','Midas':' tx-mid',...}` checked before the `t4` rule. Add the Bare Bones award to `ACH` with `ti:'Bare Bones'`.
4. **Unlocks:** each Ripeness 8 picture wants a new award ("Win a run on Ripeness 8 with the Seesaw Jar") with `un:'pf.r8_see'`; the Hardcore one gives `un:['pf.hard8','fm.bones']` and the title. The twelve item pictures and eight frames are yours to place.
5. Every release step in `CLAUDE.md` still applies (LOG, version, `sw.js` CACHE).

## Checks done

- Every frame of every picture and frame was looked at at 10 px a cell and at 44 px; fixes made for clipped art, unreadable shapes and art covering the picture.
- The preview page's script was run against a stub page with no errors, and `titles.css` was checked for balanced braces and every animation having its keyframes.
- 22 Dec fix: the first version painted each title's colours as a box behind the letters (the `background` shorthand reset the text clip), so the letters looked plain. The clip is now `!important` in the shared rule and the colours sit on the letters themselves, as in Habibi and Habibti. El Dorado, Immortal and Bare Bones also got a sheen that passes through the letters.
- **Not checked in a real browser:** this environment has no browser, so the titles and the preview page were not watched running here. The live preview page shared with this batch is the place to judge them.
