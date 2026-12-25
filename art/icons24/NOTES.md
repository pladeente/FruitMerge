# Icons at 24x24

Art only (the user, 25 Dec 2026). Nothing in the game loads this folder. **The rules are `docs/icon-style.md`, and nothing else.** Order: `docs/icon-list.md`.

**State: batch 1 and the bag items are approved (25 Dec). Five bag icons and the Phoenix's tail tips were redrawn at the user's ask the same day (`audit-bag-redraw.png`). The other icons come after the Scalper, the bag, the end screens and the crate cracks. Still to redo: `scalp` as the Scalper's own face, front on, once his sprite is approved.**

A second try gave the objects faces. The user rejected it on 25 Dec. Nothing from it is kept.

| File | What it is |
|---|---|
| `icons24.js` | `PXP24` (52 colours: the 28 of `PXP` unchanged, 24 new) and `PXD24` (24 rows of 24 letters, same ids as `PXD`, `.` is see-through) |
| `audit-batch1.png`, `audit-bag-1.png`, `audit-bag-2.png` | the audit sheets, 12 icons each: 14 px a cell, columns A to X, rows 1 to 24, so a fault can be named as "3, F7" |
| `batch1-old-new.png`, `bag-old-new.png` | each old icon beside its new one, 10 px a cell |
| `batch1-sizes.png`, `bag-sizes-1.png`, `bag-sizes-2.png` | the new icons at 15, 24, 34 and 72 px on cream and dark, at a phone's 3x density |

Free letters for later batches: `Q` and the digits `1` to `9`.

## Batch 1

Unchanged from the first try, cell for cell: `honey`, `chain`, `magpie`, `kintsugi`, `corch`, `midas`, `volcano`.

- `juicer` the orange wheel hangs on the rim. The wall of the glass runs up its slit to the middle: the outside half is in front of the glass, the inside half is seen paler through it. The straw goes down to the juice.
- `shears` steel shanks run from the brass pin into both handles, so metal meets handle with no dark line between.
- `cbomb` a round dark red bomb with an iron neck. The green stem is still the fuse.
- `sauce` new object: a sauce bottle, green cap, cream label with a chilli. The old grid was a chilli on its own.
- `phoenix` same bird and pose: gold wings, crimson body, orange tail and crest. Wings and tail now join the body without a dark line. The user's change (25 Dec): the three tail feathers are wider, orange with a crimson tip, pointed like a flame (first rounded, changed by the user). Gold, blue and purple tips were tried: gold ran into the wings, the other two left the fire colours.

## The bag items (22)

Rarity is not drawn. The nine counters (`us_salt` to `us_rcpt`) are a set of used household things. The objects marked * are mine, not in the plan: say no to any of them.

| Id | Name | Object |
|---|---|---|
| `us_pick` | Picker's Choice | three small crates in a row, the middle one gold and lifted out (the user) |
| `us_rst` | Early Restock | one tall, crooked stack of three crates, slats and corner posts (`docs/icon-style.md` section 10: the pyramid shared Picker's Choice's outline) |
| `us_void` | Voided Voucher | the old cream ticket and red cross, both ends torn |
| `us_skv` | Skip Voucher | the old teal ticket and two white chevrons |
| `us_salt` | Salt | glass shaker, half used, a dent in the lid |
| `us_rust` | Rust | steel bolt, rusted from the thread up * |
| `us_spray` | Bug Spray | green can, a red beetle with a black head and a wing line on the label (the user) |
| `us_snip` | Secateurs | green handles, brass pin, rust specks on the blades |
| `us_torch` | Torch | blue torch, the grip mended with tape |
| `us_turp` | Turpentine | steel tin, a pine on the label, a dribble of purple paint * |
| `us_plug` | Bath Plug | rubber plug, brass ring, ball chain |
| `us_ears` | Earplugs | two orange plugs on a blue cord |
| `us_rcpt` | Receipt | long till roll, torn at the end, bars for print |
| `us_clear` | Clearance Sticker | red starburst, white arrow down, corner peeling * |
| `us_glue` | Superglue | metal tube on the diagonal: crimped flat end, thin white nozzle, a drop of glue (the user) |
| `us_copy` | Carbon Copy | blue carbon sheet over a white page |
| `us_dip` | Double Dip | a strawberry dipped in milk chocolate, then white * |
| `us_slate` | Clean Slate | hanging slate, wiped, a piece of chalk on the ledge * |
| `us_evict` | Eviction Notice | red-headed notice, held by a nail |
| `us_iou` | IOU | yellow note, blue scribble, red pencil |
| `tote` | Tote Bag | canvas bag with an orange printed on it * |
| `scalp` | Unfair Scalper | a long coat with a collar and sleeves, one side held open to show the goods (the user) |

## Audit

By script: 24 rows of 24, every letter in `PXP24`, no colour touching a see-through cell or the edge of the grid, no stray outline cells, how many pieces are left with the outline taken away. By eye: at 12x beside the old icon, as black silhouettes, at 15 px pixel for pixel, at 15, 24, 34 and 72 px on cream and dark, and all 12 on one sheet.

First try, found and fixed: Chain ran off two edges. Honey Pot had no lip and read as a pudding. Magpie's toes merged into a bar. Kintsugi's lowest seams tangled. Cherry Orchard had no bottom outline. Volcano's left ember was joined to the flame. One-cell outline gaps on Magpie, Cherry Orchard and Midas.

The five fixes, found and fixed on the way:
- Juicer: the juice was so high that the inside half of the wheel hardly showed. Lowered one row. One colour too many (15), now 14.
- Cherry Bomb: the neck leaned so far over that it flattened the right side of the ball. Turned more upright.
- Hot Sauce: the cap hung on by outline alone, now it meets the glass. The chilli on the label was a smear, redrawn thicker.
- Phoenix: three gaps in the tail's outline closed.

The bag items, found and fixed on the way:
- Off the grid: Skip Voucher at both sides, Rust, Earplugs, Superglue, Unfair Scalper.
- Lit from the wrong side: Torch, the first Earplugs.
- Did not read: Picker's Choice looked like a star (longer shaft, whole head). Rust looked like stacked jars, now a bolt with a thread. Earplugs went through mittens, horns and a butterfly before the ridged plugs. Clean Slate looked like a television, then like a graph (wipe redrawn as one stroke, chalk added). Eviction Notice looked like a clipboard (the nail moved onto the paper). Unfair Scalper looked like a pair of doors, then a vest (now flares out to the hem). Superglue looked like a crayon.
- Looked like a face: the melon slice first printed on the Tote Bag had seeds for eyes, now an orange. Earplugs with pale stems did the same.
- The beetle on Bug Spray looked like a bottle, redrawn.
- Clearance Sticker: the peeled corner was as pale as the arrow and the two ran together at 15 px. The peel is grey now.
- Parts held on by outline alone, joined with a dark shade of the material: 11 of the 22.
- Too many colours: Early Restock 18, Bug Spray 16, Turpentine 17, Unfair Scalper 21. All 14 or fewer now.

The redraws, found and fixed on the way: crates with thin gaps read as ladders, now wide boards between lighter posts. The first upright glue tube read as a goblet, and its drop as a spoon, so the drop hangs free. The coat's open side was a square and read as a locker, now it hangs from the raised sleeve and slants in.

Does not fully meet the guide, left as it is because the guide says to keep the icon:
- Cherry Orchard: the right cherry's stem touches the leaf and the cherry only through the outline, so on a dark ground it floats.

Not checked: inside the real shop, since nothing is wired in.

## Batch 3: charms (198), drawn 24 at a time

Each pair of audit sheets is pushed as it is done, so a style note can still change what is left.

### 1 to 24 (sheets 1 and 2, 25 Dec)
A new object, so say no to any:
- **Piggy Bank:** the whole pig from the side with a coin in its slot, not a face front on. It keeps a pig's eye and snout, since that is what the object is.
- **Coupon:** the old one's percent sign, now on a red spot inside a dashed cutting line. It is a sign, not a letter, but it is the closest any icon comes to writing.
- **Hall Pass:** the photo on the card is an apple. The old card had a face.
- **Hoarder:** an open crate piled with fruit, not a shut crate with a cross.
- **Fireworks:** a rocket, not a round bomb, so it no longer looks like Cherry Bomb.
- **Lucky Clover:** four leaves, the old one had three.
- **Fat Wallet:** banknotes sticking out, not coins.

The caterpillar follows the jar's sheet: a big round lime head front on, red antenna tips, pink cheeks, darker body rounds.

Found and fixed: the spark plug's electrode had no outline at the bottom, the coupon's dashes broke up when it was tilted, the cookie had no bite, the clover's leaves touched only by outline, the juggling balls were patchy, the bottle ran off the grid, the caterpillar's body was one dark lump, the rocket's fuse was a grey blob. On dark at 15 px the caterpillar's antennae are only two red dots, and the head still reads.

### 25 to 48 (sheets 3 and 4, 25 Dec)
A new object, so say no to any:
- **Encore:** the same stage and star, now with real curtains, a gold trim and a floor.
- **Golden Touch:** a garden glove, all gold. The old gold ball with sparkles did not say touch.
- **Dynamo:** an electric motor with its shaft and copper terminal, not a ring.
- **Flock:** three galahs on the wing.
- **Birdbath:** the bath with no bird in it, since the guide asks for one object.

The animals follow their jar sprites and skill tree portraits: same markings, same colours, birds facing left. Flying Fox hangs upside down as in the jar, Ghost Bat flies, so the two never look alike. Whipbird and Bell Miner need olive, which the palette did not have, so `1`, `2` and `3` are now `#4c5a1e #84942c #bcc83e`.

Found and fixed: Ghost Bat read as a rabbit (wide ears joined over the head now), the Safety Net's mesh was noise, Encore's star was cropped by the curtains, Quokka's tongue was too long, Swoop and Flock vanished on dark (lighter wings), Cockatoo's crest was one lump (three feathers now).

### 49 to 72 (sheets 5 and 6, 25 Dec)
A new object, so say no to any:
- **High Wire:** a unicycle on the wire with a balancing pole. The old one had a person.
- **Limbo:** the bar is on fire, and nothing stands under it.
- **Low Tide:** a starfish. The old one was a down arrow over water, and the guide asks for objects over signs.
- **Melon Fever:** the thermometer is stuck in the melon, one object instead of two.
- **Seed Packet:** a carrot on the front.
- **Wallflower:** the flower grows out of the bricks.

Gargoyle keeps its face, since it is a statue of a creature and has one in the jar. Bee, Mole and Hedgehog follow their skill tree portraits.

Found and fixed: Blue Ribbon's medal ran off the grid and its edge was ragged, Bite Size's leaf turned to flesh, the packet's carrot top ran into its header, the unicycle's wheel vanished on dark, the house's windows ran into the door, Melon Fever ran off the left edge.

### 73 to 96 (sheets 7 and 8, 25 Dec)
A new object, so say no to any:
- **Big Appetite:** the caterpillar with its mouth wide open. The old one was a green face.
- **Pollen Count:** a sunflower with pollen on it. The old jar had a face.
- **Well Fed:** a tin of pet food with a heart on the label.
- **Truffle Hunt:** a cut black truffle.
- **Cross-Pollination:** two flowers with crossed stems.
- **Citrus Squeeze:** a cut lemon with a drop falling from it, no squeezer.
- **Tropical Punch:** a pineapple with a straw in it.

Doggy Bag has a paw print, not the old dog's face. Blue Ribbon (56) was drawn again: it looked like an astronaut's helmet, so it has pleats and a smaller medal now.

Found and fixed: Doggy Bag read as a tissue box, Bloom Bomb as an apple (iron neck and darker green), Citrus Squeeze as a burger and then as a lemon on legs, Joker Seed's hat was three lumps, the sparks had no outline, Truffle's veins made a face.

### 97 to 120 (sheets 9 and 10, 25 Dec)
A new object, so say no to any:
- **Fruit Salad:** half a watermelon for a bowl, so it never looks like Berry Bowl.
- **Orchardist:** a straw hat. A tree would look like Old Oak.
- **Ice Sculptor:** a swan carved in ice.
- **Nursery:** a cherry tucked up in a cradle.
- **Big Break:** the racked balls on a pool table.
- **Ballast:** a balloon's sandbag. The old one was a falling apple.
- **Pay Dirt:** a prospector's pan with nuggets.
- **Gold Plating:** a pear dipped in gold.
- **Gold Standard:** three gold bars, no scales.
- **Seed Bank:** a safe with a sprout on its dial. The old jar looks like Pip Collector's.

Doggy Bag (79) was fixed: its paw print, front on, had turned into a face. It is tilted now.

Found and fixed: the first Orchardist was a tree with a tangled ladder, then a hat that read as a burger; Rapid Fire read as a kebab, then as maracas; Domino's pips read as writing; Nursery read as a basket; the drum's ropes were noise.

### 121 to 144 (sheets 11 and 12, 25 Dec)
A new object, so say no to any:
- **Recycler:** a kerbside bin with a yellow lid. It has the arrows on its side.
- **Floor Show:** a mirror ball.
- **Pebble Polish:** three polished stones, stacked.
- **Centre Stage:** a stage microphone, since Encore already has the stage.
- **Tip Jar:** a jar of coins with a note in it. The old jar had a face.
- **Compound Interest:** three stacks of coins, each taller. The old one was a rising line.
- **Double or Nothing:** a casino chip.
- **Lob:** a tennis racquet and ball.
- **Trick Shot:** a basketball coming off the backboard.
- **Ricochet:** a bouncy ball coming off a wall.
- **Curveball:** a baseball with a bent trail.

Passerby is the Russian Blue, sitting, with green eyes.

Found and fixed: the mirror ball read as an egg, Tip Jar's coins as bricks, Supernova had blue lumps and then a square middle, the recycling arrows were scraps, the flag ran off the right edge, Curveball's trail read as a mug handle.

### 145 to 198 (sheets 13 to 17, 25 Dec)
The last of the charms. A new object, so say no to any:
- **Quick Hands:** a stopwatch.
- **Slow Cook:** a casserole pot.
- **Crescendo:** a xylophone, its bars getting taller.
- **Double Take:** a clapperboard.
- **Close Enough:** a tape measure.
- **Hat Trick:** a top hat holding three cherries.
- **Ripening:** a mango going from green to red.
- **Fertile Ground:** a worm in soil with a sprout.
- **Momentum:** a Newton's cradle.
- **Bonfire:** a fire in an iron brazier. Campfire has the logs.
- **Brinkmanship:** an apple at the edge of a crumbling cliff.
- **Family Tree:** a tree hung with three gold framed fruit portraits.
- **Specimen Board:** four pinned fruit in a frame.
- **Séance:** a crystal ball, no ghost.
- **Compote:** a jar of preserves with a cloth lid.
- **Zest:** a lemon with its peel coming off in a curl.
- **Berry Picker:** a tin pail of berries.
- **Medley:** five fruit on a skewer.
- **Tiki Bar:** a coconut cup with a straw and an umbrella.
- **Cracked Mirror:** an arched mirror, not a hand mirror.
- **Lights Out:** a dead bulb.

Gobbler keeps its face, since it is the purple critter in the jar. Stage Fright is a mask. Chimera is a lion with a goat's horn and a snake for a tail. Hybrid Vigour I to IV carry one, two, three and five fruit on a wider crown each time. Toolshed I to III hang one, two and three tools, under a red, green and purple roof.

Found and fixed: Rabbit's Foot read as a sock, then a cork; the cracked hand mirror read as a magnifying glass; the Pressure Cooker's two puffs of steam read as the bells of an alarm clock; The Splice was a tangle; Tiki Bar was a second pineapple cup beside Tropical Punch; Family Tree and Hybrid Vigour III were too close at 15 px; Lights Out was too dim on the Cursed purple; Momentum's last two balls were one lump; Double Take ran off the top edge. All 198 were then looked at together for look-alikes.

Three of the first 12 were fixed after their report: Bullseye's rings joined into a spiral (now one white ring round a red centre), Early Bird's beak and worm floated off the face, Lucky Clover's stem was cut off from the leaves. `charms-all.png` has all 198 in order.

## Where this stands (25 Dec)
- **Drawn, in `icons24.js` (232):** batch 1 (12), the bag items (22), batch 3, charms 1 to 198 (last id `hstone`). Charms are not yet approved by Dee.
- **Next in `docs/icon-list.md`:** batch 4, Orchard items (75), from its first row. Then batches 5 to 9: tools 33, upgrades 47, fusions 76, bosses and curses 52, crates and the rest 61.
- **Later:** `scalp` (Unfair Scalper) becomes the Scalper's own face, once Dee approves him.
- **Not wired in:** no game file uses any of this yet.
