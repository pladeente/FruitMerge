# The screens, part by part

Written by `source/spec.js` from `layout/`. Cells, at 1920x1080 (480x270 cells). `x, y` is the top left corner in the window. "Held to" is the side a part keeps its distance from. Read `README.md` first.

## 01. Main menu

`screens/01-main-menu.png`. Opens from: The first screen. Code: `menu() in app.js`.

**Other states:** No run saved, and signed out: picture 32. A challenge waiting: a fourth button, picture 33. Nothing new: no New! flags or counts. No award left: the award panel goes.

**Keys:** ↑ ↓ ← → = Move, Enter = Select, F11 = Fullscreen.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| logo | 22, 30 | 248 x 58 | top left |  |  | `WLG, logo.png`. 2 cells a dot |
| run card | 26, 102 | 200 x 66 | bottom left |  | `data-a="rcont"` | `menu(), .rgc`. Focus starts here. With no saved run: Rogue, one line of text and Start |
| new run | 26, 172 | 64 x 24 | bottom left |  | `data-a="rstart"` |  |
| runs | 94, 172 | 64 x 24 | bottom left |  | `data-a="rnew"` |  |
| daily run | 162, 172 | 64 x 24 | bottom left |  | `data-a="mdly"` |  |
| almanac | 26, 200 | 47 x 21 | bottom left |  | `data-a="almanac" data-f="menu"` |  |
| scores | 77, 200 | 47 x 21 | bottom left |  | `data-a="scores"` |  |
| skins | 128, 200 | 47 x 21 | bottom left |  | `data-a="looks" data-f="menu"` |  |
| shop | 179, 200 | 47 x 21 | bottom left |  | `data-a="budsh" data-f="menu"` |  |
| options | 26, 225 | 64 x 21 | bottom left |  | `data-a="opts"` |  |
| how to play | 94, 225 | 64 x 21 | bottom left |  | `data-a="howto"` |  |
| quit | 162, 225 | 64 x 21 | bottom left |  | (desktop app only) |  |
| profile | 356, 6 | 118 x 32 | top right |  | `data-a="soprof" data-f="menu"` | `menu(), .mpf`. Signed out: the name line reads Profile, with "Sign in to play with friends" above it |
| inbox | 319, 6 | 33 x 32 | top right |  | `data-a="soin" data-f="menu"` |  |
| award to earn | 286, 42 | 188 x 36 | top right |  | `data-a="awc"` | `atkGo (app.js)`. A new one every 7 seconds; left and right step through them. Hidden when none is left |
| what's new | 352, 82 | 122 x 20 | top right |  | `data-a="news"` | The New! flag shows until the page has been opened |

## 02. New run

`screens/02-new-run.png`. Opens from: New run (`rstart`). Code: `rgSetup in rogue-ui.js`.

**Other states:** Longest jar text: picture 34, the text scrolls. A locked jar shows its award in place of Start. Ripeness not open yet: dark and cannot be pressed.

**Keys:** Q E = Tab, ↑ ↓ ← → = Jar, 1 8 = Ripeness, Enter = Start, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `rgSetup, rgSlots (rogue-ui.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 79 | left | 27 cells a tab here; they close up to fit 3 in the height | `data-a="rsut"` |  |
| jars | 112, 36 | 195 x 206 | left | takes the spare width: 4 across here, a jar at least 42 wide; scrolls when the rows do not fit | `data-a="rjar" data-j, locked data-a="rjlk"` | `rgSetup .nrg, jarPic` |
| chosen jar | 312, 36 | 148 x 206 | right | fixed width; the height follows the window |  | `rgSetup .nrp` |
| chosen jar: ripeness | 319, 161 | 134 x 17 |  |  | `data-a="rstake" data-s="1" to "8"` | One press for each Ripeness in place of the two arrows. The ones this jar has not opened are dark |
| start | 318, 210 | 136 x 26 | bottom right |  | `data-a="rbegin"` |  |

Other buttons: All 2 rules `data-a="rrul"`.

## 03. Your runs

`screens/03-your-runs.png`. Opens from: Runs (`rnew`, `rslots`). Code: `rgSlots in rogue-ui.js`.

**Other states:** Empty slot: slot 4. Delete asks first: picture 35.

**Keys:** Q E = Tab, ↑ ↓ ← → = Run, Enter = Continue, Del = Delete, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `rgSetup, rgSlots (rogue-ui.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 79 | left | 27 cells a tab here; they close up to fit 3 in the height | `data-a="rsut"` |  |
| slot 1 | 112, 36 | 171 x 100 | grid of 2 x 2 | both ways | `data-a="rcont" data-s="0"` | `rgSlots .rgc` |
| slot 2 | 288, 36 | 171 x 100 | grid of 2 x 2 | both ways | `data-a="rcont" data-s="1"` | `rgSlots .rgc` |
| slot 3 | 112, 141 | 171 x 100 | grid of 2 x 2 | both ways | `data-a="rcont" data-s="2"` | `rgSlots .rgc` |
| slot 4 | 288, 141 | 171 x 100 | grid of 2 x 2 | both ways | `data-a="rsnew" data-s="3"` | `rgSlots .rgc` |

Other buttons: Delete `data-a="rsdel" data-s="0"`, Delete `data-a="rsdel" data-s="1"`, Delete `data-a="rsdel" data-s="2"`, New run `data-a="rsnew"`.

## 04. Daily run

`screens/04-daily-run.png`. Opens from: Daily run (`mdly`). Code: `dlyTab in rogue-ui.js`.

**Other states:** Run saved: Continue. Already played: the button is disabled and says so. Signed out or offline: the board shows its one line of text.

**Keys:** Q E = Tab, Enter = Play, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `rgSetup, rgSlots (rogue-ui.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 79 | left | 27 cells a tab here; they close up to fit 3 in the height | `data-a="rsut"` |  |
| today's run | 112, 36 | 190 x 206 | left | takes the spare width |  | `dlyTab (rogue-ui.js)` |
| today's run: streak and Buds | 118, 175 | 178 x 31 |  |  |  | `budBar, budPips (daily.js)` |
| today's run: play | 118, 209 | 178 x 28 | bottom |  | `data-a="rdaily"` | Continue today's run when it is saved; Played today. Come back tomorrow. when it is done |
| today's board | 307, 36 | 153 x 206 | right |  |  | `dlyPrev, wuDt`. Empty: No runs yet today. Be the first! |

Other buttons: Shop `data-a="budsh"`, Full board `data-a="dlyb"`, All time `data-a="lbv" data-s="dall"`.

## 05. Daily shop

`screens/05-daily-shop.png`. Opens from: Shop (`budsh`). Code: `budShop in daily.js`.

**Other states:** Enough Buds: the button is `#f4bb4a`. Bought: Yours in place of the price, and Equip. Today's stock: `docs/daily-shop-stock.md`.

**Keys:** Q E = Tab, ↑ ↓ ← → = Move, Enter = Buy, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `budShop (daily.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 133 | left | 27 cells a tab here; they close up to fit 5 in the height | `data-a="budt"` |  |
| Buds | 20, 195 | 84 x 47 | bottom left |  |  | `budPips, budSx, budNx (daily.js)` |
| looks for sale | 112, 36 | 211 x 206 | left | more columns as it widens, a card at least 56 wide; scrolls |  | `budShop .skg` |
| chosen look | 328, 36 | 132 x 206 | right | fixed width |  |  |
| buy | 334, 211 | 120 x 26 | bottom right |  | `data-a="budb" data-k` | Enough Buds: brass (#f4bb4a), and a second press on Buy it? confirms. Too few: purple as here. Owned: Equip (budw) |

Other buttons: Buy `data-a="budb"`.

## 06. Leaderboard

`screens/06-leaderboard.png`. Opens from: Scores (`scores`). Code: `showScores in social.js, wuLb in wide-ui.js`.

**Other states:** Friends, Daily all time and This device use this same list. Best of each: a heading and 3 rows for each Ripeness. Loading, empty, offline: one line of text in the middle of the list.

**Keys:** Q E = Tab, ↑ ↓ = Move, 1 8 = Ripeness, Enter = Player, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `showScores, wuLb` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 133 | left | 27 cells a tab here; they close up to fit 5 in the height | `data-a="lbv"` |  |
| scores | 112, 36 | 219 x 206 | left | takes the spare width and height; scrolls | `data-a="sopf" data-n (opens a player)` | `lbRow, wuRw`. Your own row is teal in the list. When it is out of view it is pinned under the list. Loading, empty and offline each show their one line of text in the middle |
| scores: your place | 112, 217 | 219 x 25 | bottom | as wide as the list |  | Stays in view while the list scrolls. Left out when you have no score here |
| Ripeness | 336, 36 | 124 x 206 | right | fixed width | `data-a="lbk"` | `lbPick` |

Other buttons: Best of each `data-a="lbk" data-k="0"`.

## 07. Leaderboard, Daily

`screens/07-leaderboard-daily.png`. Opens from: Scores, Daily. Code: `dlyBoard in core.js`.

**Other states:** An older day: the button on the right goes, the right arrow can be pressed.

**Keys:** Q E = Tab, ← → = Day, ↑ ↓ = Move, Enter = Player, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `showScores, wuLb` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 133 | left | 27 cells a tab here; they close up to fit 5 in the height | `data-a="lbv"` |  |
| scores | 112, 56 | 219 x 186 | left | takes the spare width and height; scrolls |  | `dlyBoard` |
| the day | 336, 36 | 124 x 206 | right | fixed width |  | `lbPick (daily)` |

Other buttons: Everyone/Friends `data-a="dlyf"`, Play today's run `data-a="mdly"`.

## 08. Almanac, Charms

`screens/08-almanac.png`. Opens from: Almanac (`almanac`). Code: `almanac() in rogue-ui.js`.

**Other states:** Fruit, Orchard, Tools, Fusions, Upgrades and Bosses are this same page with their own list. Skins goes to screen 12. Search finds nothing: one line of text in the list.

**Keys:** Q E = Tab, ↑ ↓ ← → = Move, Ctrl F = Search, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `almanac (rogue-ui.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 198 | left | 20 cells a tab here; they close up to fit 10 in the height | `data-a="altab"` |  |
| head | 94, 13 | 364 x 15 | top | the search box takes the spare width |  | `alBar` |
| things | 112, 36 | 211 x 206 | left | tiles of 28 with 3 between; 6 across here; scrolls |  | `alRows, alSort`. Fruit, Orchard, Tools, Fusions, Upgrades and Bosses use this same page. Not met: a dim tile with ?. Locked: a lock |
| chosen thing | 328, 36 | 132 x 206 | right | fixed width |  | `the card in almanac()` |

Other buttons: Search `#awQ`, Sort by `data-a="awsort"`.

## 09. Almanac, a boss

`screens/09-almanac-boss.png`. Opens from: A boss in the Almanac (`bbx`). Code: `bbD in bossbook.js, wuBossP in wide-ui.js`.

**Other states:** Three bosses have a demo today (Spawn, The Masks, Citrus Leafminers): a purple Show me button over Back. A boss with no fruit reactions: What it does takes both columns.

**Keys:** Q E = Tab, ↑ ↓ = Scroll, Esc = Back to the list.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `almanac (rogue-ui.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 198 | left | 20 cells a tab here; they close up to fit 10 in the height | `data-a="altab"` |  |
| the boss | 112, 36 | 108 x 206 | left |  | `data-a="bbx" on Back` | `bbD, wuBossP` |
| what it does | 225, 36 | 115 x 206 | left | the two columns share the spare width; each scrolls by itself |  | `BOSS d, d2, d3` |
| fruit it reacts to | 345, 36 | 115 x 206 | right |  |  | `BSBK f, bbFr` |

Other buttons: Back `data-a="bbx"`.

## 10. Almanac, Awards

`screens/10-almanac-awards.png`. Opens from: Almanac, Awards. Code: `almanac() in rogue-ui.js`.

**Other states:** Earned: the date in green and no bar. Secret: Secret. in place of its text.

**Keys:** Q E = Tab, ↑ ↓ = Move, P = Pin, Ctrl F = Search, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `almanac (rogue-ui.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 198 | left | 20 cells a tab here; they close up to fit 10 in the height | `data-a="altab"` |  |
| head | 94, 13 | 364 x 15 | top | the search box takes the spare width |  | `alBar` |
| awards | 112, 36 | 211 x 206 | left | one column, two from 400 cells; scrolls | `data-a="awc"` | `award() in almanac()` |
| chosen award | 328, 36 | 132 x 206 | right | fixed width |  |  |

Other buttons: Search `#awQ`, Sort by `data-a="awsort"`, Show `data-a="awf"`, Pin to Run Info `data-a="awpin"`.

## 11. Almanac, Stats

`screens/11-almanac-stats.png`. Opens from: Almanac, Stats. Code: `alStats in rogue-ui.js`.

**Other states:** Under 65 cells a column: the count sits beside the icon and the name goes under it.

**Keys:** Q E = Tab, ↑ ↓ = Scroll, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `almanac (rogue-ui.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 198 | left | 20 cells a tab here; they close up to fit 10 in the height | `data-a="altab"` |  |
| totals | 112, 36 | 348 x 62 | top | 6 across, sharing the width |  | `alStats tot` |
| most used | 112, 103 | 348 x 139 | top | 5 columns sharing the width; more rows as it gets taller, 10 at most |  | `alStats sec` |

## 12. Skins

`screens/12-skins.png`. Opens from: Skins (`looks`). Code: `looks() in menus.js`.

**Other states:** Players, Jars, Backgrounds, Fruit, Sounds and Profile are this same wall, filtered. Wearing it: Take off. Locked: the award and its bar in place of the button. A sound set keeps the buttons its card has today (`skCard`).

**Keys:** Q E = Tab, ↑ ↓ ← → = Move, Enter = Equip, Ctrl F = Search, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `looks (menus.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 206 | left | 26 cells a tab here; they close up to fit 8 in the height | `data-a="skt"` |  |
| head | 78, 13 | 380 x 15 | top | the search box takes the spare width |  |  |
| looks | 112, 36 | 211 x 206 | left | more columns as it widens, a card at least 56 wide; scrolls |  | `skRows, skCard`. A locked look is a plain lock, never its picture (v1.200) |
| chosen look | 328, 36 | 132 x 206 | right | fixed width |  | `skCard` |
| equip | 334, 211 | 120 x 26 | bottom right |  | `data-a="wear" data-k data-i` | Wearing it: Take off. Locked: no button, the award and its progress bar instead |

Other buttons: Search `#skQ`, Sort by `data-a="sks"`.

## 13. Skins, Titles

`screens/13-skins-titles.png`. Opens from: Skins, Titles. Code: `skRows in menus.js`.

**Other states:** One column under 205 cells, three over 330. Locked: a lock before the name.

**Keys:** Q E = Tab, ↑ ↓ ← → = Move, Enter = Equip, Ctrl F = Search, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `looks (menus.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 206 | left | 26 cells a tab here; they close up to fit 8 in the height | `data-a="skt"` |  |
| head | 78, 13 | 380 x 15 | top | the search box takes the spare width |  |  |
| titles | 112, 36 | 211 x 206 | left | two columns, three from 330 cells; scrolls | `data-a="skti" data-i` | `skRows (ti)` |
| chosen title | 328, 36 | 132 x 206 | right | fixed width |  |  |
| equip | 334, 211 | 120 x 26 | bottom right |  | `data-a="skti" data-i=""` |  |

Other buttons: Search `#skQ`, Sort by `data-a="sks"`.

## 14. Profile

`screens/14-profile.png`. Opens from: Your profile, top right (`soprof`). Code: `prof in social.js`.

**Other states:** Signed out: one plate with Sign in and Create account in place of Account and Redeem code. Another player's profile: no Edit, and Challenge in place of Account.

**Keys:** Q E = Tab, ↑ ↓ ← → = Move, Enter = Select, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `prof (social.js), hub (together.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 133 | left | 27 cells a tab here; they close up to fit 5 in the height | `data-a="sogt"` |  |
| player card | 112, 36 | 211 x 206 | left | takes the spare width | `data-a="pfedit"` | `pfCardH` |
| edit | 267, 42 | 50 x 20 | top right |  | `data-a="pfedit"` |  |
| account | 328, 36 | 132 x 88 | top right |  |  | `prof, acct`. Signed out: Sign in and Create account in place of these |
| redeem code | 328, 129 | 132 x 113 | right |  |  | `rdmB, redeem` |

Other buttons: Sync now `data-a="acsync"`, Sign out `data-a="acout"`, Code `#rdI`.

## 15. Edit profile

`screens/15-edit-profile.png`. Opens from: Edit on Profile (`pfedit`). Code: `pfSub in social.js`.

**Other states:** Frame is the same wall with frames. Title opens screen 13's list. Stats is a list of rows, three can be ticked.

**Keys:** Q E = Tab, ↑ ↓ ← → = Move, Enter = Choose, Esc = Done.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `pfSub, pfFms (social.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 106 | left | 27 cells a tab here; they close up to fit 4 in the height | `data-a="pfsub"` |  |
| pictures | 112, 36 | 211 x 206 | left | more columns as it widens; scrolls | `data-a="pfpic" data-i, frames data-a="pffm"` |  |
| player card | 328, 36 | 132 x 177 | left | takes the spare width |  | `pfCardH` |
| done | 328, 216 | 132 x 26 | bottom right |  | `data-a="pfdone"` |  |

## 16. Play with friends

`screens/16-play-with-friends.png`. Opens from: Play (`sogt`). Code: `hbPl in together.js`.

**Other states:** Nothing waiting: its one line of text. Signed out: Sign in.

**Keys:** Q E = Tab, ↑ ↓ ← → = Move, Enter = Select, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `prof (social.js), hub (together.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 133 | left | 27 cells a tab here; they close up to fit 5 in the height | `data-a="sogt"` |  |
| Race | 112, 36 | 113 x 112 | top | three share the width | `data-a="sogm"` | `hbPl` |
| Co-op | 230, 36 | 112 x 112 | top | three share the width | `data-a="sogm" data-m="coop"` | `hbPl` |
| Challenge | 347, 36 | 113 x 112 | top | three share the width | `data-a="sochn" data-f="play"` | `hbPl` |
| waiting for you | 112, 153 | 348 x 89 | bottom | scrolls |  | `hbPl B`. Empty: Nothing right now. A lobby you are invited to shows up here and pops up on your screen. |

Other buttons: Join `data-a="sogj"`, Open `data-a="soch"`.

## 17. Friends

`screens/17-friends.png`. Opens from: Friends (`sogt`). Code: `hbFr in together.js`.

**Other states:** No friends, no requests: their line of text in the plate.

**Keys:** Q E = Tab, ↑ ↓ ← → = Move, Enter = Select, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `prof (social.js), hub (together.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 133 | left | 27 cells a tab here; they close up to fit 5 in the height | `data-a="sogt"` |  |
| friends | 112, 36 | 211 x 206 | left | takes the spare width; scrolls |  | `hbFr A`. Empty: No friends yet. Add one by username. |
| add a friend | 328, 36 | 132 x 62 | top right |  |  | `frSend` |
| requests | 328, 103 | 132 x 139 | right |  |  | `ibq`. Empty: No requests. |

Other buttons: Invite `data-a="sogiq"`, Challenge `data-a="sochn"`, Username `#frI`, No `data-a="sodec"`, Accept `data-a="soacc"`.

## 18. Inbox

`screens/18-inbox.png`. Opens from: Inbox (`soin`). Code: `inbox in social.js`.

**Other states:** An empty plate keeps its place and shows its line of text.

**Keys:** Q E = Tab, ↑ ↓ ← → = Move, Enter = Select, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `prof (social.js), hub (together.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 133 | left | 27 cells a tab here; they close up to fit 5 in the height | `data-a="sogt"` |  |
| challenges | 112, 36 | 183 x 206 | left |  |  | `chLi`. Empty: No challenges yet. Send one to a friend: you both play the same run. |
| friend requests | 300, 36 | 160 x 100 | top right |  |  | `inbox ibq` |
| sent | 300, 141 | 160 x 101 | bottom right |  |  | `inbox ibs` |

Other buttons: Open `data-a="soch"`, Challenge a friend `data-a="sochn" data-f="in"`, No `data-a="sodec"`, Accept `data-a="soacc"`, Cancel `data-a="soccl"`.

## 19. Ranks

`screens/19-ranks.png`. Opens from: Ranks (`sogt`). Code: `hbRk in together.js`.

**Other states:** No rated race yet: Not ranked yet, and a button to play one.

**Keys:** Q E = Tab, ↑ ↓ = Move, Enter = Replay, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `prof (social.js), hub (together.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 133 | left | 27 cells a tab here; they close up to fit 5 in the height | `data-a="sogt"` |  |
| your rank | 112, 36 | 169 x 206 | left |  |  | `hbRk A`. No rated race yet: Not ranked yet, Play a rated race |
| ladder | 286, 36 | 174 x 128 | right | scrolls |  | `hbRk B` |
| the ranks | 286, 169 | 174 x 73 | bottom right |  |  | `TGRK` |

## 20. Race lobby

`screens/20-race-lobby.png`. Opens from: Make a lobby (`sogm`), or Join. Code: `tgDraw in together.js`.

**Other states:** Not the host: the options are dim. Counting down: Stop. Co-op uses the same page with two players and its own options (`tm`, `gf`) in place of Who wins, Sabotage and Rated.

**Keys:** ↑ ↓ ← → = Move, Enter = Change, R = Ready, Esc = Leave.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `tgDraw (together.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| players | 20, 36 | 184 x 206 | left | takes 42% of the width |  | `tgDraw A` |
| players: emojis | 26, 211 | 172 x 26 |  |  | `data-a="soge"` | `emjC (emoji.js)` |
| the race | 209, 36 | 251 x 175 | right |  |  | `tgDraw B, TGO`. Only the host can change these; everyone else sees them dim, with "Mango picks the options" |
| foot | 209, 215 | 251 x 27 | bottom right |  |  | Ready! turns into Not ready, Waiting for players, or Stop while it counts down |

Other buttons: Invite a friend `data-a="sogn"`, 4 depths/8 depths/Endless `data-a="sogo" data-k="n"`, 1 `data-a="sogo" data-k="k"`, Furthest/Fastest `data-a="sogo" data-k="w"`, Off/On `data-a="sogo" data-k="x"`, No/Yes `data-a="sogo" data-k="r"`, Rules `data-a="sogu"`, Not ready `data-a="sogk"`.

## 21. Challenge a friend

`screens/21-challenge-a-friend.png`. Opens from: Challenge a friend (`sochn`). Code: `chNewD in challenge.js`.

**Other states:** Nobody picked: the button says Pick a friend and is disabled.

**Keys:** ↑ ↓ ← → = Move, Space = Pick, Enter = Send, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `chNewD (challenge.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| who | 20, 36 | 176 x 206 | left | scrolls | `data-a="sochf"` | `chNewD A` |
| the run | 201, 36 | 259 x 175 | right |  |  | `chNewD B` |
| send | 201, 215 | 259 x 27 | bottom right |  | `data-a="sochg"` | Nobody picked: Pick a friend, disabled |

Other buttons: 1/2/3/4/5/6/7/8 `data-a="sochk"`.

## 22. Sign in

`screens/22-sign-in.png`. Opens from: Sign in (`acc`). Code: `acct in app.js`.

**Other states:** An error is one line of red text (`#ff9a8c`) over the main button. Forgot password: the same window with only Email.

**Keys:** Tab = Next box, Enter = Sign in, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 126, 39 | 228 x 178 | centre | none |  | `acct('in') (app.js)` |
| form | 136, 92 | 208 x 94 | centre |  | `form.acf` |  |

Other buttons: Forgot password? `data-a="acc" data-m="reset"`, Create account `data-a="acc" data-m="up"`.

## 23. Create account

`screens/23-create-account.png`. Opens from: Create account (`acc`). Code: `acct in app.js`.

**Other states:** Same error line. Pick a username: the same window with only Username.

**Keys:** Tab = Next box, Enter = Create, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 126, 15 | 228 x 226 | centre | none |  | `acct('up') (app.js)` |
| form | 136, 42 | 208 x 138 | centre |  | `form.acf` |  |

Other buttons: 3 to 12 letters or numbers `name="un"`, At least 6 characters `name="pw"`, Type it once more `name="pw2"`, I have an account `data-a="acc" data-m="in"`.

## 24. What's new

`screens/24-whats-new.png`. Opens from: What's new (`news`). Code: `news in social.js`.

**Other states:** The New! flags show on the updates since the last visit.

**Keys:** Q E = Tab, ↑ ↓ = Move, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `news, howto, fbkM` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 79 | left | 27 cells a tab here; they close up to fit 3 in the height |  |  |
| updates | 112, 36 | 169 x 206 | left | scrolls |  | `LOG (app.js), nwH` |
| chosen update | 286, 36 | 174 x 206 | right | scrolls |  |  |

## 25. How to play

`screens/25-how-to-play.png`. Opens from: How to play (`howto`). Code: `howto and MECH in app.js`.

**Other states:** The tiles get smaller in a narrow window, never under 16.

**Keys:** Q E = Tab, ↑ ↓ ← → = Move, T = Tutorial, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `news, howto, fbkM` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 79 | left | 27 cells a tab here; they close up to fit 3 in the height |  |  |
| the three rules | 112, 36 | 207 x 69 | top |  |  | `howto ol.hts` |
| tiles | 112, 109 | 207 x 133 | left | scrolls when it is short | `data-a="rmech"` | `MECH, howto G4` |
| chosen rule | 324, 36 | 136 x 150 | right |  |  | `MECH` |
| tutorial | 324, 191 | 136 x 51 | bottom right |  | `data-a="rtut"` | `howto .tutc` |

## 26. Report a bug

`screens/26-report-a-bug.png`. Opens from: Report a bug (`fbk`). Code: `fbkM in social.js`.

**Other states:** Sent: one line of text in place of the form. Feedback: the same form without the run.

**Keys:** Q E = Tab, Ctrl Enter = Send, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `news, howto, fbkM` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 79 | left | 27 cells a tab here; they close up to fit 3 in the height |  |  |
| form | 112, 36 | 348 x 206 | fill |  | `form.fbk` | `fbkM (social.js)` |

## 27. Options, Sound

`screens/27-options-sound.png`. Opens from: Options (`opts`). Code: `opts in menus.js`.

**Other states:** A music volume goes here when the music is in the game.

**Keys:** Q E = Tab, ↑ ↓ = Move, ← → = Change, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `opts (menus.js), wuOpts` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 106 | left | 27 cells a tab here; they close up to fit 4 in the height | `data-a="opt"` |  |
| Volume | 112, 36 | 348 x 30 | top | as wide as the page; the choice keeps to 176 | `data-a="wuset" data-k="#volR"` |  |
| Sound set | 112, 70 | 348 x 30 | top | as wide as the page; the choice keeps to 176 | `data-a="looks" data-t="ss"` |  |

## 28. Options, Screen

`screens/28-options-screen.png`. Opens from: Options, Screen. Code: `wuOpts in wide-ui.js`.

**Other states:** Fullscreen is new.

**Keys:** Q E = Tab, ↑ ↓ = Move, ← → = Change, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `opts (menus.js), wuOpts` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 106 | left | 27 cells a tab here; they close up to fit 4 in the height | `data-a="opt"` |  |
| Fullscreen | 112, 36 | 348 x 26 | top | as wide as the page; the choice keeps to 176 | `data-a="wuset" data-k="full"` |  |
| Text size | 112, 66 | 348 x 26 | top | as wide as the page; the choice keeps to 176 | `data-a="wuset" data-k="tz"` |  |
| UI size | 112, 96 | 348 x 26 | top | as wide as the page; the choice keeps to 176 | `data-a="wuset" data-k="uis"` |  |
| UI opacity | 112, 126 | 348 x 26 | top | as wide as the page; the choice keeps to 176 | `data-a="wuset" data-k="uio"` |  |
| News box | 112, 156 | 348 x 26 | top | as wide as the page; the choice keeps to 176 | `data-a="wuset" data-k="nbo"` |  |
| 60 fps limit | 112, 186 | 348 x 26 | top | as wide as the page; the choice keeps to 176 | `data-a="wuset" data-k="fps60"` |  |
| FPS counter | 112, 216 | 348 x 26 | top | as wide as the page; the choice keeps to 176 | `data-a="wuset" data-k="fps"` |  |

## 29. Options, Game

`screens/29-options-game.png`. Opens from: Options, Game. Code: `wuOpts in wide-ui.js`.

**Keys:** Q E = Tab, ↑ ↓ = Move, ← → = Change, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `opts (menus.js), wuOpts` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 106 | left | 27 cells a tab here; they close up to fit 4 in the height | `data-a="opt"` |  |
| Profile | 112, 36 | 348 x 30 | top | as wide as the page; the choice keeps to 176 | `data-a="soprof" data-f="opts"` |  |
| Skins | 112, 70 | 348 x 30 | top | as wide as the page; the choice keeps to 176 | `data-a="looks"` |  |
| Knife | 112, 104 | 348 x 30 | top | as wide as the page; the choice keeps to 176 | `data-a="wuset" data-k="knife"` |  |
| Run summaries | 112, 138 | 348 x 30 | top | as wide as the page; the choice keeps to 176 | `data-a="wuset" data-k="tele"` |  |

## 30. Options, Controls

`screens/30-options-controls.png`. Opens from: Options, Controls. Code: `nothing yet`.

**Other states:** All of it is new. Waiting for a key: the row says Press a key. A key already used: its other row turns red.

**Keys:** Q E = Tab, ↑ ↓ ← → = Move, Enter = Change key, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `opts (menus.js), wuOpts` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 106 | left | 27 cells a tab here; they close up to fit 4 in the height | `data-a="opt"` |  |
| keys | 112, 36 | 348 x 174 | top | two columns sharing the width |  | New. Not in the game: keys that can be changed are step 2 of docs/pc-steam-plan.md |
| reset | 350, 220 | 110 x 21 | bottom right |  |  |  |

## 31. Every part and its states

`screens/31-kit.png`. Opens from: Not a screen: every part in every state. Code: `kit.js`.

## 32. Main menu, no run and signed out

`screens/32-main-menu-new-player.png`. Opens from: Main menu, a new player. Code: `menu() in app.js`.

**Keys:** ↑ ↓ ← → = Move, Enter = Select, F11 = Fullscreen.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| logo | 22, 30 | 248 x 58 | top left |  |  | `WLG, logo.png`. 2 cells a dot |
| run card | 26, 102 | 200 x 66 | bottom left |  | `data-a="rstart"` | `menu(), .rgc`. Focus starts here. With no saved run: Rogue, one line of text and Start |
| daily run | 26, 172 | 200 x 24 | bottom left |  | `data-a="mdly"` |  |
| almanac | 26, 200 | 47 x 21 | bottom left |  | `data-a="almanac" data-f="menu"` |  |
| scores | 77, 200 | 47 x 21 | bottom left |  | `data-a="scores"` |  |
| skins | 128, 200 | 47 x 21 | bottom left |  | `data-a="looks" data-f="menu"` |  |
| shop | 179, 200 | 47 x 21 | bottom left |  | `data-a="budsh" data-f="menu"` |  |
| options | 26, 225 | 64 x 21 | bottom left |  | `data-a="opts"` |  |
| how to play | 94, 225 | 64 x 21 | bottom left |  | `data-a="howto"` |  |
| quit | 162, 225 | 64 x 21 | bottom left |  | (desktop app only) |  |
| profile | 356, 6 | 118 x 32 | top right |  | `data-a="soprof" data-f="menu"` | `menu(), .mpf`. Signed out: the name line reads Profile, with "Sign in to play with friends" above it |
| award to earn | 286, 42 | 188 x 36 | top right |  | `data-a="awc"` | `atkGo (app.js)`. A new one every 7 seconds; left and right step through them. Hidden when none is left |
| what's new | 352, 82 | 122 x 20 | top right |  | `data-a="news"` | The New! flag shows until the page has been opened |

## 33. Main menu, a challenge waiting

`screens/33-main-menu-challenge.png`. Opens from: Main menu, a challenge waiting. Code: `menu() in app.js`.

**Keys:** ↑ ↓ ← → = Move, Enter = Select, F11 = Fullscreen.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| logo | 22, 30 | 248 x 58 | top left |  |  | `WLG, logo.png`. 2 cells a dot |
| run card | 26, 102 | 200 x 66 | bottom left |  | `data-a="rcont"` | `menu(), .rgc`. Focus starts here. With no saved run: Rogue, one line of text and Start |
| new run | 26, 172 | 47 x 24 | bottom left |  | `data-a="rstart"` |  |
| runs | 77, 172 | 47 x 24 | bottom left |  | `data-a="rnew"` |  |
| challenge | 128, 172 | 47 x 24 | bottom left |  | `data-a="sochc"` |  |
| daily run | 179, 172 | 47 x 24 | bottom left |  | `data-a="mdly"` |  |
| almanac | 26, 200 | 47 x 21 | bottom left |  | `data-a="almanac" data-f="menu"` |  |
| scores | 77, 200 | 47 x 21 | bottom left |  | `data-a="scores"` |  |
| skins | 128, 200 | 47 x 21 | bottom left |  | `data-a="looks" data-f="menu"` |  |
| shop | 179, 200 | 47 x 21 | bottom left |  | `data-a="budsh" data-f="menu"` |  |
| options | 26, 225 | 64 x 21 | bottom left |  | `data-a="opts"` |  |
| how to play | 94, 225 | 64 x 21 | bottom left |  | `data-a="howto"` |  |
| quit | 162, 225 | 64 x 21 | bottom left |  | (desktop app only) |  |
| profile | 356, 6 | 118 x 32 | top right |  | `data-a="soprof" data-f="menu"` | `menu(), .mpf`. Signed out: the name line reads Profile, with "Sign in to play with friends" above it |
| inbox | 319, 6 | 33 x 32 | top right |  | `data-a="soin" data-f="menu"` |  |
| award to earn | 286, 42 | 188 x 36 | top right |  | `data-a="awc"` | `atkGo (app.js)`. A new one every 7 seconds; left and right step through them. Hidden when none is left |
| what's new | 352, 82 | 122 x 20 | top right |  | `data-a="news"` | The New! flag shows until the page has been opened |

## 34. New run, the longest jar text

`screens/34-new-run-long-text.png`. Opens from: New run with the longest jar text. Code: `rgSetup in rogue-ui.js`.

**Keys:** Q E = Tab, ↑ ↓ ← → = Jar, 1 8 = Ripeness, Enter = Start, Esc = Back.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `rgSetup, rgSlots (rogue-ui.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 79 | left | 27 cells a tab here; they close up to fit 3 in the height | `data-a="rsut"` |  |
| jars | 112, 36 | 195 x 206 | left | takes the spare width: 4 across here, a jar at least 42 wide; scrolls when the rows do not fit | `data-a="rjar" data-j, locked data-a="rjlk"` | `rgSetup .nrg, jarPic` |
| chosen jar | 312, 36 | 148 x 206 | right | fixed width; the height follows the window |  | `rgSetup .nrp` |
| chosen jar: ripeness | 319, 161 | 134 x 17 |  |  | `data-a="rstake" data-s="1" to "8"` | One press for each Ripeness in place of the two arrows. The ones this jar has not opened are dark |
| start | 318, 210 | 136 x 26 | bottom right |  | `data-a="rbegin"` |  |

Other buttons: All 2 rules `data-a="rrul"`.

## 35. Delete a run

`screens/35-delete-a-run.png`. Opens from: Delete on Your runs. Code: `rsdel in rogue-ui.js`.

**Other states:** Optional, see README.md.

**Keys:** ← → = Move, Enter = Select, Esc = Keep it.

| Part | x, y | w x h | Held to | Grows | Action | Notes |
|---|---|---|---|---|---|---|
| window | 14, 9 | 452 x 238 | centre | 14 cells in from the sides, at most 620 wide; 9 from the top, 23 from the bottom |  | `rgSetup, rgSlots (rogue-ui.js)` |
| title | 20, 12 | 120 x 18 | top left |  |  |  |
| tabs | 20, 36 | 87 x 79 | left | 27 cells a tab here; they close up to fit 3 in the height | `data-a="rsut"` |  |
| slot 1 | 112, 36 | 171 x 100 | grid of 2 x 2 | both ways | `data-a="rcont" data-s="0"` | `rgSlots .rgc` |
| slot 2 | 288, 36 | 171 x 100 | grid of 2 x 2 | both ways | `data-a="rcont" data-s="1"` | `rgSlots .rgc` |
| slot 3 | 112, 141 | 171 x 100 | grid of 2 x 2 | both ways | `data-a="rcont" data-s="2"` | `rgSlots .rgc` |
| slot 4 | 288, 141 | 171 x 100 | grid of 2 x 2 | both ways | `data-a="rsnew" data-s="3"` | `rgSlots .rgc` |
| are you sure | 136, 91 | 208 x 74 | centre | as tall as its text |  | Focus starts on the safe button |

Other buttons: Delete `data-a="rsdel" data-s="0"`, Delete `data-a="rsdel" data-s="1"`, Delete `data-a="rsdel" data-s="2"`, New run `data-a="rsnew"`.
