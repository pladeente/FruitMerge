/* Overripe boss scene: The Lodestone. NOT wired into the game yet: see lodestone-notes.md for the engine and rogue.js parts.
   Load after fx.js and art/bosses/lodestone.js. It adds the arena (ARENA.B_lode), the scene (FXS.B_lode) and FXBD is not needed (the defeat is 2.6 s).
   Who he is: a bratty little show-off. He drops out of the sky onto your jar, gloats, blows raspberries after every trick, throws a stomping
   tantrum when you make a big merge in the middle of one, and squeals as he is flung off by his own flipped magnet.
   The scrapyard behind him has a character of its own: Old Rusty, a junk car with headlight eyes, watches him, winces at every flip and slam,
   smirks at his tantrums and sighs with relief when he is gone. The crane magnet glows with his move, a NO MAGNETS sign swings, and loose
   junk on the ground slides across with a clank.
   The rule (v2, 18 Dec): his own magnet game, three moves in turn. STICKY: he zaps some fruit with a + charge, never two of the same kind,
   and they drag together into a clump and cannot merge while charged. FLIP: he spins his magnet and the charge turns - and jumps to
   the kind of fruit there is most of in the jar, so those fruit shove every fruit near them away and the likely merges are split up. SLAM: he leaps and slams his magnet down on the rim and every
   fruit in the jar is pinned to the floor for a few seconds: nothing moves and nothing merges.
   Live state (engine fxLv): B_lode:{p,ph,done,on,warn,pol,ch,pin,pf,hx,hy,hr}
     warn  0 | 'mag' | 'rep' | 'pin'   the move he is winding up (the 0.6 s telegraph)
     pol   0 | 1 | -1   the charge on the charged fruit: 1 attract (red +), -1 repel (blue -)
     ch    [[x,y,r],...] the charged fruit, in jar coordinates     pin 0|1 the jar is pinned     pf [[x,y,r],...] the pinned fruit
     hx,hy,hr the held fruit (his eyes follow it)
   Events: fx.ev('lwarn',{mv}) telegraph; fx.ev('lmag',{}) he charges the fruit in ch; fx.ev('lrep',{dur}) the flip; fx.ev('lrend',{}) the
     charge wears off; fx.ev('lpin',{dur}) the slam; fx.ev('lpend',{}) the pin lets go; fx.ev('lbig',{x,y}) a merge of size 6 or more
     lands while a move is on or just after (he throws a tantrum).
   Smooth like the Leech: his place, his hop and his fling are floats eased every frame and snapped to the boss grid only when drawn. He is blitted
   through a cached image and moved with a grid-snapped translate, so moving him costs one drawImage. Only his pose changes on a beat (8 fps). */
(function(){
if(typeof FXS==='undefined'||typeof LDS==='undefined')return;
/* dusk over a scrapyard: rust-orange sky, a low sun through smog, sparks in the air */
ARENA.B_lode={sky:['#2a1830','#c8643a'],gr:'#1a1216',sk:['#3a2430','#24161e'],sun:['#ffb86a',.22,.62,9],cl:{n:3,v:-8,c:['#5a3040','#3a2030'],y:[.06,.32],s:1.2},wx:'dust',wn:.6,wc:['#ffd8a8','#c89a6a'],dk:.12,jar:['#a8532a',.06],vg:.5};
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),C=LDS.C;
const SAY={mag:['STICKY!','CLUMP!','HUDDLE UP!'],rep:['FLIP!','BOING!','SCATTER!'],pin:['STAY DOWN!','FROZEN!','NO MOVING!'],wmag:['ZAPPY ZAP...','HEHE...'],wrep:['WATCH THIS...','FLIPPY...'],wpin:['UP I GO...','HUP!'],grin:['NYEH!','HEHE','NYEH NYEH'],psst:['PFFT!','PTHBBT'],pull:['HNNGH!','SLIDE!','WHEE!'],mad:['GRR!','NO FAIR!','HMPH!']};
FXS.B_lode={
 M:{},Q:[],H:{},busy:0,
 /* a pose's cell map by key (and its mirror). A pose takes about half a millisecond to build, so a new one is built at once,
    but never more than one a frame: a second new pose in the same frame waits for idle time and the last one stands in */
 pose(o,dir){const F=FXS.B_lode,k=JSON.stringify(o);let m=F.M[k];if(!m){if(!F.last||F.built!==F.frame){F.built=F.frame;m=F.M[k]=LDS.imp(o);}else{if(!F.Q.includes(k)){F.Q.push(k);F.idle();}return F.last;}}
  if(dir<0){const kf=k+'|f';m=F.M[kf]||(F.M[kf]=LDS.flip(m));}return F.last=m;},
 idle(){const F=FXS.B_lode;if(F.busy||!F.Q.length)return;F.busy=1;const run=()=>{const k=F.Q.shift();if(k&&!F.M[k])F.M[k]=LDS.imp(JSON.parse(k));F.busy=0;if(F.Q.length)F.idle();};
  if(typeof requestIdleCallback==='function')requestIdleCallback(run,{timeout:300});else setTimeout(run,0);},
 holder(k){const H=FXS.B_lode.H;return H[k]||(H[k]={keep:1});},
 /* draw a map at a grid-snapped spot: the image is cached at 0,0 and moved by translate, so a moving sprite costs one blit */
 blit(c,g,k,m,x,y){const P=fxBP(g);c.save();c.translate(fq(x,P),fq(y,P));fxBlobI(c,0,0,P,m,FXS.B_lode.holder(k));c.restore();},
 say(s,txt,big,col){s.tx.push({s:txt,t:0,big:big||1,col:col||'#fff6e0',dx:(Math.random()-.5)*20});},
 puff(s,x,y,n,o){for(let i=0;i<n;i++){const a=(o.a0||0)+Math.random()*(o.a1||6.28),v=(o.v||60)*(.4+Math.random()*.8);s.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),t:0,T:(o.T||.6)*(.6+Math.random()*.6),c:o.c[i%o.c.length],z:o.z||1,gv:o.gv||0});}},
 tick(s,g,dt,A){bossT(s,dt);FXS.B_lode.frame=(FXS.B_lode.frame||0)+1;const l=s.l,P=fxBP(g),K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,sw=g.sw||((x,y)=>[x,y]),F=FXS.B_lode;
  if(s.age<=dt*1.01||s.x==null){Object.assign(s,{x:(g.L+g.R)/2,h:0,vh:0,act:null,at:0,nx:2.4,dir:1,face:1,lk:0,tx:[],pt:[],bang:0,warnT:null,magT:null,zapT:null,repT:null,pinT:null,pol:0,rings:[],psT:null,madT:null,lean:0,land:0,blk:0,bk:2.5,
   car:{lk:0,blk:0,bk:3,sq:0,hz:0,smug:0,rel:0},crane:{a:0,v:0},sign:{a:0,v:0},junk:null,jd:0});s.tgx=s.x;}
  const t=s.age,rim=fxRim(g),spd=p2?1.5:1,cx=(g.L+g.R)/2;s.y=rim;
  /* ---- the intro: he falls out of the sky, lands on the rim with a clang, wobbles and strikes a pose ---- */
  if(!dead&&t<2.6){if(t<.9){const u=t/.9;s.h=(1-u*u)*g.H*.62;s.x=cx;if(s.wh==null){s.wh=1;F.say(s,'WHEEE!',1.1);}}
   else{s.h=0;if(!s.landed){s.landed=1;s.land=.25;if(!RMO)A.shakeJar(6*K,.7);F.puff(s,s.x,rim,22,{c:['#c8a27a','#8a6a4a','#e8d0b0'],v:150,a0:Math.PI,a1:Math.PI,T:.7,gv:200,z:1.5});F.puff(s,s.x+12*P,rim-2*P,6,{c:['#bff4ff','#ffffff'],v:120,T:.35});F.say(s,'CLANG!',1.4,'#ffd43b');s.car.sq=.6;}
    if(t>1.9&&!s.tada){s.tada=1;F.say(s,'TA-DA!',1.2,'#ff6b8a');F.puff(s,s.x,rim-36*P,10,{c:['#ffd43b','#ffffff'],v:90,T:.6});}}}
  /* ---- the rule's beats, as the engine sends them ---- */
  if(s.warnT!=null){s.warnT+=dt;if(s.warnT>.7)s.warnT=null;}
  if(s.magT!=null){s.magT+=dt;if(s.magT>.9)s.magT=null;}
  if(s.zapT!=null){s.zapT+=dt;if(s.zapT>.45)s.zapT=null;}
  if(s.repT!=null){s.repT+=dt;const k=Math.floor(Math.max(0,s.repT-.5)/.45);if(s.repT>.5&&k!==s.rk){s.rk=k;s.rings.push(0);if(!RMO)A.shakeJar(1.6*K,.15);}}
  for(let i=0;i<s.rings.length;i++)s.rings[i]+=dt;s.rings=s.rings.filter(u=>u<.7);
  if(s.pinT!=null){s.pinT+=dt;const u=s.pinT;s.h=u<.35?Math.sin(u/.35*Math.PI/2)*26*P:u<.45?(1-(u-.35)/.1)*26*P:0;
   if(u>=.45&&!s.slm){s.slm=1;s.land=.25;if(!RMO)A.shakeJar(8*K,.6);F.puff(s,s.x,rim,26,{c:['#c8a27a','#8a6a4a','#e8d0b0'],v:170,a0:Math.PI,a1:Math.PI,T:.7,gv:200,z:1.5});F.puff(s,s.x,rim-2*P,10,{c:['#ffffff','#ff6b6b'],v:140,T:.35});F.say(s,SAY.pin[Math.floor(Math.random()*3)],1.4,'#ffd43b');s.car.sq=.8;s.drop=0;}
   if(s.slm&&s.drop!=null)s.drop+=dt;}
  if(s.psT!=null){s.psT+=dt;if(s.psT>1.3)s.psT=null;}
  if(s.madT!=null){s.madT+=dt;const k=Math.floor(s.madT*6);if(k!==s.mk&&k%2===1&&s.madT<1.3){s.mk=k;if(!RMO)A.shakeJar(2*K,.18);F.puff(s,s.x+(k%4<2?-1:1)*5*P,rim-2*P,4,{c:['#c8a27a','#8a6a4a'],v:60,a0:Math.PI,a1:Math.PI,T:.4,gv:120});}
   if(Math.floor(s.madT*5)!==s.stm){s.stm=Math.floor(s.madT*5);F.puff(s,s.x+(s.stm%2?-6:6)*P,rim-40*P,2,{c:['#e6e6f0','#ffffff'],v:20,up:40,T:.8,z:2});}if(s.madT>1.4)s.madT=null;}
  /* ---- idle: he zips about the rim showing off (faster in phase 2) and never sits still ---- */
  const busy=s.warnT!=null||s.magT!=null||s.repT!=null||s.pinT!=null||s.madT!=null||t<2.6||dead||(p2&&s.p2t<1.3);
  if(!busy){s.at+=dt*spd;if(s.act&&s.at>s.act.d)s.act=null;
   if(!s.act&&s.at>s.nx){const r=Math.random(),pick=r<.34?'zip':r<.52?'ollie':r<.7?'raspberry':r<.86?'point':'snicker',w=g.R-g.L;
    s.act={k:pick,d:{zip:.55,ollie:.6,raspberry:1.1,point:1,snicker:1}[pick]/spd*(pick==='zip'?1:spd)};s.at=0;s.nx=(.9+Math.random()*1.6)/spd;
    if(pick==='zip'){let nx2=g.L+w*(.22+Math.random()*.56);if(Math.abs(nx2-s.tgx)<w*.18)nx2=s.tgx>cx?g.L+w*.28:g.R-w*.28;s.tgx=nx2;}
    if(pick==='raspberry')F.say(s,SAY.psst[Math.floor(Math.random()*2)],1);if(pick==='point')F.say(s,SAY.grin[Math.floor(Math.random()*3)],1);if(pick==='snicker')F.say(s,'hehehe',.9);}}
  /* where he wants to be: over the middle of the jar before a slam, otherwise his own spot */
  const side=d=>d>0?g.R-26*P:g.L+26*P;
  if(s.warnT!=null&&s.wmv==='pin')s.tgx=cx; /* he lines up over the middle of the jar for the slam */
  const kx=s.warnT!=null?14:s.act&&s.act.k==='zip'?9*spd:4;const ox=s.x;if(!(t<.9)&&!dead)s.x=ez(s.x,s.tgx,kx,dt);const vx=(s.x-ox)/Math.max(dt,1e-3);s.lean=ez(s.lean,cl(vx/(160*K),-1,1)*2.4,10,dt);
  if(Math.abs(vx)>40*K&&!dead){s.face=Math.sign(vx);if(Math.random()<dt*30)F.puff(s,s.x-Math.sign(vx)*10*P,rim-2*P,1,{c:['#c8a27a','#8a6a4a'],v:30,a0:Math.PI,a1:Math.PI,T:.35,gv:60});}
  else if(!dead){const hx=l.hx!=null?sw(l.hx,0)[0]:cx;if(Math.abs(hx-s.x)>30*K)s.face=Math.sign(hx-s.x);}
  /* the ollie: a little hop, board tipping up then down */
  if(s.act&&s.act.k==='ollie'){const u=s.at/s.act.d;s.h=Math.sin(Math.PI*u)*14*P;s.bang=u<.5?18:-10*(1-u)*2;if(u>.92&&!s.ol){s.ol=1;F.puff(s,s.x,rim,6,{c:['#c8a27a','#8a6a4a'],v:70,a0:Math.PI,a1:Math.PI,T:.35,gv:120});}}else if(t>=.9&&!dead){s.h=ez(s.h,0,18,dt);s.bang=0;s.ol=0;}
  /* his eyes follow your held fruit */
  {const hx=l.hx!=null?sw(l.hx,0)[0]:cx,hy=l.hy!=null?l.hy:rim;s.lk=ez(s.lk,cl((hx-s.x)/(g.W*.3),-1,1),6,dt);s.lky=cl((hy-(rim-26*P))/(g.H*.2),-1,1);}
  if(s.bk>0)s.bk-=dt;else{s.blk=.12;s.bk=1.8+Math.random()*2.4;}if(s.blk>0)s.blk-=dt;if(s.land>0)s.land-=dt;
  /* ---- phase 2: he heats up, the magnet glows white-hot, he gets smug ---- */
  if(p2&&!dead){if(s.p2t<dt*1.5){F.say(s,'!!',1.3,'#ff6b6b');}if(s.p2t>.6&&!s.p2s){s.p2s=1;if(!RMO)A.shakeJar(4*K,.5);F.puff(s,s.x,rim-20*P,24,{c:['#ffd43b','#ff7b2a','#fff6d8'],v:170,T:.7});F.say(s,'HEH HEH',1.2,'#ffd43b');}}
  /* ---- beaten: his magnet flips under him and flings him off, tumbling; it clatters down on the rim ---- */
  if(dead){const d=s.dnt;if(d<.5){s.h=Math.sin(d*40)*P*.5;if(!s.d0){s.d0=1;F.say(s,'UH OH',1,'#ffffff');}}
   else{if(!s.fl){s.fl=1;s.fx0=s.x;s.fdir=s.x>cx?1:-1;if(!RMO)A.shakeJar(5*K,.5);F.puff(s,s.x,rim-4*P,26,{c:['#bff4ff','#4cc9f0','#ffffff'],v:200,T:.6});F.say(s,'WAAAAH!',1.4,'#ffffff');}
    const u=d-.5;s.x=s.fx0+s.fdir*u*150*K;s.h=u*420*K-u*u*180*K;s.rot=u*720*s.fdir;}
   s.mag=d<.5?null:{x:s.fx0,y:rim,h:Math.max(0,(d<.9?(.9-d)*80*K:0)),bounce:d};}
  /* ---- the scrapyard reacts ---- */
  const car=s.car,pulling=s.repT!=null||(s.pinT!=null&&s.slm),wd=0;
  car.lk=ez(car.lk,cl((s.x-(g.W-30*P))/(g.W*.4),-1,1),3,dt);if(car.bk>0)car.bk-=dt;else{car.blk=.14;car.bk=2.2+Math.random()*3;}if(car.blk>0)car.blk-=dt;
  car.sq=Math.max(car.sq-dt,pulling?.1:0);car.smug=s.madT!=null?1:Math.max(0,car.smug-dt*2);car.rel=dead&&s.dnt>1.2?Math.min(1,car.rel+dt):car.rel;car.hz+=dt;
  for(const q of[s.crane,s.sign]){const tgt=wd*.55+(q===s.crane?Math.sin(t*.8)*.08:Math.sin(t*1.3)*.05);q.v+=((tgt-q.a)*30-q.v*3)*dt;q.a+=q.v*dt;}
  if(!s.junk){s.junk=[];const n=7;for(let i=0;i<n;i++)s.junk.push({x:.08+.84*i/(n-1)+(Math.random()-.5)*.05,v:0,k:i%4,clk:0});}
  for(const j of s.junk){if(s.pol>0)j.v+=(.5-j.x)*1.1*dt;else if(s.pol<0&&s.repT>.5)j.v+=Math.sign(j.x-.5||1)*1.2*dt;if(s.pinT!=null&&s.slm)j.v=0;j.v*=Math.pow(.2,dt);j.x+=j.v*dt;const lo=.04+j.k*.012,hi=.96-j.k*.012;if(j.x<lo||j.x>hi){if(Math.abs(j.v)>.08&&j.clk<=0){j.clk=2;s.tx.push({s:'CLANK',t:0,big:.7,col:'#e8d0b0',x:g.W*cl(j.x,.1,.9),y:rim-6*P});}j.x=cl(j.x,lo,hi);j.v*=-.3;}if(j.clk>0)j.clk-=dt;}
  /* text and puffs */
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<1.1);
  for(const q of s.pt){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.gv*dt;q.vx*=Math.pow(.3,dt);}s.pt=s.pt.filter(q=>q.t<q.T);},
 ev(s,n,o,A,g){if(!s.l||!s.l.p||s.dnt!=null)return;const F=FXS.B_lode;
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  if(n==='lwarn'){s.wmv=o.mv;s.warnT=0;s.act=null;F.say(s,pick(SAY['w'+o.mv]),1,o.mv==='rep'?'#8fa8ff':o.mv==='mag'?'#ff6b6b':'#ffd43b');}
  if(n==='lmag'){s.magT=0;s.zapT=0;s.warnT=null;s.pol=1;F.say(s,pick(SAY.mag),1.2,'#ff6b6b');if(!RMO)A.shakeJar(2*(g.K||1),.2);}
  if(n==='lrep'){s.repT=0;s.rk=-1;s.warnT=null;s.pol=-1;s.zapT=0;s.car.sq=.7;F.say(s,pick(SAY.rep),1.3,'#8fa8ff');}
  if(n==='lrend'){s.pol=0;if(s.repT!=null){s.repT=null;if(s.madT==null){s.psT=0;F.say(s,'PFFT!',1.1);}}}
  if(n==='lpin'){s.pinT=0;s.slm=0;s.drop=null;s.warnT=null;}
  if(n==='lpend'){if(s.pinT!=null){s.pinT=null;s.slm=0;F.say(s,'FINE...',1,'#e8d0b0');F.puff(s,s.x,fxRim(g),8,{c:['#c9c9d6','#ffffff'],v:80,a0:Math.PI,a1:Math.PI,T:.4,gv:100});if(s.madT==null)s.psT=0;}}
  if(n==='lbig'){s.madT=0;s.psT=null;s.mk=-1;F.say(s,SAY.mad[Math.floor(Math.random()*3)],1.3,'#ff6b6b');}},
 /* his pose right now: the options for LDS.imp, and which way he faces */
 now(s){const p2=s.p2t!=null,dead=s.dnt!=null,t=s.age,b8=Math.floor(t*8),lk=[Math.round(s.lk*2)/2*s.face,Math.round((s.lky||0)*2)/2],hot=p2?1:0,P2=p2?1:0,f=b8%2,ln=Math.round(s.lean*s.face);
  const O=(o)=>Object.assign({hot,p2:P2,f,glow:s.pol?.4:0,pol:s.pol||0},o); /* while fruit are charged his magnet crackles that colour */
  if(dead){const d=s.dnt;if(d<.5)return{o:O({emo:'shock',arms:f?'flail1':'flail0',legs:'air',board:'flip',look:[0,-1]}),dir:s.face};return{o:{emo:'dizzy',arms:f?'flail1':'flail0',legs:'air',board:null,flat:1,rot:Math.round(((s.rot||0)%360+360)%360/45)*45,f:0},dir:s.fdir};}
  if(t<.9)return{o:O({emo:'excited',arms:f?'shock':'tada',legs:'tuck',hair:[0,-1],hl:1.35}),dir:1};
  if(t<1.15)return{o:O({emo:'shock',arms:'shock',legs:'crouch',look:[0,-1]}),dir:1};
  if(t<1.9){const w=Math.floor((t-1.15)*9)%2;return{o:O({emo:'grin',arms:w?'wind1':'wind0',lean:w?1.5:-1.5,look:[w?1:-1,0]}),dir:1};}
  if(t<2.6)return{o:O({emo:'smug',arms:'tada'}),dir:1};
  if(p2&&s.p2t<1.3){if(s.p2t<.6)return{o:{emo:'shock',arms:'shock',hot:Math.round(s.p2t/.6*4)/4,p2:0,f},dir:s.face};return{o:O({emo:'smug',arms:'tada',hl:1.2}),dir:s.face};}
  if(s.pinT!=null){const u=s.pinT;
   if(u<.35)return{o:O({emo:'angry',arms:'up2',board:'up',glow:1,legs:'tuck',hair:[0,1],hl:.9}),dir:s.face}; /* the leap, magnet overhead */
   if(u<.45)return{o:O({emo:'angry',arms:'up2',board:'up',glow:1,legs:'air',hair:[0,-1],hl:1.3}),dir:s.face}; /* coming down hard */
   if(u<.85)return{o:O({emo:'strain',arms:f?'fists1':'fists0',board:'flip',glow:1,legs:'crouch'}),dir:s.face}; /* the slam: poles jammed into the rim */
   if(s.madT!=null)return{o:O({emo:'angry',arms:f?'fists1':'fists0',board:'flip',glow:1,legs:f?'stomp':'crouch'}),dir:s.face};
   return{o:O({emo:Math.floor(t*2)%4===3?'snicker':'smug',arms:'hips',board:'flip',glow:.5,legs:f&&Math.floor(t*2)%3===0?'stomp':'crouch',look:lk}),dir:s.face};} /* he stands on it, pressing the jar down */
  if(s.repT!=null){const u=s.repT;
   if(u<.5){const k=Math.min(3,Math.floor(u/.125));return{o:O({emo:k<2?'excited':'grin',arms:k%2?'up2':'up',board:'up',bspin:k*60,glow:1,pol:k<2?1:-1,hair:[0,-1],hl:1.2}),dir:s.face};} /* the flip: he spins the magnet over his head and it turns blue */
   if(s.madT!=null)return{o:O({emo:'angry',arms:f?'up':'up2',board:'up',glow:1,pol:-1,legs:f?'stomp':'ride',hair:[.3,-1],hl:1.3}),dir:s.face};
   return{o:O({emo:Math.floor(t*4)%3===0?'strain':'excited',arms:f?'up':'up2',board:'up',glow:1,pol:-1,hair:[.3,-1],hl:1.3}),dir:s.face};}
  if(s.magT!=null){const u=s.magT;return{o:O({emo:u<.45?'snicker':'grin',arms:u<.45?'up':'point',board:u<.45?'up':'ride',glow:1,pol:1,look:lk}),dir:s.face};} /* the zap */
  if(s.madT!=null)return{o:O({emo:'angry',arms:f?'fists1':'fists0',legs:f?'stomp':'ride'}),dir:s.face};
  if(s.warnT!=null){const pl=s.wmv==='pin'?0:1;return{o:O({emo:'excited',arms:'up',board:'up',glow:.5,pol:pl,hair:[0,-1],hl:1.1}),dir:s.face};}
  if(s.psT!=null)return{o:O({emo:'raspberry',arms:'hips',lean:2,look:lk}),dir:s.face};
  const a=s.act&&s.act.k;
  if(a==='ollie')return{o:O({emo:'excited',arms:'tada',legs:'air',bang:s.bang>0?16:0}),dir:s.face};
  if(a==='raspberry')return{o:O({emo:'raspberry',arms:'hips',lean:2,look:lk}),dir:s.face};
  if(a==='point')return{o:O({emo:f?'snicker':'grin',arms:'point',look:lk}),dir:s.face};
  if(a==='snicker')return{o:O({emo:'snicker',arms:'cover'}),dir:s.face};
  if(a==='zip'&&Math.abs(ln)>=1)return{o:O({emo:'grin',arms:'shrug',lean:2,hair:[-1,-.6]}),dir:s.face};
  return{o:O({emo:p2?'smug':'grin',arms:'hips',look:lk,blink:s.blk>0?1:0}),dir:s.face};},
 /* ---- the scrapyard: a cached backdrop, then the pieces with a life of their own ---- */
 yard(g){const key='ldY|'+g.W+'|'+g.H+'|'+fxBP(g);if(FXSC[key])return FXSC[key];const P=fxBP(g),rim=fxRim(g),cv=document.createElement('canvas');cv.width=Math.ceil(g.W);cv.height=Math.ceil(rim+P*2);const x=cv.getContext('2d');
  let sd=7;const r=()=>(sd=(sd*1664525+1013904223)>>>0)/4294967296,box=(px,py,w,h,c)=>{x.fillStyle=c;x.fillRect(fq(px,P),fq(py,P),Math.max(P,fq(w,P)),Math.max(P,fq(h,P)));};
  /* two rows of junk heaps: lumpy mounds with tyres, fridges, pipes and car doors poking out of them */
  const heap=(hx,base,hw,hh,col,lt,dk)=>{for(let y=0;y<hh;y+=P){const u=y/hh,w=hw*Math.pow(1-u,.7)*(.9+r()*.2);box(hx-w,base-y-P,w*2,P,col);}
   for(let k=0;k<5;k++){const a=r(),u=.15+r()*.6,w=hw*Math.pow(1-u,.7),ix=hx+(a<.5?-1:1)*w*(.3+r()*.6),iy=base-u*hh,kind=Math.floor(r()*4);x.fillStyle=dk;
    if(kind===0){x.beginPath();x.arc(fq(ix,P),fq(iy,P),3*P,0,7);x.fill();x.fillStyle=col;x.beginPath();x.arc(fq(ix,P),fq(iy,P),1.3*P,0,7);x.fill();}
    else if(kind===1){box(ix-3*P,iy-6*P,6*P,7*P,lt);box(ix-2*P,iy-5*P,4*P,P,dk);box(ix+P,iy-3*P,P,2*P,dk);}
    else if(kind===2){for(let q=0;q<9;q++)box(ix+q*P*(a<.5?-1:1),iy-q*P*.6,P,P*2,lt);}
    else{box(ix-4*P,iy-3*P,8*P,4*P,dk);box(ix-3*P,iy-2*P,3*P,2*P,lt);}}};
  for(let k=0;k<5;k++)heap(g.W*(k/4)+(r()-.5)*30,rim-14*P,(18+r()*14)*P,(34+r()*22)*P,'#3a2232','#5a3a4a','#2a1626');
  heap(g.W-10*P,rim-14*P,30*P,34*P,'#3a2232','#5a3a4a','#2a1626'); /* the heap Old Rusty sits on */
  for(let k=0;k<6;k++)heap(g.W*(k/5)+(r()-.5)*30,rim+P*2,(14+r()*10)*P,(16+r()*12)*P,'#2a1826','#4a2e3c','#1a0e18');
  /* warm smog hanging low over the yard, so he stands out against it */
  {const gr=x.createLinearGradient(0,rim-70*P,0,rim);gr.addColorStop(0,'rgba(255,150,90,0)');gr.addColorStop(.6,'rgba(255,150,90,.22)');gr.addColorStop(1,'rgba(255,170,110,.3)');x.fillStyle=gr;x.fillRect(0,rim-70*P,g.W,70*P);}
  /* the crane tower and its jib on the left */
  const cxp=g.W*.1;box(cxp-3*P,rim-96*P,6*P,96*P,'#4a2a2a');for(let k=0;k<24;k++){box(cxp-3*P+(k%2?4*P:0),rim-96*P+k*4*P,2*P,P,'#7a4030');}box(cxp-4*P,rim-100*P,g.W*.2,4*P,'#4a2a2a');for(let k=0;k<12;k++)box(cxp+k*3*P,rim-99*P,P,2*P,'#7a4030');
  /* a chain-link fence along the yard, just behind the jar */
  x.fillStyle='#8a7a8a40';for(let px=0;px<g.W;px+=P*3)for(let py=rim-22*P;py<rim;py+=P*3){x.fillRect(fq(px+(py/P%6?P:0),P),fq(py,P),P,P);}for(let px=0;px<g.W;px+=P*22)box(px,rim-24*P,P,24*P,'#5a4a5a');box(0,rim-24*P,g.W,P,'#6a5a6a');
  /* tyres and drums in the near heap */
  for(let k=0;k<6;k++){const tx=g.W*(.06+k*.17)+r()*P*6,ty=rim-6*P;x.fillStyle='#120c12';x.beginPath();x.arc(tx,ty,4*P,0,7);x.fill();x.fillStyle='#3a3038';x.beginPath();x.arc(tx,ty,1.6*P,0,7);x.fill();}
  return FXSC[key]=cv;},
 /* Old Rusty: the junk car on the right heap, drawn in cells so its face can change */
 car(c,g,s,t){const P=fxBP(g),q=s.car,dead=s.dnt!=null,x0=g.W-31*P,y0=fxRim(g)-62*P,m=new Map(),S=(i,j,col)=>m.set(i+','+j,col),R=(i0,j0,i1,j1,col)=>{for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)S(i,j,col);};
  /* body (faces left), roof, wheels sunk in junk */
  R(0,4,30,13,'#8a4a2a');R(6,0,22,4,'#7a3a22');R(8,1,13,3,'#3a4a5a');R(15,1,20,3,'#3a4a5a');R(0,12,30,13,'#5a2a18');for(const[i,j]of[[4,6],[11,9],[24,7],[27,11],[18,5]])R(i,j,i+1,j,'#c8703a');R(2,14,7,16,'#1a1016');R(23,14,28,16,'#1a1016');
  /* the face on its front: two headlights for eyes, the grille for a mouth */
  const hzOn=s.p2t!=null&&Math.floor(q.hz*3)%2===0;
  for(const ex of[1,6]){const sq=q.sq>0,shut=q.blk>0||q.rel>.6;
   if(shut){R(ex,6,ex+3,6,'#1a1016');R(ex,7,ex+3,7,'#fff6d8');if(q.rel>.6){S(ex,6,'#fff6d8');S(ex+3,6,'#fff6d8');}}
   else if(sq){R(ex,6,ex+3,8,'#fff6d8');R(ex,6,ex+3,6,'#5a2a18');R(ex+(ex<3?0:3),7,ex+(ex<3?0:3),8,'#5a2a18');S(ex+1+Math.round(q.lk),8,'#1a1016');}
   else{R(ex,5,ex+3,8,'#fff6d8');const pi=ex+1+Math.round(q.lk*1.2),pj=q.smug?7:6+(dead?1:0);R(pi,pj,pi+1,pj+1,'#1a1016');if(q.smug)R(ex,5,ex+3,5,'#5a2a18');}
   if(hzOn)S(ex+(ex<3?-1:4),5,'#ffb020');}
  /* grille: a grimace at his flip and slam, a smirk at his tantrum, a happy sigh when he is gone */
  const gm=q.sq>0?'grim':q.smug?'smirk':q.rel>.3?'smile':'flat';for(let i=1;i<=9;i++){let j=11;if(gm==='smile')j=11-(i>2&&i<8?1:0);if(gm==='smirk')j=11-(i>5?1:0);R(i,j,i,j,'#2a1a1a');if(gm==='grim'&&i%2)S(i,j-1,'#c9c9d6');}
  if(gm==='grim')for(let i=1;i<=9;i++)S(i,10,i%2?'#c9c9d6':'#2a1a1a');
  /* it rattles through his flip and slam */
  const rx=q.sq>0?Math.round(Math.sin(t*50)):0;s.carM=m;c.save();c.translate(fq(x0+rx*P*.5,P),fq(y0,P));fxBlobI(c,0,0,P,m,FXS.B_lode.holder('car'+gm+(q.blk>0?1:0)+(q.sq>0?1:0)+(q.smug?1:0)+(hzOn?1:0)+Math.round(q.lk*1.2)+(q.rel>.6?1:0)));c.restore();},
 bg(c,g,s,t){if(!s.l)return;const P=fxBP(g),rim=fxRim(g),F=FXS.B_lode;c.save();c.globalAlpha=s.p;c.drawImage(F.yard(g),0,0);
  /* phase 2: the sky behind the yard reddens */
  if(s.p2t!=null){c.fillStyle='rgba(255,60,30,'+(Math.min(1,s.p2t)*.16)+')';c.fillRect(0,0,g.W,rim);}
  /* the crane's magnet swings on its cable toward the pull */
  {const ax=g.W*.26,ay=rim-96*P,L=40*P,a=s.crane.a,mx=ax+Math.sin(a)*L,my=ay+Math.cos(a)*L;c.fillStyle='#2a1a1a';const n=Math.ceil(L/P);for(let k=0;k<n;k++)c.fillRect(fq(ax+(mx-ax)*k/n,P),fq(ay+(my-ay)*k/n,P),P,P);
   const on=s.warnT!=null||s.pol||s.pinT!=null;c.fillStyle='#1a1016';c.fillRect(fq(mx-7*P,P),fq(my-P,P),14*P,6*P);c.fillStyle=s.pol>0?'#e63946':s.pol<0?'#4c6ef5':s.pinT!=null?'#ffd43b':s.p2t!=null?'#c8401a':on?'#4cc9f0':'#5a5a6a';c.fillRect(fq(mx-6*P,P),fq(my,P),12*P,4*P);c.fillStyle='#ffffff40';c.fillRect(fq(mx-6*P,P),fq(my,P),12*P,P);}
  /* the NO MAGNETS sign, hanging off the fence by one hook */
  {const hx=g.W*.04,hy=rim-24*P,a=s.sign.a*.7;c.save();c.translate(fq(hx,P),fq(hy,P));c.rotate(Math.round(a*8)/8);c.fillStyle='#e8d8b0';c.fillRect(-1*P,0,26*P,9*P);c.strokeStyle='#5a2a18';c.lineWidth=P*.6;c.strokeRect(-1*P,0,26*P,9*P);
   c.fillStyle='#c8401a';T(c,'NO MAGNETS',12*P,4.6*P,Math.round(P*2.6),'#b02a36','center',FD);c.restore();c.fillStyle='#2a1a1a';c.fillRect(fq(hx,P),fq(hy-P,P),P,P);}
  F.car(c,g,s,t);
  /* loose junk on the ground: cans, a hubcap, a spanner, bolts. They slide toward his pull and clank into the ends */
  for(const j of s.junk||[]){const x=fq(g.W*j.x,P),y=rim-4*P;if(j.k===0){c.fillStyle='#c9c9d6';c.fillRect(x,y,3*P,4*P);c.fillStyle='#b02a36';c.fillRect(x,y+P,3*P,2*P);}
   else if(j.k===1){c.fillStyle='#8a8a9a';c.fillRect(x,y+P,5*P,3*P);c.fillStyle='#dcd6ea';c.fillRect(x+2*P,y+2*P,P,P);}
   else if(j.k===2){c.fillStyle='#6a6a7a';c.fillRect(x,y+3*P,6*P,P);c.fillRect(x+5*P,y+2*P,P,2*P);c.fillRect(x-P,y+2*P,P,2*P);}
   else{c.fillStyle='#9a94a8';c.fillRect(x,y+2*P,2*P,2*P);c.fillRect(x+4*P,y+3*P,P,P);}}
  c.restore();},
 /* over the fruit: the field lines of his pull, his puffs, and him */
 front(c,g,s,t){if(!s.l)return;const P=fxBP(g),F=FXS.B_lode,rim=fxRim(g),dead=s.dnt!=null;c.save();c.globalAlpha=s.p;
  /* ---- his magnet game, drawn over the fruit on the boss grid ---- */
  if(!dead){const l=s.l,ch=l.ch||[],pol=s.pol||l.pol||0,hot=s.p2t!=null,TAU=Math.PI*2,b10=Math.floor(t*10);
   const dot=(x,y,col,z)=>{c.fillStyle=col;c.fillRect(fq(x,P),fq(y,P),P*(z||1),P*(z||1));};
   const ring=(x,y,r,col,ph)=>{const n=Math.max(10,Math.round(r*TAU/(P*2.2)));for(let k=0;k<n;k++){if(((k+ph)%3+3)%3===2)continue;const a=k/n*TAU;dot(x+Math.cos(a)*r-P/2,y+Math.sin(a)*r-P/2,col);}};
   /* charged fruit: a dashed ring that turns on a beat, and a + or - badge */
   if(pol&&ch.length){const col=pol>0?'#ff5a5a':'#5b7cff',lt=pol>0?'#ffc2c2':'#d6e0ff';
    let mx=0,my=0;for(const q of ch){mx+=q[0];my+=q[1];}mx/=ch.length;my/=ch.length;
    for(const q of ch){const[x0,y0,r0]=q;c.globalAlpha=s.p;c.fillStyle=pol>0?'rgba(255,70,70,.16)':'rgba(120,150,255,.12)';c.beginPath();c.arc(x0,y0,r0,0,TAU);c.fill();
     ring(x0,y0,r0+P,'#1a1420',b10*(pol>0?1:-1));ring(x0,y0,r0+2*P,col,b10*(pol>0?1:-1));ring(x0,y0,r0+3*P,lt,b10*(pol>0?1:-1)+1);
     const bx=x0+r0*.62,by=y0-r0*.62;c.globalAlpha=s.p;c.fillStyle='#1a1420';c.fillRect(fq(bx-3*P,P),fq(by-3*P,P),6*P,6*P);c.fillStyle=col;c.fillRect(fq(bx-2*P,P),fq(by-2*P,P),4*P,4*P);
     c.fillStyle=lt;c.fillRect(fq(bx-P*1.5,P),fq(by-P*.5,P),3*P,P);if(pol>0)c.fillRect(fq(bx-P*.5,P),fq(by-P*1.5,P),P,3*P);}
    /* attract: dotted field lines from each charged fruit to the middle of the clump, the dots flowing inward */
    if(pol>0){c.globalAlpha=s.p*.95;for(const q of ch){const dx=mx-q[0],dy=my-q[1],d=Math.hypot(dx,dy);if(d<q[2])continue;const n=Math.floor(d/(5*P));
      for(let k=0;k<n;k++){const u=((k+((t*6)%1))/n),bow=Math.sin(u*Math.PI)*Math.min(18*P,d*.18);dot(q[0]+dx*u-dy/d*bow,q[1]+dy*u+dx/d*bow,k%2?col:lt);}}}
    /* repel: rings burst out of every charged fruit, and spikes push outward */
    if(pol<0&&s.repT!=null){for(const u of s.rings){const k=u/.7;c.globalAlpha=s.p*(1-k)*.9;for(const q of ch)ring(q[0],q[1],q[2]+(4+k*(hot?46:36))*P,k<.5?lt:col,0);}
     c.globalAlpha=s.p*.8;for(const q of ch){for(let k=0;k<8;k++){const a=k/8*TAU+(b10%2)*.39,r1=q[2]+6*P,r2=r1+(3+(b10+k)%3)*P;for(let rr=r1;rr<r2;rr+=P)dot(q[0]+Math.cos(a)*rr,q[1]+Math.sin(a)*rr,lt);}}}
    c.globalAlpha=s.p;}
   /* the zap: jagged bolts from his raised magnet to each fruit he charges */
   if(s.zapT!=null&&ch.length){const u=s.zapT/.45,ox=s.x,oy=fxRim(g)-s.h-44*P;c.globalAlpha=s.p*(u<.7?1:(1-u)/.3);
    for(const q of ch){const dx=q[0]-ox,dy=q[1]-oy,d=Math.hypot(dx,dy)||1,n=Math.max(4,Math.floor(d/(9*P)));let px=ox,py=oy;
     for(let k=1;k<=n;k++){const v=k/n,jit=k<n?(((k*7+b10*3+Math.round(q[0]))%5)-2)*2.2*P:0,nx=ox+dx*v-dy/d*jit,ny=oy+dy*v+dx/d*jit,m=Math.max(1,Math.ceil(Math.hypot(nx-px,ny-py)/P));
      for(let e=0;e<m;e++)dot(px+(nx-px)*e/m,py+(ny-py)*e/m,e%3?'#ffffff':pol<0?'#5b7cff':'#ff6b6b');px=nx;py=ny;}}
    c.globalAlpha=s.p;}
   /* pinned: the jar's floor turns to an iron plate, field lines run down into it, and every pinned fruit is clamped */
   if(s.pinT!=null&&s.slm){const pf=l.pf||[],u=Math.min(1,(s.drop||0)/.25),bot=g.bot,w=g.R-g.L;
    c.globalAlpha=s.p*u;c.fillStyle='#2a2730';c.fillRect(fq(g.L,P),fq(bot-3*P,P),fq(w,P),3*P);c.fillStyle='#6a6478';c.fillRect(fq(g.L,P),fq(bot-3*P,P),fq(w,P),P);
    for(let x0=g.L+6*P;x0<g.R-4*P;x0+=18*P){c.fillStyle='#b6afc6';c.fillRect(fq(x0,P),fq(bot-2*P,P),P,P);}
    c.globalAlpha=s.p*u*.7;for(let k=0;k<9;k++){const x0=g.L+w*(k+.5)/9;for(let y0=g.top+((t*90*(g.K||1)+k*23)%(14*P));y0<bot-4*P;y0+=14*P){dot(x0,y0,'#8a84a8');dot(x0,y0+3*P,'#8a84a8');}}
    c.globalAlpha=s.p*u;for(const q of pf){const[x0,y0,r0]=q;c.fillStyle='rgba(70,66,96,.3)';c.beginPath();c.arc(x0,y0,r0,0,TAU);c.fill();
     /* one little padlock on each pinned fruit */
     const bx=fq(x0+r0*.45,P),by=fq(y0+r0*.35,P),B=(i,j,w,h,col)=>{c.fillStyle=col;c.fillRect(bx+i*P,by+j*P,w*P,h*P);};
     B(-3,-2,6,6,'#1a1420');B(-2,-5,4,1,'#1a1420');B(-3,-4,1,2,'#1a1420');B(2,-4,1,2,'#1a1420');B(-2,-4,1,2,'#b6afc6');B(1,-4,1,2,'#b6afc6');B(-2,-1,4,4,'#b6afc6');B(-2,-1,4,1,'#ffffff');B(0,0,1,2,'#1a1420');}
    c.globalAlpha=s.p;}}
  for(const q of s.pt){c.globalAlpha=s.p*Math.max(0,1-q.t/q.T);c.fillStyle=q.c;const z=Math.max(1,Math.round(q.z*(1-q.t/q.T*.5)));c.fillRect(fq(q.x,P),fq(q.y,P),P*z,P*z);}c.globalAlpha=s.p;
  /* speed lines while he falls in or zips */
  if(s.age<.9&&!dead){for(let k=0;k<6;k++){const lx=s.x+(k-2.5)*6*P,ly=rim-s.h-50*P-((k*13+s.age*400)%60)*P;c.fillStyle='#ffffff60';c.fillRect(fq(lx,P),fq(ly,P),P,10*P);}}
  /* the magnet left lying on the rim after he is flung off, still crackling */
  if(s.mag){const m=F.pose({solo:2},1);F.blit(c,g,'mag',m,s.mag.x,s.mag.y-s.mag.h);if(Math.random()<.4){c.fillStyle='#bff4ff';c.fillRect(fq(s.mag.x+(Math.random()-.5)*28*P,P),fq(rim-(3+Math.random()*4)*P,P),P,P);}}
  /* him */
  if(!(dead&&s.dnt>2.6)){const pz=F.now(s),m=F.pose(pz.o,pz.dir);F.blit(c,g,'imp',m,s.x,s.y-s.h+(s.land>0?P:0));}
  c.restore();},
 /* his words float up over everything, HUD included */
 top(c,g,s,t){if(!s.l)return;const P=fxBP(g),rim=fxRim(g);for(const q of s.tx){const u=q.t/1.1,sz=Math.round((18+6*(q.big-1)*2)*(g.K||1)*(u<.12?.6+u/.12*.4:1)),x=q.x!=null?q.x:cl(s.x+q.dx,g.L+50,g.R-50),y=(q.y!=null?q.y:rim-s.h-46*P)-u*30;
   c.globalAlpha=s.p*Math.min(1,(1-u)*3);T(c,q.s,x+2,y+2,sz,'#1a1420','center',FD);T(c,q.s,x,y,sz,q.col,'center',FD);}c.globalAlpha=1;}
};
})();
/* His magnet game's numbers (shared by the engine and the viewer). ph: 1 or 2.
   every   drops between moves (he goes STICKY, FLIP, SLAM, STICKY ...)
   n       how many fruit he charges: on STICKY n different kinds (never two the same, never the two biggest fruit);
           on FLIP up to n fruit of the kind there is most of in the jar
   att     the pull of each charged fruit toward the middle of the clump, as a fraction of normal gravity
   rep     the shove a charged fruit gives every fruit within reach (fraction of gravity at contact, falling to 0 at reach)
   reach   how far the shove reaches past the charged fruit's edge, in fruit radii of the fruit being shoved
   repT    how long FLIP lasts (s); the charge then wears off
   pinT    how long SLAM pins the jar (s) */
function lodeMag(ph){return ph>1?{every:3,n:6,att:3.4,rep:3.2,reach:2.6,repT:3,pinT:5}:{every:4,n:4,att:2.6,rep:2.4,reach:2,repT:2.5,pinT:4};}
if(typeof window!=='undefined')window.lodeMag=lodeMag;
