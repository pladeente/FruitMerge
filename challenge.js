/* Overripe: challenges between friends (the user, 25 Dec, steps 2 to 4 of "Social, the plan of 25 Dec" in DESIGN.md): send one, play it, the running log, the winner screen. Loaded after wide-ui.js as a plain script sharing the one global scope (see CLAUDE.md).
   In the database: chal/<cid> = {o the sender, j jar, k Ripeness, v version, h what the items were (chH), t, p {uid: name}, r {uid: result}}. Only its players read it, nothing but r/<own uid> can change once it is sent, and a result is final once it has w (why it ended, 'no' = turned down).
     r/<uid> = {t started, v, d depth, a jar, s score, l the log, then f finished, w, q stats, ch, or, tl what they held}
   chin/<uid>/<cid> = {n who sent it, t, k when somebody last finished}: each player's own list, watched live by chLive.
   The run: seed 'chal-'+cid, 4 depths, its own save slot 'c' (store runc). R.chl = cid, R.chu = whose, R.cht = when it was sent, R.clg = the log, R.che = 1: it ends at the depth 4 boss (v1.252, chEn).
   Rules (the user, 25 Dec): one attempt, furthest wins, score breaks a tie, 7 days to play, then whoever has not finished is out */
const CHT=7*864e5,CHMX=3,CHND=4;
/* two icons of its own: the Inbox envelope and the winner's crown (24x24, docs/icon-style.md) */
Object.assign(PXD24,{tb_in:`
........................
........................
kkkkkkkkkkkkkkkkkkkkkkkk
kwwwwwwwwwwwwwwwwwwwwwwk
kkkwcccccccccccccCCCCkkk
kwckkwcccccccccccCCkkEek
kwccckwcccccccccCCkCCEek
kwcccckkwkkkkkkckkCCCEek
kwcccccckihrrrrkCCCCCEek
kwccccckihrrrrrRkCCCCEek
kwcccckihrrayrrrRkCCCEek
kwcccckirrayYYrrRkCCCEek
kwcccckrrryyYfrrRkCCCEek
kwcccckrrrrYfrrRRkCCCEek
kwcccckrrrrrrrrRRkCCCEek
kwcccCekrrrrrrRHkeCCCEek
kwcceeCCkRRRRRHkCCeeCEek
kwceCCCCCkkkkkkCCCCCeEek
kweCCCCCCCCCCCCCCCCCCeek
kEEEEEEEEEEEEEEEEEEEEEek
keeeeeeeeeeeeeeeeeeeeeek
kkkkkkkkkkkkkkkkkkkkkkkk
........................
........................`,crwn:`
..........kkkk..........
.........kihrrk.........
.........khrrRk.........
.........krrRRk.........
.kkk.....kRRRHk.....kkk.
kihrk.....kkkk.....kxbBk
khrRk.....kyyk.....kbbBk
krRHk....kayyYk....kbBXk
.kkk.....kyyyYk.....kkk.
.kak....kayyyYYk....kfk.
.kayk...kyyyyYYk...kffk.
.kayyk.kayyyyYYYk.kYffk.
.kayyYkkyyyyyYYYkkaYffk.
.kayyYYayyyyyYYYYaYYffk.
.kayyyyyyyyyyYYYYYYYffk.
.kayyyyyyyYYYYYYYYYYffk.
.kayyyyyyyYYYYYYYYYYffk.
..kkkkkkkkkkkkkkkkkkkk..
.kaaaaaayyyyYYYYYYYYffk.
.kayykxbkykihkYklgkYffk.
.kayykbBkykrRkYkgGkYffk.
.kafffffffffffffffffFFk.
..kkkkkkkkkkkkkkkkkkkk..
........................`});
for(const k of['tb_in','crwn'])PXL[k]=()=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=24;PXD24[k].trim().split('\n').forEach((r,j)=>{for(let i=0;i<24;i++)if(PXP24[r[i]]){x.fillStyle=PXP24[r[i]];x.fillRect(i,j,1,1);}});return c;};
/* what the items are, as one number: every number, list and rule in the tables, but no wording. Two versions with the same number give the same run from the same seed, so a challenge outlives an update that only changes pictures or text */
let chHv=0;function chH(){if(chHv)return chHv;const w=(o,q)=>{if(o===null||o===undefined)return;const t=typeof o;if(t==='function')q.push(String(o));else if(t==='string'){if(!/[ A-Z]/.test(o))q.push(o);}else if(t!=='object')q.push(String(o));else if(o instanceof Set)w([...o],q);else for(const k of Object.keys(o).sort()){if(k==='n'||k==='d'||k==='d2'||k==='d3'||k[0]==='_')continue;q.push(k);w(o[k],q);}},q=[];w([CH,TL,UPG,BOSS,CUR,CT,USB,SKR,JARS,CRT,RSCH,RQ,RPAY,RDROPS,EZQ,EZC,CUTR],q);return chHv=sdH(q.join('|'))||1;}
chH(); /* now, before a run has touched the tables */
/* ---- what a challenge stands at ---- */
/* v1.252 (the user): the boss of depth 4 ends a challenge, nothing deeper. One sent from then on has a rules number of its own (h = chH()+2), so a game from before is told to update instead of playing past the end. One sent before keeps the old ending for all its players, as furthest wins */
const chEn=c=>c.h===chH()+2,chDep=(c,r)=>chEn(c)?Math.min(CHND,r.d):r.d;
const chCm=(a,b)=>{const A=String(a).split('.').map(Number),B=String(b).split('.').map(Number);for(let i=0;i<3;i++){const d=(A[i]||0)-(B[i]||0);if(d)return d;}return 0;},
 chPos=r=>((r&&r.d||1)-1)*3+(r&&r.a||0),chFin=r=>!!(r&&r.w),chRan=r=>chFin(r)&&r.w!=='no',
 chBest=(a,b)=>chPos(b)-chPos(a)||(b.s||0)-(a.s||0),chMost=(a,b)=>(b.s||0)-(a.s||0)||chPos(b)-chPos(a), /* c.pt: a race on points (v1.303) */
 chAnd=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' and '+L[L.length-1];
/* off: everyone else turned it down, or dead: the items have changed since, fewer than two had started and nobody has finished, so there will never be anybody to beat. done: nobody left to wait for. ver: 'old' (this game is older than the challenge), 'gone' (the items have changed since) or '' */
function chSt(c){const P=Object.keys(c.p||{}),r=c.r||{},me=AU&&AU.uid,left=c.t+CHT-nowS(),late=left<=0,ver=c.h===chH()||chEn(c)?'':chCm(c.v,LOG[0].v)>0?'old':'gone',cB=c.pt?chMost:chBest,dead=!c.tg&&!late&&ver==='gone'&&!P.some(u=>chRan(r[u]))&&P.filter(u=>r[u]&&!r[u].w).length<2,off=dead||P.filter(u=>!(r[u]&&r[u].w==='no')).length<2,all=late||P.every(u=>chFin(r[u])),rank=P.filter(u=>chRan(r[u])).sort((a,b)=>cB(r[a],r[b])),top=(c.fw&&rank.includes(c.fw)&&rank.sort((a,b)=>(b===c.fw)-(a===c.fw)),rank[0]),tie=!c.fw&&rank.length>1&&!cB(r[rank[0]],r[rank[1]]);
 return{P,r,me,mine:r[me],left,late,off,dead,done:!off&&all,rank,win:rank.length&&!tie?top:'',tie:tie?rank.filter(u=>!cB(r[top],r[u])):[],ver};}
const chLeft=ms=>{const h=Math.max(0,ms)/36e5;return h>=48?Math.round(h/24)+' days left':h>=1?Math.floor(h)+' hour'+(Math.floor(h)>1?'s':'')+' left':'Under an hour left';},
 chNm=(c,u)=>u===(AU&&AU.uid)?'You':String(c.p[u]||'?'),chOth=c=>Object.keys(c.p).filter(u=>u!==AU.uid).map(u=>c.p[u]),
 chWh=(r,N=CHND)=>!r?'':r.d>N?r.d>N+1||r.a?`Beat all ${N} depths, then reached depth ${r.d}`:`Beat all ${N} depths`:`Reached depth ${r.d}, ${r.a===2?'the boss':'jar '+(r.a+1)}`;
/* the challenge run in progress, if it is this account's */
const chSv=()=>{const s=RG.saved('c');return s&&s.chl&&AU&&s.chu===AU.uid?s:null;};
/* called off, removed or over: the saved run goes too, and with it the Continue on the menu */
function chDrop(){store.set('runc',null);cloudPush();if(pwMn()&&ui.querySelector('[data-a="sochc"]'))menu();}
/* ---- the list, the count on Inbox and the pop-ups ---- */
/* chs: {cid: {i invite shown, d result shown, r result looked at}}. chc: finished challenges, kept so they are not asked for again */
const chG=(k,id)=>(store.get('chs',{})||{})[id]&&store.get('chs',{})[id][k],chMk=(id,k)=>{const o=store.get('chs',{})||{};(o[id]=o[id]||{})[k]=1;for(const x of Object.keys(o).slice(0,-80))delete o[x];store.set('chs',o);};
function chLoad(){const me=AU.uid;return soGet('/chin/'+me).then(x=>{G.chNo=0;tgInv(x).then(()=>{chBad();if(G.state==='menu'&&!RUN&&ui.querySelector('.chb[data-p="hplay"]'))hbPl();},()=>{});x=Object.fromEntries(Object.entries(x||{}).filter(([id])=>id[0]!=='r')); /* lobbies (together.js) */const C=store.get('chc',{})||{};return Promise.all(Object.entries(x||{}).map(([id,v])=>{const h=C[id];if(h&&h.k===(v.k||0))return{id,c:h.c};return soGet('/chal/'+id).then(c=>c?{id,c,k:v.k||0}:null,()=>null);})).then(L=>{L=L.filter(e=>e&&e.c&&e.c.p&&e.c.p[me]&&JARS[e.c.j]);if(!AU||AU.uid!==me)return[];const K={};
   for(const e of L){const s=chSt(e.c);tgChal(e,s);if(s.done||s.off)K[e.id]={k:(x[e.id]||{}).k||0,c:e.c};if(s.left<-23*864e5){soSet('/chin/'+me+'/'+e.id,null,'DELETE').catch(()=>{});soSet('/chal/'+e.id,null,'DELETE').catch(()=>{});}} /* 30 days old: gone */
   store.set('chc',K);G.chL=L.sort((a,b)=>b.c.t-a.c.t);const sv=!RUN&&chSv(),se=sv&&L.find(e=>e.id===sv.chl),ss=se&&chSt(se.c);if(sv&&(!x[sv.chl]||ss&&(ss.off||ss.late||chFin(ss.mine))))chDrop();return G.chL;});},e=>{if(/^HTTP 4/.test(e&&e.message))G.chNo=1;throw e;});}
const chAsk=s=>!s.mine&&!s.done&&!s.off&&!s.late&&s.ver!=='gone', /* waiting for my answer */
 chGn=(e,s)=>s.ver==='gone'&&!s.mine&&!s.done&&!s.off&&e.c.o!==s.me, /* sent to me, but the items have changed since */
 chNew=(e,s)=>!chG('r',e.id)&&!(s.mine&&s.mine.w==='no')&&(s.off||chGn(e,s)||s.done&&(e.c.o===s.me||!!s.mine)); /* something I have not looked at */
function chNews(){if(!soOk())return;let n=0;for(const e of G.chL||[]){const s=chSt(e.c),ask=chAsk(s),nw=chNew(e,s);if(ask&&e.c.o!==s.me||nw)n++;if(ask&&e.c.o!==s.me&&!chG('i',e.id)){chMk(e.id,'i');ACHQ.unshift({ch:e.id,ic:'tb_in',b:`${esc(e.c.p[e.c.o])} sent you a challenge!`,t:`${JARS[e.c.j].n}, Ripeness ${e.c.k}.`});}
  else if(nw&&!chG('d',e.id)){chMk(e.id,'d');if(!(G.chV&&G.chV.id===e.id&&ui.querySelector('.chb')))ACHQ.unshift({ch:e.id,ic:s.done?'crwn':'tb_in',b:s.off?'Challenge called off':s.done?'Your challenge is decided!':`${esc(e.c.p[e.c.o])} sent you a challenge!`,t:s.dead?'The game has changed since it was sent.':s.off?`${esc(chAnd(chOth(e.c)))} said no.`:s.done?'See who won.':'The game has changed since. Ask for a new one.'});}}
 G.chN=n;chBad();}
/* the badges on every Inbox button that is up */
const ibT=()=>(G.ibN||0)+(G.chN||0),ibA=()=>ibT()+tgWt(); /* on the menu the lobbies count too */
function chBad(){for(const b of document.querySelectorAll('.ibb'))b.innerHTML=ibL();for(const b of document.querySelectorAll('[data-a="sogt"]')){const k=b.dataset.t,n=k==='play'?tgWt():k==='in'?ibT():0;let i=b.querySelector('.ibc');if(!n){if(i)i.remove();}else{if(!i){i=document.createElement('i');i.className='ibc';b.appendChild(i);}i.textContent=n;}}const n=ibA();for(const b of document.querySelectorAll('.ibm')){let i=b.querySelector('.ibc');if(!n){if(i)i.remove();continue;}if(!i){i=document.createElement('i');i.className='ibc';b.appendChild(i);}i.textContent=n;}}
function chPoll(){if(!soOk()||G.chP)return G.chP||Promise.resolve();tgFl().then(tgPend).catch(()=>{});return G.chP=chFl().then(chLoad).then(()=>{chNews();chLook();},()=>{}).finally(()=>{G.chP=null;});}
/* the page that is up follows what comes in, but never while it is telling who won */
function chLook(){const V=G.chV,b=ui.querySelector('.chb');if(!b||G.state!=='menu')return;if(b.dataset.p==='in'){const e=ui.querySelector('#chli');if(e)e.innerHTML=chLi();}else if(b.dataset.p==='v'&&V){const e=(G.chL||[]).find(e=>e.id===V.id);if(e&&JSON.stringify(e.c)!==JSON.stringify(V.c)){const was=chSt(V.c);V.c=e.c;if(!(was.done||was.off))chDraw();}}}
/* a live line to chin/<uid> while the game is on screen, so a challenge pops up at once; beat() still asks once a minute if it can not be had */
let chE=null,chEu='',chEt=0,chEw=2000;
function chLive(){clearTimeout(chEt);const on=soOk()&&!document.hidden&&typeof EventSource!=='undefined';if(chE&&(!on||chEu!==AU.uid)){chE.close();chE=null;}if(!on||chE)return;const u=chEu=AU.uid,again=ms=>{if(chE){chE.close();chE=null;}clearTimeout(chEt);chEt=setTimeout(chLive,ms);};
 idTok().then(t=>{if(chE||document.hidden||!AU||AU.uid!==u)return;const E=chE=new EventSource(`${LB}/chin/${u}.json?auth=${t}`),got=()=>{chEw=2000;clearTimeout(G.chEd);G.chEd=setTimeout(chPoll,150);};E.addEventListener('put',got);E.addEventListener('patch',got);E.addEventListener('auth_revoked',()=>again(500));E.addEventListener('cancel',()=>again(6e5));E.onerror=()=>{if(chE!==E)return;again(chEw);chEw=Math.min(3e5,chEw*2);};},()=>again(3e4));}
document.addEventListener('visibilitychange',()=>chLive());setInterval(chLive,30000);setTimeout(chLive,1500);
/* in the award toast's place and queue (toastTick). During a run it only tells you: the challenge waits in the Inbox */
function chToast(q){const el=$('#toast'),run=!!RUN||G.state!=='menu';if(q.ch[0]==='r'&&TGR&&TGR.id===q.ch||q.ic==='crwn'&&chG('r',q.ch)||G.chV&&G.chV.id===q.ch&&ui.querySelector('.chb')){if(ACHQ.length)toastTick();return;} /* already looked at, or on screen */el.dataset.k='';el.dataset.ch=q.ch;el.innerHTML=`${tile(q.ic,'r3')}<div><b>${q.b}</b>${q.t}<small>${run?'It waits in your Inbox.':pcTap(q.ch[0]==='r'?'Tap to join.':'Tap to open it.')}</small></div>`;romFix(el);el.hidden=false;el.style.animation='none';void el.offsetWidth;el.style.animation='';G.toastT=Date.now()+4100;snd('hi');setTimeout(()=>{if(!ACHQ.length&&Date.now()>=G.toastT){el.hidden=true;el.dataset.ch='';}},4150);}
function chTap(el){const id=el.dataset.ch;if(!id)return false;if(RUN||G.state!=='menu')return true;el.hidden=true;el.dataset.ch='';snd('ui');if(id[0]==='r')tgJoin(id);else chOpen(id,'menu');return true;}
/* ---- the running log ----
   R.clg: entries joined by ';', each depth, jar (0 to 2), a letter, then ids and numbers (base 36): m a jar starts (boss), j it is cleared (% of the target, drops left, best merge), x skipped, w a big fruit for the first time (size), c a contract paid, s bought (kind, id), t taken from a crate (kind, id), f fused (id), e the end (why, boss). No text, so new items need nothing here */
const chK=v=>String(v==null?'':v).toLowerCase().replace(/[^a-z0-9_]/g,''),ch36=v=>Math.max(0,Math.min(9e15,Math.round(+v||0))).toString(36);
function chLog(R,c,...a){if((R.clg||'').length>7800&&c!=='e')return;let j=R.jar;if(c==='x'&&j>0)j--;/* the jar has already moved on */const s=`${R.depth}${j}${c}${a.length?'.'+a.map(chK).join('.'):''}`;if(c==='m'&&(R.clg||'').split(';').includes(s))return;R.clg=(R.clg?R.clg+';':'')+s;}
function chEv(R,n,d){if(n==='start')chLog(R,'m',R.cfg&&R.cfg.boss||'');else if(n==='jar')chLog(R,'j',ch36(d.score/d.quota*100),ch36(d.left),ch36(R.jst&&R.jst.bm));else if(n==='skip')chLog(R,'x');
 else if(n==='merge'){if(d.l>=8&&d.l>(R.clw||0)){R.clw=d.l;chLog(R,'w',ch36(d.l));}}else if(n==='ct')chLog(R,'c',d.id);
 else if(n==='buy')chLog(R,'s',d.k||'ch',d.id);else if(n==='up')chLog(R,'s','up',d.id);else if(n==='seed')chLog(R,'s','sd',d.l);
 else if(n==='take'){if(d.k!=='out'&&d.k!=='fu')chLog(R,'t',d.k,d.id);}else if(n==='fuse')chLog(R,'f',d.id);
 else if(n==='end'){chLog(R,'e',d.why,d.boss||'');chOver(R,d.why);}}
(f=>{window.rgEv=function(R,n,d={}){f(R,n,d);if(R&&R.chl&&!R.dev&&!(R.tgr&&n==='end'))try{chEv(R,n,d);}catch(e){console.error(e);errLog(e);}};})(rgEv);
/* the log as stops in order: [{d, a, ph 0 the shop before that jar / 1 the jar, boss, E: {uid: [[letter, ...]]}}] */
function chStops(c,U){const M={};for(const u of U)for(const s of String((c.r[u]||{}).l||'').split(';')){const m=/^(\d+)([0-2])([a-z])\.?(.*)$/.exec(s);if(!m)continue;let d=+m[1],a=+m[2];const k=m[3],v=m[4].split('.'),ph='mjxwce'.includes(k)?1:0;if(k==='e'&&v[0]==='win'&&!a&&d>1){d--;a=2;}const q=(d*3+a)*2+ph,S=M[q]||(M[q]={q,d,a,ph,boss:'',E:{}});if(k==='m'&&BOSS[v[0]])S.boss=v[0];(S.E[u]=S.E[u]||[]).push([k,...v]);}
 return Object.values(M).sort((a,b)=>a.q-b.q);}
const chHd=S=>S.ph?S.boss?`Depth ${S.d} ${S.a===2?'boss':'mini boss'}: ${BOSS[S.boss].n}`:`Depth ${S.d}, jar ${S.a+1}`:S.a?`Depth ${S.d}, shop after jar ${S.a}`:S.d>1?`Shop before depth ${S.d}`:'Before the first jar';
/* an item in the log: its picture and name */
function chIt(k,id){const o=k==='tl'?TL[id]:k==='up'?UPG[id]:k==='us'?USB[id]:k==='cr'?CRT[id]:k==='sd'?{n:fnm(+id)+' seed'}:CH[id]||TL[id];if(k==='coin')return `<i class="coin"></i> coins`;if(!o)return '';return `<span class="chi">${ic(k==='us'?'us_'+id:k==='cr'?'crate_'+id:k==='sd'?'fr'+(+id):icn(id))}${o.n}</span>`;}
const CHWH={over:'the pile overflowed',drops:'out of drops',race:'beaten in the race',mate:'checkmate',drain:'her bar filled',toxin:'his bar filled',plague:'too many toads'},p36=v=>parseInt(v,36)||0;
function chSay(S,E){const n36=p36,L=[],of=k=>E.filter(e=>e[0]===k);
 if(!S.ph){const b=of('s').map(e=>chIt(e[1],e[2])).filter(Boolean),t=of('t').map(e=>chIt(e[1],e[2])).filter(Boolean),f=of('f').map(e=>chIt('ch',e[1])).filter(Boolean);if(b.length)L.push('bought '+chAnd(b));if(t.length)L.push('took '+chAnd(t)+(t.length>1?' from crates':' from a crate'));if(f.length)L.push('fused '+chAnd(f));return L.length?chAnd(L):'';}
 const j=of('j')[0],w=of('w'),e=of('e')[0],c=of('c')[0];if(of('x').length)L.push('skipped it');if(w.length)L.push('made '+chAnd(w.map(q=>fna(n36(q[1])))));if(c&&CT[c[1]])L.push(`got paid for the ${CT[c[1]].n} contract`);
 if(j){const p=n36(j[1]);L.push(`${S.boss?'beat it':'cleared it'} with <b>${p>9999?shortN(p):p}%</b> of the target and ${n36(j[2])} drop${n36(j[2])===1?'':'s'} left`);}
 if(e)L.push(e[1]==='win'?'<b class="g">finished there</b>':e[1]==='stop'?'<b class="g">stopped there, the last one left</b>':e[1]==='quit'?'<b class="r">ended the run</b>':`<b class="r">lost here</b>${CHWH[e[1]]?', '+CHWH[e[1]]:''}`);return L.length?chAnd(L):'got this far';}
/* ---- playing it ---- */
(f=>{window.rgSave=function(){if(RUN&&RUN.chl&&!RUN.tgr&&!RUN.dev&&RUN.at!=='over'){const k=RUN.depth*3+RUN.jar;if(RUN.chk!==k){const first=RUN.chk==null;RUN.chk=k;if(!first&&AU&&AU.uid===RUN.chu)soSet(`/chal/${RUN.chl}/r/${AU.uid}`,{d:Math.min(999,RUN.depth),a:Math.min(2,RUN.jar),s:chSc(RUN.total),l:RUN.clg||''},'PATCH').catch(()=>{});}}return f.apply(this,arguments);};})(rgSave);
const chSc=s=>Math.max(0,Math.min(8.9e15,Math.round(s||0)));
function chRes(R,why){const t=R.st||{},Q={bm:t.bestMerge,bu:(t.bestMult||0)*100,bc:t.bestCombo,mg:t.merges,bo:t.bosses,bf:(t.bestFruit==null?-1:t.bestFruit)+1,fu:t.fuses,dr:t.drops};return{d:Math.min(999,R.depth),a:Math.min(2,R.jar),s:chSc(R.total),w:/^(win|over|drops|race|mate|drain|toxin|plague|quit)$/.test(why)?why:'over',l:(R.clg||'').slice(0,8000),q:Object.entries(Q).filter(([,v])=>v>0).map(([k,v])=>k+':'+ch36(v)).join(','),ch:pIds(R.ch),or:pIds(R.or),tl:pIds(R.tl)};}
function chOver(R,why){const b=chRes(R,why),o=store.get('cho',{})||{};o[R.chl]={u:R.chu,t:R.cht,b};store.set('cho',o);G.chF=chFl();}
/* results on their way: kept until the database has them, so one finished without a connection still counts if it gets there in time */
function chFl(){const o=store.get('cho',{})||{},me=AU&&AU.uid,ids=Object.keys(o).filter(id=>o[id]&&o[id].u===me);if(!me||!ids.length)return Promise.resolve();const del=id=>{const q=store.get('cho',{})||{};delete q[id];store.set('cho',q);};
 return Promise.all(ids.map(id=>soSet(`/chal/${id}/r/${me}`,{...o[id].b,f:TS},'PATCH').then(()=>{del(id);return chTell(id);},e=>{if(/^HTTP 4/.test(e&&e.message))return soGet(`/chal/${id}/r/${me}/w`).then(w=>{if(w||nowS()>o[id].t+CHT)del(id);},()=>{});})));}
/* tells the other players that something changed */
const chTell=id=>soGet('/chal/'+id+'/p').then(p=>Promise.all(Object.keys(p||{}).map(u=>soSet(`/chin/${u}/${id}/k`,TS).catch(()=>{})))).catch(()=>{});
function chMsg(t,bad){const e=ui.querySelector('.chS');if(e){e.textContent=t;e.classList.toggle('r',!!bad);}if(bad)snd('nope');}
function chPlay(b){const V=G.chV,sv=chSv();if(!V||b.disabled)return;const s=chSt(V.c);if(sv&&sv.chl!==V.id)return chMsg('Finish your other challenge run first.',1);if(sv)return chCont();if(s.ver||s.late||s.mine)return chDraw();
 b.disabled=true;soSet(`/chal/${V.id}/r/${AU.uid}`,{t:TS,d:1,a:0,s:0,v:LOG[0].v}).then(()=>{const c=V.c,R=RG.new(c.j,c.k,'chal-'+V.id,CHND);R.chl=V.id;R.chu=AU.uid;R.cht=c.t;R.clg='';if(chEn(c))R.che=1;chTell(V.id);rgEv(R,'run');rgStart(R);},()=>{b.disabled=false;chMsg('Could not start it. Check your connection and try again.',1);chPoll();});}
/* back into the run: not once the seven days are up, nor when another phone has already finished it */
function chCont(){const sv=chSv();if(!sv)return menu();const drop=()=>{chDrop();chOpen(sv.chl);};if(nowS()>sv.cht+CHT)return drop();
 idTok().then(t=>lbReq(`/chal/${sv.chl}.json?auth=${t}`,{to:2500})).then(c=>{const s=c&&c.p&&chSt(c);return s&&(s.off||chFin(s.mine))?drop():1;},()=>1).then(ok=>{if(ok&&G.state==='menu'&&!RUN){const s=chSv();if(s)rgStart(s);}});}
/* ---- the rules while you play (v1.303, the user: "there rules aren't apparent when you're playing the game") ---- one list for the card that opens as a race or a challenge starts, for a tap on the rival's bar and for the Rules tab of Run Info */
function vsRu(R){const L=[],q=(i,t)=>L.push([i,t]);if(R.tgr){const o=R.tgo||{},X=TGR&&TGR.R,pt=X?tgPts(X):1,b=X?tgLim(X):-1;
  if(o.n&&o.w)q('crwn',`The first to beat the depth ${o.n} boss wins. If nobody does, the furthest wins.`);else q('crwn',pt?'The most points wins.':'The furthest wins. Points break a tie.');
  q('lid','Lose a jar and you are out. Your points still count.');q('stopw',`When everyone else is out, you stop after the jar they lost.${pt?' Only points up to there count.':''}`);if(o.n&&!o.w)q('road',`Beat the depth ${o.n} boss and you are done.`);
  if(o.x)q('rock','Beat a mini boss or a boss to get a sabotage. Tap it to throw it at them.');q('hour','If you pause, the others play on.');
  return{t:`Race · ${tgLen(o.n)}`,L,nw:b>=0&&!(o.n&&b>=o.n*3)?`${esc(tgOuts(X))} ${tgAre(X)} out. This race ends after ${tgJar(b)}.`:''};}
 const e=(G.chL||[]).find(e=>e.id===R.chl),N=e&&e.c&&e.c.p?chOth(e.c):[];q('crwn','The furthest wins. Points break a tie.');q('lid','Lose a jar and your run is over. You have one try.');q('road',`Beat the depth ${CHND} boss and you are done.`);q('stopw',`Everyone plays the same run in their own time. ${chLeft(R.cht+CHT-nowS())}.`);return{t:'Challenge'+(N.length?' with '+esc(chAnd(N)):''),L,nw:''};}
const vsH=R=>{if(R.tgc)return CORU(R.tgo||{});const V=vsRu(R);return `<h4 class="vst">${V.t}</h4>${V.nw?`<p class="vsn">${V.nw}</p>`:''}${V.L.map(([i,t])=>`<div class="vsl">${ic(i)}<span>${t}</span></div>`).join('')}`;};
function vsCard(){if(!RUN||!RUN.chl||RUN.dev)return;const o=$('#cogf');if(o)o.remove();const e=document.createElement('div');e.id='cogf';e.className='vsc';e.innerHTML=`<div>${vsH(RUN)}<div class="f"><button class="y">Got it</button></div></div>`;$('#app').appendChild(e);e.onclick=v=>{v.stopPropagation();if(v.target!==e&&!v.target.closest('button'))return;snd('ui');e.remove();};}
/* once a run, as it starts (R.vsk) */
(f=>{window.rgStart=function(R){const r=f.apply(this,arguments);if(R&&R.chl&&!R.tgc&&!R.dev&&!R.vsk&&RUN===R){R.vsk=1;vsCard();}return r;};})(rgStart);
/* the row for it on the main menu, while a challenge run is saved */
function chCard(){const r=soOk()&&tgSv();if(r)return{a:'sogc',t:r.tgc?'Co-op':'Race',s:`Depth ${r.depth} · still going`};const s=soOk()&&chSv();return s?{a:'sochc',t:'Challenge',s:`Depth ${s.depth} · ${chLeft(s.cht+CHT-nowS())}`}:null;}
/* ---- pages: chPg draws one, upright or held sideways, from the same parts. A stays put (on the left held sideways), B scrolls, F = the buttons ---- */
function chPg(o){const old=ui.querySelector('.msg .chb'),sb=old&&old.dataset.p===o.p&&ui.querySelector('.chB'),y=sb?sb.scrollTop:0,bt=(o.F||[]).filter(Boolean),re=o.re;let m;if(pcPg())return pcChPg(o);
 if(wuOn()){const g=wuBeg({c:'wuch',bk:'sky',dim:.5,full:1,mw:620,mh:284}),{W,H,sf,nar}=g,w=W-2*sf,Y=wuTabs(o.tb?o.tb.map(([n,a,on,c])=>[n+(c?`<i class="ibc">${c}</i>`:''),a,on]):[[o.t,'data-a="sochz"',1]],`data-a="${o.bk}" aria-label="Back"`,sf,6,w,H-14),h=H-14-29,lw=Math.floor((w-18)*(o.lw||.46)),x=LFT?sf+w-lw-6:sf+6,X=LFT?sf+6:x+lw+6,W1=w-lw-18,fh=bt.length?39:0;
  if(o.s!=null&&!o.tb)wuA(`<p class="wuq chS" style="${wuPos((LFT?sf+52:sf)+Math.floor((w-52)/3)+6,13,(w-52)*2/3-14,24)}">${o.s||''}</p>`);
  wuA(`<div class="wuls chb chA" data-p="${o.p}" style="${wuPos(x,Y+6,lw,h-12)}">${o.A}</div>`);wuMb(X,Y+6,W1,h-12-fh,'chb chB',(o.tb?`<p class="chS">${o.s||''}</p>`:'')+o.B);let q=X;const T=bt.reduce((a,b)=>a+(b[2]?1:1.7),0);bt.forEach(([t,a,alt,gr])=>{const z=Math.floor((W1-4*(bt.length-1))*(alt?1:1.7)/T);wuBt(a,t,q,Y+h-39,z,35,alt?'#5b3f8c':gr?'#7bc950':'#f4bb4a',wuZ(t,alt?12:14,z-10));q+=z+4;});m=wuEnd();const f=()=>mfK(m);f();if(o.mo)new MutationObserver(()=>m.querySelector('.mfb').dispatchEvent(new Event('scroll'))).observe(m.querySelector('.mfb'),{childList:true,subtree:true});}
 else{m=show(`<button class="xb" data-a="${o.bk}" aria-label="Back">×</button>${o.tb?`<div class="tabs it tghb">${o.tb.map(([n,a,on,c])=>`<button ${a} class="${on?'on':''}">${n}${c?`<i class="ibc">${c}</i>`:''}</button>`).join('')}</div>`:`<h3>${o.t}</h3>`}${o.s!=null?`<p class="chS">${o.s||''}</p>`:''}<div class="chb chA" data-p="${o.p}">${o.A}</div><div class="chb chB">${o.B}</div>${bt.length?`<div class="sfoot chf">${bt.map(([t,a,alt,gr])=>`<button class="go${alt?' alt':gr?' tggr':''}" ${a}>${t}</button>`).join('')}</div>`:''}`);m.classList.add('sux','chm');}
 const B=m.querySelector('.chB');if(y)B.scrollTop=y;wuKeep(re);return m;}
const chRow=(u,n,p,sub,x='',cl='')=>`<div class="chr ${cl}"${u?` data-u="${esc(u)}"`:''}>${avH(p&&p.av,0,'').replace('class="av','class="chav av')}<span><b>${esc(n)}</b><small>${sub}</small></span>${x}</div>`,
 chBtn=(t,a,k='')=>`<button class="chx ${k}" ${a}>${t}</button>`;
/* pictures of the players: yours, a friend's from the list, else their public profile */
const CHP={};function chPp(u){if(AU&&u===AU.uid)return{av:myAv(),fm:myFm()};const f=(frC0()||[]).find(f=>f.u===u);return CHP[u]||f&&f.p||null;}
const chPl=U=>Promise.all(U.filter(u=>!chPp(u)).map(u=>soGet('/pub/'+u).then(p=>{CHP[u]=p||{};return 1;},()=>0))).then(a=>a.some(Boolean));
const chJar=(j,k,x='')=>`<div class="chj"><i class="chjp">${jarPic(j)}</i><div><b>${JARS[j].n}</b><p>${kwH(JARS[j].d)}</p><span class="chrp" style="background:${RPC[k-1]}${k>=6?';color:#fff2d8':''}">Ripeness ${k}</span>${x}</div></div>`;
/* the challenges in the Inbox */
function chLi(){if(G.chNo)return '<p class="chn">Challenges are not switched on yet.</p>';const L=G.chL;if(!L)return '<p class="chn">Loading...</p>';if(!L.length)return '<p class="chn">No challenges yet. Send one to a friend: you both play the same run.</p>';
 return L.map(e=>{const s=chSt(e.c),mine=e.c.o===s.me,ot=chOth(e.c),nw=chNew(e,s),ask=chAsk(s),ow=mine?ot.length===1?Object.keys(e.c.p).find(u=>u!==s.me):'':e.c.o,run=s.mine&&!s.mine.w&&!s.off&&!s.late,t=mine?`You challenged ${chAnd(ot)}`:`${e.c.p[e.c.o]} challenged ${ot.length>1?'you and '+chAnd(Object.keys(e.c.p).filter(u=>u!==s.me&&u!==e.c.o).map(u=>e.c.p[u])):'you'}`;
  const st=s.off?s.dead?'Called off: the game has changed since':'Called off':s.done?nw?'<b class="g">The result is in!</b>':s.win?s.win===s.me?'You won':`${esc(e.c.p[s.win])} won`:s.rank.length?'A draw':'Nobody finished':s.mine&&s.mine.w==='no'?'You said no':s.late?'Time is up':ask?s.ver==='old'?'Update the game to play':`${JARS[e.c.j].n}, Ripeness ${e.c.k} · ${chLeft(s.left)}`:s.ver==='gone'&&!s.mine?'The game has changed since':run?`Your run: depth ${chDep(e.c,s.mine)} · ${chLeft(s.left)}`:`Waiting for ${esc(chAnd(s.P.filter(u=>u!==s.me&&!chFin(s.r[u])).map(u=>e.c.p[u])))} · ${chLeft(s.left)}`;
  return chRow('',t,chPp(ow||s.me),st,chBtn(nw?s.done?'Result':'Open':ask||run?run?'Continue':'Open':'View',`data-a="soch" data-c="${e.id}"`,nw||ask||run?'y':''),nw||ask?'nw':'');}).join('');}
/* ---- sending one ---- */
function chNewM(u,f,pre){if(!soOk())return prof('menu');G.chS={f:new Set(u?[].concat(u):[]),j:pre&&!PF.lk('jar.'+pre.j)?pre.j:store.get('jar','classic'),k:pre?pre.k:store.get('stake',1),b:f||'in'};if(!JARS[G.chS.j]||PF.lk('jar.'+G.chS.j))G.chS.j='classic';chNewD();frGet(1).then(()=>{if(ui.querySelector('.chb[data-p="n"]'))chNewD();},()=>{});}
function chNewD(s=''){const S=G.chS,L=frC0(),mx=RG.stakeMax(S.j);S.k=clampN(+S.k||1,1,mx);if(L)for(const u of S.f)if(!L.some(f=>f.u===u))S.f.delete(u);const N=L?L.filter(f=>S.f.has(f.u)).map(f=>f.n):[];
 const A=`<h4>Who <small>Up to ${CHMX}</small></h4>${!L?'<p class="chn">Loading...</p>':L.length?[...L].sort((a,b)=>onl(b.p)-onl(a.p)||((b.p||{}).on||0)-((a.p||{}).on||0)).map(f=>`<button class="chr ck${S.f.has(f.u)?' on':''}" data-a="sochf" data-u="${esc(f.u)}" aria-pressed="${S.f.has(f.u)}">${avH(f.p&&f.p.av,0,'').replace('class="av','class="chav av')}<span><b>${esc(f.n)}</b><small${onl(f.p)?' class="g"':''}>${pSt(f.p)||'Not seen yet'}</small></span><i class="chck">${S.f.has(f.u)?ic('check'):''}</i></button>`).join(''):'<p class="chn">You have no friends on here yet. Add one by username in your Profile.</p>'}`,
 B=`<h4>Which jar</h4><div class="chjs">${Object.keys(JARS).filter(j=>!PF.lk('jar.'+j)).map(j=>`<button class="chjb${j===S.j?' on':''}" data-a="sochj" data-j="${j}" aria-label="${JARS[j].n}">${jarPic(j)}</button>`).join('')}</div><p class="chn l"><b>${JARS[S.j].n}.</b> ${kwH(JARS[S.j].d)}</p><h4>How ripe</h4><div class="chks">${RPC.map((c,i)=>`<button data-a="sochk" data-k="${i+1}"${i+1>mx?' disabled':''} class="${i+1===S.k?'on':''}" style="--c:${c}" aria-label="Ripeness ${i+1}">${i+1}</button>`).join('')}</div><p class="chn l">${STAKES[S.k-1]}</p><p class="chn l">${CHND} depths, one try each, 7 days to play. Your friends can play a jar they have not opened yet.</p>`;
 return chPg({p:'n',t:'Challenge a friend',s,bk:'sochb',A,B,re:()=>chNewD(),F:[[N.length?`Challenge ${N.length>2?N.length+' friends':chAnd(N.map(esc))}`:'Pick a friend',`data-a="sochg"${N.length?'':' disabled'}`]]});}
const chId=()=>'c'+Date.now().toString(36)+Array.from({length:6},()=>'abcdefghijklmnopqrstuvwxyz0123456789'[rint(36)]).join('');
function chSend(b){const S=G.chS,L=(frC0()||[]).filter(f=>S.f.has(f.u));if(!L.length)return;b.disabled=true;const id=chId(),p={[AU.uid]:AU.name};for(const f of L)p[f.u]=String(f.n).slice(0,12);const c={o:AU.uid,j:S.j,k:S.k,v:LOG[0].v,h:chH()+2,t:TS,p},o={['chal/'+id]:c};for(const u in p)o[`chin/${u}/${id}`]={n:AU.name,t:TS};tipClose();chMsg('Sending...');
 soSet('/',o,'PATCH').then(()=>{snd('hi');c.t=nowS();G.chL=[{id,c},...(G.chL||[])];G.chV={id,c,b:'in',n:`Sent to ${chAnd(L.map(f=>f.n))}.`};if(ui.querySelector('.chb[data-p="n"]'))chDraw();chPoll();},e=>{if(!/^HTTP 4/.test(e&&e.message))return chMsg('Could not reach the server. Try again.',1);return soGet('/chin/'+AU.uid).then(()=>{frX();chMsg('It was refused. You can only challenge people who are still your friends.',1);},()=>chMsg('Challenges are not switched on yet.',1));});}
/* ---- one challenge ---- */
function chOpen(id,b){const e=(G.chL||[]).find(e=>e.id===id);G.chV={id,c:e&&e.c,b:b||G.chV&&G.chV.b||'in'};if(G.state!=='menu'||RUN)menu();if(e)chDraw();else chPg({p:'v',t:'Challenge',bk:'sochb',A:'<p class="chn">Loading...</p>',B:'',re:()=>chOpen(id)});
 const V=G.chV;(G.chF||Promise.resolve()).then(()=>soGet('/chal/'+id)).then(c=>{if(G.chV!==V||!ui.querySelector('.chb[data-p="v"]'))return;const same=V.c&&JSON.stringify(V.c)===JSON.stringify(c);V.c=c;const q=(G.chL||[]).find(e=>e.id===id);if(q)q.c=c;if(!same)chDraw();},()=>{if(G.chV===V&&!V.c&&ui.querySelector('.chb[data-p="v"]'))chPg({p:'v',t:'Challenge',bk:'sochb',A:'<p class="chn">Could not load it. Check your connection and try again.</p>',B:'',re:()=>chOpen(id)});});}
function chDraw(){const V=G.chV,c=V.c;if(!c||!c.p)return;const s=chSt(c);chPl(s.P).then(n=>{if(n&&G.chV===V&&ui.querySelector('.chb[data-p="v"]')&&!V.play)chDraw();});
 if(s.done&&s.rank.length)return chWin(V,s);if(s.done||s.off||s.ver==='gone'&&!s.mine){chMk(V.id,'r');chMk(V.id,'d');chNews();}
 const sv=chSv(),my=s.mine,run=my&&!my.w,open=!s.off&&!s.done&&!s.late,here=sv&&sv.chl===V.id,ot=chOth(c),lbl=u=>{const r=s.r[u],me=u===s.me;if(!r)return s.late?'Never started':me?'Your turn':c.o===u?'Not started yet':'No answer yet';if(r.w==='no')return 'Said no';if(r.w)return me?`${chWh(r)}, ${shortN(r.s)} points`:'Finished';return s.late||s.off?'Did not finish':`Playing, depth ${chDep(c,r)}`;};
 const A=chJar(c.j,c.k)+`<p class="chn l">The same run for everyone: same bosses, shops and fruit order, with every item open. ${CHND} depths, one try. Whoever gets furthest wins, and the score breaks a tie. No awards here: those are for solo runs and the daily.</p>`,
 B=`<h4>Players <small>${s.off?'':s.late?'Time is up':chLeft(s.left)}</small></h4>${s.P.map(u=>chRow('',chNm(c,u),chPp(u),lbl(u),chFin(s.r[u])&&s.r[u].w!=='no'?`<i class="chck on">${ic('check')}</i>`:'',u===s.me?'me':'')).join('')}`
  +(s.off?`<p class="chn">${my&&my.w==='no'?'You said no, so it is called off.':s.dead?'The items have changed in an update since this was sent, so it can\'t be played any more. Send a new one.':esc(chAnd(ot))+' said no, so there is nobody to beat.'}</p>`:s.done?'<p class="chn">The time ran out and nobody finished.</p>':chFin(my)&&my.w!=='no'?'<p class="chn">Results stay hidden until everyone has finished.</p>':'')
  +(!my&&!s.off&&!s.done&&s.ver==='old'?'<p class="chn r">This challenge was sent from a newer version. Close the game and open it again to update, then play.</p>':!my&&!s.off&&!s.done&&s.ver==='gone'?'<p class="chn r">The items have changed in an update since this was sent, so it would not be the same run. Send a new one.</p>':'')
  +(run&&!here&&open?'<p class="chn r">You started this on another device. Finish it there, or give up.</p>':'');
 const F=[];
 if(run&&here&&open)F.push(['Continue','data-a="sochc"']);else if(run&&open)F.push(['Give up','data-a="sochq"',1]);else if(!my&&open&&!s.ver){if(c.o!==s.me)F.push(['No thanks','data-a="sochd"',1]);F.push(['Play','data-a="sochp"']);}
 else if(!my&&open&&s.ver==='old'){if(c.o!==s.me)F.push(['No thanks','data-a="sochd"',1]);}
 else if(s.off||s.done||s.ver==='gone'&&!my)F.push(['Remove','data-a="sochr"',1],['Challenge again','data-a="socha"']);
 chPg({p:'v',t:'Challenge',s:V.n?esc(V.n):'',bk:'sochb',A,B,F,re:()=>chDraw()});}
/* ---- who won ----
   The first look plays it out: the pictures walk down the depths as the log is told, stop by stop, then the numbers, then the crown. A tap ends it at once, and after that it opens finished */
const CHR=[['s','Score',v=>shortN(v)],['bm','Best merge',v=>shortN(v)],['bu','Best Mult',v=>'×'+(v>=1e4?shortN(v/100):+(v/100).toFixed(1))],['bc','Best combo',v=>'×'+shortN(v)],['mg','Merges',v=>shortN(v)],['bf','Biggest fruit',v=>v>0?fnm(v-1):'-'],['bo','Bosses beaten',v=>v],['fu','Fusions',v=>v]];
function chWin(V,s){const c=V.c,ND=c.tg>0?c.tg:c.tg?Math.max(4,...s.rank.map(u=>s.r[u].d)):CHND,CN=c.tg?'The race':'Challenge',first=!chG('r',V.id)&&!RMO&&!V.end;chMk(V.id,'r');chMk(V.id,'d');chNews();const R=s.rank,out=s.P.filter(u=>!R.includes(u)),nm=u=>esc(chNm(c,u)),K=['#4cc9f0','#ff8fab','#7bc950','#ffb03a'],col=u=>K[s.P.indexOf(u)%4],St=R.length?chStops(c,R):[],qv=u=>{const o={s:s.r[u].s||0};for(const e of String(s.r[u].q||'').split(',')){const[k,v]=e.split(':');if(k)o[k]=p36(v);}return o;},Q=R.map(qv),lanes=[...R,...out],big=s.win?s.win===s.me?'You win!':`${nm(s.win)} wins!`:'A draw!';
 /* v1.303 a race on points: the points first, then where each one stopped */const wp=r=>r.w==='win'?c.tg>0&&chPos(r)>=ND*3?`all ${ND} depths`:`stopped after ${tgJar(chPos(r)-1)}`:`${r.w==='quit'?'left at':'out on'} ${tgJar(chPos(r))}`,end=R.map(u=>Math.min(ND*3,chPos(s.r[u]))),why=c.pt?s.win?R.length<2?'Nobody else finished.':`${shortN(s.r[R[0]].s)} points to ${shortN(s.r[R[1]].s)}${(q=>q?`, counted up to ${tgJar(chPos(s.r[q])-1)}`:'')(R.find(u=>s.r[u].w==='win'&&!(c.tg>0&&chPos(s.r[u])>=ND*3)))}.`:`Level on ${shortN(s.r[R[0]].s)} points.`:c.fw?`First to beat all ${ND} depths.`:s.rank.length<2?'Nobody else finished.':s.win?end[0]>end[1]||chPos(s.r[R[0]])>chPos(s.r[R[1]])?chWh(s.r[R[0]],ND)+'.':`Level on depth, so the score decides: ${shortN(s.r[R[0]].s)} to ${shortN(s.r[R[1]].s)}.`:'Same depth, same score.';
 const lane=(u,i)=>{const r=s.r[u],p=chPp(u),ok=R.includes(u),pl=i<R.length?s.tie.includes(u)?1:i+1:0;return `<div class="chl${ok?'':' no'}" data-i="${i}" style="--k:${col(u)}"><div class="chln"><b>${nm(u)}</b><small>${ok?c.pt?`<b class="chpt">${shortN(r.s||0)} points</b> ${wp(r)}`:chWh(r,ND):r&&r.w==='no'?'Said no':'Did not finish in time'}</small></div><div class="chtr">${Array.from({length:ND*3},(_,q)=>`<i class="${q%3===2?'b':''}"></i>`).join('')}<span class="chpc">${pl?`<em>${pl}</em>`:''}${avH(p&&p.av,0,'').replace('class="av','class="chav av')}${ic('crwn')}</span></div></div>`;},
 A=`<div class="chw"><b>${big}</b><small>${why}</small>${V.dl!=null?`<small class="tgdl ${V.dl>=0?'g':'r'}">Your rank ${V.dl>0?'+':''}${V.dl}</small>`:''}</div>${lanes.map(lane).join('')}`,
 tb=`<div class="chst"><h4>The numbers</h4><div class="chtb" style="--n:${R.length}"><span></span>${R.map(u=>`<b style="color:${col(u)}">${nm(u)}</b>`).join('')}<span>${c.pt?'Ended':'Reached'}</span>${R.map(u=>c.pt?`<em>${wp(s.r[u]).replace('the boss','boss')}</em>`:`<em class="${R.length>1&&!chBest({...s.r[u],s:0},{...s.r[R[0]],s:0})&&chPos(s.r[R[R.length-1]])<chPos(s.r[R[0]])?'g':''}">${chPos(s.r[u])>=ND*3?'All '+ND+' depths':`Depth ${s.r[u].d}, ${s.r[u].a===2?'boss':'jar '+(s.r[u].a+1)}`}</em>`).join('')}${CHR.map(([k,l,f])=>{const v=Q.map(q=>q[k]||0),mx=Math.max(...v);return mx||k==='s'?`<span>${l}</span>${v.map(x=>`<em class="${x===mx&&v.filter(y=>y===mx).length<v.length?'g':''}">${x?f(x):k==='s'?0:'-'}</em>`).join('')}`:'';}).join('')}</div>${R.map(u=>{const I=[...pItP(s.r[u].ch),...pItP(s.r[u].or),...pItP(s.r[u].tl)];return `<div class="chbd"><small style="color:${col(u)}">${u===s.me?'Your build':nm(u)+(/s$/i.test(c.p[u])?"'":"'s")+' build'}</small><div>${I.length?I.map(o=>`<button class="chti ${CH[o.id]?'r'+CH[o.id].r:'tl'}" data-a="sopx" data-k="${o.id}" data-e="${o.e||''}" data-v="${o.v||0}" aria-label="${(CH[o.id]||TL[o.id]).n}">${ic(icn(o.id))}</button>`).join(''):'Nothing held'}</div></div>`;}).join('')}</div>`,
 stop=S=>{const L=R.map(u=>[u,S.E[u]?chSay(S,S.E[u]):S.ph||chPos(s.r[u])<(S.d-1)*3+S.a?'':'bought nothing']).filter(e=>e[1]);if(!S.ph&&!L.some(e=>e[1]!=='bought nothing'))return '';return `<div class="chlg${S.boss?' bs':''}"><h5>${S.boss?ic(icn(S.boss)):S.ph?'':ic('crate_wood')}${chHd(S)}</h5>${L.map(([u,t])=>`<p><b style="color:${col(u)}">${nm(u)}</b> ${t}</p>`).join('')}</div>`;},
 LG=St.map(S=>[S,stop(S)]).filter(e=>e[1]),B=`${tb}<div class="chlo"><h4>How it went</h4>${LG.map(e=>e[1]).join('')||'<p class="chn">No log.</p>'}</div>`;
 const m=chPg({p:'v',t:CN,bk:V.bk||'sochb',lw:.44,A,B,F:V.F||[['Remove','data-a="sochr"',1],['Challenge again','data-a="socha"']],re:()=>{V.end=1;V.play=0;chWinRe();}}),Ls=[...m.querySelectorAll('.chl')],mv=(i,p)=>{Ls[i].style.setProperty('--p',Math.min(ND*3,p)/(ND*3));Ls[i].querySelectorAll('.chtr>i').forEach((e,q)=>e.classList.toggle('c',q<p));},Bx=m.querySelector('.chB'),sec=[...m.querySelectorAll('.chlg')],
 fin=q=>{V.play=0;V.end=1;m.classList.add('chdn');R.forEach((u,i)=>{mv(i,end[i]);Ls[i].classList.toggle('w',u===s.win||s.tie.includes(u));});sec.forEach(e=>e.classList.add('in'));Bx.scrollTop=0;Bx.dispatchEvent(new Event('scroll'));if(!q){const me=s.win===s.me||s.tie.includes(s.me);snd(me?'legend':'hi');const w=m.querySelector('.chl.w .chpc');if(w)ovBits(w,me?34:16);}};
 m.classList.add('chwm');if(lanes.length>2||!wuOn()&&m.clientHeight<620)m.classList.add('chcp'); /* one short row a player */
 R.forEach((u,i)=>mv(i,first?0:end[i]));if(!first){fin(1);return m;}
 V.play=1;m.classList.add('chrun');let i=-1;const tick=()=>{if(!V.play||!m.isConnected||G.chV!==V||!sec[0]||!sec[0].isConnected){return;}i++;if(i>=LG.length){setTimeout(()=>{if(V.play&&sec[0].isConnected)fin();},500);return;}const S=LG[i][0],e=sec[i];e.classList.add('in');snd('ui');if(S.ph)R.forEach((u,k)=>{const q=S.E[u];if(q&&q.some(x=>x[0]==='j'||x[0]==='x'))mv(k,Math.min(end[k],(S.d-1)*3+S.a+1));if(q&&q.some(x=>x[0]==='e'))Ls[k].classList.add('st');});
  Bx.scrollTop=e.offsetTop-Bx.clientHeight+e.offsetHeight+4;setTimeout(tick,clampN(9000/LG.length,240,700)*(S.boss?1.35:1));};
 m.addEventListener('pointerdown',e=>{if(V.play&&!e.target.closest('button')){V.play=0;fin();}},true);if(sec.length)setTimeout(tick,700);else fin();return m;}
const chWinRe=()=>{if(G.chV)chWin(G.chV,chSt(G.chV.c));};
/* your place, on page 2 of game over */
function chOv(el,o){el.innerHTML=`<h4><b>Challenge</b></h4><p class="none">Your result is on its way...</p>`;const id=o.chl;(G.chF||Promise.resolve()).then(()=>soGet('/chal/'+id)).then(c=>{if(!el.isConnected)return;const w=(store.get('cho',{})||{})[id],s=chSt(c),wt=s.P.filter(u=>u!==s.me&&!chFin(s.r[u])).map(u=>esc(c.p[u]));el.innerHTML=`<h4><b>Challenge</b></h4><p class="none">${w?'Your result has not been sent yet. The game keeps trying.':s.late&&!chFin(s.mine)?'The 7 days were up, so this run does not count.':s.off?'Nobody took you up on it.':s.done?'Everyone has finished. See who won!':`Waiting for ${chAnd(wt)}. You will be told when it is decided.`}</p>`;},()=>{if(el.isConnected)el.innerHTML='<h4><b>Challenge</b></h4><p class="none">No connection. Your result is kept and sent as soon as there is one.</p>';});}
function chAct(a,b){const id=b.dataset.c,V=G.chV,sure=t=>{if(b.dataset.sure)return true;b.dataset.sure=1;b.textContent=pcTap(t);return false;},up=(o,k)=>{b.disabled=true;return soSet(`/chal/${V.id}/r/${AU.uid}`,o,k).then(()=>{chTell(V.id);return chOpen(V.id);},()=>{b.disabled=false;chMsg('Could not reach the server. Try again.',1);});};
 if(a==='soch'){if(G.state!=='menu'||RUN)menu();chOpen(id,b.dataset.f||'in');}
 else if(a==='sochn'){tipClose();if(G.state!=='menu')return;chNewM(b.dataset.u,b.dataset.f);}
 else if(a==='sochf'){const u=b.dataset.u,S=G.chS;if(S.f.has(u))S.f.delete(u);else if(S.f.size>=CHMX){chMsg(`Up to ${CHMX} friends in one challenge.`,1);return;}else S.f.add(u);snd('ui');const y=ui.querySelector('.chA').scrollTop;chNewD();ui.querySelector('.chA').scrollTop=y;}
 else if(a==='sochj'){G.chS.j=b.dataset.j;snd('ui');chNewD();}
 else if(a==='sochk'){G.chS.k=+b.dataset.k;snd('ui');chNewD();}
 else if(a==='sochg'){const S=G.chS,N=(frC0()||[]).filter(f=>S.f.has(f.u)).map(f=>esc(f.n));if(N.length)tipShow(b,`<p><b>Would you like to challenge ${chAnd(N)} to a challenge run?</b></p><p class="tg">${JARS[S.j].n}, Ripeness ${S.k}</p><div class="tb"><button class="go sm" data-a="sochy">Yes</button><button class="go alt sm" data-a="sochx">No</button></div>`);}
 else if(a==='sochy')chSend(b);else if(a==='sochx')tipClose();
 else if(a==='sochp'){const q=chSv();if(q&&q.chl!==V.id)return chMsg('Finish your other challenge run first.',1);if(sure('Tap again: you get one try'))chPlay(b);}
 else if(a==='sochc')chCont();
 else if(a==='sochd'){if(sure('Tap again to say no'))up({t:TS,f:TS,d:1,a:0,s:0,w:'no'},'PUT');}
 else if(a==='sochq'){if(sure('Tap again to give up'))up({f:TS,w:'quit'},'PATCH');}
 else if(a==='sochr'){if(!sure('Tap again'))return;b.disabled=true;const me=AU.uid,c=V.c;/* not played yet: that is a no, so it is called off for the others too */(c.r&&c.r[me]||c.tg||nowS()>c.t+CHT?Promise.resolve():soSet(`/chal/${V.id}/r/${me}`,{t:TS,f:TS,d:1,a:0,s:0,w:'no'}).then(()=>chTell(V.id)).catch(()=>{})).then(()=>soSet(`/chin/${me}/${V.id}`,null,'DELETE')).then(()=>{G.chL=(G.chL||[]).filter(e=>e.id!==V.id);const q=chSv();if(q&&q.chl===V.id)chDrop();inbox();},()=>{b.disabled=false;chMsg('Could not reach the server. Try again.',1);});}
 else if(a==='socha')chNewM(Object.keys(V.c.p).filter(u=>u!==AU.uid),'in',V.c);
 else if(a==='sochb'){const N=ui.querySelector('.chb[data-p="n"]'),f=N?G.chS.b:V&&V.b;if(V)V.play=0;tipClose();if(f==='menu')menu();else if(f==='prof')hub('fr');else hub(HBT.some(h=>h[0]===f)?f:'in');}}
