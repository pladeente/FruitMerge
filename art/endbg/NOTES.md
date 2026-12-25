# The end screens' background

Art and animation only (the user, 25 Dec 2026). Nothing in the game loads this folder. The brief: `docs/shop-bag-plan.md` part 4. The orchard's packing shed with its big door open, in three moods: a jar cleared (day, sun through the gaps in the boards), a run won (golden dusk, lanterns, bunting, full baskets), a run lost (night, rain, one lamp, a crate tipped over and its fruit on the floor).

| File | What it is |
|---|---|
| `side-cleared.png`, `side-won.png`, `side-lost.png` | sideways, 270x144, one pixel an art pixel. These are also the stills for reduced motion |
| `up-cleared.png`, `up-won.png`, `up-lost.png` | upright, 161x306, drawn for that shape: a taller room with a loft beam, a ladder, the crates on the left |
| `*-loop.png` | only the parts that move, frames side by side |
| `endbg.json` | for each picture: size, the floor's top row, where the crate stands (`crate`: middle, bottom), and `patches`: x, y, w, h and the patch's top row in the loop sheet. Frame n is at x = n * w. Paste the patches over the still |
| `in-place-sideways.png`, `in-place-upright.png` | the bare picture and with a stand-in score panel and crate |
| `endbg-clip.mp4` | the three moods moving, 4 seconds each |

## Sizes
3 CSS px an art pixel. Every side has 12 spare art pixels, so the screen's own part starts at 12,12 (246x120 or 137x282). Under the score panel (left 60% sideways, top 60% upright) there are only boards, a beam, a coil of rope and shears. The clear spot on the floor is 60 wide, in the light from the door: middle at x 208, bottom at y 118 sideways, x 80, y 262 upright. The stand-in crate is `CRSP` at 5 CSS px a cell, 53 art pixels wide.

## Loops
- **Cleared:** dust in the sun, 12 frames at 6 fps.
- **Won:** lanterns swing, the bunting flutters, 8 frames at 6 fps.
- **Lost:** rain in the door, the lamp's flame, a drip into a puddle, 8 frames at 10 fps.

## Audit
By script: no see-through cell, still plus patches equals every frame exactly. By eye: all six at 3x, bare and with the panel and crate, every loop played. What a stranger would call it: a barn with an orchard outside.

Found and fixed:
- The trees read as shells or hedges: fewer, further apart, with trunks and shade on the grass.
- The floor's shade ended in a straight upright line like a seam, now a curve.
- Fallen fruit lay where the crate stands, moved to the edges.
- The rain's streaks wobbled, now they fall in one direction.
- The door sat half under the panel sideways, moved right.

The wood crate's top half stands against the bright door by day. It reads clearly in the stand-in.

Not checked: inside the real game, since nothing is wired in.
