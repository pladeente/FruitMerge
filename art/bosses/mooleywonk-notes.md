# Mooleywonk: wiring notes for Claude Code

Dee's hand-drawn boss (18 Dec), made into code and reworked the same day from his notes ("more murky and mysterious... lurking in the shadows, a mystery and urban legend"; "you don't even need to see him eat it, the fruit can just be dragged to behind the jar and just go missing"). The art and rule are final (Dee, 18 Dec); not wired into the engine yet. Files:

- `mooleywonk.js` (`MWK`): the sprite core. The head face on (12 hair frames, 4 mouths, agitated, limp, pale), swimming both ways (each drawn, not mirrored), the flat silhouette, a kelp ribbon, and the coil that winds round a fruit. One pixel a cell, outlined, painted from fixed palettes; `paint` takes `shade` 1 or 2 to draw him in shadow (every tone stepped down, no teal glints, no white teeth).
- `mooleywonk-scene.js`: `ARENA.B_moo`, `FXS.B_moo`, `FXBD.moo=3.4`. The murky Hawkesbury river bottom, the lurking silhouette behind drifting silt, the peeks, the grabs, the swim-across, phase 2 and the defeat.
- `mooleywonk-viewer.html`: the private preview (Whole fight, Lurking, Watching eyes, Watching head, Grab wall, Grab rim, Grab far side, Dropped too quickly with the odds in the corner, Swim across, Phase 2, Beaten).
- `mooleywonk-*.png`: contact sheets (wall, rim, far, quick, peekE, peekH, cross, p2, dead, lurk, sil the silhouette at 2x, scr839 the 412 x 839 screen, v-quick and v-fight from the viewer, the sprite sheet).

## Who he is

The Hawkesbury River monster (the Mooleywonk or Moolyewonk): a long eel-like serpent with humps and glowing eyes, said to tip over canoes, seen in glimpses and never caught. Dee's drawing makes him a shaggy mass of long kelp hair with two eyes peering out. He is played as an urban legend: you almost never see him whole. Most of the time he is a faint shape in the murk; when he takes a fruit it is usually just a lock of kelp out of the dark, sometimes with two eyes in a patch of shadow, and the fruit is dragged out of sight. Face on, he only shows in shadow (the peek, phase 2's roar, the defeat).

The arena is the river bed: dark brown-olive water, dim light shafts, drifting veils of silt that he slides into and out of, sandstone ledges, hanging roots, two oyster-lease posts, a drowned gum, far ribbon weed, near weed in front of him, a mud floor with a dark crack each side, a school of bream, and a mud bed in the jar.

## The rule

- **Grab odds (Dee, 18 Dec): they rise with the fruit he is still holding.** A fruit counts as held from the catch until he has dragged it out of the jar (`T_DRAG`, 1.0 s after the catch).
  - Phase 1: 1 in 6 when he holds nothing, 1 in 3 when he holds one, 1 in 2 when he holds two or more. It stays at 1 in 2 until every held fruit is out of the jar, then drops back to 1 in 6.
  - Phase 2 (Dee, 18 Dec): 1 in 3, 1 in 2, 2 in 3.
  - This is the "dropped too quickly" rule: a player who isn't watching and keeps dropping loses more fruit.
- **Rolled at the drop**, so the scene can gather the dark before the catch. On a hit, fire `fx.ev('mwarn',{x,y,ty,side})`: `x,y` the drop point, `ty` where the catch happens (45% of the way from the jar top to the top of the pile), `side` -1 if `x` is left of the jar's middle, else +1. The scene picks how he takes it (`st`: `wall` 45%, `rim` 30%, `far` 25%, rarely the same twice running): a lock through the wall on the near side, a lock hooked over the rim from behind the jar, or a lock from the far wall with no face at all. A wall grab shows his eyes in the dark about half the time, a far one about a third. The engine can force one with `st` and `eyes` (the viewer does).
- **The catch:** when the falling fruit reaches `ty`, take it out of play (it never lands or merges) and fire `fx.ev('mgrab',{x,y,r,l,side})`. From then on the scene draws it: the lock lashes out (0.14 s), winds round (to 0.34 s), tugs (0.42 s), drags it out of the jar (to 1.0 s: through the wall into the dark, or up over the rim and down behind the jar), and the dark thins away (to 1.9 s). No eating: the fruit just goes missing (Dee). A burp of one bubble rises after.
- **Several at once:** each grab is its own lock (`s.gs`); two or three can be working at once.
- **Combo (Dee):** a grab does not reset the combo. It only takes the fruit out of play, so the combo lapses on its own timer if nothing merges in time; a charm that lengthens the time between merges for a combo keeps it alive. The fast-drop odds are the counter to playing on autopilot.
- **Phase 2 deduction:** the grabbed fruit is scored as if two of it had merged (`tri` of the size made, times the current Mult, the sum a real merge would get), and that sum is taken off the jar's score as a red minus pop. Never below 0. Phase 1 takes nothing off: the fruit is simply lost ("Taken!").
- **Swim-across:** every 6th drop in phase 1 and every 4th in phase 2 (Dee: fine), after the drop, he drifts slowly across the upper jar for 4.5 s, in shadow: `fx.ev('mcross',{dir,dur:4.5})`, `dir` +1 left to right, alternating. A drop made while he is across is always taken, as soon as it enters the jar: fire `mgrab` with `cross:1` (no `mwarn`). It tangles in his hair and he carries it off. Counts as held. A countdown badge on the boss slot shows the drops left to the next swim-across (`G.g.cnt()`).
- **Big merge:** `fx.ev('mbig',{x,y})` on a merge of size 6 or more: he cuts a peek short.

## Wiring

- `index.html` and `sw.js`: add `art/bosses/mooleywonk.js` then `art/bosses/mooleywonk-scene.js` after `fx.js`, add both to `CORE`, bump `CACHE`.
- `core.js`: `BSKYB.moo=1.1` (the wide boss sky; the camera pulls back as he hides).
- `rogue.js`: a `BOSS` entry `moo` (name Mooleywonk, rule text: "1 in 6 falling fruit is taken. More while he holds fruit. Phase 2: 1 in 3, and its score is taken off yours."), its depth band, the boss icon (`ICN`) and the portrait.
- `engine.js`: the roll at the drop with the held count, the catch at `ty`, removing the fruit, the held list (catch time + 1.0 s), the swim-across counter, the phase 2 deduction. Feed the scene through `fxLv`: `B_moo:{p,ph,done,on,hx,hy,hr}` with `hx,hy,hr` the held fruit (his eyes follow it).
- The scene's hooks: `bg0` the river, the silhouette, the silt veils and near weed (behind the jar); `bg` the peeks, the dark behind the rim for rim grabs and the fruit slipping down behind the jar, phase 2, beaten; `back` the jar's mud bed and the back half of a coil; `front` the swim-across, the caught fruit, the locks, the dark clouds at the wall (clipped to outside the glass) with eyes, bubbles and silt.
- `mpeek {x,v}` is for the viewer only; in the game he watches by himself every 10 to 17 s (7 to 14 s in phase 2), as two eyes in a patch of dark (45%) or his crown in shadow.

## How it is drawn (Dee's standards)

- Every pose is its own cached frame drawn by `mooleywonk.js` on the 4 px boss grid. Nothing is squashed, split or rotated. The swim is drawn both ways.
- The hair drifts like weed in 12 stepped frames at 6 fps (9 fps in phase 2), a seamless loop. The lurk path is a seamless 36 s loop. The dark clouds grow and shrink in 3 stepped sizes with 3 churn frames.
- The eyes are drawn live a cell at a time and follow the held fruit or the fruit he is after; they blink, go orange in phase 2 and hollow when he is beaten.
- The locks are rebuilt at 12 fps steps; positions snap to the grid.
- Static parts (the river, the near weed's 6 frames, the silt veils, the jar bed) are cached once per size.
- Frame time headless: 1.3 ms a frame on average through a fight with three overlapping grabs, a swim-across and phase 2 (the Kraken measured about 5.5 ms the same way).

## Audit (18 Dec, rework)

Checked on contact sheets at 1x to 3x, at 412 x 687 and 412 x 839:
- Lurk: the silhouette is a faint shape behind silt veils and weed, with two dim glints now and then; it was invisible at first (raised from 38% to 72% of a tone a breath darker than the water) and the silt veils were dark blocks (now light silt).
- Watching: two eyes open in a patch of dark behind the rim and follow the held fruit; or his crown rises in shadow.
- Wall grab: the dark gathers outside the near wall, eyes open, the lock coils through the glass, wraps, drags the fruit into the dark, the dark thins, a bubble rises. The cloud first spilled dark cells onto the glass (now clipped to outside the wall).
- Rim grab: a hooked lock rises from behind the rim, wraps, hauls the fruit up and it slips down behind the jar.
- Far grab: a long wavy lock from the far wall above the pile, no face; it first came from the bottom corner over the pile (moved).
- Dropped too quickly: three locks at once, the odds in the corner go 1 in 6, 1 in 3, 1 in 2, then back.
- Swim-across in shadow; a drop tangles in his hair and he carries it off.
- Phase 2: bursts up in shadow, eyes orange, the locks go red-brown. Beaten: rises dazed, eyes hollow, sinks; the river fades with the sky.
