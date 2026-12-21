# The fruit fly mascot: notes for Claude Code (v2, bright colours, 21 Dec 2026)

Nothing here is in the game yet. Dee picked the native fruit fly as Overripe's mascot on 18 Dec 2026. He is a Balatro-style mascot (like Jimbo) or a Clippy: he pops up on the tip card and talks, and he gives tips only at Ripeness 1. He has no name yet: ask Dee before naming him in the game.

Files: `fruit-fly.js` (the sprite builder, every frame), `fruit-fly-viewer.html` (a phone-sized preview: every animation, slow motion, a contact sheet), `fruit-fly-sheet.png` (every frame at 4x).

## Who he is (Dee, 18 and 21 Dec)
Cheeky and whimsical, and cute: on 21 Dec Dee said v1 looked a little creepy and asked for him cuter, because he will be shown small in the game, the way Balatro shows its Joker. v2 (this version) is the cute redesign; v1 is gone from the branch. Later on 21 Dec Dee said the brown made the game feel dull: the game is bright and fun and he should be too, and he need not be a real Queensland fruit fly (that was only an idea). So v2 is now in bright colours from the game's own palette. He wears a top hat only in certain places, so only a few frames have it. Dee asked for him doing a bunch of cheeky things: a backflip, dancing, and so on.

## Personality (Dee, 21 Dec: give him personality, not lame or corny, make him a larrikin)
Cheeky, cocky, a bit of a stirrer. It comes through brows (`brows:[left,right]`, each `flat`, `up`, `down` or `worry`: one brow up is his default look), lopsided grins (`grin2`), a smirk with the tongue poking out the side (`cheek`), half-lidded sideways looks, and the poses: he lounges in the air with his hands behind his head (idle), talks with one hand on his hip and the other doing the talking, taps his nose with a wink (tip), holds the wink and finger gun a beat, rubs his hands with his brows down (scheme), crosses his arms and looks away with one brow up (smug), laughs at you slapping his knee, sticks his thumbs in his ears to blow a raspberry, shrugs "she'll be right", lands the backflip with a wink and a finger gun. Keep his lines the same: short, dry, Aussie, never cheesy (the viewer has samples, such as "Oi. Down here.", "She'll be right.", "Jar cleared, ya legend.").

## Colours
The lime scheme (`PALS.lime` in `fruit-fly.js`, the default), all from or next to the game's `PXP` colours: a lime green head (`g` #7bc950 with lighter and darker steps), big dark eyes (near black, from the outline purple `k`, with a soft glow low down, a 2x2 white shine upper left and a one-cell shine lower right; Dee, 21 Dec: the red eyes looked uncanny, like a 90s cartoon; shut and happy eyes are just a curve on the face, and the idea pose keeps yellow star eyes), a teal banded body (`t` #35c2b4, dark `T` #1d7d74), orange stripes and shoulder spots (`o` #fb8500, `Y`, `y`), orange arms and feet, clear wings with a pink front-edge band, pink cheeks, the game's outline colour `k`. Three other schemes stay in the file for comparing, each with its old red or blue eyes: `sunny` (yellow head, purple body: reads as a bee), `berry` (pink head, red body, blue eyes: blends into the cream card) and `brown` (the earlier Queensland fruit fly colours). `FLY.setPal(name)` switches scheme and clears the frame caches; the game only needs lime.

## How he is drawn
v2 is a chibi fly: a big round golden head (about 20 cells wide, more than half his height), big eyes with red irises, black pupils and two white shines, rosy cheeks, ball-tipped antennae, a small round banded body, stubby legs with round feet, short arms with mitts, little teardrop wings that stick out below the head. v1's long spindly legs, small head, compound-eye speckle and face spots made him read as a real insect, which is what looked creepy at small size. v2 keeps the fly shapes: big eyes, antennae, wings with a band on the front edge, a banded body, six legs.

Like the Lodestone imp: every pose is a set of parameters, and `pose(o)` builds the frame cell by cell from shaded parts (discs, limbs, wing blades, the hat, the cane). Each part is lit from the upper left with four or five shades and a Bayer dither between them, and gets its own dark outline (`#2a1a3a`), so an arm over the body keeps its line. The backflip turns the geometry before it becomes cells, so the tumbling frames are drawn, not rotated sprites. A final pass drops any outline cell that borders no colour.

- Grid 48 x 64 cells, feet anchor at (24, 58). He is about 34 cells tall (about 40 with the hat).
- Size: 2px a cell (about 68px tall) for the small Balatro-Joker size; 3px a cell if he needs more presence.
- Palette: his own ramps in `RP`, set from the scheme in `PALS` (body, stripes, legs, face, irises, wing band) plus the hat, hat band and cane, and the game's outline colour.
- Audit (21 Dec, redone after the recolour): all 69 frames checked by script for an open outline edge (a coloured cell next to an empty one), orphan cells and anything touching the grid edge: none. Then by eye at 4 to 8x on contact sheets, and at 2px and 3px a cell on a mock tip card at 412px wide. Fixes made: the eyes touched in the middle like goggles (moved apart), the lower face was shaded too dark (lightened), the wings hid behind the head (moved down and out), the cheeks painted over the head's outline (cheeks and mouth now only paint over fill), the top hat's dither looked noisy (flat bands now), the arm holding the hat crossed his eye (now goes round the outside of the head).

## Animations (`FLY.A`)
Each is `{f:[frame keys], ms (one number or one per frame), loop, hat, move, d}`.

| Name | Frames | What he does | Suggested use |
|---|---|---|---|
| idle | 12, loops | lounges in the air, hands behind his head, looks left and right, blinks | waiting on the card |
| talk | 8, loops | one hand on his hip, the other gesturing, brow up | while a tip types out |
| tip | 6 | taps his nose with a wink, then the idea: points up, star eyes, antennae spring | a new tip |
| wink | 4 | wink and a finger gun, held a beat, tongue out the side | "trust me" tips |
| scheme | 8, loops | rubs his hands like a real fly, lids low | the shop, a sell |
| smug | 6, loops | arms crossed, one brow up, looking away, then a glance with his tongue out | a merge you missed |
| laugh | 4, loops | laughs at you, slapping his knee | a near miss over the line |
| raspberry | 2, loops | thumbs in his ears, tongue out | a lost jar |
| shrug | 4 | "she'll be right": arms out, a sideways look | a lost run |
| backflip | 11 | crouch, spring, full tucked turn, lands it with a wink and a finger gun | a big merge, a watermelon |
| dance | 8, loops | a six-legged shuffle: arms and middle legs pump in turn, two kicks | jar cleared |
| slurp | 5 | helps himself to the fruit juice off his mitt | an Overripe fruit |
| worried | 2, loops | hands on cheeks, sweat drop, antennae droop | the pile near the line |
| zoom | 2, loops, `move` | leans into a buzz, legs trailing (slide him in from the side) | his entrance |
| hatIdle | 2, loops, hat | hovers in the top hat, one lid low | the hat places |
| hatTip | 8, hat | lifts the hat (antennae spring up under it), a sweeping bow, a wink | greeting in a hat place |
| caneDance | 6, loops, hat | soft-shoe with a cane | a boss beaten |
| hatToss | 7, hat | tosses the hat, it turns over in the air, lands back on his head | a big win in a hat place |

Where the hat goes is Dee's call. Ideas to offer him: the shop, the boss reward screen, the run win screen, a seed or Ripeness unlock.

## Wiring it in (when Dee says so)
1. Copy `fruit-fly.js` into the repo root as `fly.js`. It has no dependencies, so it can load anywhere before `tutorial.js`: put it after `pets.js` in `index.html`, add it to `sw.js` `CORE` and bump `CACHE`. It defines one global, `FLY` (it also exports for Node when `module` exists; that line is harmless in the page).
2. Drawing: `FLY.draw(ctx, key, x, y, px)` draws a frame with its feet at `(x, y)`, `px` pixels a cell, smoothing off. Frames are baked once into small canvases (`FLY.bake`). Step frames with each animation's `ms`; loops at 6 to 12 fps as the art standard asks.
3. The tip card is the coach card (`.coach` in `style.css`, built in `tutorial.js`). A small canvas on the card's top edge, right side, about 96 x 128 CSS px at 2px a cell, with the fly's feet on the card's top border, works (the viewer shows this). Size the canvas by `devicePixelRatio` and use whole-pixel cells.
4. Only at Ripeness 1 (Dee, 18 Dec). He should talk now and then, not at every step: tips for things the player has not seen yet (first Orchard item, first fusion half, first boss phase 2, pile near the line), each once, saved in the profile `PF`. Keep the in-game text short, plain and literal, as CLAUDE.md asks, with his personality in the animation more than the words.
5. Respect `prefers-reduced-motion`: hold the idle frame `hov0` and skip the zoom and the backflip.
6. Add a setting to turn him off.

## Open questions for Dee
- His name.
- Which places get the top hat.
- Whether he appears outside Ripeness 1 at all (for example only to dance when a jar is cleared).
