# Helix (id `helix`): handover

Status: done 23 Dec, on `claude/hopeful-curie-9orupy`, not on main. The user has not judged it yet. The rule, scene and code are in `BOSSES.md` "Helix".

## At release (the release window)
- `LOG` entry, version, `sw.js` `CACHE` (`CORE` already has `./boss-helix.js`), `META.bhelix` in `fxlab.html` from 'next' to the version, tick Helix (14) in `CLAUDE.md`, add `boss-helix.js` to its script list.
- Shared lines the other boss branches also touch: `BSKYB` and `lost` in `core.js`, the `why` lists and game over reason in `rogue-ui.js`, `CLASH` and the boss count in `rogue.js` and `RULES.md`, `fxLv`, the HUD bar and the Phase 2 tag in `engine.js`. `'%'` was added to the pop-up font (`PXFB`, `icons.js`).
- With The Grandmaster in as well: his bar and hers use the same place under yours, `CLASH` keeps them apart.

## Tested 23 Dec
- Every fruit interaction and tool on the list, alone and on a Sticky fruit. All 16 starting jars, the Orchard Queen pair (Helix and The Storm), 5 charms, 412x839, 360x740 and 360x640, the map, Almanac, game over and the lab card: no page errors.
- About 3 ms a frame headless (mean), 6.7 ms on the frames that restamp her (12 a second). The Reaper is 3.3, the Queen pair 7.5.
- Art audit (every root state, the win and the defeat at 2x): fixed roots cut to stubs while stunned (they now hang limp), a root that stayed stone grey if she grabbed again right after, brown corners left on the hillside at 100%, and the dead tree popping out at the end.
- Final numbers: 5, 6 and 7% a drink (the user's 4, 5 and 6 were rough: she only won 12%). Aim of 1 jar in 4 met: 26%.

Art (never commit it): `art/bosses/helix*` and `art/maps/helix-map.js` on `origin/claude/awesome-heisenberg-64yxr6`, icon `b_helix` in `art/icons/boss-icons.js` on `origin/claude/overripe-art-pack`.

Found while reading the code:
- Only Petrify and Medusa turn a fruit to stone, so the spec's one counter is missing from most runs.
- Phase 2 starts at half your target (`RG.p2at`), so she has 4 roots at most before it (one more at 20% and 40%).
- Starving by the second (the viewer's 3%) lets the player wait her bar down to nothing: count it in drops.
- Her score has to be sizes, not points: points grow with the build and the depth. The Grandmaster's bar works that way (`boss-rival.js`, `BOSS.rival.t`, branch `claude/serene-gates-ipxhh0`).
- Estimate if she is ignored, size 3.5 fruit, 24 drops, phase 2 at drop 12: 21 from drinks, 14 from New life, 52 in phase 2, 87 in all. Not measured.

## Settled with the user (23 Dec; their numbers are rough, tune with the bot)
- Genuinely difficult. Aim: she wins about 1 jar in 4 against the bot. First depth 4. Never paired with The Grandmaster. No warning before a grab.
- Her bar is a percentage. Each drink, and once more in New life: size 1 to 4 +4%, 5 to 7 +5%, 8 to 10 +6% (tuned up to 5, 6 and 7). Minus 5% for each drop she holds nothing.
- A root takes the biggest of the 3 landed fruit nearest its tip. Never rocks, pets, Watermelons, bouncy fruit or a Ghost still sinking.
- On taking it: Boom -5%, Thorny -2% and she drops it, gold +2%, Wildcard or Chameleon +2%.
- A rock dropped on a root: she drops the fruit. A blast by a root: she drops it and loses 2%, unless the fruit is Sticky.

Code facts: a Boom explodes 1.3 s after landing and a Thorny turns plain at its first fruit contact (`thX`), so she can only take either on the drop it lands. A bouncy fruit turns plain after 4 bounces.

The user's go (23 Dec): "Sure, but again, I do want her to be difficult." Build with this list and the big-merge counter:
- A merge touching a held fruit that makes a fruit at least as big as it tears the root off. Stone frees everything (Sticky too) and stuns her 3 drops.
- Magnet pulls a held fruit of its size free; Black Hole takes held fruit too; Heavy and Anchored are never taken, Lead Weight on a held fruit tears it free; Charged -2% and she drops it; Mouldy -2%, kept; Glass shatters in her grip, no gain; Frozen never taken, one landing by a held fruit makes that root skip its next drink; Balloon not while floating; Double Yolk drinks twice; Overripe grows while held; Candied and Pollinated +2%; Brittle still crumbles; Seedpod drops a Cherry when taken; double variants follow the active half; Coin, Glowing, Treat, Slippery plain; Golden Apple as gold; Evil Cherry as a rock. Sticky holds against everything but stone.
- She goes for a Boom or a Thorny first on the drop it lands (bait). A Thorny landing on a held fruit pricks her too.

## Placement test (24 Dec, every boss on the same saved jars)

- Jars lost in % at depths 1 to 7: 8, 4, 10, 21, 35, 54, 60 (mean 27.4). The old bosses' mean is 12.3.
- First depth now 4, suggested 4. Details: `BALANCE.md` "Boss placement".
