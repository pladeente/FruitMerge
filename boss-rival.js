/* The Grandmaster (the Duet boss, id rival): his drawing kit, his sprites (GM), his jar scene (FXS.B_rival), his sounds and his map (MPF.rival), all inside one function so nothing here clashes with another boss's file.
   Loads after fx.js, mapset.js and rogue-ui.js; fxlab.html loads it after fx.js. The rule is the engine's: rvTick, rvAim, rvMg and the blk flag in engine.js. BOSS.rival is in rogue.js, his icon in icons.js. How he works and looks: BOSSES.md. */
(function(){
const Z={};
/* Overripe boss art kit for the five bosses of 19 Dec 2026 (The Maestro, The Weaver, The Grandmaster, The Portrait, The Sky Whale).
   It builds a pose as a grid of cells (one cell = one boss cell, fxBP), each part outlined on its own so a limb over a body keeps its dark line,
   lights it from the upper left with 3 to 5 shades a material and an ordered dither on the band edges, then bakes it once into a small canvas
   at one pixel a cell. Drawing a pose is then one drawImage, scaled up with smoothing off at a grid-snapped spot.
   Motion comes from drawn poses (each a whole new cell map, cached by a key) and eased whole-cell moves: nothing is rotated or squashed at draw time.
   Exposes NBK: grid, part, put, get, ell, disc, rect, poly, cap, chain, line, lit, shade, by, hs, bake, draw, memo, mix, ramp, flip. */
(function(root){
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
})(Z);
const NBK=Z.NBK;
/* The Grandmaster: sprite builder (art only, nothing here touches the game). Needs nb-kit.js.
   A porcelain chess automaton, two hundred years old, behind an inlaid walnut chess cabinet. Powdered wig with rolled curls, a white porcelain
   face with painted rosy cheeks and a hinged marionette jaw, one blue glass eye and one cracked; a green brocade coat with gold frogging and
   a lace jabot, a broken chest panel with brass gears turning inside, a big wind-up key in his back. His right arm is a brass lazy-tongs
   (a scissor arm) that reaches out over the jar to drop his own black lacquered fruit.
   Personality: courteous, cold, never in a hurry. He bows, says "Your move", taps the cabinet while you think, and says "Check" in phase 2.
   The secret: inside the cabinet a mouse in a tiny powdered wig runs on a wheel. You only see it when he is beaten.
   Every pose is drawn from its parameters on the boss grid (one cell = fxBP), never squashed, split or rotated at draw time.
   Coordinates: cells, the origin on the rim under the cabinet's middle.
   API (each returns a baked image {cv,w,h,ax,ay}, cached by its options):
     GM.body(o)  o: eyes 'open'|'closed'|'check'|'dead', look -1..1, jaw 0|1|2 (closed, talking, dropped), bow 0..3 (how far he bows),
                    gear 0..3, key 0..3 (the wind-up key turning), lh 'rest'|'gest'|'tap'|'tap2'|'limp', hot 0|1 (phase 2: his cracked eye burns red),
                    slump 0..2 (beaten), fade 0..1
     GM.cab(o)   o: door 0..3 (closed to open), mouse 0..3 (the mouse on its wheel: run frames; 4 = looks at you, 6 = the wheel is empty), sp 0|1 (sparks)
     GM.mouse(k,flip)  the mouse out of its cabinet: 'look', 'shrug', 'run0', 'run1'
     GM.hand(o)  the right hand at the end of the scissor arm: o.pose 'grip'|'open'
     GM.tongs(c,x0,y0,x1,y1,Q)  draws the brass scissor arm between two world points on the grid (drawn per frame from its links)
     GM.C        the palette */
(function(root){
if(typeof NBK==='undefined')return;
const K=NBK,{grid,part,put,has,ell,disc,rect,poly,cap,chain,line,shade,lit,bake,memo}=K;
const C={
 pc:['#6a5a66','#a8989e','#d4cacc','#f2ecee','#ffffff'],               /* porcelain */
 wg:['#7a7a8c','#a4a4b4','#cacad6','#ececf4','#ffffff'],               /* the powdered wig */
 ct:['#0a2016','#143a24','#205a34','#2e7a44','#48a05e'],               /* green brocade coat */
 br:['#4a2a0c','#7a4a14','#b07a22','#dcae3e','#f6dc78','#fff6c8'],     /* gold and brass */
 wn:['#1e0e08','#3a1c10','#5a2e18','#7e4422','#a4602e'],               /* walnut */
 mp:['#8a6a40','#c8a46a','#ecd09a'],                                   /* maple inlay */
 iris:['#14285a','#2a4ea0','#4a7ae0','#9ac0ff'],red:['#3a0408','#a01010','#ff3a2a','#ffb08a'],
 ck:'#f0a0b0',lip:['#7a1a2a','#c0405a'],lace:['#b8b0c0','#eae6f0','#ffffff'],k:'#2a1a3a',
 ms:['#765c4c','#ac8c74','#dcc4a8'],msP:'#ff9aa8'};
const M=new Map(),cl=(v,a,b)=>v<a?a:v>b?b:v;
/* a gear: teeth drawn round its rim at the angle for frame f (each frame its own drawn gear, never a rotated picture) */
function gear(G,cx,cy,r,f,n,ramp){const a0=f/4*(Math.PI*2/n);disc(G,cx,cy,r,(i,j,u,v)=>{const a=Math.atan2(v,u),rr=Math.hypot(u,v),tooth=Math.cos((a-a0)*n)>.2;if(rr>.78&&!tooth)return null;if(rr<.28)return rr<.14?C.br[0]:C.br[2];
  if(rr>.42&&rr<.58&&Math.cos((a-a0)*3)>.6)return C.br[1];return shade(ramp||C.br,.72-v*.3-u*.2,i,j,0);});}
/* ---- the automaton above the cabinet: torso, head, left arm, the key ---- */
function body(o={}){const key='b'+JSON.stringify(o);return memo(M,key,()=>{const G=grid(70,80,35,76),bow=o.bow||0,sl=o.slump||0,hd=bow*1.4+sl*2.2,hot=o.hot?1:0;
 /* the wind-up key in his back, sticking out on his left: the shaft, then the bow seen edge-on as it turns */
 part(G,G=>{rect(G,-21,-33,7,2,(i,j)=>shade(C.br,j?.4:.75,i,j,0));const kw=[3,2,1,2][o.key||0];ell(G,-23.5,-32,kw+.4,4.2,(i,j,u,v)=>Math.abs(u)<.45&&Math.abs(v)<.5&&kw>1?null:shade(C.br,.75-v*.35-u*.2,i,j,0));});
 /* the coat: shoulders, two fronts, gold frogging, the open chest panel with gears */
 part(G,G=>{poly(G,[[-15,-37],[15,-37],[17,-30],[16,-19],[-16,-19],[-17,-30]],(i,j,u,v)=>{const x=i+.5;let L=.55-(x/18)*.25-v*.25;const frog=Math.abs(x)>2.5&&Math.abs(x)<8&&(j+40)%4===0&&j<-22;if(frog)return shade(C.br,.75-Math.abs(x)*.02,i,j,0);
   const brc=(i*3+j*5)%7===0;return shade(C.ct,L+(brc?.14:0),i,j,.3);});
  /* the lapels' gold edge */for(let j=-37;j<-19;j++){put(G,-2-Math.max(0,(j+30)*.0),j,C.br[3]);put(G,1,j,C.br[2]);}});
 part(G,G=>{rect(G,5,-31,7,8,(i,j)=>C.br[0]);gear(G,7.5,-28,3,o.gear||0,8);gear(G,10.4,-25.4,2.2,(4-(o.gear||0))%4,6);if(o.sp)for(const[a,b]of[[12,-31],[4,-24]])put(G,a,b,'#fff6c8');},{ol:C.br[0]});
 /* the lace jabot spilling from his collar */
 part(G,G=>{for(let k=0;k<4;k++)ell(G,0,-36+k*2.3,3.2-k*.4,1.5,(i,j,u,v)=>shade(C.lace,.75-v*.4+(Math.abs(u)>.7?-.3:0),i,j,0));});
 /* the left arm: sleeve with a gold cuff, a porcelain hand */
 const lh=o.lh||'rest';
 part(G,G=>{const E=lh==='gest'?[-22,-30]:lh==='limp'?[-18,-24]:[-19,-27],H=lh==='gest'?[-25,-35]:lh==='limp'?[-18,-19.5]:lh==='tap2'?[-14,-22]:[-14,-21];
   chain(G,[[-14,-35,3],[E[0],E[1],2.6],[H[0]+(lh==='gest'?1:-.5),H[1]+(lh==='gest'?2:-1),2.2]],(i,j,t,n)=>t>.78?shade(C.br,.7-n*.3,i,j,0):shade(C.ct,.55-n*.3,i,j,.3));});
 part(G,G=>{const H=lh==='gest'?[-25,-37]:lh==='limp'?[-18,-19]:lh==='tap2'?[-14,-21.5]:[-14,-20.5];
   ell(G,H[0],H[1],2.4,1.6,(i,j,u,v)=>shade(C.pc,.75-v*.4-u*.15,i,j,0));
   if(lh==='gest')for(let k=0;k<4;k++)line(G,H[0]-2+k,H[1]-1,H[0]-3+k*1.2,H[1]-3.2,C.pc[3]);
   else if(lh==='tap'||lh==='tap2')line(G,H[0]+2,H[1],H[0]+3,H[1]+(lh==='tap2'?1:-1),C.pc[3]);});
 /* the right shoulder and upper arm, down to the elbow where the scissor arm is fixed */
 part(G,G=>{chain(G,[[14,-35,3],[18,-29,2.6]],(i,j,t,n)=>shade(C.ct,.6-n*.3,i,j,.3));disc(G,18.5,-28.5,2,(i,j,u,v)=>shade(C.br,.75-v*.3-u*.3,i,j,0));});
 /* his neck, a little brass collar */
 part(G,G=>{rect(G,-2,-41+hd,4,3,(i,j)=>shade(C.br,.6-i*.1,i,j,0));});
 /* the head: porcelain egg, a hinged jaw */
 const hy=-50+hd,jaw=o.jaw||0;
 part(G,G=>{ell(G,0,hy,7,8.4,(i,j,u,v,w)=>{const L=lit(u,v,w,.4)+.12;if(v>.38&&Math.abs(u)<.42&&jaw>0)return null;
   /* the marionette lines down from the corners of the mouth */if(Math.abs(Math.abs(u)-.42)<.07&&v>.3)return C.pc[1];
   if((u-(-.55))**2+(v-.22)**2<.03||(u-.55)**2+(v-.22)**2<.03)return C.ck;return shade(C.pc,L,i,j,.3);});
  /* the dropped jaw: the chin block moves down, a dark gap above it */
  if(jaw>0){const d=jaw===2?3:1.5;rect(G,-3,Math.round(hy+3.3),6,Math.round(d),C.k);ell(G,0,hy+5.6+d,3,2.2,(i,j,u,v)=>shade(C.pc,.7-v*.4,i,j,0));}});
 /* the face: painted brows, glass eyes (the right one cracked), a painted mouth */
 part(G,G=>{const ey=o.eyes||'open',lk=Math.round((o.look||0)*1.2),brT=ey==='check'||hot?1:0;
  for(const sd of[-1,1]){const ex=2.8*sd-.5,eyy=hy-1.2;
   for(let d=0;d<3;d++)put(G,ex+sd*(d-1)-.0,eyy-2.8+(brT?(sd*(d-1))*.5:0)-(ey==='closed'||bow?-.6:0),C.k);
   if(ey==='closed'||ey==='dead'&&sd<0||bow>1){for(let d=-1;d<2;d++)put(G,ex+d,eyy+.4,C.k);continue;}
   if(ey==='dead'){put(G,ex-1,eyy-1,C.k);put(G,ex+1,eyy+1,C.k);put(G,ex,eyy,C.k);put(G,ex+1,eyy-1,C.k);put(G,ex-1,eyy+1,C.k);continue;}
   const R=sd>0&&(hot||ey==='check')?C.red:C.iris;
   rect(G,ex-1,eyy-1,3,3,(i,j)=>{const x=i-1,y=j-1;if(x===lk&&y===0)return C.k;if(x===lk-1&&y===-1)return '#ffffff';return R[(y<0?2:1)];});
   put(G,ex-2,eyy,C.pc[0]);put(G,ex+2,eyy,C.pc[0]);}
  /* the crack across his right eye */for(const[a,b]of[[2,-55],[3,-54],[3,-53],[4,-52],[2,-48],[3,-49],[5,-51],[6,-50]])put(G,a,b+hd,hot?C.red[2]:C.pc[0]);
  /* the painted mouth, a small rosebud */if(!jaw){put(G,-1.5,hy+3,C.lip[1]);put(G,.5,hy+3,C.lip[1]);put(G,-.5,hy+3.6,C.lip[1]);put(G,-.5,hy+4.4,C.lip[0]);put(G,-2.5,hy+3.6,C.pc[1]);put(G,1.5,hy+3.6,C.pc[1]);}
  /* a beauty mark */put(G,-4.4,hy+2,C.k);},{ol:null});
 /* the wig: a tall powdered top, two rolled curls each side, a black ribbon at the back peeking out */
 /* under the wig: a bald porcelain crown with a brass winding screw (seen once the wig has flown off) */
 if(o.wig)part(G,G=>{ell(G,0,hy-5.2,6.8,4.4,(i,j,u,v,w)=>v>.35?null:shade(C.pc,lit(u,v,w,.4)+.1,i,j,0));disc(G,2,hy-8,1.4,(i,j,u,v)=>shade(C.br,.8-v*.3-u*.3,i,j,0));put(G,1.5,hy-8.5,C.br[0]);put(G,2.5,hy-7.5,C.br[0]);},{soft:1});
 else wigOn(G,hy);
 return bake(G,{fade:o.fade});});}
/* the powdered wig: a tall top, two rolled curls each side; drawn on G round head height hy */
function wigOn(G,hy){const wx=0,wy=0;
 part(G,G=>{ell(G,wx,hy-6.6+wy,8.2,5.6,(i,j,u,v,w)=>{if(v>.4&&Math.abs(u)<.62)return null;const L=lit(u,v,w,.35)+((i*7+j*3)%5===0?-.12:0)+(Math.abs(v+.1+Math.sin(u*6)*.15)<.08?-.2:0);return shade(C.wg,L,i,j,.4);});
  for(const sd of[-1,1])for(const[y,r]of[[hy-1.6,2.5],[hy+2.6,2.3]])ell(G,8.3*sd+wx,y+wy,r+.3,r,(i,j,u,v,w)=>{const sp=Math.abs(Math.hypot(u,v)-.5)<.14;return shade(C.wg,lit(u,v,w,.3)+(sp?-.25:0),i,j,0);});});}
/* the wig on its own, flying off and lying on the board */
function wig(){return memo(M,'w',()=>{const G=grid(30,22,15,14);wigOn(G,0);return bake(G);});}
/* the mouse on its wheel: m 0..3 running side on, facing left, 4 stopped and looking at you, 5 a shrug. Its feet are at row -5 */
function mouseOn(G,m){
   const MS=(i,j,u,v)=>shade(C.ms,.78-v*.35-u*.15,i,j,0);
   if(m<4){/* running, side on, facing left: body, head, ear, tail, feet, the little wig on its head */const by=-6.8+(m%2?-.5:0);
    ell(G,.6,by,2.9,1.9,MS);ell(G,-2.6,by-.6,1.8,1.5,MS);disc(G,-1.8,by-2.2,1,(i,j)=>C.ms[1]);put(G,-1.8,by-2.2,C.msP);put(G,-4.4,by-.4,C.msP);put(G,-3.2,by-1,'#000');
    for(const[x,y]of[[3.5,by-.4],[4.5,by-1],[5.2,by-1.8]])put(G,x,y,C.msP);
    const ft=m%2?[[-1.5,by+1.8],[2.5,by+1.4]]:[[-.5,by+1.6],[1.5,by+1.8]];for(const[x,y]of ft)put(G,x,y,C.msP);
    ell(G,-2.2,by-2.6,1.4,.9,(i,j)=>C.wg[3]);put(G,-.8,by-2,C.wg[2]);put(G,-.8,by-1.4,C.wg[1]);}
   else{/* stopped: turned to face you, sat up on its back legs; 5 lifts its paws in a shrug */const by=-7.2;
    ell(G,0,by,2.3,2.5,MS);ell(G,0,by+.6,1.3,1.5,(i,j)=>C.ms[2]);ell(G,0,by-3.6,2,1.7,MS);
    for(const sd of[-1,1]){disc(G,2.2*sd,by-5,1.1,(i,j)=>C.ms[1]);put(G,2.2*sd,by-5,C.msP);put(G,.9*sd,by-3.8,'#000');}
    put(G,0,by-2.8,C.msP);ell(G,0,by-5.3,1.6,.8,(i,j)=>C.wg[3]);put(G,-1.8,by-4.4,C.wg[2]);put(G,1.8,by-4.4,C.wg[2]);
    if(m===5){put(G,-3,by-2,C.msP);put(G,3,by-2,C.msP);put(G,-2.4,by-1,C.ms[1]);put(G,2.4,by-1,C.ms[1]);}else{put(G,-1,by-.6,C.msP);put(G,1,by-.6,C.msP);}
    put(G,2.6,by+2.2,C.msP);put(G,3.4,by+1.6,C.msP);}}
/* the mouse out of the cabinet, drawn whole and a little bigger: look (sat up, facing you), shrug (paws out, eyes half shut), and two running frames, side on, facing left (flip for right). The anchor is its feet.
   g h d its fur, p pink, w W v the wig, e its eyes; the outline is drawn round it by part() */
const MOUSE={look:['......vvv......','.ggg.wwwww.ggg.','gppgwwWwWwwgppg','.gp.wWwwwWw.pg.','...wwhhhhhww...','...whehhhehw...','...WhehhhehW...','....hbbpbbh....','.....hbdbh.....','....gghbhgg....','....pgbbbgp...p','....ggbbbgg..p.','.....gbbbg.pp..','....pp...pp....'],
 shrug:['......vvv......','.ggg.wwwww.ggg.','gppgwwWwWwwgppg','.gp.wWwwwWw.pg.','...wwhhhhhww...','...wdddhdddw...','...WhehhhehW...','....hbbpbbh....','.....hdddh.....','pp..gghbhgg..pp','.pggg.bbb.gggp.','....ggbbbgg...p','.....gbbbg.ppp.','....pp...pp....'],
 run0:['...vwwww..........','..wwWwWwwpp.......','..wWwwwWwppgggg...','..hhhhwwwhhggggg..','.hehhhhwhhhhhgggg.','pbbhhhhhhhhhhgggg.','..bbbhhhhhhhhgggg.','....bbbbbbhhggggpp','...pp.......gg...p','..pp.........pp..p'],
 run1:['..................','...vwwww..........','..wwWwWwwpp.......','..wWwwwWwppggggg..','..hhhhwwwhhhggggg.','.hehhhhwhhhhhgggg.','pbbhhhhhhhhhhggggp','..bbbhhhhhhhggg..p','....bbbbbbbggg...p','.....pp.pp.pp.....']};
const MC={g:C.ms[0],h:C.ms[1],b:C.ms[2],d:C.k,p:C.msP,w:C.wg[3],W:C.wg[2],v:C.wg[1],e:'#0a0410'};
function mouse(k,flip){return memo(M,'m'+k+(flip?'f':''),()=>{const P=MOUSE[k],w=P[0].length,G=grid(w+4,P.length+4,(w+4)>>1,P.length+2);part(G,G=>P.forEach((r,j)=>{for(let i=0;i<w;i++)if(MC[r[i]])put(G,(flip?w-1-i:i)-(w>>1),j-P.length,MC[r[i]]);}));return bake(G);});}
/* ---- the cabinet: walnut, a chessboard top, maple inlay, a centre door with the secret inside ---- */
function cab(o={}){const key='c'+JSON.stringify(o);return memo(M,key,()=>{const G=grid(66,40,33,35),dr=o.door||0;
 /* bun feet */for(const sd of[-1,1])part(G,G=>{ell(G,sd*24,-.6,2.6,1.4,(i,j,u,v)=>shade(C.wn,.6-v*.4,i,j,0));});
 /* the body */
 part(G,G=>{rect(G,-28,-17,56,15,(i,j,w,h)=>{const x=i-28+.5;if(j===0)return shade(C.br,.7,i,j,0);if(j===h-1)return C.wn[0];
   /* panels: a moulded frame round two side panels with a maple star inlay */for(const sd of[-1,1]){const px=sd*18.5,dx=x-px,dy=j-7.5;if(Math.abs(Math.abs(dx)-7)<.6&&Math.abs(dy)<5.5||Math.abs(Math.abs(dy)-5)<.6&&Math.abs(dx)<7)return C.wn[sd<0?4:3];
     const st=Math.abs(dx)+Math.abs(dy)*1.4<3.2||Math.abs(dx)<.6&&Math.abs(dy)<4.2||Math.abs(dy)<.6&&Math.abs(dx)<4.2;if(st&&Math.abs(dx)<7&&Math.abs(dy)<5)return shade(C.mp,.8-dy*.05,i,j,0);}
   return shade(C.wn,.55-x/80-j*.02+((i*5+j)%9===0?-.12:0),i,j,.3);});
  /* the chessboard top in perspective: three ranks of squares, each rank two cells deep, narrowing away from you; a brass front edge */
  for(let r=0;r<3;r++)for(let d=0;d<2;d++){const y=-23+r*2+d,inset=(2-r)*1.5+(1-d)*.7,x0=-27+inset,x1=27-inset,n=10,sw=(x1-x0)/n;
   for(let i=Math.ceil(x0);i<Math.floor(x1);i++){const k=Math.floor((i+.5-x0)/sw),dk=(k+r)%2;put(G,i,y,dk?(d?C.wn[2]:C.wn[3]):(d?C.mp[1]:C.mp[2]));}
   put(G,Math.ceil(x0)-1,y,C.wn[1]);put(G,Math.floor(x1),y,C.wn[1]);}
  for(let i=-28;i<28;i++)put(G,i,-17,shade(C.br,.75,i,-17,0));/* a keyhole plate over each side panel */for(const x of[-19,18]){put(G,x,-16,C.br[4]);put(G,x,-15,C.br[2]);}});
 /* two pieces left on the board: a white pawn and a black king */
 part(G,G=>{const W=['#a8989e','#d4cacc','#f2ecee','#ffffff'];['.ww.','wwws','wwws','.ws.','.ws.','wwws','WwwsS'].forEach((r,j)=>{for(let i=0;i<r.length;i++){const q='sSwW'.indexOf(r[i]);if(q>=0)put(G,-23+i+(j===6?-0:0),-30+j,W[q===0?1:q]);}});});
 part(G,G=>{const B=['#0a0a14','#241e32','#463e58'];rect(G,20,-28,3,4,(i,j)=>shade(B,.7-i*.25,i,j,0));rect(G,19,-24,5,1,(i,j)=>shade(B,.6-i*.1,i,j,0));put(G,21,-29,C.br[3]);put(G,21,-30,C.br[4]);put(G,20,-30,C.br[3]);put(G,22,-30,C.br[3]);put(G,21,-31,C.br[4]);});
 /* the door in the middle: closed, then swinging open on its left hinge (each stage drawn), the dark inside with its secret */
 part(G,G=>{const x0=-8,x1=8,y0=-15,y1=-4;
  if(dr>0){rect(G,x0,y0,x1-x0,y1-y0,(i,j)=>shade(['#06040a','#100a14','#1a1420'],.3+j*.05,i,j,0));
   /* the wheel and the mouse in its wig */const m=o.mouse||0;/* a brass running wheel: rim, axle, four spokes at the angle for this frame */disc(G,0,-9.5,5.4,(i,j,u,v)=>{const rr=Math.hypot(u,v),a=Math.atan2(v,u)-m*Math.PI/8;if(rr>.8)return shade(C.br,.6-v*.3,i,j,0);if(rr<.18)return C.br[3];if(Math.abs(Math.sin(2*a))<.22/Math.max(rr,.2))return C.br[1];return null;});
   if(m<6)mouseOn(G,m);}
  const ow=[16,11,6,2][dr];rect(G,x0,y0,ow,y1-y0,(i,j,w,h)=>{const ed=i===0||i===w-1||j===0||j===h-1;if(ed)return C.wn[4];return shade(C.wn,.5+(dr?-.15:0)-i*.01,i,j,.2);});
  if(dr<2){put(G,x0+ow-3,y0+5,C.br[4]);put(G,x0+ow-3,y0+6,C.br[2]);}
  });
 return bake(G);});}
/* ---- his right hand, seen from the back: a gold cuff, the porcelain palm, four fingers curled down round the fruit (grip) or spread open (open) ---- */
function hand(o={}){const ps=o.pose||'grip';return memo(M,'h'+ps,()=>{const G=grid(20,18,10,5);
 part(G,G=>{rect(G,-3,-5,6,2,(i,j)=>shade(C.br,.8-i*.1-j*.2,i,j,0));rect(G,-2,-3,4,1,C.lace[1]);});
 part(G,G=>{ell(G,0,0,3.2,2.2,(i,j,u,v)=>shade(C.pc,.8-v*.3-u*.2,i,j,0));
  if(ps==='grip'){for(let k=0;k<4;k++){const x=-3+k*2;rect(G,x,1,1,k===0||k===3?3:4,(i,j)=>shade(C.pc,.75-j*.12-(k-1.5)*.05,i,j,0));}
   rect(G,3,-1,2,2,(i,j)=>shade(C.pc,.7-i*.2,i,j,0));}
  else{for(const[a,b,c2,d]of[[-2.5,1,-5.5,4],[-1,1.5,-2,5.5],[1,1.5,2,5.5],[2.5,1,5.5,4]])line(G,a,b,c2,d,C.pc[3]);rect(G,3,-2,2,1,C.pc[3]);put(G,5,-3,C.pc[3]);}});
 /* the knuckle lines between the fingers */
 if(ps==='grip')part(G,G=>{for(let k=0;k<3;k++)put(G,-2+k*2,1,C.pc[1]);},{ol:null});
 return bake(G);});}
/* ---- the scissor arm: brass links crossing in diamonds from (x0,y0) to (x1,y1), drawn on the grid every frame.
   Fixed links: folded up it is a stack of tall diamonds, run out it flattens, as real lazy tongs do. A one-cell line, outlined, bright pivots ---- */
function tongs(c,x0,y0,x1,y1,Q){const n=8,link=8*Q,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,px=-uy,py=ux,seg=L/n,w=Math.sqrt(Math.max(Q*Q*.6,link*link/4-seg*seg/4));
 const P=(t,s)=>[x0+dx*t+px*w*s,y0+dy*t+py*w*s],cells=new Map(),add=(x,y,col,z)=>{const k=Math.round(x/Q)+','+Math.round(y/Q),o=cells.get(k);if(!o||o.z<=z)cells.set(k,{col,z});};
 const seg2=(a,b,col,z)=>{const m=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/(Q*.5)));for(let k=0;k<=m;k++)add(a[0]+(b[0]-a[0])*k/m,a[1]+(b[1]-a[1])*k/m,col,z);};
 for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,a=k===0?[x0,y0]:P(t0,1),b=k===0?[x0,y0]:P(t0,-1),e=k===n-1?[x1,y1]:P(t1,-1),f=k===n-1?[x1,y1]:P(t1,1);seg2(a,e,C.br[3],1);seg2(b,f,C.br[2],2);}
 for(let k=1;k<n;k++){for(const s of[1,-1]){const[x,y]=P(k/n,s);add(x,y,C.br[5],3);}const[x,y]=P((k-.5)/n,0);add(x,y,C.br[1],4);}
 c.fillStyle=C.k;for(const k of cells.keys()){const[i,j]=k.split(',').map(Number);c.fillRect((i-1)*Q,j*Q,Q*3,Q);c.fillRect(i*Q,(j-1)*Q,Q,Q*3);}
 for(const[k,o]of cells){const[i,j]=k.split(',').map(Number);c.fillStyle=o.col;c.fillRect(i*Q,j*Q,Q,Q);}}
root.GM={C,body,cab,hand,mouse,MOUSE,tongs,gear,wig};
})(Z);
const GM=Z.GM;
/* The jar scene. It adds the arena (ARENA.B_rival), the scene (FXS.B_rival) and FXBD.rival (4.6 s defeat).
   Who he is: a two-hundred-year-old porcelain chess automaton in a green brocade coat and a powdered wig, sat behind an inlaid walnut chess cabinet
   in a candlelit exhibition salon. He does not fight you. He plays against you, in your own jar.
   His rule (a race): every 3rd fruit you drop, he drops one of his own: a Black fruit, lacquered ebony with a gold crown, the size of the fruit you
   just dropped, aimed at his own Black fruit of that size if he can reach one, else between your best pair to block it. Two Black fruit merging score
   their new size for HIM (his bar under yours, 15 wins). Merge a fruit of yours into a Black one and the new fruit is yours, but the merge scores
   nothing. If his bar fills before yours, the run ends. Phase 2 (CHECK.): every drop, and a Black merge turns up to 3 smaller fruit of yours
   touching the new one Black (they flip, like Othello).
   The secret: when he is beaten his gears jam, his head drops and the cabinet door swings open: a mouse in a powdered wig was running a wheel inside. It climbs up him and sits on his bald head.
   Live state (engine fxLv): B_rival:{p,ph,done,on,hx,hy,hr,mv,nl,his,hisT,cap}
     mv   his move in progress: {x,y,l,t} (t seconds since he started to reach; he lets go at MV_T) or null
     nl   the size of the Black fruit he holds ready when his move is next, or null; his, hisT his score and his target
   Events: fx.ev('gmove',{x,l}) he starts a move; gpass{l} he has nowhere to play; gmate{} his bar is full; fx.ev('gdrop',{x,y,l}) he lets go; fx.ev('gscore',{x,y,l,pts}) two Black fruit merged;
     fx.ev('gcap',{x,y,l}) you took a Black fruit; fx.ev('gflip',{p:[[x,y,r],...]}) fruit turned Black; fx.ev('gshed',{p}) beaten, they turn back.
   Art: every pose is a whole drawn cell map from GM (grandmaster.js), cached, drawn with one blit at a grid-snapped spot. The scissor arm is drawn on
   the boss grid each frame from his elbow to his hand. The salon is one cached picture per size; the candle flames are three drawn frames. */
(function(){
if(typeof FXS==='undefined'||typeof GM==='undefined'||typeof NBK==='undefined')return;
ARENA.B_rival={sky:['#1a0a12','#3a1420'],gr:'#2a1410',wx:'dust',wn:.15,wc:['#ffe0a0','#c89a5a'],dk:.15,jar:['#ffd080',.05],vg:.45};
if(typeof FXBD!=='undefined')FXBD.rival=4.6;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},hs=NBK.hs,K=NBK,C=GM.C,MV_T=.75;
const sfx=n=>{if(typeof snd==='function'&&typeof SFX!=='undefined'&&SFX[n])snd(n);};
const SAY={move:['MY MOVE.','EN PRISE.','HMM. HERE.','I THINK... THERE.'],score:['MATE IN 3.','AS PLANNED.','EXCELLENT.','BOOK MOVE.'],cap:['A BLUNDER?!','...HM.','I SAW THAT.','TOUCHÉ.'],flip:['YOURS? MINE.','CHECK.','THE TIDE TURNS.'],pass:['I PASS.','NO GOOD SQUARE.']};
/* where the parts of him sit, in cells from the anchor (the middle of the jar, on the rim) */
const ELB=[18.5,-28.5],REST=[40,-24];
/* ebony, dark to light, and the same with gold in it for a gold fruit; the crown */
const hx3=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),EB=['#0a0610','#0e0a16','#1a1424','#2a2338','#3a3150','#4d4266','#6a5e86'].map(hx3),EBG=['#0c0812','#1a1218','#2c1e18','#46301c','#6a4a1e','#946a24','#c89a3a'].map(hx3);
/* the mouse's way out: [seconds after he is beaten, x, y] in cells from the anchor: door, board, shoulder, the top of his head */
const MP=[[.95,0,-5],[1.2,-11,-19],[1.5,-14,-38],[1.85,-1,-55]];
const CRW=['.k.k.k.','kYkWkYk','kGYWYgk','kGRWRgk','.kkkkk.'],CRC={k:'#0a0610',Y:'#f6dc78',W:'#fff6c8',G:'#dcae3e',g:'#b07a22',R:'#c0405a'};
FXS.B_rival={
 lay(g){const Q=fxBP(g),x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/((typeof BSKYB!=='undefined'?BSKYB.rival:1)*W+H-l0)),
   sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,pc=Math.ceil(fxPad(g,z)/Q),ox=Math.floor(sl/Q)-2-pc,oy=Math.floor(st/Q)-2,cw=Math.ceil(sr/Q)+2+pc-ox,rh=Math.round(rim/Q)-oy,rb=Math.ceil((g.H+12)/Q)-oy;
  return{Q,x0,rim,z,sl,sr,st,pc,ox,oy,cw,rh,rb,hud:Math.ceil((st+84/z)/Q)-oy,k:g.W+'x'+g.H+':'+Q+':'+ox+':'+oy+':'+rh};}, /* the room covers the whole screen at the boss zoom: ox, oy = its first cell, cw by rh cells down to the rim, hud = the row where the two score bars end */
 /* ---- the salon: an oxblood damask wall, walnut wainscot, a velvet valance with gold fringe, two tall gilt mirrors, the candelabra stands ---- */
 salon(g){const F=FXS.B_rival,Y=F.lay(g);if(F.S0&&F.S0.k===Y.k)return F.S0;const Q=Y.Q,cw=Y.cw,RIM=Y.rh,VT=Math.max(0,Y.hud-8),G=K.grid(cw,Y.rb,0,0),cx=Math.round(Y.x0/Q)-Y.ox;
  const WALL=['#1e060c','#2e0a14','#42101c','#5a1a24'],DM=['#4a1420','#6a2230'];
  /* below the rim, in the strips beside the jar: the last of the wainscot, a skirting board, then the hall's floor, a chessboard of dark marble whose squares grow toward you */
  K.part(G,G=>{const sk=RIM+12;for(let j=RIM;j<Y.rb;j++)for(let i=0;i<cw;i++){const x=i-cx;let col;if(j<sk){const px=((x%14)+14)%14;col=px===1||px===12?C.wn[2]:K.shade(C.wn,.34-(j-RIM)*.006+(hs(i,j)<.12?-.1:0),i,j,.3);}
    else if(j<sk+4)col=j===sk?C.br[1]:j===sk+3?C.wn[0]:C.wn[1];
    else{const d=j-sk-4,v=(d+14)/14,r=Math.floor(Math.log(v)*5.2),sq=Math.floor(x/(7*v)+.5),e=Math.floor(Math.log((d+15)/14)*5.2)!==r;col=(((sq+r)%2)+2)%2?(e?'#4a2a34':K.shade(['#4e2e36','#5e3a40','#6e4a4a'],.5+hs(sq,r)*.3-.15,i,j,.4)):(e?'#120810':K.shade(['#140a12','#1c0e18','#26141e'],.5+hs(r,sq)*.3-.15,i,j,.4));}
    K.put(G,i,j,col);}},{ol:null});
  /* the wall: a damask of gold-edged diamonds with a fleur in each */
  K.part(G,G=>{K.rect(G,0,0,cw,RIM,(i,j)=>{const x=i-cx,y=j,a=((x+y)%12+12)%12,b=((x-y)%12+12)%12,edge=a===0||b===0;if(edge)return (i+j)%2?DM[1]:DM[0];
    const u=((x+y)%12+12)%12-6,v=((x-y)%12+12)%12-6,fl=Math.abs(u)+Math.abs(v)<3&&(u===0||v===0||Math.abs(u)+Math.abs(v)<2);if(fl)return DM[0];
    return K.shade(WALL,.62-Math.min(Math.abs(x),72)/180-(y<20?(20-y)*.02:0),i,j,.5);});},{ol:null});
  /* the wainscot: walnut panels from the rim up, a dado rail with gold beading */
  K.part(G,G=>{const top=RIM-26;K.rect(G,0,top,cw,RIM-top,(i,j)=>{const x=i-cx;if(j===0||j===1)return j?C.br[2]:C.wn[4];const px=((x%14)+14)%14,py=j-3;
    if((px===1||px===12)&&py>0&&py<20||(py===1||py===20)&&px>0&&px<13)return C.wn[3];if((px===2||py===2)&&px>0&&px<13&&py>0&&py<20)return C.wn[0];return K.shade(C.wn,.48-j*.008+(hs(i,j)<.12?-.12:0),i,j,.3);});},{ol:null});
  /* the candelabra stands: tall brass columns on clawed feet, three arms each (flames drawn live) */
  for(const sd of[-1,1]){const sx=cx+sd*39;K.part(G,G=>{K.rect(G,sx-1,RIM-32,2,30,(i,j)=>K.shade(C.br,.7-i*.35+(j%6===0?.15:0),i,j,0));K.ell(G,sx,RIM-2,4,1.6,(i,j,u,v)=>K.shade(C.br,.6-v*.4,i,j,0));
    for(const k of[-1,0,1]){if(k){K.line(G,sx,RIM-32,sx+k*4,RIM-35,C.br[3]);K.line(G,sx+k*4,RIM-35,sx+k*4,RIM-38,C.br[2]);}K.rect(G,sx+k*4-1,RIM-(k?41:43),2,3,(i,j)=>i?'#d8d0c0':'#fffaf0');K.rect(G,sx+k*4-2,RIM-(k?38:40),4,1,C.br[3]);}},{ol:'#1a0a04'});}
  /* the velvet valance along the top: deep folds, scalloped hem, gold fringe and two tassels */
  K.part(G,G=>{const V=['#2a040e','#4a0a1a','#6e1426','#94203a'];for(let i=0;i<cw;i++){const fold=Math.sin(i*.52),hem=VT+11+Math.round(2.2*Math.abs(Math.sin(i*Math.PI/12)));for(let j=0;j<hem;j++)K.put(G,i,j,K.shade(V,.5+fold*.28-Math.max(0,j-VT)*.02,i,j,.3));
    for(let j=hem;j<hem+2;j++)K.put(G,i,j,(i+j)%2?C.br[3]:C.br[1]);if(i%3===0)K.put(G,i,hem+2,C.br[2]);}
   for(const sd of[-1,1]){const tx=cx+sd*24;K.rect(G,tx,VT+13,1,6,()=>C.br[2]);K.ell(G,tx+.5,VT+20,1.6,2.4,(i,j,u,v)=>K.shade(C.br,.75-v*.3-u*.2,i,j,0));}},{ol:null});
  /* landscape: the salon goes on past its curtains, a bay at a time: a gilt frame with one of his chessmen painted in it, a brass sconce between the bays */
  if(Y.pc){const M={K:['....#....','...###...','....#....','..#####..','.#######.','.#######.','..#####..','...###...','...###...','..#####..','.#######.','#########'],Q:['#...#...#','##.###.##','.#######.','.#######.','..#####..','...###...','...###...','...###...','..#####..','..#####..','.#######.','#########'],N:['...##....','..#####..','.#######.','####.####','######.##','##.#####.','...#####.','..#####..','..#####..','..######.','.#######.','#########'],B:['....#....','...###...','..##.##..','..#.###..','..#####..','...###...','....#....','...###...','...###...','..#####..','.#######.','#########']};
   for(const sd of[-1,1])for(let b=0;b*34<Y.pc+10;b++){const e=sd<0?Y.pc:cw-Y.pc,fx=Math.round(e+sd*(20+b*34)),fy=Math.round((VT+16+RIM-28)/2),W2=11,H2=14,m=M['QNKB'[(b*2+(sd>0?1:0)+(b>>1))%4]],wh=(b+(sd>0?1:0))%2;
    K.part(G,G=>{K.rect(G,fx-W2,fy-H2,W2*2+1,H2*2+1,(i,j)=>{const q=Math.min(i,j,W2*2-i,H2*2-j);if(q<3)return K.shade(C.br,(q===1?.95:q?.35:.6)-((i>W2*2-3||j>H2*2-3)?.22:0),i,j,0);if(q===3)return'#0c0408';
       const v=Math.hypot((i-W2)/9,(j-H2)/12);return K.shade(wh?['#101a18','#1a2c26','#284036']:['#1a1010','#2c1c16','#40291e'],.85-v*.7,i,j,.5);});
      m.forEach((r,j)=>{for(let i=0;i<9;i++)if(r[i]==='#')K.put(G,fx-4+i,fy-5+j,K.shade(wh?['#8a7a60','#c8b890','#ece0c0','#fffaf0']:['#1c0e12','#3a1e24','#5c343a','#86545a'],.85-i*.075-j*.01,i,j,.2));});
      K.rect(G,fx-6,fy+7,13,1,()=>wh?'#0e1614':'#140a0a');K.rect(G,fx-3,fy+H2-1,7,1,()=>C.br[1]);},{ol:'#120408'});
    K.part(G,G=>{K.line(G,fx,fy-H2-5,fx-5,fy-H2-1,C.br[1]);K.line(G,fx,fy-H2-5,fx+5,fy-H2-1,C.br[1]);K.put(G,fx,fy-H2-6,C.br[3]);},{ol:null});
    const sx=fx+sd*17,sy=fy+2;K.part(G,G=>{K.rect(G,sx-1,sy,3,9,(i,j)=>K.shade(C.br,.8-i*.25-j*.03,i,j,0));K.rect(G,sx-4,sy+2,9,1,()=>C.br[2]);for(const q of[-4,4]){K.rect(G,sx+q,sy-2,1,4,()=>'#f0e8d8');K.put(G,sx+q,sy-3,'#ffc840');K.put(G,sx+q,sy-4,'#ff8a20');}},{ol:'#1a0a04'});}}
  /* side curtains: heavy velvet drapes down both edges, tied back with gold cord */
  for(const sd of[-1,1])K.part(G,G=>{const V=['#2a040e','#4a0a1a','#6e1426','#94203a','#b03048'];for(let j=VT+6;j<RIM+18;j++){const tie=RIM-38,w=j<tie?11-Math.round((j-VT-6)/(tie-VT-6)*4):7+Math.round(Math.min(5,(j-tie)*.25))+(j>RIM+15?2:0);for(let i=0;i<w;i++){const x=sd<0?Y.pc+i:cw-1-Y.pc-i,fold=Math.sin(i*1.1+j*.04);K.put(G,x,j,K.shade(V,.48+fold*.3-i*.01,x,j,.3));}
    if(j===RIM+16||j===RIM+17)for(let i=0;i<w;i++){const x=sd<0?Y.pc+i:cw-1-Y.pc-i;K.put(G,x,j,(i+j)%2?C.br[2]:C.br[1]);}if(j===tie||j===tie+1)for(let i=0;i<w+1;i++){const x=sd<0?Y.pc+i:cw-1-Y.pc-i;K.put(G,x,j,(i+j)%2?C.br[3]:C.br[2]);}}},{ol:'#14020a'});
  const b=K.bake(G);b.k=Y.k;return F.S0=b;},
 /* a candle flame: three drawn frames, a dithered warm halo round it */
 flame(c,x,y,f,Q,dim){const F=[[[0,-3],[0,-2],[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0]],[[1,-3],[0,-2],[1,-2],[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0]],[[0,-4],[0,-3],[0,-2],[-1,-1],[0,-1],[-1,0],[0,0],[1,0]]][((f%3)+3)%3];
  if(!dim){c.fillStyle='#ffcc6618';for(let j=-6;j<=3;j++)for(let i=-5;i<=5;i++){const d=i*i+j*j*1.3;if(d<30&&(i+j)%2===0)c.fillRect(x+i*Q,y+j*Q,Q,Q);}}
  for(const[a,b]of F){const core=b>-2&&Math.abs(a)<1;c.fillStyle=dim?'#6a3a1a':core?'#fff8d0':b<-1?'#ff8a20':'#ffc840';c.fillRect(x+a*Q,y+b*Q,Q,Q);}},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_rival,Y=F.lay(g),Q=Y.Q,dead=s.dnt!=null,p2=s.p2t!=null;
  if(!s.tx){s.tx=[];s.pt=[];s.blink=3;s.tap=0;s.say=0;s.lk=0;s.hx=Y.x0+REST[0]*Q;s.hy=Y.rim+REST[1]*Q;s.gf=0;s.kf=0;s.cs=0;s.ca=0;s.cb=4;s.op=0;s.mx=0;s.mt=0;s.mT=2;}
  const a=s.age;
  /* the intro: dark and still, the key winds (tk tk tk), the gears start, the head lifts, the eyes snap open, a bow, the clock is pressed */
  s.lit=sm((a-.2)/1.6);s.wind=a<2.2?1:0;
  if(a<2.2){s.kf=Math.floor(a*6)%4;s.bow=a<1.6?3:a<1.9?2:1;s.eyes=a<1.9?'closed':'open';}else if(a<3.2){s.bow=a<2.7?(a<2.45?0:2):a<3?3:0;s.eyes=a>2.45&&a<3?'closed':'open';}
  else if(!dead){s.bow=0;}
  if(a>.3&&!s.i0){s.i0=1;s.tx.push({s:'tk tk tk',t:0,c:'#ffe0a0',sz:15});sfx('gmwind');}
  if(a>1.95&&!s.i1){s.i1=1;A.shakeJar(2,.15);s.tx=[{s:'*CLACK*',t:0,c:'#fff6c8',sz:17}];}
  if(a>3.2&&!s.i2){s.i2=1;s.tx=[{s:'YOUR MOVE.',t:0,c:'#ffe4a0',sz:22}];sfx('gmtap');s.cs=1;s.tap=.5;}
  /* the gears and the key keep turning while he is wound */
  if(!dead||s.dnt<1.1){s.gt=(s.gt||0)+dt*(p2?9:5);s.gf=Math.floor(s.gt)%4;if(!s.wind){s.kt=(s.kt||0)+dt*1.5;s.kf=Math.floor(s.kt)%4;}}
  /* he never sits still: the cabinet glides along the rim on its castors. Before his move he rolls toward where he will play; between moves he
     rolls to a new spot every few seconds, leaning forward over the board, a hand raised, as if he is thinking it over */
  if(!dead&&a>4&&!s.wn){if(l&&l.mv)s.mt=cl(Math.round((l.mv.x-Y.x0)/Q*.35),-20,20);else{s.mT-=dt;if(s.mT<=0){s.mT=(p2?3:5)+Math.random()*3;let n;do{n=Math.round((Math.random()*2-1)*16);}while(Math.abs(n-s.mt)<6);s.mt=n;}}}
  if(s.wn!=null)s.mt=0;
  {const v=s.mt-s.mx,sp=(p2?15:9)*dt;s.roll=Math.abs(v)>.4&&!dead;s.mx+=cl(v,-sp,sp);}
  if(a>3.2&&!dead&&s.wn==null)s.bow=s.roll||(l&&l.mv)?1:0;
  /* he wins: his bar is full before yours. CHECKMATE: his eyes burn, he sweeps his arm across your jar, then a deep bow */
  if(l&&l.won&&s.wn==null&&!dead){s.wn=0;s.tx=[{s:'CHECKMATE.',t:0,c:'#ff4a3a',sz:30,lf:2.2}];A.shakeJar(6,.5);s.hot=1;}
  if(s.wn!=null){s.wn+=dt;const w=s.wn;s.bow=w<2.2?0:w<2.5?2:3;s.jaw=w<1.6?1:0;if(w>2.6&&!s.w1){s.w1=1;s.tx.push({s:'GOOD GAME.',t:0,c:'#ffe4a0',sz:22,lf:2});}
   if(w>.3&&w<1.7&&Math.random()<dt*20)s.pt.push({x:s.hx,y:s.hy+4*Q,vx:(Math.random()-.5)*60,vy:-40-Math.random()*60,t:0,c:Math.random()<.5?'#fff6c8':'#ffb040',sp:1});}
  /* his eyes follow the fruit you hold, a blink now and then */
  if(l&&l.hx!=null&&!dead)s.lk=ez(s.lk,cl((l.hx-Y.x0)/(g.W*.35),-1,1),5,dt);s.blink-=dt;if(s.blink<-.12)s.blink=2.5+Math.random()*3;
  /* idle: he drums the cabinet with his left fingers now and then */
  if(a>4&&!dead&&!s.tap&&Math.random()<dt*.18)s.tap=1.1;if(s.tap)s.tap=Math.max(0,s.tap-dt);
  /* the clock hands tick on the side that is running */
  s.ct=(s.ct||0)+dt*2;if(Math.floor(s.ct)!==s.ctl){s.ctl=Math.floor(s.ct);if(s.cs)s.cb=(s.cb+1)%8;else s.ca=(s.ca+1)%8;}
  /* his move: the hand runs out on the scissor arm to the spot, opens, and comes home */
  let tx=Y.x0+(REST[0]+s.mx)*Q,ty=Y.rim+REST[1]*Q+Math.round(Math.sin(a*1.7)*.6)*Q,op=0;
  if(s.wn!=null){const u=sm((s.wn-.3)/1.3);if(s.wn>.3&&s.wn<1.8){tx=g.L+20*Q+(g.R-g.L-40*Q)*u;ty=Y.rim+30*Q;op=1;}}
  if(l&&l.mv&&!dead){const m=l.mv,u=sm(m.t/MV_T);const hy=m.y-Q*5-m.r*.5;tx=tx+(m.x-tx)*u;ty=ty+(hy-ty)*u;op=m.t>MV_T?1:0;}
  if(dead){op=1;ty=Y.rim+(REST[1]+14)*Q;tx=Y.x0+(REST[0]-4)*Q;}
  const fast=(l&&l.mv)||(s.wn!=null&&s.wn<1.8);s.hx=ez(s.hx,tx,fast?14:6,dt);s.hy=ez(s.hy,ty,fast?14:6,dt);s.op=op;
  /* phase 2: CHECK. his right eye goes red, sparks from the chest */
  if(p2&&!s.h2){s.h2=1;s.tx=[{s:'CHECK.',t:0,c:'#ff4a3a',sz:28}];s.say=2;A.shakeJar(4,.3);s.tap=.6;}
  s.hot=(p2||s.wn!=null)&&!dead;if(s.hot&&Math.random()<dt*3)s.pt.push({x:Y.x0+(8+s.mx+Math.random()*4)*Q,y:Y.rim-28*Q,vx:(Math.random()-.3)*80,vy:-60-Math.random()*60,t:0,c:Math.random()<.5?'#fff6c8':'#ffb040',sp:1});
  /* beaten: the gears jam and spit, the head drops, the jaw falls, the door creaks open on a mouse in a wig */
  if(dead){const d=s.dnt;if(!s.d0){s.d0=1;s.tx=[{s:'CHECK-',t:0,c:'#ffe4a0',sz:22}];sfx('gmjam');A.shakeJar(5,.4);for(let k=0;k<14;k++)s.pt.push({x:Y.x0+(9+s.mx)*Q,y:Y.rim-28*Q,vx:(Math.random()-.5)*160,vy:-40-Math.random()*120,t:0,c:k%2?'#fff6c8':'#ffb040',sp:1});}
   if(d>.5&&!s.d1){s.d1=1;s.tx=[{s:'...MATE?',t:0,c:'#c8b8a8',sz:18}];}
   if(d>2.2&&!s.d2){s.d2=1;sfx('gmsq');s.tx=[{s:'squeak.',t:0,c:'#ffb0c0',sz:17}];}}
  /* text and sparks */
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<(q.lf||1.6));for(const p of s.pt){p.t+=dt;p.vy+=300*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}s.pt=s.pt.filter(p=>p.t<.9);
  if(s.say>0)s.say-=dt;if(s.jaw>0)s.jaw-=dt;if(s.shock>0)s.shock-=dt;},
 ev(s,n,o,A,g){const F=FXS.B_rival,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;
  if(n==='gshed'){for(const[x,y,r]of o.p)for(let k=0;k<5;k++){const a=Math.random()*6.3;s.pt.push({x:x+Math.cos(a)*r*.8,y:y+Math.sin(a)*r*.8,vx:Math.cos(a)*40,vy:-30-Math.random()*40,t:Math.random()*.3,c:k%2?'#dcae3e':'#1a1020',sp:1});}return;}
  if(s.dnt!=null)return;const pick=a=>a[Math.floor(Math.random()*a.length)],say=(k,c)=>{if(s.say>0)return;s.say=2.2;s.tx=[{s:pick(SAY[k]),t:0,c:c||'#ffe4a0',sz:18}];};
  if(n==='gmove'){say('move');}
  else if(n==='gpass'){s.say=0;say('pass');}
  else if(n==='gdrop'){s.cs=s.cs?0:1;s.tap=.5;}
  else if(n==='gscore'){s.jaw=1.2;s.say=0;say('score');for(let k=0;k<6;k++)s.pt.push({x:Y.x0+(9+s.mx)*Q,y:Y.rim-28*Q,vx:(Math.random()-.5)*120,vy:-60-Math.random()*80,t:0,c:'#fff6c8',sp:1});}
  else if(n==='gcap'){s.shock=1;s.say=0;say('cap','#ffb0a0');A.shakeJar(2,.15);}
  else if(n==='gflip'){s.say=0;say('flip','#ff6a5a');s.jaw=.8;}
  else if(n==='drop'){s.tap=s.tap||0;}},
 /* the room and him: everything behind the jar */
 bg(c,g,s,t){const F=FXS.B_rival,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;const S=F.salon(g),dead=s.dnt!=null,d=s.dnt||0,ff=Math.floor(t*8);
  const qn=fxQn();if(!qn)K.draw(c,S,Y.ox*Q,Y.oy*Q,Q);
  /* the room darkens to the candles before he wakes */
  if(s.lit<1&&!qn){c.globalAlpha=(1-s.lit)*.7;c.fillStyle='#0a0408';c.fillRect(-4*g.W,Y.st-20,g.W*9,g.H-Y.st+40);c.globalAlpha=1;}
  const cx=Math.round(Y.x0/Q);if(!qn)for(const sd of[-1,1])for(const k of[-1,0,1]){const lit=s.age>.4+(sd+1)*.25+(k+1)*.12;F.flame(c,(cx+sd*39+k*4)*Q-Q*.0,Y.rim-(k?42:44)*Q,ff+k+sd,Q,!lit);}
  /* the automaton: body behind the cabinet; head, eyes, jaw and arm from his state */
  const sl=dead?(d<.5?1:2):0,jaw=dead?(d>.5?2:1):(s.jaw>0?1:s.shock>0?1:0);
  const eyes=dead?(d>.3?'dead':'check'):s.wn!=null&&s.wn<2.2?'check':s.blink<0?'closed':s.shock>0?'check':(s.eyes||'open');
  const lh=dead?'limp':(s.age<3.2&&s.age>2.4)||s.roll||(s.wn!=null&&s.wn>.2&&s.wn<2)?'gest':s.tap>0?(Math.floor(s.tap*8)%2?'tap':'tap2'):'rest';
  const b=GM.body({eyes,look:dead?0:Math.round(s.lk*2)/2,jaw,bow:dead?0:(s.bow||0),gear:s.gf,key:s.kf,lh,hot:s.hot?1:0,slump:sl,wig:dead&&d>.7?1:0,sp:s.hot&&Math.floor(t*10)%3===0?1:0});
  const mx=fq(s.mx*Q,Q);K.draw(c,b,Y.x0+mx,Y.rim,Q);
  /* beaten: his wig pops off with the jolt and sails away over the candles, down behind the jar */
  if(dead&&d>.7&&d<1.7){const u=cl((d-.7)/.9,0,1),wx=Y.x0+mx+(-44*u)*Q,wy=Y.rim+(-48.5+(48.5+14)*u*u-16*Math.sin(u*Math.PI))*Q;K.draw(c,GM.wig(),fq(wx,Q),fq(wy,Q),Q);}
  /* the cabinet in front of him, the door swinging open once he is beaten: the mouse stops its wheel, looks at you, hops out, runs up his sleeve and sits on his bald head (Jar cleared covers the cabinet 1.1 s in, so the end of the joke plays above it) */
  const door=dead?(d<.25?0:d<.35?1:d<.45?2:3):0,mouse=d<.7?Math.floor(t*10)%4:d<.95?4:6;
  K.draw(c,GM.cab({door,mouse}),Y.x0+mx,Y.rim,Q);
  if(dead&&d>=.95){let i=0;while(i<MP.length-2&&d>=MP[i+1][0])i++;const[t0,ax,ay]=MP[i],[t1,bx,by]=MP[i+1],u=Math.floor(cl((d-t0)/(t1-t0),0,1)*6)/6,up=d>=MP[MP.length-1][0];
   const x=up?bx:Math.round(ax+(bx-ax)*u),y=up?by:Math.round(ay+(by-ay)*u-Math.sin(u*Math.PI)*4);
   K.draw(c,GM.mouse(up?(d>2.8&&d<3.7?'shrug':'look'):'run'+Math.floor(d*12)%2,!up&&bx>ax),Y.x0+mx+x*Q,Y.rim+y*Q,Q);}
  if(!F.out(s,g))F.arm(c,g,s);},
 /* the scissor arm from his elbow, the hand, the fruit he holds ready. While he plays (or sweeps your jar) it reaches in over the rim, so it is drawn in front of the jar; at rest it hangs behind it */
 out(s,g){return !!(s.l&&s.l.mv)||s.wn!=null&&s.wn>.2&&s.wn<2.1||s.dnt==null&&s.hy>FXS.B_rival.lay(g).rim-9*fxBP(g);},
 arm(c,g,s){const F=FXS.B_rival,Y=F.lay(g),Q=Y.Q,l=s.l,dead=s.dnt!=null,ex=Y.x0+fq(s.mx*Q,Q)+ELB[0]*Q,ey=Y.rim+ELB[1]*Q,hx=fq(s.hx,Q),hy=fq(s.hy,Q),n=l?(l.mv?l.mv.s?null:l.mv.l:l.nl):null;
  GM.tongs(c,ex,ey,hx,hy-4*Q,Q);if(!dead&&!s.op&&n!=null&&s.age>3&&s.wn==null){const r=FRUIT[n][1]*g.W;F.black(c,hx,hy+5*Q+r*.5,r,n,Q);}K.draw(c,GM.hand({pose:s.op?'open':'grip'}),hx,hy,Q);},
 /* a Black fruit: the fruit's own drawing pressed into ebony (its light and dark parts keep their shape, so it still reads as that fruit), a gold rim catch-light and a gold crown.
    The lacquered fruit turns with the pile (a), the light and the crown stay upright. q = seconds since it turned Black: the lacquer wipes on from the top in four steps behind a gold line. Both pictures are cached per size */
 black(c,x,y,r,l,Q,a=0,q=9,gd=0){const F=FXS.B_rival;F.BK=F.BK||new Map();const k=l+':'+Math.round(r)+':'+Q+(gd?'g':'')+(typeof SPR!=='undefined'&&SPR[l]?'':'d')+(typeof LK!=='undefined'&&LK.fs?LK.fs.id||'':'');let b=F.BK.get(k);
  if(!b){const n=Math.ceil(r*2+Q*4),m=n/2,mk=()=>{const v=document.createElement('canvas');v.width=v.height=n;return[v,v.getContext('2d')];},[body,x1]=mk(),[top,x2]=mk();drawFruit(x1,m,m,r,l,'',gd);
   const im=x1.getImageData(0,0,n,n),d=im.data,R=gd?EBG:EB;const H=[];for(let p=0;p<d.length;p+=16)if(d[p+3]>200)H.push(d[p]*.3+d[p+1]*.59+d[p+2]*.11);H.sort((a,b)=>a-b);const lo=H[Math.floor(H.length*.04)]||0,hi=Math.max(lo+30,H[Math.floor(H.length*.97)]||255);for(let p=0;p<d.length;p+=4){if(!d[p+3])continue;const v=(d[p]*.3+d[p+1]*.59+d[p+2]*.11-lo)/(hi-lo),o=R[Math.max(0,Math.min(R.length-1,Math.floor(v*R.length)))];d[p]=o[0];d[p+1]=o[1];d[p+2]=o[2];}x1.putImageData(im,0,0);
   const P=Math.max(2,Math.round(Q*.75));for(let e=-2.5;e<=-1.2;e+=.18){x2.fillStyle='#e8c060';x2.fillRect(Math.round((m+Math.cos(e)*r*.8)/P)*P,Math.round((m+Math.sin(e)*r*.8)/P)*P,P,P);}
   /* the crown: three gold points on a jewelled band, a dark line all round so it reads on any fruit */const u=Math.max(2,Math.round(r/8.5)),ox=Math.round(m-u*3.5),oy=Math.round(m-u*2.5);
   CRW.forEach((w,j)=>{for(let i=0;i<w.length;i++){const h=CRC[w[i]];if(h){x2.fillStyle=h;x2.fillRect(ox+i*u,oy+j*u,u,u);}}});
   F.BK.set(k,b={body,top,m});if(F.BK.size>90)F.BK.delete(F.BK.keys().next().value);}
  c.save();if(q<.32){const h=Math.round(r*2*(Math.floor(q/.08)+1)/4);c.beginPath();c.rect(x-r-Q*2,y-r-Q*2,r*2+Q*4,h+Q*2);c.clip();}
  c.save();c.translate(x,y);if(a)c.rotate(a);c.drawImage(b.body,-b.m,-b.m);c.restore();c.drawImage(b.top,Math.round(x-b.m),Math.round(y-b.m));c.restore();
  if(q<.32){const h=r*2*(Math.floor(q/.08)+1)/4;c.fillStyle='#fff6c8';c.fillRect(fq(x-r,Q),fq(y-r+h,Q),fq(r*2,Q),Q);}},
 back(c,g,s,t){},
 /* over the fruit: the flip wipes and the sparks */
 front(c,g,s,t){const F=FXS.B_rival,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;if(F.out(s,g))F.arm(c,g,s);
  for(const p of s.pt){c.fillStyle=p.c;c.fillRect(fq(p.x,Q),fq(p.y,Q),Q,Q);}},
 top(c,g,s,t){const F=FXS.B_rival,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;const z=g.z||Y.z,top=g.H-g.H/z+104/z,lf=g.W/2-g.W/2/z;let k=0;
  /* what he says stands to the left of his wig, clear of the score bars, and follows him along the rim */
  for(const q of s.tx){const u=q.t,sz=q.sz*(u<.08?.7+u*3.7:1);c.font=`800 ${q.sz*FS}px ${FD}`;const w=c.measureText(q.s).width/2,x=q.y?Y.x0:Math.max(lf+w+6,Y.x0+fq((s.mx-13)*Q,Q)-w),y=(q.y||Math.max(top,Y.rim-52*Q)+k*26)-Math.min(8,u*30),al=u<(q.lf||1.6)-.4?1:Math.max(0,1-(u-(q.lf||1.6)+.4)*2.5);c.globalAlpha=al;
   for(const[ex,ey]of[[-2,0],[2,0],[0,-2],[0,2],[2,3]])T(c,q.s,x+ex,y+ey,sz,'#1a0608','center',FD);T(c,q.s,x,y,sz,q.c,'center',FD);k++;}c.globalAlpha=1;}
};
})();
/* ---------- nbmap.js (art/maps, 19 Dec 2026): helpers for the five new bosses' maps (Maestro, Weaver, Grandmaster, Portrait, Sky Whale). Load after map-kit.js and the bosses' sprite files (nb-kit.js first).
 The new bosses are drawn on their maps from their own sprite parts (not captured from their jar scenes), posed by the map on whole cycles, so every loop is seamless by construction.
 NBM.comp(parts) puts baked parts ({cv,w,h,ax,ay}) at their anchors on one canvas, one boss cell to one pixel.
 NBM.shrink(c,r) redraws a composed boss smaller (r = 4/5, 2/3, 4/7...) for bosses too big to stand at their true size: each map cell takes the colour that covers most of it,
  dark outline cells win close votes so thin outlines survive, and the silhouette is outlined again in the sprite's own outline colour. Every pose is shrunk once and cached.
 NBM.fr(key,fn) caches one finished frame. NBM.spr(k,cv,x,y,o) makes the map sprite object (x,y the origin on the map). ---------- */
/* ---- his sounds: clockwork, brass and porcelain ---- */
if(typeof SFX!=='undefined')Object.assign(SFX,{
 gmwind(){for(let i=0;i<9;i++){tone(900+(i%3)*120,.02,{type:'square',vol:.035,at:i*.14});noise(.02,{vol:.05,type:'bandpass',f:2600,q:3,at:i*.14});}noise(.05,{vol:.14,type:'bandpass',f:1300,q:1,at:1.62});tone(170,.12,{vol:.16,slide:.6,at:1.62});}, /* the key winds, then the gears catch */
 gmtap(){noise(.03,{vol:.13,type:'bandpass',f:1900,q:1.4});tone(620,.05,{type:'triangle',vol:.1,slide:.7});tone(1240,.18,{vol:.03,at:.03});}, /* a piece set down, the chess clock pressed */
 gmarm(){for(let i=0;i<7;i++)noise(.018,{vol:.055,type:'bandpass',f:2200+i*220,q:4,at:i*.07});tone(210,.45,{type:'sawtooth',vol:.02,slide:1.7});}, /* the scissor arm runs out, link by link */
 gmscore(){[392,494,587].forEach((f,i)=>{tone(f,.22,{type:'square',vol:.03,at:i*.07});tone(f/2,.24,{type:'triangle',vol:.08,at:i*.07});});}, /* a harpsichord step up: his point */
 gmcap(){tone(740,.07,{type:'triangle',vol:.1,slide:.8});noise(.06,{vol:.07,type:'highpass',f:4200});tone(1110,.16,{vol:.05,at:.06});}, /* lacquer chips off */
 gmflip(){for(let i=0;i<4;i++){noise(.025,{vol:.08,type:'bandpass',f:1500+i*260,q:2,at:i*.08});tone(330-i*40,.06,{type:'triangle',vol:.08,at:i*.08});}},
 gmwin(){[[196,0],[185,.28],[165,.56],[98,.9]].forEach(([f,at],i)=>{tone(f,i===3?1.4:.3,{type:'sawtooth',vol:.045,at});tone(f*1.5,i===3?1.2:.26,{type:'square',vol:.02,at});tone(f/2,i===3?1.4:.3,{type:'triangle',vol:.14,at});});noise(.4,{vol:.14,type:'lowpass',f:500,at:.9});}, /* checkmate */
 gmjam(){noise(.3,{vol:.14,type:'bandpass',f:900,f2:300,q:2});for(let i=0;i<8;i++)tone(520-i*52,.05,{type:'square',vol:.035,at:.08+i*(.05+i*.012)});tone(90,.4,{vol:.2,slide:.5,at:.9});}, /* the gears jam and run down */
 gmsq(){tone(2100,.07,{vol:.05,slide:1.4});tone(2500,.06,{vol:.04,slide:.8,at:.1});}});
if(typeof OVY!=='undefined')OVY.rival=98;
FXS.B_rival.GM=GM; /* the sprite sheet, for contact sheets and audits */
const NBM=(()=>{const C={},mem=(k,f)=>C[k]||(C[k]=f());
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
/* ---------- The Grandmaster's map (art/maps/grandmaster-map.js, 19 Dec 2026): The Palace Chess Garden at Dusk.
 A formal palace garden just after sunset, the sky violet over orange, the palace on the skyline with its windows lit, a row of cypresses, the evening star.
 Top terrace: a three-tier fountain (water falling bowl to bowl, rings spreading in the basin), clipped cone topiaries, a knot garden of low box hedge, a marble king on a plinth.
 Middle terrace: a giant lawn chessboard mown in two greens with a stone kerb, yew topiary pieces and marble pieces on it, and a stone knight that hops an L across it and back.
 The floor: a chequered marble terrace with the Grandmaster's cabinet on it, a little garden table with an unfinished game, lanterns, an urn of roses.
 The Grandmaster (grandmaster.js parts) sits behind his cabinet at 7/10 of his jar size. On the walk he is wound down, slumped, eyes shut.
 At the boss stop his wind-up key turns three times, his gears start, he sits up, opens his eyes, bows and says "Your move",
 then idles on a whole 8 s loop: gears and key turning, a glance at you, his left hand tapping the cabinet, a blink.
 Requires map-kit.js, nb-kit.js, grandmaster.js and nbmap.js. ---------- */
if(typeof MPF!=='undefined')MPF.rival=()=>{const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,signs,rock,bush,lamp,clouds}=MK;
const C={sky:['#262048','#33295a','#45316a','#5c3a72','#784474','#984c70','#b85a68','#d47060','#ea9060','#f6b468'],star:['#fff6d8','#ffd8a0'],
 pal:['#6a5684','#56466e','#43385a','#322a46'],win:['#ffe49a','#f8b860','#c88040'],cyp:['#3a4a52','#2c3a42','#202c34'],
 g1:['#7ea46a','#6a9058','#567a48','#43643a','#33502e'],g2:['#7aa066','#668c54','#527644','#406036','#304c2a'],g3:['#749a62','#608650','#4c7040','#3c5a34','#2c4628'],
 lawn:['#86b070','#5e8a4c'],box:['#3e6a36','#2e5428','#20401e'],yew:['#4a7a42','#386634','#2a5028','#1c3a1c'],
 stone:['#e8e2d4','#ccc4b2','#aaa290','#88806e','#665e50'],mb:['#f4f0e8','#d8d2c6','#2c2836','#3e3a4a'],water:['#d6f0ff','#9ccce8','#6aa4cc','#4a7aa4'],
 path:['#e0d4b8','#cabea0','#b0a486','#948a6e','#7a7058'],wood:['#a87048','#865634','#643e24','#462a18','#2e1c10'],
 iron:['#5a5868','#42404e','#2e2c38','#1e1c26'],lamp:['#fff2b0','#ffc860'],glow:['#c8c070','#a8b060','#8ca056'],
 rose:['#f06a7a','#c8445a','#902e44'],cl:['#f8c8a8','#e8a092','#c07c88','#8c5c7a'],gold:['#fff0a0','#f0c848','#c08a28','#7a5418'],bat:['#2a2236']};
const sp=sprs(),R=.7,OX=74,OY=150,ELB=[18.5,-28.5],HAND=[24,-31];
const LAMPS=[[61,48],[3,118],[22,150]];
/* the lawn chessboard: 7 by 7 squares of 4 cells, top left at (67,72) */
const BX=67,BY=72,SQ=4,sqC=(c,r)=>[BX+c*SQ+1.5,BY+r*SQ+3];
/* -------- still world -------- */
function palace(G){/* the palace across the park: wings, a pedimented centre under a dome, two corner pavilions, lit windows */
 const base=x=>mT(x)+1,pc=(x,y,lt)=>px(G,x,y,lt?C.pal[0]:C.pal[2]);ob(G);
 const blk=(x0,x1,h,lt)=>{for(let x=x0;x<=x1;x++)for(let y=base(x)-h;y<base(x);y++)px(G,x,y,y===base(x)-h?C.pal[0]:x===x0&&lt?C.pal[1]:C.pal[2]);};
 blk(44,95,6,1);blk(60,78,10,1);blk(46,52,8,1);blk(87,93,8,1);
 /* the pediment over the centre */for(let r=0;r<4;r++)for(let x=62+r*2;x<=76-r*2;x++)px(G,x,mT(69)+1-11-r,r===3||x===62+r*2?C.pal[0]:C.pal[1]);
 /* the dome and its lantern */{const cx=69,cy=mT(69)-13;for(let j=-5;j<=0;j++)for(let i=-6;i<=6;i++){if(i*i/36+j*j/25>1)continue;px(G,cx+i,cy+j-1,i<-2?C.pal[0]:i<2?C.pal[1]:C.pal[2]);}for(let y=cy-9;y<cy-5;y++)px(G,cx,y,C.pal[1]);px(G,cx,cy-10,C.gold[1]);}
 for(const cx of[49,90]){const cy=mT(cx)-8;for(let j=-3;j<=0;j++)for(let i=-3;i<=3;i++)if(i*i/9+j*j/9<=1)px(G,cx+i,cy+j-1,i<0?C.pal[0]:C.pal[1]);px(G,cx,cy-5,C.pal[1]);}
 ol(G,G.n,C.pal[3]);
 /* windows: two rows, a few still dark */for(let x=45;x<95;x+=2){const b=base(x);for(const r of[2,4]){if(x>59&&x<79&&r===4)continue;if(hs(x,r)<.22)continue;px(G,x,b-r-1,hs(x,r*3)>.5?C.win[0]:C.win[1]);}}
 for(let x=61;x<78;x+=3){const b=base(x);for(const r of[2,5]){px(G,x,b-r-1,C.win[r===5?1:0]);px(G,x,b-r,C.win[2]);}}
 /* the great door */px(G,69,base(69)-1,C.win[1]);px(G,69,base(69)-2,C.win[0]);}
function cypress(G,x,h){ob(G);const b=mT(x)+1;for(let j=0;j<h;j++){const w=Math.round(Math.sin(Math.min(1,(j+1)/(h*.35))*Math.PI/2)*(j<h*.2?1:2)*(1-Math.pow(j/h,3)*.6));for(let i=-w;i<=w;i++)px(G,x+i,b-h+j,i<0?C.cyp[0]:i===0?C.cyp[1]:C.cyp[2]);}ol(G,G.n,C.cyp[2]);}
/* a clipped cone of box on a terracotta pot */
function cone(G,x,y,h){ob(G);for(let j=0;j<h;j++){const w=Math.round((j+1)/h*2.6);for(let i=-w;i<=w;i++)px(G,x+i,y-3-h+j,i<=-w+1?C.yew[0]:i<1?C.yew[1]:C.yew[2]);}rect(G,x-2,y-3,5,3,(i,j)=>j===0?C.wood[0]:i>2?C.wood[2]:C.wood[1]);ol(G);}
/* a ball-on-ball topiary */
function balls(G,x,y){ob(G);ball(G,x,y-3,3,2.6,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]]);ball(G,x,y-8,2.2,2,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]]);ol(G);}
/* the knot garden: low box hedge in loops and diagonals, cut into the lawn by the terraces' tint (see world) */
const KNOT=(x,y)=>{if(x<2||x>17||y<34||y>45)return 0;const u=x-9.5,v=(y-39.5)*1.4;const d=Math.hypot(u,v);return Math.abs(d-6)<.7||Math.abs(Math.abs(u)-Math.abs(v))<.6&&d<6||(x===2||x===17||y===34||y===45);};
/* the marble king on its plinth */
function king(G,x,y){ob(G);rect(G,x-3,y-4,7,4,(i,j)=>j===0?C.stone[0]:i===0?C.stone[1]:i>4?C.stone[3]:C.stone[2]);ol(G);
 ob(G);const P=['..w..','.wwW.','..w..','.wwW.','wwwWW','.wwW.','.wwW.','.wwW.','..wW.','.wwW.','wwwWW'];grid(P,{w:C.mb[0],W:C.mb[1]},G,x-2,y-4-P.length);ol(G);}
/* the three-tier fountain: a basin with a stone rim, two bowls on a column (the water is in fx) */
const FX=80,FY=51;
function fountain(G){ob(G);for(let y=FY-5;y<=FY+3;y++)for(let x=FX-12;x<=FX+12;x++){const u=(x+.5-FX)/12,v=(y+.5-FY)/4.2,d=u*u+v*v;if(d>1)continue;px(G,x,y,d>.66?(v<-.2?C.stone[1]:v>.4?C.stone[3]:C.stone[2]):d>.5?C.water[2]:(x+y)%5===0?C.water[1]:C.water[2]);}
 for(let x=FX-12;x<=FX+12;x++){const u=(x+.5-FX)/12;if(Math.abs(u)>1)continue;const y=Math.round(FY+4.2*Math.sqrt(1-u*u));px(G,x,y,C.stone[4]);px(G,x,y-1,C.stone[3]);}ol(G);
 ob(G);rect(G,FX-1,FY-11,3,11,(i,j)=>i===0?C.stone[1]:i===1?C.stone[2]:C.stone[3]);for(let i=-5;i<=5;i++){px(G,FX+i,FY-11,Math.abs(i)>3?C.stone[2]:C.water[1]);px(G,FX+i,FY-10,i<0?C.stone[1]:C.stone[3]);}
 for(let i=-3;i<=3;i++)px(G,FX+i,FY-9,C.stone[3]);rect(G,FX,FY-17,1,6,C.stone[1]);for(let i=-3;i<=3;i++){px(G,FX+i,FY-17,Math.abs(i)>1?C.stone[2]:C.water[1]);px(G,FX+i,FY-16,i<0?C.stone[1]:C.stone[3]);}
 for(let i=-1;i<=1;i++)px(G,FX+i,FY-15,C.stone[3]);px(G,FX,FY-18,C.stone[0]);ol(G);}
/* an urn on a short pedestal, with roses when r */
function urn(G,x,y,r){ob(G);rect(G,x-1,y-3,3,3,(i,j)=>i===0?C.stone[1]:i===2?C.stone[3]:C.stone[2]);for(let i=-3;i<=3;i++){px(G,x+i,y-4,Math.abs(i)===3?C.stone[2]:C.stone[1]);px(G,x+i,y-5,i<0?C.stone[1]:C.stone[3]);}
 for(let i=-2;i<=2;i++)px(G,x+i,y-6,i<0?C.stone[1]:C.stone[3]);for(let i=-3;i<=3;i++)px(G,x+i,y-7,C.stone[0]);ol(G);
 if(r){ob(G);ball(G,x,y-9,3.2,2.2,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]]);ol(G);for(const[i,j]of[[-2,-9],[0,-11],[2,-9],[1,-8],[-1,-10]])px(G,x+i,y+j,hs(i,j)>.5?C.rose[0]:C.rose[1]);}}
/* a pawn of clipped yew, a rook of clipped yew, a marble bishop */
function yewPawn(G,x,y){ob(G);ball(G,x,y-7,2.2,2,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]]);rect(G,x-1,y-5,3,2,(i)=>i===0?C.yew[1]:C.yew[2]);for(let j=0;j<3;j++)for(let i=-3+j;i<=3-j;i++)px(G,x+i,y-1-j,i<0?C.yew[1]:i===0?C.yew[2]:C.yew[3]);ol(G);}
function yewRook(G,x,y){ob(G);for(let j=0;j<9;j++)for(let i=-3;i<=3;i++){if(j===0&&(i===-2||i===0||i===2))continue;px(G,x+i,y-9+j,i<=-2?C.yew[0]:i<1?C.yew[1]:i<3?C.yew[2]:C.yew[3]);}for(let i=-3;i<=3;i++)px(G,x+i,y-6,C.yew[3]);ol(G);}
function mbBishop(G,x,y){ob(G);const P=['..w..','.wwW.','.wkW.','.wwW.','..w..','.wwW.','..wW.','..wW.','.wwW.','wwwWW'];grid(P,{w:C.mb[0],W:C.mb[1],k:C.stone[3]},G,x-2,y-P.length);ol(G);}
/* a lantern post: the kit's, in iron */
/* the garden table and its little game */
function table(G,x,y){ob(G);for(let i=-5;i<=5;i++){px(G,x+i,y-6,i<0?C.stone[0]:C.stone[1]);px(G,x+i,y-5,C.stone[3]);}rect(G,x,y-4,1,4,C.stone[2]);for(let i=-2;i<=2;i++)px(G,x+i,y,C.stone[3]);ol(G);
 for(let i=-3;i<=2;i++)px(G,x+i,y-7,(i+3)%2?C.mb[0]:C.mb[2]);for(let i=-3;i<=2;i++)px(G,x+i,y-8,(i+4)%2?C.mb[0]:C.mb[2]);px(G,x-2,y-9,C.mb[0]);px(G,x+1,y-9,C.mb[2]);px(G,x+1,y-10,C.mb[3]);}
function chair(G,x,y,sd){ob(G);for(let j=0;j<8;j++)px(G,x+(sd>0?-2:2),y-7+j,C.iron[1]);for(let i=-2;i<=2;i++)px(G,x+i,y-3,C.iron[0]);px(G,x-2,y-2,C.iron[1]);px(G,x+2,y-2,C.iron[1]);px(G,x-2,y-1,C.iron[2]);px(G,x+2,y-1,C.iron[2]);ol(G);}
const world=function(){const G=cg();sky(G,C.sky,{pw:1.1,lx:70,ly:30,lr:26,la:1.6});
 /* the evening star and a few early ones */px(G,20,8,C.star[0]);px(G,19,8,C.star[1]);px(G,21,8,C.star[1]);px(G,20,7,C.star[1]);px(G,20,9,C.star[1]);for(const[x,y]of[[8,4],[33,11],[44,5],[89,6],[60,3]])px(G,x,y,C.star[hs(x,y)>.5?0:1]);
 for(const[x,h]of[[3,10],[8,13],[13,9],[30,12],[35,15],[40,10]])cypress(G,x,h);palace(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:14,ny:8,tint:(x,y,z,col,v,d)=>{
  for(const[lx,ly]of LAMPS){const r=Math.hypot(x-lx-2,(y-ly)*1.5);if(r<7&&(7-r)/7*1.4>d)return v<2?C.glow[0]:v<3?C.glow[1]:C.glow[2];}
  if(z===1&&KNOT(x,y))return(x+y)%3===0?C.box[0]:C.box[1];
  if(z===1&&x>2&&x<17&&y>35&&y<45&&!KNOT(x,y)&&Math.hypot(x-9.5,(y-39.5)*1.4)<5.2)return hs(x,y)>.6?C.rose[hs(y,x)>.5?0:1]:null;
  /* the lawn chessboard, mown in two greens, a stone kerb round it */
  if(z===3&&x>=BX-1&&x<=BX+7*SQ&&y>=BY-1&&y<=BY+7*SQ){if(x===BX-1||y===BY-1||x===BX+7*SQ||y===BY+7*SQ)return y===BY+7*SQ?C.stone[3]:C.stone[1];const c=Math.floor((x-BX)/SQ),r=Math.floor((y-BY)/SQ),dk=(c+r)%2;return dk?(v<2?C.lawn[1]:C.g2[3]):(v>2?C.g2[1]:C.lawn[0]);}
  /* the marble terrace under the Grandmaster: squares of cream and slate, sunk a shade at the far rows */
  if(z===5&&x>=54&&y>=136){const c=Math.floor((x-54)/5),r=Math.floor((y-136)/3),dk=(c+r)%2,e=(x-54)%5===0||(y-136)%3===0;if(y===136)return C.stone[2];return dk?(e?C.mb[2]:C.mb[3]):(e?C.mb[1]:C.mb[0]);}
  return null;}});
 wall(G,2,C.stone,{st:'block',moss:[C.box[0],C.box[1]]});wall(G,4,C.stone,{st:'block',moss:[C.box[0],C.box[1]]});
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace */cone(G,66,44,7);cone(G,94,44,6);fountain(G);king(G,13,58);balls(G,48,58);cone(G,3,58,6);
 for(const[lx,ly]of LAMPS)lamp(G,lx,ly,[C.iron[0],C.iron[1],C.iron[2],C.iron[3]],C.lamp);
 /* urns along the balustrade */urn(G,40,60,1);
 /* the middle terrace: hedges with an arch into the maze, the lawn chessboard and its pieces */
 /* a clipped yew hedge with a round arch into the maze behind it */ob(G);for(let x=1;x<24;x++)for(let y=70;y<83;y++){const ax=x-12,inA=Math.abs(ax)<=2&&y>=75-(Math.abs(ax)===2?-1:0);
   if(inA)continue;px(G,x,y,y===70?C.yew[0]:y<73?C.yew[1]:(x+y*3)%7===0?C.yew[3]:C.yew[2]);}ol(G);
 for(let x=10;x<=14;x++)for(let y=75;y<83;y++){const ax=x-12;if(Math.abs(ax)===2&&y<76)continue;px(G,x,y,y<78?C.yew[3]:'#16301a');}
 balls(G,4,96);balls(G,20,99);urn(G,12,100,1);
 yewRook(G,...sqC(6,0).map(Math.round));mbBishop(G,...sqC(3,1).map(Math.round));yewPawn(G,...sqC(5,3).map(Math.round));yewPawn(G,...sqC(6,4).map(Math.round));mbBishop(G,...sqC(0,5).map(Math.round));yewRook(G,...sqC(5,6).map(Math.round));
 /* the floor */table(G,10,134);chair(G,4,134,1);chair(G,16,134,-1);urn(G,6,150,1);cone(G,60,124,8);cone(G,93,122,9);bush(G,17,158,2.4,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]],3);
 return MK.cv(G);};
const fore=function(){const G=cg();ob(G);ball(G,3,158,4.5,3.4,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]]);ol(G);for(const[i,j]of[[1,155],[4,156],[2,158]])px(G,i,j,C.rose[0]);return MK.cv(G);};
const sign=signs({post:C.wood,board:C.wood,cloth:[C.mb[0],C.mb[1],C.stone[2],C.stone[3]],orn:G=>{for(let i=0;i<3;i++)for(let j=0;j<3;j++)px(G,1+i,1+j,(i+j)%2?C.mb[2]:C.mb[0]);},born:G=>{px(G,14,5,C.gold[1]);px(G,13,4,C.gold[1]);px(G,15,4,C.gold[1]);px(G,14,6,C.gold[2]);}});
/* -------- live parts -------- */
const KN=['....kkk..','...kwwwk.','..kwwwwWk','.kwwkwwWk','kwwwwwwWk','kwkkwwwWk','.kk.kwwWk','....kwwWk','...kwwwWk','..kwwwwWk','.kssssssk','.kkkkkkkk'];
const BAT=[['k.....k','kk.k.kk','.kkkkk.'],['...k...','.kkkkk.','k.....k']];
const body=o=>NBM.mem('gmb'+JSON.stringify(o),()=>NBM.shrink(NBM.comp([[GM.body(o),0,0]]),R,{dw:1.2}));
const cab=()=>NBM.mem('gmc',()=>NBM.shrink(NBM.comp([[GM.cab({door:0,mouse:0}),0,0]]),R,{dw:1.2}));
const arm=()=>NBM.mem('gma',()=>{const c=NBM.mk(40,30),x=c.getContext('2d'),ox=2,oy=20;GM.tongs(x,ELB[0]+ox,ELB[1]+oy,HAND[0]+ox,HAND[1]-4+oy,1);
 return NBM.shrink(NBM.comp([[{cv:c,w:40,h:30,ax:-ox,ay:-oy},0,0],[GM.hand({pose:'grip'}),HAND[0],HAND[1]]]),R,{dw:1.2});});
/* his idle on a whole 8 s loop at 8 frames a second */
function idle(q){const s=q/8,g=q%4;return{eyes:s>=7.25&&s<7.5?'closed':'open',look:s>=2&&s<2.25?-.5:s>=2.25&&s<3.5?-1:s>=3.5&&s<3.75?-.5:0,jaw:0,bow:0,gear:g,key:g,lh:s>=5&&s<6.5?(q%2?'tap':'tap2'):'rest',hot:0,slump:0};}
/* the wake-up at the boss stop, from MK.ST.ea */
function wake(ea){const f=Math.floor(ea*8);
 if(ea<1.2)return{eyes:'closed',look:0,jaw:0,bow:0,gear:f%4,key:f%4,lh:'rest',hot:0,slump:1};
 if(ea<1.6)return{eyes:'closed',look:0,jaw:0,bow:0,gear:f%4,key:f%4,lh:'rest',hot:0,slump:0};
 if(ea<1.9)return{eyes:ea<1.75?'closed':'open',look:0,jaw:0,bow:0,gear:f%4,key:f%4,lh:'rest',hot:0,slump:0};
 if(ea<2.9){const u=ea-1.9,bw=u<.15?1:u<.3?2:u<.65?3:u<.8?2:u<.9?1:0;return{eyes:bw>=2?'closed':'open',look:0,jaw:0,bow:bw,gear:f%4,key:f%4,lh:'rest',hot:0,slump:0};}
 return{eyes:'open',look:-1,jaw:f%2,bow:0,gear:f%4,key:f%4,lh:'gest',hot:0,slump:0};}
const DORM={eyes:'closed',look:0,jaw:0,bow:0,gear:0,key:0,lh:'rest',hot:0,slump:1};
MAPS.rival={world,fore,sign,
 fx(b,t,P,st){const q=Math.floor(t*8);
  clouds(b,t,[[0,6,.35,10],[1,14,-.25,60]],C.cl,sp,'gcl');
  /* two bats out over the palace on closed loops */
  for(let n=0;n<2;n++){const a=(t/[7,9][n]+n*.4)*Math.PI*2,x=Math.round([30,88][n]+Math.cos(a)*8),y=Math.round([6,4][n]+Math.sin(a*2)*2),f=Math.floor(t*10+n)%2;b.push({k:'gbt'+n+f,x:x-3,y,w:7,h:3,cv:sp('gbt'+f,7,3,G=>grid(BAT[f],{k:C.bat[0]},G,0,0))});}
  /* the fountain: water falling bowl to bowl on a whole 1 s loop, two rings spreading in the basin on a 2 s loop */
  {const f=q%8,kk='gfw'+f;b.push({k:kk,x:FX-7,y:FY-20,w:15,h:22,cv:sp(kk,15,22,G=>{const fall=(x0,y0,dir,len,ph)=>{for(let k=0;k<len;k++){if((k+ph)%4===3)continue;const xx=x0+dir*Math.round(Math.sqrt(k*1.2)),yy=y0+k;px(G,xx,yy,k%4===0?C.water[0]:C.water[1]);}};
    for(let k=0;k<3;k++){if((k+f)%3===2)continue;px(G,7,2-k+((f>>1)%2),k===0?C.water[0]:C.water[1]);}
    fall(4,4,-1,5,f);fall(10,4,1,5,f);fall(1,10,-1,8,f+1);fall(13,10,1,8,f+1);})});}
  for(let n=0;n<2;n++){const u=(t/2+n/2)%1,rx=Math.round(3+u*7),ry=Math.max(1,Math.round(1+u*2)),kk='gfr'+rx;if(u>.85)continue;b.push({k:'gfr'+n,x:FX-rx,y:FY-ry,w:rx*2+1,h:ry*2+1,cv:sp(kk,rx*2+1,ry*2+1,G=>{for(let a=0;a<32;a++){const x=Math.round(rx+Math.cos(a/32*Math.PI*2)*rx),y=Math.round(ry+Math.sin(a/32*Math.PI*2)*ry);if(a%3)px(G,x,y,C.water[1]);}})});}
  /* lantern flames flicker */for(let i=0;i<LAMPS.length;i++){const[lx,ly]=LAMPS[i];if(hs(q,i)>.7)b.push({k:'glf'+i,x:lx+2,y:ly-10,w:1,h:1,cv:sp('glf',1,1,G=>px(G,0,0,'#ffffff'))});}
  /* the stone knight hops an L across the board and back on a whole 8 s loop */
  {const s=(t%8),A=sqC(2,5),B=sqC(3,3);let p=A,hop=0;if(s>=3&&s<3.6){const u=Math.floor((s-3)/.6*5)/5;p=[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];hop=Math.round(Math.sin(u*Math.PI)*4);}else if(s>=3.6&&s<7)p=B;else if(s>=7&&s<7.6){const u=Math.floor((s-7)/.6*5)/5;p=[B[0]+(A[0]-B[0])*u,B[1]+(A[1]-B[1])*u];hop=Math.round(Math.sin(u*Math.PI)*4);}
   const x=Math.round(p[0]),y=Math.round(p[1]);b.push({k:'gkn',x:x-4,y:y-11-hop,w:9,h:12,z:y+.4,cv:sp('gkn',9,12,G=>grid(KN,{k:'#2a2436',w:C.stone[0],W:C.stone[2],s:C.stone[3]},G,0,0))});
   if(hop)b.push({k:'gks',x:x-3,y:y,w:7,h:1,z:y+.3,cv:sp('gks',7,1,G=>{for(let i=1;i<6;i++)if(i%2)px(G,i,0,C.g2[4]);})});}
  const ea=MK.ST.ea,on=ea>=0;let o;
  if(!on){o=DORM;if(st&&st.cur>=1){const n=MAPS.rival.wn=(MAPS.rival.wn||0)+1;if(n<=64)body(idle(n-1));else if(n<=96)body(wake((n-65)/8));}}
  else o=ea<3.6?wake(ea):idle(Math.floor((ea-3.6)*8)%64);
  const bd=body(o),cb=cab(),am=arm(),z=OY+.6;
  b.push({k:'gmb',x:OX-bd.ox,y:OY-bd.oy,w:bd.w,h:bd.h,cv:bd.cv,z});b.push({k:'gmc',x:OX-cb.ox,y:OY-cb.oy,w:cb.w,h:cb.h,cv:cb.cv,z:z+.01});b.push({k:'gma',x:OX-am.ox,y:OY-am.oy,w:am.w,h:am.h,cv:am.cv,z:z+.02});
  /* the key turning throws a glint each quarter turn while he winds up */
  if(on&&ea<1.2&&q%2===0){const kx=OX-Math.round(26*R),ky=OY-Math.round(30*R);b.push({k:'gkg',x:kx,y:ky,w:1,h:1,z:z+.03,cv:sp('glf',1,1,G=>px(G,0,0,'#ffffff'))});}}};
};
})();
