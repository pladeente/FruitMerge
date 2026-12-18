# The Negative: boss art and wiring notes

From Dee's drawing (the-negative-sketch.pdf, 18 Dec): "Similar to the masks except you're vsing yourself", "Same charms you have at the time". Phase 1: every 4 drops the jar spins and shows everything in negative, colour too, then it plays 4 drops. Phase 2, "Unfair advantage": it comes every 2 drops and plays 3. Drawn as "a large Lyrebird spirit".

Dee's answer the same day: "the jar was to spin so it's upside down revealing a game in the 'upside down' per-se with the lyrebird is playing. It uses your drops and charms and is trying to beat you to get the highest score, it's a bit of a new mechanic I want to introduce to make bosses more dynamic. It's almost a PvE."

Not wired into the game. Nothing in the repo was changed. Claude Code does the wiring from these notes.

## Files

| File | What it is |
|---|---|
| `the-negative.js` | The art core, `NGV`: the lyrebird spirit, 18 poses drawn as whole sprites on the boss grid (cell maps, auto outline, cached as 1px-a-cell images and blitted on whole cells), the tail parts, the camera shutter and loose plume sprites. |
| `the-negative-scene.js` | The scene: night forest arena, the bird, the spin (the jar drawn again cell by cell at each angle), the Upside Down pass, film strips, the thread he holds his fruit on. Adds `ARENA.B_neg`, `FXS.B_neg`, `FXBD.neg`, `NGV.FL`, `NGV.SP`. |
| `the-negative-viewer.html` | Runs the scene on two fake piles, yours and his, with both scores racing to 3000: the whole fight, idle, a spin, his turn, phase 2, he wins, the defeat. Slow motion and replay. |
| `the-negative-sheet.png` | Every pose at 3x, then every pose inverted (how it looks in the Upside Down). |
| `the-negative-screens.png` | Key frames at phone size: the countdown, three spin frames and the flash, his turn, phase 2, he wins (display, then laughing), beaten. |
| `the-negative-sketch.pdf` | Dee's drawing. |

## Who it is

A superb lyrebird, the best mimic in the bush, so it copies you: your fruit, your charms, your jar. Drawn as a pale blue spirit (real anatomy: 16 tail feathers, two S-curved lyrates with see-through notches (lunules) and curled tips, two wire medians, twelve lacy filamentaries). In the Upside Down its colours flip and it becomes the real brown bird, which is the joke: the negative is the real one.

- **Waiting:** stands on the forest floor, head bobbing, eyes on your held fruit. Struts a step every 7 s.
- **Countdown:** the lunules on its lyrates are the timer, one more lit each drop of yours. When all are lit, it spins the jar.
- **The spin:** a real lyrebird display (tail up, then thrown forward over its head as a veil), and the jar spins half a turn clockwise in 10 drawn frames: a lift and a wind back, then 27, 27, 23 and 22 degree steps to the jar on its side, the same back up to upside down, an overshoot and a drop back. Each frame the jar is drawn again cell by cell at its angle (no rotated image), drawn back to 0.8 size on its side so the whole jar stays on screen. Your fruit ride round inside it. At 90 degrees a camera flash (dithered white) and the world turns into its negative; on the second half his pile comes round into view the right way up.
- **The Upside Down, his turn:** everything in negative (the night forest goes pale, the spirit is a brown bird), pale spores drifting up, film strips down the jar's sides. He holds each fruit on a silver plume from his beak, aims with his eyes, and each drop clicks like a camera shutter; the film winds a frame. When he merges he laughs like a kookaburra.
- **Phase 2:** a double exposure, a faint copy of him 5 cells off swapping sides every 1.6 s, and a faster spin (18 fps).
- **He wins:** the full display, shimmering, then he laughs. The jar stays on his side.
- **Beaten:** shock, the tail drops to the ground in a collapsed fan, plumes come loose and fall, he fades out in dithered steps. If the jar was on his side it spins back first.

## The rules (final, 18 Dec)

- **A score race.** You and the Negative race to the same target. His score shows as a second bar under yours ("You" and "It", both against the target). Whoever reaches it first wins the jar.
- **Two games in one jar.** Your side has your pile. The other side, the Upside Down, has his own pile, which starts empty and is kept between his turns.
- **Phase 1:** after every 4 drops of yours the jar spins to his side, he drops 4 fruit on his pile, then it spins back.
- **Phase 2 (from about 1/3 of the target, like other bosses):** you drop 2, he drops 3.
- **If he reaches the target first, you lose the jar** (Dee, 18 Dec), the same as failing any boss.
- **My defaults (Dee saw them on 18 Dec and kept them):**
  1. **"Uses your drops":** he drops the same fruit you just dropped, in the same order (a copy of your last drops), so the race is on skill and position, not luck. Your queue and next fruit are untouched.
  2. **"Uses your charms":** his merges score with your scoring charms (Mult, per merge, per size, editions). Coin charms, every Nth drop charms and tools don't fire on his drops, his drops don't count toward your drops left, and his score never pays you.
  3. **How he aims:** tries each column on a copy of his pile and takes the best, with some noise in phase 1 and none in phase 2 (the unfair advantage). About 0.9 s a drop in phase 1, 0.65 s in phase 2. Your input is blocked during his turn and the spins.
  4. **If his pile overflows,** he loses that pile's fruit above the line and carries on (he can't end your run by overflowing).
  5. **The spin is shown, not played:** your pile doesn't tumble when the jar turns. Each side's pile is kept as it was and drawn riding round with the jar.

## Wiring for Claude Code

1. Copy `the-negative.js` and `the-negative-scene.js` to `art/bosses/`. Script tags in `index.html` after `fx.js` (art core first); add both to `sw.js` `CORE` and bump `CACHE`.
2. `core.js`: `BSKYB.neg=1` (the scene reads `BSKYB.neg||1`).
3. `rogue.js`: a `BOSS` entry `neg` (name "The Negative", rule text such as "Race it to the target. Every 4 drops it plays 4 of its own", phase 2 "every 2 drops, plays 3"), an icon in `PXD` or `ICN` (a lyre tail), an award and title if wanted.
4. `engine.js`, the mechanic:
   - Two piles: on the spin, `snap()` the live pile into the side you're leaving and `load()` the other side's. His pile starts empty.
   - The countdown: `cd` drops since the last spin, `cm` 4 (2 in phase 2). In `up()` after `jd++`, count up and push the fruit you dropped onto his queue; at `cm` (once your fruit has landed) block input and fire `fx.ev('ngspin',{to:1})`. The swap of piles happens when the spin ends: `NGV.FL[ph].lead+NGV.SP.length*NGV.FL[ph].ft` s.
   - His turn: `bot` drops left (4, or 3). Each drop: take the next fruit from his queue, pick x (for each column `snap()`, place, settle, score, `load()` back; take the best, plus noise in phase 1), drop it through the same path as yours with a flag on the fruit (for example `o.ng=1`). Fire `fx.ev('ngdrop')` on each. When done and calm, fire `fx.ev('ngspin',{to:0})`, swap piles back at the end of the spin, give control back, reset `cd`.
   - His merges: score through the normal merge path so your scoring charms apply, but add to his score, and skip coins, drop counters and `rgEv` events that pay you. Fire `fx.ev('ngmerge',{l,bot:1})`; yours fire `ngmerge {l}` (he sings, or looks shocked at size 6 and up).
   - The race: when his score reaches the target first, fire `fx.ev('ngwin')` and end the jar as a loss (Dee, 18 Dec). When yours does, the boss is beaten as usual.
   - The scene's `spinning(s)` is true from the first moving frame to the landing frame. While it is, skip the normal jar and fruit draw and call `FXS.B_neg.spin(c,g,s,yours,his)` (each pile a list of `{x,y,r,l}`).
5. Live state in `fxLv`: `B_neg:{p,ph,done,hx,hy,hr,bot,cd,cm}`. `bot` 1 during his turn, `hx,hy,hr` the held fruit (yours, or the one he holds: his eyes and thread follow it), `cd,cm` the countdown (drives the lunules).
6. Draw order: `bg` behind the jar as usual; then the jar and fruit (or the spin pass); then `FXS.B_neg.neg(c,g,fx.S.B_neg)` after the jar, fruit, `front` and falling fruit and before the HUD, inside the zoom transform (like Bleak Night's `grey` pass): one `difference` fill while on his side, the spores, film strips and the flash. Then `top` after the held fruit (inverts the held fruit in the Upside Down, draws the thread and shutter).
7. The HUD needs a second bar for his score (the viewer draws "You" in teal and "It" in purple under the boss name, both against the target).
8. Timings: `NGV.FL={1:{lead:.36,ft:.08},2:{lead:.24,ft:.055}}` (the display before the jar moves, then seconds a spin frame); `NGV.SP` the 10 frames as `[angle, lift in cells]`.
9. Zoom like the Kraken and the Masks (`zTgt` with `BSKYB.neg`); hold it while beaten like the Queen so the droop and falling plumes stay framed.
10. Defeat: `FXBD.neg=3.4` s; the scene fades itself out (stepped from 1.6 s).
11. Sounds (suggested, `SFX`): a camera shutter on each of his drops and on the flash, a short kookaburra laugh on his merges and when he wins, a lyrebird whistle phrase as the spin starts.
12. Warm up: the scene builds its pose images and the 10 jar angles during the jar's first second, at most about 4 ms a frame. A change of jar skin or jar size builds new angles (about 10 to 15 ms each, headless).

## Checked

- Every pose on a contact sheet, normal and inverted (the-negative-sheet.png). "Over" (the tail thrown over his head) and both "droop" poses were redrawn this round: the plumes now fan out as they go over, and the beaten tail lies on the ground as a collapsed fan.
- Every spin frame at phone width (412 wide), checked one by one: the jar stays whole on screen at every angle, the fruit stay inside the glass, the flash frame, his pile landing upright, the spin back.
- Frame cost in a headless canvas (CPU, no GPU), whole frame including the HUD: mean 1.8 to 3.0 ms in every mode, worst 5.5 ms (one 21 ms frame at the very start of the fight while caches build). Each jar angle costs 10 to 15 ms once.
- No errors in the viewer through every mode.

## Not checked

- A real browser (no Chromium in this session), so not the real page or GPU timing. Open the viewer on a phone to judge.
- The real engine: the mechanic and his aiming are only faked in the viewer.

## Soft spots to look at

- The bot-turn "play" pose's narrow tail looks a lot like "rise".
- The falling plumes when he's beaten are small specks.
