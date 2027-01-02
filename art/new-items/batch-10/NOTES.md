# Batch 10: Full English, Mood Ring, Grand Staircase, Good as Gold, Mendel's Garden, Growing Season

Art only. Made by `../tools/make.py 10` from `batch10.py` (strips), `icons10.py` and `scenes10.py` (gifs, sheet). Sizes, frames and feet are in `scenes.json`.

- **Full English:** `stage` (7 single frames: empty, egg, second egg, tomato, mushroom, toast, beans), `act1` to `act6` (12 each, one for each stage, starts and ends on it), `flame` (4, repeat, drawn on top, same size and foot).
- **Mood Ring:** `stage` (5 single frames: green, yellow, red, violet, grey), `change` (8, in grey: give it the new colour and draw it over the old stage, then show the new stage), `red` (10, ends on the red stage).
- **Grand Staircase:** `stage` (7 single frames, no lamps to all six steps lit), `act1` to `act6` (10 each, the ripple climbs to that step and its lamps come on), `top` (10, hold its last frame while the curtains stay open).
  - The spot for the fruit, its lowest cell, counted from the foot (right, up is minus):
  - Step 1: 1, -5
  - Step 2: 1, -10
  - Step 3: 0, -15
  - Step 4: 0, -19
  - Step 5: -1, -23
  - Step 6: -2, -27
  - The stairs are seen from the front and bend a little to the left, so the whole carpet shows and no step hides the next.
- **Good as Gold:** `veins16`, `veins30`, `veins42`, `veins56` (3 each, repeat, laid over the fruit's middle), `join16`, `join30`, `join42`, `join56` (6 each, same middle, ends on the veins), `dust`, `flake`, `shard1` to `shard3` (4 each).
  - The gold stays on the crack, above and below the face. The crack is the line `CRACK` in `batch10.py`, in parts of the radius: cut the two halves along it and gold, flash and break all match. Use the size nearest under the fruit's own, and 30 for the 34 wide fruit, whose eyes sit high.
- **Mendel's Garden:** `rest` (the box with 6 pots and the spectacles), `plant` (6 single frames: soil, sprout, plant, white, violet, half and half), `act` (14, a white and a violet plant side by side lean together and a pod opens).
  - Draw the plants first and the box on top. A plant's foot goes 14 cells over the box's foot, at -20, -14, -8, -2, 4, 10 from its middle. `act` stands in for two neighbours and its foot is the left one's.
- **Growing Season:** `stage` (5 single frames, no shoot and its 4 heights), `act1` to `act4` (14 each, from one height to the next), `drop` (3, the last is the splash).

In the gifs the merges, the glass and the gold fruit are stand-ins for the game's own.

Weakest: the Mendel's Garden icon at 15 pixels, and its plants stand close together in the scene.

Looked at: every part enlarged, one of each where several differ only by height or how full they are, stills of each gif, icons at 48 to 15 pixels beside their halves, real size on cream and dark. Not looked at: the running game, a phone.
