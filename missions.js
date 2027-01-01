/* Overripe: the daily missions (the user, 31 Dec): three small jobs a day for your own runs and the daily, an easy one (10 Buds), a medium one (15) and a hard one (20).
   MSN is the roster: id: [tier, icon, what it says, how many, event, f(d, R) = how much this event adds]. An event is one rgEv sends (rogue.js, "Run events"); what merged comes with 'merge' (sps, db, gf, gg, ca, engine.js). The odds that a run gets one done: BALANCE.md "Daily missions".
   Which three: each tier is dealt like a deck, shuffled by its own seed, so nothing comes back before the whole tier has been dealt, and everybody gets the same three. One that needs something you have not opened yet (need) is passed over for one from half a deck away, so that one is not back the next day. The day's three are kept in store 'msn', so opening something never swaps one half way.
   The count is in the profile as dm.<slot> = day * 1e5 + how many, the pay as bud.m<day>.<slot>: both only ever go up, so two devices merge right (mergeProfile keeps the larger), and a mission pays once. The day turns over with the daily run (dayN).
   All three of a day done give one more scratchy (msAll). They count in a solo run of your own, on any jar, and in the daily run (the user, 31 Dec). Not in a race, co-op or a challenge, the tutorial or a dev run. */
const MSP=[10,15,20],MSH=['Easy','Medium','Hard'];
const msV=v=>d=>d.sps&&d.sps.includes(v)?1:0,msJ=(R,k)=>(R.jst||{})[k]||0;
/* the kinds of variant merged so far this run, on the run itself (it goes with the save) */
const msKn=(R,d)=>{const s=R.st.vk||(R.st.vk={});for(const v of d.sps||[])if(v&&VSPS.has(v))s[v]=1;return Object.keys(s).length;};
/* the best Ripeness a jar of yours can start on, and a jar of the day out of those you have open */
const msRp=()=>Math.max(...Object.keys(JARS).filter(j=>!PF.lk('jar.'+j)).map(j=>RG.stakeMax(j)));
function msJr(d){const L=Object.keys(JARS).filter(j=>!PF.lk('jar.'+j)&&j!=='hard');return L[Math.floor(mb32(sdH('msj'+d))()*L.length)];}
/* pets held, rocks in the jar, a boss beaten at depth n or deeper, when the last drops were. guest: the variant of the day */
const msPt=R=>R.ch.filter(c=>PLK[c.id]).length,msRk=()=>G.g.snap().filter(f=>f[3]==='stone').length,msBo=(d,n)=>d.boss&&d.jar===2&&d.depth>=(n||1),msT=[];
const MSGV={ovr:'Overripe fruit',pod:'Seedpods',yolk:'Double Yolks'},msGv=d=>{const L=Object.keys(MSGV);return L[Math.floor(mb32(sdH('msg'+d))()*L.length)];};
const MSN={
 /* easy: most runs do it, even a short one */
 bull:[0,'bull','Land 15 merges where the fruit you dropped touched nothing else first.',15,'merge',d=>d.bull?1:0],
 combo5:[0,'cresc','Reach a combo of 5.',1,'merge',d=>d.combo>=4],
 orange:[0,'fr4','Make 20 Oranges (5).',20,'merge',d=>d.l===4],
 tools:[0,'belt','Use your tools 10 times.',10,'tool',()=>1],
 crate:[0,'crate_wood','Open 2 crates.',2,'crate',()=>1],
 seed:[0,'seedbag','Buy 4 seeds.',4,'seed',()=>1],
 up:[0,'svault','Buy 3 upgrades.',3,'up',()=>1],
 ct:[0,'sign','Clear 2 jars with a contract signed.',2,'ct',()=>1],
 boss:[0,'trophy','Beat 2 bosses.',2,'jar',d=>d.boss&&d.jar===2],
 left:[0,'drop','Clear a jar with 10 drops left.',1,'jar',d=>d.left>=10],
 tidy:[0,'tidy','Clear a jar with 5 fruit or fewer left in it.',1,'jar',d=>d.fn<=5],
 jars:[0,'jar_classic','Clear 6 jars.',6,'jar',()=>1],
 mult:[0,'abacus','Score a merge with ×10 Mult or more.',1,'merge',d=>d.m>=10],
 sell:[0,'lchange','Sell 3 charms or tools.',3,'sell',d=>!d.k||d.k==='ch'||d.k==='tl'],
 roll:[0,'dice','Reroll the shop 5 times.',5,'roll',()=>1],
 skip:[0,'road','Skip 2 jars.',2,'skip',()=>1],
 broke:[0,'us_iou','Leave the shop with 0 coins.',1,'start',(d,R)=>R.brk>=1&&R.coins===0],
 save:[0,'piggy','Start a jar with 15 coins or more.',1,'start',(d,R)=>RG.tyNet(R)>=15],
 early:[0,'early','Make 6 merges with the first 6 drops of a jar.',1,'merge',(d,R)=>R.jst.drops<=6&&R.jst.merges>=6],
 grove:[0,'green','Clear 3 jars holding 2 Orchard items or more.',3,'jar',(d,R)=>R.or.length>=2],
 rush:[0,'rfire','Drop 10 fruit in 10 seconds.',1,'drop',()=>{const t=performance.now();msT.push(t);while(t-msT[0]>1e4)msT.shift();return msT.length>=10;}],
 /* medium: a good run does it, or a build that goes for it */
 combo8:[1,'wildfire','Reach a combo of 8.',1,'merge',d=>d.combo>=7],
 twice:[1,'scales','Beat a boss with twice its target.',1,'jar',d=>d.boss&&d.jar===2&&d.score>=2*d.quota],
 hands:[1,'lock','Beat a boss without using a tool.',1,'jar',(d,R)=>d.boss&&d.jar===2&&!msJ(R,'tools')],
 boss5:[1,'king','Beat 5 bosses.',5,'jar',d=>d.boss&&d.jar===2],
 fuse:[1,'fuse','Make a fusion.',1,'fuse',()=>1],
 glass:[1,'ggraft','Merge 2 Glass fruit.',2,'merge',msV('glass')],
 sticky:[1,'honey','Merge 5 Sticky fruit.',5,'merge',msV('sticky')],
 high:[1,'ladder','Make 15 merges in the top half of the jar.',15,'merge',d=>d.th],
 big:[1,'spark','Score 5,000 points with one merge.',1,'merge',d=>d.p>=5000],
 gold:[1,'gold','Merge 3 gold fruit.',3,'merge',d=>d.gold],
 pine:[1,'fr7','Make 3 Pineapples (8).',3,'merge',d=>d.l===7],
 pets:[1,'cat','Have your pets act 20 times.',20,'pet',()=>1],
 kinds:[1,'spec','Merge 3 kinds of variant fruit in one run.',1,'merge',(d,R)=>msKn(R,d)>=3],
 jar3:[1,p=>'jar_'+p,p=>`Beat the depth 3 boss with the ${JARS[p].n}.`,1,'jar',(d,R,p)=>d.boss&&d.jar===2&&d.depth>=3&&(R.jarId||'classic')===p,{ok:()=>1,p:msJr}],
 pack:[1,'pack','Beat a boss holding 3 pets.',1,'jar',(d,R)=>msBo(d)&&msPt(R)>=3],
 light:[1,'room','Beat the depth 3 boss holding 3 charms or fewer.',1,'jar',(d,R)=>msBo(d,3)&&R.ch.length<=3],
 small:[1,'fr5','Beat the depth 2 boss without making an Apple (6) or bigger.',1,'jar',(d,R)=>msBo(d,2)&&![5,6,7,8,9,10].some(l=>R.jst['made.'+l])],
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
 /* hard: a build made for it, or a win */
 coil:[2,'cwill','Merge a Coiled fruit while it is in the air.',1,'merge',d=>d.ca],
 gapple:[2,'gapple','Merge a gold Apple (6).',1,'merge',d=>d.gf===5],
 rip2:[2,'jar_hard','Win a run on Ripeness 2 or higher.',1,'jar',(d,R)=>d.win&&(R.stake||1)>=2,{ok:()=>msRp()>=2}],
 rip4:[2,'jar_hard','Win a run on Ripeness 4 or higher.',1,'jar',(d,R)=>d.win&&(R.stake||1)>=4,{ok:()=>msRp()>=4}],
 jarw:[2,p=>'jar_'+p,p=>`Win a run with the ${JARS[p].n}.`,1,'jar',(d,R,p)=>d.win&&(R.jarId||'classic')===p,{ok:()=>1,p:msJr}],
 combo12:[2,'marathon','Reach a combo of 12.',1,'merge',d=>d.combo>=11],
 melon:[2,'fr10','Make a Watermelon (11).',1,'merge',d=>d.l===10],
 pair:[2,'hunter','Merge two gold fruit with each other.',1,'merge',d=>d.gg],
 dbl:[2,'splice','Merge a fruit that is two variants at once.',1,'merge',d=>d.db],
 fuse2:[2,'blend','Make 2 fusions in one run.',1,'fuse',(d,R)=>((R.st||{}).fuses||0)>=2],
 ghost:[2,'haunt','Merge 3 Ghost fruit.',3,'merge',msV('ghost')],
 float:[2,'bvine','Merge 3 Balloon fruit.',3,'merge',msV('balloon')],
 cham:[2,'cplum','Merge 3 Chameleons.',3,'merge',msV('cham')],
 thorn:[2,'bhedge','Merge 2 Thorny fruit.',2,'merge',msV('thorn')],
 wild:[2,'wcard','Merge 5 Wildcards.',5,'merge',d=>d.wd],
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
};
/* the hardest: these also give a scratchy, as good as one for a won daily run (the user, 31 Dec: "certain hard dailies ... every now and then"). 12 of the 25 hard ones, so nearly every second day. Hard ones only: a day has one key, m<day>, so a second such mission on a day would give nothing */
const MSC=new Set(['coil','gapple','pair','dbl','rip4','zoo','farm','cheap','mostv','hooky','rocks','gild']);
const msOk=R=>!!R&&!R.dev&&!R.tut&&!R.chl&&!R.tgr;
function msDeck(t,k){const r=mb32(sdH('msn'+t+'.'+k)),L=Object.keys(MSN).filter(id=>MSN[id][0]===t);for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]];}return L;}
/* the three of day d for this player. A deck's first card is never the last of the deck before */
function msPick(d){return[0,1,2].map(t=>{const n=msDeck(t,0).length,k=Math.floor(d/n),L=msDeck(t,k),P=msDeck(t,k-1);if(L[0]===P[n-1])L.push(L.shift());for(let i=0;i<n;i++){const id=L[(d%n+(i?(n>>1)+i:0))%n],q=MSN[id][6];if(!q||q.ok())return q&&q.p?id+':'+q.p(d):id;}return L[0];});}
let msC=null;function msDay(){const d=dayN();if(msC&&msC.d===d)return msC;const o=store.get('msn',null),ok=o&&o.d===d&&Array.isArray(o.L)&&o.L.length===3&&o.L.every(s=>MSN[String(s).split(':')[0]]);msC=ok?o:{d,L:msPick(d)};if(!ok)store.set('msn',msC);return msC;}
/* today's three as things to show: c 1 if it also gives a scratchy, 2 while that waits to be scratched, t the tier, d the text, n of how many, ok done, b its Buds */
function msL(){const{d,L}=msDay(),S=budS();return L.map((s,i)=>{const[id,p]=s.split(':'),m=MSN[id],v=S['dm.'+i]||0,ok=!!S[`bud.m${d}.${i}`],of=m[3];return{i,id,p,t:m[0],ic:typeof m[1]==='function'?m[1](p):m[1],d:typeof m[2]==='function'?m[2](p):m[2],of,n:ok?of:Math.min(of,Math.floor(v/1e5)===d?v%1e5:0),ok,b:MSP[m[0]],c:MSC.has(id)&&(!ok||!!S['fc.m'+d])?ok&&!S['fs.m'+d]?2:1:0,ev:m[4],f:m[5]};});}
const msN=()=>msL().filter(m=>m.ok).length,msLeft=()=>dlyLeft();
/* all three of a day done: one more scratchy, every day (the user, 1 Jan), key a<day>, as good as a hard mission's. Asked again as a page opens: the third may have been done on another device. msA: how many are done, ok all, w it waits to be scratched */
const msAll=()=>{const d=dayN();return msN()===3&&flNew('a'+d,4);},msA=()=>{const k='a'+dayN(),n=msN(),S=budS();return{n,ok:n===3,w:!!S['fc.'+k]&&!S['fs.'+k],k};},MSAT='Do all three for another scratchy',MSAK='All three done';
function msEv(R,n,d){if(!msOk(R))return;const D=dayN();for(const m of msL()){if(m.ok||m.ev!==n)continue;const a=+m.f(d,R,m.p)||0;if(!a)continue;const v=m.n+a;PF.max('dm.'+m.i,D*1e5+Math.min(v,m.of));if(v>=m.of){PF.max(`bud.m${D}.${m.i}`,m.b);if(m.c)flNew('m'+D,4);PF.dirty=1;PF.save();cloudPush();ACHQ.push({ms:1,ic:m.ic,d:m.d,b:m.b,c:m.c});if(msAll())ACHQ.push({ms:1,all:1});}}}
(f=>{window.rgEv=function(R,n,d={}){f(R,n,d);try{msEv(R,n,d);}catch(e){console.error(e);errLog(e);}};})(rgEv);
/* the word that a mission is done, in the award toast's place and queue (toastTick) */
function msToast(q){const el=$('#toast');el.dataset.k='';el.dataset.ch='';el.innerHTML=q.all?`${tile('felcard','r1')}<div><b>${MSAK}</b>Another scratchy for you.</div>`:`${tile(q.ic,'r1')}<div><b>Mission done</b>${q.d}<small class="mstb">${ic('bud')}+${q.b} Buds${q.c?` ${ic('felcard')}and a scratchy`:''}</small></div>`;}
/* ---------- the page: a tab of New run (rgSetup), and of Run Info in a run that counts ---------- */
const msRow=m=>`<div class="msr t${m.t}${m.ok?' ok':''}">${tile(m.ic,'r'+[0,1,2][m.t])}<div><small class="mst">${MSH[m.t]}</small><b>${m.d}</b>${m.ok?'<small class="msd">Done</small>'+(m.c===2&&G.state==='menu'?`<button class="go sm flgo" data-a="flsc" data-d="m${dayN()}" data-f="ms">Scratchy</button>`:''):m.of>1?`<i class="msm"><i style="width:${m.n/m.of*100}%"></i></i><small>${m.n} of ${m.of}</small>`:''}</div><span class="msg0">${m.ok?ic('check'):ic('bud')}<b>+${m.b}</b>${m.c&&!(m.c===2&&G.state==='menu')?`<i class="msc">${ic('felcard')}</i>`:''}</span></div>`;
const msRowA=()=>{const a=msA();return `<div class="msr msa${a.ok?' ok':''}">${tile('felcard','r1')}<div><b>${a.ok?MSAK:MSAT}</b>${a.w&&G.state==='menu'?`<button class="go sm flgo" data-a="flsc" data-d="${a.k}" data-f="ms">Scratchy</button>`:a.ok?`<small>${a.w?'Your scratchy waits under Fellas.':'Scratched'}</small>`:''}</div><span class="msg0">${a.ok?ic('check'):[0,1,2].map(i=>`<i class="msp3${i<a.n?' on':''}"></i>`).join('')}</span></div>`;};
const MSX='Do them in your own runs, on any jar, or in the daily run. Races, co-op and challenges do not count.';
function msTab(){msAll();return `<div class="msp"><p class="dld">${dlyDate(dayN())} · new missions in ${msLeft()}</p>${msA().w?msRowA()+msL().map(msRow).join(''):msL().map(msRow).join('')+msRowA()}${budBar()}<p class="msx">${MSX}</p></div>`;}
const msInfo=()=>`<div class="msp">${msL().map(msRow).join('')}${msRowA()}<p class="msx">New missions in ${msLeft()}. You have ${budPl(budB(),'Bud')}.</p></div>`;
/* sideways: a card a mission in a row under each other, the Buds beside them */
function msCd(m,x,y,w,h,z=11,mn=0){if(h>=54)z+=1.5;const k=h>=54?3:2,s=k*12+4,X=x+s+13,rw=48,tw=w-s-20-rw,C=[WTX[0],'#8ddcff','#ffb3c4'][m.t];wuPn(x,y,w,h,{sh:0,fill:m.ok?'#1d3a2e':'#241636',ring:m.ok?'#5fbf7a':WPC.rg});wuTl(m.ic,x+6,Math.round(y+(h-s)/2),'r'+m.t,k);
 const two=wuW(m.d,z)>tw,bar=!m.ok&&m.of>1,H=9+(two?2*z:z)+(bar?10:0);let Y=y+Math.max(3,(h-H)/2);wuTx(MSH[m.t],X,Y+6.5,8,{col:C});if(bar||m.ok){const t=m.ok?'Done':`${m.n} of ${m.of}`;wuTx(t,X+tw,Y+6.5,8,{col:m.ok?'#9bdc74':WMU,al:'r'});}Y+=9;wuR(m.d,X,Y-1,tw+3,(two?2.2:1.2)*z,z);Y+=(two?2.2:1.2)*z;
 if(bar){wuBx(X,Y+1,tw,5,'#0d0716');wuBx(X+1,Y+2,Math.max(0,Math.round((tw-2)*m.n/m.of)),3,'#8fd46a');}
 if(m.c===2&&mn)return void wuBt(`data-a="flsc" data-d="m${dayN()}" data-f="ms"`,'Scratch',x+w-rw-3,Math.round(y+h/2-14),rw-1,28,'#f4bb4a',wuZ('Scratch',10,rw-8));const cy=m.c?y+h/2-9:y+h/2;if(m.c)wuA(`<span class="wuq" style="${wuPos(x+w-rw+16,y+h/2+1,16,16)}font-size:${wuPx(16)}">${ic('felcard')}</span>`);
 wuA(`<span class="wuq" style="${wuPos(x+w-rw+1,cy-9,18,18)}font-size:${wuPx(18)}">${ic(m.ok?'check':'bud')}</span>`);wuTx('+'+m.b,x+w-6,cy+4,12.5,{al:'r',col:m.ok?'#9bdc74':'#ff8fab'});}
/* the strip under the three, sideways and on a PC. b 1: with its Scratch button */
function msSt(x,y,w,h,z,b){const a=msA();wuPn(x,y,w,h,{sh:0,fill:a.ok?'#1d3a2e':'#241636',ring:a.ok?'#5fbf7a':WPC.rg});const s=h<24?0:24,c=y+h/2;if(s)wuA(`<span class="wuq" style="${wuPos(x+6,c-s/2,s,s)}font-size:${wuPx(s)}">${ic('felcard')}</span>`);const t=a.ok?a.w&&!b?MSAK+', a scratchy waits':MSAK:MSAT,X=x+(s?s+12:7),r=a.w&&b?56:a.ok?22:34;wuTx(t,X,c+z*.36,wuZ(t,z,w-(X-x)-6-r),{col:a.ok?'#9bdc74':WCR});
 if(a.w&&b)wuBt(`data-a="flsc" data-d="${a.k}" data-f="ms"`,'Scratch',x+w-54,y+2,51,h-4,'#f4bb4a',Math.min(11,h*.42));else if(a.ok)wuA(`<span class="wuq" style="${wuPos(x+w-21,c-7,14,14)}font-size:${wuPx(14)}">${ic('check')}</span>`);else for(let i=0;i<3;i++){wuBx(x+w-36+i*10,c-4,8,8,'#0d0716');wuBx(x+w-35+i*10,c-3,6,6,i<a.n?'#8fd46a':'#3a2a56');}}
function wuMsn(m){if(pcPg())return pcMsn(m);const L=msL(),g=wuBeg({c:'wudy',bk:'sky',dim:.5,full:1,mw:620,mh:284}),{W,H,sf,nar}=g,w=W-2*sf,Y=wuTabs(wuTb(m),'data-a="rogue" aria-label="Back"',sf,6,w,H-14),h=H-14-29,rw=nar?124:Math.floor(w*.33),lw=w-rw-17,x=LFT?sf+w-lw-6:sf+6,X=LFT?sf+6:x+lw+5,y0=Y+6,sh=h>220?30:26,ch=Math.floor((h-12-9-sh)/3);
 L.forEach((q,i)=>msCd(q,x,y0+i*(ch+3),lw,ch,nar?10:11.5,1));msSt(x,y0+3*(ch+3),lw,sh,nar?10:11.5,1);
 wuPn(X,y0,rw,h-12-43,{sh:0,fill:'#241636'});const n=msN();wuTx(dlyDate(dayN()),X+7,y0+15,wuZ(dlyDate(dayN()),13,rw-14),{col:'#5fe0d2'});wuTx(`New ones in ${msLeft()}`,X+7,y0+26,wuZ(`New ones in ${msLeft()}`,9,rw-14),{col:WMU});wuBx(X+2,y0+32,rw-4,1,WPC.rg);
 wuA(`<span class="wuq" style="${wuPos(X+6,y0+37,24,24)}">${ic('bud')}</span>`);wuTx(budB(),X+34,y0+54,15,{col:'#ff8fab'});wuBt('data-a="budsh"','Shop',X+rw-57,y0+35,51,30,'#f4bb4a',12);wuR(MSX,X+7,y0+69,rw-12,h-12-43-72,nar?8.5:9.5);
 wuBt('data-a="rsut" data-t="run"','New run',X,Y+h-6-40,rw,40,'#f4bb4a',15);return wuEnd();}
WUI.vs=()=>`<div class="vsb">${vsH(RUN)}</div>`;/* the rules of a race or a challenge (challenge.js) */
WUI.ms=(X,y,w,h)=>{const L=msL(),sh=h<150?0:20,ch=Math.min(46,Math.floor((h-9-13-sh)/3)),e=sh?sh+3:0;if(h<100)return msInfo();L.forEach((q,i)=>msCd(q,X,y+i*(ch+3),w,ch,h<130?9.5:11));if(sh)msSt(X,y+3*(ch+3),w,sh,10);const t=`New missions in ${msLeft()}. You have ${budPl(budB(),'Bud')}.`+(sh?'':msN()<3?` ${MSAT}.`:` ${MSAK}.`);wuTx(t,X+2,y+3*(ch+3)+e+9,wuZ(t,9,w-4),{col:WMU});};
/* on a PC: the third tab of the New run window */
function pcMsn(m){const F=pcRW('ms','Missions'),L=msL(),[A,R]=pcSpl(F,Math.max(116,Math.floor(F.bw*.32))),sh=28,ch=Math.floor((A.h-12-sh)/3);L.forEach((q,i)=>msCd(q,A.x,A.y+i*(ch+4),A.w,ch,10,1));msSt(A.x,A.y+3*(ch+4),A.w,sh,10,1);
 pcPl(R.x,R.y,R.w,R.h);wuTx(dlyDate(dayN()),R.x+8,R.y+16,13,{col:PM.br});wuTx(`New ones in ${msLeft()}`,R.x+8,R.y+27,8,{col:PM.tt});pcTx(MSX,R.x+8,R.y+43,R.w-15,62,8.5,{col:PM.mu});const sy=R.y+R.h-70;wuWl(R.x+6,sy,R.w-12,31);pcIc(ic('bud'),R.x+10,sy+7,16);wuTx(budB(),R.x+30,sy+19.5,wuZ(budB(),12,30),{col:'#ff8fab'});pcBt('data-a="budsh" data-f="setup"','Shop',R.x+R.w-51,sy+6,41,19,PM.pu,9.5);
 pcBt('data-a="rsut" data-t="run"','New run',R.x+6,R.y+R.h-33,R.w-12,27,PM.gr,13,{fs:1});pcHint([pcQE,[['Enter'],'Open'],pcEsc('data-a="rogue"')]);return pcEnd({},'ms');}
