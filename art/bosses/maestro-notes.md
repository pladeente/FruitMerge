# The Maestro: wiring notes for Claude Code (19 Dec 2026)

Nothing here is in the repo yet. Copy `maestro.js` and `maestro-scene.js` into `art/bosses/` in the repo, then wire them in as below. Code locations are from main as of 18 Dec 2026 (v1.183.5).

## Who he is
A haunted gramophone who conducts your jar. His horn is a brass bell with a face in it: piano-key teeth, heavy lids, a ruff. Two white gloves float either side and conduct with a baton. Vain, exacting and theatrical: he sings along to his own record, beams and points when you merge on the beat, winces and shushes when you merge off it.
- Intro (count in): notes spiral in, the footlights come on, he dithers in out of the dark, the gloves pop in with a sparkle and he counts "1, 2, 3, 4".
- Phase 2: the needle skips, his enamel goes ember red and he loses the tempo. It rushes and drags (80 to 140 bpm), and every 4th bar he holds both hands up for a rest.
- Defeat (3.4 s): the record winds down, the horn droops, the gloves drop, and the ghost dancers stop, bow and fade.

## The rule (new: the beat)
- The engine keeps a beat clock `bp` in beats (100 bpm). A dropped fruit waits in your hand and falls on the next beat (`wait` is 1 while it waits).
- A merge within 0.2 of a beat (0.12 s at 100 bpm) scores ×2 (`mon`). Any other merge scores ×½ (`moff`).
- Phase 2: the tempo drifts between 80 and 140 bpm, and every 4th bar is a rest: drops wait until it ends, and merges score 0 (`mrest`).
- Countdown badge: the beat and the tempo ("Beat 3 · 100"), "REST" in a rest bar, and "ON BEAT ×2" or "OFF BEAT ×½" for a moment after a merge.

## Background
A moonlit abandoned ballroom: tall arched windows with torn red drapes, moonlight on dust, candles guttering in sconces, a chandelier, and two ghost couples who waltz on the dark floor in time with him. The jar stands on the dance floor.

## Zoom
A normal boss (no `BSKYB` entry needed). He sits above the rim inside the sky band.

## Files
- `maestro.js`: the cell rasteriser. Exposes `MAE` (body, bell, gloves, baton, colours). No drawing on its own.
- `maestro-scene.js`: adds `ARENA.B_beat`, `FXBD.beat=3.4` and `FXS.B_beat`.
- `maestro-viewer.html`: stand-alone preview. Its inline script is the reference version of the rule (the beat clock, the wait, the scoring). Not part of the game.

## index.html (and fxlab.html)
After `<script src="fx.js"></script>` add `art/bosses/nb-kit.js` (once, shared by all the new bosses), `art/bosses/maestro.js` and `art/bosses/maestro-scene.js`. Add them to the sw.js cache list and bump CACHE.

## engine.js
1. A beat clock in the boss state: `bp+=dt*bpm/60` each frame, frozen while paused. In phase 2 `bpm` swings smoothly between 80 and 140 (the viewer uses `110+30*sin(t*2π/14)`).
2. A drop sets the fruit to wait in the hand until `bp` crosses the next whole beat, then releases it. `fx.ev('mwait',{})` when it starts waiting.
3. On a merge, `d=Math.abs(bp-Math.round(bp))`: `d<.2` is on the beat (×2, `fx.ev('mon',{x,y})`), else ×½ (`fx.ev('moff',{x,y})`). In a rest bar (phase 2, `Math.floor(bp/4)%4===3`) merges score 0 (`fx.ev('mrest',{x,y})`) and a dropped fruit waits until the rest bar ends.
4. On any merge making size 6 or more, `fx.ev('mbig',{x,y})`.
5. Live state, next to `B_queen` in fxLv: `B_beat:{p:!!B.beat,ph,done:!!done,on:jd>0,bp,bpm,rest,wait,...hd}` (hx, hy, hr the held fruit).
6. Sounds: a tick on each beat and a louder one on beat 1 would make the rule readable without looking. Use `snd()` with an existing click.

## rogue.js (BOSS table)
```
beat:{n:'The Maestro',d:'Fruit drop on the beat. Merges on the beat score x2, off the beat x0.5.',d2:'The tempo drifts, and every 4th bar is a rest: drops wait, merges score 0.',min:..., q:...}
```
Copy `min` and `q` from a mid-run boss and tune with the run bot.

## Checked
- Every mode rendered headless at 412x839 and checked at 2x: count in, conducting, on and off beat, drop waits, phase 2, rest bar, beaten. Poses change on the beat, all from drawn cell maps, nothing rotated or squashed.
- Scene-only frame time: median 0.7 to 1.4 ms, 95th percentile 3.3 ms.

## Not checked
- Not tested in the real game. The wait before a drop is new to the engine: check it feels fair on a phone (a visible metronome tick may be needed).
- Engine wiring above is a plan, not tested.

## Rework, 18 Dec (Dee's review: bosses must punish, more movement)

This section overrides the rule above where they differ.
- **Rule:** no bonus any more. A merge on the beat scores normally (×1); off the beat ×½. Drops still wait for his beat. Phase 2 unchanged (drifting tempo, every 4th bar a rest: no drops, merges score nothing). The engine's `sc()` hook multiplies by 1 or .5.
- **Movement:** `s.dx` in the scene: he waltzes side to side along the rim, one step a beat on the pattern 0,1,2,1,0,-1,-2,-1 (×2.5 cells, ×4 in phase 2), eased; still in a rest bar, the intro and when beaten. Everything of his (cabinet, neck, bell, gloves, notes, the falling baton) is drawn from `x0 = Y.x0 + s.dx` cells.
- Viewer: `maestro-viewer.html` regenerated (mode "Off the beat").

## Music and tempo, 21 Dec (Dee wrote a 102 bpm phase 1 track)

This section overrides the tempos above.
- **Phase 1: 102 bpm**, locked to Dee's track. **Phase 2: 136 bpm** (`MAEM.BPM2`, one number to change once the phase 2 track is written). 136 is 4:3 against 102, so one bar of phase 2 lasts exactly three beats of phase 1 and the jump reads as a gear change. It also shrinks the on-beat window from about 0.12 s to 0.09 s, which is the punishing step. The phase 2 drift (80 to 140) is gone: a recorded track can't follow a drifting beat without warping.
- **Files:** `music/maestro-p1.mp3` and `music/maestro-p2.mp3` at the repo root (MP3, exported from bar 1 with no silence before the first downbeat; otherwise set `LEAD1`/`LEAD2` to the seconds of lead-in). Each loops on whole bars.
- **The clock:** `art/bosses/maestro-music.js` (`MAEM`). The engine calls `MAEM.start(B,bp0)` when the fight starts and `MAEM.tick(B,dt,{ph,done,paused,live:true,ctx:ac(),dest:master})` every frame, then reads `B.bp`, `B.bpm`, `B.rest` for the rule and fxLv as before. While a track plays, bp comes from the audio clock, so the beat you see is the beat you hear.
- **Count in:** 1 2 3 4 on bp 0 to 3 (0.59 s a beat), the phase 1 track starts on bp 4.
- **Phase 2 arrives:** the phase 1 track cuts out with the needle skip, the beat carries on at 102 to the next bar line, then the tempo jumps and the phase 2 track starts on that downbeat.
- **Rests:** every 4th bar of phase 2 (counted from the phase 2 downbeat) the music stops, and after the rest it carries on from the same point in the song. Game bars 1 2 3 rest 4 5 6 rest are song bars 1 2 3, 4 5 6. Phase 1 has no rests, so its track plays straight through.
- **Beaten:** the record winds down (pitch and volume slide out over 1.8 s). **Paused:** the music stops and the beat freezes; it picks up from the same beat.
- **Viewer:** `maestro-viewer.html` has Play music, a file picker for each phase's song and an Offset (ms) box, and uses `MAEM` for the clock.
- **Checked:** the clock and the audio schedule in Node with a fake audio clock (start on bp 4, cut at the phase change, phase 2 on the next bar, each 3-bar stretch picking up where the last stopped, pause and resume, wind down); every viewer mode run headless with no errors. **Not checked:** how it sounds with the real track on a phone.
