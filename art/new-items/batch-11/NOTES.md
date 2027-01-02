# Batch 11: Happy Hour, Auction House, Fruit Platter, Topsy Turvy, From the Ashes, Red Giant

Art only. Made by `../tools/make.py 11` from `batch11.py` (strips), `icons11.py` and `scenes11.py` (gifs, sheet). Sizes, frames and feet are in `scenes.json`.

- **Happy Hour:** `stage` (3 single frames: empty, one pineapple, two, sign off), `hour3`, `hour2`, `hour1` (8 each, repeat, sign lit, the number is how many two-for-one drops are left). After the last drop show `stage` 0.
- **Auction House:** `rest` (1), `act` (12, two bangs), `sold` (12). Act and sold start and end on `rest`. The paddle's blank face is 9 by 7, its middle 13 cells right of the foot and 13 up at rest. In `sold` it is higher by 0, 0, 6, 13, 15, 14, 14, 14, 14, 10, 4, 0 cells, frame by frame, so the number has to move with it.
- **Fruit Platter:** `rest` (the empty stand), `fill` (4 single frames on top, same size and foot: berries, citrus, apple, peach), `act1` to `act4` (8 each, that place fills, ends on its `fill` frame), `turn` (12, the whole stand with all four, ends full).
- **Topsy Turvy:** `rest` (4, repeat, slow: 3 steps a frame in the gif), `act` (14, starts and ends on `rest` 0).
- **From the Ashes:** `rest2`, `rest1`, `rest0` (4 each, repeat, the number is how many long feathers are left), `act2`, `act1` (14 each, one feather turns to ash, ends on the next rest), `wave` (8, repeat, 130 wide, the bright lower edge leads and the game moves it down), `ash` (4, repeat).
- **Red Giant:** `size1` to `size5` (4 each, repeat), `burst` (16, starts on `size5`), `after` (4, repeat), `ember` (7, ends on `size1`).

In the gifs the merges, falls and the pile are stand-ins for the game's own.

Weakest: the Fruit Platter icon at 15 pixels, and the heap of ash, which looks a little like a stove when it is big.

Looked at: every part enlarged, one of each where several differ only by what is in the glass or which feather is gone, stills of each gif, icons at 48 to 15 pixels beside their halves, real size on cream and dark. The phoenix has two wings, two feet and its two, one or no long feathers in every strip. Not looked at: the running game, a phone.
