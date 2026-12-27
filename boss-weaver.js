/* The Weaver (rule web), one of the Duet bosses: her drawing kit (NBK), her sprites (WV), her jar scene (FXS.B_web), arena, sounds and map (MPF.web). Everything but the rule, which is in engine.js (search wvSpin). Loads after mapset.js; fxlab.html loads it after fx.js. See BOSSES.md "The Weaver". */
(function(){
const X={};
/* ---------- the kit: a pose is a grid of cells, each part outlined on its own, lit from the upper left, then baked to one small canvas. grid, part, put, ell, disc, rect, poly, cap, chain, line, lit, shade, by, hs, bake, draw, memo ---------- */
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
})(X);
const NBK=X.NBK;
/* ---------- her sprites ---------- */
/* The Weaver: sprite builder (art only, nothing here touches the game). 
   A giant golden orb-weaver who hangs head-down in the middle of a huge golden web that fills the dawn sky over the jar.
   Body: a long gold-cream abdomen with two rows of white spots above, a silver carapace below it, eight long legs banded gold and black
   with black hair tufts on the shins, two big glossy front eyes (and six small ones), red-brown fangs and two little feelers (pedipalps)
   that she rubs together when she is pleased.
   Personality: patient, polite and very hungry. A dressmaker who measures everything. She plucks her web to feel what lands, rubs her
   feelers when a fruit is caught, flinches when a strand snaps, and in phase 2 she rears up and shows her fangs.
   Every pose is drawn whole from joint angles on the boss grid (one cell = fxBP), never squashed, split or rotated at draw time.
   Coordinates: cells, the origin at the hub of the web (her waist). Head down: the carapace and face sit below the hub, the abdomen above.
   API (each returns a baked image {cv,w,h,ax,ay}, cached by its options):
     WV.body(o)  o: legs  an array of 8 [femur, shin, foot] angles in degrees (0 = right, 90 = down), right side 0..3 = legs I..IV, left 4..7
                       (WV.pose(name) gives them: rest, tuck, threat, pluck, spin, curl; WV.mix(a,b,u) blends two)
                    eyes 'look'|'angry'|'shock'|'glad'|'x', look [-1..1,-1..1], fang 0|1 (fangs open), palp 'rest'|'rub'|'rub2'|'up',
                    br 0|1 (breath: the abdomen swells one cell), hot 0|1 (phase 2: her white spots go red), fade 0..1
     WV.male(f)  a tiny male orb-weaver (they live on the edge of her web), f = walk frame 0..3, scared 0|1
     WV.C        the palette */
(function(root){
const K=NBK,{grid,part,put,ell,disc,cap,chain,line,shade,lit,bake,memo}=K;
const C={
 ab:['#3e2606','#7a5210','#b8882a','#e2bc52','#f8e090','#fff6c8'],     /* abdomen gold-cream */
 sp:['#e8dcb4','#ffffff'],spH:['#8a1010','#e03a2a'],                    /* spots, and the spots in phase 2 */
 ce:['#1a1620','#36303e','#625a6e','#9a94a8','#d8d4e4'],               /* carapace silver */
 lg:['#3a2606','#7c5a16','#c09a2c','#e8cc62','#fff0a0'],               /* leg gold */
 lk:['#0e0a10','#221a24','#3a3040','#56485a'],                         /* leg black */
 ch:['#180808','#3a1410','#62261a','#92442c','#c0704a'],               /* fangs and chelicerae */
 ey:['#0a0612','#2a1a3a','#6a4a92','#b490e0'],eyA:['#2a0406','#7a0c10','#d0202a','#ff6a4a'],gl:'#ffffff',
 fg:['#c8b89a','#fff4dc'],k:'#2a1a3a'};
const M=new Map(),cl=(v,a,b)=>v<a?a:v>b?b:v,R=Math.PI/180;
/* the legs: where each joins the carapace (right side), and its three lengths (femur, shin, foot) */
const ATT=[[4.6,10],[6.2,8],[6.8,5.6],[6,3.4]],LEN=[[11.5,11.5,12.5],[11,10.5,11.5],[7,6,6.5],[10.5,10.5,10.5]];
const P={
 rest:  [[62,88,78],[24,44,32],[-12,14,0],[-42,-74,-90]],
 tuck:  [[62,150,215],[22,118,190],[-18,88,160],[-52,30,110]],
 threat:[[-24,-64,-50],[6,22,10],[-12,14,0],[-42,-74,-90]],
 pluck: [[62,88,78],[30,80,124],[-12,14,0],[-42,-74,-90]],
 spin:  [[62,88,78],[24,44,32],[-12,14,0],[-66,-124,-166]],
 throw: [[36,56,44],[22,40,28],[-12,14,0],[-42,-74,-90]],
 curl:  [[78,170,240],[40,150,230],[10,130,210],[-30,60,150]]};
/* a pose for all eight legs: right side as given, the left side mirrored (180 - angle). o.l / o.r override one side */
function pose(n,nl){const r=P[n]||P.rest,l=P[nl||n]||r;return r.map(a=>a.slice()).concat(l.map(a=>a.map(v=>180-v)));}
function mix(a,b,u){return a.map((q,k)=>q.map((v,m)=>v+(b[k][m]-v)*u));}
/* ---- one leg: femur gold with a black knee, a black hairy shin with a gold band, a thin dark foot ---- */
function leg(G,k,ang){const sd=k<4?1:-1,q=k%4,[ax,ay]=ATT[q],[L1,L2,L3]=LEN[q],x0=ax*sd,y0=ay;
 const a1=ang[0]*R,a2=ang[1]*R,a3=ang[2]*R,x1=x0+Math.cos(a1)*L1,y1=y0+Math.sin(a1)*L1,x2=x1+Math.cos(a2)*L2,y2=y1+Math.sin(a2)*L2,x3=x2+Math.cos(a3)*L3,y3=y2+Math.sin(a3)*L3;
 const up=v=>v;/* light: the upper-left edge of each segment a shade brighter */
 part(G,G=>{cap(G,x0,y0,1.15,x1,y1,.85,(i,j,s,n)=>s>.82?shade(C.lk,.5-n*.3,i,j,0):shade(C.lg,.62-n*.32-s*.15,i,j,.3));});
 part(G,G=>{disc(G,x1,y1,1.05,(i,j,u,v)=>shade(C.lk,.6-u*.2-v*.3,i,j,0));});
 const tuft=q!==2;
 part(G,G=>{cap(G,x1,y1,.8,x2,y2,.6,(i,j,s,n)=>{if(s>.28&&s<.42)return shade(C.lg,.7-n*.3,i,j,0);return shade(C.lk,.55-n*.3,i,j,0);});
  if(tuft){const tx=x1+(x2-x1)*.62,ty=y1+(y2-y1)*.62,ex=x1+(x2-x1)*.9,ey=y1+(y2-y1)*.9;cap(G,tx,ty,1.45,ex,ey,1.05,(i,j,s,n)=>shade(C.lk,.42-n*.35+((i+j)%2?.12:0),i,j,0));
   /* hairs sticking out of the tuft, on both sides, every other cell */const nx=-(y2-y1)/L2,ny=(x2-x1)/L2;for(let s=0;s<5;s++){const u=.6+s*.075,hx=x1+(x2-x1)*u,hy=y1+(y2-y1)*u;put(G,hx+nx*2.1*(s%2?1:-1),hy+ny*2.1*(s%2?1:-1),C.lk[1]);}}});
 part(G,G=>{disc(G,x2,y2,.75,C.lk[2]);cap(G,x2,y2,.6,x3,y3,.5,(i,j,s,n)=>s>.55&&s<.66?C.lg[2]:shade(C.lk,.45-n*.3,i,j,0));put(G,x3,y3,C.lk[0]);});
 return[x3,y3];}
/* ---- the whole spider ---- */
function body(o={}){const L=o.legs||pose('rest'),key='b'+L.map(a=>a.map(v=>Math.round(v/4)*4).join(',')).join(';')+'|'+[o.eyes,o.look&&o.look.map(v=>Math.round(v*2)).join(','),o.fang,o.palp,o.br,o.hot,o.fade].join('|');
 return memo(M,key,()=>{const G=grid(112,104,56,50),hot=o.hot?1:0,ab=o.br?.6:0;
  /* the back legs first (IV, III), then the front legs (II, I): front legs read over back ones where they cross */
  for(const q of[3,2,1,0])for(const sd of[0,4])leg(G,q+sd,L[q+sd].map(v=>Math.round(v/4)*4));
  /* the abdomen: long and tall above the waist, gold-cream, a faint dark line down the middle, two rows of big white spots, a sheen top left */
  part(G,G=>{ell(G,0,-10.6-ab*.5,6.4+ab*.3,10.6+ab*.5,(i,j,u,v,w)=>{const L0=lit(u,v,w,.22),mid=Math.abs(u)<.08&&v>-.8&&v<.75;let col=shade(C.ab,L0+(mid?-.22:0),i,j,.35);
    for(const[sx,sy]of[[.36,-.58],[.42,-.28],[.44,.02],[.4,.32],[.3,.6]])for(const sg of[-1,1]){const d=((u-sx*sg)/.19)**2+((v-sy)/.1)**2;if(d<1)col=hot?(d<.4?C.spH[1]:C.spH[0]):(L0>.4&&d<.6?C.sp[1]:C.sp[0]);}
    if(u<-.3&&u>-.52&&v<-.4&&v>-.72&&!hot)col=C.ab[5];return col;});
   /* the spinnerets at the top of the abdomen */ell(G,0,-21.6-ab,1.4,1,(i,j,u,v)=>shade(C.ab,.35-v*.2,i,j,0));});
  /* the waist */part(G,G=>{ell(G,0,.6,1.6,1.4,(i,j,u,v)=>shade(C.ce,.4-v*.2,i,j,0));});
  /* the carapace: silver, a dark groove down the middle and radial grooves; the eye mound low at the front */
  const ey=o.eyes||'look',lk=o.look||[0,0],E=ey==='angry'||hot?C.eyA:C.ey;
  part(G,G=>{ell(G,0,6.4,7,6.2,(i,j,u,v,w)=>{const L0=.78-v*.22-u*.16-(u*u+v*v)*.28,gr=Math.abs(u)<.07&&v<0&&v>-.8||Math.abs(Math.abs(v+.1)-Math.abs(u)*.55)<.07&&Math.abs(u)>.4&&Math.abs(u)<.85;return shade(C.ce,L0+(gr?-.3:0),i,j,.3);});
   /* her brows: a ridge of dark hair over each big eye that shows her mood */
   for(const sd of[-1,1]){const tilt=ey==='angry'||hot?1:ey==='shock'?-1:ey==='glad'?-.5:0;for(let d=0;d<4;d++){const x=sd*(.8+d),y=7.2+(d-1.5)*tilt*.6*(-1)-(ey==='shock'?1:0);put(G,x-(sd<0?1:0),y,C.ce[1]);}}});
  /* the feelers (pedipalps): two short legs from beside the fangs, a dark club at the end */
  const pp=o.palp||'rest';for(const sd of[-1,1]){const P0=[3.6*sd,11.4],P1=pp==='rub'?[2.2*sd,15.4]:pp==='rub2'?[.8*sd,15.2]:pp==='up'?[7*sd,9.6]:[5.2*sd,15],P2=pp==='rub'?[.9*sd,17.4]:pp==='rub2'?[-.9*sd,16.8]:pp==='up'?[8.2*sd,6.6]:[4.8*sd,18];
   part(G,G=>{chain(G,[[P0[0],P0[1],.75],[P1[0],P1[1],.65],[P2[0],P2[1],.65]],(i,j,t,n)=>shade(t<.5?C.lg:C.lk,.6-n*.3,i,j,0));disc(G,P2[0],P2[1],1.2,(i,j,u,v)=>shade(C.lk,.6-u*.2-v*.35,i,j,0));});}
  /* the chelicerae and fangs */
  for(const sd of[-1,1])part(G,G=>{ell(G,1.9*sd,13.6,1.8,2.5,(i,j,u,v,w)=>shade(C.ch,lit(u,v,w,.25)+(u*sd<-.6?-.2:0),i,j,.3));});
  if(o.fang)for(const sd of[-1,1])part(G,G=>{put(G,1.4*sd-(sd<0?1:0),16.3,C.fg[1]);put(G,.9*sd-(sd<0?1:0),17.3,C.fg[1]);put(G,.3*sd-(sd<0?1:0),18.1,C.fg[0]);});
  /* the eyes: two big glossy front eyes, two smaller above them, two at each side */
  for(const sd of[-1,1]){part(G,G=>{const sx=sd<0?-1:0;put(G,1.3*sd+sx,5.4,E[1]);put(G,1.3*sd+sx+(sd<0?1:-1)*0,6.4,E[0]);put(G,5.2*sd+sx,8.2,E[1]);put(G,5.2*sd+sx,9.2,E[0]);put(G,5.6*sd+sx,6.4,E[1]);},{ol:null});
   if(ey==='x'){part(G,G=>{for(const d of[-1.5,-.5,.5,1.5]){put(G,2.45*sd+d-.5,9.9+d,C.k);put(G,2.45*sd-d-.5,9.9+d,C.k);}},{ol:null});continue;}
   part(G,G=>{disc(G,2.45*sd,9.9,2.05,(i,j,u,v)=>{const gx=-.32+lk[0]*.34,gy=-.36+lk[1]*.3,g=(u-gx)**2+(v-gy)**2,g2=(u+gx*.8)**2+(v+gy*.9)**2,r=u*u+v*v;
     if(ey==='shock'?g<.2:g<.13)return C.gl;if(g2<.03&&ey!=='shock')return E[3];if(ey==='glad'&&v>.25)return E[2];if(r>.62)return E[2];return shade(E,.35-v*.4,i,j,0);});},{ol:C.k});}
  return bake(G,{fade:o.fade});},220);}
/* ---- a little male: about a tenth of her size, as real orb-weavers are. Brown, long front legs ---- */
function male(f=0,sc=0){f=((f%4)+4)%4;return memo(M,'m'+f+sc,()=>{const G=grid(21,17,10,8),
 /* each leg is a line of single cells, hip, knee, foot, right side I to IV (I at the head end, below). The four frames swing I and III against II and IV, so it creeps */
 LG=[[[1,2],[4,4],[5,7]],[[1,1],[5,2],[8,4]],[[1,0],[4,-1],[6,-1]],[[1,-1],[4,-4],[5,-7]]],SW=[[0,0],[1,-1],[0,0],[-1,1]][f];
 part(G,G=>{for(const sd of[-1,1])LG.forEach(([h,k,e],q)=>{const w=((q+(sd>0?0:1))%2?1:-1),dy=SW[0]*w,up=sc?-1:0,mx=v=>sd>0?v:-v-1;line(G,mx(h[0]),h[1],mx(k[0]),k[1]+dy+up,C.lk[2]);line(G,mx(k[0]),k[1]+dy+up,mx(e[0]),e[1]+dy*2+up,C.lk[1]);put(G,mx(k[0]),k[1]+dy+up,C.lg[2]);});},{ol:null});
 part(G,G=>{ell(G,0,-2.4,1.9,2.6,(i,j,u,v)=>shade(['#5a3414','#8a5a20','#c08a34','#e8bc5c'],.8-v*.35-u*.3,i,j,0));},{ol:C.k});
 part(G,G=>{ell(G,0,1.6,1.7,1.5,(i,j,u,v)=>shade(C.ce,.75-v*.3-u*.2,i,j,0));put(G,-1,2,sc?'#ffffff':C.k);put(G,0,2,sc?'#ffffff':C.k);},{ol:C.k});return bake(G);});}
root.WV={C,body,male,pose,mix,P,ATT,LEN};
})(X);
const WV=window.WVX=X.WV;
/* ---------- her jar scene ---------- */
(function(){
/* a dewy dawn: lilac sky to peach at the horizon, petals in the air */
ARENA.B_web={sky:['#5a6aa8','#ffd8b0'],gr:'#3e6a34',wx:'petals',wn:.25,wc:['#ffc8d4','#ffe6ee'],dk:0,jar:['#f0c070',.04],vg:.25};
if(typeof FXBD!=='undefined')FXBD.web=3.4;
if(FXS.B_queen&&FXS.B_queen.EVS)FXS.B_queen.EVS.push('wcast','wreel');
if(typeof OVY!=='undefined')OVY.web=92; /* the map row the game over picture starts at */
if(typeof SFX!=='undefined')Object.assign(SFX,{wvcast(){noise(.28,{vol:.09,type:'bandpass',f:900,f2:5200,q:2});tone(520,.26,{type:'triangle',vol:.07,slide:2.2});[784,988,1175].forEach((f,i)=>tone(f,.3,{type:'triangle',vol:.05,at:.3+i*.05}));}, /* a line thrown across the jar, then it is plucked tight */
 wvwrap(){noise(.09,{vol:.06,type:'bandpass',f:2600,f2:1500,q:2});tone(330,.1,{type:'triangle',vol:.07,slide:1.3});}, /* wound up */
 wvsnap(){noise(.07,{vol:.22,type:'highpass',f:2200});tone(880,.22,{type:'sawtooth',vol:.07,slide:.25});tone(294,.35,{type:'triangle',vol:.12,slide:.5,at:.03});}, /* a string breaks */
 wvreel(){for(let i=0;i<4;i++)noise(.03,{vol:.05,type:'bandpass',f:1500+i*260,q:4,at:i*.055});tone(196,.24,{type:'triangle',vol:.05,slide:1.35});}}); /* ratcheted up */
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},
 bk=u=>{u=cl(u,0,1);const c1=1.4,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2);},hs=NBK.hs,K=NBK,C=WV.C;
const SAY={catch:['CAUGHT!','MINE.','HOLD STILL','LOVELY'],snap:['MY SILK!','HOW RUDE','TCH!'],big:['DELICIOUS','OH MY']};
/* the web's frame: an uneven polygon round the hub (cells from the hub), tied to the rose bush, the sunflower and the jar's rim */
const FR=[[-44,-5],[-38,-34],[-12,-46],[14,-47],[40,-36],[47,-3],[36,30],[8,40],[-10,40],[-33,31]];
const HB=45;
FXS.B_web={
 lay(g){const Q=fxBP(g),x0=fq((g.L0!=null?(g.L0+g.R0)/2:g.W/2),Q),rim=fq(fxRim(g),Q),hub=rim-HB*Q,z=Math.min(.94,g.H/((typeof BSKYB!=='undefined'?BSKYB.web||1:1)*g.W+g.H-rim));return{Q,x0,rim,hub,UP:Math.ceil((g.H/z-g.H+rim)/Q)+14,DN:Math.ceil((g.H-rim)/Q)+4,PD:Math.ceil((g.W/z-g.W)/2/Q)+16+Math.ceil(fxPad(g,z)/Q),pc:Math.ceil(fxPad(g,z)/Q),k:g.W+'x'+g.H+':'+Q+':'+rim+':'+fxPad(g,z)};}, /* HB: her hub's height over the rim. The garden is as big as the boss zoom can show, and some more */
 /* ---- the garden at dawn, built once per size on the boss grid: x in cells from the canvas's left edge, y from the jar's rim (row 0). Wide and tall enough for the boss sky: the side strips are part of it ---- */
 garden(g){const F=FXS.B_web,Y=F.lay(g);if(F.G0&&F.G0.k===Y.k)return F.G0;const Q=Y.Q,cw=Math.round(g.W/Q),{UP,DN,PD}=Y,G=K.grid(cw+2*PD,UP+DN,PD,UP),cx=Math.round(Y.x0/Q),x0=-PD,x1=cw+PD,JL=Math.round(g.L/Q),JR=Math.round(g.R/Q);
  const SKY=['#4e5c9c','#6a72b4','#8e80c2','#b88cbe','#e09cb0','#f8b4a4','#ffcaa4','#ffe0b4'],TOP=84;
  K.part(G,G=>{K.rect(G,x0,-UP,x1-x0,UP,(i,j)=>K.shade(SKY,Math.pow(Math.max(0,(j-UP+TOP)/TOP),.85),i,j,.6));},{ol:null});
  /* the last stars, high up where it is still night */for(let k=0;k<(Y.pc?120:34);k++){const x=x0+Math.floor(hs(k,21)*(x1-x0)),y=-UP+Math.floor(hs(k,22)*(UP-62));K.put(G,x,y,hs(k,23)<.4?'#ffffff':'#b8c4f0');}
  /* the sun coming up behind the hedge, right of the middle */
  K.part(G,G=>{K.disc(G,cx+25,-14,10,(i,j,u,v)=>{const r=u*u+v*v;return r>.8?'#ffe4a0':r>.45?'#fff0c0':'#fffae6';});},{ol:null});
  /* pink dawn clouds, flat-bottomed */
  for(const[x,y,w]of[[-6,-60,18],[cw-26,-68,20],[cx-14,-36,11],[cw+4,-33,13],[14,-84,16],[cx+30,-92,15],...(Y.pc?[[-46,-78,16],[-70,-48,20],[-104,-66,15],[cw+44,-74,17],[cw+72,-50,20],[cw+108,-62,15]]:[])])K.part(G,G=>{for(let k=0;k<4;k++)K.ell(G,x+(k-1.5)*w*.32,y-(k%2?1.5:0)-(k===1?1:0),w*.32,3+(k%2),(i,j,u,v)=>j>y+1?null:v<-.3?'#ffe0de':v<.3?'#f6b8c4':'#d89ab6');},{ol:null});
  /* far hills in the mist, then the hedge and trees: a dark teal line with a bumpy top, lit at the edge */
  K.part(G,G=>{for(let i=x0;i<x1;i++){const top=-19-Math.round(4*Math.sin(i*.07+1)+2*Math.sin(i*.17));for(let j=top;j<0;j++)K.put(G,i,j,j===top?'#e8a8b0':K.shade(['#9a7aa0','#b88aa8','#d89cac'],.9-(j-top)/16,i,j,.5));}},{ol:null});
  K.part(G,G=>{for(let i=x0;i<x1;i++){const top=-10-Math.round(3*Math.sin(i*.23)+2*Math.sin(i*.61+1)+(Math.abs(i-cx+30)<7?4-Math.abs(i-cx+30)*.5:0));for(let j=top;j<0;j++){const d=j-top;K.put(G,i,j,d===0?'#5e8a64':d<2&&(i+j)%2?'#4a7458':K.shade(['#1e3a3a','#2a4a44','#36584c'],.7-d/12,i,j,.4));}}},{ol:null});
  /* below the rim, down both sides of the jar: the hedge in deep shade, clump over clump, darker to the ground */
  const LF=['#16301e','#234a26','#326a2e','#4a8a38','#6aa848'],LD=['#0e2018','#16301e','#1e4024','#2a562c','#3c7236'],LX=['#0a1812','#10241a','#16301e','#1e4024','#264c28'];
  K.part(G,G=>{K.rect(G,x0,0,x1-x0,DN,(i,j)=>K.shade(LX,.35-j/DN*.25,i,j,.5));},{ol:null});
  const clump=(x,y,r,R)=>K.part(G,G=>{K.disc(G,x,y,r,(i,j,u,v,w)=>K.shade(R,K.lit(u,v,w,.15)+(hs(i,j)<.18?-.22:0),i,j,.4));},{ol:'#0a1610'});
  for(const sd of[0,1])for(let y=8;y<DN-8;y+=9)for(let q=0;q<4;q++){const x=(sd?JR+3:JL-3)+(sd?1:-1)*(q*7+hs(y,q+sd*5)*4);if(x>x0+3&&x<x1-3)clump(x,y+hs(q,y)*6,5+hs(y+q,sd)*2.5,y<DN*.35?LD:LX);}
  /* landscape: the hedge goes on to the window's edges, clump by clump (each outlined as it is drawn: hundreds of parts would be slow) */
  if(Y.pc){const c2=(x,y,r,R)=>{K.disc(G,x,y,r+1,()=>'#0a1610');K.disc(G,x,y,r,(i,j,u,v,w)=>K.shade(R,K.lit(u,v,w,.15)+(hs(i,j)<.18?-.22:0),i,j,.4));};for(const sd of[0,1])for(let y=8;y<DN-8;y+=9)for(let q=4;q<4+Y.pc/7;q++){const x=(sd?JR+3:JL-3)+(sd?1:-1)*(q*7+hs(y,q+sd*5)*4);if(x>x0-6&&x<x1+6)c2(x,y+hs(q,y)*6,5+hs(y+q,sd)*2.5,y<DN*.35?LD:LX);}}
  /* the lawn on the rim line, tufts and dew */
  K.part(G,G=>{K.rect(G,x0,-3,x1-x0,6,(i,j)=>K.shade(['#2a5a2a','#3e7a34','#5a9a40','#7ab84a'],.75-j*.13+(hs(i,3)<.3?.15:0),i,j,.3));for(let i=x0;i<x1;i+=3)if(hs(i,9)<.6){K.put(G,i,-4,'#5a9a40');if(hs(i,11)<.3)K.put(G,i,-5,'#7ab84a');if(hs(i,12)<.7){K.put(G,i,3,'#3e7a34');if(hs(i,13)<.5)K.put(G,i,4,'#2a5a2a');}}
   for(let i=x0+2;i<x1;i+=7)K.put(G,i+Math.floor(hs(i,2)*4),-3+Math.floor(hs(i,4)*3),'#e8faff');},{ol:null});
  const rose=(x,y,r=3.1)=>K.part(G,G=>{K.disc(G,x,y,r,(i,j,u,v)=>{const q=Math.hypot(u,v),a=Math.atan2(v,u);if(q<.32)return (i+j)%2?'#7a1a3a':'#a02448';
    return Math.cos(a*5+q*4)>.55&&q>.45?'#b02a52':K.shade(['#9a2246','#d03a62','#f06a8a','#ffa8c0','#ffd4e0'],.95-v*.4-q*.35-u*.15,i,j,0);});},{ol:'#4a0a20'});
  /* a cocoon: something she wrapped earlier, hung by a thread from (x,y), n cells of thread, r wide. k: a leaf still sticks out */
  const cocoon=(x,y,n,r,k)=>{K.line(G,x,y,x,y+n,'#e8dcb0');K.part(G,G=>{K.ell(G,x+.5,y+n+r*1.5,r,r*1.6,(i,j,u,v,w)=>{const wd=((i*2+j*3)%7+7)%7;return wd===0?'#a89c78':wd===3&&u<.4?'#ffffff':K.shade(['#8a7e60','#b8ac8c','#dcd4b8','#f4f0e0'],K.lit(u,v,w,.25),i,j,.3);});if(k){K.put(G,x,y+n-1,'#4a8a38');K.put(G,x+1,y+n-1,'#6aa848');K.put(G,x+2,y+n-2,'#6aa848');}},{ol:'#3a3020'});};
  /* the left side: an old wooden trellis down the whole strip with the rose climbing it */
  const WD=['#4a2e1a','#6e4626','#946236','#b8844e'],tx=JL-8;
  for(let y=6;y<DN;y+=13)K.part(G,G=>{K.rect(G,x0,y,JL-x0+2,2,(i,j)=>j?WD[1]:hs(i,y)<.15?WD[1]:WD[2]);},{ol:'#1e1008'});
  for(const x of[tx,tx-13,tx-26])K.part(G,G=>{K.rect(G,x,-26,3,DN+26,(i,j)=>i===0?WD[3]:i===2?WD[0]:hs(j,x)<.12?WD[1]:WD[2]);},{ol:'#1e1008'});
  for(const[x,y,r]of[[-12,-8,10],[-2,-7,8],[4,-12,6],[-20,-20,10],[-6,-20,8],[1,-24,6],[-13,-32,8],[-4,-35,6],[-22,-38,8],[-12,-46,6],[-3,-46,4],[-24,-52,6],[7,-4,4]])clump(x,y,r,LF);
  for(let y=14,q=0;y<DN-14;y+=19,q++){const x=tx+(q%2?-7:1);clump(x+1,y,6.5,q<2?LF:LD);clump(x-6,y+5,5,q<2?LF:LD);clump(x+4,y+6,3.6,q<2?LF:LD);}
  for(const[x,y]of[[-12,-10],[0,-9],[-20,-22],[-5,-22],[-13,-33],[-22,-41],[-3,-37],[4,-14],[-11,-47],[8,-4]])rose(x,y);
  for(let y=14,q=0;y<DN-14;y+=19,q++){const x=tx+(q%2?-7:1);rose(x+(q%2?2:-1),y+1);if(q%2)rose(x-6,y+7,2.6);else rose(x+4,y+7,2.2);}
  /* landscape: more of the trellis, each bay with its own rose, and a birdhouse of old wood on every other post */
  if(Y.pc){for(let x=tx-39;x>x0;x-=13)K.part(G,G=>{K.rect(G,x,-26,3,DN+26,(i,j)=>i===0?WD[3]:i===2?WD[0]:hs(j,x)<.12?WD[1]:WD[2]);},{ol:'#1e1008'});
   for(let b=1;b*39<Y.pc+20;b++){const X=tx-26-b*39+13,h=hs(b,71);for(const[x,y,r]of[[0,-6,9],[9,-9,7],[-9,-12,7],[3,-19-h*4,8],[-6,-27-h*6,7],[5,-32-h*8,6]])clump(X+x,y,r,LF);for(const[x,y]of[[1,-8],[10,-12],[-8,-14],[3,-22-h*4],[-5,-30-h*6]])rose(X+x,y);
    for(let y=14+h*9,q=b;y<DN-14;y+=19,q++){const x=X+(q%2?-9:3);clump(x+1,y,6.5,y<44?LF:LD);clump(x-6,y+5,5,y<44?LF:LD);clump(x+6,y+4,5,y<44?LF:LD);rose(x+(q%2?2:-1),y+1);if(q%2)rose(x-6,y+7,2.6);else rose(x+6,y+6,2.2);}cocoon(X+14,30+h*40,6,3.4,b%2);}}
  cocoon(tx+1,25,6,3.4,1);cocoon(tx-7,64,5,3,0);cocoon(tx,96,7,3.8,1);
  /* the right side: sunflowers, their stems run down the whole strip, leaves on both sides, beans winding up a pole */
  const SF=[[JR+8,-72,6],[JR-4,-52,4.8],[JR+20,-46,5],...(Y.pc?Array.from({length:Math.ceil(Y.pc/13)},(_,b)=>[JR+33+b*13+Math.round(hs(b,75)*3),-44-Math.round(((b*7)%5)*7),4.6+hs(b,76)*1.6]):[])];
  K.part(G,G=>{for(let y=-30;y<DN;y++)K.rect(G,JR+14,y,2,1,(i)=>i?WD[0]:WD[2]);},{ol:'#1e1008'});
  K.part(G,G=>{for(let y=-28;y<DN;y++){const u=Math.sin(y*.32);if(Math.cos(y*.32)>-.35)K.rect(G,Math.round(JR+14.5+u*2.6),y,2,1,(i)=>i?'#2e6a28':'#5a9a40');if(y%13===4)K.ell(G,JR+15+(y%2?5:-3),y+1,2.6,1.7,(i,j,u,v)=>K.shade(LF,.8-v*.4,i,j,0));}},{ol:'#10241a'});
  for(const[x,top,hr]of SF){K.part(G,G=>{K.rect(G,x,top+hr,2,DN-top-hr,(i,j)=>i?'#2e5a22':'#4a8a30');for(let y=top+hr+9,q=0;y<DN-6;y+=12,q++){const sd=(q+x)%2?1:-1;K.ell(G,x+1+sd*4.5,y,4.4,2,(i,j,u,v)=>v>-.1&&v<.25?'#234a26':K.shade(y<20?LF:LD,.75-v*.4,i,j,0));}},{ol:'#10241a'});
   K.part(G,G=>{K.disc(G,x+1,top,hr+3.2,(i,j,u,v)=>{const a=Math.atan2(v,u),r=Math.hypot(u,v);if(r<hr/(hr+3.2))return null;return Math.floor((a+3.2)/(Math.PI*2)*16)%2?K.shade(['#c87a10','#f0b020','#ffd84a','#fff09a'],.9-v*.4-r*.2,i,j,0):(r>.9?null:'#e09a18');});},{ol:'#6a3a08'});
   K.part(G,G=>{K.disc(G,x+1,top,hr,(i,j,u,v)=>(i+j)%2&&u*u+v*v<.7?'#6a4018':K.shade(['#2a1408','#4a2a10','#6a4018'],.7-v*.4-u*.2,i,j,0));},{ol:'#1a0a04'});}
  cocoon(JR+5,18,7,3.6,0);cocoon(JR+14,52,8,3,1);cocoon(JR+6,86,6,4,0);
  /* the flower bed they grow from: dark soil, pebbles, a terracotta pot on the left, a watering can on the right */
  K.part(G,G=>{K.rect(G,x0,DN-9,x1-x0,9,(i,j)=>j===0&&hs(i,5)<.5?null:hs(i,j+40)<.06?'#a89a88':K.shade(['#24140e','#3a2216','#54341f','#6e4628'],.8-j*.09,i,j,.4));},{ol:'#160a06'});
  K.part(G,G=>{K.rect(G,tx-3,DN-19,13,3,(i,j)=>K.shade(['#7a3a20','#a8542c','#d07a44','#eca070'],.95-i*.06-j*.1,i,j,0));for(let j=0;j<9;j++){const n=Math.round(j*.3);K.rect(G,tx-2+n,DN-16+j,11-2*n,1,(i)=>K.shade(['#7a3a20','#a8542c','#d07a44','#eca070'],.85-i*.075,i+j,j,0));}},{ol:'#3a160a'});
  clump(tx+1,DN-22,4,LF);clump(tx+6,DN-23,3.6,LF);rose(tx+3,DN-25,2.4);
  const TN=['#3a5058','#5c7a84','#84a6ae','#b4d0d4'];K.part(G,G=>{K.rect(G,JR+7,DN-17,10,10,(i,j)=>j===0?TN[3]:j===5?TN[1]:K.shade(TN,.9-i*.085,i,j,0));K.line(G,JR+6,DN-12,JR+2,DN-17,TN[2]);K.line(G,JR+6,DN-11,JR+2,DN-16,TN[1]);K.rect(G,JR,DN-19,3,3,(i)=>i?TN[1]:TN[3]);for(let k=0;k<=8;k++)K.put(G,JR+8+k,DN-18-Math.round(3.4*Math.sin(k/8*Math.PI)),TN[k<4?3:1]);},{ol:'#16242a'});
  const b=K.bake(G);b.k=Y.k;return F.G0=b;},
 /* ---- the web: spokes, a spiral of capture silk, frame and anchor lines. rip 0..5 a ripple frame or -1; tear 0..4 how torn ---- */
 web(g,rip,tear){const F=FXS.B_web,Y=F.lay(g),key=Y.k+':'+rip+':'+tear;F.W0=F.W0||new Map();return K.memo(F.W0,key,()=>{const Q=Y.Q,cw=Math.round(g.W/Q),hx=Math.round(Y.x0/Q),hy=-HB,G=K.grid(cw+2*Y.PD,Y.UP+4,Y.PD,Y.UP);
  const S1='#f6dc84',S2='#fff4c8',S3='#c8a040',off=(x,y)=>{if(rip<0)return 0;const r=Math.hypot(x,y);return Math.round(1.3*Math.sin(r*.42-rip*Math.PI/3)*Math.exp(-r/55));};
  const cut=(x,y,k)=>tear>0&&hs(k,tear>2?7:3)<tear*.2+(x>0?.12:0)-(Math.abs(y)>30?.1:0),dang=[];
  /* the frame polygon and where a ray from the hub meets it */
  const hit=a=>{const dx=Math.cos(a),dy=Math.sin(a);let best=60;for(let k=0;k<FR.length;k++){const[p,q]=FR[k],[r,s]=FR[(k+1)%FR.length],ex=r-p,ey=s-q,den=dx*ey-dy*ex;if(Math.abs(den)<1e-6)continue;const t=(p*ey-q*ex)/den,u=(p*dy-q*dx)/den;if(t>0&&u>=0&&u<=1&&t<best)best=t;}return best;};
  K.part(G,G=>{const ln=(x1,y1,x2,y2,c,k)=>{if(cut((x1+x2)/2,(y1+y2)/2,k)){if(k%3===0)dang.push([x1,y1]);return;}K.line(G,hx+x1,hy+y1+off(x1,y1),hx+x2,hy+y2+off(x2,y2),c);};
   for(let k=0;k<FR.length;k++){const[a,b]=FR[k],[c2,d]=FR[(k+1)%FR.length];ln(a,b,c2,d,S3,900+k);}
   /* anchor lines: to the rose bush, the sunflower, and down to the jar's rim at both corners */
   ln(-44,-5,-hx-14,-2,S3,950);ln(-38,-34,-hx-20,-42,S3,954);ln(47,-3,Math.round(g.R/Q)+9-hx,-8,S3,951);ln(40,-36,Math.round(g.R/Q)+9-hx,-34,S3,955);ln(-33,31,Math.round(g.L/Q)-hx,HB,S3,952);ln(36,30,Math.round(g.R/Q)-hx,HB,S3,953);
   /* spokes */const NS=21,A=[];for(let k=0;k<NS;k++){const a=k/NS*Math.PI*2+(hs(k,1)-.5)*.1;A.push([a,hit(a)]);ln(Math.round(Math.cos(a)*3),Math.round(Math.sin(a)*3),Math.round(Math.cos(a)*A[k][1]),Math.round(Math.sin(a)*A[k][1]),k%3?S1:S2,k);}
   /* the spiral: one ring every 2.6 cells, straight from spoke to spoke as real capture silk is */
   for(let n=0;n<13;n++){const r=8+n*3.4;for(let k=0;k<NS;k++){const[a,L]=A[k],[b,M]=A[(k+1)%NS],ra=r+(hs(k,n)-.5)*.6,rb=r+(hs(k+1,n)-.5)*.6;if(ra>L-1.5||rb>M-1.5)continue;
     ln(Math.round(Math.cos(a)*ra),Math.round(Math.sin(a)*ra),Math.round(Math.cos(b)*rb),Math.round(Math.sin(b)*rb),n%4===0?S2:S1,100+n*40+k);}}
   /* the hub: a little pad of close silk round her waist */for(let k=0;k<12;k++){const a=k/12*Math.PI*2;K.line(G,hx,hy,hx+Math.round(Math.cos(a)*4),hy+Math.round(Math.sin(a)*4),S2);}
   /* torn ends hang down */for(const[x,y]of dang){const n=3+Math.floor(hs(x,y)*4);K.line(G,hx+x,hy+y,hx+x+(x>0?1:-1),hy+y+n,S1);}},{ol:null});
  const b=K.bake(G);return b;},12);},
 /* the dew: fixed spots on the spiral, a few twinkle each moment */
 dew(g){const F=FXS.B_web,Y=F.lay(g);if(F.D0&&F.D0.k===Y.k)return F.D0.d;const d=[];for(let n=1;n<12;n++)for(let k=0;k<21;k++){if(hs(k*3,n)>.16)continue;const a=(k+.5)/21*Math.PI*2,r=8+n*3.4;d.push([Math.round(Math.cos(a)*r),Math.round(Math.sin(a)*r),hs(n,k)]);}
  F.D0={k:Y.k,d};return d;},
 /* where the males end up when she is beaten: in a row on top of the tall sunflower, clear of the Jar cleared box. Cells from the hub */
 perch(g,k){const Y=FXS.B_web.lay(g);return[Math.round(g.R/Y.Q)+9-Math.round(Y.x0/Y.Q)+(k-1)*9,HB-72-(k===1?11:7)];},
 say(s,txt,o={}){if(o.x==null)s.tx=s.tx.filter(q=>q.x!=null);else if(s.tx.some(q=>q.x!=null&&Math.abs(q.x-o.x)<90&&Math.abs(q.y-o.y)<30))return;s.tx.push({s:txt,t:0,big:o.big||1,col:o.col||'#fff6e0',x:o.x,y:o.y,T:o.T||1.1});},
 bits(s,x,y,n,o){for(let i=0;i<n;i++){const a=(o.a0==null?0:o.a0)+Math.random()*(o.a1==null?6.28:o.a1),v=(o.v||60)*(.4+Math.random()*.8);s.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),t:0,T:(o.T||.7)*(.6+Math.random()*.6),c:o.c[i%o.c.length],gv:o.gv||0});}},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_web,Y=F.lay(g),Q=Y.Q,K2=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null;
  if(s.age<=dt*1.01||s.tx==null){Object.assign(s,{tx:[],pt:[],cs:[],legs:WV.pose('tuck'),dy:-110,rip:-1,ripT:0,ripA:0,ex:null,exT:0,palp:'rest',palpT:0,look:[0,1],br:0,tear:0,fall:0,fv:0,hot:0,fang:0,thr:0,
    ml:[{a:-2.2,r:34,v:.12},{a:.4,r:38,v:-.09},{a:2.5,r:30,v:.1}],seen:{},blk:0,wx:0,wy:0,gx:0,gy:0,gt:2.5,gph:0,mv:0});}
  const t=s.age,intro=!dead&&t<4.2;
  /* ---- the entrance: down her dragline from the top of the sky, legs tucked; then the legs open and she plucks the web ---- */
  if(intro){s.dy=t<1.3?-110*(1-sm(t/1.3)):t<1.75?-3*Math.sin((t-1.3)/.45*Math.PI)*(1-(t-1.3)/.45):0;if(t>2.05&&t<2.1&&!s.pl0){s.pl0=1;s.ripT=.9;s.ripA=1;F.bits(s,Y.x0,Y.hub,18,{c:['#cdeeff','#ffffff','#fff4c8'],v:130,T:.8,gv:200});}
   if(t>2.7&&!s.say0){s.say0=1;F.say(s,'INTO MY PARLOUR...',{big:1.3,col:'#fff0c0',T:1.6});s.palp='rub';s.palpT=1.4;}}
  /* ---- which drawn pose her legs ease toward ---- */
  let tp='rest';if(intro)tp=t<1.5?'tuck':t>1.95&&t<2.35?'pluck':'rest';
  if(!intro&&!dead){if(s.thr>0)tp='throw';else if(s.flT>0)tp='tuck';else if(p2&&s.p2t<1.6)tp='threat';else if(s.plT>0)tp='pluck';}
  if(dead)tp=s.dnt<.35?'tuck':'curl';
  let tgt=WV.pose(tp);
  /* her patrol: she never sits still for long; she walks her web from one spot to the next (head down, always), quicker in phase 2,
     runs down toward a fruit that lands on her silk, and backs off to the hub when a strand snaps */
  if(!intro&&!dead){s.gt-=dt;if(s.gt<=0){const W=[[0,0],[-24,-4],[22,-3],[-14,3],[16,2],[0,-6],[-30,0],[30,0],[-8,-2],[10,-5]];let w;do{w=W[Math.floor(Math.random()*W.length)];}while(w[0]===s.gx&&w[1]===s.gy);s.gx=w[0];s.gy=w[1];s.gt=(p2?2.2:3.8)+Math.random()*(p2?1.6:3);}
   const dx=s.gx-s.wx,dy=s.gy-s.wy,dd=Math.hypot(dx,dy),sp=(p2?24:15)*(s.rush>0?1.6:1);if(dd>.4){const st=Math.min(dd,sp*dt);s.wx+=dx/dd*st;s.wy+=dy/dd*st;s.mv=1;s.gph+=dt*(p2?15:11)*(s.rush>0?1.4:1);}else s.mv=0;s.rush=Math.max(0,(s.rush||0)-dt);}
  else s.mv=0;
  /* the gait: two sets of four legs swing in turn (right I and III with left II and IV, then the others); a swinging leg lifts its shin */
  if(s.mv&&(tp==='rest'||tp==='threat'))tgt=tgt.map((a,k)=>{const q=k%4,gr=(q+(k<4?0:1))%2,ph=s.gph+gr*Math.PI,sw=Math.sin(ph),lift=Math.max(0,Math.cos(ph));return[a[0]+13*sw,a[1]+9*sw-12*lift,a[2]+6*sw-10*lift];});
  /* idle life when she stands: each leg drifts a few degrees on its own slow wave (the 4 degree steps make it a stepped, drawn motion) */
  else if(!dead&&!intro&&tp==='rest')tgt=tgt.map((a,k)=>a.map((v,m)=>v+3.5*Math.sin(t*(.7+k*.09)+k*1.7+m)));
  s.legs=s.legs.map((a,k)=>a.map((v,m)=>ez(v,tgt[k][m],tp==='throw'||tp==='tuck'||s.mv?16:intro&&t<2?5:7,dt)));
  s.thr=Math.max(0,s.thr-dt);s.flT=Math.max(0,(s.flT||0)-dt);s.plT=Math.max(0,(s.plT||0)-dt);
  /* the casts: the silk line flies from her front feet to the wall, then sweeps across */
  for(const q of s.cs)q.t+=dt;s.cs=s.cs.filter(q=>q.t<.7);
  /* she plucks the web now and then to feel what is there */
  if(!intro&&!dead){s.plk=(s.plk==null?3:s.plk)-dt;if(s.plk<=0){s.plk=4+Math.random()*4;s.plT=.35;s.ripT=.9;s.ripA=.6;}}
  /* ripple frames */s.ripT=Math.max(0,s.ripT-dt);s.rip=s.ripT>0?Math.floor((.9-s.ripT)/.9*12)%6:-1;
  /* breath, feelers, eyes */s.br=Math.floor(t/.9)%2;s.palpT=Math.max(0,s.palpT-dt);if(s.palpT<=0)s.palp='rest';
  const lx=l.hx!=null&&!dead?cl((l.hx-Y.x0)/(g.W*.4),-1,1):0;s.look=[ez(s.look[0],lx,5,dt),1];
  s.exT=Math.max(0,s.exT-dt);if(s.exT<=0)s.ex=null;
  /* ---- phase 2: she rears up, her spots go red, fangs out; the males run for it ---- */
  if(p2&&!dead){const q=s.p2t;if(q<dt*1.5){F.say(s,'NO ESCAPE.',{big:1.5,col:'#ff6a5a'});if(!RMO)A.shakeJar(4*K2,.5);s.ripT=.9;s.ripA=1;}if(q>.35)s.hot=1;s.fang=q<2.2||Math.floor(t/3)%3===0?1:0;}
  /* ---- the males: they creep round the edge of the web; in phase 2 they flee, when she falls they come back and dance ---- */
  for(const[k,m]of s.ml.entries()){if(dead){if(!m.p)m.p=[Math.cos(m.a)*m.r,Math.sin(m.a)*m.r*.9];if(s.dnt>.5){const T=F.perch(g,k);m.p=[ez(m.p[0],T[0],3.2,dt),ez(m.p[1],T[1],3.2,dt)];}}else if(p2){m.r=ez(m.r,64,.8,dt);m.a+=m.v*dt*2;}else{m.a+=m.v*dt;if(Math.random()<dt*.3)m.v=-m.v;}m.f=(m.f||0)+dt*8;}
  /* ---- the defeat: the strands snap, the web tears, she curls up and drops away behind the jar ---- */
  if(dead){const d=s.dnt;if(!s.dd){s.dd=1;s.ex='shock';s.exT=9;F.say(s,'MY WEB!',{big:1.5,col:'#ff6a5a'});if(!RMO)A.shakeJar(5*K2,.5);s.ripT=.9;s.ripA=1;}
   s.tear=Math.min(4,Math.floor(d/.2));if(d>.85){s.fv+=900*dt;s.fall+=s.fv*dt/Q;}if(d>.8&&!s.d2){s.d2=1;F.bits(s,Y.x0+s.wx*Q,Y.hub+s.wy*Q,14,{c:['#fff4c8','#f6dc84','#cdeeff'],v:120,T:.9,gv:250});}
   if(d>1.9&&!s.d3){s.d3=1;const T=F.perch(g,0);F.say(s,'hooray!',{col:'#ffe0a0',x:Y.x0+(T[0]-14)*Q,y:Y.hub+(T[1]+4)*Q,T:1.4});}}
  /* ---- particles, text ---- */
  for(const q of s.pt){q.t+=dt;q.vy+=q.gv*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;}s.pt=s.pt.filter(q=>q.t<q.T);
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<q.T);},
 ev(s,n,o,A,g){const F=FXS.B_web,Y=F.lay(g),Q=Y.Q;if(s.dnt!=null||!s.tx)return;const pick=a=>a[Math.floor(Math.random()*a.length)];
  if(n==='wcast'){s.thr=.55;s.cs.push({t:-(o.n||0)*.12,y:o.y,id:o.id,k:s.cs.length,wx:s.wx,wy:s.wy});s.ripT=.9;s.ripA=.8;s.ex='glad';s.exT=.6;}
  if(n==='wcatch'){s.palp='rub';s.palpT=1.2;s.ex='glad';s.exT=1;s.gx=cl(Math.round((o.x-Y.x0)/Q*.7),-28,28);s.gy=4;s.gt=2.6;s.rush=1.2;if(Math.random()<.35)F.say(s,pick(SAY.catch),{col:'#ffb52e',x:o.x,y:o.y-34});}
  if(n==='wreel'){s.thr=.3;s.ripT=.9;s.ripA=.7;if(Math.random()<.4)F.say(s,pick(['COME HERE.','CLOSER...','UP YOU COME.']),{col:'#ff9a8a'});}
  if(n==='wsnap'){s.flT=.4;s.gx=0;s.gy=-6;s.gt=2.4;s.rush=.8;s.ex='shock';s.exT=.7;s.ripT=.9;s.ripA=1;F.say(s,pick(SAY.snap),{col:'#ff7a5a',x:o.x,y:o.y-30});F.bits(s,o.x,o.y,10,{c:['#fff4c8','#f6dc84','#cdeeff'],v:150,T:.7,gv:300});}
  if(n==='big'){s.ex='shock';s.exT=.6;F.say(s,pick(SAY.big),{big:1.3,col:'#ffd43b'});}},
 /* ---- behind the jar: the garden, the web, her ---- */
 /* a fruit wrapped in silk (it can't merge until its strand snaps): three bands of silk wound round it, the far side of each band in shadow,
    a tuft where she tied it off; drawn on the boss grid, cached per size. u 0..1 winds it on over 0.3 s, band by band */
 wrap(c,f,u,Q){const F=FXS.B_web;F.WR=F.WR||new Map();const st=Math.min(4,Math.floor(u*4.4)),k=f.l+':'+Math.round(f.r)+':'+Q+':'+st;let b=F.WR.get(k);
  /* silk wound round it from the bottom up: tilted bands that curve with the fruit, each with a lit top and a shaded underside, the fruit showing between them; one thread crosses back over the bands,
     and it is tied off with a little bow on top. Bands and gaps are whole cells, so it stays clean on a Cherry */
  if(!b){const r=f.r/Q,n=Math.ceil(r*2+8),G=NBK.grid(n,n),sp=r<7?4:r<11?5:r<16?6:8,th=r<11?2:3;
   NBK.part(G,G=>{for(let i=-n/2;i<n/2;i++)for(let j=-n/2;j<n/2;j++){const x=i+.5,y=j+.5,d=Math.hypot(x,y);if(d>r+.2)continue;const u=x/r,v=y+x*.32+(1-u*u)*r*.22,B=Math.floor(v+r*2),m=((B%sp)+sp)%sp,up=(r-v)/(2*r);
     if(m<th&&up<st/4+.05){const e=d>r-1;NBK.put(G,i,j,m===th-1?(e?'#8a7e60':'#c4b890'):e?'#d8d0b8':u<.15?'#ffffff':'#f0ead4');}}
    if(st>=4)for(let q=-r+1;q<r-1;q+=.5){const x=q,y=q*.75-r*.1;if(Math.hypot(x,y)<r-1){NBK.put(G,x,y,'#fffdf4');}}
    if(st>=4)for(const[a,bq,c]of[[0,0,1],[-1,-1,0],[1,-1,1],[-2,-2,0],[2,-2,1],[-2,-1,1],[2,-1,1]])NBK.put(G,a,Math.round(-r)+bq,c?'#c4b890':'#ffffff');},{ol:null});
   b=NBK.bake(G);F.WR.set(k,b);}
  if(b)NBK.draw(c,b,f.x,f.y,Q);},
 bg(c,g,s,t){if(!s.tx)return;const F=FXS.B_web,Y=F.lay(g),Q=Y.Q,dead=s.dnt!=null,dn=dead?s.dnt:0;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  if(!fxQn()){const G0=F.garden(g);c.drawImage(G0.cv,G0.ax*Q,Y.rim+G0.ay*Q,G0.w*Q,G0.h*Q);}
  /* the web (it fades as it tears away at the end) */
  const W0=F.web(g,s.ripA>.7||s.ripT>.5?s.rip:(s.ripT>0?s.rip:-1),s.tear);const wf=dead?cl((dn-1.2)/1.2,0,1):0;c.globalAlpha=s.p*.85*(1-Math.round(wf*4)/4);c.drawImage(W0.cv,W0.ax*Q,Y.rim+W0.ay*Q,W0.w*Q,W0.h*Q);
  /* dew on the silk: a soft blue drop, and a white glint that wanders round the web */
  if(s.tear<2){const D=F.dew(g),tw=Math.floor(t*5);for(const[x,y,h]of D){const px=Y.x0+x*Q,py=Y.hub+y*Q;c.fillStyle='#bfe6ff';c.fillRect(px,py,Q,Q);if(Math.floor(h*37+tw)%11===0){c.fillStyle='#ffffff';c.fillRect(px,py,Q,Q);c.fillRect(px-Q,py,Q,Q);c.fillRect(px+Q,py,Q,Q);c.fillRect(px,py-Q,Q,Q);c.fillRect(px,py+Q,Q,Q);}}}
  c.globalAlpha=s.p;
  /* the males, small on the edge of her web */
  for(const m of s.ml){const x=Y.x0+(m.p?m.p[0]:Math.cos(m.a)*m.r)*Q,y=Y.hub+(m.p?m.p[1]:Math.sin(m.a)*m.r*.9)*Q-(dead&&dn>1.7&&(Math.floor(dn*6)+Math.round(m.r))%2?2*Q:0);if(y<Y.rim-2*Q&&Math.abs(x-Y.x0)<80*Q)K.draw(c,WV.male(Math.floor(m.f),s.hot&&!dead?1:0),x,y,Q);}
  /* her dragline from the top of the sky in the entrance, and when she falls */
  const hx=Y.x0+fq(s.wx*Q,Q),hy=Y.hub+fq((s.wy||0)*Q,Q);
  if(s.dy<-1||dead&&dn<.85){c.fillStyle='#fff4c8';const y1=hy+(s.dy-22)*Q;for(let y=0;y<y1;y+=Q)c.fillRect(hx,fq(y,Q),Q,Q);}
  /* her */
  const ey=dead?(dn>.85?'x':'shock'):s.hot&&!s.ex?'angry':s.ex||'look',fade=dead&&dn>2.6?Math.min(1,Math.round((dn-2.6)/.6*4)/4):0;
  const B=WV.body({legs:s.legs,eyes:ey,look:s.look,fang:s.fang||ey==='angry'&&s.thr>0?1:0,palp:s.palp==='rub'?(Math.floor(t*6)%2?'rub':'rub2'):s.hot&&!dead?'up':'rest',br:s.br,hot:s.hot,fade:fade||undefined});
  K.draw(c,B,hx,hy+(s.dy+s.fall)*Q,Q);
  c.restore();},
 /* ---- in front of the fruit: the strands of silk in the jar, the casts, sparkles ---- */
 front(c,g,s,t){if(!s.tx)return;const F=FXS.B_web,Y=F.lay(g),Q=Y.Q,l=s.l;c.save();c.globalAlpha=s.p;
  const cell=(x,y,col)=>{c.fillStyle=col;c.fillRect(fq(x,Q),fq(y,Q),Q,Q);};
  /* each strand: three cells thick, a lit top, a gold middle, a dark underside; it reddens and frays as its load nears the limit, and shakes at it */
  for(const st of l.st||[]){const cs=s.cs.find(q=>q.id===st.id),rev=cs?cl((cs.t-.18)/.35,0,1):1;if(rev<=0)continue;const xl=g.L+(g.R-g.L)*rev,P=st.p,fd=st.br?cl(st.br/1.1,0,1):0,ld=st.br?0:cl(st.ld/(l.mx||10),0,1),hot=st.br?0:ld>=.8||st.dl<=0?2:ld>=.5||st.dl===1?1:0,
    [c1,c2,c3]=[['#fff4c8','#ffd860','#a8740e'],['#ffe8b0','#ffb040','#a04c10'],['#ffd0a0','#ff7a3a','#8a1c18']][hot],jt=hot>1&&!RMO?Math.floor(t*12)%2:0,seen=new Set();
   for(let k=0;k+1<P.length;k++){const[a,b]=P[k],[c2x,d]=P[k+1],n=Math.max(1,Math.ceil(Math.hypot(c2x-a,d-b)/(Q*.5)));for(let m=0;m<n;m++){const x=a+(c2x-a)*m/n,y=b+(d-b)*m/n,X=Math.round(x/Q),Yy=Math.round(y/Q)+(jt&&k%2?1:0);if(x>xl||seen.has(X+Yy*999))continue;seen.add(X+Yy*999);
     if(fd>0&&K.by(X,Yy)<fd)continue;const tw=((X+(Yy&1))%4+4)%4===0;c.fillStyle=c1;c.fillRect(X*Q,(Yy-1)*Q,Q,Q);c.fillStyle=tw?c3:c2;c.fillRect(X*Q,Yy*Q,Q,Q);c.fillStyle=c3;c.fillRect(X*Q,(Yy+1)*Q,Q,Q);
     /* frayed fibres stand off it */if(hot&&hs(X,st.id)<.07*hot){c.fillStyle=c1;c.fillRect((X+1)*Q,(Yy-2)*Q,Q,Q);c.fillRect((X+2)*Q,(Yy-3)*Q,Q,Q);if(hot>1){c.fillStyle=c2;c.fillRect((X-1)*Q,(Yy+2)*Q,Q,Q);c.fillRect((X-1)*Q,(Yy+3)*Q,Q,Q);}}}}
   /* dew hangs under it */
   if(!st.br)for(let k=3;k<P.length-1;k+=4){const[x,y]=P[k];if(x>xl)continue;cell(x,y+2*Q,'#ffffff');cell(x+Q,y+2*Q,'#bfe6ff');cell(x,y+3*Q,'#9fd8f0');cell(x+Q,y+3*Q,'#4a8ab0');}
   /* tied to the glass at both ends: a splayed foot of silk */if(!st.br)for(const[[x,y],sd]of[[P[0],1],[P[P.length-1],-1]]){if(x>xl+Q)continue;for(const[i,j]of[[0,-3],[0,-2],[1,-2],[0,2],[0,3],[1,2],[0,4]])cell(x+sd*i*Q-(sd<0?Q:0),y+j*Q,j<0?'#fff4c8':'#ffd860');}}
  /* fruit wrapped in silk */
  for(const w of l.wr||[]){const f=w.f&&!w.f.dead?{x:w.f.x,y:w.f.y,r:w.r,l:w.l}:w;F.wrap(c,f,w.u,g.P);}
  /* the casts: a glinting line from her front feet down to the left wall, then it sweeps to the right wall */
  for(const q of s.cs){if(q.t<0)continue;const u=cl(q.t/.18,0,1),fx=Y.x0+(q.wx-13-q.k*4)*Q,fy=Y.hub+(q.wy+40)*Q,tx=g.L+2*Q,ty=q.y,x=fx+(tx-fx)*u,y=fy+(ty-fy)*u,n=Math.ceil(Math.hypot(x-fx,y-fy)/(Q*.5));if(q.t>.55)continue;
   for(let m=0;m<n;m++){const xx=fx+(x-fx)*m/n,yy=fy+(y-fy)*m/n;cell(xx,yy,m%6===0?'#ffffff':'#ffe88a');}const sx=q.t<.18?x:g.L+(g.R-g.L)*cl((q.t-.18)/.35,0,1);cell(sx,(q.t<.18?y:q.y)-Q,'#ffffff');cell(sx-Q,(q.t<.18?y:q.y)-Q,'#fff4c8');cell(sx+Q,(q.t<.18?y:q.y)-Q,'#fff4c8');}
  for(const q of s.pt){const u=q.t/q.T;if(u>.7&&K.by(Math.round(q.x/Q),Math.round(q.y/Q))<(u-.7)/.3)continue;cell(q.x,q.y,q.c);}
  c.restore();},
 /* over everything: her words */
 top(c,g,s,t){if(!s.tx)return;const F=FXS.B_web,Y=F.lay(g),Q=Y.Q;
  /* what each strand holds and what it takes to snap it */
  if(s.dnt==null)for(const st of s.l.st||[]){if(st.br||st.t<.6)continue;const m=s.l.mx||10,K1=g.K||1,[x,y]=st.p[2],hot=st.ld>=m*.8,tx=Math.min(st.ld,m)+'/'+m,lx=x+12*K1,ly=y-17*K1,z=21*K1;c.globalAlpha=s.p;for(const[a,b]of[[-1.5,0],[1.5,0],[0,-1.5],[0,1.5]])T(c,tx,lx+a*K1,ly+b*K1,z,'#3b2346','center',FD);T(c,tx,lx,ly,z,hot?'#ff7a5a':'#ffd860','center',FD);}
  for(const q of s.tx){const u=q.t/q.T,sz=Math.round((18+7*(q.big-1)*2)*(g.K||1)*(u<.1?.6+u/.1*.4:1)),x=q.x!=null?cl(q.x,g.L+60,g.R-60):Y.x0,y=(q.y!=null?q.y:Y.rim-12*Q)-u*24;
   c.globalAlpha=s.p*Math.min(1,(1-u)*3);T(c,q.s,x+2,y+2,sz,'#1a1420','center',FD);T(c,q.s,x,y,sz,q.col,'center',FD);}c.globalAlpha=1;}
};
})();
/* ---------- nbmap.js (art/maps, 19 Dec 2026): helpers for the five new bosses' maps (Maestro, Weaver, Grandmaster, Portrait, Sky Whale). Load after map-kit.js and the bosses' sprite files (nb-kit.js first).
 The new bosses are drawn on their maps from their own sprite parts (not captured from their jar scenes), posed by the map on whole cycles, so every loop is seamless by construction.
 NBM.comp(parts) puts baked parts ({cv,w,h,ax,ay}) at their anchors on one canvas, one boss cell to one pixel.
 NBM.shrink(c,r) redraws a composed boss smaller (r = 4/5, 2/3, 4/7...) for bosses too big to stand at their true size: each map cell takes the colour that covers most of it,
  dark outline cells win close votes so thin outlines survive, and the silhouette is outlined again in the sprite's own outline colour. Every pose is shrunk once and cached.
 NBM.fr(key,fn) caches one finished frame. NBM.spr(k,cv,x,y,o) makes the map sprite object (x,y the origin on the map). ---------- */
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
/* ---------- The Weaver's map (art/maps/weaver-map.js, 19 Dec 2026): The Kitchen Garden at Dawn.
 A dewy kitchen garden just after sunrise, the sun half up over misty hills, pink clouds drifting.
 Top terrace: a broken greenhouse with cobwebs in its smashed panes, a pumpkin patch, a scarecrow wrapped head to boot in silk (her pantry starts here), a watering can.
 Middle terrace: a bean teepee and rows of cabbages, three giant sunflowers whose stalks hold the top of her web.
 The floor: her web, golden silk strung between a sunflower stalk and a tall stake, with silk-wrapped fruit hanging in it (one of them a cherry) and two flies;
 dew glints along the threads, a tiny male orb-weaver creeps along the top thread, cabbage-white butterflies flit round the garden. A wheelbarrow of pumpkins and stacked clay pots on the left.
 The Weaver (weaver.js parts) sits head-down at the hub at 3/4 of her jar size. At the boss stop she drops down a dragline from the tallest sunflower, curled up, then unfolds,
 rubs her feelers, and idles on a whole 8 s loop: breathing, reaching one leg out to feel the web (a tremor runs out along the thread), rubbing her feelers.
 ---------- */
if(typeof MPF!=='undefined')MPF.web=()=>{const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,signs,rock,bush,clouds}=MK;
const C={sky:['#3a4a86','#4c5c98','#6270aa','#7c86b8','#9c9cc4','#c0aac4','#dcb4b8','#eebfaa','#f6cca0'],sun:['#fff4c0','#ffe090','#f8b878'],
 far:['#a8a2c4','#9692b6','#8482a6'],near:['#7c9a74','#6a8a64','#5a7a56'],cl:['#fff0e8','#f8d4d0','#e8b4bc','#c894a8'],
 g1:['#8ab86a','#74a258','#5e8a48','#4a7238','#385a2c'],g2:['#84b066','#6e9a54','#588444','#446c36','#32562a'],g3:['#7ea862','#689250','#527c40','#3e6432','#2e4e26'],
 soil:['#8a6448','#6e4e38','#563c2c','#3e2a20'],brick:['#b8705a','#9a5a48','#7c4638','#5e342a','#42241e'],stone:['#b4aa98','#9a907e','#807766','#665e50','#4c463a'],
 path:['#d6c4a0','#c0ae8a','#a89676','#8e7e62','#74664e'],wood:['#c89a64','#a87c4c','#886038','#664628','#46301c'],glass:['#e8f4f8','#bcdce8','#8ab8cc','#5a8aa4'],
 frame:['#f4f0e6','#d4cec0','#a8a294'],silk:['#fffbe8','#f4e2a0','#d4b46a'],coc:['#f6f4ee','#dedad0','#bab4a8','#908a7e'],
 pet:['#ffe060','#f4b830','#d08a20'],seed:['#7a4a22','#5a3418','#3e2410'],leaf:['#6aa050','#548a40','#407032','#305a26','#22441c'],
 cab:['#c4e49c','#a2cc7e','#80b064','#62904c'],pump:['#ffa848','#ec862e','#c4621e','#8a4416'],bean:['#8ac85a','#64a440'],clay:['#d8805a','#b8623e','#8e462a','#62301c'],
 hat:['#e8c870','#c8a050','#9a7834'],tin:['#a8c0c8','#86a0aa','#64808c','#4a6270'],fly:['#2e2e3e','#c8dcf0'],bfly:['#ffffff','#e4e6ee','#2e2e3e']};
const sp=sprs(),R=.75,HX=73,HY=114;
/* the web's frame: top-left on a sunflower stalk, top-right on a stake, bottom corners pegged to the ground */
const FA=[53,95],FB=[93,93],FC=[92,152],FD=[62,151],FR=[FA,FB,FC,FD],NR=14;
function rayEnd(a){const dx=Math.cos(a),dy=Math.sin(a);let best=1e9,pt=null;for(let i=0;i<4;i++){const[p,q]=[FR[i],FR[(i+1)%4]],ex=q[0]-p[0],ey=q[1]-p[1],den=dx*ey-dy*ex;if(Math.abs(den)<1e-9)continue;
 const t=((p[0]-HX)*ey-(p[1]-HY)*ex)/den,u=((p[0]-HX)*dy-(p[1]-HY)*dx)/den;if(t>0&&u>=0&&u<=1&&t<best){best=t;pt=[HX+dx*t,HY+dy*t];}}return pt;}
const RAYS=[];for(let i=0;i<NR;i++){const a=(i+.5)/NR*Math.PI*2;RAYS.push(rayEnd(a));}
const lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
function line(G,a,b,col){const n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])));for(let k=0;k<=n;k++){const p=lerp(a,b,k/n);px(G,Math.round(p[0]),Math.round(p[1]),typeof col==='function'?col(k/n):col);}}
/* dew drops: where the capture rings cross the rays, a few of them */
const DEW=[];for(let k=2;k<9;k++)for(let i=0;i<NR;i++)if(hs(i,k*3)>.72){const p=lerp([HX,HY],RAYS[i],k/9.5);DEW.push([Math.round(p[0]),Math.round(p[1]),hs(k,i)]);}
/* -------- still world -------- */
function sunflower(G,x,y,h,tilt){ob(G);const hy=y-h;rope(G,[[x,y,1],[x+tilt*.4,y-h*.5,.9],[x+tilt,hy+3,.8]],[C.leaf[1],C.leaf[2],C.leaf[3],C.leaf[3],C.leaf[4]]);
 for(const[ly,sd]of[[y-h*.3,-1],[y-h*.55,1],[y-h*.75,-1]]){const lx=x+tilt*((y-ly)/h);for(let i=1;i<=4;i++){px(G,lx+sd*i,ly-Math.round(i*.6),C.leaf[i<3?1:2]);px(G,lx+sd*i,ly-Math.round(i*.6)+1,C.leaf[3]);}}ol(G);
 ob(G);const cx=x+tilt,cy=hy;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const d=Math.hypot(i,j*1.1);if(d>5.3)continue;const a=Math.atan2(j,i),pe=d>3?((Math.floor((a+Math.PI)/(Math.PI*2)*12)%2)?C.pet[0]:C.pet[1]):null;
  px(G,cx+i,cy+j,d<=3?(hs(i+9,j+9)>.6?C.seed[0]:d>2.2?C.seed[2]:C.seed[1]):d>4.6&&pe===C.pet[1]?C.pet[2]:pe);}ol(G);}
function greenhouse(G){const x0=62,x1=93,yb=57,yt=41;ob(G);
 for(let y=yt;y<=yb;y++)for(let x=x0;x<=x1;x++){const fr=(x-x0)%6===0||y===yt||y===yb||y===yt+8;let c=fr?(x===x0||y===yb?C.frame[2]:C.frame[0]):(x+y)%9===0?C.glass[0]:y<yt+8?C.glass[1]:C.glass[2];
  /* smashed panes: dark holes with shards round the edge */for(const[bx,by2,br]of[[71,45,2.4],[85,52,2.8],[78,44,1.6]]){const d=Math.hypot(x-bx,(y-by2)*1.2);if(!fr&&d<br)c=d<br-1?'#2c3a3a':C.glass[3];}
  if(x>=74&&x<=79&&y>=yt+9&&!fr)c=y===yt+9?C.frame[1]:C.glass[3];px(G,x,y,c);}
 /* the roof: two slopes to a ridge */for(let y=33;y<yt;y++){const hw=Math.round((y-33)/(yt-33)*16);for(let x=78-hw;x<=78+hw&&x<=x1+1;x++){if(x<x0-1)continue;const fr=x===78||(x-x0)%6===0||y===yt-1;px(G,x,y,fr?C.frame[0]:x<78?C.glass[1]:C.glass[2]);}}
 /* plants inside the glass */for(const[x,h]of[[64,5],[67,7],[82,4],[89,6],[91,3]])for(let j=0;j<h;j++)px(G,x+(j%2),yb-1-j,j>h-3?C.leaf[1]:C.leaf[2]);ol(G);
 /* cobwebs in two corners */ob(G);for(let k=0;k<5;k++){px(G,x0+1+k,yt+1,C.silk[1]);px(G,x0+1,yt+1+k,C.silk[1]);px(G,x0+1+k,yt+1+(4-k),C.silk[0]);}for(let k=0;k<4;k++){px(G,x1-1-k,yt+1,C.silk[1]);px(G,x1-1-k,yt+1+(3-k),C.silk[0]);}}
function scarecrow(G,x,y){ob(G);rect(G,x,y-18,1,19,C.wood[2]);rect(G,x-6,y-16,13,1,C.wood[1]);ol(G);
 /* wrapped up: a silk bundle over the crossbar, two boots poking out, the straw hat still on top */
 ob(G);for(let j=-14;j<=0;j++){const w=j<-11?3:j<-8?5+Math.round((j+11)*.5):5-Math.round((j+8)*.12);for(let i=-w;i<=w;i++){const bd=(j*2+i*3+40)%7===0;px(G,x+i,y-4+j,bd?C.coc[2]:i<-w+2?C.coc[0]:i>w-2?C.coc[2]:C.coc[1]);}}
 for(let i=-7;i<=7;i++)px(G,x+i,y-16,(i+16)%3===0?C.coc[2]:C.coc[1]);rect(G,x-2,y-3,2,2,C.wood[3]);rect(G,x+1,y-3,2,2,C.wood[3]);ol(G);
 ob(G);rect(G,x-4,y-21,9,1,C.hat[1]);rect(G,x-2,y-24,5,3,(i,j)=>j===0?C.hat[0]:j===2?C.hat[2]:C.hat[1]);px(G,x+2,y-22,'#c84848');ol(G);}
function pumpkin(G,x,y,r){ob(G);ball(G,x,y-r*.7,r,r*.75,C.pump);for(let j=-1;j<=1;j++)px(G,x,y-r*.7+j,C.pump[2]);px(G,x,y-r*1.4,C.leaf[3]);px(G,x+1,y-r*1.5,C.leaf[2]);ol(G);}
function cabbage(G,x,y){ob(G);ball(G,x,y-2,2.6,2,C.cab);px(G,x,y-2,C.cab[3]);px(G,x-1,y-3,C.cab[0]);ol(G);}
function beans(G,x,y){ob(G);for(const sd of[-1,0,1])rope(G,[[x+sd*5,y,.5],[x,y-18,.5]],[C.wood[1],C.wood[2],C.wood[3],C.wood[3],C.wood[4]]);
 for(let j=0;j<16;j++){const w=Math.round((16-j)/16*5);for(const sd of[-1,1]){const xx=x+sd*w+(j%3===0?sd:0);if(hs(j,sd+2)>.25)px(G,xx,y-j,j%4===0?C.bean[0]:C.leaf[2]);if(j%5===2)px(G,xx,y-j+1,C.bean[1]);}}ol(G);}
function stake(G,x,y,h){ob(G);rect(G,x,y-h,2,h+1,(i,j)=>i===0?C.wood[1]:C.wood[3]);px(G,x,y-h-1,C.wood[2]);ol(G);}
function can(G,x,y){ob(G);rect(G,x,y-5,6,5,(i,j)=>j===0?C.tin[0]:i===0?C.tin[1]:i>4?C.tin[3]:C.tin[2]);for(let k=0;k<4;k++)px(G,x+6+k,y-3-k,C.tin[2]);px(G,x+10,y-7,C.tin[1]);for(let i=1;i<5;i++)px(G,x+i,y-7+(i===1||i===4?1:0),C.tin[3]);ol(G);}
function barrow(G,x,y){ob(G);for(let j=0;j<5;j++)for(let i=0;i<12-j;i++)px(G,x+j*.5+i,y-8+j,j===0?C.tin[0]:i<1?C.tin[1]:C.tin[2]);rope(G,[[x+11,y-5,.5],[x+16,y-3,.5]],C.wood);px(G,x+4,y-2,C.wood[3]);px(G,x+4,y-1,C.wood[3]);ol(G);
 ob(G);ball(G,x+3,y-2,2.2,2.2,[C.tin[1],C.tin[2],C.tin[3],C.tin[3],'#3a4850']);ol(G);pumpkin(G,x+4,y-8,2.6);pumpkin(G,x+8,y-8,2.2);}
function pots(G,x,y){for(const[dx,dy,w]of[[0,0,5],[6,0,5],[3,-4,5],[3,-7,4]]){ob(G);rect(G,x+dx,y+dy-3,w,1,C.clay[0]);rect(G,x+dx+.5,y+dy-2,w-1,3,(i,j)=>i===0?C.clay[1]:C.clay[2]);ol(G);}}
/* the web: radials from the hub to the frame, capture rings at fractions of each radial, the frame threads and their anchor lines */
function web(G){ob(G);const S=C.silk;
 /* anchor lines to the stalk, the stake and the ground */line(G,FA,[51,86],S[2]);line(G,FB,[94,86],S[2]);line(G,FC,[92,141],S[2]);line(G,FD,[56,141],S[2]);
 for(let i=0;i<4;i++)line(G,FR[i],FR[(i+1)%4],S[1]);
 for(const e of RAYS)line(G,[HX,HY],e,u=>u<.12?S[0]:S[1]);
 for(let k=2;k<9;k++){const f=k/9.5;for(let i=0;i<NR;i++){const a=lerp([HX,HY],RAYS[i],f),b=lerp([HX,HY],RAYS[(i+1)%NR],f);line(G,a,b,k%2?S[1]:S[2]);}}
 /* the gold zig-zag band some orb-weavers weave through the middle */for(let k=-6;k<=6;k++)px(G,HX+(k%2?1:-1),HY+k,S[2]);}
function cocoon(G,x,y,h,leaf){ob(G);px(G,x,y-h-1,C.silk[1]);for(let j=0;j<h;j++){const w=Math.round(Math.sin((j+.5)/h*Math.PI)*h*.32+.4);for(let i=-w;i<=w;i++)px(G,x+i,y-h+j,(i+j*2+20)%5===0?C.coc[2]:i===-w?C.coc[0]:i===w?C.coc[2]:C.coc[1]);}
 if(leaf){px(G,x+1,y-h-1,C.leaf[1]);px(G,x+2,y-h-2,C.leaf[0]);px(G,x,y-h,'#c83440');}ol(G);}
function fly(G,x,y){ob(G);px(G,x,y,C.fly[0]);px(G,x+1,y,C.fly[0]);px(G,x-1,y-1,C.fly[1]);px(G,x+2,y-1,C.fly[1]);ol(G);}
const world=function(){const G=cg();sky(G,C.sky,{pw:1.15,lx:22,ly:31,lr:30,la:1.4});
 /* the sun, half up behind the far hills */for(let j=-7;j<=0;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i,j);if(d>7)continue;px(G,22+i,27+j,d<4.5?C.sun[0]:d<6?C.sun[1]:C.sun[2]);}
 ridge(G,x=>8+Math.sin(x/13)*2.4+Math.sin(x/5+1)*.7,C.far,{lit:2,dn:1});ridge(G,x=>3.5+Math.sin(x/9+2)*1.6,C.near,{lit:2,dn:1});
 /* far hedgerows and a little farmhouse: cream walls, a red tiled roof, a lit window, a chimney */for(let x=33;x<50;x++)for(let y=mT(x)-3;y<mT(x);y++)px(G,x,y,y===mT(x)-3?C.near[0]:C.near[1]);
 {const b=mT(41)-2;ob(G);for(let x=37;x<=45;x++)for(let y=b-4;y<=b;y++)px(G,x,y,x===45||y===b?C.frame[2]:x>=43?C.frame[1]:C.frame[0]);
  for(let r=0;r<5;r++)for(let x=36+r;x<=46-r;x++)px(G,x,b-5-r,r===0?C.brick[3]:(x+r)%3===0?C.brick[2]:x>41?C.brick[1]:C.brick[0]);
  for(let y=b-10;y<=b-7;y++){px(G,44,y,C.brick[2]);px(G,45,y,C.brick[3]);}
  px(G,39,b-3,C.sun[0]);px(G,39,b-2,C.sun[1]);px(G,42,b-1,C.wood[3]);px(G,42,b-2,C.wood[3]);px(G,42,b,C.wood[4]);ol(G);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:11,ny:7,tint:(x,y,z,col,v,d)=>{
  /* beds of dark soil */if(z===3&&x>=8&&x<=25&&y>=76&&y<=99&&((y-76)%6)<3&&mpd(x,y)>3.4)return(y-76)%6===0?C.soil[0]:C.soil[1];
  /* dew on the grass */if(hs(x,y*7)>.985&&v<3&&mpd(x,y)>3)return'#f4fff0';return null;}});
 wall(G,2,C.brick,{st:'brick',moss:[C.leaf[1],C.leaf[2]]});wall(G,4,C.stone,{st:'stone',moss:[C.leaf[1],C.leaf[2]]});
 lane(G,{p:C.path,f:C.stone,st:'sand'});
 /* top terrace */scarecrow(G,9,55);greenhouse(G);pumpkin(G,44,51,3);pumpkin(G,49,49,2.2);pumpkin(G,47,55,2.5);can(G,84,58);bush(G,57,37,2.2,C.leaf,2);
 /* middle terrace */beans(G,5,95);for(let r=0;r<4;r++)for(let c=0;c<3;c++)cabbage(G,12+c*5+(r%2)*2,80+r*6);
 sunflower(G,52,99,19,-1);sunflower(G,74,95,27,0);sunflower(G,86,97,20,1);bush(G,92,100,2.4,C.leaf,2);
 /* the floor */barrow(G,5,126);pots(G,6,148);rock(G,18,134,2,1.4,C.stone);stake(G,93,141,52);
 web(G);cocoon(G,64,104,6,0);cocoon(G,84,126,7,1);cocoon(G,61,128,5,0);fly(G,80,102);fly(G,66,120);
 return MK.cv(G);};
const fore=function(){const G=cg();
 /* soft clumps of long grass in the two bottom corners, lit from the dawn side, with a dandelion clock and a flower in each */
 const tuft=(cx,w,h,sd)=>{ob(G);for(let i=-w;i<=w;i++){const x=cx+i,u=Math.abs(i)/(w+1),hh=Math.max(1,Math.round(h*(1-u*u)*(.75+hs(x,sd)*.4)));
   for(let j=0;j<hh;j++){const y=159-j,top=j>=hh-1;px(G,x,y,top?C.leaf[0]:j>hh*.55?C.leaf[1]:j>hh*.25?C.leaf[2]:C.leaf[3]);}
   if(hh>3&&hs(x,sd+3)>.55)px(G,x+(i<0?-1:1),160-hh,C.leaf[0]);}ol(G,G.n,C.leaf[4]);};
 tuft(2,4,7,1);tuft(9,3,5,2);tuft(91,5,8,3);tuft(84,3,5,4);
 ob(G);for(let y=148;y<154;y++)px(G,3,y,C.leaf[2]);for(const[i,j]of[[0,-1],[-1,0],[1,0],[0,1],[-1,-1],[1,1],[1,-1],[-1,1],[0,0]])px(G,3+i,146+j,j===0&&i===0?C.frame[1]:'#ffffff');ol(G,G.n,C.frame[2]);
 ob(G);for(let y=150;y<154;y++)px(G,89,y,C.leaf[2]);for(const[i,j]of[[0,-1],[-1,0],[1,0],[0,1]])px(G,89+i,148+j,C.pet[0]);px(G,89,148,C.pet[2]);ol(G);
 return MK.cv(G);};
const sign=signs({post:C.wood,board:C.wood,cloth:[C.coc[1],C.coc[0],C.coc[2],C.coc[3]],orn:G=>{for(let k=0;k<4;k++){px(G,1+k,1,C.silk[1]);px(G,1,1+k,C.silk[1]);px(G,4-k,1+k,C.silk[0]);}},born:G=>{px(G,15,4,C.silk[0]);px(G,15,5,C.silk[1]);px(G,15,6,C.wood[4]);}});
/* -------- live parts -------- */
const BF=[['ww.ww','wwkww','.w.w.'],['..w..','.wkw.','..k..']];
const L0=WV.pose('pluck'),L1=WV.pose('pluck','rest'),LT=WV.pose('tuck');
const spi=(o)=>NBM.mem('wv'+JSON.stringify(o),()=>NBM.shrink(NBM.comp([[WV.body(o),0,0]]),R,{dw:1.1}));
const MG=[['d..ggg..d','.d.gGo.d.','..dgood..','dddkskddd','..dsSsd..','.d.ksk.d.','d.......d'],['.d.ggg..d','.d.gGo.d.','d.dgoodd.','.ddkskd.d','.ddsSsd..','d..ksk.dd','......d..']],
 male=(f,sc)=>({cv:sp('wm'+f%2,9,7,G=>grid(MG[f%2],{d:'#2a1a3a',k:'#2a1a3a',g:'#e8bc5c',G:'#fff0a0',o:'#a8762a',s:'#9a94a8',S:'#d8d4e4'},G,0,0)),w:9,h:7,ox:4,oy:5});
/* her idle on a whole 8 s loop at 6 frames a second: breathing every second, one leg reaching out on the web, her feelers rubbing */
function idle(q){const s=q/6,mx=s<3?0:s<3.34?.5:s<4.5?1:s<4.84?.5:0,palp=s>=5.5&&s<6.5?(q%2?'rub2':'rub'):'rest';return{legs:mx===0?L0:mx===1?L1:WV.mix(L0,L1,.5),eyes:'look',look:[-1,1],palp,br:Math.floor(s)%2};}
/* the web is one object that reaches row 152, so what lives on it stands at row 153 and is drawn over it */
MAPS.web={world,fore,sign,
 fx(b,t,P,st){const q=Math.floor(t*6);
  clouds(b,t,[[0,5,.5,0],[2,12,-.35,40],[1,19,.4,70]],C.cl,sp,'wcl');
  /* dew glints along the threads, each on its own whole 4 s cycle */
  for(let i=0;i<DEW.length;i++){const u=(t/4+DEW[i][2])%1;if(u>.1)continue;b.push({k:'wd'+i,x:DEW[i][0],y:DEW[i][1],w:1,h:1,z:153,cv:sp('wdw',1,1,G=>px(G,0,0,'#ffffff'))});}
  /* the little male creeps along the top thread and back, every 16 s */
  {const u=(t/16)%1,tr=u<.5?u*2:2-u*2,x=Math.round(88-tr*26),y=Math.round(FA[1]+(x-FA[0])*(FB[1]-FA[1])/(FB[0]-FA[0]))-2,s=male(q%4,u>=.5&&MK.ST.ea>=0?1:0);b.push({k:'wml',x:x-s.ox,y:y-s.oy,w:s.w,h:s.h,cv:s.cv,z:153});}
  /* cabbage whites flutter round the garden on closed loops */
  for(let n=0;n<3;n++){const P2=[9,12,10][n],a=(t/P2+n/3)*Math.PI*2,cx=[24,40,12][n],cy=[64,80,112][n],x=Math.round(cx+Math.cos(a)*10),y=Math.round(cy+Math.sin(a*2)*4+Math.sin(t*5+n)*1),fl=Math.floor(t*8+n)%2;b.push({k:'wbf'+n+fl,x:x-2,y,w:5,h:3,cv:sp('wbf'+fl,5,3,G=>grid(BF[fl],{w:C.bfly[0],k:C.bfly[2]},G,0,0))});}
  /* chimney smoke from the far farmhouse: three puffs rising and thinning on a whole 6 s loop */
  for(let n=0;n<3;n++){const u=(t/6+n/3)%1,y=Math.round(mT(41)-14-u*10),x=Math.round(44+Math.sin(u*5+n)*1+u*3),r=u<.4?0:u<.75?1:2,kk='wsm'+r;b.push({k:kk+n,x,y,w:3,h:2,cv:sp(kk,3,2,G=>{const P=[['.ww','www'],['.w.','w.w'],['..w','w..']][r];grid(P,{w:r?C.cl[1]:C.cl[0]},G,0,0);})});}
  const ea=MK.ST.ea,on=ea>=0;
  /* while the player walks the last stretch her idle frames are built, one a call */
  if(!on){if(st&&st.cur>=1){const n=MAPS.web.wn=(MAPS.web.wn||0)+1;if(n<=48)spi(idle(n-1));}return;}
  let o,dy=0;if(ea<1.3){const u=ea/1.3;dy=-Math.round(46*(1-u)*(1-u)*(1-u))+(u>.8?Math.round(Math.sin((u-.8)/.2*Math.PI)*2):0);o={legs:LT,eyes:'look',look:[0,1],palp:'rest',br:0};}
  else if(ea<1.8){const k=Math.min(3,Math.floor((ea-1.3)/.17)+1);o={legs:k>=3?L0:WV.mix(LT,L0,k/3),eyes:'look',look:[-1,1],palp:'rest',br:0};}
  else if(ea<2.6)o={legs:L0,eyes:'glad',look:[-1,1],palp:Math.floor(ea*6)%2?'rub2':'rub',br:0};
  else o=idle(q%48);
  const s=spi(o),bx=HX-s.ox,byy=HY+dy-s.oy;
  /* the dragline she came down on, from the tallest sunflower's head */
  {const y1=HY+dy-Math.round(19*R)-1,kk='wdl'+y1;if(y1>70)b.push({k:kk,x:74,y:70,w:1,h:y1-70,z:153.5,cv:sp(kk,1,y1-70,G=>{for(let y=0;y<y1-70;y++)px(G,0,y,y%5===4?C.silk[2]:C.silk[0]);})});}
  b.push({k:'wboss',x:bx,y:byy,w:s.w,h:s.h,cv:s.cv,z:153.5});
  /* when she reaches out (2.5 to 4.5 s of her loop), a tremor runs out along the thread under her leg */
  if(ea>=2.6){const s2=(q%48)/6;if(s2>=3.34&&s2<4.5){const k=Math.floor((s2-3.34)*6),e=RAYS[8],p=lerp([HX,HY],e,.35+k*.09);b.push({k:'wtr',x:Math.round(p[0]),y:Math.round(p[1]),w:1,h:1,z:154,cv:sp('wdw',1,1,G=>px(G,0,0,'#ffffff'))});}}}};
};
})();
