# The Melon Queen, redrawn as Conquest: notes for building her in

**Where things stand (25 Dec 2026):** art and notes only, on `claude/overripe-art-pack` in `art/bosses/melon-queen` since Dee's yes on 25 Dec. Nothing here is in the game. Never merge that branch whole. Line numbers are from v1.212.1. "Dee" marks what Dee decided. "Suggested" marks a default nobody has agreed to.

## What Dee decided
- She is Conquest of the four Horsemen, "as she's a monarch".
- Redo her, and touch up The Orchard Queen (that one is a separate job, not in this folder).
- "If you change the bosses you'll need to change the map." So her run map is redrawn too.
- From 19 Dec: on the map she sits whole on a throne, not sunk in the ground. Kept.
- Agreed from the plan Dee said yes to: she towers over the jar, the sunny sky goes, her smirk, crown and throne stay.
- No rule change was asked for, so there is none.

## Her look
About 97 cells tall (she was about 42). A giant melon head with the smirk, heavy magenta eyes, a gold crown, a white lace collar, a gold arched throne with a fan of gold arrows (Conquest's bow), a ruby sceptre. Her cape falls down both sides of the jar: rind outside, melon flesh inside, ermine edge. Behind her a huge pale moon (the white horse), the city she has taken, and two melon guards with her white standards.

| Moment | What happens |
|---|---|
| Entrance, 3.5 s | The throne rises with her holding the Watermelon in front of her face. The arrows fan out, the cape unrolls, her eyes peek over it left and right. She lets go at 2.3 s, it lands, the jar shakes, she smirks and takes the sceptre |
| Idle | Breathes, blinks, watches the held fruit, drums her fingers, leans bored on her fist, raps the sceptre (the guards hop) |
| Phase 2 | Yellow eyes, her rind tears into a mouth of seed teeth, claws come through the gloves, sky and moon go red. She lifts the big rock and throws it into the lowest gap |
| Later in phase 2 | Now and then she roars |
| Beaten, 5.2 s | Shock, the crown flies off into the jar and stays, she cracks and splits into two melon halves, the guards run, the throne sinks, a glove waves a white flag |

## Suggested, for Dee to say yes or no to
- **Timing of the two drops.** So that she can be seen dropping them, the Watermelon falls about 2.3 s into the jar instead of at once, and the rock about 1.5 s after phase 2 starts. The rule is the same. Both numbers are in `MLQ` (`hold`, `rock`). Without this the old timing still works, but the drops don't match her hands.
- **The camera pulls back** as it does for the giant Reaper, so fruit look a little smaller on her jar (`MLQ.z:.76` is the closest it may be).
- **The white flag** at the end.

## Files
- `melon-queen.js`: her parts (`MQN`). Needs `NBK` (boss-maestro.js).
- `melon-queen-scene.js`: `MLQ`, `FXS.B_melon`, `ARENA.B_melon`, `BSKYB.melon`, `FXBD.melon`, her place in `FXFR`.
- `melon-map.js`: `MPF.melon`, the run map.
- Clips: `melon-queen-1-entrance.gif`, `-2-idle.gif`, `-3-phase-2-and-rock.gif`, `-4-beaten.gif`, `melon-queen-map.gif`. Pictures: `four-horsemen-side-by-side.png` (The Orchard Queen as she is today), `melon-queen-map.png` (the three stops), `melon-queen-sideways-imitated.png`.
- The Node harness that made the pictures stays in the project folder, not on the branch.

## Wiring
Load `melon-queen.js` then `melon-queen-scene.js` after `fx.js` and `boss-maestro.js`, beside the other boss files. Add both to `index.html`, `sw.js` `CORE` and `fxlab.html`.

**engine.js**
1. `zTgt`: `const z=Math.min(z0,B.melon?MLQ.z:1,(H+ov)/((B.melon?BSKYB.melon:B.helix?...`, so she comes first in that chain, and add `||B.melon` to the `zK=` list.
2. `B_melon` state: add `mh:mlT>0?mlT:null` (seconds until she lets go).
3. Jar start: `if(B.melon)add({x:W/2,y:rad(10)+2,...safe:1});` becomes `mlT=B.melon?MLQ.hold:0;`.
4. Add `let mlT=0,mlR=null;` and `mlTick(dt)`, called first in `bossTick` (in full below). When `mlT` runs out it adds the Watermelon at `y:line0-MLQ.up*W`, `vy:60`, `safe:1`. The rock waits for the Watermelon, sends `fx.ev('mrock',mlR)`, then is added when its time runs out with `vy:420`, `safe:1` and `grace=Math.max(grace,3)`. If the jar is won first, neither comes.
```js
let mlT=0,mlR=null;function mlTick(dt){if(done){mlT=0;mlR=null;return;}if(mlT>0){if((mlT-=dt)<=0)add({x:W/2,y:line0-MLQ.up*W,vx:0,vy:60,l:10,age:0,a:0,safe:1});return;}if(!mlR)return;if(!mlR.go){mlR.go=1;if(fx)fx.ev("mrock",mlR);}if((mlR.t-=dt)<=0){const q=mlR;mlR=null;add({x:q.x,y:q.y,vx:0,vy:420,l:6,age:0,a:0,sp:"stone",lit:1,safe:1});grace=Math.max(grace,3);}}
```
5. `phase2()`: the lines that add the rock and send `mrock` become `mlR={x:bx,y:line+r+4,r,t:MLQ.rock};`.
6. **Saving:** `mlT` and `mlR` are not in the pile save. If the app closes in those seconds the drop would be lost. Either save them (a save version bump) or add the drop at once on load.

**fx.js**
7. After the arena picks its scenes: `if(b0.includes("B_melon"))b0.splice(0,b0.length,"B_melon");`. Without it another boss's place covers hers when they share a jar at Ripeness 8.
8. Take out the old `B_melon` scene (from line 4566), its `ARENA` line (3894) and `melon:3` in `FXBD` (460), or let the new file overwrite them.

**The map**
9. `mapset.js`: replace the whole `MPF.melon=()=>{...};` block and its comment (from line 1973) with `melon-map.js`.
10. `rogue-ui.js` `OVY`: `melon:73` to `melon:66`, or the game over picture cuts the points off her crown.

**Text and the rest**
- `BOSSES.md` "The Melon Queen (final boss)": scene, arena, code. Mention her in `ART.md` if it lists her as built.
- `fxlab.html` card `bmelon`: text and timings are the old ones.
- `boss-snd.js` `melon` (sounds are off now): the moments are the throne up at .7 s, letting go at 2.3 s, the landing about 2.9 s, the sceptre rap, the phase 2 tear, the throw 1.5 s after it, the roar, then the crack, the split and the flag.
- Her tooltips, icon and Conquest profile picture need no change.

## The map
The night of her jar scene: the city under the pale moon, melon rows on two terraces, her white standards on the walls, her war tent, the crowns of those she has beaten, melon guards on the lane.
- **On the walk** she rests with her eyes shut, the arrows folded behind the throne.
- **At the boss stop** her eyes open, the arrows fan out, she raps the sceptre, the guards jump to attention and her crown glints. Then she blinks, looks about and drums her fingers.
- Her head there is the Conquest profile picture's, so the two match. She is drawn for the map, not lifted from the jar scene, so a later change to her jar look does not show here by itself.
- The sceptre is on the other side from the jar's, because on the left it covered the player at the second stop.

## Speed (Node on a server, software canvas, 824 x 1374)
- Standing: .4 ms a frame. Phase 2: .5 ms. Beaten: .6 ms, 12 at worst.
- She draws her coming poses ahead of time, one every third frame, for some seconds after she arrives and as phase 2 starts: 3 to 4.5 ms on average, 45 to 77 at worst. The very first picture of her sky took 236 ms once, hidden by the start of the jar at best. **Look for a stutter there on the Pixel.** If it shows, draw the sky while the shop is open, as the next map is.
- Map: .5 to .6 ms a frame, 6 at worst. The old one was .4 to 1.4.

## Tested
The game's own v1.212.1 code in Node, with the wiring above in memory. Every pose checked frame by frame. Upright at 360x640, 390x844, 411x844 and 412x687. Reduced motion. Ripeness 8 with a second boss (The Lodestone stands in front of her). Winning in the middle of her entrance and in phase 1. The game without the wiring: it runs, but her crown is cut off. The sideways view was imitated by setting its numbers by hand, without its panels. The map: the walk along the whole path, all three stops, the arrival and the game over picture.

## Not tested
A browser, a real phone, the real sideways layout with its panels, PC, sound, saving in the middle of her entrance, and other map players than the cherry.
