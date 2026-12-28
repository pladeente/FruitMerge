// kit.js: what play.js and cost.js share: a small server, the page set up for a test (own clock and frame queue, every hidden error caught) and the ways to deal items and drop fruit.
const {chromium}=(()=>{try{return require('playwright');}catch(e){return require(require('path').join(require('child_process').execSync('npm root -g').toString().trim(),'playwright'));}})(),http=require('http'),fs=require('fs'),path=require('path');
const A=Object.fromEntries(process.argv.slice(2).map(a=>{const i=a.indexOf('=');return i<0?[a,1]:[a.slice(0,i),a.slice(i+1)];})),ROOT=path.resolve(A.root||path.join(__dirname,'../..'));
const TY={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.png':'image/png','.webmanifest':'application/manifest+json'};
const srv=(ROOT0=ROOT)=>new Promise(ok=>{const s=http.createServer((q,r)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(path.join(ROOT0,f),(e,d)=>{r.writeHead(e?404:200,{'Content-Type':TY[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store',Connection:'close'});r.end(e?'':d);});}).listen(0,()=>ok(s));});
const SIZE={up:{width:412,height:839},side:{width:839,height:412}};

/* runs in the page before the game's own files: the errors, and a clock and frame queue the test can turn by hand */
function early(){const E=window.__E=[],nat=window.requestAnimationFrame.bind(window),nc=window.cancelAnimationFrame.bind(window),pn=performance.now.bind(performance);let H=0,CK=0,id=1e6,Q=new Map();
 window.__nat=nat;window.__add=(w,e)=>{const s=String(e&&e.stack||e),at=(s.split('\n').filter(l=>/\.js:\d+/.test(l)&&!/__/.test(l)).slice(0,2).map(l=>(l.match(/([\w-]+\.js:\d+:\d+)/)||[])[1])).join(' < ');const m=String(e&&e.message||e).slice(0,200),l=E[E.length-1];if(l&&l[1]===m&&l[2]===at)return;E.push([w,m,at]);};
 const ce=console.error;console.error=(...a)=>{__add('caught',a[0]);ce.apply(console,a);};addEventListener('error',e=>{if(e.message)__add('thrown',e.error||e.message);});addEventListener('unhandledrejection',e=>__add('promise',e.reason));
 window.requestAnimationFrame=f=>{if(!H)return nat(f);Q.set(++id,f);return id;};window.cancelAnimationFrame=i=>{if(!Q.delete(i))nc(i);};performance.now=()=>H?CK:pn();
 window.__hand=()=>{CK=pn();H=1;};
 window.__step=(n=1,ms=1000/30)=>{for(let i=0;i<n;i++){CK+=ms;const L=[...Q.values()];Q.clear();for(const f of L)try{f(CK);}catch(e){__add('frame',e);}}};
 window.__rest=()=>new Promise(r=>nat(()=>setTimeout(r,0))); /* lets the page lay out, observers and timers run */
}

/* runs once the game is up */
function kit(){for(const k of[...Object.keys(LOCK),...Object.keys(DSP)])PF.d.unlocked[k]=1;PF.save=()=>{};window.cloudPush=()=>{};errLog=(f=>function(e){__add('errLog',e);return f(e);})(errLog);Object.defineProperty(errLog,'e',{set(e){__add('errLog',e);},get(){return 0;}});__hand();
 const q=s=>document.querySelector(s),vis=e=>e.isConnected&&!e.disabled&&e.getClientRects().length>0;
 const text=w=>{for(const e of document.querySelectorAll('#ui,#app,#tip,#toast,.tip')){const m=(e.innerText||'').match(/.{0,40}(\bundefined\b|\bNaN\b|\[object).{0,30}/);if(m){__add('text',w+': '+m[0].replace(/\s+/g,' '));break;}}};
 const go=async(n,b=20)=>{n=Math.ceil(n/2);for(;n>0;n-=b){__step(Math.min(b,n));await __rest();}}; /* n in 60ths of a second, played at 30 frames a second */
 const add=(R,a)=>{for(const[k,id]of a)if(k==='tl')R.tl.push(RG.tool(id,R));else if(k==='or')R.or.push({id});else if(k==='ch'){const o={id};if(PLK[id])o.x=PLX[PLX.length-1];RG.chAdd(R,o);}else if(k==='up')R.up[id]=(R.up[id]||0)+1;else if(k==='us')R.bag[id]=1;};
 const skill=R=>{for(const o of[...R.ch,...R.tl]){const T=PTR[RG.tk(o)]||PTR[o.id];if(!T)continue;if(TLT[o.id])o.x=1e4;for(let g=0;g<40&&RG.pp(o)>0;g++){let ok=0;for(const b of T.br)for(let j=1;j<=b.nd.length&&!ok;j++)if(!RG.skl(o,b.id+j)&&RG.learn(R,o,b.id+j))ok=1;if(!ok)break;}}};
 window.__list=()=>{const o=Object.keys;return{boss:o(BOSS),items:[...o(CH).map(k=>[CH[k].o?'or':'ch',k]),...o(TL).map(k=>['tl',k]),...o(USB).map(k=>['us',k]),...o(UPG).filter(k=>!UPG[k].now).map(k=>['up',k])],jars:o(JARS),cur:o(CUR).map(k=>[k,CUR[k].k]),ct:o(CT),crates:o(CRT)};};
 /* one jar: the boss, his items and what else the plan deals him */
 window.__jar=async P=>{Math.random=mb32(sdH('play'+P.boss+P.i));const R=RG.new(P.jt,P.st,'chk'+P.i);G.over=null;rgStart(R);R.coins=60;add(R,P.it);skill(R);R.depth=BOSS[P.boss].fin?8:P.dep||5;R.jar=2;R.bs[R.depth-1]=P.boss;R.sc={};for(let l=0;l<R.sd.length;l++)R.sd[l]=l%3;const c=RG.curse(R);if(c&&P.cur)c[P.cur[1]==='en'?0:1]=P.cur[0];
  if(P.ct){R.jar=0;R.ct={id:P.ct,on:1,sd:CT[P.ct].pay[0]==='sd'?RG.sizes(R)[0]:undefined};R.at='hub';rgHub();await go(10);text('map with '+P.ct);R.jar=2;}
  rgGo();{const g=G.g,D=g.draw;let a=0,k=0;g.draw=(c,dt)=>{a+=dt;if(++k%2)return;const t=a;a=0;D.call(g,c,t);};} /* drawn every second frame: twice as fast, and every scene still draws */await go(30);const mr=()=>Math.random();let n=0,wait=0,f=0,sent=0,end='';RUN.cfg.quota=1e9;
  const drops=async m=>{for(let k=0;k<m&&G.state==='play'&&!G.over;k++){const p=G.g.peek();if(p.pkO&&p.alt){await go(20);G.g.pk('1');}
    for(const c of RUN.ch)if(CH[c.id].act&&G.state==='play'){c.c=CH[c.id].act;G.g.act(c.id);}
    RUN.tl.forEach((t,i)=>{if(G.state!=='play'||(k+i)%3||(t.id!=='sling'&&n<3))return;t.c=99;const s=G.g.snap().filter(x=>x[2]>0&&x[2]<6);if(G.g.use(t.id,i)===false||!TL[t.id].tg||!s.length)return;const a=s[Math.floor(mr()*s.length)];G.g.up(p.L+a[0]*(p.Rw-p.L),p.bot-a[1]*G.W);});
    if(G.state!=='play')break;const sn=G.g.snap(),m2=sn.find(x=>x[2]===p.cur),x=p.L+(m2&&mr()<.8?m2[0]:mr())*(p.Rw-p.L),j0=p.jd;G.g.down(x,p.line-40);G.g.move(x,p.line-30);await go(3);G.g.up(x,p.line-30);if(RUN.tl.some(t=>t.id==='sling'&&t.on))G.g.up(x,p.line-30);n++;await go(38);const z=G.g.peek();if(z.jd===j0){if(++wait>25){__add('stuck','no drop goes through, phase '+z.ph);return;}}else{wait=0;sent++;}
    if(!isFinite(z.js)||G.g.pile.some(o=>!isFinite(o.x+o.y+o.vx+o.vy)||!FRUIT[o.l]))return __add('number','score '+z.js+', a fruit off the scale');}};
  const lost=()=>G.over||G.state!=='play'&&G.state!=='rogue';
  await drops(7);for(const k in RUN.bag||{})if(G.state==='play'&&RUN.bag[k]){bagOpen(k);await go(5);text('bag '+k);const b=[...document.querySelectorAll('#bagP button')].find(e=>/use/i.test(e.textContent)&&!e.disabled);if(b)b.click();await go(20);if(q('#bagP'))bagClose();await go(40);}
  let ph=G.state==='play'?G.g.peek().ph:0;if(G.state==='play'){G.g.cheat(.62);await go(100);if(G.state==='play'){ph=G.g.peek().ph;if(ph<2&&!RUN.up.thick)for(let i=0;i<6&&ph<2&&G.state==='play';i++){await drops(1);ph=G.g.peek().ph;}}await drops(9);}
  if(G.state==='play'){const g=G.g.peek();ph=Math.max(ph,g.ph);G.g.cheat(1.2);for(let i=0;i<60&&G.state==='play'&&!G.over;i++){await go(30);const q=G.state==='play'&&G.g.peek();if(q&&q.pkO&&q.alt)G.g.pk('1');} /* a choice of two (Prospector) holds time still until one is taken */if(G.state==='play')__add('stuck','the target is filled and the jar never ends');}
  end=lost()?'lost':'won';await go(90);text(end+' screen');
  if(end==='won'&&G.state==='rogue'&&R.depth<8){ /* on through Jar cleared, his crate and the shop: buy what there is */
   for(let i=0;i<14;i++){R.coins=99;const b=['rtake','rshop','rcont','rhub'].map(a=>[...document.querySelectorAll('[data-a="'+a+'"]')].find(vis)).find(Boolean);if(RUN.at==='shop'&&RUN.shop&&q('[data-a="rbuy"],[data-a="robuy"],[data-a="rtbuy"],[data-a="rup"]')&&i<12){for(const a of['rbuy','robuy','rtbuy','rup','rsd','rroll']){const e=[...document.querySelectorAll('[data-a="'+a+'"]')].filter(vis)[0];if(e)e.click();await go(8);}text('shop');i=Math.max(i,9);continue;}if(!b)break;b.click();await go(40);text('after '+b.dataset.a);if(RUN&&RUN.at==='hub')break;}}
  return{ph,end,sent};};
 /* screens: open, look, tap everything once */
 const NO=new Set('reset acout install rquit rvoidc rvoid quit rgo rrstc soacc rstart rbegin rsnew rtnew play new retry acc acsync tele teley telen turn news'.split(' '));
 const fresh=async(o={})=>{const R=RG.new('classic',1,'scr');G.over=null;rgStart(R);R.coins=60;add(R,[['ch','pet'],['ch','boom'],['ch','juicer'],['or','rgard'],['tl','sling'],['tl','midas'],['us',Object.keys(USB)[0]]]);skill(R);R.depth=3;R.jar=0;R.sc={};RG.offer(R);return R;};
 /* a character's visit from the map to his goodbye (npc.js): his close-up, then each button in turn */
 const visit=async(w,L)=>{for(const o of document.querySelectorAll('#npcP,#scpP'))o.remove();const R=await fresh();R.at='hub';RG.npRoll(R,w);rgHub();await go(5);npOpen();const N=()=>q('#npcP'),say=k=>{const m=N()&&N().innerText.match(/.{0,40}(\bundefined\b|\bNaN\b|\[object).{0,30}/);if(m)__add('text',w+' '+k+': '+m[0]);};
  for(let i=0;i<60&&N()&&N()._ph()!=='shop';i++){N().click();await go(12);}if(!N())return __add('text',w+': never opened his close-up');await go(40);for(const k of L){for(let i=0;i<60&&N()&&!N().querySelector(k);i++)await go(12);const b=N()&&N().querySelector(k);if(!b){__add('text',w+': no '+k);break;}b.click();await go(12);say(k);}
  for(let i=0;i<80&&N();i++){N().click();await go(12);}if(N())__add('text',w+': never left');};
 const ROOTS={menu:async()=>{RUN=null;G.g=null;G.mode='';G.state='menu';menu();},map:async()=>{await fresh();rgHub();},shop:async()=>{const R=await fresh();R.shop=RG.stock(R);R.at='shop';rgShop();},pause:async()=>{const R=await fresh();rgGo();await go(40);G.g.up(200);await go(50);iGo('ri');},scalper:async()=>{const R=await fresh();R.shop=RG.stock(R);R.at='shop';rgShop();await go(5);R.at='hub';RG.scRoll(R,1);rgHub();},regular:async()=>{const R=await fresh();R.at='hub';RG.npRoll(R,'reg');rgHub();},swindler:async()=>{const R=await fresh();R.at='hub';RG.npRoll(R,'swin');rgHub();},'regular, the whole visit':()=>visit('reg',['[data-p="0"]','[data-b]','[data-d]']),'swindler, the whole visit':()=>visit('swin',['[data-p="0"]','[data-b]','[data-s="0"]','[data-b]','[data-c="0"]','[data-d]']),lost:async()=>{await fresh();rgGo();await go(30);rgEnd('line');await go(200);},win:async()=>{const R=await fresh();R.depth=8;R.jar=2;R.sc={};rgGo();await go(30);rgEnd('win');await go(200);}};
 for(const k in CRT)ROOTS['crate '+k]=async()=>{const R=await fresh();R.at='hub';R.crate=RG.crate(R,k,'hub');rgCrate();await go(150);};
 window.__roots=()=>Object.keys(ROOTS);
 window.__scr=async root=>{Math.random=mb32(sdH('scr'+root));const seen=new Set();let pages=0;const open=async p=>{await ROOTS[root]();await go(24);for(const k of p){const b=find(k);if(!b)return 0;b.click();await go(14);}return 1;};
  const key=b=>b.dataset.a+(b.dataset.t!=null?'.t'+b.dataset.t:'')+(b.dataset.f?'.f'+b.dataset.f:''),btn=()=>[...document.querySelectorAll('#ui [data-a],#app .wus [data-a],.tip [data-a]')].filter(vis),find=k=>btn().find(b=>key(b)===k);
  const L=[[]];while(L.length&&pages<140){const p=L.shift();if(!await open(p))continue;pages++;text(root+' > '+p.join(' > '));if(p.length>=(/^(lost|win|scalper|regular|swindler)/.test(root)?1:2))continue;for(const k of new Set(btn().map(key))){if(NO.has(k.split('.')[0])||seen.has(k))continue;seen.add(k);L.push([...p,k]);}}return pages;};}

const launch=()=>chromium.launch({args:['--disable-frame-rate-limit','--disable-gpu-vsync']});
async function open(b,url,d,note){const c=await b.newContext({viewport:SIZE[d],hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await c.newPage();await p.route(u=>!u.href.startsWith(url)&&!u.href.startsWith('data:')&&!u.href.startsWith('blob:'),r=>r.abort());p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(url))note('loading',[['file',r.status()+' '+r.url().slice(url.length),'']]);});await p.addInitScript(early);
  for(let i=0;i<4;i++)try{await p.goto(url,{waitUntil:'domcontentloaded'});break;}catch(e){}await p.waitForFunction(()=>typeof G!=='undefined'&&G.raf&&(!SPL||!SPL.on),null,{timeout:30000});await p.evaluate('('+kit+')()');return p;}
module.exports={A,ROOT,SIZE,srv,launch,open};
