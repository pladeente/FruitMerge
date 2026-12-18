# The Masks (Comedy and Tragedy): boss art and wiring notes

From Dee's drawing (theatre-masks-sketch.pdf): two masked players on a theatre stage. Red is Comedy, a grinning mask. Blue is Tragedy, a crying mask. The boss swaps between them, and as it swaps the jar swaps, so the player plays two games at once. Phase 2 swaps every drop, mid-drop (Dee, 18 Dec): you aim at the game you see, the lights go out, and the fruit lands in the other game, so you have to remember its layout. Phase 3 shows both games at once, both at 50% so you see through both, both live (Dee, 18 Dec), and drops alternate between them.

Not wired into the game. Nothing in the repo was changed. Claude Code does the wiring from these notes.

## Files

| File | What it is |
|---|---|
| `theatre-masks.js` | The art core, `TMK`: both performers, every pose drawn as a whole sprite on the boss grid, faces, eye glints. |
| `theatre-masks-scene.js` | The scene: theatre, curtains, spotlights, acting, the jar curtain, the rim plaque. Adds `ARENA.B_masks`, `FXS.B_masks`, `FXBD.masks`. |
| `theatre-masks-viewer.html` | Runs the scene with two fake piles: the whole fight, the intro, a swap, merges, phase 2, phase 3 (the overlay) and the defeat. Slow motion and replay. |
| `theatre-masks-sheet.png` | Every pose of both players, then the faces with the eyes looking left, ahead and right. |
| `theatre-masks-screens.png` | Key frames at phone size: intro, phase 1, a phase 1 swap (curtain), phase 2 start, a phase 2 mid-drop blackout and where the fruit landed, phase 3 (both live), the curtain call. |
| `theatre-masks-side.png` | The Mirror, Twins, Queen and Vampire beside the Masks, same zoom and size, for the style check. |
| `theatre-masks-sketch.pdf` | Dee's drawing. |

## The two players (personality)

- **Comedy (red, auburn curls, gold-striped gown):** a show-off who can't keep still. Laughs at her own jokes, claps at your merges, jazz hands on her way on stage, a big belly laugh with sparkles at a big merge.
- **Tragedy (blue, long hair, striped gown):** a ham who milks every moment. Wrings her hands, weeps with tears running off the mask, reaches out to the gods, swoons at a big merge.
- **Off stage:** whoever's game is frozen stands in her wing, dimmed, in a held tableau ("Freeze"), with only her eyes following the held fruit.
- **Phase 2:** both masks turn manic (Comedy a toothy grin, Tragedy a wail), the house lights dim and the spot jumps between them. Each swap is a stage blackout over the jar, not the curtain, with a follow spot on the falling fruit.
- **Phase 3:** they stop competing and perform a duet hand in hand, both lit. Each drop gets a flourish from the one whose game it went into.
- **Beaten:** shock, the masks crack, a deep curtsy, roses land on the stage, the main curtain falls.

## The word "Freeze"

The sideways word in the margin reads as "Freeze". Read here as: the game not in play is frozen (its fruit stop where they are, nothing merges or falls), and its player holds a theatre freeze (a tableau). Ask Dee if he meant something else.

## Mechanics (proposed, for Dee to confirm)

- **Two games.** The jar holds two piles, game 0 (Comedy) and game 1 (Tragedy). One is in play; the other is frozen, physics paused, kept as it is (`G.g.snap()` / `load()` style). Both piles start empty.
- **Score:** merges in either game count towards the one boss target. Overflow in either game ends the run.
- **Phase 1:** swap every 3 drops (suggested; the viewer uses 3). The HUD shows "Swap in N".
- **Phase 2 (from about 1/3 of the target, like other bosses): swap mid-drop, every drop (Dee).** The player aims at the game on screen and lets go. About 0.1 s later (the fruit is still near the rim) fire `tmswap`: the lights black out over the jar in 4 dithered steps (0.1 s), the engine shows the other game at full dark, then the lights come up (0.15 s). The falling fruit keeps its x and speed and lands in the other game. So the player always aims at one game and plays the other from memory. Until the swap, the falling fruit collides with nothing (it must not land in the game it left). The next held fruit then sits over the game it just landed in, and the next drop swaps back. Pass the falling fruit in the live state (`dx,dy,dr,dl`) so the scene can keep it visible over the blackout in a pool of light.
- **Phase 3 (from about 2/3): both games live (Dee).** Both piles show, one over the other; both run physics, settle and merge, and merges in both score. Drops alternate: each fruit goes into the other game from the last. Both piles are drawn at 50% alpha the whole time, with no full-strength layer, so you see through both at once and it looks like a mess on purpose (Dee, 18 Dec). The held and falling fruit stay at full strength; the rim plaque shows which game the next drop goes to. Overflow in either ends the run. Both piles collide only with themselves.
- **The swap itself:** fire `fx.ev('tmswap',{to})`. Phase 1: the scene closes a curtain over the jar; show the other game when it is shut, at `TMK.SW[1][0]` (0.32 s shut, 0.12 held, 0.32 open); block input until it opens. Phase 2: the blackout, `TMK.SW[2]` (0.1 s down, 0.05 dark, 0.15 up), fired 0.1 s after the drop; the game changes at 0.1 s into it. In phase 3 nothing: just flip `g` when a fruit is dropped.

## Wiring for Claude Code

1. Copy `theatre-masks.js` and `theatre-masks-scene.js` to `art/bosses/` (or merge into `fx.js` style files as the repo prefers). Script tags in `index.html` after `fx.js`; add both to `sw.js` `CORE` and bump `CACHE`.
2. `core.js`: `BSKYB.masks=.9` (sky band height for the zoom, about the Queen's).
3. `rogue.js`: a `BOSS` entry `masks` (name "The Masks", rule text, phase thresholds), an icon in `PXD` or `ICN`, an award and title if wanted.
4. `engine.js`: the second pile, the freeze, the swap counter, the phase 3 overlay and alternation. Zoom: like the Kraken (`zTgt` uses `BSKYB.masks`; hold it while beaten like the Queen with `zK` so the curtain call stays framed).
5. Live state for the scene, in `fxLv`: `B_masks:{p,ph,done,on,hx,hy,hr,g,dx,dy,dr,dl}`. `dx,dy,dr,dl` the falling fruit (centre, radius, size), `dl` null when none falls: in phase 2 the scene redraws it over the blackout. `hx,hy,hr` the held fruit (both players' eyes follow it, even the frozen one). `ph` 1, 2 or 3. `g` whose game is in play (0 Comedy, 1 Tragedy); in phase 3, the game the held fruit goes to.
6. Events: `tmswap {to}` when a swap starts (phase 2: 0.1 s after the drop); `tmmerge {g,l}` on each merge (size 6 and up gets the big reaction and a small jar shake); `tmdrop {g}` in phase 3 when a fruit is dropped.
7. Defeat: `FXBD.masks=3.4` s. The scene fades out at the end of it itself (it does not use the generic `fxArU` fade, which would take the theatre away mid-curtsy).

## Art rules followed

- Every pose (37 in all: 18 for Comedy, 19 for Tragedy) is its own drawn sprite. No squashing, slicing or rotating. Curtsies keep the face in view.
- Whole boss-grid cells (`fxBP`, Q=4 at this zoom), dark outlines, 3 to 5 shades a colour, dithered glows (footlights, spot pools, house dim), stepped timing (2.5 to 8 fps). No gradients, no per-frame re-rasterising, so nothing shimmers.
- Moves glide whole cells with easing; the spotlight clicks on with a one-frame flash.
- The theatre (drape, stage, footlights, proscenium, curtains, valance) and every pose are cached as images.
- Eyes: a white glint in each eye hole moves left, centre or right with the held fruit (frozen players too, greyed).
- Loops: idle, tears, sparkles and flourishes run off the scene clock with no reset.

## Cost

Headless (skia), whole frame: about 1.0 ms average across the full fight. The first frame takes about 100 ms once while it builds the theatre and pose caches; warm it at boss start (or during the intro curtain) so it doesn't land on a drop.

## Checked

- Every pose at 5x (sheet), eye glints for every face, the whole fight at phone size (412 x 687), and side by side with the Mirror, Twins, Queen and Vampire.
- Fixed during the audit: hair colours lost against the drape, bows that read as headless lumps (now curtsies), the theatre fading out mid-bow, faint spotlights, the two overlapping in the duet, stray ribbon pixels on Tragedy.
