/* Overripe: the dailies' own rewards (v1.245, the user, 27 Dec): Buds, the daily shop and the Daily all time board. The daily run itself is in core.js (dayN, dlyS, dlyPost, dlyTop) and rogue-ui.js (dlyTab, ovEnd).
   Buds are only earned by finishing a daily run and only buy looks (DSP in rogue.js). Nothing here holds a balance: the profile keeps bud.<day> (what that day's run paid) and bsp.<key> (what a look cost), both only ever going up, so two devices merge without losing or doubling any (mergeProfile takes the larger of each). The streak is counted from the days that paid.
   The all time board is added up on each phone from the days' own boards (daily/<day>, entries with c = depths cleared and w = 1 won, 0 lost, 2 given up at once), from DAT0 on. An entry counts if it was sent within 3 days of its day, so a day is final after that and is kept (store dat). */
PXD24.stall=`
....kkkkkkkkkkkkkkkk....
...khrrccchrrrcccrrRk...
..khrrcccchrrrccccrrRk..
.khrrrcccchrrrccccrrrRk.
khrrrccccchrrrcccccrrrRk
krrrrcccccrrrrcccccrrrRk
kRRRRCCCCCRRRRCCCCCRRRHk
khrrrccccchrrrcccccrrrRk
krrrRccccCrrrRccccCrrRRk
.krRkkccCkkrRkkccCkkrRk.
.kkkkKkkkKKkkKKkkkKkkkk.
.kenkKKKKKKpmKKKKKKkenk.
.kenkKOoKKppmZKKlgKkenk.
.kenkOooMKpmmZKlggGkenk.
.kenkoooMKgmZGKgggGkenk.
.kenkKoMKKKgGKKKgGKkenk.
kkkkkkkkkkkkkkkkkkkkkkkk
kEEeeeeeeeeeeeeeeeeeeenk
knnnnnnnnnnnnnnnnnnnnNNk
.kkkkkkkkkkkkkkkkkkkkkk.
.kNNNNKNNNNKNNNNKNNNNKk.
.kennnNennnNennnNennnNk.
.kennnNennnNennnNennnNk.
.kkkkkkkkkkkkkkkkkkkkkk.`;
PXD24.bud=`
...........kk...........
..........kApk..........
.........kAppmk.........
........kAwpmmmk........
.......kAwppmZmmk.......
......kAwpppZmmmmk......
......kAppppZmmmmk......
.....kApppmZmmmmmZk.....
.....kApppmZmmmmmZk.....
....kkkppmmZmmmmkkkk....
....klkppmmZmmmZkGGk....
....klgkpmmkkmmZkGGk....
....klggkmkglkmkgGjk....
....kglgkkgllGkkGGjk....
....kglggkglgGkgGGjk....
.....kglggglgGgGGjk.....
......kgggglgGGGjk......
.......kGgggGGGjk.......
........kGGGGjjkkkkkk...
.........kkgGkkkllggk...
..........kgGklggGGk....
..........kgGGGGGjk.....
..........kgGkkkkk......
...........kk...........`;
for(const k of['bud','stall'])PXL[k]=()=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=24;PXD24[k].trim().split('\n').forEach((r,j)=>{for(let i=0;i<24;i++)if(PXP24[r[i]]){x.fillStyle=PXP24[r[i]];x.fillRect(i,j,1,1);}});return c;};
/* what a run pays: finishing it, each depth cleared, a win, and 5 more for every day in a row after the first, most (20) from the fifth day on */
const BUDP={fin:10,dep:2,win:10,st:5,mx:5},budN=n=>(Math.min(n,BUDP.mx)-1)*BUDP.st;
/* codes that give Buds (and, v1.296, scratch cards: the third number, cards g<n>00 on, as good as one for a won daily run), by hash (cdH, social.js), so the code is not in here: once an account, as bud.<name> in the profile */
const BUDC={'8a39e3f5bcdd780ce33a1291fc4a02bb983bc59c9886bb522fd468fab656a4b9':['c1',300],'b5f3748bc3e3b351f465c7628173400132758e0e2f114d5e4a4d53c10dd88d73':['g1',500,10]};
function budCode(h){const[k,n,c]=BUDC[h];if(c){if(budS()[`fc.${k}00`])throw new Error('That code is already used on this account.');for(let i=0;i<c;i++)PF.max(`fc.${k}${String(i).padStart(2,'0')}`,flRoll(4));if(n)PF.max('bud.'+k,n);PF.dirty=1;PF.save();cloudPush(1);return{m:`${n?n+' Buds and ':''}${c} ${c>1?'scratchies':'scratchy'} added. Find ${c>1?'them':'it'} on your profile, under Fellas.`};}if(budS()['bud.'+k])throw new Error('That code is already used on this account.');PF.max('bud.'+k,n);PF.dirty=1;PF.save();cloudPush(1);return{m:`${n} Buds added. Spend them in the Shop.`};}
const budS=()=>(PF.d||PF.load()).stats,budD=d=>budS()['bud.'+d]||0,budSum=p=>{const S=budS();let n=0;for(const k in S)if(k.startsWith(p))n+=S[k];return n;},budB=()=>Math.max(0,budSum('bud.')-budSum('bsp.'));
/* days in a row up to day d, or up to the day before while d has not been played yet */
const budSt=(d=dayN())=>{let n=0,k=budD(d)?d:d-1;while(budD(k)){n++;k--;}return n;},budPl=(n,t)=>`${n} ${t}${n===1?'':'s'}`;
/* a daily run is over (rgEnd): pay it, once. A run given up before a depth is cleared pays nothing and does not count for the streak */
function budEnd(o,R){const nd=RG.nd(R),d=R.dly,w=!!R.won||o.why==='win',c=w?nd:Math.max(0,Math.min(nd,R.depth-1)),no=o.why==='quit'&&!c;o.bd={c,w:w?1:no?2:0,no,p:no?0:datP(c,w,R.stake||1)};if(no||budD(d))return;
 const n=budSt(d-1)&&budD(d-1)?budSt(d-1)+1:1,a=[['Finished',BUDP.fin]];if(c)a.push([budPl(c,'depth')+' cleared',c*BUDP.dep]);if(w)a.push(['Won',BUDP.win]);if(n>1)a.push([`${n} days in a row`,budN(n)]);o.bd.a=a;o.bd.b=a.reduce((s,x)=>s+x[1],0);PF.max('bud.'+d,o.bd.b);PF.save();cloudPush();}
/* the end screen */
function budOv(o){const b=o.bd;if(!b)return !o.chl&&flOv()?`<div class="bdl">${flOv()}</div>`:'';if(b.no)return '<div class="bdl"><p>Clear a depth before you end a daily run to earn Buds.</p></div>';if(!b.a)return flOv(o)&&`<div class="bdl">${flOv(o)}</div>`;
 return `<div class="bdl"><h5>${ic('bud')} +${b.b} Buds<small>${budB()} in all</small></h5>${b.a.map(([t,v])=>`<p><span>${t}</span><b>+${v}</b></p>`).join('')}${LB&&AU&&AU.name&&o.dly>=DAT0?`<p class="n">Daily all time: +${b.p} points when the day ends, and +3 for each player you beat.</p>`:''}${flOv(o)}</div>`;}
/* the strip on the Daily run tab: Buds, the streak, the shop */
const budPips=n=>`<i class="bdq">${[1,2,3,4,5].map(i=>`<i${i<=n?' class="on"':''}></i>`).join('')}</i>`,budSx=n=>n?`${budPl(n,'day')} in a row`:'No streak yet',budNx=n=>{const v=budN(n+1);return v?`${budD(dayN())?'Play tomorrow':'Play today'}: +${v} Buds`:'Play every day for more Buds';};
function budBar(){const n=budSt();return `<div class="bdp"><b>${ic('bud')}<span>${budB()}</span></b><div>${budPips(n)}<small>${budSx(n)}</small><small>${budNx(n)}</small></div><button class="go sm" data-a="budsh">Shop</button></div>`;}
function wuBud(m,x,y,w,h){if(!m)return;const n=budSt(),v=budB(),bw=58;wuPn(x,y,w,h,{sh:0,fill:'#1a1028'});wuA(`<span class="wuq" style="${wuPos(x+5,y+6,24,24)}">${ic('bud')}</span>`);const e=wuTx(v,x+32,y+23,15,{col:'#ff8fab'});
 const X=Math.max(e+9,x+68);for(let i=0;i<5;i++)wuBx(X+i*9,y+7,8,7,'#0d0716',''),wuBx(X+i*9+1,y+8,6,5,i<n?'#ff4d8d':'#4a3b61');const s=budSx(n),r=x+w-bw-8-X;wuTx(s,X+49,y+13.5,wuZ(s,9.5,r-49));wuTx(budNx(n),X,y+27,wuZ(budNx(n),9.5,r),{col:WMU});wuBt('data-a="budsh"','Shop',x+w-bw-3,y+2,bw,32,'#f4bb4a',13);}
/* ---------- the daily shop ---------- */
const budR=k=>({pf:1,fm:4,pl:2,jk:2,ss:2,bg:3,fs:3})[k]||1,budKd=k=>COSK[k][0].toUpperCase()+COSK[k].slice(1);
function budTip(b,k,id){const p=DSP[k+'.'+id];if(!p)return false;tipShow(b,`<p><b>${COS[k][id].n}</b></p><p class="tg">Sold in the Daily shop for ${p} Buds.</p>`);return true;}
const budL=()=>Object.keys(DSP).map(key=>{const[k,id]=key.split('.');return{key,k,id,p:DSP[key],n:COS[k]&&COS[k][id]?COS[k][id].n:'',own:!PF.lk(key),on:!!LK[k]&&LK[k].id===id};}).filter(e=>e.n),budIs=(e,t)=>t==='all'||e.k===t||t==='pf'&&e.k==='fm';
/* the scratch card on the shelf (v1.296), first under All: one a day */
const budCd=()=>({key:'card',card:1,k:'card',id:'',p:FLSP,n:'Scratchy',own:!!flS('fc.s'+dayN()),on:0}),budCx=e=>e.own?'Sold out. A new one tomorrow.':`One a day. 1 in ${FLO[2]} wins a Fella.`;
const budBt=e=>e.card?e.own?'<span class="ske">Sold out</span>':`<button class="skb bdb${budB()<e.p?' no':''}" data-a="flbuy">${ic('bud')}${e.p}</button>`:e.on?'<span class="ske">Equipped</span>':e.own?`<button class="skb" data-a="budw" data-k="${e.k}" data-i="${e.id}">Equip</button>`:`<button class="skb bdb${budB()<e.p?' no':''}" data-a="budb" data-k="${e.key}">${ic('bud')}${e.p}</button>`;
function budShop(){const A=budL(),n=budSt(),v=budB();let t=G.buT||'all';if(!A.some(e=>budIs(e,t)))t='all';G.buT=t;const T=SKB.filter(([k])=>k==='all'||k!=='ti'&&A.some(e=>budIs(e,k))),L=A.filter(e=>budIs(e,t)).sort((a,b)=>a.own-b.own||a.p-b.p||a.n.localeCompare(b.n));if(t==='all')L.unshift(budCd());const
  hw=`A daily run pays ${BUDP.fin} for finishing, ${BUDP.dep} a depth and ${BUDP.win} for a win. Each day in a row adds ${BUDP.st}, up to ${budN(9)} from day ${BUDP.mx}. Missions pay ${MSP[0]} to ${MSP[2]} each.`;
 let m=mfS({s:'bud'+t,c:'mbud',h:'Daily shop',i:'bud',x:G.buF==='menu'?'menu':'mdly',a:'budt',k:t,t:T.map(([k,q,i])=>[k,q,i]),l:`<div class="skm bdm"><b>${ic('bud')}${v}<small>Buds</small></b>${budPips(n)}<small>${budSx(n)}</small></div><small class="bdh">${hw}</small>`,
  b:L.length?`<ul class="skg">${L.map(e=>e.card?`<li class="skc r2" data-k="card"><span class="skp bdcd">${ic('felcard',1)}</span><div><b class="skn">${e.n}</b><small class="skk">${budCx(e)}</small><div class="skf"><small></small>${budBt(e)}</div></div></li>`:`<li class="skc r${budR(e.k)}${e.on?' on':''}" data-k="${e.key}"><span class="skp" data-p="${e.k}|${e.id}"></span><div><b class="skn">${e.n}</b><small class="skk">${budKd(e.k)}${COS[e.k][e.id].a?' · Animated':''}</small><div class="skf"><small></small>${budBt(e)}</div></div></li>`).join('')}</ul>`:'<p class="none">Nothing on the shelves yet.</p>'});
 if(wuOn())m=wuBudS(m,L,T,t,n,v,hw);skDraw(m);return m;}
function wuBudS(m,L,T,t,n,v,hw){if(pcPg())return pcShop(m,L,T,t,n,v,hw);const bt=e=>e.on?['Equipped','data-on="1"','#5fbf7a']:e.own?['Equip',`data-a="budw" data-k="${e.k}" data-i="${e.id}"`]:[`${ic('bud')}${e.p}`,`data-a="budb" data-k="${e.key}"`,v<e.p?'#523c80':'#f4bb4a'],
  cell=e=>e.card?{k:'card',s:e.n,al:e.n,wd:WG.nar?2:3,h:`<i class="slot wut r2" style="--z:28"><span class="skp bdcd">${ic('felcard',1)}</span></i><span><b class="no">${e.n}</b><small class="bdc">${e.own?'Sold out':ic('bud')+e.p}</small></span>`,pl:()=>({tl:`<i class="slot wut r2" style="--z:28"><span class="skp bdcd">${ic('felcard',1)}</span></i>`,n:e.n,nt:e.n,col:WTX[2],ch:[['One a day']],d:budCx(e)+(!e.own&&v<e.p?` ${e.p-v} more Buds to go.`:''),bt:e.own?[]:[[`${ic('bud')}${e.p}`,'data-a="flbuy"',v<e.p?'#523c80':'#f4bb4a']]})}:({k:e.key,s:e.n,al:e.n,wd:WG.nar?2:3,h:`<i class="slot wut r${budR(e.k)}" style="--z:28"><span class="skp" data-p="${e.k}|${e.id}"></span></i><span><b class="no">${e.n}</b><small class="bdc">${e.own?e.on?'Equipped':'Yours':ic('bud')+e.p}</small></span>`,
   pl:()=>({tl:`<i class="slot wut r${budR(e.k)}" style="--z:28"><span class="skp">${skP(e.k,e.id)}</span></i>`,n:e.n,nt:e.n,col:WTX[budR(e.k)],ch:[[budKd(e.k)+(COS[e.k][e.id].a?', animated':'')]],d:e.own?'It is yours.':v<e.p?`${e.p-v} more Buds to go.`:'You can buy this one.',bt:[bt(e)]})});
 const w=wuWall({sc:'bud'+t,tb:[['Daily shop','data-a="budt" data-t="all"',1]],bk:wuIBack(m),side:T.map(([k,q,i])=>[q,ic(i,1),`data-a="budt" data-t="${k}"`,k===t]),dd:[],nt:`<span class="bdn">${ic('bud')} ${v} Buds</span> · ${budSx(n)}`,nn:hw+(L.length?'':'<br>Nothing on the shelves yet.'),secs:[['',L.map(cell)]],ph:58});return w;}
wuWrap('budShop',()=>budShop());
function budAct(a,b){if(a==='budsh'){G.buF=b.dataset.f||'';snd('ui');budShop();}else if(a==='budt'){G.buT=b.dataset.t;snd('ui');budShop();}
 else if(a==='budw'){const k=b.dataset.k,id=b.dataset.i;if(PF.lk(k+'.'+id))return;LOOK[k]=id;store.set('look',LOOK);lookSync();if(k==='pf'||k==='fm')cloudPush();if(k==='ss')snd('merge',4,0);else snd('ui');budShop();}
 else if(a==='budb'){const key=b.dataset.k,p=DSP[key];if(!p||!PF.lk(key))return;if(budB()<p){snd('nope');tipShow(b,`<p>${budPl(p-budB(),'more Bud')} to go. Every daily run you finish earns some.</p>`);return;}
  if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Buy it?';snd('ui');return;}PF.max('bsp.'+key,p);PF.d.unlocked[key]=PF.d.unlocked[key]||Date.now();PF.dirty=1;PF.save();cloudPush();G.wuW=G.wuW||{};G.wuW['bud'+G.buT]=key;snd('legend');const m=budShop(),e=[...m.querySelectorAll('.skc,.wuwc,.pcwc')].find(x=>x.dataset.k===key);if(e){e.scrollIntoView({block:'nearest'});ovBits(e,22);}}}
/* ---------- the Daily all time board ---------- */
const DAT0=20814 /* 27 Dec 2026, the first day that counts: everybody starts from 0 */,DATK='dat1',datP=(c,w,k)=>10+5*c+(w?30+5*k:0);
/* a day's points: 10 for finishing, 5 a depth, a win 30 and 5 a Ripeness level, 3 for each player beaten, 30 at most */
function datAdd(U,d,L){const k=dlyK(d);for(const r of L){if(r.w===2)continue;const u=U[r.u]=U[r.u]||{p:0,d:0,w:0};u.n=r.n;u.p+=datP(Math.max(0,Math.min(4,r.c|0)),r.w===1,k)+Math.min(30,3*L.filter(q=>q.s<r.s).length);u.d++;if(r.w===1)u.w++;for(const x of['ti','av','fm'])u[x]=typeof r[x]==='string'?r[x].slice(0,24):'';}}
let datC=null;function datGet(){const td=dayN();if(datC&&datC.d===td&&Date.now()-datC.at<6e4)return datC.p;let C=store.get(DATK,null);if(!C||!C.u||C.to<DAT0-1||C.to>=td)C={to:DAT0-1,u:{}};const D=[],R={};for(let d=C.to+1;d<td;d++)D.push(d);let i=0;
 const go=()=>{const d=D[i++];return d==null?null:lbReq(`/daily/${dlyP(d)}.json`).then(o=>{R[d]=Object.entries(o||{}).filter(([,r])=>r&&typeof r.s==='number'&&typeof r.n==='string'&&!(r.t>=(d+4)*864e5)).map(([u,r])=>({...r,u}));return go();});};
 const p=Promise.all([0,1,2,3,4,5].map(go)).then(()=>{for(const d of D)if(d<=td-4){datAdd(C.u,d,R[d]);C.to=d;}store.set(DATK,C);const U=JSON.parse(JSON.stringify(C.u));for(const d of D)if(d>td-4)datAdd(U,d,R[d]);return Object.entries(U).map(([u,r])=>({u,n:r.n,s:r.p,d:`${budPl(r.d,'day')}, ${budPl(r.w,'win')}`,ti:r.ti,av:r.av,fm:r.fm})).sort((a,b)=>b.s-a.s||a.n.localeCompare(b.n));});p.then(A=>{if(AU)store.set('datR',{u:AU.uid,d:td,at:Date.now(),i:A.findIndex(r=>r.u===AU.uid)+1,n:A.length});},()=>{});
 datC={d:td,at:Date.now(),p};p.catch(()=>{datC=null;});return p;}
/* your place on it, on the main menu beside your best (the user, 1 Jan): the last one known at once (store datR: i 0 = no points yet), asked again at most every 10 minutes. '' for a guest or while nothing is known. f() runs when a new one is in */
const datMe=()=>{const o=store.get('datR',null);return LB&&AU&&AU.name&&o&&o.u===AU.uid?o.i?'#'+o.i:'None yet':'';};
let datT=0;function datAsk(f){if(!LB||!(AU&&AU.name)||G.state!=='menu')return;const o=store.get('datR',null);if(o&&o.u===AU.uid&&o.d===dayN()&&Date.now()-o.at<6e5||Date.now()-datT<3e4)return;datT=Date.now();const b=datMe();datGet().then(()=>{if(datMe()!==b)f();},()=>{});}
/* in the header's button, upright */
function datPl(md){const r=md==='rogue'?datMe():'',e=$('#dlR');e.hidden=!r;e.innerHTML=r?`<small>Daily rank</small>${r}`:'';}
/* as one line after your best, sideways and on a PC (#dlL, drawn again by itself when a new place is in): x, y, the room, al 1 = from the right */
function datLn(x,y,w,al,z=11){G.dlF=()=>{const n=best('rogue'),r=datMe(),t=[n?'Your best: '+shortN(n):'',r?'Daily rank: '+(r[0]==='#'?r:'none yet'):''].filter(Boolean).join(' · ');if(t)wuTx(t,x,y,wuZ(t,z,w),{ol:1,al:al?'r':'l',col:'#5fe0d2'});};wuA(`<span id="dlL">${pcSub(G.dlF)}</span>`);}
function datUp(){if(G.state!=='menu')return;setBest('rogue');const e=ui.querySelector('#dlL');if(e&&G.dlF){e.innerHTML=pcSub(G.dlF);wuFit(e);}}
function datBoard(el,fr){el.innerHTML='<p class="none">Adding up the days…</p>';const bad=()=>{if(el.isConnected)el.innerHTML='<p class="none">Couldn\'t reach the daily boards.</p>';};
 Promise.all([datGet(),fr?frGet():null]).then(([A,F])=>{if(!el.isConnected)return;const me=AU&&AU.uid,ids=F&&new Set([me,...F.map(f=>f.u)]),L=F?A.filter(r=>ids.has(r.u)):A,dr=()=>{el.innerHTML=L.length?rows(L,r=>r.u===me,'daily'):`<p class="none">${dayN()<=DAT0?`Counting starts on ${dlyDate(DAT0)}. The first points are here the day after.`:'No points yet.'}</p>`;};dr();avFill(L).then(c=>{if(c&&el.isConnected)dr();},()=>{});}).catch(bad);}
const datR=[['Finish','10'],['Each depth','5'],['Win','35 to 50'],['Player beaten','3']];
const datPick=()=>`<div class="lbp dap">${datR.map(([t,v])=>`<span>${t}</span><b>${v}</b>`).join('')}</div>`;
const datFr=fr=>AU&&AU.name?`<div class="lbe"><button data-a="dlyf" data-s="0"${fr?'':' class="on"'}>Everyone</button><button data-a="dlyf" data-s="1"${fr?' class="on"':''}>Friends</button></div>`:'';
const datHd=fr=>`<div class="lbw2"><div class="lbj"><span><b>Points since ${dlyDate(DAT0)}</b><small>Today is added when it ends</small></span>${datFr(fr)}</div></div>`;
function wuDat(){const{x,y,w,h,fr}=WG.lb,c=x+w/2,wh=WH;WH='';wuPn(x,y,w,h,{sh:0,fill:'#241636'});wuTx('Daily points',c,y+16,wuZ('Daily points',12,w-12),{al:'c',col:'#5fe0d2'});let b=y+32;for(const[t,v]of datR){wuTx(t,x+8,b,wuZ(t,10,w*.55));wuTx(v,x+w-8,b,10,{al:'r',col:'#ffd43b'});b+=13;}
 const sg=!!(AU&&AU.name),e=y+h-(sg?42:5);if(e-b>16)wuR(`Every day since ${dlyDate(DAT0)}. Today is added when it ends.`,x+7,b-4,w-14,e-b+4,9.5,{col:WMU});if(sg)[['Everyone',0],['Friends',1]].forEach(([t,s],i)=>{const q=Math.floor((w-12)/2),on=!!fr===!!s;wuBt(`data-a="dlyf" data-s="${s}" aria-pressed="${on}"`,t,x+5+i*(q+2),y+h-37,q,32,on?'#35c2b4':'#523c80',wuZ(t,10.5,q-6));});
 const r=WH;WH=wh;return `<div class="wulbp">${r}</div>`;}
