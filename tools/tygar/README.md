# Tygar's pictures

`PAD` in `scene.py`: how many cells the street and the wall go on past the drawing, for taller and wider screens (`W.pad`). The old bill is its own picture (`bill`, `W.bill`), for on a taller screen it goes down with his speech box. `W.face`: the point of his face the zoom closes in on.

`python3 export.py out.js` (about 40 s, needs numpy and Pillow) draws everything and writes what `tygar-art.js` holds. `python3 audit.py out.js` lists loose cells and open outlines, `python3 close.py` the close-up alone (`cs.png`, `cu.png`).

- `tygar.py` his body and faces, `poses.py` every loop, `scene.py` the street and the wall, `mapspr.py` the map figure, `close.py` the close-up and the collection, `kit.py` the drawing kit, `pack.py` the file format.
- Changed here from the Duet branch (`claude/tygar-loan-shark-art-fnlmzm`, `art/tygar/NOTES.md`): the close-up has six windows (`PL` in `close.py`), the loan and five items, where it had three, and the IOU slip is a picture of its own (`iou`), hung over the window you took from.
