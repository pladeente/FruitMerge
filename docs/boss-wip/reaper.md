# The Reaper, redrawn: notes for building him in

**Built in v1.212 (24 Dec 2026).** Dee accepted every point marked "suggested", with one change: the first mark comes as soon as phase 3 starts. The rule as built is in `BOSSES.md` "The Reaper"; what follows is the plan it was built from.

Art and notes only. Nothing here is in the game yet: adding him waits for Dee's go. Line numbers are from v1.209.1. "Dee" marks what Dee decided on 24 Dec 2026. "Suggested" marks a default nobody has agreed to.

## Who he is
Death, the keeper of the cursed items (Dee). Mouth shut. Nothing on him depends on which cursed items exist, because more may be added (Dee). Look B, the darkest (Dee). He starts small and grows into the giant, with three phases like Anansi (Dee).

| Form | When | Look | Rule |
|---|---|---|---|
| 1, small | from the start | A hooded figure on the right end of the rim, keys on a ring at his hip, a full moon | As today: half the drops, a merge that makes size 4 or bigger gives 1 back |
| 2, giant | phase 2, half the target | Fills the sky, robe down both sides of the jar, the keys are now his crown, the moon goes black | As today: only size 6 or bigger gives 1 back |
| 3, unlocked | a quarter of the target left | Hood burnt off, lock burst, ribs and violet fire, red sky, wraiths | Phase 2's rule plus the Mark of Death |

## The Mark of Death (phase 3, new rule, Dee)
He marks one of your fruit. Merge it within **5 drops** or he takes **2 drops**. The fruit looks sicker with each drop.

Keep both numbers as single values that are easy to change, for example `MOD={n:5,take:2}`. **5 is a starting point to test. Dee thinks it is probably too easy.** Try 4 and 3 with the run bot, old against new on the same seeds.

### Not settled (all suggested, ask Dee)
- **Which fruit:** a landed fruit of size 3 or bigger, picked at random, preferring one with a fruit of its own size in the jar. Skip the Watermelon, stones, Ghosts, mouldy fruit, and anything frozen or anchored. If nothing fits, he waits for the next drop.
- **How many:** one at a time. The first comes 1 drop after phase 3 starts, each later one 2 drops after the last is settled.
- **What counts as saving it:** any merge that uses the marked fruit, by drop, tool, pet or chain. The count goes down after a drop has landed and its merges are done, so the fifth drop can still save it.
- **After he takes the drops:** the fruit stays and gets its colour back.
- **The fruit is removed another way (tool, pet, bomb):** the mark goes with it and nothing is taken.
- **The fruit is changed (Swap, size up or down, gold):** the mark and its count stay on it.
- **Fewer than 2 drops left:** he takes what is there. The jar then ends by the usual rules.
- **Phase 2's rule stays on:** a merge that makes size 6 or bigger still gives 1 drop back, the marked fruit's merge included.
- **Thick Skin upgrade:** phase 3 at `min(.95,.75+R.up.thick*.1)` of the target.
- **Ripeness 8:** he starts in phase 2, so he comes up already growing. The mark still waits for the last quarter.
- **The Orchard Queen's jar:** he stays small and never marks.
- **Saving a run mid-mark:** the mark and its count need to be in the pile save (`snap`/`load`), which may need a save version bump.

## Files
- `reaper.js`: his parts (`RPR`). Needs `NBK` (boss-maestro.js).
- `reaper-scene.js`: `FXS.B_reaper`, `ARENA.B_reaper`, `BSKYB.reaper`, `FXBD.reaper`. Thresholds are in `AT` at the top, timings in `IN`, `GT`, `BT`, `RS`, `RT`.
- `reaper-mark.js`: the mark. `F.sick(l,stage,gold)` builds a sick fruit from the sprite in use, so it is meant to work on every size, fruit skin and gold.
- Clips: `reaper-form-1-and-growth.gif`, `reaper-giant-swing-and-form-3.gif`, `reaper-mark-of-death.gif` (missed, then saved), `reaper-defeat.gif`. Every stage of the mark on all 11 fruits: `reaper-mark-stages.png`.
- Load order: after `fx.js`, `boss-maestro.js` and `rogue-ui.js` (the wraiths are the Cursed Crate's `CRGH`).

## Wiring, engine.js
1. `zTgt`: add `B.reaper>1?BSKYB.reaper:` beside The Whale's. Above 1 only, so the small form keeps the usual view and the camera pulls back as he grows. Add `||B.reaper` to the `zK=` list. In his giant forms fruit look about 18% smaller, as on The Kraken's jar.
2. `B_reaper` state: add `hp:B.reaper&&J?Math.max(0,1-js/J.quota):1`, `qn:!!J&&J.boss==='queen'` and `mk`.
3. `mk` = null or `{x,y,r,l,a,n,of,gold}` (n = drops left, of = drops it began with).
4. Events: `mark` when he marks, `marksave` when it merges in time, `marktake` when time runs out, each with `{x,y,r,l,a}`. The blade lands .5 s after `marktake`: take the drops and show "-2 drops" then.
5. The sick fruit is drawn from the scene's `front`. Drawing it in `drawF`, as Bleak Night's faceless fruit is, would keep the pile's order.
6. A real third phase: The Masks have one (`BOSS.masks.d3`, `RG.p3at`, `ph=3` and its banner, engine.js 224 to 229). `p3at` is two thirds for them, so give it the boss as `p2at` has. Several checks read `ph>2&&B.masks`: keep them that way. Once `ph` is 3, the scene can go by `l.ph` in place of `AT.last`.

## Other lines that need a change
- `rogue.js` `BOSS.reaper`: add `d3`. Suggested: "He marks one of your fruit. Merge it within 5 drops or he takes 2 drops."
- `rogue-ui.js` 12 and 147, "At two thirds": written for The Masks. The Reaper's is at three quarters. Lines 369, 387 and 496 and `app.js` 127 print `d3` by themselves.
- `RULES.md` boss phases, `BOSSES.md` "The Reaper (final boss)", `ART.md` if it lists him, `BALANCE.md` once measured (today the bot wins 25% against him at depth 8).
- The award Cheat Death says only "Beat The Reaper", so it needs no change. An award for never missing a mark is an idea, not asked for.
- `fxlab.html` card `breaper`: its text and timings describe the old one.
- `mapset.js` (`rp=boss({id:'B_reaper'...`): the run map draws only `front`, and needs `map:1` in his state, which gives the small form. Not tested.
- To match him later: the Tiny Reaper map player (`maps.js`), his icon (`icons.js`).
- `boss-snd.js` `reaper` (sounds are off now): new moments are the growth's three surges (.64, 1.02, 1.55 s), the hand (2.22 s), the lock bursting (.95 s), mark, save and take.

## Speed (Node on a server, software canvas, 824 x 1374)
- Standing, swinging, marking and the defeat: .1 to .6 ms a frame on average.
- He draws his coming poses ahead of time, one every third frame, for some seconds after he arrives or changes form. Those frames cost 2 ms on average and up to 31 ms at worst.
- A phone is slower. Look for small stutters in those seconds, and spread the jobs out more if they show (`jobs`, `s.wn0%3`).

## Tested
The game's own code in Node, with a bot playing: all three forms, the growth, both swings, the change, the mark missed and saved, and the defeat from each form and in the middle of the growth. Upright at 360x640, 390x760, 411x844 and 412x687. Ripeness 8's start. Reduced motion, and the mark on a gold fruit. The sideways view was imitated by setting its values by hand.

## Not tested
A browser, a real phone, the real sideways layout with its panels, PC, his run map, The Orchard Queen's jar, fruit skins under the mark, and sound. The Mark of Death was played by the test film, not by a rule in the engine.
