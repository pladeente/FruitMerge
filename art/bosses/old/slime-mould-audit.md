# Slime Mould art: notes for Claude Code (18 Dec 2026)

Files
- slime-mould.js: the sprite code. Not wired into the game. Exports SMM = {pal, stump, blob, tendril, crust, FRAMES}.
- slime-mould-sheet.png: every frame at 4x, for review.
- slime-mould-mockup.png: the boss composited onto an old repo screenshot (g_boss.png) at phone size. The HUD around it is from that old screenshot.

How it draws
- Every function returns a cell map: Map of "i,j" (j down) to a palette letter, ready for fxBlobI at the boss grid fxBP(g).
- Colours are PXP/FXP letters plus two extras in SMM.pal: Q (darkest bark) and S (deep slime shadow). Merge SMM.pal into the palette before drawing.
- stump(o): th view angle, w walk phase 0..1, br breathe 0..1, blink, mo mouth 0..1, arms hang|walk|steal|roar|shock, look -1..1, stage 0..3 (mould at 0/25/50/75% of target), p2, dry 0..1, lean, sink (cells it sinks behind the rim), f frame 0..3, brow angry|worried.
- blob(R,f,o): the creeping blob, radius in cells (12% to 22% of jar width in the spec), f pulse frame, o.dry for the beaten crust.
- tendril(x0,y0,x1,y1,f,u): slime thread in cells, y up. u 0..1 puts a travelling glob of stolen score on it. Use one from blob to stump and one from stump to the score bar's fill end.
- crust(lv,f): mould on the score bar's fill end, lv 0..3 grows with the stolen total.

Animations (FRAMES)
- walk0-3 (3/4 view), turn0-1, idle0-3, blink, lookL, lookR
- grow1-3: one per mould stage
- steal0-3: plays when the blob takes half a merge
- p2a, p2b, p2idle: phase 2 roar and idle (orange eyes, pulsing veins)
- beat0-3: shocked, the mould dries to tan, the stump sinks behind the rim
- blobS0-3, blobL0-3: pulse at small and large size, blobDry
- crust0-3, tendril

Audit at 10x (done on the rendered sheet)
- Outline closed on every frame. Internal outline where the near arm crosses the trunk, the top face, the face and the legs.
- Light from the upper left: bark plates lit on the left, dark on the right, one-cell grooves, the rim lip highlighted.
- Veins and beads keep off the face so the eyes and grin read at every stage.
- Walk is a 3/4 view so both eyes show. Legs stride, the near arm swings in front, the far arm and back leg are a shade darker.
- Beaten frames dry the slime only. The bark stays bark.
- At phone size (4px cells) the stump is about 38 x 41 cells, close to the Twins.
