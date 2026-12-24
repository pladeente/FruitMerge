# The four Horsemen profile pictures (24 Dec 2026)

Art only: nothing here is wired into the game. On `claude/overripe-art-pack` with Dee's yes (24 Dec); adding it to the game waits for Dee's go. Line numbers are from v1.210.
Dee's line-up and award: beat that boss 5 times to open its picture. Names on the pictures are the horsemen's.

| id | Name | Boss (key) | Moon, for the horse | Carries | What moves |
|---|---|---|---|---|---|
| `h_conq` | Conquest | The Melon Queen (`melon`) | white | the crown | her eyes slide across, she blinks, a shine runs along the crown |
| `h_war` | War | The Orchard Queen (`queen`) | red | two crossed swords, as she sends two bosses | the blades glint, embers rise, her mouth opens and the bark cracks glow |
| `h_fam` | Famine | Spawn (not in the game yet) | black | scales | a cherry lands on the pan, his tongue takes it, the empty scales swing |
| `h_death` | Death | The Reaper (`reaper`), his new look B, mouth shut | pale green | the scythe, his crown of keys | a cold light runs down the blade |

One set: the same moon behind every head, the same 16 frames of 120 ms, and all four pairs of eyes flare on the same frames (`HRE`).

## Files
- `horsemen.js`: `HRS`, the four pictures in the `AVD` code format (32 cells, `d(px,f)`), plus helpers `HRE`, `HRM`, `HRP`. None of these names is used in the game.
- `horsemen.gif`, `horsemen-beside-current.png` (88 and 44 px next to four pictures already in the game), `horsemen-every-frame.png`.

## Wiring in, when Dee says go
1. `icons.js`: `kit.js` (`PFA`) and `AVP` from `../pictures.js` above `AVD`, once for this set and the other 31 pictures. Then the helpers, and the four `HRS` entries into `AVD` (drop `n`).
2. `rogue.js` `COS.pf`: `h_conq:{n:'Conquest',a:1}`, `h_war:{n:'War',a:1}`, `h_fam:{n:'Famine',a:1}`, `h_death:{n:'Death',a:1}`.
3. Awards in `ACH`: the game already counts wins for each boss (`S['boss.reaper.win']`, used by Cheat Death), so for example `of:5,pg:S=>S['boss.melon.win']||0,on:'run jar',t:(R,d,S)=>(S['boss.melon.win']||0)>=5,un:'pf.h_conq'`. Wins from before the award would count at once unless a new counter is used: that is Dee's call.
4. Famine waits for Spawn: add `h_fam` with him, or show it locked through `SOON`.
5. The Reaper in the game still has his old look, so Death matches him only once the redraw is in.
6. The release steps in `CLAUDE.md`.

## Checked
Every frame at 7 to 10 px a cell and at 44 px. The four were drawn by the game's own `avB` and `avE` (edits in memory only) in Node. Not checked in a browser or on a phone, or inside each profile frame.
Spawn's slime was being redrawn by another task, so it is left off him here.
