# The Sky Whale: wiring notes for Claude Code (19 Dec 2026)

Nothing here is in the repo yet. Copy `skywhale.js` and `skywhale-scene.js` into `art/bosses/` in the repo, then wire them in as below. Code locations are from main as of 18 Dec 2026 (v1.183.5).

## Who it is
An ancient humpback that swims above a sea of clouds at dawn, so old that an island with a tree and a little shrine has grown on its back. It isn't cruel. It breathes on your fruit and they fill with air and float. Slow and gentle: a blink, a blow now and then, the fin and tail beating slowly, birds going past.
- Intro: it rises out of the cloud sea, cloud spraying off its back, and blows.
- Phase 2 (the whalesong): its scars glow, an aurora comes up high in the sky, and it sings: rings come out of its mouth.
- Defeat (4.6 s): one low song, its eye closes and it sinks into the clouds. The island on its back breaks up and falls, and every balloon in the jar goes down.

## The rule (new: Inflated fruit that float)
Inflated is a new fruit state: the fruit swells into a balloon with a knot and a string.
- Every 4th drop it blows a breath of air down into the jar, and the fruit you dropped swells into a balloon. The breath leaves the blowhole as soon as the fruit is in the jar and reaches it 0.45 s later.
- Inflated fruit float up to the top of the jar and stay there. They never count as over the line.
- Two Inflated fruit of a size merge into a bigger Inflated fruit for ×2.
- An Inflated fruit and a plain one of its size merge with a POP into a plain fruit (normal points), which falls.
- Phase 2: every 3rd drop, and every 6th drop it sings: for 2.2 s the song lifts every plain fruit in the jar (gentle upward pull), then they fall back.
- Countdown badge: "Air in N", "Breathing" while the breath is out, "Song in N" in phase 2 and "Singing" while it sings.

## Background
A dawn sky above a sea of clouds: deep indigo overhead to peach at the cloud line, stars that blink out, long pink streaks of high cloud, a low sun on the left that rises a little through the fight, far and middle cloud banks that drift as seamless strips, birds far off. The whale swims in the near cloud bank, which hides its belly. In phase 2 a green-teal aurora sways high up.

## Zoom
It is the biggest of the five (the whale spans 103 cells). Use the big-boss zoom like the Orchard Queen: add `float:1.1` to `BSKYB` in core.js, and in engine.js `zTgt` add `B.float?BSKYB.float:` before `BSKY` and `||B.float` to the `zK=` hold so the camera doesn't snap back while it sinks.

## Files
- `skywhale.js`: the cell rasteriser. Exposes `SWH` (body with eye and jaw states, tail and fin poses, the island with its crumble stages, the spout, clouds, colours).
- `skywhale-scene.js`: adds `ARENA.B_float`, `FXBD.float=4.6` and `FXS.B_float`.
- `skywhale-viewer.html`: stand-alone preview. Its inline script is the reference version of the rule (the breath, the float, the pop, the song). Not part of the game.

## index.html (and fxlab.html)
After `<script src="fx.js"></script>` add `art/bosses/nb-kit.js` (once), `art/bosses/skywhale.js` and `art/bosses/skywhale-scene.js`. Add them to the sw.js cache list and bump CACHE.

## engine.js
1. A fruit flag `inf`, kept through `snap()`/`load()`, and a per-fruit gravity scale (the viewer uses `gs=-0.55` for a balloon, `-0.3` for a plain fruit during the song, `1` otherwise). The physics step multiplies gravity by `gs`. The top of the jar is a ceiling for fruit with negative gravity.
2. The line check skips `inf` fruit.
3. The breath: count drops; on the 4th (3rd in phase 2) mark the dropped fruit, set `air={x,y,t:0}`, and at `t=0.45 s` set `inf=1`, `fx.ev('winf',{x,y,r})`.
4. On a merge: both `inf` → new fruit `inf`, ×2, `fx.ev('wpuff',{x,y,r})`. One `inf` → plain fruit, normal points, `fx.ev('wpop',{x,y,r})`.
5. Phase 2: every 6th drop, `song=0`, `fx.ev('wsong',{})`; for 2.2 s every plain fruit gets `gs=-0.3`.
6. When it is beaten, clear every `inf` and set `gs=1`, `fx.ev('wdefl',{p:[[x,y,r],...]})`.
7. Live state, next to `B_queen` in fxLv: `B_float:{p:!!B.float,ph,done:!!done,air,song,...hd}`.

## rogue.js (BOSS table)
```
float:{n:'The Sky Whale',d:'Every 4th drop its breath fills your fruit with air and it floats. Two balloons merge for x2.',d2:'Every 3rd drop, and every 6th drop its song lifts the whole jar.',min:..., q:...}
```

## Checked
- Every mode rendered headless at 412x839 and checked at 2x: entrance, waiting, the breath, balloons and POP, phase 2 (aurora, the song lifting the pile), beaten (sinks, the island crumbles, the last blow). The tail curls up so the flukes sit above its back and the whale fits the zoomed sky.
- Scene-only frame time: median 0.5 to 1.0 ms, 95th percentile 1.6 ms.

## Not checked
- Not tested in the real game: the zoom and where the near cloud sits against the rim on a real boss jar.
- Balloons stacking at the top could crowd the drop spot. If they do, cap the number of Inflated fruit or let the top ones pop.
- Engine wiring above is a plan, not tested.

## Rework, 18 Dec (Dee's review: bosses must punish; the jar stays still and the whale moves round it)

This section overrides the rule and scene above where they differ.
- **Rule:** a balloon only merges with a balloon of its size, for normal points (no ×2); it never merges with a plain fruit (no POP). Balloons press up under the line (`ceil` at the jar top), so the pile has less room. Phase 2's song lifts the whole pile (every plain fruit) up against them for 2.2 s, and whatever is over the line counts.
- **The jar stays still:** the cloud layers no longer stream past (that read as the jar flying); they drift slowly with the wind (0.25, 0.4, 0.55 cells a second). The jar stands on a mountain top: `FXS.B_float.crag(g)` draws two rocky peaks either side of the jar and the summit under it, out of the cloud (seen in the game's side strips).
- **The whale swims round it** (`swim(u)` in the scene, a 33 s loop from cycle time 5.2 after the entrance, 25% faster in phase 2): cruises left to right behind the jar, high (u 0 to 11); spyhops on the right (13 to 19.5: rises, looks at your fruit, looks down at the pile, blinks, sways, sinks); cruises back right to left, low, and sinks into the cloud (20.5 to 29.6); its flukes rise out of the cloud on the left and slide down (29.2 to 33).
- **New drawn poses in `skywhale.js`:** every side-view part takes a facing (`body({f:-1})`, `fin(p,F)`, `tail(p,F)`, `isle({f})`), drawn with the light still from the upper left and baked mirrored; `SWH.spy(o)` the spyhop head (eye open/down/closed/glow/sad, lean -1..1 redrawn per lean, jaw, p2 scars, fin wave 0..2); `SWH.fluke(f)` the flukes going down (0 rising, dark tops; 1 up, pale undersides with this whale's own black patches; 2 sliding down, tips curled).
- Breath and song come from the blowhole and mouth of whichever pose is up (under the cloud: the cloud over it). Beaten: it glides to the middle if it is in view, or surfaces there first, then sings low and sinks (`FXBD.float` 5.6 s).
- Viewer: `skywhale-viewer.html` regenerated (mode "Its swim" plays the whole loop).

## Second rework, 18 Dec (Dee: the balloon is already the Balloon Vine, a positive; the whale gave ×2 with no way to lose)

Overrides the rule parts above. The swim, the crags and the still jar stay.
- **Rule: Clouds.** Every 4th drop (3rd in phase 2) its breath blows a Cloud into your jar at the x where your fruit fell (`c.air` flies from the blowhole for 0.45 s, then a body `cl:1` of size 2 spawns just inside the jar top, gravity ×0.8). A Cloud never merges (`canMerge` false), swells one size every 2nd drop up to 6 (`CMAX`), and counts as over the line like any body. A merge whose new fruit touches a Cloud bursts every Cloud it touches and scores **nothing** (`merged` returns 0). Phase 2: every 6th drop the song swells every Cloud a size. Beaten: every Cloud rains away (`wrain`).
- **Art:** `FXS.B_float.cloudF(c,f,t,Q)` draws a Cloud over its body: lumps lit peach-white from the upper left, a flat slate base, a sour little face, a drizzle (two frames), puffed up for 0.25 s after it swells; cached per size. The engine should draw it in place of the fruit.
- **Events:** `wcloud`, `wgrow`, `wclear` (a burst, with rain and "PFFT."), `wsong`, `wrain`. The balloon events and `balloon()` are gone.
- Viewer modes: Its Clouds, Bursting a Cloud.
