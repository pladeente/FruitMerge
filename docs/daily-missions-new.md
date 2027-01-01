# New daily missions (design, 1 Jan 2027, nothing built)

31 new missions for `MSN` in `missions.js`: 8 easy, 13 medium, 10 hard. The list Dee reads and edits is the Claude Doc "Overripe: 31 new daily missions"; the numbers below are the same. Written against v1.300.3, checked again on v1.301. **Add only the numbers Dee keeps.** Design and code only: no game file on this branch is changed.

| No. | id | Tier | No bot aiming at it: average / great | A bot that goes for it | Scratchy |
|---|---|---|---|---|---|
| 1 | sell | Easy | bots never sell | anyone can | |
| 2 | roll | Easy | 0% / 65% | anyone can | |
| 3 | skip | Easy | bots never skip | anyone can | |
| 4 | broke | Easy | 10% / 40% | anyone can | |
| 5 | save | Easy | 20% / 0% (the simple bot, which spends little, 90%) | anyone can | |
| 6 | early | Easy | 82% / 91% | | |
| 7 | grove | Easy | 100% / 90% | | |
| 8 | rush | Easy | not a fair test, a bot drops at its own pace | anyone can: the wait after a drop is 0.55 s | |
| 9 | pack | Medium | 37% / 67% | 100% | |
| 10 | light | Medium | 0% / 0% | 58% (2 charms at most) | |
| 11 | small | Medium | 45% / 48% | | |
| 12 | steps | Medium | 20% / 43% | | |
| 13 | flat | Medium | 25% / 33% | | |
| 14 | crowd | Medium | 30% / 6% | | |
| 15 | truant | Medium | 0% / 0% | 90% | |
| 16 | guest | Medium | Overripe 9% / 9%, Seedpod 3% / 0%, Double Yolk 20% / 15% | Overripe 42%, Seedpod 25%, Double Yolk 42% (Terrarium Jar: 36%, 55%, 27%) | |
| 17 | blast | Medium | 0% / 6% | 42% | |
| 18 | busy | Medium | 50% / 40% | 50% | |
| 19 | throw | Medium | an estimate: the bots can not throw. Slingshot is in the shop in 82% of runs (the wiki), the Moon Jar starts with it | | |
| 20 | calm | Medium | 12% / 58% | | |
| 21 | line | Medium | 15% / 0% | up to 42% (a build that piles high) | |
| 22 | zoo | Hard | 0% / 0% | 75% (buys nothing but pets), 50% (pets first) | yes |
| 23 | farm | Hard | 0% / 0% | 67% at depth 3 (1 charm at most) | yes |
| 24 | cheap | Hard | 8% / 0% | 50% | yes |
| 25 | mostv | Hard | 9% / 12% | 75% (Terrarium Jar: 55%) | yes |
| 26 | hooky | Hard | 0% / 0% | 20% | yes |
| 27 | rocks | Hard | 0% / 0% | 33% (Quarry Jar: 18%, merges break the rocks there) | yes |
| 28 | gild | Hard | 0% / 0% | 33% | yes |
| 29 | one | Hard | 9% / 31% | | |
| 30 | fast | Hard | 12% / 54% | | |
| 31 | notl | Hard | bots use their tools | 58% (the great bot with no tools) | |

A share is of whole runs, Ripeness 1, mostly 10 to 12 runs a row (22 to 33 for average and great), so 15 points either way means nothing. Played with `tools/bot/rbot.js`'s three players and some that buy one kind of item first, on seeds `bot0` to `bot11`, 285 runs. This machine had no browser, so the game ran in Node on jsdom with drawing off, at 396x709. Depths came out as in `skills.json` (average 5.3, great 5.6 to 6.3), so treat the numbers as a guide and measure again with the real bot if one looks wrong.

## The code

Helpers go above `MSN`, the lines into it. No new event is needed: everything here reads what `rgEv` sends now and what is on the run. `steps` keeps two small counts on `R.jst`; `rush` keeps the last drop times in `msT`; `guest` picks its variant by the day, the way `jarw` picks its jar. All 31 ran through the game's own `msEv` in a full run with no error. `sell`, `throw` and `rush` were never put to a real test: the bots do not sell, do not throw and drop at their own pace.

```js
const msPt=R=>R.ch.filter(c=>PLK[c.id]).length,msRk=()=>G.g.snap().filter(f=>f[3]==='stone').length,msBo=(d,n)=>d.boss&&d.jar===2&&d.depth>=(n||1),msT=[];
const MSGV={ovr:'Overripe fruit',pod:'Seedpods',yolk:'Double Yolks'},msGv=d=>{const L=Object.keys(MSGV);return L[Math.floor(mb32(sdH('msg'+d))()*L.length)];};
/* into MSN */
 sell:[0,'lchange','Sell 3 charms or tools.',3,'sell',d=>d.k==='us'?0:1],
 roll:[0,'dice','Reroll the shop 5 times.',5,'roll',()=>1],
 skip:[0,'road','Skip 2 jars.',2,'skip',()=>1],
 broke:[0,'us_iou','Leave the shop with 0 coins.',1,'start',(d,R)=>R.brk>=1],
 save:[0,'piggy','Start a jar with 15 coins or more.',1,'start',(d,R)=>RG.tyNet(R)>=15],
 early:[0,'early','Make 6 merges with the first 6 drops of a jar.',1,'merge',(d,R)=>R.jst.drops<=6&&R.jst.merges>=6],
 grove:[0,'green','Clear 3 jars holding 2 Orchard items or more.',3,'jar',(d,R)=>R.or.length>=2],
 rush:[0,'rfire','Drop 10 fruit in 10 seconds.',1,'drop',()=>{const t=performance.now();msT.push(t);while(t-msT[0]>1e4)msT.shift();return msT.length>=10;}],
 pack:[1,'pack','Beat a boss holding 3 pets.',1,'jar',(d,R)=>msBo(d)&&msPt(R)>=3],
 light:[1,'room','Beat the depth 3 boss holding 3 charms or fewer.',1,'jar',(d,R)=>msBo(d,3)&&R.ch.length<=3],
 small:[1,'fry','Beat the depth 2 boss without making an Apple (6) or bigger.',1,'jar',(d,R)=>msBo(d,2)&&![5,6,7,8,9,10].some(l=>R.jst['made.'+l])],
 steps:[1,'ladder','Make 6 merges in a row, each a size bigger than the last.',1,'merge',(d,R)=>{const j=R.jst;j.msn=d.l===j.msl+1?j.msn+1:1;j.msl=d.l;return j.msn>=6;}],
 flat:[1,'fert','Score 500 points with one merge at less than ×5 Mult.',1,'merge',d=>d.p>=500&&d.m<5],
 crowd:[1,'hoard','Clear a jar with 12 fruit or more in it.',1,'jar',d=>d.fn>=12],
 truant:[1,'tnote','Skip 4 jars in one run, then beat a boss.',1,'jar',(d,R)=>msBo(d)&&R.st.skips>=4],
 guest:[1,p=>({ovr:'monst',pod:'podt',yolk:'tstem'})[p],p=>`Merge 3 ${MSGV[p]}.`,3,'merge',(d,R,p)=>d.sps&&d.sps.includes(p)?1:0,{ok:()=>1,p:msGv}],
 blast:[1,'demo','Destroy 8 fruit in one jar.',1,'kill',(d,R)=>R.jst.kills>=8],
 busy:[1,'battery','Use your tools 10 times in one jar.',1,'tool',(d,R)=>R.jst.tools>=10],
 throw:[1,'trick','Merge 3 fruit you threw off a wall.',3,'merge',d=>d.trick],
 calm:[1,'zen','Clear a jar at depth 2 or deeper without a combo.',1,'jar',(d,R)=>d.depth>=2&&!R.jst.bc],
 line:[1,'brink','Let the pile go over the line, then clear that jar.',1,'jar',(d,R)=>R.jst.overlns>=1],
 zoo:[2,'zoo','Beat the depth 5 boss with nothing but pets as your charms.',1,'jar',(d,R)=>msBo(d,5)&&R.ch.length>=2&&R.ch.length===msPt(R)],
 farm:[2,'orch','Beat the depth 3 boss holding more Orchard items than charms.',1,'jar',(d,R)=>msBo(d,3)&&R.or.length>R.ch.length],
 cheap:[2,'coupon','Beat the depth 5 boss holding only Common charms.',1,'jar',(d,R)=>msBo(d,5)&&R.ch.length>=2&&R.ch.every(c=>CH[c.id].r===0)],
 mostv:[2,'hvig','Clear a jar where half the fruit you dropped were variants.',1,'jar',(d,R)=>R.jst.drops>=8&&R.jst.vdrops>=.5*R.jst.drops],
 hooky:[2,'hpass','Win a run with 4 jars skipped.',1,'jar',(d,R)=>d.win&&R.st.skips>=4],
 rocks:[2,'rgard','Clear a jar with 3 rocks in it.',1,'jar',()=>msRk()>=3],
 gild:[2,'gplate','Clear a jar with 2 gold fruit still in it.',1,'jar',d=>d.gd>=2],
 one:[2,'nova',"Score a depth 3 boss's whole target with one merge.",1,'jar',(d,R)=>msBo(d,3)&&R.jst.bm>=d.quota],
 fast:[2,'recess','Beat the depth 3 boss with 5 drops or fewer.',1,'jar',(d,R)=>msBo(d,3)&&R.jst.drops<=5],
 notl:[2,'lock','Win a run without using a tool.',1,'jar',(d,R)=>d.win&&!R.st.tools]
```

Scratchies: `MSC` becomes `coil gapple pair dbl rip4` plus `zoo farm cheap mostv hooky rocks gild`.

## Before you build

- **A scratchy only on hard ones.** A mission's card is kept under `m<day>`, one key a day, and `flNew` gives nothing if the key is there. Two card missions on one day (a medium and a hard one) would lose a card. Hard ones only never meet.
- **How often:** 5 of 15 hard ones give a card now, a day in 3. With all of these it is 12 of 25, 48%, nearly every 2nd day. For someone who does every mission that is about 53 more cards a year: 13 Fellas and 200 Buds (1 in 4 wins, 5 Buds for a lost one).
- **No repeat for:** easy 13 days now, 21 after. Medium 14, 27. Hard 15, 25.
- **The day it goes out:** a longer roster is a new deck. A device that has already opened its missions keeps that day's three (store `msn`), others get the new deals, so players can differ for that one day.
- `save` counts coins after what Tygar is owed (`RG.tyNet`, new in v1.301), or his loan would do it at once.
- `zoo` and `cheap` need depth 5, so they can not be done in the daily run (4 depths). Every other one can.
- Texts that say five missions give a scratchy: the comment on `MSC`, `DESIGN.md` "Fellas", `ARCH.md`, the wiki's "The daily run".

## Left out on purpose

- **Weather:** in the code it is only how an Orchard item looks, it has no rule.
- **Cursed charms:** a shop slot holds one 1 time in 700, so it would hang on luck.

## Spares, if Dee swaps some

```js
 sign:[1,'sign','Clear 4 jars in one run with a contract signed.',1,'ct',(d,R)=>R.st.cts>=4],            /* 91% when every contract is signed, 0% else */
 last:[1,'clutch','Clear a jar with no drops left.',1,'jar',d=>d.left<=0],                               /* 17% / 17% */
 trio:[1,'us_copy','Clear a jar holding 3 of the same charm.',1,'jar',(d,R)=>R.ch.some(c=>RG.cq(c)>=3)], /* 25% / 42% */
 spend:[1,'sale','Spend 25 coins in one shop.',1,'start',(d,R)=>R.sp>=25],                               /* 33% / 67%; R.sp goes back to 0 only after the next jar */
 deep:[1,'seedbag','Start a jar with a seed at level 5.',1,'start',(d,R)=>Math.max(...R.sd)>=5]          /* 58% / 42% */
```
