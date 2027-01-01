/* lou.js: Lou the green tree frog (v1.304), a visit in the frame of npc.js. Pictures lou-art.js (LOUA), lines LNS.lou (lines.js), rules RG.lou* (rogue.js), where each picture goes tools/lou-bev/README.md.
   Three pulls of the chain: a beetle goes round the bowl, a pull as the red bead is on the gold is a good one. 1, 2 or 3 good pulls set how good a charm you choose, from the Almanac (louPkS). With no free slot: swap one, or her ticket for the bag (louBack opens the visit it brings). Nothing of yours goes in the loo */
LOUA.id='lou';LOUA.S.wait=[...LOUA.S.idle,...LOUA.S.gag];LOUA.W.s.face=[59,65];LOUA.W.u.face=[58,59];
Object.assign(LOUA.S,{note5:[['tick2',10]],drop:[['spit',8]]});
const LOUV=[9,12,15], /* how fast it goes round at each pull, degrees a tick (12 a second) */
 louIt=h=>{const K='lou|'+h;if(NPIM[K])return NPIM[K];const m=pxC('pest');if(!m)return null;if(h>=24)return NPIM[K]=m;const c=document.createElement('canvas');c.width=24;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(m,0,0,24,24);return NPIM[K]=c;}; /* the beetle, its top h rows */
NPW.lou={n:'Lou',D:LOUA,bub:['a...aaa.aaa','a...a.a.a.a','a...a.a.a.a','a...a.a.a.a','aaa.aaa.aaa'],
 /* the way in, in ticks: the dunny shut, it shakes, the door is open and the light is on. Then she comes up (rise) */
 far(x,{D,u,n,ox,oy,bg},t){t=Math.floor(t);if(t>=42)return 1;const A=D.A,[hx,hy]=u==='u'?[-109,-7]:[0,0],P=(k,a=0,b=0)=>{const m=npIm(D,k);x.drawImage(m,ox+(A[k][0]+hx-12+a)*n,oy+(A[k][1]+hy-12+b)*n,m.width*n,m.height*n);};bg(x,npIm(D,'bare_'+u));
  if(t>=36){P('glow');P('hut');}else{const q=t-14,s=q>=0&&q<18;P('hut_shut',s?[1,0,-1,0][q%4]:0,s&&q%6<2?-1:0);}return 0;},
 mk(E){const{V,p,text,f}=E,S=LOUA.S,Z=LOUA.W.zone;let m='wait',t0=0,lt=0,ang=150,ph=0,ok=0,snk=V.g,skp=0,pal={k:'close_pal',t:0},it='',dr=0;
  const q=()=>(E.now()-t0)/1000*12,set=k=>{m=k;t0=E.now();text();},nrm=a=>((a+180)%360+360)%360-180,RX=.72,
  ln=k=>npPick('lou',k)[0],
  spin=()=>{lt=E.now();set('spin');},
  pull=()=>{if(m!=='spin'||E.ph()!=='shop')return;const[a,b]=Z[V.p],r=nrm(ang);ok=r>=a&&r<=b;if(!RG.louPull(RUN,V,ok))return;rgSave();snd('pop');setTimeout(()=>snd(ok?'flush':'nope'),RMO?0:200);E.word(ok?'good'+V.g:'miss');set('res');},
  /* what comes after the last pull, or after Done */
  fin=()=>{V.p=3;rgSave();E.hush();if(V.g){snd('flush');set('gulp');}else{E.word('none');set('spout');}},
  /* ---- the charm ---- */
  leave=()=>f.say([ln('bye')],'talk','idle',f.bye),
  offer=()=>{if(RG.louRoom(RUN)||V.t)return f.say([ln('pick')],'talk','idle',pick);const tk=RG.bagN(RUN)<RG.bagMx(RUN)&&RG.usOk(RUN,'lou');f.ask(ln(tk?'full':'packed'),'talk','idle',[['Swap one',pick,tk?0:1],...(tk?[['Take the ticket',tick,1]]:[])]);},
  tick=()=>{if(!RG.louTick(RUN,V))return offer();V.dn=1;rgSave();bagSync(1);snd('legend');f.loop('note',1,()=>f.say([ln('note')],'notetalk','noteidle',()=>f.loop('sale',1,leave)));},
  pick=()=>{p.hidden=true;LPK={V,p,f:'all',tab:G.alTab,y:{},back(){delete V.s;p.hidden=false;f.close();}};G.alQ={};louPkS();};
  p._take=()=>{const g=V.s&&RG.louTake(RUN,V,V.s[0].o.id);if(!g)return snd('nope');delete V.s;const id=g.o.id;V.dn=1;rgEv(RUN,'take',{id,k:'ch',tier:'lou'});if(V.t)rgEv(RUN,'use',{id:'lou'});rgSave();louPkE();if(RUN.at==='shop')rgShop(1);else rgHub();rgHead();bagSync();it=id;p.hidden=false;p._lay();
   f.loop('hand',1,()=>{snd(CH[id].r>1?'rare':'hi');f.say([ln('hand')],'handidle','handidle',()=>f.loop('drop',1,()=>{it='';f.loop('handend',1,leave);}));});};
  p.addEventListener('pointerdown',e=>{if(e.target.closest('[data-b]')&&E.ph()==='shop'){skp=1;pull();}}); /* on the touch itself, not as the finger lifts */
 return{hi:()=>'',seen:()=>V.p>=3,gone:()=>!ui.querySelector('.msg.lpk')&&(louPkE(),1),
  begin(){if(V.t){f.loop('rise',1,()=>f.loop('note5',1,()=>f.say([ln('back')],'notetalk','noteidle',()=>f.loop('sale',1,pick))));return 1;}if(V.p>=3){f.loop('rise',1,V.g?offer:leave);return 1;}return'rise';},
  shop(){pal={k:'close_pal',t:E.now()};spin();},zout:()=>V.p&&!V.g?'no3':'open',
  after(){if(!V.g){f.loop('nosale',1,leave);return 1;}f.loop('shutcoat',1,offer);return 1;},end:()=>['bye','sale'],
  keys:h=>{if(h!=='shop'||m!=='spin')return 0;pull();return 1;},
  /* the charm in her tongue, and on its way down to you */
  ok:(id,t)=>it&&/^spit/.test(id)?it+t:'',over(P,id,k,t){if(!it||id!=='spit'&&id!=='spitb')return;const m=pxC(icn(it)),[a,b]=LOUA.W.spit,d=k==='drop'?[0,-3,-5,-4,2,12,26,44][Math.min(7,t)]:0;if(m)P(m,a+(k==='drop'&&E.U()==='s'?Math.round(t*t*.6):0),b+d);},
  fast:()=>E.ph()==='shop',
  key:T=>[m,m==='wait'||m==='over'?'':RMO&&m!=='spin'?Math.floor(q()/4):Math.round(E.now()/16),E.say()?1:'',RMO?0:T].join(),
  html(el,u,W){const say=E.say(),z=u==='s'?6.7:6.9,P=W.pal,[a,b]=W.btn,g=V.g,end=m!=='spin'&&m!=='res'&&m!=='wait'||V.p>=3;let h=el('q',P[0]-12,P[1]-12,P[2],P[3],6,'','data-h="1" aria-label="The redback"');
   h+=el('i',...W.box,z,say?tyPut('Lou')+`<p class="say">${scpSay(say,999)}</p>`:end?tyPut(g===1?'1 good pull':g+' good pulls')+`<p>${g?`You can choose ${RG.louS(g)}.`:'You get nothing and lose nothing.'}</p>`:tyPut(`Pull ${Math.min(3,V.p+1)} of 3`)+`<p>Pull when the red bead is on the gold.</p>${g?`<p><i class="yo">So far: ${RG.louS(g)}.</i></p>`:''}`);
   if(!end){h+=el('q',...a,8.4,'Pull',`data-b="1" class="svb gr${m==='spin'?'':' off'}"`);h+=el('q',...b,6.8,g?'Done':'Leave','data-d="1" class="svb"');}return h;},
  draw(x,P,pt,T){const u=E.U(),W=E.W(),B=W.bowl,R=W.rim,cx=B[0]+12,cy=B[1]+12,n=E.now(),dt=Math.min(3,lt?(n-lt)/1000*12:0),t=m==='wait'?0:q(),N=m==='res'?V.p-1:V.p;lt=n;let r=RX,face='',eye='',zk='',lift=0,hole='',sp='',pl=0,show=1,rate=1+N*.5,still=RMO;
   if(m==='spin'){ang+=LOUV[V.p]*dt;if(u==='u'&&T%50<2)eye='blink';}
   else if(m==='res'){if(t>=34){if(V.p<3)spin();else fin();return this.draw(x,P,pt,T);}const k=Math.floor(t);snk=V.g-(ok?1-Math.min(6,k)/6:0);zk=k<16?ok?'h':'m':'';face=k<3?'':scpAt(S[ok?'close_good':'close_bad'],k-3,1);pl=k<7?[1,2,2,2,2,1,1][k]:0;if(!ok&&k<8)eye='wide';rate=k<16?2.4:1;}
   else if(m==='gulp'){const k=Math.floor(t);rate=3;face='grin';if(k<14){r=RX*(1-k/14);ang+=24*dt;}else if(k<31){const j=k-14;r=0;hole=scpAt(S.gulp,j,1);snk=V.g+j/2;show=j<5;if(j<9)face='talk';}else{show=0;rate=1;if(t>=39){set('over');E.done(1);}}}
   else if(m==='spout'){const k=Math.floor(t);if(k<8){r=RX*(1-k/8);ang+=24*dt;face='oh';rate=3;}else if(k<19){r=0;face='frown';eye='wide';sp=scpAt(S.spout,k-8,1);lift=[14,14,32,34,32,30,26,18,12,8,4][k-8]+6;}else{r=.5;ang=90;face='frown';rate=.5;if(t>=46){set('over');E.done();}}}
   else if(m==='over'){face=V.g?'grin':'frown';show=!V.g;if(show){r=.5;ang=90;}}
   if(!still)ph+=dt*rate;const a=ang*Math.PI/180,c=Math.cos(a),s=Math.sin(a),zn=m==='wait'||m==='spin'||m==='res',pin=()=>P('pin',R[0]+12+c*R[2]-4,R[1]+12+s*R[3]-4);
   if(!face&&E.say()&&!RMO)face=scpAt(S.close_talk,Math.min(E.tk(E.lt()),99));if(face)pt(face);if(eye)pt('eye_'+eye);
   if(pal.k!=='close_pal'&&E.tk(pal.t)>=npLen(LOUA,pal.k))pal={k:'close_pal',t:n};if(!RMO)pt(scpAt(S[pal.k],E.tk(pal.t)));
   pt(scpAt(S.swirl,Math.floor(ph)));if(zn)pt('zone'+Math.min(2,N)+zk);if(hole)P(hole,cx-32,cy+4-13);if(sp)P(sp,cx-20,cy+4-46);
   if(show){if(zn&&s<-.86)pin();const sink=Math.round(snk*6),h=24-sink,X=Math.round(cx+c*B[2]*r),Y=Math.round(cy+3+s*B[3]*r-lift);if(h>0){const i=louIt(h);if(i)P(i,X-12,Y-17+sink);else E.re();if(!lift)P(scpAt(S.foam,RMO?0:T),X-15,Y);}}
   pt('hands');if(show&&zn&&s>=-.86)pin();if(pl)pt('pull'+pl);for(let i=0;i<V.g;i++)P('roll',W.rolls[i][0]+11,W.rolls[i][1]+12);},
  tap(b){if(skp){skp=0;if(b&&b.dataset.b)return;}if(!b)return;if(b.dataset.h){pal={k:'close_poke',t:E.now()};if(m==='spin')E.word('spider');return;}if(b.dataset.b)return pull();if(b.dataset.d){snd('ui');if(m!=='spin'&&m!=='res')return;if(V.g)fin();else{V.p=0;E.done();}}}};}};
/* her ticket, used from the bag: n = which one */
function louBack(n){const g=RUN&&RUN.lou&&RUN.lou[n];if(g)npOpen({w:'lou',t:n+1,g,p:3,m:1});}
/* ==== the Almanac as a picker: every charm the good pulls open, what can not be had greyed out and why. Upright a list as the Almanac's, sideways and on a PC its wall. LPK = {V her visit, p its box (hidden for now), f the rarity shown, back()} ==== */
let LPK=null;ALS.lou=ALS.ch;
const LPR=[[0,'Common','crate_wood'],[1,'Uncommon','crate_gold'],[2,'Rare','crate_rare'],[5,'Cursed','crate_curse']];
function louPkE(){if(!LPK)return;G.alTab=LPK.tab;LPK=null;G.alQ={};}
function louPkS(){if(!LPK)return;const{V}=LPK,z=RG.fz(RUN),ids=new Set(RG.louL(V.g)),F=LPR.filter(q=>LOUR[V.g].includes(q[0]));G.alTab='lou';
 const A=alRows('ch').filter(e=>ids.has(e.ic)).map(e=>({...e,open:1,r:CH[e.ic].r,no:RG.louNo(RUN,e.ic,z),sw:!!RG.blocked(RUN,{k:'ch',id:e.ic})})),L=alSort('lou',A.filter(e=>LPK.f==='all'||e.r===+LPK.f)),tt=`Choose ${RG.louS(V.g)}`,tb=F.length>1?[['all','All','lucky'],...F.map(([r,n,i])=>[''+r,n,i])]:[],
 m=mfS({s:'lou'+LPK.f,c:'alm',h:'Almanac',i:'crate_gold',x:'rlpx',a:'rlpt',k:LPK.f,t:tb,l:`${alBar('lou')}<div class="almc"><div class="alin"><b>${L.length}</b><small>to choose from</small><span class="awn"></span></div></div>`,
  b:`<p class="tg aln">${tt}. ${V.t?'Lou is waiting.':'It costs nothing.'}</p><ul class="it">${L.map(e=>`<li class="ai${e.no?' lpno':''}" data-k="${e.key}">${tile(e.ic,e.cls)}<div class="awx"><div class="aih"><b class="n${e.cls}">${e.n}</b><small class="aitg">${e.tag}</small></div><span class="awd">${e.d}</span>${e.no?`<small class="st">${e.no}</small>`:`<button class="go sm lpb" data-a="rlpk" data-k="${e.ic}">${e.sw?'Choose and swap':'Choose'}</button>`}</div></li>`).join('')}</ul><p class="none aw0" hidden>Nothing matches.</p>`});
 const M=()=>ui.querySelector('.msg');if(wuOn()){const el=document.createElement('div'),th=e=>{el.innerHTML=tile(e.ic,e.cls);return wuTh(el.firstChild,e.no?' lpno':'');},bk='data-a="rlpx" aria-label="Back"';
  wuWall({sc:'lou'+LPK.f,tb:[['Almanac','data-a="rlpt" data-t="all"',1]],bk,nt:tt,side:(tb.length?tb:[['all','Common','lucky']]).map(([k,n,i])=>[n,ic(i,1),`data-a="rlpt" data-t="${k}"`,k===LPK.f]),dd:[...m.querySelectorAll('.mfl .ddm')].map(d=>d.outerHTML),sr:m.querySelector('#awQ'),cnt:[L.length,'to choose from'],
   secs:[['',L.map(e=>({k:e.key,s:(e.n+' '+e.tag+' '+e.d).replace(/<[^>]*>/g,'').toLowerCase(),al:e.n,h:th(e),pl:()=>({tl:th({...e,no:''}),n:`<b class="n${e.cls}">${e.n}</b>`,nt:e.n,col:WTX[e.r],ch:[[e.tag,...WCB[e.r]],...(e.no?[[e.no,'#5a2030','#ffc0c0']]:[])],d:e.d,bt:e.no?[]:[[e.sw?'Swap':'Choose',`data-a="rlpk" data-k="${e.ic}"`]]})}))]],ph:66});}
 M().classList.add('lpk');alBind();wuKeep(louPkS);}
function louPkA(a,b){if(!LPK)return;if(a==='rlpt'){LPK.f=b.dataset.t;snd('ui');const f=ui.querySelector('.mfb');louPkS();if(f&&!wuOn())ui.querySelector('.mfb').scrollTop=0;return;}if(a==='rlpx'){const k=LPK.back;snd('ui');louPkE();return k();}
 if(a==='rlpk'){const{V,p}=LPK,id=b.dataset.k;if(RG.louNo(RUN,id))return snd('nope');V.s=[{k:'ch',o:{id}}];if(RG.blocked(RUN,{k:'ch',id}))return npCard(0,b);p._take(0);}}
