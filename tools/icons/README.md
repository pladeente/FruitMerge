# The user's own icon drawings

The private page "Overripe icon audit" (https://claude.ai/artifact/Rf6iror3dx7u5X7m7H3hLF) has a pixel editor (25 Dec, "Edit this yourself" on each icon), made for the user's Samsung Tab S6 Lite and pen. What the user draws there wins over ours.

- Collection `edits`: one document per icon, `{g, t}`. `g` is 576 letters of `PXP24` row by row, or `''` when the icon is back to our drawing.
- Collection `marks`: `{v: 'ok' | 'fault' | '', cells, note, rv}`. `rv` is the round it was marked in: a mark older than the icon's own `rv` in `icons.json` is for the drawing before.
- **To put drawings in the game:** `db_list` with `collection: 'edits'`, `limit: 1000`, `as_file: true`, then `node tools/icons/pull.js <that file>` to look and again with `--write`. It names any gap in an outline: ask before closing one.
- **To send redrawn icons back to the page:** in its `icons.json`, set `g` to the new grid, `b` to the one before and `rv` one higher. The icon shows as "Drawn again, please check" beside the old one, and the user's old note is kept. Publish `icons.json` alone: the user's marks and drawings stay.
- **To add a new kind:** add its icons to `icons.json` (`id`, `s` the set, `n` number, `name`, `r` rarity, `d` text, `g` grid, `o` the old 12x12 grid as 144 letters), the set to `SN` and the first menu in `index.html`.
