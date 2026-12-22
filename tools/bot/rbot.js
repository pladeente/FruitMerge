// Whole-run bot (rebuilt 15 Dec, v1.174.1). Usage: node rbot.js setups.json runs workers out.json. PRE='js' (22 Dec) runs in each page first, to try a rule change without editing the game
const {chromium}=require('playwright');const fs=require('fs');
const [,,SF,RUNS='30',WK='4',OUT='res.json']=process.argv;const setups=JSON.parse(fs.readFileSync(SF,'utf8'));
const jobs=[];for(const s of setups)for(let i=0;i<+RUNS;i++)jobs.push(s.seeded?{...s,seed:'bot'+(i+(s.from||0))}:s); /* seeded:1 (23 Dec, the user's idea): run i of every setup uses the same seed, so all setups get the same shops, crates, bosses and fruit order. from: the first seed */
const res={};let done=0;const t0=Date.now();
function inPage(){
 cancelAnimationFrame(G.raf);window.requestAnimationFrame=()=>0;window.snd=()=>{};for(const k in LOCK)PF.d.unlocked[k]=1;PF.save=()=>{};window.cloudPush=()=>{};RG.bmOff=1; /* v1.182: no boss memory, so the numbers stay comparable */
 window.botRun=async function(S){
  const q=s=>document.querySelector('#ui '+s),clk=e=>{if(e){e.click();return 1}return 0},bt=a=>q('button[data-a="'+a+'"]:not([disabled])');
  const R=RG.new(S.jar||'classic',S.stake||1,S.seed);rgStart(R);
  for(const id of S.start||[]){if(TL[id])R.tl.push({id,c:0});else if(CH[id].o)R.or.push({id});else RG.chAdd(R,{id});} /* 22 Dec: Orchard items go in the Orchard, before that they took a charm slot */
  const noPet=!!S.noPet,ban=new Set(S.ban||[]),brP=S.br||'',brs=T=>brP?[...T.br].sort((x,y)=>(y.id===brP)-(x.id===brP)):T.br; /* br: a pet branch to learn first (the pet review, 16 Dec) */
  // value of a charm: mean score of merges of sizes 0..6 with combo 0..2, n=14
  const val=Rr=>{let t=0;for(let l=0;l<7;l++)for(let cb=0;cb<3;cb++){const s=RG.score(Rr,(l+1)*(l+2)/2*3,{l,combo:cb,n:14,jd:8,dl:16,jm:6,mis:{n:0}});t+=s.p*s.m;}return t;};
  const learn=()=>{for(const o of R.ch){if(!PLK[o.id])continue;let g=0;while(RG.pp(o)>0&&g++<20){const T=PTR[RG.tk(o)];let ok=0;for(const b of brs(T)){for(let j=1;j<=b.nd.length;j++){const id=b.id+j;if(RG.skl(o,id))continue;if(RG.learn(R,o,id)){ok=1;}break;}if(ok)break;}if(!ok)break;}}
   for(const t of R.tl){if(!TLT[t.id])continue;let g=0;while(RG.pp(t)>0&&g++<20){const T=PTR[t.id];if(!T)break;let ok=0;for(const b of T.br){for(let j=1;j<=b.nd.length;j++){const id=b.id+j;if(RG.skl(t,id))continue;if(RG.learn(R,t,id))ok=1;break;}if(ok)break;}if(!ok)break;}}};
  const shop=()=>{let g=0;while(g++<12){learn();const S2=R.shop;if(!S2)break;let best=null,bv=0;const base=val(R);
    (S2.ch||[]).forEach((id,i)=>{if(!id||ban.has(id))return;if(noPet&&PLK[id])return;const p=RG.pr(R,'ch',i);if(p>R.coins)return;if(RG.slots&&R.ch.length>=RG.slots(R)&&!(CH[id].st&&R.ch.some(c=>c.id===id)))return;
     const C=JSON.parse(JSON.stringify(R));RG.chAdd(C,{id});let v=val(C)/base-1;if(PLK[id])v+=.12;if(CH[id].x)v*=1.3;v=v/Math.max(1,p)*5;if(v>.03&&v>bv){bv=v;best=['rbuy',i];}});
    if(best){const b=q(`button[data-a="${best[0]}"][data-i="${best[1]}"]`);if(b&&!b.disabled){b.click();continue;}}
    let did=0;(S2.or||[]).forEach((id,i)=>{if(did||!id||ban.has(id))return;const p=RG.pr(R,'or',i);if(R.coins-p>=3){const b=q(`button[data-a="robuy"][data-i="${i}"]`);if(b&&!b.disabled){b.click();did=1;}}});if(did)continue;
    for(const b of document.querySelectorAll('#ui button[data-a="rup"]:not([disabled])')){const p=+(b.textContent.match(/\d+/)||[99])[0];if(R.coins-p>=8){b.click();did=1;break;}}if(did)continue;
    for(const b of document.querySelectorAll('#ui button[data-a="rsd"]:not([disabled])')){const p=+(b.textContent.match(/\d+/)||[99])[0];if(R.coins-p>=5){b.click();did=1;break;}}if(did)continue;
    break;}
   clk(bt('rhub'));};
  const drop=()=>{const pk=G.g.peek(),cur=pk.cur,sn=G.g.snap();
   if(pk.pkO&&pk.alt){const m=l=>sn.filter(f=>f[2]===l&&f[3]!=='stone').length;G.g.draw(ctx,.3);G.g.pk(m(pk.alt[0])>m(cur)?'2':'1');return;} /* 23 Dec: Pick Your Own holds play until one is picked: the size with more of its kind in the jar. Its timer runs in draw, so one frame is drawn first */
let bx=null,by=-1;
   if(S.aim&&pk.curSp==='bomb'&&sn.length){let bn=-1;for(let c=0;c<24;c++){const x=(c+.5)/24;let top=0;for(const f of sn){const w=FRUIT[f[2]][1],d=Math.abs(f[0]-x);if(d<w)top=Math.max(top,f[1]+w);}let n=0;for(const f of sn){const w=FRUIT[f[2]][1];if(f[2]<6&&f[3]!=='stone'&&Math.hypot(f[0]-x,f[1]-top)<w+FRUIT[cur][1]+.06)n+=1+f[2]*.3;}if(n>bn){bn=n;bx=x;}}G.g.up(pk.L+bx*(pk.Rw-pk.L));return;} /* v1.190 aim: a Boom goes where the most small fruit sit under it */for(const f of sn)if(f[2]===cur&&f[1]>by){by=f[1];bx=f[0];}
   if(bx==null){const H=new Array(12).fill(0);for(const f of sn){const c=Math.min(11,Math.max(0,Math.floor(f[0]*12)));H[c]=Math.max(H[c],f[1]+.05*(f[2]+1));}let m=1e9;for(let c=0;c<12;c++)if(H[c]<m){m=H[c];bx=(c+.5)/12;}}
   const L=pk.L,Rw=pk.Rw;G.g.up(L+bx*(Rw-L));};
  const SKIPT=new Set(['sling','moon','knife','hibachi','rewind','reach','tilt','anchor','lead','petrify','medusa','shears']),PILE=new Set(['shake','whirl','rumble','cyclone','harvest']);
  const tools=()=>{if(!S.tools)return;const pk=G.g.peek(),sn=G.g.snap(),Wd=G.W,top=sn.reduce((m,f)=>Math.max(m,f[1]),0)*Wd,hi=top/Math.max(1,pk.bot-pk.line);
   for(const c of R.ch)if(CH[c.id].act&&RG.ac(c)>=CH[c.id].act)G.g.act(c.id);
   R.tl.forEach((t,i)=>{if(G.state!=='play'||SKIPT.has(t.id)||t.c<RG.need(R,t.id))return;const d=TL[t.id];
    if(PILE.has(t.id)){if(hi>.55)G.g.use(t.id,i);return;}
    if(d.tg){let f=null;const by=l=>sn.filter(x=>x[2]===l);
     if(t.id==='ripen'||t.id==='bloom'){for(const x of sn.slice().sort((a,b)=>b[2]-a[2]))if(x[2]<9&&x[3]!=='stone'&&by(x[2]+1).length&&by(x[2]).length===1){f=x;break;}}
     else if(t.id==='midas'||t.id==='ghand'){f=sn.filter(x=>x[2]<10&&x[3]!=='stone'&&!x[5]).sort((a,b)=>b[2]-a[2])[0];}
     else if(t.id==='twin'){f=sn.filter(x=>x[2]<=5&&x[3]!=='stone').sort((a,b)=>b[1]-a[1])[0];}
     else if(t.id==='whistle'){f=sn.filter(x=>x[2]<=2&&x[3]!=='stone').sort((a,b)=>a[2]-b[2])[0];}
     else if(t.id==='shatter'){f=sn.find(x=>x[3]==='stone');}
     if(!f)return;if(G.g.use(t.id,i)===false)return;const L=pk.L,Rw=pk.Rw;G.g.up(L+f[0]*(Rw-L),pk.bot-f[1]*Wd);return;}
    G.g.use(t.id,i);});};
  let steps=0,shopK='';
  while(steps++<4000){
   if(G.over||!RUN||RUN!==R)break;
   if(G.state==='play'){for(let k=0;k<40&&G.state==='play';k++)G.g.update(.016);if(G.state==='play'){tools();for(let k=0;k<4&&G.state==='play';k++)G.g.update(.016);}if(G.state==='play')drop();continue;}
   // screens
   if(bt('rbank')){R.won=1;break;}
   if(bt('rpt')){/* skill tree prompt: learn directly */learn();}
   const tk=[...document.querySelectorAll('#ui button[data-a="rtake"]:not([disabled])')];
   if(tk.length){learn();const fu=tk.find(b=>R.crate&&R.crate.opts[+b.dataset.i]&&R.crate.opts[+b.dataset.i].k==='fu');let pick=fu||tk.find(b=>{const o=R.crate.opts[+b.dataset.i];return o&&!(noPet&&PLK[o.id])&&!ban.has(o.id);})||null;if(pick){pick.click();continue;}if(clk(bt('rleave')))continue;}
   if(clk(bt('rcr')))continue;
   const key=R.depth+'.'+R.jar;
   if(R.at==='shop'&&q('button[data-a="rhub"]')){if(shopK!==key){shopK=key;shop();}else clk(bt('rhub'));continue;}
   if(shopK!==key&&clk(bt('rshop')))continue;
   const go=q('.mpgo');if(go&&!q('button[data-a="rgo"]')){go.click();continue;}
   if(clk(bt('rgo')))continue;
   if(clk(bt('rleave')))continue;
   if(clk(bt('rhub')))continue;
   // unknown: try any rogue go button that is not quit/menu
   const any=[...document.querySelectorAll('#ui button.go[data-a]:not([disabled])')].find(b=>!/menu|quit|rbank|almanac|rinfo|rmap|rskip|rsk|rmsk/.test(b.dataset.a));
   if(any){any.click();continue;}
   return {depth:R.depth+R.jar/3,win:0,err:'stuck '+[...document.querySelectorAll('#ui button[data-a]')].map(b=>b.dataset.a).join(',')};
  }
  const d=R.won?9:(R.depth-1)+R.jar/3+ (G.over?0:0);
  return {seed:S.seed,depth:R.won?8:(R.depth-1)+R.jar/3,win:R.won?1:0,coins:R.coins,ch:R.ch.map(c=>c.id),qs:R.ch.filter(c=>c.q>1).map(c=>c.id+'x'+c.q).join(' '),sk:((R.ch.find(c=>PLK[c.id])||{}).sk||[]).join('')};
 };
}
(async()=>{const b=await chromium.launch();
 const worker=async w=>{const c=await b.newContext({viewport:{width:412,height:915},serviceWorkers:'block'});let p=null;
  const fresh=async()=>{if(p)await p.close();p=await c.newPage();p.on('pageerror',e=>{(res._err=res._err||[]).push(e.message.slice(0,200));});for(let i=0;i<4;i++){try{await p.goto('http://localhost:'+(process.env.PORT||8123)+'/',{waitUntil:'domcontentloaded'});break}catch(e){}}await p.waitForTimeout(2000);await p.evaluate(inPage);if(process.env.PRE)await p.evaluate(process.env.PRE);};
  let n=0;while(jobs.length){const s=jobs.shift();if(n++%10===0)await fresh();let r;try{r=await p.evaluate(S=>botRun(S),s);}catch(e){r={err:String(e).slice(0,200)};await fresh();}
   const k=s.name;(res[k]=res[k]||[]).push(r);done++;if(done%10===0){fs.writeFileSync(OUT,JSON.stringify(res));process.stderr.write(`${done} done ${((Date.now()-t0)/1000).toFixed(0)}s\n`);}}
 };
 await Promise.all(Array.from({length:+WK},(_,i)=>worker(i)));fs.writeFileSync(OUT,JSON.stringify(res));
 for(const k in res){if(k==='_err')continue;const a=res[k].filter(r=>r.depth!=null);const m=a.reduce((x,r)=>x+r.depth,0)/a.length;console.log(k.padEnd(14),m.toFixed(2),'wins',a.filter(r=>r.win).length,'of',a.length,res[k].filter(r=>r.err).length?'ERR '+res[k].filter(r=>r.err).map(r=>r.err)[0]:'');}
 if(res._err)console.log('pageerrors',res._err.length,[...new Set(res._err)].slice(0,5));
 await b.close();})();
