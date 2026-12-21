/* Overripe boss scene: Mooleywonk, the Hawkesbury River monster. NOT wired into the game yet: see mooleywonk-notes.md for the engine,
   core.js and rogue.js parts. Load after fx.js and art/bosses/mooleywonk.js. It adds ARENA.B_moo, FXS.B_moo and FXBD.moo (3.4 s defeat).
   Who he is: an urban legend. Something in the brown water under the oyster leases that nobody gets a good look at. Most of the fight
   he is only a shape in the murk, sliding in and out of drifting clouds of silt behind the weed, two glints now and then. You rarely
   see his face. When he takes a fruit there is no head at all: the dark thickens just outside the jar, a lock of kelp lashes out of it
   (through the glass with a coil where it goes through, as in Dee's sketch, or hooked over the rim from behind the jar, or from the
   far low corner), winds round the falling fruit and drags it back out into the dark, where it is simply gone. Sometimes two eyes
   open in the murk while he does it. A burp of a bubble comes up afterwards. Drop again while he still holds one and another lock
   comes for that one too (the engine raises the odds; the scene draws every lock at once).
   Now and then he rises behind the rim, half in shadow, and watches the fruit you hold; sometimes only his eyes, in a patch of dark.
   Sometimes he swims slowly right across the jar; drop then and he snaps the fruit up as he passes and carries it off in his hair.
   Phase 2: he bursts up behind the jar and roars, his eyes go orange and his hair churns. Beaten: he rises one last time, coughs up
   pips, his hair goes limp and he sinks back into the murk.
   Like the Kraken he needs the wide boss sky (BSKYB.moo 1.1): the camera pulls back as he hides.
   Live state (engine fxLv): B_moo:{p,ph,done,on,hx,hy,hr}   hx,hy,hr the held fruit (his eyes follow it)
   Events (fx.ev): 'mwarn' {x,y,ty,side}  a drop he will take (rolled at the drop): x,y where it is, ty about where he will catch it,
                        side -1 left / +1 right. The dark gathers where the lock will come from.
                   'mgrab' {x,y,r,l,side,cross}  the catch: the engine has taken the fruit out at x,y (radius r, size l); the scene draws
                        it from now on and drags it off. One lock per catch, any number at once.
                   'mcross' {dir,dur}  he swims across the jar (dir +1 left to right), dur seconds
                   'mbig' {x,y}  a merge of size 6 or more: he flinches
                   'mpeek' {x,dur,v}  (viewer only) a peek now; v 'head' or 'eyes'
                   'mgrab' may carry st 'wall'|'rim'|'far' (viewer only) to pick the lock's way in
   Stepped like Dee asks: every pose is a cached frame drawn by mooleywonk.js, the hair drifts in 12 frames at 6 fps (9 in phase 2),
   every position snaps to the boss grid, the locks are rebuilt at 12 fps. Only the eyes are drawn live, a cell at a time. */
(function(){
if(typeof FXS==='undefined'||typeof MWK==='undefined')return;
/* the river bottom: brown-olive water lit faintly from above, black below, silt drifting with the current */
ARENA.B_moo={sky:['#36341b','#090805'],gr:'#0b0a06',wx:'dust',wn:.7,wc:['#5e5430','#3c3620'],dk:.16,jar:['#2e2a16',.42],vg:.95};
if(typeof FXBD!=='undefined')FXBD.moo=3.4;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},hs=MWK.hs,by=MWK.by,NF=MWK.NF;
const EYC={n:['#3a4a06','#9ac21a','#d6f04a','#f6ffb0'],p2:['#4a1a04','#c25a0a','#f09a1a','#ffe08a'],dz:['#2a2a1c','#5a5a40','#8a8a66','#b0b090']};
const IRIS=[[-1,-1,1],[0,-1,2],[1,-1,1],[-2,0,1],[-1,0,2],[0,0,3],[1,0,2],[2,0,1],[-1,1,0],[0,1,1],[1,1,0]];
const T_LASH=.14,T_WRAP=.34,T_TUG=.42,T_DRAG=1,T_GONE=1.9; /* the grab's beats, in seconds from the catch: lashed, wound, tugged, dragged out of sight, all gone */
const MK=['#050403','#0a0805','#0e0c07'];const SLT=['#3a3520','#35311d','#302c1a']; /* the dark he comes out of */
const F=FXS.B_moo={
 /* the frame, in world units for its settled zoom, like the Kraken's */
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.moo)||1.1,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,
   x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),ox=fq(sl-8*Q,Q),oy=fq(st,Q),gw=Math.ceil((sr-sl+16*Q)/Q),gh=Math.ceil((g.H+8*Q-oy)/Q);
  return{Q,z,sl,sr,st,hb,x0,rim,ox,oy,gw,gh,k:W+'x'+H+':'+Q+':'+Math.round(sl)};},
 lay2(g){const Y=F.lay(g);if(!F.L||F.L.k!==Y.k){const mk=()=>{const G=MWK.grid(Y.gw,Y.gh),cv=document.createElement('canvas');cv.width=Y.gw;cv.height=Y.gh;return{G,cv,x:cv.getContext('2d'),img:new ImageData(Y.gw,Y.gh)};};
   F.L={k:Y.k,b:mk(),f:mk(),sp:{},yard:null,near:[],bed:null,st:-1};}return Y;},
 /* ---- the cached frames: each drawn once by mooleywonk.js at one pixel a cell ---- */
 spr(key,w,h,fn,po){const C=F.L.sp;if(C[key])return C[key];const G=MWK.grid(w,h),info=fn(G);MWK.outline(G);const img=new ImageData(w,h);MWK.paint(G,img,po||{});
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').putImageData(img,0,0);return C[key]=Object.assign({cv,w,h},info);},
 /* the head face on: anchor (the middle between the eyes) at cell (23,28) */
 head(fr,mo,ag,lp,pl,tw,sh){sh=sh|0;return F.spr('h'+fr+':'+mo+':'+ag+':'+lp+':'+pl+':'+tw+':'+sh,46,60,G=>Object.assign(MWK.head(G,23,28,{fr,mouth:mo,agit:ag,limp:lp}),{ax:23,ay:28}),{pale:pl,tw:sh?0:tw,shade:sh});},
 /* swimming: anchor the middle between the eyes */
 swim(fr,dir,mo,ag,tw,sh){sh=sh|0;const ax=dir>0?80:28;return F.spr('s'+fr+':'+dir+':'+mo+':'+ag+':'+tw+':'+sh,108,64,G=>Object.assign(MWK.swim(G,ax,26,{fr,dir,mouth:mo,agit:ag}),{ax,ay:26}),{tw:sh?0:tw,shade:sh});},
 /* the shape in the murk: the same creature drawn small and flat */
 sil(fr,dir){const ax=dir>0?46:16;return F.spr('v'+fr+':'+dir,62,38,G=>Object.assign(MWK.swim(G,ax,16,{fr,dir,sc:.56,len:46}),{ax,ay:16}),{pal:'sil'});},
 silH(fr){return F.spr('w'+fr,30,36,G=>Object.assign(MWK.head(G,15,17,{fr,sc:.56}),{ax:15,ay:17}),{pal:'sil'});},
 /* two locks hanging over the rim while he peeks: anchor at the rim */
 drape(fr){return F.spr('d'+fr,20,16,G=>{const ph=fr/NF*Math.PI*2;for(const[k,x0]of[[0,5],[1,13]]){const P=[];for(let u=0;u<=4;u++){const f=u/4;P.push([x0+(k?.5:-.5)*f*2+Math.sin(ph+k*2+f*2.2)*f*1.1,1+f*(8+k*3)]);}MWK.ribbon(G,MWK.samples(P),{w0:1.3,w1:.6,p:2+k,tone:k});}return{ax:9,ay:3};});},
 /* a cloud of dark silt: radius R cells, 3 drawn frames that churn (6 fps). A solid black core, then dithered edges */
 murk(R,fr){const key='m'+R+':'+fr,C=F.L.sp;if(C[key])return C[key];const n=2*R+5,cv=document.createElement('canvas');cv.width=n;cv.height=n;const c=cv.getContext('2d'),o=R+2;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const an=Math.atan2(j-o,i-o),d=Math.hypot(i-o,(j-o)*1.15)/R+.16*Math.sin(an*3+fr*2.1)+.1*Math.sin(an*5-fr*1.3),b=by(i+fr,j);
   const col=d<.55?MK[0]:d<.75?(b<.75?MK[0]:MK[1]):d<.92?(b<.5?MK[1]:null):d<1.08?(b<.22?MK[2]:null):null;if(col){c.fillStyle=col;c.fillRect(i,j,1,1);}}
  return C[key]={cv,w:n,h:n,ax:o,ay:o};},
 /* a veil of drifting silt: two drawn shapes, dithered at half and a quarter, darker than the water */
 veil(k){const key='u'+k,C=F.L.sp;if(C[key])return C[key];const w=k?72:52,h=k?20:15,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=(i-w/2)/(w/2),v=(j-h/2)/(h/2),d=Math.hypot(u,v*1.1)+.18*Math.sin(u*7+k*2)*(1-Math.abs(v))+.12*Math.sin(v*5+u*3),b=by(i,j);
   const col=d<.5?(b<.5?SLT[0]:null):d<.8?(b<.25?SLT[1]:null):d<1?(b<.1?SLT[2]:null):null;if(col){c.fillStyle=col;c.fillRect(i,j,1,1);}}
  return C[key]={cv,w,h,ax:w>>1,ay:h>>1};},
 /* eyes in the dark: just the two irises, 3 by 2 cells each, 6 cells apart; lid 1 a slit; lx the look */
 eyes2(c,x,y,Q,o){const cs=o.p2?EYC.p2:EYC.n,px=Math.round(cl(o.lx||0,-1,1));for(const d of[-3,3]){const X=fq(x,Q)+d*Q,Yy=fq(y,Q);
   if(o.lid>=2)continue;c.fillStyle=cs[1];c.fillRect(X-Q,Yy,3*Q,Q);if(o.lid!==1){c.fillStyle=cs[2];c.fillRect(X-Q,Yy-Q,3*Q,Q);c.fillStyle=cs[3];c.fillRect(X+(px>0?-1:1)*Q,Yy-Q,Q,Q);}
   c.fillStyle='#050603';c.fillRect(X+px*Q,Yy-(o.lid===1?0:Q),Q,(o.lid===1?1:2)*Q);}},
 blit(c,S,x,y,Q){c.drawImage(S.cv,fq(x,Q)-S.ax*Q,fq(y,Q)-S.ay*Q,S.w*Q,S.h*Q);},
 /* the eyes, live, a cell at a time: lid 0 open, 1 half, 2 shut; lx,ly look -1..1; k the colours; dz dazed (beaten) */
 eyes(c,S,x,y,Q,o){const X0=fq(x,Q)-S.ax*Q,Y0=fq(y,Q)-S.ay*Q,cs=o.dz?EYC.dz:o.p2?EYC.p2:EYC.n,px=Math.round(cl(o.lx||0,-1,1)),py=o.ly>.45?1:0;
  for(const[ex,ey]of S.eyes){const cx=X0+ex*Q,cy=Y0+ey*Q;if(o.lid>=2)continue;
   if(o.dz){for(const[i,j]of[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]]){c.fillStyle=cs[i===0?2:1];c.fillRect(cx+i*Q,cy+j*Q,Q,Q);}continue;}
   for(const[i,j,s]of IRIS){if(o.lid===1&&j<0)continue;c.fillStyle=cs[s];c.fillRect(cx+i*Q,cy+j*Q,Q,Q);}
   c.fillStyle='#050603';c.fillRect(cx+px*Q,cy+(o.lid===1?0:py-1)*Q,Q,(o.lid===1?1:2)*Q);
   if(o.lid!==1&&!o.wide){c.fillStyle='#ffffff';c.fillRect(cx+(px>0?-1:px<0?1:-1)*Q,cy-Q,Q,Q);}
   if(o.wide){c.fillStyle=cs[3];c.fillRect(cx-2*Q,cy-Q,Q,Q);c.fillRect(cx+2*Q,cy-Q,Q,Q);c.fillRect(cx,cy-2*Q,Q,Q);}}},
 /* the hair frame now: 6 fps, 9 in phase 2 */
 fr(s,t){return Math.floor(t*(s.p2t!=null?9:6))%NF;},
 /* ---- the river, painted once per size at one pixel a cell ---- */
 yard(g){const Y=F.lay2(g);if(F.L.yard)return F.L.yard;const{Q,sl,sr,st,rim,ox,oy}=Y,w=Y.gw+1,h=Y.gh+1,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
  const I=x=>Math.floor((x-ox)/Q),J=y=>Math.floor((y-oy)/Q),P=(i,j,col)=>{c.fillStyle=col;c.fillRect(i,j,1,1);},row=(i0,i1,j,col)=>{if(i1>i0){c.fillStyle=col;c.fillRect(i0,j,i1-i0,1);}};
  const iL=I(g.L),iR=I(g.R),jr=J(rim),jb=J(g.bot),jt=J(st);
  /* light from the surface: a few broad shafts of muddy light, a shade lighter than the water, slanting, with stepped dithered edges */
  for(let r=0;r<4;r++){const b0=I(sl+(sr-sl)*(.1+r*.26)),wd=6+r%2*4;for(let j=jt;j<jr+24;j++){const u=(j-jt)/(jr+24-jt),i0=b0+Math.round((j-jt)*.22),ww=Math.round(wd*(1+u*.9)),lv=u<.45?2:u<.75?1:0;
   for(let i=i0;i<i0+ww;i++){const e=Math.min(i-i0,i0+ww-1-i);if(e<1&&by(i,j)>.5)continue;if(lv===0&&by(i,j)>.5)continue;c.fillStyle=lv===2?'rgba(110,102,58,.11)':'rgba(110,102,58,.07)';c.fillRect(i,j,1,1);}}}
  /* far weed: dark ribbon weed standing up from the bottom far behind, in the sky band above the rim */
  for(let k=0;k<22;k++){const i0=Math.floor(hs(k,21)*w),hgt=Math.floor(18+hs(k,22)*34),j0=jr+4,col=k%3?'#24220f':'#2a2812';for(let j=0;j<hgt;j++){const i=i0+Math.round(Math.sin(j*.22+k)*1.6*(j/hgt));row(i,i+(j<hgt-4?2:1),j0-j,col);}}
  /* the sandstone banks of the gorge, each side: ledges stepping down, lit on top */
  for(const sd of[-1,1]){for(let j=jt;j<h;j++){const base=sd<0?I(sl)+Math.round(6+4*Math.sin(j*.09)+2*Math.sin(j*.31)+(j>jr?(j-jr)*.04:0)):I(sr)-Math.round(7+4*Math.sin(j*.1+2)+2*Math.sin(j*.27)+(j>jr?(j-jr)*.04:0));
    const ledge=Math.floor((j-jt)/14),lip=(j-jt)%14===0;
    if(sd<0){row(0,base,j,lip?'#4a3a1e':ledge%2?'#2a2010':'#241b0d');P(base,j,'#3a2c16');if(lip)row(base-4,base+1,j,'#5c4a28');}
    else{row(base,w,j,lip?'#4a3a1e':ledge%2?'#2a2010':'#241b0d');P(base,j,'#3a2c16');if(lip)row(base,base+5,j,'#5c4a28');}}}
  /* old roots hanging off the top of the banks (the casuarinas and mangroves along the river) */
  for(let k=0;k<9;k++){const sd=k%2?1:-1,i0=sd<0?I(sl)+2+Math.floor(hs(k,31)*12):I(sr)-3-Math.floor(hs(k,31)*12),L=14+Math.floor(hs(k,32)*26);let i=i0;for(let j=jt;j<jt+L;j++){i+=hs(j,k)>.7?sd*-1:hs(j,k+9)>.85?sd:0;P(i,j,'#1a140a');if(j%5===0)P(i+(sd<0?1:-1),j,'#1a140a');}}
  /* oyster lease posts on the left: old grey timber crusted with oysters */
  for(let k=0;k<2;k++){const i=I(sl)+9+k*7,top=jt+20+k*14;for(let j=top;j<h;j++){row(i,i+3,j,j%11===0?'#3a362a':'#2c2920');P(i,j,'#36332a');P(i+3,j,'#141310');}
   for(let q=0;q<6;q++){const j=top+10+Math.floor(hs(q,k+40)*(h-top-20)),sd=hs(q,k+41)>.5?-1:3;row(i+sd-(sd<0?1:0),i+sd+(sd<0?1:2),j,'#5e594c');P(i+sd,j+1,'#7c7666');P(i+sd+(sd<0?-1:1),j+1,'#4a463c');}}
  /* a snag: a drowned gum tree lying across the right side */
  {let i=I(sr)-2,j=jr-22;for(let k=0;k<34;k++){row(i-1,i+3,j,k%6===0?'#3a2c18':'#2c2212');P(i,j-1,'#4a3a20');i-=1;if(k%2)j+=1;if(k===12){for(let q=0;q<9;q++)P(i-q,j-q-1,'#2c2212');}}}
  /* the mud at the bottom, each side of the jar, and in it the crack where he goes down (the abyss) */
  for(const sd of[-1,1]){const iA=sd<0?I(sl):iR,iB=sd<0?iL:I(sr)+8;for(let i=iA-8;i<iB;i++){const top=jb-Math.round(5+3*Math.sin(i*.25+sd)+2*hs(i,7));for(let j=top;j<h;j++)P(i,j,j===top?'#4a3c22':j<top+2?'#30261a':by(i,j)<.3?'#1e170d':'#261d10');}
   const ic=sd<0?Math.round((iA+iL)/2)-1:Math.round((iR+iB-8)/2);for(let j=jb-9;j<h;j++){const hw=Math.max(1,Math.round(3-Math.abs(j-jb+3)*.12+Math.sin(j*.7)));row(ic-hw,ic+hw,j,'#050402');P(ic-hw-1,j,'#120e07');}}
  F.L.yard={cv,w:w*Q,h:h*Q};return F.L.yard;},
 /* the weed in front of the shape in the murk: tall ribbon weed in the side strips, 6 drawn frames that loop (5 fps) */
 near(g,k){const Y=F.lay2(g);if(F.L.near[k])return F.L.near[k];const{Q,sl,sr,ox,oy}=Y,G=MWK.grid(Y.gw,Y.gh),I=x=>(x-ox)/Q,J=y=>(y-oy)/Q,ph=k/6*Math.PI*2;let p=1;
  for(let n=0;n<9;n++){const sd=n%2?1:-1,x0=sd<0?I(sl)+3+(n>>1)*3.6:I(sr)-4-(n>>1)*3.4,y0=J(g.bot)+2,H=34+hs(n,51)*40,pts=[];
   for(let u=0;u<=6;u++){const f=u/6;pts.push([x0+Math.sin(ph+n*1.3+f*2.4)*f*2.2+(hs(n,52)-.5)*f*6,y0-f*H]);}
   MWK.ribbon(G,MWK.samples(pts),{w0:1.3,w1:.8,p:p++,tone:n%3===1?1:n%3===2?2:0,dim:.15});}
  MWK.outline(G);const img=new ImageData(Y.gw,Y.gh);MWK.paint(G,img,{});const cv=document.createElement('canvas');cv.width=Y.gw;cv.height=Y.gh;cv.getContext('2d').putImageData(img,0,0);return F.L.near[k]=cv;},
 /* the jar's floor becomes river mud: oyster shells, a sunken bottle, tufts of weed */
 bed(g){const Y=F.lay2(g);if(F.L.bed)return F.L.bed;const{Q}=Y,w=Math.ceil(g.R-g.L),h=14*Q,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),P=(x,y,col)=>{c.fillStyle=col;c.fillRect(x*Q,y*Q,Q,Q);},cw=Math.floor(w/Q);
  for(let i=0;i<cw;i++){const top=Math.round(8+1.2*Math.sin(i*.19)+hs(i,7));for(let j=top;j<14;j++)P(i,j,j===top?'#5e4c2a':by(i,j)<.3?'#2e2414':'#3a2e1a');}
  for(let k=0;k<6;k++){const i=Math.floor(hs(k,8)*(cw-4))+2,j=Math.round(8+1.2*Math.sin(i*.19))-1;P(i,j,'#a89e86');P(i+1,j,'#7e7664');P(i,j+1,'#5c5648');}
  {const i=Math.floor(cw*.7),j=7;for(let q=0;q<5;q++){P(i+q,j-Math.floor(q/2),'#2e5a3a');P(i+q,j+1-Math.floor(q/2),'#1e3e28');}P(i+5,j-3,'#3e7a50');P(i+1,j-1,'#5aa070');}
  for(let k=0;k<5;k++){const i=Math.floor(hs(k,9)*(cw-3))+1,j=Math.round(8+1.2*Math.sin(i*.19));for(let q=1;q<4+k%3;q++)P(i+(q%2),j-q,k%2?'#3e4c18':'#56662a');}
  F.L.bed={cv,w,h};return F.L.bed;},
 bubble(s,x,y,z){s.bub.push({x,y,v:(34+Math.random()*40)*z,w:8+Math.random()*12,ph:Math.random()*6,T:1.6+Math.random()*2,r:Math.random()<.3?2:1,t:0});},
 puff(s,x,y,n,Q){for(let k=0;k<n;k++)s.mud.push({x:x+(Math.random()-.5)*10*Q,y:y+(Math.random()-.5)*4*Q,vx:(Math.random()-.5)*30*Q/4,vy:-(4+Math.random()*10)*Q/4,r:(2+Math.random()*3)*Q,t:0});},
 /* ---- where he is: the path of the shape in the murk (one loop every 36 s) ---- */
 lurk(g,Y,a){const{Q,sl,sr,rim}=Y,T=36,u=((a%T)+T)%T,span=sr-sl+70*Q;
  if(u<12){const f=u/12;return{k:'swim',dir:1,x:sl-35*Q+f*span,y:rim-70*Q+Math.sin(f*5)*6*Q};}
  if(u<15)return null;
  if(u<26){const f=(u-15)/11;return{k:'swim',dir:-1,x:sr+35*Q-f*span,y:rim-24*Q+Math.sin(f*4+1)*5*Q};}
  if(u<27)return null;
  /* settles on the river bed far behind the jar, right of the middle: only his crown and two glints show over the rim, among the far weed */
  const f=(u-27)/9,rise=f<.15?f/.15:f>.85?(1-f)/.15:1;return{k:"rest",x:fq(sl+(sr-sl)*.8,Q),y:rim+(6-rise*10)*Q,blink:Math.floor(u*1.3)%5===0};},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,Y=F.lay2(g),{Q,x0,rim,sl,sr}=Y,K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age;
  if(a<=dt*1.01||!s.bub){Object.assign(s,{bub:[],mud:[],pips:[],m:null,gs:[],pk:7+Math.random()*5,hide:0,lx:0,ly:0,blk:0,bt:2.5,cr:null,fish:null,fx0:0,scare:0,intro:0,lst:''});}
  const hx=l.hx!=null?l.hx:x0,hy=l.hy!=null?l.hy:rim;
  /* the shape in the murk fades out (in dithered steps) whenever he is busy somewhere else */
  const up=s.m||s.cr||s.gs.length||(p2&&s.p2t<1.9)||dead;s.hide=ez(s.hide,up?1:0,up?7:1.2,dt);
  s.blk-=dt;s.bt-=dt;if(s.bt<0){s.blk=.16;s.bt=2.4+Math.random()*3.5;}
  /* the intro: the camera pulls back, silt puffs off the bottom, two glints open in the murk, then shut */
  if(a<3&&!s.intro){if(a>.3&&Math.random()<dt*10)F.bubble(s,x0+(Math.random()-.5)*60*Q,rim-6*Q,.7);if(a>.5&&!s.ip){s.ip=1;F.puff(s,sr-12*Q,g.bot+2*Q,8,Q);}}
  /* ---- a peek: he rises behind the rim, half in shadow, and watches the fruit you hold. Or only his eyes, in a patch of dark ---- */
  if(!dead&&!s.m&&!s.cr&&!s.gs.length&&a>4&&!(p2&&s.p2t<1.9)){s.pk-=dt;if(s.pk<0){const sd=Math.random()<.5?-1:1;s.m={k:'peek',v:Math.random()<.45?'eyes':'head',t:0,x:fq(cl(x0+sd*(40+Math.random()*90)*K,g.L+70*K,g.R-70*K),Q),dur:4.2+Math.random()*1.6};s.pk=(p2?7:10)+Math.random()*7;}}
  const m=s.m;if(m){m.t+=dt;if(m.t>m.dur)s.m=null;}
  /* ---- the locks: each catch has its own, from the dark outside the jar ---- */
  for(const o of s.gs){o.t+=dt;if(o.c!=null){o.c+=dt;const c=o.c;
    if(c>=T_TUG&&!o.tg){o.tg=1;if(!RMO)A.shakeJar(2*K,.2);}
    if(c>=T_DRAG&&!o.gn){o.gn=1;if(o.st!=='rim')F.puff(s,o.ox,o.oy,4,Q);}
    if(c>=T_DRAG+.45&&!o.bp){o.bp=1;s.bub.push({x:o.st==='rim'?o.ox:o.ox,y:o.st==='rim'?rim-2*Q:o.oy-4*Q,v:30*K,w:4,ph:0,T:2.6,r:3,t:0});}}}
  s.gs=s.gs.filter(o=>o.c!=null?o.c<T_GONE:o.t<2.6);
  /* ---- the swim across ---- */
  if(s.cr){const cr=s.cr;cr.t+=dt;const sp=cr.g?(cr.g.c<T_DRAG?.25:.6):1;cr.u+=dt*sp/cr.dur;if(cr.g){cr.g.c+=dt;if(cr.g.c>T_DRAG+.4)cr.g.kept=1;}
   if(cr.u>=1)s.cr=null;else if(Math.random()<dt*3)F.bubble(s,cr.x||x0,(cr.y||rim)-10*Q,.6);}
  /* phase 2: he bursts up behind the jar and roars */
  if(p2){const u=s.p2t;if(s.p2x==null)s.p2x=fq(x0+(hx<x0?1:-1)*46*K,Q); /* he bursts up on the side away from the fruit you hold, so you see his face */
   if(u>.3&&!s.p2a){s.p2a=1;if(s.m)s.m=null;for(let k=0;k<16;k++)F.bubble(s,s.p2x+(Math.random()-.5)*40*Q,rim-4*Q,1.1);}
   if(u>.42&&!s.p2b){s.p2b=1;if(!RMO)A.shakeJar(8*K,.7);s.scare=1;}}
  if(dead){const dn=s.dnt;if(!s.d1){s.d1=1;s.m=null;s.cr=null;}
   if(dn>.6&&dn<1.5&&Math.random()<dt*14)s.pips.push({x:x0+.5*Q,y:rim-12*Q,vx:(Math.random()-.5)*110,vy:-(40+Math.random()*80),t:0,k:Math.floor(Math.random()*3)});
   if(dn>1.4&&Math.random()<dt*8)F.bubble(s,x0+(Math.random()-.5)*14*Q,rim-14*Q,.6);}
  /* the eyes follow the fruit you hold, or the one he is taking */
  let tx=hx,ty=hy,ex=x0,ey=rim;if(m){ex=m.x;ey=rim-3*Q;}const go=s.gs.find(o=>o.c!=null&&o.c<T_DRAG);if(go&&go.cx!=null){tx=go.cx;ty=go.cy;ex=go.ox;ey=go.oy;}
  s.lx=ez(s.lx,cl((tx-ex)/(40*Q),-1,1),8,dt);s.ly=ez(s.ly,cl((ty-ey)/(30*Q),-1,1),8,dt);
  for(const b of s.bub){b.t+=dt;b.y-=b.v*dt;b.x+=Math.sin(b.t*4+b.ph)*b.w*dt;}s.bub=s.bub.filter(b=>b.t<b.T&&b.y>Y.hb);
  for(const q of s.mud){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=Math.pow(.3,dt);q.vy*=Math.pow(.4,dt);q.r+=dt*3*Q;}s.mud=s.mud.filter(q=>q.t<2.2);
  for(const q of s.pips){q.t+=dt;q.vy+=260*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;}s.pips=s.pips.filter(q=>q.t<1.4);
  /* the fish: a little school of bream nosing about above the jar, that bolts when the dark moves */
  if(!s.fish){s.fish=[];for(let k=0;k<9;k++)s.fish.push({u:k/9*.4,o:Math.random()-.5,dx:0,dy:0,vx:0,vy:0});}
  if(s.scare){s.scare=0;for(const f of s.fish){const an=Math.random()*6.283;f.vx=Math.cos(an)*70*Q;f.vy=Math.sin(an)*30*Q;}}
  s.fx0+=dt*(up?.06:.022);for(const f of s.fish){f.dx+=f.vx*dt;f.dy+=f.vy*dt;f.vx*=Math.pow(.06,dt);f.vy*=Math.pow(.06,dt);if(Math.abs(f.vx)<2){f.dx=ez(f.dx,0,.5,dt);f.dy=ez(f.dy,0,.5,dt);}}},
 /* where a lock comes from: 'wall' the dark just outside the side wall nearest the fruit, level with the catch; 'far' from the far side, a long reach across the jar;
    'rim' from behind the jar, over the rim between the fruit and the nearest wall */
 orig(g,Y,o,st,side,fx,ty){const{Q,rim}=Y,sd=st==='far'?-side:side,wx=sd<0?g.L:g.R;o.st=st;o.sd=sd;o.wx=wx;
  if(st==='rim'){o.ox=fq(fx+(wx-fx)*.55,Q);o.oy=rim;o.wy=rim;return o;}
  o.wy=fq(cl(ty+(st==='far'?-4:6)*Q,rim+14*Q,g.bot-14*Q),Q);o.ox=fq(wx+sd*16*Q,Q);o.oy=o.wy+3*Q;return o;},
 /* ---- a lock's path: from the dark, to the fruit ---- */
 path(g,Y,m,step){const{Q,rim}=Y,sd=m.sd,fx=m.fx0,fy=m.fy0,w=k=>Math.sin(step*.9+k*1.7)*1.1*Q;
  /* over the top while he swims across: a short lash straight from his mouth, one wave in it */
  if(m.cross){const ax=m.mx,ay=m.my,P=[[ax,ay]];for(let k=1;k<=3;k++){const f=k/3;P.push([ax+(fx-ax)*f+(k<3?Math.sin(step*.9+k*2)*1.2*Q:0),ay+(fy-ay)*f+(k<3?(k%2?-1:1)*2.5*Q:0)]);}return P;}
  /* hooked over the rim: up from behind the jar, a hook over the edge, then down to the fruit */
  if(m.st==='rim'){const ox=m.ox,dx=fx-ox,P=[[ox,rim+Q],[ox+w(1)*.5,rim-6*Q],[ox+dx*.18,rim-10*Q+w(2)*.5],[ox+dx*.38,rim-7*Q],[ox+dx*.5,rim+2*Q]];
   const y0=rim+2*Q,n=3;for(let k=1;k<=n;k++){const f=k/n;P.push([ox+dx*.5+(fx-ox-dx*.5)*f+(k<n?(k%2?1:-1)*2*Q+w(k+3)*.6:0),y0+(fy-y0)*f]);}return P;}
  /* through the wall: out of the dark, a coil where it goes through the glass (Dee's sketch), then wavy to the fruit. From the far side it is a long reach */
  const wx=m.wx,wy=m.wy,pts=[[m.ox,m.oy],[m.ox-sd*5*Q,(m.oy+wy)/2+w(1)],[wx+sd*4*Q,wy-2*Q+w(2)]];
  for(let k=0;k<=10;k++){const an=-Math.PI/2+k/10*Math.PI*2*-sd,r=4.5*Q;pts.push([wx-sd*Math.cos(an)*r*.8,wy+r+Math.sin(an)*r]);}
  const n=m.st==='far'?6:4;for(let k=1;k<=n;k++){const f=k/n;pts.push([wx+(fx-wx)*f+(k<n?w(k+3)*.6:0),wy+(fy-wy)*f+(k<n?(k%2?1:-1)*2.5*Q+w(k+5):0)]);}
  return pts;},
 /* builds every lock and its coil round the fruit into the layer grids, at 12 fps steps */
 rend(g,s,t){const Y=F.lay2(g),{Q,ox,oy}=Y,B=F.L.b,Fg=F.L.f,C=([x,y])=>[(x-ox)/Q,(y-oy)/Q],cg=s.cr&&s.cr.g&&s.cr.mx!=null?s.cr.g:null,L=s.gs.filter(o=>o.c!=null&&o.c<T_DRAG);
  const step=Math.floor(t*12),key=step+':'+L.length+(cg?cg.c<T_DRAG?'c':'k':'');if(F.L.st===key)return;F.L.st=key;
  MWK.clear(B.G);MWK.clear(Fg.G);const tone=s.p2t!=null?1:0;
  const one=(o,pi)=>{const c=o.c,full=F.path(g,Y,o,step).map(C),S=MWK.samples(full);
   /* the lash shoots out; then (once wound) the fruit is dragged back along it, out of sight */
   const lash=c<T_LASH?sm(c/T_LASH)*.8+.2*(c/T_LASH):1,dr=c<T_TUG?0:sm((c-T_TUG)/(T_DRAG-T_TUG)),tug=c>=T_WRAP&&c<T_TUG?.03:0;
   const Lf=S.len*(1-dr*.985)-tug*S.len;let fp=S[S.length-1];for(const q of S)if(q.L>=Lf){fp=q;break;}
   o.cx=ox+fp.x*Q;o.cy=oy+fp.y*Q;if(c>=T_DRAG)return;
   const lenF=c<T_LASH?lash:Lf/S.len;MWK.ribbon(Fg.G,S,{w0:1.25,w1:.95,p:300+pi*40,tone,len:lenF,lit:.04});
   if(c>=T_LASH){const turns=cl((c-T_LASH)/(T_WRAP-T_LASH),0,1)*1.7,r=o.r/Q;MWK.coil(B.G,fp.x,fp.y,r,{turns,a0:step*.3,front:0,p:310+pi*40,tone});MWK.coil(Fg.G,fp.x,fp.y,r,{turns,a0:step*.3,front:1,p:320+pi*40,tone});}};
  L.forEach(one);if(cg&&cg.c<T_DRAG){cg.mx=s.cr.mx;cg.my=s.cr.my;one(cg,9);}
  for(const Lr of[B,Fg]){MWK.outline(Lr.G);Lr.x.clearRect(0,0,Lr.cv.width,Lr.cv.height);const b=MWK.paint(Lr.G,Lr.img,{shade:1});if(b)Lr.x.putImageData(Lr.img,0,0,b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1);}},
 lblit(c,L,Y){const b=MWK.box(L.G);if(!b)return;const Q=Y.Q,w=b[2]-b[0]+1,h=b[3]-b[1]+1;c.drawImage(L.cv,b[0],b[1],w,h,Y.ox+b[0]*Q,Y.oy+b[1]*Q,w*Q,h*Q);},
 /* the alpha of the whole scene: fades in steps as he arrives and when the beaten scene ends */
 al(s){const dn=s.dnt;return s.p*(dn!=null&&dn>3?Math.max(0,1-(dn-3)/.4):1);},
 /* ---- behind the jar ---- */
 bg0(c,g,s,t){if(!s.l||!s.bub)return;const Y=F.lay2(g),{Q,sl,sr,rim,ox,oy}=Y,yd=F.yard(g),a=s.age,dead=s.dnt!=null,p2=s.p2t!=null,A0=F.al(s),AU=A0*(typeof fxArU==='function'?Math.ceil(fxArU(s)*4)/4:1);c.save();c.globalAlpha=AU;c.imageSmoothingEnabled=false;
  /* the river fades with the sky when he is beaten (fxArU), in steps */
  c.drawImage(yd.cv,ox,oy,yd.w,yd.h);
  /* the shape in the murk */
  const vis=(1-s.hide)*(a<1.2?0:Math.min(1,(a-1.2)/1.5));
  if(vis>.02&&!dead){const P=F.lurk(g,Y,a-1.2),fr=Math.floor(t*5)%NF;c.globalAlpha=A0*Math.ceil(vis*3)/3*.72;
   if(P&&P.k==='swim'){const S=F.sil(fr,P.dir);F.blit(c,S,P.x,P.y,Q);
    /* now and then two faint glints */
    if(Math.floor(t*.7+P.dir)%4===0){c.globalAlpha=A0*Math.ceil(vis*3)/3*.8;c.fillStyle=p2?'#b0560c':'#6a7a1a';for(const[ex,ey]of S.eyes)c.fillRect(fq(P.x,Q)+(ex-S.ax)*Q,fq(P.y,Q)+(ey-S.ay)*Q,Q,Q);}}
   if(P&&P.k==='rest'){const S=F.silH(fr);F.blit(c,S,P.x,P.y,Q);if(!P.blink){c.globalAlpha=A0*Math.ceil(vis*3)/3;c.fillStyle=p2?'#e0801e':'#b0cc2a';for(const[ex,ey]of S.eyes){c.fillRect(fq(P.x,Q)+(ex-S.ax)*Q,fq(P.y,Q)+(ey-S.ay)*Q,Q,Q);c.fillRect(fq(P.x,Q)+(ex-S.ax+1)*Q,fq(P.y,Q)+(ey-S.ay)*Q,Q,Q);}}}}
  /* the intro: two glints open in the murk at the foot of the right bank, then shut */
  if(a>.8&&a<2.6&&!dead){c.globalAlpha=A0*(a<1?.5:a>2.4?.5:1);c.fillStyle='#9ac21a';const gx=fq(sr-14*Q,Q),gy=fq(g.bot-6*Q,Q);if(Math.floor(a*4)%7){c.fillRect(gx,gy,2*Q,Q);c.fillRect(gx+6*Q,gy,2*Q,Q);}}
  c.globalAlpha=AU;
  /* the fish */
  if(s.fish)for(const f of s.fish){const u=((f.u+s.fx0)%1),x=sl-10*Q+(sr-sl+20*Q)*u+f.dx,y=rim-58*Q+Math.sin(u*8+f.o*2)*7*Q+f.o*7*Q+f.dy,X=fq(x,Q),Yy=fq(y,Q);c.fillStyle='#7a7e5a';c.fillRect(X,Yy,2*Q,Q);c.fillStyle='#b4b48a';c.fillRect(X+2*Q,Yy,Q,Q);c.fillStyle='#4a4c32';c.fillRect(X-Q,Yy-Q,Q,Q);c.fillRect(X-Q,Yy+Q,Q,Q);}
  /* veils of silt drifting slowly across, in front of the shape: he slides into them and is gone (moving a cell at a time) */
  {const span=sr-sl+200*Q;for(const[k,yy,sp,o]of[[1,-92,-.7,.15],[0,-64,1.4,0],[1,-36,-1,.45],[0,-14,.8,.75],[1,26,-.6,.3],[0,60,.9,.6]]){const V=F.veil(k),x=sl-100*Q+((o*span+sp*Q*t)%span+span)%span;c.globalAlpha=AU*.8;F.blit(c,V,x,rim+yy*Q,Q);}c.globalAlpha=AU;}
  /* the weed in front of the shape */
  c.drawImage(F.near(g,Math.floor(t*5)%6),ox,oy,Y.gw*Q,Y.gh*Q);
  c.restore();},
 bg(c,g,s,t){if(!s.l||!s.bub)return;const Y=F.lay2(g),{Q,x0,rim}=Y,a=s.age,dead=s.dnt!=null,p2=s.p2t!=null,fr=F.fr(s,t),A0=F.al(s),m=s.m,tw=Math.floor(t*3)%4;c.save();c.globalAlpha=A0;c.imageSmoothingEnabled=false;
  const ag=p2?1:0,lid=s.blk>0?(s.blk>.08?1:2):0;
  /* a peek: his crown and eyes over the rim, in shadow (the jar hides the rest); or only two eyes in a patch of dark */
  if(m&&m.k==='peek'){const u=m.t,rise=u<.45?u/.45:u>m.dur-.5?(m.dur-u)/.5:1;
   if(m.v==='eyes'){const y=fq(rim-4*Q+(1-sm(rise))*12*Q,Q),R=rise<.34?4:rise<.67?7:9;F.blit(c,F.murk(R,Math.floor(t*6)%3),m.x,y,Q);if(rise>.6)F.eyes2(c,m.x,y,Q,{lx:s.lx,lid:u<.9?1:lid,p2});m.y=rim+9*Q;}
   else{const y=fq(rim-7*Q+(1-sm(rise))*28*Q,Q),S=F.head(fr,0,ag,0,0,tw,2);F.blit(c,S,m.x,y,Q);F.eyes(c,S,m.x,y,Q,{lx:s.lx,ly:s.ly,lid:u<.6?1:lid,p2});m.y=y;}}
  /* over the rim the dark gathers behind the jar's edge (the jar hides its lower half) */
  for(const o of s.gs){if(o.st!=='rim')continue;const k=o.c==null?(o.t<.08?1:o.t<.16?2:3):o.c<T_DRAG+.4?3:o.c<T_DRAG+.55?2:o.c<T_DRAG+.7?1:0;if(k)F.blit(c,F.murk([0,3,6,8][k],(Math.floor(t*6)+1)%3),o.ox,rim+3*Q,Q);}
  /* a fruit dragged over the rim slips down behind the jar, and is gone */
  for(const o of s.gs)if(o.st==='rim'&&o.c!=null&&o.c>=T_DRAG&&o.c<T_DRAG+.24)drawFruit(c,fq(o.ox,Q),fq(rim+Q+(o.c-T_DRAG)/.24*(o.r*2+2*Q),Q),o.r,o.l);
  /* phase 2: he bursts up behind the jar's middle and roars */
  if(p2&&s.p2t<1.9&&!dead){const u=s.p2t,rise=u<.3?u/.3:u>1.4?Math.max(0,1-(u-1.4)/.5):1,y=fq(rim+8*Q-Math.pow(rise,.6)*30*Q+(u>.42&&u<1.1?(hs(Math.floor(u*20),3)-.5)*2*Q:0),Q),
    S=F.head(fr,u>.3&&u<1.3?3:1,u>.3?1:0,0,0,tw,1),px=s.p2x!=null?s.p2x:x0;F.blit(c,S,px,y,Q);F.eyes(c,S,px,y,Q,{lx:s.lx,ly:s.ly,lid:0,p2:u>.3,wide:u>.3&&u<1.2});}
  /* beaten: he rises one last time, coughs up pips, his hair goes limp and he sinks away into the murk */
  if(dead){const dn=s.dnt,rise=dn<.5?dn/.5:1,lp=dn<1.4?0:1,sink=dn>1.5?sm((dn-1.5)/1.7):0,pl=Math.min(3,Math.floor(Math.max(0,dn-1.3)*2.4))/3,
    y=fq(rim+10*Q-Math.pow(rise,.6)*30*Q+sink*58*Q,Q),mo=dn<.6?1:dn<1.5?(Math.floor(dn*6)%2?3:1):0,S=F.head(lp?0:fr,mo,0,lp,pl,0);
   c.globalAlpha=A0*(dn>2.6?Math.ceil((1-(dn-2.6)/.8)*3)/3:1);F.blit(c,S,x0,y,Q);if(dn<2.4)F.eyes(c,S,x0,y,Q,{dz:dn>.55,lx:0,ly:0,lid:dn>2?1:0});c.globalAlpha=A0;}
  c.restore();},
 /* ---- in the jar ---- */
 back(c,g,s,t){if(!s.l||!s.bub)return;const Y=F.lay2(g),{Q}=Y,A0=F.al(s);c.save();c.globalAlpha=A0*Math.ceil(sm(s.age/1.2)*3)/3;c.imageSmoothingEnabled=false;
  c.globalAlpha=A0*(typeof fxArU==='function'?Math.ceil(fxArU(s)*4)/4:1);const bd=F.bed(g);c.drawImage(bd.cv,g.L,g.bot-bd.h+2*Q);
  F.rend(g,s,t);c.globalAlpha=A0;F.lblit(c,F.L.b,Y);c.restore();},
 front(c,g,s,t){if(!s.l||!s.bub)return;const Y=F.lay2(g),{Q,rim,x0}=Y,A0=F.al(s),m=s.m,fr=F.fr(s,t),p2=s.p2t!=null,tw=Math.floor(t*3)%4;c.save();c.globalAlpha=A0;c.imageSmoothingEnabled=false;
  /* the swim across: in the upper jar, over the fruit, in shadow, watching you as he goes. A fruit he snaps up is carried off in his hair */
  const cr=s.cr;if(cr){const u=cr.u,span=Y.sr-Y.sl+140*Q,x=fq(cr.dir>0?Y.sl-70*Q+u*span:Y.sr+70*Q-u*span,Q),y=fq(rim+30*Q+Math.sin(u*6)*3*Q,Q),cg=cr.g,
    mo=cg?(cg.c<T_LASH?3:cg.c<T_DRAG-.1?2:cg.c<T_DRAG+.08?3:0):1,S=F.swim(fr,cr.dir,mo,p2?1:0,tw,1);cr.x=x;cr.y=y;cr.mx=x+(S.mouth[0]-S.ax)*Q;cr.my=y+(S.mouth[1]-S.ay)*Q;
   if(cg&&cg.c>=T_DRAG)drawFruit(c,fq(x-cr.dir*14*Q,Q),fq(y-4*Q,Q),cg.r*.9,cg.l); /* tangled in the hair behind his head, drawn behind him */
   F.blit(c,S,x,y,Q);F.eyes(c,S,x,y,Q,{lx:cg&&cg.c<T_DRAG?cl((cg.fx0-x)/(30*Q),-1,1):s.lx,ly:cg&&cg.c<T_DRAG?1:s.ly,lid:s.blk>0?1:0,p2});}
  /* the caught fruit, held in the coil and dragged off (drawn between the back and front halves of the coil) */
  for(const o of s.gs)if(o.c!=null&&o.c<T_DRAG&&o.cx!=null)drawFruit(c,fq(o.cx,Q),fq(o.cy,Q),o.r,o.l);
  if(cr&&cr.g&&cr.g.c<T_DRAG&&cr.g.cx!=null)drawFruit(c,fq(cr.g.cx,Q),fq(cr.g.cy,Q),cr.g.r,cr.g.l);
  F.lblit(c,F.L.f,Y);
  /* the dark the locks come out of: it gathers just outside the jar as you drop, swallows the fruit, and thins away. Sometimes two eyes open in it */
  for(const o of s.gs){if(o.st==='rim')continue;const full=cl(Math.ceil((o.r||28)/Q)+4,8,13),k=o.c==null?(o.t<.08?1:o.t<.16?2:3):o.c<T_DRAG+.45?3:o.c<T_DRAG+.6?2:o.c<T_DRAG+.75?1:0;
   if(!k)continue;const R=[0,4,Math.round(full*.62),full][k];c.save();c.beginPath();c.rect(o.sd<0?o.wx-400*Q:o.wx+Q,o.oy-60*Q,400*Q,120*Q);c.clip(); /* only outside the glass */
   F.blit(c,F.murk(R,(Math.floor(t*6)+o.sd+1)%3),o.ox,o.oy,Q);
   if(o.eyes&&o.c!=null&&o.c>.12&&o.c<T_DRAG+.4){const bl=o.c>.55&&o.c<.62||o.c>T_DRAG+.3;F.eyes2(c,o.ox-o.sd*2*Q,o.oy-5*Q,Q,{lx:o.cx!=null&&o.c<T_DRAG?cl((o.cx-o.ox)/(20*Q),-1,1):0,lid:bl?1:0,p2});}c.restore();}
  /* locks hang over the rim while he peeks */
  if(m&&m.k==='peek'&&m.v!=='eyes'&&m.y!=null&&m.y<rim+2*Q){const D=F.drape(fr);F.blit(c,D,m.x,rim,Q);}
  /* pips (when beaten), bubbles, silt */
  for(const q of s.pips){c.fillStyle=['#f0e2b4','#d8c48a','#6a4a2a'][q.k];c.fillRect(fq(q.x,Q),fq(q.y,Q),Q,q.k===2?Q:2*Q);}
  for(const b of s.bub){c.fillStyle='#a8a47e';const r=b.r*Q,x=fq(b.x,Q),y=fq(b.y,Q);c.fillRect(x,y-r,r,Q);c.fillRect(x-Q,y,Q,r);c.fillRect(x+r,y,Q,r);c.fillRect(x,y+r,r,Q);if(b.r>1){c.fillStyle='#e0dcb8';c.fillRect(x,y,Q,Q);}}
  for(const q of s.mud){const u=q.t/2.2,R=q.r;c.fillStyle=u<.4?'#2a2212':'#1e180c';c.globalAlpha=A0*Math.ceil((1-u)*3)/3*.85;for(let j=-R;j<=R;j+=Q){const hw=Math.sqrt(Math.max(0,1-(j/R)**2))*R;c.fillRect(fq(q.x-hw,Q),fq(q.y+j,Q),fq(hw*2,Q),Q);}}
  c.restore();},
 ev(s,n,o,A,g){if(!s.l||!s.l.p||s.dnt!=null||!s.bub)return;const Y=F.lay(g),{Q}=Y;
  /* which way the lock comes in: mostly through the nearest wall, else over the rim, else from the far low corner; never the same way twice running */
  const pick=()=>{let st;do{const r=Math.random();st=r<.45?'wall':r<.75?'rim':'far';}while(st===s.lst&&Math.random()<.7);return s.lst=st;};
  const side=v=>v.side||(v.x<Y.x0?-1:1);
  if(n==='mwarn'){if(s.cr&&!o.st)return;if(s.m)s.m.t=Math.max(s.m.t,s.m.dur-.3);const st=o.st||pick(),q=F.orig(g,Y,{t:0,c:null,fx:o.x,fy:o.y,eyes:o.eyes!=null?o.eyes:st==='wall'?Math.random()<.55:st==='far'?Math.random()<.3:0},st,side(o),o.x,o.ty!=null?o.ty:o.y+60*Q);s.gs.push(q);s.scare=1;}
  if(n==='mgrab'){if(o.cross&&s.cr){s.cr.g={c:0,cross:1,fx0:o.x,fy0:o.y,r:o.r,l:o.l,sd:s.cr.dir>0?1:-1,mx:s.cr.mx,my:s.cr.my};F.L&&(F.L.st=-1);return;}
   let q=s.gs.find(v=>v.c==null);if(!q){const st=o.st||pick();q=F.orig(g,Y,{t:.2,c:null,eyes:st==='wall'?Math.random()<.55:0},st,side(o),o.x,o.y);s.gs.push(q);s.scare=1;}
   Object.assign(q,{c:0,fx0:o.x,fy0:o.y,r:o.r,l:o.l});if(F.L)F.L.st=-1;}
  if(n==='mcross'){if(s.m)s.m=null;s.cr={dir:o.dir||1,dur:o.dur||4.5,u:0,t:0,g:null};s.scare=1;}
  /* for the viewer: a peek now (x in world units, or a random spot) */
  if(n==='mpeek'&&!s.m&&!s.cr){const K=g.K||1;s.m={k:'peek',v:o.v||'head',t:0,x:fq(o.x!=null?o.x:cl(Y.x0+(Math.random()<.5?-1:1)*(40+Math.random()*90)*K,g.L+70*K,g.R-70*K),Q),dur:o.dur||5};}
  if(n==='mbig'){if(s.m)s.m.t=Math.max(s.m.t,s.m.dur-.3);s.blk=.16;}}
};
})();
