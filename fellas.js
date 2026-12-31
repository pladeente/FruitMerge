/* Overripe: the Fellas (v1.295, the user's idea of 29 Dec, go on 31 Dec): a scratch card after every daily run, a small creature to win on it, and one of them stands on your profile. Looks only. Never called pets in the game. The pictures: fellas-art.js. The design and the odds: DESIGN.md "Fellas".
   A Fella in a colour is one number: its place in FLA * 5 + colour (0 normal, 1 gold, 2 cursed, 3 Fusion, 4 Fusion II).
   The profile only ever counts up, so two devices merge right (mergeProfile keeps the larger):
   fc.<day>  the card of that day's run: 1 lost, or 2 + the number it won. Written the moment the run ends, so closing the game never rolls it again
   fs.<day>  1 once it is scratched: only then does it count, and a lost one pays bud.f<day>
   fg.<place> how many times five normal ones were made into its gold one
   bud.x<number> the Buds its copies were cashed in for (so the count is that over the price)
   LOOK.fl is the one you show. Others read it as pub.v.fella (number + 1), which needs no new database rule. */
const FLO=[20,12,8,6,4] /* a daily run has 4 depths: 1 in this many by the depth you got to, the last is a win */,FLPR=[50,300,300,600,1200],FLB=5 /* a lost card */,FLM=5 /* normal ones for a gold one */,FLHI=8 /* 1 Fella won in this many is one of the rare characters (r:1 in FLA), once there are any */;
const flS=(k)=>budS()[k]||0,flN=n=>{const f=FLA[Math.floor(n/5)],k=n%5;return(k?FLK[k]+' ':'')+f.n;},flOk=n=>Number.isInteger(n)&&n>=0&&n<FLA.length*5;
/* what you have: won cards that are scratched, less what was cashed in or made into gold */
function flWon(){const S=budS(),o={};for(const q in S)if(q.startsWith('fc.')&&S[q]>1&&S['fs.'+q.slice(3)]){const n=S[q]-2;if(flOk(n))o[n]=(o[n]||0)+1;}for(let i=0;i<FLA.length;i++){const g=flS('fg.'+i);if(g)o[i*5+1]=(o[i*5+1]||0)+g;}return o;}
const flUsed=n=>Math.round(flS('bud.x'+n)/FLPR[n%5])+(n%5?0:flS('fg.'+n/5)*FLM),flHas=(n,W=flWon())=>Math.max(0,(W[n]||0)-flUsed(n)),flSh=()=>flOk(LOOK.fl)&&flHas(LOOK.fl)?LOOK.fl:-1;
const flWait=()=>{const S=budS();return Object.keys(S).filter(q=>q.startsWith('fc.')&&!S['fs.'+q.slice(3)]).map(q=>+q.slice(3)).sort((a,b)=>a-b);};
/* a daily run is over (rgEnd): its card, once a day. A run given up before a depth is cleared has none */
function flRoll(at,rnd=Math.random){if(rnd()*FLO[at]>=1)return 1;const hi=FLA.filter(f=>f.r).length&&rnd()*FLHI<1,L=FLA.map((f,i)=>i).filter(i=>!FLA[i].off&&!!FLA[i].r===!!hi),i=L[Math.floor(rnd()*L.length)],c=rnd(),k=c<.025?4:c<.075?3:c<.125?2:c<.175?1:0;return 2+i*5+k;}
function flEnd(o,R){const b=o.bd,d=R.dly;if(!d||R.dev||!b||b.no||flS('fc.'+d))return;PF.max('fc.'+d,flRoll(b.w===1?4:Math.min(3,b.c)));PF.dirty=1;PF.save();cloudPush();o.fl=d;}
const flOv=o=>o.fl&&!flS('fs.'+o.fl)?`<button class="go sm flgo" data-a="flsc" data-d="${o.fl}" data-f="over">${ic('felcard')}Scratch card</button>`:'';
/* ==== drawing one: a canvas with room for every pose and its glow, z css px a cell. The clock below moves those with .flc ==== */
const FLBX={},flBox=i=>{if(FLBX[i])return FLBX[i];let a=99,b=-99,c=99;const f=FLA[i],D=f.h?2:1;for(const p of'iblra')for(const q of f.mk(p).keys()){const[x,y]=q.split(',').map(Number);a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);}let u=99,v=-99,w=99;for(const q of f.mk('i').keys()){const[x,y]=q.split(',').map(Number);u=Math.min(u,x);v=Math.max(v,x);w=Math.min(w,y);}
 const M=5*D,h=Math.max(-a,b+1)+M;return FLBX[i]={h,W:2*h,T:-c+M,H:-c+M+1,D,id:[u,v,w,-1]};};
const FLFR=new Map();
function flPaint(cv,n,p,t,sil){const i=Math.floor(n/5),k=n%5,B=flBox(i),f=FLA[i],T=k?t%FLT:0,key=[n,p,T,sil?1:0].join();let e=FLFR.get(key);if(!e){e=document.createElement('canvas');e.width=B.W;e.height=B.H;const c=e.getContext('2d'),m=flMap(f,p,k,Math.floor(T/4)%7),put=(x,y,q)=>{c.fillStyle=q;c.fillRect(B.h+x,B.T+y,1,1);};
  if(sil){for(const[q,v]of m){const[x,y]=q.split(',').map(Number);put(x,y,v===FK?'#1a1028':'#4a3b61');}}else{flGlow(m,k,T,put,B.D,n+p);for(const[q,v]of m){const[x,y]=q.split(',').map(Number);put(x,y,v);}flBits(B.id,k,T,put,B.D);}
  if(FLFR.size>700)FLFR.clear();FLFR.set(key,e);}const c=cv.getContext('2d');c.clearRect(0,0,B.W,B.H);c.drawImage(e,0,0);}
/* its html: z px a cell, mv 0 for a still one, sil 1 for the dark shape of one you have not found. flFit paints the new ones */
const flH=(n,z,mv=1,sil=0)=>{const B=flBox(Math.floor(n/5)),q=z/B.D;return `<canvas class="flv${mv?' flc':''}" data-n="${n}"${sil?' data-s="1"':''} width="${B.W}" height="${B.H}" style="width:${B.W*q}px;height:${B.H*q}px" role="img" aria-label="${flN(n)}"></canvas>`;};
const flPose=(e,t)=>{if(e._a!=null){const s=t-e._a;if(s<2)return'r';if(s<11)return'a';if(s<12)return'r';e._a=null;}const s=(t+(e._o||0))%72;return s===20||s===43||s===60?'b':s>30&&s<40?'l':'i';};
let flT=0;setInterval(()=>{const L=document.getElementsByClassName('flv');if(!L.length||document.hidden)return;flT++;for(const e of L){const mv=e.classList.contains('flc');if(!mv&&e._d!=null)continue;if(mv&&e._d!=null){const r=e.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)continue;}/* scrolled out of sight: left as it is */if(e._o==null)e._o=mv?Math.floor(Math.random()*40):0;const p=mv?flPose(e,flT):'i',n=+e.dataset.n,q=p+(n%5&&mv?flT%FLT:0);if(e._d===q)continue;e._d=q;flPaint(e,n,p,mv?flT:4,+e.dataset.s);}},125);
/* a tap on a moving one plays its move, wherever it stands */
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.flc');if(!c||c._a!=null)return;c._a=flT;snd('merge',2+Math.floor(c.dataset.n/5)%5,0);});
/* on a profile card: beside the picture */
const flPf=(n,z)=>flOk(n)?`<span class="flp">${flH(n,z)}</span>`:'';
/* ==== the scratch card. What each box holds comes from the day and the result, so it is the same card however often it is opened ==== */
function flGrid(d,v){let s=(d*7919+v*104729+13)>>>0;const r=()=>{s=(s+0x6D2B79F5)>>>0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;},w=v>1?v-2:-1,L=w>=0?[w,w,w]:[],C={},P=FLA.map((f,i)=>i).filter(i=>!FLA[i].off);
 /* at most two of any other: a lost card always has a near miss or two */
 while(L.length<9){const i=P[Math.floor(r()*P.length)],c=r(),n=i*5+(c<.04?4:c<.08?3:c<.15?2:c<.22?1:0);if(n===w||C[n]>=2)continue;const k=r()<.55?Math.min(2-(C[n]||0),9-L.length):1;for(let j=0;j<k;j++)L.push(n);C[n]=(C[n]||0)+k;}
 for(let i=8;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]];}return L;}
const FLQ=52; /* a box is 26 cells across, drawn at half cells for the finer characters */
function flBoxA(n,win){const e=document.createElement('canvas');e.width=e.height=FLQ;const c=e.getContext('2d'),R=(x,y,w,h,q)=>{c.fillStyle=q;c.fillRect(x*2,y*2,w*2,h*2);},K=win?'#ffd84a':'#1a0e28';R(1,0,24,26,K);R(0,1,26,24,K);R(1,1,24,24,win?'#4a3a1c':'#fff2d8');R(1,1,24,1,win?'#7a5a20':'#ffffff');R(1,24,24,1,win?'#33260f':'#dcc7a2');
 const i=Math.floor(n/5),B=flBox(i),z=B.D===2?1:2,[a,b,y0]=B.id,m=flMap(FLA[i],'i',n%5,2),X=Math.round(FLQ/2-(a+b+1)/2*z),Y=Math.round(FLQ/2-(y0/2)*z);c.save();c.beginPath();c.rect(2,2,48,48);c.clip();for(const[q,v]of m){const[x,y]=q.split(',').map(Number);c.fillStyle=v;c.fillRect(X+x*z,Y+y*z,z,z);}c.restore();return e;}
const FLFO=['#8d93a8','#a9afc2','#c6cbd9','#e4e7ef'],FLQM=['.###.','#...#','...#.','..#..','.....','..#..'];
function flFoil(c,S){for(let j=0;j<24;j++)for(let i=0;i<24;i++){if(S[j*24+i])continue;const g=((i-j)%12+12)%12;let q=FLFO[g<2?2:1];if(!j||!i)q=FLFO[3];if(j===23||i===23)q=FLFO[0];const a=(i-7)>>1,b=(j-6)>>1;if(i>6&&j>5&&FLQM[b]&&FLQM[b][a]==='#')q='#6b7189';
  /* a torn edge catches the light */if((i&&S[j*24+i-1])||(j&&S[j*24-24+i]))q=FLFO[3];c.fillStyle=q;c.fillRect((i+1)*2,(j+1)*2,2,2);}}
/* the card open now: d the day, v its result, L its boxes, S what is scratched off each */
function flOpen(d){const v=flS('fc.'+d);if(G.flC&&G.flC.d===d)return G.flC;return G.flC={d,v,L:flGrid(d,v),S:Array.from({length:9},()=>new Uint8Array(576)),o:Array(9).fill(0),end:!!flS('fs.'+d)};}
const flBack=()=>{const f=G.flF;G.flC=null;if(f==='over'&&G.over)ovEnd();else if(f==='setup'){G.suT='dly';rgSetup();}else flPage();};
function flCard(){const C=G.flC;if(!C)return flPage();const w=C.end&&C.v>1?C.v-2:-1,T=w>=0?flN(w)+'!':C.end?'No luck this time':'Scratch card',more=C.end&&flWait().length,first=w>=0&&(flWon()[w]||0)<2,
  tx=w>=0?first?'A new Fella.':`You have ${flHas(w)} now.`:C.end?`Not three the same. +${FLB} Buds.`:'Three the same wins the Fella.',day='Daily run, '+dlyDate(C.d),
  B=C.end?[...(w>=0&&LOOK.fl!==w?[['Show on my profile',`data-a="flw" data-n="${w}" data-f="c"`,1]]:more?[['Next card','data-a="flsc"',1]]:[]),['Done','data-a="flbk"',0]]:[['Scratch all','data-a="flall"',1],['Later','data-a="flbk"',0]];
 if(wuOn())shPre();let m=show(`<h3 style="${w>=0?'color:'+FLKC[w%5]:''}">${T}</h3><p class="tg flt">${C.end?tx:`${day}. ${tx}`}</p>${w>=0?`<div class="flwn">${flH(w,5)}</div>`:''}<div class="flcd${w>=0?' sm':''}" id="flcd"></div><div class="flbt">${B.map(([t,a,g])=>`<button class="go${g?'':' alt'}" ${a}>${t}</button>`).join('')}</div>`);m.classList.add('flm');
 if(wuOn()){const g=wuBeg({c:pcPg()?'pcmn wufl':'wufl',bk:'sky',dim:.5,full:1,mw:560,mh:300}),{W,H,sf,nar}=g,pc=pcPg(),h=Math.min(H-(pc?40:16),250),y0=Math.round((H-h)/2),rw=Math.min(210,W-2*sf-h-12),x0=Math.round((W-h-8-rw)/2),x=LFT?x0+rw+8:x0,X=LFT?x0:x0+h+8,c=X+rw/2;wuPn(x,y0,h,h,{sh:0,fill:'#5b3f8c',ring:'#8a6bd0'});wuPn(X,y0,rw,h,{sh:0,fill:'#241636'});
  wuTx(T,c,y0+25,wuZ(T,17,rw-14),{al:'c',col:w>=0?FLKC[w%5]:'#f4bb4a'});wuTx(C.end?tx:day,c,y0+41,wuZ(C.end?tx:day,10.5,rw-14),{al:'c',col:C.end?WCR:'#5fe0d2'});if(!C.end)wuTx(tx,c,y0+60,wuZ(tx,10.5,rw-14),{al:'c'});
  const bh=35,by=y0+h-6-B.length*(bh+3)+3;if(w>=0){const b=flBox(Math.floor(w/5)),z=Math.min(5,Math.floor((by-y0-50)*WU/(b.H/b.D)*2)/2/1,(rw-8)*WU/(b.W/b.D));wuA(`<div class="wuq flwn" style="${wuPos(X,y0+46,rw,by-y0-52)}">${flH(w,z)}</div>`);}
  B.forEach(([t,a,g],i)=>wuBt(i?a:a+' data-fs="1"',t,X+7,by+i*(bh+3),rw-14,bh,g?'#f4bb4a':'#5b3f8c',wuZ(t,g?15:13,rw-24)));wuA(`<div id="flcd" class="wuq flcd wu" style="${wuPos(x+9,y0+9,h-18,h-18)}"></div>`);if(pc)pcHint([[['Enter'],B[0][0]],pcEsc('data-a="flbk"')]);m=pc?pcEnd({},'flc'):wuEnd();}
 flDraw(m.querySelector('#flcd'),C);return m;}
wuWrap('flCard',()=>flCard());
/* the nine boxes and the scratching: a finger or the mouse rubs the foil off, a box over half clear opens by itself */
function flDraw(el,C){const w=C.v-2;C.L.forEach((n,i)=>{const b=document.createElement('i');b.className='flb';b.appendChild(flBoxA(n,C.end&&n===w));if(!C.end&&!C.o[i]){const f=document.createElement('canvas');f.width=f.height=FLQ;flFoil(f.getContext('2d'),C.S[i]);b.appendChild(f);b._f=f;}el.appendChild(b);});if(C.end)return;
 let P=null,sn=0;const at=e=>{const N=[...el.children];for(let i=0;i<9;i++){const r=N[i].getBoundingClientRect();if(e.clientX>=r.left-6&&e.clientX<=r.right+6&&e.clientY>=r.top-6&&e.clientY<=r.bottom+6)rub(N[i],i,(e.clientX-r.left)/r.width*26-1,(e.clientY-r.top)/r.height*26-1);}},
  rub=(b,i,x,y)=>{if(C.o[i]||!b._f)return;const S=C.S[i];let ch=0;for(let j=Math.max(0,Math.floor(y-4));j<Math.min(24,y+4);j++)for(let k=Math.max(0,Math.floor(x-4));k<Math.min(24,x+4);k++)if(!S[j*24+k]&&Math.hypot(k-x,j-y)<3.1+((k*7+j*5)%3)*.35){S[j*24+k]=1;ch=1;}if(!ch)return;const c=b._f.getContext('2d');c.clearRect(0,0,FLQ,FLQ);let n=0;for(const v of S)n+=v;if(n>576*.52)flBoxO(el,C,i);else flFoil(c,S);const t=performance.now();if(t-sn>70){sn=t;noise(.05,{vol:.05,type:'bandpass',f:2600+Math.random()*1400,q:.8});}},
  go=e=>{const q={clientX:e.clientX,clientY:e.clientY},n=P?Math.max(1,Math.ceil(Math.hypot(q.clientX-P.clientX,q.clientY-P.clientY)/6)):1;for(let i=1;i<=n;i++)at(P?{clientX:P.clientX+(q.clientX-P.clientX)*i/n,clientY:P.clientY+(q.clientY-P.clientY)*i/n}:q);P=q;};
 el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId);}catch(_){}P=null;go(e);el.onpointermove=go;});for(const k of['pointerup','pointercancel'])el.addEventListener(k,()=>{el.onpointermove=null;P=null;});}
/* a box is open; the ninth ends the card */
function flBoxO(el,C,i){if(C.o[i])return;C.o[i]=1;const b=el.children[i];if(b&&b._f){b._f.classList.add('go');b._f=null;}const n=C.L[i],k=C.L.filter((m,j)=>m===n&&C.o[j]).length;snd('ovtk',k*3-2);if(C.o.every(Boolean))setTimeout(()=>{if(G.flC===C&&el.isConnected)flDone(C);},650);}
function flAll(){const C=G.flC,el=ui.querySelector('#flcd');if(!C||C.end||!el||C.all)return;C.all=1;let t=0;C.o.forEach((o,i)=>{if(!o)setTimeout(()=>{if(G.flC===C&&el.isConnected)flBoxO(el,C,i);},t++*110);});}
function flDone(C){if(C.end)return;C.end=1;PF.max('fs.'+C.d,1);if(C.v<2)PF.max('bud.f'+C.d,FLB);PF.dirty=1;PF.save();cloudPush();snd(C.v<2?'ovcl':(C.v-2)%5?'legend':'rare');flCard();}
/* ==== the Fellas page: every one in every colour, the ones you have to show, cash in or make into gold ==== */
const FLTB=[['my','Yours','felcard'],...FLK.map((n,k)=>[''+k,n,'fel'+k])];
function flPage(){const W=flWon(),wt=flWait().length;let t=G.flTb||'my';const all=FLA.length*5,cnt=Object.keys(W).filter(n=>W[n]>0).length,sh=flSh(),hw=`Every daily run you finish gives a scratch card. Three the same wins the Fella: 1 card in ${FLO[0]} at depth 1, 1 in ${FLO[4]} for a win. ${FLM} of the same normal one make its gold one.`,
  E=n=>{const c=flHas(n,W),k=n%5;return{n,k,c,on:n===sh,sil:!(W[n]>0),nm:flN(n),f:FLA[Math.floor(n/5)].n,g:!k&&c>=FLM};},
  L=(t==='my'?Object.keys(W).map(Number).filter(n=>flHas(n,W)).sort((a,b)=>b%5-a%5||a-b):FLA.map((f,i)=>i).filter(i=>!FLA[i].off).map(i=>i*5+ +t)).map(E),T=[...(wt?[['card',wt>1?wt+' cards':'Card','felcard',1]]:[]),...FLTB],
  nn=L.length?'':'None yet. Finish a daily run for a scratch card.',st=e=>e.sil?'Not found yet':e.c?`You have ${e.c}`:'Found, none left',
  bt=e=>e.sil||!e.c?[]:[[e.on?'Hide':'Show',`data-a="flw" data-n="${e.on?-1:e.n}"`,e.on?0:1],...(e.c>1?[[`${ic('bud')}${FLPR[e.k]}`,`data-a="flx" data-n="${e.n}" aria-label="Cash one in for ${FLPR[e.k]} Buds"`,2]]:[]),...(e.g?[['Make gold',`data-a="flg" data-n="${e.n}"`,1]]:[])];
 let m=mfS({s:'fel'+t,c:'mfel',h:'Fellas',i:'felcard',x:'flx0',a:'flt',k:t,t:T,l:`<div class="skm bdm"><b>${cnt}<small>of ${all} found</small></b></div><small class="bdh">${hw}</small>`,
  b:L.length?`<ul class="skg">${L.map(e=>`<li class="skc r0${e.on?' on':''}${e.sil?' lk':''}" data-k="${e.n}"${e.k&&!e.sil?` style="--r:${FLKC[e.k]};--b:color-mix(in srgb,${FLKC[e.k]} 22%,#2a1a40)"`:''}><span class="skp fls">${flH(e.n,3,e.on||t==='my',e.sil)}</span><div><b class="skn" style="color:${e.sil?'':FLKC[e.k]}">${e.sil?'???':e.nm}</b><small class="skk">${st(e)}${e.on?' · On your profile':''}</small><div class="skf"><small></small>${bt(e).map(([q,a,c])=>`<button class="skb${c===2?' bdb':''}" ${a}>${q}</button>`).join('')}</div></div></li>`).join('')}</ul>`:`<p class="none">${nn}</p>`});
 if(!wuOn())return m;const bk=wuIBack(m),ds=e=>e.sil?'You have not found this one yet.':`${st(e)}.${e.c>1?` Cash one in for ${FLPR[e.k]} Buds.`:''}${!e.k&&e.c&&!e.g?` ${FLM} make a gold one.`:''}`;
 if(pcPg()){const F=pcWin({t:'Fellas',ic:ic('felcard'),c:'pcfel',tabs:T.map(([k,q,i,w])=>[q,`data-a="flt" data-t="${k}"`,k===t,ic(i,1),{nw:w}])});wuTx(`${cnt} of ${all} found`,F.hr,F.y+15.5,10,{col:PM.tt,al:'r'});pcHint([pcQE,pcMv(),[['Enter'],'Show'],pcEsc(bk.replace(/ aria-label="Back"/,''))]);
  return pcWall({F,sc:'fel'+t,cw:62,ch:70,nn,secs:[['',L.map(e=>({k:''+e.n,s:e.nm,al:e.sil?'Not found yet':e.nm,e,st:e.sil?'':`--ri:color-mix(in srgb,${FLKC[e.k]} 45%,#241636)`,h:(w,h)=>{wuA(`<div class="wuq fls" style="${wuPos(2,2,w-4,h-24)}">${flH(e.n,Math.max(1,Math.floor(WU*1.15)),0,e.sil)}</div>`);const q=e.sil?'???':e.nm;wuTx(q,w/2,h-14,wuZ(q,7.5,w-5,6),{al:'c',col:e.sil?PM.dm:FLKC[e.k]});if(!e.sil)wuTx(e.on?'Shown':'×'+e.c,w/2,h-4,7.5,{al:'c',col:e.on?PM.gr:PM.mu});}}))]],
   pl:({e},D)=>{const cx=D.x+D.w/2,B=bt(e),by=D.y+D.h-5-B.length*26,q=e.sil?'???':e.nm;wuA(`<div class="wuq fls" style="${wuPos(D.x+2,D.y+4,D.w-4,Math.max(40,by-D.y-62))}">${flH(e.n,Math.max(2,Math.round(WU*2)),!e.sil,e.sil)}</div>`);const y=by-44;wuTx(q,cx,y,wuZ(q,14,D.w-14),{al:'c',col:e.sil?PM.dm:FLKC[e.k]});pcTx(ds(e),D.x+9,y+12,D.w-17,30,8,{col:PM.mu});B.forEach(([t,a,c],i)=>pcBt(a,c===2?`Cash in ${t}`:t,D.x+6,by+i*26,D.w-12,23,c===2?PM.pu:c?PM.br:PM.pu,12,{c:i?'':'mn'}));}},{},'fel');}
 return wuWall({sc:'fel'+t,tb:[['Fellas','data-a="flt" data-t="my"',1]],bk,side:T.map(([k,q,i,w])=>[q,ic(i,1),`data-a="flt" data-t="${k}"`,k===t,w]),dd:[],nt:`${cnt} of ${all} found`,nn:L.length&&t!=='my'?'':(nn?nn+'<br>':'')+hw,
  secs:[['',L.map(e=>({k:''+e.n,s:e.nm,al:e.sil?'Not found yet':e.nm,wd:WG.nar?2:3,h:`<i class="fls flw">${flH(e.n,1.15*WU,0,e.sil)}</i><span><b class="no"${e.sil?'':` style="color:${FLKC[e.k]}"`}>${e.sil?'???':e.nm}</b><small>${e.sil?'Not found':e.on?'Shown':'×'+e.c}</small></span>`,
   pl:()=>({tl:`<i class="fls flw">${flH(e.n,1.15*WU,!e.sil,e.sil)}</i>`,n:e.sil?'???':e.nm,nt:e.nm,col:e.sil?WMU:FLKC[e.k],d:ds(e),bt:bt(e).map(([q,a,c])=>[q,a,c===2||!c?'#5b3f8c':'#f4bb4a'])})}))]],ph:58});}
wuWrap('flPage',()=>flPage());
function flAct(a,b){const n=+b.dataset.n,S=()=>{PF.dirty=1;PF.save();cloudPush();};
 if(a==='flpg'){G.flP=b.dataset.f||'';G.flTb='my';flPage();}
 else if(a==='flx0'){if(G.flP==='setup')rgSetup();else prof();}
 else if(a==='flt'){if(b.dataset.t==='card'){G.flF='';G.flC=null;const w=flWait();if(w.length){flOpen(w[0]);flCard();}return;}G.flTb=b.dataset.t;flPage();}
 else if(a==='flsc'){if(b.dataset.f!=null)G.flF=b.dataset.f;const d=+b.dataset.d||flWait()[0];if(!d)return;G.flC=null;flOpen(d);flCard();}
 else if(a==='flall')flAll();
 else if(a==='flbk')flBack();
 else if(a==='flw'){if(n>=0&&!flHas(n))return;LOOK.fl=n;store.set('look',LOOK);cloudPush();if(b.dataset.f==='c')flCard();else flPage();}
 else if(a==='flx'||a==='flg'){const g=a==='flg';if(g?flHas(n)<FLM:flHas(n)<2)return;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Sure?';return;}if(g){PF.max('fg.'+n/5,flS('fg.'+n/5)+1);G.flTb='1';G.wuW=G.wuW||{};G.wuW.fel1=''+(n+1);snd('legend');}else{PF.max('bud.x'+n,flS('bud.x'+n)+FLPR[n%5]);snd('rare');}S();flPage();}}
