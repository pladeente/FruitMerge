# Batch 11: Happy Hour, Auction House, Fruit Platter, Topsy Turvy, From the Ashes, Red Giant

Art only. Made by `../tools/make.py 11` from `batch11.py` (strips), `icons11.py` and `scenes11.py` (gifs, sheet). Sizes, frames and feet are in `scenes.json`.

- **Happy Hour:** `stage` (3 single frames: empty, one pineapple, two, sign off), `hour3`, `hour2`, `hour1` (8 each, repeat, sign lit, the number is how many two-for-one drops are left). After the last drop show `stage` 0.
- **Auction House:** `rest` (1), `act` (12, two bangs), `sold` (12). Act and sold start and end on `rest`. The paddle's blank face is 9 by 7, its middle 13 cells right of the foot and 13 up at rest. In `sold` it is higher by 0, 0, 6, 13, 15, 14, 14, 14, 14, 10, 4, 0 cells, frame by frame, so the number has to move with it.
- **Fruit Platter:** `rest` (the empty stand), `fill` (4 single frames on top, same size and foot: berries, citrus, apple, peach), `act1` to `act4` (8 each, that place fills, ends on its `fill` frame), `turn` (12, the whole stand with all four, ends full).
- **Topsy Turvy:** `rest` (4, repeat, slow: 3 steps a frame in the gif), `act` (14, starts and ends on `rest` 0).
- **From the Ashes:** a stone phoenix on a block. `rest2` (4, repeat, glows all over), `rest1` (4, repeat, only its heart glows), `rest0` (1, cold stone), `dim2` and `dim1` (12 each, it flares, then cools to the next rest).
  - The living bird: `flyR` (8, repeat, flies left to right, for the first use) and `flyL` (8, repeat, right to left, for the second). Its foot in scenes.json is the middle of its body. In the gif it moves 11 cells a frame, starts 50 cells outside the screen two frames into `dim`, and flies just over the line.
  - The fire falls where it has passed: cut `wave` (8, repeat, 130 wide, 20 tall) into strips 5 cells wide and start each as the bird goes over it, 7.5 cells down a frame.
  - `flakes` (4, repeat, a burnt fruit on its way down), `ash` (4, repeat, the low pile where it lands: lay it on top of the fruit under it, middle on middle, so no face is covered).
  - The net of the first version is gone: the statue stands alone.
- **Red Giant:** `size1` to `size5` (4 each, repeat), `burst` (16, starts on `size5`), `after` (4, repeat), `ember` (7, ends on `size1`).

In the gifs the merges, falls and the pile are stand-ins for the game's own.

Weakest: the Fruit Platter icon at 15 pixels. From the Ashes was redrawn on 2 Jan to the user's design (statue and flying phoenix), its icon is unchanged.

Looked at: every part enlarged, one of each where several differ only by what is in the glass, stills of each gif, icons at 48 to 15 pixels beside their halves, real size on cream and dark. The flying phoenix has two wings and three tail streamers in all 16 frames, no feet show. The statue has two wings and one tail. Not looked at: the running game, a phone.
