# Helix: wiring notes for Claude Code (21 Dec 2026)

From Dee's notebook sketch (`helix-sketch.pdf`, his drawing and his rules). Art, jar scene, viewer and map only: nothing is wired into the game. Code locations are from main at v1.183.5.

## Who she is
Helice, the willow nymph who nursed Zeus on Mount Ida (willow bark gave the world its first painkiller). A willow behind the jar, bigger than the Kraken: a twisted trunk whose grain spirals round it, tall crown limbs on top (taller after Dee's notes of 21 Dec), and two great DNA double helices for branches, arching out over the side strips and down to the jar's shoulders. No face (Dee). A willow's roots run everywhere (Dee): surface roots spread from her foot along the rim and down the outside of the jar into the ground, more of them as she lives, and her drinking roots come into the jar two ways, over the rim (down the walls and nearer the middle) and up through the jar's floor to reach the bottom fruit (Dee), out of a little heap of soil. She is life and its stages (Dee): she starts the jar dead and grey, and comes alive as she drinks.
- **No dialogue (Dee, 21 Dec):** Helix says nothing. No speech lines or words over the jar (nothing like "so thirsty"): she shows everything through the art. The scene has no speech code.
- Coming alive (her life, `lf` 0 to 1): her bark warms from grey to brown, her DNA starts to turn, its base pairs light up from the crown outward, buds, willow leaves, long weeping fronds from her DNA arches and then from every crown limb, clumps of leaf round her limbs, catkins; at the end she looks powerful and full of life (Dee): moss over her foot, her trunk, her limbs and her roots, beard moss hanging from her arches, shelves of bracket fungi up her trunk and clusters of red and pale toadstools on her roots.
- The hillside round the jar (bg0) is cached twice, dead and living, and mixed cell by cell: the land greens out from her foot, the sky turns from grey dusk to dawn up from the horizon, the dry spring runs, fireflies come out. The jar's floor turns from dead leaves to moss and clover.
- Intro (3.2 s): the dead willow pushes up from behind the jar; her DNA branches unfurl; her roots slither over the rim and down the walls (a small shake).
- A root taking a fruit: it reaches to the fruit (down the wall, or up from the floor) and coils round it (tilted bands, as a cord round a ball). The fruit greys cell by cell as she drinks; green motes run up the root to her.
- A drained fruit counting as a merge for her: a bright pulse runs up that root; when it arrives her leaves puff.
- Turned to stone (the counter): stone creeps up from the fruit into the root's tip, it cracks off with a spray of grit, the jar shakes, she sheds leaves, and every root goes limp and pulls back. They grow back when the stun ends.
- Phase 2, New life: the fruit she holds ride up her roots shrinking into her trunk, then a burst of leaves and pollen, she flowers fully (life at least 0.88), her DNA turns faster, her fronds sway harder, and two more roots grow in.
- Starving (Dee's balance lever): while no root holds a fruit she wilts: her fronds turn a dry yellow-brown, leaves drop, and (from the engine) her life drains back toward dead.
- Beaten (4.8 s, `FXBD.helix`): autumn: her leaves turn orange and fall, her DNA unzips from the tips and stops turning, her roots wither and let go, then she shrivels, cell by cell (dithered), into a small dead tree about 42 cells tall standing on the same foot (Dee): a hunched grey trunk, crooked drooping twigs, two limp frayed DNA threads and dry dead strands. It stands a moment, then fades with the scene.

## The rule (Dee's sketch, with the defaults this art assumes)
**Scoring is not decided (Dee, 21 Dec): he will settle how her points score in Claude Code.** Everything below about how much she scores and how fast is a starting point the viewer uses, not a final rule. Settled so far: she has her own bar, and she uses more roots as your points climb.

- **Roots (Dee):** she uses more roots as the jar goes on and your points increase. She starts with 2 and gets one more for each fifth of your target you score, up to 6; phase 2 adds 2 more, up to 8. A root she has never goes away. The 8 slots, in the order she uses them: the two corners (over the rim and down the walls), two up through the floor out wide, two over the rim nearer the middle, two up through the floor near the middle (`FXS.B_helix.SL`).
- **Phase 1:** every 3rd drop, a free root takes the fruit nearest its waving tip (not one already held, not a stone, not one up by the line). A held fruit can't merge and stays where the root holds it while she drains it. Every 3 drops, each fruit she holds counts as a merge for her (scored at that fruit's merge value) and she sprouts.
- **The counter (Dee):** turn a fruit she holds to stone (a stone tool or charm) and she is stunned and lets go of every fruit she holds. Default stun: 3 drops.
- **Phase 2, New life (Dee):** the willow sprouts, taking every fruit she holds (they leave the jar) and scoring them all to herself at once. Then she has two more roots, a root takes a fruit every 2nd drop, and the drain counts every 2 drops.
- **Who she scores for: her own bar (Dee, 21 Dec).** Her bar sits under yours; her life is how full it is, and if her bar fills before yours she wins the jar, as with the Grandmaster and The Negative. How her points score is still open (see the list below).
- **Balance lever (Dee):** if she is too strong, her score drains while no root holds a fruit and the tree starts to die. The viewer's Starving mode shows it at 3% of her bar a second.
- **Open, not final (Dee settles these in Claude Code):**
  - how her points score at all (a held fruit counting as a merge for her at its merge value is only the viewer's stand-in);
  - the drain rate: the X in "every X drops counts as a merge" (3 in the viewer, 2 in phase 2);
  - the grab rate: how often a root takes a fruit (every 3rd drop, 2nd in phase 2), and how a root picks its fruit (nearest its tip; the biggest fruit was harsher);
  - the root growth rate: a new root for each fifth of your target, up to 6, then 8 in phase 2;
  - the stun: 3 drops;
  - the starving lever: on or off, and how fast it drains (3% of her bar a second in the viewer);
  - her target: 3000 is a guess. With up to 8 roots draining she scores much faster than with 2 to 4 (the viewer holds her just short of winning so every mode plays out).

## Zoom
A wider big-boss zoom than the Kraken's (1.1), because she is taller: `BSKYB.helix=1.5`, so her whole crown shows under the HUD. Her DNA branches run down the zoomed-out side strips. 1.3 cut her crown under the HUD; 1.7 made the jar smaller than needed.

## Files
- `helix.js`: the cell rasteriser. Exposes `HLX` (grid, tree, dead (the beaten tree), root, coil, outline, paint (with an optional keep mask, for the dissolve), ramps, the DNA path). It draws nothing by itself.
- `helix-scene.js`: adds `ARENA.B_helix`, `FXBD.helix=4.8` and `FXS.B_helix` (tick, ev, bg0, back, front).
- `helix-viewer.html`: stand-alone preview, same frame as the Kraken viewer (412 x 687, the zoom eases in), with a small physics sim that runs the rule above. Not part of the game.
- `../maps/helix-map.js`: her map (see MAPS-NOTES.md).

## index.html (and fxlab.html)
After `<script src="fx.js"></script>` add:
```
<script src="art/bosses/helix.js"></script>
<script src="art/bosses/helix-scene.js"></script>
```
Add both to the sw.js cache list and bump CACHE.

## core.js
Add `helix:1.5` to `BSKYB`.

## engine.js
1. Zoom: in `zTgt`, add `B.helix?BSKYB.helix:` before `BSKY`, and `||B.helix` to the `zK=` hold, as for the Kraken.
2. Roots: keep `hr=[id or null, ...]` (8 slots) and `nr`, the roots she has: 2, plus one for each fifth of your target you have scored (up to 6), plus 2 in phase 2 (up to 8); never fewer than before. On every 3rd drop (2nd in phase 2), unless stunned, a free root takes the free, settled fruit nearest its tip. Tips: slot k from `FXS.B_helix.SL[k]` (cells from the jar's top centre, Q px a cell at the boss grid): a top root's tip is at x `±(e-4)`, y `T`; a floor root's at x `±e`, y `floor-T`, where floor is the jar's floor in cells below the rim. Odd slots are on the right. Mark the fruit held (`hd=k`): no merges (add it next to the stone check in the merge test) and pinned in place. Call `fx.ev('hgrab',{k})`.
3. (Scoring is open, see above. The viewer's stand-in:) every 3rd drop (2nd in phase 2), for each held fruit, add its merge value to her score and call `fx.ev('hpulse',{k})`.
4. Stone: when a held fruit becomes stone (`sp==='stone'`), call `fx.ev('hstone',{k})` first, then free every held fruit and set a stun of 3 drops (no grabs, no drains).
5. Phase 2 (when `ph` turns 2): call `fx.ev('hnew',{f:[[x,y,r,k],...]})` with every held fruit, remove those fruit, add their merge values to her score at once, and raise `nr` by 2 (the next two slots grow in).
6. Beaten: free every held fruit.
7. Live state, next to `B_kraken` in fxLv:
```
B_helix:{p:!!B.helix,ph,done:!!done,on:jd>0,hx,hy,hr,lf:<her score / her target, 0..1>,ro:[<[x,y,r] of root k's fruit, or null>,...],st:<1 while stunned>,sv:<1 while starving, if the lever is on>,nr:<her roots, 2 to 8>,...hd},
```
8. bossR countdown badge: "Root in N", "Drink in N" while she holds a fruit, "Stunned N".
9. Her own bar (Dee): drawn under yours like the Grandmaster's; if it fills first, she wins the jar.

## rogue.js (BOSS table)
```
helix:{n:'Helix',d:'Every 3rd drop a root takes a fruit: it can\'t merge while she drinks it. Turn it to stone to stun her.',d2:'New life: she takes every fruit she holds and grows two more roots.',min:..., q:...}
```
Copy `min` and `q` from the Kraken or the Orchard Queen and tune them with the run bot.

## Checked
- Every animation rendered headless at 412 x 687 and checked on contact sheets at 1x to 10x: rise, waiting, a root taking and draining a fruit (from the wall and from the floor), coming alive over a jar with the root count growing, stone, New life, starving, beaten into the dead tree. The tree at life 0, 0.35, 0.5, 0.6, 0.75, 0.8 and 1, and the dead tree, checked at 6x to 10x.
- Nothing is rotated or squashed: the tree and roots are stamped cell by cell on a 12 fps clock (the DNA turns and the fronds sway on that clock), so no outline crawls between frames. Motes, pollen and leaves move on whole cells. Floor roots are cut at the jar's floor.
- Frame time (plain Node, not the vm harness): one stamp of the tree, outline and paint included, about 3 ms dead and 4.6 ms in full life (the crown leaf, crown fronds, moss and mushrooms cost about 1.5 ms), the roots under 1 ms, 12 times a second: about 1.2 ms a frame on average and about 5.5 ms on the frames that stamp. Drawing the layers about 1 ms a frame. The dead tree is stamped once. The hillside is built once (two pixel buffers) and remixed only when her life moves a 32nd.

## Not checked
- The real game: the zoom, where the roots cross the rim, and the side strips on a real boss jar.
- The engine wiring above is a plan, not tested. The numbers are starting points for the run bot.
- The real font (the viewer falls back if font.css is missing).
