# Batch 12: Plus One, Primordial Soup, Suspension Bridge, Garden Party, Food Chain, House of Mirrors

Art only. Made by `../tools/make.py 12` from `batch12.py` (strips), `icons12.py` and `scenes12.py` (gifs, sheet). Sizes, frames and feet are in `scenes.json`. Parts of one item that lie on top of each other have the same size and foot.

- **Plus One:** `rest` (4, repeat), `act` (12, the glasses touch, ends on `rest` 0), `plates` (5 single frames, 1 to 5 plates, laid on top of either).
- **Primordial Soup:** `rest` (6, repeat) and `act` (14, ends on `rest` 0) are the pot and the flames. `restl`, `restr`, `actl`, `actr` are the left and right half of the soup in grey, same frames: tint each in one colour of the pair and lay them on the pot. Then, in `act` only, one of `tail`, `wing`, `horn`, `leaf` (14, the piece in the bubble, in its own colours) on top.
- **Suspension Bridge:** `rest` (4, repeat, slow), `act` (16, ends on `rest` 0).
- **Garden Party:** `rest` (4, repeat), `act` (16, the curtain opens and closes, ends on `rest` 0). `edge` (16 by 8, repeats sideways) is the cloth along the floor: draw it behind the fruit, so no face is covered.
- **Food Chain:** `bowls` (6 single frames, 0 to 5 full), `act1` to `act5` (14 each: act n starts on `bowls` n-1 and ends on `bowls` n).
- **House of Mirrors:** `rest` (4, repeat) and `act` (14, ends on `rest` 0) have open glass. `glass` (1) goes behind them: first `glass`, then the bent fruit cut to its shape, then the frames. The three middles are at 21.5 left, 0, and 22 right of the foot, 20, 16 and 20 up. The bending in the gif is a stand-in.

In the gifs the merges, falls and the pile are stand-ins for the game's own.

Weakest: the Suspension Bridge and House of Mirrors icons at 15 pixels, the small shapes in the soup's bubble at real size.

Looked at: every part enlarged (of Food Chain's five acts: 3, 4 and 5), the soup tinted in four pairs, stills of each gif, icons at 72 to 15 pixels beside their halves, real size on cream and dark. No creatures in this batch. Not looked at: the running game, a phone.
