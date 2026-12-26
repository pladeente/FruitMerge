# Icon style, 24x24 (25 Dec 2026, v1.218.1)

How every icon in Overripe is drawn from now on. This file wins over anything older about icons. The order to draw them in is `docs/icon-list.md`. Creatures also follow `ART.md` "Sprite checklist", and `ART.md` "The look now" describes the bosses that icons have to sit beside.

Numbers marked (measured) come from the 12 test icons on `claude/overripe-art-24-2wfkvg` (`art/icons24/icons24.js`, pictures in `batch1-old-new.png` and `batch1-sizes.png`). The first try at those 12 is the reference for finish, with the fixes in section 10.

## In one line

One bold object with a thick dark outline, lit from the upper left in flat bands, that you know at a glance, drawn as a real, well-made thing. Not a cartoon character: **objects never have faces.**

## 1. Shape first

- **One object, one idea.** Two or three things only when they are one idea: the cherries on their strip of ground, the bomb and its spark.
- **The shape reads at 15 px.** Draw it as a flat silhouette first. If that is not clear, change the shape. Only the shape has to survive at 15 px. Finer detail (Kintsugi's seams, the orange wheel's segments) may fade there: icons are mostly seen at 24 cells and up, and that detail is why they were redrawn. Take detail out only when it muddles the shape.
- **Parts that touch differ clearly** in colour or in brightness. A wing, a body and a tail in the same oranges become one blob.
- **It holds without its outline.** On a dark ground the outline disappears, so the cells just inside it have to carry the shape, and no part may hang on by outline alone.
- **Things that touch look joined.** Show how one part holds the other: a wedge of fruit has a slit and sits over the rim, with the glass in front of one half and behind the other. A straw goes into the drink, a handle into its socket, a stem into its dent. Nothing is just stuck on top.
- **No letters, numbers or words.** Rarity and kind are shown by the tile, so never draw them in.
- **No two alike.** Within a kind, no two icons share an outline and a main colour.

## 2. Box

- The grid is 24x24. The object, outline included, is 22 to 24 cells on its longer side and centred. All 12 test icons are 23 or 24 cells both ways (measured).
- The outline may touch the edge of the grid. Colour never does, and nothing is cut off.
- Long thin things go on the diagonal (chain, chilli).
- Transparent round the object: no ground, tile, glow or shadow of its own. Ground is drawn only when it is part of the idea (Cherry Orchard, Volcano).

## 3. Outline

- Letter `k`, `#2a1a3a`. Never pure black.
- One cell thick and closed: no colour cell has a see-through cell above, below, left or right of it. Corners step diagonally. All 12 pass this (measured).
- **Where two parts overlap**, a line of `k` between them (honey over the pot, one link over the other).
- **Folds and marks inside one part** use that material's own darkest shade, not `k` (feather lines, the shade side of a leaf).

## 4. Light and shade

- Light comes from the upper left on every icon, including those that belong to a set.
- **4 or 5 shades for the main material, 3 or 4 for the others.** Something as thin as the chain gets by on three and a glint.
- **Flat bands that follow the form.** Dark to light, the hue moves: shadows lean to purple, red or blue, lights to yellow or cream. Never one colour made lighter and darker.
- The darkest shade sits at the lower right, against the outline.
- **One main glint** of `w`, or the lightest shade, at the upper left: 2 to 6 cells. A second small one only for a second part or for glass.
- **No dithered surfaces.** It was tried on Midas and Cherry Bomb and looked like dirt at this size. A band edge may step in and out by a cell.
- No gradients, blur, glow or half-transparent cells.

## 5. Colour

- Saturated, with two or three main colours and one accent. The 12 use 5 to 14 colours each besides the outline (measured). Use fewer when fewer will do.
- Only colours from `PXP24`, 52 letters: the 28 of the old `PXP`, unchanged, and 24 new. If a shade is really missing, `Q` and `4` to `9` are free (`1` `2` `3` are olive, `#4c5a1e #84942c #bcc83e`). Never change what a letter means: other icons use it.

| Material | Letters, dark to light | Hex |
|---|---|---|
| Red | `H R r h i` | `#6a1236 #a3202c #e63946 #ff7a55 #ffc9a8` |
| Gold | `F f Y y a` | `#6a3018 #a85a12 #e09600 #ffd43b #fff3a0` |
| Orange | `M o O` | `#c9500e #fb8500 #ffb03a` |
| Green | `J j G g l` | `#133a3c #1d5a38 #38862a #7bc950 #b8ec6e` |
| Teal | `T t q` | `#1d7d74 #35c2b4 #86e3d6` |
| Blue, glass | `z X B b x` | `#1a2c58 #234a86 #1f7fb0 #4cc9f0 #c8f4ff` |
| Purple | `W V P v` | `#41247c #6b3fb0 #b388eb #d9c2ff` |
| Pink | `Z m p A` | `#a01e62 #ff4d8d #ff8fab #ffd3de` |
| Wood, clay | `K N n e E` | `#40242c #6e4420 #a9713a #dca064 #f6cf92` |
| Steel | `L U u S w` | `#3a4465 #5d7189 #8fa3bd #e6eef8 #ffffff` |
| Stone, black feathers | `0 I D d s` | `#1a1026 #3f3a52 #5f5a6b #8f8a99 #c9c3d4` |
| Cream, paper | `C c` | `#ecd0a6 #fff2d8` |

- The same material is the same letters in every icon. Orange and teal have three shades, so borrow a neighbour for the ends: `a` above orange, `x` above teal.
- On a cream tile, a white or cream object needs its full outline and a visible shade side.

## 6. Personality

- **No faces, eyes, mouths, arms or legs on objects, fruit, plants or places** (the user, 25 Dec, who hated a whole batch drawn that way). Only animals, bosses, characters and masks have a face, as they do in the jar.
- **Personality comes from choosing the thing well and drawing it well:** a bent striped straw, honey running over the lip, a stem that is the fuse. A true detail of that object, never a joke added to it.
- Most icons need no special touch at all. If nothing comes naturally, draw the object beautifully and stop.
- **The name comes first.** Hot Sauce is a bottle, not only a chilli. The picture may hint at what the item does. It must not need an explanation.
- Do not add a second object to explain the item (a bee on the honey pot, a ball on the chain).
- Lean to fruit, orchards, markets and Australian wildlife before swords, potions and gems.
- Do not show a fusion's recipe on purpose: players find those by playing.

## 7. Creatures

- The same animal as in the jar and the skill tree: same markings, colours and facing.
- Real anatomy, from photos. For a bird: folded wings with their own feathers, the right bill, an eye behind the bill.
- Black or dark animals need a lighter edge on wing, tail and legs, or they vanish on a dark ground (the Magpie does this).

## 8. Where icons are seen

| Place | Size |
|---|---|
| Shop and build, held sideways | 24 cells. 72 screen pixels on a phone like the user's, so 3 for each art pixel |
| Upright and in lists | mostly 20, 24, 30 and 36 px, from 12 to 48 |

- **Most tiles are cream** (`#f1e2c6`) with a coloured edge for the rarity or kind. Cursed charms stand on dark purple (`#3b2650`) and Fusion II on steel grey.
- Buttons, scenes and maps can put an icon straight on a dark ground.
- So check each one on cream and on dark. Cursed charms are judged on dark purple first, Fusion II on grey.

## 9. Redrawing the old ones

- The old 12x12 grid says what the object is and which colours people know it by. Keep that, and draw the rest new.
- Never scale the old grid up, trace it or tidy it. Never make one icon out of another by script.
- An old icon that was unclear may get a new object. Write that in the notes so the user can say no.
- Some grids serve two items (listed at the top of `docs/icon-list.md`): the drawing has to suit both names.

## 10. The 12 test icons

**Done (Duet, `4b12c13`, 25 Dec):** the five fixes below are drawn. Waiting on the user's audit.

**The first try is the style** (commit `4929b30` on the art branch). The second try, with faces, was rejected by the user on 25 Dec: nothing from it is kept.

- **Keep from the first try:** Honey Pot, Chain Reaction, Magpie, Kintsugi, Cherry Orchard, Midas, Volcano.
- **Juicer:** keep, but the orange wheel looks stuck on (the user). Cut a slit in it and hang it over the rim, part in front of the glass and part behind.
- **Shears:** keep the drawing, join the blades to the handles with metal, not outline.
- **Cherry Bomb:** reads as a tomato. Rounder and darker, more bomb. No face.
- **Hot Sauce:** a bottle with a chilli on the label. No face.
- **Phoenix:** the same bird and pose. Give wings, body and tail clearly different colours.

Kintsugi's gold seams are as fine as detail should ever get.

**Then (25 Dec, `9419fa1`):** Duet's notes say the user approved all 12, with a new Phoenix tail, done. The 22 bag item icons are drawn. They pass the script checks and were looked at on the shop's own tiles at the user's phone size. Suggested redos, waiting on the user:

**Those five are redrawn (`c3bd0db`). Two go again (25 Dec):** Unfair Scalper becomes the Scalper's own face, front on, with his coat collar (the user), drawn after his sprite is approved so they match. Early Restock is one tall stack of three crates, slats and corner posts kept, because it shares Picker's Choice's outline. What was wrong the first time:

- **Unfair Scalper:** no sleeves, so it reads as a vest or a pair of doors.
- **Picker's Choice:** an arrow into a box is the download symbol on every phone.
- **Superglue:** a red cone on a tube reads as a crayon.
- **Early Restock:** three flat bars read as a stack of books, not crates.
- **Bug Spray:** the beetle is a black blob with spikes at tile size.

## 11. Format

- `icons24.js` in the game: `const PXD24={id:` then 24 rows of 24 letters in backticks. Same ids as `PXD` in `icons.js`. `.` is see-through. Not in yet, waiting on `claude/overripe-art-24-2wfkvg` (`art/icons24/icons24.js`) until their kinds are drawn: `corch`, `shears`, `midas`, `cbomb`, `sauce`, `volcano`.
- The user's own drawings and marks: `tools/icons/README.md`.
- A letter that is not in the palette draws a hole.
- A kind goes in whole, never a few icons at once, because old and new clash side by side.

## 12. Before showing the user

1. By script: 24 rows of 24, every letter in `PXP24`, no colour touching a see-through cell or the edge of the grid.
2. By eye at 5x, beside the old icon: one light, clean bands, no stray cells, parts joined.
3. As a black silhouette, then at 15, 24, 34 and 72 px, on cream and on dark.
4. The whole batch on one sheet: the same finish on all, and no two alike.
5. An **audit sheet for the user**, who checks every batch by eye: 12 icons a sheet, numbered, each at 14 px a cell with columns A to X and rows 1 to 24 marked, so a fault can be named as "3, F7".
6. Write what was found and fixed in `art/icons24/NOTES.md`, and fix again until a pass finds nothing.

## 13. The user's marks on the charms (25 Dec, v1.224)

187 of the 198 good, 10 faults, Short Fuse not marked. The ten were drawn again and wait on the audit page for a second look:

| Icon | What the user said | Now |
|---|---|---|
| Lucky Clover | the back of a clover, stem in front, leaves not joined | front on, four heart leaves joined in the middle, stem behind |
| Pet Caterpillar | the face looks in a weird direction | round head square to us, face centred, body off to the right |
| Snake Eyes | two one sides on one die | each die: a red one on top, other numbers on the sides |
| Ladybird | F20 up one space | done, and a stray shell cell at G8 closed |
| Harvest Moon | looks like a banana | a full orange moon with craters, an ear of wheat in front |
| Jump Start | coloured wings | two open clamps with teeth, red and black, on a twin lead |
| Pinball | real pinball has a gap between the flippers | shorter flippers, a four cell gap |
| Bonfire | the fire is not centred | a new fire, centred over the bowl |
| Big Spender | "I don't know what this is" | two shopping bags with rope handles |
| Mimic | the arms look odd | bent legs with feet gripping the branch, curled tail |

What to learn from it: a crescent in yellow is a banana. An object with two halves needs its working parts (jaws, teeth) in view. Dice sides follow a real die. Check that anything in the middle is centred on the cells, not nearly.

## Objects picked for the batches of 25 Dec (not yet judged by the user)

Where the old icon was a face, a letter or too close to another, a new object was picked:
- Tools: Rewind a cassette, Rumble a jackhammer, Cash Out a cash register, Doubles two cherries on parachutes, Sleight of Hand a cup and ball, Long Arm a scissor grabber.
- Upgrades: Trade-In the pawnshop's three balls, Second Wind a pinwheel, Good Taste a silver cloche, Second Helping two slices of cake.
- Fusions: Lizard Thicket a blue lizard on a vine, Marathon a medal, Dawn Chorus a blackbird at sunrise, Rottnest its lighthouse, Golden Age a trophy cup, Time Machine a machine with a seat and a dial, Orchestra a violin, Treasure Hunter a magpie with a coin, Alpha a crowned paw, Grand Finale a rocket, Harvest Festival a scarecrow, Amphitheatre a ruined arena, Fortune Teller a fortune cookie, All In stacks of chips, Jam on toast.
- Bosses: each from a screenshot of it in its jar. The Swarm is a fly up close, The Lid the stone hand, The Padlock the gremlin with its key, The Thief the Den's masked face.
- The bag shows 0 to 3 items sticking out, never a number.

## 14. Why the 344 of 25 Dec were not good enough (the user: "drafts, too basic")

They were made from ovals and boxes with automatic shading, looked at only on a sheet, and skipped section 12. The charms are the bar. For every icon:
- **Its own outline.** If the shape is an oval, a box or an arrow, pick a better object or a better view.
- **The one detail that makes it real**, as on the charms: weave, stitching, feathers, a worn edge, a calyx, a cast band.
- **No interface symbols** (arrows, circles, a plus). Show the thing itself: Ripen is tomatoes going from green to red.
- **Shading drawn for that object**, not one band recipe for all.
- What the user changed in their own drawings: joined the stem to the fruit and the balloon to its vine, holes in the Monstera, eyes on the Will-o'-Wisp, a thin trunk with forks on the gum, skulls for lanterns on the Haunted tree.
- Checked alone at 5x or more, then at 24 px on cream and dark, then beside the charms. Batches small enough to do that.

### What the user said next (25 Dec)

- **The first 232 (charms, bag items, first 12) are the standard.** The user likes them "with little bits of wit to them".
- **"It's sometimes not even the content of the drawing, it's the clarity of the drawing."** Measured, a mean per icon: the 232 have 31 colour patches, 10 single cells and 33 dark cells inside the shape. The Orchard to boss batches had 37 to 50 patches, 14 to 22 single cells and 40 to 63 dark cells inside. So: fewer, bigger patches, and lines inside only where two parts meet. `clear()` in `tools/icons/draw/kit.py` prints this and says LOOK when an icon is far over. It finds mess, it does not judge a drawing: the eye still decides.
- The first six redraws: Ripen, Lead Weight and Mint Condition "fine". Swap stays as it was. Sleight of Hand stays as it was, the ball further under the cup. Shatter was not understood at all.
- Do not throw out an idea when only the drawing was unclear.

### Shading, measured on the 232 (the user, 25 Dec: "look at the shading on that previous 230")

- **One main colour covers about half of a surface** (56% on average), always the strong one of the ramp: `r`, `y`, `o`, `g`. Never the pale one: an orange is `o`, not `O`.
- **The light is a narrow cap against the upper left outline**, about 15%. A big pale patch in the middle looks washed out.
- **A dark crescent at the lower right, about a quarter, with the deepest shade against the outline**, under 10%.
- **The glint is 1 to 4 white cells** inside the light, on shiny things only (fruit, glass, metal). Wood, soil, cloth and paper have none.
- Boxes and cylinders: a thin light strip at the left edge, the main colour, one or two dark strips at the right. No light stripe in the middle.
- White things are mostly their lightest shade, the shade only along the lower right.
- `_sh()` in `tools/icons/draw/kit.py` shades to these shares on any shape. `python3 shade.py <json>` prints a batch beside the 232.


### What the user changed in round 1 (25 Dec)

- **The name must show.** Seedpod Tree was only a pod: the user gave it a trunk.
- **Real things carry their real detail.** A red pad in the middle of the plaster (Grafting Vine), the true hazard sign on the drum (Mutagen).
- **No holes where parts meet**: the gap between pick and fruit was closed (Prospector).
- Faults: a strawberry with a crooked shape, a flytrap seen from the side that nobody could read. Hothouse is on fire because the user thought it would be funny: that is the humour to aim for.

### Round 2 marks and round 3 (25 Dec)

- The user drew over seven tools: a plain anchor without the rope, straight fingers together on the glove, a real cut with the slice opening (Paring Knife), "FREE" in letters on the tub (Free Sample). **A word on the object is welcome when it is the name.**
- Faults: Watering Can "Bad" (thin parts, loose bits), Fine Mesh "Looks really close to seive". Check a new icon against the others of its kind for the same outline.
- Round 3 objects that are new, not yet judged: Fine Mesh a garden riddle, Lizard Thicket a chameleon, Marathon a worn trainer, The Mint a coin with mint on it, Keepsake a cherry locket, Seed Vault a safe outgrown by its seed, Sharpshooter a dart, Dive Bomb a bird as a bomb, Time Machine an alarm clock with rocket fins, Treasure Hunter a map, Cider Mill a windmill, Gold Digger a mole in a miner's hat, Hedge Fund hedges rising in steps, Fortune Teller a crystal ball, The Padlock a padlock with eyes in the keyhole, Ambrosia Ticket an amphora.
- `add.py` never replaces an icon the user marked good or drew.

### What went wrong in round 3, and the pun list (25 Dec)

- 233 in one go: each checked for clean pixels, not for whether the idea was any good. Most are the plain object the name says. **Before drawing, look for the pun in the name or the rule; if there is one that reads at 24x24, draw that.**
- Ideas that worked were swapped (Bribe, Tang, Ledger: "I liked the previous one"). Redraw the same idea unless the user faults the idea.
- Some repeat a charm: Sharpshooter is Bullseye, Butterfly Garden is the monarch, Grand Finale is the firework. Compare with all 576, not only the same kind.
- Drawn on the user's go ("Draw the 18"), not yet judged. The ideas: Catapult (a cat in it), Butterfly Garden (a butter stick with wings), Bird of Prey (praying), Crowbar (a crow on it), Fort Knox (a door knocker), Hedge Fund (a hedge cut into a dollar sign), Slow Fuse (a snail with a lit shell), Gold Digger (the mole in pearls with a diamond ring), Cluster Bomb (a bunch of grapes, all bombs), Spring Clean (a broom on a coil spring), Hardy (the cactus in a scarf), Alpha (a kitten in a lion's mane), Philosopher's Stone (a rock in a laurel wreath and sandals), Sharpshooter (an arrow through an apple), Fondue (a cherry in a swim ring in the cheese), All In (the piggy bank on the chips), Scrub (a cherry in a bubble bath), Watering Can (a plain big can, two drops falling: +2 drops).
- As drawn: Scrub has a cherry and a strawberry in the bath (what the upgrade clears), the scrubbing brush before it is still in `tools/icons/draw/u1.py`. Marathon's trainer was crossed out: now an orange running with 42 on its bib.
- The next 20 (`q1.py` to `q4.py`), not yet judged: Charm Pouch a kangaroo, Catalogue a cat on a log, Good Taste an apple with a top hat and monocle, Sale Rack a boat with a price tag for a sail, Big Scoop a rock in a cone, Gold Scales a goldfish on scales, Layaway the hen on a wrapped parcel, Headliner a newspaper, Smoothie in sunglasses, Keepsake a sake bottle, Mockingbird with its tongue out, Birdseed a chick coming up out of the soil, Golden Age an old golden apple, Supercell a cloud in a cape, Orchestra a pear for a violin, Citrus Blast a lemon rocket, Avalanche an avocado on skis, Grand Finale a grand piano with fireworks, Amphitheatre a frog on stage, Juice Box in boxing gloves.

### When a pun is a stretch (the user, 25 Dec: "just make sure the pun *isn't* a stretch")

- Passed: Hardy in a scarf, Crowbar with a crow on it, Layaway, Sale Rack, Big Scoop, Gold Scales, Good Taste, Scrub's bath. Faults: a kangaroo for Charm Pouch ("make it look like a regular pouch again"), a cat on a log for Catalogue ("a regular catalog"), a spring for Spring Clean ("a regular broom, no pun for this one"), a crate for a handle on Crate Key ("a regular key").
- The rule from that: **the object in the name stays in the picture and stays the main thing.** The joke is something added to it or done with it. If the joke replaces the object, draw the object.
- Last batch (`s1.py`): those four as regular objects; Haggler, Whetstone, Puffball Vine, Eden, Full Deck, Skyscraper, Big Bang, Carnival, The Glutton and Spawn drawn again for clarity; the empty bag has a moth.
- After the audit of those (26 Dec): the user "really likes the pun ones" and passed all of them, and passed the regular Pouch, Catalogue and Spring Clean too. Two faults: Full Deck as a fan of five cards ("Looks bad": slivers and black lines, now a box with three cards coming out) and a diagonal Crate Key ("Looks horrible": ragged steps, now upright and drawn cell by cell). Draw long thin objects upright, and three big parts rather than five slivers.
- **Where puns belong (the user, 26 Dec):** "some of them just need to be normal, especially the items like upgrades that actually change things like giving them an extra charm slot, the charms can be a little bit silly like we've been doing." Upgrades: the normal object. Charms and the fusions made from them: a natural pun is welcome.
- Batch 5 (`v1.py`): Feeding Frenzy with bib and fork, Zen Garden's rock meditating, Change Ringing dropping coins, Dawn Chorus as a robin singing at sunrise; Lizard Thicket, Circus, Crystal Cave, Seed Vault, Pressure Cooker, Wishing Well and The Weaver drawn again for clarity, no jokes on the two upgrades.
- Batch 6 (`w1.py`), the weakest of the older ones: Nectar (a bee with a straw), Golden Goose, Sanctuary, Bush Garden (a bush trimmed as a hen), Harvest Festival (scarecrow in a party hat), Wildfire (a wild-eyed flame), Helix (her wound roots) and The Slick (one eye) to match the jar, the Titles tab, the bag with one apple. A slit pupil with a full outline splits one eye into two: keep it inside the eye.
- Batch 7 (`y1.py`), the user's faults of 26 Dec: the bag shows its number and grows with it (1 small, 2 medium, 3 large), Feeding Frenzy is a shark eating fruit (the piranha in a bib was a no), Golden Goose drawn as one shape with its egg, Singularity as a black hole seen from above ("doesn't really look like what it is").
- Batch 8 (`z1.py`), the crates: drawn from the crates in the opening animation (`CRSP`), because the user wants the icon and the crate that opens to be the same thing. Same planks, nails, steel corners and mark (nothing, blue gem, skull with its eyes lit, lock plate, melon slice, sparkle, wrench, sprout). Change one and the other has to follow. Palette letters 4 to 6 are its weathered wood, 7 to 9 the cursed crate's purple.
  The user passed all eight (26 Dec), in the game since v1.226.1.
- Batch 9 (`a1.py`), the weakest of the older unmarked ones: The Storm, The Tide, The Auditor, The Vise, The Reaper, Slime Mould, The Sky Whale and The Swarm drawn from their pictures in the jar; Double Up, the Ambrosia Ticket, both sound buttons, the Options gear and the Backgrounds tab with firmer shapes. Two dark eye sockets joined by one dark cell read as glasses: leave two light cells between them.
- **Batch 10 (26 Dec, `c1.py`):** eleven of the older unmarked ones. Bosses were checked against fresh jar pictures first: The Negative had been drawn as a horned mask and is a white lyrebird. A hand reads from its fingers: four of different lengths, each at least four cells wide, never thin bars.
- **Batch 11 (26 Dec, `d1.py`, `d2.py`):** five bosses from their jar pictures (The Blackout has wide horns and holds the bulb, the Melon Queen a white ruff, the Orchard Queen a heavy brow and a leaf mane), four curses and four jars whose subject was a muddle, Greenhouse, Playground, Workshop. Short round horns read as a dog's ears: horns end in points.

## Icons that move (v1.227)

`PXA24` in `icons24.js`: the seven special skip tickets. `tools/icons/draw/anim.py` draws every frame whole with its parts moved (never a squashed or cut still), checks that frame 0 is the still icon on the audit page, and with `--write` puts the frames in `icons24.js` and on the page. Change one of these seven icons and its frames have to be drawn again. About 10 steps a second, with a rest of 3 to 5 steps on the still icon in each round. `pxAn` in `app.js` makes the strip and its CSS. Held still: reduced motion, a void ticket, chips of 12 or 13 px.
- **From the last audit (26 Dec):** a shape that fills all 24 cells still needs its dark outline inside the grid on every side (three bosses lost theirs at the edge). A boss icon keeps the boss's real face: The Wilt has no mouth and two separate eyes. "Worms" means more than one.
