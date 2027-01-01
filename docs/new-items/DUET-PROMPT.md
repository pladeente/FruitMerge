# New items: icons and animations, for Duet

74 items the user passed on 1 Jan 2027: 14 tools, 9 charms that help a tool, 51 fusions. 12 batches of 6, then 2. **Draw one batch, stop, show it, and wait for the user's yes before the next.**

**Each item gets an icon and its animation. Art only.** Do not write or change any game code, and do not change what an item does: Claude Code builds it in. The line in italics under each name is only there so you know what the picture has to tell.

## Look at these first

| File | What it shows |
|---|---|
| `docs/new-items/rim-pieces.png` | Seven rim pieces that are in the game: at rest, then three moments of their move. **This is the style and the standard** |
| `docs/new-items/jar-upright.png`, `jar-sideways.png` | How they stand on the jar, the phone upright and held sideways |
| `docs/new-items/fruit-sizes.png` | The eleven fruit and how many cells wide each one is |
| `docs/new-items/halves.png` | For every fusion, the icons of what it is made from. A fusion shows something of each |
| `docs/icon-style.md` | The icon rules, in full. Every icon in the game is in `icons24.js` |
| `ART.md` | "The look now", "Sprite checklist" and "Animation standard", in full |

## The icon

One for each item, 24 by 24, by the rules of `docs/icon-style.md`. In short:
- **The object in the name, and the same object as in the animation.** Where the animation is not one clear object, the list has an **Icon** line.
- 22 to 24 cells on its longer side and centred, dark line closed all round, colour never on the outer edge. See-through background: no tile, no ground, no glow.
- **Only the colours of `tools/icons/page/pal.json`.** One that is not in there shows as a hole in the game.
- One bold shape you know at 15 pixels. Few, big patches of colour, one main colour over about half of a surface. No dither.
- No faces on objects, no interface symbols (arrows, circles, a plus).
- Tools are the plain object. Charms and fusions may be a little silly when the pun is a natural one, as long as the object in the name stays the main thing.
- A fusion does not show its recipe on purpose, and no icon may be mistaken for one that is in the game. Look through `icons24.js`, at the icons of its halves most of all.

## The grid of the animation

One image pixel is one cell of the game, the same cell the fruit are drawn in. Nothing is scaled. The jar is about 130 cells wide and 156 deep. A Cherry is 13 cells across, an Orange 32, a Watermelon 69.

## Three kinds

**Rim piece.** A solid object that stands on the jar's rim for as long as the item is held, and acts in place when the item does something.
- Its foot is on the bottom row, its middle on the middle column, in every frame.
- The sizes in the list are at rest. **Nothing goes higher than 40 cells, flying parts and the top of a jump included.** A plain charm stays under 30.
- Sideways the view zooms out to show a tall piece, and on a small phone the score bar still covers its top. So the part that moves, or that shows a count, sits as low as it can.
- No see-through parts but real glass. No ground, no shadow under it.

**Bits.** Small things that come out of a merge, fall, fly up or run down the glass, and are gone. Nothing bigger than the sizes in the list, never a set piece over the fruit. The game throws them: draw each bit by itself with its frames, and show them thrown in the preview.

**In the jar.** What a tool does inside the jar. The game places it, turns it and makes it longer, so draw it in the parts the list names, each one whole.
- It must never hide which fruit is which: no full cover, and the middle of a fruit (its face) stays free.
- It must read on the cream jar and on a dark one.

## Movement

- 12 frames a second. The numbers in the list are the frames to draw, a few more is fine if the move needs them.
- **Rest** is calm: 2 to 4 frames, slow, one small thing moves. The player looks at the fruit, not at this.
- **Act** reads in under a second and a half: a wind-up, the move with one overshoot, a settle back into the first rest frame.
- **Stages** (a cup filling, a bar going up) are single frames, each drawn whole.
- Draw every pose. Never squash, stretch, slide or cut up another frame to make a new one.

## Style

- Dark line `#2a1a3a` all the way round and where parts overlap, one cell. Never pure black.
- Four or five shades of each material, and the shadows change colour too (red to plum, yellow to orange, wood to purple brown). Light from the upper left in flat bands, one small near-white glint.
- Two or three main colours and one accent, strong enough to stand out on a cream jar.
- The material shows: wood grain, rivets, stitches, a wet shine. Each mark placed on purpose.
- No blur, no smooth gradients, no glow, no half see-through pixels, no letters or numbers. Where the game writes a number the list gives a blank face.
- "In grey" means five greys from dark to light, so the game can give it the colour of the fruit.
- **No animals** but the ones the list names (the sugar glider, the two possums, the Phoenix). A face on an object only where the list says so.
- A little wit is welcome, as long as the object stays easy to read at real size. If you have a better idea for one, draw the idea in the list and say yours in one line.

## Files

On a branch of your own, never merged to main, in `art/new-items/batch-<number>/`:
- `<id>-icon.png`: the icon, exactly 24 by 24.
- `<id>-<part>.png`: all frames of one part in one row, no gaps, every frame the same size, see-through background. Parts are `rest`, `act` or a short name for what the list calls it (`win`, `stage`, `left`).
- `scenes.json`: for every png `{"id":"...","part":"...","w":0,"h":0,"n":0,"fps":12,"loop":true,"foot":[x,y]}`. `w` and `h` are one frame, `foot` is the cell that stands on the rim or is placed in the jar.
- `<id>.gif`: the item as the player sees it (rest, act, rest) on the jar's cream `#f4ead2`, four times the size, hard pixels. For bits and things in the jar, with a few real fruit from `fruits.png`.
- `icons.png`: the 6 icons at ten times the size, then at 48, 24 and 15 pixels on `#f1e2c6` and on `#3b2650`, each beside the icons of its halves.
- `sheet.png`: the 6 items beside each other at rest and at the height of their move, four times the size, and the same at real size on cream and on `#241636`.
- `NOTES.md`: one line for each item: what each part is, and anything Claude Code has to know to place it.

## Check before you show a batch

1. Every icon at ten times its size, then at 15 pixels: do you know what it is without its name?
2. Every frame at five times its size, one by one: the line closed all round, no stray pixels, nothing touching the edge of the picture, the foot on the same row, nothing missing that was in the frame before.
3. The gif in a loop: no jump between the last frame and the first.
4. Real size on cream and on dark: is it clear in one second what it is and what it just did?
5. Beside `rim-pieces.png`: would it pass for one of those?

Fix what you find and look again until a pass finds nothing. Then show `icons.png`, `sheet.png` and the six gifs, and stop.

## Batch 1

### 1.1 Kitchen Scales (`scales2`), in the jar and rim piece

*5 coins, 8 charge. Tap two fruit. The bigger one gives a size to the smaller one. A 6 and a 4 become two 5s.*

**Rim:** brass kitchen scales with two pans, 30 wide, 24 tall, level at rest, the needle trembling. **Act:** the left pan sinks, the right one rises, they swing past level twice and settle. **In the jar:** a small brass pan that sits under a tapped fruit, in 3 widths (16, 32, 48), and a glint that travels from the big fruit to the small one, 4 frames. **Icon:** the brass scales.

### 1.2 Skewer (`skewer`), in the jar

*5 coins, 9 charge. Swipe a line through the pile. Up to 5 fruit on it are pushed together along the skewer, and neighbours of the same size merge.*

A wooden skewer in parts: the sharp tip, a middle piece that repeats, a handle with a wooden ball. 3 tall, drawn flat, the game turns it. **Parts:** it shoots in (tip with two speed marks), stays, slides out. A small puff of juice where it goes into a fruit, 4 frames.

### 1.3 Trapdoor (`trapd`), in the jar

*5 coins, 9 charge. Tap a place on the floor. A hatch opens there for a second. Up to 3 fruit fall through and become your next 3 fruit, in the order they fell.*

Two wooden flaps with iron hinges in the jar's floor, 44 wide together, in the colours of the jar's frame. **Frames:** shut, a crack of dark, half open, hanging straight down, then banging shut with a bounce and dust on both sides. Under them a dark hole with a hint of depth. **Icon:** two wooden flaps, one open, dark below.

### 1.4 Bowling Ball (`bowl2`), in the jar and rim piece

*5 coins, 8 charge. Your next drop is a bowling ball and uses no drop. It crashes through the pile, rolls along the floor and out through a gutter. If it hits 10 fruit it is a strike: your other tools are full.*

**In the jar:** a bowling ball, 30 across, deep purple with a marbled shine and three holes, 8 frames of one full roll (the holes go round, the shine stays upper left). A gutter flap at the floor's edge, 4 frames. **Rim:** ten skittles in a triangle, 30 wide, 20 tall. **Act (a strike):** they fly apart and fall, 12 frames, then a bar sets them up again. **Icon:** the bowling ball with one skittle behind it.

### 1.5 Burning Glass (`sunglass`), in the jar

*5 coins, 9 charge. Hold it over a fruit. It grows one size after 1 second and another after 3. Hold for more than 4 seconds and it burns up.*

A magnifying glass with a brass ring and a wooden handle, lens 34 across, see-through in the middle (only two glints on the glass). Under it a spot of light in 4 stages: small and pale, bright, white hot with a thread of smoke, flames. **Burnt up:** the fruit's place crumbles to ash, 8 frames, for a fruit about 40 across.

### 1.6 Time Capsule (`capsule`), in the jar

*5 coins, 10 charge. Tap a fruit of size 7 or smaller. It is buried and leaves the jar. After 10 drops it comes back in the same place, 2 sizes bigger, and pushes everything aside. It can come back in the next jar.*

A steel tube with rivets and a round window, 20 wide, 34 tall. **Frames:** it opens, shuts and screws itself down out of sight, 10 frames. What stays is the top with a small flag, 12 tall, the flag with 3 waves and a blank face 7 by 5 where the game writes the drops left. **Back:** it shakes, shoots up, the lid pops off in a puff, 10 frames.

## Batch 2

### 2.1 Snow Globe (`globe`), in the jar

*6 coins, 10 charge. The jar turns over for your next 4 drops. What was at the bottom is now on top, and you drop straight onto it. Then it turns back.*

The jar turns over, the game does that. **Draw:** flakes of snow in 5 shapes, 3 to 7 across, each with 4 tumbling frames, and a wooden snow globe stand for under the jar, 120 wide, 14 tall, with a small brass plate. **Act:** the stand lets go (two clamps open) and grips again after the turn, 6 frames each. **Icon:** a snow globe on a wooden foot, a cherry upside down in it.

### 2.2 Freeze Frame (`freeze2`), in the jar

*6 coins, 10 charge. Everything in the jar stops. Put your next 3 fruit anywhere in the air, by tapping where they go. Then it all moves at once.*

A white photo frame corner, 18 by 18, four of them drawn each on its own (not turned). A camera's shutter closing and opening over the jar as 6 dark blades, 8 frames, drawn at 130 by 156. A small red REC dot that blinks, 2 frames. A dotted ring that marks where a fruit will hang, 4 frames, in 3 sizes (16, 28, 40). **Icon:** a white photo frame with icicles, a fruit hanging in the air in it.

### 2.3 Claw Machine (`claw`), in the jar

*6 coins, 8 charge. Tap a fruit. A claw comes down, grips it and lifts it out of the pile. It swings. Tap again to let go.*

An arcade claw: a steel hub with a red band and three prongs, rubber tips. **Poses:** open, closing (2), shut round a fruit, each for 3 fruit sizes (16, 32, 50 across). The prong in front of the fruit is a picture of its own, so the fruit sits inside. A cable piece that repeats, a trolley on a rail for the top of the jar. **Slipping:** the prongs shake and slide, 6 frames.

### 2.4 U-Bend (`ubend`), in the jar and rim piece

*5 coins, 8 charge. Tap two places. A pipe end opens at each for 6 drops. A fruit of size 5 or smaller that touches one comes out of the other at the same speed.*

**In the jar:** a brass pipe mouth with a flange and a dark inside, 34 across, seen from the front, 2 rest frames (a drip). It opens from a flat plate, 6 frames. It swallows, 4 frames, and spits, 4 frames. **Rim:** a U-shaped drain pipe with two nuts, 30 wide, 22 tall. **Act:** a lump travels along the bend, 10 frames. **Icon:** the U-shaped drain pipe.

### 2.5 Leaf Blower (`blower`), in the jar and rim piece

*5 coins, 7 charge. For 3 seconds, hold your finger in the jar. The wind blows away from it. Small fruit fly, big ones only roll.*

**Rim:** a leaf blower on its stand, orange and black, 32 wide, 20 tall. **Act:** the pull cord snaps back, then it shakes and blows, 10 frames. **In the jar:** 5 leaves in different shapes and autumn colours, 5 to 8 across, 4 tumbling frames each. A gust of wind as curled lines, 40 long, 6 frames. **Icon:** the leaf blower with one leaf.

### 2.6 Dehydrator (`dehyd`), in the jar and rim piece

*5 coins, 9 charge. For your next 5 drops every fruit is a fifth smaller, but keeps its size number. Then they all swell up again and push each other.*

**Rim:** a round food dryer with three trays and a dial, 26 wide, 28 tall. **Act:** the trays glow orange from the bottom up, warm air rises, 12 frames. **In the jar:** wrinkles to lay over a fruit, in 4 sizes (16, 30, 42, 56 across), 3 stages from light to deep. They are dark lines only, the fruit's own face stays free in the middle. **Icon:** the round food dryer.

## Batch 3

### 3.1 Flippers (`flip`), in the jar

*6 coins, 10 charge. Gives you 6 flicks. Two flippers come out at the floor. Tap the left or the right half of the jar to flick, and they go back in after the 6th. Fruit they hit count as thrown.*

Two pinball flippers for the jar's floor, red rubber with a white stripe and a steel pivot, each 46 long and 9 thick. Left and right drawn each on its own. **Poses:** down, 3 in between, up, and the spring back. A strip of 6 small round lamps for the flicks left, one goes out with each flick: a lamp on, off, and going out (3 frames). They come up out of the floor, 6 frames. **Icon:** two red flippers with a gap of four cells between them, unlike the Pinball icon: with a lamp on each, no ball.

### 3.2 Pinball Machine (`pinm`), rim piece

*Common + Uncommon + Rare. Every wall bounce of a thrown fruit is +0.2 Mult for the jar, up to +5, and ×1.25 for that fruit, with no limit. A bank shot gets ×3. Apples and bigger are bumpers: a thrown fruit bounces off them, and it counts as a wall.*

The head of an old pinball table, 44 wide, 34 tall: a score reel with three drums, bulbs round the edge, a painted cherry with a cheeky face, two small flippers below. **Rest:** the bulbs run round, 4 frames. **Act:** the drums spin, the flippers snap, all the bulbs flash, 14 frames. **Also in the jar:** a bumper ring to light round a big fruit when it is hit, 4 frames, in 4 sizes (40, 46, 52, 60 across).

### 3.3 Ping Pong (`ping`), rim piece

*Common tool + Common. Throws like Slingshot. A thrown fruit bounces off the first 3 fruit it hits that are not its size, and each one counts as a wall. Every wall bounce is +0.2 Mult for the jar, up to +5.*

Two table tennis bats, one for each end of the rim, red and blue, wooden handles in small stands, 16 wide, 24 tall, and a low net between two posts, 24 wide, 9 tall. **Act:** each bat swings and flicks back, 8 frames, left and right drawn each on its own. A white ball pops up with a small star, 4 frames.

### 3.4 Plank (`plank`), in the jar

*5 coins, 8 charge. Swipe to put a plank anywhere in the jar. It holds fruit for 6 drops. Then it snaps and everything on it falls at once.*

A plank in parts: left end with a nail, a middle that repeats, right end with a nail. 7 thick, real wood grain. **6 stages** as it bends under the load: straight, then deeper, a crack, a long crack, splinters. For bending, draw the whole plank at 80 long in each stage. **Break:** it snaps in the middle, both halves drop, splinters fly, 8 frames.

### 3.5 Boomerang (`boomer`), bits

*Common. Helps Slingshot. A thrown fruit that comes to rest without merging flies back to your hand. Once every 4 drops.*

A wooden boomerang with two painted bands, 15 across, 8 frames of one full spin, each drawn whole. A curved trail of 3 dashes. A small puff as it is caught, 4 frames. **Icon:** the boomerang.

### 3.6 Joystick (`joyst`), rim piece

*Common. Helps Moon Boots and Slingshot. While a fruit falls, drag left or right to steer it a little. With Moon Boots you have twice as long.*

An arcade stick with a red ball top on a black box, two buttons, 20 wide, 22 tall. **Poses:** straight, two leans left, two leans right, each button pressed. **Act:** both buttons flash and the ball top shines, 8 frames.

## Batch 4

### 4.1 Knock-on (`knockon`), rim piece

*Uncommon. Helps every tool you aim. A tool you aim at a fruit also works on the nearest other fruit of the same size.*

Five fruit-pip dominoes standing in a row on a wooden board, 32 wide, 18 tall. **Act:** they fall one into the next from left to right, 10 frames, the last one tips a small brass bell. Then they stand up again one by one, 8 frames.

### 4.2 Tampered With (`tamper`), bits

*Uncommon. Helps every tool that changes a fruit. Every tool that has touched a fruit is ×1.5 on its merge. Two tools on one fruit are ×2.25, three are ×3.4.*

Bits that fall out of a merge: a screw, a nut, a spring, a cog, a bent nail, 5 to 9 across, each with 4 tumbling frames. A strip of yellow sticker with a torn edge, 14 long, for a fruit a tool has touched, in 3 versions for one, two and three tools. **Icon:** an apple with a screw half out of its side and a strip of yellow sticker.

### 4.3 On the Fly (`onfly`), rim piece

*Uncommon. Helps every tool. A tool you use while your fruit is falling gets half its charge back.*

A juggling pin, white with a red and a blue band, balanced on a small round stand, 14 wide, 24 tall. **Live (a fruit is falling):** it spins in the air over the stand, 8 frames that repeat. **Act:** it is caught with a spark, 6 frames.

### 4.4 Jump Leads (`leads`), rim piece

*Common. Helps every tool. Hold a tool and drag it onto another one. All its charge goes across.*

A pair of jump leads, one red clamp and one black, on a coil of cable over a small car battery, 32 wide, 18 tall. **Act:** the clamps open and bite together, sparks jump between them, 12 frames. A spark that runs along a line, 4 frames, 9 across.

### 4.5 Extra Rope (`xrope`), rim piece

*Common. Helps Tether. Tether ties 3 fruit, and the string can go through other fruit.*

A coil of rope on a wooden peg, 22 wide, 20 tall, in 4 stages from a full coil to the last turn. **Act:** the loose end whips out and ties itself in a knot, 10 frames. **In the jar:** the knot that sits on a tied fruit, 9 across.

### 4.6 Fridge Magnet (`fmag`), rim piece

*Common. Helps Lodestar, Lodestone and Hot Bed. When a Magnet merges, the fruit it makes is a Magnet too, once.*

A small old fridge with a round top and a chrome handle, 20 wide, 30 tall, a fruit-shaped magnet holding a note on its door. **Act:** the magnet jumps off, spins once and snaps back on, the note flaps, 12 frames.

## Batch 5

### 5.1 Clean Cut (`cleanc`), bits

*Common. Helps Paring Knife and Shears. Fruit you cut stay what they were: gold, a variant or pollinated. Both halves of a Paring Knife cut get it.*

A clean cut: one white slash, 26 long, 5 frames, thin at both ends. Two drops of juice, 4 across, 3 frames, in grey so the game can colour them. Two thin slices of fruit that fall left and right, 9 across, 4 tumbling frames each, in grey too. **Icon:** a fruit cut in two clean halves, a sliver of space between them.

### 5.2 Fuse Box (`fusebox`), rim piece

*Common tool + Common. The fruit you are holding becomes a Boom fruit. It goes off when it lands, or when you tap the jar while it falls. Every fruit it hits gives +0.2 Mult for the rest of the jar.*

A wooden detonator box with brass corners and a T-shaped plunger, a fuse wire going down over the rim, a cherry painted on the front, 28 wide, 30 tall with the plunger up. **Act:** the plunger is pushed down, a spark runs along the wire, the box jumps, smoke, 14 frames. The plunger comes up again, 6 frames.

### 5.3 Seeing Double (`double2`), bits

*Common tool + Common tool. Costs 1 drop. Tap a fruit of size 6 or smaller. The fruit you are holding becomes a copy of it. When that copy merges, it scores ×4.*

Every bit twice, side by side: a four-pointed star, a small ring, a spark, 5 to 9 across, one in warm red and its twin in cool blue, 5 frames each. They start as one and part. **Also:** an outline that slides off a fruit to both sides, 4 frames, in 3 sizes (16, 27, 38). **Icon:** two cherries on one stem seen slightly apart, one red and one blue.

### 5.4 Poles Apart (`poles`), rim piece

*Common tool + Common tool. The fruit you are holding becomes a Magnet, and every Static fruit in the jar turns into a Magnet too. Use it again and every Magnet turns Static. Also, a Magnet and a Static fruit of the same size fly to each other from anywhere in the jar.*

A big horseshoe magnet standing on its bend in a wooden cradle, one leg red, one blue, steel tips, 28 wide, 30 tall. **Rest:** a small spark between the tips now and then. **Act:** it turns over in its cradle so the colours change sides, 12 frames, arcs jump between the tips. Draw both ends of the turn.

### 5.5 Ripple Effect (`after`), in the jar

*Common tool + Common. Throws the whole pile into the air. Smaller shakes follow on your next 2 drops. Each of the three gives your other tools 1 charge.*

Rings that run up the inside of the glass from the floor: one wave front 130 wide, 8 tall, 8 frames, in 3 strengths (strong, half, faint). Dust and crumbs at the floor, 6 frames. **Rim:** a tall milkshake glass on a cracked piece of ground, 22 wide, 30 tall. **Act:** the shake slops over, the crack widens, 12 frames. **Icon:** raspberry ripple ice cream in a cone, the ripple in clear rings.

### 5.6 Pulp Fiction (`jbar`), rim piece

*Common tool + Common. +1 Mult. Every fruit of the smallest size that has a pair merges at once. One left without a pair is juiced: it scores 3 times its points and is gone.*

A blender standing on a worn paperback, with a glass jug and a steel base with one red button, 24 wide, 36 tall. The juice in the jug at 5 heights, in grey so the game can colour it. **Act:** the button goes in, the juice whirls with bits of fruit in it, the lid rattles, 12 frames that can repeat. **Icon:** a worn paperback with an orange on its cover, juice dripping from the pages.

## Batch 6

### 6.1 Museum Piece (`museum`), rim piece

*Common tool + Uncommon. Tap a fruit. It can not move until the jar ends, but it still merges, and the fruit it makes is anchored too. Every fruit of size 6 or bigger that has not moved for 6 drops is +0.4 Mult. An anchored one counts at once.*

A red velvet rope between two brass posts, a small plinth behind it with a glass dome and a golden pip on a cushion, 44 wide, 30 tall. **Act:** a light comes on from above, the dome shines, the rope swings, 12 frames. **In the jar:** a small brass plaque for an anchored fruit, 11 by 6.

### 6.2 Rope Bridge (`rope`), in the jar

*Common tool + Uncommon Orchard. Tap two fruit. A string ties them and gets shorter with every drop. The string is a Bridge: two matching fruit that both touch it merge, up to 3 times.*

A rope bridge in parts: a wooden post, a piece of planks and two ropes that repeats every 8 cells, 11 tall. Draw it hanging at 3 depths, 60 long. It sways, 4 frames. **Act:** the planks ripple from one end to the other, 8 frames. **Snap:** it breaks in the middle, the planks fall, 8 frames. **Icon:** a short rope bridge with two posts, hanging.

### 6.3 Instant Replay (`replay`), rim piece

*Common tool + Uncommon. Takes back your last drop, even if it merged. The jar goes back to how it was, you hold the fruit again, and the points stay. Every 5th merge in a jar scores twice.*

A small old television on legs with a bent aerial, 30 wide, 32 tall, the screen 18 by 13 left dark (the game puts a picture of the jar there). **Rest:** a slow line goes down the screen. **Act:** grey lines tear over the screen, two arrows pointing left blink, the aerial shakes, 14 frames.

### 6.4 Fossil (`fossil`), bits and in the jar

*Common tool + Uncommon. Tap a fruit. It turns to stone. Every rock touched by 3 merges cracks open into a gold fruit. One you made yourself comes out a size bigger.*

**In the jar:** cracks to lay over a stone fruit, 2 stages, in 4 sizes (16, 30, 42, 56 across). **Bits:** 4 stone chips, 4 to 9 across, 4 tumbling frames each, a piece with the print of a leaf on it. A gold shine that opens like a star behind the new fruit, 40 across, 8 frames. **Icon:** a slab of stone with a strawberry pressed into it like a fossil.

### 6.5 Off Balance (`offb`), in the jar

*Common tool + Uncommon. Switch it on or off. While it is on, the jar leans to its heavier side. Every drop changes it. Tools that last a few drops last 2 more.*

A round grey boulder under the jar, 60 wide, 26 tall, with moss and a cracked top, on which the whole jar leans. **Act:** it rolls a little left and right, 4 poses each way. Pebbles jump out at both sides, 5 frames. **Rim:** a brass spirit level, 28 wide, 9 tall, its bubble in 7 places. **Icon:** three flat stones balanced on each other, leaning, a cherry on top.

### 6.6 All You Can Eat (`ayce`), rim piece

*Common tool + Uncommon. Your next 2 drops use no drop. Each one of size 4 or smaller makes it last one drop longer, up to 6. 1 in 4 small fruit you drop is free at any time.*

A buffet plate on a warmer with a silver dome lifted beside it, 38 wide, 26 tall. The plate in 7 stages, from empty to a wobbling heap of small fruit. **Act:** a fruit lands on the heap, it squashes and bounces back, 8 frames. **Done:** the dome comes down, 6 frames.

## Batch 7

### 7.1 Propagator (`propag`), rim piece

*Common tool + Rare. Tap a fruit of size 2 or bigger. It shrinks one size, and the piece you cut off is the fruit you now hold: the same size, so you have its twin. Also, a charm you pick between jars scores twice.*

A cutting in a glass of water, 18 wide, 34 tall: a stem with three leaves. **5 stages:** bare stem, white root tips, long roots, a bud, a tiny fruit. **Act:** small shears snip the top leaf, it drops into the glass and a new leaf unrolls, 14 frames.

### 7.2 Combine Harvester (`comb`), in the jar and rim piece

*Common tool + Rare. Every fruit over the line is pressed into one fruit, one size bigger than the biggest of them. It scores the points of all of them and falls back in. Three of one size close together merge into one fruit 2 sizes bigger.*

A small red combine harvester with a yellow reel, 40 wide, 26 tall, drawn from the side. **Drive:** wheels and reel turn, 6 frames that repeat, for going left and for going right, each drawn on its own. **Act:** it stops, the back opens and a round bale rolls out, 12 frames. Straw dust, 5 frames. **Icon:** the harvester from the side.

### 7.3 Party Balloons (`bunch`), bits

*Common + Common. Balloons float for 10 drops. Each drop one floats adds 10 points to its merge. Two Balloons merging get ×8 Mult. Also, two Balloons of the same size drift together while they float.*

Bits that fly up from the merge: 3 small balloons (red, yellow, blue) with a knot and a short string, 9 wide, 13 tall, 4 swaying frames each, and a pop, 4 frames. 4 scraps of curled ribbon, 6 to 9 across, 4 tumbling frames each. **Icon:** three balloons on one string.

### 7.4 Lucky Streak (`lstreak`), rim piece

*Common + Common. 1 in 6 merges get ×4 Mult. Every miss gives +0.15 Mult for the rest of the jar and makes the next chance better: 1 in 5, 1 in 4, down to a sure win. A win starts it over at 1 in 6.*

One big ivory die on a green felt tray with a gold edge, a white rabbit's foot hanging from the tray, 32 wide, 26 tall. All 6 faces as the top. **A miss:** it rocks and shows one pip less, 8 frames. **A win:** it jumps, spins and lands with a burst of gold, 14 frames.

### 7.5 Air Show (`airshow`), bits

*Common + Uncommon. Merges above the gold line score 40 more points. Every Balloon that merges up there is +0.25 Mult for the run, and the fruit it makes is a Balloon for 3 drops.*

Coloured smoke that curls away from the merge: 3 trails (red, white, blue), each 30 long, 8 frames from a tight line to loose puffs. A paper plane, 11 across, 6 frames of a loop, at the head of each trail. No real aircraft. **Icon:** a paper plane with a trail of coloured smoke.

### 7.6 Sugar Glider (`glider`), rim piece

*Uncommon pet + Common. Every 5 drops a sugar glider licks your next fruit: it drops Sticky. Sticky merges get ×2 Mult and 20 more points. Also, when two Sticky fruit of one size are in the jar, it glides one over to the other.*

**A sugar glider, a pet. Ask the user for photos first.** Sitting on the rim from the front, 20 wide, 20 tall: blink, look left, look right, lick a paw. From the side: crouch, leap, glide with the skin spread flat (3 frames), land. Gliding with a fruit held under it: leave room for a fruit up to 27 across. Left and right each drawn on its own. **Icon:** the sugar glider with its skin spread.

## Batch 8

### 8.1 Stained Glass (`sgwin`), rim piece

*Common + Uncommon. 1 in 12 fruit is Glass, 1 in 12 is a Bridge and 1 in 12 is a Window. Two matching fruit that both touch a Window merge, 3 times. Then it shatters into two smaller fruit, and both of those are Bridges.*

A tall church window with a stone frame, a fruit in leaded panes, 28 wide, 36 tall. **4 stages:** dark, one pane lit, two, all three parts lit. **Act:** the light runs through the panes and throws coloured spots down the rim, 10 frames. **Shatter:** cracks, the panes fall out, 10 frames, then whole again.

### 8.2 Thornado (`thornado`), bits

*Uncommon + Uncommon. Thorny fruit pop up to 3 fruit, one at a time. Each one popped counts as a merge and is +0.1 Mult for the run. If it pops all 3, the biggest fruit beside it turns Thorny.*

A small whirl of thorns, 20 wide, 24 tall, 8 turning frames that repeat, made of single thorns and torn leaves with no grey funnel. 3 thorns, 5 to 7 long, 4 tumbling frames each. One that sticks in the glass and slides down, 5 frames. **Icon:** a whirl of thorns and leaves.

### 8.3 Spitball (`spit`), rim piece

*Uncommon + Uncommon. A Cherry that falls out of another fruit is fired at the nearest Cherry. Its merge is +0.08 Mult for the run, and the Strawberry it makes is fired at the nearest Strawberry. That goes on up to a Lemon.*

A red and white striped bent straw in a wooden clamp, 26 wide, 22 tall. **5 aims:** from flat to steep down, drawn for one side, and the same 5 for the other. **Act:** the straw swells, puffs, springs back, 8 frames. A wet paper ball with a small splash, 5 across, 4 frames.

### 8.4 Tesla Coil (`tesla`), rim piece

*Uncommon + Uncommon. 1 in 12 fruit is Coiled, 1 in 12 is Static and 1 in 12 is a Tesla fruit. It springs up to the line on each of your next 3 drops. Each time it lands, it pushes away every fruit but its own size.*

A Tesla coil: a copper coil on a wooden base, a steel ring on top, 26 wide, 36 tall. **Rest:** one thin spark over the ring now and then. **Act:** it charges from the bottom up, then arcs leap out to both sides, 12 frames. An arc to lay between two places, 24 long, in 4 shapes.

### 8.5 Maneki (`hardluck`), rim piece

*Uncommon + Uncommon. Every "1 in" chance on your items happens twice as often. Every one that wins on a merge is +0.04 Mult for the run. After every 10 wins, your next 3 chances on merges are sure.*

A gold lucky cat figure on a red cord and cushion, a horseshoe on its collar in place of the bell, 24 wide, 32 tall. It is an object of painted china, not a live cat. **Rest:** the paw waves slowly, 4 frames. **A win:** it waves fast, the eyes shine, 8 frames. **3 sure wins ready:** 3 lamps on the cushion, off and on.

### 8.6 Power Tools (`ptools`), rim piece

*Uncommon + Uncommon. Tools gain double charge. Every tool use is +0.04 Mult for the run. A full tool goes on charging and can hold 2 uses.*

A cordless drill standing on its fat battery, yellow and black, two lamps on the battery, 26 wide, 28 tall. The lamps: none, one, both lit. **Act:** the bit spins, the drill shakes, sparks fly, 10 frames.

## Batch 9

### 9.1 Muscle Memory (`muscle`), rim piece

*Uncommon + Uncommon. Every merge gets +0.04 Mult for each time you have made that size this run. Two fruit of the size you have made most pull together from a fruit's width away. Every merge in a row that makes nothing bigger than an Orange is +0.02 Mult.*

A dumbbell bar on a stand, 40 wide, 24 tall, in 6 stages from a bare bar to five plates a side, the plates look like fruit slices. **Act:** the bar is pushed up by nobody, bends at both ends and comes down with a bounce, 12 frames.

### 9.2 Raise the Bar (`raise`), rim piece

*Uncommon Orchard + Uncommon. Cherries never drop. +0.5 Mult for every size your smallest fruit is above a Cherry. When you clear the last fruit of your smallest size, that size does not drop for your next 5 drops.*

A high jump: two posts with notches and a red and white bar, a small mat under it, 44 wide, 36 tall. The bar at 5 heights. **Act:** the bar clicks up a notch, trembles, a small flag goes up, 10 frames. **Back down:** the bar falls off and is put back, 8 frames.

### 9.3 Night Shift (`nshift`), rim piece

*Uncommon pet + Uncommon pet. Every 6 drops both possums go out. One carries a small fruit to its twin for 30 more points, the other a big one at ×1.5 Mult. If a new fruit has a twin too, it is carried on.*

**Both possums of the game** (`rpos` ringtail, `bpos` brushtail, look at how `fx.js` and `pets.js` draw them, and match face, fur and tail) on a short branch with a brass lantern hanging between them, 46 wide, 30 tall. **Rest:** each blinks, looks round, the lantern swings. **Act:** the lantern flares, the ringtail leaves to the left and the brushtail to the right, 12 frames. Each walking with a fruit in its arms, 6 frames that repeat, both ways. **Icon:** a brass lantern with a ringed possum tail curled round it.

### 9.4 Extra Time (`extra`), rim piece

*Common tool + Rare. Active, 10 charge. It runs for 10 seconds as a Lap: you can drop sooner and combos last 1.5 seconds. Every merge adds ×0.5, up to ×8. Each merge in a combo puts half a second back on the clock, up to 20 seconds.*

A big stopwatch standing in an egg cup, half an eggshell as its cap with the button on top, 26 wide, 34 tall. Ten small lamps round the dial. **Running:** the hand goes round, 8 frames. **Time put back:** the hand jumps back with a tick mark, 6 frames. **Ringing:** the shell flies up and comes down, 12 frames.

### 9.5 Cabinet of Curiosities (`cabinet`), rim piece

*Common + Rare. +0.5 Mult for each different fruit variant you drop in a jar. The first time you merge each kind is ×0.1 for the run. Every 10th fruit you drop is a kind you have not merged yet.*

A dark wood cabinet with 9 small drawers with brass knobs, a skull-shaped cherry stone and a shell on top, 36 wide, 36 tall. **A drawer opens** with light coming out, 6 frames, for each of the 9 places. **All found:** every drawer slides open in a wave, 12 frames.

### 9.6 Campfire Stories (`campfire`), rim piece

*Uncommon + Rare. Every Ghost sinks to the floor, then rises to the nearest fruit of its size and merges into a fruit two sizes up. Every fruit it passes is +0.02 Mult for the run, on the way down and on the way up.*

A small fire in a ring of stones with a log to sit on and a marshmallow on a stick, 42 wide, 26 tall. **Rest:** the flames move, 6 frames. **A ghost goes by:** the flames lean left or right and turn violet, 8 frames each. **Act:** the fire flares up and a face shows in the smoke, 12 frames.

## Batch 10

### 10.1 Full English (`english`), rim piece

*Uncommon + Rare. A Double Yolk keeps pulling in its size and merging, then goes on with a size smaller. Every merge after the first is +0.1 Mult for the run. If it pulls in 4 or more, your next fruit is a Double Yolk.*

A black iron frying pan on a small gas ring, 40 wide, 20 tall. **7 stages:** empty, an egg, a second egg, tomato, mushroom, toast, beans. **Act:** the pan tosses what is in it and catches it, 12 frames. The small flame under it, 4 frames.

### 10.2 Mood Ring (`mood`), rim piece

*Uncommon + Rare. When a Chameleon lands, it copies the biggest fruit it touches and merges with it. Every Chameleon that merges is +0.03, +0.04 or +0.06 Mult for the run by its colour. After a red one, every Chameleon in the jar is red for 3 drops.*

A large silver ring standing in an open ring box with a violet cushion, an oval stone 13 across, 28 wide, 30 tall. The stone in 5 colours: green, yellow, red, violet, dull grey. **Change:** the colour swirls through the stone, 8 frames. **Red:** the stone glows, the lid of the box trembles, 10 frames.

### 10.3 Grand Staircase (`stair`), rim piece

*Uncommon + Rare. In a combo, every merge after the first gets ×2 Mult. A merge that makes a fruit one size bigger than the last is a step: ×1.5, ×2, ×2.5, up to ×4. A step two sizes up counts as well, and as two steps.*

A curved marble staircase with a gold rail and a red carpet, 46 wide, 36 tall, 6 steps wide enough for a small fruit (11 across). Mark the spot for the fruit on each step in the notes. **Act:** the carpet ripples and the lamps on the rail light up to the step reached, 10 frames. **Top:** two curtains part behind the last step, 10 frames.

### 10.4 Good as Gold (`repair`), bits and in the jar

*Uncommon + Rare. Glass shatters under any fruit that lands on it. Each time is +0.25 Mult for the run. Its halves turn gold and join back into one gold fruit, which is still Glass and can break once more.*

**In the jar:** gold veins to lay over a mended fruit, in 4 sizes (16, 30, 42, 56 across), 3 frames of a glint running along them. **Bits:** gold dust and flakes, 2 to 5 across, 4 frames each, and 3 shards of glass with a gold edge, 6 to 10 across, 4 tumbling frames each. The halves joining: a flash along the seam, 6 frames. **Icon:** a glass apple with one thick seam of gold.

### 10.5 Mendel's Garden (`mendel`), rim piece

*Rare + Rare. Two different variants that merge make a fruit that is both. A variant that merges with a plain fruit stays a variant. Once you have dropped 6 variants in a jar, ×2.5 Mult for the rest of it, and every double you make gives you a copy of itself as your Next fruit, once every 3 drops.*

A long wooden box with 6 pea pots and little white labels, a pair of round spectacles left on the edge, 46 wide, 28 tall. Each pot in 4 stages: soil, sprout, plant, flowering. The flowers in white, violet, and half and half for a double. **Act:** two plants lean together and touch, a pod opens, 14 frames.

### 10.6 Growing Season (`grow`), rim piece

*3 Uncommons. A fruit on the floor for 4 drops grows one size, and again every 4 drops, up to size 9. Everything that grows by itself scores as a merge, keeps your combo going and is +0.06 Mult for the run.*

A dented zinc watering can on a mound of soil with a wooden ruler stuck in it, 34 wide, 32 tall. **Act:** the can tips, water comes out, a shoot climbs up the ruler, 14 frames. The shoot at 4 heights. Drops of water, 3 across, 3 frames.

## Batch 11

### 11.1 Happy Hour (`happy`), rim piece

*Common + Uncommon Orchard + Rare. Every 15th fruit is a Pineapple. Two Pineapples pay 3 coins and are ×0.25 Mult for the run. After that it is happy hour: your next 3 drops are two for one. A second fruit of the same size drops beside yours and uses no drop.*

A tall cocktail glass with a paper umbrella, a pineapple wedge and a straw, 24 wide, 36 tall. **Fill:** 0, 1 and 2 pineapples. **Happy hour:** a small neon sign behind it lights up in the shape of a pineapple (no letters), 8 frames that repeat. The drink goes down in 3 steps, one for each drop.

### 11.2 Auction House (`auction`), rim piece

*2 Commons + Uncommon. +0.1 Mult for every coin your charms would sell for. Every charm you hold goes up 1 coin each jar. Also, you can sell one charm in the middle of a jar: its price goes to your next merge as Mult, 1 for each coin, and you still get the coins.*

An auctioneer's stand of polished wood with a hammer on a round block, 32 wide, 32 tall, a small paddle leaning on it with a blank face 9 by 7 where the game writes a number. **Act:** the hammer lifts and bangs down twice, dust jumps, 12 frames. **Sold:** the paddle goes up, coins pour over the edge, 12 frames.

### 11.3 Fruit Platter (`platter`), rim piece

*2 Commons + 2 Uncommons. Berry merges score 15 more, Citrus and Stone merges add to your Mult, Pome merges get ×3 and two Peaches ×5, as before. Also, every merge counts as its own family and as the family of the merge before it, for points and Mult.*

A three-tier cake stand with four places for fruit, 36 wide, 36 tall. Each place empty or filled: berries, citrus slices, an apple, a peach. **Act:** a place that fills bounces and shines, 8 frames each. **All four:** the stand turns once, 12 frames.

### 11.4 Topsy Turvy (`ctop`), rim piece

*Common Orchard + Legendary. Cherries drop twice as often. Merge points are turned over: a Strawberry is worth 66, a Watermelon 3. Every 5th Strawberry you make falls apart into 3 Cherries when the next drop lands.*

A layer cake that stands upside down on its own cherry on a glass plate, 32 wide, 34 tall, icing that drips upward. **Rest:** it wobbles like a top, 4 frames. **Act:** it flips over in the air and lands on the cherry again, crumbs fly, 14 frames. Each pose of the flip drawn whole.

### 11.5 From the Ashes (`ashes2`), rim piece and in the jar

*Uncommon + Legendary. Takes no charm slot. Once in every jar, if the pile overflows, the top half is cleared. Each fruit cleared scores twice its size's points and counts as a merge. Then it gains ×0.5 Mult, and the biggest fruit cleared comes back as your Next fruit. A second time in the same jar clears only what is over the line.*

**The Phoenix** (match its icon, `phoenix` in `icons24.js`) on a charred post with a net under it, 40 wide, 36 tall. **Rest:** small flames in its tail, 4 frames, with two long tail feathers, one, or none. **Act:** it spreads its wings and burns, a feather turns to ash, 14 frames. **In the jar:** a wave of fire that sweeps down, 130 wide, 20 tall, 8 frames. A fruit-shaped heap of ash with an ember in it, 4 frames. **Icon:** a cracked egg glowing in a heap of ash.

### 11.6 Red Giant (`rgiant`), rim piece

*Rare + Legendary. Active, 10 charge. Every fruit that has a match merges with it at once, at ×10. That starts a timer of 10 seconds. Every merge in the burst and while it runs adds ×0.5, up to ×10, for the first fruit you drop that merges after it rings.*

A red star in an egg cup of dark metal with small planets engraved on it, 34 wide, 34 tall at its largest. **5 sizes** as it swells, its surface moving, 4 frames each. **Burst:** it blows off a ring of light and shrinks to a white dot, 16 frames. **After:** the white dot shines, 4 frames, then a new ember.

## Batch 12

### 12.1 Plus One (`plus1`), rim piece

*Rare + Legendary. Takes no charm slot. ×1.75 Mult, and +1 Orchard slot. +×0.5 for every empty charm slot. The charm furthest right counts twice, and once more if you hold no more than 2 charms.*

A small round table laid for two, a white cloth, a candle, one chair empty and pulled out, 44 wide, 30 tall. On the other chair sits a small suitcase with a hat on it. **Rest:** the candle moves, 4 frames. **Act:** the candle flares, the two glasses touch, 12 frames. Extra plates for each empty slot, up to 5, in a stack.

### 12.2 Primordial Soup (`soup`), rim piece

*Legendary + Legendary. Every variant drops as a double. It can merge with a fruit one size bigger or smaller, and the new fruit is a double too, of a pair you have not made this jar.*

An old iron pot on three legs over green flames, thick soup that glows, 38 wide, 34 tall. **Rest:** slow bubbles, 6 frames. **Act:** a big bubble rises with a shape inside (a tail, a wing, a horn, a leaf, 4 versions), bursts and splashes, 14 frames. The soup in two-coloured halves, in grey, so the game can colour them.

### 12.3 Suspension Bridge (`suspen`), rim piece

*Fusion + Fusion. Does everything Pogo Stick and Power Line do. Also, a Bridge that a Coiled fruit lands on springs up with it, and everything that touches it on the way can merge through it.*

A suspension bridge: two steel towers on springs, a cable between them, a wooden deck, a red shoe hanging from the cable, 62 wide, 36 tall. **Rest:** the cable sways, 4 frames. **Act:** the springs squash, the towers jump, a wave runs along the deck, sparks along the cable, 16 frames.

### 12.4 Garden Party (`gparty`), rim piece

*Fusion + Fusion. Does everything Picnic and Amphitheatre do. Also, the whole floor is the middle third: every merge that touches the floor scores twice.*

A garden party: bunting between two poles, a small stage with a red curtain, a picnic cloth hanging over the rim, a basket, 64 wide, 36 tall. **Rest:** the flags move, 4 frames. **Act:** the curtain opens, lamps light up, flags wave, 16 frames. **In the jar:** a gingham edge along the floor, 8 tall, a piece that repeats.

### 12.5 Food Chain (`fchain`), rim piece

*Fusion + Fusion. Does everything Menagerie and Feast do. Also, every time the dinner bell rings, the fruit your pets eat can be one size bigger for the rest of the jar.*

A brass dinner bell on a bracket over five bowls in a row, each bigger than the last, with claw marks on the biggest, 58 wide, 32 tall. No animals. **The bowls:** empty or full, for each. **Act:** the bell rings, the next bowl fills with a clatter and the whole row jumps, 14 frames. **Icon:** the dinner bell.

### 12.6 House of Mirrors (`hmirror`), rim piece

*Fusion + Fusion. Does everything Nesting Dolls and Disco Ball do. Also, every Doll inside a Doll is a Chameleon, and so are the halves of any Glass.*

A fairground hall of mirrors: three bent mirrors in gold frames with bulbs, one tall and thin, one wide, one wavy, 60 wide, 38 tall. The glass is left see-through (the game puts the last fruit in, bent). **Rest:** the bulbs run round, 4 frames. **Act:** light sweeps over the glass and squares of light fly off, 14 frames.

## Batch 13

### 13.1 Gold Fever (`vaultr`), rim piece

*Fusion + Fusion. Does everything Fort Knox and Gold Digger do. Also, every coin a gold fruit pays turns the fruit nearest to it gold, once a drop.*

A mine cart on a short track coming out of a vault door, 62 wide, 36 tall. The cart in 5 stages, from empty to a heap of gold that spills. **Act:** the door turns and swings open, the cart rolls out, a coin jumps from the heap, 16 frames. **In the jar:** gold that spreads over a fruit from one side, in 4 sizes (16, 30, 42, 56 across), 6 frames.

### 13.2 Tightrope (`tight`), rim piece

*Rare + Rare. ×3 Mult while the pile reaches the gold line. ×3 more while it is over the line. You have 2 more seconds over the line before the jar is lost. Every time you get back under, this gains ×0.25 Mult for the run, up to twice a jar.*

A rope across the whole jar between two short striped poles, one on each corner of the rim, 30 tall. A cheeky cherry, 14 across, stands on the rope and holds a long balancing pole. **Rest:** it takes small steps on the spot and the pole tips, 4 frames. **Over the line:** the rope sags and it wobbles hard, arms out, 6 frames of a loop. **Act (back under the line):** it finds its balance and bows, 12 frames. The rope runs at the front, thin, one fruit wide of free room in the middle below it. **Icon:** a cherry with a pole on a rope.
