# Mealybugs: the sticky fruit, redrawn (28 Dec 2026)

Art only: nothing in the game uses it yet. Drawn against main at v1.263.2 (443740f). The bug on its twig (`CUM.mealy`), the rule, the sound and the "Stuck!" text do not change.

- `mealy-wool.js`: the art and its code, ready to load
- `old-new.png`, `old-new.gif`: the same drops in the same jar, now and new
- `sizes.png`: every fruit size at 3, 2 and 1 drops left

## What it shows

| Moment | Picture |
|---|---|
| In your hand | The bug's tuft hits it and the wool goes on in three steps (0.14 s) |
| Woolly | A fleece in three clumps round the rim with a gap for the face, gluey threads across the fruit, honeydew (the amber the game already uses for Sticky) hanging off the bottom |
| Drops left | One clump and one pink baby mealybug for each drop left. They crawl about a little |
| Something sticks | The wool swells into a cup round the fruit that landed, turned to face it |
| A drop passes | A clump lifts, breaks into tufts that float down, its bug jumps off, a scrap stays on the rim. Lost in this order: bottom, right, upper left |
| The wool ends | The last clump goes the same way |

The wool stands off the fruit by about 2 cells at every size (the old balls grew with the fruit and covered its neighbours).

## Wiring

1. Copy `mealy-wool.js` to the repo root. Do not merge this branch.
2. `index.html`: in `S.js`, add `mealy-wool` straight after `curses2`.
3. `sw.js`: add `'./mealy-wool.js'` to `CORE` after `'./curses2.js'`, and bump `CACHE`.
4. `fxlab.html`: load it after `curses2.js` there too.
5. `ARCH.md` file table and the script list in `CLAUDE.md`: one line each. Then the usual release steps.

It must load after `curses2.js`: it replaces `cuMark` for the kinds `w` and `y` only (every other mark still goes to the old function) and wraps `FXS.C_en.front`, `FXS.C_en.top` and `FXS.C_e2.top`. `engine.js` needs no change: it reads `q.f`, `q.f.wst` and `q.n` from `cuMk` as they are.

To clean up after that (optional):
- `curses2.js`, in `CUX`: `w(R,n)` (about line 296) and `y(R)` (about line 315) are no longer drawn. Take both out with their comments, and the line `CUX.w=...` in `mealy-wool.js`.
- `engine.js`, `cuTurn` (about line 83): `if(f.wl>0&&!--f.wl)burst(f.x,f.y,'#ffffff',10);` still throws ten white squares as the wool ends. The new tufts do that job: `if(f.wl>0)--f.wl;`

## Code

- `MWK` the locks of wool (4 sizes, 3 drawn each), `MWS` the scraps, `MWG` the baby bug (4 sizes, 2 steps), `MWD` the shade side
- `MWL.coat(R,n)` the fleece, `MWL.clump(R,i)` one clump, `MWL.grip(R,n,u)` the cup, `MWL.bug(R,p)`, `MWL.seat(R,i)`
- `mwD` draws a map once and keeps the picture. Not `fzC`: that puts a dark line round everything, the thin threads too
- `mwShed` a clump coming off. It is set off by comparing with what the fruit wore last frame, so anything that takes the wool off early (Aphid Patrol) plays it too
- With reduced motion on: no crawling, no tufts, the cup appears at once

## Checked

The real engine, rules and physics in Node with a real canvas, not a browser: every size and state, held, dropped, stuck, coming off, on the jar floor, at cell size 3 and 2, and Scale, Earwigs, Fruit Fly and Slugs with it loaded.

Cost of the curse's layers with one woolly fruit and fruit stuck to it: 0.14 ms a frame (was 0.08). The first frame of a new coat 7.2 ms (was 7.9), on a pineapple 7.8 (was 23.8).

Not checked: a browser, a real phone, the game held sideways, a co-op or Negative jar.
