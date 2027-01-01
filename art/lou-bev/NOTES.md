# Lou and Big Bev (1 Jan 2027, animated)

Dee, 1 Jan: "1 in 9 in fine, do the animations now", then "I already found faults. Look at the arms and hands": **every arm is redrawn** (see "The arms"). **Art only: nothing in the game uses it and no game file is changed.** Never merge this branch: `art/` on main would be published by Pages. Copy the files over instead. Drawn against v1.302 with the kit of the other four (`tools/tygar/kit.py`).

**How often (Dee's answer): Lou joins the shared roll (`WHOD`, 1 depth in 12) like the others, with no weight of her own.** That is about 1 full run in 9. Bev the same.

> **Lou's arms are the third set, approved by Dee ("Yes, animate her", 1 Jan).** The earlier two were thrown out. Every pose, both bowls and both clips have the new ones. Bev has not changed since.

| File | What it is |
|---|---|
| `lou-art.js`, `bev-art.js` | `LOUA` and `BEVA`: every picture, in the format of `tygar-art.js` (P, R, F, A, S, W). 328 and 283 KB before zipping |
| `lou-bev-lines.js` | `LOUL` and `BEVL`: the lines, laid out as in `lines.js` |
| `clip-*.mp4` | The whole visit of each, sideways and upright. Lou 102 s, Bev 58 s |
| `shots-*.png`, `moods-*.png`, `map.png` | Stills out of the clips, every pose by name, the map figures |
| `lou-ticket.png`, `lou-ticket-24.png` | "Lou O's U" as a bag icon. The grid for `PXD24` is `ICON` in `src/ticket.py` |
| `cast-six.png`, `lou-1-meeting.png` to `bev-2-seeds.png` | The stills Dee said yes to, with the new arms |
| `src/` | The Python. `python3 export.py ..` (75 s) draws the two art files, `python3 clip.py lou s out.mp4` a clip (`bev`, `u`), `python3 moods.py ..` the pose sheets, `python3 ../../../tools/tygar/audit.py ../lou-art.js` the edge check |

**Dee's own:** the minigame idea, what 1, 2 and 3 good pulls let you choose, no locked charms, swap or ticket, the name "Lou O's U", her coming back by ticket, the rhymes on Lou, Bev's trade and the + and -. **Suggestions:** both names, every line but the one marked, all numbers and timings, the gags, and what is marked below.

## The pictures, in order (12 ticks a second)
Sizes as Tygar's: portraits 136x114, close-ups 270x144 and 161x306 with 12 spare cells every side, map 18x17. `near_s/u` is what stands behind them as they talk.

### Lou
| Shot | Pictures | Ticks |
|---|---|---|
| 1. The dunny, shut | `bare_s/u` with `hut_shut` on top at its `A` (upright: 109 less across, 7 less down) | 14, then 18 of shaking: 1 cell left and right |
| 2. The door opens | `hut` and `glow` in place of `hut_shut` | 6 |
| 3. Up she pops | `near_s/u` (the same place, drawn in one), `S.rise` | 9 |
| 4. The talk | `talk`, `tip`, `idle`, `gag` (she takes a fly off the air), `laugh` | The talk, as the others |
| 5. Leans in | `opencoat`, `openidle`, then the game's own zoom | As the others |
| 6. The flush | `close_s/u`, below | Three pulls |
| 7. The charm | The Almanac as a picker, then `hand` (43): cheeks fill, out comes her tongue with it. The icon sits at `W.spit` in the portrait on the pictures `spit` and `spitb`. `handidle` while she talks, `handend` | |
| 8. The ticket | `note`, `notetalk`, `noteidle` | |
| 9. Back by ticket | `near_`, `rise`, then `note` from tick 5, `notetalk` with the line `back`, then the picker | |
| 10. Goodbye | The line `bye`, then `S.bye`: waves, lets go of the plunger (`let1`, `let2`, the glove wide open), sinks, her tongue comes back for the plunger, the redback waves. No line over it: set `byeT` past the end | 108 |

Moods: `sale`, `nosale`. After no good pull, zoom out on `no3`, not on `open`: she is not smiling.

**The flush.** `W.s.bowl` and `W.u.bowl`: middle of the bowl x, y, and how wide and high the water is (half of each). From the back: `close_`, the face patch, `waterN` (the loop `swirl`), `zoneN` (the gold, N = 0, 1, 2 for the three pulls, shorter each time; `h` caught, `m` missed), the 24 icon of what you flush, `foam`, `hands`, `pin`, `pull1` and `pull2` (`close_pull`), `roll` at `W.rolls` for each good pull.
- The thing goes round at .72 of the water's size. Its speed in the clip: 9, 12, 15 degrees a tick. `W.zone`: where the gold starts and ends, in degrees, 0 to the right.
- **Hit or miss: the red bead (`pin`, 9x9, its middle at 4, 4).** It runs round the china level with the thing, at `W.rim` (middle x, y, and half its width and height), and the gold runs out over the china to meet it. The middle of the bead on the gold is a good pull, off it is a miss, with nothing either side. At the back of the bowl (sine under -.86) it is drawn behind the thing. The gold is at the FRONT of the bowl (90 degrees is the front): 62 to 116, 69 to 109, 75 to 103, clear of her yellow glove.
- **Her hands: `hands` goes on top of the water, the gold and the thing, and under the bead.** Without it the moving water cuts her fingertips off. Both hands stay on the seat: when Pull is pressed the chain comes down by itself (`pull1`, `pull2`).
- Each good pull sinks it 6 rows (draw the icon cut short at the bottom). At the end, with 1 or more: in to the middle, `gulp` (`hole0` to `hole3`, 64x26, middle at 32, 13). With none: `spout` (40x50, foot at 20, 46) throws it back up.
- Faces: `close_talk`, `close_good`, `close_bad`, upright also `eye_blink`, `eye_wide`, `eye_left`, `eye_right`. The redback: `close_pal`, `close_poke`, tap at `W.pal`.

### Bev
| Shot | Pictures | Ticks |
|---|---|---|
| 1. Her family runs in | `near_s/u` with `dad` and three `chick` at `W.kin`, coming from the right, hopping | 28 |
| 2. The ground shakes | The whole picture 3, -2, 2, -1 cells down, three times. They jump | 27 |
| 3. Up she comes | `S.rise`, a last shake on `thump2` | 13 |
| 4. The talk | As Lou's. `gag`: she flicks up a quandong and swallows it | |
| 5. She eats it | A picker of your Orchard items, then `eat` (52). The item's 24 icon goes at `W.toss` 0 to 3 in the portrait on `eat1` to `eat4` (1 tick on `eat4`, then it is down) | |
| 6. The tray | `opencoat`, zoom, `close_s/u`, below | |
| 7. Goodbye | The line `bye`, then `S.bye`: she sinks, her family turn round and go, one chick stays for the last quandong. `byeT` past the end | 99 |

**The tray.** `W.pockets`: ten corners, Strawberry to Watermelon. `W.pocket[0]` sideways and `[1]` upright say where each thing goes inside one: the fruit, the level, `minus`, `plus`, the +2.
- `plus`, `minus`: also `d` (pressed) and `g` (nothing to do), 16x14, drawn 1 cell up and left of the place.
- She spits the seeds out one by one (`close_spit`, `seed` at `W.seeds`, 9 apart). One is gone for every + and back for every -.
- Plant: the buttons go, `grow` (`sprout0` to `sprout3`, 11x14) for each level given.
- Faces: `close_talk`, `close_good`, `close_bad`, `close_tap` (her claws), upright eyes as Lou's. The chick behind the tray: `close_pal`, `close_poke`.

### The zoom, since v1.302.1
The clips were made with the older zoom. The game's new one (`npZoom`) wants the same point of the face in the portrait (`W.face`) and in the close-up (`W.chin`). `W.chin` is in the files, `W.face` is not. Worked out from the drawings, to try first:

| | sideways | upright |
|---|---|---|
| Lou | `[59,65]` | `[58,59]` |
| Bev | `[61,68]` | `[71,69]` |

They stand on the bottom edge of the screen, as everybody does now. `W.pad` is only needed if their backgrounds are drawn bigger.

### The map
`map_idle`, `map_psst`, `map_tip`, `map_go`, `map_gone`, as `npMap` wants them, and `map_gag`. Bubbles, in the letters of `npBub`: LOO is `['a...aaa.aaa','a...a.a.a.a','a...a.a.a.a','a...a.a.a.a','aaa.aaa.aaa']`, YUM is `['a.a.a.a.a...a','a.a.a.a.aa.aa','.a..a.a.a.a.a','.a..a.a.a...a','.a..aaa.a...a']`.

## The arms
- **Lou** (`src/lou.py`, from `bend` down), built as Tygar's: the sleeve is the side of her coat, from the collar out and down to a low elbow. Only the forearm and the hand come forward: cuff, wrist, hand. Resting on the roll, pointing, holding the ticket, waving, and the glove on the plunger or wide open. At the bowl (`seat_arm`, `seat_hand` in `src/close2.py`) she leans on the seat with both hands.
- The plunger's stick runs on down below her fist. Her hand on the roll stops short of the redback.
- **Bev:** feathers to the elbow, elbows on the cloth, a scaly forearm, a fist with three toes and a thumb round the handle, whose end comes out below. On the tray her sleeves come out of her coat to the claws.
- The redback sits on the edge of the seat in the close-up, both ways up. Its cut-off roll is gone.

## Lou, a green tree frog
1. You pick what goes in: one of the next boss's two curses, or a piece of Spanna's junk (suggested). It goes round the bowl. Pull as it crosses the gold. Three pulls, each faster and the gold shorter, about 12 seconds. One button: tap, click or A.
2. The good pulls set how high you can choose:

| Good pulls | You can choose |
|---|---|
| 0 | Nothing, and it comes back up (suggested) |
| 1 | 1 Common charm |
| 2 | 1 Common or Uncommon charm |
| 3 | 1 Common, Uncommon, Rare or Cursed charm |

3. **Assumed, to confirm:** one good pull or more also gets rid of what went in.
4. The Almanac opens as a picker, charms only, what you can not have greyed out. She hands it over.
5. No free slot: swap one of yours for it, or take the ticket, which keeps the level you earned. Used from the bag, she comes back and the picker opens.
- Nothing bad to flush: the same game for the charm alone (suggested).
- Nothing is staked, so it stays clear of the gambling rule in `docs/characters-plan.md`.

### Against the code (v1.302), to settle when built
- **The bag only counts items** (`R.bag`, a number by id). The ticket has to remember 1, 2 or 3: a field of its own on the run (a bump of `RV` and a migration in `RG.saved`) or three ids.
- **A full bag** (3 pockets, 4 with Tote Bag) has no room for the ticket either: then only swap, or throw a bag item out.
- **The Common bag item IOU (`us_iou`) is already in the game.** The names are close. The picture is made unlike it on purpose.
- **Tygar is repaid from a bar at the top of the shop, not from the bag.** The ticket can work from the bag on the map and in the shop (`bagNo` in `bag.js`).
- No usable is Legendary yet. Keep the ticket out of the shop's stock (`RG.usPick`) and the Scalper's goods, so that only Lou gives it.
- Locks: `PF.lk('ch.'+id)`. Out: fusions, Legendary, Orchard items, voided charms. A charm already held: follow the shop's rule for stacks.
- Six Cursed charms exist and a shop slot has one about 1 time in 700, so 3 good pulls is the surest way to get one. Strong, not measured with the bot.

## Lou's lines
| When | Line |
|---|---|
| Meeting | Yoo-hoo! I'm Lou, I run this loo. What can I flush for you? |
| Meeting, again | Back in the queue? Good on you, says Lou. |
| Nothing to flush | Nothing to chuck in the loo? Pull the chain for me, would you? |
| Good pull | Woo-hoo! Straight down the loo! |
| Second good pull | That's two! Ripper view from the loo. |
| Third good pull | Strewth, all three went through! Anything common to rare, or cursed, for you. |
| Bad pull | Ooh, boo. That one never went through. |
| No good pulls | Pee-yew. It's come back up to you. |
| Choosing | Have a good look through. Which one will it be, blue? |
| Handing it over | Good as new. Just don't ask where it's been, will you? |
| No free slot | No room for something new? Swap one, or take a note from Lou. |
| The ticket | Here's a Lou O's U. Keep it dry, whatever you do. |
| Back by ticket | You want to use Lou's O U? Go and choose! *(Dee's)* |
| Leaving | Toodle-oo! Mind the redback in the loo. |

## The ticket
A torn sheet of loo paper, her writing as a purple scribble and her wet green hand for a signature. No words on it: `docs/icon-style.md`. The name and "You can choose up to Uncommon" go on its card.

## Big Bev, a southern cassowary
She swallows one Orchard item for good. Its rarity sets the seed levels:

| Common | Uncommon | Rare | Fusion I | Fusion II |
|---|---|---|---|---|
| 3 | 4 | 6 | 8 | 10 |

Rests on `rogue.js`: a first seed level costs 3 coins (`SDC`), an Orchard item 4 to 5, 5 to 6, 8 to 9, 12 and 15. So about twice what the item's price buys in first levels. All on one fruit is worth more (6 levels from nothing cost 48 in the shop). Not run through the bot.

- Ten fruit, Strawberry to Watermelon (Cherry has no seed). Nothing counts until Plant is pressed, and it waits until every level is given out.
- She can not come when you hold no Orchard item: her turn goes to another, as the others do.

## Bev's lines
In `lou-bev-lines.js`, all suggestions. In the clip: hello, seeds, plant, bye, no.

## Checked
- **Lou, all 65 poses, at five times size,** each arm followed from collar to fingertip. Put right on the way: the ticket floated off her hand as it came up, the lines on her palm looked like a face, a waving finger was cut by the edge, the redback jumped off its roll as the plunger went.
- **Lou's clips, both ways up,** first shot to last as strips of 3 or 4 pictures a second, and 16 single frames at full size: going round on both sides, good pull, miss, the hole, all missed, handing over, ticket, back by ticket, letting go, sinking, the zoom. Put right: the moving water cut off her fingertips. Not every frame.
- **Bev, all 56 poses,** in the round before. Her art file is the same, byte for byte.
- The clips are played from `lou-art.js` and `bev-art.js` themselves, so the files open and every loop has its pictures. Both are valid JavaScript (`node --check`).
- `audit.py`: no open outlines but the fly and the paper ticket (meant), and Bev's feathers, whose outline is another dark colour.
- **Not checked: the real game** (no browser here to run it in), a phone, speed, a full-screen PC, Reduce motion, sounds (there are none), the strength of anything.
- The two pickers and the cards with words in the clips are stand-ins.
- Weakest: sideways, most of the chain is above the picture and only its red handle shows, and the map figure of Bev is busy at 18 cells.

## The prompt for Claude Code
```
Add two map characters, Lou (a green tree frog) and Big Bev (a cassowary), from the branch claude/project-thread-hxuned, folder art/lou-bev. Read its NOTES.md first: it has the order of the shots, where each picture goes, the rules, the lines and the code clashes. Copy the files you need, never merge that branch.

- Follow npc.js and tygar.js. Both join the shared 1 in 12 roll with no weight of their own. Bev can't come when I hold no Orchard item.
- Lou: three pulls. 1 good lets me choose a Common charm from the Almanac, 2 up to Uncommon, 3 up to Rare, or Cursed. Nothing locked (PF.lk), no Legendary, no fusions, no Orchard items.
- No free slot: swap, or her Legendary bag ticket "Lou O's U". It must remember 1, 2 or 3 good pulls in the run save (bump RV, add a migration). Using it from the bag brings her back to choose. If the bag is full too, only swap.
- Only Lou gives the ticket: keep it out of the shop and the Scalper. There is already a bag item called IOU, so make sure the two can't be mixed up in the text.
- Bev: she eats one Orchard item for good and I share out seed levels with + and -: Common 3, Uncommon 4, Rare 6, Fusion I 8, Fusion II 10. Run the bot on these and on Lou's 3 pulls, and tell me if either is too strong.
- Ask me before you build: does one good flush also get rid of the curse or junk I put in?

Test both upright and sideways, and show me before anything goes to main.
```
