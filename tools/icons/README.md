# The icon workshop

Open it with **`/iconeditor`**. The page is "Overripe icon audit" (https://claude.ai/artifact/Rf6iror3dx7u5X7m7H3hLF, private to the user): every icon with its name and text, Good and Fault buttons, notes, and a pixel editor made for the user's Samsung Tab S6 Lite and pen. **What the user draws there wins over ours.** Rules for drawing: `docs/icon-style.md`. The list: `docs/icon-list.md`.

| Here | What it is |
|---|---|
| `page/` | The page itself: `index.html`, `icons.json` (every icon on it), `pal.json` |
| `saved/` | A copy of the user's own drawings (`edits.json`) and marks (`marks.json`), from the page's database |
| `save.js` | Page database to `saved/` |
| `pull.js` | The user's drawings into `icons24.js` |
| `add.py` | Drawn icons onto the page |
| `list.js` | The icon list with batches and old grids, as json |
| `draw/` | The drawing kit (`kit.py`), its runner (`run.py`), and the source of every batch drawn with it |
| `draw/anim.py` | The icons that move in the game (skip tickets): run it with `--write` after a change to one of them |
| `test.js`, `test-pen.js` | Drives the editor in a browser: copy, cut, paste, undo, zoom; pen and finger, with a missed lift |

Set `ICON_OUT` to a folder in the scratchpad: sheets and json go there, never in the repo.

## Read what the user did

- Collection `edits`: one document per icon, `{g, t}`. `g` is 576 letters of `PXP24` row by row, or `''` when the icon is back to our drawing.
- Collection `marks`: `{v: 'ok' | 'fault' | '', cells, note, rv}`. `rv` is the round it was marked in: a mark older than the icon's own `rv` in `icons.json` is for the drawing before.
- `db_list` for each with `limit: 1000`, `as_file: true`, then `node tools/icons/save.js <edits file> <marks file>` (`-` skips one).
- **Drawings into the game:** `node tools/icons/pull.js <edits file>` to look, again with `--write`. It names any gap in an outline: ask before closing one.

## Draw and send icons

1. `node tools/icons/list.js $ICON_OUT/list.json`, then `python3 tools/icons/draw/old.py 7` for a sheet of a batch's old icons.
2. Write a file in `draw/` (`b5.py` is a good example): `I('id')`, then its parts from back to front. In that folder, `python3 run.py b5 sheet.png` closes outlines, checks size, centre and stray cells, and draws the sheet. `run.py b5 sheet.png id,id 9` draws only those, larger. **Look at every sheet** and fix until nothing is wrong. `clear()` in `kit.py` flags a messy icon, `python3 shade.py $ICON_OUT/done.json` compares the shading with the 232 the user passed. 12 to 24 icons a round, then wait for the user.
3. `run.py` leaves `done.json` in `ICON_OUT`: copy it to a name, then `python3 tools/icons/add.py 5:t:<name>` (batch, set letter, json). Sets: `o` Orchard, `t` tools, `u` upgrades, `x` fusions, `e` bosses and curses, `r` crates and the rest, `c` charms, `b` bag, `f` first 12 (`SN` and `SP` in `index.html`).
4. Publish `page/icons.json` alone (`publish_files` with the slug and live version): the user's marks and drawings stay. An icon that changed shows as "Drawn again, please check" beside the one before, with the user's old note.

A change to the page: edit `page/index.html`, run `test.js` against a small static server on `page/`, publish it alone.

## If the page is lost

Publish the three files in `page/` as a new artifact (icon `Checklist`), with the page's database as `describe_capabilities` says (collections `edits` and `marks`, the owner writes). Then write each entry of `saved/edits.json` and `saved/marks.json` back as a document with the same id. Change the link here, in `.claude/commands/iconeditor.md` and in `CLAUDE.md`.
