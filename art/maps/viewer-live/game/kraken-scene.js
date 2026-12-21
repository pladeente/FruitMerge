/* Overripe boss scene: The Kraken. NOT wired into the game yet: see kraken-notes.md for the engine, core.js and rogue.js parts.
   Load after fx.js and art/bosses/kraken.js. It adds the arena (ARENA.B_kraken), the scene (FXS.B_kraken) and FXBD.kraken (3.2 s defeat).
   Who it is: an ancient, curious menace from the trench. It does not shout or laugh. It watches. It leans toward every fruit you hold,
   its slit pupils follow it, its skin ripples through red, purple, sea green and sand while it thinks. When a shifting fruit locks in a size
   you did not want, its skin flares and its eyes narrow, pleased. When you land a big merge it flinches pale for a moment, like a
   startled octopus. In phase 2 it shudders, its eyes go red, dark stripes race over its skin and it squeezes the jar.
   It is the biggest boss: like the Orchard Queen it needs the wide boss sky (BSKYB.kraken 1.1), so the camera pulls back and it wraps
   the whole jar: two great arms round the walls and under the bottom corners, two gripping the rim, two curling in the sky, two under its face.
   The trench has a life of its own: an anglerfish on the left wall whose lure goes dark and hides whenever the Kraken looks its way,
   a school of fish that scatters when an arm slams down, and a sunken galleon on the right. The jar's floor becomes seabed.
   Live state (engine fxLv): B_kraken:{p,ph,done,on,hx,hy,hr,sf,hs}
     hx,hy,hr  the held fruit (its eyes and lean follow it)
     sf        [x,y,r] of the shifting fruit while it falls (tinted in its colour), or null
     hs        1 when the held fruit is shifting too (phase 2)
   Events: fx.ev('kshift',{x,y}) a shifting fruit is handed out; fx.ev('klock',{x,y,l}) it touched something and kept size l;
     fx.ev('kbig',{x,y}) a merge of size 6 or more.
   Smooth like the Leech: nothing here is a fixed frame. The head and every arm are rebuilt every frame on the boss grid from curves that sway with
   time and ease between poses, then coloured from the camouflage, so the colour waves and the arms glide. The trench behind it is cached. */
(function(){
if(typeof FXS==='undefined'||typeof KRK==='undefined')return;
/* the trench: blue-green light from far above, black water below, marine snow drifting down */
ARENA.B_kraken={sky:['#0e4a5a','#03121a'],gr:'#0a1418',wx:'dust',wn:.45,wc:['#bff4ee','#6ab8b8'],dk:.1,jar:['#1a6a7a',.08],vg:.62};
if(typeof FXBD!=='undefined')FXBD.kraken=3.2;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},
 bk=u=>{u=cl(u,0,1);const c1=1.6,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2);}, /* ease out with a little overshoot: the slam */
 hs=KRK.hs;
FXS.B_kraken={
 /* the frame, in world units for its settled zoom (so it never moves while the zoom eases in), like the Orchard Queen's */
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.kraken)||1.1,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,
   x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),fy=fq(rim-24*Q,Q),ox=fq(sl-8*Q,Q),oy=fq(st,Q),gw=Math.ceil((sr-sl+16*Q)/Q),gh=Math.ceil((g.bot+24*Q-oy)/Q);
  return{Q,z,sl,sr,st,hb,x0,rim,fy,ox,oy,gw,gh,k:W+'x'+H+':'+Q+':'+Math.round(sl)};},
 /* one cell grid, ImageData and canvas per layer and size */
 lay2(g){const F=FXS.B_kraken,Y=F.lay(g);if(!F.L||F.L.k!==Y.k){const mk=()=>{const G=KRK.grid(Y.gw,Y.gh),cv=document.createElement('canvas');cv.width=Y.gw;cv.height=Y.gh;
    return{G,cv,x:cv.getContext('2d'),img:new ImageData(Y.gw,Y.gh)};};F.L={k:Y.k,b:mk(),f:mk(),bed:null,yard:null};}return Y;},
 /* ---- the arms: control points in world units, [rest pose] for one side (sx -1 left, +1 right) ---- */
 arms(g,Y,s,t){const{Q,x0,rim,fy,sl,sr}=Y,out=[],p2=s.p2t!=null,dead=s.dnt!=null,dn=dead?s.dnt:0,sq=s.sq||0,fl=s.flinch||0;
  for(const sx of[-1,1]){const wl=sx<0?g.L:g.R,so=sx<0?sl:sr,xm=(wl+so)/2,iw=-sx; /* iw: inward, toward the jar */
   /* the great wrap: out from under the face, over the shoulder of the jar, down the outside of the wall, under the bottom corner, curling up in front */
   const wrap=[[x0+sx*16*Q,fy+7*Q],[x0+sx*34*Q,fy+14*Q],[wl+sx*7*Q,rim-8*Q],[xm,rim+22*Q],[xm+sx*2*Q,g.bot-64*Q],[xm+iw*1*Q,g.bot-18*Q],[wl+iw*5*Q,g.bot+2*Q],[wl+iw*13*Q,g.bot-7*Q],[wl+iw*10*Q,g.bot-14*Q]];
   const sky=[[x0+sx*14*Q,fy-4*Q],[x0+sx*28*Q,fy-9*Q],[wl+sx*6*Q,fy-20*Q],[xm+sx*2*Q,fy-33*Q],[xm+iw*3*Q,fy-43*Q],[xm+iw*9*Q,fy-41*Q],[xm+iw*8*Q,fy-35*Q]];
   const grip=[[x0+sx*10*Q,fy+11*Q],[x0+sx*21*Q,fy+18*Q],[wl+iw*14*Q,rim-9*Q],[wl+iw*5*Q,rim-3*Q],[wl+iw*4*Q,rim+6*Q],[wl+iw*9*Q,rim+12*Q],[wl+iw*12*Q,rim+7*Q]];
   const curl=[[x0+sx*6*Q,fy+11*Q],[x0+sx*9*Q,fy+16*Q],[x0+sx*7*Q,fy+20*Q],[x0+sx*3*Q,fy+19*Q]];
   const A=[{k:'sky',pts:sky,r0:4.8,r1:1,p:sx<0?1:2,amp:3.2,w:[0,.2,.4,.7,.9,1,1],ph:sx*1.3+.4,fr:99},
    {k:'wrap',pts:wrap,r0:7,r1:1.4,p:sx<0?3:4,amp:1.6,w:[0,.2,.45,.55,.6,.4,.15,.5,1],ph:sx*.7,fr:5.25},
    {k:'grip',pts:grip,r0:4.4,r1:1,p:sx<0?5:6,amp:1.4,w:[0,.3,.5,.2,.15,.5,1],ph:sx*2.1+1,fr:3.1},
    {k:'curl',pts:curl,r0:3,r1:.9,p:sx<0?11:12,amp:1.2,w:[0,.4,.8,1],ph:sx*.9+2,fr:99}];
   for(const a of A){a.sx=sx;const n=a.pts.length,sp=p2?1.6:1;
    a.pts=a.pts.map((q,k)=>{let[x,y]=q;const w=a.w[k]*Q;
     /* the sway: every point drifts on its own slow beat, more toward the tip */
     x+=Math.sin(t*.9*sp+k*.75+a.ph)*a.amp*w;y+=Math.cos(t*.7*sp+k*.9+a.ph)*a.amp*w*.6;
     /* the squeeze (phase 2): the wraps pull in tight against the glass */
     if(a.k==='wrap'&&k>=3&&k<=7)x+=iw*(1.6*sq)*Q;
     /* a flinch (big merge): every arm jerks back out */
     if(k>0)x+=sx*fl*3*Q*a.w[k];
     /* the tap: the gripper nearer the shifting fruit lifts its tip toward it */
     if(a.k==='grip'&&s.shT!=null&&s.shS===sx&&k>=4){const u=Math.sin(Math.PI*cl(s.shT/.7,0,1)),tx=s.shX,ty=s.shY;x+=(tx-x)*u*.5*(k-3)/3;y+=(ty-y)*u*.5*(k-3)/3;}
     /* the taste: now and then a sky arm reaches toward the fruit you hold */
     if(a.k==='sky'&&s.tsT!=null&&s.tsS===sx&&k>=3){const u=Math.sin(Math.PI*cl(s.tsT/1.6,0,1)),tx=sx<0?Math.min(s.tgx,x0-14*Q):Math.max(s.tgx,x0+14*Q),ty=s.tgy-s.tgr-4*Q;x+=(tx-x)*u*.55*(k-2)/4;y+=(ty-y)*u*.55*(k-2)/4;}
     /* defeat: the arms let go and slide away, down and out, their roots sinking with the head */
     if(dead&&k<=1)y+=(s.snk||0)*Q*(k?.6:1);
     if(dead&&k>0){const u=sm((dn-.9-(a.k==='grip'?0:a.k==='wrap'?.2:.35))/1.3);y+=u*u*70*Q*a.w[k]*(a.k==='curl'?.4:1);x+=sx*u*14*Q*a.w[k];}
     return[x,y];});
    /* the intro: each arm shoots out along its own path from under the face, pointed at the leading end, and slams home */
    a.e=s.reach&&s.reach[a.k]!=null?s.reach[a.k]:1;out.push(a);}}
  return out;},
 /* its look right now: the head's options for KRK.head and the paint's options */
 now(g,Y,s,t){const l=s.l,p2=s.p2t!=null,dead=s.dnt!=null,dn=dead?s.dnt:0,a=s.age,{Q,x0,fy}=Y;
  const o={br:.5+.5*Math.sin(t*1.3),lean:s.lean,lx:s.lx,ly:s.ly,lid:.24,lidB:0,ang:.3,sink:0,d0:0};
  /* the rise: from behind the rim, eyes shut, then they open with a glint */
  if(!dead&&a<1.6){o.sink=Math.round((1-sm((a-.35)/1.15))*78);o.lid=1;}else if(!dead&&a<1.85){o.lid=1-sm((a-1.6)/.2)*.78;}
  if(s.blk>0)o.lid=Math.max(o.lid,1-Math.abs(s.blk-.07)/.07*.4);
  if(s.plT!=null){const u=Math.sin(Math.PI*cl(s.plT/1.2,0,1));o.lid=.22+.3*u;o.lidB=.35*u;}       /* pleased: a slow, smug squint */
  if(s.stT!=null){const u=1-cl(s.stT/.8,0,1);o.lid=Math.min(o.lid,.22-.22*u);o.sink-=Math.round(3*u*u);o.lean-=s.lean*u;} /* startled: eyes wide, it rears back */
  if(p2){o.ang=.75;o.lid=Math.max(.3,o.lid);const u=s.p2t;if(u<.7)o.sink+=Math.round((hs(Math.floor(t*24),5)-.5)*2);}  /* angry brows; a shudder as it changes */
  if(dead){o.lid=dn<.5?0:Math.min(1,.4+(dn-.5)*.3);o.sink=Math.round(sm((dn-1.4)/1.6)*80);o.ang=0;}
  const pp={t,cyc:p2?t/2.4+4:t/7,amp:.7+(s.amp||0),wl:.07,sp:p2?3.2:1.4,p2:p2&&s.p2t>.6,pale:0,flash:s.flash||0,ink:0,iris:p2?'red':'gold'};
  if(p2&&s.p2t<.6)pp.cyc=Math.floor(s.p2t*10)%2?4:6.5; /* the change: its skin strobes red and green */
  if(dead){pp.ink=dn<.25?dn/.25:Math.max(0,1-(dn-.25)/.6);pp.pale=sm((dn-.35)/.8);pp.iris=dn>.6?'pale':pp.iris;pp.p2=false;pp.amp=.2;}
  return{o,pp};},
 /* builds both layers for this frame into their canvases */
 render(g,s,t){const F=FXS.B_kraken,Y=F.lay2(g),{Q,ox,oy,x0,fy,rim}=Y,Lb=F.L.b,Lf=F.L.f,B=Lb.G,Fg=Lf.G,{o,pp}=F.now(g,Y,s,t),C=(x,y)=>[(x-ox)/Q,(y-oy)/Q];
  KRK.clear(B);KRK.clear(Fg);s.snk=o.sink;const arms=F.arms(g,Y,s,t),hcx=Math.round((x0-ox)/Q+o.lean*2),hcy=Math.round((fy-oy)/Q),clip=Math.round((rim-oy)/Q)+1,dead=s.dnt!=null;
  const stamp=(a,G,u0,u1)=>{if(a.e<=0)return;const S=KRK.samples(a.pts.map(q=>C(q[0],q[1])));KRK.arm(G,S,{r0:a.r0,r1:a.r1,p:a.p,suck:a.sx,u0,u1,d0:22,grow:a.k==='sky'?a.e*a.e*(3-2*a.e):1-Math.pow(1-a.e,2.2)});};
  /* back to front: the sky arms, the wraps and grippers (their back stretch), the head, then the curls under the face */
  for(const a of arms)if(a.k!=='curl')stamp(a,B,-1,a.fr+.3);
  KRK.head(B,hcx,hcy,Object.assign({},o,{p:10,sc:1.3,clip:dead||s.age<1.6?clip:null}));
  if(!(s.age<1.4&&!dead))for(const a of arms)if(a.k==='curl'){const sk=o.sink*Q;stamp(Object.assign({},a,{pts:a.pts.map(q=>[q[0]+o.lean*2*Q,q[1]+sk])}),B,-1,99);}
  /* the head sinking behind the rim also takes the curls (and, when beaten, the roots of the arms): clip them there too */
  if(o.sink>0){const j0=clip+1,i0=Math.ceil((g.L-ox)/Q),i1=Math.floor((g.R-ox)/Q);for(let j=j0;j<B.h;j++){const k0=j*B.w;for(let i=0;i<B.w;i++){const k=k0+i;if(B.p[k]>=10||dead&&i>=i0&&i<=i1)B.m[k]=0;}}}
  for(const a of arms)if(a.fr<99)stamp(a,Fg,a.fr,99);
  KRK.outline(B);KRK.outline(Fg,B);
  for(const L of[Lb,Lf]){const b=KRK.paint(L.G,L.img,pp),pb=L.G.pb;if(pb)L.x.clearRect(pb[0],pb[1],pb[2]-pb[0]+1,pb[3]-pb[1]+1);if(b)L.x.putImageData(L.img,0,0,b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1);}
  F.rt=t;F.Y=Y;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_kraken,Y=F.lay(g),{Q,x0,fy,rim}=Y,K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age;
  if(a<=dt*1.01||s.lean==null){Object.assign(s,{lean:0,lx:0,ly:.6,blk:0,bt:3,amp:0,flash:0,flinch:0,sq:0,reach:{wrap:0,grip:0,sky:0,curl:1},shT:null,plT:null,stT:null,tsT:null,ts:5,
    bub:[],ink:[],fish:null,ang:{lit:1,hide:0,gone:0},slam:{},bb:2,inkd:0});}
  /* ---- the intro: it rises from behind the jar, opens its eyes, then the arms whip out and slam round the jar ---- */
  const R=s.reach;if(!dead){R.wrap=cl((a-1.75)/.5,0,1);R.grip=cl((a-2.1)/.4,0,1);R.sky=cl((a-2.25)/1.05,0,1); /* the sky arms unfurl more slowly than the wraps slam, so the tip never leaps */
   const hit=(k,at,amp,dur)=>{if(a>=at&&!s.slam[k]){s.slam[k]=1;if(!RMO)A.shakeJar(amp*K,dur);F.scare(s);}};
   hit('w',2.12,7,.6);hit('g',2.42,4,.35);
   if(a>.2&&a<1.6&&Math.random()<dt*14)F.bubble(s,x0+(Math.random()-.5)*40*Q,rim+4*Q,1);
   if(a>=1.78&&!s.slam.eye){s.slam.eye=1;s.ampT=1.4;}}
  /* ---- its gaze and lean follow the fruit you hold ---- */
  const hx=l.hx!=null?l.hx:x0,hy=l.hy!=null?l.hy:rim;
  /* the taste target eases after the fruit you hold, so a sudden move of the fruit never snaps the reaching arm */
  if(s.tgx==null){s.tgx=hx;s.tgy=hy;s.tgr=l.hr||0;}s.tgx=ez(s.tgx,hx,5,dt);s.tgy=ez(s.tgy,hy,5,dt);s.tgr=ez(s.tgr,l.hr||0,5,dt);
  s.lean=ez(s.lean,dead?0:cl((hx-x0)/(g.W*.42),-1,1)*.7,2.2,dt);s.lx=ez(s.lx,cl((hx-x0)/(g.W*.32),-1,1),6,dt);s.ly=ez(s.ly,cl((hy-fy)/(g.H*.18),-1,1),6,dt);
  /* ---- the beats ---- */
  /* a colour pulse rises over about 0.15 s instead of snapping, then fades */
  if(s.ampT){s.amp=ez(s.amp,s.ampT,14,dt);if(s.amp>=s.ampT-.03)s.ampT=0;}else s.amp=Math.max(0,s.amp-dt*1.1);s.flash=Math.max(0,s.flash-dt*2.8);s.flinch=Math.max(0,s.flinch-dt*2.5);
  if(s.shT!=null){s.shT+=dt;if(s.shT>.7)s.shT=null;}
  if(s.plT!=null){s.plT+=dt;if(s.plT>1.2)s.plT=null;}
  if(s.stT!=null){s.stT+=dt;if(s.stT>.8)s.stT=null;}
  if(s.tsT!=null){s.tsT+=dt;if(s.tsT>1.6)s.tsT=null;}
  if(!dead&&a>3){s.bt-=dt;if(s.bt<0&&s.blk<=0){s.blk=.14;s.bt=2.6+Math.random()*3.4;}s.ts-=dt;if(s.ts<0&&s.tsT==null&&s.stT==null){s.tsT=0;s.tsS=hx<x0?-1:1;s.ts=5+Math.random()*4;}
   s.bb-=dt;if(s.bb<0){s.bb=(p2?.9:2.2)+Math.random()*1.5;for(let k=0;k<3;k++)F.bubble(s,x0+(Math.random()-.5)*18*Q,fy-38*Q,.6+Math.random()*.6);}}
  if(s.blk>0)s.blk-=dt;
  /* phase 2: the change, then a steady squeeze */
  if(p2){if(s.p2t<.7&&!s.p2s){s.p2s=1;for(let k=0;k<14;k++)F.bubble(s,x0+(Math.random()-.5)*50*Q,fy-20*Q+Math.random()*30*Q,1);}
   if(s.p2t>=.6&&!s.p2q){s.p2q=1;if(!RMO)A.shakeJar(8*K,.7);F.scare(s);}s.sq=ez(s.sq,s.p2t<.6?0:.75+.25*Math.sin(a*1.7),5,dt);}
  /* defeat: an ink blast, it goes pale, the arms slide off and it sinks back into the trench */
  if(dead){const dn=s.dnt;if(!s.inkd){s.inkd=1;if(!RMO)A.shakeJar(6*K,.5);for(let k=0;k<11;k++){const an=Math.PI*(.15+.7*k/10);s.ink.push({x:x0+(Math.random()-.5)*16*Q,y:fy+6*Q,vx:Math.cos(an)*(30+Math.random()*50)*Q/4*(k%2?1:-1)*.6,vy:Math.sin(an)*20*Q/4-6*Q,r:(5+Math.random()*5)*Q,t:0});}F.scare(s);}}
  for(const q of s.ink){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=Math.pow(.25,dt);q.vy*=Math.pow(.25,dt);q.r+=dt*7*Q;}s.ink=s.ink.filter(q=>q.t<2.6);
  for(const b of s.bub){b.t+=dt;b.y-=b.v*dt;b.x+=Math.sin(b.t*4+b.ph)*b.w*dt;}s.bub=s.bub.filter(b=>b.t<b.T&&b.y>Y.hb);
  /* ---- the trench's own cast ---- */
  F.cast(s,g,Y,dt,t=>0);
  F.render(g,s,a);},
 bubble(s,x,y,z){s.bub.push({x,y,v:(40+Math.random()*50)*z,w:10+Math.random()*16,ph:Math.random()*6,T:2+Math.random()*2.5,r:Math.random()<.3?2:1,t:0});},
 /* the fish scatter when an arm slams */
 scare(s){if(s.fish)for(const f of s.fish){f.sc=1;}},
 cast(s,g,Y,dt){const{Q,sl,sr,rim,fy,x0}=Y,p2=s.p2t!=null,dead=s.dnt!=null;
  if(!s.fish){s.fish=[];for(let k=0;k<11;k++)s.fish.push({u:k/11,o:(Math.random()-.5),sc:0,dx:0,dy:0,vx:0,vy:0});s.fx0=0;}
  s.fx0+=dt*(p2?.05:.035);for(const f of s.fish){if(f.sc>0){if(f.vx===0&&f.vy===0){const an=Math.random()*6.283;f.vx=Math.cos(an)*60*Q;f.vy=Math.sin(an)*30*Q;}f.sc=Math.max(0,f.sc-dt*.5);}
   f.dx+=f.vx*dt;f.dy+=f.vy*dt;f.vx*=Math.pow(.05,dt);f.vy*=Math.pow(.05,dt);if(f.sc<=0){f.vx=f.vy=0;f.dx=ez(f.dx,0,.8,dt);f.dy=ez(f.dy,0,.8,dt);}}
  /* the anglerfish: its lure glows, but dims and it ducks behind its rock whenever the Kraken looks its way. In phase 2 it gives up and swims off. */
  const an=s.ang,look=s.lx<-.25&&!dead;an.hide=ez(an.hide,look||p2&&an.gone<1?1:0,look?6:1.5,dt);an.lit=ez(an.lit,look?0:1,look?9:1.2,dt);if(p2&&s.p2t>1)an.gone=Math.min(1,an.gone+dt*.35);if(dead)an.gone=Math.max(0,an.gone-dt*.4);},
 /* ---- drawing ---- */
 /* the trench, painted once per size: god rays, the trench walls, the galleon, rocks and coral along the floor */
 /* painted at one pixel a cell and drawn scaled up, so it costs one small drawImage a frame */
 yard(g){const F=FXS.B_kraken,Y=F.lay2(g);if(F.L.yard)return F.L.yard;const{Q,sl,sr,st,rim}=Y,ox=fq(sl-8*Q,Q),oy=fq(st,Q),w=Math.ceil((sr-sl+16*Q)/Q)+1,h=Math.ceil((g.H-st+8)/Q)+1,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
  const px=(x,y,col)=>{c.fillStyle=col;c.fillRect(Math.floor((x-ox)/Q),Math.floor((y-oy)/Q),1,1);},row=(x0,x1,y,col)=>{c.fillStyle=col;const a=Math.floor((x0-ox)/Q),b=Math.floor((x1-ox)/Q);if(b>a)c.fillRect(a,Math.floor((y-oy)/Q),b-a,1);};
  /* god rays: pale shafts slanting down from the surface, dithered so they stay pixel art */
  for(let r=0;r<5;r++){const bx=sl+(sr-sl)*(.08+r*.21),wd=(9+r%3*4)*Q;for(let y=st;y<rim+60*Q;y+=Q){const u=(y-st)/(rim+60*Q-st),x=bx+(y-st)*.32;for(let x2=x;x2<x+wd*(1+u);x2+=Q){const i=Math.round(x2/Q),j=Math.round(y/Q);if(KRK.by(i,j)<.13*(1-u))px(x2,y,'#7ad8d0');}}}
  /* the trench walls: dark rock rising each side, ragged */
  for(const sd of[-1,1]){for(let y=st;y<g.H+Q;y+=Q){const j=Math.round(y/Q),base=sd<0?sl+(14+7*Math.sin(j*.11)+4*Math.sin(j*.37))*Q:sr-(16+6*Math.sin(j*.13+1)+4*Math.sin(j*.29))*Q;
   if(sd<0){row(sl-8*Q,base,y,'#061016');row(base-Q,base+Q,y,'#123038');}else{row(base,sr+8*Q,y,'#061016');row(base-Q,base+Q,y,'#123038');}}}
  /* the sunken galleon, tilted on the right, half in the dark: hull, a snapped mast, a torn sail */
  {const gx=sr-30*Q,gy=rim+8*Q,hull='#1c2a2e',dk='#101a1e',lt='#2e4448';for(let j=0;j<12;j++){const y=gy+j*Q,a=gx-(30-j*1.2)*Q+j*2*Q,b=gx+(14-j*.6)*Q-j*1*Q;row(a,b,y,j<2?lt:j%4===3?dk:hull);}
   for(let k=0;k<6;k++)px(gx-(22-k*6)*Q,gy+5*Q,'#0a1214');
   for(let j=0;j<34;j++)px(gx-6*Q+j*.35*Q,gy-j*Q,j%7===6?dk:lt);for(let j=0;j<16;j++)row(gx-5*Q+j*.35*Q,gx+(6-j*.3)*Q+j*.35*Q,gy-(30-j)*Q,j%3?'#22383a':'#1a2c2e');}
  /* the floor line at the jar's foot: rocks and coral fans */
  for(let k=0;k<26;k++){const x=sl+(sr-sl)*k/25+(hs(k,3)-.5)*8*Q,y=rim+(4+hs(k,4)*8)*Q,hgt=Math.round(2+hs(k,5)*5);for(let j=0;j<hgt;j++)row(x-(hgt-j)*Q,x+(hgt-j)*Q,y-j*Q+hgt*Q,j===hgt-1?'#1e3a3e':'#0e1e22');
   if(hs(k,6)>.6){const cc=['#c04a6a','#d8704a','#8a4ac0'][k%3];for(let j=0;j<6;j++){px(x+(j%2?1:-1)*j*.5*Q,y-j*Q-hgt*Q+hgt*Q,cc);px(x+(j%2?-1:1)*j*.7*Q,y-j*Q-hgt*Q+hgt*Q,cc);}}}
  F.L.yard={cv,ox,oy,w:w*Q,h:h*Q};return F.L.yard;},
 bg0(c,g,s,t){if(!s.l)return;const F=FXS.B_kraken,Y=F.lay2(g),{Q,sl,sr,rim,fy,x0}=Y,yd=F.yard(g);c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;c.drawImage(yd.cv,yd.ox,yd.oy,yd.w,yd.h);
  /* kelp swaying in the side strips */
  for(const sd of[-1,1])for(let k=0;k<2;k++){const bx=(sd<0?sl+(6+k*9)*Q:sr-(8+k*9)*Q),by=g.bot+6*Q,n=18+k*8;c.fillStyle=k%2?'#1e5a3a':'#17462e';for(let j=0;j<n;j++){const sw=Math.sin(t*.8+j*.27+k+sd)*j*.13*Q;c.fillRect(fq(bx+sw,Q),fq(by-j*Q*3,Q),Q*(j<n-2?2:1),3*Q);}}
  /* the anglerfish on its rock, left side */
  {const an=s.ang||{lit:1,hide:0,gone:0},ax=sl+16*Q-an.gone*40*Q,ay=rim-24*Q+an.hide*7*Q,b='#26222e',d='#121018';c.save();c.beginPath();c.rect(sl-20*Q,Y.st,(g.L-sl)+40*Q,rim-28*Q-Y.st+30*Q);c.clip();
   for(let j=-5;j<=5;j++){const hw=Math.round(Math.sqrt(1-(j/5.6)**2)*8);c.fillStyle=j>2?d:b;c.fillRect(fq(ax-hw*Q,Q),fq(ay+j*Q,Q),hw*2*Q,Q);}
   c.fillStyle='#e8e0d0';for(let k=0;k<5;k++)c.fillRect(fq(ax+(1+k)*Q,Q),fq(ay+(k%2?2:1)*Q,Q),Q,Q); /* teeth */
   c.fillStyle='#f0e080';c.fillRect(fq(ax+3*Q,Q),fq(ay-3*Q,Q),Q,Q);
   const lb=Math.sin(t*2.1)*2*Q,lx=ax+6*Q,ly=ay-11*Q+lb;c.fillStyle=b;for(let j=0;j<7;j++)c.fillRect(fq(ax+j*.8*Q,Q),fq(ay-5*Q-j*Q+lb*j/7,Q),Q,Q);
   if(an.lit>.05){c.globalAlpha=s.p*an.lit*.35;c.fillStyle='#bff4ff';c.fillRect(fq(lx-2*Q,Q),fq(ly-2*Q,Q),5*Q,5*Q);c.globalAlpha=s.p;}c.fillStyle=an.lit>.5?'#eaffff':'#3a4a50';c.fillRect(fq(lx,Q),fq(ly,Q),Q*1.5,Q*1.5);c.restore();
   /* its rock, in front of it (it hides behind this) */for(let j=0;j<9;j++){c.fillStyle=j<1?'#1e3a3e':'#0b171b';c.fillRect(fq(sl+4*Q-j*Q,Q),fq(rim-17*Q+j*Q,Q),(22+j*2)*Q,Q);}}
  /* the fish school: a ribbon of little silver fish weaving across the sky, scattering when an arm slams */
  if(s.fish){const n=s.fish.length;for(const f of s.fish){const u=((f.u+s.fx0)%1),x=sl-10*Q+(sr-sl+20*Q)*u+f.dx,y=fy-40*Q+Math.sin(u*9+f.o*2)*10*Q+f.o*6*Q+f.dy;c.fillStyle='#9ad0d8';c.fillRect(fq(x,Q),fq(y,Q),2*Q,Q);c.fillStyle='#dff8ff';c.fillRect(fq(x+2*Q,Q),fq(y,Q),Q,Q);c.fillStyle='#5a8a98';c.fillRect(fq(x-Q,Q),fq(y-Q,Q),Q,Q);c.fillRect(fq(x-Q,Q),fq(y+Q,Q),Q,Q);}}
  c.restore();},
 /* the jar's floor becomes seabed: sand, shells, a coral, a half-buried anchor (painted once per size) */
 bed(g){const F=FXS.B_kraken,Y=F.lay2(g);if(F.L.bed)return F.L.bed;const{Q}=Y,w=Math.ceil(g.R-g.L),h=16*Q,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),P=(x,y,col)=>{c.fillStyle=col;c.fillRect(x*Q,y*Q,Q,Q);},cw=Math.floor(w/Q);
  for(let i=0;i<cw;i++){const top=Math.round(9+1.5*Math.sin(i*.21)+hs(i,7));for(let j=top;j<16;j++)P(i,j,j===top?'#c8b07a':KRK.by(i,j)<.25?'#8a7448':'#a8905c');}
  for(let k=0;k<7;k++){const i=Math.floor(hs(k,8)*(cw-4))+2,j=Math.round(9+1.5*Math.sin(i*.21))-1;P(i,j,'#f2d8c8');P(i+1,j,'#e8b8a8');P(i,j-1,'#f8e8dc');}
  {const i=Math.floor(cw*.68),b=9;for(let j=0;j<7;j++)P(i,b-j,'#5a646e');P(i-1,b-6,'#5a646e');P(i+1,b-6,'#5a646e');P(i-2,b-1,'#5a646e');P(i+2,b-1,'#5a646e');P(i-3,b-2,'#5a646e');P(i+3,b-2,'#5a646e');P(i,b-7,'#7a848e');}
  {const i=Math.floor(cw*.2);for(let j=0;j<7;j++){P(i+(j%2),9-j,'#d8504a');if(j>2){P(i-2+(j%3),9-j,'#e8705a');P(i+2-(j%2),9-j,'#c04040');}}}
  F.L.bed={cv,w,h};return F.L.bed;},
 /* draws only the box the layer was stamped in this frame */
 blit(c,L,Y){const b=KRK.box(L.G)||L.G.pb;if(!b)return;const Q=Y.Q,w=b[2]-b[0]+1,h=b[3]-b[1]+1;c.drawImage(L.cv,b[0],b[1],w,h,Y.ox+b[0]*Q,Y.oy+b[1]*Q,w*Q,h*Q);},
 back(c,g,s,t){if(!s.l)return;const F=FXS.B_kraken,Y=F.lay2(g);if(F.rt==null)F.render(g,s,s.age);const{Q}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0,a=dead?(dn<2.6?1:Math.max(0,1-(dn-2.6)/.6)):1;
  c.save();c.globalAlpha=s.p*Math.ceil(a*3)/3;c.imageSmoothingEnabled=false;
  const bd=F.bed(g);c.globalAlpha*=sm(s.age/1.2);c.drawImage(bd.cv,g.L,g.bot-bd.h+2*Q);c.globalAlpha=s.p*Math.ceil(a*3)/3;
  F.blit(c,F.L.b,Y);
  /* bubbles from its mantle */
  for(const b of s.bub){c.fillStyle='#bff4ff';const r=b.r*Q,x=fq(b.x,Q),y=fq(b.y,Q);c.fillRect(x,y-r,r,Q);c.fillRect(x-Q,y,Q,r);c.fillRect(x+r,y,Q,r);c.fillRect(x,y+r,r,Q);if(b.r>1){c.fillStyle='#ffffff';c.fillRect(x,y,Q,Q);}}
  c.restore();},
 front(c,g,s,t){if(!s.l)return;const F=FXS.B_kraken,Y=F.lay2(g),{Q}=Y,l=s.l,dead=s.dnt!=null,dn=dead?s.dnt:0,a=dead?(dn<2.6?1:Math.max(0,1-(dn-2.6)/.6)):1;
  c.save();c.globalAlpha=s.p*Math.ceil(a*3)/3;c.imageSmoothingEnabled=false;F.blit(c,F.L.f,Y);
  /* the shifting fruit: washed in the Kraken's colour right now, with a ring of its spots running round it */
  if(l.sf&&!dead){const[x,y,r]=l.sf,cyc=s.p2t!=null?s.age/2.4+4:s.age/7;F.tint(c,x,y,r,cyc,s.age,Q);}
  /* the ink cloud */
  for(const q of s.ink){const u=q.t/2.6,R=q.r;c.fillStyle=u<.5?'#0a0612':'#1a1428';c.globalAlpha=s.p*Math.ceil((1-u)*4)/4*.92;for(let j=-R;j<=R;j+=Q){const hw=Math.sqrt(Math.max(0,1-(j/R)**2))*R*(.85+.15*hs(Math.round((q.y+j)/Q),Math.round(q.x)));c.fillRect(fq(q.x-hw,Q),fq(q.y+j,Q),fq(hw*2,Q),Q);}}
  c.restore();},
 tint(c,x,y,r,cyc,t,Q){const col=KRK.tone(cyc,3),dk=KRK.tone(cyc,1);c.save();c.globalAlpha*=.42;c.fillStyle=col;for(let j=-r;j<=r;j+=Q){const hw=Math.sqrt(Math.max(0,r*r-j*j));c.fillRect(fq(x-hw,Q),fq(y+j,Q),fq(hw*2,Q)||Q,Q);}c.restore();
  c.fillStyle=dk;for(let k=0;k<8;k++){const an=t*2.2+k*Math.PI/4,R=r+Q*1.5;c.fillRect(fq(x+Math.cos(an)*R,Q),fq(y+Math.sin(an)*R,Q),Q,Q);}},
 top(c,g,s,t){if(!s.l)return;const l=s.l,Q=fxBP(g);if(l.hs&&s.dnt==null&&l.hx!=null)FXS.B_kraken.tint(c,l.hx,l.hy,l.hr,s.age/2.4+4,s.age,Q);},
 ev(s,n,o,A,g){if(!s.l||!s.l.p||s.dnt!=null)return;const F=FXS.B_kraken,x0=(g.L+g.R)/2;
  if(n==='kshift'){s.shT=0;s.shX=o.x;s.shY=o.y;s.shS=o.x<x0?-1:1;s.ampT=Math.max(s.ampT||0,.5);}
  if(n==='klock'){s.plT=0;s.ampT=1.3;const Y=F.lay(g);for(let k=0;k<6;k++)F.bubble(s,Y.x0+(Math.random()-.5)*20*Y.Q,Y.fy-36*Y.Q,.8);}
  if(n==='kbig'){s.stT=0;s.flash=1;s.flinch=1;s.plT=null;s.tsT=null;}}
};
})();
