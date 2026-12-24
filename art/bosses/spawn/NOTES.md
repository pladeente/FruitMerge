# Spawn, the cane toad: notes for building him in

**Where things stand (25 Dec 2026):** art and notes only, on `claude/overripe-art-pack` in `art/bosses/spawn` since Dee's yes on 25 Dec. Nothing here is in the game. Never merge that branch whole. He is animated: five clips, `spawn-1` to `spawn-5`, and he has a run map and icon. Line references are from v1.209.1 and have moved since, so search for the names.
"Dee" marks what Dee drew or said (24 and 25 Dec 2026). "Suggested" marks a default nobody has agreed to. The first look, before Dee's changes, is in `first-look/` in Dee's project folder, with the drawing itself (not on the branch).

## What Dee decided
- **Spawn**, based on a cane toad. A stage 8 PvE boss. Of the four stage 8 bosses as the Horsemen, he is Famine, "since its literally eating all the fruit".
- He stays big on the rim: grumpy, wide-mouthed, turned a little to the left. Dee likes the look (25 Dec).
- Toxic fumes seep from the glands on his back. **They cover the sky more and more as he gains points.**
- Toxin runs from the rim and pools in the bottom. It must not look like stickers.
- A fruit touching toxin pops and goes down a size, each drop. Each decrease gives him %.
- **The cycle:** Spawn drops eggs into the bottom of the jar, they hatch into tadpoles, the tadpoles become toads, and those toads drop more eggs. "Similar to how cane toads work in Australia as a passive pest."
- **Heaps of them**, like a plague. A toad is about the size of the Cockatoo, a tadpole the size of the Cherry.
- Toads jump from fruit to fruit, shrinking them, and he gains %. **Not every toad has to shrink fruit.**
- **A merge touching a toad stuns it for 3 drops** ("Okay stun 3 drops", 25 Dec). It does not remove it.
- It goes on until the jar is won or is full of cane toads.
- **A stunned look for Spawn himself**, and **when beaten he melts into smaller toads and they hop away** (25 Dec).

## Dee's ideas, not designed yet (25 Dec)
- **A pet for beating Spawn**, "like a green tree frog". Open: what it does, its skill tree, its portrait, and the award that opens it.
- **Rare usables in the bag that stun the Horsemen bosses:** Melon Queen (Conquest), Orchard Queen (War), Spawn (Famine), Reaper (Death). Open: one item each or one for all, how long, and what a stunned boss stops doing. `CLAUDE.md` "To do next" 5 has an earlier note on boss counter usables, unlocked by beating that boss a number of times.
- Spawn's own stunned look is drawn and animated (`l.st`), ready for those items. While stunned he does not lay, drip or fume. His toads carry on, which is suggested, not decided.

## Not settled (all suggested, ask Dee)
| Question | Suggested | Why |
|---|---|---|
| Egg to toad | 5 drops: 2 as eggs, 3 as a tadpole | Every stage is drawn, so you see it coming |
| How often does Spawn lay? | A string every 5 drops, 2 toads from each | |
| How often does a toad lay? | Once, 4 drops after it grows, 2 toads. Not while stunned | Laying again and again fills the jar by drop 20 |
| Does a merge stun eggs and tadpoles? | No | Toads are the ones you fight |
| How many shrink fruit each drop? | 1 in 4 awake toads, at least 1, at most 6 | They turn red-brown with a green throat a drop before, so you can stun those first |
| How much %? | 0.5% for a shrink in the pool, 1% for one by a toad | See the sums below |
| Most toads in the jar | 50. At the limit nobody lays | The plague picture has 48. Nothing removes them, so there has to be a limit |
| Size 1 fruit | Dissolves and gives him the % | |
| Does a shrink score or count as a merge? | No. Fruit that end up the same size can merge as usual, and that merge stuns | |
| Are toads solid? | No. Fruit fall past them and they hop on to the nearest fruit | 50 solid bodies would fill the jar and cost speed |
| Losing | At 100% the run ends, with the jar full of toads and the sky gone. One loss, not two | |
| Safety Net and Phoenix | No help, as with Helix | |
| What do toxin and toads skip? | Rocks, pets, frozen and anchored fruit | As Helix does |
| Phase 2 (not on Dee's page) | He puffs up, the pool rises by half, eggs take 4 drops | Real cane toads puff up at a threat |
| Orchard Queen's jar, Ripeness 8 | Not thought through | |

**The sums for those numbers** (`source/breeding.js`, plain arithmetic, no bot, 4 fruit always in the pool):

| Toads stunned a drop | Toads at drop 12 / 24 | His bar at drop 12 / 24 |
|---|---|---|
| 0 | 4 / 28 | 32% / 105% |
| 1 | 4 / 14 | 28% / 73% |
| 2 | 4 / 8 | 24% / 53% |

So stunning one toad a drop halves the plague, because a stunned toad does not lay. Breeding is touchy: a small change to these numbers moves the end a lot. Keep each as a single value and run the bot, old against new, before release. Finals today, share the bot loses: Reaper 25, Orchard Queen 40, Melon Queen 51 (`BALANCE.md`).
**Watch in the test:** shrinking also makes room and makes matching pairs, so the jar may never fill. The race has to be the danger.

## Look
- Spawn is on the boss grid (4 px a cell). Eggs, tadpoles and toads are on the pets' grid (3 px): Cockatoo 11x18 cells, toad 15x13, tadpole 13 long, Cherry 13 across.
- **Toxin** (`goo` in `spawn.js`): each run is a path with a width. They melt together, are lit as one wet rounded surface, thin to a see-through film at the edge, take the light of what they lie on and throw a small shadow. They start at the glands and follow his shoulder, chin fold and belly. The same tool draws the rim, the pool's skin and the coat on a fruit.
- **Three toads:** idle (brown), about to shrink a fruit (red-brown, green throat, lit eyes), stunned (grey, tongue out, stars).
- Markings from the NT Government and Australian Museum pages: warts, a ridge over each eye, gold eyes with a level pupil, a big gland behind the eye, eggs as black beads in long strings of jelly, black tadpoles.
- The cane field at dusk with a sugar mill far off is suggested, not on Dee's page.

## Animation
| Clip | What plays |
|---|---|
| `spawn-1-entrance.gif` | A hand over the rim, then the other, his eyes come up and look left and right, he heaves himself on to the jar and it shakes. Then the toxin runs down him, over the rim and fills the pool, and the fumes climb. 3.6 s. After that he breathes, blinks, watches the fruit in your hand, and croaks out a string of eggs |
| `spawn-2-eggs-to-toads.gif` | Eggs fall and sink, hatch into tadpoles, grow legs, jump out as toads. Toads hop about, go green, coat a fruit and pop it down a size, lay their own eggs. A merge knocks the toads beside it grey |
| `spawn-3-plague-and-sky.gif` | Nobody fights back: the jar fills with toads and the sky goes. Sped up, with more eggs than suggested, and his bar is driven by hand |
| `spawn-4-stunned.gif` | Drained grey, spinning eyes, tongue out, stars, no drips. Then he shakes it off |
| `spawn-5-beaten.gif` | Shock, his face runs like wax, 56 small toads are standing where he was, they blink, then hop off both ways into the cane. The jar's toads leave too, the pool drains, the sunset is back, and one last toad looks at you before it goes. 5.6 s |

The clips are the game's own code running a jar in Node. The film plays the rule (when eggs hatch, who shrinks, the %), because the game has no such rule yet.

## Run map and icon (25 Dec, `map/`)
Dee asked for the maps to match the bosses. The setting and the gag are suggested, nobody has agreed to them.
- **The Cane Fields at Sundown** (`map/spawn-map.js`, pictures `spawn-map.png` and `spawn-map.gif`): a sugar mill smoking under a peak, a cane train crossing the horizon, cane in flower, cut cane, a rainwater tank, a toad-crossing sign, and a farm dam gone green at the bottom. Young toads hop about, tadpoles swim in the dam.
- **On the walk** he is asleep in the dam, only his back and shut eyes showing. One eye opens a crack every 11 s.
- **At the boss stop** his eyes open, he heaves up out of the water, the toxin runs, the fumes climb and he croaks (up by 1.3 s, settled by about 3 s).
- **Start jar:** his tongue shoots out, sticks to the player, snaps back and he gulps. `go:{dur:1.3}`, passed the same way as the Auditor's and the Mooleywonk's.
- He is his jar art at 4/7 of its size. The file sets `MPF.spawn` when `MPF` exists. Load it after `mapkit.js`, the file with `NBM`, `boss-maestro.js` and `spawn.js`.
- **Icon** (`map/spawn-icon.txt`): 12x12 in the game's own letters, for `PXD.spawn` in `icons.js`.
- **Speed** (Node, 8 px a cell): about 0.5 to 0.7 ms a frame. A new pose costs up to about 80 ms once. They are made one at a time on the walk's last leg, but the first few could still show as a hitch.
- The player never stands on him (checked along the whole path). Not checked in a browser, on a phone or in the game.

## Files
- `spawn.js`: his kit `CTD` (`SPN` is taken in the game). Needs `NBK` (boss-maestro.js). `base({br,sac,mo})` = him without eyes or toxin, `eyes`, `wet(G,p,u,up)` = the toxin at moment p of its loop, `tongue`, `grab` (hands on the rim), `grey`, `toad(o)` = all of it. Small sprites in `SM` through `small(c,name,x,y,P,flip)`. `goo`, `eggs`, `coat`, `pop`.
- `spawn-plague.js`: the class `PLG`, every egg, tadpole and toad: where they are, how they move, which picture. Suggested numbers sit in one place, `PLG.R`. `drop()` = one of the player's drops has landed, `stunAt(x,y,r)`, `leave()`.
- `spawn-scene.js`: `FXS.B_spawn`, `ARENA.B_spawn`, `BSKYB.spawn` 1.2, `FXBD.spawn` 6. Loads last. What it reads and the events it wants are at its top.
- Pictures: `spawn-three-stages.png`, `spawn-plague.png`, `spawn-eggs-to-toads.png`, `spawn-beside-other-bosses.png` (made with `source/spawn-scene-still.js`).
- `source/`: the Node scripts. `film2.js` films a jar, `run3.sh`, `run4.sh` and `r3.sh` have the commands for the clips, `cost2.js` times it. `rig2.js` patches the game in memory only.

## Speed
His whole scene, tick and draw, in Node on a software canvas at 2x (`source/cost2.js`):

| | Average ms a frame | 95 in 100 under |
|---|---|---|
| Settled, no toads | 0.5 | 1.2 |
| 50 toads, bar 60% | 2.9 | 4.5 |
| 50 toads, bar 95% | 2.5 | 5.6 |
| Stunned, 50 toads | 2.1 | 2.3 |
| Beaten | 1.9 | 4.8 |

- The standard is about 5 ms. **Not measured on a phone.**
- In the first seconds after he arrives he makes his pictures ahead of time, one every third frame (`jobs`), 5 to 20 ms each here with one of about 70 ms. That could show as a small stutter on a phone. If it does, spread the jobs wider or start them on the map screen.
- The fumes are put together on a small canvas 8 times a second, not every frame.

## Wiring, when it is time
- `rogue.js`: `BOSS.spawn` with `fin:1` puts him in the depth 8 draw (`RG.fin`), a fourth beside the Queens and The Reaper. Name, text, icon, map, almanac, awards.
- `engine.js`: `zTgt` (`B.spawn?BSKYB.spawn`, and `||B.spawn` in `zK=`), state `B_spawn` with `...hd`, the fruit, toads, tadpoles and eggs, his bar where Helix's is drawn (line 892, and `b2` on line 88), `wide.js` 100 for his bar sideways. Toads, eggs and stuns have to be in the pile save, which may need a save version bump.
- `CLASH`: Helix, The Grandmaster and The Negative use the same bar place. As a final he only meets another rule at Ripeness 8.

- Events the engine has to send: `spdrop` (a drop has landed), `splay` (he lays), `spmerge {x,y,l}` (scenes do not hear of merges today, only `jaEv` does), `spgain` (his bar went up). In the film the plague decides who shrinks. In the game the engine should decide and tell the scene, so the save and seeds stay right.

## Not done
Phase 2 art, the losing scene, sounds, sideways phone, PC. Pictures and clips were made with the game's own code in Node, checked at 412x687, 390x760 and 360x560 and once with reduced motion on, not in a browser or on a phone.
