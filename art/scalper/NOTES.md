# The Scalper, second version

Art only, drawn in Claude Code (25 Dec 2026). Nothing in the game loads this. **Never let `art/` reach main.** Brief: `docs/shop-bag-plan.md` part 4. Duet's first version is on `claude/overripe-art-24-2wfkvg`; its speech boxes, name plate and lines stay.

**State:** the first three pieces are drawn and wait on the user's yes: the resting pose, the open jacket, the close-up (sideways and upright). Not drawn: the steps between shut and open, the zoom, blink, talking, laugh, sale, no sale, sold out, goodbye, the map sprite, the Unfair Scalper icon.

| File | What it is |
|---|---|
| `rest.png`, `open.png` | 136x114 cells, one pixel a cell, 3 CSS px in the game. He stands on the bottom edge of the screen |
| `close-sideways.png` | 270x144: the 246x120 screen and 12 spare cells on every side for longer screens |
| `close-upright.png` | 161x306: the 137x282 screen and 12 spare on every side |
| `in-place-sideways.png`, `in-place-upright.png` | how it sits at the user's phone size, with new icons. The text box, Buy and Done are stand-ins |
| `src/` | the drawing code. `python3 out.py` writes the pictures as `m_*.png`, `audit.py` checks them. `out.py` needs `ic.json` (`ic.js`, from `icons24.js` on the art branch); `mock.js` also needs Duet's `scalper.js` (`box.js`) and `font.css` |

**Places** in the close-up, 28x28, an icon of 24 sits 2 in (screen cells, without the 12 spare). Sideways: x 20, 58, 160, 198, y 38. Upright: x 16 and 92, y 113 and 163. The price tag starts 32 below each place, the number goes 12 in from its left. A chosen place has a gold frame: in the two close-up pictures one place is drawn chosen.

**Who he is:** turned three quarters and looking back at you, a flat cap pulled low with a patch on it, a bite out of his ear, a gold tooth, a chicken feather in the corner of his grin. In the jacket: a watch, pearls, keys, ticket stubs, two eggs and a live hen.

**Audit.** By script: outline closed on every edge of both poses, nothing touches the edge of the picture, no holes in the close-ups. By eye at 5x and at phone size both ways. Found and fixed: the pocket hand read as a stump, the paws were too dark, the eyes had no clear pupil, the open grin was a row of black spikes, one paw was cut off by the edge, slivers of coat beside the waistcoat, chest fur over the collar and a paw over the feather upright, a nose highlight that wrapped to the bottom of the picture, the hen's eye, the broken key ring.
