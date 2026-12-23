/* Overripe boss scene: The Portrait. NOT wired into the game yet: see portrait-notes.md for the engine, core.js and rogue.js parts.
   Load after fx.js, art/bosses/nb-kit.js and art/bosses/portrait.js. It adds the arena (ARENA.B_paint), the scene (FXS.B_paint) and FXBD.paint (4.4 s).
   Who she is: a three-hundred-year-old oil portrait of a Duchess in a huge gilt frame, hung in an artist's attic under a dust sheet. She has been
   repainting the attic ever since. Her eyes follow your fruit. Her right arm stretches out through the canvas with a long brush and paints them.
   Her rule (paint): every 3rd drop her arm comes out and paints a fruit in your jar red, blue or yellow (the highest unpainted one). Two fruit of the
   same paint merge for x3. A painted and a plain fruit merge as usual and the paint stays on the new fruit. Two different paints mix (red + blue =
   purple, red + yellow = orange, blue + yellow = green, anything else = mud) and score only half. Phase 2 (WRONG! ALL WRONG!): every 2nd drop, every
   6th drop she sweeps a stripe of paint right across the jar, and fruit of two different paints can not merge at all.
   Beaten: the paint slides down her canvas in drips until only the pencil sketch is left, and the paint washes off every fruit.
   Live state (engine fxLv): B_paint:{p,ph,done,on,hx,hy,hr,br}
     br   her brush in progress: {k:'dab'|'sweep',x,y,r,c,t,x0,x1} (t seconds since her arm came out) or null
   Events: fx.ev('pdab',{x,y,r,c}) the brush touches a fruit; fx.ev('pmix',{x,y,c}) two paints mixed; fx.ev('pmatch',{x,y,c,pts}) same paint x3;
     fx.ev('pstripe',{y,h,c}) the sweep begins; fx.ev('pwash',{p:[[x,y,r,c],...]}) the paint comes off when she is beaten.
   Art: every pose is a whole drawn cell map from DUC (portrait.js), cached and blitted on the boss grid. The attic is one cached picture per size. */
(function(){
if(typeof FXS==='undefined'||typeof DUC==='undefined'||typeof NBK==='undefined')return;
ARENA.B_paint={sky:['#1a120c','#3a2a1c'],gr:'#2a1a10',wx:'dust',wn:.2,wc:['#fff0c8','#d8c8a0'],dk:.1,jar:['#fff0d0',.04],vg:.4};
if(typeof FXBD!=='undefined')FXBD.paint=4.4;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},hs=NBK.hs,K=NBK,C=DUC.C;
const PC=Object.assign({m:['#2a1a0a','#5a3a1a','#8a5a2a','#b08a5a']},C.P);
const BR_T=.7,BR_H=.3,BR_B=.5,SW_T=1.1;
const SAY={dab:['THERE.','MUCH BETTER.','HOLD STILL.','A TOUCH OF RED.','BLUE SUITS YOU.','YELLOW. OBVIOUSLY.'],mix:['MUD. WORTHLESS.','NOTHING FOR THAT.','HOW VULGAR.'],match:['EXQUISITE!','A MASTERPIECE.','YES! YES!'],stripe:['WRONG!','ALL OF IT. AGAIN.','STAND STILL!']};
const CN={r:'A TOUCH OF RED.',b:'BLUE SUITS YOU.',y:'YELLOW. OBVIOUSLY.'};
/* the anchor is the middle of the jar, 2 cells above the rim; her right shoulder (viewer's left) sits on the canvas here */
const AY=-2,SHO=[-17,-21];
FXS.B_paint={
 lay(g){const Q=fxBP(g),x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q);return{Q,x0,rim,ay:rim+AY*Q,k:g.W+'x'+g.H+':'+Q};},
 /* ---- the attic: plank walls under the roof, two rafters slanting in, a skylight shaft, an easel and paint pots on the left,
         stacked canvases, a palette and a rag on a nail on the right, floorboards along the rim ---- */
 attic(g){const F=FXS.B_paint,Y=F.lay(g);if(F.S0&&F.S0.k===Y.k)return F.S0;const Q=Y.Q,cw=Math.ceil(g.W/Q)+2,RIM=Math.round(Y.rim/Q),G=K.grid(cw,RIM+2,0,0),cx=Math.round(Y.x0/Q);
  const PL=['#1a100a','#2a1a10','#3a2616','#4e3420','#66462c'],RF=['#0e0806','#22140c','#3a2414','#563820'];
  /* the plank wall: vertical boards of uneven width, knots, nail heads, and a dithered shaft of light from the skylight up left */
  K.part(G,G=>{K.rect(G,0,0,cw,RIM,(i,j)=>{const x=i-cx,bd=Math.floor((x+200)/7),edge=((x+200)%7)===0,sh=(x+j*.55)>-34&&(x+j*.55)<-10,dith=sh&&((i+j)%2===0||(x+j*.55)>-30&&(x+j*.55)<-14);
    if(edge)return PL[0];const kn=hs(bd,Math.floor(j/9))<.07&&Math.abs(((x+200)%7)-3.5)<1.5&&j%9>3&&j%9<6;if(kn)return PL[1];if(j%23===5&&((x+200)%7===1))return '#8a7a6a';
    return K.shade(PL,.5+(hs(bd,3)-.5)*.18-(j<RIM*.3?(RIM*.3-j)*.012:0)+(dith?.22:0)-Math.abs(x)/260,i,j,.35);});},{ol:null});
  /* the rafters: two dark beams slanting down from the top corners, with a purlin across */
  for(const sd of[-1,1])K.part(G,G=>{for(let k=0;k<5;k++){const y=k,x0=sd<0?0:cw-1;for(let i=0;i<34;i++){const x=sd<0?x0+i:x0-i,yy=Math.round(i*.62)+y;if(yy<RIM)K.put(G,x,yy+14,K.shade(RF,.65-k*.12+(i%9===0?.15:0),x,yy,0));}}},{ol:'#060302'});
  K.part(G,G=>{K.rect(G,0,11,cw,3,(i,j)=>K.shade(RF,.55-j*.2+((i%11)===0?.15:0),i,j,0));},{ol:'#060302'});
  /* floorboards at the rim, seen edge on */
  K.part(G,G=>{K.rect(G,0,RIM-4,cw,4,(i,j)=>j===0?PL[4]:((i+j*3)%13===0?PL[1]:K.shade(PL,.55-j*.1,i,j,.2)));},{ol:null});
  /* left: an easel (two front legs and a back leg) holding a small canvas with a fruit study on it, a jar of brushes and paint pots on the floor */
  const ex=cx-46;
  K.part(G,G=>{K.line(G,ex-5,RIM-4,ex-1,RIM-44,'#6a4a2a');K.line(G,ex+5,RIM-4,ex+1,RIM-44,'#6a4a2a');K.line(G,ex,RIM-6,ex,RIM-40,'#4a3018');K.rect(G,ex-6,RIM-24,12,1,()=>'#7a5a34');},{ol:'#1a0e06'});
  K.part(G,G=>{K.rect(G,ex-6,RIM-42,12,17,(i,j)=>{const u=i-5.5,v=j-9;if((u*u)/16+(v*v)/20<1)return K.shade(C.P.o,.75-v*.04-u*.05,i,j,0);if(j>12)return K.shade(C.cv,.4,i,j,.2);return K.shade(C.cv,.75-j*.01,i,j,.2);});
   K.rect(G,ex-1,RIM-41,2,3,()=>C.P.g[1]);},{ol:'#3a2a1a'});
  K.part(G,G=>{K.rect(G,ex+6,RIM-10,4,6,(i,j)=>K.shade(['#4a5a6a','#7a8a9a','#aabaca'],.7-i*.15,i,j,0));for(const[k,col]of[[0,'r'],[2,'b'],[3,'y']])K.line(G,ex+6+k,RIM-10,ex+5+k*.7,RIM-17,'#7a4a20');
   K.put(G,ex+5,RIM-18,C.P.r[2]);K.put(G,ex+7,RIM-18,C.P.b[2]);K.put(G,ex+8,RIM-17,C.P.y[2]);
   for(const[k,col]of[[-12,'b'],[-8,'r']]){K.rect(G,ex+k,RIM-8,4,4,(i,j)=>j===0?C.P[col][2]:K.shade(['#3a3a40','#6a6a74','#9a9aa4'],.6-i*.12,i,j,0));K.put(G,ex+k+1,RIM-4,C.P[col][1]);}},{ol:'#14100c'});
  /* right: canvases leaning on the wall, a palette with dabs of paint hung on a nail, a paint rag */
  const rx=cx+46;
  K.part(G,G=>{for(const[o,h,w,L]of[[-3,30,12,.35],[0,26,11,.5],[3,20,10,.65]])K.rect(G,rx+o-w/2,RIM-4-h,w,h,(i,j)=>(i===0||j===0)?'#a8885a':K.shade(C.cv,L-j*.004,i,j,.2));},{ol:'#2a1a0c'});
  K.part(G,G=>{K.ell(G,rx,RIM-48,6,4,(i,j,u,v)=>{if((u-.5)**2+(v+.1)**2<.06)return null;return K.shade(['#5a3a1a','#8a5a2a','#b08050','#d0a070'],.7-v*.3-u*.1,i,j,0);});
   for(const[a,b,col]of[[-4,-49,'r'],[-2,-51,'y'],[1,-51,'b'],[-3,-46,'g'],[0,-46,'p']]){K.put(G,rx+a,RIM+b,C.P[col][2]);K.put(G,rx+a+1,RIM+b,C.P[col][1]);}},{ol:'#1a0e06'});
  K.part(G,G=>{K.put(G,rx,RIM-53,'#9a9aa8');K.poly(G,[[rx-9,RIM-38],[rx-4,RIM-39],[rx-3,RIM-30],[rx-6,RIM-27],[rx-9,RIM-31]],(i,j)=>(i+j)%4===0?C.P.r[1]:K.shade(['#6a6258','#9a9284','#c8c0b0'],.6,i,j,.4));},{ol:'#2a2218'});
  const b=K.bake(G);b.k=Y.k;return F.S0=b;},
 /* the clean patch of wall where the portrait has hung for three hundred years: the same boards, but paler and warmer, because the frame
    kept the smoke and the sun off them; a ring of old dust and grime where its edge met the wall, soft at the corners; the nail stays in
    the wall. Drawn on the wall's own grid in the frame's own outline (moulding, corner scrolls and the shell on top), never below the
    floorboards, and only ever seen when the frame has drifted off it */
 patch(g){const F=FXS.B_paint,Y=F.lay(g);if(F.S1&&F.S1.k===Y.k)return F.S1;const Q=Y.Q,cw=Math.ceil(g.W/Q)+2,RIM=Math.round(Y.rim/Q),G=K.grid(cw,RIM+2,0,0),cx=Math.round(Y.x0/Q),ay=Math.round(Y.ay/Q);
  const CL=['#2a1c12','#46301e','#5e4228','#785638','#94704a'],DU=['#140c06','#22150c'];
  const inF=(x,y)=>(x>=-37&&x<37&&y>=-66&&y<-5)||(y<-66&&((x+.5)/9)**2+((y+.5+67)/4.5)**2<1)||[[-35,-64],[34,-64],[-35,-8],[34,-8]].some(([a,b])=>((x+.5-a)/4.6)**2+((y+.5-b)/4)**2<1);
  K.part(G,G=>{for(let j=0;j<RIM-4;j++)for(let i=0;i<cw;i++){const x=i-cx,y=j-ay;if(!inF(x,y))continue;
    const ed=!inF(x-1,y)||!inF(x+1,y)||!inF(x,y-1)||!inF(x,y+1),e2=!ed&&(!inF(x-2,y)||!inF(x+2,y)||!inF(x,y-2)||!inF(x,y+2));
    const bd=Math.floor((x+200)/7),edge=((x+200)%7)===0;
    if(ed){K.put(G,i,j,(i+j)%3===0?DU[1]:DU[0]);continue;}
    if(edge){K.put(G,i,j,e2&&(i+j)%2?DU[1]:CL[0]);continue;}
    if(e2&&(i+j)%2===0){K.put(G,i,j,CL[1]);continue;}
    const kn=hs(bd,Math.floor(j/9))<.07&&Math.abs(((x+200)%7)-3.5)<1.5&&j%9>3&&j%9<6;if(kn){K.put(G,i,j,CL[1]);continue;}
    K.put(G,i,j,K.shade(CL,.52+(hs(bd,3)-.5)*.18-(y<-58?(-58-y)*.01:0),i,j,.35));}},{ol:null});
  /* the nail, left in the wall where the wire hung */
  K.part(G,G=>{K.put(G,cx,ay-74,'#9a9aa8');K.put(G,cx+1,ay-73,'#0c0704');K.put(G,cx,ay-73,'#4a4a54');},{ol:null});
  const b=K.bake(G);b.k=Y.k;return F.S1=b;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_paint,Y=F.lay(g),Q=Y.Q,dead=s.dnt!=null,p2=s.p2t!=null;
  if(!s.tx){s.tx=[];s.pt=[];s.blink=3;s.lk=0;s.say=0;s.smk=0;s.cry=0;s.hx=Y.x0+SHO[0]*Q;s.hy=Y.ay+SHO[1]*Q;s.mt=0;s.fx=0;s.fy=0;s.gx=0;s.gy=0;s.gT=1;}
  const a=s.age;
  /* the entrance: the sheet over the frame, it slides off and falls, her eyes open, she looks you over */
  s.sheet=a<.6?0:a<1.5?1+Math.min(3,Math.floor((a-.6)/.22)):5;
  if(a>.6&&!s.i0){s.i0=1;for(let k=0;k<26;k++)s.pt.push({x:Y.x0+(Math.random()-.5)*74*Q,y:Y.ay-(10+Math.random()*60)*Q,vx:(Math.random()-.5)*40,vy:-10-Math.random()*30,t:-Math.random()*.6,c:k%2?'#d8ccb0':'#a89a80',g:30,sp:1});}
  if(a>1.4&&!s.i1){s.i1=1;A.shakeJar(1.5,.12);for(let k=0;k<14;k++)s.pt.push({x:Y.x0+(-40+Math.random()*30)*Q,y:Y.ay-4*Q,vx:(Math.random()-.3)*80,vy:-20-Math.random()*50,t:0,c:'#c8bca0',g:60,sp:1});}
  if(a<3){s.eyes=a<1.9?'closed':a<2.15?'half':'open';s.lk=a<2.3?0:a<2.6?-1:a<2.9?1:0;}
  if(a>2.6&&!s.i2){s.i2=1;s.tx=[{s:'HOLD STILL, DARLING.',t:0,c:'#ffe8c8',sz:19}];s.say=2;}
  /* she will not stay on her nail: after the entrance the whole portrait lifts off the wall and floats about the attic, bobbing, drifting to a new
     spot every few seconds; before she paints she floats over toward the fruit; in phase 2 she darts about in jerks; beaten, she drops back to the nail */
  {const br0=l&&l.br;if(!dead&&a>3.6){s.gT-=dt;if(br0&&br0.k==='dab'){s.gx=cl(Math.round((br0.x-Y.x0)/Q*.45),-16,16);s.gy=-2;}else if(br0)s.gx=0;else if(s.gT<=0){s.gT=p2?1.2+Math.random()*1.2:3.5+Math.random()*2.5;let n;do{n=Math.round((Math.random()*2-1)*(p2?18:14));}while(Math.abs(n-s.gx)<5);s.gx=n;s.gy=-2-Math.round(Math.random()*(p2?5:3));}}
   else if(dead){s.gx=0;s.gy=0;}else{s.gx=0;s.gy=a>3?-2*sm((a-3)/.6):0;}
   const k=dead?10:p2?9:2.6;s.fx=ez(s.fx,s.gx,k,dt);s.fy=ez(s.fy,s.gy+(dead||a<3.6?0:Math.round(Math.sin(a*(p2?2.6:1.4))*1.4)),k,dt);}
  const OX=fq(s.fx*Q,Q),OY=fq(s.fy*Q,Q);s.OX=OX;s.OY=OY;
  /* her eyes follow the fruit you hold; she watches her brush when she paints; a blink now and then, a smirk now and then */
  const br=l&&l.br;if(a>3&&!dead){const tgt=br?cl((br.x-Y.x0)/(g.W*.3),-1,1):l&&l.hx!=null?cl((l.hx-Y.x0)/(g.W*.35),-1,1):0;s.lk=ez(s.lk,tgt,6,dt);}
  s.blink-=dt;if(s.blink<-.13)s.blink=2.2+Math.random()*3;if(a>4&&!dead&&s.smk<=0&&Math.random()<dt*.15)s.smk=1.4;if(s.smk>0)s.smk-=dt;
  /* her brush: the arm stretches out of the canvas to the fruit, dabs, and goes back; the sweep crosses the whole jar */
  let tx=Y.x0+OX+SHO[0]*Q,ty=Y.ay+OY+SHO[1]*Q,pose='up';s.out=0;
  if(br&&!dead){s.out=1;const t=br.t;
   if(br.k==='dab'){const fx=br.x-2*Q,fy=br.y-br.r-12*Q;if(t<BR_T){const u=sm(t/BR_T);tx+=(fx-tx)*u;ty+=(fy-ty)*u-Math.sin(u*Math.PI)*10*Q;pose='up';}
     else if(t<BR_T+BR_H){tx=fx;ty=fy+Q*(Math.floor((t-BR_T)/.08)%2);pose='drip';}else{const u=sm((t-BR_T-BR_H)/BR_B);tx=fx+(tx-fx)*u;ty=fy+(ty-fy)*u;pose='up';s.out=u<.98?1:0;}}
   else{const y=br.y-Q*2;if(t<BR_T){const u=sm(t/BR_T);tx+=(br.x0-16*Q-tx)*u;ty+=(y-ty)*u;pose='side';}
     else if(t<BR_T+SW_T){const u=sm((t-BR_T)/SW_T);tx=br.x0-16*Q+(br.x1-br.x0)*u;ty=y+Math.round(Math.sin(u*14))*Q;pose='side';
      if(Math.random()<dt*30)s.pt.push({x:tx+16*Q,y:ty-2*Q,vx:(Math.random()-.5)*60,vy:-20-Math.random()*60,t:0,c:PC[br.c][2],g:300,sp:1});}
     else{const u=sm((t-BR_T-SW_T)/BR_B);tx=br.x1-16*Q+(tx-br.x1+16*Q)*u;ty=y+(ty-y)*u;pose='up';s.out=u<.98?1:0;}}}
  s.hx=tx;s.hy=ty;s.pose=pose;s.bc=br?br.c:'r';
  /* phase 2: WRONG! ALL WRONG!: the gilt cracks, her face crazes, the paint runs from her eyes */
  if(p2&&!s.h2){s.h2=1;s.tx=[{s:'WRONG! ALL WRONG!',t:0,c:'#ff5a4a',sz:26}];s.say=2.4;A.shakeJar(5,.4);for(let k=0;k<16;k++)s.pt.push({x:Y.x0+(Math.random()-.5)*74*Q,y:Y.ay-(Math.random()*64)*Q,vx:(Math.random()-.5)*90,vy:-30-Math.random()*70,t:0,c:k%3?'#f0d060':'#3a2008',g:300,sp:1});}
  s.hot=p2&&!dead;if(s.hot)s.cry=Math.min(3,(s.cry||0)+dt*1.2);
  /* beaten: the paint slides down the canvas, drips off the frame, the frame slips on its nail */
  if(dead){const d=s.dnt;s.mt=cl(Math.floor((d-.35)/.5)+1,0,5);
   if(!s.d0){s.d0=1;s.tx=[{s:'NO- NOT MY FACE-',t:0,c:'#ff8a7a',sz:22}];A.shakeJar(4,.35);}
   if(d>.4&&d<3&&Math.random()<dt*14){const x=Y.x0+(-30+Math.random()*60)*Q,cols=[C.gw[3],C.gw[2],C.um[3],C.dr[2],C.sk[2],C.rf[2]];s.pt.push({x,y:Y.ay-6*Q,vx:0,vy:10,t:0,c:cols[Math.floor(Math.random()*cols.length)],g:260,dr:1,lf:2});}
   if(d>3.05&&!s.d1){s.d1=1;A.shakeJar(3,.2);}
   if(d>3.3&&!s.d2){s.d2=1;s.tx=[{s:'...just a sketch.',t:0,c:'#efe4cc',sz:17}];}}
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<1.8);for(const p of s.pt){p.t+=dt;if(p.t<0)continue;p.vy+=(p.g||300)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}s.pt=s.pt.filter(p=>p.t<(p.lf||1)&&!(p.dr&&p.y>Y.rim-Q));
  if(s.say>0)s.say-=dt;if(s.mad>0)s.mad-=dt;},
 ev(s,n,o,A,g){const F=FXS.B_paint,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;
  const splat=(x,y,c,k,sp)=>{for(let i=0;i<k;i++){const a=Math.random()*6.3,v=40+Math.random()*(sp||90);s.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,t:0,c:PC[c][1+Math.floor(Math.random()*3)],g:400,sp:1});}};
  if(n==='pwash'){for(const[x,y,r,c]of o.p)splat(x,y,c,6,60);return;}
  if(s.dnt!=null)return;const pick=a=>a[Math.floor(Math.random()*a.length)],say=(k,c,w)=>{if(s.say>0)return;s.say=2.2;s.tx=[{s:w||pick(SAY[k]),t:0,c:c||'#ffe8c8',sz:18}];};
  if(n==='pdab'){splat(o.x,o.y-o.r*.4,o.c,8);s.smk=1;say('dab',null,Math.random()<.5?CN[o.c]:null);}
  else if(n==='pmix'){splat(o.x,o.y,o.c,10,120);s.say=0;say('mix','#c8a080');s.mad=1.2;}
  else if(n==='pmatch'){splat(o.x,o.y,o.c,14,140);s.say=0;say('match','#fff0a0');s.smk=1.6;}
  else if(n==='pstripe'){s.say=0;say('stripe','#ff6a5a');A.shakeJar(2,.2);}},
 /* behind the jar: the attic, the frame and the painting, the dust sheet in the entrance */
 bg(c,g,s,t){const F=FXS.B_paint,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;const dead=s.dnt!=null,d=s.dnt||0;
  K.draw(c,F.attic(g),0,0,Q);
  /* the frame slips on its nail when she is beaten: down 3 cells, a little bounce */
  const fd=dead&&d>3?(d<3.12?Math.round((d-3)/.12*4):d<3.2?3:4):0,OX=s.OX||0,OY=s.OY||0,fy=Y.ay+OY+fd*Q,fx=Y.x0+OX;
  /* the clean patch of wall and the nail she hangs on: under the frame, seen only when she drifts off it or slips when beaten */
  K.draw(c,F.patch(g),0,0,Q);s._fy=fy-Y.ay-(s.OY||0);
  const ck=s.h2?(s.p2t!=null&&s.p2t>.6?2:1):0;K.draw(c,DUC.frame({crack:ck,drop:fd?1:0}),fx,fy,Q);
  const eyes=dead?'closed':s.blink<0?'closed':s.hot?'wide':s.mad>0?'half':(s.eyes||'open');
  const mouth=dead?'open':s.hot?(Math.floor(t*3)%3?'shout':'open'):s.mad>0?'flat':s.smk>0?'smirk':'smile';
  const o={eyes,look:Math.round(s.lk),mouth,arm:s.out?0:1,cry:s.hot?Math.floor(s.cry):0,crk:s.hot?1:0,hot:s.hot?1:0};if(dead)o.melt=s.mt;
  if(dead&&s.mt>=1){o.eyes='closed';o.cry=0;o.crk=0;o.hot=0;}
  K.draw(c,DUC.lady(o),fx,fy,Q);
  /* where her arm leaves the canvas: a ring of torn paint round the shoulder */
  if(s.out){const sx=fx+SHO[0]*Q,sy=fy+SHO[1]*Q;for(let k=0;k<14;k++){const a=k/14*6.283,px=fq(sx+Math.cos(a)*5*Q,Q),py=fq(sy+Math.sin(a)*4*Q,Q);c.fillStyle=k%2?C.um[0]:C.gw[4];c.fillRect(px,py,Q,Q);}}
  /* the dust sheet: draped over the frame, slides off to the left and drops out of sight */
  if(s.sheet<5){c.save();c.beginPath();c.rect(0,0,g.W,Y.rim);c.clip();const f=Math.min(4,s.sheet),fall=s.sheet>=4?Math.max(0,(s.age-1.26)*(s.age-1.26)*900):0;K.draw(c,DUC.cloth(f),Y.x0,fq(Y.ay+fall,Q),Q);c.restore();}
  /* the sheet keeps falling after it has left the frame */
  if(s.sheet===5&&s.age<2.2){c.save();c.beginPath();c.rect(0,0,g.W,Y.rim);c.clip();const fall=(s.age-1.26)**2*900;K.draw(c,DUC.cloth(4),Y.x0,fq(Y.ay+fall,Q),Q);c.restore();}},
 /* a painted fruit: the fruit, glazed with the colour, three thick pixel brush strokes across it (cached per size and colour) */
 paint(c,x,y,r,l,pc,Q){const F=FXS.B_paint;F.PK=F.PK||new Map();const k=l+':'+Math.round(r)+':'+pc+':'+Q;let b=F.PK.get(k);
  if(!b){const n=Math.ceil(r*2+Q*4),cv=document.createElement('canvas');cv.width=cv.height=n;const x2=cv.getContext('2d'),m=n/2,R=PC[pc];drawFruit(x2,m,m,r,l);
   x2.globalCompositeOperation='source-atop';x2.globalAlpha=.8;x2.fillStyle=R[2];x2.fillRect(0,0,n,n);x2.globalAlpha=1;
   const P=Math.max(2,Math.round(Q*.75));for(let s2=0;s2<3;s2++){const oy=m+(s2-1)*r*.5,w=r*(s2===1?1.5:1.1);for(let u=-w/2;u<w/2;u+=P){const px=Math.round((m+u)/P)*P,py=Math.round((oy-u*.35)/P)*P;x2.fillStyle=R[3];x2.fillRect(px,py,P,P);x2.fillStyle=R[1];x2.fillRect(px,py+P,P,P);}}
   x2.fillStyle='#ffffff';x2.fillRect(Math.round((m-r*.45)/P)*P,Math.round((m-r*.5)/P)*P,P,P);
   F.PK.set(k,b={cv,m});}
  c.drawImage(b.cv,Math.round(x-b.m),Math.round(y-b.m));},
 back(c,g,s,t){},
 /* over the fruit: her arm out of the canvas with the brush, and the paint flying */
 front(c,g,s,t){const F=FXS.B_paint,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;
  if(s.out){const sx=Y.x0+(s.OX||0)+SHO[0]*Q,sy=Y.ay+(s.OY||0)+SHO[1]*Q,dx=Math.round((fq(s.hx,Q)-sx)/Q),dy=Math.round((fq(s.hy,Q)-sy)/Q);K.draw(c,DUC.arm(dx,dy,s.pose,s.bc),sx,sy,Q);}
  for(const p of s.pt){if(p.t<0)continue;c.fillStyle=p.c;if(p.dr){c.fillRect(fq(p.x,Q),fq(p.y,Q)-Q,Q,Q*2);continue;}const w=(p.sp||1)*Q;c.fillRect(fq(p.x,Q),fq(p.y,Q),w,w);}},
 /* her lines: each on a plate that grows out of the name plate at the foot of her frame, dark umber in a gilt rim with cut corners, so the
    words never sit on the gilt or the paint; the plate moves with the frame and drops with it when she is beaten */
 top(c,g,s,t){const F=FXS.B_paint,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;const n=s.tx.length;let k=0;const px=Y.x0+(s.OX||0),py=Y.ay+(s.OY||0)+(s._fy||0)-7*Q,MW=70*Q;
  for(const q of s.tx){const u=q.t,al=u<1.3?1:Math.max(0,1-(u-1.3)*2.5);let sz=q.sz;c.font=`800 ${sz*FS}px ${FD}`;let w=c.measureText(q.s).width;
   if(w>MW-6*Q){sz*=(MW-6*Q)/w;w=MW-6*Q;}const pop=u<.08?.7+u*3.7:1;
   const bw=Math.ceil((w*pop+6*Q)/Q/2)*2*Q,bh=Math.ceil((sz*FS*pop+4*Q)/Q)*Q,x=fq(px-bw/2,Q),y=fq(py-bh/2-(n-1-k)*(bh+Q),Q);
   c.globalAlpha=al;
   c.fillStyle='#120804';c.fillRect(x+Q,y,bw-2*Q,bh);c.fillRect(x,y+Q,bw,bh-2*Q);
   c.fillStyle=C.gd[2];c.fillRect(x+Q,y+Q,bw-2*Q,bh-2*Q);
   c.fillStyle=C.gd[4];c.fillRect(x+Q,y+Q,bw-3*Q,Q);c.fillRect(x+Q,y+Q,Q,bh-3*Q);
   c.fillStyle=C.gd[0];c.fillRect(x+2*Q,y+bh-2*Q,bw-3*Q,Q);c.fillRect(x+bw-2*Q,y+2*Q,Q,bh-3*Q);
   c.fillStyle='#24140a';c.fillRect(x+2*Q,y+2*Q,bw-4*Q,bh-4*Q);c.fillStyle='#2e1a0e';c.fillRect(x+2*Q,y+2*Q,bw-4*Q,Q);
   const tc=q.dk?'#efe4cc':q.c;T(c,q.s,px+Q*.5,y+bh/2+Q*.5,sz*pop,'#0a0402','center',FD);T(c,q.s,px,y+bh/2,sz*pop,tc,'center',FD);k++;}c.globalAlpha=1;}
};
})();
