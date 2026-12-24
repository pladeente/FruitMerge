# PC and Steam plan (23 Dec, a proposal, nothing built)

## Where the PC version stands (checked at 1600 x 900)
- The game is a phone column up to 480 px wide. On that window about 70% of the screen is empty.
- The shop's awning runs across the whole window while the shop stays phone width.
- The jar has keys (arrows or A and D to aim, Space to drop, 1 to 4 for tools, P or Esc to pause). Menus, the shop and the map need a mouse.
- No controller support, no fullscreen button, no hover cards: you click an item to read it.

## Step 1. A real wide layout (the biggest win, needed for everything else)
Used when the window is wide enough. Phones held upright keep today's layout.
**Pictures and notes: `docs/pc-layout/LAYOUT-NOTES.md`, read its first table before building.** It has separate layouts for PC, Steam Deck (the same one for Xbox, PlayStation and Switch) and mobile landscape (the user, 24 Dec). The user approved the PC look on 23 Dec and the mobile landscape jar on 24 Dec. Build it only when the user asks. **Also the user, 24 Dec:** Paring Knife and Hibachi change from a swipe to a quick slice on a button press on every device, upright phones too, with a switch in Options to go back to the swipe (same notes, "Tools that need a swipe or an aim"). **And, 24 Dec:** weather goes across the whole screen, not only the jar (same notes, "Weather goes across the whole screen"). **And, 24 Dec, approved:** in mobile landscape a slider moves the fruit and a button drops it, and with the Slingshot on a stick takes the Drop button's place (same notes, "Thumb controls").
- **Middle:** the jar at full height, with bosses and scenery filling the sides instead of black bars.
- **Left panel:** charms, Orchard and bag, with their names, always in view.
- **Right panel:** target, Mult, next fruit, drops, tools with their key on them, coins, Run info.
- **Shop:** a full width stall, every section open at once, no scrolling.
- **Skins, Almanac, leaderboard, Options:** the new frame made wider, with cards in 2 or 3 columns.
- The physics and jar size do not change, so scores stay fair against phones on the same boards.

## Step 2. Mouse and keyboard
- Hover an item to see its card. Click still works.
- Every menu usable with arrows, Enter and Esc. A visible outline on the chosen button.
- Tab or I opens Run info, R rerolls, a key list in Options with keys you can change.
- Fullscreen button and F11.

## Step 3. Controller
- Stick or d-pad aims, A drops, B goes back, X and Y and the bumpers for tools, Start opens Run info.
- Button pictures that match the controller in use.
- Built on step 2, as both need every menu to work without a mouse.

## Step 4. The desktop app
- Electron with `steamworks.js`: the same files the website uses, so one game to maintain. It runs offline.
- Windows first, then Linux for the Steam Deck. A Mac build needs Apple signing, so later.
- Steam achievements from the 254 awards, Steam Cloud for the save, the overlay, and "Playing: depth 5" in the friends list.
- To decide: Steam login beside today's accounts, or today's accounts only.

## Step 5. The store page and release
- US$100 fee a game, paid back once the game earns US$1,000. At least 30 days between paying it and release.
- Valve reviews the store page and the build before release. Put the page up early as Coming soon to collect wishlists.
- Steam Deck: letters at least 9 px tall at 1280 x 800, 12 recommended. Some of today's small labels need checking against that.
- Steam asks whether art, sound or writing that players see was made with AI, and shows the answer on the store page. That question needs an honest yes where it applies.
- Needed from you: a capsule image set, 5 or more screenshots, a trailer, a price, tax and bank details.

## Order
1. Duet bosses and new unlockables, as already planned. A Steam release is stronger with them in.
2. Step 1, after you approve a drawing of the wide layout.
3. Steps 2 and 3 together.
4. Step 4, and pay the fee then so the 30 days run while testing.
5. Step 5.

Steps 1 and 2 help the website straight away, so they are worth doing even if Steam waits.

## To decide
1. Free with the website still up, or paid on Steam? If it is paid, what does the free website version leave out?
2. Shared leaderboards with phones, or a PC board? (Suggested: shared.)
3. Do Classic and Wild come along? (Suggested: yes, as extras.)

Sources: [app fee](https://partner.steamgames.com/doc/gettingstarted/appfee), [onboarding](https://partner.steamgames.com/doc/gettingstarted/onboarding), [releasing](https://partner.steamgames.com/doc/store/releasing), [Steam Deck checks](https://partner.steamgames.com/doc/steamhardware/compat), [AI disclosure](https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/), [steamworks.js](https://www.npmjs.com/package/steamworks.js). Check the fee, the wait and the review steps again when step 4 starts.
