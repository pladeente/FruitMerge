# The Grandmaster: wiring notes for Claude Code (19 Dec 2026)

Nothing here is in the repo yet. Copy `grandmaster.js` and `grandmaster-scene.js` into `art/bosses/` in the repo, then wire them in as below. Code locations are from main as of 18 Dec 2026 (v1.183.5).

## Who he is
A two-hundred-year-old porcelain chess automaton in a green brocade coat and a powdered wig, sat behind an inlaid walnut chess cabinet in a candlelit exhibition salon. He doesn't fight you. He plays against you, in your own jar, with a scissor arm that reaches over the rim. Polite, cold and smug: "Your move." "Touché." "Check."
- Intro: dark and still. A key winds (tk tk tk), the gears start, his head lifts, his eyes snap open, he bows and presses his chess clock. The candles light one by one.
- Phase 2 (CHECK.): his right eye goes red and sparks fly from his chest.
- Defeat (4.2 s): his gears jam and spit, his head drops, his jaw falls and his wig pops off and sails away. The cabinet door creaks open: a mouse in a tiny powdered wig was running a wheel inside all along.

## The rule (new: a rival who scores, and Black fruit)
A race, not a handicap. Black fruit are a new fruit type: lacquered ebony with a gold crown.
- Every 3rd drop he drops a Black fruit the size of the one you just dropped. He aims at his own Black fruit of that size if he has one, else between your best pair to block it.
- Two Black fruit merging make a Black fruit and score for HIM, on his own bar under yours.
- One of your fruit merging with a Black fruit of its size is a capture: the new fruit is yours and the merge scores ×2.
- If his bar reaches his target before yours does, he wins the jar.
- Phase 2: he moves every 2nd drop, and when two Black fruit merge, every fruit of yours touching the new one at its size turns Black (it flips, like Othello).
- When he is beaten every Black fruit turns back into a plain one.
- Countdown badge: "Move in N", then "His move" while his arm is out.

## Background
A candlelit exhibition salon: an oxblood damask wall, walnut wainscot, a velvet valance with gold fringe, two tall gilt mirrors, heavy drapes tied back with gold cord down both edges, and a brass three-candle candelabrum either side of him on clawed feet. The candle flames are three drawn frames each. He drums the cabinet with his fingers while he waits and his chess clock ticks on whoever's side is running.

## Zoom
A normal boss. He sits above the rim; his arm reaches down into the jar.

## Files
- `grandmaster.js`: the cell rasteriser. Exposes `GM` (body poses, head, cabinet, arm and hand, the mouse, colours).
- `grandmaster-scene.js`: adds `ARENA.B_rival`, `FXBD.rival=4.2` and `FXS.B_rival`. The scissor arm is drawn on the boss grid each frame from elbow to hand.
- `grandmaster-viewer.html`: stand-alone preview. Its inline script is the reference version of the rule (his aim, his move timing, capture and flip). Not part of the game.

## index.html (and fxlab.html)
After `<script src="fx.js"></script>` add `art/bosses/nb-kit.js` (once), `art/bosses/grandmaster.js` and `art/bosses/grandmaster-scene.js`. Add them to the sw.js cache list and bump CACHE.

## engine.js
1. A fruit flag `bk` (Black). Draw Black fruit with the scene's own lacquer look (the scene draws over a fruit flagged `bk`), and keep `bk` through `snap()`/`load()`.
2. His move: count drops; on the 3rd (2nd in phase 2), wait 0.45 s, then start a move `mv={x,y,l,t:0}` and `fx.ev('gmove',{x,l})`. At `t=0.75 s` he lets go (wait while a fruit is in the way), spawn the Black fruit, `fx.ev('gdrop',{x,y,l})`.
3. On a merge: both `bk` → new fruit `bk`, points go to `his` not to your score, `fx.ev('gscore',{x,y,l,pts})`. One `bk` → plain fruit, ×2 points, `fx.ev('gcap',{x,y,l})`. In phase 2 after a Black merge, flip touching fruit of the same size to `bk` and `fx.ev('gflip',{p:[[x,y,r],...]})`.
4. A second bar: `hisT` is his target (the viewer uses about 43% of yours). If `his>=hisT` first, the jar is lost.
5. Live state, next to `B_queen` in fxLv: `B_rival:{p:!!B.rival,ph,done:!!done,on:jd>0,mv,nl,his,hisT,cap,...hd}`.
6. On a merge of size 6 or more, `fx.ev('big',{x,y,l})`.

## rogue.js (BOSS table)
```
rival:{n:'The Grandmaster',d:'Every 3rd drop he drops a Black fruit. Black merges score for him. Beat his score.',d2:'He moves every 2nd drop, and his merges turn your fruit Black.',min:..., q:...}
```

## Checked
- Every mode rendered headless at 412x839 and checked at 2x: entrance, waiting, his move, his merge, taking his, phase 2, beaten (the wig and the mouse).
- Fixed on 19 Dec: the candle flame picked its frame with `f%3`, which went negative for the left candles and threw on about a third of frames (in the game that would skip the rest of the frame and look like flicker). Now `((f%3)+3)%3`. Re-rendered every mode after the fix.
- Scene-only frame time: median 1.2 to 2.9 ms, 95th percentile 4.9 ms.

## Not checked
- Not tested in the real game: his target needs the run bot (too low and he wins on luck, too high and he never matters).
- Engine wiring above is a plan, not tested.

## Rework, 18 Dec (Dee's review: bosses must punish and be able to win, more movement)

This section overrides the rule above where they differ.
- **Rule:** taking a Black fruit back (your fruit merging into one of its size) gives you the fruit but the merge scores **nothing** (was ×2). If his bar fills before yours he wins the jar: the engine ends the jar as lost. Live state gains `won:1`; badge "Checkmate".
- **He wins:** `s.wn` in the scene: CHECKMATE (red, the jar shakes), his eyes burn, his hand sweeps across your jar on the scissor arm (open, sparks), then a deep bow and "GOOD GAME." The viewer mode "He wins" shows it.
- **Movement:** `s.mx` (cells): his cabinet glides along the rim. With a move pending he rolls toward its x (×0.35, ±20 cells); otherwise he rolls to a new spot (±16) every 5 to 8 s (3 to 6 in phase 2), leaning forward (`bow` 1) with a hand raised (`lh` 'gest') while he rolls or plays. Body, cabinet, elbow, hand rest, wig flight and sparks all add `s.mx`.
