# Anansi, the new Collector (18 Dec, Dee to judge; not in the repo yet)

Dee picked Anansi (the spider of the Akan tales who bought all stories from Nyame) to replace the Collector's art. Rule unchanged (make a Pear; phase 2: a Pineapple if not made yet).
Three forms by health: form 1 four-armed trickster, form 2 (phase 2) spider-man, form 3 (health 1/4 or less) the great spider, out of a cocoon. Beaten: shrieks, the stories fly home, he runs up his thread.

Files
- anansi.js: sprite core (ANS: materials, grid, stamping helpers). Load after fx.js.
- anansi-scene.js: ARENA.B_collect, FXS.B_collect, FXBD.collect=4.2. Load after anansi.js. Replaces the old Collector scene in fx.js.
- ../maps/collect-map-anansi.js: the forest map (kapok, web, cocoons, Onini on the log, hornets' gourd, gum doll, Osebo's eyes). Replaces maps/collect-map.js (the museum). Box [10,8,76,80], q 5, at [35,78], z 159.5; walk.js clear.
- anansi-viewer.html: the page Dee saw (private artifact "Anansi, the new Collector"). Paths there are flat (jars.js, maps/...): at the repo root, point the map scripts at the real map files.
- anansi-shots/: fight sequence, forms sequence, map walk.

Wiring (for the session that pushes)
- engine.js fxLv: add hp to B_collect: `hp:J?Math.max(0,1-js/J.quota):1` (js = jar score, J.quota = target). Without it he never takes form 3.
- index.html: script tags for art/bosses/anansi.js and anansi-scene.js after fx.js; sw.js CACHE bump and CORE entries.
- fx.js: the old FXS.B_collect, ARENA.B_collect and the fxCQ grid can go once the new scene loads; FXBD.collect 4.2; BSKYB.collect 1.05.
- The map file swaps in for collect-map.js wherever the map files are wired.
- BOSSES.md: Collector entry to describe Anansi, forms and the forest.

Checks done
- node-canvas: whole fight and every mode of the viewer, no errors; about 5 ms median for a viewer frame (jar and map together), jar scene renders at 30 fps.
- Real Chromium was not available in this container (browser download blocked), so the page itself was not opened in a browser.

## 18 Dec, Dee's first look: map fixed
- Dee: "the map is broken on Anansi" and "in the maps there's no Anansi".
- Cause: the scene kept one drawing buffer and render clock for every instance, so when the jar and a map capture ran at once (the viewer page) the map got the jar's buffer and Anansi vanished. Now each state and layout has its own cache (F.LS, F.cur set by every hook; F.L.rt, F.L.cocAt, F.L.pyT, F.L.pyB).
- His map thread broke in some frames (a one-cell line falling across two map cells is dropped by the capture): collect-map-anansi.js has a post hook (thread) that keeps it whole and one cell wide down to his cap. Checked all 42 frames of the loop (anansi-shots/map-loop-42-frames.png), walk.js clear.
- The boss maps page (viewer-live, artifact "Overripe boss maps") now shows Anansi in the New pane: game/anansi.js, game/anansi-scene.js, game/collect-swap.js and collect-swap2.js keep the old Collector scene for the Current pane; view.js use() swaps FXS.B_collect per pane. maps/collect-map.js there is the Anansi map.
