/* Overripe boss scene: Helix (21 Dec 2026, from Dee's notebook sketch). NOT wired into the game yet: see helix-notes.md for the engine, core.js and rogue.js parts.
   Load after fx.js and art/bosses/helix.js. It adds the arena (ARENA.B_helix), the scene (FXS.B_helix) and FXBD.helix (4.8 s defeat).
   Who she is: Helice, the willow nymph who nursed Zeus on Mount Ida, now a dead willow behind your jar, its two great branches twisted into DNA.
   She is life, and the stages of it. She starts the jar dead and grey (no face: Dee). Her roots come over the rim and down the walls, and up
   through the jar's floor to reach the bottom; she starts with two and puts out more as your score climbs. Each takes a fruit, coils round it
   and drinks it: the fruit greys, can't merge, and green life runs up the root into her. As she drinks she sprouts: her bark warms, her DNA
   starts to turn, buds, leaves, long weeping fronds, catkins, and at last moss and mushrooms; the dead hillside round the jar greens with her.
   Turn a fruit she holds to stone and she recoils, stunned, and lets everything go. In phase 2 ("New life") she draws every fruit she holds
   up her roots in one gulp, bursts into full bloom and puts out two more roots. Beaten, she goes through autumn: her leaves turn and fall,
   her DNA unzips, her roots wither and let go, and she shrivels, cell by cell, into a small dead tree (Dee).
   She is bigger than the Kraken: she needs a wider boss sky (BSKYB.helix 1.5).
   Live state (engine fxLv): B_helix:{p,ph,done,on,hx,hy,hr,lf,ro,st,sv,nr}
     hx,hy,hr  the held fruit (kept for the engine; she has no eyes)
     lf        how alive she is, 0 (dead) to 1 (in full flower). The engine sets it (see helix-notes.md); the scene eases to it.
     ro        one entry per root: [x,y,r] of the fruit it holds, or null while it waits
     st        1 while she is stunned (a fruit she held turned to stone)
     sv        1 while she starves (Dee's balance lever: no root holds a fruit, so she wilts)
     nr        how many roots she has: 2 at the start, one more for each fifth of your target you score (up to 6), two more in phase 2 (up to 8)
   Events: fx.ev('hgrab',{k}) root k takes a fruit; fx.ev('hpulse',{k}) a drained fruit counts as a merge for her (a pulse runs up root k);
     fx.ev('hstone',{k}) the fruit root k holds turned to stone; fx.ev('hnew',{f:[[x,y,r,k],...]}) phase 2: she draws up every fruit she holds.
   Pixel art at the boss grid: the tree and the roots are stamped on a 12 fps clock (the DNA turns on it, the fronds sway on it), so no
   outline crawls; drained life, pollen and falling leaves move on whole cells. The hillside behind is cached, dead and living, and the
   living one spreads out from her foot, cell by cell, as she lives. */
(function(){
if(typeof FXS==='undefined'||typeof HLX==='undefined')return;
/* Mount Ida: a grey dead dusk to start (the bg0 hillside paints over this and greens with her) */
ARENA.B_helix={sky:['#3c3a46','#6a6470'],gr:'#2c2620',wx:'dust',wn:.25,wc:['#cfc6b4','#8a8274'],dk:.08,jar:['#3a3428',.06],vg:.5};
if(typeof FXBD!=='undefined')FXBD.helix=4.8;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},hs=HLX.hs,by=HLX.by,
 lerp=(a,b,u)=>a+(b-a)*u,mixP=(A,B,u)=>A.map((p,k)=>[lerp(p[0],B[k][0],u),lerp(p[1],B[k][1],u)]);
const GW=150,GH=152,GOX=75,GOY=112,RW=126,RH=152,ROX=63,ROY=14;
FXS.B_helix={
 /* the frame, in world units for its settled zoom (like the Kraken's), so it never moves while the zoom eases in */
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.helix)||1.5,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q);
  return{Q,z,sl,sr,st,hb,x0,rim,k:W+'x'+H+':'+Q+':'+Math.round(sl)};},
 lay2(g){const F=FXS.B_helix,Y=F.lay(g);if(!F.L||F.L.k!==Y.k){const mk=(w,h,ox,oy)=>{const G=HLX.grid(w,h,ox,oy),cv=document.createElement('canvas');cv.width=w;cv.height=h;
    return{G,cv,x:cv.getContext('2d'),img:new ImageData(w,h)};};F.L={k:Y.k,t:mk(GW,GH,GOX,GOY),d:mk(GW,GH,GOX,GOY),r:mk(RW,RH,ROX,ROY),yard:null,bed:null};F.L.d.done=0;}return Y;},
 /* ---- her roots: eight slots, used in this order as your score climbs (the engine passes how many she has, nr). Top roots come out of her foot,
   arch over the rim and hang down into the jar (0 and 1 at the corners, down the walls; 4 and 5 nearer the middle). Bottom roots (Dee: so she can
   reach the bottom of the jar) push up through the jar's floor (2 and 3 out wide, 6 and 7 near the middle). All in cells from her foot ---- */
 SL:[{b:0,e:46.4,T:36,r:3.1},{b:0,e:46.4,T:36,r:3.1},{b:1,e:31,T:22,r:2.8},{b:1,e:31,T:22,r:2.8},{b:0,e:24,T:28,r:2.6},{b:0,e:24,T:28,r:2.6},{b:1,e:11,T:18,r:2.4},{b:1,e:11,T:18,r:2.4}],
 rootIdle(k,t){const F=FXS.B_helix,L=F.SL[k],sx=k%2?1:-1,e=L.e,T=L.T,ph=k*1.7,wx=Math.sin(t*1.6+ph)*3.2,wy=Math.cos(t*1.15+ph)*2.2,cu=Math.sin(t*.9+ph*1.3),fy=F.fy||120;
  if(L.b)return[[sx*e,fy+7],[sx*e,fy+3],[sx*(e+.4),fy-1],[sx*(e-.3),fy-5],[sx*(e+.2),fy-9],[sx*(e-.2),fy-13],[sx*(e+wx*.3),fy-T*.7+wy*.4],[sx*(e+wx*.6),fy-T*.85+wy*.6],[sx*(e+wx),fy-T+wy-cu*2]];
  if(e>40)return[[sx*8,-1.5],[sx*17,-5.6],[sx*31,-7.4],[sx*42,-5],[sx*47.4,.6],[sx*46.8,9],[sx*45.6,19],[sx*(43.8-wx*.4),29+wy*.5],[sx*(41.2-wx),36+wy-cu*2]];
  return[[sx*5,-2],[sx*e*.4,-7.5],[sx*e*.75,-8.6],[sx*(e+1),-4],[sx*e,2],[sx*(e-.3),9],[sx*(e+.2),16],[sx*(e-wx*.4),T*.8+wy*.5],[sx*(e-.5-wx),T+wy-cu*2]];},
 rootGrab(k,tx,ty,tr){const F=FXS.B_helix,L=F.SL[k],sx=k%2?1:-1,e=L.e,I=F.rootIdle(k,0);
  if(L.b){const by2=ty+tr+3;return[I[0],I[1],I[2],I[3],[sx*e,lerp(I[4][1],by2,.4)],[lerp(sx*e,tx,.45),lerp(I[4][1],by2,.85)],[tx+sx*(tr+2)*.6,by2],[tx+sx*(tr+2.5),ty+tr*.3],[tx+sx*tr*.8,ty+tr*.1]];}
  const wl=e>40?46.4:e,w=Math.max(Math.abs(tx)+tr+3,Math.min(wl,Math.abs(tx)+tr+12)),dy=Math.max(8,ty-tr-4);
  return[I[0],I[1],I[2],I[3],I[4],[sx*(wl-.2),lerp(8,dy,.45)],[sx*Math.min(wl-.8,w),dy],[tx+sx*(tr+3),ty-tr*.45],[tx+sx*tr*.8,ty-tr*.2]];},
 /* limp (stunned): a top root hangs short off the rim; a bottom root sinks back to a stub in the floor */
 rootLimp(k){const F=FXS.B_helix,L=F.SL[k],I=F.rootIdle(k,0),sx=k%2?1:-1;
  if(L.b){const x=I[0][0],fy=F.fy||120;return[I[0],I[1],I[2],[x,fy-2],[x+sx*.2,fy-2.6],[x,fy-3],[x-sx*.2,fy-3.3],[x,fy-3.6],[x,fy-3.8]];}
  const x=I[4][0];return[I[0],I[1],I[2],I[3],I[4],[x-sx*.3,5],[x-sx*.5,9],[x-sx*.9,12],[x-sx*1.3,14]];},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_helix,Y=F.lay2(g),{Q,x0,rim}=Y,K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age;F.fy=Math.round((g.bot-rim)/Q);
  if(a<=dt*1.01||s.rt==null){Object.assign(s,{lf:0,lfS:0,tw:0,twq:0,sink:110,dna:0,rq:-1,lx:0,ly:1,blk:0,bt:4,gulp:0,hgT:null,stn:0,bl:0,wilt:0,aut:0,fall:0,unzip:0,
    rt:[0,1,2,3,4,5,6,7].map(k=>({g:0,e:0,cg:0,th:0,tg:null,lim:0,stn:0,wit:0,on:k<2,sh:0})),mo:[],pu:[],ab:[],pt:[],tx:[],said:{},sd:null,rS:[]});}
  /* ---- the intro: the dead willow pushes up from behind the jar, its DNA branches unfurl, its roots slither over the rim ---- */
  if(!dead){s.sink=a<1.5?Math.round((1-sm((a-.15)/1.35))*110):0;s.dna=cl((a-1.3)/.9,0,1);
   if(a>.2&&a<1.5&&Math.random()<dt*10)F.bits(s,x0+(Math.random()-.5)*30*Q,rim-Q,2,{c:['#8a8274','#5e574c'],v:30,up:40,gv:120,T:.8});
   if(a>2.25&&!s.said.in){s.said.in=1;if(!RMO)A.shakeJar(3*K,.35);}
   if(a>2.95&&!s.said.w){s.said.w=1;F.say(s,'...so thirsty...',{col:'#cfd8c0',T:1.6});}}
  /* ---- life: eased toward what the engine says, slowly, so she greens gradually through the jar ---- */
  const lt=dead?s.lf:Math.max(cl(l.lf||0,0,1),p2&&s.p2t>1.2?.88:0);s.lf=ez(s.lf,a<2.4&&!dead?0:lt,s.bl>0?3:1.1,dt);
  s.wilt=ez(s.wilt,l.sv&&!dead&&!p2?1:0,1.2,dt);
  /* the DNA turns once she lives: still while dead, faster in flower, faster still in phase 2, winding down when beaten */
  const tws=dead?Math.max(0,1-s.dnt/1.6)*.8:s.lf*1.1+(p2?.9:0);s.tw+=dt*tws;
  /* ---- her gaze follows the fruit you hold ---- */
  const hx=l.hx!=null?l.hx:x0,hy=l.hy!=null?l.hy:rim;s.lx=ez(s.lx,cl((hx-x0)/(g.W*.25),-1,1),6,dt);s.ly=ez(s.ly,hy>rim-30*Q?1:0,4,dt);
  if(a>3.4&&!dead){s.bt-=dt;if(s.bt<0){s.blk=.13;s.bt=3+Math.random()*4;}}if(s.blk>0)s.blk-=dt;
  if(s.gulp>0)s.gulp-=dt;if(s.hgT!=null){s.hgT+=dt;if(s.hgT>1.1)s.hgT=null;}
  /* ---- the roots ---- */
  const nr=dead?8:Math.min(8,l.nr||2),stun=!!l.st&&!dead;if(!p2)s.nrP=nr;
  for(let k=0;k<8;k++){const R=s.rt[k];if(k<nr&&(!p2||s.p2t>1.3||k<(s.nrP||2)))R.on=true;if(!R.on)continue;
   const gt=dead?R.g:a<2.2?0:stun?.35:1;R.g=ez(R.g,gt,stun?4:a<3.2?3.2:1.6,dt);if(!dead&&a>2.2&&a<3.2)R.g=Math.max(R.g,cl((a-2.2)/.9,0,1));
   const ro=l.ro&&l.ro[k];
   if(R.hold>0){R.hold-=dt;R.e=1;R.cg=Math.max(0,R.hold/1.1);R.th=0;continue;}
   /* turned to stone: the stone creeps up from the fruit into the root's tip before it lets go */
   if(R.stn>0&&R.stn<1&&R.tg){R.stn=Math.min(1,R.stn+dt*2.2);R.e=1;R.cg=1;if(R.stn>=1){const Y2=F.lay(g);F.bits(s,Y2.x0+R.tg[0]*Q,Y2.rim+R.tg[1]*Q,10,{c:['#a2a0a8','#74727a','#cac9ce'],v:80,up:30,gv:200,T:.7});R.tg=null;R.e=0;R.cg=0;}continue;}
   if(ro&&!stun&&!dead){const tx=(ro[0]-x0)/Q,ty=(ro[1]-rim)/Q,tr=ro[2]/Q;if(!R.tg||Math.hypot(R.tg[0]-tx,R.tg[1]-ty)>.6){R.tg=[tx,ty,tr];}
    R.e=Math.min(1,R.e+dt/.9);if(R.e>=1)R.cg=Math.min(1,R.cg+dt/.35);if(R.cg>=1)R.th+=dt;}
   else{R.cg=Math.max(0,R.cg-dt*3);if(R.cg<=0)R.e=Math.max(0,R.e-dt*1.5);R.th=0;if(R.e<=0)R.tg=null;}
   R.lim=ez(R.lim,stun?1:0,stun?6:1.5,dt);if(!stun&&R.stn>=1&&R.lim<.05)R.stn=0;
   if(dead)R.wit=cl((s.dnt-.4)/1.2,0,1);
   /* drained life: a green mote leaves the fruit every so often and runs up the root */
   if(R.cg>=1&&!dead&&!stun){R.sh-=dt;if(R.sh<=0){R.sh=.42;s.mo.push({k,u:1});}}}
  for(const m of s.mo)m.u-=dt*.95;s.mo=s.mo.filter(m=>m.u>0&&s.rt[m.k].cg>.5);
  for(const p of s.pu){p.u-=dt*1.4;if(p.u<=0&&!p.done){p.done=1;s.gulp=.9;s.lfS=.6;F.bits(s,x0+(Math.random()-.5)*20*Q,rim-56*Q,10,{c:['#bce078','#6cb446','#f0dc66'],v:70,up:30,gv:60,T:1});}}s.pu=s.pu.filter(p=>p.u>-.1);
  /* stunned: she clenches, then goes dizzy until the engine says she's over it */
  if(stun){s.stn+=dt;}else if(s.stn>0)s.stn=0;
  /* ---- phase 2, New life: she draws up what she holds, then bursts into flower ---- */
  if(p2&&!dead){const q=s.p2t;if(q>1.2&&!s.said.nl){s.said.nl=1;s.bl=1;F.say(s,'NEW LIFE.',{big:1.5,col:'#d8ff9a',T:1.6});if(!RMO)A.shakeJar(5*K,.5);
    for(let k=0;k<26;k++)F.bits(s,x0+(Math.random()-.5)*90*Q,rim-(40+Math.random()*45)*Q,1,{c:['#bce078','#6cb446','#f0dc66','#fff8c2'],v:90,up:20,gv:40,T:1.6});}}
  s.bl=Math.max(0,s.bl-dt*.7);
  for(const b of s.ab)b.u-=dt*.85;s.ab=s.ab.filter(b=>b.u>0);
  /* ---- beaten: autumn, her leaves turn and fall, her DNA unzips, her roots wither and let go, then she shrinks into a small shrivelled dead tree (Dee) ---- */
  if(dead){const d=s.dnt;if(!s.said.d){s.said.d=1;F.say(s,'...sleep now.',{col:'#f0d8a0',T:1.8});if(!RMO)A.shakeJar(3*K,.4);}
   s.aut=cl(d/1.1,0,1);s.fall=cl((d-.7)/1.5,0,1);s.unzip=cl((d-.5)/1.4,0,1);s.dz=cl((d-1.7)/1.1,0,1);if(d>1.7&&!s.said.dz){s.said.dz=1;if(!RMO)A.shakeJar(2*K,.3);for(let k=0;k<20;k++)F.bits(s,x0+(Math.random()-.5)*50*Q,rim-(10+Math.random()*60)*Q,1,{c:['#4c4440','#6e665e','#958c82'],v:40,up:10,gv:90,T:1.1});}
   if(d>.7&&d<2.4&&Math.random()<dt*24)F.leaf(s,x0+(Math.random()-.5)*110*Q,rim-(30+Math.random()*50)*Q,1);
}
  /* leaves fall now and then while she lives, more while she starves */
  if(!dead&&s.lf>.35&&Math.random()<dt*(.5+s.wilt*3))F.leaf(s,x0+(Math.random()-.5)*100*Q,rim-(25+Math.random()*45)*Q,0);
  for(const p of s.pt){p.t+=dt;p.vy+=p.gv*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.lf){p.vx=Math.sin(p.t*3+p.ph)*16*Q/4;p.vy=Math.min(p.vy,20*Q/4);}}s.pt=s.pt.filter(p=>p.t<p.T);
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<q.T);
  /* ---- stamp the tree and the roots on the 12 fps clock ---- */
  const rq=RMO?0:Math.floor(a*12);if(rq!==s.rq){s.rq=rq;F.render(g,s);}},
 bits(s,x,y,n,o){for(let i=0;i<n;i++){const an=Math.random()*6.283,v=(o.v||60)*(.4+Math.random()*.8);s.pt.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v-(o.up||0),t:0,T:(o.T||.7)*(.6+Math.random()*.6),c:o.c[i%o.c.length],gv:o.gv||0});}},
 leaf(s,x,y,au){const A=au?['#ea9c2c','#bc6018','#fad66c']:['#6cb446','#357e32','#bce078'];s.pt.push({x,y,vx:0,vy:8,t:0,T:3.2,c:A[Math.floor(Math.random()*3)],gv:0,lf:1,ph:Math.random()*6});},
 say(s,txt,o={}){s.tx.push({s:txt,t:0,big:o.big||1,col:o.col||'#e8f0d8',T:o.T||1.2});},
 /* ---- stamping ---- */
 render(g,s){const F=FXS.B_helix,Y=F.lay2(g),{Q,x0,rim}=Y,l=s.l,T=F.L.t,Rl=F.L.r,tq=s.rq/12,dead=s.dnt!=null,p2=s.p2t!=null;
  HLX.clear(T.G);const lv=cl(s.lf+(s.lfS>0?.04:0),0,1),dz=s.dz||0;
  HLX.tree(T.G,{life:lv,tw:Math.round(s.tw*12)/12*Math.PI*.5,t:tq,aut:s.aut,fall:s.fall,unzip:s.unzip,sway:p2?1.5:1,bloom:s.bl,dna:s.dna,wilt:s.wilt});if(s.lfS>0)s.lfS=0;
  /* beaten: the big tree dissolves cell by cell (dithered) into the small dead one standing on the same foot */
  const D=F.L.d;if(dz>0&&!D.done){HLX.clear(D.G);HLX.dead(D.G,{});HLX.outline(D.G);D.done=1;}
  if(D.done){const bd=HLX.paint(D.G,D.img,dz>0?(i,j)=>by(i,j)<dz:()=>0);D.x.clearRect(0,0,GW,GH);if(bd)D.x.putImageData(D.img,0,0,bd[0],bd[1],bd[2]-bd[0]+1,bd[3]-bd[1]+1);if(!dz){D.done=0;}}
  HLX.outline(T.G);const b=HLX.paint(T.G,T.img,dz>0?(i,j)=>by(i,j)>=dz:null),pb=T.G.pb;if(pb)T.x.clearRect(pb[0],pb[1],pb[2]-pb[0]+1,pb[3]-pb[1]+1);if(b)T.x.putImageData(T.img,0,0,b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1);
  /* the roots */
  HLX.clear(Rl.G);s.rS=[];for(let k=0;k<8;k++){const R=s.rt[k],gg=R.g*(1-sm(R.wit));if(!R.on||gg<=.06){s.rS[k]=null;continue;}
   let P=F.rootIdle(k,tq);if(R.tg&&R.e>0)P=mixP(P,F.rootGrab(k,R.tg[0],R.tg[1],R.tg[2]),sm(R.e));if(R.lim>.01)P=mixP(P,F.rootLimp(k),sm(R.lim));
   const S=HLX.samples(P);s.rS[k]=S;const id=60+k*2,rr=F.SL[k].r,st=R.stn>0?.12+.25*R.stn:0;
   HLX.root(Rl.G,S,{r0:rr,r1:rr*.37,id,life:lv,g:gg,stone:st,wither:R.wit});
   if(R.tg&&R.cg>0&&R.lim<.3&&!R.wit)HLX.coil(Rl.G,R.tg[0],R.tg[1],R.tg[2],{id:id+1,life:lv,g:R.cg,a0:k%2?.4:2.7,sx:k%2?-1:1,stone:R.stn});}
  HLX.outline(Rl.G);const b2=HLX.paint(Rl.G,Rl.img),pb2=Rl.G.pb;if(pb2)Rl.x.clearRect(pb2[0],pb2[1],pb2[2]-pb2[0]+1,pb2[3]-pb2[1]+1);if(b2)Rl.x.putImageData(Rl.img,0,0,b2[0],b2[1],b2[2]-b2[0]+1,b2[3]-b2[1]+1);},
 /* ---- the hillside of Mount Ida, painted once per size in two states, dead and living, then mixed cell by cell from her foot outward ---- */
 yard(g){const F=FXS.B_helix,Y=F.lay2(g);if(F.L.yard)return F.L.yard;const{Q,sl,sr,st,rim,x0}=Y,ox=fq(sl-8*Q,Q),oy=fq(st,Q),w=Math.ceil((sr-sl+16*Q)/Q)+1,h=Math.ceil((g.H-st+8)/Q)+1;
  const mk=()=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv;},D=mk(),Al=mk(),M=mk();
  const ci=x=>Math.floor((x-ox)/Q),cj=y=>Math.floor((y-oy)/Q),ri=ci(rim),xi=ci(x0),Li=ci(g.L),Ri=ci(g.R),Bi=cj(g.bot);
  const IM=[];for(const[cv,live]of[[D,0],[Al,1]]){const im=new ImageData(w,h),d=new Uint32Array(im.data.buffer);IM.push(im);const P=(i,j,col)=>{if(i<0||j<0||i>=w||j>=h)return;d[j*w+i]=HLX.col(col);},row=(i0,i1,j,col)=>{for(let i=Math.max(0,i0);i<Math.min(w,i1);i++)P(i,j,col);};
   /* the sky: banded, dithered at the joins */
   const SK=live?['#6aaed4','#86c0dc','#a4d2e2','#c6e2e0','#e6f0d0','#f6eebc']:['#34323e','#3e3b48','#4a4652','#56515c','#625c64','#6e6768'];
   for(let j=0;j<h;j++){const u=cl(j/(ri-4),0,1)*(SK.length-1),b=Math.floor(u),f=u-b;for(let i=0;i<w;i++)P(i,j,SK[Math.min(SK.length-1,b+(by(i,j)<f?1:0))]);}
   /* a far mountain (Ida, snow on top when she lives) and the near hill */
   for(let i=0;i<w;i++){const mh=Math.round(ri-22-16*Math.exp(-(((i-w*.72)/(w*.2))**2))-6*Math.sin(i*.07)-3*Math.sin(i*.19));
    for(let j=mh;j<ri;j++)P(i,j,j<mh+2&&live&&mh<ri-30?'#e8f0f4':live?(j-mh)%5===0&&hs(i,j)>.5?'#5a8a8e':'#6a9a9a':'#4a4756');
    const hh=Math.round(ri-8-5*Math.sin(i*.045+1)-2*Math.sin(i*.17));for(let j=hh;j<h;j++){const dpth=j-hh;P(i,j,live?(dpth<1?'#8ac85a':dpth<4?'#5aa040':j>ri+30&&hs(i,j)>.6?'#3a6a2a':'#467e34'):(dpth<1?'#7a7060':dpth<4?'#5e5648':hs(i,j*2)>.85?'#3e3830':'#4a443a'));}}
   /* cracked earth (dead) or grass tufts and flowers (living) on the near slope in the side strips */
   for(let k=0;k<140;k++){const i=Math.floor(hs(k,1)*w),j=ri-6+Math.floor(hs(k,2)*(h-ri+6));if(i>Li-2&&i<Ri+2&&j>ri)continue;
    if(live){const f=hs(k,3);if(f<.25){P(i,j,['#f0a0c0','#fff6e8','#f0d050','#b080e0'][k%4]);P(i,j+1,'#2e6a26');}else{P(i,j,'#7ac04a');P(i-1,j+1,'#3a7a2a');P(i+1,j+1,'#3a7a2a');}}
    else{if(hs(k,4)<.5){P(i,j,'#2e2a24');P(i+1,j+1,'#2e2a24');P(i+2,j+1,'#2e2a24');}else{P(i,j,'#7a6e5a');P(i,j-1,'#8a7e66');}}}
   /* the shrine: two broken marble columns on the slope, one each side, ivy on them when she lives */
   for(const[sx,ht]of[[-1,30],[1,22]]){const cx=sx<0?Math.round(ci(sl)+9):Math.round(ci(sr)-10),base=ri-4;
    for(let j=0;j<ht;j++){const y=base-j,brk=j>ht-4?Math.round(hs(j,sx)*3):0;for(let i=-3;i<=3-brk;i++){const fl=i===-2||i===1;P(cx+i,y,i===-3?'#9a9490':i===3?'#5a5654':fl?'#c8c2ba':'#e4ded4');}
     if(live&&hs(j,sx*5)>.55)P(cx+(hs(j,3)>.5?2:-2),y,hs(j,7)>.5?'#3a8a32':'#5aa040');}
    for(let i=-5;i<=5;i++){P(cx+i,base+1,'#b8b2aa');P(cx+i,base+2,'#7a7672');}for(let i=-4;i<=4;i++)P(cx+i,base-ht,i<-2||i>2?'#a8a29a':'#d8d2c8');}
   /* the spring: a stone basin with a lion's-head spout on the left slope (it runs when she lives: drawn live in bg0) */
   {const bx=Math.round(ci(sl)+11),by2=ri+16;for(let i=-7;i<=7;i++){P(bx+i,by2,'#a8a298');for(let j=1;j<=4;j++)P(bx+i,by2+j,Math.abs(i)===7||j===4?'#6a665e':live&&j<3?'#3a8ab0':'#5a554c');}
    for(let j=-9;j<0;j++)for(let i=5;i<=7;i++)P(bx+i,by2+j,i===5?'#b8b2a8':'#8a857c');P(bx+4,by2-7,'#8a857c');P(bx+3,by2-7,'#5a554c');P(bx+4,by2-8,'#2a2620');}
   /* the ground under the jar's foot */
   for(let j=Bi-2;j<h;j++)row(0,w,j,live?(j===Bi-2?'#6aa840':'#3e6a2a'):(j===Bi-2?'#6a6252':'#3e382e'));cv.getContext('2d').putImageData(im,0,0);}
  /* the order she greens in: out from her foot, ragged, through the Bayer table so it spreads cell by cell */
  const O=new Float32Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const d=Math.hypot((i-xi)/w*1.3,(j-ri)/h*1.1),sky=j<ri-30&&!(j>ri-60&&Math.abs(i-xi)<w*.2);O[j*w+i]=sky?.3+(ri-30-j)/(ri-30)*.85+by(i,j)*.1:d*1.5+by(i,j)*.12+hs(i>>2,j>>2)*.14;}
  F.L.yard={D,Al,M,O,w,h,ox,oy,step:-1,dd:IM[0],ad:IM[1],bx:Math.round(ci(sl)+11),by:ri+16};return F.L.yard;},
 /* the mixed hillside for her life now (rebuilt when it moves a 32nd) */
 yardMix(g,lf){const F=FXS.B_helix,yd=F.yard(g),st=Math.round(lf*32);if(st===yd.step)return yd.M;yd.step=st;const u=st/32*1.35,{w,h,O}=yd,c=yd.M.getContext('2d'),im=c.createImageData(w,h),d=new Uint32Array(im.data.buffer),
  dd=new Uint32Array(yd.dd.data.buffer),ad=new Uint32Array(yd.ad.data.buffer);for(let k=0;k<w*h;k++)d[k]=O[k]<u?ad[k]:dd[k];c.putImageData(im,0,0);return yd.M;},
 bg0(c,g,s,t){if(!s.l||s.lf==null)return;const F=FXS.B_helix,Y=F.lay2(g),{Q,sl,sr,rim,x0,st}=Y,yd=F.yard(g),M=F.yardMix(g,s.lf);c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  c.drawImage(M,yd.ox,yd.oy,yd.w*Q,yd.h*Q);
  /* clouds drift across, slow, and wrap round (dead: low grey; living: white) */
  const lv=s.lf>.45;for(let k=0;k<4;k++){const sp=6+k*2.5,cw=(14+k*5)*Q,span=sr-sl+cw*2,x=sl-cw+((k*span*.37+t*sp)%span),y=st+(18+k*11)*Q;c.fillStyle=lv?'#ffffff':'#56525c';
   for(let j=0;j<4;j++){const hw=cw*(j===0?.45:j===3?.7:1)/2;c.fillRect(fq(x-hw,Q),fq(y+j*Q,Q),fq(hw*2,Q),Q);}c.fillStyle=lv?'#d8e8f0':'#48444e';c.fillRect(fq(x-cw*.35,Q),fq(y+4*Q,Q),fq(cw*.7,Q),Q);}
  /* the spring runs when she lives: a falling ribbon of water, stepped */
  if(s.lf>.3){const ox=yd.ox,oy=yd.oy,bx=ox+yd.bx*Q,byy=oy+yd.by*Q,f=Math.floor(t*10)%4;for(let j=0;j<7;j++){c.fillStyle=(j+f)%4===0?'#e8f8ff':'#7ac0e0';c.fillRect(bx+3*Q,byy-(7-j)*Q,Q,Q);}c.fillStyle='#e8f8ff';c.fillRect(bx+(2+(f%2))*Q,byy+Q,Q,Q);}
  /* fireflies once she is in flower; grey dust drifting while she is dead */
  const n=s.lf>.6?10:6;for(let k=0;k<n;k++){const u=((t*.03+hs(k,9))%1),x=sl+(sr-sl)*hs(k,2)+Math.sin(t*.7+k)*8*Q,y=rim-(5+u*60)*Q;if(s.lf>.6){if(Math.sin(t*3+k*2)>.2){c.fillStyle='#f6ff9a';c.fillRect(fq(x,Q),fq(y,Q),Q,Q);}}
   else{c.fillStyle='#8a8478';c.fillRect(fq(x,Q),fq(rim-u*80*Q,Q),Q,Q);}}
  c.restore();},
 /* the jar's floor: dead leaves and cracked dirt, which turns to moss and clover as she lives (painted per 8th of life) */
 bed(g,lf){const F=FXS.B_helix,Y=F.lay2(g),st=Math.round(lf*8);if(F.L.bed&&F.L.bed.st===st)return F.L.bed;const{Q}=Y,w=Math.ceil(g.R-g.L),h=12*Q,cv=F.L.bed?F.L.bed.cv:document.createElement('canvas');cv.width=w;cv.height=h;
  const c=cv.getContext('2d'),P=(x,y,col)=>{c.fillStyle=col;c.fillRect(x*Q,y*Q,Q,Q);},cw=Math.floor(w/Q),u=st/8*1.3;
  for(let i=0;i<cw;i++){const top=Math.round(7+1.2*Math.sin(i*.19)+hs(i,7)),live=(Math.abs(i-cw/2)/cw*1.4+hs(i,3)*.25)<u;for(let j=top;j<12;j++)P(i,j,live?(j===top?'#6ab84a':by(i,j)<.25?'#2e5a22':'#3e7a2e'):(j===top?'#7a6e5a':by(i,j)<.25?'#3a3228':'#4e463a'));
   if(live&&hs(i,5)>.84)P(i,top-1,['#fff6e8','#f0a0c0','#f0d050'][i%3]);if(!live&&hs(i,6)>.8){P(i,top-1,'#8a5a2a');P(i+1,top-1,'#6a4220');}}
  F.L.bed={cv,w,h,st};return F.L.bed;},
 /* ---- the layers ---- */
 back(c,g,s,t){if(!s.l||!s.rt)return;const F=FXS.B_helix,Y=F.lay2(g),{Q,x0,rim,sl,sr,st}=Y,T=F.L.t,dead=s.dnt!=null,dn=dead?s.dnt:0,al=dead&&dn>4.4?Math.max(0,1-(dn-4.4)/.4):1;
  c.save();c.globalAlpha=s.p*Math.ceil(al*3)/3;c.imageSmoothingEnabled=false;
  const bd=F.bed(g,s.lf);c.save();c.globalAlpha*=sm(s.age/1.2);c.drawImage(bd.cv,g.L,g.bot-bd.h+2*Q);c.restore();
  /* the tree stands behind the jar: nothing of it shows in front of the glass below the rim, and while it rises or sinks nothing below the rim at all */
  c.beginPath();c.rect(sl-20*Q,st-20*Q,sr-sl+40*Q,rim-st+20*Q+Q*.0);if(s.sink<=0){c.rect(sl-20*Q,rim,g.L-(sl-20*Q),g.H);c.rect(g.R,rim,sr+20*Q-g.R,g.H);}c.clip();
  const sk=(s.sink||0)*Q,bb=HLX.box(T.G)||T.G.pb;if(bb){const w=bb[2]-bb[0]+1,h=bb[3]-bb[1]+1;c.drawImage(T.cv,bb[0],bb[1],w,h,x0+(bb[0]-GOX)*Q,rim+(bb[1]-GOY)*Q+sk,w*Q,h*Q);}
  if(F.L.d.done)c.drawImage(F.L.d.cv,0,0,GW,GH,x0-GOX*Q,rim-GOY*Q,GW*Q,GH*Q);
  c.restore();},
 front(c,g,s,t){if(!s.l||!s.rt)return;const F=FXS.B_helix,Y=F.lay2(g),{Q,x0,rim}=Y,l=s.l,Rl=F.L.r,dead=s.dnt!=null,dn=dead?s.dnt:0,al=dead&&dn>4.4?Math.max(0,1-(dn-4.4)/.4):1,P=(x,y,col,n=1)=>{c.fillStyle=col;c.fillRect(fq(x,Q),fq(y,Q),Q*n,Q*n);};
  c.save();c.globalAlpha=s.p*Math.ceil(al*3)/3;c.imageSmoothingEnabled=false;
  /* the fruit she drinks: its colour drains to grey, cell by cell, the longer she holds it */
  for(let k=0;k<8;k++){const R=s.rt[k],ro=l.ro&&l.ro[k];if(!ro||R.cg<.5||!R.on)continue;const[x,y,r]=ro,dr=R.stn>0?0:Math.min(.62,.12+R.th/3.5),stn=R.stn>0;
   for(let j=-r;j<=r;j+=Q)for(let i=-r;i<=r;i+=Q){if(i*i+j*j>(r-Q*.6)**2)continue;const ci=Math.round((x+i)/Q),cj=Math.round((y+j)/Q);if(!stn&&by(ci,cj)>=dr)continue;
    c.fillStyle=stn?(by(ci,cj)<.3?'#4a4850':by(ci,cj)<.75?'#74727a':'#a2a0a8'):(j<-r*.3?'#a8a69c':'#86847a');c.fillRect(fq(x+i,Q),fq(y+j,Q),Q,Q);}}
  /* the roots */
  /* (roots from the floor are cut at the jar's floor, and come out of a little heap of soil they push up) */
  const bb=HLX.box(Rl.G)||Rl.G.pb;if(bb){const w=bb[2]-bb[0]+1,h=bb[3]-bb[1]+1;c.save();c.beginPath();c.rect(-2*g.W,-2*g.H,5*g.W,g.bot+2*g.H);c.clip();c.drawImage(Rl.cv,bb[0],bb[1],w,h,x0+(bb[0]-ROX)*Q,rim+(bb[1]-ROY)*Q,w*Q,h*Q);c.restore();}
  for(let k=0;k<8;k++){const L=F.SL[k];if(!L.b||!s.rS[k])continue;const R=s.rt[k],u=sm(R.g*(1-sm(R.wit))*3),cx=x0+(k%2?1:-1)*L.e*Q,fy=fq(g.bot,Q),hw=Math.round((L.r+2)*u);if(hw<1)continue;
   for(let i=-hw-1;i<=hw+1;i++){const e=Math.abs(i)>hw,hh=e?0:Math.abs(i)>hw-2?1:2;for(let j=0;j<=hh;j++)P(cx+i*Q,fy-(j+1)*Q,j===hh?(hs(i,k)>.5?'#6e4a2c':'#8a6038'):j?'#4a3020':'#2e1c12');}
   if(u>.6){P(cx-(hw+2)*Q,fy-Q,'#6e4a2c');P(cx+(hw+3)*Q,fy-2*Q,'#8a6038');}}
  /* drained life running up the roots: green motes, and the bigger pulse when a drained fruit counts as a merge for her */
  const at=(k,u)=>{const S=s.rS[k];if(!S)return null;const L=S.len*u;let q=S[0];for(const p of S){if(p.L>=L){q=p;break;}}return[x0+q.x*Q,rim+q.y*Q];};
  for(const m of s.mo){const p=at(m.k,m.u);if(!p)continue;P(p[0],p[1],'#a6e454');P(p[0]+Q,p[1],'#4e9020');P(p[0],p[1]-Q,'#f0ffc2');}
  for(const pu of s.pu){if(pu.u<0)continue;const p=at(pu.k,cl(pu.u,0,1));if(!p)continue;c.fillStyle='#f0ffc2';c.fillRect(fq(p[0]-Q,Q),fq(p[1]-Q,Q),3*Q,3*Q);c.fillStyle='#a6e454';c.fillRect(fq(p[0]-2*Q,Q),fq(p[1],Q),Q,Q);c.fillRect(fq(p[0]+2*Q,Q),fq(p[1],Q),Q,Q);c.fillRect(fq(p[0],Q),fq(p[1]-2*Q,Q),Q,Q);c.fillRect(fq(p[0],Q),fq(p[1]+2*Q,Q),Q,Q);}
  /* phase 2: the fruit she holds ride up her roots, shrinking, into the trunk */
  for(const b of s.ab){const p=at(b.k,b.u);if(!p)continue;const r=Math.max(Q,b.r*b.u);c.fillStyle='#86847a';for(let j=-r;j<=r;j+=Q){const hw=Math.sqrt(Math.max(0,r*r-j*j));c.fillRect(fq(p[0]-hw,Q),fq(p[1]+j,Q),fq(hw*2,Q)||Q,Q);}
   c.fillStyle='#a6e454';c.fillRect(fq(p[0]-r*.4,Q),fq(p[1]-r*.4,Q),Q,Q);}
  /* falling leaves, bits, and the seed */
  for(const p of s.pt){const u=p.t/p.T;if(u>.85&&by(Math.round(p.x/Q),Math.round(p.y/Q))<(u-.85)/.15)continue;c.fillStyle=p.c;if(p.lf){const f=Math.floor((p.t+p.ph)*6)%2;c.fillRect(fq(p.x,Q),fq(p.y,Q),f?2*Q:Q,f?Q:2*Q);}else c.fillRect(fq(p.x,Q),fq(p.y,Q),Q,Q);}
  c.restore();
  c.restore();},
 top(c,g,s,t){if(!s.tx)return;const F=FXS.B_helix,Y=F.lay(g),Q=Y.Q;
  for(const q of s.tx){const u=q.t/q.T,sz=Math.round((18+7*(q.big-1)*2)*(g.K||1)*(u<.1?.6+u/.1*.4:1)),x=Y.x0,y=Y.rim-50*Q-u*24;
   c.globalAlpha=s.p*Math.min(1,(1-u)*3);T(c,q.s,x+2,y+2,sz,'#1a1420','center',FD);T(c,q.s,x,y,sz,q.col,'center',FD);}c.globalAlpha=1;},
 ev(s,n,o,A,g){if(!s.l||!s.l.p||s.dnt!=null||!s.rt)return;const F=FXS.B_helix,K=g.K||1;
  if(n==='hgrab'){s.hgT=0;if(Math.random()<.5)F.say(s,['hush now...','mine.','drink...','there, there.'][Math.floor(Math.random()*4)],{col:'#d8f0b0',T:1.2});}
  if(n==='hpulse'){s.pu.push({k:o.k,u:1});}
  if(n==='hstone'){const R=s.rt[o.k];if(R)R.stn=.01;s.stn=.001;F.say(s,'AAH! STONE!',{big:1.4,col:'#ff9a8a'});if(!RMO)A.shakeJar(5*K,.45);const Y=F.lay(g);for(let k=0;k<14;k++)F.leaf(s,Y.x0+(Math.random()-.5)*100*Y.Q,Y.rim-(30+Math.random()*45)*Y.Q,0);}
  if(n==='hnew'){for(const f of o.f||[]){s.ab.push({k:f[3],u:1,r:f[2]});const R=s.rt[f[3]];if(R&&R.tg)R.hold=1.1;}F.say(s,'come home...',{col:'#d8f0b0',T:1});}}
};
})();
