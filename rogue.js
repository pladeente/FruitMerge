/* Overripe: Rogue mode rules and the player profile. Loaded before the main script in index.html.
   Nothing here touches the page. It uses rint and store from index.html, but only inside functions, so load order is fine. */
/* ---------- rogue mode: rules (charms, bosses, shop, scoring) ---------- */
/* seeded runs (v1.53): sdH hashes a string to 32 bits, mb32 is a small seeded generator, sdW runs fn with Math.random swapped for it. SDQ.d > 0 while a seeded draw runs: every lock is open then, so all players draw from the same pool */
const sdH=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;},mb32=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;},SDQ={d:0},sdW=(fn,rng)=>{const o=Math.random;Math.random=rng;SDQ.d++;try{return fn();}finally{Math.random=o;SDQ.d--;}};
const DEPTHS=8,SLOTS=5,RDROPS=24,TS0=2,TSLOTS=4,RV=19,OS0=2; /* RV = run save version. Bump it when the run object changes shape, older saved runs are dropped */
/* fruit names by tier: a single size is written 'Orange (5)' (fnm), ranges stay numeric ('size 3 or smaller'). Rockmelon is the Australian name. The Lemon (4) was the Mandarin until v1.31 (players read the sprite as a lemon). Size 11 is the Watermelon: it was called Watermelon Queen from v1.31 to v1.32.1 by mistake, the Queen is the boss */
const FN=['Cherry','Strawberry','Grape','Lemon','Orange','Apple','Pear','Pineapple','Peach','Rockmelon','Watermelon'],fnm=l=>FN[l]+' ('+(l+1)+')',fna=l=>(/^[AEIOU]/.test(FN[l])?'an ':'a ')+fnm(l);
/* fruit families (v1.34): a tag on each size. A family merge is two fruit of that family merging, so FAM[l-1] for the fruit made at tier l. Pineapple is Tropical only */
const FAM=['st','be','be','ci','ci','po','po','tr','st','me','me'],FMN={st:'Stone fruit',be:'Berries',ci:'Citrus',po:'Pome',tr:'Tropical',me:'Melons'};
const RQ=[100,130,160]; /* depth 1 score targets: jar 1, jar 2, boss */
const RSC=[1,2.6,6,13,27,55,100,180],RSCX=2,RSCH=[1.6,8.8,38.5,134];/* RSCH (v1.73): the short daily run's 4 depths, each the middle of two normal depths (geometric mean of RSC[2d-2] and RSC[2d-1]) */ /* target multiplier per depth, then ×RSCX for every endless depth */
const NSO=.35; /* the odds of a shop charm that can not be sold (Ripeness 4): 3 in 10 of the whole shelf, stackable ones never are */
const RPAY=[5,6,8],RAR=['Common','Uncommon','Rare','Fusion I','Legendary','Cursed','Fusion II'],CUP=.0014; /* CUP: the chance a shop charm slot holds a Cursed charm (v1.162, the user: about 1 shop in 150; was .01, 1 in 20) */
/* Charms. r = rarity, c = price, d = description. Scoring hooks get a context c:
   l = fruit tier made (-1 when not a merge), combo, bull, enc, n = fruit in the jar, jd/dl = drops made/left this jar, jm = merges this jar, sm = merges this jar that made a size 4 fruit or smaller,
   first = the first time this size is made this jar, wall = a merging fruit touched a wall, low = the merge was in the bottom third of the jar, trick = a thrown fruit hit a wall and then merged before touching anything else, pu = different tools used this jar, tu = tool uses this jar, gold = gold fruit in the jar, rk = rocks in the jar, sdl = seed levels held, full = every charm slot is filled, high = pile at the gold line, coins, luck, nc = charms owned, ch = this charm's saved state.
   v1.40: gm = gold fruit merged this jar (the one in this merge included), bf = one of the 3 merges after a fruit was destroyed (Bonfire), ov = the pile is over the line, mis = {n}: chance charms that missed this jar (Lucky Clover, Snake Eyes and Four-Leaf Clover add 1 on a miss), ms0 = mis.n before this merge (so charm order never matters),
   nr = no rolls (the score table: chance charms count as ×1), sdn = fruit sizes with a seed, spt = coins spent in the last shop (R.sp), tf = every tool held is fully charged (and at least one is held).
   chip adds points, add adds Mult, x multiplies Mult. Charms with no hook are handled in makeGame or RG.
   dev = a prototype: only in the dev panel, never in the shop, crates or Almanac. req = only offered while the run holds that charm.
   fu = [a, b]: a fusion, made from those two charms. Fusions are rarity 3, never sold, and only come out of boss crates.
   Rarity 4 = Legendary: never in the shop, only out of a bought Charm Crate (CRL per charm inside) or a melon crate (CRT.melon.lg). x0 = where a growing × starts, when not ×1. */
/* pet groups for req: CAT = brings the caterpillar, EAT = a pet that eats fruit, PETS = any pet */
/* a chance charm missed: counted for Rabbit's Foot (c.mis is only there on a real merge, never in the score table) */
const win=(c,v)=>{if(c.mis)c.mis.w=(c.mis.w||0)+1;return v;}; /* v1.278 a "1 in" Mult chance won: Beckoning Cat counts them (the engine empties mis.w after each merge) */
/* v1.278 every item that makes fruit variants: the variant charms are only offered while one is held */
const VRQ=['haunt','bvine','ggraft','lateh','monst','cplum','bhedge','podt','tstem','wisp','dfield','sglass','ftrap','krose','holly','sunf','squash','china','ppear','bfest','hglass','pufv','hhen','lthick','cwill','pogo','jackbox','sbirch','power','aurora','lava','pinata','bubble','dolls','disco','puffer','wine','hollow','souffle','flytrap','starter','confetti','eggs','stunt','slevel','tmix','rcandy','ophouse','nleaf','obask','ehunt','hchest','grena','ofence','cboard','sporch','mutag'];
const miss=c=>{if(c.mis){c.mis.n++;if(c.fl)c.mis.s=1;}return 1;}; /* Four-Leaf Clover (v1.129): a miss makes the next merge's chances certain (c.sure) */
const CAT=['pet','frenzy'],EAT=['pet','frenzy','mole','zoo','hog'],PETS=['pet','frenzy','mole','zoo','bee','bfly','nectar','hog','lady','magpie','hunter','gbat','belfry','ffox','bpos','rpos','ckt','lori','falc','curr','whip','bmin','qok','circus','bprey','mockb','rottn','bseed','cring'],GUM=['bpos','rpos','ffox','ckt','lori','circus','bseed'],NECT=['bee','fox','lori'],BIRD=['magpie','hunter','ckt','lori','falc','curr','whip','bmin','circus','bprey','mockb','bseed','cring'],BEE=['bee','bfly','nectar'],MOLE=['mole','zoo'],BOMB=['boom','volcano','cbomb','gtree','nye','pkeg'],WILD=['joker','fdeck','vine'];
const CH={
 juicer:{n:'Juicer',r:0,c:5,st:3,d:'+1 Mult.',add:c=>RG.cq(c.ch,'juicer')},
 honey:{n:'Honey Pot',r:0,c:5,st:3,d:'Every merge scores +8 points.',chip:c=>8*RG.cq(c.ch,'honey')},
 chain:{n:'Chain Reaction',r:0,c:5,d:'In a combo, the 2nd merge gets +0.5 Mult, the 3rd +1, and so on (up to +4).',add:c=>Math.min(4,c.combo*.5)},
 bull:{n:'Bullseye',r:0,c:5,d:'A dropped fruit that merges before it touches anything else gets ×2 Mult.',x:c=>c.bull?2:1},
 early:{n:'Early Bird',r:0,c:4,d:'×2 Mult for your first 6 drops of each jar.',x:c=>c.jd<=6?2:1},
 clutch:{n:'Photo Finish',r:0,c:4,d:'×2.5 Mult for your last 5 drops of each jar.',x:c=>c.dl<5?2.5:1},
 lucky:{n:'Lucky Clover',r:0,c:5,d:'1 in 4 merges get ×3 Mult.',x:c=>c.l<0||c.nr?1:(c.sure||Math.random()<.25*c.luck)?win(c,3):miss(c)},
 scratch:{n:'Scratch Card',r:0,c:4,st:3,d:'1 in 6 merges pays 1 coin.'},
 lode:{n:'Lodestone',r:0,c:4,o:1,rv:'Every 5th drop is a rock.',d:'Every 5th drop is a Magnet: it pulls in fruit of its size.'},
 piggy:{n:'Piggy Bank',r:0,c:4,st:3,d:'+3 coins every time you clear a jar.'}, /* v1.144.8: restored, v1.124 deleted it by mistake with the Piggy Jar (Golden Goose needs it) */
 bag:{n:'Big Basket',r:0,c:5,st:3,d:'+3 drops in every jar.'} /* v1.172.1 (the user, 14 Dec: a stack of 3 gave 15 drops, too strong): 3 a copy, was 5 */,
 juggle:{n:'Juggler',r:0,c:5,d:'When you use a tool, your other tools each gain 1 charge. A tool can only do this once per drop.'},
 spark:{n:'Spark Plug',r:0,c:5,d:'Every tool starts each jar fully charged.'},
 coupon:{n:'Coupon',r:0,c:4,d:'Everything in the shop costs 1 coin less.'},
 heavy:{n:'Heavyweight',r:1,c:7,d:'Merges that make a size 6 fruit or bigger get ×2.5 Mult. On the Seesaw Jar, size 6 fruit and bigger weigh double.',x:c=>c.l>=5?2.5:1},
 crumbs:{n:'Crumbs',r:1,c:6,d:'Every time you make a fruit of size 4 or smaller, all your merges score +2 points for the rest of the jar.',chip:c=>c.l>=0?(c.sm||0)*2:0},
 hot:{n:'Hot Streak',r:1,c:6,d:'+0.15 Mult for every merge you have made this jar.',add:c=>c.jm*.15},
 vintage:{n:'Vintage',r:1,c:7,d:'Gains +0.08 Mult every time you clear a jar.',add:c=>c.ch.v||0,live:1},
 /* v1.147 skip charms (the user's ask): Truant's Note (Truant award) grows with every skip, Hall Pass (Express Lane award) takes both skip tickets */
 tnote:{n:'Truant\'s Note',r:1,c:6,d:'Gains ×0.12 Mult every time you skip a jar. Starts at ×1.',x:c=>1+(c.ch.v||0),live:'x',g:.12},
 hpass:{n:'Hall Pass',r:2,c:8,d:'When you skip a jar, you take both tickets.'},
 hoard:{n:'Hoarder',r:1,c:6,d:'+0.15 Mult for every fruit in the jar.',add:c=>c.n*.15},
 tidy:{n:'Clean Plate',r:1,c:7,d:'×2 Mult while the jar holds 6 fruit or fewer.',x:c=>c.n<=6&&!c.idle?2:1},
 wallet:{n:'Fat Wallet',r:1,c:7,d:'+0.1 Mult for every coin you hold (up to +4).',add:c=>Math.min(4,c.coins*.1)},
 boom:{n:'Fireworks',r:1,c:6,d:'Every 6th drop is a Boom fruit. Every fruit it blows up counts as a merge.'},
 pet:{n:'Pet Caterpillar',r:1,c:6,d:'Every 5 drops it eats a small fruit (size 3 or less) for 45 points.'},
 compost:{n:'Compost',r:1,c:6,d:'Gains +0.05 Mult every time a fruit is destroyed (removed without merging: Boom, pets, Sieve, Harvest, Scrub, Safety Net).',add:c=>c.ch.v||0,live:1},
 show:{n:'Showman',r:1,c:6,d:'The first time you use each tool in a jar gives +1 Mult until the jar ends.',add:c=>c.pu},
 drive:{n:'Overdrive',r:1,c:6,d:'+0.3 Mult for every tool use this jar.',add:c=>c.tu*.3},
 crowd:{n:'Crowd Pleaser',r:1,c:6,d:'Every tool use scores 25 points.'},
 encore:{n:'Encore',r:1,c:6,d:'After you use a tool, your next merge gets ×3 Mult.',x:c=>c.enc&&c.l>=0?3:1},
 battery:{n:'Battery',r:1,c:6,d:'Tools gain double charge.'},
 shoe:{n:'Horseshoe',r:1,c:6,d:'Every "1 in" chance on your items happens twice as often: 1 in 4 becomes 1 in 2.'},
 metro:{n:'Metronome',r:1,c:6,d:'Combos stay alive for 2.5 seconds instead of 1.'},
 net:{n:'Safety Net',r:1,c:6,d:'If the pile overflows, the top half of the jar is cleared instead. Works once.'},
 bank:{n:'Savings Account',r:1,c:6,d:'Interest can pay up to 8 coins per jar instead of 4.'},
 gold:{n:'Golden Touch',r:1,c:6,d:'Earn 1 coin whenever you make a size 6 fruit or bigger.'},
 dynamo:{n:'Dynamo',r:2,c:8,d:'Every drop gives each tool 1 charge.'},
 snake:{n:'Snake Eyes',r:0,c:5,d:'1 in 6 merges get ×4 Mult.',x:c=>c.l<0||c.nr?1:(c.sure||Math.random()<c.luck/6)?win(c,4):miss(c)},
 gbat:{n:'Ghost Bat',r:1,c:6,d:'A pet. Every 6 drops a ghost bat haunts your next fruit: it drops as a Ghost. Ghost and Glow merges get ×1.75 Mult.',x:c=>c.ghm||c.glm?(RG.skl(c.ch,'h3')?2.25:1.75):1},
 ffox:{n:'Flying Fox',r:1,c:6,d:'A pet. Every 6 drops a flying fox licks your next fruit: it drops Sticky. Sticky merges get ×2 Mult.',chip:c=>c.stk&&RG.skl(c.ch,'j1')?30:0,add:c=>RG.skl(c.ch,'c3')?.5*(c.jstk||0):0,x:c=>c.stk?(RG.skl(c.ch,'s3')?3:2):1},
 bpos:{n:'Brushtail Possum',r:1,c:6,d:'A pet. Every 7 drops a brushtail possum carries a fruit of size 5 or bigger to its twin. They merge with ×1.5 Mult.',x:c=>c.pos==='b'?(RG.skl(c.ch,'t1')?2:1.5):1},
 rpos:{n:'Ringtail Possum',r:1,c:6,d:'A pet. Every 6 drops a ringtail possum carries a fruit of size 4 or smaller to its twin. They merge for +30 points.',chip:c=>c.pos==='r'?30:0},
 ckt:{n:'Cockatoo',r:1,c:6,d:'A pet. Every 6 drops a cockatoo bites a fruit of size 6 or less down one size, for 40 points.',x:c=>c.ckc&&RG.skl(c.ch,'r3')?2:1}, /* v1.169 the birds (step 13 batch 2a, the user's list of 10 Dec) */
 lori:{n:'Rainbow Lorikeet',r:0,c:4,st:5,d:'A pet. You can hold up to 5. +1 Mult for each. Every 7 drops each lorikeet turns a fruit of size 3 or less into a Wildcard.',add:c=>RG.cq(c.ch,'lori'),chip:c=>c.lw&&RG.skl(c.ch,'n2')?25:0,x:c=>c.sq&&RG.skl(c.ch,'q1')?Math.max(2,Math.min(5,RG.cq(c.ch,'lori'))):1} /* v1.171 Squabble grows with the copies (the user: more lorikeets, a stronger tree) */,
 falc:{n:'Peregrine Falcon',r:2,c:8,d:'A pet. Every 5 drops the falcon gets a dive, up to 3. When a fruit you drop would land on its twin, it uses a dive to carry it straight down. That merge gets ×3 Mult.',x:c=>c.dvf?(c.bj&&RG.skl(c.ch,'a1')?4:3):1},
 curr:{n:'Currawong',r:1,c:6,d:'A pet. Every 8 drops a currawong calls, and your last merge scores again.'},
 whip:{n:'Whipbird',r:1,c:6,d:'A pet. Every 7 drops a whipbird cracks its call and every fruit hops. Merges in the next 2 seconds get ×2 Mult.',x:c=>c.whp?2:1},
 bmin:{n:'Bell Miner',r:0,c:4,d:'A pet. Each jar it picks a favourite fruit size. Every merge that makes that size rings: +0.4 Mult for the rest of the jar.',add:c=>(c.bmm||0)+(RG.skl(c.ch,'c3')&&typeof RUN!=='undefined'&&RUN?.01*(RUN.bmr||0):0),x:c=>c.bpl?(RG.skl(c.ch,'p3')?3:2):1},
 qok:{n:'Quokka',r:1,c:6,d:'A pet. A quokka wanders the floor of the jar. Merges in its third of the jar get ×1.5 Mult.',x:c=>c.qkx||1,chip:c=>c.qkp||0}, /* v1.170 the Quokka (step 13 batch 2b) */
 flock:{n:'Flock',r:1,c:6,req:BIRD,d:'When a bird acts, every fruit of size 2 or less hops towards its nearest twin. Each bird you hold raises that by 1 size, up to size 6.'}, /* v1.171 batch 2b (the user, 14 Dec): grows with the birds held (each Lorikeet copy and Early Bird count), flkSw in the engine */
 bbath:{n:'Birdbath',r:1,c:6,req:BIRD,d:'Your birds come 1 drop sooner.'},
 swoop:{n:'Swoop',r:1,c:6,req:BIRD,d:'When a bird acts, your next merge gets ×2 Mult.',x:c=>c.swp?2:1},
 magpie:{n:'Magpie',r:1,c:6,d:'A pet. +0.75 Mult for every gold fruit in the jar. Every 9 drops it flies off and brings back something shiny: a fruit of size 3 or less turns gold.',add:c=>(c.gold||0)*.75,x:c=>RG.skl(c.ch,'f3')?(c.gg?3:c.gm?2:1):1},
 ash:{n:'Ashes',r:1,c:6,d:'Every fruit that is destroyed (removed without merging) scores 15 points.'},
 crit:{n:'Sweet Spot',r:2,c:8,d:'Every 5th merge of a jar gets ×5 Mult.',x:c=>c.l>=0&&c.jm>0&&c.jm%5===0?5:1},
 abacus:{n:'Abacus',r:2,c:8,d:'+0.2 Mult for every seed level you hold.',add:c=>c.sdl*.2},
 crew:{n:'Full House',r:2,c:9,d:'×2 Mult while every charm slot is filled.',x:c=>c.full?2:1},
 soil:{n:'Rich Soil',r:2,c:9,o:1,rv:'Every fruit you drop is one size smaller.',d:'Every fruit you drop is one size bigger.'},
 garg:{n:'Gargoyle',r:1,c:6,d:'Rocks never count as over the line. +0.5 Mult for every rock in the jar.',add:c=>(c.rk||0)*.5},
 wire:{n:'High Wire',r:2,c:8,d:'×3 Mult while the pile reaches the gold line near the top of the jar.',x:c=>c.high?3:1},
 limbo:{n:'Limbo',r:2,c:8,d:'×3 Mult. The line sits lower, by 25% of the jar.',x:()=>3}, /* v1.42: the line move is in bossTick */
 ribbon:{n:'Blue Ribbon',r:2,c:9,d:'Starts at ×1 Mult, +0.2 for every charm you own, this one included (5 charms: ×2).',x:c=>1+.2*c.nc},
 /* rares whose ×Mult grows over the run (DESIGN.md priority 4). live:'x' = the grown value is a ×, shown as ×(1+v) */
 snow:{n:'Snowball',r:2,c:9,d:'Gains ×0.04 Mult every time you clear a jar with 5 or more drops left. Starts at ×1.',x:c=>1+(c.ch.v||0),live:'x'},
 oak:{n:'Old Oak',r:2,c:9,d:'Gains ×0.06 Mult every time you make a size 7 fruit or bigger. Starts at ×1.',x:c=>1+(c.ch.v||0),live:'x'},
 fever:{n:'Melon Fever',r:2,c:9,d:'Gains +1.5 Mult every time you make a size 8 fruit or bigger.',add:c=>c.ch.v||0,live:1},
 /* thin builds (see DESIGN.md): small fruit, seeds, gold, position */
 fry:{n:'Small Fry',r:0,c:4,d:'Merges that make a size 4 fruit or smaller get ×2 Mult.',x:c=>c.l>=1&&c.l<=3?2:1},
 pip:{n:'Pip Collector',r:1,c:6,d:'Gains +0.03 Mult every time you make a size 3 fruit or smaller.',add:c=>c.ch.v||0,live:1},
 bite:{n:'Bite Size',r:1,c:6,d:'Fruit you drop are never bigger than size 3. Every merge scores +4 points.',chip:()=>4},
 gard:{n:'Gardener',r:0,c:4,d:'Every boss you beat (mini bosses too) gives +1 level to the seed of a random fruit size.'},
 packet:{n:'Seed Packet',r:0,c:4,d:'Seeds cost 1 coin less.'},
 sprout:{n:'Sprout',r:1,c:6,d:'The first time you make each fruit size in a jar, that merge gets its seed bonus twice.'},
 leaf:{n:'Gold Leaf',r:0,c:4,d:'The first fruit you drop in each jar is gold.'},
 prosp:{n:'Prospector',r:1,c:6,o:1,rv:'1 in 10 fruit you drop arrives mouldy.',d:'1 in 10 fruit you drop is gold.'},
 alch:{n:'Alchemy',r:1,c:6,d:'1 in 3 times a gold fruit merges, the fruit it makes is gold too.'},
 wall:{n:'Wallflower',r:0,c:4,st:3,d:'Merges touching a wall score +20 points.',chip:c=>c.wall?20*RG.cq(c.ch,'wall'):0},
 low:{n:'Low Tide',r:1,c:7,d:'Merges in the bottom third of the jar get ×2 Mult.',x:c=>c.low?2:1},
 /* pets (DESIGN.md): creatures in the jar, handled in makeGame. Pet combos need a pet (req) */
 bee:{n:'Busy Bee',r:1,c:6,d:'Every 4 drops a bee pollinates a fruit (up to 3 at a time). A pollinated fruit scores ×3 when it merges. Your pets leave pollinated fruit alone.'},
 mole:{n:'Mole',r:1,c:6,d:'Every 6 drops a mole eats a fruit on the floor (size 4 or less) for 40 points.'},
 hog:{n:'Hedgehog',r:1,c:6,d:'Every 7 drops a hedgehog eats the highest fruit of size 6 or smaller, for 40 points. It also comes when the pile reaches the gold line, at most once every 3 drops.'},
 lady:{n:'Ladybird',r:0,c:4,d:'A ladybird rides one fruit. When that fruit merges, the merge scores ×2 and she moves to the new fruit.'},
 bowl:{n:'Pet Bowl',r:0,c:4,req:EAT,d:'+0.3 Mult for every fruit your pets have eaten this jar.',add:c=>(c.ml||0)*.3},
 treats:{n:'Pet Treats',r:0,c:4,req:EAT,d:'Every fruit your pets eat scores 30 more points.'},
 chrys:{n:'Chrysalis',r:1,c:6,req:CAT,d:'Every 4th fruit your caterpillar eats, it turns into a butterfly: +0.5 Mult for the rest of the run.',add:c=>c.ch.v||0,live:1},
 appetite:{n:'Big Appetite',r:1,c:6,req:EAT,d:'Your pets can eat bigger fruit: the caterpillar and mole up to size 5, the hedgehog up to size 7. Eating a size 4 or bigger fruit scores 3 times as much.'},
 /* batch 1 of the pool expansion (v1.43, DESIGN.md "Pool expansion plan"): pets */
 collar:{n:'Pet Collar',r:0,c:4,req:PETS,d:'Your pets gain levels twice as fast.'},
 dbag:{n:'Doggy Bag',r:0,c:4,req:EAT,d:'+0.1 Mult for every fruit your pets have eaten this jar.',add:c=>(c.ml||0)*.1},
 pcount:{n:'Pollen Count',r:0,c:5,req:BEE,d:'+0.5 Mult for every pollinated fruit in the jar.',add:c=>(c.pn||0)*.5},
 truffle:{n:'Truffle Hunt',r:0,c:4,req:MOLE,d:'Every fruit your Mole eats pays 1 coin.'},
 wfed:{n:'Well Fed',r:1,c:6,req:EAT,d:'Once your pets have eaten 3 fruit in a jar, ×2 Mult for the rest of the jar.',x:c=>(c.ml||0)>=3?2:1},
 pack:{n:'Pack Leader',r:1,c:7,req:PETS,d:'Starts at ×1 Mult, +0.25 for every pet you hold.',x:c=>1+.25*(c.npt||0)},
 xpol:{n:'Cross-Pollination',r:1,c:6,req:BEE,d:'The first pollinated merge of each jar gives +1 level to the seed of the size it makes.'},
 /* bombs (Boom fruit come from Fireworks, Volcano and the Cherry Bomb tool) */
 shortf:{n:'Short Fuse',r:0,c:4,req:BOMB,d:'Boom fruit go off the moment they land. Every fruit they hit gives +0.2 Mult for the rest of the jar.',add:c=>(c.sf||0)*.2},
 shrap:{n:'Shrapnel',r:0,c:4,req:BOMB,d:'Boom blasts reach 50% further and hit up to 5 fruit instead of 3.'},
 demo:{n:'Demolition',r:0,c:5,d:'Every merge scores +3 points for every fruit destroyed (removed without merging) this jar.',chip:c=>(c.kd||0)*3},
 zbomb:{n:'Zest Bomb',r:1,c:6,req:BOMB,d:'Boom fruit only hit Citrus (Lemons and Oranges), up to 3 anywhere in the blast. Every Citrus destroyed gives +0.3 Mult for the rest of the jar.',add:c=>(c.zb||0)*.3},
 bbomb:{n:'Bloom Bomb',r:1,c:6,req:BOMB,d:'Boom fruit grow the fruit they hit one size instead of destroying them, then turn into a Wildcard.'},
 cblast:{n:'Chain Blast',r:1,c:6,req:BOMB,d:'1 in 2 fruit destroyed by a Boom explode too. Those can set off more, up to 3 in a row.'},
 /* batch 2 (v1.44): Wildcards, a new special fruit that merges with any size, makes one size up from the bigger and scores half */
 joker:{n:'Joker Seed',r:1,c:6,d:'Every 10th fruit is a Wildcard. It merges with a fruit of any size and makes one size up from the bigger of the two. Wildcard merges score half.'},
 wcard:{n:'Wild Card',r:0,c:4,req:WILD,d:'Wildcard merges score full points instead of half.'},
 masq:{n:'Masquerade',r:1,c:6,req:WILD,d:'A merge with a Wildcard counts as all 6 fruit families at once.'},
 /* families */
 csq:{n:'Citrus Squeeze',r:0,c:4,d:'Citrus merges (two Lemons or two Oranges) give every tool +1 charge.'},
 tpunch:{n:'Tropical Punch',r:0,c:4,d:'Two Pineapples (8) merging pay 3 coins.'},
 bbowl:{n:'Berry Bowl',r:0,c:4,d:'Berry merges (two Strawberries or two Grapes) in a combo score +20 points.',chip:c=>c.be&&c.combo>=1?20:0},
 fsalad:{n:'Fruit Salad',r:1,c:6,d:'In a combo, the merge that brings it to 3 different families gets ×3 Mult.',x:c=>c.fs3?3:1},
 orch:{n:'Orchardist',r:1,c:6,d:'+0.5 Mult for every Orchard item you hold.',add:c=>(c.nor||0)*.5},
 /* boss counters: turn mould, frost and Sticky into a payoff */
 bcheese:{n:'Blue Cheese',r:1,c:6,d:'Mouldy fruit can merge with each other, and those merges get ×2 Mult.',x:c=>c.mo?2:1},
 isculpt:{n:'Ice Sculptor',r:1,c:6,d:'A fruit that has been frozen gets ×2 Mult on its next merge.',x:c=>c.wz?2:1},
 stooth:{n:'Sweet Tooth',r:0,c:4,d:'Sticky fruit score +20 points when they merge.',chip:c=>c.stk?20:0},
 /* batch 3 (v1.45): small fruit */
 psq:{n:'Pip Squeak',r:0,c:4,d:'Every merge that makes a Strawberry (2) pushes the fruit around it apart a little.'},
 gberry:{n:'Golden Berry',r:0,c:5,d:'1 in 8 merges that make a Strawberry (2) make it gold.'},
 kindl:{n:'Kindling',r:1,c:6,d:'Merges that make a Strawberry (2) or Grape (3) give every tool +1 charge, once per drop.'},
 nurs:{n:'Nursery',r:1,c:6,d:'+0.25 Mult for every Cherry and Strawberry in the jar. Two Cherries merging get ×2 Mult.',add:c=>(c.ncs||0)*.25,x:c=>c.l===1?2:1},
 /* big fruit */
 bbrk:{n:'Big Break',r:0,c:5,d:'The first merge of each jar that makes a size 7 fruit or bigger gets ×3 Mult.',x:c=>c.bb1?3:1},
 ball:{n:'Ballast',r:0,c:4,d:'Apples (6) and bigger fall 30% faster and push other fruit harder.'},
 sky:{n:'Skyline',r:1,c:7,d:'Starts at ×1 Mult, +0.25 for every different size from 6 up in the jar.',x:c=>1+.25*(c.sk6||0)},
 lslide:{n:'Landslide',r:1,c:6,d:'Making a fruit of size 8 or bigger shakes the pile for 3 seconds so it settles, like a free Rumble. It also gives +2 Mult for the rest of the jar.',add:c=>(c.ls||0)*2},
 /* combo */
 fin:{n:'Finisher',r:0,c:4,d:'When a combo of 2 or more merges ends, it scores +25 points for every merge in it.'},
 rfire:{n:'Rapid Fire',r:0,c:4,d:'Drop 3 fruit within 2 seconds: +0.3 Mult for the rest of the jar.',add:c=>(c.rf||0)*.3},
 dom:{n:'Domino',r:1,c:6,d:'The 4th merge of a combo gives 1 drop back.'},
 droll:{n:'Drumroll',r:1,c:6,d:'The 3rd merge of every combo gives +0.2 Mult for the rest of the jar.',add:c=>(c.drn||0)*.2},
 /* gold */
 pdirt:{n:'Pay Dirt',r:0,c:4,d:'The first gold merge of each jar pays 3 more coins.'},
 gplate:{n:'Gold Plating',r:1,c:6,d:'Gold fruit never count as over the line.'},
 gstd:{n:'Gold Standard',r:1,c:7,d:'+0.1 Mult for every coin gold fruit have paid you this run (up to +5).',add:c=>Math.min(5,(c.gco||0)*.1)},
 /* batch 4 (v1.46): seeds */
 cbin:{n:'Compost Bin',r:0,c:4,d:'Seeds cost 1 coin less for every fruit destroyed in the jar you just played, up to 3 less.'},
 hmoon:{n:'Harvest Moon',r:1,c:6,d:'In each jar, the first time you make a size with a seed of level 3 or higher, that merge gets ×3 Mult.',x:c=>c.first&&(c.sdv||0)>=3?3:1},
 sbank:{n:'Seed Bank',r:1,c:6,d:'Seed prices stop rising once a seed reaches level 3.'},
 /* tools */
 jstart:{n:'Jump Start',r:0,c:4,d:'The first merge of each jar gives every tool +2 charge.'},
 tremor:{n:'Tremor',r:0,c:4,d:'Using Shake or Rumble gives your other tools +1 charge.'},
 recyc:{n:'Recycler',r:1,c:6,d:'Every 4th tool use in a jar is free: the tool keeps its charge.'},
 tsmith:{n:'Toolsmith',r:1,c:6,d:'Tools you aim at a fruit need 2 less charge, but never less than 2. For example Ripen, Twin, Midas, Anchor, Lead Weight, Shears and Petrify.'},
 /* position and rocks */
 fshow:{n:'Floor Show',r:0,c:4,st:3,d:'Merges touching the floor score +15 points.',chip:c=>c.floor?15*RG.cq(c.ch,'fshow'):0},
 balc:{n:'Balcony',r:0,c:4,d:'Merges above the gold line near the top of the jar score +40 points.',chip:c=>c.hi?40:0},
 ppol:{n:'Pebble Polish',r:0,c:4,d:'Every rock touching a merge adds +15 points to it.',chip:c=>(c.rkt||0)*15},
 cstage:{n:'Centre Stage',r:1,c:6,d:'Merges in the middle third of the jar get ×2 Mult.',x:c=>c.mid?2:1},
 geode:{n:'Geode',r:1,c:6,d:'A rock touched by 3 merges cracks open into a gold fruit of its size.'},
 /* economy and chance */
 tjar:{n:'Tip Jar',r:0,c:4,st:3,d:'Every 10th merge of a jar pays 1 coin.'},
 lchange:{n:'Loose Change',r:0,c:4,d:'Selling a charm gives 2 more coins.'},
 cint:{n:'Compound Interest',r:1,c:7,d:'+0.05 Mult for every coin of interest you have earned this run (up to +5).',add:c=>Math.min(5,(c.intc||0)*.05)},
 dnoth:{n:'Double or Nothing',r:1,c:6,d:'Every merge has a 1 in 2 chance of ×2 Mult. Otherwise it gets ×0.75.',x:c=>c.l<0||c.nr?1:(c.sure||Math.random()<Math.min(.75,.5*c.luck))?win(c,2):(miss(c),.75)},
 /* throwing */
 lob:{n:'Lob',r:0,c:4,req:'sling',d:'Slingshot throws are 30% faster.'},
 /* Orchard expansion (v1.47): 20 Orchard items, most of them uncommon, each feeding a new build from the side. rv = what Sour Graft makes it do */
 mtap:{n:'Maple Tap',r:0,c:4,o:1,rv:'Every 7th fruit is a rock.',d:'Every 7th fruit is Sticky and stays where it lands.'},
 smaple:{n:'Sugar Maple',r:0,c:4,o:1,rv:'Every 10th fruit is a rock.',d:'Every 10th fruit is Candied: when it merges, the merge scores +40 points.'},
 corch:{n:'Cherry Orchard',r:0,c:4,o:1,rv:'Cherries (1) drop half as often.',d:'Cherries (1) drop twice as often.'},
 mring:{n:'Mushroom Ring',r:0,c:4,o:1,rv:'Every 12th fruit you drop is a rock.',d:'Every 12th fruit you drop arrives mouldy.'},
 fpock:{n:'Frost Pocket',r:0,c:4,o:1,rv:'Every 10th fruit you drop is a rock.',d:'Every 10th fruit you drop freezes where it lands for 3 seconds.'},
 wsock:{n:'Wind Sock',r:0,c:4,o:1,req:'sling',rv:'Thrown fruit fly 25% less far.',d:'Thrown fruit fly 25% further.'},
 vine:{n:'Grafting Vine',r:1,c:6,o:1,rv:'Every 12th fruit is a rock.',d:'Every 12th fruit is a Wildcard. It merges with a fruit of any size and makes one size up from the bigger, for half the points.'},
 gtree:{n:'Gunpowder Tree',r:1,c:6,o:1,rv:'Every 7th fruit is a rock.',d:'Every 7th fruit is a Boom fruit. Every fruit it blows up counts as a merge.'},
 treat:{n:'Treat Tree',r:1,c:6,o:1,req:EAT,rv:'Every 8th fruit is a rock.',d:'Every 8th fruit is a Treat. Your pets eat Treats first, and every Treat eaten gives that pet 1 XP towards its next level.'},
 dblos:{n:'Double Blossom',r:1,c:6,o:1,rv:'Every 10th fruit you drop is a rock.',d:'Every 10th fruit you drop comes with a free copy beside it.'},
 sbush:{n:'Spark Bush',r:1,c:6,o:1,rv:'Every 8th fruit is a rock.',d:'Every 8th fruit is Charged: when it merges, every tool gets +1 charge.'},
 mtree:{n:'Money Tree',r:1,c:6,o:1,rv:'Every 10th fruit is a rock.',d:'Every 10th fruit carries a coin: when it merges, it pays 1 coin.'},
 vol:{n:'Volunteer Seedlings',r:1,c:6,o:1,rv:'Every 8th fruit is a Cherry (1).',d:'Finds the fruit size where your seed has the most levels. Every 8th fruit is one size below it, up to an Orange (5), so two of them merge into that size.'},
 term:{n:'Termite Mound',r:1,c:6,o:1,rv:'Every 12th fruit is a rock.',d:'Every 12th fruit is Brittle: if it has not merged 6 seconds after landing, it crumbles away (counts as destroyed).'},
 tbrz:{n:'Tropical Breeze',r:1,c:6,o:1,rv:'Every 20th fruit is a Cherry (1).',d:'Every 20th fruit is a Pineapple (8).'},
 glade:{n:'Firefly Glade',r:1,c:6,o:1,rv:'Every 6th fruit is a rock.',d:'Every 6th fruit Glows. A merge with a glowing fruit always counts as part of a combo, however long it has been.'},
 sink:{n:'Sinkhole',r:1,c:6,o:1,rv:'Every 8th fruit you drop is a rock.',d:'Every 8th fruit you drop is Heavy, like Lead Weight: 8 times the mass, it sinks and pushes other fruit aside.'},
 srain:{n:'Seed Rain',r:1,c:5,o:1,rv:'Every 6th fruit is a Lemon (4).',d:'Every 6th fruit is a Cherry (1) or a Strawberry (2).'},
 gourd:{n:'Gourd Vine',r:2,c:8,o:1,rv:'Every 15th fruit is a Cherry (1).',d:'Every 15th fruit is a Pear (7).'},
 cellar:{n:'Root Cellar',r:2,c:9,o:1,rv:'Every 8th fruit is a rock.',d:'Adds a Hold box under Next. Tap it to store your Next fruit. Tap it again to swap Next with the stored fruit. The box empties at the end of each jar.'},
pyo:{n:'Pick Your Own',r:1,c:6,o:1,rv:'Every 8th fruit is a rock.',d:'Every 5th fruit comes with a second one. Pick which to drop.'},
terr:{n:'Terraces',r:2,c:9,o:1,rv:'Every 8th fruit is a rock.',d:'The fruit you hold changes size as you move it. Over the left third of the jar it is a size smaller. Over the right third it is a size bigger, up to an Orange (5). Works on sizes 1 to 4.'},
seasons:{n:'Four Seasons',r:1,c:6,o:1,rv:'Every 8th fruit is a rock.',d:'The season turns every 8 fruit. Spring: more Cherries and Strawberries. Summer: every fruit a size bigger. Autumn: 1 in 4 an Apple (6). Winter: every 3rd fruit freezes where it lands.'},
wfall:{n:'Windfall',r:0,c:5,o:1,rv:'Every 8th fruit is a rock.',d:'A destroyed fruit comes back as the fruit after Next. Works on fruit up to an Orange (5), with 3 waiting at most.'},
comp:{n:'Companion Planting',r:1,c:6,o:1,rv:'Every 8th fruit is a rock.',d:'Every 4th fruit is the size of the highest fruit in the jar (up to an Orange (5)).'},
bump:{n:'Bumper Crop',r:1,c:6,o:1,rv:'Every 8th fruit is a rock.',d:'When the fruit you hold and Next are the same size, they join into one fruit a size bigger. A new Next is drawn. Works on fruit up to a Lemon (4).'},
mono:{n:'Monoculture',r:0,c:5,o:1,rv:'Every 8th fruit is a rock.',d:'The first size you merge in a jar drops about twice as often for the rest of the jar. Works on fruit up to an Orange (5).'},
drill:{n:'Seed Drill',r:1,c:6,o:1,rv:'Every 9th fruit is a rock.',d:'Remembers your first 5 fruit of each jar. After them, every 3rd fruit is the next of those 5, in order.'},
dand:{n:'Dandelion Clock',r:1,c:6,o:1,rv:'Every 9th fruit is a rock.',d:'Every 7th fruit floats down slowly on a seed tuft and drifts towards where you aim until it lands.'},
haunt:{n:'Haunted Orchard',r:1,c:6,o:1,rv:'1 in 9 fruit is a rock.',d:'1 in 9 fruit is a Ghost. It sinks through every fruit that is not its size. When it meets one of its size, or the floor, it turns solid.'},
bvine:{n:'Balloon Vine',r:1,c:6,o:1,rv:'1 in 10 fruit is a rock.',d:'1 in 10 fruit is a Balloon. Once it lands, it floats up to just under the line and waits there for 5 drops. Then it pops and falls. It never counts as over the line.'},
ggraft:{n:'Glasshouse Graft',r:1,c:6,o:1,rv:'1 in 8 fruit is a rock.',d:'1 in 8 fruit is Glass. Drop a bigger fruit onto it and it shatters into two fruit one size smaller. A Cherry just breaks.'},
monst:{n:'Monstera',r:1,c:6,o:1,rv:'1 in 8 fruit is a rock.',d:'1 in 8 fruit is Overripe. If it has not merged 4 drops after landing, it grows one size by itself, up to a Pineapple (8).'}, /* v1.161 (the user's pick): a second Overripe source that raises the growth cap; with Late Harvest (or Old Henhouse) too, up to a Peach (9) (hidden, Jungle Floor) */
lateh:{n:'Late Harvest',r:1,c:6,o:1,rv:'1 in 8 fruit is a rock.',d:'1 in 8 fruit is Overripe. If it has not merged 4 drops after landing, it grows one size by itself, up to a Pear (7).'},
cplum:{n:'Chameleon Plum',r:1,c:6,o:1,rv:'1 in 9 fruit is a rock.',d:'1 in 9 fruit is a Chameleon. Its merge scores as if it made the biggest fruit in the jar. The higher the pile, the more it pays: ×1.5 Mult when green, ×2 when yellow (above half the jar), ×3 when red (above three quarters). The new fruit is a Chameleon too.'},
bhedge:{n:'Bramble Hedge',r:1,c:6,o:1,rv:'1 in 10 fruit is a rock.',d:'1 in 10 fruit is Thorny. When it first lands on fruit, it pops the smallest one it touches. That fruit counts as destroyed.'},
podt:{n:'Seedpod Tree',r:1,c:6,o:1,rv:'1 in 10 fruit is a rock.',d:'1 in 10 fruit is a Seedpod: when it merges, a Cherry (1) drops out beside the new fruit.'},
mutag:{n:'Mutagen',r:1,c:6,o:1,rv:'Every 10th fruit is a rock.',d:'Every 10th fruit is a random fruit variant, any of the 11.'},
bbrush:{n:'Bottlebrush',r:0,c:5,o:1,req:['bee','bfly','nectar','ffox','lori','circus'],rv:'Cherries, Strawberries and Grapes drop less often.',d:'Bees, flying foxes and lorikeets come 1 drop sooner. Cherries, Strawberries and Grapes drop a little more often.'}, /* v1.171 batch 2b: NECT pets 1 sooner (pI), sizes 1 to 3 weight ×1.25 in genT */
gumt:{n:'Gum Tree',r:1,c:6,o:1,req:GUM,rv:'Every 10th fruit is a rock.',d:'Possums, flying foxes, cockatoos and lorikeets get 1 more skill point.'}, /* v1.171 batch 2b: GUM pets +1 point in RG.pp (not double XP: Pet Collar) */
school:{n:'Boarding School',r:1,c:6,o:1,req:R=>R.ch.filter(c=>PLK[c.id]).length>=2,rv:'Every 9th fruit is a rock.',d:'Keeps one pet out of your charm slots. It does nothing while it is there. Swap it with a pet in your slots at any time, even during a jar. A pet that comes back starts its wait again.'}, /* v1.171 batch 2b (the user's version): R.sch the pet at school, RG.sch swaps, the engine's pjoin resets its wait */
 /* v1.149 the double-variant fusions (the user's, 8 Dec): each keeps both halves' variants and adds a double, a fruit that is one variant, then the other */
 hglass:{n:'Haunted Glasshouse',r:3,c:12,o:1,fu:['haunt','ggraft'],rv:'About 1 in 4 fruit is a rock.',d:'1 in 9 fruit is a Ghost and 1 in 8 is Glass. 1 in 12 is a Wraithglass. It sinks like a Ghost, then turns to Glass when it stops.'},
 pufv:{n:'Puffball Vine',r:3,c:12,o:1,fu:['bvine','podt'],rv:'1 in 5 fruit is a rock.',d:'1 in 10 fruit is a Balloon and 1 in 10 is a Seedpod. 1 in 12 is a Puffball. It floats up like a Balloon, then pops into a Seedpod. It drops a Cherry when it merges, popped or not.'},
 hhen:{n:'Old Henhouse',r:3,c:12,o:1,fu:['lateh','tstem'],rv:'1 in 5 fruit is a rock.',d:'1 in 8 fruit is Overripe and 1 in 12 is a Double Yolk. 1 in 12 is a Rotten Egg. It grows by itself like an Overripe fruit, then turns into a Double Yolk. After a Double Yolk merge, the new fruit keeps pulling in fruit of its size and merging until none are left.'},
 lthick:{n:'Lizard Thicket',r:3,c:12,o:1,fu:['bhedge','cplum'],rv:'1 in 5 fruit is a rock.',d:'1 in 9 fruit is a Chameleon and 1 in 10 is Thorny. 1 in 12 is a Bramble Lizard. It pops the first fruit it touches like a Thorny fruit, then stays a Chameleon.'},
tstem:{n:'Twin Stem',r:1,c:6,o:1,rv:'1 in 12 fruit is a rock.',d:'1 in 12 fruit is a Double Yolk. When it merges, the new fruit pulls in the nearest fruit of its size and merges again.'},
wisp:{n:"Will-o'-Wisp",r:0,c:4,o:1,rv:'1 in 14 fruit is a rock.',d:'1 in 14 fruit is a Ghost (it sinks through other sizes until it meets its own).'},
dfield:{n:"Dandelion Field",r:0,c:4,o:1,rv:'1 in 14 fruit is a rock.',d:'1 in 14 fruit is a Balloon (it floats up under the line for 5 drops, then pops).'},
sglass:{n:"Sugar Glass Pear",r:0,c:4,o:1,rv:'1 in 14 fruit is a rock.',d:'1 in 14 fruit is Glass (a bigger fruit dropped on it shatters it into two smaller ones).'},
ftrap:{n:"Fruit Fly Trap",r:0,c:4,o:1,rv:'1 in 14 fruit is a rock.',d:'1 in 14 fruit is Overripe. If it has not merged 4 drops after landing, it grows one size by itself.'},
krose:{n:"Kaleidoscope Rose",r:0,c:4,o:1,rv:'1 in 14 fruit is a rock.',d:'1 in 14 fruit is a Chameleon. Its merge scores as if it made the biggest fruit in the jar, and more when the pile is high. The new fruit is a Chameleon too.'},
holly:{n:"Holly Bush",r:0,c:4,o:1,rv:'1 in 14 fruit is a rock.',d:'1 in 14 fruit is Thorny (it pops the smallest fruit it first lands on).'},
sunf:{n:"Sunflower Row",r:0,c:4,o:1,rv:'1 in 14 fruit is a rock.',d:'1 in 14 fruit is a Seedpod (a Cherry drops out when it merges).'},
squash:{n:"Siamese Squash",r:0,c:4,o:1,rv:'1 in 14 fruit is a rock.',d:'1 in 14 fruit is a Double Yolk. When it merges, the new fruit pulls in the nearest fruit of its size and merges again.'},
runner:{n:'Strawberry Runners',r:0,c:4,o:1,rv:'Strawberries (2) drop half as often.',d:'Strawberries (2) drop twice as often.'},
vineyd:{n:'Vineyard',r:0,c:4,o:1,rv:'Grapes (3) drop half as often.',d:'Grapes (3) drop twice as often.'},
lterr:{n:'Lemon Terrace',r:0,c:4,o:1,rv:'Lemons (4) drop half as often.',d:'Lemons (4) drop twice as often.'},
oblos:{n:'Orange Blossom',r:0,c:4,o:1,rv:'Oranges (5) drop a third as often.',d:'Oranges (5) drop three times as often (1 in 20 becomes 3 in 20).'},
valen:{n:'Valencia Grove',r:1,c:6,o:1,rv:'1 in 10 fruit you drop is a Cherry (1).',d:'1 in 10 fruit you drop is an Orange (5).'},
scrump:{n:'Scrumping',r:1,c:6,o:1,rv:'1 in 14 fruit you drop is a Cherry (1).',d:'1 in 14 fruit you drop is an Apple (6).'},
espal:{n:'Pear Espalier',r:2,c:8,o:1,rv:'1 in 15 fruit you drop is a Cherry (1).',d:'1 in 15 fruit you drop is a Pear (7).'},
brom:{n:'Bromeliad Bed',r:2,c:8,o:1,rv:'1 in 18 fruit you drop is a Cherry (1).',d:'1 in 18 fruit you drop is a Pineapple (8).'},
mulch:{n:'Rich Mulch',r:2,c:8,o:1,rv:'Your other Orchard items that make a fruit drop more often are half as strong.',d:'Your other Orchard items that make a fruit drop more often are 50% stronger.'},
gapple:{n:'Golden Apple Tree',r:2,c:9,o:1,rv:'Every 12th fruit is a Cherry (1).',d:'Every 12th fruit is a gold Apple (6). It scores ×3 and pays 4 coins when it merges.'},
 /* legendaries: each one breaks a rule, or grows ×Mult over the run. Phoenix (no slot, grows on a save) and Cornucopia in makeGame, White Flag in RG.jarCfg and RG.advance, Stowaway in RG.slots, RG.os and RG.score, Heirloom grows in RG.advance (g = growth). NSL = the ones that take no slot */
 phoenix:{n:'Phoenix',r:4,c:15,d:'Starts at ×1 Mult. Once in every jar, if the pile overflows, the top half of the jar is cleared instead. Each fruit cleared scores twice its size\'s base points. Then Phoenix gains ×0.5 Mult. Takes no charm slot.',x:c=>1+(c.ch.v||0),live:'x'},
 horn:{n:'Cornucopia',r:4,c:15,d:'×1.5 Mult. Every merge that makes an Orange (5) or bigger gives 1 drop back.',x:()=>1.5}, /* v1.41: growth per drop left and drops from a Lemon measured 80 to 88% with the bot, cut */
 heir:{n:'Heirloom',r:4,c:15,d:'Gains ×0.1 Mult every time you clear a jar. Starts at ×1.25.',x:c=>1.25+(c.ch.v||0),live:'x',x0:1.25,g:.1},
 stow:{n:'Stowaway',r:4,c:15,d:'Takes no charm slot. ×1.75 Mult. +1 Orchard slot. The charm furthest right, other than this one, counts twice for points and Mult.',x:()=>1.75},
 flag:{n:'White Flag',r:4,c:15,d:'Bosses never reach phase 2 and bring no curses. Boss targets are 10% lower. Gains ×0.08 Mult for every boss you beat (mini bosses too). Starts at ×1.',x:c=>1+(c.ch.v||0),live:'x',g:.08,q:.9},
 /* active legendaries (v1.41): n2 = how many merges or drops it lasts, xm = what its merges score ×, gl = the gold it gives (2 = Golden Hand's). act = the charge one use needs, 1 per merge, kept in the charm as c (none = full). Tap the charm in a jar, then Use (G.g.act). Effects in act() in makeGame */
 grain:{n:'Golden Rain',r:4,c:15,act:10,gl:2,d:'Active (tap it in a jar, then Use; 10 charge, 1 per merge): every fruit in the jar turns gold. Each scores ×3 and pays 4 coins when it merges.'},
 nova:{n:'Supernova',r:4,c:15,act:8,xm:10,d:'Active (tap it in a jar, then Use; 8 charge, 1 per merge): every fruit that has a match in the jar merges with it at once. Those merges score ×10.'},
 lime:{n:'Limelight',r:4,c:15,act:10,n2:8,d:'Active (tap it in a jar, then Use; 10 charge, 1 per merge): your next 8 merges score ×4.'},
 passer:{n:'Passerby',r:4,c:15,act:6,n2:6,d:'Active (tap it in a jar, then Use; 6 charge, 1 per merge): a Russian Blue cat carries your next 6 fruit and sets each one down on its match. If a fruit has no match, the cat grows it to the nearest bigger size in the jar first. Those 6 drops are free. Takes no charm slot.'},
 /* throwing fruit (being tested) */
 trick:{n:'Trick Shot',r:1,c:6,req:'sling',d:'A thrown fruit that bounces off a wall and merges before touching anything else gets ×3 Mult.',x:c=>c.trick?3:1},
 /* style (v1.36): throwing charms need the Slingshot tool (req). c.wb = wall bounces of thrown fruit this jar, c.pin = wall bounces of the thrown fruit in this merge, c.wt = seconds waited before the last drop */
 ricochet:{n:'Ricochet',r:0,c:5,req:'sling',d:'+0.2 Mult for every wall bounce of a thrown fruit this jar, up to +3.',add:c=>Math.min(3,(c.wb||0)*.2)},
 curve:{n:'Curveball',r:1,c:6,req:'sling',d:'A thrown fruit curves towards the nearest fruit of its size.'},
 pinball:{n:'Pinball',r:2,c:9,req:'sling',d:'A thrown fruit gets ×1.25 Mult for every wall bounce, up to 4. It must merge before it comes to rest.',x:c=>Math.pow(1.25,Math.min(4,c.pin||0))},
 quick:{n:'Quick Hands',r:0,c:4,d:'You can drop again 0.3 seconds after a drop, instead of 0.55.'},
 slow:{n:'Slow Cook',r:1,c:6,d:'+0.5 Mult for every second you waited before your last drop (up to +2).',add:c=>Math.min(2,(c.wt||0)*.5)},
 linger:{n:'Lingering',r:1,c:6,d:'Tools that last a few drops last 2 more. Tools you switch on (Slingshot, Moon Boots) use 1 charge every 2 drops instead of every drop.'},
 /* v1.40: ×Mult for builds that had none of their own (combo, destruction, economy, seeds, gold, tools, chance, the full jar). Context fields in the comment above CH. Family Tree is in RG.score */
 cresc:{n:'Crescendo',r:1,c:7,d:'In a combo, the 2nd merge and every merge after it get ×2 Mult.',x:c=>c.combo>=1?2:1},
 echo:{n:'Echo',r:1,c:6,d:'Every 5th merge in a jar scores twice.'}, /* v1.131 step 4: new verbs (retrigger, looser merges, growth on the fruit, destroy to grow, a different score, self-destruct), all in the engine or RG */
 dtake:{n:'Double Take',r:1,c:6,d:'A merge that makes the same fruit size as the merge before it scores twice.'},
 close:{n:'Close Enough',r:2,c:8,d:'On its first touch, a fruit you drop can also merge with a fruit one size bigger or smaller. It makes one size up from the bigger one.'},
 htrick:{n:'Hat Trick',r:2,c:8,d:'When two fruit merge and another fruit of that size is close by, it joins in. The three make one fruit 2 sizes bigger. That counts as two merges, and both score.'},
 ripe:{n:'Ripening',r:0,c:4,d:'Every fruit gains +2 points each drop it stays in the jar (up to +30). A merge scores the points of both fruit.'},
 fertile:{n:'Fertile Ground',r:1,c:6,d:'A fruit resting on the jar floor for 5 drops grows one size (once each, up to size 9).'},
 gobble:{n:'Gobbler',r:2,c:8,d:'When you sell another charm, Gobbler eats it: you get no coins, but +0.25 Mult for every coin it would have sold for.',add:c=>c.ch.v||0,live:1},
 moment:{n:'Momentum',r:1,c:6,d:'Every merge also scores 0.5% of your jar score so far.'},
 glass:{n:'Glass Blade',r:1,c:7,d:'×3 Mult. It shatters (and is gone after the jar) the moment your pile goes over the line.',x:c=>c.ch.brk?1:3},
 knock:{n:'Knockout',r:1,c:6,d:'In a combo, every merge from the 3rd on is a Knockout. It gets ×2 Mult and punches away the fruit touching it.',x:c=>c.combo>=2&&c.l>=0?2:1}, /* v1.77: the punch is in the engine (knockF), the comic hit in fx.js */
 bonfire:{n:'Bonfire',r:1,c:6,d:'After a fruit is destroyed (removed without merging), your next 3 merges get ×2 Mult.',x:c=>c.bf&&c.l>=0?2:1},
 spender:{n:'Big Spender',r:1,c:7,d:'Starts at ×1 Mult, +0.1 for every 2 coins you spent in the last shop (up to ×2).',x:c=>Math.min(2,1+.1*Math.floor((c.spt||0)/2))},
 poly:{n:'Polyculture',r:1,c:7,d:'Starts at ×1 Mult, +0.1 for every fruit size you hold a seed for.',x:c=>1+.1*(c.sdn||0)},
 hall:{n:'Hallmark',r:1,c:6,d:'Starts at ×1 Mult, +0.5 for every gold fruit merged this jar (up to ×3).',x:c=>Math.min(3,1+.5*(c.gm||0))},
 fright:{n:'Stage Fright',r:2,c:9,d:'×2 Mult while every tool you hold is fully charged.',x:c=>c.tf?2:1},
 foot:{n:"Rabbit's Foot",r:0,c:5,req:['lucky','snake','fourleaf'],d:'+0.15 Mult for the rest of the jar every time Lucky Clover, Snake Eyes or Four-Leaf Clover misses on a merge.',add:c=>(c.ms0||0)*.15},
 brink:{n:'Brinkmanship',r:2,c:9,d:'Merges made while the pile is over the line get ×3 Mult.',x:c=>c.ov&&c.l>=0?3:1},
 ftree:{n:'Family Tree',r:1,c:6,d:'These fruit come in pairs: Strawberry and Grape, Lemon and Orange, Apple and Pear, Rockmelon and Watermelon. Each one adds half of its partner\'s seed levels to its own. Peach and Pineapple have no partner.'},
 /* v1.148 variant payoffs, each opened by a Variety award: Specimen Board (+Mult per variant kind this jar, c.vn), Chimera (a merge with a variant makes a variant) */
 spec:{n:'Specimen Board',r:0,c:4,d:'+0.5 Mult for each different fruit variant dropped in this jar.',add:c=>(c.vn||0)*.5},
 chim:{n:'Chimera',r:4,c:15,d:'Fruit variants can also merge with a fruit one size bigger or smaller. When a fruit variant merges, the new fruit is a variant too. It is a kind your Orchard items make. If they make none, it can be any kind.'},
 splice:{n:'The Splice',r:4,c:15,d:'Every fruit variant turns into a double as you drop it: two variants in one fruit. It can be any double that has that variant in it. Doubles from your Orchard come twice as often.'} /* v1.149 */,
 /* v1.148 variant bends, batch 1: each needs a source of its variant (or Mutagen) and is opened by tier 2 of that variant's award ladder */
 seance:{n:'Séance',r:2,c:8,req:['haunt','wisp','wine','hollow','stunt','slevel','tmix','mutag'],d:'Every Ghost sinks to the floor, past its own size too. Then it rises to the nearest fruit of its size and merges with it into a fruit two sizes up.'},
 popper:{n:'Party Popper',r:1,c:6,req:['bvine','dfield','bfest','bubble','puffer','souffle','obask','mutag'],d:'When a Balloon pops, every fruit touching it grows one size.'},
 kintsugi:{n:'Kintsugi',r:2,c:8,req:['ggraft','sglass','china','pinata','bubble','dolls','disco','rcandy','ophouse','mutag'],d:'Glass shatters under any fruit that lands on it. Its two halves turn gold and join back into one gold fruit. That counts as a merge.'},
 compote:{n:'Compote',r:1,c:6,req:['lateh','ftrap','wine','souffle','flytrap','starter','mash','rcandy','nleaf','mutag','monst'],d:'An Overripe fruit that grows by itself scores as a merge and keeps your combo going.'},
 /* v1.270 (the user's notebook, go of 29 Dec): the variants that needed a push. They play a splash where they act and keep nothing on the jar (splash.js) */
 helium:{n:'Helium',r:0,c:4,req:['bvine','dfield','bfest','bubble','puffer','souffle','obask','mutag'],d:'Balloons float for 10 drops instead of 5. Each drop a Balloon floats adds +10 points to its merge.'},
 punnet:{n:'Full Punnet',r:1,c:6,d:'1 in 4 fruit of size 4 or smaller that you drop does not use up a drop.'},
 dbub:{n:'Double Bubble',r:0,c:4,req:['bvine','dfield','bfest','bubble','puffer','souffle','obask','mutag'],d:'Two Balloons merging get ×8 Mult.',x:c=>c.bub?8:1},
 flyer:{n:'High Flyer',r:1,c:6,req:['bvine','dfield','bfest','bubble','puffer','souffle','obask','mutag'],d:'Gains +0.25 Mult every time a Balloon merges above the gold line near the top of the jar.',add:c=>c.ch.v||0,live:1},
 smash:{n:'Smash Hit',r:1,c:6,req:['ggraft','sglass','china','pinata','bubble','dolls','disco','rcandy','ophouse','mutag'],d:'Gains +0.25 Mult every time a Glass fruit shatters.',add:c=>c.ch.v||0,live:1},
 cactus:{n:'Cactus Garden',r:1,c:6,req:['bhedge','holly','ppear','puffer','flytrap','eggs','hollow','ophouse','hchest','ofence','cboard','mutag'],d:'Gains +0.1 Mult every time a Thorny fruit pops another fruit.',add:c=>c.ch.v||0,live:1},
 stories:{n:'Ghost Stories',r:1,c:6,req:['haunt','wisp','hglass','lava','wine','hollow','stunt','slevel','tmix','mutag'],d:'Gains +0.02 Mult for every fruit a Ghost sinks through.',add:c=>c.ch.v||0,live:1},
 spurt:{n:'Growth Spurt',r:1,c:6,req:['lateh','ftrap','monst','hhen','fertile','wine','souffle','flytrap','hollow','mash','rcandy','nleaf','mutag'],d:'Gains +0.06 Mult for every fruit that grows by itself (Overripe fruit, or Fertile Ground). Each fruit counts once.',add:c=>c.ch.v||0,live:1},
 second2:{n:'Second Breakfast',r:1,c:6,req:['tstem','squash','hhen','dolls','eggs','slevel','obask','ehunt','grena','mutag'],d:'Gains +0.1 Mult every time a Double Yolk\'s new fruit pulls in another and merges again.',add:c=>c.ch.v||0,live:1},
 loose:{n:'Loose Seeds',r:1,c:6,req:['podt','sunf','pufv','pinata','starter','confetti','tmix','hchest','grena','mutag'],d:'Gains +0.08 Mult every time a Cherry that fell out of another fruit merges.',add:c=>c.ch.v||0,live:1},
 colours:{n:'True Colours',r:1,c:6,req:['cplum','krose','lthick','jackbox','aurora','disco','confetti','stunt','nleaf','ehunt','mutag'],d:'Gains Mult every time a Chameleon merges: +0.03 when it is green, +0.04 when yellow, +0.06 when red.',add:c=>c.ch.v||0,live:1},
 /* v1.278 batch 5 of the 64 ideas (DESIGN.md), all in the engine but Window Shopping (RG.reroll). herb: ch.ks = the kinds merged so far */
 herb:{n:'Herbarium',r:2,c:8,req:VRQ,d:'Gains ×0.1 Mult the first time you merge each kind of fruit variant. Two variants in one fruit count as a kind of their own.',x:c=>1+(c.ch.v||0),live:'x'},
 couple:{n:'Odd Couple',r:2,c:8,req:VRQ,d:'When two different fruit variants merge with each other, the new fruit is both of them, one after the other. When a variant merges with a plain fruit, the new fruit is that variant too.'},
 para:{n:'Parasitic',r:2,c:8,req:VRQ,d:'Every 6 drops it drinks the highest fruit variant in the jar, which turns plain. Gains ×0.02 Mult each time.',x:c=>1+(c.ch.v||0),live:'x'},
 breeder:{n:"Breeder's Licence",r:2,c:8,req:VRQ,d:'Once you have dropped 6 fruit variants in a jar, ×2.5 Mult for the rest of it.',x:c=>(c.vd||0)>=6?2.5:1},
 practice:{n:'Practice Makes Perfect',r:1,c:6,d:'Every merge gets +0.04 Mult for each time you have made that size this run.',add:c=>c.l>0?(c.mdn||0)*.04:0},
 elbow:{n:'Elbow Grease',r:1,c:6,d:'Gains +0.04 Mult every time you use a tool.',add:c=>c.ch.v||0,live:1},
 window:{n:'Window Shopping',r:1,c:6,d:'Gains +0.1 Mult every time you reroll the shop.',add:c=>c.ch.v||0,live:1},
 beckon:{n:'Beckoning Cat',r:1,c:6,req:['lucky','snake','dnoth','fourleaf','allin','wfort','slotm','scratch','mint','gberry','gfry','alch','phil'],d:'Gains +0.04 Mult every time a "1 in" chance on a merge wins.',add:c=>c.ch.v||0,live:1},
 slist:{n:'Shopping List',r:1,c:6,d:'Each jar has a list of 3 fruit sizes. Make all 3 for 2 coins and +0.15 Mult for the rest of the run.',add:c=>c.ch.v||0,live:1},
 lowp:{n:'Low Profile',r:1,c:6,d:'Gains +0.02 Mult for every merge in a row that does not make an Apple (6) or bigger. Making one starts it over.',add:c=>c.ch.v||0,live:1},
 /* v1.148 variant bends, batch 2 */
 mimic:{n:'Mimic',r:2,c:8,req:['cplum','krose','jackbox','aurora','disco','confetti','stunt','nleaf','ehunt','mutag'],d:'When a Chameleon lands, it copies the biggest fruit it touches, whatever the size, and merges with it.'},
 briar:{n:'Briar Patch',r:1,c:6,req:['bhedge','holly','ppear','puffer','flytrap','eggs','hollow','ophouse','hchest','ofence','cboard','mutag'],d:'Thorny fruit pop up to 3 fruit instead of 1, one at a time. Each one popped counts as a merge.'},
 pea:{n:'Pea Shooter',r:1,c:6,req:['podt','sunf','pinata','starter','confetti','tmix','hchest','grena','mutag'],d:'The Cherry from a Seedpod is fired at the nearest Cherry in the jar.'},
 tyolk:{n:'Triple Yolk',r:2,c:8,req:['tstem','squash','dolls','eggs','slevel','obask','ehunt','grena','mutag'],d:'After a Double Yolk merge, the new fruit keeps pulling in fruit of its size and merging. When none are left, it takes fruit one size smaller.'},
 /* v1.148 Hybrid Vigour: one charm that levels up in its slot (lvp), each level a rarity higher; it raises the variant ceiling (RG.vcap) */
 hvig:{n:'Hybrid Vigour',r:0,c:4,req:['!hvig2','!hvig3','!hvig4'],d:'Each fruit variant can be up to 40% of your drops, not 30%.'},
 hvig2:{n:'Hybrid Vigour II',r:1,c:6,req:'hvig',lvp:'hvig',d:'Takes the place of Hybrid Vigour. Each fruit variant can be up to 55% of your drops.'},
 hvig3:{n:'Hybrid Vigour III',r:2,c:8,req:'hvig2',lvp:'hvig2',d:'Takes the place of Hybrid Vigour II. Each fruit variant can be up to 70% of your drops.'},
 hvig4:{n:'Hybrid Vigour IV',r:4,c:15,req:'hvig3',lvp:'hvig3',d:'Takes the place of Hybrid Vigour III. Each fruit variant can be up to 90% of your drops.'},
 tsh:{n:'Toolshed',r:0,c:4,req:['!tsh2','!tsh3'],d:'You can hold 2 of the same tool. Tools you hold can turn up in the shop again. If you sell this while holding 2 of a tool, none of your tools work for the rest of the run.'}, /* v1.158 the user's design: Toolshed I/II/III, each takes the lower one's place (lvp). Slingshot and Stopwatch never copy (their skill trees). RG.tcap, RG.tdup, R.tlk */
 tsh2:{n:'Toolshed II',r:1,c:6,req:'tsh',lvp:'tsh',d:'Takes the place of Toolshed. You can hold 3 of the same tool. Sell it while holding 2 of a tool and none of your tools work for the rest of the run.'},
 tsh3:{n:'Toolshed III',r:2,c:8,req:R=>!!RG.has(R,'tsh2')&&RG.ts(R)>=4,lvp:'tsh2',d:'Takes the place of Toolshed II. You can hold 4 of the same tool. Sell it while holding 2 of a tool and none of your tools work for the rest of the run.'}, /* only with 4 tool slots (Tool Belt) */
 /* v1.282 batch 6 of the 64 ideas (DESIGN.md). rainy: v = coins added to its sell price (RG.sv, RG.advance), antique: RG.svA */
 rainy:{n:'Rainy Day Fund',r:0,c:4,d:'Its sell price goes up by 1 coin every time you clear a jar.',now:c=>`Sells for ${RG.sv(RUN,c)} coins.`},
 antique:{n:'Antiques Fair',r:1,c:6,d:'+0.1 Mult for every coin your charms would sell for, this one included.',add:c=>(c.svt||0)*.1,now:()=>`Now +${num(+(RG.svA(RUN)*.1).toFixed(1))}.`},
 pancake:{n:'First Pancake',r:2,c:8,d:'The first merge of each jar scores nothing, but the seed of the size it makes gets +1 level.'},
 lemonade:{n:'Lemonade',r:1,c:6,d:'When a boss or a curse destroys or changes a fruit in your jar, your Next fruit becomes a gold Lemon (4). Once per drop.'},
 gdel:{n:'Golden Delicious',r:2,c:8,d:'Every merge that makes an Apple (6) makes it gold.'},
 techb:{n:'Technically a Berry',r:1,c:6,d:'Merges of two Lemons (4), two Oranges (5) or two Rockmelons (10) count as Berry merges too.'}, /* they keep their own family as well. Two Watermelons never merge in Rogue */
 under:{n:'Underdog',r:1,c:6,d:'+0.5 Mult for every size the smallest fruit in the jar is above a Cherry (1). Rocks do not count.',add:c=>(c.sml||0)*.5},
 ladder:{n:'Stepladder',r:2,c:8,d:'A merge that makes a fruit one size bigger than your last merge did gets ×1.5 Mult, then ×2, ×2.5, up to ×4. Making any other size starts it over.',x:c=>c.stl>0?Math.min(4,1+.5*c.stl):1},
 cake:{n:'Upside-Down Cake',r:4,c:15,d:'Merge points are turned over. Making a Strawberry (2) is worth 66 points and making a Watermelon (11) is worth 3.'},
 /* v1.283 batch 7, the last 4 of the 64 ideas (DESIGN.md). c.emp = empty charm slots, c.sln = still fruit (engine stN2). cutting: cut = the id of the charm it copies, kept on the charm (RG.cuC). timer: the run and what it pays are etT, etN and etX in makeGame */
 room:{n:'Breathing Room',r:2,c:8,d:'Starts at ×1 Mult, +0.5 for every empty charm slot.',x:c=>1+.5*(c.emp||0),now:()=>`Now ×${num(1+.5*RG.emp(RUN))}.`},
 cutting:{n:'Cuttings',r:2,c:9,d:'Tap it between jars and pick another charm you hold. That charm scores twice until you pick again. Not pets, Legendary, Cursed or fused charms.',now:c=>{const o=RG.cuC(RUN);return o?`Now on ${CH[o.id].n}.`:'Nothing picked yet.';}},
 timer:{n:'Egg Timer',r:2,c:8,act:10,n2:10,d:'Active (tap it in a jar, then Use; 10 charge, 1 per merge): it runs for 10 seconds, and every merge in that time adds ×0.5, up to ×6. After it rings, the first fruit you drop that merges gets it all.'},
 still2:{n:'Still Life',r:1,c:6,d:'+0.4 Mult for every fruit of size 6 or bigger that has not moved for 6 drops.',add:c=>(c.sln||0)*.4},
 chairs:{n:'Musical Chairs',r:2,c:8,d:'Every 8 drops, the biggest fruit in the top half of the pile swaps places with the smallest fruit in the bottom half, if it is the bigger one.'},
 fourleaf:{n:'Four-Leaf Clover',r:3,c:12,fu:['lucky','shoe'],d:'1 in 2 merges get ×3 Mult. Your other "1 in" chances happen twice as often. When a "1 in" Mult chance misses, all of them win on your next merge.',x:c=>c.l<0||c.nr?1:(c.sure||Math.random()<.5)?win(c,3):miss(c)},
 goose:{n:'Golden Goose',r:3,c:12,fu:['piggy','bank'],d:'+4 coins every time you clear a jar. Interest can pay up to 10 coins per jar. Every 10th fruit is a golden egg. When it merges, it pays half the new fruit\'s size in coins, rounded up.'},
 volcano:{n:'Volcano',r:3,c:12,fu:['boom','compost'],d:'Every 5th drop is a Boom fruit. Every fruit it blows up counts as a merge and scores 40 more points. Gains +0.1 Mult every time a fruit is destroyed (removed without merging).',add:c=>c.ch.v||0,live:1},
 headline:{n:'Headliner',r:3,c:12,fu:['show','encore'],d:'Every time you use a tool you get +0.5 Mult for the rest of the jar, and your next merge gets ×3 Mult. The first tool you use each jar works again a second later. If you aim it, switch it on or it lasts a few drops, it gets its charge back instead.',add:c=>c.tu*.5,x:c=>c.enc&&c.l>=0?3:1},
 smoothie:{n:'Smoothie',r:3,c:12,fu:['juicer','honey'],d:'+1.5 Mult. Every merge scores +12 points. Each merge blends in the smallest fruit touching it, if it is size 3 or smaller. That fruit adds twice its points and counts as destroyed.',add:c=>.5+RG.cq(c.ch,'juicer'),chip:c=>4+8*RG.cq(c.ch,'honey')},
 marathon:{n:'Marathon',r:3,c:12,fu:['early','clutch'],d:'×3 Mult for your first 7 and last 6 drops of each jar. In your last 6 drops, making a fruit of size 5 or bigger gives 1 drop back, up to 3 a jar.',x:c=>c.jd<=7||c.dl<6?3:1},
 wildfire:{n:'Wildfire',r:3,c:12,fu:['hot','chain'],d:'+0.3 Mult for every merge you have made this jar. In a combo, the 2nd merge gets +1 Mult, the 3rd +2, and so on (up to +8). From the 3rd merge of a combo, the new fruit burns for 3 seconds. A merge with a burning fruit always keeps the combo going.',add:c=>c.jm*.3+Math.min(8,c.combo)},
 mania:{n:'Melon Mania',r:3,c:14,fu:['heavy','fever'],d:'Merges that make a size 6 fruit or bigger get ×3 Mult. Gains +2 Mult every time you make a size 8 fruit or bigger. Your first Watermelon each jar stays for 3 merges, and merges touching it get ×2 Mult. On the Seesaw Jar, size 6 fruit and bigger weigh double.',add:c=>c.ch.v||0,x:c=>c.l>=5?3:1,live:1},
 mint:{n:'The Mint',r:3,c:12,fu:['scratch','gold'],d:'1 in 4 merges pays 1 coin. Making a fruit of size 6 or bigger pays 2 coins. The smallest fruit touching it becomes a coin fruit, which pays 1 coin when it merges.'},
 snack:{n:'Snack Pack',r:3,c:12,fu:['bite','hoard'],d:'Fruit you drop are never bigger than size 3. +0.25 Mult for every fruit in the jar. Every merge scores +6 points. Every 8th drop, every Cherry in the jar is eaten for 20 points each.',add:c=>c.n*.25,chip:()=>6},
 svault:{n:'Seed Vault',r:3,c:12,fu:['sprout','packet'],d:'Seeds cost 2 coins less. The first time you make each fruit size in a jar, that merge gets its seed bonus three times. Once a jar, the first merge that makes a size with no seed plants it (level 1).'},
 phil:{n:"Philosopher's Stone",r:3,c:12,fu:['leaf','alch'],d:'The first 2 fruit you drop in each jar are gold. 1 in 2 times a gold fruit merges, the fruit it makes is gold too (Horseshoe does not change this). A merge with a gold fruit turns the rocks touching it into gold fruit.'},
 keep:{n:'Keepsake',r:3,c:12,fu:['pip','vintage'],d:'Gains +0.04 Mult every time you make a size 3 fruit or smaller, and +0.12 every time you clear a jar.',add:c=>c.ch.v||0,chip:c=>c.l>=0&&c.ch&&c.ch.fv==='b'?10*(c.km||0):0,live:1},
 bfly:{n:'Butterfly Garden',r:3,c:12,fu:['chrys','bee'],d:'Every 3rd fruit your caterpillar eats, it turns into a butterfly: +0.5 Mult for the rest of the run. Every 3 drops a bee pollinates a fruit, and pollinated fruit score ×4 when they merge. Every 6 drops, each butterfly (up to 3) pollinates one of the highest fruit.',add:c=>c.ch.v||0,live:1},
 nectar:{n:'Nectar',r:3,c:12,fu:['bee','treats'],d:'Every 4 drops a bee pollinates a fruit (up to 3 at a time). A pollinated fruit scores ×3 when it merges. Pets eat pollinated fruit first, and a pollinated meal scores ×3 too. Every fruit your pets eat scores 30 more points.'},
 zoo:{n:'Menagerie',r:3,c:12,fu:['bowl','mole'],d:'+0.5 Mult for every fruit your pets have eaten this jar. Every 5 drops a mole eats a fruit on the floor (size 4 or less) for 60 points. Every 5th meal in a jar rings the dinner bell: every pet you hold comes at once.',add:c=>(c.ml||0)*.5},
 sharp:{n:'Sharpshooter',r:3,c:12,fu:['bull','lode'],d:'Every 4th drop is a Magnet. A dropped fruit that merges before it touches anything else gets ×4 Mult.',x:c=>c.bull?4:1},
 /* fusions for the thin-build charms (DESIGN.md) */
 frenzy:{n:'Feeding Frenzy',r:3,c:12,fu:['fry','pet'],d:'Merges that make a size 4 fruit or smaller get ×3 Mult. Every 4 drops a caterpillar eats a fruit of size 3 or smaller for 90 points. It also eats up to 2 more that touch it, for 90 each.',x:c=>c.l>=1&&c.l<=3?3:1},
 gfry:{n:'Golden Fry',r:3,c:12,fu:['gberry','fry'],d:'Merges that make a size 4 fruit or smaller get ×3 Mult. 1 in 8 of those fruit are gold.',x:c=>c.l>=1&&c.l<=3?3:1}, /* v1.268 (the user's idea and go, 28 Dec): the gold is in the engine beside Golden Berry's */
 recess:{n:'Recess',r:3,c:12,fu:['psq','nurs'],d:'+0.25 Mult for every Cherry and Strawberry in the jar. Two Cherries or two Strawberries merging get ×2 Mult. A merge that makes a Strawberry pulls Cherries and Strawberries in and pushes bigger fruit away.',add:c=>(c.ncs||0)*.25,x:c=>c.l===1||c.l===2?2:1},
 belfry:{n:'Belfry',r:3,c:12,fu:['wisp','gbat'],kp:1,d:'A pet. 1 in 14 fruit is a Ghost (it sinks through other sizes until it meets its own), and every 6 drops the bat makes your next fruit a Ghost. Ghost and Glow merges get ×1.75 Mult. A Ghost merge makes a Ghost.',x:c=>CH.gbat.x(c)},
 china:{n:'China Shop',r:3,c:12,fu:['sglass','demo'],d:'1 in 10 fruit is Glass (a bigger fruit dropped on it shatters it into two smaller ones). When one shatters, every Glass touching it shatters too. Each gives +0.2 Mult for the rest of the run.',add:c=>c.ch.v||0,live:1},
 ppear:{n:'Prickly Pear',r:3,c:12,o:1,fu:['holly','wfall'],rv:'1 in 10 fruit is a rock.',d:'1 in 10 fruit is Thorny (it pops the smallest fruit it first lands on). The popped fruit comes back after Next, one size bigger, up to an Orange (5). 3 can wait at most.'},
 cwill:{n:'Corkscrew Willow',r:1,c:6,o:1,rv:'1 in 10 fruit is a rock.',d:'1 in 10 fruit is Coiled. On each of your next 3 drops it springs up to the line, unless a fruit sits on top of it. It merges with its size on the way. It never counts as over the line in the air.'},
 sbirch:{n:'Silver Birch',r:1,c:6,o:1,rv:'1 in 12 fruit is a rock.',d:'1 in 12 fruit is a Bridge. Two matching fruit that both touch it merge, 3 times. Then it is a plain fruit. While it touches a Magnet, it pulls in the match of any fruit touching it. While it touches a Static fruit, it is Static too.'}, /* v1.272, the user's notebook of 29 Dec */
 pogo:{n:'Pogo Stick',r:3,c:12,o:1,fu:['cwill','rubber'],d:'1 in 8 fruit is Coiled. It springs up to the line on every drop until it merges, unless a fruit sits on top of it. Each spring adds ×0.25 Mult to its merge, up to ×3.'},
 jackbox:{n:'Jack-in-the-Box',r:3,c:12,o:1,fu:['cwill','krose'],d:'1 in 8 fruit is Coiled. On each of your next 3 drops it springs up, unless a fruit sits on top of it. In the air it is a Chameleon, and it hangs at the line for 2 seconds. It pays by the top of its jump, so it is always red (×3 Mult).'},
 power:{n:'Power Line',r:3,c:12,o:1,fu:['sbirch','lode'],d:'1 in 10 fruit is a Bridge, and every Bridge is a Magnet: it pulls in the match of any fruit touching it. Bridges that touch work as one.'},
 aurora:{n:'Northern Lights',r:3,c:12,o:1,fu:['krose','dfield'],d:'1 in 10 fruit is a Chameleon. It floats up under the line for 5 drops and pays by its own height, so it is red (×3 Mult) even in a low jar.'},
 wreck:{n:'Wrecking Ball',r:3,c:12,o:1,fu:['sink','rubber'],d:'Every 7th fruit is a Wrecking Ball: 8 times the weight, and it bounces 4 times. Every merge before it stops gets ×2 Mult.'},
 lava:{n:'Lava Lamp',r:3,c:12,o:1,fu:['wisp','dfield'],d:'1 in 10 fruit is a Lava Blob. It sinks through the pile to the floor and floats back up to the line, again and again for 6 drops. It merges with the first fruit of its size it meets.'},
 /* v1.273, the user's batch 3 (go of 29 Dec): five fruit made of two variants, then five charms that grow */
 pinata:{n:'Piñata',r:3,c:12,o:1,fu:['sglass','sunf'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Glass, 1 in 12 is a Seedpod and 1 in 12 is a Piñata. Drop a bigger fruit on a Piñata and it bursts into Cherries: 1 for each size it is, up to 6. Merge it and it drops one Cherry, like a Seedpod.'},
 bubble:{n:'Bubble Bath',r:3,c:12,o:1,fu:['sglass','dfield'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Glass, 1 in 12 is a Balloon and 1 in 12 is a Bubble. A Bubble floats up for 3 drops, then pops into two Bubbles one size smaller. They pop too, 3 times at most.'},
 dolls:{n:'Nesting Dolls',r:3,c:12,o:1,fu:['squash','sglass'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Glass, 1 in 12 is a Double Yolk and 1 in 12 is a Doll. When a Doll merges or shatters, there is another Doll inside, one size smaller, down to a Cherry. It pulls in a match like a Double Yolk.'},
 disco:{n:'Disco Ball',r:3,c:12,o:1,fu:['krose','sglass'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Glass, 1 in 12 is a Chameleon and 1 in 12 is a Mirrorball. Drop a bigger fruit on a Mirrorball and it shatters into two Chameleons one size smaller. Every fruit it touched gets ×2 Mult on its next merge.'},
 puffer:{n:'Pufferfish',r:3,c:12,o:1,fu:['dfield','holly'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Balloon, 1 in 12 is Thorny and 1 in 12 is a Puffer. A Puffer floats up for 5 drops, then its spikes pop the 3 smallest fruit near it. Each one counts as a merge. With none near, it falls first.'},
 /* Batch 4 (the user's go, 29 Dec): seven more fruit made of two variants (engine.js D4), then a Crumble Apple, a Rocket and Monster Mash */
 wine:{n:'Wine Cellar',r:3,c:12,o:1,fu:['wisp','ftrap'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Ghost, 1 in 12 is Overripe and 1 in 12 is a Spirit. A Spirit sinks through the pile to the floor. There it grows one size every 2 drops, up to a Pear (7).'},
 souffle:{n:'Soufflé',r:3,c:12,o:1,fu:['ftrap','dfield'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Overripe, 1 in 12 is a Balloon and 1 in 12 is a Soufflé. A Soufflé floats under the line and grows one size every 2 drops, up to a Pineapple (8). If a fruit you drop hits it, it collapses: it falls and stops growing.'},
 flytrap:{n:'Venus Flytrap',r:3,c:12,o:1,fu:['ftrap','holly'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Overripe, 1 in 12 is Thorny and 1 in 12 is a Flytrap. Every 4 drops a Flytrap eats the smallest fruit touching it, up to an Orange (5), and grows one size, up to a Pineapple (8). Each fruit it eats counts as a merge.'},
 starter:{n:'Sourdough Starter',r:3,c:12,o:1,fu:['ftrap','sunf'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Overripe, 1 in 12 is a Seedpod and 1 in 12 is a Starter. Every 3 drops a Starter buds off a fruit one size smaller, 3 times at most. Its merge scores +30 points for each bud.'},
 confetti:{n:'Confetti Cannon',r:3,c:12,o:1,fu:['krose','sunf'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Chameleon, 1 in 12 is a Seedpod and 1 in 12 is a Party Popper. When one merges, a Cherry drops out, and that Cherry is a Chameleon.'},
 eggs:{n:'Devilled Eggs',r:3,c:12,o:1,fu:['squash','holly'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Double Yolk, 1 in 12 is Thorny and 1 in 12 is a Devilled Egg. When a Devilled Egg merges, the new fruit pops the smallest fruit between it and its match (this counts as a merge), then pulls the match in and merges again.'},
 hollow:{n:'Sleepy Hollow',r:3,c:12,o:1,fu:['wisp','holly'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Ghost, 1 in 12 is Thorny and 1 in 12 is Headless. A Headless fruit sinks to the floor, pops the smallest fruit it passed (this counts as a merge) and grows one size. If it passed none, it turns Thorny.'},
 /* v1.280 (the user's go, 30 Dec): a fusion for each hybrid fruit (engine.js HYO), DESIGN.md "The twelve hybrids" */
 stunt:{n:'Stunt Double',r:3,c:12,o:1,fu:['wisp','krose'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Ghost, 1 in 12 is a Chameleon and 1 in 12 is a Doppelgänger. A Doppelgänger sinks through the pile to the floor. There it becomes the size of the last fruit it passed, and turns into a Chameleon.'},
 slevel:{n:'Spirit Level',r:3,c:12,o:1,fu:['wisp','squash'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Ghost, 1 in 12 is a Double Yolk and 1 in 12 is Twin Spirits. When Twin Spirits merge, the new fruit turns its match into a Ghost. It sinks or rises through everything to reach the new fruit and merges again.'},
 tmix:{n:'Trail Mix',r:3,c:12,o:1,fu:['wisp','sunf'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Ghost, 1 in 12 is a Seedpod and 1 in 12 is a Pip Ghost. A Pip Ghost leaves a Cherry behind for each fruit it sinks through, 3 at most. Then it turns into a Seedpod.'},
 rcandy:{n:'Rock Candy',r:3,c:12,o:1,fu:['ftrap','sglass'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Overripe, 1 in 12 is Glass and 1 in 12 is an Amethyst. An Amethyst grows one size every 3 drops, up to a Pear (7). Drop a bigger fruit on it and it shatters into two fruit of its own size.'},
 ophouse:{n:'Opera House',r:3,c:12,o:1,fu:['sglass','holly'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Glass, 1 in 12 is Thorny and 1 in 12 is a Chandelier. Drop a bigger fruit on a Chandelier and it shatters into two Thorny fruit one size smaller. Each one pops the smallest fruit it lands on, and that counts as a merge.'},
 nleaf:{n:'New Leaf',r:3,c:12,o:1,fu:['ftrap','krose'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Overripe, 1 in 12 is a Chameleon and 1 in 12 is an Autumn Leaf. An Autumn Leaf grows one size every 4 drops, up to a Pear (7). Its merge gets ×0.5 Mult more for each time it grew. Then it turns into a Chameleon.'},
 obask:{n:'One Basket',r:3,c:12,o:1,fu:['dfield','squash'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Balloon, 1 in 12 is a Double Yolk and 1 in 12 is a Hot Air Balloon. A Hot Air Balloon floats up for 5 drops. When it merges, the new fruit rises to the line and takes its match with it. They merge above the gold line.'},
 ehunt:{n:'Egg Hunt',r:3,c:12,o:1,fu:['krose','squash'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Chameleon, 1 in 12 is a Double Yolk and 1 in 12 is a Painted Egg. A Painted Egg is a Chameleon. When it merges, the new fruit pulls in its match and merges again. Both merges score as the biggest fruit in the jar.'},
 hchest:{n:'Horse Chestnut',r:3,c:12,o:1,fu:['holly','sunf'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Thorny, 1 in 12 is a Seedpod and 1 in 12 is a Conker. A Conker pops the smallest fruit it lands on. When it merges it drops a Thorny Cherry, which pops a fruit of size 4 or smaller. Each fruit they pop counts as a merge.'},
 grena:{n:'Grenadine',r:3,c:12,o:1,fu:['sunf','squash'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Seedpod, 1 in 12 is a Double Yolk and 1 in 12 is a Pomegranate. When a Pomegranate merges it drops two Cherries, and they merge with each other. The new fruit also pulls in its match and merges again.'},
 ofence:{n:'On the Fence',r:3,c:12,o:1,fu:['sbirch','holly'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is a Bridge, 1 in 12 is Thorny and 1 in 12 is Barbed Wire. Two matching fruit that both touch Barbed Wire merge, 3 times. Each time it also pops the smallest fruit touching it, which counts as a merge. Then it turns Thorny.'},
 cboard:{n:'Cheese Board',r:3,c:12,o:1,fu:['cwill','holly'],rv:'1 in 4 fruit is a rock.',d:'1 in 12 fruit is Coiled, 1 in 12 is Thorny and 1 in 12 is a Mousetrap. On each of your next 3 drops a Mousetrap pops the smallest fruit on top of it, which counts as a merge. Then it springs up to the line. After that it turns Thorny.'},
 crumble:{n:'Apple Crumble',r:3,c:12,o:1,fu:['scrump','term'],rv:'1 in 10 fruit is a rock.',d:'1 in 10 fruit is a Crumble Apple (6). If it has not merged 4 drops after landing, it crumbles away (counts as destroyed), and up to 2 fruit touching it from below grow one size.'},
 nye:{n:"New Year's Eve",r:3,c:12,o:1,fu:['glade','gtree'],rv:'Every 6th fruit is a rock.',d:'Every 6th fruit is a Rocket, a Boom fruit that explodes when it lands. Every fruit it blows up counts as a merge. Every fruit left near the blast Glows (its merge always counts as part of a combo).'},
 mash:{n:'Monster Mash',r:3,c:12,o:1,fu:['monst','mutag'],rv:'1 in 8 fruit is a rock.',d:'1 in 8 fruit is Overripe, up to a Pineapple (8). Every 10th fruit is a random fruit variant. A fruit that grows by itself turns into a random fruit variant too, and it works at once.'},
 bfest:{n:'Balloon Festival',r:3,c:12,fu:['dfield','balc'],d:'1 in 10 fruit is a Balloon (it floats up under the line for 5 drops, then pops). Balloons drift to a fruit of their size near the top. Merges above the gold line get ×2.5 Mult.',x:c=>c.hi?2.5:1},
 syrup:{n:'Maple Syrup',r:3,c:12,o:1,fu:['mtap','smaple'],rv:'Every 6th fruit is a rock.',d:'Every 6th fruit is covered in syrup: it stays where it lands, and fruit that touch it stick to it. Its merge scores +40 points, and +20 for each fruit stuck to it, then lets them go.'},
 trigger:{n:'Trigger Finger',r:3,c:12,fu:['rfire','quick'],kp:1,d:'You can drop again 0.3 seconds after a drop, and at once after a merge. Drop 3 fruit within 2 seconds: +0.4 Mult for the rest of the jar.',add:c=>(c.rf||0)*.4},
 dayoff:{n:'Day Off',r:3,c:12,fu:['tnote','hpass'],kp:1,d:'When you skip a jar, you take both tickets, this gains ×0.2 Mult, and your next jar has 3 more drops. Starts at ×1.',x:c=>1+(c.ch.v||0),live:'x',g:.2}, /* v1.271 recess to dayoff: the first eight fusions of the user's go of 29 Dec (tools/icons/ideas-go.json). dayoff's xd = the drops its next jar has on top */
 green:{n:'Greenhouse',r:3,c:12,fu:['gard','abacus'],d:'Every boss you beat (mini bosses too) gives +1 level to the seeds of 2 random fruit sizes. +0.2 Mult for every seed level you hold (up to +5).',add:c=>Math.min(5,c.sdl*.2)},
 circus:{n:'Circus',r:3,c:12,fu:['lori','joker'],kp:1,d:'A pet. +1 Mult for each lorikeet in it. Every 7 drops each lorikeet turns a fruit of size 3 or smaller into a Wildcard. Every 10th fruit is a Wildcard. Wildcard merges score full points and count as every fruit family.',add:c=>RG.cq(c.ch,'lori'),chip:c=>CH.lori.chip(c),x:c=>CH.lori.x(c)}, /* v1.173 batch 2b fusions (the user's go of 14 Dec, DESIGN.md "Batch 2b, 14 Dec"). kp: the fusion keeps its halves working in the engine (FZA: ro.has(half) finds it) */
 bprey:{n:'Bird of Prey',r:3,c:12,fu:['falc','bull'],kp:1,d:'A pet. Every 3 drops a falcon gets a dive (it holds up to 3). When a fruit you drop would land on its twin, it uses a dive to carry it straight down. That merge gets ×3 Mult. A dropped fruit that merges before it touches anything else gets ×2 Mult. If a dive is held, that merge uses it for ×3 more.',x:c=>CH.falc.x(c)*CH.bull.x(c)},
 dawn:{n:'Dawn Chorus',r:3,c:12,fu:['flock','early'],kp:1,d:'×2 Mult for your first 6 drops of each jar. Every bird you hold acts on each of those drops. When a bird acts, fruit of size 2 or smaller hop towards their nearest twin. Each bird you hold makes that 1 size bigger. In the first 6 drops, fruit of every size hop.',x:c=>CH.early.x(c)},
 mockb:{n:'Mockingbird',r:3,c:12,fu:['curr','echo'],kp:1,d:'A pet. Every 8 drops a currawong calls and your last merge scores again. On every 5th merge in a jar it calls too, and that merge scores three times.'},
 rottn:{n:'Rottnest',r:3,c:12,fu:['qok','cstage'],kp:1,d:'A pet. A quokka wanders the jar floor: merges in its third of the jar get ×1.5 Mult. The middle third is always its patch too, and merges there get ×2.5 Mult.',x:c=>c.qkx||1,chip:c=>c.qkp||0},
 dbomb:{n:'Dive Bomb',r:3,c:12,fu:['swoop','encore'],kp:1,fr:PETS,d:'When a bird acts, your next merge gets ×6 Mult. After you use a tool, your next merge gets ×3 Mult and your birds come 2 drops sooner.',x:c=>CH.swoop.x(c)*CH.encore.x(c)},
 bseed:{n:'Birdseed',r:3,c:12,fu:['ckt','crumbs'],kp:1,d:'A pet. Every 4 drops a cockatoo bites a fruit of size 6 or smaller down one size, for 40 points. Each bite gives every merge +2 points for the rest of the jar. So does each time you make a fruit of size 4 or smaller.',chip:c=>c.l>=0?CH.crumbs.chip(c)+2*(c.jck||0):0,x:c=>CH.ckt.x(c)},
 cring:{n:'Change Ringing',r:3,c:12,fu:['bmin','dtake'],kp:1,d:'A pet. Each jar it picks a favourite fruit size. A merge that makes that size rings: +0.5 Mult for the rest of the jar. A merge that makes the same size as the merge before it rings too. A merge that rings scores twice.',add:c=>CH.bmin.add(c),x:c=>CH.bmin.x(c)},
 bushg:{n:'Bush Garden',r:3,c:12,o:1,fu:['bbrush','gumt'],kp:1,rv:'Cherries, Strawberries and Grapes come less often. Every 10th fruit is a rock.',d:'Every pet comes 1 drop sooner and gets +1 skill point. Cherries, Strawberries and Grapes come more often. Once a drop, a pet acting grows the smallest fruit in the jar one size.'},
 sanct:{n:'Sanctuary',r:6,c:15,o:1,fu:['bushg','school'],kp:1,rv:'Cherries, Strawberries and Grapes come less often. Every 9th and every 10th fruit is a rock.',d:'Every pet comes 1 drop sooner and gets +2 skill points. Cherries, Strawberries and Grapes come more often. Once a drop, a pet acting grows the smallest fruit in the jar one size. Keeps 2 pets out of your charm slots. They still come, half as often, and still score.'}, /* the first fusion of fusions (the user: teal with a gold trim, its own tier r:6) */
 gage:{n:'Golden Age',r:6,c:15,fu:['phil','mint'],kp:1,d:"Does everything Philosopher's Stone and The Mint do. Also, every merge with a gold fruit makes a gold fruit, pays 1 coin and gets ×3 Mult.",x:c=>c.gm?3:1}, /* v1.175 Fusion II (the user approved 15 Dec): the gold carry is certain (engine ag0) */
 scell:{n:'Supercell',r:6,c:15,fu:['wildfire','gfin'],kp:1,d:'Does everything Wildfire and Grand Finale do. Also, a combo never ends while a fruit is burning. The combo is scored again at full points, not half.',add:c=>CH.wildfire.add(c),x:c=>CH.gfin.x(c)}, /* v1.175 Fusion II: cwin holds while a fruit burns, gfR at full */
 eden:{n:'Eden',r:6,c:15,fu:['green','hfest'],kp:1,d:'Does everything Greenhouse and Harvest Festival do. Also, every jar you clear gives +1 level to your 2 lowest seeds, and seeds give their bonus twice.',add:c=>CH.green.add(c),x:c=>CH.hfest.x(c)}, /* v1.175 Fusion II: RG.eden after each jar, seed bonus ×2 in score */
 sing:{n:'Singularity',r:6,c:15,fu:['bigbang','volcano'],kp:1,live:1,d:'Does everything Big Bang and Volcano do. Also, every 5th drop is a black hole. When it lands, every fruit of its size merges in pairs at once.',add:c=>CH.bigbang.add(c)+CH.volcano.add(c)}, /* v1.175 Fusion II: engine holeGo */
 wfort:{n:'Wheel of Fortune',r:6,c:15,fu:['fourleaf','allin'],kp:1,d:'Does everything Four-Leaf Clover and All In do. Also, the first merge of a combo wins every "1 in" Mult chance. Wins in a row go up to ×8, not ×5.',x:c=>CH.fourleaf.x(c)*CH.allin.x(c)}, /* v1.175 Fusion II: c.sure on combo 0, All In's cap 8 */
 hgard:{n:'Hanging Gardens',r:6,c:15,fu:['skyscr','ivy'],kp:1,d:'Does everything Skyscraper and Climbing Ivy do. Also, the line rises 15% of the jar, and merges above where it was get ×3 Mult.',chip:c=>CH.ivy.chip(c),x:c=>CH.skyscr.x(c)*CH.ivy.x(c)*(c.hgv?3:1)}, /* v1.175 Fusion II: skE .15 */
 mball:{n:'Masquerade Ball',r:6,c:15,fu:['carnival','fdeck'],kp:1,d:'Does everything Carnival and Full Deck do. Also, a Wildcard merge makes a fruit two sizes up from the bigger fruit.',x:c=>CH.carnival.x(c)*CH.fdeck.x(c)}, /* v1.175 Fusion II: merge l +2 with a Wildcard */
 sporch:{n:'Spectral Orchard',r:6,c:15,o:1,fu:['hglass','lthick'],kp:1,rv:'About 1 in 3 fruit is a rock.',d:'Does everything Haunted Glasshouse and Lizard Thicket do. Also, every Ghost, Glass, Chameleon and Thorny fruit arrives as a double variant. Merges with a double variant get ×2 Mult.'}, /* v1.175 Fusion II, Orchard: all singles turn double (engine), ×2 in score */
 sthenge:{n:'Stonehenge',r:6,c:15,fu:['zen','ccave'],kp:1,d:'Does everything Zen Garden and Crystal Cave do. Also, two rocks of the same size merge into a gold fruit one size up. +0.4 Mult for every rock in the jar.',chip:c=>CH.ccave.chip(c),add:c=>.4*(c.rk||0),x:c=>CH.zen.x(c)}, /* v1.175 Fusion II: canM stone pairs, m.sth makes gold */
 pkeg:{n:'Powder Keg',r:6,c:15,fu:['cluster','citblast'],kp:1,live:1,d:'Does everything Cluster Bomb and Citrus Blast do, but Boom fruit hit every fruit, not only Citrus. Also, every 4th drop is a Boom fruit. If it touches a fruit of its size, it grows one size, blasts 50% further and hits 2 more. Each fruit a Boom destroys scores 60 more points, not 20, and gives +0.2 Mult for the rest of the run.',add:c=>CH.citblast.add(c)+(c.ch.v||0)}, /* v1.175 Fusion II: engine explode (pk), RG.kill .2 */
 tmach:{n:'Time Machine',r:3,c:12,fu:['early','metro','slow'],kp:1,d:'Does everything Early Bird, Metronome and Slow Cook do. Also, your last 6 drops in each jar are the same sizes as your first 6, in the same order. Merges they make get ×2 Mult.',add:c=>CH.slow.add(c),x:c=>CH.early.x(c)*(c.tm?2:1)}, /* v1.175 the first triple fusion (the user: 3 or 4 base items make a Fusion I) */
 slotm:{n:'Slot Machine',r:3,c:12,fu:['scratch','snake','tjar'],kp:1,d:'Does everything Scratch Card, Snake Eyes and Tip Jar do. Also, every 7th merge in a jar spins three reels. Two of a kind pays 2 coins. Three of a kind pays 7 coins and scores that merge ×7.',x:c=>CH.snake.x(c)}, /* v1.175 triple fusion: engine smN */
 picnic:{n:'Picnic',r:3,c:12,fu:['honey','crumbs','fshow'],kp:1,d:'Does everything Honey Pot, Crumbs and Floor Show do. Also, every merge adds +3 points to every merge after it in the jar. Merges touching the floor get ×2 Mult.',chip:c=>CH.honey.chip(c)+CH.crumbs.chip(c)+CH.fshow.chip(c)+(c.l>=0?3*(c.jm||0):0),x:c=>c.floor?2:1}, /* v1.175 triple fusion */
 orchs:{n:'Orchestra',r:3,c:12,fu:['metro','droll','cresc','echo'],kp:1,d:'Combos stay alive for 1.75 seconds instead of 1. In a combo, every merge from the 2nd on gets ×1.5 Mult. The 3rd merge gives +0.1 Mult for the rest of the jar. Every 5th merge in a jar scores twice. A combo of 8 merges plays a whole tune and scores all 8 merges again.',add:c=>CH.droll.add(c)/2,x:c=>c.combo>=1?1.5:1}, /* v1.175 the first quad fusion: engine orL. v1.204: weaker than its four parts, for 3 free slots (70% of bot runs won, now 53%) */
 hunter:{n:'Treasure Hunter',r:3,c:12,fu:['prosp','magpie'],d:'1 in 6 fruit you drop is gold. +0.5 Mult for every gold fruit in the jar. Its magpie turns a fruit of size 3 or less gold every 9 drops.',add:c=>.5*(c.gold||0),x:c=>RG.skl(c.ch,'f3')?(c.gg?3:c.gm?2:1):1},
 still:{n:'Still Water',r:3,c:12,fu:['low','tidy'],d:'Merges in the bottom third of the jar get ×2.5 Mult. ×2 more while the jar holds 8 fruit or fewer. Fruit in the bottom third do not roll.',x:c=>(c.low?2.5:1)*(c.n<=8&&!c.idle?2:1)},
 ivy:{n:'Climbing Ivy',r:3,c:12,fu:['wall','wire'],d:'Merges touching a wall score +30 points and get ×1.5 Mult. ×3 Mult while the pile reaches the gold line near the top of the jar. Fruit touching a wall never count as over the line.',chip:c=>c.wall?10+20*RG.cq(c.ch,'wall'):0,x:c=>(c.wall?1.5:1)*(c.high?3:1)},
 /* rv = what it does while The Sour Graft has it working backwards (v1.37) */
 /* the Orchard row (v1.34): o = an Orchard item. It sits in R.or, not a charm slot, and only changes what drops and the state a drop arrives in. Lodestone, Rich Soil and Prospector moved here (o:1 above) */
 citrus:{n:'Citrus Grove',r:0,c:4,o:1,rv:'Lemons (4) drop half as often.',d:'Lemons (4) drop twice as often.'},
 berry:{n:'Berry Patch',r:0,c:4,o:1,rv:'Strawberries (2) and Grapes (3) drop half as often.',d:'Strawberries (2) and Grapes (3) drop twice as often.'},
 rubber:{n:'Rubber Tree',r:1,c:6,o:1,rv:'Every 5th fruit you drop is Sticky.',d:'Every 5th fruit you drop is bouncy: it springs off walls and fruit until it has bounced 4 times.'},
 fore:{n:'Forecast',r:0,c:4,o:1,rv:'The Next box is hidden.',d:'Shows the 2 fruit that come after Next.'},
 dew:{n:'Morning Dew',r:0,c:4,o:1,rv:'Your first 6 fruit of each jar are Lemons (4).',d:'Your first 6 fruit of each jar are Cherries (1).'},
 crop:{n:'Crop Rotation',r:0,c:4,o:1,rv:'Every 4th drop is a rock.',d:'Drops take turns by family: a Cherry (1), then a Strawberry (2) or Grape (3), then a Lemon (4).'},
 rgard:{n:'Rock Garden',r:0,c:3,o:1,rv:'No rocks from it.',d:'Every 8th fruit is a rock.'},
 weed:{n:'Weeding',r:1,c:6,o:1,rv:'Cherries (1) drop twice as often.',d:'Cherries (1) never drop.'},
 hothouse:{n:'Hothouse',r:1,c:6,o:1,rv:'1 in 12 fruit you drop is a Cherry (1).',d:'1 in 12 fruit you drop is an Apple (6).'},
 second:{n:'Second Helping',r:1,c:6,o:1,rv:'Every 5th fruit is never the same as the one before it.',d:'Every 5th fruit is the same as the one before it.'},
 hive:{n:'Beehive',r:1,c:6,o:1,rv:'Every 6th fruit you drop arrives mouldy.',d:'Every 6th fruit you drop arrives pollinated: it scores ×3 when it merges.'},
 ghour:{n:'Golden Hour',r:1,c:7,o:1,rv:'Your last 4 drops arrive mouldy.',d:'Your last 4 drops of each jar arrive gold.'},
 hotbed:{n:'Hot Bed',r:1,c:6,o:1,rv:'When a combo reaches 3 merges, your Next fruit becomes a rock.',d:'When a combo reaches 3 merges, your Next fruit becomes a Magnet.'},
 /* family scorers: c.fa = the family of the pair that merged, c.fm = family merges this jar (this one included), */
 zest:{n:'Zest',r:0,c:5,d:'+0.3 Mult for every Citrus merge this jar (two Lemons or two Oranges).',add:c=>(c.fm&&c.fm.ci||0)*.3},
 picker:{n:'Berry Picker',r:0,c:5,d:'Berry merges (two Strawberries or two Grapes) score +15 points.',chip:c=>c.be?15:0},
 pit:{n:'Cherry Pit',r:1,c:6,d:'+0.5 Mult for every Stone fruit merge this jar (two Cherries or two Peaches). Two Peaches merging get ×5 Mult.',add:c=>(c.fm&&c.fm.st||0)*.5,x:c=>c.l===9?5:1},
 cider:{n:'Cider Press',r:1,c:7,d:'Pome merges (two Apples or two Pears) get ×3 Mult.',x:c=>(c.fa==='po'||c.wf)?3:1},
 medley:{n:'Medley',r:1,c:7,d:'Starts at ×1 Mult, +0.15 for every family you have merged this jar.',x:c=>1+.15*Object.keys(c.fm||{}).length},
 tiki:{n:'Tiki Bar',r:2,c:9,d:'Gains ×0.25 Mult every time two Pineapples (8) merge. Starts at ×1.',x:c=>1+(c.ch.v||0),live:'x'},
 /* fusion payoffs (v1.35): Grafter reads c.nfu = fusions held (charms, Orchard items and tools), Rootstock is in RG.take */
 graft:{n:'Grafter',r:1,c:7,d:'+2 Mult for every fusion you hold.',add:c=>2*(c.nfu||0)},
 root:{n:'Rootstock',r:0,c:5,d:'Making a fusion gives +2 levels to the seed of a random fruit size.'},
 /* Orchard fusions: an Orchard item and a charm make a charm (it takes the charm's slot and frees the Orchard one), two Orchard items make an Orchard item */
 marm:{n:'Marmalade',r:3,c:12,fu:['zest','citrus'],d:'Lemons (4) drop twice as often. A Lemon and an Orange merge into an Apple. +0.5 Mult for every Citrus merge this jar.',add:c=>(c.fm&&c.fm.ci||0)*.5},
 jam:{n:'Jam',r:3,c:12,fu:['picker','berry'],d:'Strawberries (2) and Grapes (3) drop twice as often. Berry merges score +25 points and get ×1.5 Mult. A Strawberry and a Grape that touch merge into a Lemon (4).',chip:c=>c.be?25:0,x:c=>c.be?1.5:1},
 mill:{n:'Cider Mill',r:3,c:12,fu:['cider','hothouse'],d:'1 in 12 fruit you drop is an Apple (6). Pome merges get ×4 Mult. An Apple or Pear that lands on a Cherry or Strawberry crushes it. The crushed fruit scores its points and counts as destroyed.',x:c=>(c.fa==='po'||c.wf)?4:1},
 zen:{n:'Zen Garden',r:3,c:12,fu:['garg','rgard'],d:'Every 6th fruit is a rock. Rocks never count as over the line. Two rocks that touch join into a boulder, which counts as 3 rocks. A boulder swallows every rock it touches. Each one makes it a size bigger and counts as 3 more rocks. Starts at ×1 Mult, +0.25 for every rock in the jar.',x:c=>1+.25*(c.rk||0)},
 alpha:{n:'Alpha',r:3,c:12,fu:['pack','collar'],d:'Starts at ×1 Mult, +0.35 for every pet you hold. Your pets gain levels three times as fast. Once a drop, when a pet eats, pollinates or steals, the next pet you hold comes too.',x:c=>1+.35*(c.npt||0)},
 feast:{n:'Feast',r:3,c:12,fu:['wfed','dbag'],d:'+0.15 Mult for every fruit your pets have eaten this jar. Once they have eaten 3, ×2.5 Mult for the rest of the jar.',add:c=>(c.ml||0)*.15,x:c=>(c.ml||0)>=3?2.5:1},
 hcomb:{n:'Honeycomb',r:3,c:12,fu:['pcount','xpol'],d:'+0.6 Mult for every pollinated fruit in the jar. The first 2 pollinated merges of each jar give +1 level to the seed of the size they make. A pollinated merge leaves the new fruit pollinated (once).',add:c=>(c.pn||0)*.6},
 cluster:{n:'Cluster Bomb',r:3,c:12,fu:['shrap','cblast'],d:'Boom blasts reach 50% further and hit up to 5 fruit. Every fruit a Boom destroys counts as a merge, scores 20 more points and explodes too.'},
 fdeck:{n:'Full Deck',r:3,c:12,fu:['joker','wcard'],d:'Every 7th fruit is a Wildcard. Wildcard merges score full points and get ×1.5 Mult.',x:c=>c.wd?1.5:1},
 carnival:{n:'Carnival',r:3,c:12,fu:['masq','fsalad'],d:'A merge with a Wildcard counts as all 6 fruit families at once. In a combo, the merge that brings it to 3 different families gets ×4 Mult. It also makes your Next fruit a Wildcard.',x:c=>c.fs3?4:1},
 citblast:{n:'Citrus Blast',r:3,c:12,fu:['zbomb','csq'],d:'Boom fruit only hit Citrus, up to 3 anywhere in the blast. Every Citrus destroyed counts as a merge and gives +0.4 Mult for the rest of the jar. Every Citrus destroyed or merged gives every tool +1 charge.',add:c=>(c.zb||0)*.4},
 fondue:{n:'Fondue',r:3,c:12,fu:['bcheese','isculpt'],d:'Mouldy and frozen fruit can merge with any fruit of their size. Those merges get ×2 Mult. So does the next merge of any fruit that was frozen.',x:c=>c.mo||c.fzm||c.wz?2:1},
 play:{n:'Playground',r:3,c:12,fu:['nurs','kindl'],d:'+0.3 Mult for every Cherry and Strawberry in the jar. Two Cherries merging get ×2 Mult. Merges that make a Strawberry or Grape give every tool +1 charge, once per drop. Cherries and Strawberries you drop bounce off what they land on (4 bounces).',add:c=>(c.ncs||0)*.3,x:c=>c.l===1?2:1},
 skyscr:{n:'Skyscraper',r:3,c:12,fu:['sky','bbrk'],d:'Starts at ×1 Mult, +0.35 for every different size from 6 up in the jar. The first time you make a fruit of size 7 or bigger in each jar, that merge gets ×4 Mult. The line rises 3% of the jar for each of those sizes in the jar (up to 4).',x:c=>(1+.35*(c.sk6||0))*(c.bb1?4:1)},
 aval:{n:'Avalanche',r:3,c:12,fu:['dom','droll'],d:'The 4th merge of a combo gives 1 drop back. The 3rd merge of every combo gives +0.3 Mult for the rest of the jar. The 5th merge of a combo shakes the jar, like the Shake tool.',add:c=>(c.drn||0)*.3},
 gfin:{n:'Grand Finale',r:3,c:12,fu:['fin','cresc'],d:'In a combo, every merge from the 2nd on gets ×2 Mult. When a combo of 2 or more ends, it scores +30 points for every merge in it. A combo of 3 or more then scores every merge in it again at half.',x:c=>c.combo>=1?2:1},
 bigbang:{n:'Big Bang',r:3,c:12,fu:['bbomb','lslide'],d:'Boom fruit grow the fruit they hit two sizes instead of destroying them, then turn into a Wildcard. Making or growing a fruit of size 8 or bigger settles the pile. It also gives +2 Mult for the rest of the jar.',add:c=>(c.ls||0)*2},
 fknox:{n:'Fort Knox',r:3,c:12,fu:['gplate','gstd'],d:'Gold fruit never count as over the line. +0.15 Mult for every coin gold fruit have paid you this run (up to +7).',add:c=>Math.min(7,(c.gco||0)*.15)},
 gdig:{n:'Gold Digger',r:3,c:12,fu:['truffle','pdirt'],d:'Every fruit your Mole eats pays 2 coins and turns a fruit next to it gold. The first gold merge of each jar pays 3 more coins.'},
 hfest:{n:'Harvest Festival',r:3,c:12,fu:['hmoon','sbank'],d:'In each jar, the first time you make a size with a seed of level 3 or higher, that merge gets ×3 Mult and pays 1 coin. Seed prices stop rising once a seed reaches level 2.',x:c=>c.first&&(c.sdv||0)>=3?3:1},
 wshop:{n:'Workshop',r:3,c:12,fu:['recyc','tsmith'],d:'Every 3rd tool use in a jar is free. Tools you aim at a fruit need 2 less charge, never less than 2.'},
 amph:{n:'Amphitheatre',r:3,c:12,fu:['cstage','fshow'],d:'Merges in the middle third of the jar get ×2.5 Mult. Merges touching the floor score +25 points. A merge in the middle third that touches the floor gets a standing ovation: it scores twice.',x:c=>c.mid?2.5:1,chip:c=>c.floor?10+15*RG.cq(c.ch,'fshow'):0},
 ccave:{n:'Crystal Cave',r:3,c:12,fu:['geode','ppol'],d:'A rock touched by 2 merges cracks open into a gold fruit of its size. Every rock touching a merge adds +20 points to it.',chip:c=>(c.rkt||0)*20},
 hfund:{n:'Hedge Fund',r:3,c:12,fu:['cint','tjar'],d:'+0.08 Mult for every coin of interest you have earned this run (up to +7). Every 8th merge of a jar pays 1 coin.',add:c=>Math.min(7,(c.intc||0)*.08)},
 allin:{n:'All In',r:3,c:12,fu:['dnoth','lucky'],d:'Every merge has a 1 in 2 chance of ×2.5 Mult, with no downside. Each win in a row makes the next one ×0.5 higher, up to ×5. A miss starts it over at ×2.5.',x:c=>{if(c.l<0||c.nr)return 1;const h=c.ch||{};if(c.sure||Math.random()<Math.min(.75,.5*c.luck)){const v=Math.min(c.wfo?8:5,2.5+.5*(h.st||0));h.st=(h.st||0)+1;return win(c,v);}h.st=0;return miss(c);}},
 cpult:{n:'Catapult',r:3,c:12,fu:['lob','curve'],d:'Slingshot throws are 30% faster and curve towards the nearest fruit of their size.'},
 /* v1.155 Cursed charms (rarity 5, the user's step 12): a strong bend with a curse, cu = the boss rule the curse borrows (added to every jar by RG.jarCfg, acted out by that boss's minion), cd = the curse in words. 1 in 100 shop charm slots, at most one a visit (R.scu); bought at a Rare's price, sold for nothing */
 cmir:{n:'Cracked Mirror',r:5,c:10,cu:'mirror',cd:'Your aim is flipped left to right, and every 6 drops a clown swaps two fruits across the jar.',d:'Every merge scores twice.'},
 ipact:{n:'Iron Pact',r:5,c:10,cu:'lock',cd:'Tools are locked.',d:'Every merge gets ×1.5 Mult for each tool you hold.',x:c=>Math.pow(1.5,c.ntl||0)},
 lout:{n:'Lights Out',r:5,c:10,cu:'dark',cd:'The lights go out. They come back on for a moment every 3 to 5 drops.',d:'Merges made while the lights are out get ×3 Mult.',x:c=>c.dk?3:1},
 tarot:{n:'Tarot Deck',r:5,c:10,cu:'fog',cd:'The Next box is hidden.',d:'1 in 4 fruit is a Wildcard.'},
 pcook:{n:'Pressure Cooker',r:5,c:10,cu:'lid',cd:'The line sits lower, by 14% of the jar.',d:'Merges in the top half of the jar get ×3 Mult.',x:c=>c.th?3:1},
 hstone:{n:'Heart of Stone',r:5,c:10,cu:'stone',cd:'Every 5th drop is a rock that never merges.',d:'Every merge gets ×1.2 Mult for each rock in the jar.',x:c=>Math.pow(1.2,c.rk||0)},
 fortune:{n:'Fortune Teller',r:3,c:12,o:1,rv:'The Next box is hidden. Every 4th fruit is never the same as the one before it.',fu:['fore','second'],d:'Shows the 3 fruit that come after Next. Every 4th fruit is the same as the one before it.'}
};
/* Stakes: difficulty levels that stack. Stake n plays with every line from 2 to n. Winning on the highest stake you have opens the next. */
const STAKES=['The easiest Ripeness. Only the 11 mildest boss curses turn up.','Every jar pays 2 coins less and targets are 6% higher.','Targets climb faster, up to 50% higher at depth 8. Every boss curse can turn up, the harder ones later in the run.','Every jar pays 1 coin less and targets are 11% higher. About 3 in 10 shop charms can\'t be sold or swapped once you buy them. They show a crossed-out coin.','2 fewer drops in every jar.','From depth 5 on, every depth has a mini boss.','Targets climb faster still, up to 2.5 times as high at depth 8. Some bosses bring two drop curses that go together.','Bosses start in phase 2, and the final boss brings a second boss with it.'];
/* Starting jars. Each is a loadout with a twist. All but the first are opened by awards (jar.id in LOCK). The twists are read by id in RG. */
const JARS={
 classic:{n:'Classic Jar',d:'Swap, Shake and 4 coins. No twist.'},
 kit:{n:'Tool Kit',d:'Start with 3 tools and 3 tool slots. 1 charm slot fewer. Tool charms turn up more often.'},
 bare:{n:'Crate Jar',d:'The shop sells no charms. Every jar you clear drops a wooden crate.'},
 /* v1.55: jars that change how a jar plays. The engine reads the jar from cfg.jk (JK) */
 see:{n:'Seesaw Jar',d:'The jar leans towards its heavier side and every fruit slides that way. +3 drops in every jar. Merges made while it is level score ×1.5. Position charms turn up more often.'},
 clock:{n:'Clockwork Jar',d:'There are no drops to count. Each jar runs on a clock, with 1.8 seconds for every drop it would have had. That is about 43 seconds for 24 drops. The held fruit drops by itself after 2 seconds. Time left pays like unused drops. Speed and combo charms turn up more often.'},
 giant:{n:'Giant Jar',d:'Drops are Grapes, Lemons and Oranges, never Cherries or Strawberries. The jar is 25% wider. Every target is 50% higher. Big fruit charms turn up more often.'},
 moon:{n:'Moon Jar',d:'Half gravity: fruit fall slowly and bounce higher. You start with Swap and Slingshot. Throwing charms turn up more often.'},
 hour:{n:'Hourglass Jar',d:'The walls pinch in halfway down. A Pineapple (8) or bigger can\'t fit through the neck. +3 drops a jar and +1 Orchard slot. Small fruit charms turn up more often.'},
 green:{n:'Greenhouse Jar',d:'Start with 2 Orchard items. +2 Orchard slots. 1 charm slot fewer. Charms that pair with the Orchard turn up more often.'},
 kennel:{n:'Kennel Jar',d:'Start with a level 3 pet. Pets gain levels twice as fast. 1 charm slot fewer. Pet charms turn up more often.'},
 quarry:{n:'Quarry Jar',d:'Every 6th drop is a rock. A merge touching rocks breaks them: +25 points for each, and they count as destroyed. Rock charms turn up more often.'},
 jester:{n:'Jester Jar',d:'Every 8th fruit is a Wildcard that scores full points. The Next box is hidden. Wildcard and family charms turn up more often.'},
 relay:{n:'Relay Jar',d:'Combos last 2 seconds instead of 1. A merge that is not part of a combo scores half. Combo charms turn up more often.'},
 market:{n:'Market Jar',d:'The shop offers 2 more charms and rerolls cost 1 coin. Unused drops pay nothing. Money charms turn up more often.'},
 graft:{n:'Graft Jar',d:'Every crate offers a ready fusion first, wooden ones too. Your first charm fusion takes no charm slot. Fusion halves turn up more often.'},
 terra:{n:'Terrarium Jar',d:'Start with a variant Orchard item. Each fruit variant can be up to 95% of your drops. Every variant item is twice as likely. Every target is 50% higher. Variant items turn up more often.'},
 hard:{n:'Hardcore Jar',d:'Start with nothing: no tools and no coins. 3 charm slots and 1 Orchard slot. Everything in the shop costs double, and you earn half: jar pay and every coin made in a jar.'},
 rand:{n:'Random Jar',d:'Start with 2 random tools, a random fusion charm and a random Orchard item. 4 charm slots and 2 Orchard slots. Shops on depths 1 and 2 cost 20% more.'},
 blend:{n:'Blender Jar',d:'Points and Mult are blended before they multiply: each merge scores the square of their average. Targets are higher, most of all early on. They are ×3.5 at depth 1, down to ×2.1 from depth 8. Flat points charms turn up more often.'},
};
/* v1.124: jar tilt. Charms and Orchard items in a jar's theme weigh JTW within their rarity in the shop and crates (RG.fwW). Steering towards a fusion's missing half is capped at FWC. GJQ = the Giant Jar's target multiplier, GBQ the Blender Jar's by depth (v1.128: its blended score is about 5 times Classic's on an early jar with no items, and close to it once Mult matches points) */
const JTW=1.5,FWC=2,FWO=5,GJQ=1.5,GBQ=[3.5,3.2,3,2.8,2.6,2.4,2.2,2.1],JT={terra:['haunt','bvine','ggraft','lateh','monst','cplum','bhedge','podt','tstem','wisp','dfield','sglass','ftrap','krose','holly','sunf','squash','cwill','sbirch','hvig','hvig2','hvig3'],green:['orch','zest','picker','pit','cider','medley','tiki'],kennel:['pet','bee','mole','hog','lady','bowl','treats','chrys','appetite','collar','dbag','pcount','truffle','wfed','pack','xpol','treat','hive'],quarry:['garg','ppol','geode','rgard','boom','compost','ash','bonfire','demo'],jester:['joker','wcard','masq','fsalad','medley','zest','picker','pit','cider','vine'],relay:['chain','metro','cresc','knock','fin','droll','dom','fsalad','rfire','glade','bbowl'],market:['scratch','piggy','coupon','wallet','bank','gold','pdirt','tjar','lchange','cint','spender','truffle','tpunch','mtree'],graft:['graft','root'],blend:['honey','crumbs','crowd','ash','wall','fshow','balc','ppol','picker','bbowl','stooth','fin','demo','treats','smaple'],kit:['juggle','spark','show','drive','crowd','encore','battery','dynamo','recyc','tsmith','jstart','tremor','linger','fright','kindl','csq','sbush'],see:['wall','low','cstage','fshow','balc','wire','ball'],clock:['quick','rfire','chain','metro','cresc','knock','fin','droll','dom','glade'],giant:['heavy','oak','fever','bbrk','ball','sky','lslide','gold','cider','tiki','tpunch','tbrz','gourd','hothouse'],moon:['trick','ricochet','curve','pinball','lob','bull','wsock','rubber'],hour:['fry','pip','bite','crumbs','nurs','psq','gberry','kindl','orch','picker','bbowl','corch','srain','berry']};
/* Bosses. d = the rule, d2 = what phase 2 adds (at half the target), min = first depth it can show up at, max = last (none = any later one; v1.200 the tiers: easy bosses leave after depth 4, hard ones start at 3 or 4, BALANCE.md "Boss placement"), q = score target multiplier,
   fin = a final boss, only met at depth 8 and every 8th depth after. Every rule is a flag in makeGame's B, worth 1 in phase 1 and 2 in phase 2. */
/* The Reaper's Mark of Death (phase 3): n = drops to merge the marked fruit in, take = drops he takes when you do not, w = drops between one mark and the next. Change them here only: the rule, the texts, the flames and the badge all read them */
const RPMK={n:3,take:2,w:2};
const BOSS={
 fog:{n:'The Fog',d:'The Next box is hidden.',d2:'The fruit in your hand is hidden too.',min:1,max:4},
 glut:{n:'The Glutton',d:'Every 3 drops he eats one fruit of size 5 or smaller.',d2:'He marks a fruit 1 drop ahead. Then he eats it, and every fruit of size 5 or smaller touching it. If you merge the marked fruit first, he eats the nearest one he can.',min:1},
 sticky:{n:'The Syrup',d:'Every 3rd fruit is Sticky. It stays where it lands, but it can still merge.',d2:'Every 2nd fruit is Sticky.',min:1},
 lock:{n:'The Padlock',d:'You can\'t use your tools.',d2:'Your tools lose all their charge.',min:1},
 mirror:{n:'The Mirror',d:'Your aim is flipped left to right. Every 6 drops a clown swaps two of your fruit.',d2:'The Next box is hidden too. The clown swaps every 4 drops.',min:1},
 hour:{n:'The Hourglass',d:'You get 6 fewer drops.',d2:'You lose 2 more drops. Every 4 drops it turns over, and the biggest fruit you made since the last turn splits back into two. Those two score nothing on their next merge.',min:3},
 swarm:{n:'The Swarm',d:'Only Cherries (1) and Strawberries (2) drop. Your Orchard can\'t change the sizes.',d2:'Only Cherries (1) drop. Every 4 drops they lay eggs on your biggest fruit of size 3 to 6. Merge it within 4 drops, or it hatches into Cherries.',min:1,max:4,q:.6},
 rot:{n:'The Rot',d:'A fruit of size 6 or smaller that rests on the floor for 12 seconds goes mouldy. A mouldy fruit can\'t merge.',d2:'One fruit goes mouldy straight away. Every 3 drops each mouldy fruit spreads its mould to a fruit of size 6 or smaller touching it.',min:2},
 tax:{n:'The Taxman',d:'He takes a coin every 4 drops.',d2:'He takes a coin every 2 drops. Every 6 drops he tags your biggest fruit. Merge it within 4 drops, or he takes 3 coins. If you can\'t pay, he takes the fruit.',min:1,max:4},
 clock:{n:'The Clock',d:'Your fruit drops by itself after 3 seconds.',d2:'It drops after 2 seconds. Every 3 drops the big hand strikes. Fruit under the hand can\'t merge for 2 drops.',min:2},
 gamble:{n:'The Gambler',d:'Every fruit is a random size from 1 to 6. Your Orchard can\'t change the sizes. Every 5 drops the reels spin. Skulls: a rock drops in. Bust: you lose 2 drops. Lemons: your next 3 merges score half. Cherries: your next fruit is gold. 777: you get 3 coins and 2 gold fruit.',d2:'Sizes go up to 7. The reels spin every 4 drops. A bad spin shows 2 drops early. Make a fruit of size 5 or bigger in time and it misses. If you don\'t, it hits twice as hard.',min:2},
 twins:{n:'The Twins',d:'Every time you make a fruit of size 3 or bigger, an Evil Cherry drops into the jar. It is a rock that never merges.',d2:'Evil Cherries drop in pairs, on one stem. The stem hooks onto a fruit, and that fruit can\'t merge. A merge touching either Evil Cherry snaps the stem.',min:2},
 miser:{n:'The Miser',d:'Tools charge at half speed. Every 6 drops his goblins steal a coin.',d2:'Tools stop charging. Every 4 drops his goblins steal a charge from your fullest tool. If no tool has a charge, they steal a coin.',min:2},
 ice:{n:'Cold Snap',d:'Every 4th fruit is Frozen. When it lands it freezes up to 4 fruit touching it for 3 seconds, then shatters. The fruit it froze shrink one size when they thaw. A Cherry vanishes.',d2:'Every 3rd fruit is Frozen. An avalanche sweeps the jar now, and again every 6 drops. Every fruit it hits gets Frostbite for 4 drops. A fruit with Frostbite shatters if something it can\'t merge with hits it hard.',min:4},
 stone:{n:'The Quarry',d:'Every 5th drop is a rock. Rocks never merge.',d2:'Every 3rd drop is a rock with a lit fuse. After 4 drops it bursts into 3 small rocks. A merge touching the rock puts the fuse out.',min:3},
 prune:{n:'The Pruner',d:'Merges of one fruit family score nothing.',d2:'A second family scores nothing too. Every 5 drops the second family changes to the one you last scored with.',min:3}, /* v1.184 (the user: sizes 1 to 4 were brutal for small fruit runs): the families are drawn per depth by RG.pz */
 storm:{n:'The Storm',d:'Every drop the water rises, and your fruit float on it. Every 6 drops a whirlpool drains it.',d2:'Every 4 drops lightning hits your highest fruit. That fruit and any fruit touching it can\'t merge for 3 drops. The fruit is marked 1 drop ahead. Merge it in time and the lightning misses.',min:1,max:4},
 thief:{n:'The Thief',d:'Your leftmost charm does nothing.',d2:'Your 2 leftmost charms do nothing. Every 4 drops he swaps your Next fruit for the one in his sack. The first one in his sack is a rock.',min:4},
 tide:{n:'The Tide',d:'The line moves up and down, by up to 13% of the jar.',d2:'The line moves by up to 24% of the jar. A current pushes falling fruit to one side. It changes sides every 3 drops.',min:2},
 wilt:{n:'The Wilt',d:'Every 4 drops your biggest fruit shrinks one size and is Parched. A Parched fruit weighs half as much and can\'t merge for 3 drops.',d2:'Every 3 drops a beam burns straight down through your biggest fruit. Every fruit of size 2 or bigger in its path shrinks one size and is Parched.',min:1,max:4},
 dark:{n:'The Blackout',d:'The lights are out. Every 3 to 5 drops they come on for a moment. You can always see the fruit you are dropping.',d2:'The lights come on every 4 to 6 drops, for less time. Every 3 drops in the dark, two of your fruit swap places.',min:2},
 masks:{n:'The Masks',d:'You play two jars, Comedy and Tragedy. Every 3 drops you swap to the other jar. Both score towards the target. If either jar overflows, the run ends.',d2:'You swap jars on every drop. The lights go out as you let go, and the fruit lands in the other jar.',d3:'You see both jars at once. Your drops take turns between them. The plaque on the rim shows which jar is next.',min:4,q:.75}, /* d3 = a third phase, at RG.p3at of the target */
 rival:{n:'The Grandmaster',d:'Every 2nd drop he drops a Black fruit the same size as yours. When two Black fruit merge, he scores their new size. At 10 he wins and the run ends. Merge your own fruit into a Black fruit to take it back. That merge scores nothing.',d2:'He drops one after every drop you make. When two Black fruit merge, up to 3 smaller fruit touching them turn Black.',nb:'Safety Net and Phoenix do not stop his win.',min:2,t:10}, /* t = what his bar needs */
 paint:{n:'The Portrait',d:'Every 3rd drop she paints your highest plain fruit red, blue or yellow. Merging two different paints scores nothing. Merging any two painted fruit cleans the paint off.',d2:'She paints every 2nd drop. Two different paints can\'t merge at all. Every 6th drop she paints a stripe over up to 4 plain fruit.',nb:'Merging a painted fruit with a plain one scores as normal and keeps the paint. She never paints a Cherry.',min:2},
 collect:{n:'Anansi',d:'To clear the jar you must also make a Pear (7) or bigger.',d2:'If you have not made it yet, you now need a Pineapple (8) or bigger. Make it in the half of the jar he points at. He switches sides every 4 drops.',nb:'A fruit that grows to that size counts too. With Bite Size or Snack Pack he asks for one size smaller.',min:2}, /* nb = a note for the Almanac only. In a run the text comes from RG.bt */
 kraken:{n:'The Kraken',d:'Every 4th fruit keeps changing size as it falls: one smaller, the same, or one bigger. It keeps the size it has when it first touches a fruit or the floor.',d2:'Every 3rd fruit does it. It starts changing in your hand.',min:2},
 beat:{n:'The Maestro',d:'Tap on his beat and your fruit scores as normal. Tap off the beat and the fruit waits for the next one, and its merges score half.',d2:'The beat is faster. Every 4th bar is a rest. A fruit you tap in a rest waits, and its merges score 0.',min:2,q:.85},
 slick:{n:'The Slick',d:'Every fruit is Slippery. It slides with almost no grip. Every 5 drops a fruit near the top is Tarred. A Tarred fruit can\'t merge for 3 drops.',d2:'A fruit is Tarred every 3 drops. The jar shakes every 6 drops.',min:2},
 lodes:{n:'The Lodestone',d:'Every 4 drops he does the next of his 3 tricks. Clump: 4 different fruit are pulled together and can\'t merge until the Flip. Flip: 4 fruit of the same size push away everything near them. Slam: every fruit is held down and can\'t merge for 2 drops.',d2:'He does a trick every 3 drops, and they are stronger. Clump and Flip use 6 fruit. Slam lasts 3 drops.',min:2},
 bleak:{n:'Bleak Night',d:'Everything but gold is black and white. Fruit fall fast and stop dead where they land. Every seed counts as your lowest seed level.',d2:'Every 3 drops a fruit loses its face, up to 3 at once. A fruit with no face can\'t merge. It gets its face back when a merge happens next to it, or when it turns gold.',min:4,q:.6},
 lid:{n:'The Lid',d:'The line is lower, by 14% of the jar.',d2:'The line is lower still, by 22% of the jar. A hand covers a third of the jar, and you can\'t drop there. It moves every 3 drops.',min:2},
 audit:{n:'The Auditor',d:'Only half of your Mult above ×6 counts. ×10 becomes ×8.',d2:'Only a quarter of your Mult above ×4 counts. ×12 becomes ×6. Every 5 drops she asks for a fruit of size 3 to 6. Make it within 5 drops, or you lose 5% of the target.',min:1,max:4,q:.45},
 web:{n:'The Weaver',d:'After 4 drops with no silk in the jar, she spins a strand across it. Fruit that land on it are Wrapped. They can\'t merge until the strand snaps. It snaps after 6 drops, or when the sizes of the fruit on it add up to 10.',d2:'She spins 2 strands at a time. Every drop she pulls them up by 4% of the jar.',min:1,max:4,q:.9},
 vise:{n:'The Vise',d:'Every drop the walls close in. Make a fruit of size 6 or bigger to open them again.',d2:'The walls close twice as fast. Each wall only opens for a fruit of size 6 or bigger made in its own half.',min:1,max:4},
 neg:{n:'The Negative',d:'You race The Negative to the target. After every 4 of your drops, it copies them on its own pile, with your charms and pets. If it reaches the target first, the run ends.',d2:'It plays 3 drops after every 2 of yours. It never misses.',min:4},
 whale:{n:'The Sky Whale',d:'Every 4 drops a Cloud blows into the jar. It grows a size every 2 drops, up to size 6. If a merge\'s new fruit touches a Cloud, the Cloud bursts and that merge scores nothing.',d2:'A Cloud comes every 3 drops. Every 6 drops the whale sings, and every Cloud grows another size, up to size 7.',min:3},
 helix:{n:'Helix',d:'Her roots grab your fruit. A held fruit can\'t merge. Every 3rd drop she drinks 5 to 7% from each fruit she holds, then grabs another. At 100% the run ends. To free a fruit, merge against it and make one at least as big. If you turn a held fruit to stone, she drops them all and is stunned for 3 drops.',d2:'She swallows every fruit she holds and grows 2 more roots. She drinks every 2nd drop.',nb:'Bigger fruit give her more. She loses 5% for each drop she holds nothing. Safety Net and Phoenix do not stop her.',min:4,g:[5,6,7],e:3,e2:2,sv:5,st:3}, /* g = the % she drinks from size 1 to 4, 5 to 7 and 8 to 10, e and e2 = drops between her turns in each phase, sv = the % she loses for a drop with nothing held, st = drops a stone stuns her */
 vamp:{n:'The Leech',d:'Your score drains away. You lose 0.5% of the target every second.',d2:'It drains twice as fast.',min:2,q:.7},
 slime:{n:'Slime Mould',d:'A blob of slime sits on your biggest group of fruit and follows it. Merges inside the slime score half.',d2:'It splits into two faster blobs. Merges inside them score nothing.',min:2},
 moo:{n:'Mooleywonk',d:'He takes 1 in 8 of the fruit you drop. If you drop while he is dragging one away, it is 1 in 3. If he is dragging two, it is 1 in 2. Every 6 drops he swims across the jar and takes every fruit you drop. He never takes your last 3 drops.',d2:'He takes 1 in 3, then 1 in 2, then 2 in 3. Each fruit he takes costs you the points a merge of it would score. He swims across every 4 drops.',min:4},
 melon:{n:'The Melon Queen',d:'A Watermelon (11) drops into your jar and stays. It never counts as over the line.',d2:'A big rock drops into the jar as well. It never counts as over the line either.',fin:1,q:1.1},
 queen:{n:'The Orchard Queen',d:'Two bosses at once.',d2:'Both bosses reach phase 2.',fin:1},
 spawn:{n:'Spawn',d:'Every 2nd drop, each fruit touching his toxin shrinks one size. So does each fruit a toad jumps on. Every fruit that shrinks fills his bar. At 100%, or with 25 toads in the jar, the run ends.',d2:'The toxin rises by half. His eggs turn into toads a drop sooner. Every 3 drops he spits on your biggest fruit outside the toxin. Every 2nd drop that fruit shrinks one size and fills his bar by 5%, up to 3 times. Merge it to wash the spit off.',nb:'He lays eggs every 5 drops and each toad lays once. A merge touching a toad stuns it for 3 drops. Toads turn red a drop before they strike. Safety Net and Phoenix do not stop him.',fin:1,egg:[2,1],tad:3,every:5,lay:4,two:2,stun:3,per:4,max:6,lim:25,limx:2,pool:[.13,.195],pe:2,vp:2,vt:4,spE:3,spA:1,spN:3,spV:5}, /* the user, 25 Dec. Drops as eggs in each phase, then as a tadpole; he lays every 5 drops, a toad once, 4 drops after it grows; two = toads from a string; stun = drops; 1 in per awake toads strikes a drop, at most max; lim = toads that end the run; pool = the toxin's depth in each phase (of the jar's width); pe = the pool shrinks fruit every that many drops; vp and vt = % for a shrink in the pool and by a toad; phase 2: every spE drops (at spA of them) he spits on a fruit, which shrinks spN times at most and pays spV % each */
 reaper:{n:'The Reaper',d:'You get half the drops. Making a fruit of size 4 or bigger gives 1 drop back.',d2:'Only a fruit of size 6 or bigger gives a drop back now. Every 3 drops he goes for a fruit of size 3 to 6 that has a match. Merge it first, or he takes it and 1 drop. Making a fruit of size 6 or bigger also gives back a fruit he took.',d3:`He marks one of your fruit. Merge it within ${RPMK.n} drop${RPMK.n>1?'s':''} or he takes ${RPMK.take} drop${RPMK.take>1?'s':''}.`,fin:1,q:.9}
};
/* Upgrades. c = price, max = how many can be owned (none = no limit), now = used on the spot instead of owned.
   Owned ones cost 2 more each time. Effects are read through R.up[id] in RG and ro.up(id) in makeGame. */
const UPG={
 fert:{n:'Fertiliser',c:3,d:'Every merge scores +2 points for the rest of the run.'},
 sauce:{n:'Hot Sauce',c:4,d:'+0.25 Mult for the rest of the run.'},
 can:{n:'Watering Can',c:3,d:'+2 drops in every jar for the rest of the run.'},
 scrub:{n:'Scrub',c:3,now:1,d:'Right now: clears every Cherry (1) and Strawberry (2) out of the jar.'},
 bribe:{n:'Bribe',c:4,now:1,d:'Right now: swaps the next boss for a different one.'},
 belt:{n:'Tool Belt',c:6,max:2,d:'+1 tool slot (up to 4).'},
 pouch:{n:'Charm Pouch',c:10,max:1,d:'+1 charm slot.'},
 bed:{n:'Raised Bed',c:10,max:1,d:'+1 Orchard slot.'},
 hardy:{n:'Hardy',c:12,max:1,r:4,d:'Bosses can\'t switch off or sour your Orchard.'},
 pesti:{n:'Pesticide',c:5,max:1,d:'Your fruit never go mouldy.'},
 shelf:{n:'Bigger Shelf',c:5,max:1,d:'The shop offers 1 more charm.'},
 seedbag:{n:'Seed Bag',c:4,max:1,d:'The shop offers 1 more seed.'},
 cata:{n:'Catalogue',c:5,max:1,d:'The shop offers 1 more upgrade.'},
 dice:{n:'Loaded Dice',c:5,max:1,d:'The first reroll in every shop is free.'},
 yin:{n:'Yin',c:10,max:1,r:2,d:'1 in 2 crates: the first pick is the missing half of a fusion you hold one half of.'},
 tang:{n:'Tang',c:10,max:1,r:2,d:'1 in 2 crates: the first pick is the missing half of a fusion you hold one half of.'},
 taste:{n:'Good Taste',c:10,max:2,r:2,d:'Each shop after you buy it, rarer charms turn up a little more often. After 6 shops the odds are Common 62.5%, Uncommon 35.4%, Rare 2.1% (from 70%, 28.5%, 1.5%). With two: 55%, 42.3%, 2.7%.'},
 haggle:{n:'Haggler',c:4,max:1,d:'Charms and tools sell for their full price.'},
 vault:{n:'Vault',c:5,max:2,d:'Interest can pay 2 more coins per jar.'},
 lunch:{n:'Packed Lunch',c:5,max:3,d:'+1 coin every time you clear a jar.'},
 whet:{n:'Whetstone',c:6,max:2,d:'Every tool needs 1 less charge (never less than 2).'},
 fuse:{n:'Slow Fuse',c:4,max:2,d:'The pile can sit over the line 1 second longer before the run ends.'},
 drum:{n:'Tambourine',c:4,max:2,d:'Combos stay alive 0.5 seconds longer.'},
 crowbar:{n:'Crowbar',c:5,max:1,d:'Every crate offers 1 more choice.'},
 trellis:{n:'Trellis',c:4,d:'Merges that make a size 7 fruit or bigger score +30 points for the rest of the run.'},
 clean:{n:'Spring Clean',c:5,now:1,d:'Right now: clears the top half of the jar.'},
 sign:{n:'Signing Bonus',c:4,max:2,d:'Every contract you clear pays 2 more coins.'},
 road:{n:'Back Road',c:4,max:1,d:'Skipping a jar pays 3 coins.'},
 key:{n:'Crate Key',c:4,max:1,d:'The crate in the shop costs 2 coins less.'},
 thick:{n:'Thick Skin',c:4,max:2,d:'Bosses reach phase 2 later: at 60% of the target instead of 50% (70% with two).'},
 scales:{n:'Gold Scales',c:4,max:2,d:'A gold fruit pays 1 more coin when it merges.'},
 ledger:{n:'Ledger',c:5,max:1,d:'Interest pays 1 coin per 3 coins held instead of per 5.'},
 ot:{n:'Overtime',c:3,max:1,d:'Unused drops can pay up to 5 coins instead of 3.'},
 sale:{n:'Sale Rack',c:4,max:1,d:'In every shop, one charm, Orchard item or tool is half price.'},
 scoop:{n:'Big Scoop',c:4,now:1,d:'Right now: takes every rock out of the jar.'},
 mglass:{n:'Magnifying Glass',c:3,max:1,d:'You see one more fruit after Next.'},
 lay:{n:'Layaway',c:4,max:1,d:'Tap Keep on a charm, Orchard item or tool in the shop. It waits on the shelf for the next shop, at the same price.'},
 trade:{n:'Trade-In',c:6,max:1,r:1,d:'Selling a charm also gives you a free reroll.'},
 shed:{n:'Potting Shed',c:8,max:1,r:1,d:'+1 Orchard slot.'},
 tote:{n:'Tote Bag',c:6,max:1,r:1,d:'Your bag holds 1 more item, and 1 more of each kind.'},
 scalp:{n:'Unfair Scalper',c:5,max:1,r:1,d:'You can sell the items in your bag for half their price.'},
 alman:{n:"Gardener's Almanac",c:6,max:1,r:1,d:'Orchard items that act on every so many fruit act one fruit sooner (every 8th becomes every 7th).'},
 mintc:{n:'Mint Condition',c:6,max:1,r:1,d:'Candied, Juiced and Ambrosia items turn up twice as often in the shop and in crates.'},
 cook:{n:'Pressure Cooker',c:6,max:1,r:1,d:'The first merge of every jar gets ×3 Mult.'},
 bowls:{n:'Bigger Bowls',c:6,max:1,r:1,d:'Your pets can eat fruit one size bigger.'},
 wind:{n:'Second Wind',c:9,max:1,r:2,d:'The first time your pile goes over the line in each jar, the line rises by 5% of the jar for 3 drops.'},
 late:{n:'Late Bloomer',c:8,max:1,r:2,d:'From depth 5 on, every seed you buy gives 2 levels.'},
 spare:{n:'Spare Jar',c:10,max:1,r:2,d:'Once per run, if the pile overflows, the top half of the jar is cleared instead of ending the run.'},
 well:{n:'Wishing Well',c:10,max:1,r:2,d:'Once per run, tap Wish in the shop: the next charm, Orchard item, tool or upgrade you take is free.'},
 cookbk:{n:'Cookbook',c:5,max:1,r:1,d:'A grey F marks every charm, Orchard item and tool with a fusion you have not found.'}, /* v1.261 (the user, 28 Dec): the badge and its cards are in rogue-ui.js (fuUn) */
 rim:{n:'Raised Rim',c:6,max:1,r:1,d:'The line sits higher, by 5% of the jar.'}
};
const UPW=[1,.4,.12,0,.04]; /* an upgrade's weight on the shop shelf by its rarity r (0 when not set): an Uncommon one is picked 0.4 times as often. 4 is Legendary (v1.236, Hardy the first), a third as often as a Rare: about 1 run in 20 without rerolls */
/* Seeds level up one fruit size for the run. R.sd[l] = level for the fruit of tier l (1 to 10, shown to the player as size l+1).
   Each level: making that fruit scores sdP(l) more points and +SDM Mult. A seed costs SDC plus SDS per level already held. */
const SDC=3,SDS=2,SDM=.25,sdP=l=>4+2*l,sdD=l=>`Making ${fna(l)} scores +${sdP(l)} points and +${SDM} Mult.`;
/* Tools: abilities the player taps during a jar. c = price, ch = charge needed (1 per merge), tg = the player then taps a fruit, s = short name for the tool bar.
   What each one does is in tool() in makeGame, which fruit it can target in okTg().
   fu = [tool, charm]: a fusion. It takes the tool's slot and uses up the charm. */
const TL={
 swap:{n:'Swap',c:3,ch:3,d:'Swap the fruit you are holding with the next one.'},
 shake:{n:'Shake',c:4,ch:8,d:'Throw the whole pile into the air.'},
 whirl:{n:'Whirl',c:5,ch:10,d:'Swirl the whole pile around the jar.'},
 rumble:{n:'Rumble',c:4,ch:8,d:'Jiggle the pile for 3 seconds so it settles.'},
 ripen:{n:'Ripen',c:6,ch:10,tg:1,d:'Tap a fruit. It grows one size.'},
 twin:{n:'Twin',c:5,ch:8,tg:1,d:'Tap a fruit of size 6 or smaller. The fruit you are holding becomes a copy of it.'},
 blend:{n:'Blender',c:6,ch:9,d:'Every fruit of the smallest size that has a pair merges at once, two by two.'},
 sample:{n:'Free Sample',s:'Sample',c:5,ch:8,d:'Your next 2 drops do not use up drops.'},
 cbomb:{n:'Cherry Bomb',s:'Bomb',c:5,ch:7,d:'The fruit you are holding becomes a Boom fruit.'},
 lodestar:{n:'Lodestar',c:4,ch:5,d:'The fruit you are holding becomes a Magnet that pulls its matches in.'},
 polar:{n:'Polarity',c:5,ch:5,d:'Every Magnet in the jar turns Static, and every Static fruit turns into a Magnet. Static pushes away every fruit that is not its size. With neither in the jar, the fruit you are holding becomes Static.'},
 tether:{n:'Tether',c:5,ch:5,tg:1,d:'Tap two fruit. A string ties them together and gets shorter with every drop. When one merges, the string moves to the new fruit. Two of the same size are pulled in until they merge.'},
 midas:{n:'Midas',c:6,ch:9,tg:1,d:'Tap a fruit. It turns gold. When it merges it scores ×2 and pays 2 coins.'},
 rewind:{n:'Rewind',c:4,ch:5,d:'Take back your last drop, if that fruit has not merged.'},
 ddown:{n:'Double Down',s:'Double',c:5,ch:6,d:'Costs 2 drops. Your next merge scores ×4.'},
 sieve:{n:'Sieve',c:4,ch:7,d:'Clears every Cherry (1) out of the jar.'},
 anchor:{n:'Anchor',c:4,ch:6,tg:1,d:'Tap a fruit. It cannot move until the jar ends, but it still merges.'},
 lead:{n:'Lead Weight',s:'Weight',c:5,ch:5,tg:1,d:'Tap a fruit, or the one you hold. It becomes 8 times heavier until it merges or the jar ends. It pushes lighter fruit aside and sinks.'},
 petrify:{n:'Petrify',c:5,ch:8,tg:1,d:'Tap a fruit. It turns to stone. It can\'t move or merge, and never counts as over the line. It crumbles away when the next jar starts.'},
 shatter:{n:'Shatter',c:4,ch:6,tg:1,d:'Tap a rock. It turns into a fruit of the same size.'},
 cash:{n:'Cash Out',c:5,ch:8,d:'Pays 2 coins.'},
 /* v1.36: tog = a toggle (tap on, tap off: switching on costs 1 charge and counts as a use, every drop while on costs 1, it goes off at 0). tm = a timed tool, lasting tm drops (t.n counts down) */
 stopw:{n:'Stopwatch',s:'Watch',c:5,ch:7,d:'Starts a Lap of 6 seconds or 8 drops. During a Lap you can drop sooner. Combos stay alive 1.5 seconds between merges. Every combo merge gets +0.5 Mult. Combo merges in a Lap give it XP for its skill tree.'},
 sling:{n:'Slingshot',s:'Sling',c:6,ch:6,tog:1,d:'Switch it on, then press, pull back and let go. Your fruit flies the other way, faster the further you pull. A bank shot gets ×1.5 Mult. That is a thrown fruit that bounces off a wall and merges before it touches anything else. Thrown fruit that merge give it XP for its skill tree.'},
 moon:{n:'Moon Boots',s:'Moon',c:6,ch:8,tog:1,d:'Switch on or off. While on, fruit fall at half the gravity.'},
 reach:{n:'Long Arm',s:'Arm',c:5,ch:6,tm:3,d:'For your next 3 drops, your fruit drops from where you tap in the jar, not from the top.'}, /* a toggle until v1.40 */
 tilt:{n:'Tilt',c:6,ch:8,tm:3,d:'For your next 3 drops the jar tips towards the side your fruit is on. The pile slides that way.'},
 tdrop:{n:'Doubles',s:'Doubles',c:7,ch:10,tm:2,d:'Your next 2 drops each drop two of your fruit side by side. The second one is free.'},
 /* v1.40 */
 shears:{n:'Shears',c:4,ch:5,tg:1,d:'Tap a fruit of size 2 or bigger. It shrinks one size.'},
 knife:{n:'Paring Knife',s:'Knife',c:5,ch:7,d:'Tap it, then swipe through a falling fruit (size 2 or bigger) to cut it into two fruit one size smaller. 2 swipes a charge. A half that merges with another fruit before your next drop scores ×3.'}, /* v1.59, the user's idea */
 harvest:{n:'Harvest',c:6,ch:12,d:'Every fruit over the line is removed and scores the points of its size.'},
 cyclone:{n:'Cyclone',c:12,ch:9,fu:['whirl','metro'],d:'Swirl the whole pile around the jar. Every merge scores ×2 for 6 seconds. While it lasts, every merge keeps the combo going.'},
 sleight:{n:'Sleight of Hand',s:'Sleight',c:12,ch:2,fu:['swap','juggle'],d:'Swap the fruit you are holding with the next one. Your other tools each gain 2 charge (once per drop). 1 in 3 times, the fruit you swap in becomes a Wildcard.'},
 bloom:{n:'Bloom',c:12,ch:10,tg:1,fu:['ripen','sprout'],d:'Tap a fruit. It grows one size. The first use in each jar also gives the seed for its new size 1 level.'},
 mesh:{n:'Fine Mesh',c:12,ch:7,fu:['sieve','pip'],d:'Clears every Cherry (1) and Strawberry (2) out of the jar. Each one cleared scores 15 points. Gains +0.03 Mult every time you make a size 3 fruit or smaller.'},
 hibachi:{n:'Hibachi',c:12,ch:7,fu:['knife','trick'],d:'Tap it, then swipe through a falling fruit (size 2 or bigger) to cut it into two fruit one size smaller. 3 swipes a charge. A half that merges with another fruit before your next drop scores ×3. A thrown fruit that bounces off a wall and merges before it touches anything else gets ×3 Mult. Halves cut from a thrown fruit count as bounced, so they can score ×9.'}, /* v1.68, the user's pick: Paring Knife + Trick Shot */
 medusa:{n:'Medusa',c:12,ch:8,tg:1,fu:['petrify','wire'],d:'Tap a fruit. It and every fruit touching it turn to stone. They can\'t move or merge, and never count as over the line. They crumble away when the next jar starts. ×3 Mult while the pile reaches the gold line near the top of the jar.'},
 whistle:{n:'Whistle',c:5,ch:6,tg:1,req:CAT,d:'Tap a fruit (size 3 or less). Your caterpillar comes out now and eats it.'},
 ghand:{n:'Golden Hand',s:'Gold Hand',c:12,ch:8,tg:1,fu:['midas','wallet'],d:'Tap a fruit. It turns gold. When it merges it scores ×3 and pays 4 coins. +0.1 Mult for every coin you hold (up to +4).'}
};
/* Crates: pick one thing out of a few, for free. r = charm rarity odds, sd = seed levels in one pick, coin = the coin pick, out = coins for leaving it.
   Bosses drop gold (melon every 4th depth), skipping a jar gives wood, the shop sells wood crates of one kind (CRP = price). */
const CRT={wood:{n:'Wooden crate',r:[.7,.26,.04],sd:1,coin:5,out:2},rare:{n:'Rare Find',r:[0,0,1],sd:1,coin:5,out:2,sk:1},curse:{n:'Cursed Crate',r:[0,0,0],sd:1,coin:5,out:2,sk:1},gold:{n:'Gold crate',r:[.45,.45,.1],sd:2,coin:9,out:3},melon:{n:'Melon crate',r:[0,.65,.3],lg:.05,sd:3,coin:14,out:4}};
const NSL=['stow','phoenix','passer'],CRL=.04,CRO=.2,SHN=5; /* SHN: charms on the shop shelf (v1.43, was 3). The rare chance per slot went from 4% to 2.4% (+1.8% per Good Taste), and to 1.5% (+0.6%) with one rare a visit in v1.150 (the user: rares did not feel rare) */ /* a bought Charm Crate: the chance that a charm inside is a Legendary. lg on a tier is the same chance for that tier's crates. At most one Legendary in a crate */
/* Editions (v1.43, the user's idea after Balatro's foil and holographic): any charm, Orchard item or tool can come Candied or Juiced, rolled on shop and crate offers.
   The bonus counts on every merge while the item is held and working. p = points, m = Mult, $ = added to the price (and so to the sell value), w = chance per offer */
const ED={c:{n:'Candied',p:10,$:2,w:.02,d:'+10 points on every merge'},j:{n:'Juiced',m:1.5,$:3,w:.008,d:'+1.5 Mult'},a:{n:'Ambrosia',x:1.5,$:5,w:.003,d:'×1.5 Mult'}},edR=(k=1)=>{const r=Math.random()/k;return r<ED.a.w?'a':r<ED.a.w+ED.j.w?'j':r<ED.a.w+ED.j.w+ED.c.w?'c':'';},ed$=e=>e&&ED[e]?ED[e].$:0,EDO='cja',edB=(a,b)=>EDO.indexOf(a||'x')>EDO.indexOf(b||'x')?a:b||a||''; /* edB: a fusion keeps the better edition of its halves (EDO = worst to best) */
/* Pet levels (v1.43, Vampire Survivors): a pet item gains 1 XP per jar cleared while held and 1 per 5 actions (meals, pollinations, ladybird hops).
   PK = the items that carry each pet (fusions keep the level), PLX = XP needed for Lv1 to Lv5. XP lives in the charm as x (a = actions towards the next XP), selling loses it */
/* pet skill trees (v1.74): PTR[kind] = {n, br:[{id, n, lk (sprite look), nd:[{n, d, ic}] x3}]}. A node id is branch id + 1..3, learned in order. Points: 1 per level from Lv2 (RG.pp), picks in the pet item as sk:[ids] (fav = Favourite food size). A kind with a tree loses the fixed Lv3 to Lv5 perks: its nodes replace them */
/* node flags (read with RG.skf): soon = visits 1 drop sooner, reach = eats one size bigger, cap = bee holds 2 more pollinated fruit, x = ×Mult, am = +Mult per action this jar (pmc), xp = ×(1 + xp per pet held), xpo = 1 XP to the other pets per action (no node has xp or xpo since v1.172: the user's rule that a pet stands alone), pb = ×1.25, ×1.6 while that pet kind is held (the possums), lq = ×lq per lorikeet copy, sg = Sticky fruit never over the line, chg = every tool +1 charge per action, coin = coins per action, wall/sniff/apple and the rest = rule bends read by id or flag in the engine. Action = a meal (caterpillar, mole, hedgehog), a pollination (bee), a hop (ladybird) */
const PTR={
 sling:{n:'Slingshot',br:[ /* v1.150 (the user's idea: the Slingshot levels like a pet; High Shot and the heavy downward shot are theirs), 5 a branch since v1.151. Not a pet: PLK has no sling, RG.tk finds its tree, XP and level through RG.sxp and SLX */
 {id:'b',n:'Bank',lk:'bank',nd:[{n:'Rubber Band',d:'A bank shot gets ×2 Mult instead of ×1.5.',ic:'trick'},{n:'Wide Rails',d:'After a wall bounce, a thrown fruit can touch 1 other fruit and still bank.',ic:'ricochet'},{n:'Cushion',d:'A thrown fruit keeps 95% of its speed off a wall, instead of 75%.',ic:'wsock'},{n:'Sweet Spot',d:'A bank shot gives the Slingshot 1 charge back.',ic:'pinball'},{n:'Carom',d:'The fruit a bank shot makes flies on the way the thrown fruit was going, and can bank again.',ic:'sling'}]},
 {id:'k',n:'Sky',lk:'sky',nd:[{n:'High Shot',d:'Pull straight down as far as it goes and the fruit flies off the top. A target marks where it will land 1 second later. A merge as it lands gets ×2 Mult and counts as 2 wall bounces.',ic:'lob'},{n:'Homing',d:'A High Shot lands on the nearest fruit of its size within a quarter of the jar.',ic:'curve'},{n:'Hang Time',d:'A High Shot stays up 2 seconds and its target follows your finger.',ic:'moon'},{n:'Meteor',d:'A High Shot merge as it lands scores twice.',ic:'cpult'},{n:'Shooting Star',d:'If a High Shot merges as it lands and the new fruit touches one of its size, it takes that in too and goes up 2 sizes.',ic:'htrick'}]},
 {id:'g',n:'Ground',lk:'ground',nd:[{n:'Spike',d:'Pull straight up as far as it goes and the fruit fires straight down. It weighs 3 times as much until it slows down.',ic:'lead'},{n:'Aftershock',d:'A Spike that hits the pile throws the fruit around it up.',ic:'shake'},{n:'Bulldozer',d:'A Spike goes straight through fruit 2 or more sizes smaller.',ic:'heavy'},{n:'Pile Driver',d:'Merges in the 2 seconds after a Spike hits get ×1.5 Mult.',ic:'ball'},{n:'Fault Line',d:'A Spike that hits the pile snaps up to 3 pairs of matching fruit near it together. A Bomb Spike goes off on impact.',ic:'rumble'}]}]},
 stopw:{n:'Stopwatch',br:[ /* v1.151 (the user's ask: a levelling tool for quick merging). Lap = the 6 s the tool runs */
 {id:'t',n:'Tempo',lk:'tempo',nd:[{n:'Quick Release',d:'In a Lap the wait between drops is halved.',ic:'quick'},{n:'Long Lap',d:'A Lap lasts 9 seconds or 12 drops.',ic:'metro'},{n:'Overtime',d:'Every combo merge in a Lap adds 0.5 seconds to it.',ic:'slow'},{n:'Slow Motion',d:'In a Lap, fruit move at 75% speed. The combo clock does not slow down.',ic:'moon'},{n:'Second Wind',d:'A Lap with a combo of 5 or more fills the Stopwatch when it ends.',ic:'battery'}]},
 {id:'c',n:'Chain',lk:'chain',nd:[{n:'Tight Chain',d:'Combos stay alive 1.5 seconds between merges, in a Lap or not.',ic:'chain'},{n:'Pace',d:'In a Lap, every combo merge gives +0.25 Mult until the Lap ends.',ic:'droll'},{n:'Relay',d:'Once a combo, a merge up to 2 seconds after it ends carries it on.',ic:'dom'},{n:'Photo Finish',d:'When a Lap ends, your next merge gets ×0.5 Mult for every merge made in that Lap (up to ×5).',ic:'fin'},{n:'Fever',d:'A combo of 6 in a Lap makes every merge ×2 Mult until the Lap ends.',ic:'cresc'}]},
 {id:'w',n:'Clockwork',lk:'clock',nd:[{n:'Wind-Up',d:'Every 3rd combo merge gives the Stopwatch 1 charge.',ic:'swap'},{n:'Lap Time',d:'When a Lap ends, it scores +20 points for every merge made in it.',ic:'gfin'},{n:'Rewind',d:'Once a jar, a drop in a Lap that has not merged 2 seconds later gives the drop back.',ic:'sample'},{n:'Starting Gun',d:'The first drop of every jar starts a free Lap.',ic:'rfire'},{n:'Perpetual',d:'A Lap with 8 or more merges starts the next Lap for free.',ic:'aval'}]}]},
 cat:{n:'Caterpillar',br:[
 {id:'g',n:'Glutton',lk:'glut',nd:[{n:'Big Eater',d:'Comes out 1 drop sooner.',ic:'appetite',soon:1},{n:'Stretchy',d:'Eats fruit one size bigger.',ic:'feast',reach:1},{n:'Favourite Food',d:'Pick a size: it goes for that size first, even one size past its reach.',ic:'treat'}]},
 {id:'d',n:'Gardener',lk:'gard',nd:[{n:'Compost',d:'Every 3rd meal in a jar makes your Next fruit Candy (+40 points when it merges).',ic:'compost'},{n:'Sower',d:'Every 3rd meal in a jar gives the seed of the size it ate +1 level.',ic:'sprout'},{n:'Harvest Feast',d:'Meals of a size you hold a seed for score ×2.',ic:'green'}]},
 {id:'b',n:'Butterfly',lk:'fly',nd:[{n:'Flutter',d:'Every 3rd meal in a jar, it carries the fruit up to your Next box instead of eating it. The meal still scores.',ic:'monarch'},{n:'Wingbeat',d:'+0.25 Mult for every meal it has eaten this jar.',ic:'chrys',am:.25},{n:'Monarch',d:'×1.25 Mult. It flies as a butterfly. Every 4th meal in a jar it spins a cocoon on the fruit instead of eating it. That fruit grows 2 sizes.',ic:'monarch',x:1.25}]}]},
 bee:{n:'Busy Bee',br:[
 {id:'s',n:'Swarm',lk:'swarm',nd:[{n:'Busy',d:'Comes 1 drop sooner.',ic:'hive',soon:1},{n:'Hive Mind',d:'Up to 2 more pollinated fruit at a time.',ic:'hcomb',cap:2},{n:'Double Visit',d:'Pollinates 2 fruit every visit.',ic:'bee'}]},
 {id:'n',n:'Honey',lk:'honey',nd:[{n:'Rich Pollen',d:'Pollen is stronger: ×3.5 instead of ×3.',ic:'honey',pol:.5},{n:'Pollen Burst',d:'A pollinated merge pollinates the nearest fruit too.',ic:'nectar'},{n:'Honey Rush',d:'+0.1 Mult for every fruit it pollinated this jar.',ic:'pcount',am:.1}]},
 {id:'q',n:'Queen',lk:'queen',nd:[{n:'Royal Jelly',d:'Every fruit it pollinates gives every tool +1 charge.',ic:'spark',chg:1},{n:'Royal Guard',d:'Pollinated fruit never count as over the line.',ic:'gplate',pg:1},{n:'Queen Bee',d:'×1.25 Mult. She wears a crown. The fruit a pollinated merge makes is pollinated too.',ic:'queen',x:1.25}]}]},
 mole:{n:'Mole',br:[
 {id:'d',n:'Digger',lk:'goggle',nd:[{n:'Quick Dig',d:'Comes 2 drops sooner.',ic:'mole',soon:2},{n:'Deep Reach',d:'Eats fruit one size bigger.',ic:'feast',reach:1},{n:'Tunnel',d:'Eats 2 fruit every visit.',ic:'zoo'}]},
 {id:'t',n:'Prospector',lk:'miner',nd:[{n:'Nugget',d:'Every 2nd meal pays 1 coin.',ic:'truffle',coin:.5},{n:'Gold Vein',d:'Every 3rd meal in a jar turns the nearest fruit gold.',ic:'pdirt'},{n:'Strike Gold',d:'Every 2nd meal leaves a gold fruit one size smaller behind.',ic:'gdig'}]},
 {id:'e',n:'Tremor',lk:'rumble',nd:[{n:'Undermine',d:'Every meal gives every tool +1 charge.',ic:'rumble',chg:1},{n:'Aftershock',d:'+0.2 Mult for every meal it has eaten this jar.',ic:'lslide',am:.2},{n:'Mole King',d:'×1.25 Mult. Once a jar, when the jar would end, he digs the highest fruit into his tunnel instead. You get points for it and the jar goes on.',ic:'king',x:1.25}]}]},
 hog:{n:'Hedgehog',br:[
 {id:'g',n:'Guard',lk:'helm',nd:[{n:'Alert',d:'Comes 1 drop sooner.',ic:'hog',soon:1},{n:'Big Bite',d:'Eats fruit one size bigger.',ic:'feast',reach:1},{n:'Hedge Wall',d:'The pile can sit over the line 1 second longer.',ic:'net',wall:1}]},
 {id:'s',n:'Spiky',lk:'spike',nd:[{n:'Roll Out',d:'+0.3 Mult for every meal it has eaten this jar.',ic:'whirl',am:.3},{n:'Spiky Ball',d:'Its meal also pops the smallest fruit touching it, for points.',ic:'bomb'},{n:'Pincushion',d:'×1.25 Mult. After its meal it curls up and rolls down the pile. It pops every fruit of size 2 or smaller it touches, for points.',ic:'shrap',x:1.25}]},
 {id:'f',n:'Forager',lk:'apple',nd:[{n:'Sniffer',d:'When the pile reaches the gold line it comes at once, with no wait.',ic:'fore',sniff:1},{n:'Apple Carrier',d:'Goes for Apples (6) first, and Apples it eats score ×2.',ic:'fr5',apple:1},{n:'Truffle Hunter',d:'Every meal pays 1 coin. An Apple pays 3.',ic:'truffle',coin:1}]}]},
 mag:{n:'Magpie',br:[
 {id:'h',n:'Hoarder',lk:'crown',nd:[{n:'Eager',d:'Comes 1 drop sooner.',ic:'magpie',soon:1},{n:'Bigger Prize',d:'Gilds fruit one size bigger.',ic:'gold',reach:1},{n:'Crown Jewels',d:'Gilds 2 fruit every visit.',ic:'king'}]},
 {id:'t',n:'Thief',lk:'mask',nd:[{n:'Pickpocket',d:'Every 2nd visit pays 1 coin.',ic:'coin',coin:.5},{n:'Shiny Stash',d:'+0.3 Mult for every fruit it gilded this jar.',ic:'hall',am:.3},{n:'Master Thief',d:'×1.25 Mult. It wears a robber\'s mask. Every 3rd visit it also steals your Next fruit and brings back a gold one, 1 size bigger.',ic:'thief',x:1.25}]},
 {id:'f',n:'Mob',lk:'flock',nd:[{n:'Pinch',d:'Every visit it also takes the smallest fruit in the jar, for points.',ic:'magpie'},{n:'Lucky Charm',d:'Every visit gives every tool +1 charge.',ic:'spark',chg:1},{n:'One for Joy',d:'Gold merges get ×2 Mult, ×3 when both fruit are gold. A second magpie flies with it.',ic:'gold'}]}]},
 bat:{n:'Ghost Bat',br:[
 {id:'h',n:'Haunt',lk:'haunt',nd:[{n:'Night Flight',d:'Comes 1 drop sooner.',ic:'gbat',soon:1},{n:'Colony',d:'Haunts 2 fruit every visit.',ic:'twin'},{n:'Poltergeist',d:'Ghost and Glow merges get ×2.25 Mult.',ic:'haunt'}]},
 {id:'m',n:'Moon',lk:'moon',nd:[{n:'Moonbeam',d:'+0.3 Mult for every visit this jar.',ic:'moon',am:.3},{n:'Silver Coin',d:'Every 2nd visit pays 1 coin.',ic:'coin',coin:.5},{n:'Full Moon',d:'×1.25 Mult. The moon grows with every visit. Every 4th visit it is full: every fruit you drop until its next visit is a Ghost.',ic:'wisp',x:1.25}]},
 {id:'n',n:'Night',lk:'wisp',nd:[{n:'Echolocation',d:'Ghost fruit drift towards the nearest fruit of their size as they fall.',ic:'gbat'},{n:'Echo',d:'Every visit gives every tool +1 charge.',ic:'spark',chg:1},{n:'Afterlife',d:'×1.25 Mult. The fruit a Ghost merge makes is a Ghost too. It sinks through the pile to its twin or the floor.',ic:'wisp',x:1.25}]}]},
 fox:{n:'Flying Fox',br:[
 {id:'s',n:'Sticky',lk:'sticky',nd:[{n:'Hungry',d:'Comes 1 drop sooner.',ic:'ffox',soon:1},{n:'Fruit Bat',d:'Licks 2 fruit every visit.',ic:'twin'},{n:'Gum Drop',d:'Sticky merges get ×3 Mult.',ic:'sticky'}]},
 {id:'j',n:'Juicy',lk:'honey',nd:[{n:'Sweet Lips',d:'Sticky merges score +30 points.',ic:'honey'},{n:'Fig Thief',d:'Every 2nd visit pays 1 coin.',ic:'coin',coin:.5},{n:'Big Wings',d:'×1.25 Mult. Every visit it beats its wings: every fruit the size of a Sticky fruit drifts towards it.',ic:'smaple',x:1.25}]},
 {id:'c',n:'Camp',lk:'leaf',nd:[{n:'Messy Eater',d:'A Sticky merge makes up to 2 fruit touching it Sticky.',ic:'sticky'},{n:'Night Market',d:'Every visit gives every tool +1 charge.',ic:'spark',chg:1},{n:'Camp',d:'Sticky fruit never count as over the line. Every Sticky merge gives +0.5 Mult for the rest of the jar.',ic:'leaf',sg:1}]}]},
 bpos:{n:'Brushtail Possum',br:[
 {id:'r',n:'Raider',lk:'feast',nd:[{n:'Bin Night',d:'Comes 1 drop sooner.',ic:'bpos',soon:1},{n:'Big Haul',d:'Carries fruit one size smaller too.',ic:'feast',reach:1},{n:'Midnight Feast',d:'Its merge pays 1 coin.',ic:'coin',coin:1}]},
 {id:'n',n:'Night Shift',lk:'moon',nd:[{n:'Night Owl',d:'+0.3 Mult for every carry this jar.',ic:'moon',am:.3},{n:'Rooftop',d:'Every carry gives every tool +1 charge.',ic:'spark',chg:1},{n:'Top Dog',d:'×1.25 Mult. It wears a little crown. After every carry it throws the smallest fruit out of the jar, for points.',ic:'king',x:1.25}]},
 {id:'t',n:'Tame',lk:'treats',nd:[{n:'Strong Arms',d:'Its carry merges get ×2 Mult instead of ×1.5.',ic:'heavy'},{n:'Second Trip',d:'Carries 2 pairs every visit.',ic:'twin'},{n:'Pair Bond',d:'×1.25 Mult. ×1.6 instead while you hold a Ringtail Possum.',ic:'pack',pb:'rpos'}]}]},
 rpos:{n:'Ringtail Possum',br:[
 {id:'g',n:'Grip',lk:'lob',nd:[{n:'Nimble',d:'Comes 1 drop sooner.',ic:'rpos',soon:1},{n:'Tail Grip',d:'Carries 2 pairs every visit.',ic:'twin'},{n:'Long Reach',d:'Carries fruit one size bigger too.',ic:'lob',reach:1}]},
 {id:'d',n:'Drey',lk:'leaf',nd:[{n:'Drey',d:'+0.3 Mult for every carry this jar.',ic:'leaf',am:.3},{n:'Leaf Coin',d:'Every 2nd carry pays 1 coin.',ic:'coin',coin:.5},{n:'Ringleader',d:'×1.25 Mult. Every 3rd carry it also takes your Next fruit to its twin in the jar, if there is one. They merge.',ic:'whirl',x:1.25}]},
 {id:'f',n:'Family',lk:'twin',nd:[{n:'Joeys',d:'If its merge makes a fruit with a twin it can carry, it carries that one too. Up to 3 carries in a row.',ic:'twin'},{n:'Branch Hop',d:'Every carry gives every tool +1 charge.',ic:'spark',chg:1},{n:'Family Tree',d:'×1.25 Mult. ×1.6 instead while you hold a Brushtail Possum.',ic:'pack',pb:'bpos'}]}]},
 ckt:{n:'Cockatoo',br:[
 {id:'c',n:'Cheeky',lk:'bite',nd:[{n:'Peckish',d:'Comes 1 drop sooner.',ic:'ckt',soon:1},{n:'Cheeky',d:'Bites 2 fruit every visit.',ic:'twin'},{n:'Big Beak',d:'Bites fruit up to size 8.',ic:'bite',reach:2}]},
 {id:'s',n:'Screech',lk:'crowd',nd:[{n:'Screech',d:'+0.3 Mult for every bite this jar.',ic:'crowd',am:.3},{n:'Sunflower Seeds',d:'Every 2nd bite pays 1 coin.',ic:'coin',coin:.5},{n:'Headbanger',d:'×1.25 Mult. After every bite it dances, and the fruit it bit hops towards its nearest twin.',ic:'drum',x:1.25}]},
 {id:'r',n:'Crest',lk:'king',nd:[{n:'Lookout',d:'When the pile nears the line, it bites the highest fruit instead.',ic:'king'},{n:'Vandal',d:'Every 2nd bite goes to the biggest rock instead. It chews it down 1 size, and the bite scores ×2. It stays a rock.',ic:'shatter'},{n:'Sulphur Crest',d:'×1.25 Mult. A fruit it bites gets ×2 Mult when it next merges.',ic:'king',x:1.25}]}]},
 lori:{n:'Rainbow Lorikeet',br:[
 {id:'n',n:'Nectar Rush',lk:'nectar',nd:[{n:'Nectar Rush',d:'Comes every 5 drops.',ic:'nectar',soon:2},{n:'Sweet Beak',d:'Wild fruit they make score +25 points.',ic:'honey'},{n:'Blossom Run',d:'Every visit gives every tool +1 charge.',ic:'spark',chg:1}]},
 {id:'r',n:'Rainbow',lk:'joker',nd:[{n:'Bright Feathers',d:'+0.2 Mult for every visit this jar.',ic:'wcard',am:.2},{n:'Rainbow',d:'Wild fruit they make score full points.',ic:'joker'},{n:'Technicolour',d:'×1.1 Mult for every lorikeet you hold. Every visit, the fruit each lorikeet sits on turns into a Wildcard. It works up to size 5 with 1 lorikeet, and 1 size bigger for each more. With 5 it works on any size.',ic:'lori',lq:1.1} /* v1.178 (the user, 16 Dec: a stack of 5 is hard to get, so it should be stronger): ×1.1 a lorikeet, not ×1.25 */]},
 {id:'q',n:'Squabble',lk:'twin',nd:[{n:'Squabble',d:'When two lorikeets fight on one fruit, its merge gets ×2 Mult. Each lorikeet you hold past 2 adds ×1 more.',ic:'twin'},{n:'Pecking Order',d:'2 hops in 3 land on a fruit another lorikeet sits on, so they squabble more.',ic:'twin'},{n:'Screeching Flock',d:'×1.15 Mult for every lorikeet you hold.',ic:'crowd',lq:1.15}]}]},
 falc:{n:'Peregrine Falcon',br:[
 {id:'s',n:'Stoop',lk:'drop',nd:[{n:'Stoop',d:'Gets a dive every 4 drops.',ic:'falc',soon:1},{n:'Tailwind',d:'Holds up to 5 dives.',ic:'wind'},{n:'Free Fall',d:'Every dive gives every tool +1 charge.',ic:'spark',chg:1}]},
 {id:'t',n:'Talons',lk:'sharp',nd:[{n:'Sharp Eye',d:'+0.3 Mult for every dive this jar.',ic:'sharp',am:.3},{n:'Talons',d:'A dive merge makes a fruit two sizes up.',ic:'twin'},{n:'Prey',d:'Every 2nd dive pays 1 coin.',ic:'coin',coin:.5}]},
 {id:'a',n:'Apex',lk:'crit',nd:[{n:'Apex',d:'On boss jars the dive merge gets ×4 Mult.',ic:'crit'},{n:'Keen Eye',d:'A dive also reaches a twin up to one fruit\'s width to the side.',ic:'sharp'},{n:'Fastest Bird',d:'×1.25 Mult. After a dive merge, the falcon carries the new fruit on to its twin, if the jar has one.',ic:'sky',x:1.25}]}]},
 curr:{n:'Currawong',br:[
 {id:'d',n:'Duet',lk:'echo',nd:[{n:'Duet',d:'Comes 1 drop sooner.',ic:'curr',soon:1},{n:'Call and Answer',d:'Every call gives every tool +1 charge.',ic:'spark',chg:1},{n:'Chorus',d:'Every call repeats your last 2 merges.',ic:'curr'}]},
 {id:'c',n:'Copycat',lk:'mirror',nd:[{n:'Copycat',d:'Repeats your best merge this jar instead.',ic:'mirror'},{n:'Shiny Thief',d:'Every 2nd call pays 1 coin.',ic:'coin',coin:.5},{n:'Mimicry',d:'After every call, your next merge scores twice.',ic:'mirror'}]},
 {id:'k',n:'Dusk',lk:'moon',nd:[{n:'Rolling Call',d:'+0.3 Mult for every call this jar.',ic:'moon',am:.3},{n:'Dusk',d:'The repeat scores ×1.5.',ic:'hmoon'},{n:'Pied Piper',d:'×1.25 Mult. When it calls, every fruit the size of your last merge moves towards the nearest one of its size.',ic:'curr',x:1.25}]}]},
 whip:{n:'Whipbird',br:[
 {id:'c',n:'Crack',lk:'bump',nd:[{n:'Whip',d:'Comes 1 drop sooner.',ic:'whip',soon:1},{n:'Crack',d:'Fruit hop higher.',ic:'bump'},{n:'Long Lash',d:'The ×2 lasts 3 seconds.',ic:'clock'}]},
 {id:'a',n:'Answer',lk:'echo',nd:[{n:'Answer',d:'A second crack follows 1 second later.',ic:'echo'},{n:'Duet',d:'+0.3 Mult for every crack this jar.',ic:'crowd',am:.3},{n:'Echo Gully',d:'Every crack gives every tool +1 charge.',ic:'spark',chg:1}]},
 {id:'u',n:'Undergrowth',lk:'leaf',nd:[{n:'Undergrowth',d:'The hop never lifts a fruit over the line.',ic:'leaf'},{n:'Fern Coin',d:'Every 2nd crack pays 1 coin.',ic:'coin',coin:.5},{n:'Rainforest',d:'×1.25 Mult. Every merge during the ×2 adds 0.5 seconds to it, up to 3 seconds a crack.',ic:'leaf',x:1.25}]}]},
 bmin:{n:'Bell Miner',br:[
 {id:'c',n:'Colony',lk:'pack',nd:[{n:'Colony',d:'Picks 2 favourite sizes.',ic:'twin'},{n:'Bellbird',d:'A merge making the size just below a favourite rings too, for half.',ic:'bmin'},{n:'Big Colony',d:'Every ring also gives +0.01 Mult for the rest of the run.',ic:'pack'}]},
 {id:'h',n:'Chime',lk:'bmin',nd:[{n:'Ring',d:'Each ring gives +0.6 Mult instead.',ic:'bmin'},{n:'Chime',d:'Every 5th ring pays 1 coin.',ic:'coin',coin:.2},{n:'Bell Tower',d:'×1.25 Mult. Every 5th ring in a jar the bell tolls: every fruit of a favourite size grows 1 size.',ic:'bmin',x:1.25}]},
 {id:'p',n:'Peal',lk:'metro',nd:[{n:'Peal',d:'The 3rd ring in a row gets ×2 Mult.',ic:'metro'},{n:'Echo Bell',d:'Every ring gives every tool +1 charge.',ic:'spark',chg:1},{n:'Full Peal',d:'The 3rd ring in a row gets ×3 Mult instead.',ic:'metro'}]}]},
 qok:{n:'Quokka',br:[
 {id:'s',n:'Selfie',lk:'qok',nd:[{n:'Smile',d:'+0.1 Mult for every merge in its patch this jar.',ic:'crowd',am:.1},{n:'Selfie',d:'Merges in its patch get ×2 Mult instead.',ic:'qok'},{n:'Island Life',d:'×1.25 Mult. It wears sunglasses. Every 5th merge in its patch it takes a selfie. Your Next fruit becomes a copy of the fruit that merge made.',ic:'spark',x:1.25}]},
 {id:'w',n:'Wander',lk:'lob',nd:[{n:'Wander',d:'Walks to the third with the biggest pile.',ic:'lob'},{n:'Wide Patch',d:'Its patch is half the jar wide.',ic:'reach'},{n:'Lucky Find',d:'Every 5th merge in its patch pays 1 coin.',ic:'coin',coin:.2}]},
 {id:'h',n:'Happy',lk:'treats',nd:[{n:'Happy',d:'Merges in a row in its patch score +20 points more each time.',ic:'treats'},{n:'Follow Me',d:'After 3 merges in a row in its patch, it stays put until a merge lands outside it.',ic:'lob'},{n:'Best Mates',d:'×1.25 Mult. Every 5th merge in a row in its patch scores twice.',ic:'treats',x:1.25}]}]},
 lady:{n:'Ladybird',br:[
 {id:'l',n:'Lucky',lk:'clover',nd:[{n:'Hop Hop',d:'+0.1 Mult for every hop this jar.',ic:'lady',am:.1},{n:'Spot of Gold',d:'Every 2nd hop pays 1 coin.',ic:'coin',coin:.5},{n:'Seven Spot',d:'×1.25 Mult. She carries a four-leaf clover. Every 7th hop, the fruit she lands on turns gold.',ic:'fourleaf',x:1.25}]},
 {id:'f',n:'Flyer',lk:'wings',nd:[{n:'Long Hop',d:'When her fruit merges she hops to the biggest fruit in the jar.',ic:'lob'},{n:'Sister',d:'A second ladybird rides another fruit.',ic:'twin'},{n:'Guardian Wings',d:'A fruit with a ladybird never counts as over the line.',ic:'net',lg:1}]},
 {id:'g',n:'Garden',lk:'flower',nd:[{n:'Bloom',d:'Every hop gives every tool +1 charge.',ic:'bloom',chg:1},{n:'Aphid Patrol',d:'She goes to mouldy, frozen, Tarred, Parched and cursed fruit first and cleans them.',ic:'scrub'},{n:'Pollinator',d:'Every 3rd hop, the fruit she lands on is pollinated (×3 when it merges).',ic:'bee',lp:1}]}]}};
/* v1.131 fusion forms (the user's ask: keep both sessions' rule bends and let the player choose): a crate offers these fusions twice, one pick per form; the item keeps fv ('a' or 'b'); RG.ro's fv(id) tells the engine. Form A is this session's bend, B the other session's (Treasure Hunter the other way round) */
const TSHW=3; /* v1.245 (the user): with Toolshed, another copy of a tool you hold weighs 3 against 1 for any other tool, in shops and crates */
const ROMN=['','I','II','III','IV','V','VI','VII','VIII','IX','X'],lvc=id=>{const d=CH[id];if(!d)return null;let r=id,p=1;while(CH[r]&&CH[r].lvp){r=CH[r].lvp;p++;}const ids=Object.keys(CH).filter(k=>{let x=k;while(CH[x]&&CH[x].lvp)x=CH[x].lvp;return x===r;});return ids.length>1?[p,ids.length]:null;}; /* v1.170.4 (the user): items that level up in their slot (Hybrid Vigour, Toolshed) are stackables: [its step, steps]; stackables show Roman numerals on their icon */
const FUV={keep:{a:'Frame',b:'Chain',ad:'Form Frame: the first fruit you drop each jar is framed. It never counts as over the line, and the fruit it merges into stays framed. Every merge with a framed fruit gives Keepsake +0.12 Mult.',bd:'Form Chain: fruit remember how they were built. A merge scores +10 points for each merge in the longest line of merges that made its fruit.'},
 feast:{a:'Leftovers',b:'Seconds',ad:'Form Leftovers: when a pet eats a fruit, the smallest fruit that was touching it grows one size.',bd:'Form Seconds: after your pets have eaten 3 in a jar, every meal gives 1 drop back, up to 3 a jar.'},
 green:{a:'Prize Bloom',b:'Cold Frame',ad:'Form Prize Bloom: works in every boss jar, mini bosses too. The first time you make the size with your highest seed level, that seed gets +1 level.',bd:'Form Cold Frame: counts merges that make a size you hold a seed for. Every 12th one in a jar gives that seed +1 level.'},
 hunter:{a:'Jackpot',b:'Hoard',ad:'Form Jackpot: two gold fruit that merge skip a size: they make a gold fruit two sizes up.',bd:'Form Hoard: two gold fruit that merge make a gold fruit and pay 5 coins.'},
 ghand:{a:'Midas Touch',b:'Gold Rush',ad:'Form Midas Touch: the first fruit the gold fruit touches turns gold too.',bd:'Form Gold Rush: the gold passes on: the fruit its next 2 merges make are gold too.'}},
 fvD=(id,v)=>{const d=(CH[id]||TL[id]).d,f=FUV[id];return kwH(id==='mulch'?d+' '+mulEx():f?d+(v?' '+f[v+'d']:'<br>'+f.ad+'<br>'+f.bd):d)+cuD(CH[id]);},cuD=d=>d&&d.cd?` <span class="cud">Curse: ${d.cd}</span>`:''; /* v1.155 the curse line of a Cursed charm, in red */
 const KWL=[['Ghosts?','#b3a8ff'],['Balloons?','#ff5f73'],['Glass','#9ec8ff'],['Overripe','#e16eb4'],['Chameleons?','#3fd07a'],['Thorny','#a8dc3c'],['Seedpods?','#a89a50'],['Double Yolks?','#ff8f00'],['Sticky','#c98a2b'],['Magnets?','#d98cff'],['Boom fruit','#ff6428'],['Wildcards?','#ff6ad8'],['Treats?','#f7b98a'],['Charged','#66ffe0'],['Candied','#ffaee0'],['Brittle','#c8b090'],['Glows?','#fff09a'],['Heavy','#9b91af'],['bouncy','#ff7aa0'],['mouldy','#78a850'],['freezes|frozen','#b8f0ff'],['pollinated','#e4f26a'],['gold','#e0a800'],['rocks?','#c9c3d4'],['Hold box','#c88755'],['combos?','#ff9a7a'],['points','#4cc9f0'],['Mult','#ff5596'],['coins?','#ffd43b'],['charge','#35c2b4'],['destroyed','#ff5f4b'],['Frostbite','#5cf5fe'],['Parched','#d18992'],['Tarred','#80a49b'],['Wrapped','#ade3c8'],['Slippery','#14fe80'],['Evil Cherr(?:y|ies)','#fe41fe','Evil Cherry'],['Clouds?','#14a4fe'],['Black fruit','#a4a414'],['Sugar Glass','#b6c889'],['stun(?:s|ned)?','#fefe14','Stunned'],['the line','#6ead80','The line'],['Next box','#9bfe1d'],['famil(?:y|ies)|Stone fruit|Berries|Citrus|Pome|Tropical|Melons','#14bf1d','Fruit families'],['sizes? \\d+(?: to \\d+)?','#bffeb6','Sizes']],KWM=[...Object.values(CH),...Object.values(TL),...Object.values(UPG)].map(d=>d.n).filter(n=>/ /.test(n)&&new RegExp('\\b(?:'+KWL.map(k=>k[0]).join('|')+')\\b','i').test(n)),/* items named after a keyword (Citrus Blast): the name stays plain */KWR=new RegExp('<u class="kw".*?</u>|<[^>]*>|\\b(?:'+KWM.join('|')+')\\b|\\b(?:'+KWL.map(k=>k[0]).join('|')+')\\b','gi'),kwC=w=>{for(const[r,c]of KWL)if(new RegExp('^(?:'+r+')$','i').test(w))return c;return '';},kwP=t=>String(t).replace(/Does everything (.+?) do\b/,(m,q)=>'Does everything '+q.split(/(, | and )/).map(p=>{const k=Object.keys(CH).find(k=>CH[k].n===p);return k?`<u class="kw" data-ch="${k}" style="--k:#ffd43b">${p}</u>`:p;}).join('')+' do'), /* v1.267: the parts a Fusion II names open their own card (kwOpen, glue.js) */kwH=t=>kwP(t).replace(KWR,w=>w[0]==='<'||KWM.some(n=>n.toLowerCase()===w.toLowerCase())?w:`<u class="kw" style="--k:${kwC(w)}">${w}</u>`);const KWD=["It sinks through every fruit that is not its size until it meets one (or the floor), then turns solid.", "Once it lands, it floats up to just under the line and waits there for 5 drops. It never counts as over the line. Then it pops and falls.", "Drop a bigger fruit onto it and it shatters into two fruit one size smaller. A Cherry just breaks.", "If it has not merged 4 drops after landing, it grows one size by itself.", "It stays a Chameleon until it merges. Green while the pile is under half the jar, yellow above half, red above three quarters. Its merge scores as if it made the biggest fruit in the jar, with ×1.5 Mult when green, ×2 when yellow and ×3 when red. The fruit it merges into is a Chameleon too.", "When it first lands on fruit, it pops the smallest fruit it touches. That fruit counts as destroyed.", "When it merges, a Cherry (1) drops out beside the new fruit.", "When it merges, the new fruit pulls in the nearest fruit of its size and merges again.", "It sticks where it lands and does not move. It can still merge.", "It pulls in fruit of its own size.", "It lights up when it lands and goes off 1.3 seconds later, destroying the fruit around it. It never merges, and it doesn't use up a drop.", "It merges with a fruit of any size and makes one size up from the bigger of the two. Wildcard merges score half.", "Your pets eat Treats first. Each Treat eaten gives that pet 1 XP towards its next level.", "When it merges, every tool gets +1 charge.", "When it merges, the merge scores +40 points.", "If it has not merged 6 seconds after landing, it crumbles away. That counts as destroyed.", "A merge with a glowing fruit always counts as part of a combo, however long it has been.", "8 times the weight of a normal fruit. It sinks and pushes other fruit aside.", "It springs off walls and fruit until it has bounced 4 times.", "A mouldy fruit cannot merge.", "A frozen fruit stays where it is and cannot merge until it thaws.", "A pollinated fruit scores ×3 when it merges. Your pets leave it alone.", "A gold fruit scores ×2 when it merges.", "A rock never merges. It takes up room in the jar.", "A box under Next. Tap it to put your Next fruit in. Tap it again to swap Next with the fruit in the box. It empties at the end of each jar.", "Merges less than 1 second apart. Each new merge keeps the combo going.", "What a merge scores before Mult. Each merge scores its points × Mult.", "Multiplies the points of every merge.", "Money for the shop. You earn them by clearing jars.", "Tools gain 1 charge for every merge. A tool with full charge can be used.", "Taken out of the jar without merging.", "A fruit with Frostbite shatters if something it can't merge with hits it hard.", "A Parched fruit weighs half as much and can't merge for 3 drops.", "A Tarred fruit can't merge for 3 drops.", "A Wrapped fruit is stuck to a strand of silk. It can't merge until the strand snaps.", "It slides around with almost no grip.", "A rock the size of a Cherry. It never merges.", "It never merges. It grows until a merge's new fruit touches it. Then it bursts, and that merge scores nothing.", "The Grandmaster's fruit. Merge your own fruit into it to take it back. That merge scores nothing.", "It shatters into two fruit 2 sizes smaller if it lands on a bigger fruit, or if a bigger fruit lands on it.", "A stunned boss or toad does nothing for that many drops.", "The line near the top of the jar. If the pile stays above it for a few seconds, the run ends.", "It shows the fruit you get after the one you are holding.", "Stone fruit: Cherry, Peach. Berries: Strawberry, Grape. Citrus: Lemon, Orange. Pome: Apple, Pear. Tropical: Pineapple. Melons: Rockmelon, Watermelon.", "There are 11 sizes. Two fruit of the same size merge into the next size up."],kwI=w=>KWL.findIndex(([r])=>new RegExp('^(?:'+r+')$','i').test(w)),kwN=i=>{if(KWL[i][2])return KWL[i][2];const r=KWL[i][0].split('|').pop().replace(/s\?$/,'');return r[0].toUpperCase()+r.slice(1);}; /* v1.180.3 (the user: tap a keyword for its meaning, like Balatro's tags): one plain line each, in KWL's order, from the rules as built */ /* v1.136.1 (the user: keywords in colours so the bend reads at a glance; not underlined): special forms and states in their Next-panel colours, points, Mult and coins in the header's */ /* v1.144.12 (the user: clashing highlight colours): no two keywords share a colour any more (points/Glass/Charged and gold/coins/Double Yolk/Glow did); every pair at least 16 apart in Lab (CIE76), points, Mult, coins and charge kept */
 /* 28 Dec (the user: hard to understand the boss's description): a rule or description for reading, one line a sentence, a short name before a colon in gold, every keyword tappable. kwH alone where a card has no room for lines. Never inside a button: there the tap belongs to the button */
 const dsc=t=>{const L=String(t).replace(/([.!?])\s+(?=[A-Z0-9+×]|<[bu][ >])/g,'$1\n').split('\n').map(l=>{const m=l.match(/^([^\s:<(]+(?: [^\s:<(]+){0,2}): (.+)$/);return m?`<b>${m[1]}:</b> ${kwH(m[2])}`:kwH(l);});return L.length>1?L.map(l=>`<span class="dl${l.startsWith('<b>')?' dn':''}">${l}</span>`).join(''):L[0];};
 const MLX=[['hothouse','Hothouse','1 in 12','1 in 8'],['mill','Cider Mill','1 in 12','1 in 8'],['valen','Valencia Grove','1 in 10','1 in 7'],['scrump','Scrumping','1 in 14','1 in 9'],['espal','Pear Espalier','1 in 15','1 in 10'],['brom','Bromeliad Bed','1 in 18','1 in 12'],['gourd','Gourd Vine','every 15th','every 10th'],['tbrz','Tropical Breeze','every 20th','every 13th'],['gapple','Golden Apple Tree','every 12th','every 8th'],['srain','Seed Rain','every 6th','every 4th'],['vol','Volunteer Seedlings','every 8th','every 5th'],['corch','Cherry Orchard','twice as often','2.5 times as often'],['citrus','Citrus Grove','twice as often','2.5 times as often'],['berry','Berry Patch','twice as often','2.5 times as often'],['runner','Strawberry Runners','twice as often','2.5 times as often'],['vineyd','Vineyard','twice as often','2.5 times as often'],['lterr','Lemon Terrace','twice as often','2.5 times as often'],['oblos','Orange Blossom','3 in 20','4 in 20'],['dew','Morning Dew','first 6 fruit','first 9 fruit'],['mono','Monoculture','about twice as often','about 2.5 times as often']],mulEx=()=>{const R=typeof RUN!=='undefined'&&RUN,o=R&&MLX.find(m=>R.or.some(c=>c.id===m[0]));const m=o||MLX[0];return `${o?'Your':'For example,'} ${m[1]}: ${m[2]} becomes ${m[3]}.`;}; /* v1.135 Rich Mulch's card names a held item, else Hothouse */
const PK={cat:['pet','frenzy'],bee:['bee','bfly','nectar'],mole:['mole','zoo'],hog:['hog'],lady:['lady'],mag:['magpie','hunter'],bat:['gbat','belfry'],fox:['ffox'],bpos:['bpos'],rpos:['rpos'],ckt:['ckt','bseed'],lori:['lori','circus'],falc:['falc','bprey'],curr:['curr','mockb'],whip:['whip'],bmin:['bmin','cring'],qok:['qok','rottn']},PLX=[0,3,8,16,28],SLX=[0,4,10,18,28,40,55,72,92,115,140],TLT={sling:1,stopw:1},PLK=Object.fromEntries(Object.entries(PK).flatMap(([k,a])=>a.map(id=>[id,k])));
const F2I=Object.keys(CH).filter(k=>CH[k].r===6&&CH[k].fu); /* v1.175 the Fusion IIs */
const FZA=(()=>{const z={},ad=(f,id)=>{for(const h of CH[id].fu||[]){if(!CH[h])continue;(z[h]=z[h]||[]).push(f);if(CH[h].kp)ad(f,h);}};for(const id in CH)if(CH[id].kp)ad(id,id);return z;})(),SCHN=['bmin','qok','lady']; /* v1.173: FZA[half] = the kp fusions holding it, at any depth (Sanctuary holds Bush Garden's halves too); SCHN = pets with no visit timer, which do nothing at school */
const SDF=['svault','green','bloom'],CRP={ch:6,tl:5,sd:4},CRN={ch:'Charm Crate',tl:'Tool Crate',sd:'Seed Crate'},CRW={ch:'charms',tl:'tools',sd:'seeds'};
/* Contracts: an optional handicap on a normal jar (never a boss or mini boss jar), offered from depth 2. Sign it and the jar is harder, clear the jar and it pays.
   One is drawn for every such jar: R.ct = {id, on (signed), sd (the seed tier it pays, for a seed contract)}.
   r = a boss rule switched on at phase 1, dr = drops taken away, q = target multiplier, fz = seconds less the pile may sit over the line.
   pay = [kind, n]: coin, sd (levels of one seed), cr (a wooden crate, a gold one where the jar drops a wooden crate anyway) or or (v1.259: n coins and 1 more for each Orchard item you own, 8 at most: ctPay). A third number is coins on top of a crate (Big Game, v1.262).
   The new curses (v1.259) pay by what they cost a plain bot on 24 seeded jars: up to 6% 3 coins, up to 12% 4 coins or a seed level, more than that 5 coins or a crate. An Orchard curse costs 20 to 38% with a strong Orchard and nothing with a weak one, so it pays by the Orchard. */
const CT={
 short:{n:'Short Day',d:'You get 6 fewer drops.',dr:6,pay:['coin',5]},
 high:{n:'High Bar',d:'The target is 50% higher.',q:1.5,pay:['coin',5]},
 lock:{n:'Hands Off',d:'You can\'t use your tools.',r:'lock',pay:['coin',3]},
 fog:{n:'Blindfold',d:'The Next box is hidden.',r:'fog',pay:['coin',3]},
 mirror:{n:'Looking Glass',d:'Your aim is flipped left to right.',r:'mirror',pay:['coin',4]},
 clock:{n:'Rush Job',d:'Your fruit drops by itself after 3 seconds.',r:'clock',pay:['coin',4]},
 thin:{n:'Thin Ice',d:'The pile can sit over the line for 1 second less.',fz:1,pay:['coin',3]},
 lid:{n:'Low Ceiling',d:'The line is lower, by 14% of the jar.',r:'lid',m:4,pay:['sd',1]},
 sticky:{n:'Sticky Fingers',d:'Every 3rd fruit is Sticky. It stays where it lands, but it can still merge.',r:'sticky',pay:['sd',1]},
 prune:{n:'Big Game',d:'Merges of one fruit family score nothing.',r:'prune',pay:['cr',1,2]},
 stone:{n:'Rubble',d:'Every 5th drop is a rock. Rocks never merge.',r:'stone',pay:['cr',1]},
 /* drop curses as contracts (v1.37), cu = the curse */
 cblight:{n:'Blight',cu:'blight',pay:['coin',3]},
 covg:{n:'Overgrowth',cu:'overg',pay:['coin',3]},
 cworms:{n:'Worms',cu:'worms',pay:['coin',4]},
 cfrost:{n:'Frost',cu:'frost',pay:['coin',3]},
 cbramble:{n:'Bramble',cu:'bramble',pay:['sd',1]},
 /* the newer curses (v1.259), first the ones on your drops, then the ones on your Orchard */
 caphid:{n:'Aphids',cu:'aphid',pay:['coin',4]},
 cants:{n:'Ants',cu:'ants',pay:['coin',3]},
 cmites:{n:'Spider Mites',cu:'mites',pay:['coin',4]},
 cslugs:{n:'Slugs and Snails',cu:'slugs',pay:['sd',1]},
 cmealy:{n:'Mealybugs',cu:'mealy',pay:['coin',4]},
 cscale:{n:'Scale',cu:'scale',pay:['cr',1]},
 cminer:{n:'Citrus Leafminers',cu:'miner',pay:['coin',4]},
 cearw:{n:'Earwigs',cu:'earw',pay:['sd',1]},
 cqfly:{n:'Queensland Fruit Fly',cu:'qfly',pay:['coin',3]},
 ccodl:{n:'Codling Moth',cu:'codl',pay:['coin',3]},
 cgobsw:{n:'Goblin Swap',cu:'gobsw',pay:['coin',3]},
 ccuck:{n:'Cuckoo',cu:'cuck',pay:['coin',3]},
 cgall:{n:'Gall Wasp',cu:'gall',pay:['coin',3]},
 cmagp:{n:"Magpie's Debt",cu:'magp',pay:['coin',2]},
 clocu:{n:'Locusts',cu:'locu',pay:['coin',4]},
 ccrab:{n:'Hermit Crab',cu:'crab',pay:['sd',1]},
 cbats:{n:'Fruit Bat Colony',cu:'bats',pay:['coin',3]},
 crrot:{n:'Root Rot',cu:'rrot',pay:['or',2]},
 cwlog:{n:'Waterlogged',cu:'wlog',pay:['or',2]},
 cudry:{n:'Underwatered',cu:'udry',pay:['or',2]},
 cowat:{n:'Overwatered',cu:'owat',pay:['coin',5]},
 ccrot:{n:'Crown Rot',cu:'crot',pay:['or',2]},
 cminr:{n:'Mineral Imbalance',cu:'minr',pay:['coin',3]},
 ccross:{n:'Cross-Pollination',cu:'cross',pay:['coin',3]},
 ctoll:{n:'Goblin Toll',cu:'toll',pay:['cr',1]},
 cbook:{n:'Goblin Bookie',cu:'book',pay:['coin',3]},
 cprun:{n:'Pruning Goblin',cu:'prun',pay:['or',2]}
};
const SPO='mtap smaple vine gtree treat sbush mtree term glade haunt ggraft monst lateh cplum bhedge bvine podt mutag tstem wisp dfield sglass ftrap krose holly sunf squash hglass pufv hhen lthick cwill sbirch pogo jackbox power aurora wreck lava pinata bubble dolls disco puffer wine hollow souffle flytrap starter confetti eggs crumble nye mash stunt slevel tmix rcandy ophouse nleaf obask ehunt hchest grena ofence cboard sporch'.split(' '); /* Orchard items whose special fruit Cross-Pollination changes */
/* boss curses (v1.37): every boss jar (not mini bosses) draws one drop curse (k:'en', from the start) and one Orchard curse (k:'de', at phase 2) per depth, kept in R.sc[depth] = [en, de, the size Blight hits]. Drop curses also come as contracts (CT cu). Hardy stops the Orchard curses, Pesticide stops mould */
const CUR={
 blight:{n:'Blight',k:'en',d:f=>'Every 3rd '+fnm(+f||0)+' you get is a rock.'},
 overg:{n:'Overgrowth',k:'en',d:()=>'Every 5th drop is a Cherry (1). Your Orchard can\'t change that.'},
 worms:{n:'Worms',k:'en',d:()=>'Every 12th drop is mouldy. A mouldy fruit can\'t merge.'},
 frost:{n:'Frost',k:'en',d:()=>'Every 4th drop freezes where it lands for 3 seconds. A frozen fruit can\'t move or merge.'},
 bramble:{n:'Bramble',k:'en',d:()=>'The Next box and Forecast are hidden.'},
 uproot:{n:'Uproot',k:'de',d:()=>'Your Orchard items are switched off.'},
 pest:{n:'Pest',k:'de',d:()=>'Your leftmost Orchard item is switched off.'},
 sour:{n:'Sour Graft',k:'de',d:()=>'Your Orchard items work backwards. Tap one to see what it does now.'},
 /* v1.257 (the user's list of fruit pests, and a few more): rules that use the fruit variants. Creatures and marks in curses2.js, rules in engine.js (cuGen to cuMk) */
 aphid:{n:'Aphids',k:'en',d:()=>'Every 5th fruit is Sticky and one size smaller.'},
 ants:{n:'Ants',k:'en',d:()=>'Every 6 drops ants carry off one fruit of the smallest pair in your jar.'},
 mites:{n:'Spider Mites',k:'en',d:()=>'Every 4th fruit is Brittle. It crumbles if it has not merged 6 seconds after it lands.'},
 slugs:{n:'Slugs and Snails',k:'en',d:()=>'A slug crawls over your fruit. Every 3 drops it slimes the top of one. Nothing can merge on the slimy side until the fruit turns.'},
 mealy:{n:'Mealybugs',k:'en',d:()=>'Every 5th drop is covered in wool for 3 drops. It can\'t merge. It sticks to what it lands on. Fruit that land on it stick and turn woolly too, until its wool is gone.'},
 scale:{n:'Scale',k:'en',d:()=>'Every 8th drop has a hard shell and can\'t merge. A merge next to it cracks the shell.'},
 miner:{n:'Citrus Leafminers',k:'en',d:()=>'Every Lemon (4) and Orange (5) you get is Sugar Glass. It shatters into two fruit 2 sizes smaller if it lands on a bigger fruit, or if a bigger fruit falls on it.'},
 earw:{n:'Earwigs',k:'en',d:()=>'Every 12th drop is spiky. It pops the fruit it lands on, then any fruit dropped on it. To merge it, roll its match into it.'},
 qfly:{n:'Queensland Fruit Fly',k:'en',d:()=>'Every 6th drop is stung. Merge it within 5 drops or it goes mouldy.'},
 codl:{n:'Codling Moth',k:'en',d:()=>'Every 6 drops a grub gets into your biggest fruit. The next merge of that fruit comes out one size smaller.'},
 gobsw:{n:'Goblin Swap',k:'en',d:()=>'Every 6 drops a goblin swaps the fruit in your hand for one in your jar.'},
 cuck:{n:'Cuckoo',k:'en',d:()=>'Every 7th drop is an egg. When it lands it hatches into a random size from 1 to 6.'},
 gall:{n:'Gall Wasp',k:'en',d:()=>'Every 6th drop has a lump on it. When it merges, a small rock falls out.'},
 /* v1.258 (the user's pick of the ideas) */
 magp:{n:"Magpie's Debt",k:'en',d:()=>'A magpie lends you 5 coins. Clear the jar with at least 6 drops left, or it takes back 10. You can go into debt.'},
 locu:{n:'Locusts',k:'en',d:()=>'Every drop without a merge brings a locust. When there are 4, they eat your 3 smallest fruit. Merge the fruit a locust sits on to squash it.'},
 crab:{n:'Hermit Crab',k:'en',d:()=>'Every 8 drops a crab moves into a fruit of size 3 to 6. After every drop it walks the fruit one spot sideways. That fruit only merges if you drop its match right on it.'},
 bats:{n:'Fruit Bat Colony',k:'en',d:()=>'Bats hang under the rim and hide the top quarter of the jar. A combo of 4 scares them off.'},
 rrot:{n:'Root Rot',k:'de',d:()=>'Every 4 drops your leftmost working Orchard item switches off.'},
 wlog:{n:'Waterlogged',k:'de',d:()=>'Your Orchard only works on half of your fruit, picked at random.'},
 udry:{n:'Underwatered',k:'de',d:()=>'Your Orchard is switched off. 3 merges in one combo switch it on for 4 drops.'},
 owat:{n:'Overwatered',k:'de',d:()=>'Your Orchard works twice as often, but every 3rd fruit is Heavy. Half the floor is flooded, and the water spreads every 3 drops. Merges in the water score half.'},
 crot:{n:'Crown Rot',k:'de',d:()=>'Your rarest Orchard item works backwards. Tap it to see what it does now.'},
 minr:{n:'Mineral Imbalance',k:'de',d:()=>'Your highest seed level swaps places with the size above it.'+(typeof RUN!=='undefined'&&RUN&&RUN.oc==='minr'&&RUN.ocx&&RUN.ocx.a!=null?' Now: '+FN[RUN.ocx.a]+' and '+FN[RUN.ocx.b]+'.':'')},
 book:{n:'Goblin Bookie',k:'de',d:()=>'A goblin bets you can\'t make the fruit on his slate twice in 10 drops. Win, and your Orchard works twice as often. Lose, and it switches off.'},
 prun:{n:'Pruning Goblin',k:'de',d:()=>'Only the first half of your Orchard items work. Every 5 drops a goblin shuffles them.'},
 cross:{n:'Cross-Pollination',k:'de',d:()=>'Every special fruit comes as a different special fruit, at random.'},
 toll:{n:'Goblin Toll',k:'de',d:()=>`A goblin switches off your Orchard items. Tap one to pay ${typeof RUN!=='undefined'&&RUN?RG.toll(RUN):2} coins and switch it back on. It costs more the deeper you are. You can go into debt.`}
};
/* the pairs: Ants never take the Aphids' Sticky fruit; wool and shells; stings and grubs; Brittle and Sugar Glass; the two nest robbers; slime and a crab that turns the fruit */
/* v1.262 (the user, 28 Dec): the easier start, measured in BALANCE.md "Difficulty curve, curses and contracts". EZQ and EZC: targets and coins a jar at Ripeness 1, 2 and 3, nothing past it (EZC comes on top of the 1 coin less from Ripeness 2). CUTR: the curses by how much they cost, mild, medium, hard: only mild ones at Ripeness 1 and 2, and from 3 on mild at depths 1 and 2, medium at 3 to 5, hard from 6 (RG.cuT). Every curse is in one of them. A daily from before EZD keeps the old rules, so everybody plays the same one */
const EZQ=[.85,.9,.9],EZC=[2,1,1],EZD=20816,CUTR={en:[['qfly','miner','gobsw','cuck','magp','bats','bramble'],['mealy','worms','mites','gall','codl','ants','frost'],['slugs','earw','aphid','crab','scale','overg','locu','blight']],de:[['minr','prun','wlog','cross'],['toll','rrot','uproot','pest','udry'],['owat','crot','sour','book']]};
const CPR=[['aphid','ants'],['mealy','scale'],['qfly','codl'],['mites','miner'],['magp','cuck'],['slugs','crab']];
/* Skip rewards (reworked in v1.147, the user: skipping was not worth it): a skipped jar offers 2 of these, drawn by weight w. u = how many uses it holds (0 = used at once). x = never offered by a skip (Free Rolls stays for Trade-In).
   R.sk = the ids on offer while the pick is open, R.tg = the ones held (id -> uses left). amb, juice and fine wait for the next shop that has charms, then last that whole visit (rerolls too) as R.shop.tk */
const SKR={ /* v1.162 (the user: good skip rewards came too often, skipping had no real cost): Wooden crate 3→4, Double Up and Seed Sale 2→3, Juice Box 2→1.5, Fine Goods 2→1, Ambrosia and Rare Find 1→.5; a strong ticket 39%→24% a ticket, 63%→42% of skips */
 crate:{n:'Wooden crate',d:'Pick 1 thing from a wooden crate.',w:4,u:0},
 amb:{n:'Ambrosia Ticket',d:'The first charm in the next shop is Ambrosia (×1.5 Mult), at no extra cost.',u:1,w:.5},
 juice:{n:'Juice Box',d:'2 charms in the next shop are Juiced (+1.5 Mult), at no extra cost.',u:2,w:1.5},
 dbl:{n:'Double Up',d:'Doubles your coins right now, up to 20 more.',u:0,w:3},
 seed:{n:'Seed Sale',d:'Your next 3 seeds from the shop are free.',u:3,w:3},
 rare:{n:'Rare Find',d:'Pick 1 of 3 Rare charms right now. 1 in 10 holds a Legendary.',u:0,w:.5},
 curse:{n:'Cursed Crate',d:'Pick 1 of 3 Cursed charms right now.',u:0,w:.5}, /* v1.156 the user: a rare skip reward */
 fine:{n:'Fine Goods',d:'Every charm in the next shop is Uncommon or better, rerolls too.',u:1,w:1},
 boss:{n:'Bigger Haul',d:'The next boss crate offers 2 more choices.',u:1,w:1.5},
 detour:{n:'Detour',d:'This depth\'s boss is drawn again, with new curses.',u:0,w:1.5},
 roll:{n:'Free Rolls',d:'Free shop rerolls.',u:3,x:1}
},SKT=['amb','juice','fine'],SKL=.1;
const STUN=5; /* how many drops a counter (Salt and the rest) stuns its boss for */
/* v1.179 Usables (the user's design, 16 Dec): one-use items from the shop's Specials shelf, kept in a bag (BAGN in all, mx of each) and used where they work: a Void button on shop and crate cards, a button on the skip tickets, buttons by the shop's crate. Never in crates or on the skip chart, never sold. The shelf has one in USP of shops (not the first shop of a run), rolled when the shop is stocked and kept through rerolls; rarity weights as upgrades (UPW). vdH: a voided item, never offered again this run. s: the one line the bag shows */
const orL=a=>a.length>1?a.slice(0,-1).join(', ')+' or '+a[a.length-1]:a[0],USB={pick:{n:"Picker's Choice",r:1,c:3,mx:1,d:'In the shop, choose which crate it sells: charms, tools or seeds.',s:'Choose which crate the shop sells.'},rst:{n:'Early Restock',r:1,c:4,mx:1,d:'In the shop, the crate shelf holds all 3 crates, at 20% off.',s:'All 3 crates in the shop, 20% off.'},void:{n:'Voided Voucher',r:0,c:2,mx:2,d:'Void one item in the shop or a crate. It never turns up again this run, and a new item takes its place.',s:'Remove a shop or crate item for the run.'},skv:{n:'Skip Voucher',r:0,c:3,mx:3,d:'When you skip a jar, take the scribbled ticket instead of the first.',s:'Take the scribbled ticket when you skip.'},
 /* v1.222 (the user, 25 Dec): the boss counters. b = the bosses each works on: used in the jar, the boss is stunned for STUN drops (v1.224.1). Offered in about 1 shop in 10 (CTP) while one of its bosses is ahead at this depth, once a run (R.cts) */
 ...Object.fromEntries([['salt','Salt',['vamp','slime','ice']],['rust','Rust',['prune','lodes','vise','lock']],['spray','Bug Spray',['swarm','glut','collect']],['snip','Secateurs',['helix','web']],['torch','Torch',['dark','fog','bleak']],['turp','Turpentine',['paint','slick','sticky']],['plug','Bath Plug',['tide','storm','kraken']],['ears','Earplugs',['beat','neg','clock']],['rcpt','Receipt',['tax','miser','audit','thief']]].map(([k,n,b])=>[k,{n,r:2,c:5,mx:1,b,d:`Use it from your bag in a jar with ${orL(b.map(x=>BOSS[x].n))}. ${b.includes('collect')?`The boss is stunned for ${STUN} drops (Anansi asks for one size smaller).`:`The boss is stunned for ${STUN} drops.`}`,s:`Stuns ${orL(b.map(x=>BOSS[x].n))} for ${STUN} drops.`}])),
 clear:{n:'Clearance Sticker',r:2,c:4,mx:1,d:'Pick an item in the shop. It costs 20% of its price.',s:'One shop item for 20% of its price.'},glue:{n:'Superglue',r:2,c:6,mx:1,d:'Fuse two items you hold, with no crate.',s:'Fuse two items you hold, with no crate.'},copy:{n:'Carbon Copy',r:2,c:5,mx:1,d:'Pick a charm you hold. It scores twice in the next jar.',s:'A charm scores twice in the next jar.'},dip:{n:'Double Dip',r:1,c:4,mx:1,d:'Use it on an open crate to take 2 items from it.',s:'Take 2 items from a crate.'},slate:{n:'Clean Slate',r:1,c:4,mx:1,d:'Empties the jar before you start the next one.',s:'Start the next jar empty.'},evict:{n:'Eviction Notice',r:1,c:3,mx:1,d:"Pick a charm you hold that can't be sold. Now it can be.",s:"Lets you sell a charm that can't be sold."},iou:{n:'IOU',r:0,c:2,mx:2,d:'Buy a shop item you can\'t afford. The rest comes out of your next pay.',s:'Buy now, pay with your next jar.'},
 /* Spanna's junk (jk): only from his esky, does nothing, takes a pocket. RG.jkN counts it */
 ...Object.fromEntries([['thong','Single Thong','Just the one. It does nothing.'],['tin','Empty Pie Tin','The pie is long gone. It does nothing.'],['stub','Stubby Holder','Keeps nothing cold. It does nothing.'],['fork','Bent Fork','It was like that. It does nothing.'],['sock','Footy Sock','With a hole for the big toe. It does nothing.']].map(([k,n,s])=>[k,{n,r:0,c:2,mx:1,jk:1,d:'Junk. It does nothing.',s}]))},BAGN=3,WHOD=12,SWNP=[5,8,12],CTP=.1,USP=.5,vdH=(R,k)=>!!(R.vd&&R.vd.includes(k)); /* SKT: the shop tickets. SKL: Rare Find's chance of one Legendary in the whole pick */
const ICN={sk_detour:'bribe',sk_rare:'crate_rare',sk_curse:'crate_curse',worms:'mould',frost:'ice',sk_roll:'dice',sk_boss:'crate_gold',sk_drops:'bag',lode:'magnet',boom:'bomb',pet:'cat',rot:'b_rot',stone:'rock',storm:'b_storm',melon:'king',gamble:'b_gamble',twins:'b_twins',reaper:'b_reaper',ice:'b_ice',neg:'b_negative'}; /* things that share another icon (icons.js) */
const icn=id=>ICN[id]||id,skIc=k=>k==='crate'?'crate_wood':icn('sk_'+k),T0=t=>CRT[t].lg||0,T0s=t=>CRT[t].sk||0;
/* boss rules that may not share a jar (The Orchard Queen's pair, the second rule on Ripeness 8): The Swarm drops only tiny fruit, so it can not sit with a rule that needs or only pays for bigger fruit */
const CLASH=[['moo','clock'],['swarm','gamble'],['swarm','prune'],['swarm','collect'],['bleak','slick'],['bleak','storm'],['bleak','sticky'],['web','reaper'],['swarm','rival'],['paint','dark'],['paint','prune'],['paint','bleak'],['whale','stone'],['helix','rival'],['neg','rival'],['neg','helix'],['spawn','helix'],['spawn','rival'],['spawn','neg']],clash=(a,b)=>a!==b&&CLASH.some(p=>p.includes(a)&&p.includes(b));
const CONO=new Set(['neg','rival','helix','spawn']); /* bosses with a win of their own: each would need its own co-op rule (docs/together-plan.md) */
const nice=q=>{const m=Math.pow(10,Math.max(1,Math.floor(Math.log10(q))-1));return Math.round(q*(1+1e-9)/m)*m;};
const RG={
 /* nd = how many depths (v1.73: 4 for the short daily run, R.nd; missing = DEPTHS). RG.ed = the normal depth a depth counts as for boss min depths and the shop's seed sizes */
 nd:R=>R.nd||DEPTHS,ends:R=>!!(R.tgr&&R.tgo.n||R.dly>=DLE||R.che)/* v1.249: the last boss ends the run, nothing deeper: a race or co-op run with a length, the daily, and a challenge sent from v1.252 on (che) */,ed:(R,d=R.depth)=>R.nd?d*2:d,
 coX:(R,k)=>!!(R?R.tgc:RG.co)&&CONO.has(k), /* v1.233 left out of co-op runs (RG.co while one is being made) */
 bOk:(k,d,R)=>!BOSS[k].fin&&!RG.coX(R,k)&&BOSS[k].min<=d&&d<=(BOSS[k].max||1e9), /* may boss k be met at depth d (RG.ed) */
 new(jar='classic',stake=1,nd=0){const pool=Object.keys(BOSS).filter(k=>!BOSS[k].fin),bs=[];for(let d=1;d<(nd||DEPTHS);d++){const c=pool.filter(k=>RG.bOk(k,nd?d*2:d)&&!bs.includes(k));bs.push(RG.bpick(c,!nd&&!RG.bmOff));}bs.push(RG.fin());
  const tl=jar==='hard'?[]:jar==='rand'?(k=>[0,1].map(()=>RG.tool(k.splice(rint(k.length),1)[0])))(Object.keys(TL).filter(k=>!TL[k].fu&&!TL[k].dev&&!PF.lk('tl.'+k))):[RG.tool('swap'),RG.tool(jar==='moon'?'sling':'shake')]; /* v1.154 the Hardcore Jar starts with no tools, the Random Jar with 2 random ones */if(jar==='kit'){const k=Object.keys(TL).filter(k=>!TL[k].fu&&!PF.lk('tl.'+k)&&k!=='swap'&&k!=='shake');tl.push(RG.tool(k[rint(k.length)]));}tl.forEach(t=>t.s=1);const xo=[],xc=[];if(jar==='green'){const k=Object.keys(CH).filter(k=>CH[k].o&&!CH[k].fu&&CH[k].r===0&&!CH[k].req&&k!=='wsock'&&!PF.lk('ch.'+k));for(let i=0;i<2&&k.length;i++)xo.push({id:k.splice(rint(k.length),1)[0],s:1});}if(jar==='rand'){const f=Object.keys(CH).filter(k=>CH[k].fu&&CH[k].r!==6&&!CH[k].o&&!CH[k].dev&&!PF.lk('ch.'+k)&&!PF.lk('fu.'+k));if(f.length){const id=f[rint(f.length)],o={id,s:1};if(FUV[id])o.fv=Math.random()<.5?'a':'b';xc.push(o);}const k=Object.keys(CH).filter(k=>CH[k].o&&!CH[k].fu&&CH[k].r<3&&!CH[k].req&&!CH[k].dev&&k!=='wsock'&&!PF.lk('ch.'+k));if(k.length)xo.push({id:k[rint(k.length)],s:1});} /* v1.154 the Random Jar's fusion charm and Orchard item (v1.176.1: never a Fusion II) */if(jar==='terra'){const k=VSP.filter(v=>v[1]===14).map(v=>v[0]).filter(k=>!PF.lk('ch.'+k));if(k.length)xo.push({id:k[rint(k.length)],s:1});} /* v1.148 the Terrarium Jar's Common variant item */if(jar==='kennel'){const k=['pet','bee','mole','hog','lady'].filter(k=>!PF.lk('ch.'+k));xc.push({id:k[rint(k.length)],x:PLX[2],s:1});} /* v1.128: the Greenhouse Jar's 2 Orchard items, the Kennel Jar's level 3 pet (s = a starting item, never steers) */ /* s = a starting tool: it never steers the shop towards its fusion (v1.124) */
  return{v:RV,jarId:jar,stake,depth:1,jar:0,coins:jar==='hard'?0:4*(nd?2:1),...(nd?{nd}:{}),total:0,ch:xc,or:xo,tl,up:Object.fromEntries(Object.keys(UPG).map(k=>[k,0])),sd:Array(11).fill(0),bs,ms:{},bq:{},bx:{},off:0,shop:null,crate:null,ct:null,sk:null,tg:{},fw:{},bag:{},vd:[],scp:RG.scNew(),npc:RG.npNew(),pile:[],at:'hub',won:0,st:{},jst:{}};},
 /* the highest stake the player may pick: one above the best they have won on, with any jar */
 stakeMax:(jar='classic')=>Math.min(STAKES.length,1+((PF.d||PF.load()).stakes[jar]||0)), /* per jar: one above the best Ripeness won with that jar */
 fin(R){const f=Object.keys(BOSS).filter(k=>BOSS[k].fin&&!RG.coX(R,k));return f[rint(f.length)];},
 /* a saved run that this version can load, or null */
 slk:s=>s==='d'?'rund':s?'run'+s:'run', /* v1.153 run slots: 0 to 3 are the four run slots (0 keeps the old 'run' key), 'd' the daily run. RSL (rogue-ui.js) is the slot being played, a daily run always saves to 'd' */
 mig(){if(store.get('rsm',0))return;const r=store.get('run',null);if(r&&r.dly&&!store.get('rund',null)){store.set('rund',r);store.set('run',null);}store.set('rsm',1);}, /* a daily run saved before slots moves to its own slot */
 last(d){let b=-1,bt=-1;for(const i of d?[0,1,2,3,'d']:[0,1,2,3]){const r=store.get(RG.slk(i),null);if(r&&(r.lt||0)>bt){bt=r.lt||0;b=i;}}return b===-1?0:b;}, /* the slot played most recently (lt, set on every save) */
 free(){for(let i=0;i<4;i++)if(!RG.saved(i))return i;return -1;},
 saved(s){RG.mig();if(s==null)s=RG.last();const K=RG.slk(s),sv=store.get(K,null);if(sv&&sv.dly===DLR&&!sv.dlr)return null;if(sv&&{piggy:1,tall:1,wide:1}[sv.jarId])sv.jarId='classic'; /* v1.124: the Piggy, Deep and Charm jars are gone, their runs carry on as Classic */if(sv&&sv.v===9){sv.ct=null;sv.sk=null;sv.tg={};sv.v=10;} /* v9 to v10: contracts and skip rewards, nothing else moved */
  if(sv&&sv.v===10){sv.or=[];sv.ch=sv.ch.filter(c=>{if(!CH[c.id]||!CH[c.id].o)return true;if(sv.or.length<OS0)sv.or.push(c);else sv.coins+=Math.max(1,Math.floor(CH[c.id].c/2));return false;});sv.v=11;} /* v10 to v11: the Orchard row. Lodestone, Rich Soil and Prospector move from the charm slots to it, any past its 2 slots are sold */
  if(sv&&sv.v===11){const i=sv.ch.findIndex(c=>c.id==='sling');if(i>=0){sv.ch.splice(i,1);if(sv.tl.length<RG.ts(sv))sv.tl.push({id:'sling',c:TL.sling.ch});else sv.coins+=3;}sv.v=12;} /* v11 to v12: Slingshot became a tool. With no free tool slot it is sold */
  if(sv&&sv.v===12){const T=sv.tg||{};for(const k of['pay','drops'])if(T[k]){sv.coins+=3;delete T[k];}sv.sr={};if(sv.sk){sv.sk=sv.sk.filter(k=>SKR[k]&&!SKR[k].x);if(!sv.sk.length)sv.sk=['crate'];}sv.v=13;} /* v12 to v13: skip rewards reworked. Double Pay and Extra Drops held are paid out as 3 coins each, the drawn pairs are drawn again */
  if(sv&&sv.v===13){sv.bag={};sv.vd=[];sv.v=14;} /* v13 to v14: the bag of usables and the voided items (v1.179) */
  if(sv&&sv.v===14){for(const o of(sv.ch||[]).slice()){if(!o||!CH[o.id]||!CH[o.id].st||RG.wnt(sv,o.id)||RG.cp(sv,o.id)>CH[o.id].st)continue;const f=sv.ch.find(x=>x&&RG.inF(x.id,o.id));if(!f)continue;RG.stA(f,o.id,o.q||1,o.pd);RG.stX(f,o);sv.ch.splice(sv.ch.indexOf(o),1);}sv.v=15;}if(sv&&sv.v===15)sv.v=16;if(sv&&sv.v===16){sv.cts=[];sv.iou=0;sv.ctr=null;sv.v=17;}if(sv&&sv.v===17){sv.scp=RG.scNew();sv.v=18;}if(sv&&sv.v===18){sv.npc=RG.npNew();sv.v=19;} /* v18 to v19: Spanna and Dodgy (npc), not met yet */ /* v17 to v18 (v1.223): the Scalper (scp), who starts with nothing sold and nothing left behind */ /* v16 to v17 (v1.222): the boss counters shown this run (cts), the one used for the next jar (ctr), coins owed (iou) */ /* v15 to v16 (v1.190): charms that can not be sold (ns, R.shop.ns); nothing held already is one */ /* v14 to v15: a fusion holds every copy of its stackable halves (qs), a leftover stack moves in */
  if(sv&&!sv.fw)sv.fw={}; /* v1.35: the fusion weight counters, filled in place */
  if(sv&&sv.up)for(const k in UPG)if(sv.up[k]==null)sv.up[k]=0; /* upgrades added since the run was saved start at 0, no version bump needed for those */
  if(sv&&sv.v!==RV){store.set(K,null);return null;}if(sv)RG.heal(sv);return sv;},
 /* v1.143.2: drops empty or unknown entries from the charm, Orchard and tool rows (a hole in R.ch counted as a slot, so the shop offered Swap with a slot free, and once saved it became null and Continue showed no screen) */
 heal(R){const B=R.bag=R.bag&&typeof R.bag==='object'&&!Array.isArray(R.bag)?R.bag:{};if(R.ctr){if(USB[R.ctr.k])B[R.ctr.k]=1;delete R.ctr;} /* v1.222 used a counter on the map: it goes back in the bag */for(const k in B)if(!USB[k]||!(B[k]>0))delete B[k];if(!Array.isArray(R.vd))R.vd=[];if(!R.scp||!Array.isArray(R.scp.sold)||!R.scp.seen)R.scp=RG.scNew();if(!R.npc||!R.npc.m)R.npc=RG.npNew();const ok=(L,D)=>Array.isArray(L)?L.filter(c=>c&&typeof c==='object'&&D[c.id]):[];R.ch=ok(R.ch,CH);R.or=ok(R.or,CH);R.tl=ok(R.tl,TL);const T=R.tg=R.tg&&typeof R.tg==='object'?R.tg:{};if(T.r){T.roll=(T.roll||0)+T.r;}for(const k in T)if(!SKR[k]||!(T[k]>0||SKR[k].u===0))delete T[k];return R;},
 /* the run's copy of a charm, if it holds one that is working (The Thief switches off the first R.off charms) */
 has:(R,id)=>{const i=R.ch.findIndex(c=>c.id===id);if(i>=(R.off||0))return R.ch[i];if(!R.or)return;const j=R.or.findIndex(c=>c.id===id);if(j<0||R.oc&&RG.ocOff(R,j))return;return R.or[j];},
 /* v1.257 which Orchard items the curse running now has switched off. R.ocx = its own state, set by the engine: n = items gone (Root Rot) or paid for (Goblin Toll), on = drops left awake (Underwatered), off = this fruit is on its own (Waterlogged), id = the item backwards (Crown Rot), a and b = the seeds swapped (Mineral Imbalance) */
 /* the Orchard curse ends: the Pruning Goblin's shuffle is put back in your order */
 ocEnd(R){const o=R.ocx&&R.ocx.ord;if(o&&R.or){const p=c=>{const i=o.indexOf(c.id);return i<0?99:i;};R.or.sort((a,b)=>p(a)-p(b));}R.oc=0;R.ocx=0;},
 /* two drop curses that go together (v1.258, the user's pick): from Ripeness 7 on, a boss whose drop curse is one of a pair brings the other too */
 pair:(R,e)=>{const p=R.stake>=7&&e&&CPR.find(q=>q.includes(e));return p?p[0]===e?p[1]:p[0]:'';},
 ocOff(R,j){const k=R.oc,x=R.ocx||0;return !k||k==='owat'||k==='minr'||k==='cross'?false:k==='book'?x.w<0:k==='prun'?j>=Math.max(1,R.or.length>>1):k==='pest'?j===0:k==='rrot'?j<(x.n||0):k==='toll'?!(x.pd&&x.pd[R.or[j].id]):k==='udry'?!(x.on>0):k==='wlog'?!!x.off:k==='crot'?R.or[j].id===x.id:true;},
 /* R.oc = the Orchard curse running in this jar (uproot, pest, sour), set by the engine at phase 2, 0 otherwise. rev = an Orchard item working backwards */
 rev:(R,id)=>(R.oc==='sour'||R.oc==='crot'&&!!R.ocx)&&!!R.or&&R.or.some(c=>(R.oc==='sour'||c.id===R.ocx.id)&&(c.id===id||!!FZA[id]&&FZA[id].includes(c.id))),hz:(R,id)=>RG.has(R,id)||(FZA[id]||[]).reduce((a,f)=>a||RG.has(R,f),null), /* v1.173 hz: a held item, or a kp fusion that holds it (rev too) */ /* the Orchard row (R.or) counts too, The Thief never touches it */
 os:R=>OS0+R.up.bed+(R.up.shed||0)+(R.ch.some(c=>c.id==='stow')?1:0)+(R.jarId==='hour'?1:0)+(R.jarId==='green'?2:0)-(R.jarId==='hard'?1:0), /* Orchard slots: Stowaway brings one */
 /* tools: {id, c} where c is the charge held. New tools arrive charged */
 tool:(id,R)=>({id,c:R?RG.need(R,id):TL[id].ch}),
 tsMax:R=>TSLOTS,
 ts:R=>Math.max(1,Math.min(RG.tsMax(R),TS0+R.up.belt+(R.jarId==='kit'?1:0))),
 slots:R=>Math.max(2,SLOTS+R.up.pouch-(R.jarId==='kit'||R.jarId==='green'||R.jarId==='kennel'||R.jarId==='rand'?1:0)-(R.jarId==='hard'?2:0)+(R.jarId==='graft'&&R.ch.some(c=>CH[c.id]&&CH[c.id].fu)?1:0))+R.ch.filter(c=>NSL.includes(c.id)).length, /* Stowaway and Phoenix take no slot: they brings its own */
 need:(R,id)=>Math.max(Math.min(2,TL[id].ch),TL[id].ch-R.up.whet-(TL[id].tg&&(RG.has(R,'tsmith')||RG.has(R,'wshop'))?2:0)),
 /* req: an item that needs one of these charms (an id or a list) before it is offered */
 rq:(R,q)=>{if(!q)return true;if(typeof q==='function')return q(R); /* v1.158 a test of its own (Toolshed III) */const a=[].concat(q),p=a.filter(id=>id[0]!=='!');return a.every(id=>id[0]!=='!'||!RG.has(R,id.slice(1)))&&(!p.length||p.some(id=>RG.hz(R,id)||R.tl.some(t=>t.id===id)));}, /* a charm or a tool (Slingshot); '!id' = only while id is not held (v1.148, Hybrid Vigour's levels) */
 /* Chrysalis / Butterfly Garden: the caterpillar ate. Returns the charm id when it turns into a butterfly */
 chrys(R){const c=RG.has(R,'bfly')||RG.has(R,'chrys');if(!c)return false;c.n=(c.n||0)+1;if(c.n%(c.id==='bfly'?3:4))return false;c.v=+((c.v||0)+.5).toFixed(1);return c.id;},
 /* active legendaries: the charge a charm holds (none saved = full) */
 ac:c=>c.c==null?CH[c.id].act:c.c,
 luck:R=>RG.has(R,'shoe')||RG.hz(R,'fourleaf')?2:1,
 vcap:R=>R.jarId==='terra'?.95:RG.has(R,'hvig4')?.9:RG.has(R,'hvig3')?.7:RG.has(R,'hvig2')?.55:RG.has(R,'hvig')?.4:.3, /* v1.148 the variant ceiling: no fruit variant is more than this share of drops (Hybrid Vigour's levels, the Terrarium Jar) */
 tcap:(R,k)=>TLT[k]?1:1+(RG.has(R,'tsh3')?3:RG.has(R,'tsh2')?2:RG.has(R,'tsh')?1:0),tdup:(R,k)=>!R.tlk&&R.tl.filter(t=>t.id===k).length<RG.tcap(R,k),tdpl:R=>R.tl.some(t=>R.tl.filter(o=>o.id===t.id).length>1), /* v1.158 Toolshed: how many of a tool you may hold, whether the shop may offer it (none once tools are locked), whether you hold a copy */
 chAdd:(R,o)=>{const p=CH[o.id]&&CH[o.id].lvp,i=p?R.ch.findIndex(c=>c.id===p):-1,s=CH[o.id]&&CH[o.id].st,h=s&&R.ch.find(c=>c.id===o.id),f=s&&!h&&!o.x&&!o.sk&&RG.stT(R,o.id);if(h){h.q=Math.min(s,(h.q||1)+(o.q||1));h.pd=(h.pd||0)+(o.pd||0);{const e=edB(h.e,o.e);if(e)h.e=e;}RG.stX(h,o);return;}if(f){RG.stA(f,o.id,o.q||1,o.pd);{const e=edB(f.e,o.e);if(e)f.e=e;}return;}if(i>=0)R.ch[i]=o;else R.ch.push(o);}, /* v1.169 a stackable charm (st = most copies) held already gains a copy (q) in its slot */ cq:(o,id)=>o?o.qs?o.qs[id||Object.keys(o.qs)[0]]||1:o.q||1:1,full:(R,k)=>{const h=R.ch.some(c=>c.id===k),s=CH[k].st;return s?RG.cp(R,k)>=s&&(h||!RG.wnt(R,k)):h;}, /* held, and no room for another copy */
 /* v1.187 (the user, 21 Dec): a fusion holds every copy of its stackable halves, in qs {half: copies} (none saved = 1), and a copy bought later goes in too, up to the half's own st. Each copy past the first pays what one pays on its own.
    cq(o,id) = the copies of id in o, inF = fusion f holds id at any depth, cp = every copy held, school included, cpa = the copies working (a fusion that is not kp has its first copy in its own numbers), wnt = another fusion only waits for id (so a copy stays out, in its own slot), stT = the fusion the next copy goes into, rm = a copy needs no slot, stA/stX = add copies, keep the better XP */
 inF:(f,id)=>((CH[f]||{}).fu||[]).some(h=>h===id||RG.inF(h,id)),
 cp:(R,id)=>[...R.ch,R.sch,R.sch2].reduce((a,o)=>a+(!o?0:o.id===id?o.q||1:RG.inF(o.id,id)?RG.cq(o,id):0),0),
 cpa:(R,id)=>R.ch.reduce((a,o,i)=>a+(i<(R.off||0)?0:o.id===id?o.q||1:RG.inF(o.id,id)?RG.cq(o,id)-((FZA[id]||[]).includes(o.id)?0:1):0),0),
 wnt(R,id,mk){const gone=mk?CH[mk].fu:[],hold=x=>CH[x]?!!RG.has(R,x):R.tl.some(t=>t.id===x);for(const D of[CH,TL])for(const g in D){const f=D[g].fu;if(f&&g!==mk&&f.includes(id)&&!PF.lk('fu.'+g)&&!hold(g)&&f.every(q=>q===id||!gone.includes(q)&&hold(q)))return true;}return false;},
 stT:(R,id)=>CH[id]&&CH[id].st&&!R.ch.some(c=>c.id===id)&&RG.cp(R,id)<CH[id].st&&!RG.wnt(R,id)&&R.ch.find(o=>RG.inF(o.id,id))||null,
 rm:(R,id)=>!!(CH[id]&&CH[id].st)&&(R.ch.some(c=>c.id===id)||!!RG.stT(R,id)),
 stA(f,id,n,pd){(f.qs=f.qs||{})[id]=Math.min(CH[id].st,(f.qs[id]||1)+n);f.xpd=(f.xpd||0)+(pd||0);},
 stX(h,o){if(PLK[h.id]&&(o.x||0)>(h.x||0)){h.x=o.x;if(o.sk)h.sk=o.sk;if(o.fav!=null)h.fav=o.fav;}}, /* v1.148 a charm with lvp levels up the one it follows, in its slot */
 charge(R,n,skip){const k=n*(RG.has(R,'battery')?2:1);for(const t of R.tl)if(t!==skip&&!t.k)t.c=Math.min(RG.need(R,t.id),t.c+k);},
 fill(R){for(const t of R.tl)t.c=RG.need(R,t.id);},
 /* swap this depth's boss for another that is allowed here */
 bribe(R){const d=R.depth,cur=RG.boss(R);if(BOSS[cur].fin)return cur; /* v1.189: never the final boss */const k=Object.keys(BOSS).filter(k=>k!==cur&&RG.bOk(k,RG.ed(R,d),R)&&k!==R.bs[d-2]&&k!==R.ms[d]);R.bs[d-1]=k[rint(k.length)];return R.bs[d-1];},
 boss(R,d=R.depth){while(R.bs.length<d){const k=Object.keys(BOSS).filter(k=>RG.bOk(k,RG.ed(R,R.bs.length+1),R)&&k!==R.bs[R.bs.length-1]);R.bs.push(R.bs.length%RG.nd(R)===RG.nd(R)-1?RG.fin(R):k[rint(k.length)]);}return R.bs[d-1];},
 /* the mini boss on jar 2 of some depths (every depth 4 of 8), or null. It has no phase 2 and drops a wooden crate */
 /* v1.182 (the user, 17 Dec: the same bosses kept coming): boss memory. The bosses faced in the last 3 runs (store bmem, newest first, {i: run id, b: boss ids}, written in rgGo by bmRec) are drawn less often: the last run's ×.15, the one before ×.35, the one before that ×.6. Daily and seeded runs, the tutorial and the bot (RG.bmOff) ignore it, so a daily is the same for everyone */
 bmW:[.15,.35,.6],bmOn:R=>!RG.bmOff&&!R.seed&&!R.dly&&!R.nd&&!R.tut,
 bpick(c,on,id){if(!on||c.length<2)return c[rint(c.length)];let m=store.get('bmem',[]);if(!Array.isArray(m))m=[];m=m.filter(e=>e&&e.i!==id&&Array.isArray(e.b));const w=c.map(k=>{const i=m.findIndex(e=>e.b.includes(k));return i<0?1:RG.bmW[i]||1;});let x=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<c.length;i++)if((x-=w[i])<0)return c[i];return c[c.length-1];},
 bmRec(R,rules){if(!RG.bmOn(R)||R.dev)return;if(!R.id)R.id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);const b=rules.filter(k=>BOSS[k]&&!BOSS[k].fin);if(!b.length)return;let m=store.get('bmem',[]);if(!Array.isArray(m))m=[];let e=m.find(e=>e&&e.i===R.id);if(!e){e={i:R.id,b:[]};m.unshift(e);}for(const k of b)if(!e.b.includes(k))e.b.push(k);store.set('bmem',m.slice(0,4));},
 mid(R,d=R.depth){if((R.nd?d%4!==2:d%8!==4)&&!(R.stake>=6&&RG.ed(R,d)>=5))return null;if(!R.ms[d]){const b=RG.boss(R,d),k=Object.keys(BOSS).filter(k=>k!==b&&RG.bOk(k,RG.ed(R,d),R)&&k!=='hour');R.ms[d]=RG.bpick(k,RG.bmOn(R),R.id);}return R.ms[d];},
 /* the rule flags a boss switches on. The Orchard Queen runs two other bosses, picked once per depth */
 rules(R,b,d=R.depth){let r=[b];if(b==='queen'){if(R.bq[d]&&clash(R.bq[d][0],R.bq[d][1]))delete R.bq[d]; /* a pair drawn before v1.38 that is no longer allowed is drawn again */
  if(!R.bq[d]){const k=Object.keys(BOSS).filter(k=>!BOSS[k].fin&&!RG.coX(R,k)&&k!=='hour'&&k!=='kraken'&&k!=='masks'),on=RG.bmOn(R),a=RG.bpick(k,on,R.id),c=k.filter(x=>x!==a&&!clash(a,x));R.bq[d]=[a,RG.bpick(c,on,R.id)];}r=R.bq[d];}
  if(R.stake>=8&&BOSS[b].fin){if(R.bx[d]&&r.some(x=>clash(x,R.bx[d])))delete R.bx[d];if(!R.bx[d]){const k=Object.keys(BOSS).filter(k=>!BOSS[k].fin&&!RG.coX(R,k)&&k!=='hour'&&k!=='kraken'&&k!=='masks'&&!r.includes(k)&&!r.some(x=>clash(x,k)));R.bx[d]=RG.bpick(k,RG.bmOn(R),R.id);}r=r.concat(R.bx[d]);}return r;},
 /* a boss jar's target multiplier: the boss's own q, times the biggest discount among the other rules in the jar (the Queen's pair, the Ripeness 8 extra). Without it the Queen ran The Auditor's Mult cap against a full target */
 bq:(b,rules)=>b?(BOSS[b].q||1)*Math.min(1,...rules.filter(k=>k!==b&&BOSS[k]).map(k=>BOSS[k].q||1)):1,
 /* the curses on this depth's boss jar: [drop curse, Orchard curse, Blight family] */
 ez:R=>!(R.dly&&R.dly<EZD),cuT:(R,d)=>!RG.ez(R)?-1:R.stake<3||d<3?0:d<6?1:2, /* v1.262: the easier start is on, and which third of CUTR depth d draws from (-1 = any curse). Never the curse of the depth before */
 curse(R,d=R.depth){if(!R.sc)R.sc={};if(!R.sc[d]||!CUR[R.sc[d][0]]||!CUR[R.sc[d][1]]){const t=RG.cuT(R,d),l=R.sc[d-1]||[],p=(k,x)=>(t<0?Object.keys(CUR).filter(c=>CUR[c].k===k):CUTR[k][t]).filter(c=>t<0||c!==x),e=p('en',l[0]),o=p('de',l[1]);R.sc[d]=[e[rint(e.length)],o[rint(o.length)],rint(3)];}if(typeof R.sc[d][2]!=='number')R.sc[d][2]=rint(3);return R.sc[d];}, /* [2] = the size Blight hits, Cherry to Lemon */
 curD:(id,f)=>CUR[id].d(f),
 /* sh = the card in the jar: a pair of curses is only named there, or it runs off the glass sideways */
 bossD(R,b,d=R.depth,two,sh){if(b===RG.boss(R,d)&&!RG.has(R,'flag')){const[e,o,f]=RG.curse(R,d);return RG.bossD0(R,b,d,two)+(two?(CUR[o]?` ${CUR[o].n}: ${CUR[o].d()}${R.up.hardy?' (Hardy: no effect.)':''}`:''):(CUR[e]?(q=>q&&sh?` Curses: ${CUR[e].n}, ${CUR[q].n}. Tap the boss's picture to read them.`:` ${CUR[e].n}: ${CUR[e].d(f)}${q?` ${CUR[q].n}: ${CUR[q].d()}`:''}`)(RG.pair(R,e)):''));}return RG.bossD0(R,b,d,two);},
 bossD0(R,b,d=R.depth,two){const k=two?'d2':'d',r=RG.rules(R,b,d),x=R.stake>=8&&BOSS[b].fin?r[r.length-1]:null,xt=x?` Also ${BOSS[x].n}: ${RG.bt(R,x,k,d)}`:'';if(b!=='queen')return RG.bt(R,b,k,d)+xt;
  const q=r.slice(0,2);return (two?BOSS.queen.d2+' '+q.map(i=>BOSS[i].n+': '+RG.bt(R,i,'d2',d)).join(' '):'Two bosses at once. '+q.map(i=>BOSS[i].n+': '+RG.bt(R,i,'d',d)).join(' '))+xt;},
 /* one rule's text in this run: Anansi asks for one size smaller while the run holds Bite Size or Snack Pack (RG.cs = how many sizes smaller) */
 cs:R=>RG.has(R,'bite')||RG.has(R,'snack')?1:0,
 /* The Pruner (v1.184): two different families of the four pairs drawn once per depth, the first from the start, the second in phase 2 (a contract or minion stays at the first). Pineapple and the Melons are never drawn */
 pz(R,d=R.depth){if(!R.pz)R.pz={};if(!R.pz[d]){const a=['st','be','ci','po'],i=rint(4);let j=rint(3);if(j>=i)j++;R.pz[d]=[a[i],a[j]];}return R.pz[d];},
 pzT:f=>FAM.map((x,i)=>x===f?i:-1).filter(i=>i>=0).map(l=>`two ${FN[l]==='Peach'?'Peaches':FN[l].replace(/y$/,'ie')+'s'} (${l+1})`).join(' or '),
 pzD:(f,k)=>k==='d'?`${FMN[f[0]]} merges score nothing: ${RG.pzT(f[0])}.`:`${FMN[f[1]]} merges score nothing too: ${RG.pzT(f[1])}. Every 5 drops this second family changes to the one you last scored with.`,
 /* drops a jar with these rules starts with, before a contract. spB (v1.266, the user's go 28 Dec): Spawn's two limits were a clock of about 30 drops, so in Endless every drop past that was worth nothing. In a jar that starts with more than RDROPS (24) drops: lim toads +2 for each extra one (limx), and his bar's gains times k = 24 / drops. 24 or fewer: as ever */
 drN:(R,rules)=>{const J=R.jarId;return RDROPS+R.up.can*2+(RG.has(R,'bag')?3*RG.cq(RG.has(R,'bag')):0)-(rules.includes('hour')?6:0)+(J==='see'||J==='hour'?3:0)-(R.stake>=5?2:0);},
 spB:n=>{const x=Math.max(0,n-RDROPS),S=BOSS.spawn;return{lim:S.lim+S.limx*x,k:RDROPS/(RDROPS+x)};},pct:v=>Math.round(v*10)/10,
 bt:(R,b,k,d=R.depth)=>b==='spawn'?(q=>k==='d'?BOSS.spawn.d.replace('25 toads',q.lim+' toads'):BOSS.spawn[k].replace('by 5%','by '+RG.pct(BOSS.spawn.spV*q.k)+'%'))(RG.spB(RG.drN(R,RG.rules(R,b,d)))):b==='prune'?RG.pzD(RG.pz(R,d),k):b==='collect'&&RG.cs(R)?(k==='d'?`To clear the jar you must also make ${fna(6-RG.cs(R))} or bigger.`:`If you have not made it yet, you now need ${fna(7-RG.cs(R))} or bigger. Make it in the half of the jar he points at. He switches sides every 4 drops.`):b==='bleak'&&k==='d'?BOSS.bleak.d.replace(/\.$/,RG.sdLo(R)?` (Lv ${RG.sdLo(R)} now).`:' (you have none).'):BOSS[b][k],
 /* v1.190 the Ripeness ladder climbs (it was a flat +25% from Ripeness 3, which hit depth 1 hardest): x1 at depth 1 to x1.5 at depth 8, x2.5 from Ripeness 7, and it stays there past depth 8 */
 stT8:(R,d=R.depth)=>R.stake>=3?1+(R.stake>=7?1.5:.5)*(Math.min(DEPTHS,RG.ed(R,d))-1)/(DEPTHS-1):1,
 /* v1.242 The Thief has his charms before the jar is made: a stolen Big Basket or White Flag gives nothing (off = what R.off is while it is worked out) */
 jarCfg(R,j=R.jar){const b=j===2?RG.boss(R):j===1?RG.mid(R,R.depth):null;if(!b||!RG.rules(R,b,R.depth).includes('thief'))return RG.jarC0(R,j);const o=R.off;R.off=1;if(j===2&&R.stake>=8&&!RG.has(R,'flag'))R.off=2;try{return RG.jarC0(R,j);}finally{R.off=o;}},
 jarC0(R,j=R.jar){const d=R.depth,b=j===2?RG.boss(R):j===1?RG.mid(R,d):null,bd=b&&BOSS[b],rules=b?RG.rules(R,b,d):[],sc=R.nd?(d<=R.nd?RSCH[d-1]:RSCH[R.nd-1]*Math.pow(RSCX*RSCX,d-R.nd)):d<=DEPTHS?RSC[d-1]:RSC[DEPTHS-1]*Math.pow(RSCX,d-DEPTHS),J=R.jarId,now=j===R.jar,ct=now&&!b&&R.ct&&R.ct.on?CT[R.ct.id]:null; /* ct = the contract signed for this jar */
  const fl=RG.has(R,'flag'),quota=nice(RQ[j]*sc*RG.bq(b,rules)*(b&&fl?CH.flag.q:1)*RG.stT8(R,d)*(RG.ez(R)&&EZQ[R.stake-1]||1)*(J==='giant'||J==='terra'?GJQ:J==='blend'?GBQ[Math.min(GBQ.length,RG.ed(R,d))-1]:1)*(ct&&ct.q||1));let drops=RG.drN(R,rules)-(ct&&ct.dr||0)+(now&&(RG.has(R,'dayoff')||{}).xd||0);if(b==='reaper')drops=Math.ceil(drops/2);drops=Math.max(8,drops);const mn=[];if(ct&&ct.r&&!rules.includes(ct.r)){rules.push(ct.r);mn.push(ct.r);}for(const o of R.ch){const u=CH[o.id].cu;if(u&&!rules.includes(u)){rules.push(u);mn.push(u);}} /* mn: rules from a contract or a Cursed charm, acted out by minions and never raised by phase 2 (v1.155) */
  const cr0=j===2?(d%(R.nd?2:4)===0?'melon':'gold'):b||J==='bare'?'wood':'',cs=j===2&&!fl?RG.curse(R,d):null; /* White Flag: no curses */
  const p2=j===2&&!RG.has(R,'flag'); /* White Flag: no phase 2 */
  return{quota,drops,boss:b,rules,mn,en:cs?cs[0]:ct&&ct.cu&&CUR[ct.cu].k==='en'?ct.cu:'',en2:cs?RG.pair(R,cs[0]):'',de:cs?cs[1]:ct&&ct.cu&&CUR[ct.cu].k==='de'?ct.cu:'',fam:cs?cs[2]:ct&&R.ct.f!=null?R.ct.f:'',ct:ct?R.ct.id:'',fz:ct&&ct.fz||0,pz:rules.includes('prune')?RG.pz(R,d):null,p2,p2s:p2&&R.stake>=8,crate:ct&&ct.pay[0]==='cr'?(cr0?'gold':'wood'):cr0,pay:Math.max(1,RPAY[j]+(b&&j<2?2:0)-(R.stake>=2?1:0)+(RG.ez(R)&&EZC[R.stake-1]||0)),tag:`D${d} · ${bd?bd.n:'Jar '+(j+1)+'/3'}`,name:bd?bd.n:`Depth ${d} · Jar ${j+1}`,ic:b?icn(b):null,
   rule:(b?RG.bossD(R,b,d,0,1)+' ':'')+(ct?`Contract: ${ct.cu?RG.curD(ct.cu,R.ct.f):ct.r==='prune'?RG.bt(R,'prune','d',d):ct.d} `:'')+`Score ${quota} in ${drops} drops.`,rule2:b?RG.bossD(R,b,d,1):'',ruS:b?`${cs?`Curses: ${CUR[cs[0]].n}${(q=>q?', '+CUR[q].n:'')(RG.pair(R,cs[0]))}. `:''}${ct?'Contract signed. ':''}Score ${quota} in ${drops} drops.`:''};},
 /* points for a scoring event, plus which charms took part (hit) so the screen can flash them */
 /* Bleak Night (c.bk, the engine's rc): every seed counts as the lowest seed level held (sdLo). A size with no seed still has none */
 sdLo:R=>{const a=R.sd.filter(v=>v>0);return a.length?Math.min(...a):0;},sdB:(R,l,c)=>{if(R.oc==='minr'&&R.ocx)l=l===R.ocx.a?R.ocx.b:l===R.ocx.b?R.ocx.a:l;return c.bk?Math.min(R.sd[l]||0,RG.sdLo(R)):R.sd[l]||0;}, /* minr: v1.257 Mineral Imbalance */
 bp:(R,l)=>{const k=RG.has(R,'cake')&&l>0&&l<11?11-l:l;return(k+1)*(k+2)/2;}, /* the points for making size l. Upside-Down Cake turns the table over */
 score(R,base,c){c.be=c.fa==='be'||c.wf||(c.fa==='ci'||c.fa==='me')&&!!RG.has(R,'techb');let chips=base,a=1+R.up.sauce*.25,x=1;const hit=[],ct=[],ft=c.l>0&&RG.has(R,'ftree')&&RG.sdB(R,RG.sib(c.l),c)||0,sd=c.l>0?RG.sdB(R,c.l,c)+ft/2:0;if(ft)hit.push('ftree');c.coins=Math.max(0,R.coins);c.sdn=R.sd.filter(v=>v>0).length;c.spt=R.sp||0;c.ntl=R.tl.length;c.tf=R.tl.length>0&&R.tl.every(t=>t.c>=RG.need(R,t.id));c.nc=R.ch.length;c.npt=R.ch.reduce((a,o)=>a+(PLK[o.id]?RG.cq(o):0),0);c.nor=R.or.filter(o=>RG.has(R,o.id)).length;c.gco=R.st&&R.st.goldc||0;c.intc=R.st&&R.st.intc||0;if(c.l>=0){c.sdv=RG.sdB(R,c.l,c);c.mdn=R.st&&R.st['made.'+c.l]||0;}if(RG.has(R,'antique'))c.svt=RG.svA(R);c.luck=RG.luck(R);c.fl=c.l>=0&&!c.nr&&RG.hz(R,'fourleaf');c.wfo=c.l>=0&&!c.nr&&!!RG.has(R,'wfort');c.sure=c.fl&&c.mis&&c.mis.s||c.wfo&&!(c.combo>0);if(c.sure){c.mis.s=0;hit.push('fourleaf');}c.sdl=R.sd.reduce((a,b)=>a+b,0);c.full=R.ch.length>=RG.slots(R);c.emp=RG.emp(R);c.nfu=R.ch.filter(x=>CH[x.id].fu).length+R.or.filter(x=>CH[x.id].fu).length+R.tl.filter(x=>TL[x.id].fu).length;if(c.l>=0)chips+=R.up.fert*2;if(c.l>=6)chips+=R.up.trellis*30;if(R.jarId==='quarry')chips+=25*(c.rkt||0);const sp=(sd&&c.first?(RG.has(R,'svault')?3:RG.has(R,'sprout')?2:1):1)*(sd&&RG.has(R,'eden')?2:1);if(sd){chips+=sd*sp*sdP(c.l);a+=sd*sp*SDM;}if(sp>1)hit.push(sp>2?'svault':'sprout');
  for(let i=R.off||0;i<R.ch.length;i++){const ch=R.ch[i],d=CH[ch.id];let on=0,v;c.ch=ch;if(d.chip&&c.l>=0&&(v=d.chip(c))>0){chips+=v;on=1;ct.push([i,'p',v]);}if(d.add&&(v=d.add(c))>0){a+=v;on=1;ct.push([i,'a',v]);}if(d.x&&(v=d.x(c))>1){x*=v;on=1;ct.push([i,'x',v]);}if(on)hit.push(ch.id);}for(const ch of RG.schP(R)){const d=CH[ch.id];let v;c.ch=ch;if(d.chip&&c.l>=0&&(v=d.chip(c))>0)chips+=v;if(d.add&&(v=d.add(c))>0)a+=v;if(d.x&&(v=d.x(c))>1)x*=v;const k=PLK[ch.id];if(k&&PTR[k]&&ch.sk)for(const id of ch.sk){const n=RG.node(k,id);if(!n)continue;if(n.pb)x*=R.ch.some(q=>PLK[q.id]===n.pb)?1.6:1.25;if(n.lq)x*=Math.pow(n.lq,RG.cq(ch));if(n.am)a+=n.am*((c.pmc||{})[k]||0);if(n.x)x*=n.x;}} /* v1.173 Sanctuary: the pets at school score too */ /* ct (v1.73.2): what each charm added, [slot, p|a|x, value], shown under its header slot */
  if(c.dvm&&c.l>=0&&RG.has(R,'sporch')){x*=2;hit.push('sporch');} /* v1.175 Spectral Orchard */
  if(RG.has(R,'stow'))for(let i=R.ch.length-1;i>=(R.off||0);i--){const ch=R.ch[i],d=CH[ch.id];if(ch.id==='stow')continue;let on=0,v;c.ch=ch;const si=R.ch.findIndex(o=>o.id==='stow');if(d.chip&&c.l>=0&&(v=d.chip(c))>0){chips+=v;on=1;ct.push([si,'p',v]);}if(d.add&&(v=d.add(c))>0){a+=v;on=1;ct.push([si,'a',v]);}if(d.x&&(v=d.x(c))>1){x*=v;on=1;ct.push([si,'x',v]);}if(on){hit.push('stow');RG.stwI=i;}break;} /* Stowaway: the rightmost other working charm scores twice */
  for(let i=R.off||0;i<R.ch.length;i++){const ch=R.ch[i];if(!ch.cc)continue;const d=CH[ch.id];let on=0,v;c.ch=ch;if(d.chip&&c.l>=0&&(v=d.chip(c))>0){chips+=v;on=1;ct.push([i,'p',v]);}if(d.add&&(v=d.add(c))>0){a+=v;on=1;ct.push([i,'a',v]);}if(d.x&&(v=d.x(c))>1){x*=v;on=1;ct.push([i,'x',v]);}if(on)hit.push(ch.id);} /* v1.222 Carbon Copy: that charm scores again this jar */
  if(RG.has(R,'cutting')){const o=RG.cuC(R),i=o?R.ch.indexOf(o):-1;if(i>=(R.off||0)&&i>=0){const d=CH[o.id],si=R.ch.findIndex(q=>q.id==='cutting');let on=0,v;c.ch=o;if(d.chip&&c.l>=0&&(v=d.chip(c))>0){chips+=v;on=1;ct.push([si,'p',v]);}if(d.add&&(v=d.add(c))>0){a+=v;on=1;ct.push([si,'a',v]);}if(d.x&&(v=d.x(c))>1){x*=v;on=1;ct.push([si,'x',v]);}if(on)hit.push('cutting');}} /* v1.283 Cuttings: the picked charm scores again, shown under Cuttings */
  if(c.trick&&R.tl.some(t=>t.id==='hibachi'))x*=3; /* Hibachi keeps Trick Shot's ×3 */for(const t of R.tl){if(t.id==='ghand')a+=CH.wallet.add(c);else if(t.id==='mesh')a+=t.v||0;else if(t.id==='medusa')x*=CH.wire.x(c);} /* v1.233.2 (the user, 26 Dec): these three keep their charm half's Mult too: Fat Wallet, Pip Collector (t.v), High Wire */{const s=R.tl.find(t=>t.id==='sling');if(s){if(c.trick)x*=RG.skl(s,'b1')?2:1.5;if(c.sky)x*=2;if(c.pdr)x*=1.5;}const w=R.tl.find(t=>t.id==='stopw');if(w){if(c.lap){a+=.5;if(RG.skl(w,'c2'))a+=.25*(c.lapc||0);}if(c.fev)x*=2;if(c.pfx>1)x*=c.pfx;}} /* v1.151 the Stopwatch: a combo merge in a Lap +0.5 Mult, Pace +0.25 each, Fever ×2, Photo Finish */ /* v1.150 the Slingshot: a bank shot ×1.5 (Rubber Band ×2), a High Shot landing ×2, Pile Driver ×1.5 */
  for(let i=R.off||0;i<R.ch.length;i++){const o=R.ch[i];if(PLK[o.id]&&!PTR[PLK[o.id]]&&RG.plv(o)>=5){x*=1.25;hit.push(o.id);ct.push([i,'x',1.25]);}const k=PLK[o.id];if(k&&PTR[k]&&o.sk)for(const id of o.sk){const n=RG.node(k,id);if(!n)continue;let v;if(n.xp){v=1+n.xp*c.npt;x*=v;ct.push([i,'x',v]);}if(n.pb){v=R.ch.some(q=>PLK[q.id]===n.pb)?1.6:1.25;x*=v;ct.push([i,'x',v]);}if(n.lq){v=Math.pow(n.lq,RG.cq(o));x*=v;ct.push([i,'x',v]);}if(n.am&&(v=n.am*((c.pmc||{})[k]||0))>0){a+=v;ct.push([i,'a',v]);}if(n.x){x*=n.x;ct.push([i,'x',n.x]);}}} /* a Lv5 pet with no tree: ×1.25 Mult. Skill tree nodes (v1.74): xp, am (per action this jar, pmc from the engine), x; v1.172 pb (×1.25, ×1.6 while the partner possum is held), lq (× per lorikeet copy) */
  const eds=[...R.ch.slice(R.off||0),...R.or.filter(o=>RG.has(R,o.id)),...R.tl];for(const o of eds)if(o.e&&ED[o.e]){const E=ED[o.e];if(E.p&&c.l>=0)chips+=E.p;if(E.m)a+=E.m;if(E.x)x*=E.x;} /* editions: Candied points, Juiced +Mult, Ambrosia ×Mult */
  if(R.up.cook&&c.jm===1&&c.l>=0)x*=3; /* v1.137 Pressure Cooker */
  if(R.jarId==='see'&&c.lvl)x*=1.5; /* Seesaw Jar: a merge made while the jar is level */
  return{p:Math.ceil((R.jarId==='blend'?((chips+a*x)/2)**2:chips*a*x)-1e-9),m:a*x,hit,chips,ct};}, /* v1.128 Blender Jar: the square of the average of points and Mult */
 /* Family Tree: the other tier of the same family (FAM), or -1 (Pineapple has none). The Peach's is the Cherry, which never has a seed */
 sib:l=>FAM.findIndex((f,i)=>i!==l&&f===FAM[l]),
 /* a fruit of tier l was made: returns the charms that paid out */
 made(R,l){if(R.dev){const s=R.st||(R.st={});s['made.'+l]=(s['made.'+l]||0)+1;} /* a dev run has no stats of its own: Practice Makes Perfect reads this one */const ev=[],f=RG.has(R,'fever'),m=RG.has(R,'mania'),lk=RG.luck(R);if(l>=5&&RG.has(R,'gold')){R.coins++;ev.push('gold');}const scn=RG.cpa(R,'scratch');if(scn>0&&Math.random()<lk/6){R.coins+=scn;ev.push('scratch');ev.w=1;} /* v1.187 cpa: the Slot Machine's Scratch Card pays too (it never did) */
  if(RG.hz(R,'mint')){if(l>=5){R.coins+=2;ev.push('mint','mint');}if(Math.random()<lk/4){R.coins++;ev.push('mint');ev.w=(ev.w||0)+1;}}if(l>=7&&f){f.v=(f.v||0)+1.5;ev.push('fever');}if(l>=7&&m){m.v=(m.v||0)+2;ev.push('mania');}const ok=l>=6&&RG.has(R,'oak');if(ok){ok.v=+((ok.v||0)+.06).toFixed(2);ev.push('oak');}for(const pp of l<=2?[RG.has(R,'keep'),RG.has(R,'pip')]:[])if(pp){pp.v=+((pp.v||0)+(pp.id==='keep'?.04:.03)).toFixed(2);ev.push(pp.id);}if(l<=2)for(const t of R.tl)if(t.id==='mesh')t.v=+((t.v||0)+.03).toFixed(2);const tk=l===8&&RG.has(R,'tiki');if(tk){tk.v=+((tk.v||0)+.25).toFixed(2);ev.push('tiki');}return ev;},
 /* n fruit were destroyed: returns the charm that grew from it, if any */
 /* Snowball: a jar was cleared with `left` drops unused. Returns true when it grew */
 snow(R,left){const s=RG.has(R,'snow');if(!s||left<5)return false;s.v=+((s.v||0)+.04).toFixed(2);return true;},
 /* Gardener (1 level) or Greenhouse (2): a boss was beaten. Returns the seed tiers that gained a level */
 eden(R){if(!RG.has(R,'eden'))return[];const a=[...RG.sizes(R)].sort((p,q)=>R.sd[p]-R.sd[q]||Math.random()-.5).slice(0,2);for(const l of a)R.sd[l]++;return a;}, /* v1.175 Eden: +1 level to the 2 lowest seeds after every cleared jar */
 garden(R){const n=RG.hz(R,'green')?2:RG.has(R,'gard')?1:0,a=RG.sizes(R),o=[];for(let i=0;i<n;i++){const l=a[rint(a.length)];R.sd[l]++;o.push(l);}return o;},
 kill(R,n){if(!(n>0))return false;const o=[];for(const[c,g]of[[RG.has(R,'compost'),.05],[RG.hz(R,'volcano'),.1],[RG.has(R,'pkeg'),.2]])if(c&&!o.includes(c.id)){c.v=+((c.v||0)+g*n).toFixed(2);o.push(c.id);}return o.length?o:false;}, /* v1.189: each of them grows, not only the first */
 net(R){const i=R.ch.findIndex(c=>c.id==='net');if(i<(R.off||0))return false;R.ch.splice(i,1);return true;},
 /* every coin spent in the shop goes through pay: R.sp = coins spent in this shop (Big Spender, Big Night Out), reset when the next shop is stocked in advance. Selling does not lower it */
 /* debt (v1.258, the user): coins can go below 0 (Goblin Toll, Magpie's Debt). In debt you buy nothing, free things excepted, earn no interest, and what you earn pays it off */
 poor:(R,p)=>p>0&&R.coins<p,
 /* Goblin Toll: what one Orchard item costs to switch back on, 2 coins at depths 1 and 2, then 1 more every 2 depths */
 toll:R=>2+Math.floor((R.depth-1)/2),payToll(R,i){const c=R.or[i];if(R.oc!=='toll'||!c||!RG.ocOff(R,i))return 0;const p=RG.toll(R);R.coins-=p;R.ocx.pd[c.id]=1;R.ocx.b=(R.ocx.b||0)+1;return p;},
 pay(R,p){R.coins-=p;R.sp=(R.sp||0)+p;},
 cost:(R,c)=>{const v=Math.max(1,c-(RG.has(R,'coupon')?1:0));return R.jarId==='hard'?v*2:R.jarId==='rand'&&R.depth<=2?Math.max(1,Math.round(v*1.2)):v;}, /* v1.154 Hardcore Jar: double, Random Jar: +20% on depths 1 and 2 */
 upCost:(R,id)=>R.wwA?0:RG.clr(R,'up',id,RG.cost(R,UPG[id].c+(UPG[id].now?0:R.up[id]*2))),
 /* v1.222 Clearance Sticker: R.shop.clr = {k, x} the item it is on (x its place in the stock for ch, or, tl; else its id) */
 clr:(R,k,x,p)=>{const c=R.shop&&R.shop.clr;return c&&c.k===k&&c.x===x&&p>0?Math.max(1,Math.ceil(p*.2)):p;},clrX:(R,k,x)=>{const c=R.shop&&R.shop.clr;if(c&&c.k===k&&c.x===x)delete R.shop.clr;},
 upOk:(R,k)=>PF.lk('up.'+k)?false:k==='scrub'||k==='clean'||k==='scoop'?R.jar!==0:k==='thick'&&(R.stake>=8||RG.has(R,'flag'))?false:k==='bribe'?!BOSS[RG.boss(R)].fin:k==='bowls'&&!RG.rq(R,EAT)?false:k==='belt'?RG.ts(R)<RG.tsMax(R):!UPG[k].max||R.up[k]<UPG[k].max,
 sdCost:(R,l)=>R.tg&&R.tg.seed>0?0:RG.clr(R,'sd',l,RG.cost(R,SDC+Math.min(R.sd[l],RG.hz(R,'hfest')?2:RG.has(R,'sbank')?3:99)*SDS-(RG.has(R,'svault')?2:RG.has(R,'packet')?1:0)-(RG.has(R,'cbin')?Math.min(3,R.jst&&R.jst.kills||0):0))), /* Seed Bank and Harvest Festival stop the rise, Compost Bin reads the last jar's kills */
 intN:R=>R.up.ledger?3:5, /* coins held per coin of interest */
 crCost:(R,k)=>{const v=Math.max(1,RG.cost(R,CRP[k||R.shop.cr])-R.up.key*2);return RG.clr(R,'cr',k||R.shop.cr,R.shop.cro?Math.max(1,Math.round(v*.8)):v);}, /* the price of a crate on the shop's shelf (v1.179 Early Restock: 20% off) */
 p2at:(R,b)=>(b==='masks'?1/3:.5)+R.up.thick*.1,p3at:(R,b)=>Math.min(.95,(b==='reaper'?.75:2/3)+R.up.thick*.1), /* the share of the target where a boss reaches phase 2 */
 sellV:(R,c,r)=>r===5?0:R.up.haggle||r===4?c:Math.floor(c/2), /* v1.155 a Cursed charm sells for nothing */ /* r = rarity: a Legendary sells for its full price */
 rrBase:R=>R.jarId==='market'?(R.up.dice&&!R.shop.rr?0:RG.cost(R,1)):R.up.dice?(R.shop.rr?RG.cost(R,1+R.shop.rr):0):RG.cost(R,2+R.shop.rr),
 rrCost:R=>R.tg.roll?0:RG.rrBase(R), /* Free Rolls (a skip reward) covers the rerolls that would cost coins */
 /* draw the contract for the jar that is up next: none on depth 1, none on a boss or mini boss jar */
 /* an Orchard curse is only offered to a run with 2 Orchard items or more and no Hardy: with nothing to spoil it would be free pay. Cross-Pollination also needs an item that brings special fruit (SPO), Mineral Imbalance a seed above the size over it */
 ctOk:(R,k)=>{const c=CT[k];return c.r?(c.m||BOSS[c.r].min)<=R.depth:!c.cu||CUR[c.cu].k==='en'||R.or.length>1&&!R.up.hardy&&(c.cu!=='cross'||R.or.some(o=>SPO.includes(o.id)))&&(c.cu!=='minr'||(l=>R.sd[l]>(R.sd[l<10?l+1:9]||0))(R.sd.indexOf(Math.max(...R.sd))));},
 ctPay:(R,k)=>{const[p,n,c]=CT[k].pay;return p==='coin'?n:p==='or'?Math.min(8,n+R.or.length):c||0;}, /* the coins a contract pays */
 offer(R){R.ct=null;if(R.depth<2||R.jar>1||(R.jar===1&&RG.mid(R)))return;const k=Object.keys(CT).filter(k=>RG.ctOk(R,k)),id=k[rint(k.length)],c={id,on:0};if(CT[id].cu==='blight')c.f=rint(3);if(CT[id].pay[0]==='sd'){const a=RG.sizes(R);c.sd=a[rint(a.length)];}R.ct=c;},
 payout(R,cfg,left){if(cfg.boss&&R.scp)R.scp.bl=left;const rows=[['Jar cleared',cfg.pay]],ct=cfg.ct&&CT[cfg.ct],u=R.jarId==='market'?0:Math.min(3+R.up.ot*2,Math.floor(left/4)),i=Math.min((RG.has(R,'goose')?10:RG.has(R,'bank')?8:4)+R.up.vault*2,Math.max(0,Math.floor(R.coins/RG.intN(R))));R.lint=i; /* Compound Interest counts it in advance */
  if(ct&&RG.ctPay(R,cfg.ct))rows.push(['Contract: '+ct.n,RG.ctPay(R,cfg.ct)]);if(ct&&R.up.sign)rows.push(['Signing Bonus',R.up.sign*2]);if((cfg.en==='magp'||cfg.en2==='magp')&&left<6)rows.push(["Magpie's Debt",-10]);if(u)rows.push([`Unused drops (${left})`,u]);if(i)rows.push([`Interest (1 per ${RG.intN(R)} coins held)`,i]);if(RG.has(R,'piggy'))rows.push(['Piggy Bank',1+2*RG.cq(RG.has(R,'piggy'))]); /* v1.173.1 (run bot: 3 copies +1 depth): 3, then 2 a copy */if(RG.has(R,'goose'))rows.push(['Golden Goose',2+2*RG.cq(RG.has(R,'goose'),'piggy')]);if(R.up.lunch)rows.push(['Packed Lunch',R.up.lunch]);if(R.jarId==='hard'){const s=rows.reduce((a,r)=>a+r[1],0);if(s>0)rows.push(['Hardcore Jar: half pay',-Math.ceil(s/2)]);}const Q=R.nd?rows.map(([n,v])=>[n,v*2]):rows;R.iouP=R.iou>0?Math.max(0,Math.min(R.iou,Q.reduce((a,r)=>a+r[1],0))):0;if(R.iouP)Q.push([R.iouP<R.iou?`IOU (${R.iou-R.iouP} still owed)`:'IOU',-R.iouP]);return Q;}, /* the short daily run pays double */
 /* bank the payout and move on to the next jar. Returns true when the last depth has just been beaten */
 advance(R,sum){R.coins+=sum;if(R.iouP){R.iou-=R.iouP;R.iouP=0;}for(const c of[...R.ch,...RG.schP(R)]){delete c.cc;delete c.xd;} /* v1.222: the IOU is paid, the Carbon Copy was for that jar */R.ch=R.ch.filter(c=>!c.brk); /* v1.131 a shattered Glass Blade is gone */if(R.lint){R.st.intc=(R.st.intc||0)+R.lint;R.lint=0;}const wf=R.cfg&&R.cfg.boss&&RG.has(R,'flag');if(wf)wf.v=+((wf.v||0)+CH.flag.g).toFixed(2);const v=RG.has(R,'keep')||RG.has(R,'vintage'),hl=RG.has(R,'heir');if(v)v.v=+((v.v||0)+(v.id==='keep'?.12:.08)).toFixed(2);if(hl)hl.v=+((hl.v||0)+CH.heir.g).toFixed(2);const rf=RG.has(R,'rainy');if(rf)rf.v=(rf.v||0)+1;let win=false;if(++R.jar>2){R.jar=0;if(R.depth===RG.nd(R)&&!R.won){R.won=1;win=true;}R.depth++;}RG.offer(R);R.sp=0;if(R.up.taste)R.gt=Math.min(R.up.taste,(R.gt||0)+R.up.taste/6); /* v1.137 Good Taste grows a sixth a shop */if(R.lay){if(R.lay.n)R.lay=null;else R.lay.n=1;} /* Layaway holds an item for one shop */const tk={};for(const k of SKT)if(R.tg[k])tk[k]=R.tg[k];R.srr=R.scu=0;R.shop=RG.stock(R,tk);R.shop.us=RG.at(R,'us|'+R.depth+'|'+R.jar,()=>RG.usPick(R));R.shk=R.depth*10+R.jar;if(R.shop.ch.length)for(const k of SKT)delete R.tg[k]; /* v1.147 skip tickets move onto the first shop with charms */R.at='shop';return win;},
 stock(R,tk={}){const own=R.ch.map(c=>c.id),fz=RG.fz(R),ch=[],tt=R.gt||0,m=RG.miss(R),w=RG.fwW(R,m);for(let i=0;i<(R.jarId==='bare'?0:SHN+R.up.shelf+(R.jarId==='market'?2:0));i++){const left=Object.keys(CH).filter(k=>!CH[k].fu&&!CH[k].o&&CH[k].r<3&&!CH[k].dev&&!PF.lk('ch.'+k)&&!RG.full(R,k)&&!fz.has(k)&&!ch.includes(k)&&!vdH(R,k)&&RG.rq(R,CH[k].req));if(!left.length)break;const r=Math.random(),rar=Math.max(tk.fine?1:0,Math.min(R.srr?1:2,r<.7-.075*tt?0:r<.985-.006*tt?1:2)),c=left.filter(k=>CH[k].r===rar),from=c.length?c:left;let id=RG.pickW(from,1,w)[0];if(!R.scu&&Math.random()<CUP){const cu=Object.keys(CH).filter(k=>CH[k].r===5&&!PF.lk('ch.'+k)&&!own.includes(k)&&!ch.includes(k)&&!vdH(R,k));if(cu.length){id=cu[rint(cu.length)];R.scu=1;}}if(CH[id].r===2)R.srr=1;ch.push(id);} /* v1.150 rares: 1.5% a slot (+0.6% per Good Taste), at most one rare a shop visit, rerolls included (R.srr, cleared when the shop opens) */
  const take=RG.pick,sizes=RG.sizes(R);
  const S={ch,or:RG.orPick(R,1,[],w,1),cr:Object.keys(CRP)[rint(3)],tl:RG.pickW(Object.keys(TL).filter(k=>!TL[k].fu&&!fz.has(k)&&!vdH(R,k)&&!PF.lk('tl.'+k)&&RG.tdup(R,k)&&RG.rq(R,TL[k].req)),2,w),up:RG.pickW(Object.keys(UPG).filter(k=>RG.upOk(R,k)),2+R.up.cata,k=>UPW[UPG[k].r||0]),sd:take(sizes,2+R.up.seedbag),rr:0,ed:{}};for(const k of ['ch','or','tl'])(S[k]||[]).forEach((id,i)=>{const e=id&&edR(R.up.mintc?2:1);if(e)S.ed[k+i]=e;});S.tk=tk;S.fe={};{let a=tk.amb||0,j=tk.juice||0;ch.forEach((id,i)=>{if(a>0){a--;S.ed['ch'+i]='a';S.fe['ch'+i]='amb';}else if(j>0&&S.ed['ch'+i]!=='a'){j--;S.ed['ch'+i]='j';S.fe['ch'+i]='juice';}});} /* v1.147 skip tickets: Ambrosia on the first charm, Juiced on the next ones, their edition price waived (S.fe) */if(R.lay&&R.lay.n&&S[R.lay.k]&&(R.lay.k==='tl'?RG.tdup(R,R.lay.id):R.lay.k==='ch'?!RG.full(R,R.lay.id):!RG.has(R,R.lay.id))){const L=R.lay,a=S[L.k],j=a.indexOf(L.id),f=a.findIndex((q,n)=>!S.fe[L.k+n]);const i=j>=0?j:Math.max(0,f); /* v1.189: another copy of a stackable charm (or a Toolshed tool) comes back too, and it takes a slot no skip ticket has marked */a[i]=L.id;if(L.e)S.ed[L.k+i]=L.e;else delete S.ed[L.k+i];S.lp={key:L.k+i,p:L.p};if(S.fe)delete S.fe[L.k+i];} /* v1.137 Layaway: the held item back on its shelf at its old price */if(R.stake>=4){S.ns={};ch.forEach((id,i)=>{const k='ch'+i;if(id&&!CH[id].st&&!CH[id].lvp&&(S.lp&&S.lp.key===k?R.lay.ns:Math.random()<NSO))S.ns[k]=1;});} /* v1.190 Ripeness 4: S.ns marks the shop charms that can not be sold once bought (ns on the charm). Never a stackable one or a next level (their copies share a slot). Fusing it frees it: RG.fuse makes a new charm */if(R.up.sale){const o=[];for(const k of['ch','or','tl'])(S[k]||[]).forEach((id,i)=>{if(id&&!(S.lp&&S.lp.key===k+i))o.push(k+i);});if(o.length)S.sale=o[Math.floor(Math.random()*o.length)];} /* Sale Rack */if(!R.fw)R.fw={};for(const k in R.fw)if(!m.has(k))delete R.fw[k];for(const k of m)R.fw[k]=S.ch.includes(k)||S.or.includes(k)||S.tl.includes(k)?0:(R.fw[k]||0)+1;return S;},
 /* steering to fusions (v1.35): while the run holds one half of a fusion, the missing half weighs 2 in the shop and in crates, +1 for every shop that has not shown it (R.fw), back to 2 once it shows. Rarity is rolled first, so it only wins within its rarity */
 miss(R){const m=new Set(),hasT=id=>R.tl.some(t=>t.id===id&&!t.s),hold=id=>CH[id]?(o=>!!o&&!o.s)(RG.has(R,id)):hasT(id);for(const D of[CH,TL])for(const id in D){const f=D[id].fu;if(!f||PF.lk('fu.'+id)||hold(id)||D[id].fr&&!RG.rq(R,D[id].fr))continue;const a=hold(f[0]),b=hold(f[1]);if(a!==b)m.add(a?f[1]:f[0]);}return m;}, /* fr (v1.246, the user): a fusion the offers lean towards only while one of these is held (Dive Bomb: any bird or pet) */
 /* halves of the fusions the run holds: never offered again (v1.58.2), so a fused piece can not be held twice. v1.58.3: a half comes back while it would make another fusion (the run holds that fusion's other half, not the fusion) */
 fz(R){const z=new Set(),hold=id=>CH[id]?!!RG.has(R,id):R.tl.some(t=>t.id===id),ad=id=>{for(const h of CH[id].fu||[]){z.add(h);if(CH[h])ad(h);}};for(const o of[...R.ch,...R.or])ad(o.id);for(const t of R.tl)for(const h of TL[t.id].fu||[])z.add(h);for(const D of[CH,TL])for(const id in D){const f=D[id].fu;if(!f||PF.lk('fu.'+id)||hold(id))continue;for(const p of f)if(z.has(p)&&f.every(q=>q===p||hold(q)))z.delete(p); /* v1.175 any number of parts */}for(const id of[...z])if(CH[id]&&CH[id].st&&!RG.full(R,id))z.delete(id); /* v1.187 a stackable half is offered until the fusion holds its most */return z;},
 fwW:(R,m)=>k=>(TL[k]&&R.tl.some(t=>t.id===k)?TSHW:1)*(m.has(k)?(CH[k]&&CH[k].o?Math.min(FWO,2+((R.fw||{})[k]||0)):Math.min(FWC,1.25+.25*((R.fw||{})[k]||0))):1)*((JT[R.jarId]||[]).includes(k)||R.jarId==='graft'&&(RG.fuH||(RG.fuH=new Set([...Object.values(CH),...Object.values(TL)].flatMap(o=>o.fu||[])))).has(k)?JTW:1), /* steering capped at FWC (an Orchard half: 2 +1 a shop, capped at FWO, v1.144.6), times the jar's tilt */
 /* n Orchard items the run does not hold, rarity rolled like the charms (70/26/4, Good Taste shifts it) */
 orPick(R,n,not=[],w=()=>1,sh){const o=[],tt=R.gt||0,fz=RG.fz(R);for(let i=0;i<n;i++){const left=Object.keys(CH).filter(k=>CH[k].o&&!CH[k].fu&&!CH[k].dev&&!PF.lk('ch.'+k)&&!RG.has(R,k)&&!fz.has(k)&&!o.includes(k)&&!not.includes(k)&&!vdH(R,k)&&RG.rq(R,CH[k].req));if(!left.length)break;const r=Math.random(),rar=sh?Math.min(R.srr?1:2,r<.55-.075*tt?0:r<.975-.01*tt?1:2):r<.55-.075*tt?0:r<.96-.03*tt?1:2,c=left.filter(k=>CH[k].r===rar),from=c.length?c:left,id=RG.pickW(from,1,w)[0];if(sh&&CH[id].r===2)R.srr=1;o.push(id);}return o;}, /* sh: the shop (v1.150: 2.5% rare, +1% per Good Taste, the one-rare cap); crates keep 4% (+3%) */
 pick(a,n){const o=[];while(o.length<n&&a.length)o.push(a.splice(rint(a.length),1)[0]);return o;},
 /* the same, with a weight per item: w(item) */
 pickW(a,n,w){const o=[];while(o.length<n&&a.length){let t=0,i=0;for(const k of a)t+=w(k);let r=Math.random()*t;while(i<a.length-1&&(r-=w(a[i]))>=0)i++;o.push(a.splice(i,1)[0]);}return o;},
 sizes(R){const a=[];for(let l=1;l<=(RG.ed(R)<4?7:10);l++)a.push(l);return a;},
 /* ---- fusions ---- */
 /* every fusion the run holds both halves of: [{id, k (ch or tl), a, b}] */
 pob:(R,k)=>R.ch.find(c=>PK[k].includes(c.id))||RG.schP(R).find(c=>PK[k].includes(c.id)),schP:R=>RG.has(R,'sanct')?[R.sch,R.sch2].filter(Boolean):[],schH:(R,id)=>RG.schP(R).find(o=>!SCHN.includes(PLK[o.id])&&(o.id===id||(FZA[id]||[]).includes(o.id)))||null, /* v1.173 Sanctuary: the pets at school (2) still come, half as often (pI), and score */ /* the held item that carries pet k */
 tk:o=>o&&(TLT[o.id]?o.id:PLK[o.id]), /* the skill tree an item has: its pet kind, or a levelling tool's own (TLT: the Slingshot v1.150, the Stopwatch v1.151) */
 slv:o=>SLX.filter(t=>(o.x||0)>=t).length, /* a levelling tool's level */
 sxp(R,n,id='sling'){const t=R.tl.find(t=>t.id===id);if(!t||!n)return;const a=RG.slv(t);t.x=(t.x||0)+n;const b=RG.slv(t);if(b>a)(R.lvq=R.lvq||[]).push({id,lv:b});},
 pp:o=>{const k=RG.tk(o);return PTR[k]?(TLT[k]?RG.slv(o):RG.plv(o))-1-(o.sk||[]).length+RG.gum(o):0;}, gum:o=>typeof RUN!=='undefined'&&RUN&&PLK[o.id]?(RG.has(RUN,'sanct')?2:RG.has(RUN,'bushg')?1:GUM.includes(o.id)&&RG.has(RUN,'gumt')?1:0):0, /* v1.171 Gum Tree: +1 point for its pets */
 sch:(R,i,w)=>{const c=R.ch[i];if(!c||!PLK[c.id]||!RG.hz(R,'school'))return;if(RG.has(R,'sanct')&&R.sch&&!R.sch2){R.sch2=c;R.ch.splice(i,1);return null;}const k=w===2&&R.sch2&&RG.has(R,'sanct')?'sch2':'sch',o=R[k]||null;R[k]=c;if(o)R.ch[i]=o;else R.ch.splice(i,1);return o;}, /* v1.171 Boarding School: the pet in slot i goes to school; the one there (if any) takes its slot. Returns the pet that came back. w=2 swaps with Sanctuary's second pet (v1.187) */
 schB:(R,w)=>{const k=w===2?'sch2':'sch';if(!R[k]||R.ch.length>=RG.slots(R))return;const o=R[k];R[k]=null;if(k==='sch'&&R.sch2){R.sch=R.sch2;R.sch2=null;}RG.chAdd(R,o);return o;}, /* v1.173: w=2 the second pet (Sanctuary) */ /* bring the pet at school back to a free slot */ /* skill tree points left to spend */
 skl:(o,id)=>!!(o&&o.sk&&o.sk.includes(id)),skc:(o,f)=>{let v=0;for(const id of(o&&o.sk)||[]){const n=RG.node(RG.tk(o),id);if(n&&n[f])v+=n[f];}return v;}, /* flag f summed over this pet item's skills, run or not */node:(k,id)=>{const b=PTR[k]&&PTR[k].br.find(b=>b.id===id[0]);return b&&b.nd[+id.slice(1)-1];},
 skf(R,k,f){const o=RG.pob(R,k);if(!o||R.ch.includes(o)&&R.ch.indexOf(o)<(R.off||0))return 0;let v=f==='reach'&&R.up.bowls?1:0; /* v1.137 Bigger Bowls */if(!o.sk)return v;for(const id of o.sk){const n=RG.node(k,id);if(n&&n[f])v+=n[f];}return v;}, /* the sum of flag f over the pet's learned nodes */sk:(R,k,id)=>{const o=RG.pob(R,k);return RG.skl(o,id)&&(!R.ch.includes(o)||R.ch.indexOf(o)>=(R.off||0));},
 learn(R,o,id){const T=PTR[RG.tk(o)];if(!T||RG.pp(o)<1||RG.skl(o,id))return false;const b=T.br.find(b=>b.id===id[0]),n=+id.slice(1);if(!b||!b.nd[n-1]||(n>1&&!RG.skl(o,id[0]+(n-1))))return false;(o.sk=o.sk||[]).push(id);return true;},
 look(o){const T=o&&PTR[RG.tk(o)];if(!T||!o.sk||!o.sk.length)return '';const top=T.br.find(b=>o.sk.includes(b.id+'3'));if(top)return top.lk; /* a branch's last skill sets the look */let best='',bn=0;for(const b of T.br){const n=o.sk.filter(s=>s[0]===b.id).length;if(n>bn||(n===bn&&n&&o.sk.lastIndexOf(o.sk.filter(s=>s[0]===b.id).pop())>o.sk.lastIndexOf(o.sk.filter(s=>s[0]===(T.br.find(x=>x.lk===best)||{}).id).pop()))){best=b.lk;bn=n;}}return best;}, /* the branch with the most picks (a tie goes to the one picked last) */
 plv:o=>o?PLX.filter(t=>(o.x||0)>=t).length:1, /* its level */
 plt:L=>L<=5?PLX[L-1]:28+14*(L-5)+(L-5)*(L-4), /* XP for level L; past 5 each level needs two more XP than the last (v1.112.1; v1.169 the user: pets levelled too fast, 3/8/16/28 then 42, 58, 76...) */
 pld:o=>{if(!o)return 1;let L=RG.plv(o);if(L<5)return L;const x=o.x||0;while(x>=RG.plt(L+1))L++;return L;}, /* the level shown (v1.112.1, the user's ask): keeps counting past 5 to show how long the pet has been held; the perks stop at 5 (plv) */
 pl:(R,k)=>RG.plv(RG.pob(R,k)),
 pxp(R,o,n){if(!o||!PLK[o.id])return;const a=RG.pld(o);o.x=(o.x||0)+n*(RG.has(R,'alpha')?3:RG.has(R,'collar')?2:1)*(R.jarId==='kennel'?2:1);const b=RG.pld(o);if(b>a)(R.lvq=R.lvq||[]).push({id:o.id,lv:b});}, /* add XP, queue a level-up for the engine to show */
 fuK(f){const k=[f.k==='tl'?'tl':'ch'];if(SDF.includes(f.id))k.push('sd');return k;}, /* the shop crates that offer this fusion (v1.43): Charm Crate a charm fusion, Tool Crate a tool fusion, Seed Crate one with a seed half */
 fusable(R){const o=[],hasT=id=>R.tl.some(t=>t.id===id);for(const id in CH){const f=CH[id].fu;if(f&&!PF.lk('fu.'+id)&&f.every(x=>RG.has(R,x)))o.push({id,k:'ch',a:CH[f[0]].n,b:f.slice(1).map(x=>CH[x].n).join('</b> + <b>')});}
  for(const id in TL){const f=TL[id].fu;if(f&&!PF.lk('fu.'+id)&&hasT(f[0])&&RG.has(R,f[1]))o.push({id,k:'tl',a:TL[f[0]].n,b:CH[f[1]].n});}return o;},
 /* make it: both halves go, the fusion takes the first half's place. A charm fusion keeps what its halves had grown */
 fuse(R,id,fv){const c=CH[id],t=TL[id];if(c&&c.fu){const row=c.o?R.or:R.ch,at=x=>R.ch.includes(x)?R.ch:R.or,ps=c.fu.map(x=>RG.has(R,x));if(ps.some(x=>!x))return false;const k=ps.find(x=>at(x)===row);if(!k)return false;const v=ps.reduce((s,x)=>s+(x.v||0),0),e=ps.slice(1).reduce((s,x)=>edB(s,x.e),ps[0].e),n={id},px=Math.max(...ps.map(x=>x.x||0));if(v)n.v=v;if(e)n.e=e;if(ps.some(x=>x.cc))n.cc=1;if(px&&PLK[id])n.x=px;{const sk=(ps.find(x=>x.sk)||{}).sk,fo=ps.find(x=>x.fav!=null);if(sk&&PLK[id])n.sk=sk.slice();if(fo&&PLK[id])n.fav=fo.fav;}if(FUV[id])n.fv=arguments[2]||'a';else{const fp=ps.find(x=>x.fv);if(fp)n.fv=fp.fv;}let pl=0;for(const x of ps){if(x.qs)for(const h in x.qs)RG.stA(n,h,x.qs[h]-1);if(x.xpd)n.xpd=(n.xpd||0)+x.xpd;}for(const x of[k,...ps.filter(y=>y!==k)]){const L=at(x);if((x.q||1)>1&&!RG.wnt(R,x.id,id)){RG.stA(n,x.id,x.q-1,x.pd?Math.round(x.pd*(x.q-1)/x.q):0);x.q=1;}if((x.q||1)>1){x.q--;if(x.pd)x.pd=Math.round(x.pd*x.q/(x.q+1));continue;}if(!pl&&L===row){row[row.indexOf(x)]=n;pl=1;}else L.splice(L.indexOf(x),1);}if(!pl)row.push(n);return true;} /* v1.175: any number of parts (3 and 4 part Fusion Is) */ /* v1.187: a stacked half gives every copy (qs); the rest stay out only while another fusion waits for that half alone */ /* an Orchard half and a charm half make a charm in the charm's place; two Orchard halves make an Orchard item */
  if(t&&t.fu){const i=R.tl.findIndex(x=>x.id===t.fu[0]),j=R.ch.findIndex(x=>x.id===t.fu[1]);if(i<0||j<0)return false;const e=edB(R.tl[i].e,R.ch[j].e);{const pv=id==='mesh'&&R.ch[j].v;R.tl[i]=RG.tool(id,R);if(pv)R.tl[i].v=pv;}if(e)R.tl[i].e=e;if(FUV[id])R.tl[i].fv=fv||'a';R.ch.splice(j,1);return true;}return false;},
 /* ---- crates ---- */
 /* opts: {k:'ch'|'tl'|'sd'|'coin'|'fu', id, n}. kind = a shop crate of one kind. then = the screen that follows (shop or hub) */
 crate(R,tier,then,kind,lgAll){const w=RG.fwW(R,RG.miss(R)),lg=lgAll?1:kind==='ch'?CRL:kind?0:T0(tier),big=!kind&&tier!=='wood'&&!T0s(tier)&&R.tg.boss?2:0,T=CRT[tier],n=3+R.up.crowbar+big,o=[],fu=tier==='wood'&&!kind&&R.jarId!=='graft'?[]:RG.fusable(R).filter(f=>!kind||RG.fuK(f).includes(kind));for(const f of fu.sort(()=>Math.random()-.5)){if(o.length>=n)break;o.push(FUV[f.id]?{k:'fu',id:f.id,two:1}:{k:'fu',id:f.id});} /* v1.170.4 (the user): every ready fusion gets one slot, first slots first; a fusion with two forms is one card with a button for each form (it was two cards in a row) */
  const fz=RG.fz(R),all=Object.keys(CH).filter(k=>!CH[k].fu&&!fz.has(k)&&!CH[k].o&&!CH[k].dev&&!PF.lk('ch.'+k)&&!RG.full(R,k)&&!vdH(R,k)&&RG.rq(R,CH[k].req)),chs=all.filter(k=>CH[k].r<3),lgs=all.filter(k=>CH[k].r===4),tls=Object.keys(TL).filter(k=>!TL[k].fu&&!fz.has(k)&&!vdH(R,k)&&!PF.lk('tl.'+k)&&RG.tdup(R,k)&&RG.rq(R,TL[k].req)),sds=RG.sizes(R);let coin=0;
  if(!o.length&&(R.up.yin||R.up.tang)&&Math.random()<(R.up.yin?.5:0)+(R.up.tang?.5:0)){const hd=x=>CH[x]?!!RG.has(R,x):R.tl.some(t=>t.id===x),ex=x=>{const f=(CH[x]||TL[x]||{}).fu;return f?f.filter(y=>!hd(y)).flatMap(ex):[x];},yt=[...new Set([...RG.miss(R)].flatMap(ex))].filter(k=>vdH(R,k)?false:CH[k]?!fz.has(k)&&!CH[k].dev&&!PF.lk('ch.'+k)&&!RG.has(R,k)&&!RG.stT(R,k)&&(!kind||kind==='ch'):TL[k]&&!fz.has(k)&&!PF.lk('tl.'+k)&&!R.tl.some(t=>t.id===k)&&(!kind||kind==='tl'));if(yt.length){const id=yt[rint(yt.length)];o.push({k:CH[id]?(CH[id].o?'or':'ch'):'tl',id,yt:R.up.yin&&R.up.tang?1:0});for(const L of[chs,lgs,tls]){const i=L.indexOf(id);if(i>=0)L.splice(i,1);}}} /* v1.176.1: a missing half that is itself a fusion (a Fusion II's half) gives one of its own missing parts, never the fusion */ /* v1.148 Yin and Tang: 1 in 2 each (both: always), when no ready fusion leads, the first pick is the missing half of a fusion you hold half of (RG.miss, discovered or not); yt marks it for the badge, shown only with both */
  for(let g=0;o.length<n&&g<60;g++){const r=Math.random(),k=kind||(r<.4?'ch':r<.6?'tl':r<.9?'sd':'coin');
   if(k==='ch'&&lgs.length&&lg&&!o.some(x=>x.lg)&&Math.random()<lg)o.push({k,id:lgs[rint(lgs.length)],lg:1});
   else if(k==='ch'&&Math.random()<CRO){const id=RG.orPick(R,1,o.filter(x=>x.k==='or').map(x=>x.id),w)[0];if(id)o.push({k:'or',id});}
   else if(k==='ch'){const q=Math.random()*(T.r[0]+T.r[1]+T.r[2]),rar=q<T.r[0]?0:q<T.r[0]+T.r[1]?1:2,c=chs.filter(x=>CH[x].r===rar),from=c.length?c:chs;if(from.length){const id=RG.pickW(from.slice(),1,w)[0];chs.splice(chs.indexOf(id),1);o.push({k,id});}}
   else if(k==='tl'){if(tls.length){const id=RG.pickW(tls.slice(),1,w)[0];tls.splice(tls.indexOf(id),1);o.push({k,id});}}
   else if(k==='sd'){if(sds.length)o.push({k,id:sds.splice(rint(sds.length),1)[0],n:T.sd});}
   else if(!coin){coin=1;o.push({k,n:T.coin});}}
  for(const x of o)if((x.k==='ch'||x.k==='or'||x.k==='tl')&&!x.lg){const e=edR(R.up.mintc?2:1);if(e)x.e=e;} /* editions on crate picks */
  if(big)delete R.tg.boss;return{tier,then,kind:kind||null,opts:o};},
 /* why a pick can not be taken right now, or '' */
 blocked:(R,o)=>o.k==='ch'&&!NSL.includes(o.id)&&!(CH[o.id]&&CH[o.id].lvp&&RG.has(R,CH[o.id].lvp))&&!RG.rm(R,o.id)&&R.ch.length>=RG.slots(R)?'Charms full':o.k==='or'&&R.or.length>=RG.os(R)?'Orchard full':o.k==='tl'&&R.tl.length>=RG.ts(R)?'Tools full':'',
 take(R,i,f){const o=R.crate&&R.crate.opts[i];if(!o||RG.blocked(R,o))return null;RG.scGot(R,o.k,o.id);if(o.two)o.fv=f==='b'?'b':'a';if(o.k==='ch')RG.chAdd(R,o.e?{id:o.id,e:o.e}:{id:o.id});else if(o.k==='or')R.or.push(o.e?{id:o.id,e:o.e}:{id:o.id});else if(o.k==='tl'){const t=RG.tool(o.id,R);if(o.e)t.e=o.e;R.tl.push(t);}else if(o.k==='sd')R.sd[o.id]+=o.n;else if(o.k==='coin')R.coins+=o.n;else if(!RG.fuse(R,o.id,o.fv))return null;else if(RG.has(R,'root')){const a=RG.sizes(R),l=a[rint(a.length)];R.sd[l]+=2;o.root=l;} /* Rootstock */
  if(R.shop&&R.shop[o.k]&&(o.k==='ch'||o.k==='tl'||o.k==='or'))R.shop[o.k]=R.shop[o.k].map(x=>x===o.id?null:x); /* the shop was stocked before the crate opened: take that item off its shelf */
  if(R.crate.dip===1){const C=R.crate;C.dip=2;C.opts.splice(i,1);C.opts=C.opts.filter(x=>x.k!=='fu'||RG.fusable(R).some(f=>f.id===x.id));if(C.opts.length)return o;} /* Double Dip: one more */
  R.at=R.crate.then;R.crate=null;RG.crNext(R);return o;},
 crNext(R){if(R.crq&&R.at==='hub'){R.crate=RG.skCr(R,R.crq);R.crq=null;R.at='crate';}},
 leave(R){const c=R.crate;if(!c)return 0;const n=c.dip===2?0:CRT[c.tier].out;R.coins+=n;R.at=c.then;R.crate=null;RG.crNext(R);return n;},
 buyCr(R,k){const S=R.shop;k=k||S.cr;if(!k||!RG.crK(S).includes(k))return false;const p=RG.crCost(R,k);if(RG.poor(R,p))return false;RG.pay(R,p);RG.clrX(R,'cr',k);if(S.crs){S.crs=S.crs.filter(x=>x!==k);S.cr=S.crs[0]||null;}else S.cr=null;R.crate=RG.crate(R,'wood','shop',k);R.at='crate';return true;},
 crK:S=>S.crs||(S.cr?[S.cr]:[]), /* the crates on the shop's shelf */
 /* v1.179 usables */
 bagN:R=>Object.values(R.bag||{}).reduce((a,b)=>a+b,0),
 bagMx:R=>BAGN+(R.up&&R.up.tote||0),usMx:(R,k)=>USB[k].mx+(R.up&&R.up.tote||0), /* pockets, and the most of one usable (Tote Bag: 1 more of each) */
 usOk:(R,k)=>((R.bag||{})[k]||0)<RG.usMx(R,k)&&!(k==='skv'&&RG.hz(R,'hpass')),
 usPick:R=>{if(R.tut||R.depth===1&&R.jar===1)return null;const C=Object.keys(USB).filter(k=>USB[k].b&&!PF.lk('us.'+k)&&RG.usOk(R,k)&&!(R.cts||[]).includes(k)&&RG.bAh(R).some(b=>USB[k].b.includes(b)));if(C.length&&Math.random()<CTP){const k=C[rint(C.length)];(R.cts=R.cts||[]).push(k);return k;}
  if(Math.random()>=USP)return null;const a=Object.keys(USB).filter(k=>!USB[k].b&&!USB[k].jk&&!PF.lk('us.'+k)&&RG.usOk(R,k)&&!(k==='evict'&&R.stake<4));return a.length?RG.pickW(a,1,k=>UPW[USB[k].r])[0]:null;},
 bAh:R=>[R.jar<2?RG.mid(R):null,RG.boss(R)].filter(b=>b&&!BOSS[b].fin), /* the bosses still to come at this depth, not a final boss */
 stnT:(b,n)=>n<1?'Waking up.':`${b==='collect'?'Asks for one size smaller':'Does nothing'} for ${n} more drop${n>1?'s':''}.`, /* a stunned boss's line, n drops to go */
 /* every item on the shop's shelves: {k, i, x (what R.shop.clr calls it), id, p, no (why it can not be bought, coins aside)} */
 shL(R){const S=R.shop,o=[],add=(k,i,x,id,p,no)=>o.push({k,i,x,id,p,no:no||''});if(!S)return o;S.ch.forEach((id,i)=>id&&add('ch',i,i,id,RG.pr(R,'ch',i),R.ch.length>=RG.slots(R)&&!(CH[id].lvp&&RG.has(R,CH[id].lvp))&&!RG.rm(R,id)||RG.full(R,id)?'Charms full':''));(S.or||[]).forEach((id,i)=>id&&add('or',i,i,id,RG.pr(R,'or',i),R.or.length>=RG.os(R)?'Orchard full':''));S.tl.forEach((id,i)=>id&&add('tl',i,i,id,RG.pr(R,'tl',i),R.tl.length>=RG.ts(R)?'Tools full':''));S.up.forEach((id,i)=>id&&add('up',i,id,id,RG.upCost(R,id),RG.upOk(R,id)?'':'Not now'));S.sd.forEach((l,i)=>l&&add('sd',i,l,l,RG.sdCost(R,l)));RG.crK(S).forEach((k,i)=>add('cr',i,k,k,RG.crCost(R,k)));if(S.us)add('us',0,S.us,S.us,RG.usCost(R,S.us),RG.bagN(R)-1>=RG.bagMx(R)||!RG.usOk(R,S.us)?'Bag full':'');return o;},
 shFl(R,e){const S=R.shop,s=S.sale;if(s!==e.k+e.i)return e.p;S.sale=null;const p=RG.pr(R,e.k,e.i);S.sale=s;return p;}, /* an item's price without Sale Rack's half */
 usClr(R,k,x){const e=RG.shL(R).find(e=>e.k===k&&String(e.x)===String(x));if(!e||!e.p||R.shop.clr||!RG.usUse(R,'clear'))return false;R.shop.clr={k,x:e.x};return true;},
 usIou(R,k,x){const e=RG.shL(R).find(e=>e.k===k&&String(e.x)===String(x));if(!e||e.no||e.p<=R.coins||!RG.usUse(R,'iou'))return null;const n=e.p-R.coins;R.coins+=n;R.iou=(R.iou||0)+n;return e;}, /* lends what is missing; the caller buys it at once */
 emp:R=>Math.max(0,RG.slots(R)-R.ch.length), /* empty charm slots (Breathing Room) */
 cuK:id=>RG.scr(id)&&CH[id].r<3&&!CH[id].fu&&!PLK[id], /* what Cuttings can copy: a scoring charm that is no pet, Legendary, Cursed or fused one */
 cuC:R=>{const c=R.ch.find(o=>o.id==='cutting');return c&&c.cut&&R.ch.find(o=>o.id===c.cut)||null;}, /* the charm it copies. Sold, fused or gone: nothing, until the next pick */
 cuP:(R,i)=>{const c=R.ch.find(o=>o.id==='cutting'),o=R.ch[i];if(!c||!o||!RG.cuK(o.id)||c.cut===o.id)return false;c.cut=o.id;return true;},
 scr:id=>!!(CH[id].chip||CH[id].add||CH[id].x), /* a charm that scores: what Carbon Copy can copy */
 usCpy(R,i){const c=R.ch[i];if(!c||c.cc||!RG.scr(c.id)||R.ch.some(x=>x.cc)||!RG.usUse(R,'copy'))return false;c.cc=1;return true;},
 usEv(R,i){const c=R.ch[i];if(!c||!c.ns||!RG.usUse(R,'evict'))return false;delete c.ns;return true;},
 usGlu(R,id,f){if(!RG.fusable(R).some(x=>x.id===id)||!(R.bag&&R.bag.glue>0)||!RG.fuse(R,id,f))return false;RG.usUse(R,'glue');return true;},
 usDip(R){const C=R.crate;if(!C||C.dip||C.opts.length<2||!RG.usUse(R,'dip'))return false;C.dip=1;return true;}, /* C.dip: 1 = two to take, 2 = one of them taken */
 usCost:(R,k)=>RG.clr(R,'us',k,RG.cost(R,USB[k].c)),
 buyUs(R){const k=R.shop.us,p=k&&RG.usCost(R,k);if(!k||RG.poor(R,p)||RG.bagN(R)>=RG.bagMx(R)||!RG.usOk(R,k))return false;RG.pay(R,p);RG.scGot(R,'us',k);RG.clrX(R,'us',k);R.bag[k]=(R.bag[k]||0)+1;R.bgu=1;R.shop.us=null;return true;},
 usUse(R,k){if(!(R.bag&&R.bag[k]>0))return false;if(--R.bag[k]<=0)delete R.bag[k];return true;},
 usV:k=>Math.max(1,Math.floor(USB[k].c/2)),usSell(R,k){if(!R.up.scalp||!RG.usUse(R,k))return 0;const v=RG.usV(k);R.coins+=v;if(!USB[k].b&&!USB[k].jk)RG.scSold(R,'us',{id:k});return v;}, /* v1.223 Unfair Scalper: an item in the bag sells for half its price */
 /* ---- v1.223 the Scalper (scalper.js has his face): R.scp = {k the stop he was rolled for, v what he has there, sold what was sold this run, seen what was shown and not taken ('kind:id' to its edition), m times met, bl drops left at the last boss, u counter} ----
    k is ch, or, tl, up or us. A visit v = {s: [{k, o (the item), p (his price), y (its number in sold: yours), x (bought)}], n bought, lim the most he sells, m met, dn he left} */
 scNew:()=>({k:'',v:null,sold:[],seen:{},m:0,bl:0,u:0}),
 scSee(R,k,id,e){if(R.tut||!id||!R.scp||!['ch','or','tl','up','us'].includes(k)||k==='up'&&UPG[id].now||k==='us'&&USB[id].b)return;R.scp.seen[k+':'+id]=e||0;},
 scGot(R,k,id){if(R.scp)delete R.scp.seen[k+':'+id];},
 scSold(R,k,o){const S=R.scp;if(!S||R.tut)return;const c=JSON.parse(JSON.stringify(o));for(const f of['cc','brk','ns','pd','q'])delete c[f];S.sold.push({k,o:c,u:++S.u});if(S.sold.length>24)S.sold.shift();},
 scR:(k,id)=>k==='ch'||k==='or'?CH[id].r:k==='tl'?TL[id].fu?3:1:k==='up'?UPG[id].r||0:USB[id].r, /* its rarity: a tool has none and counts as Uncommon */
 scX:g=>g.k==='tl'?TL[g.o.id]:g.k==='up'?UPG[g.o.id]:g.k==='us'?USB[g.o.id]:CH[g.o.id],
 /* can he offer it: it still exists, was not voided, and there is a use for it */
 scOk(R,k,id,fz){if(vdH(R,id))return false;if(k==='us')return !!USB[id]&&!USB[id].b&&!USB[id].jk&&RG.usOk(R,id);if(k==='up')return !!UPG[id]&&!UPG[id].now&&(id==='belt'?RG.ts(R)<RG.tsMax(R):!UPG[id].max||R.up[id]<UPG[id].max);if(k==='tl')return !!TL[id]&&!fz.has(id)&&RG.tdup(R,id);return !!CH[id]&&!fz.has(id)&&(k==='or'?!RG.has(R,id):!RG.full(R,id));},
 /* his price: the shop's, plus 1 to 5 by rarity, 1 for every 15 coins held (3 at most) and 1 if the last boss left 8 drops or more, never over double */
 scPr(R,k,o){const X=RG.scX({k,o}),c=k==='up'?X.c+R.up[o.id]*2:X.c+(k==='us'?0:ed$(o.e)),b=RG.cost(R,k==='ch'||k==='or'?Math.max(c,RG.sv(R,o)):c),q=[1,2,3,4,4,3,5][RG.scR(k,o.id)]||1;return Math.min(b*2,b+q+Math.min(3,Math.floor(Math.max(0,R.coins)/15))+(R.scp.bl>=8?1:0));},
 scGoods(R){const S=R.scp,fz=RG.fz(R),rk=(k,id)=>[0,1,2,3,4,2,5][RG.scR(k,id)]||0,key=(k,id)=>k+':'+id,got=new Set(),sh=R.shop&&R.shK===R.depth+'.'+R.jar?R.shop:null,on=(k,id)=>!!sh&&(k==='us'?sh.us===id:(sh[k]||[]).includes(id));
  const A=S.sold.slice().reverse().filter(q=>{const z=key(q.k,q.o.id);if(got.has(z)||!RG.scOk(R,q.k,q.o.id,fz))return false;got.add(z);return true;}).map((q,i)=>({q,i})).sort((a,b)=>rk(b.q.k,b.q.o.id)-rk(a.q.k,a.q.o.id)||a.i-b.i).slice(0,4).map(({q})=>({k:q.k,o:q.o,y:q.u}));
  const B=Object.keys(S.seen).filter(z=>!got.has(z)).map(z=>{const i=z.indexOf(':');return{k:z.slice(0,i),id:z.slice(i+1),e:S.seen[z]};}).filter(q=>RG.scOk(R,q.k,q.id,fz)&&(!CH[q.id]||q.k!=='ch'&&q.k!=='or'||RG.rq(R,CH[q.id].req))&&(q.k!=='tl'||RG.rq(R,TL[q.id].req))).map(q=>({q,w:Math.random()+rk(q.k,q.id)-(on(q.k,q.id)?100:0)})).sort((a,b)=>b.w-a.w).slice(0,4-A.length).map(({q})=>({k:q.k,o:q.e?{id:q.id,e:q.e}:{id:q.id}})); /* the rarest first, in a random order among equals; what is still on this stop's shelf comes last */
  const s=[...A,...B];if(!s.length)return null;for(const g of s)g.p=RG.scPr(R,g.k,g.o);return{s,n:0,lim:A.length?4:3};}, /* what was yours can all be bought back; with nothing of yours he sells 3 of the 4 */
 /* v1.263.3 (the user: 1 stop in 12 each was too often, it lost its magic): one roll a depth for all the map's characters together, 1 in WHOD that somebody comes. Then which of its three stops (never the first of a run) and who, all as likely; one with nothing to sell or to take gives his place to the next. Who is at this stop: 'scp', 'reg', 'swin' or '' */
 whoAt(R){const q=RG.at(R,'who|'+R.depth,()=>{if(Math.random()*WHOD>=1)return null;const j=R.depth===1?1+rint(2):rint(3),w=['scp','reg','swin'],i=rint(3),n=rint(2);return{j,w:[w[i],w[(i+1+n)%3],w[(i+2-n)%3]]};});if(!q||q.j!==R.jar)return'';return q.w.find(w=>w==='reg'||(w==='swin'?RG.swCh(R).length:RG.scAt(R)))||'';},
 scAt:R=>RG.at(R,'scp|'+R.depth+'|'+R.jar,()=>RG.scGoods(R)), /* the Scalper's goods at this stop, null with nothing to sell */
 /* the hub asks once a stop (f: he is there, for the dev panel) */
 scRoll(R,f){const S=R.scp,k=R.depth+'.'+R.jar;if(!S||R.tut)return null;if(S.k===k&&!f)return S.v;S.k=k;S.v=f||RG.whoAt(R)==='scp'?RG.scAt(R):null;return S.v;},
 /* why it can not be bought (coins aside), or '' */
 scNo(R,g){const V=R.scp.v;if(g.x)return'Sold.';if(V.n>=V.lim)return'He sells '+V.lim+' at most.';return RG.itNo(R,g);},
 itAdd(R,k,o){const id=o.id;if(k==='ch')RG.chAdd(R,o);else if(k==='or')R.or.push(o);else if(k==='tl'){o.c=RG.need(R,id);R.tl.push(o);}else if(k==='us'){R.bag[id]=(R.bag[id]||0)+1;R.bgu=1;}else{R.up[id]++;if(id==='whet')for(const t of R.tl)t.c=Math.min(t.c,RG.need(R,t.id));}}, /* puts item o in its row, its bag pocket or among the upgrades */
 itNo(R,g){const id=g.o.id;if(g.k==='us')return RG.bagN(R)>=RG.bagMx(R)?'Your bag is full.':RG.usOk(R,id)?'':'You can hold no more of these.';if(g.k==='up')return RG.scOk(R,'up',id)?'':'You have this already.';if(g.k==='ch'?RG.full(R,id):g.k==='or'?RG.has(R,id):!RG.tdup(R,id))return'You have this already.';const b=RG.blocked(R,{k:g.k,id});return b?b+'.':'';}, /* why the run can not hold item g ({k, o}), or '' */
 scFull:(R,g)=>/full\.$/.test(RG.scNo(R,g))&&g.k!=='us', /* its row is full: one of yours can be swapped for it */
 scBuy(R,i){const S=R.scp,V=S&&S.v,g=V&&V.s[i];if(!g||R.coins<g.p||RG.scNo(R,g))return null;RG.pay(R,g.p);const id=g.o.id,o=JSON.parse(JSON.stringify(g.o));if(g.k!=='up'&&g.k!=='us')o.pd=g.p;
  RG.itAdd(R,g.k,o);
  g.x=1;V.n++;if(g.y)S.sold=S.sold.filter(q=>q.u!==g.y);RG.scGot(R,g.k,id);if(R.shop&&(g.k==='us'?R.shop.us===id:R.shop[g.k])){if(g.k==='us')R.shop.us=null;else if(!(CH[id]&&CH[id].st))R.shop[g.k]=R.shop[g.k].map(x=>x===id?null:x);}return g;},
 /* ---- Spanna and Dodgy (npc.js has their visits): R.npc = {k the stop it was rolled for, v who is there, m {who: times met this run}} ----
    v = {w who, m met, dn they left, ...}. Spanna: s the 3 things in his esky [{k, o, x taken, r the Rare}], n taken. Dodgy: st 0 choosing, 1 the cups are out: id the charm, sp the speed (0 to 2), sw the swaps, c the cup it ends under; 2 played: win, got the charm handed back */
 npNew:()=>({k:'',v:null,m:{}}),
 /* the hub asks once a stop, after scRoll: whoAt says who, never two characters at one stop (f: he is there, for the dev panel) */
 npRoll(R,f){const N=R.npc,k=R.depth+'.'+R.jar;if(!N||R.tut)return null;if(N.k===k&&!f)return N.v;N.k=k;const sc=R.scp&&R.scp.v&&!R.scp.v.dn;
  if(f&&R.scp)R.scp.v=null;const w=f||(sc?'':RG.whoAt(R));N.v=RG.at(R,'npc|'+k,()=>w==='reg'?RG.regIn(R):w==='swin'&&RG.swCh(R).length?{w,st:0}:null);return N.v;},
 npMet(R){const N=R.npc,v=N&&N.v;if(!v||v.m)return;v.m=1;N.m[v.w]=(N.m[v.w]||0)+1;rgEv(R,'npc',{w:v.w});},
 jkN:R=>Object.keys(R.bag||{}).reduce((a,k)=>a+(USB[k]&&USB[k].jk?R.bag[k]:0),0),
 regGum:R=>R.or.some(o=>['gumt','bushg','sanct'].includes(o.id)),
 /* what is in the esky: 2 things of different kinds from a shop stocked for this run (a copy: the real shop is left alone) and a piece of junk. With Gum Tree in the Orchard one of the two is a Rare */
 regIn(R){const C=JSON.parse(JSON.stringify(R)),S=RG.stock(C),fz=RG.fz(R),s=[],P={ch:S.ch,or:S.or,tl:S.tl,us:[S.us]},has=(k,id)=>s.some(g=>g.k===k&&g.o.id===id),kd=['ch','or','tl','us'].map(k=>[Math.random(),k]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);
  if(RG.regGum(R)){const L=Object.keys(CH).filter(k=>CH[k].r===2&&!CH[k].fu&&!CH[k].dev&&!PF.lk('ch.'+k)&&!fz.has(k)&&!vdH(R,k)&&(CH[k].o?!RG.has(R,k):!RG.full(R,k))&&RG.rq(R,CH[k].req));if(L.length){const id=L[rint(L.length)];s.push({k:CH[id].o?'or':'ch',o:{id},r:1});}}
  for(const again of[0,1])for(const k of kd){if(s.length>1)break;if(!again&&s.some(g=>g.k===k))continue;const L=(P[k]||[]).filter(id=>id&&!has(k,id));if(L.length)s.push({k,o:{id:L[rint(L.length)]}});}
  const J=Object.keys(USB).filter(k=>USB[k].jk),F=J.filter(k=>RG.usOk(R,k));if(F.length)s.push({k:'us',o:{id:F[rint(F.length)]}});return s.length?{w:'reg',s:s.map(g=>[Math.random(),g]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]),n:0}:null;},
 regTake(R,i){const V=R.npc&&R.npc.v,g=V&&V.w==='reg'&&!V.dn&&V.s[i];if(!g||g.x||V.n||RG.itNo(R,g))return null;RG.itAdd(R,g.k,g.k==='tl'?RG.tool(g.o.id,R):{...g.o});g.x=1;V.n=1;RG.scGot(R,g.k,g.o.id);const S=R.shop;if(S){if(g.k==='us'){if(S.us===g.o.id)S.us=null;}else if(S[g.k]&&!(CH[g.o.id]&&CH[g.o.id].st))S[g.k]=S[g.k].map(x=>x===g.o.id?null:x);}return g;},
 /* Dodgy: the charms he takes (Common to Rare, not a fusion, a stack of 2 or more, a level of a school or one that can not be sold, and he needs another of its rarity to give back) */
 swCh:R=>R.ch.filter(o=>{const c=CH[o.id];return c&&!c.fu&&(o.q||1)<2&&!o.qs&&c.r<3&&!o.ns&&!NSL.includes(o.id)&&!/^(tsh|hvig)/.test(o.id)&&o.e!=='a'&&RG.swNew(R,o.id).length;}),
 swNew(R,id){const fz=RG.fz(R);return Object.keys(CH).filter(k=>k!==id&&!CH[k].fu&&!CH[k].o&&!CH[k].dev&&!CH[k].st&&!CH[k].lvp&&CH[k].r===CH[id].r&&!PF.lk('ch.'+k)&&!RG.has(R,k)&&!fz.has(k)&&!vdH(R,k)&&RG.rq(R,CH[k].req));},
 swOk:(o,sp)=>edB(o.e,'cja'[sp])!==(o.e||''), /* a speed that would not better the edition it has is not offered */
 /* the cups go round: SWNP swaps, a = the cup it goes under, c = where that cup ends. The charm stays in its row until a cup is picked, so nothing is lost if the game closes */
 swGo(R,id,sp){const V=R.npc&&R.npc.v,o=R.ch.find(c=>c.id===id);if(!V||V.w!=='swin'||V.st||V.dn||!o||!RG.swCh(R).includes(o)||!RG.swOk(o,sp))return false;
  RG.at(R,'swin|'+R.depth+'.'+R.jar,()=>{V.a=rint(3);let c=V.a,l=-1;V.sw=[];for(let i=0;i<SWNP[sp];i++){let p=rint(3);if(p===l)p=(p+1+rint(2))%3;l=p;const q=[[0,1],[1,2],[0,2]][p];V.sw.push(rint(2)?q:[q[1],q[0]]);c=c===q[0]?q[1]:c===q[1]?q[0]:c;}V.c=c;const L=RG.swNew(R,id);V.n=L[rint(L.length)];});V.id=id;V.sp=sp;V.st=1;return true;},
 /* cup p is lifted: found, the charm gets the edition, else V.n takes its place in the row */
 swEnd(R,p){const V=R.npc&&R.npc.v;if(!V||V.w!=='swin'||V.st!==1)return false;V.st=2;V.p=p;V.win=p===V.c?1:0;const i=R.ch.findIndex(c=>c.id===V.id);if(i<0)return true;const o=R.ch[i];if(V.win)o.e=edB(o.e,'cja'[V.sp]);else{RG.scSold(R,'ch',o);R.ch[i]={id:V.n};RG.scGot(R,'ch',V.n);if(R.shop&&R.shop.ch)R.shop.ch=R.shop.ch.map(x=>x===V.n?null:x);}return true;},
 usPck(R,k){const S=R.shop;if(!S||!S.cr||S.crs||!CRP[k]||!RG.usUse(R,'pick'))return false;if(S.clr&&S.clr.k==='cr')S.clr.x=k;S.cr=k;S.cpk=1;return true;}, /* Picker's Choice: the shop's crate becomes the kind picked */
 usRst(R){const S=R.shop;if(!S||!S.cr||S.crs||!RG.usUse(R,'rst'))return false;S.crs=Object.keys(CRP);S.cr=S.crs[0];S.cro=1;return true;}, /* Early Restock: every crate on the shelf, 20% off */
 /* Voided Voucher on a shop card: the item never turns up again, a new one of the same kind takes its slot (the slot keeps its edition, ticket and sale; a held Layaway item is let go) */
 vdSh(R,k,i){const S=R.shop,id=S&&S[k]&&S[k][i];if(!id||!['ch','or','tl'].includes(k)||!RG.usUse(R,'void'))return false;R.vd.push(id);const w=RG.fwW(R,RG.miss(R)),fz=RG.fz(R),on=S[k].filter(Boolean);let n=null;
  if(k==='ch'){const left=Object.keys(CH).filter(x=>!CH[x].fu&&!CH[x].o&&CH[x].r<3&&!CH[x].dev&&!PF.lk('ch.'+x)&&!RG.full(R,x)&&!fz.has(x)&&!on.includes(x)&&!vdH(R,x)&&RG.rq(R,CH[x].req));if(left.length){const r=Math.random(),tt=R.gt||0,rar=Math.min(R.srr?1:2,r<.7-.075*tt?0:r<.985-.006*tt?1:2),c=left.filter(x=>CH[x].r===rar);n=RG.pickW(c.length?c:left,1,w)[0];if(CH[n].r===2)R.srr=1;}}
  else if(k==='or')n=RG.orPick(R,1,on,w,1)[0]||null;
  else n=RG.pickW(Object.keys(TL).filter(x=>!TL[x].fu&&!fz.has(x)&&!on.includes(x)&&!vdH(R,x)&&!PF.lk('tl.'+x)&&RG.tdup(R,x)&&RG.rq(R,TL[x].req)),1,w)[0]||null;
  S[k][i]=n;if(S.lp&&S.lp.key===k+i){S.lp=null;R.lay=null;}return true;},
 /* Voided Voucher on a crate pick (not a fusion): a new pick of the same kind from the same crate */
 vdCr(R,i){const C=R.crate,o=C&&C.opts[i];if(!o||!['ch','or','tl'].includes(o.k)||!RG.usUse(R,'void'))return false;R.vd.push(o.id);const w=RG.fwW(R,RG.miss(R)),fz=RG.fz(R),on=C.opts.map(x=>x.id),T=CRT[C.tier]||CRT.wood;let n=null;
  if(o.k==='ch'){const all=Object.keys(CH).filter(x=>!CH[x].fu&&!fz.has(x)&&!CH[x].o&&!CH[x].dev&&!PF.lk('ch.'+x)&&!RG.full(R,x)&&!on.includes(x)&&!vdH(R,x)&&RG.rq(R,CH[x].req)),rar=o.lg?4:C.tier==='curse'?5:(q=>q<T.r[0]?0:q<T.r[0]+T.r[1]?1:2)(Math.random()*(T.r[0]+T.r[1]+T.r[2])),c=all.filter(x=>CH[x].r===rar),from=c.length?c:all.filter(x=>CH[x].r<3);if(from.length)n=RG.pickW(from,1,w)[0];}
  else if(o.k==='or')n=RG.orPick(R,1,on,w)[0]||null;
  else n=RG.pickW(Object.keys(TL).filter(x=>!TL[x].fu&&!fz.has(x)&&!on.includes(x)&&!vdH(R,x)&&!PF.lk('tl.'+x)&&RG.tdup(R,x)&&RG.rq(R,TL[x].req)),1,w)[0]||null;
  if(!n){C.opts.splice(i,1);return true;}const x={k:o.k,id:n};if(o.lg&&CH[n].r===4)x.lg=1;else{const e=edR(R.up.mintc?2:1);if(e)x.e=e;}C.opts[i]=x;return true;},
 /* Skip Voucher: take the scribbled ticket in place of the first */
 skipV(R,id){if(!R.sk||R.sk.length<2||R.sk[1]!==id||!RG.usUse(R,'skv'))return false;R.sk=[id];return RG.skipTake(R,id);},
 /* skip jar 1 or 2 of a depth: no payout, no shop, and a pick of 2 skip rewards (v1.147: the wooden crate is one of the pool, no longer always offered) */
 /* the skip rewards on offer, drawn ahead per depth so the map can show them (v1.38): R.sr[depth] = [jar 1's pair, jar 2's pair], by weight SKR.w */
 skP:()=>Object.keys(SKR).filter(k=>!SKR[k].x),
 srw(R,d=R.depth){if(!R.sr)R.sr={};if(!Array.isArray((R.sr[d]||[])[0])){const pk=ex=>{const a=RG.skP().filter(k=>!ex.includes(k)),t=a.reduce((n,k)=>n+SKR[k].w,0);let q=rint(1000)/1000*t;for(const k of a)if((q-=SKR[k].w)<0)return k;return a[0];},one=()=>{const a=pk([]);return[a,pk([a])];};R.sr[d]=[one(),one()];}return R.sr[d];},
 skH:(R,k)=>k==='detour'?!!BOSS[RG.boss(R)].fin:k==='curse'?!Object.keys(CH).some(id=>CH[id].r===5&&!PF.lk('ch.'+id)&&!R.ch.some(c=>c.id===id)):SKR[k].u>0&&R.tg[k]>0, /* v1.156 a Cursed Crate with nothing left to offer is swapped too */ /* held already: a pick that would only refill it is swapped for the next one along */
 skO(R){const P=RG.skP(),o=[];for(const pre of RG.srw(R)[R.jar]||[]){const i=P.indexOf(pre);for(let n=0;n<P.length;n++){const x=P[(i+n)%P.length];if(!RG.skH(R,x)&&!o.includes(x)){o.push(x);break;}}}return o.length?o:['crate'];}, /* what skipping the current jar offers: the drawn pair, a held one swapped for the next along, so the map and the hub can name them */
 skip(R){if(R.jar>1||RG.jarCfg(R).boss)return false;R.sk=RG.skO(R);R.jar++;R.skn=(R.skn||0)+1;for(const k of['tnote','dayoff']){const tn=RG.has(R,k);if(tn){tn.v=+((tn.v||0)+CH[k].g).toFixed(2);if(k==='dayoff')tn.xd=3;}}R.coins+=R.up.road*3;RG.offer(R);R.at='skip';return true;},
 rareC(R){const w=RG.fwW(R,RG.miss(R)),fz=RG.fz(R),ok=k=>!CH[k].fu&&!fz.has(k)&&!CH[k].o&&!CH[k].dev&&!PF.lk('ch.'+k)&&!RG.full(R,k)&&!vdH(R,k)&&RG.rq(R,CH[k].req),rs=Object.keys(CH).filter(k=>ok(k)&&CH[k].r===2),lgs=Object.keys(CH).filter(k=>ok(k)&&CH[k].r===4),o=[];
  for(const id of RG.pickW(rs.slice(),Math.min(rs.length,3+R.up.crowbar),w))o.push({k:'ch',id});for(const x of o){const e=edR(R.up.mintc?2:1);if(e)x.e=e;}if(lgs.length&&Math.random()<SKL){const x={k:'ch',id:lgs[rint(lgs.length)],lg:1};if(o.length)o[rint(o.length)]=x;else o.push(x);}return{tier:'rare',then:'hub',kind:null,opts:o};}, /* Rare Find: Rare charms only, one chance (SKL) that one of them is a Legendary */
 skA(R,id){if(id==='detour')RG.bribe(R);else if(id==='dbl')R.coins+=Math.min(20,Math.max(0,R.coins));else R.tg[id]=(R.tg[id]||0)+SKR[id].u;}, /* a skip reward that is not a crate, applied */
 curC(R){const ok=k=>CH[k].r===5&&!PF.lk('ch.'+k)&&!R.ch.some(c=>c.id===k)&&!vdH(R,k),cs=Object.keys(CH).filter(ok),o=[];for(const id of RG.pickW(cs.slice(),Math.min(cs.length,3+R.up.crowbar),()=>1))o.push({k:'ch',id});return{tier:'curse',then:'hub',kind:null,opts:o};}, /* v1.156 Cursed Crate: 3 Cursed charms you do not hold */
 skCr:(R,t)=>t==='rare'?RG.rareC(R):t==='curse'?RG.curC(R):RG.crate(R,'wood','hub'),
 skipTake(R,id){const both=id==='both';if(!R.sk||(both?!RG.hz(R,'hpass'):!R.sk.includes(id)||id!==R.sk[0]&&!RG.hz(R,'hpass')))return false; /* v1.162 (the user): only the first ticket can be taken; the second is scribbled out until Hall Pass, which takes both */const a=both?R.sk.slice():[id],cr=[];R.sk=null;R.at='hub';for(const k of a){if(k==='crate')cr.push('wood');else if(k==='rare'||k==='curse')cr.push(k);else RG.skA(R,k);}if(cr.length){R.crate=RG.skCr(R,cr[0]);R.crq=cr[1]||null;R.at='crate';}return true;}, /* v1.147 Hall Pass: 'both' takes every ticket; a second crate waits in R.crq and opens when the first is closed */
 sv:(R,o,tl)=>{const c=(tl?TL:CH)[o.id].c+((o.q||1)>1?0:ed$(o.e)), /* v1.189: a stack keeps the best edition of its copies, and it sells with the last one */v=tl?RG.sellV(R,c):RG.sellV(R,c,CH[o.id].r);const pd=o.pd!=null?o.pd/(o.q||1):null;let xs=0;if(o.qs){let h=0,f=0;for(const k in o.qs){h+=(o.qs[k]-1)*Math.floor(CH[k].c/2);f+=(o.qs[k]-1)*RG.sellV(R,CH[k].c,CH[k].r);}xs=Math.max(h,Math.min(f,o.xpd||0));} /* v1.187 the copies in a fusion past the first sell with it */return(pd!=null&&v>Math.floor(c/2)?Math.max(Math.floor(c/2),Math.min(v,pd)):v)+xs+(o.id==='rainy'?o.v||0:0);},svA:R=>R.ch.reduce((a,o)=>a+(o.ns?0:RG.sv(R,o)),0), /* sell value of an owned item, edition included. v1.144.7: a full-price sell (Haggler, Legendary) never pays more than the item cost (o.pd), so a Sale Rack or Coupon buy cannot be sold at a profit */
 se:(R,k,i)=>R.shop&&R.shop.ed&&R.shop.ed[k+i]||'', /* the edition of shop offer k (ch, or, tl) at i */
 pr:(R,k,i)=>{const id=R.shop[k][i],S=R.shop,cl=S.clr&&S.clr.k===k&&S.clr.x===i;if(R.wwA)return 0;if(S.lp&&S.lp.key===k+i)return RG.clr(R,k,i,S.lp.p);const p=RG.cost(R,(k==='tl'?TL:CH)[id].c+(S.fe&&S.fe[k+i]?0:ed$(RG.se(R,k,i))));return cl?RG.clr(R,k,i,p): S.sale===k+i?Math.ceil(p/2):p;}, /* v1.137: Wishing Well armed, Layaway's held price, Sale Rack's half price */
 bought:(R,k,i)=>{RG.clrX(R,k,i);const S=R.shop,f=S.fe&&S.fe[k+i];if(f&&S.tk&&S.tk[f]>0){S.tk[f]--;delete S.fe[k+i];S.tkb=S.tkb||{};S.tkb[f]=(S.tkb[f]||0)+1;}if(S.lp&&S.lp.key===k+i){R.lay=null;S.lp=null;}if(S.sale===k+i)S.sale=null;if(R.wwA){R.wwA=0;R.wwU=1;}}, /* its price */
 buy(R,i){const id=R.shop.ch[i],e=RG.se(R,'ch',i),p=id&&RG.pr(R,'ch',i);if(!id||RG.poor(R,p)||R.ch.length>=RG.slots(R)&&!(CH[id].lvp&&RG.has(R,CH[id].lvp))&&!RG.rm(R,id)||RG.full(R,id))return false;RG.pay(R,p);RG.scGot(R,'ch',id);RG.bought(R,'ch',i);{const ns=R.shop.ns&&R.shop.ns['ch'+i],o=e?{id,e,pd:p}:{id,pd:p};if(ns){o.ns=1;delete R.shop.ns['ch'+i];}RG.chAdd(R,o);}R.shop.ch[i]=null;return true;},
 buyUp(R,i){const id=R.shop.up[i],p=id&&RG.upCost(R,id);if(!id||RG.poor(R,p)||!RG.upOk(R,id))return null;RG.pay(R,p);RG.scGot(R,'up',id);if(R.wwA){R.wwA=0;R.wwU=1;}RG.clrX(R,'up',id);R.up[id]++;R.shop.up[i]=null;if(id==='bribe')RG.bribe(R);if(id==='whet')for(const t of R.tl)t.c=Math.min(t.c,RG.need(R,t.id));return id;},
 buySd(R,i){const l=R.shop.sd[i],p=l&&RG.sdCost(R,l);if(!l||RG.poor(R,p))return 0;RG.pay(R,p);if(R.tg.seed>0){R.shop.fsd=(R.shop.fsd||0)+1;if(--R.tg.seed<=0)delete R.tg.seed;}RG.clrX(R,'sd',l);R.sd[l]+=R.up.late&&R.depth>=5?2:1;R.shop.sd[i]=null;return l;},
 buyTl(R,i){const id=R.shop.tl[i],e=RG.se(R,'tl',i),p=id&&RG.pr(R,'tl',i);if(!id||RG.poor(R,p)||R.tl.length>=RG.ts(R)||R.tl.filter(t=>t.id===id).length>=RG.tcap(R,id))return false;RG.pay(R,p);RG.scGot(R,'tl',id);RG.bought(R,'tl',i);const t=RG.tool(id,R);if(e)t.e=e;t.pd=p;R.tl.push(t);R.shop.tl[i]=null;return true;},
 sellTl(R,i){const t=R.tl[i];if(!t)return false;R.coins+=RG.sv(R,t,1);RG.scSold(R,'tl',t);R.tl.splice(i,1);return true;},
 buyOr(R,i){const id=R.shop.or&&R.shop.or[i],e=RG.se(R,'or',i),p=id&&RG.pr(R,'or',i);if(!id||RG.poor(R,p)||R.or.length>=RG.os(R)||RG.has(R,id))return false;RG.pay(R,p);RG.scGot(R,'or',id);RG.bought(R,'or',i);R.or.push(e?{id,e,pd:p}:{id,pd:p});R.shop.or[i]=null;return true;},
 /* v1.189 swK(R, k, j, get): can item j of row k be swapped away for the new one? Tried on a copy of the run first, since the sale itself can raise the price (Coupon) or take the slot with it (Stowaway, Phoenix, Passerby), and a school with a pet in it can not go. get(copy) = buy or take on the copy */
 swK(R,k,j,get){const L=k==='ch'?R.ch:k==='or'?R.or:R.tl,o=L[j];if(!o||k==='or'&&(o.id==='school'||o.id==='sanct')&&R.sch)return false;const C=JSON.parse(JSON.stringify(R));return !!(k==='ch'?RG.sell(C,j):k==='or'?RG.sellOr(C,j):RG.sellTl(C,j))&&!!get(C);},
 swS:(R,k,i,j)=>RG.swK(R,k,j,C=>k==='ch'?RG.buy(C,i):k==='or'?RG.buyOr(C,i):RG.buyTl(C,i)),swC:(R,i,j)=>{const o=R.crate&&R.crate.opts[i];return !!o&&RG.swK(R,o.k,j,C=>!RG.blocked(C,C.crate.opts[i]));},
 sellOr(R,i){const c=R.or[i];if(!c)return false;R.coins+=RG.sv(R,c);RG.scSold(R,'or',c);R.or.splice(i,1);return true;},
 sell(R,i){const c=R.ch[i];if(!c||c.ns)return false;const n=c.q||1,v=RG.sv(R,c)+(RG.has(R,'lchange')?2:0),gb=c.id!=='gobble'&&RG.has(R,'gobble');if(gb){gb.v=+((gb.v||0)+.25*v).toFixed(2);R.gob=(R.gob||0)+1;}else R.coins+=v;if(R.up.trade){R.tg=R.tg||{};R.tg.roll=(R.tg.roll||0)+1;}if(/^tsh/.test(c.id)&&RG.tdpl(R))R.tlk=1; /* v1.158 Toolshed sold while a copy is held: every tool locks for the rest of the run */ /* v1.137 Trade-In: a free reroll, on the Free Rolls counter (v1.143.4: it wrote tg.r, which nothing read and which broke rgTags, so the shop and hub threw after a sale) */RG.scSold(R,'ch',n>1?{id:c.id}:c);if(n>1){if(c.pd!=null)c.pd-=c.pd/n;c.q=n-1;}else R.ch.splice(i,1);return true;}, /* v1.169 a stack sells one copy at a time */ /* v1.131 Gobbler eats a sold charm: its value becomes Mult */
 reroll(R){const wd=RG.has(R,'window'),fr=R.tg.roll>0&&RG.rrBase(R)>0,p=fr?0:RG.rrBase(R);if(RG.poor(R,p))return false;RG.pay(R,p);if(wd)wd.v=+((wd.v||0)+.1).toFixed(2);const s=RG.stock(R,R.shop.tk||{});s.rr=R.shop.rr+(fr?0:1);if(fr&&--R.tg.roll<=0)delete R.tg.roll;if(!R.shop.cr)s.cr=null;const o=R.shop;s.us=o.us;if(o.cpk||o.crs){s.cr=o.cr;s.crs=o.crs;s.cro=o.cro;s.cpk=o.cpk;}if(o.clr&&(o.clr.k==='us'||o.clr.k==='cr'&&RG.crK(s).includes(o.clr.x)))s.clr=o.clr;R.shop=s;return true;},
 ro:(R,clear,fail,fx)=>({jid:R.jarId,get coins(){return R.coins},set coins(v){const d=v-R.coins;if(d>0&&R.jarId==='hard'){R.hcf=(R.hcf||0)+d/2;const w=Math.floor(R.hcf);R.hcf-=w;R.coins+=w;}else R.coins=v},get total(){return R.total},set total(v){R.total=v},has:id=>RG.hz(R,id)||RG.schH(R,id),has0:id=>RG.has(R,id),cpa:id=>RG.cpa(R,id),sch:()=>R.sch?R.sch.id:null,sch2:()=>R.sch2&&RG.has(R,'sanct')?R.sch2.id:null,schK:k=>RG.schP(R).some(o=>PLK[o.id]===k),pl:k=>RG.has(R,(RG.pob(R,k)||{}).id)?RG.pl(R,k):1,sk:(k,id)=>RG.sk(R,k,id),tr:k=>!!PTR[k],plook:k=>{const o=RG.pob(R,k);return o&&RG.has(R,o.id)?RG.look(o):'';},skf:(k,f)=>RG.skf(R,k,f),fav:k=>{const o=RG.pob(R,k);return RG.sk(R,k,'g3')&&o.fav!=null?o.fav:-1;},sdv:l=>R.sd[l]||0,slo:()=>RG.sdLo(R),fxd:()=>({skn:R.skn||0,sd:R.sd,sz:R.sd.filter(v=>v>0).length,or:R.or.length,nfu:R.ch.filter(x=>CH[x.id]&&CH[x.id].fu).length+R.or.filter(x=>CH[x.id]&&CH[x.id].fu).length+R.tl.filter(x=>TL[x.id]&&TL[x.id].fu).length,sp:R.sp||0,ic:R.st&&R.st.intc||0,gc:R.st&&R.st.goldc||0}),sdt:()=>R.sd.reduce((a,b)=>a+(b||0),0),pxo:(k,n)=>{for(const o of R.ch)if(PLK[o.id]&&PLK[o.id]!==k)RG.pxp(R,o,n);},lvq:()=>R.lvq&&R.lvq.shift(),luck:()=>RG.luck(R),vcap:()=>RG.vcap(R),chrys:()=>RG.chrys(R),seed:l=>{R.sd[l]++;},sdb:()=>R.sd.reduce((b,v,l)=>v>(R.sd[b]||0)?l:b,0),score:(b,c)=>RG.score(R,b,c),made(l){const b=R.coins,e=RG.made(R,l),a=R.coins;if(a>b&&R.jarId==='hard'){R.coins=b;this.coins=a;}return e;}, /* v1.189: these coins go through the setter too, so the Hardcore Jar halves them */kill:n=>RG.kill(R,n),net:()=>RG.net(R),spare:()=>{if(R.up.spare&&!R.sjU){R.sjU=1;return true;}return false;},get tools(){return R.tl},get tlk(){return !!R.tlk},off:n=>{R.off=n;},oc:(v,x)=>{if(!v)RG.ocEnd(R);R.oc=v;R.ocx=x||0;},rev:id=>RG.rev(R,id),up:id=>R.up[id]||0,need:id=>RG.need(R,id),charge:(n,skip)=>RG.charge(R,n,skip),slk:id=>{const t=R.tl.find(t=>t.id==='sling');return !!t&&RG.skl(t,id);},swk:id=>{const t=R.tl.find(t=>t.id==='stopw');return !!t&&RG.skl(t,id);},sxp:(n,id)=>RG.sxp(R,n,id),sref:(id='sling',n=1)=>{const t=R.tl.find(t=>t.id===id);if(t)t.c=Math.min(RG.need(R,id),t.c+n);}, /* v1.150 the Slingshot's skills, XP and Sweet Spot's refund */fill:()=>RG.fill(R),chs:()=>R.ch.map(c=>c.id),full:()=>R.ch.length>=RG.slots(R),tf:()=>R.tl.length>0&&R.tl.every(t=>t.c>=RG.need(R,t.id)),emp:()=>RG.emp(R),cut:()=>(RG.cuC(R)||{}).id||'',acts:()=>R.ch.filter((c,i)=>i>=(R.off||0)&&CH[c.id].act),brk:id=>{const c=RG.has(R,id);if(c&&!c.brk){c.brk=1;return 1;}return 0;},fv:id=>{const c=RG.hz(R,id)||R.tl.find(t=>t.id===id);return c&&c.fv||'a';},svA:()=>RG.svA(R),bp:l=>RG.bp(R,l),st:()=>R.st||{},put:(id,v)=>{const c=RG.has(R,id);if(c)c.v=v;},val:id=>(RG.has(R,id)||{}).v||0,once:(id,k)=>{const c=RG.has(R,id);if(!c||(c.ks||(c.ks=[])).includes(k))return 0;return c.ks.push(k);}, /* once: Herbarium, how many kinds it has if k is new */grow:(id,d)=>{const c=RG.has(R,id);if(c)c.v=+((c.v||0)+d).toFixed(2);},fx:fx||(()=>{}),ev:(n,d)=>rgEv(R,n,d),sy:(k,a,d)=>{if(typeof syDo==='function')syDo(R,k,a,d);},clear,fail})
};
/* seeded runs: every draw in a seeded run (R.seed) gets its own stream, from the seed, the draw's name, the depth and jar, and how many times that draw has run there (R.sq, filled lazily), so two players get the same shops, crates, bosses and contracts as long as they make the same calls. Draws cached in the run (bosses, curses, skip rewards) are keyed by the depth they are for. Calls that only read locks (fusable, upOk, miss) run inside so locks stay open. jarCfg carries fs, the seed of the jar's fruit order (read by the engine's gen) */
RG.at=(R,k,fn)=>{if(!R||!R.seed||SDQ.d)return fn();return sdW(fn,mb32(sdH(R.seed+'|'+k)));};
for(const n of ['boss','mid','rules','curse','srw'])((f)=>{RG[n]=function(R,a,b){const d=n==='rules'?(b===undefined?R.depth:b):(a===undefined?R.depth:a);return RG.at(R,n+'|'+d,()=>f.apply(this,arguments));};})(RG[n]);
for(const n of ['stock','crate','offer','bribe'])((f)=>{RG[n]=function(R){if(!R||!R.seed||SDQ.d)return f.apply(this,arguments);const q=R.sq||(R.sq={}),k=n+'|'+R.depth+'|'+R.jar;q[k]=(q[k]||0)+1;return RG.at(R,k+'|'+q[k],()=>f.apply(this,arguments));};})(RG[n]);
for(const n of ['fusable','upOk','miss'])((f)=>{RG[n]=function(R){return RG.at(R,'lk',()=>f.apply(this,arguments));};})(RG[n]);
((f)=>{RG.new=function(j,s,seed,nd){if(!seed)return f.call(this,j,s,nd);const R=RG.at({seed},'new',()=>f.call(this,j,s,nd));R.seed=seed;return R;};})(RG.new);
((f)=>{RG.jarCfg=function(R,j=R.jar){const c=f.call(this,R,j);c.jk=R.jarId;if(R.seed)c.fs=R.seed+'|f|'+R.depth+'|'+j;return c;};})(RG.jarCfg);


/* ---------- looks: cosmetics worn from Options, opened by awards (LOCK keys jk.id, bg.id, fs.id, ss.id). They change nothing about play ----------
   jk = jar skins: f frame, i inside, e edge line, k pattern. bg = backgrounds: c colours top to bottom, k pattern.
   fs = fruit skins (v1.193): each its own strip of 11 drawn fruit, skins/<id>.png, laid out like fruits.png; k = moving effects over the jar (skinFx); gold's r is the ramp goldSpr gives gold fruit in play. ss = sound sets (the merge sound, in SFX.merge).
   a = animated: the looks from the hardest awards (Ripeness 4 and 8, the full Almanac, the depth 12 boss, 10 wins, a boss with no charms) move.
   Drawn by drawJar, drawBg and skinBuild in index.html. */
const COS={
 jk:{gum:{n:'Gum Tree',f:'#d8cdb6',i:'#f6f2ea',e:'#4c7a62',k:'trim'},spec:{n:'Specimen Jar',f:'#6fa58a',i:'#eaf6e4',e:'#2f6b4a',k:'dots'},piggy:{n:'Pink Ceramic',f:'#ff9db5',i:'#fff1f5',e:'#d8607f',k:'dots'},tall:{n:'Deep Glass',f:'#3d5a80',i:'#eaf3ff',e:'#22395a',k:'shine'},wide:{n:'Velvet',f:'#6b3fb0',i:'#f6efff',e:'#f4bb4a',k:'trim'},kit:{n:'Steel',f:'#aab2bb',i:'#f3f5f7',e:'#5f6770',k:'dots'},bare:{n:'Planks',f:'#a9713a',i:'#fff6e8',e:'#6e4420',k:'planks'},gold:{n:'Golden',f:'#ffd43b',i:'#fffbe6',e:'#e09600',k:'spark',a:1},melon:{n:'Melon Rind',f:'#7fcf4e',i:'#fff0f0',e:'#24711c',k:'stripe',a:1},crystal:{n:'Crystal',f:'#bfefff',i:'#f7fdff',e:'#4cc9f0',k:'prism',a:1},oni:{n:'Oni',f:'#b3262b',i:'#fbf3e4',e:'#2a1416',k:'oni',a:1},cobble:{n:'Cobblestone',f:'#a19ca9',i:'#f4f2f6',e:'#4e4958',k:'cobble'},gild:{n:'Gilded',f:'#d9a536',i:'#fffbea',e:'#5c3d0e',k:'gild',a:1},void:{n:'Event Horizon',f:'#0a0612',i:'#1c1230',e:'#2a1048',k:'void',a:1},mono:{n:'Monolith',f:'#8f889b',i:'#efece4',e:'#3b3542',k:'mono'}},
 bg:{dawn:{n:'Daybreak',c:['#ffb38a','#fff0c2'],k:'dawn'},canopy:{n:'Rainforest Canopy',c:['#0e3322','#1c5c34','#2f7a3a'],k:'canopy',a:1},throne:{n:'Throne Room',c:['#1d4d2b','#12331c'],k:'throne'},orchard:{n:'Orchard Sky',c:['#9fdcff','#e3f7c9'],k:'orchard'},night:{n:'Midnight',c:['#1b1029','#3a2358'],k:'night'},deep:{n:'The Deep',c:['#06283d','#0f5a6e'],k:'deep',a:1},patch:{n:'Melon Patch',c:['#8fd85e','#6fc043'],k:'patch'},note:{n:'Notebook',c:['#fdfaf0','#fdfaf0'],k:'note'},sunset:{n:'Sunset',c:['#6b3fb0','#ff8f6b','#ffd1a3'],k:'sunset',a:1},wave:{n:'Great Wave',c:['#f3e6c6','#e6d09c'],k:'wave',a:1},rock:{n:'Rock Concert',c:['#140b22','#2b1640'],k:'rock',a:1},pegs:{n:'Pegboard',c:['#c48a52','#a9713a'],k:'pegs',a:1},tree:{n:'Treehouse',c:['#2a5b46','#f2d58a'],k:'tree',a:1},thunder:{n:'Thunderhead',c:['#1b2a30','#9fb27e'],k:'thunder',a:1},babylon:{n:'Babylon',c:['#5a2e6b','#ffd08a'],k:'babylon',a:1},cave:{n:'Crystal Cave',c:['#2a1c40','#c78cf2'],k:'cave'},vault:{n:'The Vault',c:['#8090a4','#ffd84a'],k:'vault'},zen:{n:'Zen Garden',c:['#fde6cc','#e04a2a'],k:'zen'},pantry:{n:'The Pantry',c:['#f2e4c8','#d8283a'],k:'pantry'},glass:{n:'Glasshouse',c:['#c4e8f4','#3f8a3a'],k:'glass'},circus:{n:'Big Top',c:['#0c1440','#e8384a'],k:'circus',a:1},hive:{n:'Beehive',c:['#f0a020','#3a1c06'],k:'hive',a:1},slots:{n:'Slot Machine',c:['#4a0c1a','#ffd84a'],k:'slots',a:1},shroom:{n:'Mushroom Ring',c:['#12283a','#e8283a'],k:'shroom',a:1},tarot:{n:'Fortune Teller',c:['#2e1c58','#ffd84a'],k:'tarot'},volcano:{n:'Volcano',c:['#4a1024','#ff7a1a'],k:'volcano',a:1},clock:{n:'Clockwork',c:['#2a1a12','#e8c060'],k:'clock',a:1}},
 fs:{silver:{n:'Silverware'},mutant:{n:'Mutant'},gold:{n:'Solid Gold',r:['#3d2400','#b87400','#ffc61a','#fff8d0']},rot:{n:'Past It'},mono:{n:'Black and White',k:'film',a:1},eden:{n:'Eden'},spec:{n:'Spectral',k:'ghost',a:1},cut:{n:'Fresh Cut'},sweet:{n:'Sweet Tooth'},tide:{n:'Low Tide'},rogues:{n:"Rogues' Gallery"}},
 /* v1.166 player sprites: the one who walks the depth map (PLS in maps.js) */
 pl:{cool:{n:'Cool Cherry',a:1},orange:{n:'Orange',a:1},lemon:{n:'Sour Lemon',a:1},straw:{n:'Strawberry Kid',a:1},grape:{n:'Grape Gang',a:1},pine:{n:'Pineapple Punk',a:1},peach:{n:'Peach',a:1},rock:{n:'Grumpy Rock',a:1},ghost:{n:'Ghost Cherry',a:1},bee:{n:'Bee Cherry',a:1},box:{n:'Cherry in a Box',a:1},speed:{n:'Speedster',a:1},munky:{n:'Munky',a:1},mc:{n:'MC Cherry',a:1},diver:{n:'Deep Diver',a:1},devil:{n:'Little Devil',a:1},crown:{n:'Usurper',a:1},reaper:{n:'Tiny Reaper',a:1},gold:{n:'Golden Cherry',a:1},melon:{n:'The Watermelon',a:1},gard:{n:'Green Thumb',a:1},piggy:{n:'Piggy Bank',a:1},slot:{n:'One-Armed Bandit',a:1},jester:{n:'Wild Card',a:1},windup:{n:'Clockwork',a:1},shroom:{n:'Fairy Ring',a:1},dand:{n:'Dandelion Clock',a:1},bomb:{n:'Short Fuse',a:1},cater:{n:'Pet Caterpillar',a:1},miner:{n:'Prospector',a:1},alch:{n:'Alchemist',a:1},phoenix:{n:'Phoenix',a:1}},
 ss:{bell:{n:'Church Bells'},chip:{n:'Chiptune'},mar:{n:'Marimba'},wood:{n:'Wood Block'},boom:{n:'Boom Bap'},carn:{n:'Carnival'},cann:{n:'Cannonade'}},
 /* v1.175.2 profile frames: drawn round the profile picture (FMD in app.js), worn from Profile, published as pub.fm */
 fm:{f2:{n:'Fusion II',a:1},jack:{n:'Jackpot',a:1},gear:{n:'Clockwork',a:1},hive:{n:'Honeycomb',a:1},vine:{n:'Overgrowth',a:1},rind:{n:'Rind Royale',a:1},void:{n:'Event Horizon',a:1},laurel:{n:'Victory Laurel',a:1},web:{n:"Anansi's Web",a:1},rot:{n:'Overripe',a:1},storm:{n:'Thunderhead',a:1},hell:{n:'Hellfire',a:1},frost:{n:'Cold Snap',a:1},krak:{n:"Kraken's Grip",a:1}},
 /* v1.60 profile pictures: art in AVD (icons.js), shown on profile cards and friends lists, published as pub.av */
 pf:{scroll:{n:'Contract'},pear:{n:'Sad Pear'},rock:{n:'Grumpy Rock'},crown:{n:'Crown'},owl:{n:'Night Owl',a:1},fly:{n:'Fruit Fly',a:1},bfly:{n:'Butterfly',a:1},moon:{n:'Blue Moon',a:1},ghost:{n:'Ghost',a:1},gmel:{n:'Golden Melon',a:1},hexeye:{n:'Hex Eye',a:1},oni:{n:'Oni Mask',a:1},rstar:{n:'Rock Star',a:1},ticket:{n:'Skip Ticket',a:1},balloon:{n:'Balloon'},wgl:{n:'Wraithglass'},puf:{n:'Puffball'},regg:{n:'Rotten Egg'},blz:{n:'Bramble Lizard'},glass:{n:'Glass Fruit'},ovr:{n:'Overripe'},cham:{n:'Chameleon'},thorn:{n:'Bramble'},pod:{n:'Seedpod'},yolk:{n:'Double Yolk'},cream:{n:'Cash Rules',a:1},mask:{n:'Masked',a:1},uich:{n:'Ultra Instinct Cherry',a:1},gbat:{n:'Ghost Bat'},ffox:{n:'Flying Fox'},bpos:{n:'Brushtail Possum'},rpos:{n:'Ringtail Possum'},ckt:{n:'Cockatoo'},lori:{n:'Rainbow Lorikeet'},falc:{n:'Peregrine Falcon'},curr:{n:'Currawong'},whip:{n:'Whipbird'},magpie:{n:'Magpie'},bmin:{n:'Bell Miner'},qok:{n:'Quokka'},piggy:{n:'Piggy Bank',a:1},clover:{n:'Lucky Clover',a:1},fuse:{n:'Short Fuse',a:1},mtree:{n:'Money Tree',a:1},glade:{n:'Firefly Glade',a:1},mring:{n:'Mushroom Ring',a:1},battery:{n:'Battery',a:1},metro:{n:'Metronome',a:1},streak:{n:'Hot Streak',a:1},knock:{n:'Knockout',a:1},sling:{n:'Trick Shot',a:1},phoenix:{n:'Phoenix',a:1}}
};
const COSK={jk:'jar skin',bg:'background',fs:'fruit skin',ss:'sound set',pf:'profile picture',pl:'player',fm:'profile frame'};for(const k in COS)for(const id in COS[k])COS[k][id].id=id;

/* ---------- player profile: everything that outlives a run ---------- */
/* One object, one storage key, so a sign-in later only has to sync this.
   seen / unlocked / ach: id -> time first reached (ids are namespaced: ch.juicer, boss.fog, up.fert).
   stats: flat counters and records, only ever going up. stakes: best stake won per starting jar.
   mergeProfile joins two copies (this device and the cloud) without losing anything from either. */
const PV=1;
const PF={d:null,dirty:0,
 blank:()=>({v:PV,rev:0,at:0,seen:{},unlocked:{},ach:{},stats:{},stakes:{}}),
 fix(p){const b=PF.blank();if(!p||typeof p!=='object')return b;for(const k in b)if(typeof b[k]==='object'){if(p[k]&&typeof p[k]==='object'&&!Array.isArray(p[k]))b[k]=p[k];}else if(typeof p[k]==='number')b[k]=p[k];b.v=PV;return b;},
 load(){PF.d=PF.heal(PF.fix(store.get('profile',null)));return PF.d;},
 /* an award earned before it unlocked anything (an unlock added to it later) opens its unlock now */
 heal(p){if(p.seen&&p.seen['ch.sling']&&!p.seen['tl.sling'])p.seen['tl.sling']=p.seen['ch.sling']; /* Slingshot moved from charms to tools in v1.36 */
  if(p.ach.lori5&&!p.ach.lori5n&&!p.stats.lori5x)p.ach.lori5n=p.ach.lori5;p.stats.lori5x=1; /* v1.189: two awards shared the key lori5 (v1.173), so whoever earned it keeps both; once */
  for(const id in p.ach){const a=ACH[id];if(a)for(const k of unL(a))if(!p.unlocked[k])p.unlocked[k]=p.ach[id];}return p;},
 save(){if(!PF.dirty||!PF.d)return;PF.dirty=0;PF.d.rev++;PF.d.at=Date.now();store.set('profile',PF.d);},
 inc(k,n=1){const s=PF.d.stats;s[k]=(s[k]||0)+n;PF.dirty=1;},
 max(k,v){const s=PF.d.stats;if(!(s[k]>=v)){s[k]=v;PF.dirty=1;}},
 /* mark things as met, for the glossary. Returns the ids that are new */
 see(kind,ids){const nu=[];for(const id of [].concat(ids)){const k=kind+'.'+id;if(id&&!PF.d.seen[k]){PF.d.seen[k]=Date.now();PF.dirty=1;nu.push(id);}}return nu;},
 saw:(kind,id)=>!!PF.d.seen[kind+'.'+id],
 /* is this thing (ch.id, tl.id, up.id, fu.id, jar.id) still locked behind an award */
 lk:key=>(SOON.has(key)||!!DSP[key]||!SDQ.d&&!!LOCK[key])&&!(PF.d||PF.load()).unlocked[key]
};
function mergeProfile(a,b){a=PF.fix(a);b=PF.fix(b);const o=PF.blank(),first=(x,y)=>{const r={...x};for(const k in y)r[k]=r[k]?Math.min(r[k],y[k]):y[k];return r;},most=(x,y)=>{const r={...x};for(const k in y)r[k]=Math.max(r[k]||0,y[k]);return r;};
 o.seen=first(a.seen,b.seen);o.unlocked=first(a.unlocked,b.unlocked);o.ach=first(a.ach,b.ach);o.stats=most(a.stats,b.stats);o.stakes=most(a.stakes,b.stakes);o.rev=Math.max(a.rev,b.rev)+1;o.at=Math.max(a.at,b.at);return PF.heal(o);}

/* ---------- run events ---------- */
/* Everything worth counting goes through here: the engine through ro.ev, the screens by calling rgEv.
   R.st counts over the whole run, R.jst over the jar being played (reset by the 'start' event), the profile over a lifetime.
   Engine events: drop {l,sp}, merge {l,p,m,combo,bull,kl,gs}, tool {id}, kill {n}, net, gold, melons {n}.
   Screen events: ct {id} (a jar was cleared with that contract signed), tag {id, n} (a skip reward was taken, the crate and Rare Find too since v1.147; n = coins held before, for Double Up), run, start, jar {depth,jar,boss,left,score,quota,win}, end {why,boss}, buy {id,k}, sell {id,k}, up {id}, seed {l}, grow {l} (a seed level from Gardener), pet {k} (a pet acted: cat, mole, bee, hog), roll, skip, crate {tier}, take {k,id} (k = out when the crate was left), fuse {id}, act {id} (an active legendary was used, from the engine). k is the kind (ch or tl).
   Runs touched by the dev panel (R.dev) count for nothing.
   Awards are for solo runs and the daily only (the user, 26 Dec): a race or a challenge (R.chl) earns none and moves no lifetime count, as awards read those. Personal bests still count, but for the deepest depth, which an award reads. */
function rgEv(R,n,d={}){if(!R||R.dev)return;if(!PF.d)PF.load();const vs=!!R.chl,cnt=(k,v)=>{if(!vs)PF.inc(k,v);},mx=(k,v)=>{if(!vs||k!=='bestDepth')PF.max(k,v);},rs=R.st||(R.st={}),inc=(k,v=1)=>{cnt(k,v);rs[k]=(rs[k]||0)+v;if(R.jst)R.jst[k]=(R.jst[k]||0)+v;},top=(k,v)=>{if(rs['was.'+k]==null)rs['was.'+k]=PF.d.stats[k]||0; /* v1.192 the record as it stood when the run began, for the game over stats */mx(k,v);if(!(rs[k]>=v))rs[k]=v;},kl=(k,v=1)=>{if(R.jst&&v)R.jst[k]=(R.jst[k]||0)+v;};
 if(n==='run')cnt('runs');
 else if(n==='start'){R.jst={};if(R.shk===R.depth*10+R.jar){R.brk=R.coins>0?0:(R.brk||0)+1;R.shk=0;}} /* brk (v1.222): shops in a row left with 0 coins */
 else if(n==='drop'){inc('drops');if(d.rt)inc('rdrops');if(VSPS.has(d.sp)){inc('vdrops');inc('vd.'+d.sp);}else if(DVP[d.sp]){inc('vdrops');inc('dvd');inc('dv.'+d.sp);for(const q of DVP[d.sp])inc('vd.'+q);}} /* v1.149 a double counts as a drop of each of its two variants too */ /* v1.148 variant drops, per variant (lifetime, run and jar), for the variant awards */
 else if(n==='merge'){inc('merges');if(d.dk)inc('dkm');if(d.th)inc('thm');if(d.trick)inc('tricks');if(d.wd)inc('wilds');inc('made.'+d.l);if(d.l>0)inc('fam.'+FAM[d.l-1]);if(d.bull)inc('bulls');top('bestMerge',d.p);top('bestMult',+d.m.toFixed(2));top('bestFruit',d.l);top('bestCombo',d.combo);if(R.jst){if(!(R.jst.bm>=d.p))R.jst.bm=d.p;if(!(R.jst.bc>=d.combo))R.jst.bc=d.combo;const k=d.kl;if(k){kl('tm',k.tm);kl('shf',k.sh);if(k.dq&&RG.has(R,'fortune'))(R.jst.fq=R.jst.fq||[]).push(k.dq);}}}
 else if(n==='tool'){inc('tools');inc('tool.'+d.id);}
 else if(n==='cream')inc('creams');
 else if(n==='kill'){inc('kills',d.n);if(RG.hz(R,'volcano'))rs.volk=(rs.volk||0)+d.n;}
 else if(n==='net'){inc('nets');kl('sv');if(d.k==='phoenix')rs.phxr=(rs.phxr||0)+1;}
 else if(n==='geo')kl('geo');else if(n==='tall')kl('tall');else if(n==='ice0')kl('ice0');else if(n==='zap')kl(d.hit?'zh':'zm'); /* v1.269, the kept looks' awards: a rock cracked into gold, Anansi took a Rockmelon, a Frozen fruit that froze nothing, a bolt that hit or missed */
 else if(n==='gold'){inc('golds');if(d.c)inc('goldc',d.c);}
 else if(n==='melons')inc('melons2');
 else if(n==='jar'){inc('jars');rs.hot=R.jst&&R.jst.bc>=4?(rs.hot||0)+1:0;if(d.boss)cnt('kb.'+d.boss);if(RG.has(R,'cmir'))inc('cmirj');for(const c of R.ch)if(PLK[c.id])RG.pxp(R,c,1);for(const id of new Set([...R.ch,...(R.or||[]),...R.tl].filter(c=>c&&c.id).map(c=>c.id)))cnt('hj.'+id); /* v1.146: jars cleared holding each item, for the Almanac's Stats tab */top('bestDepth',d.depth);top('bestJar',d.score);if(d.boss){inc('bosses');cnt('boss.'+d.boss+'.win');for(const k in USB)if(USB[k].b&&USB[k].b.includes(d.boss))cnt('cb.'+k);} /* cb.<counter> (v1.222): wins against its bosses, from this version on */if(d.win){cnt('wins');const j=R.jarId||'classic';PF.d.stakes[j]=Math.max(PF.d.stakes[j]||0,R.stake||1);PF.dirty=1;}}
 else if(n==='end'){cnt('end.'+d.why);if(d.why!=='win'&&d.why!=='quit'&&d.boss)cnt('boss.'+d.boss+'.loss');mx('bestScore',R.total);top('bestCoins',R.coins);{const m=p=>Object.keys(rs).reduce((a,k)=>k.startsWith(p)?Math.max(a,rs[k]):a,0);for(const[k,v]of[['merges',rs.merges||0],['made',m('made.')],['tool',m('tool.')]])if(v>0)top('rb.'+k,v);}} /* v1.192 rb.*: the most in one run, records for the game over stats */
 else if(n==='buy'){inc('buys');cnt((d.k||'ch')+'.'+d.id+'.buy');}
 else if(n==='sell'){inc('sells');if(R.jst&&(d.k||'ch')==='ch')R.jst['sold.'+d.id]=1;}
 else if(n==='leave')inc('leaves');
 else if(n==='petr')inc('petr.'+d.l);
 else if(n==='mould')inc('moulds');
 else if(n==='overln')inc('overlns');
 else if(n==='up'){inc('ups');cnt('up.'+d.id+'.buy');}
 else if(n==='seed'){inc('seeds');cnt('sd.'+d.l+'.buy');}
 else if(n==='grow')inc('grown');
 else if(n==='bath')inc('baths');
 else if(n==='peal')inc('peals');
 else if(n==='treat'){const o=RG.pob(R,d.k);if(o)RG.pxp(R,o,1);} /* Treat Tree: a Treat eaten gives its pet 1 XP */
 else if(n==='pet'||n==='hop'){if(n==='pet'){inc('pets');inc('pet.'+d.k);if(d.sv)kl('sv');if(d.k==='cat'&&d.l===(rs.cc||0))rs.cc=(rs.cc||0)+1;}const o=RG.pob(R,n==='hop'?'lady':d.k==='cat'?'cat':d.k);if(o){o.a=(o.a||0)+1;if(o.a>=5){o.a=0;RG.pxp(R,o,1);}}} /* hop: the ladybird moved on, only for pet XP */
 else if(n==='roll')inc('rolls');
 else if(n==='npc')inc('npm.'+d.w); /* Spanna (reg) or Dodgy (swin) was met */
 else if(n==='junk')mx('jkb',RG.jkN(R)); /* most junk held at once */
 else if(n==='scalper')inc('scpm'); /* v1.223: the Scalper was met */
 else if(n==='skip'){inc('skips');R.dsk=(R.dsk||0)+1;}
 else if(n==='crate'){inc('crates');cnt('crate.'+d.tier);}
 else if(n==='take')inc('take.'+d.k);
 else if(n==='fuse'){inc('fuses');cnt('fu.'+d.id+'.made');}
 else if(n==='ct'){inc('cts');cnt('ct.'+d.id);}
 else if(n==='tag')inc('tag.'+d.id);
 else if(n==='act'){inc('acts');inc('act.'+d.id);} /* an active legendary was used */
 if(n==='jar'&&d.jar<2&&!d.boss)rs.pl12=(rs.pl12||0)+1; /* v1.147: jar 1s and 2s played, for No Show */
 if(!vs)achCheck(R,n,d);if(n==='jar'&&d.jar===2)R.dsk=0;
 if(typeof trkEv==='function')trkEv(); /* v1.183 the pinned award tracker (rogue-ui.js); the run bot loads this file without it */
}

/* ---------- awards (achievements) ---------- */
/* on = the events that can earn it, t(R, d, S) = the test (R the run, d the event's data, S lifetime stats), un = what it unlocks (a LOCK key),
   secret = the description stays hidden until it is earned. Earned awards land in PF.d.ach, in R.got for the run-over screen and in ACHQ for the toast. */
const fuN=R=>R.ch.filter(c=>CH[c.id].fu).length+R.tl.filter(t=>TL[t.id].fu).length;
const RKI=['rgard','garg','ppol','geode','petrify','shatter'],rkC=id=>{const f=(CH[id]||TL[id]||{}).fu;return f?f.reduce((n,h)=>n+rkC(h),0):RKI.includes(id)?1:0;},rkN=R=>[...R.ch,...(R.or||[]),...R.tl].reduce((n,x)=>n+rkC(x.id),0); /* rock items held, for the rock awards */
const bzR=(R,k)=>(R.cfg.rules||[]).includes(k)&&!(R.cfg.mn||[]).includes(k); /* v1.189 a boss's own rule, not one a contract or a Cursed charm brings */
const ACH={
 /* v1.222 what goes in the bag (the user, 25 Dec: the counters by beating any of their bosses 5 times; nothing retroactive, cb.* starts at 0 for everyone) */
 ...Object.fromEntries([['salt','Pinch of Salt','Salty'],['rust','Rust Belt','Rust Bucket'],['spray','Pest Control','Exterminator'],['snip','Loose Ends','Topiarist'],['torch','Leave the Light On','Night Light'],['turp','Paint Stripper','Stain Remover'],['plug','Down the Drain','Plumber'],['ears','Noise Complaint','Light Sleeper'],['rcpt','Itemised','Bean Counter']].map(([k,n,ti])=>['ct'+k,{n,d:`Beat ${orL(USB[k].b.map(b=>BOSS[b].n))} 5 times in total.`,ti,tr:1,on:'jar',of:5,pg:S=>S['cb.'+k]||0,t:(R,d,S)=>(S['cb.'+k]||0)>=5,un:'us.'+k}])),
 usclear:{n:'Retail Therapy',d:'Spend 60 coins in one shop.',ti:'Compulsive Buyer',tr:1,on:'buy up seed roll',t:R=>(R.sp||0)>=60,un:'us.clear'},
 usglue:{n:'Stick Together',d:'Make 4 fusions in one run.',ti:'Glue Stick',tr:2,on:'fuse',t:R=>(R.st.fuses||0)>=4,un:'us.glue'},
 uscopy:{n:'Three of a Kind',d:'Beat a boss while holding 3 of one charm.',ti:'Copy Machine',tr:2,on:'jar',t:(R,d)=>!!d.boss&&R.ch.some(c=>RG.cq(c)>=3),un:'us.copy'},
 usdip:{n:'Box Office',d:'Open 6 crates in one run.',ti:'Box Cutter',tr:1,on:'crate',t:R=>(R.st.crates||0)>=6,un:'us.dip'},
 usslate:{n:'Sparkling Clean',d:'Clear a jar with 3 fruit or fewer left in it.',ti:'Neat Freak',tr:2,on:'jar',t:(R,d)=>d.fn!=null&&d.fn<=3,un:'us.slate'},
 usevict:{n:'No Refunds',d:"Finish a run holding 3 charms that can't be sold.",ti:'Landlord',tr:2,on:'end',t:(R,d)=>d.why!=='quit'&&R.ch.filter(c=>c.ns).length>=3,un:'us.evict'},
 usiou:{n:'Stony Broke',d:'Leave 3 shops in a row with 0 coins.',ti:'In the Red',tr:1,on:'start',t:R=>(R.brk||0)>=3,un:'us.iou'},
 upscalp:{n:'Regular Customer',d:'Meet the Scalper 3 times.',ti:'Fence',tr:1,on:'scalper',t:(R,d,S)=>(S.scpm||0)>=3,pg:S=>S.scpm||0,of:3,un:'up.scalp'},
 jkhoard:{n:'Hard Rubbish',d:"Hold 3 pieces of Spanna's junk at once.",ti:'Bin Chicken',tr:2,on:'junk',t:R=>RG.jkN(R)>=3,pg:S=>S.jkb||0,of:3},
 uptote:{n:'Bags Packed',d:'Clear a jar with a full bag.',ti:'Pack Mule',tr:1,on:'jar',t:R=>RG.bagN(R)>=RG.bagMx(R),un:'up.tote'},
 first:{n:'First Harvest',d:'Beat a boss.',ti:'Farmhand',tr:0,on:'jar',t:(R,d)=>d.boss&&d.jar===2,un:'tl.twin'},
 melon1:{n:'Watermelon!',d:'Make a watermelon in a Rogue run.',ti:'Melon Head',tr:0,on:'merge',t:(R,d)=>d.l===10,un:'up.pouch'},
 rich:{n:'Nest Egg',d:'Hold 40 coins at once.',ti:'Tycoon',tr:1,on:'jar sell take start',t:R=>R.coins>=40,un:'tl.cash'},
 roller:{n:'High Roller',d:'Reroll the same shop 4 times.',ti:'High Roller',tr:0,on:'roll',t:R=>R.shop.rr>=4,un:'up.crowbar'},
 fuse1:{n:'Alchemist',d:'Make a fusion.',ti:'Mixologist',tr:0,on:'fuse',t:()=>true,un:'fu.ghand'},
 seed5:{n:'Green Fingers',d:'Raise one seed to level 5.',ti:'Green Thumb',tr:0,on:'seed take grow',t:R=>Math.max(...R.sd)>=5,un:'ch.abacus'},
 salad:{n:'Fruit Salad',d:'Make every size from 2 to 8 in a single jar.',ti:'Salad Chef',tr:1,on:'merge',t:R=>[1,2,3,4,5,6,7].every(l=>R.jst['made.'+l]),un:['ch.snake','pl.orange']},
 combo:{n:'Chain Gang',d:'Reach a combo of 10.',ti:'Combo Artist',tr:1,on:'merge',t:(R,d)=>d.combo>=9,un:['fu.wildfire','pl.grape']},
 bull5:{n:'Dead Eye',d:'Land 5 merges in one jar where the dropped fruit touched nothing else first.',ti:'Sniper',tr:2,on:'merge',t:R=>R.jst.bulls>=5,un:'fu.sharp'},
 toolspam:{n:'Busy Hands',d:'Use tools 10 times in one jar.',ti:'Tinkerer',tr:1,on:'tool',t:R=>R.jst.tools>=10,un:'ch.dynamo'},
 alltools:{n:'Handyman',d:'Use 4 different tools in one jar.',ti:'Jack of All Trades',tr:1,on:'tool',t:R=>Object.keys(R.jst).filter(k=>k.startsWith('tool.')).length>=4,un:'ch.drive'},
 nohands:{n:'No Hands',d:'Beat a boss at depth 2 or deeper without using a tool in that jar.',ti:'Purist',tr:1,on:'jar',t:(R,d)=>d.boss&&d.jar===2&&d.depth>=2&&!R.jst.tools,un:'tl.rewind'},
 speed:{n:'Early Finish',d:'Beat a boss at depth 3 or deeper with 8 or more drops left.',ti:'Speedrunner',tr:2,on:'jar',t:(R,d)=>d.jar===2&&d.depth>=3&&d.left>=8,un:['jar.relay','pl.speed']},
 minimal:{n:'Travelling Light',d:'Beat the depth 4 boss, or a deeper one, holding 3 charms or fewer.',ti:'Minimalist',tr:2,on:'jar',t:(R,d)=>d.jar===2&&d.depth>=4&&R.ch.length<=3,un:'up.whet'},
 skipper:{n:'Shortcut',d:'Skip both jars of a depth, then beat its boss.',ti:'Corner Cutter',tr:1,on:'jar',t:(R,d)=>d.jar===2&&(R.dsk||0)>=2,un:'tl.midas'},
 fullkit:{n:'Fully Loaded',d:'Hold 5 charms and 4 tools at once.',ti:'Packrat',tr:1,on:'buy take fuse up',t:R=>R.ch.length>=5&&R.tl.length>=4,un:'ch.crew'},
 fuse2:{n:'Master Blender',d:'Hold 2 fusions at once.',ti:'Blendmaster',tr:2,on:'fuse',t:R=>fuN(R)>=2,un:'fu.cyclone'},
 gold3:{n:'Gold Rush',d:'Merge 3 gold fruit in one jar.',ti:'Gold Rusher',tr:1,on:'gold',t:R=>R.jst.golds>=3,un:'ch.magpie'},
 scorch:{n:'Scorched Earth',d:'Destroy 20 fruit in one jar.',ti:'Pyro',tr:1,on:'kill',t:R=>R.jst.kills>=20,un:'ch.ash'},
 jackpot:{n:'Jackpot',d:'Score 5,000 points with a single merge.',ti:'Jackpot',tr:2,on:'merge',t:(R,d)=>d.p>=5000,un:'ch.crit'},
 overkill:{n:'Overkill',d:'Finish a jar with 3 times its target.',ti:'Overachiever',tr:2,on:'jar',t:(R,d)=>d.score>=d.quota*3,un:'tl.ddown',secret:1},
 f2sanct:{n:CH.sanct.n,d:'Make '+CH.sanct.n+'.',ti:'Keeper',tr:4,on:'fuse',t:(R,d)=>d.id==='sanct',un:'bg.tree',secret:1},
 f2gage:{n:CH.gage.n,d:'Make '+CH.gage.n+'.',ti:'Midas',tr:4,on:'fuse',t:(R,d)=>d.id==='gage',un:'jk.gild',secret:1},
 f2scell:{n:CH.scell.n,d:'Make '+CH.scell.n+'.',ti:'Stormcaller',tr:4,on:'fuse',t:(R,d)=>d.id==='scell',un:'bg.thunder',secret:1},
 f2eden:{n:CH.eden.n,d:'Make '+CH.eden.n+'.',ti:'First Gardener',tr:4,on:'fuse',t:(R,d)=>d.id==='eden',un:'fs.eden',secret:1},
 f2sing:{n:CH.sing.n,d:'Make '+CH.sing.n+'.',ti:'Event Horizon',tr:4,on:'fuse',t:(R,d)=>d.id==='sing',un:'jk.void',secret:1},
 f2wfort:{n:CH.wfort.n,d:'Make '+CH.wfort.n+'.',ti:'High Roller',tr:4,on:'fuse',t:(R,d)=>d.id==='wfort',un:'ss.carn',secret:1},
 f2hgard:{n:CH.hgard.n,d:'Make '+CH.hgard.n+'.',ti:'Babylon',tr:4,on:'fuse',t:(R,d)=>d.id==='hgard',un:'bg.babylon',secret:1},
 f2mball:{n:CH.mball.n,d:'Make '+CH.mball.n+'.',ti:'The Masked',tr:4,on:'fuse',t:(R,d)=>d.id==='mball',un:'pf.mask',secret:1},
 f2sporch:{n:CH.sporch.n,d:'Make '+CH.sporch.n+'.',ti:'Phantom',tr:4,on:'fuse',t:(R,d)=>d.id==='sporch',un:'fs.spec',secret:1},
 f2sthenge:{n:CH.sthenge.n,d:'Make '+CH.sthenge.n+'.',ti:'Druid',tr:4,on:'fuse',t:(R,d)=>d.id==='sthenge',un:'jk.mono',secret:1},
 f2pkeg:{n:CH.pkeg.n,d:'Make '+CH.pkeg.n+'.',ti:'Demolitionist',tr:4,on:'fuse',t:(R,d)=>d.id==='pkeg',un:'ss.cann',secret:1},
 f2all:{n:'Ascended',d:'Make every Fusion II, over all your runs.',ti:'Ascended',tr:6,un:['fm.f2','pf.uich'],on:'fuse',t:(R,d)=>Object.keys(CH).filter(k=>CH[k].r===6).every(k=>k===d.id||PF.d.stats['fu.'+k+'.made']),secret:1}, /* v1.175 (the user, 15 Dec): one secret award per Fusion II and a capstone; their unlocks (looks, the Fusion II frame on Ascended (v1.175.3) and the Ultra Instinct Cherry) come with the art */
 twomelon:{n:'Double Melon',d:'Make 2 Watermelons in one jar.',ti:'Melon Magnate',tr:2,on:'melons',t:()=>true,un:'fu.mania',secret:1},
 noshop:{n:'Window Shopper',d:'Beat the depth 3 boss having bought nothing in any shop.',ti:'Window Shopper',tr:2,on:'jar',t:(R,d)=>d.jar===2&&d.depth>=3&&!R.st.buys&&!R.st.ups&&!R.st.seeds,un:'jar.bare',secret:1},
 /* v1.55: challenges that open the new jars */
 evenkeel:{n:'Even Keel',d:'Beat a boss with exactly as many drops on the left half of the jar as on the right (12 drops or more).',ti:'Level-Headed',tr:2,on:'jar',t:(R,d)=>{const n=R.jst.drops||0,r=R.jst.rdrops||0;return d.jar===2&&n>=12&&r*2===n;},un:'jar.see'},
 quickdraw:{n:'Quick Draw',d:'Beat a boss at depth 2 or deeper using 12 drops or fewer.',ti:'Quick Draw',tr:2,on:'jar',t:(R,d)=>d.jar===2&&d.depth>=2&&(R.jst.drops||0)<=12,un:'jar.clock'},
 bigleague:{n:'Big Leagues',d:'Clear a jar with 10 or more merges without making a Strawberry (2) or a Grape (3).',ti:'Big Leagues',tr:2,on:'jar',t:R=>(R.jst.merges||0)>=10&&!R.jst['made.1']&&!R.jst['made.2'],un:'jar.giant'},
 liftoff:{n:'Lift-off',d:'Score 3 Trick Shots in one run.',ti:'Moonwalker',tr:2,on:'merge',t:R=>(R.st.tricks||0)>=3,un:'jar.moon'},
 pineexp:{n:'Pineapple Express',d:'Make 3 Pineapples (8) in one run.',ti:'Pineapple Express',tr:2,on:'merge',t:R=>(R.st['made.7']||0)>=3,un:['jar.hour','pl.pine']},
 pets40:{n:'Picky Eaters',d:'Your pets eat 40 fruit (over all your runs).',ti:'Animal Friend',tr:0,on:'pet',t:(R,d,S)=>(S['pet.cat']||0)+(S['pet.mole']||0)+(S['pet.hog']||0)>=40,un:'ch.appetite'},
 pollen:{n:'Pollinator',d:'Your bees pollinate 30 fruit (over all your runs).',ti:'Beekeeper',tr:1,on:'pet',t:(R,d,S)=>(S['pet.bee']||0)>=30,un:['fu.bfly','pl.bee']},
 zoo3:{n:'Petting Zoo',d:'Hold 3 pets at once.',ti:'Zookeeper',tr:1,on:'buy take fuse',t:R=>PETS.filter(id=>RG.has(R,id)).length>=3,un:'fu.zoo'},
 gold6:{n:'Treasure Trove',d:'Merge 6 gold fruit in one jar.',ti:'Goldsmith',tr:2,on:'gold',t:R=>R.jst.golds>=6,un:'fu.phil'},
 small15:{n:'Small Wonders',d:'Make 15 Strawberries (2) or Grapes (3) in one jar.',ti:'Small Wonder',tr:1,on:'merge',t:R=>(R.jst['made.1']||0)+(R.jst['made.2']||0)>=15,un:['fu.snack','pl.straw']},
 seeds15:{n:'Orchard',d:'Hold 15 seed levels at once.',ti:'Head Gardener',tr:2,on:'seed take grow',t:R=>R.sd.reduce((a,b)=>a+b,0)>=15,un:'fu.svault'},
 dark:{un:'pf.owl',n:'Night Owl',d:'Beat The Blackout.',ti:'Night Owl',tr:1,on:'jar',t:(R,d)=>d.boss==='dark'},
 bank:{n:'Bank Shot',d:'Score a Trick Shot.',ti:'Hotshot',tr:1,on:'merge',t:(R,d)=>d.trick,secret:1},
 win:{n:'To the Bottom',d:'Win a run.',ti:'Champion',tr:2,on:'jar',t:(R,d)=>d.win,un:'jar.market'},
 endless:{n:'Still Going',d:'Beat the depth 10 boss.',ti:'Deep Diver',tr:2,on:'jar',t:(R,d)=>d.jar===2&&d.depth>=10,un:'jar.graft'},
 /* v1.128: the awards that open the new jars (Early Finish opens Relay, To the Bottom Market, Still Going Graft) */
 greenf:{n:'Green Fingers',d:'Hold 4 Orchard items at once.',ti:'Green Thumb',tr:2,on:'buy take fuse jar',t:R=>(R.or||[]).length>=4,un:'jar.green'},
 bshow:{n:'Best in Show',d:'Get a pet to level 6.',ti:'Top Dog',tr:2,on:'jar pet hop',t:R=>R.ch.some(o=>PLK[o.id]&&RG.pld(o)>=6),un:'jar.kennel'},
 rsolid:{n:'Rock Solid',d:'Beat a boss holding Gargoyle, Pebble Polish or Geode.',ti:'Quarryman',tr:1,on:'jar',t:(R,d)=>d.jar===2&&!!d.boss&&['garg','ppol','geode','zen','ccave'].some(id=>RG.has(R,id)),un:'jar.quarry'},
 motley:{n:'Full Motley',d:'Make 5 Wildcard merges in one jar.',ti:'Court Jester',tr:3,on:'merge',t:R=>(R.jst.wilds||0)>=5,un:'jar.jester'},
 mixer:{n:'Mixologist',d:'Make 3 Watermelons in one run.',ti:'Mixologist',tr:2,on:'merge',t:R=>(R.st['made.10']||0)>=3,un:'jar.blend'},
 slayer:{n:'Giant Slayer',d:'Beat 15 different bosses.',ti:'Giant Slayer',tr:3,on:'jar',t:(R,d,S)=>Object.keys(S).filter(k=>/^boss\..*\.win$/.test(k)).length>=15,un:'jar.kit'},
 almanac:{n:'Know-It-All',d:'Meet every boss.',ti:'Boss Hunter',tr:3,on:'start jar',t:()=>Object.keys(BOSS).every(k=>PF.d.seen['boss.'+k])},
 stake4:{n:'Seasoned',d:'Win a run on Ripeness 4 or higher.',ti:'Veteran',tr:3,on:'jar',t:(R,d)=>d.win&&(R.stake||1)>=4,un:'jk.gold'},
 stake8:{n:'Juiced',d:'Win a run on Ripeness 8.',ti:'Overripe',tr:4,on:'jar',t:(R,d)=>d.win&&(R.stake||1)>=8,un:'jk.melon'},
 /* hard and obscure ones (ti = the title they give, shown before the player's name) */
 bugtest:{n:'Bugtest',d:'Hold Pet Caterpillar, Pet Bowl, Pet Treats, Chrysalis and Big Appetite at once. Their fusions count.',on:'buy take fuse',t:R=>[['pet','frenzy'],['bowl','zoo'],['treats','nectar'],['chrys','bfly'],['appetite']].every(g=>g.some(id=>RG.has(R,id))),ti:'Bugtester',tr:3},
 bfly5:{un:'pf.bfly',n:'Butterfly Effect',d:'Chrysalis reaches +5 Mult in one run.',on:'pet jar fuse',t:R=>R.ch.some(c=>(c.id==='chrys'||c.id==='bfly')&&(c.v||0)>=5),ti:'Lepidopterist',tr:3},
 rainbow:{n:'Rainbow Jar',d:'Have one of every fruit from Cherry (1) to Rockmelon (10) in the jar at once.',on:'rainbow',t:()=>true,ti:'Rainbow',tr:3},
 gmelon:{un:'pf.gmel',n:'Golden Melon',d:'Make a Watermelon (11) out of a gold Rockmelon (10).',on:'merge',t:(R,d)=>d.l===10&&d.gold,ti:'Golden',tr:4},
 exact:{n:'Exact Change',d:'Reach a jar\'s target exactly, not a point over.',on:'exact',t:()=>true,ti:'Accountant',tr:2},
 shave:{n:'Close Shave',d:'Clear a jar while the pile is over the line.',on:'shave',t:()=>true,ti:'Daredevil',tr:2,un:'pl.cool'},
 south:{n:'Southpaw',d:'Clear a jar of 10 or more drops with every fruit dropped in the left half.',on:'jar',t:R=>R.jst.drops>=10&&!R.jst.rdrops,ti:'Southpaw',tr:2},
 ladder:{n:'Full Ladder',d:'Make every fruit from Strawberry (2) to Watermelon (11) in one combo.',on:'ladder',t:()=>true,ti:'Climber',tr:4},
 clean8:{n:'Clean Sheet',d:'Win a run on Ripeness 4 or higher without your pile ever going over the line.',ti:'Spotless',tr:4,on:'jar',t:(R,d)=>d.win&&(R.stake||1)>=4&&!(R.st&&R.st.overlns),un:'up.spare'},
 shopah:{n:'Shopaholic',d:'Buy 30 things in one run.',ti:'Shopaholic',tr:2,on:'buy',t:(R)=>((R.st&&R.st.buys)||0)>=30,un:'up.well'},
 untouch:{n:'Untouchable',d:'Beat a boss at depth 5 or deeper without the pile ever going over the line.',on:'jar',t:(R,d)=>d.boss&&d.jar===2&&d.depth>=5&&!R.jst.overlns,ti:'Untouchable',tr:3},
 medusa:{n:'Medusa\'s Garden',d:'Petrify 5 Oranges (5) in one run.',on:'petr',t:R=>(R.st['petr.4']||0)>=5,ti:'Medusa',tr:2},
 rocks:{un:'pf.rock',n:'Rock Bottom',d:'Have 6 rocks in the jar at once.',on:'rocks6',t:()=>true,ti:'Geologist',tr:2},
 mouldy:{n:'Mouldy Oldie',d:'Let 3 fruit go mouldy in one jar and still clear it.',ti:'Mouldy Oldie',tr:1,on:'jar',t:R=>(R.jst.moulds||0)>=3},
 remorse:{n:'Seller\'s Remorse',d:'Sell a charm, then buy the same charm back before the next jar.',ti:'Indecisive',tr:1,on:'buy',t:(R,d)=>(!d.k||d.k==='ch')&&!!(R.jst&&R.jst['sold.'+d.id])},
 broke:{n:'Empty Pockets',d:'Beat a final boss holding 0 coins.',on:'jar',t:(R,d)=>d.jar===2&&d.boss&&BOSS[d.boss].fin&&R.coins===0,ti:'Pauper',tr:3},
 noint:{n:'Not Interested',d:'Leave 5 crates unopened in one run.',ti:'Not Interested',tr:1,on:'leave',t:R=>(R.st.leaves||0)>=5},
 pear:{un:'pf.pear',n:'Pear-Shaped',d:'Lose a run with a Pear (7) over the line.',on:'overf',t:(R,d)=>d.l===6,secret:1,ti:'Pear-Shaped',tr:1},
 fly:{un:'pf.fly',n:'Fruit Fly',d:'Keep a fruit in the air for 2.5 seconds without it touching anything.',on:'fly',t:()=>true,ti:'Fruit Fly',tr:2},
 /* awards that open looks (COS). Cosmetic only. Most read lifetime stats, so they are also checked when a run starts (on 'run') and count what was done before they existed */
 jwpiggy:{old:1,n:'Piggy Banked',d:'Win a run with the Piggy Jar.',ti:'Piggy Banker',tr:3,on:'run jar',t:()=>PF.d.stakes.piggy>=1,un:'jk.piggy'},
 jwtall:{old:1,n:'Deep End',d:'Win a run with the Deep Jar.',ti:'Deep Sea',tr:3,on:'run jar',t:()=>PF.d.stakes.tall>=1,un:'jk.tall'},
 jwwide:{old:1,n:'Charmed Life',d:'Win a run with the Charm Jar.',ti:'Charmer',tr:3,on:'run jar',t:()=>PF.d.stakes.wide>=1,un:'jk.wide'},
 jwkit:{n:'Right Tool',d:'Win a run with the Tool Kit.',ti:'Toolmaster',tr:3,on:'run jar',t:()=>PF.d.stakes.kit>=1,un:'jk.kit'},
 hcop:{n:'Toughened Up',d:'Win a run on Ripeness 3 or higher.',ti:'Toughened',tr:2,on:'jar',t:(R,d)=>d.win&&(R.stake||1)>=3,un:'jar.hard'},
 rnop:{n:'Jar Hopper',d:'Win runs with 3 different jars.',ti:'Jar Hopper',tr:3,on:'run jar',t:()=>Object.keys(PF.d.stakes).filter(k=>PF.d.stakes[k]>=1).length>=3,un:'jar.rand'},
 jwhard:{n:'From Nothing',d:'Win a run with the Hardcore Jar.',ti:'Self-Made',tr:4,on:'run jar',t:()=>PF.d.stakes.hard>=1},
 hard4:{n:'Iron Stomach',d:'Win a run with the Hardcore Jar on Ripeness 4 or higher.',ti:'Iron Stomach',tr:4,on:'jar',t:(R,d)=>d.win&&R.jarId==='hard'&&(R.stake||1)>=4},
 jwrand:{n:'Pot Luck',d:'Win a run with the Random Jar.',ti:'Lucky Dip',tr:3,on:'run jar',t:()=>PF.d.stakes.rand>=1},
 rand4:{n:'Loaded Dice',d:'Win a run with the Random Jar on Ripeness 4 or higher.',ti:'Dice Roller',tr:4,on:'jar',t:(R,d)=>d.win&&R.jarId==='rand'&&(R.stake||1)>=4}, /* v1.154 the Hardcore and Random Jars: two awards open them, four more for winning with them */
 jwbare:{n:'Unboxed',d:'Win a run with the Crate Jar.',ti:'Unboxer',tr:3,on:'run jar',t:()=>PF.d.stakes.bare>=1,un:['jk.bare','pl.box']},
 king:{n:'Regicide',d:'Beat The Melon Queen.',ti:'Queenslayer',tr:2,on:'run jar',t:(R,d,S)=>S['boss.melon.win']>=1,un:['bg.throne','pl.crown']},
 queen:{n:'Windfall',d:'Beat The Orchard Queen.',ti:'Usurper',tr:2,on:'run jar',t:(R,d,S)=>S['boss.queen.win']>=1,un:'bg.orchard'},
 reap:{n:'Cheat Death',d:'Beat The Reaper.',ti:'Deathless',tr:3,on:'run jar',t:(R,d,S)=>S['boss.reaper.win']>=1,un:['bg.night','pl.reaper']},
 deep12:{n:'Pressure',d:'Beat the depth 12 boss.',ti:'Abyssal',tr:3,on:'run jar',t:(R,d,S)=>S.bestDepth>=13||(d.jar===2&&d.depth>=12),un:['bg.deep','pl.diver']},
 melons:{n:'Melon Farmer',d:'Make 10 Watermelons (over all your runs).',ti:'Melon Farmer',tr:2,on:'run merge',t:(R,d,S)=>S['made.10']>=10,un:'bg.patch'},
 wins10:{n:'Old Hand',d:'Win 10 runs.',ti:'Old Hand',tr:3,on:'run jar',t:(R,d,S)=>S.wins>=10,un:'bg.sunset'},
 gold200:{n:'Gilded',d:'Merge 200 gold fruit (over all your runs).',ti:'Bullion',tr:3,on:'run gold',t:(R,d,S)=>S.golds>=200,un:'fs.gold'},
 mould25:{n:'Past Its Best',d:'Let 25 fruit go mouldy (over all your runs).',ti:'Cheesemonger',tr:2,on:'run mould',t:(R,d,S)=>S.moulds>=25,un:'fs.rot'},
 nocharm:{n:'Bare Hands',d:'Beat the depth 3 boss, or a deeper one, holding no charms.',ti:'Bare Knuckle',tr:3,on:'jar',t:(R,d)=>d.jar===2&&d.depth>=3&&!R.ch.length,un:'fs.mono'},
 m1500:{n:'Warming Up',d:'Make 1,500 merges (over all your runs).',ti:'Warmed Up',tr:1,on:'run merge',t:(R,d,S)=>S.merges>=1500,un:'ss.chip'},
 m6000:{n:'In the Groove',d:'Make 6,000 merges (over all your runs).',ti:'Grinder',tr:3,on:'run merge',t:(R,d,S)=>S.merges>=6000,un:'ss.mar'},
 crates50:{n:'Unpacker',d:'Get 50 crates (over all your runs).',ti:'Crate Digger',tr:2,on:'run crate',t:(R,d,S)=>S.crates>=50,un:'ss.wood'},
 /* meta = left out of the Almanac's own completion count (alPct), since they are earned from it */
 al50:{n:'Bookworm',d:'Fill half of the Almanac.',ti:'Bookworm',tr:2,on:'run start jar',t:()=>alPct()>=50,un:'bg.note',meta:1},
 al100:{n:'Encyclopedia',d:'Fill the whole Almanac.',on:'run start jar',t:()=>alPct()>=100,un:'jk.crystal',ti:'Professor',tr:4,meta:1},
 /* contracts */
 legend:{un:'pf.moon',n:'Once in a Blue Moon',d:'Take a Legendary charm from a crate.',on:'take',t:(R,d)=>d.k==='ch'&&!!CH[d.id]&&CH[d.id].r===4,ti:'Legend',tr:3},
 ct1:{un:'pf.scroll',n:'Signed and Sealed',d:'Clear a jar with a contract signed.',ti:'Signatory',tr:0,on:'ct',t:()=>true},
 ct6:{n:'Fine Print',d:'Clear 6 jars with a contract signed in one run.',on:'ct',t:R=>R.st.cts>=6,ti:'Contractor',tr:2},
 /* v1.40: they open the new charms. Jailbreak reads the jar's rules, so The Orchard Queen with The Padlock or The Miser counts, and so does either as a mini boss */
 jail:{n:'Jailbreak',d:'Beat The Padlock or The Miser.',ti:'Escape Artist',tr:2,on:'jar',t:(R,d)=>!!d.boss&&!!R.cfg&&(bzR(R,'lock')||bzR(R,'miser')),un:'ch.fright'},
 spree:{n:'Big Night Out',d:'Spend 30 coins in one shop.',ti:'Shopaholic',tr:1,on:'buy up seed roll',t:R=>(R.sp||0)>=30,un:'ch.spender'},
 edge:{n:'On the Brink',d:'The pile goes over the line in 5 different jars of one run.',ti:'Edge Walker',tr:2,on:'overln',t:R=>(R.st.overlns||0)>=5,un:'ch.brink'},
 superst:{n:'Superstitious',d:'Hold Lucky Clover, Snake Eyes and Horseshoe at once.',ti:'Superstitious',tr:2,on:'buy take',t:R=>['lucky','snake','shoe'].every(id=>RG.has(R,id)),un:'ch.foot'},
 reunion:{n:'Family Reunion',d:'Merge 5 different families in one jar.',ti:'Matchmaker',tr:1,on:'merge',t:R=>Object.keys(R.jst).filter(k=>k.startsWith('fam.')).length>=5,un:'ch.ftree'},
 /* v1.45: awards that open the pool expansion's items */
 petjar:{n:'Good Boy',d:'Clear a jar while holding a pet.',ti:'Pet Parent',tr:0,on:'jar',t:R=>PETS.some(id=>RG.has(R,id)),un:'ch.collar'},
 cat5:{n:'The Very Hungry Caterpillar',d:'Raise a Pet Caterpillar to level 5.',ti:'Very Hungry',tr:2,on:'jar pet',t:R=>!!RG.pob(R,'cat')&&RG.pl(R,'cat')>=5,un:'ch.wfed'},
 gbat5:{n:'Moonlighter',d:'Raise a Ghost Bat to level 5.',ti:'Moonlighter',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='gbat'&&RG.plv(o)>=5),un:'pf.gbat'},ffox5:{n:'Night Feeder',d:'Raise a Flying Fox to level 5.',ti:'Night Feeder',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='ffox'&&RG.plv(o)>=5),un:'pf.ffox'},bpos5:{n:'Bin Raider',d:'Raise a Brushtail Possum to level 5.',ti:'Bin Raider',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='bpos'&&RG.plv(o)>=5),un:'pf.bpos'},rpos5:{n:'Up a Gum Tree',d:'Raise a Ringtail Possum to level 5.',ti:'Up a Gum Tree',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='rpos'&&RG.plv(o)>=5),un:'pf.rpos'},ckt5:{n:'Sulphur Crest',d:'Raise a Cockatoo to level 5.',ti:'Sulphur Crest',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='ckt'&&RG.plv(o)>=5),un:'pf.ckt'},lori5:{n:'Nectar Lover',d:'Raise a Rainbow Lorikeet to level 5.',ti:'Nectar Lover',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='lori'&&RG.plv(o)>=5),un:'pf.lori'},falc5:{n:'Falconer',d:'Raise a Peregrine Falcon to level 5.',ti:'Falconer',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='falc'&&RG.plv(o)>=5),un:'pf.falc'},curr5:{n:'Dawn Caller',d:'Raise a Currawong to level 5.',ti:'Dawn Caller',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='curr'&&RG.plv(o)>=5),un:'pf.curr'},whip5:{n:'Whip Smart',d:'Raise a Whipbird to level 5.',ti:'Whip Smart',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='whip'&&RG.plv(o)>=5),un:'pf.whip'},magpie5:{n:'Morning Carol',d:'Raise a Magpie to level 5.',ti:'Caroller',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='magpie'&&RG.plv(o)>=5),un:'pf.magpie'},bmin5:{n:'Bell Tower',d:'Raise a Bell Miner to level 5.',ti:'Bell Ringer',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='bmin'&&RG.plv(o)>=5),un:'pf.bmin'},qok5:{n:'Say Cheese',d:'Raise a Quokka to level 5.',ti:'Say Cheese',tr:1,on:'jar pet',t:R=>R.ch.some(o=>o.id==='qok'&&RG.plv(o)>=5),un:'pf.qok'}, /* v1.169 a bird's level 5 award opens its profile picture */pets4:{n:'Top of the Food Chain',d:'Hold 4 level 5 pets at once.',ti:'Apex',tr:3,on:'jar pet hop',t:R=>R.ch.filter(o=>PLK[o.id]&&RG.plv(o)>=5).length>=4,un:'fu.alpha'},
 goldrun:{n:'Golden Thread',d:'Keep a fruit gold through 6 merges in a row.',ti:'Gold Weaver',tr:3,on:'gchain',t:(R,d)=>d.n>=6,un:'ch.gstd'},
 kaboom:{n:'Kaboom',d:'Destroy 5 fruit with a single Boom (chain blasts count).',ti:'Demolitionist',tr:2,on:'blast',t:(R,d)=>d.n>=5,un:'ch.cblast'},
 wild3:{n:'Wild Night',d:'Make 3 Wildcard merges in one jar.',ti:'Joker',tr:2,on:'merge',t:R=>(R.jst.wilds||0)>=3,un:'ch.masq'},
 rotboss:{n:'Cheese Course',d:'Beat The Rot.',ti:'Fromager',tr:2,on:'jar',t:(R,d)=>!!d.boss&&!!R.cfg&&bzR(R,'rot'),un:'ch.bcheese'},
 iceboss:{n:'Thaw',d:'Beat Cold Snap.',ti:'Icebreaker',tr:2,on:'jar',t:(R,d)=>!!d.boss&&!!R.cfg&&bzR(R,'ice'),un:'ch.isculpt'},
 small20:{n:'Tiny Army',d:'Make 20 fruit of size 2 to 4 in one jar.',ti:'Tiny Tyrant',tr:1,on:'merge',t:R=>[1,2,3].reduce((a,l)=>a+(R.jst['made.'+l]||0),0)>=20,un:'ch.nurs'},
 tower:{n:'High Rise',d:'Have 3 fruit of size 8 or bigger in the jar at once.',ti:'Architect',tr:2,on:'tower',t:()=>true,un:'ch.sky'},
 combo7:{n:'Domino Effect',d:'Reach a combo of 7.',ti:'Toppler',tr:1,on:'merge',t:(R,d)=>d.combo>=6,un:'ch.dom'},
 /* long-haul ladder (v1.50): lifetime counts, a title each, lh = left out of the Almanac's completion, pg/of = progress shown on the Almanac and Titles screen */
 w25:{un:'pf.crown',n:'Winning Streak',d:'Win 25 runs.',ti:'Victor',tr:2,lh:1,of:25,pg:S=>S.wins||0,on:'run jar',t:(R,d,S)=>(S.wins||0)>=25},
 w50:{n:'Half Century',d:'Win 50 runs.',ti:'Conqueror',tr:3,lh:1,of:50,pg:S=>S.wins||0,on:'run jar',t:(R,d,S)=>(S.wins||0)>=50},
 w100:{n:'Centurion',d:'Win 100 runs.',ti:'Immortal',tr:4,lh:1,of:100,pg:S=>S.wins||0,on:'run jar',t:(R,d,S)=>(S.wins||0)>=100},
 l50:{n:'Back for More',d:'Lose 50 runs.',ti:'Persistent',tr:1,lh:1,of:50,pg:S=>(S['end.over']||0)+(S['end.drops']||0),on:'run end',t:(R,d,S)=>((S['end.over']||0)+(S['end.drops']||0))>=50,un:'pl.lemon'},
 l200:{n:'Glutton for Punishment',d:'Lose 200 runs.',ti:'Stubborn',tr:2,lh:1,of:200,pg:S=>(S['end.over']||0)+(S['end.drops']||0),on:'run end',t:(R,d,S)=>((S['end.over']||0)+(S['end.drops']||0))>=200},
 l500:{un:'pf.ghost',n:'Never Give Up',d:'Lose 500 runs.',ti:'Unbreakable',tr:3,lh:1,of:500,pg:S=>(S['end.over']||0)+(S['end.drops']||0),on:'run end',t:(R,d,S)=>((S['end.over']||0)+(S['end.drops']||0))>=500},
 r25:{n:'Regular',d:'Start 25 Rogue runs.',ti:'Regular',tr:0,lh:1,of:25,pg:S=>S.runs||0,on:'run',t:(R,d,S)=>(S.runs||0)>=25},
 r100:{n:'Frequent Flyer',d:'Start 100 Rogue runs.',ti:'Devotee',tr:1,lh:1,of:100,pg:S=>S.runs||0,on:'run',t:(R,d,S)=>(S.runs||0)>=100},
 r250:{n:'Lifer',d:'Start 250 Rogue runs.',ti:'Lifer',tr:2,lh:1,of:250,pg:S=>S.runs||0,on:'run',t:(R,d,S)=>(S.runs||0)>=250},
 r500:{n:'No Days Off',d:'Start 500 Rogue runs.',ti:'Fruit Fanatic',tr:3,lh:1,of:500,pg:S=>S.runs||0,on:'run',t:(R,d,S)=>(S.runs||0)>=500},
 m20k:{n:'Merge Machine',d:'Make 20,000 merges (over all your runs).',ti:'Machine',tr:3,lh:1,of:20000,pg:S=>S.merges||0,on:'run merge',t:(R,d,S)=>(S.merges||0)>=20000},
 m50k:{n:'Fifty Thousand',d:'Make 50,000 merges (over all your runs).',ti:'Unstoppable',tr:4,lh:1,of:50000,pg:S=>S.merges||0,on:'run merge',t:(R,d,S)=>(S.merges||0)>=50000},
 mel50:{n:'Melon Patch',d:'Make 50 Watermelons (over all your runs).',ti:'Melon Tycoon',tr:2,lh:1,of:50,pg:S=>S['made.10']||0,on:'run merge',t:(R,d,S)=>(S['made.10']||0)>=50},
 mel150:{n:'Melon Empire',d:'Make 150 Watermelons (over all your runs).',ti:'Melon Mogul',tr:3,lh:1,of:150,pg:S=>S['made.10']||0,on:'run merge',t:(R,d,S)=>(S['made.10']||0)>=150},
 mel500:{n:'Melon Legend',d:'Make 500 Watermelons (over all your runs).',ti:'Watermelon Royalty',tr:4,lh:1,of:500,pg:S=>S['made.10']||0,on:'run merge',t:(R,d,S)=>(S['made.10']||0)>=500},
 g500:{n:'Gold Reserve',d:'Merge 500 gold fruit (over all your runs).',ti:'Gold Hoarder',tr:3,lh:1,of:500,pg:S=>S.golds||0,on:'run gold',t:(R,d,S)=>(S.golds||0)>=500,un:'pl.gold'},
 g1500:{n:'El Dorado',d:'Merge 1,500 gold fruit (over all your runs).',ti:'El Dorado',tr:4,lh:1,of:1500,pg:S=>S.golds||0,on:'run gold',t:(R,d,S)=>(S.golds||0)>=1500},
 cr150:{n:'Crate Collector',d:'Get 150 crates (over all your runs).',ti:'Quartermaster',tr:2,lh:1,of:150,pg:S=>S.crates||0,on:'run crate',t:(R,d,S)=>(S.crates||0)>=150},
 cr400:{n:'Warehouse',d:'Get 400 crates (over all your runs).',ti:'Warehouse Keeper',tr:3,lh:1,of:400,pg:S=>S.crates||0,on:'run crate',t:(R,d,S)=>(S.crates||0)>=400},
 pf200:{n:'Feeding Time',d:'Your pets eat 200 fruit (over all your runs).',ti:'Pet Whisperer',tr:2,lh:1,of:200,pg:S=>(S['pet.cat']||0)+(S['pet.mole']||0)+(S['pet.hog']||0),on:'run pet',t:(R,d,S)=>((S['pet.cat']||0)+(S['pet.mole']||0)+(S['pet.hog']||0))>=200},
 pf750:{n:'Banquet',d:'Your pets eat 750 fruit (over all your runs).',ti:'Beastmaster',tr:3,lh:1,of:750,pg:S=>(S['pet.cat']||0)+(S['pet.mole']||0)+(S['pet.hog']||0),on:'run pet',t:(R,d,S)=>((S['pet.cat']||0)+(S['pet.mole']||0)+(S['pet.hog']||0))>=750},
 k250:{n:'Wrecking Crew',d:'Destroy 250 fruit (over all your runs).',ti:'Wrecker',tr:1,lh:1,of:250,pg:S=>S.kills||0,on:'run kill',t:(R,d,S)=>(S.kills||0)>=250},
 k1000:{n:'Demolition Derby',d:'Destroy 1,000 fruit (over all your runs).',ti:'Destroyer',tr:2,lh:1,of:1000,pg:S=>S.kills||0,on:'run kill',t:(R,d,S)=>(S.kills||0)>=1000},
 k3000:{n:'Scorched Orchard',d:'Destroy 3,000 fruit (over all your runs).',ti:'Fruit Reaper',tr:3,lh:1,of:3000,pg:S=>S.kills||0,on:'run kill',t:(R,d,S)=>(S.kills||0)>=3000},
 fu25:{n:'Mad Scientist',d:'Make 25 fusions (over all your runs).',ti:'Mad Scientist',tr:2,lh:1,of:25,pg:S=>S.fuses||0,on:'run fuse',t:(R,d,S)=>(S.fuses||0)>=25},
 fu100:{n:'Grand Alchemist',d:'Make 100 fusions (over all your runs).',ti:'Transmuter',tr:3,lh:1,of:100,pg:S=>S.fuses||0,on:'run fuse',t:(R,d,S)=>(S.fuses||0)>=100},
 b50:{n:'Boss Rush',d:'Beat 50 bosses (over all your runs).',ti:'Boss Breaker',tr:2,lh:1,of:50,pg:S=>S.bosses||0,on:'run jar',t:(R,d,S)=>(S.bosses||0)>=50},
 b200:{n:'Big Game',d:'Beat 200 bosses (over all your runs).',ti:'Big Game Hunter',tr:3,lh:1,of:200,pg:S=>S.bosses||0,on:'run jar',t:(R,d,S)=>(S.bosses||0)>=200},
 b500:{n:'Monster Hunter',d:'Beat 500 bosses (over all your runs).',ti:'Bane of Bosses',tr:4,lh:1,of:500,pg:S=>S.bosses||0,on:'run jar',t:(R,d,S)=>(S.bosses||0)>=500},
 /* v1.59, the user's idea: un can be a list, every key in it opens */
 teppan:{n:'Teppanyaki',d:'Win a run holding the Paring Knife (or Hibachi) and the Slingshot.',ti:'Teppan Chef',tr:3,on:'jar',t:(R,d)=>d.win&&R.tl.some(t=>t.id==='knife'||t.id==='hibachi')&&R.tl.some(t=>t.id==='sling'),un:['bg.wave','jk.oni','pf.oni']},
 /* v1.65, the user's idea: win holding 5 rock items (rkN: a fusion counts once per rock item in it, so fusing never lowers the count) */
 rock1:{n:'You Rock!',d:'Win a run holding 5 rock items: Rock Garden, Gargoyle, Pebble Polish, Geode, Petrify, Shatter. A fusion counts once for each of them in it.',ti:'Stonemason',tr:2,on:'jar',t:(R,d)=>d.win&&rkN(R)>=5,un:['jk.cobble','pl.rock']},
 rock4:{n:'Rock and/or Roll!',d:'Win a run on Ripeness 4 or higher holding 5 rock items (as in You Rock!).',ti:'Rolling Stone',tr:3,on:'jar',t:(R,d)=>d.win&&(R.stake||1)>=4&&rkN(R)>=5,un:'bg.rock'},
 rock8:{n:'Rock and Roll Hall of Fame, you!',d:'Win a run on Ripeness 8 holding 5 rock items (as in You Rock!).',ti:'Rock Star',tr:4,on:'jar',t:(R,d)=>d.win&&(R.stake||1)>=8&&rkN(R)>=5,un:'pf.rstar'},
 /* v1.147 skip awards (the user's ask with the skip rework). R.st.skips = jars skipped this run, R.st['tag.'+id] = skip rewards taken, R.st.pl12 = jar 1s and 2s played (mini bosses left out), R.shop.tkb = ticket charms bought, R.shop.fsd = free seeds bought */
 skip1:{n:'Fast Forward',d:'Skip a jar.',ti:'Skipper',tr:0,on:'skip',t:()=>true},
 skdbl:{n:'Double or Nothing',d:'Take Double Up while holding 20 coins or more.',ti:'Double Dealer',tr:1,on:'tag',t:(R,d)=>d.id==='dbl'&&d.n>=20},
 skamb:{n:'Golden Ticket',d:'Buy the Ambrosia charm an Ambrosia Ticket gives you.',ti:'Ticket Holder',tr:1,on:'buy',t:R=>!!(R.shop&&R.shop.tkb&&R.shop.tkb.amb)},
 skjui:{n:'Juice Bar',d:'Buy both Juiced charms from one Juice Box.',ti:'Bartender',tr:1,on:'buy',t:R=>!!(R.shop&&R.shop.tkb&&R.shop.tkb.juice>=2)},
 sksd:{n:'Seed Money',d:'Buy 3 free seeds from a Seed Sale in a single shop.',ti:'Bargain Hunter',tr:2,on:'seed',t:R=>!!(R.shop&&R.shop.fsd>=3)},
 skdet:{n:'The Long Way Round',d:'Take Detour twice in one run.',ti:'Wanderer',tr:2,on:'tag',t:R=>(R.st['tag.detour']||0)>=2},
 skhold:{n:'Pocketful',d:'Hold 3 skip rewards at once.',ti:'Pack Rat',tr:2,on:'tag',t:R=>Object.keys(R.tg).filter(k=>SKR[k]&&!SKR[k].x).length>=3},
 sk5:{n:'Truant',d:'Skip 5 jars in one run.',ti:'Truant',tr:2,on:'skip',t:R=>(R.st.skips||0)>=5,un:'ch.tnote'},
 sklg:{n:'Lucky Find',d:'Take a Legendary from a Rare Find.',ti:'Fortune Seeker',tr:3,on:'take',t:(R,d)=>!!(d.lg&&d.tier==='rare')},
 /* v1.156 Cursed charm awards (the user's go of 8 Dec; the charms stay open) */
 cu1:{n:'Hexed',d:'Buy a Cursed charm.',ti:'Hexed',tr:1,on:'buy',t:(R,d)=>!!(CH[d.id]&&CH[d.id].r===5)},
 cucr:{n:'Bad Omen',d:'Take a charm from a Cursed Crate.',ti:'Omen',tr:2,on:'take',t:(R,d)=>d.tier==='curse'&&d.k==='ch'},
 /* v1.158 Toolshed awards (the user's names and titles) */
 monkey:{n:'Back to Monkey',d:'Win a run after selling a Toolshed locked all your tools.',ti:'Garn Munky Mode',tr:3,on:'jar',t:(R,d)=>d.win&&!!R.tlk,un:'pl.munky'},
 illegal:{n:"That's Illegal!",d:'Hold 4 of the same tool.',ti:'Clone',tr:2,on:'buy take',t:R=>R.tl.some(t=>R.tl.filter(o=>o.id===t.id).length>=4),un:'bg.pegs'},
 monst:{n:'Jungle Floor',d:'Grow an Overripe fruit into a Peach (9).',ti:'Canopy',tr:2,on:'ovpeach',t:()=>true,un:'pl.peach'},
 cream:{n:'C.R.E.A.M',d:'Use Cash Out 4 times between two drops.',ti:'For the Children',tr:3,on:'cream',t:()=>true,un:['pf.cream','ss.boom','pl.mc']},
 cu3:{n:'Haunted',d:'Clear a jar holding 3 Cursed charms.',ti:'Haunted',tr:3,on:'jar',t:R=>R.ch.filter(c=>CH[c.id].r===5).length>=3},
 cuwin:{n:'Deal with the Devil',d:'Win a run holding a Cursed charm.',ti:'Warlock',tr:3,on:'jar',t:(R,d)=>!!d.win&&R.ch.some(c=>CH[c.id].r===5),un:'pl.devil'},
 cumir:{n:'Seven Years\' Bad Luck',d:'Clear 7 jars in one run holding Cracked Mirror.',ti:'Unlucky',tr:2,on:'jar',t:R=>(R.st.cmirj||0)>=7},
 cupact:{n:'Ironclad',d:'Clear a jar holding Iron Pact and 4 tools.',ti:'Ironclad',tr:2,on:'jar',t:R=>!!RG.has(R,'ipact')&&R.tl.length>=4},
 cudark:{n:'Night Vision',d:'Make 20 merges in the dark in one jar holding Lights Out.',ti:'Nocturnal',tr:2,on:'merge',t:R=>!!RG.has(R,'lout')&&(R.jst.dkm||0)>=20},
 cufool:{n:'The Fool',d:'Merge 5 Wildcards in one jar holding Tarot Deck.',ti:'The Fool',tr:2,on:'merge',t:R=>!!RG.has(R,'tarot')&&(R.jst.wilds||0)>=5},
 cucook:{n:'Boiling Point',d:'Make 10 merges in the top half of the jar in one jar holding Pressure Cooker.',ti:'Hothead',tr:2,on:'merge',t:R=>!!RG.has(R,'pcook')&&(R.jst.thm||0)>=10},
 custone:{n:'Stone Cold',d:'Have 8 rocks in the jar at once holding Heart of Stone.',ti:'Stone Cold',tr:2,on:'merge',t:(R,d)=>!!RG.has(R,'hstone')&&(d.rk||0)>=8},
 cuall:{n:'Full Coven',d:'Clear a jar holding each Cursed charm (over all your runs).',ti:'Coven',tr:3,on:'jar',t:(R,d,S)=>['cmir','ipact','lout','tarot','pcook','hstone'].every(k=>(S['hj.'+k]||0)>0),un:'pf.hexeye'},
 skall:{n:'Ticket Collector',d:'Take every skip reward at least once (over all your runs).',ti:'Ticket Collector',tr:2,of:10,pg:S=>RG.skP().filter(k=>S['tag.'+k]>0).length,on:'run tag',t:(R,d,S)=>RG.skP().every(k=>S['tag.'+k]>0)},
 sk50:{n:'Playing Hooky',d:'Skip 50 jars (over all your runs).',ti:'Hooky Player',tr:2,lh:1,of:50,pg:S=>S.skips||0,on:'run skip',t:(R,d,S)=>(S.skips||0)>=50},
 sk250:{n:'Absent Without Leave',d:'Skip 250 jars (over all your runs).',ti:'Absentee',tr:3,lh:1,of:250,pg:S=>S.skips||0,on:'run skip',t:(R,d,S)=>(S.skips||0)>=250},
 skwin:{n:'Express Lane',d:'Win a run having skipped 8 jars or more.',ti:'Fast Tracker',tr:3,on:'jar',t:(R,d)=>d.win&&(R.st.skips||0)>=8,un:['pf.ticket','ch.hpass']},
 sknone:{n:'No Show',d:'Win a run on Ripeness 4 or higher without playing a jar you could have skipped.',ti:'No Show',tr:4,on:'jar',t:(R,d)=>d.win&&(R.stake||1)>=4&&!R.st.pl12},
/* v1.148 variant awards: a ladder per fruit variant (drops over all your runs, vd.<variant>), Variety (different variants in one jar), Hybrid (a won run's share of variant drops), Full Bloom, Pure Strain, Under Glass. Hybrid opens Hybrid Vigour IV and the Terrarium Jar */
 vghost1:{n:'Spooked',d:'Drop 25 Ghost fruit (over all your runs).',ti:'Ghost Spotter',tr:1,lh:1,of:25,pg:S=>S['vd.ghost']||0,on:'drop',t:(R,d,S)=>(S['vd.ghost']||0)>=25},
 vghost2:{n:'Haunted',d:'Drop 200 Ghost fruit (over all your runs).',ti:'Ghost Hunter',tr:2,lh:1,of:200,pg:S=>S['vd.ghost']||0,on:'drop',t:(R,d,S)=>(S['vd.ghost']||0)>=200,un:['ch.seance','pl.ghost']},
 vghost3:{n:'Poltergeist',d:'Drop 1,000 Ghost fruit (over all your runs).',ti:'Exorcist',tr:3,lh:1,of:1000,pg:S=>S['vd.ghost']||0,on:'drop',t:(R,d,S)=>(S['vd.ghost']||0)>=1000},
 vballoon1:{n:'Hot Air',d:'Drop 25 Balloon fruit (over all your runs).',ti:'Party Guest',tr:1,lh:1,of:25,pg:S=>S['vd.balloon']||0,on:'drop',t:(R,d,S)=>(S['vd.balloon']||0)>=25},
 vballoon2:{n:"Up, Up and Away",d:'Drop 200 Balloon fruit (over all your runs).',ti:'Balloonist',tr:2,lh:1,of:200,pg:S=>S['vd.balloon']||0,on:'drop',t:(R,d,S)=>(S['vd.balloon']||0)>=200,un:'ch.popper'},
 vballoon3:{n:'Zeppelin',d:'Drop 1,000 Balloon fruit (over all your runs).',ti:'Aeronaut',tr:3,lh:1,of:1000,pg:S=>S['vd.balloon']||0,on:'drop',t:(R,d,S)=>(S['vd.balloon']||0)>=1000,un:'pf.balloon'},
 vglass1:{n:'Fragile',d:'Drop 25 Glass fruit (over all your runs).',ti:'Window Shopper',tr:1,lh:1,of:25,pg:S=>S['vd.glass']||0,on:'drop',t:(R,d,S)=>(S['vd.glass']||0)>=25},
 vglass2:{n:'Glass Act',d:'Drop 200 Glass fruit (over all your runs).',ti:'Glassblower',tr:2,lh:1,of:200,pg:S=>S['vd.glass']||0,on:'drop',t:(R,d,S)=>(S['vd.glass']||0)>=200,un:'ch.kintsugi'},
 vglass3:{n:'Hall of Mirrors',d:'Drop 1,000 Glass fruit (over all your runs).',ti:'Glazier',tr:3,lh:1,of:1000,pg:S=>S['vd.glass']||0,on:'drop',t:(R,d,S)=>(S['vd.glass']||0)>=1000,un:'pf.glass'},
 vovr1:{n:'Past Its Best',d:'Drop 25 Overripe fruit (over all your runs).',ti:'Bargain Hunter',tr:1,lh:1,of:25,pg:S=>S['vd.ovr']||0,on:'drop',t:(R,d,S)=>(S['vd.ovr']||0)>=25},
 vovr2:{n:'Fermenting',d:'Drop 200 Overripe fruit (over all your runs).',ti:'Brewer',tr:2,lh:1,of:200,pg:S=>S['vd.ovr']||0,on:'drop',t:(R,d,S)=>(S['vd.ovr']||0)>=200,un:'ch.compote'},
 vovr3:{n:'Compost Heap',d:'Drop 1,000 Overripe fruit (over all your runs).',ti:'Vintner',tr:3,lh:1,of:1000,pg:S=>S['vd.ovr']||0,on:'drop',t:(R,d,S)=>(S['vd.ovr']||0)>=1000,un:'pf.ovr'},
 vcham1:{n:'Now You See Me',d:'Drop 25 Chameleon fruit (over all your runs).',ti:'Lizard Spotter',tr:1,lh:1,of:25,pg:S=>S['vd.cham']||0,on:'drop',t:(R,d,S)=>(S['vd.cham']||0)>=25},
 vcham2:{n:'Shapeshifter',d:'Drop 200 Chameleon fruit (over all your runs).',ti:'Changeling',tr:2,lh:1,of:200,pg:S=>S['vd.cham']||0,on:'drop',t:(R,d,S)=>(S['vd.cham']||0)>=200,un:'ch.mimic'},
 vcham3:{n:'Master of Disguise',d:'Drop 1,000 Chameleon fruit (over all your runs).',ti:'Mimic',tr:3,lh:1,of:1000,pg:S=>S['vd.cham']||0,on:'drop',t:(R,d,S)=>(S['vd.cham']||0)>=1000,un:'pf.cham'},
 vthorn1:{n:'Prickly',d:'Drop 25 Thorny fruit (over all your runs).',ti:'Prickly',tr:1,lh:1,of:25,pg:S=>S['vd.thorn']||0,on:'drop',t:(R,d,S)=>(S['vd.thorn']||0)>=25},
 vthorn2:{n:'Thicket',d:'Drop 200 Thorny fruit (over all your runs).',ti:'Hedge Trimmer',tr:2,lh:1,of:200,pg:S=>S['vd.thorn']||0,on:'drop',t:(R,d,S)=>(S['vd.thorn']||0)>=200,un:'ch.briar'},
 vthorn3:{n:'Crown of Thorns',d:'Drop 1,000 Thorny fruit (over all your runs).',ti:'Thornlord',tr:3,lh:1,of:1000,pg:S=>S['vd.thorn']||0,on:'drop',t:(R,d,S)=>(S['vd.thorn']||0)>=1000,un:'pf.thorn'},
 vpod1:{n:'Podcast',d:'Drop 25 Seedpod fruit (over all your runs).',ti:'Podcaster',tr:1,lh:1,of:25,pg:S=>S['vd.pod']||0,on:'drop',t:(R,d,S)=>(S['vd.pod']||0)>=25},
 vpod2:{n:'Seed Bank',d:'Drop 200 Seedpod fruit (over all your runs).',ti:'Seed Banker',tr:2,lh:1,of:200,pg:S=>S['vd.pod']||0,on:'drop',t:(R,d,S)=>(S['vd.pod']||0)>=200,un:'ch.pea'},
 vpod3:{n:'Sower',d:'Drop 1,000 Seedpod fruit (over all your runs).',ti:'Sower of Seeds',tr:3,lh:1,of:1000,pg:S=>S['vd.pod']||0,on:'drop',t:(R,d,S)=>(S['vd.pod']||0)>=1000,un:'pf.pod'},
 vyolk1:{n:'Double Take',d:'Drop 25 Double Yolk fruit (over all your runs).',ti:'Yolk Folk',tr:1,lh:1,of:25,pg:S=>S['vd.yolk']||0,on:'drop',t:(R,d,S)=>(S['vd.yolk']||0)>=25},
 vyolk2:{n:'Scrambled',d:'Drop 200 Double Yolk fruit (over all your runs).',ti:'Egghead',tr:2,lh:1,of:200,pg:S=>S['vd.yolk']||0,on:'drop',t:(R,d,S)=>(S['vd.yolk']||0)>=200,un:'ch.tyolk'},
 vyolk3:{n:'Clutch of Eggs',d:'Drop 1,000 Double Yolk fruit (over all your runs).',ti:'Egg Whisperer',tr:3,lh:1,of:1000,pg:S=>S['vd.yolk']||0,on:'drop',t:(R,d,S)=>(S['vd.yolk']||0)>=1000,un:'pf.yolk'},
 vary1:{n:'Mixed Bag',d:'Drop 3 different fruit variants in one jar.',ti:'Collector',tr:1,on:'drop',t:R=>Object.keys(R.jst||{}).filter(k=>k.slice(0,3)==='vd.').length>=3,un:'ch.spec'},
 vary2:{n:'Botanical Garden',d:'Drop 5 different fruit variants in one jar.',ti:'Botanist',tr:2,on:'drop',t:R=>Object.keys(R.jst||{}).filter(k=>k.slice(0,3)==='vd.').length>=5,un:'ch.mutag'},
 vary3:{n:'Full Catalogue',d:'Drop 8 different fruit variants in one jar.',ti:'Curator',tr:3,on:'drop',t:R=>Object.keys(R.jst||{}).filter(k=>k.slice(0,3)==='vd.').length>=8,un:'ch.chim'},
 hyb1:{n:'Hybrid',d:'Win a run where at least 15% of the fruit you dropped were variants.',ti:'Cross-Breeder',tr:2,on:'jar',t:(R,d)=>d.win&&(R.st.drops||0)>=40&&(R.st.vdrops||0)/R.st.drops>=0.15,un:'ch.hvig4'},
 hyb2:{n:'Hybrid Strain',d:'Win a run where at least 25% of the fruit you dropped were variants.',ti:'Breeder',tr:3,on:'jar',t:(R,d)=>d.win&&(R.st.drops||0)>=40&&(R.st.vdrops||0)/R.st.drops>=0.25,un:'jar.terra'},
 hyb3:{n:'Hybrid Swarm',d:'Win a run where at least 40% of the fruit you dropped were variants.',ti:'Geneticist',tr:4,on:'jar',t:(R,d)=>d.win&&(R.st.drops||0)>=40&&(R.st.vdrops||0)/R.st.drops>=0.4,un:'fs.mutant'},
 bloom:{n:'Full Bloom',d:'Hold Hybrid Vigour IV.',ti:'In Full Bloom',tr:3,on:'buy take',t:R=>!!RG.has(R,'hvig4')},
 pure:{n:'Pure Strain',d:'Clear a jar of 15 drops or more where 90% of the fruit you dropped were one variant.',ti:'Purist',tr:4,on:'jar',t:R=>{const J=R.jst||{},n=J.drops||0;return n>=15&&Object.keys(J).some(k=>k.slice(0,3)==='vd.'&&J[k]>=n*.9);},un:'jk.spec'},
 terra4:{n:'Under Glass',d:'Win a run with the Terrarium Jar on Ripeness 4 or higher.',ti:'Glasshouse Keeper',tr:4,on:'jar',t:(R,d)=>d.win&&R.jarId==='terra'&&(R.stake||1)>=4,un:'bg.canopy'},
 /* v1.149 double variants: one award opens each pair's Orchard fusion (both variants in one jar), a ladder per double opens its profile picture, and the grind opens The Splice */
 dvwg:{n:'Glass Ghost',d:'Drop 6 Ghost and 6 Glass fruit in one jar.',ti:'Medium',tr:3,on:'drop',t:R=>{const J=R.jst||{};return (J['vd.ghost']||0)>=6&&(J['vd.glass']||0)>=6;},un:'fu.hglass'},
 dvpf:{n:'Up and Away',d:'Drop 6 Balloon and 6 Seedpod fruit in one jar.',ti:'Dandelion Puffer',tr:3,on:'drop',t:R=>{const J=R.jst||{};return (J['vd.balloon']||0)>=6&&(J['vd.pod']||0)>=6;},un:'fu.pufv'},
 dvre:{n:'Bad Eggs',d:'Drop 6 Overripe and 6 Double Yolk fruit in one jar.',ti:'Henkeeper',tr:3,on:'drop',t:R=>{const J=R.jst||{};return (J['vd.ovr']||0)>=6&&(J['vd.yolk']||0)>=6;},un:'fu.hhen'},
 dvbl:{n:'Spiky Customer',d:'Drop 6 Chameleon and 6 Thorny fruit in one jar.',ti:'Herpetologist',tr:3,on:'drop',t:R=>{const J=R.jst||{};return (J['vd.cham']||0)>=6&&(J['vd.thorn']||0)>=6;},un:'fu.lthick'},
 dv1:{n:'Double Trouble',d:'Drop a double variant.',ti:'Hybridist',tr:1,on:'drop',t:R=>(R.st.dvd||0)>=1},
 dv3:{n:'Strange Hybrids',d:'Drop 2 different double variants in one jar.',ti:'Splicer',tr:3,on:'drop',t:R=>Object.keys(R.jst||{}).filter(k=>k.slice(0,3)==='dv.').length>=2},
 dv4:{n:'Menagerie',d:'Drop 4 different double variants in one run.',ti:'Zookeeper',tr:4,on:'drop',t:R=>Object.keys(R.st||{}).filter(k=>k.slice(0,3)==='dv.').length>=4},
 dvlg:{n:'Spliced',d:'Drop 250 double variants (over all your runs).',ti:'Gene Splicer',tr:3,lh:1,of:250,pg:S=>S.dvd||0,on:'drop',t:(R,d,S)=>(S.dvd||0)>=250,un:'ch.splice'},
 dvw2:{n:'Through the Looking Glass',d:'Drop 100 Wraithglass fruit (over all your runs).',ti:'Glass Medium',tr:3,lh:1,of:100,pg:S=>S['dv.wgl']||0,on:'drop',t:(R,d,S)=>(S['dv.wgl']||0)>=100,un:'pf.wgl'},
 dvp2:{n:'Puff Piece',d:'Drop 100 Puffball fruit (over all your runs).',ti:'Puffball',tr:3,lh:1,of:100,pg:S=>S['dv.puf']||0,on:'drop',t:(R,d,S)=>(S['dv.puf']||0)>=100,un:'pf.puf'},
 dvr2:{n:'Rotten to the Core',d:'Drop 100 Rotten Egg fruit (over all your runs).',ti:'Bad Egg',tr:3,lh:1,of:100,pg:S=>S['dv.regg']||0,on:'drop',t:(R,d,S)=>(S['dv.regg']||0)>=100,un:'pf.regg'},
 dvb2:{n:'Thorny Devil',d:'Drop 100 Bramble Lizard fruit (over all your runs).',ti:'Lizard King',tr:3,lh:1,of:100,pg:S=>S['dv.blz']||0,on:'drop',t:(R,d,S)=>(S['dv.blz']||0)>=100,un:'pf.blz'},
 wardrobe:{n:'Costume Party',d:'Unlock 12 players (not counting this one).',ti:'Quick Change',tr:3,of:12,pg:()=>plN(),on:'run start jar',t:()=>plN()>=12,un:'pl.melon'},
 /* v1.173 batch 2b awards (the user's go of 14 Dec; rewards vary: a background, a sound set, a fruit skin, a jar skin, an animated title) */
 lori5n:{n:'Birds of a Feather',d:'Hold 5 Rainbow Lorikeets at once.',ti:'Rainbow',tr:1,on:'buy take jar',t:R=>RG.cp(R,'lori')>=5},
 birding:{n:'Birding',d:'Hold every kind of bird in one run: Magpie, Cockatoo, Lorikeet, Falcon, Currawong, Whipbird, Bell Miner and Early Bird.',ti:'Twitcher',tr:3,of:8,pg:()=>typeof RUN!=='undefined'&&RUN&&RUN.st&&RUN.st.bdk?RUN.st.bdk.length:0,on:'buy take fuse jar start',t:R=>{const s=R.st.bdk=R.st.bdk||[];for(const k of['mag','ckt','lori','falc','curr','whip','bmin','early'])if(!s.includes(k)&&(k==='early'?RG.hz(R,'early'):PK[k].some(id=>RG.has(R,id))))s.push(k);return s.length>=8;},un:'bg.dawn'},
 ckt40:{n:'Headbanger',d:'Make 40 cockatoo bites in one run.',ti:'Headbanger',tr:1,on:'pet',t:R=>(R.st['pet.ckt']||0)>=40},
 tvel:{n:'Terminal Velocity',d:'Make a falcon dive merge on 3 drops in a row.',ti:'390 km/h',tr:2,on:'dive',t:(R,d)=>(d.s||0)>=3},
 enc2:{n:'Encore Encore',d:'Make two Encore ×3 merges in a row.',ti:'Encore!',tr:2,on:'enc2',t:()=>true},
 ding:{n:'Ding Ding',d:'Ring 5 Peals in one jar.',ti:'Ting!',tr:2,on:'peal',t:R=>(R.jst.peals||0)>=5,un:'ss.bell'},
 cod:{n:'Crack of Dawn',d:'Make 4 merges in one whipbird crack in the first 6 drops of a jar.',ti:'Whipcrack',tr:2,on:'cod',t:()=>true},
 qk10:{n:'Happiest Animal',d:'Make 10 merges in a row in the quokka\'s patch.',ti:'Smile!',tr:2,on:'qk10',t:()=>true},
 gild30:{n:'Hoarder',d:'Have your magpie gild 30 fruit in one run.',ti:'Shiny!',tr:1,on:'pet',t:R=>(R.st['pet.mag']||0)>=30,un:'fs.silver'},
 bath15:{n:'Bird Bath Time',d:'Give your birds 15 baths in one jar.',ti:'Splish Splash',tr:2,on:'bath',t:R=>(R.jst.baths||0)>=15},
 wwar:{n:'Wildlife Warrior',d:'Hold 5 Australian pets at once.',ti:'Wildlife Warrior',tr:2,on:'buy take fuse jar',t:R=>ausN(R)>=5,un:'jk.gum'},
 crikey:{n:'Crikey!',d:'Win a run holding 5 Australian pets.',ti:'Crikey!',tr:4,on:'jar',t:(R,d)=>!!d.win&&ausN(R)>=5,secret:1},
 /* v1.269 the kept looks (the user, 29 Dec: niche deeds, some only in Endless, the best looks the deepest). Nothing before the update counts: each reads a count of the run or jar that began with v1.269 (rgEv), or kb.<boss>, wins from v1.269 on. Drawings: award-looks.js */
 klaur:{n:'Victory Lap',d:'Beat the depth 24 boss.',ti:'Thrice Crowned',tr:4,on:'jar',t:(R,d)=>!!d.boss&&d.jar===2&&d.depth>=24,un:'fm.laurel'},
 kvoid:{n:'No Escape',d:'At depth 9 or deeper, one Singularity black hole merges 6 fruit at once.',ti:'Spaghettified',tr:4,on:'hole',t:(R,d)=>R.depth>=9&&d.n>=6,un:'fm.void'},
 kphx:{n:'Rise and Rise Again',d:'Phoenix saves you 14 times in one run.',ti:'Reborn',tr:4,on:'net',t:R=>(R.st.phxr||0)>=14,un:'pl.phoenix'},
 khell:{n:'Ninth Circle',d:'Beat the depth 9 boss holding 2 Cursed charms.',ti:'Damned',tr:4,on:'jar',t:(R,d)=>!!d.boss&&d.jar===2&&d.depth===9&&R.ch.filter(c=>CH[c.id].r===5).length>=2,un:'fm.hell'},
 kvolc:{n:'Krakatoa',d:'Volcano gains +25 Mult in one run.',ti:'Volcanologist',tr:4,on:'kill',t:R=>(R.st.volk||0)>=250,un:'bg.volcano'},
 krog:{n:"Rogues' Gallery",d:'Beat every boss, the final bosses too.',ti:'Most Wanted',tr:4,on:'jar',t:(R,d,S)=>Object.keys(BOSS).every(k=>S['kb.'+k]>0),pg:S=>Object.keys(BOSS).filter(k=>S['kb.'+k]>0).length,of:Object.keys(BOSS).length,un:'fs.rogues'},
 ksling:{n:'Off Both Walls',d:'A fruit you throw bounces off both walls, then merges with the first fruit it touches.',ti:'Trickster',tr:3,on:'merge',t:(R,d)=>!!(d.kl&&d.kl.b2),un:'pf.sling'},
 kknock:{n:'One-Hit Wonder',d:'At depth 9 or deeper, one merge scores a boss\'s whole target. Beat the boss.',ti:'Heavy Hitter',tr:3,on:'jar',t:(R,d)=>!!d.boss&&d.depth>=9&&R.jst.bm>=d.quota,un:'pf.knock'},
 ktwice:{n:'Twice Burned',d:'Overflow twice in one boss jar, get saved both times, and beat the boss.',ti:'Firewalker',tr:3,on:'jar',t:(R,d)=>!!d.boss&&R.jst.sv>=2,un:'pf.phoenix'},
 kbomb:{n:'Down to the Wire',d:'Reach a boss\'s target with a Boom blast when you have 1 drop or none left.',ti:'Bomb Squad',tr:3,on:'bmwin',t:()=>true,un:'pl.bomb'},
 kdeja:{n:'Deja Vu',d:'Merge all 6 of the drops Time Machine repeats in one jar.',ti:'Timekeeper',tr:4,on:'merge',t:R=>R.jst.tm>=6,un:'bg.clock'},
 kalch:{n:'Lead to Gold',d:'Have gold fruit of 6 different sizes in the jar at once.',ti:'24 Carat',tr:3,on:'merge',t:(R,d)=>d.gs>=6,un:'pl.alch'},
 khot:{n:'Heating Up',d:'Reach a combo of 5 in 12 jars in a row.',ti:'On Fire',tr:3,on:'jar',t:R=>(R.st.hot||0)>=12,un:'pf.streak'},
 ktarot:{n:'It Was Foretold',d:'Holding Fortune Teller, 8 drops in a row merge with the first fruit they touch.',ti:'Soothsayer',tr:3,on:'merge',t:R=>klRow(R.jst.fq)>=8,un:'bg.tarot'},
 kmine:{n:'Motherlode',d:'Turn 4 rocks into gold fruit in one jar.',ti:'Forty-Niner',tr:3,on:'geo',t:R=>R.jst.geo>=4,un:'pl.miner'},
 kcat:{n:'One of Everything',d:'Your caterpillar eats a Cherry, Strawberry, Grape, Lemon and Orange in that order in one run. Other meals between them are fine.',ti:'Plump',tr:3,on:'pet',t:R=>(R.st.cc||0)>=5,un:'pl.cater'},
 kkrak:{n:'Dead Reckoning',d:'Merge 3 of the Kraken\'s shifting fruit with the first fruit they touch, and beat it.',ti:'Kraken Tamer',tr:3,on:'jar',t:(R,d)=>d.boss==='kraken'&&R.jst.shf>=3,un:'fm.krak'},
 kweb:{n:'Tall Tale',d:'In phase 2, the fruit Anansi collects is a Rockmelon (10) or bigger. Beat him.',ti:'Storyteller',tr:3,on:'jar',t:(R,d)=>d.boss==='collect'&&R.jst.tall>0,un:'fm.web'},
 kfrost:{n:'Cold Shoulder',d:'Land 3 Frozen fruit that freeze nothing, and beat Cold Snap.',ti:'Snowflake',tr:3,on:'jar',t:(R,d)=>d.boss==='ice'&&R.jst.ice0>=3,un:'fm.frost'},
 krot:{n:'Penicillin',d:'Beat The Rot with 8 mouldy fruit in the jar.',ti:'Mould Breaker',tr:3,on:'jar',t:(R,d)=>d.boss==='rot'&&d.mo>=8,un:'fm.rot'},
 kstorm:{n:'Lightning Rod',d:'Beat The Storm with every bolt dodged, 2 or more.',ti:'Grounded',tr:3,on:'jar',t:(R,d)=>d.boss==='storm'&&R.jst.zm>=2&&!R.jst.zh,un:'fm.storm'},
};
const klRow=q=>{let b=0;const S=new Set(q||[]);for(const a of S){let n=1;while(S.has(a+n))n++;b=Math.max(b,n);}return b;}; /* the longest run of drops in a row in a list of drop numbers */
const ausN=R=>['mag','bat','fox','bpos','rpos','ckt','lori','falc','curr','whip','bmin','qok'].filter(k=>PK[k].some(id=>R.ch.some(c=>c.id===id))).length; /* v1.173 Australian pets held (the Magpie is an Australian magpie, the user, 14 Dec) */
function unL(a){return[].concat(a.un||[]);} /* the keys an award opens (un is one key or a list) */
const plN=()=>Object.keys(COS.pl).filter(k=>k!=='melon'&&!PF.lk('pl.'+k)).length; /* players unlocked, for Costume Party */
const acOn=id=>!ACH[id].old||!!(PF.d&&PF.d.ach[id]),cosOn=key=>!LOCK[key]||acOn(LOCK[key]); /* v1.189 old = an award for a jar that is gone (v1.124): listed, with its look, only by those who earned it */
/* looks that are in the game but have no award yet (v1.193, the user): locked, listed as a secret, left out of the "x of y" count. To open one: give an award un:'fs.cut' and take it off this list */
const SOON=new Set();
/* v1.245 looks sold in the daily shop (daily.js): key -> price in Buds. Locked until bought (stats bsp.<key>), never opened by an award */
/* 27 Dec 2026 starts over (the user, v1.245): the day the dailies' rewards went live has a new seed, a new attempt and its own board (daily/920814, a path the rules allow); a run of the old one is dropped (RG.saved) */
const DLR=20814,DLE=20815/* the first daily that ends at its last boss (28 Dec 2026, the user) */,DSP={};for(const[p,k,L]of[[300,'pf','piggy clover fuse mtree glade mring battery metro'],[1500,'fm','jack gear hive vine rind'],[700,'pl','gard piggy slot jester windup shroom dand'],[1100,'bg','cave vault zen pantry glass circus hive slots shroom'],[1300,'fs','cut sweet tide']])for(const id of L.split(' '))DSP[k+'.'+id]=p; /* the user's prices, 27 Dec (frames cost the most: they show on the leaderboard and there are few); art in shop-backs.js and shop-looks.js */
const LOCK={};for(const id in ACH)for(const k of unL(ACH[id]))LOCK[k]=id;
const ACHQ=[]; /* awards earned and not yet shown */
function achCheck(R,n,d){for(const id in ACH){const a=ACH[id];if(PF.d.ach[id]||!a.on.split(' ').includes(n))continue;let hit=false;try{hit=!!a.t(R,d,PF.d.stats);}catch(e){}if(!hit)continue;
  PF.d.ach[id]=Date.now();for(const k of unL(a))PF.d.unlocked[k]=Date.now();PF.dirty=1;(R.got=R.got||[]).push(id);ACHQ.push(id);}}
/* the name of what an award unlocks, e.g. "Twin (tool)" */
function unName(key){if(Array.isArray(key))return key.map(unName).join(' and ');const[k,id]=key.split('.');return k==='ch'?CH[id].n+' (charm)':k==='tl'?TL[id].n+' (tool)':k==='up'?UPG[id].n+' (upgrade)':k==='us'?USB[id].n+' (bag item)':k==='fu'?(CH[id]||TL[id]).n+' (fusion)':k==='jar'?(typeof JARS!=='undefined'&&JARS[id]?JARS[id].n:'A starting jar')+' (starting jar)':COS[k]&&COS[k][id]?COS[k][id].n+' ('+COSK[k]+')':key;}
const unKind=key=>Array.isArray(key)?key.map(unKind).join(' and '):({ch:'a charm',tl:'a tool',up:'an upgrade',us:'a bag item',fu:'a fusion',jar:'a starting jar'}[key.split('.')[0]])||'a '+COSK[key.split('.')[0]];
/* Almanac completion, 0 to 100: things met (charms, tools, fusions, upgrades, seeds, bosses; locked ones do not count) plus awards earned */
function alPct(){const P=PF.d||PF.load(),ks=[...Object.keys(CH).filter(k=>!CH[k].dev).map(k=>(CH[k].fu?'fu.':'ch.')+k),...Object.keys(TL).map(k=>(TL[k].fu?'fu.':'tl.')+k),...Object.keys(UPG).map(k=>'up.'+k),...[1,2,3,4,5,6,7,8,9,10].map(l=>'sd.'+l),...Object.keys(BOSS).map(k=>'boss.'+k)],as=Object.keys(ACH).filter(k=>!ACH[k].meta&&!ACH[k].lh&&!ACH[k].old);
 return Math.floor((ks.filter(k=>P.seen[k]&&!PF.lk(k)).length+as.filter(k=>P.ach[k]).length)/(ks.length+as.length)*100);}

