/* Overripe boss scene: Slime Mould (the Creeping Blob). NOT wired into the game yet: see slime-mould-notes.md for the engine, core.js and rogue.js parts.
   Load after fx.js and art/bosses/slime-mould.js. It adds the arena (ARENA.B_slime), the scene (FXS.B_slime), FXBD.slime (3.6 s defeat)
   and slimeMove(), where the blob crawls (shared by the engine and the viewer).
   Who it is: a greedy old tree stump that the slime mould has been eating for years, and it has come to like it. It walks in along the rim
   off a dead branch, turns to face you and watches your fruit with glowing eyes. A slime thread runs from its left hand down to the blob
   in your jar, and another from its mould-covered crown to the end of your score bar. When a merge lands under the blob it yanks the thread,
   a glob of your score runs up into its hand and it chomps it, squinting with pleasure. The mould on it spreads as your score climbs.
   Phase 2: it roars with its arms up, the jar shakes, the mould bursts over it, spores puff from its crown, its eyes burn red.
   Beaten: it gasps, the mould dries to tan and flakes away, its eyes go out and it sinks behind the rim.
   The forest has a life of its own: an owl on a dead branch watches it and flies off when it roars, fireflies scatter from every steal,
   glowing mushrooms pulse at the foot of the trees, slime veins climb the inside of your jar as the mould grows.
   Live state (engine fxLv): B_slime:{p,ph,done,on,pg,st,bl:[{x,y,r}],hb:[x,y,w,h],hx,hy,hr}
     pg   your jar score / the target (the mould grows with it)
     st   points the blob has stolen / the target (the crust on your bar thickens with it)
     bl   the blobs, world px: one, two in phase 2 (the engine owns where they go, see slimeMove; here they crawl there)
     hb   the score bar's box on screen, as for The Leech; hx,hy,hr the held fruit (its eyes follow it)
   Event: fx.ev('slime',{x,y,r,h}) on a merge under a blob, h = the points it took.
   Smooth like the Leech and the Kraken: nothing is a fixed frame. The stump, the blob and both threads are rebuilt every frame on the boss
   grid from curves that ease between poses (back, front and top layers, so they run at the full frame rate). The forest is cached. */
(function(){
if(typeof FXS==='undefined'||typeof SMK==='undefined')return;
ARENA.B_slime={sky:['#0a1410','#1c2e20'],gr:'#0c120a',wx:'spores',wn:.5,wc:['#ffd43b','#e09600','#fff6b8'],dk:.18,jar:['#5a6a1e',.08],vg:.55};
if(typeof FXBD!=='undefined')FXBD.slime=3.6;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},lerp=(a,b,u)=>a+(b-a)*u,
 hs=SMK.hs,mixF=(A,B,u)=>A.map((p,k)=>[lerp(p[0],B[k][0],u),lerp(p[1],B[k][1],u)]),qn=(v,n)=>Math.round(v*n)/n;
/* the stump is drawn like the game's other sprites: its pose is snapped to a few drawn steps and redrawn only on its own frame clock
   (10 frames a second, 12 in phase 2), so its outline holds still between frames and moves on whole pixels */
const snap=o=>{o.bob=Math.round(o.bob);o.br=o.br>.5?1:0;o.lean=Math.round(o.lean*2.25)/2.25;o.lx=qn(o.lx,2);o.ly=qn(o.ly,2);o.lid=qn(o.lid,2);o.lidB=qn(o.lidB,2);
 o.ang=qn(o.ang,3);o.mo=qn(o.mo,3);o.smile=qn(o.smile,3);o.L=qn(o.L,12);o.dry=qn(o.dry,3);o.t=Math.floor(o.t*2)/2;o.sink=Math.round(o.sink||0);
 for(const k of['l','r'])o.legs[k]=o.legs[k].map(Math.round);o.arms={l:o.arms.l.map(q=>q.map(Math.round)),r:o.arms.r.map(q=>q.map(Math.round))};return o;};
/* arm poses, shoulder to hand, in cells from the base middle (left arm; mir() gives the right one) */
const AR={hang:[[-10,-20],[-15.5,-17],[-17.5,-11]],walkF:[[-10,-20],[-14,-15],[-12.5,-9.5]],walkB:[[-10,-20],[-16.5,-18],[-20,-14]],
 reach:[[-10,-21],[-17.5,-21],[-25,-17.5]],yank:[[-10,-20],[-14.5,-13.5],[-7.5,-12]],up:[[-10,-21],[-16,-28],[-17.5,-36]],claw:[[-10,-20],[-17,-21],[-20,-16]],
 shock:[[-10,-21],[-17,-24],[-21.5,-29]],droop:[[-10,-19],[-12.8,-12],[-13.2,-4.5]]};
const mir=P=>P.map(q=>[-q[0],q[1]]);
FXS.B_slime={
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=typeof BSKY!=='undefined'?BSKY:.7,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,
   rim=fq(fxRim(g),Q),ox=fq(sl-8*Q,Q),oy=fq(st,Q),gw=Math.ceil((sr-sl+16*Q)/Q),gh=Math.ceil((g.bot+24*Q-oy)/Q);
  return{Q,z,sl,sr,st,rim,ox,oy,gw,gh,k:W+'x'+H+':'+Q+':'+Math.round(sl)};},
 lay2(g){const F=FXS.B_slime,Y=F.lay(g);if(!F.L||F.L.k!==Y.k){const mk=()=>{const G=SMK.grid(Y.gw,Y.gh),cv=document.createElement('canvas');cv.width=Y.gw;cv.height=Y.gh;
    return{G,cv,x:cv.getContext('2d'),img:new ImageData(Y.gw,Y.gh)};};F.L={k:Y.k,b:mk(),f:mk(),t:mk(),yard:null,veins:null,vtree:null,mush:null};}return Y;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_slime,Y=F.lay(g),{Q,rim}=Y,K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age;
  if(s.x==null){Object.assign(s,{x:Y.sl-22*Q,gp:0,v:0,wa:0,lx:.8,ly:.3,lean:0,bk:2.5,blT:9,L:.2,e2:0,stT:null,ch:0,happy:0,gl:[],blobs:[],crL:0,thr:0,thr2:0,
    par:[],ff:null,owl:{sh:0,fly:0,bl:9,bk:3},shk:0,pop:0});}
  /* where it stands: a rim spot on the right; it walks in off the dead branch on the left, then turns to face you */
  const spot=typeof fxRX==='function'?fxRX('B_slime',.8,150,g):g.L+(g.R-g.L)*.8,x0=Y.sl-22*Q,WK=2.3,px=s.x;
  if(a<WK&&!dead){const u=a/WK;s.x=x0+(spot-x0)*(1-Math.pow(1-u,1.7));}else s.x=ez(s.x,spot,5,dt);
  s.v=ez(s.v,Math.abs(s.x-px)/Math.max(dt,1e-4)/(55*Q),10,dt);s.gp+=Math.abs(s.x-px)/(8.5*Q)*Math.PI;s.wa=cl(s.v*1.6,0,1);
  /* its eyes and lean follow your held fruit */
  const hx=l.hx!=null?l.hx:g.W/2,hy=l.hy!=null?l.hy:rim-20,eyY=rim-19.5*Q;
  const tlx=a<2.2&&!dead?.85:cl((hx-s.x)/(g.W*.3),-1,1),tly=a<2.2&&!dead?.2:cl((hy-eyY)/(30*Q),-1,1);s.lx=ez(s.lx,tlx,6,dt);s.ly=ez(s.ly,tly,6,dt);
  s.lean=ez(s.lean,(a<2.3?.5*s.wa:0)+.3*Math.sin(a*.55)+s.lx*.25,4,dt);
  s.bk-=dt;if(s.bk<0){s.blT=0;s.bk=2.4+Math.random()*3;}s.blT+=dt;
  /* the mould spreads with your score and bursts over it in phase 2 */
  s.L=ez(s.L,p2?.9:.2+.5*cl(l.pg||0,0,1),p2?2.2:1.1,dt);
  if(p2&&s.p2t>.25)s.e2=ez(s.e2,1,4,dt);
  if(s.stT!=null){s.stT+=dt;if(s.stT>1.05)s.stT=null;}
  /* the blobs crawl toward the engine's spots */
  const bl=l.bl||[];while(s.blobs.length<bl.length){const q=bl[s.blobs.length],o=s.blobs[0];s.blobs.push({x:o?o.x:q.x,y:o?o.y:q.y,r:o?o.r*.5:0,vx:0,vy:0,sd:s.blobs.length*3.7});}
  s.blobs.forEach((b,i)=>{const q=bl[i],ox=b.x,oy=b.y;if(!q){b.r=ez(b.r,0,4,dt);return;}b.x=ez(b.x,q.x,1.5,dt);b.y=ez(b.y,q.y,1.5,dt);b.r=ez(b.r,q.r*(dead?.85:1),2,dt);
   b.vx=ez(b.vx,(b.x-ox)/Math.max(dt,1e-4)/(40*Q),6,dt);b.vy=ez(b.vy,(b.y-oy)/Math.max(dt,1e-4)/(40*Q),6,dt);});
  /* the threads shoot out once it has arrived: hand to blob, crown to your score bar */
  if(!dead){if(a>2.6)s.thr=ez(s.thr,1,5,dt);if(a>3)s.thr2=ez(s.thr2,1,4,dt);}
  /* stolen score: globs run up the thread to its hand, and it chomps each one */
  for(const q of s.gl)q.u+=dt*1.15;if(s.gl.some(q=>q.u>=1)){s.ch=.75;s.happy=1.3;}s.gl=s.gl.filter(q=>q.u<1);
  s.ch=Math.max(0,s.ch-dt);s.happy=Math.max(0,s.happy-dt);
  s.crL=ez(s.crL,Math.min(3.4,(l.st||0)*24),3,dt);
  /* phase 2: it roars, the jar shakes, spores burst from its crown */
  if(p2&&!dead){if(s.p2t>.3&&!s.shk){s.shk=1;if(!(typeof RMO!=='undefined'&&RMO)&&A){if(A.shakeJar)A.shakeJar(2.6*K,.55);else{A.jsA=2.6*K;A.jsT=.55;}}}
   if(s.p2t>.55&&!s.pop){s.pop=1;for(let k=0;k<26;k++)F.spore(s,s.x+(Math.random()-.5)*20*Q,rim-36*Q,1);}
   if(Math.random()<dt*.5)F.spore(s,s.x+(Math.random()-.5)*16*Q,rim-35*Q,.4);}
  /* beaten: flakes of dried mould fall away */
  if(dead){const d=s.dnt;if(d>1.5&&d<2.7&&Math.random()<dt*28)s.par.push({k:'f',x:s.x+(Math.random()-.5)*24*Q,y:rim-(6+Math.random()*28)*Q,vx:(Math.random()-.5)*20,vy:-10,g:160,t:0,T:1.2});}
  /* drips off its fingers and the corners of its mouth */
  if(!dead&&a>2.4&&Math.random()<dt*(s.ch>0?3:.9)){const sd=Math.random()<.5?-1:1,hand=Math.random()<.5;s.par.push({k:'d',x:s.x+sd*(hand?17.5:3.5)*Q,y:rim-(hand?10:12)*Q,vx:0,vy:0,g:220,t:0,T:1.1,hang:.35+Math.random()*.4});}
  for(const q of s.par){q.t+=dt;if(q.hang&&q.t<q.hang)continue;q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.k==='s')q.vx+=Math.sin(q.t*3+q.y)*12*dt;}
  s.par=s.par.filter(q=>q.t<q.T);
  F.life(s,g,Y,dt);s.rt=null;},
 spore(s,x,y,v){s.par.push({k:'s',x,y,vx:(Math.random()-.5)*60*v,vy:-(40+Math.random()*70)*v,g:-6,t:0,T:1.6+Math.random()*1.2});},
 life(s,g,Y,dt){const{Q,sl,sr,rim,st}=Y,dead=s.dnt!=null,p2=s.p2t!=null;
  if(!s.ff){s.ff=[];for(let k=0;k<11;k++){const side=k%3;s.ff.push({hx:side===0?sl+(4+Math.random()*8)*Q:side===1?sr-(4+Math.random()*8)*Q:g.L+(g.R-g.L)*(.1+Math.random()*.5),
    hy:side===2?st+(30+Math.random()*25)*Q:rim+(Math.random()*120-40)*Q,ph:Math.random()*9,kx:0,ky:0,gone:0});}}
  for(const f of s.ff){f.kx=ez(f.kx,0,.8,dt);f.ky=ez(f.ky,0,.8,dt);f.gone=ez(f.gone,p2&&!dead?1:0,p2?1.2:.6,dt);}
  const o=s.owl;o.sh=Math.max(0,o.sh-dt);o.bk-=dt;if(o.bk<0){o.bl=0;o.bk=2+Math.random()*4;}o.bl+=dt;
  if(p2&&!dead&&s.p2t>.35)o.fly+=dt;if(dead&&o.fly>0)o.fly=Math.max(0,o.fly-dt*.8);},
 /* its pose right now, as options for SMK.stump, in cells */
 now(g,Y,s){const a=s.age,dead=s.dnt!=null,p2=s.p2t!=null,dn=dead?s.dnt:0,t=a;
  let L=AR.hang.map(q=>q.slice()),R=mir(AR.hang),fl=.5,fr=.5;const mixP=(A,B,u)=>mixF(A,B,Math.round(cl(u,0,1)*2)/2);
  const o={t,phi:0,bob:0,br:.5+.5*Math.sin(t*(p2?2.6:1.7)),lean:s.lean,lx:s.lx,ly:s.ly,lid:0,lidB:0,ang:0,mo:0,smile:.15,L:s.L,dry:0,legs:{l:[-6,0],r:[6,0]}};
  /* the walk: a waddle on its roots with the arms swinging, turned toward where it is going */
  const wa=s.wa>.25?1:0;if(wa){const gp=Math.floor(s.gp/(Math.PI/2))*(Math.PI/2),sw=Math.round(Math.sin(gp));
   o.legs={l:[-6+3.4*wa*Math.sin(gp),-Math.max(0,Math.cos(gp))*2.6*wa],r:[6+3.4*wa*Math.sin(gp+Math.PI),-Math.max(0,Math.cos(gp+Math.PI))*2.6*wa]};
   o.bob=wa*(.45+.45*Math.cos(2*gp));
   L=mixP(L,sw>0?AR.walkF:AR.walkB,wa*Math.abs(sw));R=mixP(R,mir(sw>0?AR.walkB:AR.walkF),wa*Math.abs(sw));}
  {const ph=dead?0:a<2.15?.5:.5*(1-sm((a-2.15)/.6));o.phi=ph>.41?.5:ph>.23?.32:ph>.07?.15:0;} /* the turn: four drawn frames */
  if(a>2.2&&a<2.9&&!dead)o.bob-=Math.sin(sm((a-2.2)/.7)*Math.PI)*.9;
  if(s.blT<.24)o.lid=s.blT<.08||s.blT>.16?.5:1;
  /* stealing: the left hand lunges for the thread and yanks it back to its mouth, with a greedy squint */
  if(s.stT!=null){const u=s.stT,P1=mixP(L,AR.reach,sm(u/.22)),P2=mixP(P1,AR.yank,sm((u-.25)/.3));L=mixP(P2,AR.hang,sm((u-.62)/.43));fl=u<.25?1:u<.62?0:.5;
   o.lidB=.55*Math.sin(cl(u/1.05,0,1)*Math.PI);o.smile=.5;o.ang=.35;o.mo=.55*Math.sin(cl((u-.25)/.45,0,1)*Math.PI);o.lean-=.25*Math.sin(cl(u/.5,0,1)*Math.PI);}
  if(s.ch>0){const u=1-s.ch/.75;o.mo=Math.max(o.mo,.5*Math.abs(Math.sin(u*Math.PI*3.5))*(1-u*.3));o.bob+=.4*Math.abs(Math.sin(u*Math.PI*3.5));}
  if(s.happy>0){const h=Math.min(1,s.happy*2);o.lidB=Math.max(o.lidB,.6*h);o.smile=lerp(o.smile,.9,h);}
  /* phase 2: it roars with its arms up, then stays angry with its claws half raised */
  if(p2){const u=s.p2t,up=sm(u/.3)*(1-sm((u-1)/.4));L=mixP(mixP(L,AR.claw,sm((u-.9)/.5)),AR.up,up);R=mixP(mixP(R,mir(AR.claw),sm((u-.9)/.5)),mir(AR.up),up);
   o.ang=lerp(o.ang,1,sm(u/.3));o.mo=Math.max(o.mo,up*(.85+.15*Math.sin(u*40)),.12);o.smile=lerp(o.smile,.35,sm(u/.5));fl=fr=up>.5?1:.7;
   o.bob+=up*1.2;o.lean+=Math.sin(u*31)*.25*up;}
  /* beaten: a gasp with arms flung out, the mould dries and flakes, its eyes go out, arms droop, it sinks behind the rim */
  if(dead){const sh=sm(dn/.15)*(1-sm((dn-.45)/.6)),dr=sm((dn-.6)/1.1);L=mixP(mixP(L,AR.droop,dr),AR.shock,sh);R=mixP(mixP(R,mir(AR.droop),dr),mir(AR.shock),sh);
   o.mo=lerp(.25,.75,sh);o.ang=-1;o.smile=-.6;o.lid=Math.max(o.lid,sm((dn-1.4)/.6)*.95);o.lidB=0;fl=fr=sh>.3?1:.2;
   o.dry=cl((dn-.4)/1.1,0,1)+cl((dn-1.55)/1,0,1);o.bob+=sh*1.2;o.lean=lerp(o.lean,0,sm(dn/.6))+Math.sin(dn*45)*.18*(1-sm((dn-1.5)/.5));
   o.sink=Math.pow(cl((dn-2.1)/1.3,0,1),1.8)*52;}
  o.arms={l:L,r:R};o.fl=fl;o.fr=fr;return o;},
 /* stamp and paint all three layers for this frame */
 render(g,s){const F=FXS.B_slime,Y=F.lay2(g),{Q,ox,oy,rim}=Y,Lb=F.L.b,Lf=F.L.f,Lt=F.L.t,dead=s.dnt!=null,dn=dead?s.dnt:0,t=s.age,p2=s.p2t!=null,C=(x,y)=>[(x-ox)/Q,(y-oy)/Q];
  SMK.clear(Lf.G);SMK.clear(Lt.G);
  /* the stump: a new drawn frame only when its frame clock ticks */
  const FPS=p2?12:10,sf=Math.floor(t*FPS),rr=Math.round((rim-oy)/Q);let o=s.so;
  if(s.sf!==sf||!o||s.sk!==F.L.k){s.sf=sf;s.sk=F.L.k;o=s.so=snap(F.now(g,Y,s));s.sci=Math.round((s.x-ox)/Q);o.clip=rr;
   SMK.clear(Lb.G);if(!(dead&&dn>3.5))SMK.stump(Lb.G,s.sci,rr+o.sink,o);SMK.outline(Lb.G);
   SMK.paint(Lb.G,Lb.img,{t:sf/FPS,sp:p2?6.5:3.2,e2:s.e2,dim:dead?qn(sm((dn-.5)/1.1),3):0,dry:dead?qn(cl((dn-.4)/1.1,0,1),3):0,mat:255});
   const bb=SMK.box(Lb.G)||Lb.G.pb;if(bb)Lb.x.putImageData(Lb.img,0,0,bb[0],bb[1],bb[2]-bb[0]+1,bb[3]-bb[1]+1);}
  const ci=s.sci,cj=rr+o.sink;
  const hl=o.arms.l[2],hand=[ox+(ci+hl[0]-1)*Q,oy+(cj+hl[1]-o.bob+1)*Q],crown=[ox+(ci-3+o.lean*2.2)*Q,oy+(cj+SMK.YT-o.bob-3)*Q];s.hand=hand;
  const dry=dead?cl((dn-.4)/1.1,0,1):0;
  s.blobs.forEach(b=>{if(b.r<Q)return;const[cx,cy]=C(b.x,b.y);SMK.blob(Lf.G,Math.round(cx),Math.round(cy),qn(b.r/Q,2),{t:Math.floor(t*10)/10*(p2?1.6:1),sd:b.sd,vx:qn(b.vx,4),vy:qn(b.vy,4),dry:qn(dry,3)});});
  const b0=s.blobs[0];
  if(b0&&b0.r>Q*3&&s.thr>.02&&!(dead&&dn>1.1)){const A0=C(hand[0],hand[1]),B0=C(b0.x,b0.y-b0.r*.3);
   if(!dead){const e=sm(s.thr),Bx=[lerp(A0[0],B0[0],e),lerp(A0[1],B0[1],e)];SMK.thread(Lf.G,A0,Bx,{sag:6*e,r0:1.15,r1:.85,t,wob:1.2,gl:s.gl.map(q=>1-q.u),p:22});}
   else if(dn<.35)SMK.thread(Lf.G,A0,B0,{sag:6,r0:1.15,r1:.85,t,wob:.4,p:22});
   else{const u=sm((dn-.35)/.6),mx=(A0[0]+B0[0])/2,my=(A0[1]+B0[1])/2+3;/* it snaps in the middle and both ends whip back */
    SMK.thread(Lf.G,A0,[lerp(mx,A0[0],u),lerp(my,A0[1],u)+5*(1-u)],{sag:2,r0:1.1,r1:.7,t,p:22});SMK.thread(Lf.G,B0,[lerp(mx,B0[0],u),lerp(my,B0[1],u)+7*(1-u)],{sag:2,r0:1,r1:.6,t,p:22});}}
  const l=s.l,sw=g.sw||((x,y)=>[x,y]);
  if(s.thr2>.02&&!(dead&&dn>1.2)){const hb=l.hb||[54,26,g.W-158,20],[bx,by]=sw(hb[0]+hb[2]*cl(l.pg||0,.04,.96),hb[1]+hb[3]*.7),A1=C(crown[0],crown[1]),B1=C(bx,by),e=sm(s.thr2)*(dead?1-sm((dn-.35)/.7):1);
   if(e>.02)SMK.thread(Lt.G,A1,[lerp(A1[0],B1[0],e),lerp(A1[1],B1[1],e)],{sag:9*e,r0:1.05,r1:.7,t:t*.8+1,wob:1.6,p:22});
   const fr=(1.6+s.crL*1.5)*(dead?1-sm((dn-.3)/.9):1);if(s.crL>.05&&fr>.6)SMK.fan(Lt.G,B1[0],B1[1]-.5,fr,t);}
  const sp=p2?6.5:3.2,e2=s.e2,dim=dead?sm((dn-.5)/1.1):0;
  for(const[Lx,mat]of[[Lf,205],[Lt,255]]){SMK.outline(Lx.G);SMK.paint(Lx.G,Lx.img,{t,sp,e2,dim,dry,mat});const b=SMK.box(Lx.G)||Lx.G.pb;if(b)Lx.x.putImageData(Lx.img,0,0,b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1);}
  s.rt=s.age;},
 blit(c,L,Y){const b=SMK.box(L.G);if(!b)return;const Q=Y.Q,w=b[2]-b[0]+1,h=b[3]-b[1]+1;c.drawImage(L.cv,b[0],b[1],w,h,Y.ox+b[0]*Q,Y.oy+b[1]*Q,w*Q,h*Q);},
 ready(g,s){const F=FXS.B_slime;F.lay2(g);if(s.rt!==s.age)F.render(g,s);},
 /* the forest: painted once at one pixel a cell */
 yard(g){const F=FXS.B_slime,Y=F.lay2(g);if(F.L.yard)return F.L.yard;const{Q,sl,sr,st,rim}=Y,ox=fq(sl-8*Q,Q),oy=fq(st,Q),w=Math.ceil((sr-sl+16*Q)/Q)+1,h=Math.ceil((g.H-st+8)/Q)+1,
   cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),by=SMK.by,vn=SMK.vn;
  const Rw=y=>Math.floor((y-oy)/Q),Cc=x=>Math.floor((x-ox)/Q),rr=Rw(rim),jl=Cc(g.L),jr=Cc(g.R),bt=Rw(g.bot);
  const px=(i,j,col)=>{c.fillStyle=col;c.fillRect(i,j,1,1);},row=(i0,i1,j,col)=>{if(i1>i0){c.fillStyle=col;c.fillRect(i0,j,i1-i0,1);}};
  /* sky: deep green-black, lighter toward the misty treeline, dithered between bands */
  const SK=['#04080a','#071010','#0b1814','#102018','#16291d','#1d3322'];
  for(let j=0;j<h;j++){const u=cl((j-4)/(rr-6),0,1)*(SK.length-1),k=Math.floor(u),f=u-k;for(let i=0;i<w;i++)px(i,j,SK[Math.min(SK.length-1,k+(by(i,j)<f?1:0))]);}
  for(let k=0;k<40;k++){const i=Math.floor(hs(k,3)*w),j=Math.floor(8+hs(k,5)*(rr-30));px(i,j,hs(k,7)>.7?'#c8d8b0':'#5a6a50');}
  /* a sickly yellow-green moon with a dithered halo */
  const mx=Math.round(w*.27),my=rr-40,mr=6;
  for(let j=-16;j<=16;j++)for(let i=-16;i<=16;i++){const d=Math.hypot(i,j);if(d<=mr){const sh=(i+j*.6)>3.5,cr=vn(i*.6+mx,j*.6)>.68;px(mx+i,my+j,sh?'#b4c07a':cr?'#c8d08c':'#e2eaae');}
   else if(d<mr+3&&by(mx+i,my+j)<.55*(1-(d-mr)/3))px(mx+i,my+j,'#3e4c30');else if(d<15&&by(mx+i,my+j)<.18*(1-(d-mr)/9))px(mx+i,my+j,'#2c3a26');}
  /* far pines on a ridge, mist, nearer pines darker */
  const pine=(cx,base,ht,col,wd)=>{for(let q=0;q<ht;q++){const tier=(q%5)/5,hw=Math.max(0,Math.round(wd*(1-q/ht)*(1-.35*tier)));row(cx-hw,cx+hw+1,base-q,col);}row(cx,cx+1,base-ht,col);};
  for(let i=-4;i<w+4;i+=5){const b=rr-12+Math.round(2*Math.sin(i*.09)+1.5*Math.sin(i*.23));pine(i+Math.round(hs(i,1)*3),b+Math.round(hs(i,2)*3),9+Math.round(hs(i,4)*7),'#0e1d16',3.2);}
  for(let j=rr-14;j<rr-2;j++)for(let i=0;i<w;i++){const d=Math.abs(j-(rr-8))/6;if(by(i,j)<(.32-.25*d))px(i,j,'#2a4030');}
  for(let i=-6;i<w+6;i+=8){const b=rr-2+Math.round(hs(i,9)*4),ht=16+Math.round(hs(i,8)*14);pine(i+Math.round(hs(i,6)*5),b,ht,'#08130d',5.5);}
  /* dark mossy ground, where the jar stands */
  for(let j=rr-1;j<h;j++)for(let i=0;i<w;i++){const u=(j-rr)/(h-rr);px(i,j,by(i,j)<.25+u*.5?'#060c08':'#0a140c');}
  for(let i=0;i<w;i++){const j=bt+2-Math.round(hs(i,11)*2);row(i,i+1,j,'#14261a');if(hs(i,12)>.6)px(i,j-1,'#1e3a22');}
  /* the dead tree on the left: twisted trunk, the branch it walks in along (at the rim), the owl's branch, slime on the bark */
  const tl=Math.max(2,jl-9);
  for(let j=0;j<h;j++){const wb=Math.round(1.5*Math.sin(j*.11)),x0=tl+wb-3,x1=tl+wb+4+(j>bt-6?Math.round((j-bt+6)*.6):0);for(let i=x0;i<x1;i++){const u=(i-x0)/(x1-x0);px(i,j,u<.2?'#2a1c12':u<.55?'#3a2818':u<.8?'#2e2014':'#1a110a');}
   if(hs(j,21)>.8)px(x0+1+Math.floor(hs(j,22)*3),j,'#140c06');}
  const branch=(j0,i1,th,droop)=>{for(let i=tl;i<i1;i++){const u=(i-tl)/(i1-tl),jj=j0+Math.round(droop*u*u),tk=Math.max(1,Math.round(th*(1-u*.6)));for(let q=0;q<tk;q++)px(i,jj+q,q===0?'#4a3420':q===tk-1?'#1a110a':'#33231a');}};
  branch(rr-1,jl+3,3,1);branch(rr-31,jl+18,3,-2);branch(rr-52,jl+7,2,-3);
  for(let k=0;k<60;k++){const j=Math.floor(hs(k,31)*h),i=tl-2+Math.floor(hs(k,32)*7);if(hs(k,33)>.45)px(i,j,hs(k,34)>.5?'#d8a810':'#8a6a08');}
  /* the right: a big pine trunk at the edge; mushrooms at the foot of both trees */
  const tr=Math.min(w-3,jr+8);for(let j=0;j<h;j++)for(let i=tr-3;i<tr+5;i++){const u=(i-tr+3)/8;px(i,j,u<.25?'#2a1c14':u<.6?'#20160f':'#140d08');}
  F.L.mush=[[tl+4,bt+1,1],[tl+7,bt+2,0],[jl-2,bt+1,0],[tr-4,bt+1,1],[tr-7,bt+2,0],[jr+3,bt+1,0],[tl+5,rr-2,0]];
  for(const[i,j,big]of F.L.mush){const r=big?2:1;row(i,i+1,j,'#cfd8c0');row(i,i+1,j-1,'#cfd8c0');for(let q=-r;q<=r;q++)row(i-r-1+Math.abs(q),i+r+2-Math.abs(q),j-2-(r-Math.abs(q)),'#5ad0b0');px(i-r+1,j-3,'#bff8e8');}
  return F.L.yard={cv,ox,oy,w,h};},
 bg0(c,g,s,t){if(!s.l)return;const F=FXS.B_slime,Y=F.lay2(g),{Q}=Y,yd=F.yard(g),a=s.age;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  c.drawImage(yd.cv,yd.ox,yd.oy,yd.w*Q,yd.h*Q);
  const cell=(x,y,col)=>{c.fillStyle=col;c.fillRect(fq(x,Q),fq(y,Q),Q,Q);};
  /* glowing mushrooms pulse slowly */
  for(const[i,j,big]of F.L.mush||[]){const x=yd.ox+i*Q,y=yd.oy+(j-2)*Q,p=.5+.5*Math.sin(a*1.3+i);if(p<.35)continue;c.globalAlpha=s.p*(p>.75?.5:.28);const r=(big?4:3)*Q;
   for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[-.7,-.7],[.7,-.7]])cell(x+dx*r,y+dy*r,'#5ad0b0');}
  /* fireflies drift and blink, scatter from a steal, flee from the roar */
  for(const f of s.ff||[]){if(f.gone>.97)continue;const x=f.hx+Math.sin(a*.6+f.ph)*14*Q+f.kx,y=f.hy+Math.sin(a*.45+f.ph*1.7)*8*Q+f.ky-f.gone*80*Q;
   if(Math.sin(a*2.2+f.ph*3)<-.3)continue;c.globalAlpha=s.p*(1-f.gone);cell(x,y,'#f4ff8a');c.globalAlpha=s.p*(1-f.gone)*.35;cell(x-Q,y,'#c8e040');cell(x+Q,y,'#c8e040');cell(x,y-Q,'#c8e040');cell(x,y+Q,'#c8e040');}
  c.globalAlpha=s.p;F.owl(c,g,s,Y,yd);c.restore();},
 /* the owl on its branch: it watches the stump, goes wide-eyed at a steal, flies off when the stump roars */
 owl(c,g,s,Y,yd){const o=s.owl,Q=Y.Q,jl=Math.floor((g.L-yd.ox)/Q),tl=Math.max(2,jl-9),bx=yd.ox+(tl+13)*Q,byy=Y.rim-32*Q,fl=o.fly,a=s.age,
   x=bx-fl*fl*60*Q-fl*30*Q,y=byy-fl*70*Q;if(fl>2.2)return;
  const P=(i,j,col)=>{c.fillStyle=col;c.fillRect(fq(x+i*Q,Q),fq(y+j*Q,Q),Q,Q);},Rw=(i0,i1,j,col)=>{c.fillStyle=col;c.fillRect(fq(x+i0*Q,Q),fq(y+j*Q,Q),(i1-i0)*Q,Q);};
  const B='#4a3a2a',D='#2a2018',E='#7a6248';
  if(fl>0){const up=Math.sin(a*22)>0;Rw(-2,3,-1,B);Rw(-2,3,0,B);Rw(-1,2,1,D);if(up){Rw(-6,-2,-3,B);Rw(3,7,-3,B);Rw(-5,-2,-2,D);Rw(3,6,-2,D);}else{Rw(-6,-2,1,B);Rw(3,7,1,B);}P(-1,-1,'#ffd23a');P(1,-1,'#ffd23a');return;}
  for(let j=-3;j<=4;j++){const hw=j<-1?2:j<3?3:2;Rw(-hw,hw+1,j,j>0?E:B);}Rw(-2,3,5,D);P(-1,6,'#c8a040');P(1,6,'#c8a040');
  for(let j=0;j<4;j++){P(-3,j,D);P(3,j,D);}
  Rw(-3,4,-6,B);Rw(-3,4,-5,B);Rw(-3,4,-4,B);P(-3,-7,B);P(3,-7,B);
  const lk=s.x>bx+20*Q?1:0,wide=o.sh>0,bl=o.bl<.15;
  for(const sd of[-1,1]){const ex=sd*1.5-.5;if(bl){Rw(ex,ex+2,-5,D);continue;}c.fillStyle='#ffd23a';c.fillRect(fq(x+ex*Q,Q),fq(y-6*Q,Q),Q*2,Q*2);
   c.fillStyle='#120a04';if(wide)c.fillRect(fq(x+(ex+.5)*Q,Q),fq(y-5.5*Q,Q),Q,Q);else c.fillRect(fq(x+(ex+lk)*Q,Q),fq(y-5*Q,Q),Q,Q);}
  P(0,-4,'#c8a040');},
 /* the jar: slime veins climb the inside of the glass from its corners as the mould grows (cached, grown in 24 steps) */
 veins(g,lv){const F=FXS.B_slime,Y=F.lay2(g),Q=Y.Q,st=Math.round(cl(lv,0,1)*24),k='v'+st;if(F.L.veins&&F.L.veins.k===k)return F.L.veins;
  const w=Math.ceil((g.R-g.L)/Q),h=Math.ceil((g.bot-Y.rim)/Q);
  if(!F.L.vtree){const cells=[];let sd=17;const r=()=>(sd=(sd*1664525+1013904223)>>>0)/4294967296;
   const walk=(x,y,dx,dy,b0,len,dep)=>{for(let q=0;q<len;q++){cells.push([Math.round(x),Math.round(y),b0+q/len*.5,dep]);x+=dx+(r()-.5)*.9;y+=dy+(r()-.5)*.5;dx*=.98;
     if(dep<2&&r()<.06)walk(x,y,dx+(r()-.5)*1.2,dy*.8,b0+q/len*.5,len*.45,dep+1);}};
   for(let n=0;n<4;n++)walk(n%2?w-1:0,h-1,(n%2?-1:1)*(.3+r()*.4),-.8,n*.08,h*.55,0);
   for(let n=0;n<3;n++)walk(w*(.2+n*.3),0,(r()-.5)*.6,.7,.25+n*.1,h*.35,0);
   F.L.vtree=cells;}
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),lim=st/24;
  for(const[i,j,b,dep]of F.L.vtree){if(b>lim||i<0||i>=w)continue;x.fillStyle=lim-b<.04?'#fff29a':dep?'#c89a10':'#e8b81a';x.fillRect(i,j,dep?1:2,1);}
  return F.L.veins={k,cv,w,h};},
 back(c,g,s,t){if(!s.l)return;const F=FXS.B_slime,Y=F.lay2(g);F.ready(g,s);const{Q,rim}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0;
  c.save();c.imageSmoothingEnabled=false;
  const V=F.veins(g,(s.L-.15)/.83),va=s.p*.42*(dead?1-sm((dn-.6)/1.5):sm((s.age-2.4)/1.5));if(va>0){c.globalAlpha=va;c.drawImage(V.cv,g.L,rim,V.w*Q,V.h*Q);}
  c.globalAlpha=s.p;F.blit(c,F.L.b,Y);
  for(const q of s.par){const u=q.t/q.T,hang=q.hang&&q.t<q.hang;c.fillStyle=q.k==='d'?(hang?'#ffd632':'#dcac0c'):q.k==='s'?(u<.5?'#ffd060':'#e8961a'):'#b0a07e';
   c.globalAlpha=s.p*(u>.7?Math.ceil((1-u)/.3*3)/3:1);const x=fq(q.x,Q),y=fq(q.y,Q);c.fillRect(x,y,Q,hang?Math.ceil(q.t/q.hang*2+1)*Q:Q);}
  c.restore();},
 front(c,g,s,t){if(!s.l)return;const F=FXS.B_slime,Y=F.lay2(g);F.ready(g,s);c.save();c.imageSmoothingEnabled=false;c.globalAlpha=s.p;F.blit(c,F.L.f,Y);c.restore();},
 top(c,g,s,t){if(!s.l)return;const F=FXS.B_slime,Y=F.lay2(g);F.ready(g,s);c.save();c.imageSmoothingEnabled=false;c.globalAlpha=s.p;F.blit(c,F.L.t,Y);c.restore();},
 ev(s,n,o,A,g){if(n!=='slime'||!s.l||!s.l.p||s.dnt!=null)return;s.stT=0;s.gl.push({u:0});if(s.owl)s.owl.sh=1.2;
  if(A&&A.burst)A.burst(o.x,o.y,['#ffd632','#dcac0c','#fff29a'],10,{v:110,vy:-60,T:.6});
  for(const f of s.ff||[]){const dx=f.hx-(s.x||0),d=Math.abs(dx)+40;f.kx+=Math.sign(dx||1)*9000/d;f.ky-=30;}}
};
})();
/* Where the blob crawls (shared by the engine and the viewer). On every drop each blob moves up to a step toward the biggest cluster of fruit
   (real slime mould grows toward food) and settles on the cluster's top. Phase 2: two blobs, the second hunting the next biggest cluster, and longer steps.
   fr: live fruit [{x,y,r}]; bl: the blobs now [{x,y,r}] or []; o: {K,ph,pg,L,R,top,bot}. Returns the new blobs. */
function slimeMove(fr,bl,o){const K=o.K||1,p2=o.ph>1,R=(34+30*Math.min(1,o.pg||0))*K*(p2?.85:1),step=(p2?130:75)*K,sg=80*K,n=p2?2:1;
 const pick=(av)=>{let best=null,bs=-1;for(const c of fr){if(av&&Math.hypot(c.x-av.x,c.y-av.y)<R*2.4)continue;let s=0;for(const f of fr){const d=Math.hypot(f.x-c.x,f.y-c.y);s+=f.r*f.r*Math.exp(-d*d/(2*sg*sg));}if(s>bs){bs=s;best=c;}}return best;};
 const top=(x)=>{let y=o.bot-R*.5;for(const f of fr)if(Math.abs(f.x-x)<f.r+R*.5)y=Math.min(y,f.y-f.r*.35);return Math.max(o.top+R*.5,y);};
 const out=[];let prev=null;for(let i=0;i<n;i++){const tg=pick(prev)||pick(null)||{x:(o.L+o.R)/2};prev=tg;const b=bl[i]||bl[0]||{x:tg.x,y:top(tg.x)};
  const dx=tg.x-b.x,d=Math.abs(dx),x=Math.max(o.L+R*.6,Math.min(o.R-R*.6,b.x+Math.sign(dx)*Math.min(d,step)));out.push({x,y:top(x),r:R});}
 return out;}
if(typeof window!=='undefined')window.slimeMove=slimeMove;
