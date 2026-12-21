# The Twins' orchard map (depth 2 sample)

Made 18 Dec 2026 as a sample for Dee's review. Nothing is pushed to the repo yet.

## What it is
A hand-drawn night cherry orchard in place of the flat maroon map for The Twins:
- Sky: dark crimson gradient with a glow behind the moon, twinkling stars, a clean crescent moon, three drifting hand-drawn clouds, a far ridge and a line of cherry tree crowns.
- Terraces: tonal ground with soft patches, lit lips and wall shadows. Walls are rounded stones in two courses. Bramble canes with thorns and dark cherries climb over them.
- Path: flagstones and steps instead of a beige line.
- Dressing: three orchard trees, a ladder, crates, windfall cherries, mossy rocks, tufts.
- The mother tree: a big trunk on the right whose crown hangs three Evil Cherries that sway and blink.
- The pit: the Twins sit in a dug-out earth pit at the boss stop, drawn by the jar's own FXS.B_twins code (same grid, same pixel scale), breathing, chewing in turns and snarling, eyes following the player along the path.
- Life: crow fly-by every 9 s, falling petals, a crate peeker, a juice drip under wall A, motes over the pit.
- Signs: nailed two-plank boards with a cherry sprig for jars, cloth banners for monsters, both the same size as the old ones so taps land in the same place. The boss sign is untouched.

## Files
- twins-map.js: MAPS.twins = {world, fore, sign, fx}. Replaces the current MAPS.twins entry in maps.js.
- map-hooks.js: small overrides of mpBg, mpSpr, mpSP and mpDraw plus a new mpSg, so a map can bring a finished world canvas, a fore canvas, its own signs and sprites with a ready canvas (o.cv). Maps without these hooks draw exactly as before.
- viewer/: the preview page (a recording of the real mpDraw output, replayed).
- twins-map-phone.png / current-map-phone.png: the map canvas at the size a 412 px wide phone draws it (8 device px a cell), new and now.
- sheet_twins.png: all 60 frames of the Twins loop at 4x. sheet_parts.png: every sprite pose and the new and old signs.

## Wiring it in
1. Either fold map-hooks.js into maps.js (replace the four functions, add mpSg) or load it as its own script right after maps.js in index.html and fxlab.html.
2. Replace the MAPS.twins entry in maps.js with twins-map.js (or load it after the hooks). It needs FXS.B_twins from fx.js, which already loads first.
3. Add any new file to CORE in sw.js and bump CACHE.
4. mpMount and the player code still call mpSign for sizes. Sizes are unchanged, so tap areas and sign placement stay the same.
5. The MPC cache clear on mount keeps keys starting with id+'|', 's|' and 'c|', so the new sign cache ('s|twins|...') survives between visits like the old one.

## Cost (headless, Node canvas, s=8)
- Steady frame: 0.43 ms new against 0.40 ms now.
- World build: 180 ms new against 209 ms now (mZ lookups cached).
- The Twins loop is 60 frames over 10 s with no seam. Each new frame costs about 9 ms the first time it shows, so the first 10 s on the map add about 0.55 s spread over 60 frames. After that every frame is a cached draw.

## Known problems
- Not checked in a real browser or the real game. There is no Chromium here, so all renders are from a Node canvas running the game's own files. Check it on the phone before merging.
- The yellow pointer at the boss stop sits on the left Twin's mouth, the same as the current map.
- The Twins look left at all three stops because the player is always left of them. They only glance across while the player walks past.
- The HUD covers about rows 0 to 16 on the left and the gold panel covers the bottom middle, so the top-left orchard corner and bottom rocks are mostly hidden in game.

## For the other bosses
Each boss gets its own file with the same four parts (world, fore, sign, fx), reusing the hooks. Read the boss in BOSSES.md and fx.js, draw its portrait from its jar code, and tie sky, ground, path, signs and life to its world.
