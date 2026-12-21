/* Overripe boss scene: The Weaver. NOT wired into the game yet: see weaver-notes.md for the engine, core.js and rogue.js parts.
   Load after fx.js, art/bosses/nb-kit.js and art/bosses/weaver.js. It adds the arena (ARENA.B_web), the scene (FXS.B_web) and FXBD.web (3.4 s defeat).
   Who she is: a giant golden orb-weaver hanging head-down in a huge golden web across a dewy dawn garden. Patient, polite, hungry.
   Her rule: every 4th fruit you drop, she throws a strand of silk across the jar, wall to wall. Fruit land on it, roll along it and merge on it,
   and it sags under them until it snaps (a load of 12 sizes, or 6 drops after it was spun). Phase 2: she spins two strands at a time and they
   are sticky (fruit stop where they land).
   The garden has a life of its own: a rose bush and two sunflowers hold her web's anchor lines, dew twinkles on the silk, three tiny male
   spiders creep round the edge of her web (they run when she rears up in phase 2 and come back to dance when she falls).
   Live state (engine fxLv): B_web:{p,ph,done,on,hx,hy,hr,st}
     st  the strands now in the jar: [{id, p:[[x,y],...] (its points, wall to wall), sticky, broke (0 or the time since it snapped), age}]
     hx,hy,hr  the held fruit (her eyes follow it)
   Events: fx.ev('wcast',{y,id,n}) she throws a strand at height y (n strands this throw); fx.ev('wcatch',{x,y}) a dropped fruit lands on silk;
     fx.ev('wsnap',{x,y,id}) a strand snaps; fx.ev('wreel',{}) phase 2: she reels her strands up; fx.ev('big',{x,y,l}) a merge of size 6 or more.
   Art: every pose is a whole drawn cell map from WV (weaver.js), cached and drawn with one blit at a grid-snapped spot. Her legs ease between
   drawn poses at 4 degree steps (each step is its own drawn sprite). The web is drawn on the boss grid in 6 ripple frames and 5 torn stages. */
(function(){
if(typeof FXS==='undefined'||typeof WV==='undefined'||typeof NBK==='undefined')return;
/* a dewy dawn: lilac sky to peach at the horizon, petals in the air */
ARENA.B_web={sky:['#5a6aa8','#ffd8b0'],gr:'#3e6a34',wx:'petals',wn:.25,wc:['#ffc8d4','#ffe6ee'],dk:0,jar:['#f0c070',.04],vg:.25};
if(typeof FXBD!=='undefined')FXBD.web=3.4;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},
 bk=u=>{u=cl(u,0,1);const c1=1.4,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2);},hs=NBK.hs,K=NBK,C=WV.C;
const SAY={catch:['CAUGHT!','MINE.','HOLD STILL','LOVELY'],snap:['MY SILK!','HOW RUDE','TCH!'],big:['DELICIOUS','OH MY']};
/* the web's frame: an uneven polygon round the hub (cells from the hub), tied to the rose bush, the sunflower and the jar's rim */
const FR=[[-44,-5],[-38,-34],[-12,-46],[14,-47],[40,-36],[47,-3],[36,30],[8,40],[-10,40],[-33,31]];
FXS.B_web={
 lay(g){const Q=fxBP(g),x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),hub=rim-48*Q;return{Q,x0,rim,hub,k:g.W+'x'+g.H+':'+Q};},
 /* ---- the garden at dawn, built once per size on the boss grid ---- */
 garden(g){const F=FXS.B_web,Y=F.lay(g);if(F.G0&&F.G0.k===Y.k)return F.G0;const Q=Y.Q,cw=Math.ceil(g.W/Q)+2,RIM=Math.round(Y.rim/Q),G=K.grid(cw,RIM+2,0,0),cx=Math.round(Y.x0/Q);
  const SKY=['#4e5c9c','#6a72b4','#8e80c2','#b88cbe','#e09cb0','#f8b4a4','#ffcaa4','#ffe0b4'];
  K.part(G,G=>{K.rect(G,0,0,cw,RIM,(i,j)=>K.shade(SKY,Math.pow(j/RIM,.85),i,j,.6));},{ol:null});
  /* the sun coming up behind the hedge, right of the middle */
  K.part(G,G=>{K.disc(G,cx+24,RIM-13,9,(i,j,u,v)=>{const r=u*u+v*v;return r>.8?'#ffe4a0':r>.45?'#fff0c0':'#fffae6';});},{ol:null});
  /* pink dawn clouds, flat-bottomed */
  for(const[x,y,w]of[[12,18,14],[cw-30,12,18],[cx-6,28,10],[cw-12,34,9]])K.part(G,G=>{for(let k=0;k<4;k++)K.ell(G,x+(k-1.5)*w*.32,y-(k%2?1.5:0)-(k===1?1:0),w*.32,3+(k%2),(i,j,u,v)=>j>y+1?null:v<-.3?'#ffe0de':v<.3?'#f6b8c4':'#d89ab6');},{ol:null});
  /* far hedge and trees: a dark teal line with a bumpy top, lit at the edge */
  K.part(G,G=>{for(let i=0;i<cw;i++){const top=RIM-11-Math.round(3*Math.sin(i*.23)+2*Math.sin(i*.61+1)+(Math.abs(i-cx+30)<7?4-Math.abs(i-cx+30)*.5:0));for(let j=top;j<RIM;j++){const d=j-top;K.put(G,i,j,d===0?'#5e8a64':d<2&&(i+j)%2?'#4a7458':K.shade(['#1e3a3a','#2a4a44','#36584c'],.7-d/12,i,j,.4));}}},{ol:null});
  /* the lawn on the rim line, tufts and dew */
  K.part(G,G=>{K.rect(G,0,RIM-3,cw,5,(i,j)=>K.shade(['#2a5a2a','#3e7a34','#5a9a40','#7ab84a'],.75-j*.15+(hs(i,3)<.3?.15:0),i,j,.3));for(let i=0;i<cw;i+=3)if(hs(i,9)<.6){K.put(G,i,RIM-4,'#5a9a40');if(hs(i,11)<.3)K.put(G,i,RIM-5,'#7ab84a');}
   for(let i=2;i<cw;i+=7)K.put(G,i+Math.floor(hs(i,2)*4),RIM-3+Math.floor(hs(i,4)*3),'#e8faff');},{ol:null});
  /* the rose bush on the left: leaves in overlapping clumps, six pink roses */
  const leaf=['#16301e','#234a26','#326a2e','#4a8a38','#6aa848'];
  for(const[x,y,r]of[[4,RIM-8,9],[12,RIM-14,8],[3,RIM-22,8],[10,RIM-30,7],[2,RIM-38,6],[16,RIM-6,6],[8,RIM-44,4]])K.part(G,G=>{K.disc(G,x,y,r,(i,j,u,v,w)=>{const L=K.lit(u,v,w,.2)+(hs(i,j)<.18?-.25:0);return K.shade(leaf,L,i,j,.4);});},{ol:'#0e2014'});
  for(const[x,y]of[[6,RIM-10],[14,RIM-17],[4,RIM-26],[11,RIM-33],[3,RIM-41],[17,RIM-7]])K.part(G,G=>{K.disc(G,x,y,3.1,(i,j,u,v)=>{const r=Math.hypot(u,v),a=Math.atan2(v,u);if(r<.32)return (i+j)%2?'#7a1a3a':'#a02448';
    const pet=Math.cos(a*5+r*4)>.55&&r>.45;return pet?'#b02a52':K.shade(['#9a2246','#d03a62','#f06a8a','#ffa8c0','#ffd4e0'],.95-v*.4-r*.35-u*.15,i,j,0);});},{ol:'#4a0a20'});
  /* two sunflowers on the right: tall stems, leaves, big heads turned to the sun */
  for(const[x,top,hr]of[[cw-9,RIM-64,5.5],[cw-18,RIM-52,4.5]]){K.part(G,G=>{K.rect(G,x,top+hr,2,RIM-top-hr,(i,j)=>i?'#2e5a22':'#4a8a30');for(let q=0;q<3;q++){const ly=top+hr+8+q*11,sd=q%2?1:-1;K.ell(G,x+.5+sd*3.5,ly,3.5,1.6,(i,j,u,v)=>K.shade(leaf,.75-v*.4,i,j,0));}},{ol:'#10241a'});
   K.part(G,G=>{K.disc(G,x+.5,top,hr+3,(i,j,u,v)=>{const a=Math.atan2(v,u),r=Math.hypot(u,v);if(r<hr/(hr+3))return null;return Math.floor((a+3.2)/(Math.PI*2)*16)%2?K.shade(['#c87a10','#f0b020','#ffd84a','#fff09a'],.9-v*.4-r*.2,i,j,0):(r>.9?null:'#e09a18');});},{ol:'#6a3a08'});
   K.part(G,G=>{K.disc(G,x+.5,top,hr,(i,j,u,v)=>(i+j)%2&&u*u+v*v<.7?'#6a4018':K.shade(['#2a1408','#4a2a10','#6a4018'],.7-v*.4-u*.2,i,j,0));},{ol:'#1a0a04'});}
  const b=K.bake(G);b.k=Y.k;return F.G0=b;},
 /* ---- the web: spokes, a spiral of capture silk, frame and anchor lines. rip 0..5 a ripple frame or -1; tear 0..4 how torn ---- */
 web(g,rip,tear){const F=FXS.B_web,Y=F.lay(g),key=Y.k+':'+rip+':'+tear;F.W0=F.W0||new Map();return K.memo(F.W0,key,()=>{const Q=Y.Q,cw=Math.ceil(g.W/Q)+2,RIM=Math.round(Y.rim/Q),hx=Math.round(Y.x0/Q),hy=Math.round(Y.hub/Q),G=K.grid(cw,RIM+2,0,0);
  const S1='#f6dc84',S2='#fff4c8',S3='#c8a040',off=(x,y)=>{if(rip<0)return 0;const r=Math.hypot(x,y);return Math.round(1.3*Math.sin(r*.42-rip*Math.PI/3)*Math.exp(-r/55));};
  const cut=(x,y,k)=>tear>0&&hs(k,tear>2?7:3)<tear*.2+(x>0?.12:0)-(Math.abs(y)>30?.1:0),dang=[];
  /* the frame polygon and where a ray from the hub meets it */
  const hit=a=>{const dx=Math.cos(a),dy=Math.sin(a);let best=60;for(let k=0;k<FR.length;k++){const[p,q]=FR[k],[r,s]=FR[(k+1)%FR.length],ex=r-p,ey=s-q,den=dx*ey-dy*ex;if(Math.abs(den)<1e-6)continue;const t=(p*ey-q*ex)/den,u=(p*dy-q*dx)/den;if(t>0&&u>=0&&u<=1&&t<best)best=t;}return best;};
  K.part(G,G=>{const ln=(x1,y1,x2,y2,c,k)=>{if(cut((x1+x2)/2,(y1+y2)/2,k)){if(k%3===0)dang.push([x1,y1]);return;}K.line(G,hx+x1,hy+y1+off(x1,y1),hx+x2,hy+y2+off(x2,y2),c);};
   for(let k=0;k<FR.length;k++){const[a,b]=FR[k],[c2,d]=FR[(k+1)%FR.length];ln(a,b,c2,d,S3,900+k);}
   /* anchor lines: to the rose bush, the sunflower, and down to the jar's rim at both corners */
   ln(-44,-5,-hx+12,-5,S3,950);ln(47,-3,cw-hx-14,-8,S3,951);ln(-33,31,Math.round(g.L/Q)-hx,RIM-hy,S3,952);ln(36,30,Math.round(g.R/Q)-hx,RIM-hy,S3,953);
   /* spokes */const NS=21,A=[];for(let k=0;k<NS;k++){const a=k/NS*Math.PI*2+(hs(k,1)-.5)*.1;A.push([a,hit(a)]);ln(Math.round(Math.cos(a)*3),Math.round(Math.sin(a)*3),Math.round(Math.cos(a)*A[k][1]),Math.round(Math.sin(a)*A[k][1]),k%3?S1:S2,k);}
   /* the spiral: one ring every 2.6 cells, straight from spoke to spoke as real capture silk is */
   for(let n=0;n<13;n++){const r=8+n*3.4;for(let k=0;k<NS;k++){const[a,L]=A[k],[b,M]=A[(k+1)%NS],ra=r+(hs(k,n)-.5)*.6,rb=r+(hs(k+1,n)-.5)*.6;if(ra>L-1.5||rb>M-1.5)continue;
     ln(Math.round(Math.cos(a)*ra),Math.round(Math.sin(a)*ra),Math.round(Math.cos(b)*rb),Math.round(Math.sin(b)*rb),n%4===0?S2:S1,100+n*40+k);}}
   /* the hub: a little pad of close silk round her waist */for(let k=0;k<12;k++){const a=k/12*Math.PI*2;K.line(G,hx,hy,hx+Math.round(Math.cos(a)*4),hy+Math.round(Math.sin(a)*4),S2);}
   /* torn ends hang down */for(const[x,y]of dang){const n=3+Math.floor(hs(x,y)*4);K.line(G,hx+x,hy+y,hx+x+(x>0?1:-1),hy+y+n,S1);}},{ol:null});
  const b=K.bake(G);return b;},12);},
 /* the dew: fixed spots on the spiral, a few twinkle each moment */
 dew(g){const F=FXS.B_web,Y=F.lay(g);if(F.D0&&F.D0.k===Y.k)return F.D0.d;const d=[];for(let n=1;n<12;n++)for(let k=0;k<21;k++){if(hs(k*3,n)>.16)continue;const a=(k+.5)/21*Math.PI*2,r=8+n*3.4;d.push([Math.round(Math.cos(a)*r),Math.round(Math.sin(a)*r),hs(n,k)]);}
  F.D0={k:Y.k,d};return d;},
 say(s,txt,o={}){s.tx.push({s:txt,t:0,big:o.big||1,col:o.col||'#fff6e0',x:o.x,y:o.y,T:o.T||1.1});},
 bits(s,x,y,n,o){for(let i=0;i<n;i++){const a=(o.a0==null?0:o.a0)+Math.random()*(o.a1==null?6.28:o.a1),v=(o.v||60)*(.4+Math.random()*.8);s.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),t:0,T:(o.T||.7)*(.6+Math.random()*.6),c:o.c[i%o.c.length],gv:o.gv||0});}},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_web,Y=F.lay(g),Q=Y.Q,K2=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null;
  if(s.age<=dt*1.01||s.tx==null){Object.assign(s,{tx:[],pt:[],cs:[],legs:WV.pose('tuck'),dy:-110,rip:-1,ripT:0,ripA:0,ex:null,exT:0,palp:'rest',palpT:0,look:[0,1],br:0,tear:0,fall:0,fv:0,hot:0,fang:0,thr:0,
    ml:[{a:-2.2,r:34,v:.12},{a:.4,r:38,v:-.09},{a:2.5,r:30,v:.1}],seen:{},blk:0,wx:0,wy:0,gx:0,gy:0,gt:2.5,gph:0,mv:0});}
  const t=s.age,intro=!dead&&t<4.2;
  /* ---- the entrance: down her dragline from the top of the sky, legs tucked; then the legs open and she plucks the web ---- */
  if(intro){s.dy=t<1.3?-110*(1-sm(t/1.3)):t<1.75?-3*Math.sin((t-1.3)/.45*Math.PI)*(1-(t-1.3)/.45):0;if(t>2.05&&t<2.1&&!s.pl0){s.pl0=1;s.ripT=.9;s.ripA=1;F.bits(s,Y.x0,Y.hub,18,{c:['#cdeeff','#ffffff','#fff4c8'],v:130,T:.8,gv:200});}
   if(t>2.7&&!s.say0){s.say0=1;F.say(s,'INTO MY PARLOUR...',{big:1.3,col:'#fff0c0',T:1.6});s.palp='rub';s.palpT=1.4;}}
  /* ---- which drawn pose her legs ease toward ---- */
  let tp='rest';if(intro)tp=t<1.5?'tuck':t>1.95&&t<2.35?'pluck':'rest';
  if(!intro&&!dead){if(s.thr>0)tp='throw';else if(s.flT>0)tp='tuck';else if(p2&&s.p2t<1.6)tp='threat';else if(s.plT>0)tp='pluck';}
  if(dead)tp=s.dnt<.5?'tuck':'curl';
  let tgt=WV.pose(tp);
  /* her patrol: she never sits still for long; she walks her web from one spot to the next (head down, always), quicker in phase 2,
     runs down toward a fruit that lands on her silk, and backs off to the hub when a strand snaps */
  if(!intro&&!dead){s.gt-=dt;if(s.gt<=0){const W=[[0,0],[-24,-10],[22,-8],[-14,8],[16,6],[0,-18],[-30,2],[30,0],[-8,-4],[10,-14]];let w;do{w=W[Math.floor(Math.random()*W.length)];}while(w[0]===s.gx&&w[1]===s.gy);s.gx=w[0];s.gy=w[1];s.gt=(p2?2.2:3.8)+Math.random()*(p2?1.6:3);}
   const dx=s.gx-s.wx,dy=s.gy-s.wy,dd=Math.hypot(dx,dy),sp=(p2?24:15)*(s.rush>0?1.6:1);if(dd>.4){const st=Math.min(dd,sp*dt);s.wx+=dx/dd*st;s.wy+=dy/dd*st;s.mv=1;s.gph+=dt*(p2?15:11)*(s.rush>0?1.4:1);}else s.mv=0;s.rush=Math.max(0,(s.rush||0)-dt);}
  else s.mv=0;
  /* the gait: two sets of four legs swing in turn (right I and III with left II and IV, then the others); a swinging leg lifts its shin */
  if(s.mv&&(tp==='rest'||tp==='threat'))tgt=tgt.map((a,k)=>{const q=k%4,gr=(q+(k<4?0:1))%2,ph=s.gph+gr*Math.PI,sw=Math.sin(ph),lift=Math.max(0,Math.cos(ph));return[a[0]+13*sw,a[1]+9*sw-12*lift,a[2]+6*sw-10*lift];});
  /* idle life when she stands: each leg drifts a few degrees on its own slow wave (the 4 degree steps make it a stepped, drawn motion) */
  else if(!dead&&!intro&&tp==='rest')tgt=tgt.map((a,k)=>a.map((v,m)=>v+3.5*Math.sin(t*(.7+k*.09)+k*1.7+m)));
  s.legs=s.legs.map((a,k)=>a.map((v,m)=>ez(v,tgt[k][m],tp==='throw'||tp==='tuck'||s.mv?16:intro&&t<2?5:7,dt)));
  s.thr=Math.max(0,s.thr-dt);s.flT=Math.max(0,(s.flT||0)-dt);s.plT=Math.max(0,(s.plT||0)-dt);
  /* the casts: the silk line flies from her front feet to the wall, then sweeps across */
  for(const q of s.cs)q.t+=dt;s.cs=s.cs.filter(q=>q.t<.7);
  /* she plucks the web now and then to feel what is there */
  if(!intro&&!dead){s.plk=(s.plk==null?3:s.plk)-dt;if(s.plk<=0){s.plk=4+Math.random()*4;s.plT=.35;s.ripT=.9;s.ripA=.6;}}
  /* ripple frames */s.ripT=Math.max(0,s.ripT-dt);s.rip=s.ripT>0?Math.floor((.9-s.ripT)/.9*12)%6:-1;
  /* breath, feelers, eyes */s.br=Math.floor(t/.9)%2;s.palpT=Math.max(0,s.palpT-dt);if(s.palpT<=0)s.palp='rest';
  const lx=l.hx!=null&&!dead?cl((l.hx-Y.x0)/(g.W*.4),-1,1):0;s.look=[ez(s.look[0],lx,5,dt),1];
  s.exT=Math.max(0,s.exT-dt);if(s.exT<=0)s.ex=null;
  /* ---- phase 2: she rears up, her spots go red, fangs out; the males run for it ---- */
  if(p2&&!dead){const q=s.p2t;if(q<dt*1.5){F.say(s,'NO ESCAPE.',{big:1.5,col:'#ff6a5a'});if(!RMO)A.shakeJar(4*K2,.5);s.ripT=.9;s.ripA=1;}if(q>.35)s.hot=1;s.fang=q<2.2||Math.floor(t/3)%3===0?1:0;}
  /* ---- the males: they creep round the edge of the web; in phase 2 they flee, when she falls they come back and dance ---- */
  for(const m of s.ml){if(dead&&s.dnt>1.6){m.r=ez(m.r,12+(m.v>0?0:4),1.5,dt);m.a+=dt*.8*(m.v>0?1:-1);}else if(p2){m.r=ez(m.r,64,.8,dt);m.a+=m.v*dt*2;}else{m.a+=m.v*dt;if(Math.random()<dt*.3)m.v=-m.v;}m.f=(m.f||0)+dt*8;}
  /* ---- the defeat: the strands snap, the web tears, she curls up and drops away behind the jar ---- */
  if(dead){const d=s.dnt;if(!s.dd){s.dd=1;s.ex='shock';s.exT=9;F.say(s,'MY WEB!',{big:1.5,col:'#ff6a5a'});if(!RMO)A.shakeJar(5*K2,.5);s.ripT=.9;s.ripA=1;}
   s.tear=Math.min(4,Math.floor(d/.3));if(d>1.3){s.fv+=900*dt;s.fall+=s.fv*dt/Q;}if(d>1.25&&!s.d2){s.d2=1;F.bits(s,Y.x0+s.wx*Q,Y.hub+s.wy*Q,14,{c:['#fff4c8','#f6dc84','#cdeeff'],v:120,T:.9,gv:250});}
   if(d>2.4&&!s.d3){s.d3=1;F.say(s,'hooray!',{col:'#ffe0a0',x:Y.x0,y:Y.hub-10*Q,T:1.2});}}
  /* ---- particles, text ---- */
  for(const q of s.pt){q.t+=dt;q.vy+=q.gv*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;}s.pt=s.pt.filter(q=>q.t<q.T);
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<q.T);},
 ev(s,n,o,A,g){const F=FXS.B_web,Y=F.lay(g),Q=Y.Q;if(s.dnt!=null||!s.tx)return;const pick=a=>a[Math.floor(Math.random()*a.length)];
  if(n==='wcast'){s.thr=.55;s.cs.push({t:0,y:o.y,id:o.id,k:s.cs.length,wx:s.wx,wy:s.wy});s.ripT=.9;s.ripA=.8;s.ex='glad';s.exT=.6;}
  if(n==='wcatch'){s.palp='rub';s.palpT=1.2;s.ex='glad';s.exT=1;s.gx=cl(Math.round((o.x-Y.x0)/Q*.7),-28,28);s.gy=8;s.gt=2.6;s.rush=1.2;if(Math.random()<.5)F.say(s,pick(SAY.catch),{col:'#fff0c0',x:o.x,y:o.y-34});}
  if(n==='wreel'){s.thr=.3;s.ripT=.9;s.ripA=.7;if(Math.random()<.4)F.say(s,pick(['COME HERE.','CLOSER...','UP YOU COME.']),{col:'#ff9a8a'});}
  if(n==='wsnap'){s.flT=.4;s.gx=0;s.gy=-6;s.gt=2.4;s.rush=.8;s.ex='shock';s.exT=.7;s.ripT=.9;s.ripA=1;F.say(s,pick(SAY.snap),{col:'#ff9a8a',x:o.x,y:o.y-30});F.bits(s,o.x,o.y,10,{c:['#fff4c8','#f6dc84','#cdeeff'],v:150,T:.7,gv:300});}
  if(n==='big'){s.ex='shock';s.exT=.6;F.say(s,pick(SAY.big),{big:1.3,col:'#ffd43b'});}},
 /* ---- behind the jar: the garden, the web, her ---- */
 /* a fruit wrapped in silk (it can't merge until its strand snaps): three bands of silk wound round it, the far side of each band in shadow,
    a tuft where she tied it off; drawn on the boss grid, cached per size. u 0..1 winds it on over 0.3 s, band by band */
 wrap(c,f,u,Q){const F=FXS.B_web;F.WR=F.WR||new Map();const st=Math.min(4,Math.floor(u*4.4)),k=f.l+':'+Math.round(f.r)+':'+Q+':'+st;let b=F.WR.get(k);
  /* silk wound round it every which way: thin strands criss-crossing (two directions, wound on one at a time), a thicker band round its middle,
     lit on the upper left; where strands cross they bunch up white; a tuft on top where she tied it off. Cached per size */
  if(!b){const r=f.r/Q,n=Math.ceil(r*2+6),G=NBK.grid(n,n),SW=['#8a7e60','#d8d0b8','#f4f0e0','#ffffff'];
   NBK.part(G,G=>{for(let i=-n/2;i<n/2;i++)for(let j=-n/2;j<n/2;j++){const x=i+.5,y=j+.5,d=Math.hypot(x,y);if(d>r+.3)continue;
     const sp=Math.max(3,Math.round(r*.55)),a1=((Math.round(x*.8+y)%sp)+sp)%sp===0,a2=((Math.round(x*.8-y)%sp)+sp)%sp===0,band=Math.abs(y-x*.25)<1.1;
     const on=(st>=1&&a1&&(x+y<r*.3||st>=2))||(st>=3&&a2)||(st>=4&&band);if(!on)continue;const lit=x+y<-r*.3?3:x+y<r*.4?2:1;NBK.put(G,i,j,(a1&&a2)||band&&a1?SW[3]:d>r-.7?SW[0]:SW[lit]);}
    if(st>=4)for(const[a,bq]of[[0,-1],[1,-1],[-1,-2],[1,-2],[0,-2],[0,-3]])NBK.put(G,a,Math.round(-r)+bq,bq<=-2?SW[3]:SW[2]);},{ol:null});
   b=NBK.bake(G);F.WR.set(k,b);}
  if(b)NBK.draw(c,b,f.x,f.y,Q);},
 bg(c,g,s,t){if(!s.tx)return;const F=FXS.B_web,Y=F.lay(g),Q=Y.Q,dead=s.dnt!=null,dn=dead?s.dnt:0;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  const G0=F.garden(g);c.drawImage(G0.cv,0,0,G0.w*Q,G0.h*Q);
  /* the web (it fades as it tears away at the end) */
  const W0=F.web(g,s.ripA>.7||s.ripT>.5?s.rip:(s.ripT>0?s.rip:-1),s.tear);const wf=dead?cl((dn-1.6)/1.2,0,1):0;c.globalAlpha=s.p*.85*(1-Math.round(wf*4)/4);c.drawImage(W0.cv,W0.ax*Q,W0.ay*Q,W0.w*Q,W0.h*Q);
  /* dew on the silk: a soft blue drop, and a white glint that wanders round the web */
  if(s.tear<2){const D=F.dew(g),tw=Math.floor(t*5);for(const[x,y,h]of D){const px=Y.x0+x*Q,py=Y.hub+y*Q;c.fillStyle='#bfe6ff';c.fillRect(px,py,Q,Q);if(Math.floor(h*37+tw)%11===0){c.fillStyle='#ffffff';c.fillRect(px,py,Q,Q);c.fillRect(px-Q,py,Q,Q);c.fillRect(px+Q,py,Q,Q);c.fillRect(px,py-Q,Q,Q);c.fillRect(px,py+Q,Q,Q);}}}
  c.globalAlpha=s.p;
  /* the males, small on the edge of her web */
  for(const m of s.ml){const x=Y.x0+Math.cos(m.a)*m.r*Q,y=Y.hub+Math.sin(m.a)*m.r*Q*.9-(dead&&dn>2.2&&Math.floor(t*6)%2?Q:0);if(y<Y.rim-2*Q&&x>-8*Q&&x<g.W+8*Q)K.draw(c,WV.male(Math.floor(m.f),s.hot&&!dead?1:0),x,y,Q);}
  /* her dragline from the top of the sky in the entrance, and when she falls */
  const hx=Y.x0+fq(s.wx*Q,Q),hy=Y.hub+fq((s.wy||0)*Q,Q);
  if(s.dy<-1||dead&&dn<1.3){c.fillStyle='#fff4c8';const y1=hy+(s.dy-22)*Q;for(let y=0;y<y1;y+=Q)c.fillRect(hx,fq(y,Q),Q,Q);}
  /* her */
  const ey=dead?(dn>1.3?'x':'shock'):s.hot&&!s.ex?'angry':s.ex||'look',fade=dead&&dn>2.6?Math.min(1,Math.round((dn-2.6)/.6*4)/4):0;
  const B=WV.body({legs:s.legs,eyes:ey,look:s.look,fang:s.fang||ey==='angry'&&s.thr>0?1:0,palp:s.palp==='rub'?(Math.floor(t*6)%2?'rub':'rub2'):s.hot&&!dead?'up':'rest',br:s.br,hot:s.hot,fade:fade||undefined});
  K.draw(c,B,hx,hy+(s.dy+s.fall)*Q,Q);
  c.restore();},
 /* ---- in front of the fruit: the strands of silk in the jar, the casts, sparkles ---- */
 front(c,g,s,t){if(!s.tx)return;const F=FXS.B_web,Y=F.lay(g),Q=Y.Q,l=s.l;c.save();c.globalAlpha=s.p;
  const cell=(x,y,col)=>{c.fillStyle=col;c.fillRect(fq(x,Q),fq(y,Q),Q,Q);};
  for(const st of l.st||[]){const cs=s.cs.find(q=>q.id===st.id),rev=cs?cl((cs.t-.18)/.35,0,1):1;if(rev<=0)continue;const xl=g.L+(g.R-g.L)*rev,P=st.p,fd=st.broke?cl(st.broke/1.1,0,1):0;
   let k0=0;for(let k=0;k+1<P.length;k++){const[a,b]=P[k],[c2,d]=P[k+1],n=Math.max(1,Math.ceil(Math.hypot(c2-a,d-b)/(Q*.5)));for(let m=0;m<n;m++){const x=a+(c2-a)*m/n,y=b+(d-b)*m/n;if(x>xl)continue;
     if(fd>0&&K.by(Math.round(x/Q),Math.round(y/Q))<fd)continue;cell(x,y-Q,'#ffe88a');cell(x,y,'#a8740e');k0++;}}
   /* beads on it: dew in phase 1, amber glue on sticky silk */
   for(let k=2;k<P.length-1;k+=3){const[x,y]=P[k];if(x>xl||fd>.5)continue;if(st.sticky){cell(x,y-2*Q,'#ffd060');cell(x,y-Q,'#ff9a1a');cell(x,y,'#c05a08');cell(x+Q,y-Q,'#e07a10');}else{cell(x,y-2*Q,'#ffffff');cell(x+Q,y-2*Q,'#bfe6ff');cell(x,y-Q,'#9fd8f0');cell(x+Q,y-Q,'#4a8ab0');}}
   /* tufts where it is fixed to the walls */if(!st.broke)for(const[x,y]of[P[0],P[P.length-1]]){if(x>xl+Q)continue;cell(x,y-2*Q,'#fff4c8');cell(x,y-Q,'#ffe88a');cell(x,y+Q,'#ffe88a');}}
  /* the casts: a glinting line from her front feet down to the left wall, then it sweeps to the right wall */
  for(const q of s.cs){const u=cl(q.t/.18,0,1),fx=Y.x0+(q.wx-13-q.k*4)*Q,fy=Y.hub+(q.wy+40)*Q,tx=g.L+2*Q,ty=q.y,x=fx+(tx-fx)*u,y=fy+(ty-fy)*u,n=Math.ceil(Math.hypot(x-fx,y-fy)/(Q*.5));if(q.t>.55)continue;
   for(let m=0;m<n;m++){const xx=fx+(x-fx)*m/n,yy=fy+(y-fy)*m/n;cell(xx,yy,m%6===0?'#ffffff':'#ffe88a');}const sx=q.t<.18?x:g.L+(g.R-g.L)*cl((q.t-.18)/.35,0,1);cell(sx,(q.t<.18?y:q.y)-Q,'#ffffff');cell(sx-Q,(q.t<.18?y:q.y)-Q,'#fff4c8');cell(sx+Q,(q.t<.18?y:q.y)-Q,'#fff4c8');}
  for(const q of s.pt){const u=q.t/q.T;if(u>.7&&K.by(Math.round(q.x/Q),Math.round(q.y/Q))<(u-.7)/.3)continue;cell(q.x,q.y,q.c);}
  c.restore();},
 /* over everything: her words */
 top(c,g,s,t){if(!s.tx)return;const F=FXS.B_web,Y=F.lay(g),Q=Y.Q;
  for(const q of s.tx){const u=q.t/q.T,sz=Math.round((18+7*(q.big-1)*2)*(g.K||1)*(u<.1?.6+u/.1*.4:1)),x=q.x!=null?cl(q.x,g.L+60,g.R-60):Y.x0,y=(q.y!=null?q.y:Y.rim-5*Q)-u*24;
   c.globalAlpha=s.p*Math.min(1,(1-u)*3);T(c,q.s,x+2,y+2,sz,'#1a1420','center',FD);T(c,q.s,x,y,sz,q.col,'center',FD);}c.globalAlpha=1;}
};
})();
