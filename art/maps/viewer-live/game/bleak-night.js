/* Overripe boss art: Bleak Night (art core). NOT wired into the game yet: see bleak-night-notes.md.
   From Dee's drawing (18 Dec): a huge full moon with two spiral eyes rising behind the jar, four pines on the rim, bats flying round it.
   Everything here is painted at one pixel a cell on the boss grid (fxBP) and drawn scaled up with smoothing off, so it stays pixel art.
   Exposes BKN: moon(R,o) the moon face (cached per size and phase), halo(R,k) its glow (4 breath steps), eye(..) one spiral eye into an
   ImageData, pine(..) and hills(..) the treeline, BAT the bat frames, FACE/FACE5 the stolen face, blank(l) a fruit with its face taken. */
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
function grid(rows,cols){const h=rows.length,w=rows[0].length,cv=canvas(w,h),x=cv.getContext('2d');for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ch=rows[j][i];if(ch!=='.'&&cols[ch]){x.fillStyle=cols[ch];x.fillRect(i,j,1,1);}}return cv;}
/* a fruit with its face taken: its own outline, filled smooth and blank like wax, lit as a ball from the upper left. Built from the sprite's
   shape only (no pixel of its face is kept), at the sprite's own size, then scaled 8x like SPR. Cached per size. */
const BL={},BLC=['#26262c','#5e5e66','#8c8c94','#b2b2ba','#d0d0d6','#e8e8ec'].map(rgb);
function blank(l){if(BL[l])return BL[l];if(typeof artIm==='undefined'||!artIm||!artIm.complete||typeof ARW==='undefined')return null;
 let o=0;for(let k=0;k<l;k++)o+=ARW[k];const w=ARW[l],s=canvas(w,w),sx=s.getContext('2d');sx.drawImage(artIm,o,0,w,w,0,0,w,w);const sd=sx.getImageData(0,0,w,w).data,on=(i,j)=>i>=0&&j>=0&&i<w&&j<w&&sd[(j*w+i)*4+3]>128;
 let n=0,mx=0,my=0;for(let j=0;j<w;j++)for(let i=0;i<w;i++)if(on(i,j)){n++;mx+=i;my+=j;}mx=mx/n+.5;my=my/n+.5;const R=Math.sqrt(n/Math.PI);
 const out=sx.createImageData(w,w),d=out.data;
 for(let j=0;j<w;j++)for(let i=0;i<w;i++){if(!on(i,j))continue;let k;
  if(!on(i-1,j)||!on(i+1,j)||!on(i,j-1)||!on(i,j+1))k=0;
  else{const u=(i+.5-mx)/R,v=(j+.5-my)/R,z=Math.sqrt(Math.max(0,1-u*u-v*v)),lt=-.5*u-.6*v+.62*z;k=cl(Math.floor((.32+lt*.62)*5+by(i,j)),1,5);
   const hu=(u+.38)/.2,hv=(v+.42)/.13;if(hu*hu+hv*hv<1)k=5;} /* a dull sheen */
  const c=BLC[k],p=(j*w+i)*4;d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255;}
 const big=canvas(w*8,w*8),bx=big.getContext('2d');bx.imageSmoothingEnabled=false;const t=canvas(w,w);t.getContext('2d').putImageData(out,0,0);bx.drawImage(t,0,0,w*8,w*8);BL[l]=big;return big;}
root.BKN={by,hs,cl,rgb,ML,MD,CR,MA,SLOT,moon,halo,eye,EYE,pine,PINE,BAT,BATC,FACE,FACE5,FACEC,grid,blank,canvas};
})(typeof window!=='undefined'?window:globalThis);
