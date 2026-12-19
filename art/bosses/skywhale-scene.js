/* Overripe boss scene: The Sky Whale. NOT wired into the game yet: see skywhale-notes.md for the engine, core.js and rogue.js parts.
   Load after fx.js, art/bosses/nb-kit.js and art/bosses/skywhale.js. It adds the arena (ARENA.B_float), the scene (FXS.B_float) and FXBD.float (5.6 s).
   Who it is: an ancient humpback that swims above a sea of clouds at dawn, so old an island has grown on its back. Your jar stands on a mountain top
   that pokes out of the cloud; the jar never moves. The whale swims round it.
   Its rule (cloud; reworked 18 Dec, the balloons were the Balloon Vine): every 4th drop it blows a Cloud into your jar where your fruit fell.
   A Cloud is not a fruit: it rests on the pile, your fruit land on it, it never merges and it swells. A merge that touches a Cloud
   bursts it, but that merge scores nothing. A Cloud over the line counts. It swells every 2nd drop, up to an Apple (6).
   Phase 2 (the whalesong): a Cloud every 3rd drop, and every 6th drop it sings and every Cloud in the jar swells a size at once.
   Its swim (a 33 s loop, 25% faster in phase 2): it cruises past behind the jar from left to right, high, island and all; it spyhops on the right,
   its head straight up out of the cloud, the fin spread on the surface, and looks at your fruit; it cruises back right to left, low, skimming the
   cloud, and dives: its flukes come up out of the cloud on the left and slide down. Its breath and its song come from wherever it is.
   Beaten: one low song, its eye closes, it sinks into the clouds; the island on its back falls apart; every Cloud in the jar rains away.
   Live state (engine fxLv): B_float:{p,ph,done,air,song}
     air   the breath in flight: {x,y,t} (the fruit it is going to, seconds since it left) or null
     song  seconds since the song began, or null
   Events: fx.ev('wcloud',{x,y,r}) a Cloud forms in the jar; fx.ev('wgrow',{x,y,r}) a Cloud swells; fx.ev('wclear',{x,y,r}) a merge bursts a Cloud;
     fx.ev('wsong',{}) the song begins; fx.ev('wrain',{p:[[x,y,r],...]}) the Clouds rain away when it is beaten.
   FXS.B_float.cloudF(c,f,t,Q) draws a Cloud over its body (the engine draws it in place of the fruit).
   Art: every pose is a whole drawn cell map from SWH (skywhale.js): side view each way, the spyhop, the flukes; cached and blitted on the boss grid.
   The dawn sky, the crags, the three cloud layers and the aurora are cached pictures per size; the clouds drift slowly with the wind. */
(function(){
if(typeof FXS==='undefined'||typeof SWH==='undefined'||typeof NBK==='undefined')return;
ARENA.B_float={sky:['#141436','#f4a070'],gr:'#a8789a',wx:'dust',wn:.12,wc:['#fff0e0','#f8d0c0'],dk:.05,jar:['#ffe0e8',.05],vg:.3};
if(typeof FXBD!=='undefined')FXBD.float=5.6;
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},hs=NBK.hs,K=NBK,C=SWH.C;
const AIR_T=.45,SONG_T=2.2;
/* the body's anchor: the middle of the jar, 34 cells above the rim; the blowhole and the mouth in body cells */
const BY=-34,WXO=-6,BH=[30,Math.round(SWH.TOPY(30))],MOUTH=[50,4],LP=33,CLY=-7;
/* the swim: where the whale is at cycle time u (seconds). Each entry: k side|spy|fluke, X cells from the jar's middle, Y cells from the rim
   (side: the body's anchor; spy and fluke: how far down under the cloud line their base sits), F facing, plus the pose's own frame bits */
function swim(u,t){const P=[];
 if(u<11)P.push({k:'side',X:-118+u*21.5,Y:BY+Math.round(3*Math.sin(u*.55)),F:1});
 if(u>=13&&u<19.5){const r=u<14.3?sm((u-13)/1.3):u<18.2?1:1-sm((u-18.2)/1.3),eye=u>17.35&&u<17.55?'closed':u>15.9&&u<17.3?'down':'open';
  P.push({k:'spy',X:30,Y:Math.round((1-r)*52),lean:Math.round(Math.sin(u*1.2)*1.2),eye,fa:[0,1,2,1][Math.floor(u*2.5)%4],up:r});}
 if(u>=20.5&&u<29.6)P.push({k:'side',X:118-(u-20.5)*20,Y:BY+8+Math.round(2*Math.sin(u*.6))+(u>27.5?Math.round(sm((u-27.5)/2)*46):0),F:-1});
 if(u>=29.2&&u<33){const yo=u<30.2?(1-sm((u-29.2)/1))*46:u<31.4?0:sm((u-31.4)/1.5)*50;P.push({k:'fluke',X:-30,Y:Math.round(yo),f:u<29.9?0:u<31.4?1:2});}
 return P;}
/* the dawn: deep indigo overhead to peach at the cloud line (11 bands, 9 cells each, a dithered row between) */
const SKY=['#ffc888','#f4a070','#e07a68','#c05a6e','#9a4a72','#7a3c72','#5a3470','#3e2c66','#2c2458','#1e1c4a','#141436'];
const CL={far:['#2a2048','#3e2c5e','#5a3c70','#7a4e7e','#9e6688','#c08896'],mid:['#4a3870','#6a4c84','#8e6494','#b87e9e','#de9ea6','#f4c0b4'],near:C.cl};
const SAY={intro:'~ HROOOOOOM ~',p2:'~ HOOOOOOOOOM ~',song:['~ hooOOOM ~','~ mmmMMMMM ~','~ OOOOooo ~'],pop:['PFFT.','POOF.','...hm.'],dead:'...hrooo.'};
FXS.B_float={
 lay(g){const Q=fxBP(g),x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q);return{Q,x0,rim,k:g.W+'x'+g.H+':'+Q};},
 /* ---- the dawn sky, cached: bands with a dithered row between, stars overhead, pink streaks of high cloud, the sun low on the left ---- */
 sky(g){const F=FXS.B_float,Y=F.lay(g);if(F.S0&&F.S0.k===Y.k)return F.S0;const Q=Y.Q,cw=Math.ceil(g.W*3/Q)+2,RIM=Math.round(Y.rim/Q)+100,G=K.grid(cw,RIM+2,0,0),cx=Math.round((Y.x0+g.W)/Q);
  K.part(G,G=>{K.rect(G,0,0,cw,RIM+2,(i,j)=>{const d=RIM-j,f=d/9,b=Math.floor(f),fr=f-b;let k=Math.min(SKY.length-1,b);if(fr>.78&&(i+j)%2===0&&k<SKY.length-1)k++;
    /* stars in the upper bands, fewer lower down */if(d>52&&hs(i,j*3)<(d>70?.016:.006))return hs(i,j)<.5?'#fff0e0':'#c8c0ff';
    return SKY[k];});},{ol:null});
  /* high streaks: long thin bars of pink cloud, lit on top */
  K.part(G,G=>{for(let s=0;s<14;s++){const y=RIM-30-Math.floor(hs(s,5)*26),x=Math.floor(hs(s,6)*cw),n=10+Math.floor(hs(s,7)*30);for(let a=0;a<n;a++){const t=a/n,th=t>.15&&t<.8?2:1;K.put(G,x+a,y,'#f0a0a0');if(th>1)K.put(G,x+a+1,y+1,'#b85a7a');}}},{ol:null});
  const b=K.bake(G);F.S0=Object.assign(b,{k:Y.k,y0:Y.rim-RIM*Q,x0:-g.W});return F.S0;},
 /* the sun: a pale core, a warm ring, a dithered halo; it rises a little through the fight */
 sun(){const F=FXS.B_float;if(F.SU)return F.SU;const G=K.grid(40,40,20,20);
  K.part(G,G=>{K.disc(G,0,0,15,(i,j,u,v,w)=>{const d=Math.hypot(i+.5,j+.5);if(d>13)return (i+j)%2===0?'#ffc888':null;if(d>11)return (i+j)%2===0?'#ffd8a0':'#ffc888';return null;});
   K.disc(G,0,0,9,(i,j,u,v,w)=>{const d=Math.hypot(i+.5,j+.5);return d>8?'#ffb070':d>6.5?'#ffd890':'#fff4d0';});},{ol:null});return F.SU=K.bake(G);},
 /* ---- a cloud layer: a seamless strip of lumpy puffs over a solid base, lit from the sun on the left; creases where a puff sits in front ---- */
 strip(kind,per,n,r0,r1,seed){const F=FXS.B_float;F.ST=F.ST||{};if(F.ST[kind])return F.ST[kind];const R=CL[kind],base=Math.ceil(r1*1.9)+2,h=base+16,G=K.grid(per,h,0,0),pid=new Int16Array(per*h).fill(-1),P=[];
  /* heaps: a big puff, a ring of smaller puffs over its top, lumps between the heaps, so the bank never repeats a shape */
  for(let k=0;k<n;k++){const r=r0+hs(k,seed+1)*(r1-r0),x=(k+.5)*per/n+(hs(k,seed)-.5)*per/n*.5,y=base-r*.45+(hs(k,seed+2)-.5)*3;P.push({x,y,r});
   const m=4+Math.floor(hs(k,seed+3)*3);for(let q=0;q<m;q++){const an=-2.9+q*(2.65/(m-1))+(hs(k*7+q,seed+4)-.5)*.35,rr=r*(.3+hs(k*7+q,seed+5)*.25),dd=r*(.72+hs(k*7+q,seed+6)*.18);P.push({x:x+Math.cos(an)*dd,y:y+Math.sin(an)*dd,r:rr});}
   /* small lumps all along the base line, so the cloud surface is never a straight edge */
   for(let q=0;q<per/n;q+=5){const rl=1.8+hs(k*31+q,seed+8)*2.6;P.push({x:k*per/n+q,y:base-rl*.2,r:rl});}
   const xb=x+per/n*.5,rb=r0*(.5+hs(k,seed+7)*.4);P.push({x:xb,y:base-rb*.3,r:rb});P.push({x:xb+rb*.8,y:base-rb*.1,r:rb*.7});}
  P.sort((a,b)=>b.r-a.r);
  K.part(G,G=>{P.forEach((p,q)=>{for(let i=Math.floor(p.x-p.r-1);i<=p.x+p.r+1;i++)for(let j=Math.floor(p.y-p.r);j<=p.y+p.r;j++){if(j<0||j>=h)continue;const ii=((i%per)+per)%per,dx=i+.5-p.x,dy=j+.5-p.y,d=Math.hypot(dx,dy);if(d>p.r)continue;
    const u=dx/p.r,v=dy/p.r,idx=j*per+ii,edge=d>p.r-1.2&&dy>-p.r*.25&&pid[idx]>=0;
    /* flat tones, hard steps: a sunlit cap, the body, a shadow underneath; the crease where it sits in front of another puff */
    const k=edge?1:j>base+1?2:(v<-.45&&u<.35)?4:v<.2?3:2;K.put(G,ii,j,R[k]);pid[idx]=q;}});
   /* the base: everything under the puffs is cloud, darkening downwards */
   for(let i=0;i<per;i++)for(let j=Math.floor(base);j<h;j++){const idx=j*per+i;if(pid[idx]<0){K.put(G,i,j,R[2]);pid[idx]=999;}if(j>base+5&&(j>base+8||(i+j)%2===0))K.put(G,i,j,R[1]);}
   /* the sunlit rim: the top cell of each column */
   for(let i=0;i<per;i++)for(let j=0;j<h;j++){if(pid[j*per+i]>=0){K.put(G,i,j,R[R.length-1]);break;}}},{ol:null});
  const b=K.bake(G);b.per=per;b.base=base;return F.ST[kind]=b;},
 /* the aurora of the song (phase 2): green-teal curtains high in the sky, four sway frames, three densities to fade in */
 aur(f,dn,g){const F=FXS.B_float,Y=F.lay(g),k=f+':'+dn+':'+Y.k;F.AU=F.AU||new Map();let b=F.AU.get(k);if(b)return b;const Q=Y.Q,cw=Math.ceil(g.W*3/Q),G=K.grid(cw,40,0,0);
  K.part(G,G=>{for(let i=0;i<cw;i++){const tp=4+Math.round(5*Math.sin(i*.07+f*.8)+3*Math.sin(i*.19-f*1.1)),bt=tp+12+Math.round(5*Math.sin(i*.13+f*.5));if(Math.sin(i*.045+f*.3)<-.55)continue;
    for(let j=tp;j<=bt;j++){const t=(j-tp)/(bt-tp),on=t>.85?1:t>.5?((i+j)%2===0):((i+j)%4===0&&(i%2===0));if(!on)continue;if(dn<2&&(hs(i,j)>(dn+1)/3))continue;K.put(G,i,j,t>.85?C.tg[3]:t>.5?C.tg[2]:C.tg[1]);}}},{ol:null});
  b=K.bake(G);F.AU.set(k,b);return b;},
 /* the breath: a small pixel puff of air */
 puff(z){const F=FXS.B_float;F.PF=F.PF||[];if(F.PF[z])return F.PF[z];const G=K.grid(10,10,5,5),r=[1.3,2,2.6][z];
  K.part(G,G=>{K.disc(G,0,0,r,(i,j,u,v)=>v<-.2||u<-.3?'#ffffff':'#d8e4f4');},{ol:'#7a88b0'});return F.PF[z]=K.bake(G);},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_float,Y=F.lay(g),Q=Y.Q,dead=s.dnt!=null,p2=s.p2t!=null;
  if(!s.tx){s.tx=[];s.pt=[];s.rg=[];s.blink=3;s.sp=-1;s.spT=6;s.say=0;s.dy=60;s.cr=0;s.bd=[];for(let k=0;k<5;k++)s.bd.push({x:Math.random(),y:40+Math.random()*18,v:2+Math.random()*2,ph:Math.random()*6});}
  const a=s.age;
  /* the swim clock: after the entrance it cruises on from the middle (cycle time 5.2), a quarter faster in phase 2 */
  if(!dead){if(a>4.2)s.cu=((s.cu==null?5.2:s.cu)+dt*(p2?1.25:1))%LP;s.P=a<4.2?[{k:'side',X:WXO,Y:BY+(a<2.2?Math.round(60*(1-sm(a/2.2))**1.6):0),F:1,intro:1}]:swim(s.cu,a);}
  /* the entrance: it rises out of the cloud sea, cloud spraying off its back, and blows */
  if(!dead){s.dy=a<2.2?Math.round(60*(1-sm(a/2.2))**1.6):0;}
  if(a>.35&&a<2&&Math.random()<dt*30){const x=Y.x0+(-40+Math.random()*90)*Q;s.pt.push({x,y:Y.rim-14*Q,vx:(Math.random()-.5)*50,vy:-60-Math.random()*80,t:0,c:C.cl[3+Math.floor(Math.random()*3)],g:160,sp:Math.random()<.4?2:1});}
  if(a>2.25&&!s.i0){s.i0=1;s.sp=0;A.shakeJar(2,.18);}
  if(a>2.7&&!s.i1){s.i1=1;s.tx=[{s:SAY.intro,t:0,c:'#fff0e0',sz:20}];s.say=2.2;s.ring=1.2;}
  /* idle life: blink, a blow now and then, the fin and the tail beat slowly, birds go past */
  s.blink-=dt;if(s.blink<-.16)s.blink=3+Math.random()*3;
  if(s.sp>=0){s.sp+=dt*9;if(s.sp>=6)s.sp=-1;}
  if(a>4&&!dead){s.spT-=dt;if(s.spT<=0){s.spT=7+Math.random()*5;if(s.sp<0)s.sp=0;}}
  for(const b of s.bd){b.x-=b.v*dt/140;if(b.x<-.2){b.x=1.2;b.y=36+Math.random()*22;}b.ph+=dt*8;}
  /* the breath: when the rule sends air, the blowhole puffs first */
  if(l&&l.air&&!s.airOn){s.airOn=1;s.sp=0;}if(!(l&&l.air))s.airOn=0;
  /* the song: rings out of its mouth, a ring every 0.35 s while it sings */
  const song=l&&l.song!=null&&!dead;if(song){if(!s.sgOn){s.sgOn=1;s.ring=SONG_T;}}else s.sgOn=0;
  if(s.ring>0){s.ring-=dt;s.rt=(s.rt||0)-dt;if(s.rt<=0){s.rt=.35;s.rg.push({t:0,big:p2||song});}}
  for(const r of s.rg)r.t+=dt;s.rg=s.rg.filter(r=>r.t<1.6);
  /* phase 2: the whalesong: its scars glow, the aurora comes up, it sings */
  if(p2&&!s.h2){s.h2=1;s.tx=[{s:SAY.p2,t:0,c:'#a8fff0',sz:24}];s.say=2.6;s.ring=2;A.shakeJar(4,.35);}
  /* beaten: one low song, its eye closes, it sinks; the island breaks up and falls into the cloud */
  if(dead){const d=s.dnt;
   /* where it dies: if it is in view on its side, there; if not, it surfaces in the middle first (1.1 s) and whatever else of it was up goes under */
   if(!s.d0){s.d0=1;const P=s.P||[],sd=P.find(q=>q.k==='side'&&Math.abs(q.X)<62&&q.Y<BY+20);s.dp=sd?{X:sd.X,Y:sd.Y,F:sd.F,rise:0,TX:WXO*sd.F}:{X:WXO,Y:BY,F:1,rise:1.1,TX:WXO};s.dgo=P.filter(q=>q.k!=='side').map(q=>Object.assign({},q));}
   const d2=d-s.dp.rise;if(d2>=0&&!s.d0b){s.d0b=1;s.tx=[{s:SAY.dead,t:0,c:'#f0e8ff',sz:23,lf:3}];s.say=3;s.ring=1.4;s.slow=1;}
   for(const q of s.dgo)q.Y=Math.min(60,q.Y+dt*60);
   s.dy=d2<0?Math.round(60*(1-sm(d/s.dp.rise))):d2<1?0:Math.round(66*sm((d2-1)/2.8)**1.3);s.cr=d2<1.3?0:d2<1.9?1:d2<2.5?2:3;
   if(d2>1.2&&d2<3.2&&Math.random()<dt*12){const x=Y.x0+(s.dp.TX+(s.dp.F*(-6+Math.random()*24)))*Q,y=Y.rim+(s.dp.Y-14+s.dy)*Q;s.pt.push({x,y,vx:(Math.random()-.5)*40,vy:-20-Math.random()*30,t:0,c:Math.random()<.5?C.rk[1+Math.floor(Math.random()*3)]:C.mo[1+Math.floor(Math.random()*3)],g:280,sp:Math.random()<.3?2:1,lf:1.4,cut:1});}
   if(d2>3.6&&!s.d1){s.d1=1;s.sp=0;s.spX=Y.x0+(s.dp.TX+s.dp.F*30)*Q;}
   if(d2>2&&d2<4)for(const b of s.bd)b.v=9;}
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<(q.lf||2));for(const p of s.pt){p.t+=dt;if(p.t<0)continue;p.vy+=(p.g||300)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}
  s.pt=s.pt.filter(p=>p.t<(p.lf||1)&&!(p.cut&&p.y>Y.rim-12*Q));if(s.say>0)s.say-=dt;},
 ev(s,n,o,A,g){const F=FXS.B_float,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;
  const burst=(x,y,k,cols,sp,g2)=>{for(let i=0;i<k;i++){const a=Math.random()*6.3,v=30+Math.random()*(sp||90);s.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,t:0,c:cols[Math.floor(Math.random()*cols.length)],g:g2==null?240:g2,sp:Math.random()<.3?2:1,lf:.8});}};
  const say=(w,c,sz)=>{if(s.say>0)return;s.say=1.6;s.tx=[{s:w,t:0,c,sz:sz||18,lf:1.6}];};
  if(n==='wrain'){for(const[x,y,r]of o.p)for(let k=0;k<Math.round(r/2);k++)s.pt.push({x:x+(Math.random()-.5)*r*1.6,y:y+(Math.random()-.5)*r,vx:0,vy:60+Math.random()*60,t:-Math.random()*.8,c:Math.random()<.5?'#8ac0f0':'#c8e4ff',g:500,lf:1.6});return;}
  if(s.dnt!=null)return;
  if(n==='wcloud'){burst(o.x,o.y,12,['#ffffff','#d8e4f4','#b8c4dc'],70,-40);}
  else if(n==='wgrow'){if(Math.random()<.5)burst(o.x,o.y-o.r,3,['#ffffff','#d8e4f4'],30,-30);}
  else if(n==='wclear'){burst(o.x,o.y,18,['#ffffff','#f0f0f8','#c8e4ff','#8ac0f0'],150);for(let k=0;k<10;k++)s.pt.push({x:o.x+(Math.random()-.5)*o.r*1.6,y:o.y,vx:0,vy:80+Math.random()*80,t:0,c:'#8ac0f0',g:600,lf:.9});s.say=0;say(SAY.pop[Math.floor(Math.random()*3)],'#c8e4ff',22);}
  else if(n==='wsong'){s.say=0;say(SAY.song[Math.floor(Math.random()*3)],'#a8fff0',20);A.shakeJar(1.5,.2);}},
 /* behind the jar: the dawn, the sun, birds, far and middle cloud, the whale, the near cloud it swims in */
 bg(c,g,s,t){const F=FXS.B_float,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;const dead=s.dnt!=null,d=s.dnt||0,p2=s.p2t!=null&&!dead,l=s.l||{};
  const S=F.sky(g);K.draw(c,S,S.x0,S.y0,Q);
  /* the aurora fades in over a second of phase 2, and goes when it is beaten */
  if(s.h2&&(!dead||d<.8)){const u=dead?1-d/.8:Math.min(1,(s.p2t||0)/1.2),dn=Math.min(2,Math.floor(u*3));if(u>.05){const a=F.aur(Math.floor(t*2.5)%4,dn,g);K.draw(c,a,-g.W,Y.rim-82*Q,Q);}}
  /* twinkling: a few stars blink out and back */
  for(let k=0;k<9;k++){if(Math.sin(t*(1.3+k*.37)+k*2.1)>.6)continue;const x=fq(Y.x0+(hs(k,1)-.5)*g.W*1.4,Q),y=fq(Y.rim-(70+hs(k,2)*16)*Q,Q);c.fillStyle='#ffffff';c.fillRect(x,y,Q,Q);c.fillStyle='#c8c0ff';c.fillRect(x-Q,y,Q,Q);c.fillRect(x+Q,y,Q,Q);c.fillRect(x,y-Q,Q,Q);c.fillRect(x,y+Q,Q,Q);}
  /* the sun, rising a cell every few seconds, half behind the far cloud */
  const sy=Y.rim-Math.min(30,20+Math.floor(t/5))*Q;K.draw(c,F.sun(),Y.x0-36*Q,sy,Q);
  /* birds far off: three cells, two wing frames */
  c.fillStyle='#3a2448';for(const b of s.bd){const x=fq(Y.x0+(b.x-.5)*g.W*1.3,Q),y=fq(Y.rim-b.y*Q+Math.round(Math.sin(b.ph*.3))*Q,Q),up=Math.floor(b.ph)%2;c.fillRect(x,y,Q,Q);c.fillRect(x-Q,y-(up?Q:0),Q,Q);c.fillRect(x+Q,y-(up?Q:0),Q,Q);}
  /* far and middle cloud drift left (the whale swims right); stepped a whole cell at a time */
  const lay=(st,sp,by)=>{const w=st.per*Q,off=-((Math.floor(t*sp)%st.per)*Q),y=by-st.base*Q;for(let x=-g.W+off-w;x<2*g.W;x+=w)K.draw(c,st,x,y,Q);};
  const far=F.strip('far',150,7,4,8,11),mid=F.strip('mid',190,6,5,10,23),near=F.strip('near',230,6,6,12,37);
  lay(far,.25,Y.rim-22*Q);lay(mid,.4,Y.rim-15*Q);
  /* the crags: the mountain top your jar stands on, out of the cloud either side of the jar */
  K.draw(c,F.crag(g),Y.x0,Y.rim,Q);
  /* the whale: clipped above the cloud line, so it rises out of the cloud and sinks into it; the near cloud then hides where it ends */
  c.save();c.beginPath();c.rect(-g.W,-800,g.W*3,Y.rim+800+CLY*Q);c.clip();
  const P=dead?[Object.assign({k:'side',dead:1},s.dp,{Y:(s.dp.rise?BY:s.dp.Y)+s.dy,X:s.dp.rise?WXO:Math.round(s.dp.X+(s.dp.TX-s.dp.X)*sm(d/1.4))})].concat(s.dgo||[]):(s.P||[]);
  for(const q of P)F.whale(c,g,s,t,q,Y,Q,dead,d,p2,l);
  /* where its breath and its song come from this frame: the blowhole and the mouth of whichever pose is up; under the cloud, the cloud over it */
  const up=P.filter(q=>q.bh||q.mo),cx=cl(up.length?(up[0].mo||up[0].bh)[0]:Y.x0+(P[0]?P[0].X:0)*Q,-g.W*.05,g.W*1.05);
  s.bh=up.find(q=>q.bh)?up.find(q=>q.bh).bh:[cx,Y.rim+(CLY-2)*Q];s.mo=up.length&&up[0].mo?up[0].mo:[cx,Y.rim+(CLY-2)*Q];
  if(s.sp>=0){const f=Math.min(5,Math.floor(s.sp));if(s.spX)K.draw(c,SWH.spout(f),s.spX,Y.rim-12*Q,Q);else K.draw(c,SWH.spout(f),fq(s.bh[0],Q),fq(s.bh[1],Q),Q);}
  c.restore();
  lay(near,.55,Y.rim+CLY*Q);},
 /* one pose of the whale, at q.X cells from the jar's middle */
 whale(c,g,s,t,q,Y,Q,dead,d,p2,l){const sing=(l.song!=null&&!dead)||(dead&&d>s.dp.rise&&d<s.dp.rise+1.6)||(s.ring>0&&!s.h2&&s.age<4.2)||(s.h2&&s.p2t<2);
  if(q.k==='side'){const Fc=q.F,bob=dead?0:Math.round(Math.sin(t*.7)*1.5),wx=Y.x0+q.X*Q,wy=Y.rim+(q.Y+bob)*Q;if(Math.abs(wx-Y.x0)>g.W*1.6)return;
   const cyc=Math.floor(t/(dead?1.2:.8))%4,fp=[0,1,2,1][cyc],tp=[1,2,1,0][cyc],dd=dead?d-s.dp.rise:0;
   const eye=dead?(dd<.8?'sad':'closed'):s.blink<0?'closed':(p2||sing)?'glow':'open',jaw=sing?(dead?1:2):0;
   K.draw(c,SWH.tail(dead&&dd>1?2:tp,Fc),wx-Fc*28*Q,wy+Q,Q);
   K.draw(c,SWH.body({eye,jaw,p2:p2?1:0,f:Fc}),wx,wy,Q);
   K.draw(c,SWH.fin(dead&&dd>1?3:fp,Fc),wx+Fc*16*Q,wy+7*Q,Q);
   K.draw(c,SWH.isle({crumb:dead?s.cr:0,lf:Math.floor(t*1.6)%2,wf:Math.floor(t*7)%3,f:Fc}),wx+Fc*4*Q,wy-13*Q,Q);
   q.bh=[wx+Fc*BH[0]*Q,wy+BH[1]*Q];q.mo=[wx+Fc*MOUTH[0]*Q,wy+MOUTH[1]*Q];}
  else if(q.k==='spy'){const bx=Y.x0+q.X*Q,by=Y.rim+(CLY+q.Y)*Q;
   const eye=dead?'sad':s.blink<0?'closed':(p2||sing)?'glow':q.eye;K.draw(c,SWH.spy({eye,lean:q.lean||0,jaw:sing?1:0,p2:p2?1:0,fa:q.fa||0}),bx,by,Q);
   q.bh=[bx+6*Q,by-28*Q];q.mo=[bx,by-44*Q];}
  else if(q.k==='fluke'){const bx=Y.x0+q.X*Q,by=Y.rim+(CLY+q.Y)*Q;K.draw(c,SWH.fluke(q.f),bx,by,Q);
   /* cloud streams off the trailing edge while the flukes are up */
   if(q.f===1&&!dead&&Math.random()<.5)s.pt.push({x:bx+(Math.random()-.5)*50*Q,y:by-28*Q,vx:0,vy:10,t:0,c:C.cl[4+Math.floor(Math.random()*2)],g:70,lf:.9,cut:1});
   q.bh=null;q.mo=[bx,by-24*Q];}},
 /* the crags: two rocky peaks either side of the jar, lit from the left, snow in the gullies; the jar stands on the summit between them */
 crag(g){const F=FXS.B_float,Y=F.lay(g);if(F.CG&&F.CG.k===Y.k)return F.CG;const Q=Y.Q,hw=Math.ceil((g.R-g.L)/2/Q),G=K.grid(hw*2+90,40,hw+45,8);
  const pk=(x0,h,w,sd)=>K.part(G,G=>{for(let i=-w;i<=w;i++){const q=Math.abs(i)/w,top=Math.round(-h*(1-Math.pow(q,1.3))+(hs(i,3)<.3?1:0));for(let j=top;j<=12;j++){const lit=i<0?.7-q*.2:.42-q*.15,sn=j<top+2&&q<.75&&hs(i,j)<.7;
    K.put(G,x0+i,j,sn?(i<0?'#fff6ee':'#d8c8e0'):K.shade(SWH.C.rk,lit+(hs(i>>1,j>>1)<.2?.12:0),i,j,.4));}}},{ol:SWH.C.k});
  pk(-hw-10,14,16,-1);pk(-hw-28,9,14,-1);pk(hw+12,16,17,1);pk(hw+31,10,13,1);
  /* the summit under the jar */K.part(G,G=>{for(let i=-hw-2;i<=hw+2;i++)for(let j=-1;j<=12;j++)K.put(G,i,j,K.shade(SWH.C.rk,.5+(hs(i>>1,j)<.2?.1:0),i,j,.4));},{ol:SWH.C.k});
  const b=K.bake(G);F.CG=Object.assign(b,{k:Y.k});return F.CG;},
 /* a Cloud in your jar: a lumpy storm cloud as big as the fruit size it has swollen to (drawn on the boss grid, over its body so no fruit shows),
    peach-lit tops, a heavy slate underside, a sour little face in its belly, and a drizzle that never stops; it puffs up for 0.25 s after it swells */
 cloudF(c,f,t,Q){const F=FXS.B_float;F.CK=F.CK||new Map();const gw=f.gt!=null&&f.gt<.25?1:0,r=f.r/Q+gw*.6,k=f.l+':'+Math.round(r*2)+':'+Q+':'+(Math.floor(t*2.5+f.id)%2);let b=F.CK.get(k);
  if(!b){const n=Math.ceil(r*2.6+8),G=K.grid(n,n),CL=['#4a4a6a','#6a6a8c','#9a98b4','#d4d0e4','#f4ecf0','#ffffff'],bl=Math.floor(t*2.5+f.id)%2;
   K.part(G,G=>{const L=[[0,.2,.95],[-.66,.36,.56],[.66,.34,.58],[-.36,-.36,.56],[.38,-.32,.5],[.02,-.6,.44],[-.92,.56,.36],[.92,.56,.36],[-.68,-.04,.42],[.7,-.02,.4],[-.18,-.78,.28],[.3,-.7,.26]];
    for(const[x,y,q]of L)K.disc(G,x*r,y*r,q*r*1.08,(i,j,u,v,w)=>{const yy=(j+.5)/r;if(yy>1.1)return null;const lt=K.lit(u,v,w,.3)-(yy>.3?.22:0)-(yy>.7?.12:0);return K.shade(CL,lt,i,j,.4);});
    /* a flat heavy base under the lumps, so nothing of the jar shows through */K.ell(G,0,r*.58,r*1.1,r*.48,(i,j,u,v,w)=>{const yy=(j+.5)/r;return yy<.35?null:K.shade(CL,.42-(yy-.35)*.35,i,j,.4);});
    /* the sour face: two dots and a flat mouth on its belly */const fy=Math.round(r*.18);K.put(G,-2,fy,'#1a1428');K.put(G,2,fy,'#1a1428');for(let a=-1;a<=1;a++)K.put(G,a,fy+2,'#1a1428');K.put(G,-2,fy-1-bl,'#4a4a6a');K.put(G,2,fy-1-bl,'#4a4a6a');},{ol:'#2a2440'});
   /* the drizzle under it */K.part(G,G=>{for(let q=-2;q<=2;q++){const x=Math.round(q*r*.33),y0=Math.round(r*1.12)+((q+bl)%2);for(let k2=0;k2<2;k2++)K.put(G,x,y0+k2*2,k2?'#8ac0f0':'#c8e4ff');}},{ol:null});
   b=K.bake(G);F.CK.set(k,b);if(F.CK.size>120)F.CK.delete(F.CK.keys().next().value);}
  K.draw(c,b,f.x,f.y,Q);},
 back(c,g,s,t){},
 /* over the fruit: the breath going down into the jar, the song's rings, the bits */
 front(c,g,s,t){const F=FXS.B_float,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;const l=s.l||{};
  const bh=s.bh||[Y.x0,Y.rim-40*Q];
  if(l.air&&s.dnt==null){const bx=bh[0],by=bh[1]-3*Q,u0=cl(l.air.t/AIR_T,0,1),cx=(bx+l.air.x)/2,cy=Math.min(by,l.air.y)-40*Q*.5-20;
   for(let k=0;k<4;k++){const u=u0-k*.09;if(u<0)continue;const x=(1-u)*(1-u)*bx+2*(1-u)*u*cx+u*u*l.air.x,y=(1-u)*(1-u)*by+2*(1-u)*u*cy+u*u*l.air.y;K.draw(c,F.puff(k===0?2:k===1?1:0),fq(x,Q),fq(y,Q),Q);
    if(Math.random()<.3)s.pt.push({x,y,vx:(Math.random()-.5)*30,vy:(Math.random()-.5)*30,t:0,c:'#ffffff',g:0,lf:.4});}}
  /* the rings: dotted ellipses out of its mouth; old rings thin out cell by cell */
  const mo=s.mo||[Y.x0,Y.rim-30*Q],mx=mo[0],my=mo[1];for(const r of s.rg){const R=(6+r.t*(r.big?44:30))*Q,st=Q/R,thin=r.t>.9?(r.t>1.25?3:2):1,col=r.t<.4?C.tg[3]:C.tg[2];c.fillStyle=col;let k=0;
   for(let a=0;a<6.283;a+=st*.9){k++;if(k%thin)continue;const x=fq(mx+Math.cos(a)*R,Q),y=fq(my+Math.sin(a)*R*.6,Q);if(y>Y.rim+Q*200)continue;c.fillRect(x,y,Q,Q);}}
  for(const p of s.pt){if(p.t<0)continue;c.fillStyle=p.c;const w=(p.sp||1)*Q;c.fillRect(fq(p.x,Q),fq(p.y,Q),w,w);}},
 top(c,g,s,t){const F=FXS.B_float,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;
  for(const q of s.tx){const u=q.t,lf=q.lf||2,y=Y.rim-11*Q-Math.min(8,u*30),al=u<lf-.5?1:Math.max(0,1-(u-lf+.5)*2.5),sz=q.sz*(u<.08?.7+u*3.7:1);c.globalAlpha=al;
   T(c,q.s,Y.x0+2,y+2,sz,'#1a1030','center',FD);T(c,q.s,Y.x0,y,sz,q.c,'center',FD);}c.globalAlpha=1;}
};
})();
