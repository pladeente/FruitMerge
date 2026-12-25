# The Scalper, second version (drawn in Claude Code, 25 Dec)

Art only: nothing in the game uses it yet. The user said yes to the look, the hen and the feather on 25 Dec. The hen is their favourite part: give her room. Take `art/` out before this branch goes to main (Pages would publish it).

## Files
- `scalper.js`: all of it. `SCP` holds the colours, rows, frames, patches, loops, places and lines (its header says how), `scpGrid(id)` gives a frame, `SCP_ICON` is the Unfair Scalper icon (24x24, letters from `PXP24`).
- `poses-1.png`, `poses-2.png`: every portrait. `map-sheet.png`: the map sprite. `icon.png`: the icon at its sizes. `clip.gif`: a whole visit at phone size. `in-place-*.png`: with the speech box and stand-in shop text.
- `src/`: the scripts that draw it. `python3 export.py` writes `scalper.js`, `export.py` reads Duet's lines from `../duet/scalper.js` (`git show origin/claude/overripe-art-24-2wfkvg:art/scalper/scalper.js`). `node chk.js` checks the file against the drawing, cell by cell.

## A visit, loop by loop (12 ticks a second)
1. Met: `idle` with `gag` now and then (the hen climbs out of his collar and he pushes her back). `talk` while a line types, `laugh` on a Huehuehue.
2. `opencoat`, then `openidle` or `opentalk`.
3. The zoom: no frames of its own. Draw `open` at 3, 4, 5, then 6 px a cell, 2 ticks each, sliding his chin from where it stands to its place in the close-up (`SCP.W`, his chin in a portrait is 68,66), then swap to the close-up at 3 px. Its face is drawn at twice the portrait's size, so the swap does not jump.
4. The close-up: `close_s` (phone sideways) or `close_u` (upright), with 12 spare cells on every side for wider screens. Lay patches on top at `SCP.A`: `chosen0` to `3`, `sold0` to `3`, `talk`, `smirk`, and the hen. Upright his eyes show too: `eye_left` when the chosen place is on the left, `eye_right` on the right, `eye_blink`. `close_hen` runs always. `close_poke` is for a tap on the hen, with a line from `hen`.
5. Done: zoom back the same way, `shutcoat`, then `sale` or `nosale`, a parting line (`done` or `nothing`) and `bye` (he lifts his cap and the hen is under it, line `under`).
6. Nothing left to sell: `soldout`.
7. Map: `map_idle`, `map_psst`, `map_tip`, `map_go` (repeat while he walks off), `map_gone`. 18x17, feet at the bottom middle, no ground or shadow.

Reduced motion: hold `rest`, `open`, the bare close-up and `m_stand`.

## Lines
Duet's stay, except two sold out lines that named the suitcase, which is gone. New: `done` (the user's own first), `nothing`, `hen`, `under`.

## Audit
- By script: portraits have a closed outline everywhere, nothing touches the edge, no stray cells. The file gives back every cell of the drawing.
- By eye: every portrait one by one at 5 or 6 times size, the close-ups and their patches at 3 to 4, the map sprite at 12, the icon at 14 and at its real sizes. Phone size both ways for the resting pose, the open coat and the close-up.
- Found and fixed: raised paw running into the feather, cuffs missing then floating while the coat opens, ears cut at the top when he tilts, arm squashed and fingers stretched as the cap comes off, neck fur showing as loose teeth under the laugh, the hen a white lump when pushed down, her body cut flat above the waistcoat as she climbs out, the first map face (redrawn), the hen changing pockets between the open coat and the close-up (she is now on the left in both, the eggs on the right).
- Not checked: in the real game, on a real phone, and the zoom against the live layout.
