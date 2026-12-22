# Skill tree pet portraits, redrawn in one style (22 Dec 2026)

Dee (22 Dec): the pet portraits in the skill tree were inconsistent (the birds, the possums and the rest). All 17 are
redrawn here in one style. **Art only: no game file is changed.** `before-after.png` shows each old portrait beside the
new one at the game's size; `all-poses.png` every pose; `gifs/<pet>.gif` the 4 s loop as the game will play it (192x144).

## Why they looked inconsistent, and the one style now

Before: the mammals and insects were built on whole cells (48x36) from ovals, with kawaii faces (blush, smile lines);
the birds, magpie and quokka were detailed half-cell sprites but small in the frame; outlines, shading and perches differed.

Now, for every pet:
- **Half cells**, a 96x72 picture drawn by `pkRen2` (the v1.169 bird path), so it shows at the same size as today.
- **One outline colour**, the game's `k` (`#2a1a3a`): 1 px drawn here, plus the ring `pkRen2` adds round each sprite,
  so the outer edge matches the one-cell outline of the rest of the game. Internal lines only where a part lies over
  another (feather and wing lines in the material's darkest shade).
- **Four shades a material, lit from the upper left**, the same ramp rule for every colour (warmer light, cooler shade),
  with a Bayer-dithered band between shades. No flat ovals stamped on ovals.
- **Real anatomy and markings, a friendly face**: eyes with a single catchlight, no blush or drawn smiles (the quokka
  keeps its real smile). Birds keep the photo colours and markings of the approved v1.169 to v1.174 sprites.
- **The animal fills the frame** (about 40 to 55 half cells tall) on its own habitat strip at the bottom, drawn the same
  way: gum branch, power line, rock ledge, post, ferns, leaf, molehill, sand, grass.
- **Every pose is its own whole sprite** (rest, blink and one or two action poses), drawn from the shape model, never
  sliced or patched from another frame. Each loop keeps the old portrait's idea (the cockatoo headbangs, the lorikeets
  squabble, the bell miner sings and the bell swings, the bats open their wings, the mole scrapes dirt, and so on).

## Files

- `pets2.js`: the drop-in. `FXD`/`FXDP` entries named `zq_<pet>_<pose>` (no clash: nothing in the game uses `zq_`) and
  `zq_<pet>_bg` for the habitat, each with its own palette; `PZB2`, one entry per pet in `PZB`'s own format
  (`{v:2,L:4,f(b,t)}`, sprite parts `{sp,x,y,tl:1}`), `q` the pose for each of the 48 frames of the 4 s loop.
  About 280 KB, 36 KB gzipped.
- `sheets/<pet>.png`: each pet's poses at 4x. `gifs/`: the loops. `tools/`: the generator (below).

## Wiring it in (Claude Code, once Dee says go)

1. Copy `pets2.js` to the repo root and load it in `index.html` straight after `pets.js` (it needs `FXD`, `FXDP` from
   `fx.js` and `PZB` from `pets.js`); add it to `sw.js` `CORE` and bump `CACHE`.
2. At its end, uncomment `Object.assign(PZB,PZB2);` (or do it in `boot.js`). Nothing else changes: `pzDraw` and
   `petGo` draw it as they draw the birds today. The slingshot and stopwatch (levelling tools) keep their portraits.
3. Release steps as `CLAUDE.md` says (`LOG` entry, version, `ART.md` note). Optionally remove the old `PZB` portraits
   and the `z` bird portrait sprites once Dee is happy (the jar sprites stay: they are separate).

## Checks done

- The game's own drawing path (`fxGrid` plus `pkRen2` with `tl:1` sprites) reimplemented in Node from `pets2.js`
  (`tools/check.js`) matches the preview renders pixel for pixel on all 48 frames of all 17 pets.
- No animal sprite touches the canvas edge; every frame audited on contact sheets at 3x to 6x (open outlines, strays,
  clipped parts, facing, markings). The real game could not be opened in a browser here (no browser download in this
  environment), so a look in the game at phone size is the first wiring step.

## Rebuilding

`tools/`: `pk.py` is the renderer (shapes rasterised at 4x and thresholded, dome shading from the distance to each
part's edge, Bayer band, internal lines, outline, hand-placed pixel stamps for eyes and small marks); `hab.py` the
shared habitats and folded wing; `p_<pet>.py` one file per pet (scene(pose)); `export.py` the pose list and timeline of
each pet; `emit.py` writes `pets2.js`. Needs Python 3 with numpy, Pillow and scipy: `python3 emit.py`, then
`node check.js` from the folder that holds `out/pets2.js`. The scripts use `/home/user/work` as their folder: change that path before reusing them.
