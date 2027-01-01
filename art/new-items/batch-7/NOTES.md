# Batch 7: Propagator, Combine Harvester, Party Balloons, Lucky Streak, Air Show, Sugar Glider

Art only. Made by `../tools/make.py 7` from `batch7.py` (strips), `icons7.py` and `scenes7.py` (gifs, sheet). Sizes, frames and feet are in `scenes.json`.

- **Propagator:** `stage` (5 single frames), `act1` to `act5` (14 each, act n starts and ends on stage n).
- **Combine Harvester:** `driveL`, `driveR` (6, repeat), `actL`, `actR` (12, the back flap opens and shuts), `bale` (8, one full roll) and `dust` (5). The bale is its own piece: draw it behind the machine from act frame 5 on and roll it out of the back.
- **Party Balloons:** `red`, `yel`, `blu` (4 each, repeat), `pop` (4, in grey: tint it to the balloon), `ribbon1` to `ribbon4` (4 tumbling each). Draw falling ribbons behind the fruit.
- **Lucky Streak:** `face` (6, one pip to six), `miss6` to `miss2` (8 each, miss n goes from n pips to one less), `win1` to `win6` (14 each, from n pips back to six).
- **Air Show:** `smokered`, `smokewhite`, `smokeblue` (8 each, all three start at the same foot, on top of the merged fruit), `plane` (6, its nose 60 degrees further round each frame, the first points right). Pick the frame by the way the plane flies. `PATH` in `batch7.py` is the line each trail follows.
- **Sugar Glider:** front `rest` (4), `blink` (3), `lookL`, `lookR`, `lick` (9), `peek` (1, head and hands over the rim). Side, left and right each drawn on its own: `crouch` (3), `leap` (1), `glide` (3, repeat), `land` (3), `lift` (4, picks the fruit up), `run` (6, repeat, upright with the fruit over its head), `dash` (4, repeat, on all fours, empty handed), `climb` (6, repeat, up the glass).
  - The trip (the user, 2 Jan): it glides down only, runs with the fruit over whatever lies in the way, then climbs the jar's side back to the rim.
  - In `run` draw the fruit first, its middle 26 cells plus its radius over the foot and 3 cells ahead. The hands then hold it from below and its face stays free. `L` and `R` say which way it goes.
  - `climbR` is for the right glass, `climbL` for the left. Their foot is the glass's inner edge, level with the hips.

In the gifs the sticky look, the gold line and the merges are stand-ins for the game's own.

The sugar glider was drawn from photos on the pages of the Australian Museum, Discover Wildlife, Animal Diversity Web and Wikipedia. Its glide was redrawn on 2 Jan (the user) from a photo in mid-air on A-Z Animals and a drawing of the spread skin in the MSD Veterinary Manual.

Weakest: the Combine Harvester icon at 15 pixels.

Looked at: every frame enlarged, stills of each gif, icons at 48 to 15 pixels beside the nearest icons of the game, the rim pieces beside `rim-pieces.png`. Not looked at: the running game, a phone.
