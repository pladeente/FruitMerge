/* Overripe: the daily missions (the user, 31 Dec): three small jobs a day for your own runs and the daily, an easy one (10 Buds), a medium one (15) and a hard one (20).
   MSN is the roster: id: [tier, icon, what it says, how many, event, f(d, R) = how much this event adds]. An event is one rgEv sends (rogue.js, "Run events"); what merged comes with 'merge' (sps, db, gf, gg, ca, engine.js). The odds that a run gets one done: BALANCE.md "Daily missions".
   Which three: each tier is dealt like a deck, shuffled by its own seed, so nothing comes back before the whole tier has been dealt, and everybody gets the same three. One that needs something you have not opened yet (need) is passed over for one from half a deck away, so that one is not back the next day. The day's three are kept in store 'msn', so opening something never swaps one half way.
   The count is in the profile as dm.<slot> = day * 1e5 + how many, the pay as bud.m<day>.<slot>: both only ever go up, so two devices merge right (mergeProfile keeps the larger), and a mission pays once. The day turns over with the daily run (dayN).
   They count in a solo run of your own, on any jar, and in the daily run (the user, 31 Dec). Not in a race, co-op or a challenge, the tutorial or a dev run. */
const MSP=[10,15,20],MSH=['Easy','Medium','Hard'];
const msV=v=>d=>d.sps&&d.sps.includes(v)?1:0,msJ=(R,k)=>(R.jst||{})[k]||0;
/* the kinds of variant merged so far this run, on the run itself (it goes with the save) */
const msKn=(R,d)=>{const s=R.st.vk||(R.st.vk={});for(const v of d.sps||[])if(v&&VSPS.has(v))s[v]=1;return Object.keys(s).length;};
/* the best Ripeness a jar of yours can start on, and a jar of the day out of those you have open */
const msRp=()=>Math.max(...Object.keys(JARS).filter(j=>!PF.lk('jar.'+j)).map(j=>RG.stakeMax(j)));
function msJr(d){const L=Object.keys(JARS).filter(j=>!PF.lk('jar.'+j)&&j!=='hard');return L[Math.floor(mb32(sdH('msj'+d))()*L.length)];}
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
 wild:[2,'wcard','Merge 5 Wildcards.',5,'merge',d=>d.wd]
};
/* the hardest: these also give a scratch card, as good as one for a won daily run (the user, 31 Dec: "certain hard dailies ... every now and then"). 5 of the 15 hard ones, so about one day in three */
const MSC=new Set(['coil','gapple','pair','dbl','rip4']);
const msOk=R=>!!R&&!R.dev&&!R.tut&&!R.chl&&!R.tgr;
function msDeck(t,k){const r=mb32(sdH('msn'+t+'.'+k)),L=Object.keys(MSN).filter(id=>MSN[id][0]===t);for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]];}return L;}
/* the three of day d for this player. A deck's first card is never the last of the deck before */
function msPick(d){return[0,1,2].map(t=>{const n=msDeck(t,0).length,k=Math.floor(d/n),L=msDeck(t,k),P=msDeck(t,k-1);if(L[0]===P[n-1])L.push(L.shift());for(let i=0;i<n;i++){const id=L[(d%n+(i?(n>>1)+i:0))%n],q=MSN[id][6];if(!q||q.ok())return q&&q.p?id+':'+q.p(d):id;}return L[0];});}
let msC=null;function msDay(){const d=dayN();if(msC&&msC.d===d)return msC;const o=store.get('msn',null),ok=o&&o.d===d&&Array.isArray(o.L)&&o.L.length===3&&o.L.every(s=>MSN[String(s).split(':')[0]]);msC=ok?o:{d,L:msPick(d)};if(!ok)store.set('msn',msC);return msC;}
/* today's three as things to show: c 1 if it also gives a scratch card, 2 while that waits to be scratched, t the tier, d the text, n of how many, ok done, b its Buds */
function msL(){const{d,L}=msDay(),S=budS();return L.map((s,i)=>{const[id,p]=s.split(':'),m=MSN[id],v=S['dm.'+i]||0,ok=!!S[`bud.m${d}.${i}`],of=m[3];return{i,id,p,t:m[0],ic:typeof m[1]==='function'?m[1](p):m[1],d:typeof m[2]==='function'?m[2](p):m[2],of,n:ok?of:Math.min(of,Math.floor(v/1e5)===d?v%1e5:0),ok,b:MSP[m[0]],c:MSC.has(id)&&(!ok||!!S['fc.m'+d])?ok&&!S['fs.m'+d]?2:1:0,ev:m[4],f:m[5]};});}
const msN=()=>msL().filter(m=>m.ok).length,msLeft=()=>dlyLeft();
function msEv(R,n,d){if(!msOk(R))return;const D=dayN();for(const m of msL()){if(m.ok||m.ev!==n)continue;const a=+m.f(d,R,m.p)||0;if(!a)continue;const v=m.n+a;PF.max('dm.'+m.i,D*1e5+Math.min(v,m.of));if(v>=m.of){PF.max(`bud.m${D}.${m.i}`,m.b);if(m.c)flNew('m'+D,4);PF.dirty=1;PF.save();cloudPush();ACHQ.push({ms:1,ic:m.ic,d:m.d,b:m.b,c:m.c});}}}
(f=>{window.rgEv=function(R,n,d={}){f(R,n,d);try{msEv(R,n,d);}catch(e){console.error(e);errLog(e);}};})(rgEv);
/* the word that a mission is done, in the award toast's place and queue (toastTick) */
function msToast(q){const el=$('#toast');el.dataset.k='';el.dataset.ch='';el.innerHTML=`${tile(q.ic,'r1')}<div><b>Mission done</b>${q.d}<small class="mstb">${ic('bud')}+${q.b} Buds${q.c?` ${ic('felcard')}and a scratch card`:''}</small></div>`;}
/* ---------- the page: a tab of New run (rgSetup), and of Run Info in a run that counts ---------- */
const msRow=m=>`<div class="msr t${m.t}${m.ok?' ok':''}">${tile(m.ic,'r'+[0,1,2][m.t])}<div><small class="mst">${MSH[m.t]}</small><b>${m.d}</b>${m.ok?'<small class="msd">Done</small>'+(m.c===2&&G.state==='menu'?`<button class="go sm flgo" data-a="flsc" data-d="m${dayN()}" data-f="ms">Scratch card</button>`:''):m.of>1?`<i class="msm"><i style="width:${m.n/m.of*100}%"></i></i><small>${m.n} of ${m.of}</small>`:''}</div><span class="msg0">${m.ok?ic('check'):ic('bud')}<b>+${m.b}</b>${m.c&&!(m.c===2&&G.state==='menu')?`<i class="msc">${ic('felcard')}</i>`:''}</span></div>`;
const MSX='Do them in your own runs, on any jar, or in the daily run. Races, co-op and challenges do not count.';
function msTab(){return `<div class="msp"><p class="dld">${dlyDate(dayN())} · new missions in ${msLeft()}</p>${msL().map(msRow).join('')}${budBar()}<p class="msx">${MSX}</p></div>`;}
const msInfo=()=>`<div class="msp">${msL().map(msRow).join('')}<p class="msx">New missions in ${msLeft()}. You have ${budPl(budB(),'Bud')}.</p></div>`;
/* sideways: a card a mission in a row under each other, the Buds beside them */
function msCd(m,x,y,w,h,z=11,mn=0){if(h>=54)z+=1.5;const k=h>=54?3:2,s=k*12+4,X=x+s+13,rw=48,tw=w-s-20-rw,C=[WTX[0],'#8ddcff','#ffb3c4'][m.t];wuPn(x,y,w,h,{sh:0,fill:m.ok?'#1d3a2e':'#241636',ring:m.ok?'#5fbf7a':WPC.rg});wuTl(m.ic,x+6,Math.round(y+(h-s)/2),'r'+m.t,k);
 const two=wuW(m.d,z)>tw,bar=!m.ok&&m.of>1,H=9+(two?2*z:z)+(bar?10:0);let Y=y+Math.max(3,(h-H)/2);wuTx(MSH[m.t],X,Y+6.5,8,{col:C});if(bar||m.ok){const t=m.ok?'Done':`${m.n} of ${m.of}`;wuTx(t,X+tw,Y+6.5,8,{col:m.ok?'#9bdc74':WMU,al:'r'});}Y+=9;wuR(m.d,X,Y-1,tw+3,(two?2.2:1.2)*z,z);Y+=(two?2.2:1.2)*z;
 if(bar){wuBx(X,Y+1,tw,5,'#0d0716');wuBx(X+1,Y+2,Math.max(0,Math.round((tw-2)*m.n/m.of)),3,'#8fd46a');}
 if(m.c===2&&mn)return void wuBt(`data-a="flsc" data-d="m${dayN()}" data-f="ms"`,'Scratch',x+w-rw-3,Math.round(y+h/2-14),rw-1,28,'#f4bb4a',wuZ('Scratch',10,rw-8));const cy=m.c?y+h/2-9:y+h/2;if(m.c)wuA(`<span class="wuq" style="${wuPos(x+w-rw+16,y+h/2+1,16,16)}font-size:${wuPx(16)}">${ic('felcard')}</span>`);
 wuA(`<span class="wuq" style="${wuPos(x+w-rw+1,cy-9,18,18)}font-size:${wuPx(18)}">${ic(m.ok?'check':'bud')}</span>`);wuTx('+'+m.b,x+w-6,cy+4,12.5,{al:'r',col:m.ok?'#9bdc74':'#ff8fab'});}
function wuMsn(m){if(pcPg())return pcMsn(m);const L=msL(),g=wuBeg({c:'wudy',bk:'sky',dim:.5,full:1,mw:620,mh:284}),{W,H,sf,nar}=g,w=W-2*sf,Y=wuTabs(wuTb(m),'data-a="rogue" aria-label="Back"',sf,6,w,H-14),h=H-14-29,rw=nar?124:Math.floor(w*.33),lw=w-rw-17,x=LFT?sf+w-lw-6:sf+6,X=LFT?sf+6:x+lw+5,y0=Y+6,ch=Math.floor((h-12-6)/3);
 L.forEach((q,i)=>msCd(q,x,y0+i*(ch+3),lw,ch,nar?10:11.5,1));
 wuPn(X,y0,rw,h-12-43,{sh:0,fill:'#241636'});const n=msN();wuTx(dlyDate(dayN()),X+7,y0+15,wuZ(dlyDate(dayN()),13,rw-14),{col:'#5fe0d2'});wuTx(`New ones in ${msLeft()}`,X+7,y0+26,wuZ(`New ones in ${msLeft()}`,9,rw-14),{col:WMU});wuBx(X+2,y0+32,rw-4,1,WPC.rg);
 wuA(`<span class="wuq" style="${wuPos(X+6,y0+37,24,24)}">${ic('bud')}</span>`);wuTx(budB(),X+34,y0+54,15,{col:'#ff8fab'});wuBt('data-a="budsh"','Shop',X+rw-57,y0+35,51,30,'#f4bb4a',12);wuR(MSX,X+7,y0+69,rw-12,h-12-43-72,nar?8.5:9.5);
 wuBt('data-a="rsut" data-t="run"','New run',X,Y+h-6-40,rw,40,'#f4bb4a',15);return wuEnd();}
WUI.ms=(X,y,w,h)=>{const L=msL(),ch=Math.min(46,Math.floor((h-6-13)/3));if(h<100)return msInfo();L.forEach((q,i)=>msCd(q,X,y+i*(ch+3),w,ch,h<130?9.5:11));wuTx(`New missions in ${msLeft()}. You have ${budPl(budB(),'Bud')}.`,X+2,y+3*(ch+3)+9,9,{col:WMU});};
/* on a PC: the third tab of the New run window */
function pcMsn(m){const F=pcRW('ms','Missions'),L=msL(),[A,R]=pcSpl(F,Math.max(116,Math.floor(F.bw*.32))),ch=Math.floor((A.h-8)/3);L.forEach((q,i)=>msCd(q,A.x,A.y+i*(ch+4),A.w,ch,10,1));
 pcPl(R.x,R.y,R.w,R.h);wuTx(dlyDate(dayN()),R.x+8,R.y+16,13,{col:PM.br});wuTx(`New ones in ${msLeft()}`,R.x+8,R.y+27,8,{col:PM.tt});pcTx(MSX,R.x+8,R.y+43,R.w-15,62,8.5,{col:PM.mu});const sy=R.y+R.h-70;wuWl(R.x+6,sy,R.w-12,31);pcIc(ic('bud'),R.x+10,sy+7,16);wuTx(budB(),R.x+30,sy+19.5,wuZ(budB(),12,30),{col:'#ff8fab'});pcBt('data-a="budsh" data-f="setup"','Shop',R.x+R.w-51,sy+6,41,19,PM.pu,9.5);
 pcBt('data-a="rsut" data-t="run"','New run',R.x+6,R.y+R.h-33,R.w-12,27,PM.gr,13,{fs:1});pcHint([pcQE,[['Enter'],'Open'],pcEsc('data-a="rogue"')]);return pcEnd({},'ms');}
