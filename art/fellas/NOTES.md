# More Fellas, batch 1: Weepy, Clove, Sir Slice

Drawings only, no game code. Asked for in `docs/fellas/DUET-PROMPT.md` (on the branch of v1.295). The other 11 wait until the user has seen these.

- `<name>.png`: every frame in one row, no gaps, one pixel for one drawn pixel, see-through.
- `<name>.gif`: 8 times, on `#241636`, in steps of an eighth of a second. It holds the standing frame and the trick longer, about as the game does.
- `sheet.png`: standing, getting ready and trick. Row 1 at 6 times, row 2 the same in grey, rows 3 and 4 with Sir Slice at half size, as he stands beside a common one in the game.
- `src/`: the drawings as letter grids. `python3 -B export.py` checks them and writes all of the above.

| File | Kind | Frame | Frames | Colours | Middle of the body |
|---|---|---|---|---|---|
| `weepy.png` | common | 36x21 | 5 | 12 | between columns 17 and 18 |
| `clove.png` | common | 36x24 | 5 | 12 | between columns 17 and 18 |
| `sir-slice.png` | rare, half cells | 80x54 | 13 | 21 | between columns 39 and 40 |

Columns count from 0. The frames are wider than the bodies because the trick needs the room. The bottom row is the dark line under the feet. Colours include the dark line and the eye white.

## Frames

**Weepy**, an onion: the skin is a hood, the pale onion looks out of it. 1 standing, a tear under each eye. 2 blink, squeezes the tears out. 3 looks left. 4 ready: ducks, the skin splits at the top, eyes shut tight. 5 the trick: the skin falls open like a peel, he howls, two fountains of tears.

**Clove**, a garlic vampire. 1 standing, wrapped in his cape. 2 blink. 3 looks left over the cape he pulls up to his eyes. 4 ready: throws the cape open and smells himself. 5 the trick: flat on his back, out cold.

**Sir Slice**, a watermelon knight: striped rind helmet, his face is where the slice was cut out, a cape of flesh with a rind hem, a leaf for a plume. 1 to 4 standing: breathes, leaf and cape move. 5 blink. 6 looks left. 7 ready: drops low, hand to the sword. 8 ready: the blade slides out. 9 the trick: sword out and up. 10 the salute, eyes shut. 11 the point catches the light. 12 sweeps the sword down and beams. 13 the sword goes back in.

## Different from the prompt

- Clove throws his cape open in frame 4 and lies fainted in 5: two frames have to tell three things.
- Clove's fangs are cream, because `#fffffe` is for eyes only.
- Sir Slice's figure is built from parts (helmet, face, cape, arms, sword) set again for each frame. The four standing frames share his face, boots and hands, and his head sinks 1 pixel as he breathes out.

## Checked

By script: frame sizes, colour counts, no half see-through pixels, the dark line closed all round, feet on the bottom row. By eye: every frame enlarged, then small on `#241636`, beside the older Fellas, and in grey. Also with a copy of the game's rule for gold and cursed: faces read in both. Not checked: Fusion and Fusion II, the glow, and anything in the game itself.
