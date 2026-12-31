# More Fellas: 15 drawings

Drawings only, no game code. Asked for in `docs/fellas/DUET-PROMPT.md`: 8 common and 6 rare, then the cherry in a Kraken outfit (the user, 1 Jan). Names are drafts.

- `<name>.png`: every frame in one row, no gaps, one pixel for one drawn pixel, see-through.
- `<name>.gif`: 8 times, on `#241636`, in steps of an eighth of a second. It holds some frames longer than others: the order and the holds are `HOLD` at the top of each drawing in `src/`.
- `all-moving.gif`: all 15 side by side, as big as they are beside each other in the game.
- `sheet.png`: standing and trick at 6 times, then all 15 standing with the rare ones at half size, as in the game. Below it the same in grey.
- `src/`: the drawings. `python3 -B export.py` checks them and writes all of the above.

| File | Kind | Frame | Frames | Colours | Standing, without the outer line |
|---|---|---|---|---|---|
| `weepy.png` | common | 36x21 | 5 | 12 | 16x18 |
| `clove.png` | common | 36x24 | 5 | 12 | 18x18 |
| `pip.png` | common | 26x28 | 5 | 12 | 20x18 |
| `crumbs.png` | common | 32x19 | 5 | 10 | 22x17 |
| `popper.png` | common | 24x26 | 5 | 12 | 20x17 |
| `toasty.png` | common | 32x25 | 5 | 12 | 23x16 |
| `steep.png` | common | 40x36 | 5 | 11 | 17x20 |
| `chilli-billy.png` | common | 42x26 | 5 | 12 | 19x21 |
| `sir-slice.png` | rare | 80x54 | 13 | 21 | 41x40 |
| `drago.png` | rare | 70x47 | 13 | 18 | 42x40 |
| `the-great-pumpkini.png` | rare | 56x56 | 13 | 20 | 40x37 |
| `disco-lemon.png` | rare | 60x47 | 13 | 19 | 35x39 |
| `pina-rocks.png` | rare | 64x49 | 13 | 20 | 36x40 |
| `juice-genie.png` | rare | 74x61 | 13 | 19 | 28x43 |
| `cherry-kraken.png` | rare | 64x50 | 13 | 20 | 42x41 |

The body's middle is always the middle of the frame, and the bottom row is the dark line under the feet. The frames are wider and taller than the bodies because the tricks need the room. Colours include the dark line and the eye white. Rare ones are drawn on half cells.

## Common, 5 frames: 1 standing, 2 blink, 3 looks to a side, 4 ready, 5 the trick

- **Weepy**, an onion. 4 ducks, the skin splits. 5 the skin falls open like a peel, two fountains of tears.
- **Clove**, a garlic vampire. 3 hides behind his cape. 4 throws it open and smells himself. 5 flat on his back.
- **Pip**, half an avocado. 4 squats, the stone swells out. 5 the stone is in the air over his open hands, the hollow is empty. Going back to frame 1 is the catch.
- **Crumbs**, a cookie with a bite out of him. 4 has broken off a piece, mouth open. 5 a second bite is gone, cheeks full, crumbs, looks away.
- **Popper**, a corn cob. 4 a kernel swells, he looks up. 5 it is popcorn, on his head like a hat.
- **Toasty**, a toaster. 4 pushes his lever down, the slices are gone. 5 both shoot out, one in each hand.
- **Steep**, a grumpy tea bag. 4 squats and winds the string up. 5 swings round on it, not amused.
- **Chilli Billy**, a chilli in a cowboy hat. 4 a huge breath, the hat lifts. 5 a puff of fire, and he fans his mouth.

## Rare, 13 frames: 1 to 4 standing, 5 blink, 6 looks to a side, 7 and 8 ready, 9 to 12 the trick, 13 settles back

- **Sir Slice**, a watermelon knight. 7 low, hand to the sword. 8 the blade slides out. 9 out and up. 10 the salute. 11 the point glints. 12 sweeps it down and beams. 13 the sword goes back in.
- **Drago**, a dragon fruit dragon, leaves for wings and crest. 7 goes low. 8 cheeks full. 9 rears up. 10 and 11 a jet of juice and black seeds. 12 the last few drop. 13 very pleased.
- **The Great Pumpkini**, a pumpkin magician. 7 a hand to the brim. 8 the hat comes up. 9 a wide sweep, and the pumpkin has no face. 10 turns the hat round, his lit face is in it. 11 it laughs and winks. 12 the hat goes back. 13 a wink, the hat crooked.
- **Disco Lemon**, a lemon in mirror tiles. 7 winds up. 8 starts to turn. 9 his back, a band of light over the tiles. 10 comes round. 11 stops dead. 12 a finger to the sky, every tile lit. 13 back into the beat.
- **Pina Rocks** (Piña Rocks), a pineapple rock star. 7 the arm goes back. 8 straight up. 9 off the ground. 10 the top of the jump, the hand hits the strings. 11 follows through. 12 lands wide, horns up. 13 settles. In 9 to 11 his feet are off the bottom row on purpose.
- **Juice Genie**, orange juice out of a bottle. 7 folds his arms. 8 sinks, the juice in the bottle rises. 9 shoots up. 10 enormous. 11 a finger up, a spark on it. 12 it jumps away. 13 back to his own size.
- **Cherry Kraken** (draft name Krakerry), a cherry in a Kraken outfit: the boss's purple, its gold eyes with flat pupils and heavy lids, its suckers. The cherry's own face, stalk and shoes show, a seam runs up the hood, and the outfit's eyes never blink. 7 a wicked idea. 8 a deep breath. 9 rears up, every arm out, and roars. 10 shakes them, the hood starts to go. 11 the hood drops over his eyes. 12 stands there, every arm limp. 13 one arm shoves it up, one eye peeps out.

## Different from the prompt

- Rare ones: each frame is laid down new from its own points and shapes (`src/brush.py`), nothing is slid or stretched from another frame. The small face, hand and shoe drawings are used again where the mood is the same, so 1 to 4 share a face. Sir Slice is the older way, parts set again.
- Clove throws the cape open in 4 and lies in 5. Teeth and gloves are cream, because `#fffffe` is for eyes only.
- Sizes a little past the ones asked for (table): Juice Genie is 43 high with his straw and only 28 wide, Cherry Kraken 41 high with the stalk. Steep and Chilli Billy are 20 and 21 high with the string and the hat, and arms or a lever take four of the common ones past 20 wide or close to it.
- Drago's seeds fly in white juice: black seeds alone vanish on the dark.

## Checked

By script: frame sizes, colour counts, no half see-through pixels, the dark line closed all round, feet on the bottom row (Pina Rocks' jump aside). By eye: every frame enlarged, then small on `#241636`, beside the older Fellas, and in grey. Standing and trick frames also with a copy of the game's own colour rule (gold, cursed, Fusion, Fusion II). Not checked: the glow, and anything in the game itself.
