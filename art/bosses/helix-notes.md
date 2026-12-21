# Helix: wiring notes for Claude Code (21 Dec 2026)

From Dee's notebook sketch (`helix-sketch.pdf`, his drawing and his rules). Art, jar scene, viewer and map only: nothing is wired into the game. Code locations are from main at v1.183.5.

## Who she is
Helice, the willow nymph who nursed Zeus on Mount Ida (willow bark gave the world its first painkiller). A willow behind the jar, as big as the Kraken: a twisted trunk whose grain spirals round it, a sleeping face in the bark, bare broken twigs on top, and two great DNA double helices for branches, arching out over the side strips and down to the jar's shoulders, their tips curled on the glass. Her roots come out from her foot, arch over the rim's corners and hang down the inside walls, waving, waiting for fruit. She is life and its stages (Dee): she starts the jar dead and grey with her eyes shut, and wakes and sprouts as she drinks.
- Calm, gentle and hungry: a nurse who feeds on you. "...so thirsty...", "hush now...", "mine.", "there, there.", "NEW LIFE.", "...sleep now."
- Coming alive (her life, `lf` 0 to 1): her bark warms from grey to brown, her DNA starts to turn (still while dead), its base pairs light up in colour from the crown outward, buds, then narrow willow leaves, then long weeping fronds, then yellow catkins. Her eyes go from shut, to drowsy, to open and glowing sap green.
- The hillside round the jar (bg0) is cached twice, dead and living, and mixed cell by cell: the land greens out from her foot, the sky turns from grey dusk to dawn up from the horizon, the dry spring runs, fireflies come out. The jar's floor turns from dead leaves to moss and clover.
- Intro (3.2 s): the dead willow pushes up from behind the jar, eyes shut; her DNA branches unfurl; her roots slither over the rim and down the walls (a small shake); her eyes crack open: "...so thirsty...".
- A root taking a fruit: it reaches down the wall to the fruit and coils round it (tilted bands, as a cord round a ball). The fruit greys cell by cell as she drinks; green motes run up the root to her. She looks hungry as it reaches and content as she drinks.
- A drained fruit counting as a merge for her: a bright pulse runs up that root; when it arrives her leaves puff and she smiles.
- Turned to stone (the counter): stone creeps up from the fruit into the root's tip, it cracks off with a spray of grit, she screams "AAH! STONE!", squeezes her eyes shut (> <), sheds leaves, and every root goes limp and pulls back up to the rim. They grow back when the stun ends.
- Phase 2, New life: "come home...", the fruit she holds ride up her roots shrinking into her trunk, then "NEW LIFE.": a burst of leaves and pollen, she flowers fully (life at least 0.88), her eyes go wide, her DNA turns faster, her fronds sway harder, and two more roots grow in nearer the middle.
- Starving (Dee's balance lever): while no root holds a fruit she wilts: her fronds turn a dry yellow-brown, leaves drop, she frowns, and (from the engine) her life drains back toward dead.
- Beaten (3.6 s, `FXBD.helix`): "...sleep now." Autumn: her leaves turn orange and fall, her DNA unzips from the tips and stops turning, her roots wither and slide back, she closes her eyes and smiles, and sinks behind the jar. One willow seed on its tuft of fluff drifts down into the jar, lands on a fruit and sprouts two leaves.

## The rule (Dee's sketch, with the defaults this art assumes)
- **Phase 1:** she has 2 roots. Every 3rd drop, a free root takes the fruit nearest its waving tip (not one already held, not a stone, not one up by the line). A held fruit can't merge and stays where the root holds it while she drains it. Every 3 drops, each fruit she holds counts as a merge for her (scored at that fruit's merge value) and she sprouts.
- **The counter (Dee):** turn a fruit she holds to stone (a stone tool or charm) and she is stunned and lets go of every fruit she holds. Default stun: 3 drops.
- **Phase 2, New life (Dee):** the willow sprouts, taking every fruit she holds (they leave the jar) and scoring them all to herself at once. Then 4 roots, a root takes a fruit every 2nd drop, and the drain counts every 2 drops.
- **Who she scores for: Dee wrote "PvE maybe?".** The viewer shows the PvE reading: she has her own bar (Helix 0 / 3000), her life is how full it is, and if her bar fills before yours she wins the jar, as with the Grandmaster and The Negative. The other reading is that what she scores comes off your score (Leech style). The scene works either way: the engine only passes `lf`.
- **Balance lever (Dee):** if she is too strong, her score drains while no root holds a fruit and the tree starts to die. The viewer's Starving mode shows it at 3% of her bar a second.
- **Open for Dee:** the X in "every X drops counts as a merge" (3 here, 2 in phase 2), how often a root grabs (every 3rd drop, 2nd in phase 2), how a root picks its fruit (nearest its tip here; the biggest fruit was harsher), the stun length, her bar or the drain, and whether the starving lever is on.

## Zoom
The Kraken's big-boss zoom: `BSKYB.helix=1.1` (the jar at about 73% scale). Her DNA branches run down the zoomed-out side strips.

## Files
- `helix.js`: the cell rasteriser. Exposes `HLX` (grid, tree, root, coil, outline, paint, ramps, the DNA path). It draws nothing by itself.
- `helix-scene.js`: adds `ARENA.B_helix`, `FXBD.helix=3.6` and `FXS.B_helix` (tick, ev, bg0, back, front, top).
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
Add `helix:1.1` to `BSKYB`.

## engine.js
1. Zoom: in `zTgt`, add `B.helix?BSKYB.helix:` before `BSKY`, and `||B.helix` to the `zK=` hold, as for the Kraken.
2. Roots: keep `hr=[id or null, ...]` (2 roots, 4 in phase 2). On every 3rd drop (2nd in phase 2), unless stunned, a free root takes the free, settled fruit nearest its tip (tip positions in `FXS.B_helix.rootIdle`, the last point: cells from the jar's top centre, 4 px a cell at the boss grid). Mark the fruit held (`hd=k`): no merges (add it next to the stone check in the merge test) and pinned in place. Call `fx.ev('hgrab',{k})`.
3. Every 3rd drop (2nd in phase 2), for each held fruit, add its merge value to her score and call `fx.ev('hpulse',{k})`.
4. Stone: when a held fruit becomes stone (`sp==='stone'`), call `fx.ev('hstone',{k})` first, then free every held fruit and set a stun of 3 drops (no grabs, no drains).
5. Phase 2 (when `ph` turns 2): call `fx.ev('hnew',{f:[[x,y,r,k],...]})` with every held fruit, remove those fruit, add their merge values to her score at once, and give her 4 roots.
6. Beaten: free every held fruit.
7. Live state, next to `B_kraken` in fxLv:
```
B_helix:{p:!!B.helix,ph,done:!!done,on:jd>0,hx,hy,hr,lf:<her score / her target, 0..1>,ro:[<[x,y,r] of root k's fruit, or null>,...],st:<1 while stunned>,sv:<1 while starving, if the lever is on>,nr:<2 or 4>,...hd},
```
8. bossR countdown badge: "Root in N", "Drink in N" while she holds a fruit, "Stunned N".
9. Her bar (PvE): drawn under yours like the Grandmaster's; if it fills first, she wins the jar.

## rogue.js (BOSS table)
```
helix:{n:'Helix',d:'Every 3rd drop a root takes a fruit: it can\'t merge while she drinks it. Turn it to stone to stun her.',d2:'New life: she takes every fruit she holds and grows two more roots.',min:..., q:...}
```
Copy `min` and `q` from the Kraken or the Orchard Queen and tune them with the run bot.

## Checked
- Every animation rendered headless at 412 x 687 and checked on contact sheets at 1x to 8x: rise, waiting, a root taking and draining a fruit, coming alive over a jar, stone, New life, starving, beaten. The face checked state by state at 8x (asleep, drowsy, open, looking each way, hungry, content, starving, stunned, New life, in flower, beaten).
- Nothing is rotated or squashed: the tree and roots are stamped cell by cell on a 12 fps clock (the DNA turns and the fronds sway on that clock), so no outline crawls between frames. Motes, pollen and leaves move on whole cells.
- Frame time (plain Node, not the vm harness): one stamp of the tree about 3.4 ms, its outline 1.6 ms, the roots under 1 ms, 12 times a second (about 1.2 ms a frame on average, about 6 ms on the frames that stamp); drawing the layers about 1 ms a frame. The Kraken is about 5.5 ms every frame. The hillside is built once (two pixel buffers) and remixed only when her life moves a 32nd.

## Not checked
- The real game: the zoom, where the roots cross the rim, and the side strips on a real boss jar.
- The engine wiring above is a plan, not tested. The numbers are starting points for the run bot.
- The real font (the viewer falls back if font.css is missing).
