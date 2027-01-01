# Batch 6: Museum Piece, Rope Bridge, Instant Replay, Fossil, Off Balance, All You Can Eat

Art only. Made by `../tools/make.py 6` from `batch6.py` (strips), `icons6.py` and `scenes6.py` (gifs, sheet). Sizes, frames and feet are in `scenes.json`.

- **Museum Piece:** `rest` (4, the rope sways), `act` (12), and `plaque` for an anchored fruit: put it on the fruit's lower edge, under the mouth.
- **Rope Bridge:** `post`, `seg` (one piece, 8 wide, repeats), `hang1` to `hang3` (60 long, three depths, 4 each), `act` (8, at the middle depth), `snap` (8, hold the last frame). The bridge's foot is its middle, level with both ends. The posts stand 31 cells left and right of it, drawn on top.
- **Instant Replay:** `rest` and `act` (14) have a dark screen. Draw the game's picture of the jar at 18 by 13, its upper left cell 12 left of the foot and 22 above it. `line` (7, repeats) and `tear` (14, frame for frame with `act`) have the same size and foot and go on top of that picture.
- **Fossil:** `crack16`, `crack30`, `crack42`, `crack56` (2 stages each, they stay off the face), `chip1` to `chip3` and `leaf` (4 tumbling each), `shine` (8). The shine is 42 across, so play its first three frames before the gold fruit appears: behind a big fruit only its points show.
- **Off Balance:** `rest`, `left` and `right` (4 each), `pebbles` (5), `level` for the rim (7, the bubble from left to right). The boulder is 26 tall and the game shows about 3 cells under the jar, so the jar has to lift or the view has to zoom out.
- **All You Can Eat:** `stage` (7, single frames), `act1` to `act6` (8 each, act n ends on stage n), `done` (6, hold the last).

In the gifs the stone and gold looks, the merges and the leaning jar are stand-ins for the game's own.

Weakest: Rope Bridge and Off Balance icons at 15 pixels.

Looked at: every frame enlarged, stills of each gif, icons at 48 to 15 pixels beside the nearest icons of the game, the rim pieces beside `rim-pieces.png`. Not looked at: the running game, a phone.
