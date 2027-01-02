// Whole-run bot (rebuilt 15 Dec, v1.174.1). Usage: node rbot.js setups.json runs workers out.json. PRE='js' (22 Dec) runs in each page first, to try a rule change without editing the game
const {chromium}=require('playwright');const fs=require('fs');
const [,,SF,RUNS='30',WK='4',OUT='res.json']=process.argv;const setups=JSON.parse(fs.readFileSync(SF,'utf8'));
const jobs=[];for(const s of setups)for(let i=0;i<+RUNS;i++)jobs.push(s.seeded?{...s,seed:'bot'+(i+(s.from||0))}:s); /* seeded:1 (23 Dec, the user's idea): run i of every setup uses the same seed, so all setups get the same shops, crates, bosses and fruit order. from: the first seed */
let KN={};try{const d=JSON.parse(fs.readFileSync(require('path').join(__dirname,'res-2026-12-23-items.json'),'utf8'));for(const k in d){const a=(Array.isArray(d[k])?d[k]:[]).filter(Array.isArray);if(a.length>19)KN[k.replace(/^T:/,'')]=a.reduce((x,r)=>x+r[0],0)/a.length;}}catch(e){}
const res={};let done=0;const t0=Date.now();
function inPage(){
 cancelAnimationFrame(G.raf);window.requestAnimationFrame=()=>0;window.snd=()=>{};for(const k in LOCK)PF.d.unlocked[k]=1;PF.save=()=>{};window.cloudPush=()=>{};RG.bmOff=1; /* v1.182: no boss memory, so the numbers stay comparable */
 /* skill (24 Dec, the user): 1 simple = a new player (aims loosely, misses pairs, buys on a whim, no tools), 2 average = the bot of every result before 24 Dec, 3 great = plans each drop (pairs, chains, the next fruit, the pile's height), swaps its weakest charm, rerolls, picks the best of a crate */
 window.botRun=async function(S){const MR=Math.random,PN=performance.now;let CK=1e6;if(S.seed){Math.random=mb32(sdH('mr'+S.seed));performance.now=()=>CK;} /* 24 Dec: a seeded run repeats exactly. The dice and the jar's zoom ran on their own before */
  const up=()=>{CK+=16;G.g.update(.016);};try{return await botGo(S,up);}finally{Math.random=MR;performance.now=PN;}};
 const botGo=async function(S,up){const SK=S.skill||2,rn=mb32(sdH('skill'+(S.seed||Math.random()))),keep=new Set(S.start||[]);
  const q=s=>document.querySelector('#ui '+s),clk=e=>{if(e){e.click();return 1}return 0},bt=a=>q('button[data-a="'+a+'"]:not([disabled])');
  const R=S.run?JSON.parse(JSON.stringify(S.run)):RG.new(S.jar||'classic',S.stake||1,S.seed);if(S.run&&S.stake)R.stake=S.stake;rgStart(R);if(S.run)(R.at==='shop'?rgShop:rgHub)(); /* run (31 Dec): play on from a run report's run object */
  for(const id of S.start||[]){if(TL[id])R.tl.push({id,c:0});else if(CH[id].o)R.or.push({id});else RG.chAdd(R,{id});} /* 22 Dec: Orchard items go in the Orchard, before that they took a charm slot */
  const noPet=!!S.noPet,ban=new Set(S.ban||[]),brP=S.br||'',brs=T=>brP?[...T.br].sort((x,y)=>(y.id===brP)-(x.id===brP)):T.br; /* br: a pet branch to learn first (the pet review, 16 Dec) */
  // value of a charm: mean score of merges of sizes 0..6 with combo 0..2, n=14
  const kn=id=>SK>2&&window.KN&&KN[id]?Math.max(0,KN[id]-5.2)*.14:0; /* great: knows which items did well in the sweep of 23 Dec (their mean depth) */
  const val=Rr=>{let t=0;for(let l=0;l<7;l++)for(let cb=0;cb<3;cb++){const s=RG.score(Rr,(l+1)*(l+2)/2*3,{l,combo:cb,n:14,jd:8,dl:16,jm:6,mis:{n:0}});t+=s.p*s.m;}return t;};
  const learn=()=>{for(const o of R.ch){if(!PLK[o.id])continue;let g=0;while(RG.pp(o)>0&&g++<20){const T=PTR[RG.tk(o)];let ok=0;for(const b of brs(T)){for(let j=1;j<=b.nd.length;j++){const id=b.id+j;if(RG.skl(o,id))continue;if(RG.learn(R,o,id)){ok=1;}break;}if(ok)break;}if(!ok)break;}}
   for(const t of R.tl){if(!TLT[t.id])continue;let g=0;while(RG.pp(t)>0&&g++<20){const T=PTR[t.id];if(!T)break;let ok=0;for(const b of T.br){for(let j=1;j<=b.nd.length;j++){const id=b.id+j;if(RG.skl(t,id))continue;if(RG.learn(R,t,id))ok=1;break;}if(ok)break;}if(!ok)break;}}};
  const whim=()=>{learn();for(let n=1+Math.floor(rn()*3);n>0;n--){const S2=R.shop;if(!S2)break;const o=[];(S2.ch||[]).forEach((id,i)=>{if(id&&!ban.has(id)&&!(noPet&&PLK[id])&&RG.pr(R,'ch',i)<=R.coins)o.push(['rbuy',i]);});(S2.or||[]).forEach((id,i)=>{if(id&&!ban.has(id)&&RG.pr(R,'or',i)<=R.coins)o.push(['robuy',i]);});const p=o[Math.floor(rn()*o.length)],b=p&&q(`button[data-a="${p[0]}"][data-i="${p[1]}"]:not([disabled])`);if(!b)break;b.click();}clk(bt('rhub'));}; /* simple: 1 to 3 random things it can pay for */
  const wth=id=>{const C=JSON.parse(JSON.stringify(R));if(CH[id]&&!CH[id].o)RG.chAdd(C,{id});return val(C);};
  const swap=()=>{const S2=R.shop;if(!S2||!RG.slots||R.ch.length<RG.slots(R))return 0;const base=val(R);let b=null,bv=.15;
   (S2.ch||[]).forEach((id,i)=>{if(!id||ban.has(id)||noPet&&PLK[id]||R.ch.some(c=>c.id===id))return;const p=RG.pr(R,'ch',i);R.ch.forEach((c,j)=>{if(keep.has(c.id)||PLK[c.id]||CH[c.id].fu||c.et||R.coins+Math.floor(CH[c.id].c/2)<p)return;const C=JSON.parse(JSON.stringify(R));C.ch.splice(j,1);RG.chAdd(C,{id});const v=val(C)/base-1+kn(id)-kn(c.id);if(v>bv){bv=v;b=[i,j];}});});
   if(!b)return 0;RG.sell(R,b[1]);const e=q(`button[data-a="rbuy"][data-i="${b[0]}"]`);if(e){e.disabled=false;e.click();}return 1;}; /* great: sells the charm that adds least for one that adds 15% more */
  const shop=()=>{if(SK===1)return whim();let g=0,rl=0;while(g++<(SK>2?24:12)){learn();if(SK>2&&swap())continue;const S2=R.shop;if(!S2)break;let best=null,bv=0;const base=val(R);
    (S2.ch||[]).forEach((id,i)=>{if(!id||ban.has(id))return;if(S.cap&&R.ch.length>=S.cap)return; /* cap (31 Dec): the most charms the bot will hold, for Breathing Room */if(noPet&&PLK[id])return;const p=RG.pr(R,'ch',i);if(p>R.coins)return;if(RG.slots&&R.ch.length>=RG.slots(R)&&!(CH[id].st&&R.ch.some(c=>c.id===id)))return;
     const C=JSON.parse(JSON.stringify(R));RG.chAdd(C,{id});let v=val(C)/base-1;if(PLK[id])v+=.12;if(CH[id].x)v*=1.3;v+=kn(id);v=v/Math.max(1,p)*5;if(v>.03&&v>bv){bv=v;best=['rbuy',i];}});
    if(best){const b=q(`button[data-a="${best[0]}"][data-i="${best[1]}"]`);if(b&&!b.disabled){b.click();continue;}}
    let did=0;(S2.or||[]).forEach((id,i)=>{if(did||!id||ban.has(id))return;const p=RG.pr(R,'or',i);if(R.coins-p>=3){const b=q(`button[data-a="robuy"][data-i="${i}"]`);if(b&&!b.disabled){b.click();did=1;}}});if(did)continue;
    for(const b of document.querySelectorAll('#ui button[data-a="rup"]:not([disabled])')){const p=+(b.textContent.match(/\d+/)||[99])[0];if(R.coins-p>=8){b.click();did=1;break;}}if(did)continue;
    for(const b of document.querySelectorAll('#ui button[data-a="rsd"]:not([disabled])')){const p=+(b.textContent.match(/\d+/)||[99])[0];if(R.coins-p>=5){b.click();did=1;break;}}if(did)continue;
    if(SK>2&&rl<3&&R.coins-RG.rrCost(R)>=6&&clk(bt('rroll'))){rl++;continue;}
    break;}
   clk(bt('rhub'));};
  /* great: where the fruit would land from 49 spots, rolling off what it hits, then the worth of the merge and the chain it could start, else low, by its own size or one bigger, never on a smaller fruit or on a pair for the next fruit. Tested on single jars (24 Dec): in a jar of 27 drops good aim adds next to nothing, the shop is where runs are won */
  const w={m:6,of:2,h:14,y:4,n1:4,up:2,nx:2,sm:1,ch:.8,nb:.5},plan=(pk,sn,cur)=>{const rd=l=>FRUIT[l][1],WX=(pk.Rw-pk.L)/G.W,F=sn.map(f=>({x:f[0]*WX,y:f[1],l:f[2],r:rd(f[2]),st:f[3]==='stone'})).sort((a,b)=>a.y-b.y),R0=rd(cur),nx=pk.nxt,H=(pk.bot-pk.line)/G.W,wl=pk.curSp==='wild',ok=f=>!f.st&&(f.l===cur||wl)&&f.l<10;let bx=.5,bv=-1e9;
 for(let i=0;i<F.length;i++){const f=F[i];let y=f.r;for(let j=0;j<i;j++){const o=F[j],dx=Math.abs(o.x-f.x),s=o.r+f.r;if(dx<s*.98)y=Math.max(y,o.y+Math.sqrt(s*s-dx*dx));}if(f.y-y>.03)f.y=y;} /* fruit still in the air count as landed */
 const chain=(x,y,l,used)=>{const r=rd(l);let v=(l+1)*(l+2)/2,m=null,md=.05;if(l>=10)return v;for(const f of F)if(!used.has(f)&&!f.st&&f.l===l){const d=Math.hypot(f.x-x,f.y-y)-f.r-r;if(d<md){md=d;m=f;}}if(m){used.add(m);v+=w.ch*chain((x+m.x)/2,Math.min(y,m.y),l+1,used);}else for(const f of F)if(!f.st&&f.l===l+1&&Math.hypot(f.x-x,f.y-y)-f.r-r<.05){v+=(l+1)*w.nb;break;}return v;};
 /* falls straight, then rolls off what it lands on until it rests between two things or meets its own size */
 const land=x=>{let X=x,Y=9,t=null;for(let k=0;k<6;k++){let y=R0,n=null;for(const f of F){if(f===t)continue;const dx=Math.abs(f.x-X),s=f.r+R0;if(dx<s-1e-6){const q=f.y+Math.sqrt(s*s-dx*dx);if(q>y&&q<=Y+1e-6){y=q;n=f;}}}Y=y;if(!n)return{x:X,y:Y,t:null};t=n;if(ok(n))return{x:X,y:Y,t:n,m:1};
  const s=n.r+R0,sg=X>=n.x?1:-1;let a=Math.asin(Math.max(-1,Math.min(1,(X-n.x)/s)));let st=0;for(let j=0;j<24;j++){a+=sg*.07;const px=n.x+Math.sin(a)*s,py=n.y+Math.cos(a)*s;if(px<R0||px>WX-R0||py<R0){st=1;break;}let u=null;for(const f of F)if(f!==n&&Math.hypot(f.x-px,f.y-py)<f.r+R0-.002){u=f;break;}if(u){if(ok(u))return{x:px,y:py,t:u,m:1};st=1;break;}X=px;Y=py;if(Math.abs(a)>1.45)break;}if(st)return{x:X,y:Y,t:n};}return{x:X,y:Y,t};};
 for(let c=0;c<=48;c++){const x=R0+(WX-2*R0)*c/48,q=land(x);let v;if(q.m)v=w.m+2*chain((q.x+q.t.x)/2,Math.min(q.y,q.t.y),q.t.l+1,new Set([q.t]))-Math.abs(x-q.t.x)*w.of;
  else{v=-Math.pow((q.y+R0)/H,2)*w.h-q.y*w.y;let near=1,up=0,sm=0;for(const f of F){if(f.st)continue;const d=Math.hypot(f.x-q.x,f.y-q.y)-f.r-R0;if(f.l===cur&&d<near)near=d;if(f.l===cur+1&&d<.05)up=1;if(d<.03&&f.y<q.y&&f.l<cur)sm=Math.max(sm,cur-f.l);if(d<.03&&f.y<q.y&&f.l===nx)sm=Math.max(sm,w.nx);}v+=(near<.06?w.n1:near<.15?w.n1/3:0)+up*w.up-sm*w.sm;}
  if(v>bv){bv=v;bx=x;}}return bx/WX;};
  const drop=()=>{const pk=G.g.peek(),cur=pk.cur,sn=G.g.snap();
   if(pk.pkO&&pk.alt){const m=l=>sn.filter(f=>f[2]===l&&f[3]!=='stone').length;G.g.draw(ctx,.3);G.g.pk(m(pk.alt[0])>m(cur)?'2':'1');return;} /* 23 Dec: Pick Your Own holds play until one is picked: the size with more of its kind in the jar. Its timer runs in draw, so one frame is drawn first */
let bx=null,by=-1;
   if(SK===1){let x;const m=sn.filter(f=>f[2]===cur&&f[3]!=='stone').sort((a,b)=>b[1]-a[1])[0];x=m&&rn()<.7?m[0]:rn();x+=(rn()+rn()-1)*.12;G.g.up(pk.L+Math.max(0,Math.min(1,x))*(pk.Rw-pk.L));return;}
   if(SK>2&&pk.curSp!=='bomb'){G.g.up(pk.L+plan(pk,sn,cur)*(pk.Rw-pk.L));return;}
   if(S.aim&&pk.curSp==='bomb'&&sn.length){let bn=-1;for(let c=0;c<24;c++){const x=(c+.5)/24;let top=0;for(const f of sn){const w=FRUIT[f[2]][1],d=Math.abs(f[0]-x);if(d<w)top=Math.max(top,f[1]+w);}let n=0;for(const f of sn){const w=FRUIT[f[2]][1];if(f[2]<6&&f[3]!=='stone'&&Math.hypot(f[0]-x,f[1]-top)<w+FRUIT[cur][1]+.06)n+=1+f[2]*.3;}if(n>bn){bn=n;bx=x;}}G.g.up(pk.L+bx*(pk.Rw-pk.L));return;} /* v1.190 aim: a Boom goes where the most small fruit sit under it */for(const f of sn)if(f[2]===cur&&f[1]>by){by=f[1];bx=f[0];}
   if(bx==null){const H=new Array(12).fill(0);for(const f of sn){const c=Math.min(11,Math.max(0,Math.floor(f[0]*12)));H[c]=Math.max(H[c],f[1]+.05*(f[2]+1));}let m=1e9;for(let c=0;c<12;c++)if(H[c]<m){m=H[c];bx=(c+.5)/12;}}
   const L=pk.L,Rw=pk.Rw;G.g.up(L+bx*(Rw-L));};
  const SKIPT=new Set(['sling','moon','knife','hibachi','rewind','reach','tilt','anchor','lead','petrify','medusa','shears']),PILE=new Set(['shake','whirl','rumble','cyclone','harvest']);
  /* v1.307 the new tools: scales = the pair that leaves two of a size (one size apart is a plain swap), skewer = along the lowest twins, trapdoor = under the most small fruit, glass = two sizes when that meets a twin, else one, capsule = the biggest it takes, claw = a twin buried under others, let go over its twin, U-bend = floor to top */
  const ok=f=>f[3]!=='stone'&&!f[4],NEWT={
   scales2(t,i,pk,sn,XY){const s=sn.filter(ok);let b=null,bd=0;for(const a of s)for(const c of s){const k=a[2]-c[2];if(k<2)continue;const v=(k===2?3:0)+(s.some(q=>q!==a&&q[2]===a[2]-1)?1:0)+(s.some(q=>q!==c&&q[2]===c[2]+1)?1:0)+c[2]*.1;if(v>bd){bd=v;b=[a,c];}}if(!b||bd<2||G.g.use(t.id,i)===false)return;for(const f of b)G.g.up(...XY(f[0],f[1]));if(G.g.arm)G.g.use(t.id,i);},
   skewer(t,i,pk,sn,XY){let b=null,bd=0;const s=sn.filter(ok);for(const a of s)for(const c of s){if(a===c||a[2]!==c[2]||a[0]>=c[0])continue;const d=Math.hypot(a[0]-c[0],a[1]-c[1]);if(d<.25)continue;let n=0;for(const q of s)if(q!==a&&q!==c){const u=((q[0]-a[0])*(c[0]-a[0])+(q[1]-a[1])*(c[1]-a[1]))/d/d;if(u>0&&u<1&&Math.hypot(q[0]-a[0]-u*(c[0]-a[0]),q[1]-a[1]-u*(c[1]-a[1]))<FRUIT[q[2]][1]*.85)n++;}const v=n?0:1+a[2];if(v>bd){bd=v;b=[a,c];}}if(!b||G.g.use(t.id,i)===false)return;const[a,c]=b.map(f=>XY(f[0],f[1])),d=Math.hypot(c[0]-a[0],c[1]-a[1]),e=8/d;G.g.down(a[0]-(c[0]-a[0])*e,a[1]-(c[1]-a[1])*e);G.g.move(c[0]+(c[0]-a[0])*e,c[1]+(c[1]-a[1])*e);G.g.up(c[0]+(c[0]-a[0])*e,c[1]+(c[1]-a[1])*e);if(G.g.arm)G.g.use(t.id,i);},
   trapd(t,i,pk,sn,XY){let b=.5,bd=0;for(let x=.2;x<.81;x+=.1){const n=sn.filter(f=>ok(f)&&f[2]<4&&Math.abs(f[0]-x)<.15&&f[1]<.3).length;if(n>bd){bd=n;b=x;}}if(bd<2||G.g.use(t.id,i)===false)return;G.g.up(...XY(b,.02));},
   sunglass(t,i,pk,sn,XY){const s=sn.filter(f=>ok(f)&&f[2]<9).sort((a,b)=>b[2]-a[2]);let f=s.find(a=>s.some(q=>q!==a&&q[2]===a[2]+2)&&!s.some(q=>q!==a&&q[2]===a[2])),n=205;if(!f){f=s.find(a=>s.some(q=>q!==a&&q[2]===a[2]+1)&&!s.some(q=>q!==a&&q[2]===a[2]));n=75;}if(!f||G.g.use(t.id,i)===false)return;const q=XY(f[0],f[1]);G.g.down(...q);for(let k=0;k<n&&G.state==='play';k++)up();G.g.up(...q);if(G.g.arm===t.id)G.g.use(t.id,i);},
   capsule(t,i,pk,sn,XY){const f=sn.filter(f=>ok(f)&&f[2]<=6&&f[2]>2).sort((a,b)=>b[2]-a[2])[0];if(!f||G.g.use(t.id,i)===false)return;G.g.up(...XY(f[0],f[1]));if(G.g.arm)G.g.use(t.id,i);},
   claw(t,i,pk,sn,XY){const s=sn.filter(ok).sort((a,b)=>b[2]-a[2]);let b=null;for(const a of s){const q=s.find(q=>q!==a&&q[2]===a[2]&&Math.abs(q[0]-a[0])>.15&&!s.some(z=>z!==a&&z!==q&&Math.abs(z[0]-q[0])<FRUIT[q[2]][1]&&z[1]>q[1]));if(q){b=[a,q];break;}}if(!b||G.g.use(t.id,i)===false)return;G.g.up(...XY(b[0][0],b[0][1]));if(G.g.arm){G.g.use(t.id,i);return;}for(let k=0;k<400&&G.state==='play';k++){up();const q=G.g.peek().cl;if(q&&q[0]===3&&Math.abs(q[1]+q[2]*.3-XY(b[1][0],0)[0])<8){G.g.up(null);break;}}},
   ubend(t,i,pk,sn,XY){if(G.g.use(t.id,i)===false)return;G.g.up(...XY(.5,.08));G.g.up(...XY(.5,.8));if(G.g.arm)G.g.use(t.id,i);}};
  const tools=()=>{if(!S.tools||SK===1)return;const pk=G.g.peek(),sn=G.g.snap(),Wd=G.W,top=sn.reduce((m,f)=>Math.max(m,f[1]),0)*Wd,hi=top/Math.max(1,pk.bot-pk.line);
   for(const c of R.ch)if(CH[c.id].act&&RG.ac(c)>=CH[c.id].act)G.g.act(c.id);
   R.tl.forEach((t,i)=>{if(G.state!=='play'||SKIPT.has(t.id)||t.c<RG.need(R,t.id))return;const d=TL[t.id];
    if(PILE.has(t.id)){if(hi>.55)G.g.use(t.id,i);return;}
    if(d.tg&&NEWT[t.id]){NEWT[t.id](t,i,pk,sn,(x,y)=>[pk.L+x*(pk.Rw-pk.L),pk.bot-y*Wd]);return;} /* v1.307 */
    if(t.id==='globe'||t.id==='bowl2'&&RUN.tl.length<2&&hi<.35||t.id==='freeze2'){if(t.id!=='globe'||hi>.3)G.g.use(t.id,i);return;}
    if(d.tg){let f=null;const by=l=>sn.filter(x=>x[2]===l);
     if(t.id==='ripen'||t.id==='bloom'){for(const x of sn.slice().sort((a,b)=>b[2]-a[2]))if(x[2]<9&&x[3]!=='stone'&&by(x[2]+1).length&&by(x[2]).length===1){f=x;break;}}
     else if(t.id==='midas'||t.id==='ghand'){f=sn.filter(x=>x[2]<10&&x[3]!=='stone'&&!x[5]).sort((a,b)=>b[2]-a[2])[0];}
     else if(t.id==='twin'){f=sn.filter(x=>x[2]<=5&&x[3]!=='stone').sort((a,b)=>b[1]-a[1])[0];}
     else if(t.id==='whistle'){f=sn.filter(x=>x[2]<=2&&x[3]!=='stone').sort((a,b)=>a[2]-b[2])[0];}
     else if(t.id==='shatter'){f=sn.find(x=>x[3]==='stone');}
     if(!f)return;if(G.g.use(t.id,i)===false)return;const L=pk.L,Rw=pk.Rw;G.g.up(L+f[0]*(Rw-L),pk.bot-f[1]*Wd);return;}
    G.g.use(t.id,i);});};
  /* 28 Dec: LG = every jar played, [depth, jar, drops left, share of the target, boss, curses, contract], WHY = how the run ended. sign: 1 signs every contract, or a list of ids */
  const LG=[];let WHY='',lk='';{const e=window.rgEv;if(!e.wh){window.rgEv=function(r,n,d){if(n==='end')window.WHYB=d.why;return e.apply(this,arguments);};window.rgEv.wh=1;}window.WHYB='';}
  const note=()=>{const k=R.depth+'.'+R.jar,pk=G.g.peek(),c=R.cfg||{};if(k!==lk){lk=k;LG.push([R.depth,R.jar,0,0,c.boss||'',[c.en,c.en2,c.de].filter(Boolean).join('+'),c.ct||'']);}const l=LG[LG.length-1];l[2]=pk.dl;l[3]=+(pk.js/c.quota).toFixed(2);};
  let steps=0,shopK='';
  while(steps++<4000){
   if(G.over||!RUN||RUN!==R)break;
   if(G.state==='play'){note();for(let k=0;k<(SK>2&&RUN.bs&&RUN.bs[RUN.depth-1]!=='clock'?66:40)&&G.state==='play';k++)up();if(G.state==='play'){tools();for(let k=0;k<4&&G.state==='play';k++)up();}if(G.state==='play')drop();continue;}
   // screens
   if(bt('rbank')){R.won=1;break;}
   {const l=q('button[data-a="rleave"]');if(l)l.disabled=false;} /* 28 Dec: since v1.233.1 Leave waits for the reels, which never turn here: 2 runs in 5 stopped at their first crate with full slots and counted as lost */
   if(bt('rpt')){/* skill tree prompt: learn directly */learn();}
   const tk=[...document.querySelectorAll('#ui button[data-a="rtake"]:not([disabled])')];
   if(tk.length){learn();const fu=tk.find(b=>R.crate&&R.crate.opts[+b.dataset.i]&&R.crate.opts[+b.dataset.i].k==='fu');let pick=fu||tk.find(b=>{const o=R.crate.opts[+b.dataset.i];return o&&!(noPet&&PLK[o.id])&&!ban.has(o.id)&&!(S.cap&&R.ch.length>=S.cap&&CH[o.id]&&!CH[o.id].o);})||null;if(SK===1)pick=tk[Math.floor(rn()*tk.length)];else if(SK>2&&!fu){let bv=0;for(const b of tk){const o=R.crate.opts[+b.dataset.i];if(!o||!CH[o.id]||CH[o.id].o||ban.has(o.id)||noPet&&PLK[o.id]||R.ch.length>=RG.slots(R))continue;const v=wth(o.id)*(1+kn(o.id));if(v>bv){bv=v;pick=b;}}}if(pick){pick.click();continue;}if(clk(bt('rleave')))continue;}
   if(clk(bt('rcr')))continue;
   const key=R.depth+'.'+R.jar;
   if(R.at==='shop'&&q('button[data-a="rhub"]')){if(shopK!==key){shopK=key;shop();}else clk(bt('rhub'));continue;}
   if(shopK!==key&&clk(bt('rshop')))continue;
   const go=q('.mpgo');if(S.sign&&R.ct&&!R.ct.on&&(S.sign===1||S.sign.includes(R.ct.id)))R.ct.on=1;if(go&&!q('button[data-a="rgo"]')){go.click();continue;}
   if(S.sign&&R.ct&&!R.ct.on&&(S.sign===1||S.sign.includes(R.ct.id)))R.ct.on=1;
   if(clk(bt('rgo')))continue;
   if(clk(bt('rleave')))continue;
   if(clk(bt('rhub')))continue;
   // unknown: try any rogue go button that is not quit/menu
   const any=[...document.querySelectorAll('#ui button.go[data-a]:not([disabled])')].find(b=>!/menu|quit|rbank|almanac|rinfo|rmap|rskip|rsk|rmsk/.test(b.dataset.a));
   if(any){any.click();continue;}
   return {depth:R.depth+R.jar/3,win:0,err:'stuck '+[...document.querySelectorAll('#ui button[data-a]')].map(b=>b.dataset.a).join(',')};
  }
  if(!R.won&&!window.WHYB)return{seed:S.seed,depth:(R.depth-1)+R.jar/3,win:0,lg:LG,err:'stuck: '+[G.state,R.at,R.coins,steps,[...document.querySelectorAll('#ui button')].map(b=>b.dataset.a+(b.disabled?'-':'')).join(','),document.querySelector('#ui').innerText.slice(0,160)].join(' | ')};
  const d=R.won?9:(R.depth-1)+R.jar/3+ (G.over?0:0);
  return {seed:S.seed,depth:R.won?8:(R.depth-1)+R.jar/3,win:R.won?1:0,why:R.won?'':window.WHYB,lg:LG,or:R.or.map(c=>c.id),coins:R.coins,ch:R.ch.map(c=>c.id),qs:R.ch.filter(c=>c.q>1).map(c=>c.id+'x'+c.q).join(' '),sk:((R.ch.find(c=>PLK[c.id])||{}).sk||[]).join('')};
 };
}
(async()=>{const b=await chromium.launch({args:['--proxy-server=127.0.0.1:9']});
 const worker=async w=>{const c=await b.newContext({viewport:{width:412,height:915},serviceWorkers:'block'});let p=null;
  const fresh=async()=>{if(p)await p.close();p=await c.newPage();p.on('pageerror',e=>{(res._err=res._err||[]).push(e.message.slice(0,200));});for(let i=0;i<4;i++){try{await p.goto('http://localhost:'+(process.env.PORT||8123)+'/',{waitUntil:'domcontentloaded'});break}catch(e){}}await p.waitForTimeout(2000);await p.evaluate(inPage);await p.evaluate(k=>{window.KN=k;},KN);if(process.env.PRE)await p.evaluate(process.env.PRE);};
  let n=0;while(jobs.length){const s=jobs.shift();if(n++%10===0)await fresh();let r;try{r=await p.evaluate(S=>botRun(S),s);}catch(e){r={err:String(e).slice(0,200)};await fresh();}
   const k=s.name;(res[k]=res[k]||[]).push(r);done++;if(done%10===0){fs.writeFileSync(OUT,JSON.stringify(res));process.stderr.write(`${done} done ${((Date.now()-t0)/1000).toFixed(0)}s\n`);}}
 };
 await Promise.all(Array.from({length:+WK},(_,i)=>worker(i)));fs.writeFileSync(OUT,JSON.stringify(res));
 for(const k in res){if(k==='_err')continue;const a=res[k].filter(r=>r.depth!=null);const m=a.reduce((x,r)=>x+r.depth,0)/a.length;console.log(k.padEnd(14),m.toFixed(2),'wins',a.filter(r=>r.win).length,'of',a.length,res[k].filter(r=>r.err).length?'ERR '+res[k].filter(r=>r.err).map(r=>r.err)[0]:'');}
 if(res._err)console.log('pageerrors',res._err.length,[...new Set(res._err)].slice(0,5));
 await b.close();})();
