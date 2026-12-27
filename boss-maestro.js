/* The Maestro (rule `beat`), a Duet boss: the drawing kit (NBK), his sprites (MAE), the beat clock (MAEM), his jar scene (FXS.B_beat), his sounds and his map (MPF.beat). Loads after fx.js, mapset.js and rogue-ui.js; fxlab.html loads it after fx.js.
   The rule is the engine's: beTap, beTick and the merge check in engine.js, which read the clock here. BOSS.beat is in rogue.js, his icon in icons.js. */
/* ---- NBK, the drawing kit (from the Duet branch, shared with The Weaver, The Grandmaster, The Portrait and The Sky Whale: whichever file loads first brings it) ----
   A pose is a grid of cells (one cell = one boss cell, fxBP). Each part is outlined on its own so a limb over a body keeps its dark line, lit from the upper left with 3 to 5 shades a material
   and an ordered dither on the band edges, then baked once into a small canvas at one pixel a cell. Drawing a pose is one drawImage. Motion comes from drawn poses (cached by a key) and whole-cell moves. */
(function(root){
if(root.NBK)return;
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(i,j)=>(BY[((j%4)+4)%4*4+((i%4)+4)%4]+.5)/16;
const hs=(a,b=0)=>{const h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h);};
const OUT='#2a1a3a';
/* colours as packed ABGR ints for ImageData (little endian), cached */
const CI={},CS=[];
function ci(h){if(h==null)return 0;if(typeof h==='number')return h;let v=CI[h];if(v!=null)return v;const x=(typeof FXP!=='undefined'&&FXP[h])||h;
 const r=parseInt(x.slice(1,3),16),g=parseInt(x.slice(3,5),16),b=parseInt(x.slice(5,7),16);v=CI[h]=((255<<24)|(b<<16)|(g<<8)|r)>>>0;return v;}
/* a grid centred on its anchor: cell (i,j) lives at (i+ox, j+oy). id marks the part that wrote it (0 empty, 65535 outline) */
function grid(w,h,ox,oy){return{w,h,ox:ox==null?w>>1:ox,oy:oy==null?h>>1:oy,c:new Uint32Array(w*h),id:new Uint16Array(w*h),pid:0,cur:0,k0:1e9,k1:-1,ol:OUT};}
function put(G,i,j,col){if(col==null||col===false)return;i=Math.floor(i);j=Math.floor(j);const x=i+G.ox,y=j+G.oy;if(x<0||y<0||x>=G.w||y>=G.h)return;const k=y*G.w+x;G.c[k]=ci(col);G.id[k]=G.cur;if(k<G.k0)G.k0=k;if(k>G.k1)G.k1=k;}
function get(G,i,j){const x=Math.floor(i)+G.ox,y=Math.floor(j)+G.oy;if(x<0||y<0||x>=G.w||y>=G.h)return 0;return G.c[y*G.w+x];}
function has(G,i,j){const x=Math.floor(i)+G.ox,y=Math.floor(j)+G.oy;if(x<0||y<0||x>=G.w||y>=G.h)return false;return G.c[y*G.w+x]!==0;}
/* a part: everything fn draws gets one id, then a dark line is drawn round it (over older parts too, so overlaps read).
   o.ol: outline colour (null = none); o.soft: outline only against empty cells (a part that should melt into what is behind it) */
function part(G,fn,o={}){const id=++G.pid,p0=G.k0,p1=G.k1;G.k0=1e9;G.k1=-1;G.cur=id;fn(G);G.cur=0;const k0=G.k0,k1=G.k1;if(p0<k0)G.k0=p0;if(p1>k1)G.k1=p1;const ol=o.ol===undefined?G.ol:o.ol;if(ol==null)return;const oc=ci(ol),W=G.w,H=G.h,A=[];
 for(let k=k0;k<=k1;k++)if(G.id[k]===id)A.push(k);
 for(const k of A){const x=k%W,y=(k-x)/W;for(const d of[1,-1,W,-W]){const q=k+d;if(d===1&&x===W-1||d===-1&&x===0||q<0||q>=W*H)continue;const qi=G.id[q];if(qi===id||qi===65535)continue;if(o.soft&&G.c[q])continue;if(o.keep&&o.keep.includes(qi))continue;G.c[q]=oc;G.id[q]=65535;}}}
/* fills. f(i,j,nx,ny,u,v) returns a colour or null. Normals are for an ellipsoid, (u,v) the cell's place across the shape (-1..1) */
function ell(G,cx,cy,rx,ry,f){const i0=Math.floor(cx-rx-1),i1=Math.ceil(cx+rx+1),j0=Math.floor(cy-ry-1),j1=Math.ceil(cy+ry+1);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const u=(i+.5-cx)/rx,v=(j+.5-cy)/ry,d=u*u+v*v;if(d>1)continue;put(G,i,j,typeof f==='function'?f(i,j,u,v,Math.sqrt(Math.max(0,1-d))):f);}}
const disc=(G,cx,cy,r,f)=>ell(G,cx,cy,r,r,f);
function rect(G,x,y,w,h,f){for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(G,x+i,y+j,typeof f==='function'?f(i,j,w,h):f);}
/* a polygon, even-odd, cell centres */
function poly(G,P,f){let j0=1e9,j1=-1e9,i0=1e9,i1=-1e9;for(const[x,y]of P){if(y<j0)j0=y;if(y>j1)j1=y;if(x<i0)i0=x;if(x>i1)i1=x;}
 for(let j=Math.floor(j0);j<=Math.ceil(j1);j++){const yc=j+.5,xs=[];for(let k=0;k<P.length;k++){const[a,b]=P[k],[c,d]=P[(k+1)%P.length];if((b<=yc)!==(d<=yc))xs.push(a+(yc-b)/(d-b)*(c-a));}xs.sort((a,b)=>a-b);
  for(let k=0;k+1<xs.length;k+=2)for(let i=Math.ceil(xs[k]-.5);i<=Math.floor(xs[k+1]-.5);i++)put(G,i,j,typeof f==='function'?f(i,j,(i+.5-i0)/Math.max(1,i1-i0),(yc-j0)/Math.max(1,j1-j0)):f);}}
/* a tapered capsule from (x0,y0,r0) to (x1,y1,r1). f gets (i,j,s along 0..1, n across -1..1) */
function cap(G,x0,y0,r0,x1,y1,r1,f){const dx=x1-x0,dy=y1-y0,L2=dx*dx+dy*dy||1e-6,R=Math.max(r0,r1);
 for(let j=Math.floor(Math.min(y0,y1)-R-1);j<=Math.ceil(Math.max(y0,y1)+R+1);j++)for(let i=Math.floor(Math.min(x0,x1)-R-1);i<=Math.ceil(Math.max(x0,x1)+R+1);i++){
  const px=i+.5-x0,py=j+.5-y0;let s=(px*dx+py*dy)/L2;s=s<0?0:s>1?1:s;const qx=px-s*dx,qy=py-s*dy,r=r0+(r1-r0)*s,d=Math.hypot(qx,qy);if(d>r)continue;
  const n=(qx*dy-qy*dx)/Math.sqrt(L2)/Math.max(.01,r);put(G,i,j,typeof f==='function'?f(i,j,s,n,d/Math.max(.01,r)):f);}}
/* a chain of capsules through points [x,y,r]; f gets (i,j,t along the whole chain 0..1, n across) */
function chain(G,pts,f){let L=0;const seg=[];for(let k=0;k+1<pts.length;k++){const l=Math.hypot(pts[k+1][0]-pts[k][0],pts[k+1][1]-pts[k][1]);seg.push(l);L+=l;}L=L||1;let a=0;
 for(let k=0;k+1<pts.length;k++){const p=pts[k],q=pts[k+1],a0=a/L,a1=(a+seg[k])/L;cap(G,p[0],p[1],p[2],q[0],q[1],q[2],typeof f==='function'?(i,j,s,n,d)=>f(i,j,a0+(a1-a0)*s,n,d):f);a+=seg[k];}}
/* a one-cell line (Bresenham) */
function line(G,x0,y0,x1,y1,f){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy,k=0;
 for(;;){put(G,x0,y0,typeof f==='function'?f(x0,y0,k++):f);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx;}if(e2<=dx){e+=dx;y0+=sy;}}}
/* light: v = how lit a surface is (0 dark .. 1 bright), banded into the ramp with a dither on the edges between bands */
function shade(R,v,i,j,dz=.5){const n=R.length,x=Math.max(0,Math.min(.999,v))*n,b=Math.floor(x),f=x-b;let k=b;if(f>1-dz*.5&&by(i,j)<(f-(1-dz*.5))/(dz*.5)*.5)k=b+1;if(f<dz*.5&&by(i,j)<(dz*.5-f)/(dz*.5)*.5)k=b-1;return R[Math.max(0,Math.min(n-1,k))];}
/* a lit value from an ellipsoid normal (light from the upper left, a little rim light from the right) */
const lit=(u,v,w,amb=.18)=>{const d=-.5*u-.62*v+.6*w;return Math.max(0,Math.min(1,amb+(1-amb)*(d*.75+.4)+(u>.72?.12:0)));};
/* bake a grid to a small canvas at one pixel a cell. fade 0..1 dissolves it with the Bayer table, like fxFade */
function bake(G,o={}){let x0=G.w,y0=G.h,x1=-1,y1=-1;for(let y=0;y<G.h;y++)for(let x=0;x<G.w;x++)if(G.c[y*G.w+x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
 if(x1<0)return null;const w=x1-x0+1,h=y1-y0+1,cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),im=x.createImageData(w,h),d=new Uint32Array(im.data.buffer),fl=o.flip;
 for(let y=0;y<h;y++)for(let i=0;i<w;i++){const v=G.c[(y+y0)*G.w+i+x0];if(!v)continue;if(o.fade&&by(i+x0,y+y0)<o.fade)continue;d[y*w+(fl?w-1-i:i)]=v;}
 x.putImageData(im,0,0);return{cv,w,h,ax:fl?(G.w-1-x1)-(G.w-1-G.ox):x0-G.ox,ay:y0-G.oy};}
/* draw a baked pose with its anchor at (x,y) world, P pixels a cell, snapped to the grid */
function draw(c,b,x,y,P,al){if(!b)return;const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;if(al!=null&&al<1){const a0=c.globalAlpha;c.globalAlpha=a0*al;c.drawImage(b.cv,Math.round(x/P)*P+b.ax*P,Math.round(y/P)*P+b.ay*P,b.w*P,b.h*P);c.globalAlpha=a0;}
 else c.drawImage(b.cv,Math.round(x/P)*P+b.ax*P,Math.round(y/P)*P+b.ay*P,b.w*P,b.h*P);c.imageSmoothingEnabled=sm;}
/* a pose cache: build once per key; the oldest goes when it is full */
function memo(M,k,fn,max=160){let v=M.get(k);if(v!==undefined)return v;v=fn();M.set(k,v);if(M.size>max)M.delete(M.keys().next().value);return v;}
/* colour helpers for building ramps */
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],th=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,u)=>{const A=hx(a),B=hx(b);return th(A.map((v,k)=>v+(B[k]-v)*u));};
/* a ramp of n shades from a dark, a mid and a light colour */
const ramp=(d,m,l,n=5)=>Array.from({length:n},(_,k)=>{const u=k/(n-1);return u<.5?mix(d,m,u*2):mix(m,l,(u-.5)*2);});
root.NBK={grid,part,put,get,has,ell,disc,rect,poly,cap,chain,line,shade,lit,by,hs,bake,draw,memo,mix,ramp,ci,OUT};
})(typeof window!=='undefined'?window:globalThis);

/* The Maestro: sprite builder (art only, nothing here touches the game). Needs nb-kit.js.
   A haunted gramophone that conducts. His head is the horn: a great morning-glory bell of burgundy enamel and brass panels, a rolled brass lip,
   and in the middle the throat, ringed with piano keys for teeth, where two amber eyes glow in the dark. The bell's neck runs down to the tone arm
   on a mahogany cabinet: a record spins on top, four beat lamps glow along the front (1 2 3 4), a crank turns on its side. Two white gloves float
   beside him: the right holds the baton and beats time, the left shushes, points and fusses.
   Personality: a vain, exacting old conductor. Every beat matters to him. He beams when you land a merge on the beat, winces at a sloppy one,
   taps his baton for silence, and in phase 2 he loses his temper and the tempo with it.
   Every pose is drawn from its parameters on the boss grid (one cell = fxBP), never squashed, split or rotated at draw time.
   Coordinates: cells, the origin on the rim under the cabinet's middle. The bell's centre rests at (0,-48).
   API (each returns a baked image {cv,w,h,ax,ay}, cached by its options):
     MAE.bell(o)  o: mouth 'shut'|'hum'|'open'|'wide'|'grin'|'o'|'grimace'|'slack', eyes 'open'|'half'|'angry'|'shock'|'closed'|'wince'|'x'|'happy',
                  look [-1..1,-1..1], turn -1..1 (the throat swings toward the side he looks at), hot 0..1 (phase 2: the enamel glows ember red),
                  dent 0..1 (beaten: the lip buckles, keys missing), fade 0..1
     MAE.neck(dy) the brass neck from the tone arm up into the bell, dy = the bell's bob in cells
     MAE.cab(o)   o: lamp 0..3 (the lit lamp) or -1, flash 0..1, rec 0..7 (record spin frame), crank 0..7, arm 'play'|'lift'|'scratch', hot 0..1, dead 0..1
     MAE.hand(o)  o: side -1 left | 1 right, pose 'baton'|'tap'|'open'|'hush'|'up' (thumbs up)|'limp', bat [dx,dy] baton tip direction,
                  fade 0..1 */
(function(root){
if(typeof NBK==='undefined')return;
const K=NBK,{grid,part,put,has,ell,disc,rect,poly,cap,chain,line,shade,lit,by,bake,memo,mix,ramp}=K;
const C={
 br:['#4a2a0c','#7a4a14','#b07a22','#dcae3e','#f6dc78','#fff6c8'],          /* brass, dark to light */
 en:['#2a0a14','#4a1020','#701a2c','#9a2a3a','#c4485a'],                    /* burgundy enamel */
 hot:['#3a0a08','#7a1a10','#c0361a','#ff6a2a','#ffc04a'],                   /* enamel when it glows (phase 2) */
 mh:['#26100c','#3e1a12','#5c2818','#7e3a20','#a4542c'],                    /* mahogany */
 iv:['#7a6a58','#b8a890','#e6dccb','#fff6e0','#ffffff'],                    /* ivory keys */
 eb:['#120c16','#241a2a','#3a3044'],                                        /* ebony keys */
 th:['#08040a','#160a14','#2a0e1c','#4a1424'],                              /* the throat */
 ey:['#ff9a1a','#ffc83a','#fff0a0','#ffffff'],                              /* the eyes */
 gl:['#8a8aa8','#c4c4d8','#eeeef6','#ffffff'],                              /* gloves */
 rec:['#0c0a10','#1e1a26','#34303e','#56506a'],lab:['#8a1a20','#d03a3a','#ff7a5a'],
 lampOff:['#3a2a1a','#5a4228','#7a6040'],lampOn:['#ff9a1a','#ffd43b','#fff6c8','#ffffff'],k:'#2a1a3a'};
const M=new Map(),cl=(v,a,b)=>v<a?a:v>b?b:v;
/* ---- the bell ---- */
const BR=23,BRY=21; /* radii in cells */
/* the throat's hole: a top edge and a bottom edge across its width (q = -1..1). The eyes live in its upper part, the keys ring it */
const JAW={shut:[8,s=>-6.5*s,s=>1.2*s],hum:[8,s=>-7*s,s=>3*s],open:[8.5,s=>-7*s,s=>6.5*s],wide:[10,s=>-8.2*s,s=>10*s],o:[6,s=>-7.5*s,s=>7.5*s],
 grin:[11,s=>-4.6-1.4*s,s=>7.2*s],grimace:[11,s=>-3.6-1.4*s,s=>2.2*s],slack:[8.5,s=>-6*s,(s,q)=>8*s-q*1.5]};
function jaw(m){return JAW[m]||JAW.hum;}
function hole(m,x,y){const[rx,T,B]=jaw(m),q=x/rx;if(q<=-1||q>=1)return false;const s=Math.sqrt(1-q*q);return y>=T(s,q)&&y<=B(s,q);}
function bell(o={}){const k='b'+JSON.stringify(o);return memo(M,k,()=>{
 const G=grid(66,62,33,31),m=o.mouth||'hum',lk=o.look||[0,0],tu=cl(o.turn||0,-1,1),hot=o.hot||0,dent=o.dent||0,P=hot>.5?C.hot:C.en;
 const tx=tu*3.5+lk[0]*.8,ty=lk[1]*.8+dent*3; /* where the throat sits: it swings toward where he looks */
 const rx=BR-Math.abs(tu)*1.2,NP=12;
 /* the bell: twelve petals, each scalloped at the edge, a rolled brass lip, enamel and brass panels that darken into the throat */
 part(G,G=>{ell(G,0,0,rx+1,BRY+1,(i,j,u0,v0)=>{const u=(i+.5)/rx,v=(j+.5)/BRY,a=Math.atan2(v,u),d0=Math.hypot(u,v);
   const ap=((a+Math.PI)/(Math.PI*2)*NP+.5)%1,edge=1-.07*Math.pow(Math.abs(ap-.5)*2,2.2)-(dent?(Math.sin(a*5+1.3)*.05+(v>.3?.05:0))*dent:0);if(d0>edge)return null;const d=d0/edge;
   if(d>.87){/* the rolled lip: its outer curve lit on the upper left, its inner curve in shade */const out=(d-.87)/.13,L=out>.45?.62-.42*Math.cos(a+2.25):.3+.32*Math.cos(a+2.25)-.1;return shade(C.br,L+(out>.55&&out<.8?.12:0),i,j,.3);}
   /* the bowl, drawn toward the throat (which may swing off centre) */
   const px=i+.5-tx*(1-d),py=j+.5-ty*(1-d),b=Math.atan2(py/BRY,px/rx),pf=(b+Math.PI)/(Math.PI*2)*NP+.5,pn=Math.floor(pf),pa=pf-pn,rc=Math.hypot(px,py);
   const arc=Math.min(pa,1-pa)*Math.PI*2*rc/NP;if(arc<.55&&rc>6)return shade(C.br,.62+.25*Math.cos(b+2.4)*-1,i,j,0); /* gold seams */
   /* concave: the upper left is in the lip's shadow, the lower right catches the light; darker the deeper it goes */
   let L=.3+.32*Math.cos(b-.85)*(.4+d*.6)+(d-.55)*.55;if(Math.abs(pa-.5)<.12&&d>.45&&d<.8&&Math.cos(b-.85)>.2)L+=.22; /* a gloss streak down each lit panel */
   return pn%2?shade(P,L,i,j,.35):shade(C.br.slice(0,5),L*.92,i,j,.35);});});
 const ox=tx,oy=ty+1,[jrx]=jaw(m);
 /* the throat's ring of keys: white keys with dark gaps, black keys on the outer half, set in the pattern of a piano (2s and 3s) */
 const RW=4.2,ring=(x,y)=>{for(const[a,b]of[[RW,0],[-RW,0],[0,RW],[0,-RW],[RW*.72,RW*.72],[-RW*.72,RW*.72],[RW*.72,-RW*.72],[-RW*.72,-RW*.72],[RW*.4,RW*.9],[-RW*.4,RW*.9],[RW*.4,-RW*.9],[-RW*.4,-RW*.9]])if(hole(m,x+a,y+b))return 1;return 0;};
 const depth=(x,y)=>{for(let r=.6;r<=RW;r+=.6)for(let a=0;a<8;a++){const c=Math.cos(a*Math.PI/4),s=Math.sin(a*Math.PI/4);if(hole(m,x+c*r,y+s*r))return r;}return 9;};
 part(G,G=>{for(let j=-16;j<=18;j++)for(let i=-18;i<=18;i++){const x=i+.5-ox,y=j+.5-oy;if(hole(m,x,y)||!ring(x,y))continue;
   if(dent>.3&&K.hs(Math.floor((Math.atan2(y,x)+4)*4),9)<dent*.4)continue; /* keys knocked out */
   const a=Math.atan2(y,x),rc=Math.max(4,Math.hypot(x,y)),N=24,kf=(a+Math.PI)/(Math.PI*2)*N,ki=Math.floor(kf),fr=kf-ki,gap=Math.min(fr,1-fr)*Math.PI*2*rc/N<.5,dp=depth(x,y);
   const bk=[1,1,0,1,1,1,0][(ki%7+7)%7],blk=bk&&(fr>.7||fr<.08)&&dp>2.3,blkE=bk&&(fr>.62||fr<.14)&&dp>2.1;
   if(blkE&&!blk){put(G,i,j,C.eb[0]);continue;}
   if(blk){put(G,i,j,shade(C.eb,dp>3.4?.7:.35,i,j,0));continue;}
   if(gap){put(G,i,j,dp<1.3?C.th[1]:'#5a4a3a');continue;}
   put(G,i,j,shade(C.iv,(dp<1.3?.38:dp>3.2?.62:.8)-(y<0?.1:0)+.12*Math.cos(a-.9),i,j,.2));}});
 part(G,G=>{for(let j=-16;j<=18;j++)for(let i=-18;i<=18;i++){const x=i+.5-ox,y=j+.5-oy;if(!hole(m,x,y))continue;
   const d=Math.hypot(x/jrx,y/8);put(G,i,j,shade(C.th,.62-d*.55+(hot*.3),i,j));}},{ol:null});
 /* the eyes, in the dark of the throat's upper part */
 const ey=o.eyes||'open',eY=m==='grin'||m==='grimace'?-1.2:m==='slack'?-2.2:m==='o'?-2.6:-3.4;
 const AN=['a....','aba..','abpba','.cbb.']; /* angry: a hard brow line falling to the nose, drawn for the left eye and mirrored */
 if(ey!=='none')for(const sx of[-1,1]){const ex=ox+sx*(m==='o'?2.8:3.8)+lk[0]*.8,eyy=oy+eY+lk[1]*.6;
  part(G,G=>{if(ey==='closed'||ey==='happy'){for(let i=-2;i<=1;i++){const jj=ey==='happy'?(i===-2||i===1?.5:-.5):(i===-2||i===1?-.5:.5);put(G,ex+i,eyy+jj,C.ey[1]);}put(G,ex+(ey==='happy'?-2:-2),eyy+(ey==='happy'?1.5:-1.5),C.ey[0]);put(G,ex+1,eyy+(ey==='happy'?1.5:-1.5),C.ey[0]);return;}
   if(ey==='x'){for(const q of[-1,0,1]){put(G,ex+q-.5,eyy+q,C.ey[0]);put(G,ex-q-.5,eyy+q,C.ey[0]);}return;}
   if(ey==='angry'){AN.forEach((r,j)=>{for(let q=0;q<5;q++){const ch=r[q];if(ch!=='.')put(G,Math.round(ex)+(sx<0?q-3:2-q),Math.round(eyy)-2+j,ch==='p'?'#3a0a10':ch==='a'?C.ey[2]:ch==='b'?C.ey[1]:C.ey[0]);}});return;}
   const rw=ey==='shock'?2.6:2.2,rh=ey==='half'?1.4:ey==='wince'?1:ey==='shock'?3:2.6;
   ell(G,ex,eyy,rw,rh,(i,j,u,v)=>{if(ey==='half'&&v<-.15)return null;
    const pu=(u-lk[0]*.45)**2+(v-lk[1]*.35-.15)**2<(ey==='shock'?.08:.16);if(pu&&ey!=='wince')return '#3a0a10';return shade(C.ey,.95-v*.3-Math.hypot(u,v)*.45,i,j,.2);});},{ol:null});}
 return bake(G,{fade:o.fade});},500);}
/* ---- the neck: from the tone arm's knuckle (17,-25) up behind the bell into its throat ---- */
function neck(dy=0){return memo(M,'n'+dy,()=>{const G=grid(36,80,12,76);
 part(G,G=>chain(G,[[17,-25.5,1.7],[18.4,-29.5,2.4],[16.5,-33+dy*.6,2.7],[10,-36.5+dy,3.6],[2,-39+dy,4.8]],(i,j,t,n)=>shade(C.br,.6-n*.38+(t>.85?-.15:0)+(Math.abs(n)<.2&&t>.2&&t<.8?.15:0),i,j,.3)));
 /* two brass bands round it */part(G,G=>{for(const[x,y,r]of[[18.4,-29.4,2.3],[13.4,-35+dy*.8,3.3]])disc(G,x,y,r,(i,j,u,v)=>Math.abs(u)<.3?shade(C.br,.85-v*.3,i,j,0):null);},{ol:null});
 return bake(G);});}
/* ---- the cabinet: mahogany, a gold-trimmed front with four beat lamps over a lyre grille, a crank on the right, the record on top ---- */
function cab(o={}){const k='c'+JSON.stringify(o);return memo(M,k,()=>{const G=grid(66,40,33,33),hot=o.hot||0;
 for(const sx of[-1,1])part(G,G=>{chain(G,[[sx*21,-4.5,1.9],[sx*23,-2.2,1.4],[sx*22,-.6,1.1]],(i,j,t,n)=>shade(C.mh,.55-n*.3*sx,i,j,0));rect(G,sx*22-1+(sx>0?1:-1),-1,2,1,C.br[3]);});
 part(G,G=>{rect(G,-25,-23,50,19,(i,j,w,h)=>{const x=i-25+.5,y=j-23+.5;let L=.6-x/50*.3-j/h*.12;if(j===h-1)L-=.25;
   /* gold trim: a frame round the front, a rail under the lamps */if((j===2||j===h-3)&&Math.abs(x)<22.5||Math.abs(Math.abs(x)-22)<.6&&j>=2&&j<=h-3||j===9&&Math.abs(x)<22)return shade(C.br,.62-x/60,i,j,0);
   /* the lyre grille under the rail: two curved gold arms and dark slots between */const gy=y+9.5;if(j>9&&j<h-3){const ly=Math.abs(Math.abs(x)-4.2+gy*.25-gy*gy*.06)<.6&&gy>-4&&gy<4.5;if(ly)return shade(C.br,.75-gy*.06,i,j,0);if(Math.abs(x)<3&&gy>-4&&gy<4&&j%2)return C.mh[0];
     if(Math.abs(Math.abs(x)-13)<4.5&&gy>-3.5&&gy<3.5)return shade(C.mh,.32+(Math.abs(x)>13?.05:0),i,j,0); /* two carved panels */}
   return shade(C.mh,L+(NBK.hs(i,j*3)<.06?-.12:0),i,j,.3);});
  rect(G,-26,-24,52,2,(i,j)=>shade(C.mh,j?.55:.9-i/52*.35,i,j,0));rect(G,-24,-4,48,1,(i)=>C.mh[1]);});
 /* four beat lamps on the front band: brass rings, glass that lights up on its beat */
 for(let b=0;b<4;b++){const lx=-15+b*10,ly=-17.5,on=o.lamp===b,fl=on?(o.flash||0):0;
  part(G,G=>{disc(G,lx,ly,2.8,(i,j,u,v)=>{const d=Math.hypot(u,v);if(d>.66)return shade(C.br,.7-v*.35-u*.2,i,j,0);return on?shade(C.lampOn,.55+fl*.45-v*.35-u*.15,i,j,0):shade(C.lampOff,.65-v*.4-u*.2,i,j,0);});});
  if(on)part(G,G=>{for(const[a,c2]of[[0,-4],[-4,0],[4,0],[-3,-3],[3,-3]])if(fl>.4||Math.abs(a)+Math.abs(c2)===4)put(G,lx+a-.5,ly+c2-.5,fl>.4?C.lampOn[2]:C.lampOn[1]);},{ol:null});}
 /* the crank */
 part(G,G=>{const a=(o.crank||0)/8*Math.PI*2,cx=26.5,cy=-12,hx=cx+Math.cos(a)*4,hy=cy+Math.sin(a)*4*.55;rect(G,25,-13,2,2,C.br[2]);line(G,cx,cy,hx,hy,C.br[3]);disc(G,hx+.5,hy+.5,1.3,(i,j,u,v)=>shade(C.mh,.75-v*.3,i,j,0));});
 /* the record: a black platter in clean groove bands, a fixed sheen, a red label whose white mark turns (8 frames) */
 part(G,G=>{ell(G,-5,-26.5,17,4.6,(i,j,u,v)=>{const d=Math.hypot(u,v),a=Math.atan2(v,u);
   if(d<.28){const mk=(o.rec||0)/8*Math.PI*2,da=Math.abs(((a-mk+Math.PI*3)%(Math.PI*2))-Math.PI);if(d<.09)return '#fff6e0';if(da<.55&&d>.14)return '#fff6e0';return shade(C.lab,.65-v*.4,i,j,0);}
   if(d>.93)return C.rec[2];if((a>-2.6&&a<-1.9||a>.5&&a<1.1)&&d>.4&&d<.85)return C.rec[3];return Math.floor(d*7)%2?C.rec[1]:C.rec[0];});});
 /* the tone arm: a gold knuckle at the back right, the arm reaching over the record, the needle head */
 const arm=o.arm||'play',lift=arm==='lift'?2.5:0,nx=arm==='scratch'?-14:-8;
 part(G,G=>{disc(G,17,-25.5,2.6,(i,j,u,v)=>shade(C.br,.78-v*.4-u*.3,i,j,0));chain(G,[[16,-27,1],[8,-29.5-lift,.9],[nx+3,-28.5-lift,.9]],(i,j,t,n)=>shade(C.br,.8-n*.45,i,j,0));
  rect(G,nx,-29.5-lift,4,2,(i,j)=>shade(C.br,j?.45:.85,i,j,0));put(G,nx+1,-27.5-lift,C.k);});
 if(hot)part(G,G=>{for(let q=0;q<16;q++){const x=-24+Math.floor(NBK.hs(q,5)*48),y=-21+Math.floor(NBK.hs(q,6)*15);if(NBK.hs(q,7)<hot)put(G,x,y,q%3?C.hot[3]:C.hot[4]);}},{ol:null});
 return bake(G,{fade:o.fade});});}
/* ---- the gloves: big cartoon gloves, three stitches on the back, a rolled cuff. One cell = one boss cell, a hand about 14 cells across ---- */
function glove(G,o,sx){const ps=o.pose||'baton',W2=C.gl,S=2,sh=(i,j,u,v)=>shade(W2,.74-v*.32-u*.28*sx,i,j,.3),fing=(x0,y0,x1,y1,r)=>cap(G,x0*S,y0*S,r*S,x1*S,y1*S,r*S*.92,(i,j,s,n)=>shade(W2,.8-n*.3*sx-s*.1,i,j,.3));
 const cuff=(cy=5,cx=0)=>{part(G,G=>{ell(G,cx*S,cy*S,3.6*S,1.7*S,(i,j,u,v)=>shade(W2,.66-v*.25-u*.22,i,j,.3));});part(G,G=>{ell(G,cx*S,(cy+1.5)*S,2.9*S,1*S,(i,j,u,v)=>shade(W2,.42-u*.2,i,j,.3));});};
 const stitch=(y0=-.6)=>part(G,G=>{for(const f of[-1.2,0,1.2])line(G,f*S,y0*S,f*S,(y0+2)*S,W2[0]);},{ol:null});
 if(ps==='limp'){/* hanging from the wrist, fingers drooping */part(G,G=>{ell(G,0,0,3.6*S,3.2*S,sh);for(let f=0;f<4;f++)fing(-2.4+f*1.6,2,-2.2+f*1.45,6+(f===1||f===2?1:0),1);fing(-3.2*sx,0,-4.6*sx,3.4,1);});cuff(-3.6);stitch(-1.6);return;}
 if(ps==='open'){/* palm to us, fingers up and spread, thumb out to the side */
  cuff();part(G,G=>{ell(G,0,0,3.8*S,3.4*S,sh);for(let f=0;f<4;f++){const fx=(-2.4+f*1.6);fing(fx,-2,fx*1.42,-6.6+Math.abs(f-1.5)*.9,1.05);}fing(-3.1*sx,.8,-5.8*sx,-1.6,1.05);});
  part(G,G=>{for(const f of[-1,1])line(G,f*1.2*S,0,f*1.2*S,2.6*S,W2[1]);line(G,-2*S,3*S,2*S,3*S,W2[1]);},{ol:null});return;}
 if(ps==='hush'){/* flat and level, palm down, fingers together pointing in */cuff(3.6,-1.2*sx);part(G,G=>{ell(G,-.4*sx*S,0,3.8*S,2.6*S,sh);for(let f=0;f<4;f++)fing(1*sx,-1.6+f*1.05,6.2*sx-Math.abs(f-1.4)*.5*sx,-1.4+f*1.05,.62);fing(-1*sx,-2.2,1.2*sx,-3.6,.9);});stitch(-1.2);return;}
 if(ps==='up'){/* thumbs up, seen from the finger side: four curled fingers stacked, the thumb straight up, the cuff out to the side */
  part(G,G=>ell(G,5.1*sx*S,.9*S,1*S,2.6*S,(i,j,u,v)=>shade(W2,.42-u*.2,i,j,.3)));part(G,G=>ell(G,3.9*sx*S,.9*S,1.4*S,3.1*S,(i,j,u,v)=>shade(W2,.66-v*.3-u*.2,i,j,.3)));
  part(G,G=>ell(G,.5*sx*S,.8*S,3.4*S,3.4*S,sh));part(G,G=>{fing(1.2*sx,-1.4,.5*sx,-5.4,1.2);});
  for(let f=3;f>=0;f--)part(G,G=>{const y=-1.3+f*1.45;fing(1.2*sx,y,(-2.6+(f===3?.5:f===0?.2:0))*sx,y,.95);});return;}
 /* a fist from the palm side (baton, tap): four fingers curled down over the palm, the thumb closed across them */
 cuff();part(G,G=>ell(G,0,.2*S,3.9*S,3.3*S,sh));for(let f=3;f>=0;f--)part(G,G=>{const x=(-2.45+f*1.62)*sx;fing(x,-2.3+(f===0||f===3?.35:0),x*.92,.8,.98);});
 part(G,G=>{fing(-3.5*sx,1.7,.9*sx,1.1,1.1);});}
function hand(o={}){const k='h'+JSON.stringify(o);return memo(M,k,()=>{const sx=o.side||1,G=grid(50,50,25,25),ps=o.pose||'baton';
 if(ps==='baton'||ps==='tap'){/* the baton first, so the fist closes over it: a cork grip, a white shaft */const[bx,by_]=o.bat||[1,-1],L=Math.hypot(bx,by_)||1,ux=bx/L,uy=by_/L,len=ps==='tap'?16:21,y0=-4;
  part(G,G=>{for(const q of[0,1]){const px=-uy*q*.6,py=ux*q*.6;line(G,px+ux*3,y0+py+uy*3,px+ux*len,y0+py+uy*len,q?'#e6dccb':'#fff6e0');}});
  part(G,G=>{cap(G,-ux*4.2,y0-uy*4.2,1.9,ux*2.4,y0+uy*2.4,1.5,(i,j,s,n)=>shade(['#5c2818','#7e3a20','#a4542c','#c87a44'],.6-n*.4,i,j,.3));});}
 glove(G,o,sx);return bake(G,{fade:o.fade});});}
/* a quaver: the notes that float out of the horn (3 sizes, plain or beamed pair) */
function note(o={}){const k='q'+JSON.stringify(o);return memo(M,k,()=>{const G=grid(14,16,4,12),col=o.c||'#ffd43b',sz=o.s||1,pair=o.pair;
 part(G,G=>{ell(G,0,0,1.6*sz,1.2*sz,(i,j,u,v)=>v<-.2&&u<0?'#fff6c8':col);const sx=Math.round(1.3*sz);rect(G,sx,-7*sz,1,7*sz,col);
  if(pair){ell(G,5*sz,-1*sz,1.6*sz,1.2*sz,col);rect(G,sx+Math.round(5*sz),-8*sz,1,7*sz,col);rect(G,sx,-7*sz,Math.round(5*sz)+1,Math.max(1,Math.round(sz)),col);rect(G,sx,-8*sz,Math.round(5*sz)+1,1,col);}
  else{put(G,sx+1,-7*sz+1,col);put(G,sx+2,-7*sz+2,col);put(G,sx+2,-7*sz+3,col);}});return bake(G,{fade:o.fade});});}
/* a ghost couple waltzing: two pale figures turning round each other, drawn from where each stands on the turn (8 frames a turn), never a spun image.
   fr 0..7 the turn, p2 1 = they glow red, bow 0..1 = the bow at the end, fade 0..1 */
function ghost(o={}){const k='g'+JSON.stringify(o);return memo(M,k,()=>{const S=1.5,G=grid(36,34,18,32),th=(o.fr||0)/8*Math.PI*2,bw=o.bow||0,
  R=o.p2?['#4a1a2a','#8a2a3a','#d0606a','#ffb0a0','#ffe4dc']:['#1e2c58','#3e5a96','#7aa0d8','#b8d8f6','#eef8ff'],D=o.p2?['#2a0a14','#4a1424','#7a2a3a']:['#141c3a','#26365e','#3e5486'];
 G.ol=o.p2?'#2a0612':'#0e1630';
 const figs=[{t:'L',a:th},{t:'M',a:th+Math.PI}].map(f=>({...f,x:Math.cos(f.a)*(1.8+bw*1.4),z:Math.sin(f.a)})).sort((a,b)=>a.z-b.z);
 for(const f of figs){const X=f.x,back=f.z<0,sd=X<0?-1:1,lean=bw*sd*1.2,ox=figs.find(q=>q!==f).x,s=v=>v*S;
  if(f.t==='L')part(G,G=>{ /* a ball gown: a wide bell of a skirt with flounces, a bodice, an arm on his shoulder, hair up in a bun */
   poly(G,[[s(X-1.2),s(-7.6)],[s(X+1.2),s(-7.6)],[s(X+3.9),s(-1.4)],[s(X+3.4),0],[s(X-3.4),0],[s(X-3.9),s(-1.4)]],(i,j,u,v)=>shade(R,.82-u*.42-(v>.82?.15:0)+(Math.floor(v*4)%2&&v>.4?.06:0),i,j,.3));
   cap(G,s(X),s(-7.4),s(1.05),s(X+lean*.4),s(-10),s(1),(i,j,q,n)=>shade(R,.72-n*.3,i,j));
   disc(G,s(X+lean*.7),s(-11.7+bw*1.6),s(1.45),(i,j,u,v)=>shade(R,.95-v*.3-u*.25,i,j));
   disc(G,s(X+lean*.7)+(back?0:-1),s(-13.2+bw*1.6),s(.85),D[2]);
   if(!bw)cap(G,s(X),s(-9.4),.7,s((X+ox)/2),s(-10),.7,R[2]);else cap(G,s(X),s(-8.8),.7,s(X+sd*2.6),s(-6.4),.7,R[2]);});
  else part(G,G=>{ /* tails: dark coat, pale shirt front, trousers, slicked hair */
   for(const lx of[-.6,.6])cap(G,s(X+lx),s(-6.6),s(.62),s(X+lx*1.4),s(-.4),s(.58),(i,j,q,n)=>shade(D,.55-n*.3,i,j));
   cap(G,s(X),s(-6.4),s(1.45),s(X+lean*.5),s(-10.2),s(1.3),(i,j,q,n)=>Math.abs(n)<.3&&!back?shade(R,.8,i,j):shade(D,.75-n*.3,i,j));
   cap(G,s(X-.8*sd),s(-7.2),s(.75),s(X-2*sd),s(-4.2),s(.45),D[1]);
   disc(G,s(X+lean*.7),s(-11.5+bw*1.8),s(1.4),(i,j,u,v)=>v<-.3?D[1]:shade(R,.9-v*.3-u*.25,i,j));
   if(!bw)cap(G,s(X),s(-9.4),.8,s((X+ox)/2),s(-8.4),.7,D[2]);else cap(G,s(X),s(-9),.8,s(X+sd*1.6),s(-6),.7,D[2]);});
  if(back&&!bw){const hy=s(f.t==='L'?-11.8:-11.6),hx=s(X+lean*.7);put(G,hx-1.4,hy,D[0]);put(G,hx+.6,hy,D[0]);}}
 return bake(G,{fade:o.fade});},400);}
root.MAE={C,bell,neck,cab,hand,note,ghost,BR,BRY,BY:-50};

})(typeof window!=='undefined'?window:globalThis);

/* The Maestro's music and beat clock. Load after maestro-scene.js (art/bosses/). Works with no audio too (Node, muted, no files): the clock
   then runs on frame time.

   THE SETTINGS (all in MAEM below)
     BPM1   102   phase 1, locked to Dee's phase 1 track
     BPM2   136   phase 2. Change this one number to the phase 2 track's tempo once it is written.
     SRC1/SRC2    music/maestro-p1.mp3 and music/maestro-p2.mp3 (repo root). MP3 plays on every phone browser.
     LEAD1/LEAD2  seconds of silence in each file before its first downbeat (0 for a file exported from bar 1)
     NUDGE        seconds. Raise it if the music sounds late against his baton, lower it (negative) if early.

   HOW IT RUNS
   - bp is the beat clock in beats (beat n starts at bp = n, bar beat = n % 4). The engine and the scene read it as before.
   - Count in: he counts 1 2 3 4 on bp 0..3. The phase 1 track starts on bp 4 (COUNT) and loops (whole bars only, so a reverb
     tail at the end of the file is cut off at the loop).
   - Phase 2 starts: the phase 1 track stops at once (the needle skips). The beat carries on at 102 to the next whole bar,
     then the tempo jumps to BPM2 and the phase 2 track starts on that downbeat.
   - Phase 2 rests: every 4th bar of phase 2 is a rest. The track pauses for that bar and carries on from the same point after it,
     so the song itself has no gaps written in: game bars 1 2 3 [rest] 4 5 6 [rest] ... are song bars 1 2 3, 4 5 6, ...
   - While a track plays, bp is read from the audio clock (Web Audio, sample accurate, output latency taken off), so drops, merges
     and his conducting stay on the beat you hear. Each 3-bar stretch between rests is scheduled ahead on the audio clock, so the
     pause and the restart land exactly on the bar line.
   - Beaten: the record winds down (pitch and volume slide to nothing over 1.8 s, as his turntable stops).
   - Game paused: the music stops and bp freezes; on resume it picks up from the same beat.

   USE (engine or viewer)
     MAEM.start(c,bp0)                       at the start of the fight (also stops anything still playing)
     MAEM.tick(c,dt,{ph,done,live,paused,ctx,dest})   every frame, before reading c.bp / c.bpm / c.rest
        ph 1 or 2, done true once he is beaten, live false while warming up or in slow motion (frame clock, silent),
        ctx an AudioContext (the game's ac()), dest the node to play into (the game's master gain). No ctx: silent.
     MAEM.load(ctx)                          fetch and decode SRC1 and SRC2 once (missing files are fine: that phase is silent)
     MAEM.use(n,ctx,arrayBuffer)             set track n (1 or 2) from a file the player picked (viewer)
     MAEM.rest(c,bp)                         1 if bp is in a rest bar
     MAEM.stopAll()                          silence everything now */
(function(root){
const M={BPM1:102,BPM2:136,SRC1:'music/maestro-p1.mp3',SRC2:'music/maestro-p2.mp3',LEAD1:0,LEAD2:0,NUDGE:0,COUNT:4,VOL:.9,AHEAD:1.5,
 buf:{1:null,2:null},live:[]};
const bpmOf=n=>n===2?M.BPM2:M.BPM1,leadOf=n=>n===2?M.LEAD2:M.LEAD1;
/* whole bars of song in a decoded track (from its lead-in to the end) */
M.loopBeats=n=>{const b=M.buf[n];if(!b)return 0;const beats=(b.duration-leadOf(n))*bpmOf(n)/60;return Math.max(4,Math.floor(beats/4+.02)*4);};
M.rest=(c,bp)=>c.p2!=null&&bp>=c.p2&&((Math.floor((bp-c.p2)/4)%4+4)%4)===3?1:0;
M.bpmAt=(c,bp)=>c.p2!=null&&bp>=c.p2?M.BPM2:M.BPM1;
/* the stretch of song that plays at or after game beat bp: {n track, b0, b1 game beats, s0 song beat at b0, key} */
M.segAt=(c,bp)=>{const p2=c.p2;
 if(p2==null)return{n:1,b0:M.COUNT,b1:Infinity,s0:0,key:'1'};
 const k=Math.max(0,Math.floor((bp-p2)/16)),b0=p2+16*k,b1=b0+12;
 if(bp>=b1)return{n:2,b0:b0+16,b1:b0+28,s0:12*(k+1),key:'2:'+(k+1)};
 return{n:2,b0,b1,s0:12*k,key:'2:'+k};};
/* audio-clock time at which game beat b plays, from anchor an (splits at the phase 2 tempo change) */
M.timeOf=(c,an,b)=>c.p2!=null&&an.b<c.p2&&b>c.p2?an.t+(c.p2-an.b)*60/an.bpm+(b-c.p2)*60/M.BPM2:an.t+(b-an.b)*60/an.bpm;
M.use=(n,ctx,ab)=>ctx.decodeAudioData(ab.slice(0)).then(b=>{M.buf[n]=b;return b;});
M.load=ctx=>Promise.all([1,2].map(n=>typeof fetch!=='function'||M.buf[n]?null:fetch(n===2?M.SRC2:M.SRC1).then(r=>r.ok?r.arrayBuffer():null).then(ab=>ab?M.use(n,ctx,ab):null).catch(()=>null)));
const lat=ctx=>(ctx.outputLatency||ctx.baseLatency||0)+M.NUDGE;
function kill(e,at,fade){try{const t=Math.max(at,e.ctx.currentTime);e.g.gain.cancelScheduledValues(t);e.g.gain.setValueAtTime(e.g.gain.value,t);e.g.gain.linearRampToValueAtTime(0,t+(fade||.04));e.src.stop(t+(fade||.04)+.01);}catch(_){}}
M.stopAll=()=>{for(const e of M.live)kill(e,0);M.live=[];};
function stopTrack(c,n){M.live=M.live.filter(e=>{if(e.c===c&&(n==null||e.n===n)){kill(e,0);return false;}return true;});}
function wind(c){const now=c.an&&c.an.ctx?c.an.ctx.currentTime:0;M.live=M.live.filter(e=>{if(e.c!==c)return true;
 try{e.src.playbackRate.cancelScheduledValues(now);e.src.playbackRate.setValueAtTime(1,now);e.src.playbackRate.linearRampToValueAtTime(.05,now+1.8);
  e.g.gain.setValueAtTime(e.g.gain.value,now);e.g.gain.linearRampToValueAtTime(0,now+1.8);e.src.stop(now+1.9);}catch(_){}return false;});}
/* play the part of segment sg that is still to come, on the audio clock */
function play(c,sg){const an=c.an,ctx=an.ctx,b=M.buf[sg.n];c.keys[sg.key]=1;if(!b)return;
 const bpm=bpmOf(sg.n),spb=60/bpm,L=M.loopBeats(sg.n),lead=leadOf(sg.n);
 let when=M.timeOf(c,an,sg.b0),from=0;const now=ctx.currentTime+.02;if(when<now){from=(now-when)/spb;when=now;}
 const len=sg.b1-sg.b0-from;if(len<=.05)return;
 const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=b;src.loop=true;src.loopStart=lead;src.loopEnd=Math.min(b.duration,lead+L*spb);
 g.gain.value=M.VOL;src.connect(g).connect(an.dest||ctx.destination);
 const off=lead+(((sg.s0+from)%L)+L)%L*spb;
 if(isFinite(len))src.start(when,off,len*spb);else src.start(when,off);
 const e={c,n:sg.n,src,g,ctx};M.live.push(e);src.onended=()=>{M.live=M.live.filter(q=>q!==e);};}
M.start=(c,bp0)=>{M.stopAll();c.bp=bp0;c.bpm=M.BPM1;c.rest=0;c.p2=null;c.an=null;c.keys={};c.mend=0;};
/* advance the frame clock by dt, splitting at the phase 2 tempo change */
function stepDt(c,dt){let left=dt;while(left>1e-9){const bpm=M.bpmAt(c,c.bp),edge=c.p2!=null&&c.bp<c.p2?c.p2:Infinity,need=(edge-c.bp)*60/bpm;
 if(need>left){c.bp+=left*bpm/60;left=0;}else{c.bp=edge;left-=need;}}}
M.tick=(c,dt,o={})=>{
 const ph=o.ph||1;
 /* phase changes */
 if(ph>1&&c.p2==null){c.p2=Math.ceil((c.bp+1)/4)*4;stopTrack(c,1);c.keys={};if(c.an)c.an=anchor(c,c.an.ctx,c.an.dest);}
 else if(ph<=1&&c.p2!=null&&!o.done){c.p2=null;stopTrack(c);c.keys={};if(c.an)c.an=anchor(c,c.an.ctx,c.an.dest);}
 if(o.paused){if(c.an){stopTrack(c);c.an=null;c.keys={};}return c;}
 const audio=o.live!==false&&o.ctx&&!c.mend&&(M.buf[1]||M.buf[2]);
 if(!audio&&c.an){stopTrack(c);c.an=null;c.keys={};}
 if(audio&&!c.an)c.an=anchor(c,o.ctx,o.dest);
 if(c.an){/* bp from the audio clock: what is heard now */
  let an=c.an;const h=an.ctx.currentTime-lat(an.ctx);let bp=an.b+(h-an.t)*an.bpm/60;
  if(c.p2!=null&&an.b<c.p2&&bp>=c.p2){const t2=an.t+(c.p2-an.b)*60/an.bpm;c.an=an={ctx:an.ctx,dest:an.dest,b:c.p2,t:t2,bpm:M.BPM2};bp=an.b+(h-an.t)*an.bpm/60;}
  c.bp=Math.max(c.bp,bp);
  /* schedule what starts within the next AHEAD seconds */
  let b=c.bp;for(let i=0;i<4;i++){const sg=M.segAt(c,b);if(!isFinite(sg.b0))break;const at=M.timeOf(c,an,sg.b0);
   if(at>an.ctx.currentTime+M.AHEAD)break;if(!c.keys[sg.key]&&sg.b1>c.bp)play(c,sg);b=Math.max(sg.b1,b)+.001;if(!isFinite(sg.b1))break;}
 }else stepDt(c,dt);
 c.bpm=M.bpmAt(c,c.bp);c.rest=M.rest(c,c.bp);
 if(o.done&&!c.mend){c.mend=1;wind(c);c.an=null;}
 return c;};
/* tie bp as it is now to the audio clock (the tempo in force at bp) */
function anchor(c,ctx,dest){return{ctx,dest,b:c.bp,t:ctx.currentTime-lat(ctx),bpm:M.bpmAt(c,c.bp)};}
root.MAEM=M;
})(typeof window!=='undefined'?window:globalThis);

/* ---- the scene ----
   Who he is: a haunted gramophone who conducts the jar. Vain, exacting, theatrical. He sings along to his own record, beats time with his baton, beams and points when you tap on his beat,
   winces and shushes when you tap off it. In phase 2 the needle skips, his enamel goes ember red and he lurches up to a faster tempo, and every 4th bar he holds up both hands for a rest.
   The ballroom has a life of its own: two ghost couples waltz on the moonlit floor in time with him, candles gutter in the sconces, moonlight falls through tall arched windows with torn red drapes.
   When he is beaten the dancers stop, bow and fade.
   Live state (engine fxLv), B_beat:{p,ph,done,on,bp,bpm,rest,nr,wait,wm,can,win,hx,hy,hr}
     bp  the beat clock in beats (beat n falls at bp = n, bar beat = n % 4; 0 to 3 are his count-in)   bpm  the tempo now   rest  1 in a rest bar   nr  1 when the next beat is in a rest
     qn  1 on The Orchard Queen's jar   wait  1 while your fruit waits for the beat, wm what its merges will count   can  1 when a tap would drop   win  how far from the beat still counts, in seconds   hx,hy,hr  the held fruit
   Events: mon {x,y,r} a tap on the beat; moff a tap off it; mrest a tap in a rest; mbig {x,y} a merge of size 6 or more from a drop on the beat.
   Art: every pose is a whole drawn cell map from MAE, cached and drawn with one blit at a grid-snapped spot. His place, the hands' conducting pattern and the bell's rise and sag are floats eased every frame and snapped only when drawn; poses change on the beat. */
(function(){
if(typeof FXS==='undefined'||typeof MAE==='undefined'||typeof NBK==='undefined')return;
/* night in an abandoned ballroom: plum dark above, moonlit dust in the air */
ARENA.B_beat={sky:['#140c26','#3a2048'],gr:'#1c1018',wx:'dust',wn:.35,wc:['#e8e0ff','#b0a0d8'],dk:.06,jar:['#5a3070',.05],vg:.6};
if(typeof FXBD!=='undefined')FXBD.beat=3.4;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},
 bk=u=>{u=cl(u,0,1);const c1=1.7,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2);},hs=NBK.hs,K=NBK,C=MAE.C;
/* the conducting pattern for 4/4, the right hand's place on each beat (cells from its home) */
const PAT=[[0,6],[-8,2],[7,1.5],[1,-6]];
const SAY={on:['BRAVO!','BELLISSIMO!','YES!','ON BEAT!'],off:['TSK!','LATE!','NO NO NO','SLOPPY!'],rest:['SHH!','SILENCE!','NOT YET!'],big:['MAGNIFICO!','FORTISSIMO!']};
FXS.B_beat={
 lay(g){const Q=fxBP(g),x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q);const pc=Math.ceil(fxPad(g,Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),g.H/(((typeof BSKYB!=='undefined'&&BSKYB.beat)||.97)*g.W+g.H-(g.l0!=null?g.l0:g.top))))/Q);return{Q,x0,rim,pc,k:g.W+'x'+g.H+':'+Q+':'+pc};}, /* pc: landscape, the ballroom goes on by whole bays of window and pilaster */
 /* ---- the ballroom, built once per size on the boss grid: origin on the rim under his middle, wide enough for the zoomed out strips beside the jar and tall enough for the sky behind the HUD ---- */
 hall(g){const F=FXS.B_beat,Y=F.lay(g);if(F.H0&&F.H0.k===Y.k)return F.H0;const Q=Y.Q,hw=Math.ceil(g.W*.74/Q)+2+Y.pc,BN=Y.pc?Math.ceil(Y.pc/38):0,BAY=[[-1,0],[1,0]],up=Math.ceil((Y.rim-(g.H-g.H/.7)+90*g.K)/Q)+2,dn=Math.ceil((g.H-Y.rim)/Q)+2,G=K.grid(hw*2,up+dn,hw,up),
   WX=53,WW=9,WT=-75,WS=WT+WW,WB=-28,WA=['#120a1c','#1a0f28','#241536','#2e1c44','#3a2450'],FL=['#160d1c','#20131f','#2c1a26','#3a2230','#4a2e3c'];
  /* the wall: damask in two plums, darker toward the ceiling, a gold picture rail over the windows */
  K.part(G,G=>{K.rect(G,-hw,-up,hw*2,up-26,(i,j)=>{const x=i-hw,y=j-up,u=cl((y+90)/64,0,1),X=((x%12)+12)%12,Z=((y%14)+14)%14,q=Math.abs(X-(Z<7?3:9)),r=Math.abs(Z%7-3),dm=(r<3&&q===Math.floor((3-r)*.9))||(q===0&&r===0);
     return K.shade(WA,.14+u*.42+(dm?.17:0),i,j,.4);});
   for(const y of[-82,-81,-79])K.rect(G,-hw,y,hw*2,1,y===-82?'#8a6a2a':y===-81?'#5a4018':'#3a2810');},{ol:null});
  /* pilasters either side of the middle: fluted, with a gold capital */
  for(let b=1;b<=BN;b++)BAY.push([-1,b],[1,b]);
  for(const x of BAY.map(([d,b])=>d<0?-37-38*b:34+38*b))K.part(G,G=>{K.rect(G,x,-78,4,52,(i,j)=>K.shade(['#1a0f28','#2a1a40','#3c2858','#523a72'],[.72,.35,.6,.2][i]-(j<8?.15:0),i,j,.2));K.rect(G,x-1,-78,6,3,(i,j)=>K.shade(['#5a4018','#8a6a2a','#c89a3e'],[.9,.5,.25][j]-i*.05,i,j,0));});
  /* the wainscot: dark panels under a gold rail */
  K.part(G,G=>{K.rect(G,-hw,-26,hw*2,12,(i,j)=>{const m=((i-hw)%14+14)%14;if(j===0)return'#8a6a2a';if(j===1)return'#5a4018';if(j===11)return'#120808';const fr=j===3||j===9?(m>1&&m<12):(m===2||m===11)&&j>3&&j<9;return K.shade(['#1a0c0c','#2a1410','#3a1c14','#4a2818'],(m===0?.1:.34)+(fr?(j===3||m===2?.4:-.2):0),i,j,0);});},{ol:null});
  /* the floor: boards running to the back wall, wider as they come forward, down past the jar on both sides */
  K.part(G,G=>{K.rect(G,-hw,-14,hw*2,dn+13,(i,j)=>{const x=i-hw+.5,d=j+26,w=x/d*8,b=Math.floor(w),fr=w-b,sm2=Math.abs(fr*d/8)<.75;if(j===0)return'#0e0710';const nl=j>3&&K.hs(b,Math.floor(Math.log(d)*5))<.12&&Math.floor(Math.log(d)*5)!==Math.floor(Math.log(d-1)*5);
     return K.shade(FL,sm2||nl?.1:.36+K.hs(b,3)*.22+(j<6?.12:0)-Math.min(.2,j/dn*.3),i,j,.08);});},{ol:null});
  /* two tall arched windows: a moonlit sky, the moon in the left one, clouds in the right, a few broken panes */
  for(const[sd,bn]of BAY){const mx=sd*(WX+38*bn),a=mx-WW,b=mx+WW,left=sd<0;
   K.part(G,G=>{for(let j=WT;j<WB;j++)for(let i=a;i<b;i++){const x=i+.5-mx,y=j+.5-WS;if(j<WS&&x*x+y*y>WW*WW)continue;
     const fr=i===a||i===b-1||(j<WS&&x*x+y*y>(WW-1)*(WW-1))||j===WB-1,mu=Math.abs(x)<1||(j-WS)%10===0&&j>=WS;
     if(fr){K.put(G,i,j,K.shade(['#3a2410','#5a3a18','#7a5424','#9a6e34'],i===a||j<WS&&x<0?.8:.4,i,j,0));continue;}if(mu){K.put(G,i,j,Math.abs(x)<1&&x<0?'#5a3a18':'#3a2410');continue;}
     const u=(j-WT)/(WB-WT);let col=K.shade(['#1a2450','#243266','#30427c','#3e5490','#5068a4'],.15+u*.7,i,j,.6);
     const pn=(x<0?0:1)+Math.floor((j-WS)/10)*2;if(K.hs(pn,left?3:8)<.22&&j>WS){const sx=((i-a)%9)-4,sy=((j-WS)%10)-5;if(Math.abs(sx)+Math.abs(sy)<3.4+K.hs(i,j)*1.6)col='#0c0816';else if(Math.abs(sx)+Math.abs(sy)<5.2)col='#8aa0d0';}
     else if(K.hs(i*7,j*3)<.02)col='#e8f0ff';K.put(G,i,j,col);}});
   if(left&&bn){if(bn%2)K.part(G,G=>{for(const[cx,cy,w]of[[-4.5,5,3],[4.5,16,2.6]])K.ell(G,mx+cx,WS+cy,w,1.2,(i,j,u,v)=>K.shade(['#2a3460','#3a4676','#4c5a8c'],.75-v*.4,i,j,.3));},{ol:null});}else if(left)K.part(G,G=>{['..aaa..','.aaaab.','aacaabb','aaaabbb','aabacbd','.bbbbd.','..bdd..'].forEach((r,j)=>{for(let q=0;q<7;q++)if(r[q]!=='.')K.put(G,mx-8+q,WS+1+j,{a:'#ffffff',b:'#dfe4f6',c:'#b4bcdc',d:'#a8b0d4'}[r[q]]);});},{ol:null});
   else K.part(G,G=>{for(const[cx,cy,w]of[[4.5,3,3],[-4.5,7,2.6],[4.5,17,2.4]])K.ell(G,mx+cx,WS+cy,w,1.2,(i,j,u,v)=>K.shade(['#2a3460','#3a4676','#4c5a8c'],.75-v*.4,i,j,.3));},{ol:null});
   /* the sill */K.part(G,G=>K.rect(G,a-1,WB,b-a+2,2,(i,j)=>j?'#5a3a18':'#9a6e34'));
   /* a cobweb in the arch's inner corner */K.part(G,G=>{const x=left?b-2:a+1,q=left?-1:1;for(const[dx,dy]of[[0,0],[1,0],[2,0],[3,0],[0,1],[0,2],[0,3],[0,4],[1,1],[2,2],[1,3],[2,0],[3,1]])K.put(G,x+dx*q,WS+1+dy,'#7a7aa0');},{ol:null});
   /* the drapes: deep folds hung from a gold pole, gathered at a tie-back, spreading to a torn hem; the inner one ripped short */
   for(const e of[-1,1]){const out=e===sd,x0=e<0?a:b,hem=out?-16:-24;K.part(G,G=>{for(let j=WT-3;j<hem+3;j++){const k=j<-44?1-sm((j-WT)/26)*.45:.55+sm((j+44)/14)*.5,w=Math.round(6.5*k)+(j<WT+4?1:0);for(let q=0;q<w;q++){const i=e<0?x0-1-q+1:x0+q-1,rag=j-hem;if(rag>=0&&K.hs(q+e*9+(out?20:0),sd*5)<.3+rag*.28)continue;
       const fd=Math.floor(q/k*.95)%3;K.put(G,i,j,K.shade(['#2c0810','#4a0e1a','#6e1626','#962436','#b83a48'],[.66,.42,.16][fd]+(j<WT+2?.18:0)-(j>-44&&j<-41?.12:0),i,j,.15));}}});
    K.part(G,G=>{const w=4;K.rect(G,e<0?x0-w+1:x0-1,-45,w,2,(i,j)=>j?'#a8782a':'#f0c050');});}
   K.part(G,G=>{K.rect(G,a-8,WT-5,b-a+16,2,(i,j)=>j?'#7a5424':'#dcae3e');for(const e of[a-9,b+7])K.disc(G,e+1,WT-4,1.6,(i,j,u,v)=>K.shade(['#7a5424','#dcae3e','#f6dc78'],.8-v*.4-u*.2,i,j,0));});}
  /* the sconces: a brass back plate, a curled arm and two candles each, on the pilasters */
  F.sc=BAY.map(([d,b])=>d<0?-35-38*b:36+38*b).map(x=>{K.part(G,G=>{['..a..','.aba.','.aba.','.bcb.','abcba','.bcb.','.bcb.','..c..','..d..'].forEach((r,j)=>{for(let q=0;q<5;q++)if(r[q]!=='.')K.put(G,x-2+q,-60+j,{a:'#f6dc78',b:'#c89a3e',c:'#8a5e20',d:'#5a3a14'}[r[q]]);});K.rect(G,x-4,-52,9,1,'#b07a22');for(const q of[-4,4]){K.rect(G,x+q-1,-53,3,1,'#dcae3e');K.rect(G,x+q,-56,1,3,'#f6e6c0');}});return x;});
  /* moonlight: each window lies on the floor as a slanted patch of panes, dithered, and a faint shaft crosses the wainscot to it */
  for(const[sd,bn]of BAY)for(let j=-24;j<-1;j++){const fl=j>-13,o=(j+28)*.95;for(let q=-WW+1;q<WW-1;q++){const x=Math.round(sd*(WX+38*bn-o)+q+.5);if(fl&&(Math.abs(q+.5)<1||j===-7))continue;const v=K.get(G,x,j);if(v&&K.by(x,j)<(fl?.5:.2))K.put(G,x,j,fl?'#4c4470':'#3e2c50');}}
  const b=K.bake(G);b.k=Y.k;return F.H0=b;},
 say(s,txt,o={}){if(o.x==null)s.tx=s.tx.filter(q=>q.at);/* one word at a time beside him */s.tx.push({s:txt,t:0,big:o.big||1,col:o.col||'#fff6e0',x:o.x,y:o.y,T:o.T||1.1,at:o.x!=null});},
 bits(s,x,y,n,o){for(let i=0;i<n;i++){const a=(o.a0==null?0:o.a0)+Math.random()*(o.a1==null?6.28:o.a1),v=(o.v||60)*(.4+Math.random()*.8);s.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),t:0,T:(o.T||.7)*(.6+Math.random()*.6),c:o.c[i%o.c.length],w:o.w||1,h:o.h||1,gv:o.gv||0,fy:o.fy});}},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_beat,Y=F.lay(g),Q=Y.Q,K2=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null;
  if(s.age<=dt*1.01||s.tx==null){Object.assign(s,{tx:[],pt:[],nt:[],rise:34,bob:0,lastN:null,lit:-1,fl:0,ex:null,exT:0,bl:0,bk:3,rh:[0,0],lh:[0,0],lhT:null,rec:0,cr:0,sag:0,hot:0,scr:0,hand:'open',fb:null,gh:[{x:-49,a:0,v:1},{x:49,a:4,v:-1}],hot:0,inRest:0,run:0,hit:null,dd:0,d2:0,dx:0,cnt:0,tw:0,turn:0,blkS:0,bat:null});}
  const t=s.age;
  /* ---- the beat ---- */
  const spb=60/(l.bpm||102),bp=l.bp!=null?l.bp:(t-1.8)/spb,intro=s.intro=!dead&&bp<4,n=Math.floor(bp),f=bp-n,bar=((n%4)+4)%4,rest=!!l.rest&&!dead,fast=l.bpm>103;
  if(s.lastN!==n){s.lastN=n;if(!dead&&(!intro||t>=1.8)){s.lit=rest?-1:bar;s.fl=1;s.bob=1;
    if(intro&&t>=1.8){F.say(s,['1','2','3','4!'][bar],{big:bar===3?1.6:1.3,col:'#ffd43b'});if(bar===3)s.ex={mouth:'wide',eyes:'happy'},s.exT=.5;}
    else if(!rest&&!intro){/* a note out of the horn on every beat */if(l.nr){F.say(s,'AND...',{col:'#ff9ad0',T:.6});s.ex={mouth:'o',eyes:'shock'};s.exT=.4;}{const sd=n%2?1:-1;s.nt.push({x:Y.x0+(s.dx||0)*Q+sd*(17+Math.random()*5)*Q,y:Y.rim-(62+Math.random()*4)*Q,t:0,vx:sd*(14+Math.random()*16),s:1,pair:bar===0||Math.random()<.3,c:['#ffd43b','#fff0a0','#ffb84a'][n%3],T:1.7});}}}}
  s.fl=Math.max(0,s.fl-dt*3);s.bob=Math.max(0,s.bob-dt*5);
  /* he dances while he conducts: the whole gramophone shuffles along the rim on its little feet, a step on every beat (a slow side to side
     waltz in phase 1, a wild stomp twice as wide in phase 2), and stands still in a rest bar and when he is beaten */
  {const P=[0,1,2,1,0,-1,-2,-1],w=p2?4:2.5;s.dxT=dead||rest||intro?0:P[((n%8)+8)%8]*w;s.dx=(s.dx||0)+(s.dxT-(s.dx||0))*Math.min(1,dt*(p2?18:12));}
  /* the rise at the start, the sag at the end */
  s.rise=intro?(t<.5?62:t<1.5?62*(1-bk((t-.5)/1)):0):0;
  if(dead){const d=s.dnt;s.sag=d<.5?0:sm((d-.5)/1.6)*7;}
  /* the record turns at 8 frames a turn; it slows to a stop when he is beaten */
  const spd=dead?Math.max(0,1-s.dnt/1.8):intro&&t<.5?0:(l.bpm||102)/102;s.rec=(s.rec+dt*8*spd*(p2?1.2:1))%8;s.cr=(s.cr+dt*3*spd*(dead?-1:1)+8)%8;
  /* blink */s.bk-=dt;if(s.bk<=0){s.bl=.13;s.bk=2.6+Math.random()*3;}s.bl=Math.max(0,s.bl-dt);
  /* he turns toward the held fruit */const tt=l.hx!=null&&!dead?cl((l.hx-Y.x0)/(g.W*.42),-1,1):0;s.turn=ez(s.turn,tt,4,dt);if(s.hit&&(s.hit.t+=dt)>.4)s.hit=null;
  /* phase 2 arrives: the needle skips, the beat carries on to the next bar line, and there the tempo jumps and he flares red */
  if(p2&&!dead){if(s.p2t<dt*1.5&&!intro){s.scr=.45;F.say(s,'SKRRRT!',{big:1.4,col:'#ff6a6a'});if(!RMO)A.shakeJar(5*K2,.5);s.ex={mouth:'wide',eyes:'shock'};s.exT=.7;}
   if(fast&&!s.hot&&intro)s.hot=1;if(fast&&!s.hot){s.hot=1;s.ex={mouth:'grimace',eyes:'angry'};s.exT=1;F.say(s,'PRESTO!',{big:1.5,col:'#ff9a3a'});F.bits(s,Y.x0,Y.rim-50*Q,26,{c:[C.hot[3],C.hot[4],'#ffffff'],v:150,T:.7,gv:120});}}
  s.scr=Math.max(0,s.scr-dt);
  /* rest bars (phase 2): both hands up, everything stops */
  if(rest&&!s.inRest){s.inRest=1;F.say(s,'REST!',{big:1.4,col:'#ff9ad0'});}if(!rest)s.inRest=0;
  /* expressions on a timer */s.exT=Math.max(0,s.exT-dt);if(s.exT<=0)s.ex=null;if(s.lhT!=null){s.lhT-=dt;if(s.lhT<=0)s.lhT=null;}
  /* ---- the hands ---- */
  const hb=Math.floor(t*4)%2; /* a stepped float for the left hand */
  if(!intro&&!dead&&!rest){const a=PAT[bar],b=PAT[(bar+1)%4],u=sm(f),arc=-2.4*Math.sin(Math.PI*f);s.rh=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+arc+(f<.12?1.2*(1-f/.12):0)];
   const dx=b[0]-a[0],dy=b[1]-a[1];s.bat=[Math.round(cl(dx*.5+(bar===3?-2:2),-1,1)),Math.round(cl(dy*.3-.8+(bar===0?.6:0),-1,1))];if(!s.bat[0]&&!s.bat[1])s.bat=[1,-1];}
  else if(rest){s.rh=[ez(s.rh[0],-4,9,dt),ez(s.rh[1],-12,9,dt)];}
  else if(intro){const tap=t>1.4&&t<1.8;s.rh=[ez(s.rh[0],tap?-9:0,10,dt),ez(s.rh[1],tap?(Math.floor(t*10)%2?14:11):0,12,dt)];}
  if(rest||l.nr&&!dead)s.lh=[ez(s.lh[0],4,9,dt),ez(s.lh[1],-12,9,dt)];else s.lh=[ez(s.lh[0],s.lhT!=null&&s.hand==='up'?6:0,6,dt),ez(s.lh[1],s.lhT!=null&&s.hand==='up'?6:0,6,dt)];
  /* ---- the ghost dancers drift as they turn, one step a beat ---- */
  for(const q of s.gh){q.a=(q.a+dt*(l.bpm||100)/60*(dead?0:1)*2)%8;q.x+=q.v*dt*1.3*(dead?0:1);const ax=Math.abs(q.x);if(ax<43)q.v=q.x<0?-1:1;if(ax>56)q.v=q.x<0?1:-1;}
  /* ---- the defeat ---- */
  if(dead){const d=s.dnt;if(!s.dd){s.dd=1;s.scr=.6;s.ex={mouth:'wide',eyes:'shock'};s.exT=.5;F.say(s,'SKRRRRK!',{big:1.5,col:'#ff6a6a'});if(!RMO)A.shakeJar(6*K2,.6);s.lit=-1;}
   if(d>1.2&&!s.d2){s.d2=1;/* keys knocked out of his mouth */F.bits(s,Y.x0,Y.rim-50*Q+s.sag*Q,16,{c:['#fff6e0','#e6dccb','#1a1420'],v:140,a0:Math.PI*1.1,a1:Math.PI*.8,T:1.4,gv:420,w:Q,h:2*Q,fy:Y.rim});
    /* the baton drops */s.fb={x:Y.x0+((s.dx||0)+31+s.rh[0])*Q,y:Y.rim+(-34+s.rh[1])*Q,vy:-60,vx:-30,t:0};F.say(s,'...',{col:'#c9c3d4'});}
   if(s.fb){s.fb.t+=dt;s.fb.vy+=600*dt;s.fb.x+=s.fb.vx*dt;s.fb.y+=s.fb.vy*dt;if(s.fb.y>Y.rim-2){s.fb.y=Y.rim-2;s.fb.vy*=-.35;s.fb.vx*=.5;}}}
  /* ---- notes, particles, text ---- */
  for(const q of s.nt){q.t+=dt;q.y-=dt*(22+10*q.s);q.x+=q.vx*dt+Math.sin(q.t*3+q.s)*.3;}s.nt=s.nt.filter(q=>q.t<q.T);
  for(const q of s.pt){q.t+=dt;q.vy+=q.gv*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.fy!=null&&q.y>q.fy){q.y=q.fy;q.vy*=-.3;q.vx*=.6;}}s.pt=s.pt.filter(q=>q.t<q.T);
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<q.T);},
 ev(s,n,o,A,g){const F=FXS.B_beat,Y=F.lay(g),Q=Y.Q;if(s.dnt!=null||!s.tx)return;const pick=a=>a[Math.floor(Math.random()*a.length)];
  /* he judges the tap: a burst off the held fruit every time, words on the first of a run of good taps and every 4th after it, always on a bad one */
  const up=o.y-(o.r||20)-12;if(n==='mon'){s.ex={mouth:'grin',eyes:'happy'};s.exT=.45;s.hand='up';s.lhT=.45;s.hit={x:o.x,y:o.y,r:o.r||20,t:0,c:0};if(s.run++%4===0)F.say(s,pick(SAY.on),{col:'#ffd43b'});F.bits(s,o.x,o.y,10,{c:['#ffd43b','#fff0a0','#ffffff'],v:150,T:.45});}
  if(n==='moff'){s.run=0;s.ex={mouth:'grimace',eyes:'wince'};s.exT=.8;s.hand='hush';s.lhT=.8;s.hit={x:o.x,y:o.y,r:o.r||20,t:0,c:1};F.say(s,pick(SAY.off),{col:'#c9c3d4',x:o.x,y:up});}
  if(n==='mrest'){s.run=0;s.ex={mouth:'o',eyes:'angry'};s.exT=.8;s.hand='hush';s.lhT=.8;s.hit={x:o.x,y:o.y,r:o.r||20,t:0,c:2};F.say(s,pick(SAY.rest),{col:'#ff9ad0',x:o.x,y:up});}
  if(n==='mbig'){s.ex={mouth:'wide',eyes:'shock'};s.exT=.7;F.say(s,pick(SAY.big),{big:1.3,col:'#ffd43b'});for(let k=0;k<3;k++)s.nt.push({x:Y.x0+(k-1)*20*Q,y:Y.rim-(66-Math.abs(k-1)*6)*Q,t:0,vx:(k-1)*30,s:1,pair:k===1,c:'#ffd43b',T:1.4});}},
 /* ---- behind the jar: the ballroom and its dancers ---- */
 bg(c,g,s,t){if(!s.tx)return;const F=FXS.B_beat,Y=F.lay(g),Q=Y.Q,H=F.hall(g),dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null&&s.hot;c.save();c.globalAlpha=Math.ceil(s.p*4)/4;c.imageSmoothingEnabled=false;
  const qn=s.l.qn;if(!qn)NBK.draw(c,H,Y.x0,Y.rim,Q); /* on The Orchard Queen's jar the room is hers: only the dancers come with him */
  /* candle flames: 3 drawn shapes at 6 fps, never the same twice in a row on both */
  if(!qn)for(const x of F.sc||[])for(const sx of[-4,4]){const fr=(fst(t,6)+(sx>0?1:0)+(x>0?1:0))%3,fx=Y.x0+(x+sx)*Q,fy=Y.rim-56*Q;const sh=[[[0,-1],[0,-2]],[[0,-1],[-1,-2],[0,-3]],[[0,-1],[1,-2]]][fr];
   c.fillStyle=p2?'#ff6a3a':'#ffd43b';for(const[a,b]of sh){c.fillRect(fx+a*Q,fy+b*Q,Q,Q);}c.fillStyle='#fff6c8';c.fillRect(fx,fy-Q,Q,Q);}
  /* the waltzing ghosts, on the floor line just above the rim */
  const ga=dead?Math.max(0,1-Math.max(0,dn-1.6)/1.2):Math.min(1,s.age/2.5);if(ga>0)for(const q of s.gh){const bw=dead?sm((dn-.4)/.8):0,b=MAE.ghost({fr:Math.floor(q.a)%8,p2:p2?1:0,bow:bw>.5?1:0});
   const x=Y.x0+Math.round(q.x)*Q;c.globalAlpha=s.p*.8*Math.ceil(ga*4)/4;NBK.draw(c,b,x,Y.rim-(q.x<0?5:3)*Q,Q);}
  if(s.rise>2)F.face(c,g,s,1);
  c.restore();},
 /* the horn alone, behind the jar and the cabinet while it rises out of the gramophone */
 face(c,g,s){const Y=FXS.B_beat.lay(g),Q=Y.Q;c.globalAlpha=s.p;NBK.draw(c,MAE.neck(Math.round(s.rise)),Y.x0,Y.rim,Q);NBK.draw(c,MAE.bell({mouth:'shut',eyes:'closed',look:[0,0],turn:0,hot:0,dent:0}),Y.x0,Y.rim+(MAE.BY+s.rise)*Q,Q);},
 /* ---- in front: the Maestro ---- */
 front(c,g,s,t){if(!s.tx)return;const F=FXS.B_beat,Y=F.lay(g),Q=Y.Q,l=s.l,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,intro=s.intro,rest=!!l.rest&&!dead;
  const fade=dead?Math.min(1,Math.max(0,(dn-2.4)/.9)):0,fq4=Math.round(fade*4)/4,a0=s.p;c.save();c.globalAlpha=a0;c.imageSmoothingEnabled=false;
  const x0=Y.x0+fq((s.dx||0)*Q,Q),by=Y.rim+(MAE.BY+s.rise+(s.bob>.5?1:0)+s.sag)*Q;
  /* the face */let mouth=['open','hum','o','hum'][((s.lastN%4)+4)%4]||'hum',eyes='open';if(intro){mouth=s.age<1.4?'shut':'hum';eyes=s.age<1.5?'closed':'open';}
  if(rest){mouth='shut';eyes='half';}if(s.ex){mouth=s.ex.mouth;eyes=s.ex.eyes;}if(s.bl>0&&eyes==='open')eyes='closed';
  if(dead){if(dn<.5){mouth='wide';eyes='shock';}else{mouth='slack';eyes=dn>1.6?'x':'half';}}
  const ly=l.hy!=null?cl((l.hy-by)/200,-1,1):0,look=[Math.round(cl(s.turn*1.4,-1,1)),Math.round(ly)],turn=Math.round(s.turn*4)/4;
  const bell=MAE.bell({mouth,eyes,look,turn:dead?0:turn,hot:s.hot?1:0,dent:dead&&dn>1.2?1:0,fade:fq4||undefined});
  const nk=MAE.neck(Math.round(s.rise+(s.bob>.5?1:0)+s.sag));
  if(s.rise<=2){NBK.draw(c,nk,x0,Y.rim,Q);NBK.draw(c,bell,x0,by,Q);}
  /* the cabinet */const arm=intro&&s.age<.45?'lift':s.scr>0?'scratch':'play',lamp=intro&&s.age<1.8?-1:s.lit;
  NBK.draw(c,MAE.cab({lamp,flash:Math.round(s.fl*2)/2,rec:Math.floor(s.rec),crank:Math.floor(s.cr),arm,hot:s.hot?1:0,fade:fq4||undefined}),x0,Y.rim,Q);
  /* the gloves: they arrive with a little pop of sparkle after the bell rises, and go limp at the end */
  const ha=intro?(s.age<1.3?0:Math.min(1,(s.age-1.3)/.3)):1;if(ha>0){const hf=fq4||undefined,bob=Math.floor(s.age*2)%2;
   let rp=dead?(dn<1.2?'baton':'limp'):rest?'open':intro&&s.age<1.8?'tap':'baton',lp=dead?(dn<.6?'open':'limp'):s.lhT!=null?s.hand:'open';
   if(rp==='open'&&!dead&&!rest)rp='baton';
   const drop=dead?sm((dn-1.2)/1.4)*14:0,rx=x0+(31+s.rh[0])*Q,ry=Y.rim+(-34+s.rh[1]+drop)*Q,lx=x0+(-31+s.lh[0])*Q,lyy=Y.rim+(-31+s.lh[1]+(rest||dead?0:bob)+drop*1.1)*Q;
   NBK.draw(c,MAE.hand({side:-1,pose:lp,fade:hf}),lx,lyy,Q);
   NBK.draw(c,MAE.hand({side:1,pose:rp,bat:rp==='baton'||rp==='tap'?(rp==='tap'?[-1,1]:s.bat||[1,-1]):undefined,fade:hf}),rx,ry,Q);
   if(intro&&s.age>1.3&&s.age<1.75)for(const[hx,hy]of[[lx,lyy],[rx,ry]])for(let k=0;k<8;k++){const a=k*.785+(k%2?.4:0),r=(10+(s.age-1.3)*70)*(k%2?.7:1);c.fillStyle='#fff6c8';c.fillRect(fq(hx+Math.cos(a)*r,Q),fq(hy+Math.sin(a)*r,Q),Q,Q);}}
  /* the baton that falls when he is beaten */if(s.fb){c.fillStyle='#fff6e0';for(let k=0;k<7;k++)c.fillRect(fq(s.fb.x+k*Q*.9,Q),fq(s.fb.y-k*Q*.15,Q),Q,Q);c.fillStyle='#a4542c';c.fillRect(fq(s.fb.x-Q,Q),fq(s.fb.y,Q),2*Q,Q);}
  /* notes */for(const q of s.nt){const u=q.t/q.T,b=MAE.note({s:q.s>1.2?1.4:1,pair:q.pair,c:q.c,fade:u>.6?Math.ceil((u-.6)/.4*4)/4:undefined});NBK.draw(c,b,q.x,q.y,Q);}
  for(const q of s.pt){const u=q.t/q.T;if(u>.7&&NBK.by(Math.round(q.x/Q),Math.round(q.y/Q))<(u-.7)/.3)continue;c.fillStyle=q.c;c.fillRect(fq(q.x,Q),fq(q.y,Q),Math.max(Q,fq(q.w,Q)),Math.max(Q,fq(q.h,Q)));}
  c.restore();},
 /* over everything: the beat on your fruit, and his words. A ring of cells closes on the held fruit and touches it on the beat; it turns gold while a tap counts. Two pink bars (a rest) stand over it when the next beat is a rest.
    While your fruit waits for the beat it is held in a tight dotted ring, grey (half) or pink (nothing) */
 dots(c,x,y,r,n,Q,col,a0=0){for(const k of[1,0]){c.fillStyle=k?'#2a1a3a':col;const e=k?Math.max(1,Math.round(Q*.35)):0;for(let i=0;i<n;i++){const a=(i+a0)/n*Math.PI*2;c.fillRect(Math.round(x+Math.cos(a)*r-Q/2)-e,Math.round(y+Math.sin(a)*r-Q/2)-e,Q+e*2,Q+e*2);}}},
 top(c,g,s,t){if(!s.tx)return;const F=FXS.B_beat,Y=F.lay(g),Q=Y.Q,l=s.l,bp=l.bp||0,f=bp-Math.floor(bp),spb=60/(l.bpm||102),nr=!!l.nr;c.save();c.globalAlpha=s.p;
  if(s.dnt==null&&l.hx!=null){const r=l.hr||20;
   if(l.wait)F.dots(c,l.hx,l.hy,r+Q*1.5,14,Q,l.wm?'#c9c3d4':'#ff9ad0',fst(t,8)/2);
   else if(l.can&&bp>-1){const late=f*spb<=l.win&&(bp<4||!l.rest),ok=late||!nr&&(1-f)*spb<=l.win;
    if(ok)F.dots(c,l.hx,l.hy,r+Q*1.5,20,Q,'#ffd43b');else if(!nr)F.dots(c,l.hx,l.hy,r+Q*(1.5+Math.ceil((1-f)*7)),16,Q,'#fff6e0');
    else{const bx=fq(l.hx,Q),by=fq(l.hy-r-Q*8,Q);for(const e of[1,0]){c.fillStyle=e?'#2a1a3a':'#ff9ad0';const d=e?Math.round(Q*.5):0;for(const q of[-3,1])c.fillRect(bx+q*Q-d,by-d,Q*2+d*2,Q*5+d*2);}}}
   if(s.hit&&s.hit.c===0){const u=s.hit.t/.4;if(u<.9)F.dots(c,s.hit.x,s.hit.y,s.hit.r+Q*(2+Math.floor(u*8)),16,Q,u<.4?'#fff6c8':'#ffd43b',.5);}}
  const sd=(l.hx||Y.x0)>Y.x0+2?-1:1;for(const q of s.tx){const u=q.t/q.T,sz=Math.round((18+7*(q.big-1)*2)*(g.K||1)*(u<.1?.6+u/.1*.4:1));if(q.x==null){q.x=Y.x0+sd*42*Q;q.y=Y.rim-60*Q;}const lo=g.sw?g.sw(0,0)[0]:0,hi=g.sw?g.sw(g.W,0)[0]:g.W,hw=q.s.length*sz*.32+6,x=cl(q.x,lo+hw,hi-hw),y=q.y-u*14;
   c.globalAlpha=s.p*Math.min(1,Math.ceil((1-u)*9)/3);for(const[ox,oy]of[[-2,0],[2,0],[0,-2],[0,2],[0,4]])T(c,q.s,x+ox,y+oy,sz,'#1a1420','center',FD);T(c,q.s,x,y,sz,q.col,'center',FD);}c.restore();}
};
})();

/* ---- his sounds: the beat (a metronome's wood block, a bell on beat 1, a soft brush in a rest), your fruit held back, the needle skipping, the record winding down. The songs come later, with the music player: MAEM.load and a ctx for MAEM.tick ---- */
Object.assign(SFX,{betick(b,p2){if(b<0){noise(.09,{vol:.018,type:'highpass',f:5200});return;}const f=(b?940:1410)*(p2?1.12:1);tone(f,.05,{type:'triangle',vol:b?.085:.13,attack:.001,slide:.72});noise(.018,{vol:b?.045:.07,type:'bandpass',f:2600,q:3});if(!b)tone(f*2,.16,{vol:.022});},
 bewait(m){if(m){tone(233,.13,{type:'triangle',vol:.1,slide:.86});tone(220,.16,{type:'triangle',vol:.08,at:.09,slide:.84});}else{noise(.32,{vol:.05,type:'highpass',f:4200});tone(196,.3,{type:'triangle',vol:.1,slide:.7});}},
 bescr(){noise(.13,{vol:.16,type:'bandpass',f:900,f2:4200,q:5});noise(.17,{vol:.14,type:'bandpass',f:3600,f2:700,q:5,at:.14});tone(170,.3,{type:'sawtooth',vol:.04,slide:2.4});},
 beend(){noise(.2,{vol:.14,type:'bandpass',f:3200,f2:600,q:5});[[392,0],[330,.03],[262,.06]].forEach(([f,at])=>bsw([[0,f],[1.7,f*.16]],{type:'triangle',vol:.055,at:.15+at,vib:7,vr:5}));}});
Object.assign(HAP,{bewait:m=>m?14:[20,30,20],bescr:[30,25,45]});
if(typeof FXS!=='undefined'&&FXS.B_queen&&FXS.B_queen.EVS)FXS.B_queen.EVS.push('moff','mrest'); /* The Orchard Queen stirs when he marks a tap down */
if(typeof OVY!=='undefined')OVY.beat=89; /* the map row the game over picture starts at (OVY, rogue-ui.js) */

/* ---- NBM, helpers for a boss drawn on its map from its own sprite parts (from the Duet branch, shared like NBK). comp puts baked parts on one canvas, shrink redraws a boss smaller cell by cell (dark cells win close votes, the outline is redrawn), mem caches ---- */
window.NBM=window.NBM||(()=>{const C={},mem=(k,f)=>C[k]||(C[k]=f());
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c;};
/* parts: [baked, x, y] (x,y where the part's anchor goes, in cells from the boss origin); returns {cv,w,h,ox,oy}: the origin sits at (ox,oy) in the canvas */
function comp(parts){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of parts){if(!p||!p[0])continue;const[b,x,y]=p;x0=Math.min(x0,x+b.ax);y0=Math.min(y0,y+b.ay);x1=Math.max(x1,x+b.ax+b.w);y1=Math.max(y1,y+b.ay+b.h);}
 const c=mk(x1-x0,y1-y0),g=c.getContext('2d');g.imageSmoothingEnabled=false;for(const p of parts){if(!p||!p[0])continue;const[b,x,y,al]=p;if(al!=null)g.globalAlpha=al;g.drawImage(b.cv,x+b.ax-x0,y+b.ay-y0);g.globalAlpha=1;}return{cv:c,w:c.width,h:c.height,ox:-x0,oy:-y0};}
const lum=(r,g,b)=>r*.3+g*.59+b*.11;
function shrink(src,r,o={}){if(r>=.999)return src;const W=src.w,H=src.h,d=src.cv.getContext('2d').getImageData(0,0,W,H).data,w=Math.max(1,Math.round(W*r)),h=Math.max(1,Math.round(H*r)),out=mk(w,h),g=out.getContext('2d'),im=g.createImageData(w,h),D=im.data;
 /* the sprite's outline colour: the commonest colour on its silhouette edge */
 const op=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>127,ec={};let olk=o.ol,best=0;if(!olk){for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!op(x,y))continue;if(op(x+1,y)&&op(x-1,y)&&op(x,y+1)&&op(x,y-1))continue;const k=(y*W+x)*4,key=d[k]<<16|d[k+1]<<8|d[k+2];ec[key]=(ec[key]||0)+1;if(ec[key]>best){best=ec[key];olk=key;}}}
 else olk=parseInt(olk.slice(1),16);
 const s=1/r;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ax=i*s,bx=(i+1)*s,ay=j*s,by=(j+1)*s,V=new Map();let tr=0,tot=0;
  for(let y=Math.floor(ay);y<Math.ceil(by);y++)for(let x=Math.floor(ax);x<Math.ceil(bx);x++){if(x>=W||y>=H)continue;const wx=Math.min(bx,x+1)-Math.max(ax,x),wy=Math.min(by,y+1)-Math.max(ay,y),wt=wx*wy;if(wt<=0)continue;tot+=wt;const k=(y*W+x)*4;
   if(d[k+3]<128){tr+=wt;continue;}const key=d[k]<<16|d[k+1]<<8|d[k+2],dk=lum(d[k],d[k+1],d[k+2])<(o.dark||58)?(o.dw||1.45):1;V.set(key,(V.get(key)||0)+wt*dk);}
  if(tr>tot*.5||!V.size)continue;let bk=0,bv=-1;for(const[k,v]of V)if(v>bv){bv=v;bk=k;}const q=(j*w+i)*4;D[q]=bk>>16&255;D[q+1]=bk>>8&255;D[q+2]=bk&255;D[q+3]=255;}
 /* the silhouette outlined again */
 if(olk!=null&&o.reol!==0){const A=new Uint8Array(w*h);for(let p=0;p<w*h;p++)A[p]=D[p*4+3]?1:0;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=j*w+i;if(!A[p])continue;let e=false;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const I=i+dx,J=j+dy;if(I<0||J<0||I>=w||J>=h||!A[J*w+I]){e=true;break;}}
   if(e){D[p*4]=olk>>16&255;D[p*4+1]=olk>>8&255;D[p*4+2]=olk&255;}}}
 g.putImageData(im,0,0);return{cv:out,w,h,ox:Math.round(src.ox*r),oy:Math.round(src.oy*r)};}
/* a map sprite: c is {cv,w,h,ox,oy}, (x,y) the boss origin on the map */
const spr=(k,c,x,y,o={})=>Object.assign({k,x:Math.round(x-c.ox),y:Math.round(y-c.oy),w:c.w,h:c.h,cv:c.cv},o);
/* a sprite whose part below the map line clip(x) is cut away (rising out of a sea, a pit, a cloud bank): dy cells still hidden */
function clipS(s,clip,key){const c=mem('cl|'+key,()=>mk(s.w,s.h)),x=c.getContext('2d');x.clearRect(0,0,s.w,s.h);x.drawImage(s.cv,0,0);for(let i=0;i<s.w;i++){const L=Math.round(clip(s.x+i))-s.y;if(L<s.h)x.clearRect(i,Math.max(0,L),1,s.h);}return Object.assign({},s,{cv:c});}
return{mem,mk,comp,shrink,spr,clipS,fr:mem};})();

/* ---------- The Maestro's map (art/maps/maestro-map.js, 19 Dec 2026): Midnight in the Bandstand Park.
 A night park where the music never stops. A violet night sky with a crescent moon and a city skyline, the concert hall's copper dome lit up in the middle of it.
 Top terrace: the bandstand (burgundy roof, gold trim, cream iron posts, a lantern glowing inside), an advertising column with concert posters, gas lamps, a bench, trimmed hedges.
 Middle terrace: a round parquet dance floor under a string of coloured bulbs, where two ghost couples waltz; a grand piano with its lid up plays itself to an empty stool.
 The floor: the orchestra left its chairs, stands, a cello and a scatter of sheet music; on the right, the conductor's podium with five footlights.
 The Maestro (maestro.js parts) stands on the podium at the boss stop, at 2/3 of his jar size: notes spiral in, the footlights come on one by one, he dithers in, then his gloves pop in and he conducts.
 Everything keeps one tempo: a beat every half second, a bar every 2 s (the piano keys, the bulbs, his baton, the notes). His blink comes every third bar, so his loop is a whole 6 s.
 Requires map-kit.js, nb-kit.js, maestro.js and nbmap.js. ---------- */
if(typeof MPF!=='undefined')MPF.beat=()=>{const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,terraces,wall,lane,signs,rock,bush,lamp,leafTree}=MK;
const C={sky:['#0a0920','#100d2a','#171234','#1e173e','#271c48','#312152','#3d275a','#4b2d62','#5a3468'],star:['#b8b0e0','#fff4c8'],
 moon:['#6a6288','#fff6d8','#e6dab6','#b4a88c'],city:['#2a2048','#211a3e','#1a1534','#140f2a'],win:['#ffd27a','#e8a050','#a8683a'],dome:['#6aa094','#4c8078','#386860','#28504c'],
 g1:['#4a6a54','#3c5c4a','#304e40','#243e34','#1a3028'],g2:['#46644e','#385644','#2c483a','#203a30','#162c26'],g3:['#425e4a','#344f40','#284236','#1d342c','#142620'],glow:['#86a466','#6e8c58','#5c7a4e'],
 stone:['#9a8ca8','#7e7290','#625878','#4a4060','#322a48'],brick:['#8a4a4a','#703a40','#582c36','#40202a','#2a1420'],path:['#b4a698','#9c8e82','#84786e','#6c625a','#544c46'],
 wood:['#c08a54','#9e6c3e','#7c5230','#5a3a24','#3a2418'],park:['#d2a26a','#b4844e','#94683c','#6e4a2a'],iron:['#ece4d4','#c8c0b0','#9c9488','#6c665e'],blk:['#5a5674','#3a3652','#24223a','#14121e'],
 red:['#d24a52','#a83040','#7e2034','#561428'],gold:['#ffe48a','#f0bc48','#c48a2c','#8a5a1c'],lamp:['#fff2b0','#ffc860'],paper:['#f4ecd8','#d8ccb4','#a89c88'],
 bulb:[['#ff7a6a','#a83a3a'],['#ffd25a','#a8802a'],['#7ad4ff','#2a6a9a'],['#9aff8a','#3a8a3a']],leaf:['#4e7a52','#3c6646','#2e5238','#22402c','#163020'],
 note:['#ffe8a0','#d8a84a'],ghost:['#e8f2ff','#b8cce8','#8aa2c8','#5a6e98'],mute:['#7a6a9a','#5a4c7a']};
const sp=sprs(),R=2/3,MX=63,MY=141;
const LAMPS=[[60,46],[4,57],[40,76],[91,150]];
/* -------- still world -------- */
/* the skyline: houses and towers along the horizon, a few warm windows, and the concert hall with its copper dome in the middle */
function skyline(G){const top=x=>{if(x>=52&&x<=80)return null;const b=Math.floor(x/6),h=4+Math.floor(hs(b,7)*7)+(x>=20&&x<=23?7:0);return mT(x)-h;};
 for(let x=0;x<W;x++){const t=top(x);if(t==null)continue;const b=Math.floor(x/6),i=x-b*6;for(let y=t;y<=mT(x);y++){let c=i===0?C.city[3]:y===t?C.city[0]:C.city[1];
  if(y>t+1&&y<mT(x)-1&&i>1&&i<5&&(y-t)%3===1&&hs(x,y)>.55)c=hs(y,x)>.4?C.win[0]:C.win[1];px(G,x,y,c);}}
 /* a spire on one tower */for(let j=0;j<4;j++)px(G,21+(j>2?1:0),top(21)-1-j,C.city[0]);px(G,22,top(21)-5,C.win[0]);
 /* the concert hall: a wide front with lit arched windows, a pediment, and a dome on a drum */
 const hz=mT(66),fx0=54,fx1=78;for(let x=fx0;x<=fx1;x++)for(let y=hz-8;y<=hz;y++){const i=x-fx0;let c=y===hz-8?C.city[0]:(i%4===0?C.city[0]:C.city[1]);
  if(i%4===2&&y>hz-7&&y<hz-1)c=y===hz-6?C.win[1]:C.win[0];if(i%4===2&&y===hz-7)c=C.city[0];px(G,x,y,c);}
 for(let j=0;j<4;j++)for(let x=fx0+2+j*3;x<=fx1-2-j*3;x++)px(G,x,hz-9-j,j===3||x===fx0+2+j*3||x===fx1-2-j*3?C.city[0]:C.city[1]);
 for(let x=60;x<=72;x++)for(let y=hz-17;y<=hz-13;y++)px(G,x,y,(x-60)%3===1&&y>hz-16?C.win[1]:C.city[1]);
 for(let y=-6;y<=0;y++)for(let x=-7;x<=7;x++){const d=Math.hypot(x/7.2,y/6.4);if(d>1)continue;const l=-x*.09-y*.04+(1-d)*.3+by(x,y)*.15;px(G,66+x,hz-18+y,l>.45?C.dome[0]:l>.15?C.dome[1]:l>-.15?C.dome[2]:C.dome[3]);}
 px(G,66,hz-25,C.gold[1]);px(G,66,hz-26,C.gold[0]);px(G,66,hz-27,C.gold[2]);for(let k=0;k<3;k++)px(G,67+k,hz-27,k===2?C.red[1]:C.red[0]);}
/* the bandstand: a stone plinth with steps, cream iron posts and railing, a shadowed inside with a lantern, a scalloped burgundy roof with gold trim */
function bandstand(G){const x0=64,x1=94,cx=79;ob(G);
 /* plinth */rect(G,x0,52,x1-x0+1,5,(i,j)=>j===0?C.stone[0]:i===0||i===x1-x0?C.stone[3]:j===4?C.stone[3]:(i+(j*3))%9===0?C.stone[3]:C.stone[1+(j>2?1:0)]);
 rect(G,cx-4,56,9,2,(i,j)=>j===0?C.stone[1]:C.stone[2]);
 /* inside, in shadow, then the posts and the rail */rect(G,x0+1,38,x1-x0-1,14,(i,j)=>j<2?C.red[3]:'#24142c');
 /* chairs and stands inside, as dark shapes */for(const xx of[70,76,84,89]){px(G,xx,49,'#3a2236');px(G,xx,50,'#3a2236');px(G,xx+1,49,'#3a2236');px(G,xx+1,51,'#3a2236');px(G,xx,51,'#3a2236');}
 for(const xx of[73,87]){for(let y=45;y<=51;y++)px(G,xx,y,'#3a2236');rect(G,xx-1,44,3,2,'#4a2c40');}
 for(const xx of[x0,70,cx,88,x1]){for(let y=38;y<=51;y++)px(G,xx,y,y===38||y===39?C.iron[0]:xx===x0?C.iron[2]:C.iron[1]);px(G,xx-1,39,C.iron[2]);px(G,xx+1,39,C.iron[2]);}
 for(let x=x0+1;x<x1;x++){px(G,x,46,C.iron[1]);px(G,x,51,C.iron[2]);if((x-x0)%2===0&&x!==cx)for(let y=47;y<51;y++)px(G,x,y,C.iron[2]);}
 /* the roof: a gold band with a scalloped valance, the cone above */
 rect(G,x0-1,36,x1-x0+3,2,(i,j)=>j===0?C.gold[1]:C.gold[2]);for(let x=x0-1;x<=x1+1;x++){if(((x-x0+1)%3)!==2)px(G,x,38,C.gold[3]);}
 for(let y=22;y<36;y++){const hw=Math.round((y-22)/13*17);for(let x=cx-hw;x<=cx+hw;x++){const i=x-cx,rib=Math.abs(i)%5===0&&y>24;let c=i<-hw*.4?C.red[0]:i<hw*.3?C.red[1]:C.red[2];if(rib)c=C.red[3];if(y===35)c=C.red[3];px(G,x,y,c);}}
 rect(G,cx,19,1,3,C.gold[2]);px(G,cx,18,C.gold[0]);ball(G,cx,21,1.3,1.2,[C.gold[0],C.gold[1],C.gold[2],C.gold[3],C.gold[3]]);ol(G);
 /* the lantern glowing in the middle */ob(G);px(G,cx,40,C.iron[3]);rect(G,cx-1,41,3,3,(i,j)=>i===1&&j===1?C.lamp[0]:C.lamp[1]);ol(G);}
/* the advertising column: a green iron cap, a cream drum covered in concert posters */
function column(G,x,y){ob(G);const w=8,top=y-17;for(let j=0;j<17;j++)for(let i=0;i<w;i++){const sh=i===0?0:i<5?1:i<7?2:3;px(G,x+i,top+j,C.paper[Math.min(2,sh)]);}
 const posters=[[1,2,3,5,C.red],[4,1,4,6,[C.dome[1],C.dome[2],C.dome[3]]],[0,9,3,6,[C.gold[1],C.gold[2],C.gold[3]]],[3,9,4,5,[C.mute[0],C.mute[1],C.mute[1]]]];
 for(const[a,b2,pw,ph,P]of posters)for(let j=0;j<ph;j++)for(let i=0;i<pw;i++){const X=a+i;px(G,x+X,top+b2+j,X>=6?P[2]:j===0?P[0]:P[1]);}
 px(G,x+2,top+4,C.paper[0]);px(G,x+3,top+3,C.paper[0]);px(G,x+3,top+4,C.paper[0]);px(G,x+5,top+3,C.note[0]);px(G,x+5,top+4,C.note[0]);
 for(let i=-1;i<=w;i++){px(G,x+i,top-1,i<2?C.leaf[1]:C.leaf[3]);px(G,x+i,y,C.leaf[3]);}for(let j=-4;j<-1;j++){const hw=Math.round((j+5)*1.3);for(let i=-hw;i<=hw;i++)px(G,x+3.5+i,top+j,i<0?C.leaf[1]:C.leaf[2]);}px(G,x+3,top-5,C.gold[1]);
 ol(G);}
function bench(G,x,y){ob(G);rect(G,x,y-5,11,1,C.park[0]);rect(G,x,y-4,11,1,C.park[2]);rect(G,x,y-3,11,1,C.park[1]);rect(G,x,y-2,11,1,C.park[3]);for(const xx of[x+1,x+9]){px(G,xx,y-1,C.blk[1]);px(G,xx,y,C.blk[2]);px(G,xx,y-6,C.blk[1]);}ol(G);}
/* the grand piano, seen from the keyboard side: a black case, the keys, the lid propped open on its stick showing the gold frame and strings, three legs, an empty stool */
function piano(G){ob(G);
 /* lid, propped up: a dark wedge rising to the right */for(let x=69;x<=92;x++){const t=Math.round(76-(x-69)*.42);for(let y=t;y<=76;y++)px(G,x,y,y===t?C.blk[0]:x>88?C.blk[3]:C.blk[2]);}
 /* the gold frame and strings in the gap under the lid */for(let x=71;x<=91;x++){px(G,x,77,(x%3===0)?C.gold[2]:C.gold[1]);px(G,x,78,x%2?C.gold[3]:C.gold[2]);}
 /* the case: the long side, curving down at the tail */for(let x=68;x<=93;x++){const cut=x>89?Math.round((x-89)*.8):0;for(let y=79;y<=84-cut;y++)px(G,x,y,y===79?C.blk[0]:y===80?C.blk[1]:x<70?C.blk[1]:C.blk[2]);}
 /* the keyboard on the front, the keybed under it */for(let x=69;x<=83;x++){px(G,x,81,(x-69)%7===1||(x-69)%7===2||(x-69)%7===4||(x-69)%7===5||(x-69)%7===6?C.blk[3]:C.iron[1]);px(G,x,82,C.iron[0]);px(G,x,83,C.blk[3]);}
 rect(G,68,81,1,3,C.blk[1]);rect(G,84,81,1,3,C.blk[1]);
 /* the prop stick */for(let j=0;j<4;j++)px(G,85+Math.round(j*.3),75-j,C.wood[2]);
 /* legs with gold castors */for(const lx of[70,82,92]){for(let y=85;y<=91;y++)px(G,lx,y,y===85?C.blk[1]:C.blk[2]);px(G,lx,92,C.gold[2]);}
 /* pedals */px(G,76,88,C.gold[1]);px(G,77,88,C.gold[1]);for(let y=85;y<88;y++)px(G,76,y,C.blk[2]);ol(G);
 /* the empty stool */ob(G);rect(G,73,87,6,1,C.red[1]);rect(G,73,88,6,1,C.red[3]);for(const lx of[73,78]){for(let y=89;y<=91;y++)px(G,lx,y,C.blk[1]);}ol(G);}
/* the floor: music stands, chairs, a cello against one, a toppled chair */
function stand(G,x,y){ob(G);for(let j=1;j<10;j++)px(G,x,y-j,C.blk[1]);px(G,x-2,y,C.blk[2]);px(G,x-1,y-1,C.blk[2]);px(G,x+2,y,C.blk[2]);px(G,x+1,y-1,C.blk[2]);px(G,x,y,C.blk[2]);
 /* the desk, a ledge, the open music on it */rect(G,x-3,y-10,7,1,C.blk[2]);rect(G,x-3,y-14,7,4,(i,j)=>i===3?C.paper[2]:j%2?C.paper[0]:(i===1||i===5)?C.blk[1]:C.paper[1]);ol(G);}
function chair(G,x,y,f){ob(G);rect(G,x,y-4,5,1,C.red[1]);rect(G,x,y-3,5,1,C.red[3]);const bx=f>0?x+4:x;for(let j=0;j<6;j++)px(G,bx,y-4-j,C.wood[2]);rect(G,bx-(f>0?1:0),y-10,2,1,C.wood[1]);for(const lx of[x,x+4]){px(G,lx,y-2,C.wood[3]);px(G,lx,y-1,C.wood[3]);px(G,lx,y,C.wood[4]);}ol(G);}
function cello(G,x,y){ob(G);ball(G,x,y-4,3,3.4,[C.wood[0],C.wood[1],C.wood[2],C.wood[3],C.wood[4]]);ball(G,x+1,y-9,2.3,2.4,[C.wood[0],C.wood[1],C.wood[2],C.wood[3],C.wood[4]]);
 for(let j=0;j<8;j++)px(G,x+1+Math.round(j*.25),y-11-j,C.blk[2]);px(G,x+3,y-19,C.blk[1]);px(G,x+4,y-19,C.blk[2]);for(let j=-5;j<=0;j++)px(G,x+Math.round(j*-.2),y-3+j,C.paper[1]);px(G,x,y,C.blk[2]);ol(G);}
function toppled(G,x,y){ob(G);rect(G,x,y-1,9,1,C.wood[2]);rect(G,x+3,y-3,1,2,C.wood[3]);rect(G,x+7,y-3,1,2,C.wood[3]);rect(G,x+2,y-4,5,1,C.red[1]);rect(G,x+2,y-5,5,1,C.red[0]);ol(G);}
/* the podium: a round wooden stage with a brass edge, five footlight shells on its front (lit by fx) */
const PRX=20.5,PRY=4.6,PCY=139.8,pbot=x=>{const u=(x+.5-MX)/PRX;return Math.abs(u)>=1?null:Math.round(PCY+PRY*Math.sqrt(1-u*u)-.5);};
function podium(G){ob(G);for(let x=MX-21;x<=MX+21;x++){const yb=pbot(x);if(yb==null)continue;const u=(x+.5-MX)/PRX,yt=Math.round(PCY-PRY*Math.sqrt(1-u*u)+.5);
  /* the top: rings of planks round the middle, lit from the back */for(let y=yt;y<=yb;y++){const d=Math.hypot(u,(y+.5-PCY)/PRY),ring=Math.floor(d*4);px(G,x,y,y===yt?C.wood[0]:(d*4-ring)<.22?C.wood[3]:ring%2?C.wood[1]:C.wood[2]);}
  /* the front: a gold rim, then the dark face the footlights sit in */px(G,x,yb+1,C.gold[1]);px(G,x,yb+2,u<-.6?C.wood[3]:C.wood[4]);px(G,x,yb+3,C.wood[4]);}ol(G);}
const world=function(){const G=cg();sky(G,C.sky,{pw:1.25,lx:17,ly:9,lr:15,la:.9});stars(G,22,C.star,20,[17,9,9]);moon(G,17,9,6,C.moon);
 skyline(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:12,ny:7,tint:(x,y,z,col,v,d)=>{
  /* lamp light pooled on the grass */for(const[lx,ly]of LAMPS){const r=Math.hypot(x-lx-2,(y-ly)*1.5);if(r<7&&(7-r)/7*1.4>d)return v<2?C.glow[0]:v<3?C.glow[1]:C.glow[2];}
  /* the dance floor: herringbone parquet with a brass rim */if(z===3){const u=(x+.5-13)/11.5,w=(y+.5-86)/5;const q=u*u+w*w;if(q<=1){if(q>.82)return C.gold[q>.93?3:2];const hb=((x+(y>>1))>>1)%2;return(y%2?hb:1-hb)?C.park[1]:C.park[2];}}
  /* sheet music dropped on the floor */if(z===5){for(const[sx,sy]of[[6,152],[16,156],[21,150],[34,157]])if(x>=sx&&x<sx+3&&y>=sy&&y<sy+2)return(x-sx===1&&y===sy)?C.paper[2]:C.paper[0];}
  return null;}});
 wall(G,2,C.brick,{st:'brick',moss:[C.leaf[2],C.leaf[3]]});wall(G,4,C.stone,{st:'stone',moss:[C.leaf[2],C.leaf[3]]});
 lane(G,{p:C.path,f:C.stone,st:'cobble'});
 /* the top terrace */bush(G,4,38,3,C.leaf,3);column(G,9,51);bandstand(G);for(const[lx,ly]of LAMPS)lamp(G,lx,ly,[C.blk[0],C.blk[1],C.blk[2],C.blk[3]],C.lamp);bench(G,9,59);bush(G,48,58,2.6,C.leaf,3);
 /* the middle terrace: the bulb string's poles, the piano */for(const[px0,top]of[[1,73],[25,73]]){ob(G);for(let y=top;y<=90;y++)px(G,px0,y,y===top?C.iron[1]:C.blk[1]);px(G,px0,91,C.blk[2]);ol(G);}
 ob(G);for(let x=2;x<25;x++){const y=73+Math.round(Math.sin((x-1)/24*Math.PI)*4);px(G,x,y,C.blk[2]);}ol(G);
 piano(G);bush(G,46,100,2.4,C.leaf,2);leafTree(G,93,96,7,C.leaf,C.wood,{n:6});
 /* the floor */stand(G,7,124);stand(G,15,128);chair(G,2,136,1);cello(G,8,139);chair(G,15,140,-1);toppled(G,4,147);stand(G,19,146);rock(G,90,128,2,1.5,C.stone);
 podium(G);return MK.cv(G);};
const fore=function(){const G=cg();bush(G,4,163,5,C.leaf,3);bush(G,92,164,5,C.leaf,3);return MK.cv(G);};
const sign=signs({post:C.wood,board:C.park,cloth:C.red,orn:G=>{px(G,6,4,C.note[0]);px(G,6,5,C.note[0]);px(G,5,6,C.note[0]);px(G,7,4,C.note[1]);},born:G=>{px(G,13,6,C.note[0]);px(G,13,7,C.note[0]);px(G,12,8,C.note[0]);px(G,14,6,C.note[1]);}});
/* -------- live parts -------- */
const NOTE=[['..ab','..a.','..a.','aaa.','aa..'],['.abbb','.a..b','.a..b','aaaaa','aa.aa']];
const note=(k,i)=>sp('mn'+k+i,5,5,G=>grid(NOTE[i],{a:C.note[0],b:C.note[1]},G,0,0));
/* the boss: every part shrunk to 2/3 once and cached; each frame is composed from them on one canvas (70 x 54, origin at 30,50) */
const OX=30,OY=50,FW=70,FH=54;
const part=(k,b)=>NBM.mem('mp'+k,()=>NBM.shrink(NBM.comp([[b,0,0]]),R));
function put(g,s,x,y){g.drawImage(s.cv,OX+Math.round(x*R)-s.ox,OY+Math.round(y*R)-s.oy);}
/* the baton: too thin to survive shrinking, so it is drawn again on the map grid, a white stick with a dark edge, from the fist along the jar baton's direction */
function baton(g,hx,hy,bat){const L=Math.hypot(bat[0],bat[1]),ux=bat[0]/L,uy=bat[1]/L,x0=OX+Math.round((hx+ux*2)*R),y0=OY+Math.round((hy-4+uy*2)*R),n=13,pts=[];
 for(let i=3;i<=n;i++)pts.push([Math.round(x0+ux*i),Math.round(y0+uy*i)]);const S=new Set(pts.map(p=>p+''));
 g.fillStyle=MK.K;for(const[x,y]of pts)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!S.has([x+a,y+b]+'')&&!(Math.abs(x+a-x0)+Math.abs(y+b-y0)<4))g.fillRect(x+a,y+b,1,1);
 for(const[x,y]of pts){g.fillStyle='#fff6e0';g.fillRect(x,y,1,1);}}
const PAT=[[0,6],[-8,2],[7,1.5],[1,-6]],cl=(v,a,b)=>Math.max(a,Math.min(b,v)),smt=u=>u*u*(3-2*u);
/* o: f (0..15, 8 a second: beat f>>2), blink, eyes, mouth, lh, rh (0/1 visible), fade (dither 0..1) */
function frame(o){const k=JSON.stringify(o);return NBM.mem('mf'+k,()=>{const c=NBM.mk(FW,FH),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const f=o.f,bt=f>>2,sub=f&3,u=smt(sub/4),a=PAT[bt],b=PAT[(bt+1)%4],arc=-2.4*Math.sin(Math.PI*sub/4),rh=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+arc+(sub===0?1.2:0)];
 let bat=[Math.round(cl((b[0]-a[0])*.5+(bt===3?-2:2),-1,1)),Math.round(cl((b[1]-a[1])*.3-.8+(bt===0?.6:0),-1,1))];if(!bat[0]&&!bat[1])bat=[1,-1];
 const eyes=o.eyes||(o.blink?'closed':'open'),mouth=o.mouth||(bt===0&&sub<2?'open':bt===2&&sub<2?'o':'hum');
 const dip=sub<2&&bt%2===0?1:0;
 put(g,part('nk',MAE.neck(0)),0,0);
 {const s=part('b'+eyes+mouth,MAE.bell({mouth,eyes,look:[-1,1],turn:-.25,hot:0,dent:0}));g.drawImage(s.cv,OX-s.ox,OY+Math.round(MAE.BY*R)-s.oy+dip);}
 put(g,part('c'+(f%8)+bt,MAE.cab({lamp:bt,flash:sub===0?1:0,rec:f%8,crank:f%8,arm:'play',hot:0})),0,0);
 if(o.lh)put(g,part('hl'+(sub>1?1:0),MAE.hand({side:-1,pose:'open'})),-31,-31+(sub>1?1:0));
 if(o.rh){const hx=31+Math.round(rh[0]),hy=-34+Math.round(rh[1]);put(g,part('hr'+bat.join(','),MAE.hand({side:1,pose:'baton',bat})),hx,hy);baton(g,hx,hy,bat);}
 if(o.fade<1){const im=g.getImageData(0,0,FW,FH),D=im.data;for(let y=0;y<FH;y++)for(let x=0;x<FW;x++)if(by(x,y)>=o.fade)D[(y*FW+x)*4+3]=0;g.putImageData(im,0,0);}
 return c;});}
/* the ghost couples: the jar's own waltzing pair (MAE.ghost), shrunk to half and made see-through */
const ghost=fr=>NBM.mem('mg'+fr,()=>{const s=NBM.shrink(NBM.comp([[MAE.ghost({fr}),0,0]]),.5),c=NBM.mk(s.w,s.h),g=c.getContext('2d');g.drawImage(s.cv,0,0);const im=g.getImageData(0,0,s.w,s.h),D=im.data;for(let i=3;i<D.length;i+=4)if(D[i])D[i]=200;g.putImageData(im,0,0);return{cv:c,w:s.w,h:s.h,ox:s.ox,oy:s.oy};});
const KEYX=[70,73,74,77,79,80,82],BULB=[3,6,9,12,15,18,21,24];
MAPS.beat={world,fore,sign,
 fx(b,t,P,st){const q8=Math.floor(t*8),f=q8%16,bt=f>>2,bar=Math.floor(t/2);
  /* notes drifting through the night sky, wrapping off the map */
  [[0,7,.9,0],[1,15,1.3,30],[0,21,1.1,64],[1,11,.7,88]].forEach(([i,y,v,ph],n)=>{const span=W+14,x=Math.round(((t*v+ph)%span+span)%span)-7,yy=y+Math.round(Math.sin((t/4+n/4)*Math.PI*2));b.push({k:'mn'+n,x,y:yy,w:5,h:5,bk:1,cv:note(n,i)});});
  /* the bulb string: one colour of four lights up on each beat */
  BULB.forEach((x,i)=>{const y=73+Math.round(Math.sin((x-1)/24*Math.PI)*4)+1,on=(i%4)===bt,col=C.bulb[i%4];b.push({k:'mb'+i+on,x,y,w:1,h:2,bk:1,cv:sp('mb'+(i%4)+on,1,2,G=>{px(G,0,0,on?col[0]:col[1]);px(G,0,1,on?col[1]:C.blk[2]);})});});
  /* the ghost couples waltz round the floor: one lap every 8 s, half a turn on each beat */
  for(let n=0;n<2;n++){const a=(t/8+n/2)*Math.PI*2,x=Math.round(13+Math.cos(a)*6.5),y=Math.round(87+Math.sin(a)*2.4),fr=(q8>>1)%8,s=ghost(fr);b.push({k:'mg'+n,x:x-s.ox,y:y-s.oy,w:s.w,h:s.h,cv:s.cv,z:y});}
  /* the piano plays itself: two keys dip on every beat, a note rises from the strings and fades out */
  {const k1=KEYX[(bar*3+bt)%7],k2=KEYX[(bar*5+bt*2+3)%7],sb=f&3;if(sb<2)for(const kx of[k1,k2])b.push({k:'mk'+kx,x:kx,y:82,w:1,h:1,z:92.5,cv:sp('mkd',1,1,G=>px(G,0,0,C.iron[2]))});
   for(let j=0;j<2;j++){const u=((t+j)%2)/2,x=74+j*8+Math.round(Math.sin(u*6)*1),y=Math.round(74-u*14);if(u>.7&&by(x,y)<(u-.7)/.3)continue;b.push({k:'mpn'+j,x,y,w:5,h:5,z:92,cv:note('p'+j,j)});}}
  /* fireflies over the park, on closed loops, each blinking on a whole cycle */
  for(let i=0;i<7;i++){const P2=6+(i%3)*3,a=(t/P2+hs(i,2))*Math.PI*2,cx=[30,52,8,44,86,60,30][i],cy=[52,40,64,96,100,120,108][i],x=Math.round(cx+Math.cos(a)*4),y=Math.round(cy+Math.sin(a*2)*2);if((t+i*.7)%3>1.8)continue;b.push({k:'mff'+i,x,y,w:1,h:1,bk:1,cv:sp('mff',1,1,G=>px(G,0,0,'#e8ff9a'))});}
  /* the boss stop: notes spiral in, the footlights come on, the Maestro dithers in, his gloves pop in, then he conducts */
  const ea=MK.ST.ea,on=ea>=0;
  for(let i=0;i<5;i++){const lx=MX-15+i*7,ly=Math.max(pbot(lx),pbot(lx+1))+2,lit=on&&ea>=.8+i*.15,flash=lit&&ea>2.3&&i===((bt*2+bar)%5)&&(f&3)<2;b.push({k:'mfl'+i,x:lx,y:ly,w:2,h:2,z:147,cv:sp('mfl'+(lit?flash?2:1:0),2,2,G=>{const c0=lit?flash?'#ffffff':C.lamp[0]:C.blk[1],c1=lit?C.lamp[1]:C.blk[2];px(G,0,0,c0);px(G,1,0,c0);px(G,0,1,c1);px(G,1,1,c1);})});
   if(lit)b.push({k:'mfg'+i,x:lx-1,y:ly-3,w:4,h:2,z:147,cv:sp('mfg',4,2,G=>{for(let x=0;x<4;x++)for(let y=0;y<2;y++)if(by(x,y)<(y?.5:.3))px(G,x,y,C.lamp[0]);})});}
  /* while the player walks the last stretch, his conducting frames are built one a call, so the stop never stalls */
  if(!on){if(st&&st.cur>=1){const n=MAPS.beat.wn=(MAPS.beat.wn||0)+1;if(n<=48){const ff=(n-1)%16,bk=Math.floor((n-1)/16);frame({f:ff,blink:bk===2&&ff>=9&&ff<=10?1:0,eyes:undefined,mouth:undefined,lh:1,rh:1,fade:1});}}return;}
  if(ea<1.1)for(let i=0;i<8;i++){const u=Math.min(1,Math.max(0,(ea-i*.04)/.9)),a=i*.785+u*4,r=(1-u)*34,x=Math.round(MX+Math.cos(a)*r*1.1),y=Math.round(118+Math.sin(a)*r*.8);if(u>=1)continue;b.push({k:'msp'+i,x:x-2,y:y-2,w:5,h:5,cv:note('s'+(i%2),i%2)});}
  if(ea<1)return;
  const fade=ea<1.8?Math.ceil((ea-1)/.8*4)/4:1,lh=ea>=1.9,rh=ea>=2.1,intro=ea<2.4,ff=intro?0:f;
  const cv=frame({f:ff,blink:!intro&&bar%3===2&&f>=9&&f<=10?1:0,eyes:ea<1.6?'closed':undefined,mouth:ea<1.7?'shut':intro?'hum':undefined,lh:lh?1:0,rh:rh?1:0,fade});
  b.push({k:'mboss',x:MX-OX,y:MY-OY,w:FW,h:FH,cv,z:147});
  /* the gloves arrive with a ring of sparkle */
  for(const[t0,hx,hy]of[[1.9,MX-21,MY-21],[2.1,MX+21,MY-23]]){const u=ea-t0;if(u<0||u>.3)continue;for(let k=0;k<8;k++){const a=k*.785+(k%2?.4:0),r=(3+u*26)*(k%2?.7:1);b.push({k:'msk'+t0+k,x:Math.round(hx+Math.cos(a)*r),y:Math.round(hy+Math.sin(a)*r),w:1,h:1,cv:sp('msk',1,1,G=>px(G,0,0,'#fff6c8'))});}}}};
};
