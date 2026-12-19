/* Overripe boss scene: The Grandmaster. NOT wired into the game yet: see grandmaster-notes.md for the engine, core.js and rogue.js parts.
   Load after fx.js, art/bosses/nb-kit.js and art/bosses/grandmaster.js. It adds the arena (ARENA.B_rival), the scene (FXS.B_rival) and FXBD.rival (4.2 s defeat).
   Who he is: a two-hundred-year-old porcelain chess automaton in a green brocade coat and a powdered wig, sat behind an inlaid walnut chess cabinet
   in a candlelit exhibition salon. He does not fight you. He plays against you, in your own jar.
   His rule (a race): every 3rd fruit you drop, he drops one of his own: a Black fruit, lacquered ebony with a gold crown, the size of the fruit you
   just dropped, aimed at his own Black fruit of that size if he has one, else onto your best pair to block it. Two Black fruit merging score for HIM
   (his bar under yours). Your fruit can take his: a fruit of yours merging with a Black fruit of its size is a capture, the new fruit is yours and
   the merge scores x2. If his bar fills before yours, he wins the jar. Phase 2 (CHECK.): every 2nd drop, and when two Black fruit merge, every fruit
   of yours touching the new one at its size turns Black (it flips, like Othello).
   The secret: when he is beaten his gears jam, his head drops and the cabinet door swings open: a mouse in a powdered wig was running a wheel inside.
   Live state (engine fxLv): B_rival:{p,ph,done,on,hx,hy,hr,mv,nl,his,hisT,cap}
     mv   his move in progress: {x,y,l,t} (t seconds since he started to reach; he lets go at MV_T) or null
     nl   the size of the Black fruit he holds ready (his next move); his, hisT his score and his target
   Events: fx.ev('gmove',{x,l}) he starts a move; fx.ev('gdrop',{x,y,l}) he lets go; fx.ev('gscore',{x,y,l,pts}) two Black fruit merged;
     fx.ev('gcap',{x,y,l}) you took a Black fruit; fx.ev('gflip',{p:[[x,y,r],...]}) fruit turned Black; fx.ev('big',{x,y,l}).
   Art: every pose is a whole drawn cell map from GM (grandmaster.js), cached, drawn with one blit at a grid-snapped spot. The scissor arm is drawn on
   the boss grid each frame from his elbow to his hand. The salon is one cached picture per size; the candle flames are three drawn frames. */
(function(){
if(typeof FXS==='undefined'||typeof GM==='undefined'||typeof NBK==='undefined')return;
ARENA.B_rival={sky:['#1a0a12','#3a1420'],gr:'#2a1410',wx:'dust',wn:.15,wc:['#ffe0a0','#c89a5a'],dk:.15,jar:['#ffd080',.05],vg:.45};
if(typeof FXBD!=='undefined')FXBD.rival=4.2;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},hs=NBK.hs,K=NBK,C=GM.C,MV_T=.75;
const SAY={move:['MY MOVE.','EN PRISE.','HMM. HERE.','I THINK... THERE.'],score:['MATE IN 3.','AS PLANNED.','EXCELLENT.','BOOK MOVE.'],cap:['A BLUNDER?!','...HM.','I SAW THAT.','TOUCHÉ.'],flip:['YOURS? MINE.','CHECK.','THE TIDE TURNS.']};
/* where the parts of him sit, in cells from the anchor (the middle of the jar, on the rim) */
const ELB=[18.5,-28.5],REST=[40,-24];
FXS.B_rival={
 lay(g){const Q=fxBP(g),x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q);return{Q,x0,rim,k:g.W+'x'+g.H+':'+Q};},
 /* ---- the salon: an oxblood damask wall, walnut wainscot, a velvet valance with gold fringe, two tall gilt mirrors, the candelabra stands ---- */
 salon(g){const F=FXS.B_rival,Y=F.lay(g);if(F.S0&&F.S0.k===Y.k)return F.S0;const Q=Y.Q,cw=Math.ceil(g.W/Q)+2,RIM=Math.round(Y.rim/Q),G=K.grid(cw,RIM+2,0,0),cx=Math.round(Y.x0/Q);
  const WALL=['#1e060c','#2e0a14','#42101c','#5a1a24'],DM=['#4a1420','#6a2230'];
  /* the wall: a damask of gold-edged diamonds with a fleur in each */
  K.part(G,G=>{K.rect(G,0,0,cw,RIM,(i,j)=>{const x=i-cx,y=j,a=((x+y)%12+12)%12,b=((x-y)%12+12)%12,edge=a===0||b===0;if(edge)return (i+j)%2?DM[1]:DM[0];
    const u=((x+y)%12+12)%12-6,v=((x-y)%12+12)%12-6,fl=Math.abs(u)+Math.abs(v)<3&&(u===0||v===0||Math.abs(u)+Math.abs(v)<2);if(fl)return DM[0];
    return K.shade(WALL,.62-Math.abs(x)/180-(y<20?(20-y)*.02:0),i,j,.5);});},{ol:null});
  /* the wainscot: walnut panels from the rim up, a dado rail with gold beading */
  K.part(G,G=>{const top=RIM-26;K.rect(G,0,top,cw,RIM-top,(i,j)=>{const x=i-cx;if(j===0||j===1)return j?C.br[2]:C.wn[4];const px=((x%14)+14)%14,py=j-3;
    if((px===1||px===12)&&py>0&&py<20||(py===1||py===20)&&px>0&&px<13)return C.wn[3];if((px===2||py===2)&&px>0&&px<13&&py>0&&py<20)return C.wn[0];return K.shade(C.wn,.48-j*.008+(hs(i,j)<.12?-.12:0),i,j,.3);});},{ol:null});
  /* the candelabra stands: tall brass columns on clawed feet, three arms each (flames drawn live) */
  for(const sd of[-1,1]){const sx=cx+sd*39;K.part(G,G=>{K.rect(G,sx-1,RIM-32,2,30,(i,j)=>K.shade(C.br,.7-i*.35+(j%6===0?.15:0),i,j,0));K.ell(G,sx,RIM-2,4,1.6,(i,j,u,v)=>K.shade(C.br,.6-v*.4,i,j,0));
    for(const k of[-1,0,1]){if(k){K.line(G,sx,RIM-32,sx+k*4,RIM-35,C.br[3]);K.line(G,sx+k*4,RIM-35,sx+k*4,RIM-38,C.br[2]);}K.rect(G,sx+k*4-1,RIM-(k?41:43),2,3,(i,j)=>i?'#d8d0c0':'#fffaf0');K.rect(G,sx+k*4-2,RIM-(k?38:40),4,1,C.br[3]);}},{ol:'#1a0a04'});}
  /* the velvet valance along the top: deep folds, scalloped hem, gold fringe and two tassels */
  K.part(G,G=>{const V=['#2a040e','#4a0a1a','#6e1426','#94203a'];for(let i=0;i<cw;i++){const fold=Math.sin(i*.52),hem=20+Math.round(2.2*Math.abs(Math.sin(i*Math.PI/12)));for(let j=13;j<hem;j++)K.put(G,i,j,K.shade(V,.5+fold*.28-(j-13)*.02,i,j,.3));
    for(let j=hem;j<hem+2;j++)K.put(G,i,j,(i+j)%2?C.br[3]:C.br[1]);if(i%3===0)K.put(G,i,hem+2,C.br[2]);}
   for(const sd of[-1,1]){const tx=cx+sd*24;K.rect(G,tx,22,1,6,()=>C.br[2]);K.ell(G,tx+.5,29,1.6,2.4,(i,j,u,v)=>K.shade(C.br,.75-v*.3-u*.2,i,j,0));}},{ol:null});
  /* side curtains: heavy velvet drapes down both edges, tied back with gold cord */
  for(const sd of[-1,1])K.part(G,G=>{const V=['#2a040e','#4a0a1a','#6e1426','#94203a','#b03048'];for(let j=13;j<RIM;j++){const tie=RIM-38,w=j<tie?11-Math.round((j-13)/(tie-13)*4):7+Math.round(Math.min(5,(j-tie)*.25));for(let i=0;i<w;i++){const x=sd<0?i:cw-1-i,fold=Math.sin(i*1.1+j*.04);K.put(G,x,j,K.shade(V,.48+fold*.3-i*.01,x,j,.3));}
    if(j===tie||j===tie+1)for(let i=0;i<w+1;i++){const x=sd<0?i:cw-1-i;K.put(G,x,j,(i+j)%2?C.br[3]:C.br[2]);}}},{ol:'#14020a'});
  const b=K.bake(G);b.k=Y.k;return F.S0=b;},
 /* a candle flame: three drawn frames, a dithered warm halo round it */
 flame(c,x,y,f,Q,dim){const F=[[[0,-3],[0,-2],[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0]],[[1,-3],[0,-2],[1,-2],[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0]],[[0,-4],[0,-3],[0,-2],[-1,-1],[0,-1],[-1,0],[0,0],[1,0]]][((f%3)+3)%3];
  if(!dim){c.fillStyle='#ffcc6618';for(let j=-6;j<=3;j++)for(let i=-5;i<=5;i++){const d=i*i+j*j*1.3;if(d<30&&(i+j)%2===0)c.fillRect(x+i*Q,y+j*Q,Q,Q);}}
  for(const[a,b]of F){const core=b>-2&&Math.abs(a)<1;c.fillStyle=dim?'#6a3a1a':core?'#fff8d0':b<-1?'#ff8a20':'#ffc840';c.fillRect(x+a*Q,y+b*Q,Q,Q);}},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_rival,Y=F.lay(g),Q=Y.Q,dead=s.dnt!=null,p2=s.p2t!=null;
  if(!s.tx){s.tx=[];s.pt=[];s.blink=3;s.tap=0;s.say=0;s.lk=0;s.hx=Y.x0+REST[0]*Q;s.hy=Y.rim+REST[1]*Q;s.gf=0;s.kf=0;s.cs=0;s.ca=0;s.cb=4;s.op=0;s.mx=0;s.mt=0;s.mT=2;}
  const a=s.age;
  /* the intro: dark and still, the key winds (tk tk tk), the gears start, the head lifts, the eyes snap open, a bow, the clock is pressed */
  s.lit=sm((a-.2)/1.6);s.wind=a<2.2?1:0;
  if(a<2.2){s.kf=Math.floor(a*6)%4;s.bow=a<1.6?3:a<1.9?2:1;s.eyes=a<1.9?'closed':'open';}else if(a<3.2){s.bow=a<2.7?(a<2.45?0:2):a<3?3:0;s.eyes=a>2.45&&a<3?'closed':'open';}
  else if(!dead){s.bow=0;}
  if(a>.3&&!s.i0){s.i0=1;s.tx.push({s:'tk tk tk',t:0,c:'#ffe0a0',sz:15});}
  if(a>1.95&&!s.i1){s.i1=1;A.shakeJar(2,.15);s.tx=[{s:'*CLACK*',t:0,c:'#fff6c8',sz:17}];}
  if(a>3.2&&!s.i2){s.i2=1;s.tx=[{s:'YOUR MOVE.',t:0,c:'#ffe4a0',sz:22}];s.cs=1;s.tap=.5;}
  /* the gears and the key keep turning while he is wound */
  if(!dead||s.dnt<1.1){s.gt=(s.gt||0)+dt*(p2?9:5);s.gf=Math.floor(s.gt)%4;if(!s.wind){s.kt=(s.kt||0)+dt*1.5;s.kf=Math.floor(s.kt)%4;}}
  /* he never sits still: the cabinet glides along the rim on its castors. Before his move he rolls toward where he will play; between moves he
     rolls to a new spot every few seconds, leaning forward over the board, a hand raised, as if he is thinking it over */
  if(!dead&&a>4&&!s.wn){if(l&&l.mv)s.mt=cl(Math.round((l.mv.x-Y.x0)/Q*.35),-20,20);else{s.mT-=dt;if(s.mT<=0){s.mT=(p2?3:5)+Math.random()*3;let n;do{n=Math.round((Math.random()*2-1)*16);}while(Math.abs(n-s.mt)<6);s.mt=n;}}}
  if(s.wn!=null)s.mt=0;
  {const v=s.mt-s.mx,sp=(p2?15:9)*dt;s.roll=Math.abs(v)>.4&&!dead;s.mx+=cl(v,-sp,sp);}
  if(a>3.2&&!dead&&s.wn==null)s.bow=s.roll||(l&&l.mv)?1:0;
  /* he wins: his bar is full before yours. CHECKMATE: his eyes burn, he sweeps his arm across your jar, then a deep bow */
  if(l&&l.won&&s.wn==null&&!dead){s.wn=0;s.tx=[{s:'CHECKMATE.',t:0,c:'#ff4a3a',sz:30,lf:2.2}];A.shakeJar(6,.5);s.hot=1;}
  if(s.wn!=null){s.wn+=dt;const w=s.wn;s.bow=w<2.2?0:w<2.5?2:3;s.jaw=w<1.6?1:0;if(w>2.6&&!s.w1){s.w1=1;s.tx.push({s:'GOOD GAME.',t:0,c:'#ffe4a0',sz:22,lf:2});}
   if(w>.3&&w<1.7&&Math.random()<dt*20)s.pt.push({x:s.hx,y:s.hy+4*Q,vx:(Math.random()-.5)*60,vy:-40-Math.random()*60,t:0,c:Math.random()<.5?'#fff6c8':'#ffb040',sp:1});}
  /* his eyes follow the fruit you hold, a blink now and then */
  if(l&&l.hx!=null&&!dead)s.lk=ez(s.lk,cl((l.hx-Y.x0)/(g.W*.35),-1,1),5,dt);s.blink-=dt;if(s.blink<-.12)s.blink=2.5+Math.random()*3;
  /* idle: he drums the cabinet with his left fingers now and then */
  if(a>4&&!dead&&!s.tap&&Math.random()<dt*.18)s.tap=1.1;if(s.tap)s.tap=Math.max(0,s.tap-dt);
  /* the clock hands tick on the side that is running */
  s.ct=(s.ct||0)+dt*2;if(Math.floor(s.ct)!==s.ctl){s.ctl=Math.floor(s.ct);if(s.cs)s.cb=(s.cb+1)%8;else s.ca=(s.ca+1)%8;}
  /* his move: the hand runs out on the scissor arm to the spot, opens, and comes home */
  let tx=Y.x0+(REST[0]+s.mx)*Q,ty=Y.rim+REST[1]*Q+Math.round(Math.sin(a*1.7)*.6)*Q,op=0;
  if(s.wn!=null){const u=sm((s.wn-.3)/1.3);if(s.wn>.3&&s.wn<1.8){tx=g.L+20*Q+(g.R-g.L-40*Q)*u;ty=Y.rim+30*Q;op=1;}}
  if(l&&l.mv&&!dead){const m=l.mv,u=sm(m.t/MV_T);const hy=m.y-Q*5-m.r*.5;tx=tx+(m.x-tx)*u;ty=ty+(hy-ty)*u;op=m.t>MV_T?1:0;}
  if(dead){op=1;ty=Y.rim+(REST[1]+14)*Q;tx=Y.x0+(REST[0]-4)*Q;}
  const fast=(l&&l.mv)||(s.wn!=null&&s.wn<1.8);s.hx=ez(s.hx,tx,fast?14:6,dt);s.hy=ez(s.hy,ty,fast?14:6,dt);s.op=op;
  /* phase 2: CHECK. his right eye goes red, sparks from the chest */
  if(p2&&!s.h2){s.h2=1;s.tx=[{s:'CHECK.',t:0,c:'#ff4a3a',sz:28}];s.say=2;A.shakeJar(4,.3);s.tap=.6;}
  s.hot=(p2||s.wn!=null)&&!dead;if(s.hot&&Math.random()<dt*3)s.pt.push({x:Y.x0+(8+s.mx+Math.random()*4)*Q,y:Y.rim-28*Q,vx:(Math.random()-.3)*80,vy:-60-Math.random()*60,t:0,c:Math.random()<.5?'#fff6c8':'#ffb040',sp:1});
  /* beaten: the gears jam and spit, the head drops, the jaw falls, the door creaks open on a mouse in a wig */
  if(dead){const d=s.dnt;if(!s.d0){s.d0=1;s.tx=[{s:'CHECK-',t:0,c:'#ffe4a0',sz:22}];A.shakeJar(5,.4);for(let k=0;k<14;k++)s.pt.push({x:Y.x0+(9+s.mx)*Q,y:Y.rim-28*Q,vx:(Math.random()-.5)*160,vy:-40-Math.random()*120,t:0,c:k%2?'#fff6c8':'#ffb040',sp:1});}
   if(d>.5&&!s.d1){s.d1=1;s.tx=[{s:'...MATE?',t:0,c:'#c8b8a8',sz:18}];}
   if(d>2.6&&!s.d2){s.d2=1;s.tx.push({s:'squeak.',t:0,c:'#ffb0c0',sz:14,y:Y.rim-17*Q});}}
  /* text and sparks */
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<(q.lf||1.6));for(const p of s.pt){p.t+=dt;p.vy+=300*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}s.pt=s.pt.filter(p=>p.t<.9);
  if(s.say>0)s.say-=dt;if(s.jaw>0)s.jaw-=dt;if(s.shock>0)s.shock-=dt;},
 ev(s,n,o,A,g){const F=FXS.B_rival,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;
  if(n==='gshed'){for(const[x,y,r]of o.p)for(let k=0;k<5;k++){const a=Math.random()*6.3;s.pt.push({x:x+Math.cos(a)*r*.8,y:y+Math.sin(a)*r*.8,vx:Math.cos(a)*40,vy:-30-Math.random()*40,t:Math.random()*.3,c:k%2?'#dcae3e':'#1a1020',sp:1});}return;}
  if(s.dnt!=null)return;const pick=a=>a[Math.floor(Math.random()*a.length)],say=(k,c)=>{if(s.say>0)return;s.say=2.2;s.tx=[{s:pick(SAY[k]),t:0,c:c||'#ffe4a0',sz:18}];};
  if(n==='gmove'){say('move');}
  else if(n==='gdrop'){s.cs=s.cs?0:1;s.tap=.5;}
  else if(n==='gscore'){s.jaw=1.2;s.say=0;say('score');for(let k=0;k<6;k++)s.pt.push({x:Y.x0+(9+s.mx)*Q,y:Y.rim-28*Q,vx:(Math.random()-.5)*120,vy:-60-Math.random()*80,t:0,c:'#fff6c8',sp:1});}
  else if(n==='gcap'){s.shock=1;s.say=0;say('cap','#ffb0a0');A.shakeJar(2,.15);}
  else if(n==='gflip'){s.say=0;say('flip','#ff6a5a');s.jaw=.8;}
  else if(n==='drop'){s.tap=s.tap||0;}},
 /* the room and him: everything behind the jar */
 bg(c,g,s,t){const F=FXS.B_rival,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;const S=F.salon(g),dead=s.dnt!=null,d=s.dnt||0,ff=Math.floor(t*8);
  K.draw(c,S,0,0,Q);
  /* the room darkens to the candles before he wakes */
  if(s.lit<1){c.globalAlpha=(1-s.lit)*.7;c.fillStyle='#0a0408';c.fillRect(0,0,g.W,Y.rim);c.globalAlpha=1;}
  const cx=Math.round(Y.x0/Q);for(const sd of[-1,1])for(const k of[-1,0,1]){const lit=s.age>.4+(sd+1)*.25+(k+1)*.12;F.flame(c,(cx+sd*39+k*4)*Q-Q*.0,Y.rim-(k?42:44)*Q,ff+k+sd,Q,!lit);}
  /* the automaton: body behind the cabinet; head, eyes, jaw and arm from his state */
  const sl=dead?(d<.5?1:2):0,jaw=dead?(d>.5?2:1):(s.jaw>0?1:s.shock>0?1:0);
  const eyes=dead?(d>.3?'dead':'check'):s.wn!=null&&s.wn<2.2?'check':s.blink<0?'closed':s.shock>0?'check':(s.eyes||'open');
  const lh=dead?'limp':(s.age<3.2&&s.age>2.4)||s.roll||(s.wn!=null&&s.wn>.2&&s.wn<2)?'gest':s.tap>0?(Math.floor(s.tap*8)%2?'tap':'tap2'):'rest';
  const b=GM.body({eyes,look:dead?0:Math.round(s.lk*2)/2,jaw,bow:dead?0:(s.bow||0),gear:s.gf,key:s.kf,lh,hot:s.hot?1:0,slump:sl,wig:dead&&d>.7?1:0,sp:s.hot&&Math.floor(t*10)%3===0?1:0});
  const mx=fq(s.mx*Q,Q);K.draw(c,b,Y.x0+mx,Y.rim,Q);
  /* beaten: his wig pops off with the jolt and sails away over the candles, down behind the jar */
  if(dead&&d>.7&&d<1.7){const u=cl((d-.7)/.9,0,1),wx=Y.x0+mx+(-44*u)*Q,wy=Y.rim+(-48.5+(48.5+14)*u*u-16*Math.sin(u*Math.PI))*Q;K.draw(c,GM.wig(),fq(wx,Q),fq(wy,Q),Q);}
  /* the cabinet in front of him, the door swinging open once he is beaten */
  const door=dead?(d<1.4?0:d<1.6?1:d<1.8?2:3):0,mouse=d<2.5?Math.floor(t*10)%4:d<3.2?4:5;
  K.draw(c,GM.cab({door,mouse}),Y.x0+mx,Y.rim,Q);
  /* the scissor arm from his elbow, the hand, the fruit he holds ready */
  const ex=Y.x0+mx+ELB[0]*Q,ey=Y.rim+ELB[1]*Q,hx=fq(s.hx,Q),hy=fq(s.hy,Q),l=s.l;
  if(l&&!dead&&!s.op&&l.nl!=null&&s.age>3){const r=FRUIT[l.nl][1]*g.W;F.black(c,hx,hy+5*Q+r*.5,r,l.nl,Q);}
  GM.tongs(c,ex,ey,hx,hy-4*Q,Q);K.draw(c,GM.hand({pose:s.op?'open':'grip'}),hx,hy,Q);},
 /* a Black fruit: the fruit, lacquered ebony over its own shape, a gold rim catch-light, a little gold crown in the middle (cached per size) */
 black(c,x,y,r,l,Q){const F=FXS.B_rival;F.BK=F.BK||new Map();const k=l+':'+Math.round(r)+':'+Q;let b=F.BK.get(k);
  if(!b){const n=Math.ceil(r*2+Q*4),cv=document.createElement('canvas');cv.width=cv.height=n;const x2=cv.getContext('2d'),m=n/2;drawFruit(x2,m,m,r,l);
   x2.globalCompositeOperation='source-atop';x2.globalAlpha=.8;x2.fillStyle='#120c1a';x2.fillRect(0,0,n,n);x2.globalAlpha=1;
   /* pixel catch-light up and left on the rim, gold */const P=Math.max(2,Math.round(Q*.75));for(let a=-2.5;a<=-1.2;a+=.18){const px=Math.round((m+Math.cos(a)*r*.78)/P)*P,py=Math.round((m+Math.sin(a)*r*.78)/P)*P;x2.fillStyle='#e8c060';x2.fillRect(px,py,P,P);}
   x2.fillStyle='#fff6c8';x2.fillRect(Math.round((m-r*.42)/P)*P,Math.round((m-r*.5)/P)*P,P,P);
   /* the crown: three gold points on a band, a dark line under it so it reads on any fruit */x2.globalCompositeOperation='source-over';const u=P*Math.max(1,Math.round(r/22)),ox=Math.round(m/P)*P-Math.round(u/2),oy=Math.round(m/P)*P;
   const cel=(i,j,col)=>{x2.fillStyle=col;x2.fillRect(ox+i*u,oy+j*u,u,u);};for(let i=-2;i<=2;i++){cel(i,1,'#0a0610');cel(i,0,i<0?'#f6dc78':'#dcae3e');}for(const i of[-2,0,2])cel(i,-1,i<0?'#f6dc78':'#dcae3e');cel(0,-2,'#fff6c8');
   F.BK.set(k,b={cv,m});}
  c.drawImage(b.cv,Math.round(x-b.m),Math.round(y-b.m));},
 back(c,g,s,t){},
 /* over the fruit: the flip wipes and the sparks */
 front(c,g,s,t){const F=FXS.B_rival,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;
  for(const p of s.pt){c.fillStyle=p.c;c.fillRect(fq(p.x,Q),fq(p.y,Q),Q,Q);}},
 top(c,g,s,t){const F=FXS.B_rival,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;const n=s.tx.length;let k=0;
  for(const q of s.tx){const u=q.t,y=(q.y||Y.rim-67*Q)-(n-1-k)*24-Math.min(8,u*30),al=u<(q.lf||1.6)-.4?1:Math.max(0,1-(u-(q.lf||1.6)+.4)*2.5),sz=q.sz*(u<.08?.7+u*3.7:1);c.globalAlpha=al;
   T(c,q.s,Y.x0+2,y+2,sz,'#1a0608','center',FD);T(c,q.s,Y.x0,y,sz,q.c,'center',FD);k++;}c.globalAlpha=1;}
};
})();
