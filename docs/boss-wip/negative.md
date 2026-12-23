# The Negative (id `neg`): handover

Status: claimed, art read, mechanics listed to the user on 23 Dec, waiting for their go. No game code yet.

Art (never commit it): `art/bosses/the-negative*` on `origin/claude/awesome-heisenberg-64yxr6`, icon `b_negative` in `art/icons/boss-icons.js` on `origin/claude/overripe-art-pack`. There is no map for it in `art/maps`: one has to be drawn.

Found while reading the code:
- Phase 2 in the game starts at half your target (`engine.js` `J.p2`), not a third as the art notes say.
- `up()`, the merge loop and `rgEv` fire pets, coins, counters and charm growth all through the engine, so its side should be its own small pile and physics next to `fr`, scored with `RG.score` and a cut-down `rc()`, never `snap`/`load` of the live pile.
- Equal scoring per drop means it wins: from half way it gets 3 drops to your 2. Measure with `tools/bot` before settling its aim.
- Losing the race goes through `ro.fail`, as running out of drops does.
