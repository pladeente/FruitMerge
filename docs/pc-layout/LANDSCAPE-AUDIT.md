# Landscape audit (the user, 24 Dec 2026)

Why: "It seems like there is *a lot* of errors and over sites throughout this thing." The sideways screens were checked as still pictures and against Duet's drawings, never in motion and never against what the upright screen does. The faults the user then found in minutes: New run opened the runs list in a tiny upright box, the crate opening was far too big, the reels had lost their frames, "Pick one, free" on a crate that was paid for. All were in plain sight on a first run.

## How to work

1. Go through the areas below in order, one at a time. Play each as the user does, by taps, at **411x844 touch with Screen direction on Horizontal** (`TNO=2;trnRe()`. 1 is Vertical: easy to test the wrong one). **Always with `deviceScaleFactor` 2.625** (the Pixel's: the layout snaps to whole device pixels, so 1 or 2 give other sizes). Then 844x411 and 667x375 (small), and once with Left hand on (`LFT=1`), UI size Large and the biggest text size.
2. **Film it, do not photograph it** (script below), next to the same thing upright. For every screen ask: does it open where it was tapped from, does it say something true, is anything the upright one shows missing, does anything overlap, get cut off or sit in a big empty panel, can the text be read on a phone, does every button work, does Back go where it should, and does each animation run at the right size and place.
3. **Write every fault down here first** (under its area), then plan the fix, then fix it at its cause. One fault means the whole of that area is looked at again.
4. A fault seen upright too is fixed there too, but upright layout, PC, Classic and Wild do not change.
5. Tick an area only after a full pass over it finds nothing. Commit after each area. At the end: upright jars compared pixel for pixel with main, random play with the phone turning, all bosses, no page errors.
6. Do not build drawings 17 to 33 in the audit (that is the next task). An undrawn screen only has to open full height, read well and work (`wuPlain`).

## Areas

- [x] **Main menu:** Continue, New run, Runs, Daily run, every icon, the award card, the notices and update banners. With no run, one run, four runs.
- [x] **New run:** jars, Ripeness, locked jars, seed entry (the keyboard turns the page), the Daily tab.
- [x] **Your runs** (`wuRuns`, new in v1.209.1, not drawn by Duet: the user to judge).
- [x] **Map:** the walk, taps on each stop, contract, skip ticket (what it pays), curses, Orchard Queen, endless.
- [x] **A jar:** the start banner, slider, Drop, aiming in the jar, combo and score pop-ups, fever, warnings at the line, every tool in use (tap to pick a fruit, swap, slice, the Slingshot), the Bag, pets, pause, quit and continue.
- [x] **A boss jar:** intro, moves, phase 2 and 3, defeat, side bars and special HUDs (The Negative, Grandmaster, The Maestro), for all 43.
- [x] **Jar cleared:** the count-up, boss and final boss versions, award and unlock pop-ups over it, few and many pay lines.
- [x] **Crate:** all crate kinds, voids, blocked picks, leaving it, coming back from Run Info mid-crate, tapping to stop a reel.
- [x] **Shop:** buy, buy when full, swap, sell, reroll, lock, crates, upgrades, seeds, specials, tickets, held items, no money, a fusion being made.
- [x] **Item card and skill tree:** every kind of item, long texts, learning, choosing a favourite, Back.
- [x] **Run Info:** all tabs, from a jar, the map, the shop and a crate, and back again.
- [x] **Game over and You win:** score count, share, revive, new run, daily result.
- [x] **Options:** every tab, from the menu and mid-run. Every setting changes at once and stays.
- [x] **Undrawn screens:** Profile, Edit profile, Sign in, Leaderboard, daily board, Almanac (every tab, an open entry), Skins, What's new, Report bug.
- [x] **Over everything:** toasts, award banners, keyword pop-ups, tips, the tutorial from start to end, turning the phone on each screen, reloading on each screen.
- [x] **Words:** every sentence on every sideways screen is true in every state it can show in.

## Fixed in the audit (24 Dec, on `claude/dreamy-wozniak-c0xj3u`)

- **Main menu:** the What's new button said "New" (now News); Daily run had lost its jar, Ripeness and time left; Your best was nowhere; an award whose reward did not fit beside its name dropped it without a word (now after the text, all 236 awards measured); with no award left the column sat too high.
- **New run:** the picker's tab said "Your run", like the saved runs (now New run, sideways only); the Daily tab's buttons covered its text and Full board; long jar texts were cut (every jar at every Ripeness measured. Large UI with Large text still scrolls one or two lines on the longest).
- **Your runs:** with all four slots full the items vanished from every card.
- **Map:** the map picture was 160 cells high of 269 on a Pixel, now 240 (the panel beside it gave up 19 cells). The Run map, Jar skipped and every other undrawn screen between jars stood on a bare page with an empty jar's outline: they now get the full-height panel (`wuPlain` covers a run too). Two rewards (Hall Pass) or a long one were cut off on the skip card (every ticket measured). The Back under a contract hung over the edge.
- **Run map, upright too (a real bug since v1.162):** it still said "Pick what you get" and offered both tickets. A tap on the second skipped the jar, gave nothing and left you on the map. Now the second is void there as well, and with a Hall Pass or a Skip Voucher it goes to the tickets.
- **A jar:** on a small phone (667x375) a build with 10 charms, a full Orchard and a full Bag left no room for Drop: `pxPaint` threw and the whole layout stopped, with every panel in the top left corner. The charms now stand closer together when the rows would not leave room (`wdCols`). 12 of the 19 jars showed a second, faded frame beside the real one (the backdrop is the jar's art at 1.18 times, and its pillars are off the screen only upright): it stops at the rim now (`jaBgD`). "Tap a fruit" stood on the screen twice. Played: every tool, every pet, every jar, fever, the line, item cards, pause, quit, reload and continue. A dev run skips Game over on purpose (`rgEnd`): test that screen with `RUN.dev=0`.
- **A boss jar** (all 43 driven through arrival, moves, phase 2, defeat; 12 mini bosses; the special HUDs on the small phone and left handed): The Padlock's chains, lock and key were missing altogether (`fxLockSync` measured from `#pw`, which has no box sideways: use `offsetParent`). Slime Mould's forest stopped just past the jar (`yard` in `boss-slime.js`, now through `fxPad`). The red rule box showed only the phase 2 half ("It drops 2 of them.") and never phase 3: it now keeps the rule and adds "Phase 2:" (`wdBoss`). "JAR CLEARED!" ran under the right column and lines covered each other: floating text stays inside the gap, a line goes under one it would cover, a new COMBO replaces the last (`drawFloats`). The Auditor's tag ran into the curse icons.
- **Jar cleared:** the lower half was empty (tiles, flames and pay rows now take the height to spare), flames in a short box were a solid white band (`ovkGo`), You win! had the run score and both buttons below the fold (now the same page: Run score tile, Bank score, Crate then go deeper), award pop-ups covered the buttons (they drop in from the top on every sideways page).
- **Crate:** item text was small on empty cards and a long fusion's text was cut off, because it was sized while the reels spun, with the picture out of the layout (`wuCrFit` measures the card at rest, text up to 12.5 cells, a long text puts the picture beside the name). Text that still scrolls shows a small arrow. The "Swap for" pop-up cut off the fourth charm (`.swb` kept its upright 78 px, in the shop too).
- **Shop** (about 790 random taps, no errors): with 7 or 8 charms on the shelf (Shelf upgrades, the Market jar) tiles and names overlapped (small tiles, names on two lines); with 9 slots Continue covered Run Info; on a short screen (Large, big text) the item box covered the bottom prices and the Bag ran off the screen (`lo` in `wuShopD`, `sq` in `wuCol`); a ready fusion said "For your bag."; item text up to 12 cells.
- **Size of everything** (v1.210, the user with Balatro beside it): see `ARCH.md` "Mobile landscape", Sizes. All screens shot at the new size on the user's setup, 667x375, left hand with Large, and Small; about 1,660 random actions with the phone turning, no errors; upright compared element by element with main on 13 screens, unchanged. The areas ticked above were first checked at the old size.
- **Shop and map after the user played v1.210** (v1.211, 25 Dec). The user: the shop's size and text are really good, but it should go from the top of the screen to the bottom, with the kinds clearly apart; recipe text too small; the map screen unorganized, and its ladder of bosses climbed while you travel down. All done. A shop with the item's text on a pop-up card and the build in a row along the top was built and dropped before release (commit `v1.211: the sideways shop laid out again`): do not bring it back unasked. Checked at four sizes, by taps through the tutorial's shops, and about 1,900 random actions with no errors.
- **The boss card in a jar** (the user, 25 Dec): Keep playing covered the second curse and the page behind was flat grey, on every boss. It has its own sideways layout now (`wuBossM`, section 12 of `wide-ui.js`), measured on all 129 boss and phase combinations at three setups. Every page opened from a paused jar has the darkened jar behind it (`wuInJ`), menu pages the fruit wallpaper (`wuPap`), pages in a run the depth's map.
- **Item card and skill tree:** all 357 charms, Orchard items and fusions in the shop and in a jar, 19 trees with 183 skills: nothing cut.
- **Run Info, Options:** every tab from every place it opens from, every setting changed and reloaded. No faults beyond the grey page behind.
- **Game over and You win:** the longest boss rules were squeezed to tiny text (the picture gives them room now, `wuOver`). Every boss, every way to lose, the daily, a deep endless run, the title picker, submit (outside requests blocked), the leaderboard, retry.
- **Forms:** Report bug's Send, Create account's button and Edit profile's Done were below the fold.
- **Over everything:** the tutorial played from start to end (26 cards) at three setups and upright. Its card covered the tools it points at, on a small phone, with Large, and on every upright phone (`wuCoach`); "Buy the Charm Crate" stayed up over the opening crate. Upright too: with several awards in a row the last one was gone after 64 ms (`toastTick`). 31 keyword pop-ups, the longest toasts and their cards, turning on 17 screens and back, a reload at 6 stops: no other fault.
- **Words:** How to play put the tools under the jar, the Orchard at the top right and Run Info under the jar, all false sideways (reworded so they hold both ways). The tutorial's last card sent you to the Rogue screen, gone since v1.159. How to play's row of fruit was squashed flat sideways (drawn before the page widened, `wuLater` draws it again).
- **Undrawn screens:** their text was about a third too small when opened sideways, right only after a turn (`tzSet` measured the panel before it widened). A second Back under the page is hidden, the arrow does it.

## Seen, left for item 0b (the screens not built yet)

- The other tabs of Run Info keep the upright look, and the tab list moves when one is tapped (drawings 22 to 26).
- With Large UI and Large text together, the three longest item cards in a jar (`keep`, `hunter`, `sanct`) scroll 3 to 5 px.

## Fixed so far (v1.209.1)

- Crate opening sized by the window's height. Reels: frame, bulbs and icons at the right size, the border no longer gives the rarity away, a fusion's reel centred, one or two picks in the middle, a fusion's part names at normal size.
- "Pick one, free" is now "Pick one", upright too. New run opens the jar picker, Runs opens the list. Your runs has its own layout. Undrawn menu screens fill the height.

## Filming script

While the page is turned, `getBoundingClientRect` gives turned coordinates (`turn.js`) but Playwright taps and `elementFromPoint` want the real ones: x = clientWidth - y, y = x. 

Serve the repo on 8123 first (`CLAUDE.md` "Run and test"). Turned frames need `convert x.jpg -rotate -90`, then `montage` a sheet of about 18 frames at 660 px each.

```js
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),c=await b.newContext({viewport:{width:411,height:844},deviceScaleFactor:2.625,hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await c.newPage(),F=[];p.on('pageerror',e=>console.log('ERR',e.stack));
await p.goto('http://localhost:8123/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(700);
await p.evaluate(()=>{const s=document.querySelector('#spl');if(s)s.remove();for(const k in LOCK)PF.d.unlocked[k]=1;TNO=2;trnRe();const R=RG.new('classic',1);R.dev=1;R.ch=['magpie','goose'].map(id=>({id}));R.coins=90;rgStart(R);RUN.depth=4;RUN.jar=0;rgGo();});
const cd=await c.newCDPSession(p);cd.on('Page.screencastFrame',f=>{F.push([f.metadata.timestamp,f.data]);cd.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{});});
await cd.send('Page.startScreencast',{format:'jpeg',quality:80});
await p.evaluate(()=>{RUN.at='crate';RUN.crate=RG.crate(RUN,'gold','shop');rgCrate(1);}); /* what to film: use taps where a tap would do it */
await p.waitForTimeout(8000);await cd.send('Page.stopScreencast');F.forEach(([t,d])=>fs.writeFileSync(`f-${String(Math.round((t-F[0][0])*1000)).padStart(5,'0')}.jpg`,Buffer.from(d,'base64')));await b.close();})();
```
