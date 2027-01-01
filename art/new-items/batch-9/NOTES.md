# Batch 9: Muscle Memory, Raise the Bar, Night Shift, Extra Time, Cabinet of Curiosities, Campfire Stories

Art only. Made by `../tools/make.py 9` from `batch9.py` (strips), `icons9.py` and `scenes9.py` (gifs, sheet). Sizes, frames and feet are in `scenes.json`.

- **Muscle Memory:** `stage` (6 single frames, no plates to five a side: watermelon, orange, kiwi, lemon, strawberry), `act0` to `act5` (12 each, one for each stage, starts and ends on it).
- **Raise the Bar:** `stage` (5 single frames, the bar's heights), `up1` to `up4` (10 each, `up1` goes from the lowest notch to the second, and so on), `down1` to `down4` (8 each, from that height back to the lowest).
- **Night Shift:** `rest` (6, repeat), `act` (12, ends with both gone), `empty` (4, repeat, the lantern alone), `home` (6, both leap back on, ends on `rest`), `ringL`, `ringR`, `brushL`, `brushR` (6 each, repeat, running with a fruit), `ringfreeL`, `ringfreeR`, `brushfreeL`, `brushfreeR` (6 each, repeat, empty handed), `ringclimbL`, `ringclimbR`, `brushclimbL`, `brushclimbR` (6 each, repeat, up the left or right glass), `ringpeek`, `brushpeek` (1 each, over the rim).
  - The ringtail is 0.86 of the brushtail. The end of its tail is solid white and keeps one tight curl, after the Australian Museum's photo of an Eastern Ringtail Possum.
  - Order: `act`, they run with the fruit, run empty handed to the glass, `climb`, `peek`, run along the rim, `home`. For a climb the `foot` in scenes.json goes on the inner edge of the glass, at the middle of the body.
  - Carrying: draw the fruit first, its middle over the foot by its radius plus 23 cells for the ringtail or 27 for the brushtail, and 3 cells ahead. They hold it over the head, as the two possums in the game already do, so its face stays free.
- **Extra Time:** `rest` (1), `run` (8, repeat), `back` (6), `ring` (12), `lamps` (11, none to ten lit, drawn on top, same size and foot). Leave the lamps out while it rings.
- **Cabinet of Curiosities:** `rest` (1), `open1` to `open9` (6 each, left to right, top to bottom), `all` (12).
- **Campfire Stories:** `rest` (6, repeat), `leanL` and `leanR` (8 each), `act` (12).

In the gifs the merges, jumps and the pale ghost fruit are stand-ins for the game's own.

Weakest: the Muscle Memory icon at 15 pixels.

Looked at: every part enlarged, one of each where several differ only by height, side or drawer, some on dark, stills of each gif, icons at 48 to 15 pixels beside their halves. Legs and arms counted in every possum, glider and cat strip. Not looked at: the running game, a phone.
