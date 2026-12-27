/* Bleak Night, a Duet boss from the user's own drawing (18 Dec): its drawing kit (BKN), its jar scene (FXS.B_bleak), its sounds and its map (MPF.bleak). Loads after fx.js, mapset.js and rogue-ui.js; fxlab.html loads it after fx.js.
   The rule is the engine's: the bk block over bossTick in engine.js (the heavy drop, the taken faces) and RG.sdB in rogue.js (the seeds). BOSS.bleak is in rogue.js, its icon in icons.js. How it works and looks: BOSSES.md.

   The drawing kit. A huge full moon with two spiral eyes, four pines on the rim, bats far off. Everything is painted at one pixel a cell on the boss grid (fxBP) and drawn scaled up with smoothing off.
   BKN: moon(R,o) the face (cached per size and phase), halo(R,k) its glow (4 breath steps), eye(..) one spiral eye into an ImageData, pine(..) the treeline's pines, BAT the bat frames, FACE and FACE5 the stolen face, blank(l) a fruit with its face taken. */
(function(root){
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(i,j)=>(BY[(i&3)*4+(j&3)]+.5)/16;
const hs=(a,b)=>{const h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h);};
const cl=(v,a,b)=>v<a?a:v>b?b:v;
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
/* the moon's greys, dark to light: outline, deep crater, maria, mid, lit, brightest. Phase 2 (anhedonia) has its own, a step duller */
const ML=['#16161c','#4a4a54','#7c7c86','#a4a4ae','#c8c8d0','#e6e6ec','#f8f8fa'].map(rgb),
 MD=['#121216','#36363e','#5a5a62','#7a7a84','#9a9aa4','#b6b6be','#cacad0'].map(rgb);
/* craters, from Dee's drawing: [x, y, rx, ry] in moon radii from its centre (y down). Kept clear of the eyes. */
const CR=[[.33,-.9,.11,.04],[.02,-.74,.08,.06],[-.2,-.66,.06,.05],[-.27,-.34,.08,.08],[-.86,-.16,.06,.09],[-.45,-.05,.14,.07],[.13,-.15,.14,.09],
 [.4,-.16,.09,.11],[.8,-.3,.06,.08],[.85,.1,.06,.1],[-.36,.15,.09,.08],[.02,.22,.07,.06],[.27,.3,.08,.07],[-.68,.4,.07,.06],[.6,.45,.07,.06],[-.05,-.4,.04,.035]];
/* the darker seas (maria): soft blobs [x, y, r, depth] */
const MA=[[-.4,-.1,.34,.9],[.22,.12,.3,.8],[-.12,.5,.26,.7],[.5,-.32,.2,.6],[-.62,.36,.22,.7],[.05,-.42,.18,.5]];
/* the crater slots that hold stolen faces (phase 2), as indexes into CR, in the order they fill */
const SLOT=[5,6,10,12,1,7,13,11];
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
/* the moon face, one pixel a cell. R: radius in cells. o.dim: phase 2. Its under-eye shadows are part of it (the eyes are drawn over).
   ex, ey, E: the eyes' centres (in cells from the moon's centre) and radius, so it can leave tired shadows under them */
function moon(R,o){const n=2*R+3,c0=R+1,cv=canvas(n,n),x=cv.getContext('2d'),img=x.createImageData(n,n),d=img.data,P=o.dim?MD:ML,E=o.E,ex=o.ex,ey=o.ey;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const u=(i+.5-c0)/R,v=(j+.5-c0)/R,r2=u*u+v*v;if(r2>1)continue;let k;
  if(r2>Math.pow(1-1.5/R,2))k=0; /* the outline: a clean dark ring, as in the drawing */
  else{let val=.86-.22*r2*r2*r2-.06*(u+v*.8); /* a full moon, darker only near the limb, lit a little from the upper left */
   for(const m of MA){const q=Math.hypot(u-m[0],v-m[1])/m[2];if(q<1)val-=.12*m[3]*(1-q*q);}
   /* tired shadows under the eyes: a crescent below each */
   for(const sx of[-1,1]){const du=(u*R-sx*ex),dv=(v*R-ey),q=Math.hypot(du,dv);if(dv>0&&q>E+.3&&q<E+2.8&&Math.abs(du)<E*.95)val-=.13*(1-(q-E-.3)/2.5)+.05;}
   /* quantise with a narrow dither, so the bands are flat with a stepped edge and not noise */
   k=cl(Math.floor(val*5+(by(i,j)-.5)*.55+.5),2,6);
   /* craters, as clean ovals: floor a step darker, the upper-left wall in shadow, the lower-right lip caught by the light */
   for(const c of CR){const a=(u-c[0])/c[2],b=(v-c[1])/c[3],q=a*a+b*b;if(q>1.7)continue;
    if(q<1){const s=-(a*.7+b*.7);k=q>.5&&s>.3?Math.max(1,k-2):Math.max(1,k-1);}
    else if((a+b)>.55)k=Math.min(6,k+1);}}
  const c=P[k],p=(j*n+i)*4;d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255;}
 x.putImageData(img,0,0);return{cv,n,c0};}
/* the glow round it: two soft bands of grey just lighter than the night, stepped, dithered only where one band meets the next.
   4 breath steps (k 0..3) push it out a cell at a time; phase 2 it shrinks and darkens */
function halo(R,k,dim){const W=12,n=2*(R+W)+2,c0=R+W+1,cv=canvas(n,n),x=cv.getContext('2d'),img=x.createImageData(n,n),d=img.data,
 cols=(dim?['#2c2c33','#1d1d23']:['#4a4a54','#2e2e36','#1f1f26']).map(rgb),reach=dim?5:7+k*1.2,b1=reach*.3,b2=reach*.62;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=Math.hypot(i+.5-c0,j+.5-c0)-R;if(q<0)continue;const t=by(i,j)-.5;
  let ci=q+t*1.4<b1?0:q+t*1.4<b2?1:q+t*1.4<reach?2:3;if(dim&&ci>1)ci=ci==2?1:3;if(ci>=cols.length)continue;
  const c=cols[ci],p=(j*n+i)*4;d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255;}
 x.putImageData(img,0,0);return{cv,n,c0};}
/* the eye's spiral, drawn by hand: one and a half turns from the middle out, its tail at the lower left.
   The four quarter turns are this same drawing turned on the grid (a spiral turning is the motion itself, nothing is squashed) */
const SPI=['..kkkkk..',
           '.k.....k.',
           'k..kkk..k',
           'k.k...k.k',
           'k.k.k.k.k',
           'k.k.kk..k',
           'k..k...k.',
           '.k..kkk..',
           '..k......'];
const SPF=[SPI];for(let f=1;f<4;f++){const p=SPF[f-1];SPF.push(p.map((_,j)=>p.map((r,i)=>p[8-i][j]).join('')));}
/* one spiral eye, painted into ImageData img (w wide) with its centre at (ci,cj). As in the drawing: a thick black ring, a white band,
   then an inner ring holding a black spiral on white. The inner disc moves to look (gx,gy up to 1.5 cells); the spiral is one clean
   line, traced point by point, turning by rot (turns).
   o: E radius, lid 0 open..1 shut, sad lid slant (+1 for the right eye: the lid hangs lower at the outer corner), dim (phase 2), glint */
const EYE={ring:rgb('#0c0c10'),scl:rgb('#f2f2f6'),scl2:rgb('#c2c2ca'),sd:rgb('#b0b0ba'),sd2:rgb('#8a8a94'),sp:rgb('#101016'),
 lid:rgb('#e2e2e8'),lid2:rgb('#c4c4cc'),lidD:rgb('#a8a8b2'),lidD2:rgb('#8e8e98'),lidE:rgb('#0c0c10'),gl:rgb('#ffffff')};
function eye(img,w,ci,cj,o){const d=img.data,E=o.E,ro=E-1.6,ri=E*.62,lidY=-E+o.lid*(2*E-3.2),
 put=(i,j,c)=>{if(i<0||j<0||i>=w||j>=img.height)return;const p=(j*w+i)*4;d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255;};
 const R2=Math.ceil(E)+1,ly=u=>lidY+o.sad*u*.3;
 for(let dj=-R2;dj<=R2;dj++)for(let di=-R2;di<=R2;di++){const u=di+.5,v=dj+.5,r=Math.hypot(u,v);if(r>E)continue;const L=ly(u);
  if(v<L-1){if(v>L-2&&r<E-1.5)put(ci+di,cj+dj,o.dim?EYE.lidD2:EYE.lid2);continue;} /* the lid is the moon's own face (left clear), a crease shade along its edge */
  if(v<L){put(ci+di,cj+dj,EYE.lidE);continue;} /* the lid's dark edge */
  if(r>ro){put(ci+di,cj+dj,EYE.ring);continue;}
  const q=Math.hypot(u-o.gx,v-o.gy),sh=v<L+1.6;
  if(q>ri){put(ci+di,cj+dj,sh?(o.dim?EYE.sd2:EYE.sd):(o.dim?EYE.scl2:EYE.scl));continue;}
  if(q>ri-1.1){put(ci+di,cj+dj,EYE.ring);continue;}
  put(ci+di,cj+dj,sh?(o.dim?EYE.sd2:EYE.sd):(o.dim?EYE.scl2:EYE.scl));}
 /* the spiral: drawn by hand on 9 x 9 (SPI), stepping a quarter turn at a time; the right eye's is its mirror image */
 const fr=((o.fr|0)%4+4)%4,sp=SPF[fr];
 for(let j=0;j<9;j++)for(let i=0;i<9;i++){const ii=o.mir?8-i:i;if(sp[j][ii]!=='k')continue;const pi=ci+o.gx+i-4,pj=cj+o.gy+j-4,u=pi-ci+.5,v=pj-cj+.5;if(v<ly(u))continue;put(pi,pj,EYE.sp);}
 if(o.glint&&o.lid<.5){const gi=ci+o.gx-3,gj=cj+o.gy-3;if(gj-cj+.5>ly(gi-ci+.5)+1)put(gi,gj,EYE.gl);}}
/* the treeline's pines, drawn by hand: tiers of boughs whose tips droop, the tips caught by the moon behind them.
   k needles, d the shadow under each tier, l a moonlit tip, t trunk. They are drawn in colour: the grey pass drains them with the rest */
const PINE={
S:['....k....',
   '...kkk...',
   '..lkkkl..',
   '.l.ddd.l.',
   '...kkk...',
   '..kkkkk..',
   '.lkkkkkl.',
   'l..ddd..l',
   '..kkkkk..',
   '.kkkkkkk.',
   'lkkkkkkkl',
   'd.ddddd.d',
   '....t....',
   '....t....'],
M:['.....k.....',
   '....kkk....',
   '...lkkkl...',
   '..l.ddd.l..',
   '....kkk....',
   '...kkkkk...',
   '..lkkkkkl..',
   '.l..ddd..l.',
   '...kkkkk...',
   '..kkkkkkk..',
   '.lkkkkkkkl.',
   'l..ddddd..l',
   '..kkkkkkk..',
   '.kkkkkkkkk.',
   'lkkkkkkkkkl',
   'd.ddddddd.d',
   '.....t.....',
   '.....t.....'],
L:['......k......',
   '.....kkk.....',
   '....lkkkl....',
   '...l.ddd.l...',
   '.....kkk.....',
   '....kkkkk....',
   '...lkkkkkl...',
   '..l..ddd..l..',
   '....kkkkk....',
   '...kkkkkkk...',
   '..lkkkkkkkl..',
   '.l..ddddd..l.',
   '...kkkkkkk...',
   '..kkkkkkkkk..',
   '.lkkkkkkkkkl.',
   'l..ddddddd..l',
   '..kkkkkkkkk..',
   '.kkkkkkkkkkk.',
   'lkkkkkkkkkkkl',
   'd.ddddddddd.d',
   '......t......',
   '......t......']};
const PINEV={k:1,t:2,d:3,l:4};
/* stamp pine kind at (i0 = its middle column, j0 = the ground row) into a cell grid G */
function pine(G,i0,j0,kind){const r=PINE[kind],h=r.length,w=r[0].length;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=PINEV[r[j][i]];if(v)G.set(i0-(w>>1)+i,j0-h+j,v);}}
/* bats, far off: 3 frames on a 7 x 5 grid (wings up, gliding, wings down), small and hazy so they read as distant shapes crossing the moon.
   k body, d wing. Hazed (lighter than a near silhouette) so they sit back behind the pines */
const BAT=[
['d.....d',
 '.d...d.',
 '..dkd..',
 '...k...',
 '.......'],
['.......',
 'd.....d',
 '.ddkdd.',
 '...k...',
 '.......'],
['.......',
 '.......',
 '..dkd..',
 '.d.k.d.',
 'd.....d']];
const BATC={k:'#1e1e25',d:'#2c2c35'};
/* the stolen face: a little pale spirit with the fruit's smile, 9 x 9, and the tiny one that sits in a crater, 5 x 4 */
const FACE=['..lllll..','.lpppppl.','lpppppppl','lpkpppkpl','lpkpppkpl','lkpppppkl','lpkkkkkpl','.lpppppl.','..l.l.l..'];
const FACE5=['.ppp.','pkpkp','kpppk','.kkk.'];
const FACEC={l:'#9c9ca6',p:'#f0f0f4',k:'#3a3a44'};
/* the seed a merge drops: a plump pip, pointed at the top, lit from the upper left, 7 x 9 */
const SEEDG=['...k...','..kwk..','..kwk..','.kwlmk.','.kwlmk.','kwllmdk','klllmdk','klmmddk','.kkkkk.'],SEEDC={k:'#1c1c24',w:'#f4f4f8',l:'#c8c8d2',m:'#9a9aa6',d:'#6a6a76'};let SDC=null;const SEED=()=>SDC||(SDC=grid(SEEDG,SEEDC));
function grid(rows,cols){const h=rows.length,w=rows[0].length,cv=canvas(w,h),x=cv.getContext('2d');for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ch=rows[j][i];if(ch!=='.'&&cols[ch]){x.fillStyle=cols[ch];x.fillRect(i,j,1,1);}}return cv;}
/* a fruit with its face taken: its own outline, filled smooth and blank like wax, lit as a ball from the upper left. Built from the sprite's
   shape only (no pixel of its face is kept), at the sprite's own size, then scaled 8x like SPR. Cached per size. */
const BL={},BLC=['#26262c','#5e5e66','#8c8c94','#b2b2ba','#d0d0d6','#e8e8ec'].map(rgb);
function blank(l){if(BL[l])return BL[l];if(typeof artIm==='undefined'||!artIm||!artIm.complete||typeof ARW==='undefined')return null;
 let o=0;for(let k=0;k<l;k++)o+=ARW[k];const w=ARW[l],s=canvas(w,w),sx=s.getContext('2d');sx.drawImage(artIm,o,0,w,w,0,0,w,w);const sd=sx.getImageData(0,0,w,w).data,on0=(i,j)=>i>=0&&j>=0&&i<w&&j<w&&sd[(j*w+i)*4+3]>128;
 let n=0,mx=0,my=0;for(let j=0;j<w;j++)for(let i=0;i<w;i++)if(on0(i,j)){n++;mx+=i;my+=j;}mx=mx/n+.5;my=my/n+.5;const R=Math.sqrt(n/Math.PI),on=(i,j)=>on0(i,j)&&Math.hypot(i+.5-mx,j+.5-my)<R+.55; /* a stem or a leaf that sticks out is not part of the ball */
 const out=sx.createImageData(w,w),d=out.data;
 for(let j=0;j<w;j++)for(let i=0;i<w;i++){if(!on(i,j))continue;let k;
  if(!on(i-1,j)||!on(i+1,j)||!on(i,j-1)||!on(i,j+1))k=0;
  else{const u=(i+.5-mx)/R,v=(j+.5-my)/R,z=Math.sqrt(Math.max(0,1-u*u-v*v)),lt=-.5*u-.6*v+.62*z;k=cl(Math.floor((.32+lt*.62)*5+by(i,j)),1,5);
   const hu=(u+.38)/.2,hv=(v+.42)/.13;if(hu*hu+hv*hv<1)k=5;} /* a dull sheen */
  const c=BLC[k],p=(j*w+i)*4;d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255;}
 const big=canvas(w*8,w*8),bx=big.getContext('2d');bx.imageSmoothingEnabled=false;const t=canvas(w,w);t.getContext('2d').putImageData(out,0,0);bx.drawImage(t,0,0,w*8,w*8);BL[l]=big;return big;}
root.BKN={SEED,by,hs,cl,rgb,ML,MD,CR,MA,SLOT,moon,halo,eye,EYE,pine,PINE,BAT,BATC,FACE,FACE5,FACEC,grid,blank,canvas};
})(typeof window!=='undefined'?window:globalThis);

/* ---- the scene ----
   Who it is: the moon is not angry and does not gloat. It is tired. Its lids hang heavy and slope down at the outer corners, there are shadows under its eyes and its spirals turn slowly, as if it is somewhere else. It watches your fruit anyway, without interest.
   Now and then it sighs: its eyes close, its glow fades and it sinks a little, then it drags itself back up. A big merge makes it look away and a single tear runs down its face. A golden fruit is the one thing it notices: its spirals slow and a spark shows in its eyes.
   Its night drains the colour out of everything, and only gold keeps its colour.
   Phase 2, Anhedonia: its light goes out a step (it flickers dim), mist rises along the rim, its spirals turn the other way. Every 3rd drop it stares at one fruit, a pale moonbeam falls on it and the fruit's face lifts off as a little ghost and floats up into a crater, where it stays. The fruit is left blank, like wax.
   Beaten: it closes its eyes, every face floats home, it sinks behind the hills and the colour comes back in from the edges, like dawn.
   Live state (engine fxLv) B_bleak:{p,ph,done,on,hx,hy,hr,hg,df,af}: hx hy hr the held fruit (its eyes follow it), hg it is golden, df [x,y,r] the fruit falling now or null (its eyes follow it down, speed lines), af [[x,y,r,l,id]] the fruit whose faces are taken (id = the fruit).
   Events: bland {x,y,r} a drop lands dead, bmerge {x,y,lv} a merge whose seed was lowered to lv, bbig {x,y} a merge of size 6 or more, btake {x,y,r,l,id,f} it takes a face (the fruit goes blank 0.9 s later), bmiss {id} that fruit went first, bgive {x,y,r,l,id,f,why} a face comes back (why 'merge' or 'gold').
   Every ambient motion is a smooth function of time (closed bat loops, a sine glow, a turning spiral, a tiled mist), so nothing ever resets. */
(function(){
if(typeof FXS==='undefined'||typeof BKN==='undefined')return;
ARENA.B_bleak={sky:['#060609','#1c1c23'],gr:'#0b0b0f',st:1,dk:.06,jar:['#16161c',.22],vg:.62};
FXBD.bleak=3.4;BSKYB.bleak=1;for(const e of['btake','bgive','bland','bbig'])if(!FXS.B_queen.EVS.includes(e))FXS.B_queen.EVS.push(e);
const{by,hs,cl}=BKN,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},
 MR=44,EX=26,EY=-23,EE=10,MY=16; /* the moon's radius, the eyes' place and size (cells), the moon's centre above the rim (cells): all from the drawing */
const PINES=[[-33,'S'],[-12,'S'],[-1,'M'],[28,'S']]; /* the drawing's four pines: [cells from the moon's centre, which pine] */
const BATS=[[30,8,1,2,.3,1.1,-8],[22,6,2,1,2.2,.4,-17],[34,10,1,1,4.1,2.6,-3],[18,7,1,2,1.3,5.2,-23]]; /* far off, slow: closed 96 s loops [rx, ry, fx, fy, phase x, phase y, centre y] */
FXS.B_bleak={
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=BSKYB.bleak,
   z=Math.min(g.z0||ZBS,H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,
   x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),hz=fq(fxRim(g)+6,Q),cy=rim-MY*Q,pc=Math.ceil(fxPad(g,z)/Q),ox=fq(sl-(8+pc)*Q,Q),oy=fq(st-8*Q,Q),gw=Math.ceil((sr-sl+(16+2*pc)*Q)/Q),gh=Math.ceil((g.H+8*Q-oy)/Q);
  return{Q,z,sl:sl-pc*Q,sr:sr+pc*Q,st,hb,x0,rim,hz,cy,ox,oy,gw,gh,pc,k:W+'x'+H+':'+Q+':'+Math.round(sl)+(pc?':'+pc:'')};},
 L:null,
 lay2(g){const F=FXS.B_bleak,Y=F.lay(g);if(!F.L||F.L.k!==Y.k){const ew=2*(EX+EE+2),eh=2*(EE+2),ecv=BKN.canvas(ew,eh);
   F.L={k:Y.k,m:[BKN.moon(MR,{E:EE,ex:EX,ey:EY}),BKN.moon(MR,{dim:1,E:EE,ex:EX,ey:EY})],h:[[0,1,2,3].map(k=>BKN.halo(MR,k)),[0,1,2,3].map(k=>BKN.halo(MR,k,1))],
    e:{cv:ecv,x:ecv.getContext('2d'),img:new ImageData(ew,eh),w:ew,h:eh},tl:null,mist:null,bat:BKN.BAT.map(r=>BKN.grid(r,BKN.BATC)),
    face:BKN.grid(BKN.FACE,BKN.FACEC),face5:BKN.grid(BKN.FACE5,BKN.FACEC)};}return Y;},
 /* the hills and pines, painted once per size at one pixel a cell. The four pines of the drawing stand on the horizon at the jar's rim,
    in front of the moon; the hills rise higher out in the side strips, with two bigger pines framing each side */
 treeline(g){const F=FXS.B_bleak,Y=F.lay2(g);if(F.L.tl)return F.L.tl;const{Q,ox,x0,hz}=Y,i0=Math.floor((ox)/Q),top=hz-30*Q,w=Y.gw,h=Math.ceil((g.H+8*Q-top)/Q),
   m=new Uint8Array(w*h),G={set(i,j,v){if(i>=0&&j>=0&&i<w&&j<h)m[j*w+i]=v;}},hzj=Math.round((hz-top)/Q),ci=Math.round((x0-ox)/Q),wl=Math.round((g.L-ox)/Q),wr=Math.round((g.R-ox)/Q);
  for(let i=0;i<w;i++){const out=i<wl?(wl-i):i>wr?(i-wr):0,hh=Math.round(1+.7*Math.sin(i*.31)+(out>0?Math.min(9,out*.45)+2.2*Math.sin(i*.13+1)+1.2*Math.sin(i*.41):0));
   for(let j=hzj-Math.max(0,hh);j<h;j++)G.set(i,j,j<=hzj+1||out>0?5:0);}
  for(const[pi,pk]of PINES)BKN.pine(G,ci+pi,hzj,pk);
  for(const[pi,pk]of[[wl-6,'L'],[wl-17,'M'],[wr+7,'L'],[wr+18,'M']])BKN.pine(G,pi,hzj-Math.round(Math.min(9,Math.abs(pi<wl?wl-pi:pi-wr)*.45))+1,pk);
  /* landscape: the wood goes on over the hills, pines of every size in loose groups */if(Y.pc)for(const sd of[-1,1])for(let q=0,o=29;o<Y.pc+34;q++,o+=7+Math.floor(hs(q,sd+81)*13)){const i=sd<0?wl-o:wr+o;let j=hzj;while(j>0&&m[(j-1)*w+Math.max(0,Math.min(w-1,i))]===5)j--;BKN.pine(G,i,j+1,'SML'[Math.floor(hs(q,sd+82)*3)]);}
  const cv=BKN.canvas(w,h),x=cv.getContext('2d'),img=x.createImageData(w,h),d=img.data,C=['','#0d1610','#1e140d','#060a07','#4a6a52','#0c110d'].map(c=>c&&BKN.rgb(c)),HL=BKN.rgb('#26342b');
  const at=(i,j)=>i<0||j<0||i>=w||j>=h?0:m[j*w+i];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=at(i,j);if(!v)continue;let c=C[v];
   if(v===5&&!at(i,j-1))c=HL; /* the hills' moonlit crest */
   const p=(j*w+i)*4;d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255;}
  x.putImageData(img,0,0);F.L.tl={cv,x:ox,y:top,w:w*Q,h:h*Q,tips:PINES.map(([pi,pk])=>[x0+pi*Q,hz-(BKN.PINE[pk].length+1)*Q])};return F.L.tl;},
 /* the mist (phase 2): a tiled band of dithered cells that drifts slowly along the rim, wrapping with no seam */
 mist(g){const F=FXS.B_bleak,Y=F.lay2(g);if(F.L.mist)return F.L.mist;const T=64,h=9,out=[];
  for(const th of[.16,.3]){const cv=BKN.canvas(T,h),x=cv.getContext('2d');x.fillStyle='#b8b8c2';for(let j=0;j<h;j++)for(let i=0;i<T;i++){const n=.5+.25*Math.sin(i*Math.PI*2/T*3+j*.4)+.25*Math.sin(i*Math.PI*2/T*5+1.3),f=Math.sin(Math.PI*(j+.5)/h);if(by(i,j)<th*n*f*2)x.fillRect(i,j,1,1);}out.push(cv);}
  F.L.mist={cv:out,T,h};return F.L.mist;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_bleak,Y=F.lay(g),{Q,x0,cy}=Y,K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age;
  if(a<=dt*1.01||s.rot==null)Object.assign(s,{rot:0,gx:0,gy:0,lid:1,bt:4,blk:0,sg:14,sgT:null,tear:null,lk:0,lkT:0,tk:[],gh:[],slot:[],du:[],sd:[],fl:[],sink:62,mi:0,bat0:0});
  /* ---- the rise: from behind the hills, eyes shut, while the night drains the colour; then the eyes drag open ---- */
  if(!dead){s.sink=Math.round((1-sm((a-.1)/2.1))*62);}
  /* ---- where it looks: the fruit falling now, else the one you hold; away from a big merge for a moment ---- */
  const ex=x0+(l.hx!=null&&l.hx<x0?-EX:EX)*Q,ey=cy+EY*Q;let tx=l.hx!=null?l.hx:x0,ty=l.hy!=null?l.hy:Y.rim;if(l.df){tx=l.df[0];ty=l.df[1];}
  const stare=s.tk.find(k=>k.t<.9);if(stare){tx=stare.x;ty=stare.y;}
  let gx=cl((tx-x0)/(g.W*.36),-1,1)*1.3,gy=cl((ty-ey)/(g.H*.3),-1,1)*1.3;if(s.lkT>0){s.lkT-=dt;gx=-s.lk*1.2;gy=1.1;}
  if(dead){gx=0;gy=.6;}s.gx=ez(s.gx,gx,stare?9:4,dt);s.gy=ez(s.gy,gy,stare?9:4,dt);
  /* the spirals: slow; the other way and quicker in phase 2; still while it stares; slower and with a spark for a golden fruit */
  const rs=dead?0:stare?1.6:p2?-.3:l.hg?0:.14;s.rs=ez(s.rs||0,rs,stare?12:2,dt);s.rot+=s.rs*dt;
  /* ---- its lids: heavy, a slow blink now and then, a long sigh every 14 to 22 s ---- */
  let lid=p2?.36:.29;if(l.hg)lid=.14;
  if(!dead&&a<2.4)lid=1;else if(!dead&&a<3.4)lid=1-(1-lid)*sm((a-2.4)/1);
  if(!dead&&a>3.4){s.bt-=dt;if(s.bt<0&&s.blk<=0&&!stare){s.blk=.34;s.bt=3.5+Math.random()*4;}s.sg-=dt;if(s.sg<0&&s.sgT==null&&!stare&&!(p2&&s.p2t<1.8)){s.sgT=0;s.sg=14+Math.random()*8;}}
  if(s.blk>0){s.blk-=dt;const u=1-s.blk/.34;lid=Math.max(lid,u<.35?u/.35:1-(u-.35)/.65);}
  if(s.sgT!=null){s.sgT+=dt;const u=s.sgT;lid=Math.max(lid,u<.9?sm(u/.9):u<1.5?1:1-sm((u-1.5)/1));if(u>2.5)s.sgT=null;}
  if(p2){const u=s.p2t;if(u<.5)lid=Math.max(lid,sm(u/.5));else if(u<1.2)lid=1;else if(u<1.8)lid=Math.max(lid,1-sm((u-1.2)/.6)*(1-lid));}
  if(s.tear&&s.tear.t<.6)lid=Math.max(lid,lid+.12);
  if(dead){const dn=s.dnt;lid=Math.max(s.lidD==null?(s.lidD=s.lid):s.lidD,sm(dn/.9));if(dn>1)s.sink=Math.round(sm((dn-1)/2.2)*62);}
  s.lid=lid;
  /* the sigh: it slumps a cell and its glow fades */
  s.slump=s.sgT!=null?Math.round(Math.sin(Math.PI*cl(s.sgT/2.5,0,1))*1.4):0;
  if(s.tear){s.tear.t+=dt;if(s.tear.t>3.2)s.tear=null;}
  /* ---- phase 2: the mist rises ---- */
  s.mi=ez(s.mi,p2&&!dead?1:0,.8,dt);
  /* ---- the faces it takes and gives back ---- */
  for(const k of s.tk){k.t+=dt;if(k.f){k.x=k.f.x;k.y=k.f.y;}if(k.t>=.9&&!k.up){k.up=1;const si=s.slot.findIndex(v=>!v)>=0?s.slot.findIndex(v=>!v):s.slot.length;s.slot[si]=k.id;s.gh.push({x:k.x,y:k.y-k.r*.15,id:k.id,si,t:0,T:1.5,up:1});}}
  s.tk=s.tk.filter(k=>k.t<1.6);
  for(const q of s.gh){q.t+=dt;if(!q.up&&q.o&&q.f&&!q.o.dead){q.f[0]=q.o.x;q.f[1]=q.o.y;q.x=q.o.x;q.y=q.o.y-q.f[2]*.15;}if(q.t>=q.T&&!q.up&&q.f)s.fl.push({x:q.f[0],y:q.f[1],r:q.f[2],l:q.f[3],gd:q.gd||0,t:0});}s.gh=s.gh.filter(q=>q.t<q.T);if(!dead)s.slot.forEach((id,si)=>{if(id&&!(l.af||[]).some(q=>q[4]===id)&&!s.tk.some(k=>k.id===id))s.slot[si]=null;}); /* a fruit that is gone (eaten, blown up) takes its face with it */
  for(const q of s.fl)q.t+=dt;s.fl=s.fl.filter(q=>q.t<.5);
  if(dead&&!s.home){s.home=1;const af=l.af||[];s.slot.forEach((id,si)=>{if(id==null)return;const f=af.find(q=>q[4]===id);s.gh.push(f?{x:f[0],y:f[1]-f[2]*.15,id,si,f,o:id&&id.l!=null?id:null,t:0,T:.9,up:0}:{x:x0+(hs(si,3)-.5)*15*Q,y:Y.rim+40*Q,id,si,t:0,T:.9,up:0});s.slot[si]=null;});}
  for(const q of s.du){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=200*dt;q.vx*=Math.pow(.2,dt);}s.du=s.du.filter(q=>q.t<.55);
  for(const q of s.sd){q.t+=dt;q.vy+=900*dt;q.y=Math.min(q.y+q.vy*dt,q.fy);}s.sd=s.sd.filter(q=>q.t<1.1);},
 /* ---- drawing ---- */
 /* behind the jar: the glow, the moon, its eyes and the tear, the treeline, the bats */
 bg0(c,g,s,t){if(!s.l||s.rot==null)return;const F=FXS.B_bleak,Y=F.lay2(g),{Q,x0,cy,rim,hz}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,a=s.age,sk=(s.sink+s.slump)*Q;
  c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  /* is it in its dim (phase 2) light? It flickers between the two while its light goes out */
  let dim=p2?1:0;if(p2&&s.p2t>=.5&&s.p2t<1.2)dim=[0,1,0,0,1,0,1,1][Math.floor((s.p2t-.5)/.09)%8];
  c.save();c.beginPath();c.rect(-4*g.W,-g.H,9*g.W,hz+g.H);c.clip();
  /* the glow: four breath steps on an 8 s sine, faded right down while it sighs */
  {const br=Math.round((Math.sin(t*Math.PI*2/8)+1)*1.5),k=s.sgT!=null?Math.max(0,br-2):br,H=F.L.h[dim][k];c.drawImage(H.cv,x0-H.c0*Q,cy-H.c0*Q+sk,H.n*Q,H.n*Q);}
  const M=F.L.m[dim];c.drawImage(M.cv,x0-M.c0*Q,cy-M.c0*Q+sk,M.n*Q,M.n*Q);
  /* the stolen faces, sitting in their craters */
  s.slot.forEach((id,si)=>{if(id==null||s.gh.some(q=>q.si===si&&q.up))return;const cr=BKN.CR[BKN.SLOT[si%BKN.SLOT.length]],fx=x0+Math.round(cr[0]*MR)*Q,fy=cy+Math.round(cr[1]*MR)*Q+sk;c.globalAlpha=s.p*.8;c.drawImage(F.L.face5,fx-2*Q,fy-2*Q,5*Q,4*Q);c.globalAlpha=s.p;});
  /* the eyes, painted fresh each frame */
  {const E=F.L.e,d=E.img.data;d.fill(0);const sad=1;for(const sx of[-1,1])BKN.eye(E.img,E.w,E.w/2+sx*EX,E.h/2,{E:EE,gx:Math.round(s.gx),gy:Math.round(s.gy),fr:Math.floor(s.rot*4)*(sx>0?-1:1),mir:sx>0,lid:s.lid,sad:sx*sad,dim,glint:!dead&&s.l.hg});
   E.x.putImageData(E.img,0,0);c.drawImage(E.cv,x0-E.w/2*Q,cy+EY*Q-E.h/2*Q+sk,E.w*Q,E.h*Q);}
  /* a single tear runs from the inner corner of one eye, down its face, leaving a wet streak that dries */
  if(s.tear){const u=s.tear.t,sx=s.tear.sx,ix=x0+sx*(EX-5)*Q,iy=cy+(EY+5)*Q+sk,run=sm((u-.5)/2.2)*24;
   for(let k=0;k<run;k++){const y=iy+k*Q,x=ix+Math.round(Math.sin(k*.5+sx)*.6)*Q,age=(run-k)/24+Math.max(0,u-2.4)*2;if(by(k,Math.round(x/Q))<.55-age*.6){c.fillStyle='#8a8a96';c.fillRect(x,y,Q,Q);}}
   if(u<2.9){const y=iy+Math.round(run)*Q,x=ix+Math.round(Math.sin(run*.5+sx)*.6)*Q,sw=u<.5?Math.ceil(u/.5*2):2;c.fillStyle='#1c1c24';c.fillRect(x-Q,y-Q*(sw-1),Q,Q*sw);c.fillRect(x+Q,y-Q*(sw-1),Q,Q*sw);c.fillRect(x,y+Q,Q,Q);c.fillStyle='#f4f4fa';c.fillRect(x,y-Q*(sw-1),Q,Q*sw);}}
  /* the bats, far off behind the pines: they climb slowly out from behind the hills as it rises, then drift round the moon on closed loops (they never reset) */
  F.bats(c,g,s,t,Y);
  c.restore();
  /* the hills and pines, in front of the moon */
  const tl=F.treeline(g);c.drawImage(tl.cv,tl.x,tl.y,tl.w,tl.h);
  /* the mist (phase 2) along the horizon */
  if(s.mi>.2){const Mi=F.mist(g),lv=s.mi>.6?1:0,off=fq((t*.7)%Mi.T*Q,Q),y=hz-(Mi.h-2)*Q; /* no see-through: thinner mist is a sparser dither */
   for(let x=Y.sl-16*Q-off;x<Y.sr+16*Q;x+=Mi.T*Q)c.drawImage(Mi.cv[lv],fq(x,Q),y,Mi.T*Q,Mi.h*Q);c.globalAlpha=s.p;}
  c.restore();},
 bats(c,g,s,t,Y){const F=FXS.B_bleak,{Q,x0,cy,hz}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0,a=s.age,p2=s.p2t!=null,w=Math.PI*2/96,lo=hz+3*Q;
  BATS.forEach((b,k)=>{const[rx,ry,fx,fy,px,py,yc]=b,sc=p2?1-.14*sm(s.p2t/3):1;let x=x0+Math.sin(w*t*fx+px)*rx*sc*Q,y=cy+yc*Q+Math.sin(w*t*fy+py)*ry*sc*Q;
   /* rising: up slowly from behind the hills (the clip and the treeline hide it until it clears them) */
   const off=2.4+k*.7,u=dead?1:sm((a-off)/4.5);if(u<=0)return;if(u<1)y=lo+(y-lo)*u;
   /* beaten: they sink back down behind the hills, one after another */
   if(dead){const v=sm((dn-.3-k*.35)/3.4);y+=(lo-y)*v;x+=(x-x0)*v*.25;}
   /* mostly a long glide; now and then a few slow beats (4 a second). Always beating while they climb */
   const flap=u<1||(dead&&dn>.3)||Math.sin(t*Math.PI*2/14+k*2.3)>.35,fr=flap?[0,1,2,1][(Math.floor(t*4)+k)%4]:1;
   c.drawImage(F.L.bat[fr],fq(x-3*Q,Q),fq(y-2*Q,Q),7*Q,5*Q);});},
 /* over the fruit: the moonbeam, the blank fruit, the faces in flight, speed lines, dust, the seeds */
 front(c,g,s,t){if(!s.l||s.rot==null)return;const F=FXS.B_bleak,Y=F.lay2(g),{Q,x0,cy}=Y,l=s.l,dead=s.dnt!=null,sk=(s.sink+s.slump)*Q;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  /* the moonbeam: it stares, then a pale dithered shaft falls on the fruit it will take, and a ring of light closes on it */
  for(const k of s.tk){const u=k.t,den=u<.9?Math.min(.3,u*.5):Math.max(0,.3-(u-.9)*.5);if(den<=0)continue;const sx=x0,sy=cy+(EY+10)*Q+sk,n=Math.max(1,Math.round((k.y-sy)/Q));c.fillStyle='#e8e8f0';
   for(let j=0;j<n;j++){const v=j/n,cx=sx+(k.x-sx)*v,hw=Math.round((2+v*(k.r/Q)*.9)),ci=Math.round(cx/Q),cj=Math.round(sy/Q)+j;for(let i=-hw;i<=hw;i++){const e=1-Math.abs(i)/(hw+1);if(by(ci+i,cj)<den*(.4+.6*e))c.fillRect((ci+i)*Q,cj*Q,Q,Q);}}
   if(u<.9){const R=k.r+Q*(1+(1-u/.9)*6);c.fillStyle='#f4f4fa';for(let q=0;q<10;q++){const an=q*Math.PI/5+u*1.5;c.fillRect(fq(k.x+Math.cos(an)*R,Q),fq(k.y+Math.sin(an)*R,Q),Q,Q);}}}
  /* fruit with their faces taken: blank, like wax. The engine draws them (bkV), the preview card has them drawn here (l.fb) */
  const bl=!l.fb?[]:(l.af||[]).filter(f=>!s.gh.some(q=>!q.up&&q.f&&q.f[4]===f[4]));if(l.fb)for(const q of s.gh)if(!q.up&&q.f&&!(q.gd))bl.push(q.f);
  for(const f of bl){const[x,y,r,lv,id]=f,k=s.tk.find(q=>q.id===id),u=k?(k.t-.9)/.3:1;if(u<=0)continue;const im=BKN.blank(lv);if(!im)continue;const q=r*((typeof ARS!=='undefined'&&ARS[lv])||1);
   c.globalAlpha=s.p*Math.ceil(cl(u,0,1)*3)/3;c.drawImage(im,x-q,y-q,q*2,q*2);c.globalAlpha=s.p;}
  /* the faces in flight: up from the fruit into a crater, or back down home */
  for(const q of s.gh){if(q.t<0)continue;const u=sm(q.t/q.T),cr=BKN.CR[BKN.SLOT[q.si%BKN.SLOT.length]],mx=x0+Math.round(cr[0]*MR)*Q,my=cy+Math.round(cr[1]*MR)*Q+sk,[ax,ay,bx,by2]=q.up?[q.x,q.y,mx,my]:[mx,my,q.x,q.y],
    x=ax+(bx-ax)*u+Math.sin(q.t*5+q.si)*2*Q*(1-Math.abs(u*2-1)),y=ay+(by2-ay)*u,sz=q.up?(u<.75?1:1-(u-.75)/.25*.45):(u<.25?.55+u/.25*.45:1),w=Math.max(5,Math.round(9*sz));
   c.globalAlpha=s.p*(q.up?(u>.85?.66:1):(u<.1?.66:1));c.drawImage(w>6?F.L.face:F.L.face5,fq(x-w/2*Q,Q),fq(y-w/2*Q,Q),w*Q,(w>6?w:4)*Q*(w>6?1:4/5));c.globalAlpha=s.p;}
  /* extreme gravity: the falling fruit drags speed lines; it lands dead, with a puff of dust */
  if(l.df&&!dead){const[x,y,r]=l.df,k=Math.floor(t*20);c.fillStyle='#d8d8e0';for(const o of[-.55,0,.55]){const lx=fq(x+o*r,Q),n=4+((k+Math.round(o*4))%3);for(let j=0;j<n;j++)if(j%3!==2||o===0)c.fillRect(lx,fq(y-r-(j+2)*Q*1.6,Q),Q,Q*(j<n-2?2:1));}}
  for(const q of s.du){c.globalAlpha=s.p*Math.ceil((1-q.t/.55)*3)/3;c.fillStyle=q.c;c.fillRect(fq(q.x,Q),fq(q.y,Q),Q*q.s,Q*q.s);}c.globalAlpha=s.p;
  /* every merge scores at your lowest seed level: a small grey seed with its level drops out of the merge, heavy */
  for(const q of s.sd){const al=q.t<.8?1:Math.ceil((1.1-q.t)/.3*3)/3;c.globalAlpha=s.p*al;const x=fq(q.x,Q),y=fq(q.y,Q);c.drawImage(BKN.SEED(),x-3*Q,y-5*Q,7*Q,9*Q);const z=Math.round(15*(g.K||1)),tx=x+5*Q,ty=y+Q;for(const[a,b]of[[-2,0],[2,0],[0,-2],[0,2],[-2,-2],[2,-2],[-2,2],[2,2]])T(c,'Lv '+q.lv,tx+a,ty+b,z,'#1c1c24','left');T(c,'Lv '+q.lv,tx,ty,z,'#f4f4f8','left');}
  c.restore();},
 /* the black and white: everything drawn so far loses its colour, inside a ring that spreads out from the moon as it rises (and shrinks back to it when beaten, like dawn). Its edge is dithered on the boss grid.
    The engine calls it once, over the pets and the held fruit; hud = the boxes on screen that keep their colour (the score strip, the tag). It draws the golden fruit again after it. A fruit whose face just came home flashes in colour */
 /* v1.250: the jar is painted on a picture of its own (paper, from the top of the engine's draw) and laid on the screen once, already grey, by grey (src): the same pixels as copying the finished screen out, greying it and laying it back, for about half the work. onScr = its end: the screen gets the paper's place in the picture (two saves deep: the shake, the zoom) and the paper's are closed. lost = a frame that threw half way still shows what it had */
 paper(c,z){const F=FXS.B_bleak,sc=c.canvas;let O=F.pa;if(!O||O.cv.width!==sc.width||O.cv.height!==sc.height){if(O)O.cv.remove();const cv=BKN.canvas(sc.width,sc.height);cv.hidden=true;if(sc.parentNode)sc.parentNode.appendChild(cv);/* in the page, unseen: a canvas outside it misses the page's letter spacing and fakes bold letters */const x=cv.getContext('2d'),sv=x.save.bind(x),rs=x.restore.bind(x);O=F.pa={cv,x,d:0};x.save=()=>{O.d++;sv();};x.restore=()=>{if(O.d>0)O.d--;rs();};}
  const x=O.x;while(O.d>0)x.restore();x.globalAlpha=1;x.globalCompositeOperation='source-over';x.filter='none';if(z<1){x.setTransform(1,0,0,1,0,0);x.fillStyle='#120a1f';x.fillRect(0,0,sc.width,sc.height);}x.setTransform(c.getTransform());O.c=c;return O;},
 onScr(O){const c=O.c,x=O.x;c.save();c.save();c.setTransform(x.getTransform());O.c=null;while(O.d>0)x.restore();return c;},
 lost(){const O=FXS.B_bleak.pa;if(!O||!O.c)return;const c=O.c;O.c=null;c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(O.cv,0,0);c.restore();},
 lay1(c,O){c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=false;c.drawImage(O.cv,0,0);c.restore();},
 grey(c,g,s,hud,src){const no=!s||!s.l||s.rot==null;if(no){if(src)FXS.B_bleak.lay1(c,src);return;}const F=FXS.B_bleak,Y=F.lay(g),{Q,x0,cy}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0,a=s.age,we=G.wd?fxWE(g):null,RM=we?Math.max(Math.hypot(g.W*1.6,g.H*1.3),Math.hypot(we[1]-x0,g.H*1.3)):Math.hypot(g.W*1.6,g.H*1.3);
  let gr=dead?(1-sm((dn-.9)/2.1))*RM:sm((a-.5)/1.9)*RM;if(gr<=0){if(src)F.lay1(c,src);return;}gr*=s.p;const mc=cy+(s.sink+s.slump)*Q,full=gr>=RM*.999;
  if(src){if(!full)F.lay1(c,src);else{F.go=F.gm=null;/* the ring is closed: the whole picture in one go, then the boxes that keep their colour laid over it in rows, so their corners are round. A clip in their shape cost as much as the grey itself */
   const m=c.getTransform(),W=src.cv.width,H=src.cv.height,z=g.z||1;c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.imageSmoothingEnabled=false;c.filter='grayscale(1)';c.drawImage(src.cv,0,0);c.filter='none';
   for(const[x,y,w,h]of hud||[]){const q=g.sw(x,y),X=[q[0],q[0]+w/z].map(v=>Math.round(m.a*v+m.e)),Z=[q[1],q[1]+h/z].map(v=>Math.round(m.d*v+m.f)),R=Math.max(0,Math.round((h>30?12:7)/z*m.d)),put=(a,b,d,e)=>{a=Math.max(0,a);b=Math.max(0,b);d=Math.min(W,d);e=Math.min(H,e);if(d>a&&e>b)c.drawImage(src.cv,a,b,d-a,e-b,a,b,d-a,e-b);};
    put(X[0],Z[0]+R,X[1],Z[1]-R);for(let k=0,n;k<R;k=n){const o=k=>Math.round(R-Math.sqrt(R*R-(R-k-.5)**2)),v=o(k);n=k+1;while(n<R&&o(n)===v)n++;put(X[0]+v,Z[0]+k,X[1]-v,Z[0]+n);put(X[0]+v,Z[1]-n,X[1]-v,Z[1]-k);}}
   c.restore();}}
  if(!src||!full){
  c.save();if(hud&&hud.length){const p=new Path2D(),z=g.z||1;p.rect(-4*g.W,-2*g.H,9*g.W,5*g.H);for(const[x,y,w,h]of hud){const q=g.sw(x,y);const R=(h>30?12:7)/z;p.moveTo(q[0]+R,q[1]);p.arcTo(q[0]+w/z,q[1],q[0]+w/z,q[1]+h/z,R);p.arcTo(q[0]+w/z,q[1]+h/z,q[0],q[1]+h/z,R);p.arcTo(q[0],q[1]+h/z,q[0],q[1],R);p.arcTo(q[0],q[1],q[0]+w/z,q[1],R);p.closePath();}c.clip(p,'evenodd');}
  const[ax,ay]=g.sw(-2*Q,-2*Q),X0=we?we[0]-2*Q:ax,Y0=ay-(G.ovY||0)/(g.z||1),XW=we?we[1]-we[0]+4*Q:g.W/(g.z||1)+8*Q,YH=g.H/(g.z||1)+8*Q+(ay-Y0); /* the whole view at this zoom (the Queen's is wider), up behind the charm row */
  /* v1.208.1: one copy of the picture, turned grey by a filter and cut to the ring by a mask of one pixel a cell. It was a 'saturation' blend, up to 587 fills a frame along the ring's edge: 1 fps on the user's Pixel, and the finished grey never showed there. No blend modes here */
  const i0=Math.floor(X0/Q),j0=Math.floor(Y0/Q),mw=Math.ceil(XW/Q)+2,mh=Math.ceil(YH/Q)+2;let M=null;
  if(!full){M=F.gm&&F.gm.cv.width===mw&&F.gm.cv.height===mh?F.gm:null;if(!M){const cv=BKN.canvas(mw,mh),x=cv.getContext('2d');M=F.gm={cv,x,im:x.createImageData(mw,mh)};M.im.data.fill(128);}
   /* its edge: three cells deep, dithered on the boss grid */
   const d=M.im.data,r2=gr*gr,o2=(gr+3*Q)**2;for(let j=0,k=3;j<mh;j++){const dy=(j0+j+.5)*Q-mc;for(let i=0;i<mw;i++,k+=4){const dx=(i0+i+.5)*Q-x0,q=dx*dx+dy*dy;d[k]=q<=r2?255:q<o2&&by(i0+i,j0+j)<.75-Math.floor((Math.sqrt(q)-gr)/Q)*.25?255:0;}}
   M.x.putImageData(M.im,0,0);}
  c.imageSmoothingEnabled=false;c.globalAlpha=1;
  if('filter'in c){const sc=src?src.cv:c.canvas;let O=F.go;if(!O||O.cv.width!==sc.width||O.cv.height!==sc.height){const cv=BKN.canvas(sc.width,sc.height);O=F.go={cv,x:cv.getContext('2d')};}
   const x=O.x;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,sc.width,sc.height);x.filter='grayscale(1)';x.drawImage(sc,0,0);x.filter='none';
   if(M){x.globalCompositeOperation='destination-in';x.imageSmoothingEnabled=false;x.setTransform(c.getTransform());x.drawImage(M.cv,i0*Q,j0*Q,mw*Q,mh*Q);}
   c.setTransform(1,0,0,1,0,0);c.drawImage(O.cv,0,0);}
  else{c.globalCompositeOperation='saturation';c.fillStyle='#808080';if(M)c.drawImage(M.cv,i0*Q,j0*Q,mw*Q,mh*Q);else c.fillRect(X0,Y0,XW,YH);} /* a browser without canvas filters: the old blend, in one piece */
  c.restore();}
  for(const q of s.fl){const al=Math.ceil((1-q.t/.5)*3)/3;if(al<=0)continue;c.save();c.globalAlpha=al;drawFruit(c,q.x,q.y,q.r,q.l,0,q.gd);c.restore();}},
 ev(s,n,o,A,g){if(!s.l||!s.l.p||s.dnt!=null||s.rot==null)return;const F=FXS.B_bleak,Y=F.lay(g),Q=Y.Q,K=g.K||1;
  if(n==='bland'){for(let k=0;k<8;k++){const sd=k%2?1:-1;s.du.push({x:o.x+sd*o.r*.6,y:o.y+o.r*.7,vx:sd*(40+Math.random()*70)*K,vy:-(20+Math.random()*40)*K,t:Math.random()*.1,s:Math.random()<.4?2:1,c:k%3?'#8a8a94':'#c8c8d0'});}if(!RMO)A.shakeJar(1.6*K,.12);}
  if(n==='bmerge')s.sd.push({x:o.x,y:o.y,fy:o.y+26*Q,vy:-120*K,t:0,lv:o.lv});
  if(n==='bbig'){if(!s.tear)s.tear={t:0,sx:o.x<Y.x0?1:-1};s.lk=o.x<Y.x0?-1:1;s.lkT=1.6;}
  if(n==='btake'&&s.p2t!=null)s.tk.push({x:o.x,y:o.y,r:o.r,l:o.l,id:o.id,f:o.f||null,t:0});if(n==='bmiss')s.tk=s.tk.filter(k=>k.id!==o.id||k.up);
  if(n==='bgive'){const si=s.slot.indexOf(o.id);if(si>=0){s.slot[si]=null;s.gh.push({x:o.x,y:o.y-o.r*.15,id:o.id,si,f:[o.x,o.y,o.r,o.l,o.id],o:o.f||null,gd:o.why==='gold'?1:0,t:0,T:.8,up:0});}else s.fl.push({x:o.x,y:o.y,r:o.r,l:o.l,gd:o.why==='gold'?1:0,t:0});s.tk=s.tk.filter(k=>k.id!==o.id);}}
};
})();

/* its sounds, all low and quiet: a fruit landing dead, a face lifted off, a face coming home */
Object.assign(SFX,{bthud(){tone(62,.16,{vol:.2,slide:.55,attack:.002});noise(.07,{vol:.07,type:'lowpass',f:320});},
 btake(){[392,370,311,233].forEach((f,i)=>tone(f,.42,{type:'triangle',vol:.06,slide:.94,at:i*.2}));noise(.9,{vol:.03,type:'bandpass',f:1400,f2:500,q:4});},
 bgive(){[294,370,440].forEach((f,i)=>tone(f,.26,{type:'triangle',vol:.07,at:.35+i*.11}));}});
/* the map row the game over picture starts at (OVY, rogue-ui.js) */
if(typeof OVY!=='undefined')OVY.bleak=62;

/* ---------- Bleak Night's map (from art/maps/bleak-map.js, 18 Dec 2026): a still black-and-white night, everything drained to grey as in the jar. Low hills under a starless sky, rows of black pines, a frosted field, a bare tree with an empty swing hanging from it, a bench under a dead street lamp, a leaning fence and a lone mailbox.
 The tired moon rises at the boss stop, drawn by its own jar scene (FXS.B_bleak) at its true size, with its pines along the rim.
 Almost nothing moves, as Dee asked: mist creeps by and wraps, two far bats glide on long closed loops, the swing sways a little on a whole 7 s cycle, and the lamp flickers once on a whole 23 s cycle. ---------- */
if(typeof MPF!=='undefined')MPF.bleak=()=>{const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,signs,boss,rock,fence,drift,mist,deadTree,lamp,grave}=MK;
const C={sky:['#060606','#0a0a0a','#0e0e0e','#121212','#171717','#1c1c1c','#222222','#282828','#2e2e2e'],
 hill:['#3a3a3a','#323232','#2a2a2a','#222222','#1a1a1a'],
 g1:['#5e5e5e','#525252','#464646','#3a3a3a','#2e2e2e'],g2:['#565656','#4a4a4a','#3e3e3e','#323232','#262626'],g3:['#4e4e4e','#424242','#363636','#2a2a2a','#1e1e1e'],
 frost:['#8a8a8a','#727272'],stone:['#7a7a7a','#626262','#4c4c4c','#383838','#242424'],path:['#9a9a9a','#868686','#727272','#5e5e5e','#4a4a4a'],
 pine:['#1a1a1a','#121212','#0a0a0a'],wood:['#5a5a5a','#484848','#383838','#282828','#181818'],iron:['#6a6a6a','#4e4e4e','#363636'],rope:['#9a9a9a','#7e7e7e'],
 mist:['#3a3a3a','#2e2e2e','#262626'],bat:['#4a4a4a','#3a3a3a'],star:['#5a5a5a','#7a7a7a'],glass:['#9a9a9a','#cfcfcf'],cloth:['#6a6a6a','#545454','#404040','#2c2c2c']};
const sp0=sprs(),KB='#0a0a0a',mono=f=>(...a)=>{MK.setK(KB);try{return f(...a);}finally{MK.setK();}},sp=(k,w,h,fn)=>sp0(k,w,h,fn&&mono(fn));
/* a black pine: stacked tiers */
function pine(G,x,y,h){ob(G);rect(G,x,y-2,1,3,C.wood[3]);const T=Math.max(3,Math.round(h/4));for(let k=0;k<T;k++){const ty=y-2-k*(h/T),w=Math.round((T-k)*1.6+1);for(let j=0;j<Math.round(h/T)+1;j++){const ww=Math.round(w*(j+1)/(h/T+1));for(let i=-ww;i<=ww;i++)px(G,x+i,Math.round(ty-(h/T)+j),i===-ww?C.pine[0]:j===0?C.pine[0]:i>0?C.pine[2]:C.pine[1]);}}px(G,x,Math.round(y-2-h-1),C.pine[1]);ol(G);}
/* the bare tree with an empty swing on one branch (swing drawn live) */
function swingTree(G,x,y){deadTree(G,x,y,22,C.wood,{sd:31,lean:-.15});ob(G);rope(G,[[x,y-16,1.1],[x+9,y-19,.8],[x+16,y-18,.6]],C.wood);ol(G);}
/* a park bench */
function bench(G,x,y){ob(G);rect(G,x,y-4,11,1,C.wood[0]);rect(G,x,y-6,11,1,C.wood[1]);rect(G,x,y-3,11,1,C.wood[2]);px(G,x+1,y-2,C.iron[1]);px(G,x+1,y-1,C.iron[2]);px(G,x+9,y-2,C.iron[1]);px(G,x+9,y-1,C.iron[2]);px(G,x,y-5,C.iron[1]);px(G,x+10,y-5,C.iron[1]);ol(G);}
/* a mailbox on a post, flag down */
function mailbox(G,x,y){ob(G);rect(G,x,y-5,1,6,C.wood[2]);rect(G,x-2,y-9,6,4,(i,j)=>j===0?C.iron[0]:i===0?C.iron[0]:j===3?C.iron[2]:C.iron[1]);px(G,x+4,y-7,C.iron[2]);ol(G);}
const world=mono(function(){const G=cg();sky(G,C.sky,{pw:1.3,lx:48,ly:160,lr:60,la:.6});stars(G,5,C.star,14);
 /* two lines of low hills, then a dark pine line along the horizon */
 ridge(G,x=>10+Math.sin(x/16)*2.5+Math.sin(x/5)*.6,C.hill,{lit:1,dn:1});
 ridge(G,x=>4+Math.sin(x/9+2)*1.6,[C.hill[2],C.hill[3],C.hill[3],C.hill[4],C.hill[4]],{lit:1,dn:1});
 for(let x=-2;x<W;x+=3+Math.floor(hs(x,9)*3))pine(G,x,mT(x)+1,6+Math.floor(hs(x,3)*6));
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:11,ny:6,tint:(x,y,z,col,v,d)=>{const n=hs(x,y*3);if(n>.975&&mpd(x,y)>3&&v<3)return C.frost[1];return null;}});
 wall(G,2,C.stone,{st:'stone',moss:[C.frost[1],C.g1[3]]});wall(G,4,C.stone,{st:'brick',moss:[C.frost[1],C.g2[3]]});
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace: a pine stand, the leaning fence, a mailbox */
 pine(G,8,52,16);pine(G,16,48,12);pine(G,90,50,14);pine(G,84,54,10);fence(G,34,52,46,C.wood,{broken:1,skip:x=>x===41||x===42});mailbox(G,64,48);rock(G,74,52,3,2,C.stone);
 /* the middle terrace: the swing tree, the bench under the dead lamp, old graves of the field */
 swingTree(G,74,98);bench(G,14,96);lamp(G,28,98,C.iron,0);pine(G,92,90,12);pine(G,6,82,10);grave(G,48,96,C.stone,0);rock(G,56,98,3,2,C.stone);
 /* the floor edges: pines framing the moon */
 pine(G,2,132,16);pine(G,94,128,18);pine(G,90,150,12);
 return MK.cv(G);});
const fore=mono(function(){const G=cg();pine(G,4,164,14);pine(G,93,166,16);return MK.cv(G);});
const sign=mono(signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,13,1,C.glass[0]);px(G,15,2,C.glass[0]);},
 born:G=>{px(G,16,3,C.glass[0]);px(G,17,4,C.glass[1]);px(G,16,5,C.glass[0]);}}));
/* the spiral eyes, repainted on the map frame (19 Dec, Dee: the jar's eyes are spirals, and shrinking the jar art blurred them):
   the jar's own hand-drawn 9 x 9 spiral (BKN), a black ring and white band around it, the sad lid and the slow quarter turns read from the jar's live state */
const SPI=['..kkkkk..','.k.....k.','k..kkk..k','k.k...k.k','k.k.k.k.k','k.k.kk..k','k..k...k.','.k..kkk..','..k......'],SPF=[SPI];
for(let f=1;f<4;f++){const p=SPF[f-1];SPF.push(p.map((_,j)=>p.map((r,i)=>p[8-i][j]).join('')));}
const ER=[12,12,16],EW=[242,242,246],ES=[176,176,186],EL=[200,200,208],EC=[164,164,174];
function eyes(D,w,h,S){const st=S||{},lid=Math.max(0,Math.min(1,st.lid==null?.25:st.lid)),gx=Math.max(-1,Math.min(1,Math.round((st.gx||0)*.6))),gy=Math.max(-1,Math.min(1,Math.round((st.gy||0)*.6))),fr0=Math.floor((st.rot||0)*4),dim=!!st.p2;
 const put=(i,j,c)=>{if(i<0||j<0||i>=w||j>=h)return;const p=(j*w+i)*4;if(!D[p+3])return;D[p]=c[0];D[p+1]=c[1];D[p+2]=c[2];};
 for(const[ci,cj,sx]of[[15,19,-1],[45,19,1]]){const ly=u=>-6.5+lid*9+sx*u*.25;
  for(let dj=-7;dj<=7;dj++)for(let di=-7;di<=7;di++){const r=Math.hypot(di,dj);if(r>6.5)continue;const L=ly(di);
   if(dj<L-1)put(ci+di,cj+dj,EL);else if(dj<L-.0)put(ci+di,cj+dj,dj<L-.5&&r<5?EC:ER);else if(r>5.2)put(ci+di,cj+dj,ER);else put(ci+di,cj+dj,dj<L+1.5?ES:EW);}
  const fr=((sx>0?-fr0:fr0)%4+4)%4,sp=SPF[fr];
  for(let j=0;j<9;j++)for(let i=0;i<9;i++){const ii=sx>0?8-i:i;if(sp[j][ii]!=='k')continue;const di=gx+i-4,dj=gy+j-4;if(Math.hypot(di,dj)>5.2||dj<ly(di))continue;put(ci+di,cj+dj,ER);}}}
const moon=boss({id:'B_bleak',box:[-2,8,100,74],at:[19,2],q:7,post:(D,w,h,S)=>eyes(D,w,h,S),mask:(x,y)=>y>=mT(x),enc:{k:'rise',dur:2.4,clip:x=>mT(x)},lay:['bg0','top'],n:124,hx:48,bk:1});
const MS=mono(mist)(60,8,C.mist,4),BAT=[['b.....b','.b...b.','..bdb..'],['.......','bbbdbbb','.......']];
MAPS.bleak={world,fore,sign,
 fx(b,t,P,st){
  /* mist creeps across the middle and floor, very slowly, and wraps off the map */
  [[.6,70,0],[.45,104,40],[.5,124,20]].forEach(([v,y,ph],i)=>{b.push({k:'bms',x:drift(t,v,60,ph),y,w:60,h:8,bk:1,cv:MS});});
  /* two far bats glide on long closed loops, a wing beat now and then */
  [[96,0],[96,48]].forEach(([P2,ph],i)=>{const a=((t+ph)/P2)*Math.PI*2,x=Math.round(48+Math.cos(a)*38),y=Math.round(18+Math.sin(a*2)*5+i*6),fl=((t*3+i*5)%13)<1.2?Math.floor(t*6)%2:1,kk='bbt'+fl;b.push({k:kk,x:x-3,y,w:7,h:3,bk:1,cv:sp(kk,7,3,G=>grid(BAT[fl],{b:C.bat[0],d:C.bat[1]},G,0,0))});});
  /* the swing sways a little */
  {const a=Math.sin(t/7*Math.PI*2),o=Math.round(a*1.5),kk='bsw'+o;b.push({k:kk,x:83,y:80,w:9,h:12,bk:1,cv:sp(kk,9,12,G=>{for(let j=0;j<10;j++){const X=Math.round(4+o*j/10);px(G,X-2,j,C.rope[1]);px(G,X+2,j,C.rope[1]);}rect(G,2+o,10,5,1,C.wood[0]);rect(G,2+o,11,5,1,C.wood[3]);})});}
  /* the dead lamp flickers once, then goes dark again */
  {const u=t%23;if(u>20&&u<20.5&&Math.floor(u*10)%2===0)b.push({k:'blf',x:29,y:85,w:2,h:2,bk:1,cv:sp('blf',2,2,G=>{px(G,0,0,C.glass[1]);px(G,1,0,C.glass[0]);px(G,0,1,C.glass[0]);px(G,1,1,C.glass[0]);})});}
  b.push(moon.frame(t));}};
};
