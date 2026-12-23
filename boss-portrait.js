/* The Portrait (rule paint), one of the Duet bosses: the drawing kit (NBK), her sprites (DUC), the paint on the fruit (pntF), her jar scene (FXS.B_paint), arena, sounds and map (MPF.paint). Everything but the rule, which is in engine.js (search pnTick). Loads after mapset.js and rogue-ui.js; fxlab.html loads it after fx.js. See BOSSES.md "The Portrait". */
(function(){
if(typeof FXS==='undefined')return;
/* ---------- the kit (from the Duet branch, the same one The Weaver, The Maestro and The Grandmaster carry): a pose is a grid of cells, each part outlined on its own, lit from the upper left, then baked to one small canvas ---------- */
const NBK=(()=>{
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(i,j)=>(BY[((j%4)+4)%4*4+((i%4)+4)%4]+.5)/16;
const hs=(a,b=0)=>{const h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h);};
const OUT='#2a1a3a';
/* colours as packed ABGR ints for ImageData (little endian), cached */
const CI={},CS=[];
function ci(h){if(h==null)return 0;if(typeof h==='number')return h;let v=CI[h];if(v!=null)return v;const x=(typeof FXP!=='undefined'&&FXP[h])||h;
 const r=parseInt(x.slice(1,3),16),g=parseInt(x.slice(3,5),16),b=parseInt(x.slice(5,7),16);v=CI[h]=((255<<24)|(b<<16)|(g<<8)|r)>>>0;return v;}
/* a grid centred on its anchor: cell (i,j) lives at (i+ox, j+oy). id marks the part that wrote it (0 empty, 65535 outline) */
function grid(w,h,ox,oy){return{w,h,ox:ox==null?w>>1:ox,oy:oy==null?h>>1:oy,c:new Uint32Array(w*h),id:new Uint16Array(w*h),pid:0,cur:0,ol:OUT};}
function put(G,i,j,col){if(col==null||col===false)return;i=Math.floor(i);j=Math.floor(j);const x=i+G.ox,y=j+G.oy;if(x<0||y<0||x>=G.w||y>=G.h)return;const k=y*G.w+x;G.c[k]=ci(col);G.id[k]=G.cur;}
function get(G,i,j){const x=Math.floor(i)+G.ox,y=Math.floor(j)+G.oy;if(x<0||y<0||x>=G.w||y>=G.h)return 0;return G.c[y*G.w+x];}
function has(G,i,j){const x=Math.floor(i)+G.ox,y=Math.floor(j)+G.oy;if(x<0||y<0||x>=G.w||y>=G.h)return false;return G.c[y*G.w+x]!==0;}
/* a part: everything fn draws gets one id, then a dark line is drawn round it (over older parts too, so overlaps read).
   o.ol: outline colour (null = none); o.soft: outline only against empty cells (a part that should melt into what is behind it) */
function part(G,fn,o={}){const id=++G.pid;G.cur=id;fn(G);G.cur=0;const ol=o.ol===undefined?G.ol:o.ol;if(ol==null)return;const oc=ci(ol),W=G.w,H=G.h,A=[];
 for(let k=0;k<W*H;k++)if(G.id[k]===id)A.push(k);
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
return{grid,part,put,get,has,ell,disc,rect,poly,cap,chain,line,shade,lit,by,hs,bake,draw,memo,mix,ramp,ci,OUT};})();
/* ---------- her sprites ---------- */
const DUC=(()=>{const K=NBK,{grid,part,put,has,ell,disc,rect,poly,cap,chain,line,shade,lit,bake,memo}=K,hs=K.hs;
const C={
 gd:['#3a2008','#6a4210','#a07018','#d0a030','#f0d060','#fff4b0'],     /* gilt */
 um:['#140c08','#24160c','#362412','#4a321a','#5e4222'],               /* umber ground of the painting */
 dr:['#0c1a14','#14281e','#1e3a2a','#2c5038'],                         /* the green drape behind her */
 sk:['#5a3a38','#9a7266','#c89c88','#e2bea8','#f2d6c2'],               /* her skin, oil-painted */
 hr:['#0a0608','#1a1014','#2e1e22','#463036'],                         /* black lace and hair */
 rf:['#8a8478','#c8c2b4','#ece6d8','#ffffff'],                         /* the ruff */
 gw:['#2a040a','#4a0a14','#741424','#a02434','#c84a54'],               /* crimson velvet */
 pe:'#f4f0f8',ck:'#e89a9a',lip:['#6a1018','#b02a34','#e05a5a'],
 cv:['#b8ae98','#d8d0b8','#ece6d0'],                                   /* bare canvas */
 sh:['#7a7468','#a8a294','#cec8b8','#e8e2d2'],                         /* the dust sheet */
 P:{r:['#5a0a10','#b01a24','#e83a3a','#ff8a7a'],b:['#0a1a5a','#1a3ab0','#3a6ae8','#8ab0ff'],y:['#7a5a00','#d0a000','#ffd820','#fff08a'],
    o:['#6a2a00','#c85a10','#ff8a2a','#ffc07a'],g:['#0a3a14','#1a7a2a','#3ab84a','#9ae88a'],p:['#2a0a4a','#5a1a9a','#8a3ae0','#c89aff']},
 k:'#1a0e08'};
const M=new Map(),cl=(v,a,b)=>v<a?a:v>b?b:v;
/* an oil stroke texture: short diagonal strokes break up a flat shade */
const oil=(ramp,L,i,j,z)=>{const st=((i*2+j*3)>>2)%5===0?.08:((i+j*2)>>1)%7===0?-.07:0;return shade(ramp,L+st,i,j,z==null?.25:z);};
/* ---- the frame: a deep gilt moulding, acanthus scrolls at the corners, a cartouche at the top with her name plate ---- */
function frame(o={}){const key='f'+JSON.stringify(o);return memo(M,key,()=>{const G=grid(86,74,43,70),ck=o.crack||0;
 const X0=-37,X1=37,Y0=-66,Y1=-5,B=6;
 part(G,G=>{rect(G,X0,Y0,X1-X0,Y1-Y0,(i,j,w,h)=>{const x=i+X0,y=j+Y0,dx=Math.min(i,w-1-i),dy=Math.min(j,h-1-j),d=Math.min(dx,dy);if(d>=B)return null;
   /* the moulding: a bead, a cove, a bright roll and an inner bead, lit from the top left */
   const lt=(dx===d?(i<w/2?.12:-.14):(j<h/2?.14:-.16));const band=[.45,.7,.85,.55,.4,.75][d];
   const bead=d===0||d===5?(((dx===d?j:i)>>1)%2?.12:-.05):0;let L=band+lt+bead;if(d===2&&((dx===d?j:i)%6===0))L-=.25;return shade(C.gd,L,i,j,.2);});
  /* corner scrolls: a curl of acanthus spilling out at each corner */
  for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const cx=sx<0?X0+2:X1-3,cy=sy<0?Y0+2:Y1-3;ell(G,cx,cy,4.6,4,(i,j,u,v)=>{const r=Math.hypot(u,v),a=Math.atan2(v,u);if(r>.9)return null;const sp=Math.abs(r-(.3+((a+3.2)/6.4)*.6))<.12;return shade(C.gd,sp?.3:.8-v*.3*sy-u*.2*sx,i,j,0);});}
  /* the cartouche on top: a shell with a plate */
  ell(G,0,Y0-1,9,4.5,(i,j,u,v)=>{if(v>.5)return null;const a=Math.atan2(v,u),rib=Math.cos(a*9)>.5;return shade(C.gd,(rib?.85:.55)-v*.2,i,j,0);});
  rect(G,-6,Y1-2,12,3,(i,j)=>j===1&&i>1&&i<10&&i%2?C.gd[1]:shade(C.gd,.8-j*.2,i,j,0));
  /* cracks in the gilt (phase 2): dark zigzags through the moulding, the gesso showing white */
  if(ck)for(const[x,y,dx,dy]of[[X0,Y0+16,1,0],[X1-1,Y0+34,-1,0],[-15,Y0,0,1],[X0,Y1-15,1,0],[18,Y1-1,0,-1]].slice(0,ck*2+1)){
   /* each crack runs across the whole moulding band, zigzagging, with chipped gesso (white) on its lit side */
   for(let k=0;k<B;k++){const w=[0,1,1,0,-1,0][k],cx=x+dx*k+(dy?w:0),cy=y+dy*k+(dx?w:0);put(G,cx,cy,C.gd[0]);put(G,cx+(dy?1:0),cy+(dx?1:0),k%2?'#f0e8d8':C.gd[1]);}}},{ol:'#1a0c02'});
 /* the wall nail and its wire, seen above the shell (lost when the frame drops) */
 if(!o.drop)part(G,G=>{line(G,-8,Y0-3,0,Y0-8,C.gd[1]);line(G,8,Y0-3,0,Y0-8,C.gd[1]);disc(G,0,Y0-8,1,(i,j)=>'#8a8a98');});
 return bake(G);});}
/* ---- the Duchess, painted: drape, ground, gown, ruff, face, cap; everything inside the canvas (x -31..31, y -60..-11) ---- */
const X0=-31,X1=31,Y0=-60,Y1=-11,FY=-40,W2=j=>Math.max(1,Math.round(8-j*.25)-2);
function paintLady(G,o){const ey=o.eyes||'open',lk=Math.round(o.look||0),hot=o.hot?1:0,fy=FY;
 part(G,G=>{rect(G,X0,Y0,X1-X0,Y1-Y0,(i,j)=>{const x=i+X0,y=j+Y0;
   const vg=Math.hypot(x/34,(y+36)/30);const dp=x>-2&&y<-44+(x+2)*.3;if(dp)return oil(C.dr,.62-Math.abs(Math.sin(x*.32+y*.08))*.4,i,j);
   return oil(C.um,.6-vg*.35+(hot?.06:0),i,j);});},{ol:null});
 /* the gown: crimson velvet with deep folds, a gold stomacher with ribbon bows, slashed sleeves */
 part(G,G=>{poly(G,[[-20,-27],[20,-27],[27,-18],[30,-11],[-30,-11],[-27,-18]],(i,j,u,v)=>{const x=i-30,fold=Math.sin(x*.42+Math.abs(x)*.05)*.16;return oil(C.gw,.42-x*.01-v*.12+fold,i,j);});
  for(const sd of[-1,1]){line(G,sd*6-(sd<0?1:0),-27,sd*4-(sd<0?1:0),-11,C.gd[2]);for(let y=-25;y<-12;y+=3)put(G,sd*(16+(y+25)*.4)-(sd<0?1:0),y,C.gd[3]);}
  poly(G,[[-5,-27],[5,-27],[3,-11],[-3,-11]],(i,j)=>{const y=j;return (y%3===1&&(i===1||i===W2(j)))?C.gw[1]:shade(C.gd,.45+(i<2?.12:0)-y*.01,i,j,.15);});},{ol:null});
 /* her hands at the waist: the left over the right, a small brush held in the right (only while her arm is in the picture) */
 part(G,G=>{ell(G,4,-13.4,4.4,2.1,(i,j,u,v)=>oil(C.sk,.78-v*.3-u*.15,i,j,.1));if(o.arm!==0){ell(G,-3,-12.6,4.2,1.9,(i,j,u,v)=>oil(C.sk,.7-v*.3,i,j,.1));line(G,-13,-16,-5,-12,'#7a4a20');line(G,-14,-17,-13,-16,'#c8c8d0');disc(G,-15.5,-18,1.2,(i,j)=>C.P.r[2]);}
   for(let k=0;k<4;k++)put(G,2+k,-14,C.sk[1]);},{ol:C.um[0]});
 /* the millstone ruff */
 part(G,G=>{ell(G,0,-28.5,14.5,4.4,(i,j,u,v)=>{const a=Math.atan2(v,u),pl=Math.cos(a*16)>.25;return shade(C.rf,(pl?.88:.55)-v*.22,i,j,0);});},{ol:'#5a5448'});
 /* the face */
 part(G,G=>{rect(G,-2.5,-34,5,4,(i,j)=>oil(C.sk,.48-i*.06,i,j,.1));
  ell(G,0,fy,7.2,9,(i,j,u,v,w)=>{const L=lit(u,v,w,.32)+.02-(u>.35?.1:0);return oil(C.sk,L,i,j,.12);});},{ol:'#3a2418'});
 part(G,G=>{const ey0=fy-2;/* lid row; eye rows below *//* eye cells: left -5..-2, right 1..4 (mirror of i is -1-i) */
  const lid=hot?C.hr[0]:C.hr[0];
  for(const sd of[-1,1]){const cx=sd<0?-5:1,mx=i=>sd<0?i:i;
   /* brows: arched, inner end lower and pulled down in when she is angry */
   const bw=[0,-1,-1,0];for(let d=0;d<4;d++){const inner=sd<0?d===3:d===0,y=ey0-2+bw[d]+(hot&&inner?1:0)-(ey==='wide'&&!hot?1:0);put(G,cx+d,y,C.hr[1]);}
   if(ey==='closed'){put(G,cx,ey0,C.hr[1]);for(let d=1;d<3;d++)put(G,cx+d,ey0+1,C.hr[1]);put(G,cx+3,ey0,C.hr[1]);continue;}
   if(ey==='blank'){for(let d=0;d<4;d++)put(G,cx+d,ey0+1,C.sk[1]);continue;}
   /* upper lid line (with a flick at the outer corner), then two eye rows: whites and a 2x2 iris that moves with the look */
   const half=ey==='half',wide=ey==='wide',wh='#fbf6ee';
   for(let d=0;d<4;d++)put(G,cx+d,ey0,lid);put(G,sd<0?cx-1:cx+4,ey0-1,lid);
   const ix=cx+1+Math.max(-1,Math.min(1,lk)),ir=hot?C.P.r:['#1a0c06','#3a2010','#6a4020'];
   const rows=wide?[1,2,3]:half?[2]:[1,2];
   for(const r of rows){for(let d=0;d<4;d++)put(G,cx+d,ey0+r,d===0||d===3?(r===rows[rows.length-1]&&!wide?C.sk[2]:wh):wh);put(G,ix,ey0+r,ir[r===rows[0]?0:1]);put(G,ix+1,ey0+r,ir[r===rows[0]?0:1]);}
   if(half)for(let d=0;d<4;d++)put(G,cx+d,ey0+1,C.sk[1]);
   put(G,ix+(sd<0?1:0),ey0+rows[0],'#ffffff');
   /* lower lid shadow */for(let d=1;d<3;d++)put(G,cx+d,ey0+(wide?4:3),C.sk[2]);
   /* blush: a small soft patch under the outer eye */put(G,sd<0?-6:4,fy+3,C.ck);put(G,sd<0?-5:3,fy+3,C.ck);put(G,sd<0?-6:5,fy+4,C.ck);}
  /* the nose: shadow down the right side, nostrils, a lit tip */put(G,0,fy+1,C.sk[2]);put(G,0,fy+2,C.sk[2]);put(G,0,fy+3,C.sk[1]);put(G,-1,fy+4,C.sk[1]);put(G,1,fy+4,C.sk[1]);put(G,0,fy+4,C.sk[2]);put(G,-1,fy+3,C.sk[4]);
  const my=fy+6,mo=o.mouth||'smile';
  if(mo==='smile'){put(G,-3,my-1,C.lip[0]);put(G,-2,my,C.lip[1]);put(G,-1,my,C.lip[2]);put(G,0,my,C.lip[1]);put(G,1,my,C.lip[1]);put(G,2,my-1,C.lip[0]);put(G,-1,my+1,C.lip[0]);put(G,0,my+1,C.lip[0]);}
  else if(mo==='smirk'){put(G,-3,my,C.lip[0]);put(G,-2,my,C.lip[1]);put(G,-1,my,C.lip[2]);put(G,0,my,C.lip[1]);put(G,1,my-1,C.lip[1]);put(G,2,my-1,C.lip[0]);put(G,3,my-2,C.sk[1]);put(G,-1,my+1,C.lip[0]);}
  else if(mo==='open'||mo==='shout'){const w=mo==='shout'?6:4,h=mo==='shout'?4:3,x0=-w/2;rect(G,x0,my-1,w,h,(i,j,W,H)=>j===0||j===H-1?C.lip[1]:i===0||i===W-1?C.lip[0]:'#2a0608');if(mo==='shout')rect(G,x0+1,my,w-2,1,()=>'#e8e0d8');}
  else{for(let d=-2;d<=1;d++)put(G,d,my,C.lip[0]);}
  for(let k=0;k<(o.cry||0)*2;k++){put(G,-4,fy+2+k,C.P.r[k%2?1:2]);put(G,3,fy+2+k,C.P.b[k%2?1:2]);}
  if(o.crk)for(const[a,b,c2,d]of[[-2,fy-6,-1,fy-4],[-1,fy-4,1,fy-3],[5,fy+1,6,fy+4],[-6,fy+4,-4,fy+6],[-4,fy+6,-3,fy+8]])line(G,a,b,c2,d,'#5a3a2a');},{ol:null});
 /* her black lace cap with pearls, dark curls at the temples, pearl drops */
 part(G,G=>{ell(G,0,fy-8.4,8.4,5.2,(i,j,u,v,w)=>{if(v>.45)return null;const lace=(i+j)%3===0&&v>-.25;return lace?C.hr[3]:shade(C.hr,lit(u,v,w,.3),i,j,.3);});
  for(let k=-4;k<=4;k++)put(G,k*1.6,fy-6.4+(Math.abs(k)>3?.8:0),C.pe);put(G,0,fy-12,C.pe);put(G,0,fy-11,C.gd[3]);
  for(const sd of[-1,1])ell(G,sd<0?-8.6:8.6,fy-3,1.6,2.6,(i,j,u,v)=>shade(C.hr,.55-v*.3,i,j,0));
  for(const sd of[-1,1]){put(G,7.6*sd-.5,fy+3,C.gd[3]);put(G,7.6*sd-.5,fy+4,C.pe);}},{ol:C.hr[0]});
 part(G,G=>{for(let k=-5;k<=5;k++)put(G,k*1.5,-25.2+Math.abs(k)*.12,C.pe);},{ol:null});}
function lady(o={}){const key='l'+JSON.stringify(o);return memo(M,key,()=>{const mt=o.melt||0;
 if(!mt){const G=grid(64,52,32,60);paintLady(G,o);return bake(G,{fade:o.fade});}
 /* melting (beaten): the whole painting slides down the canvas. Above it the bare canvas and a pencil sketch of her; streaks of colour left behind */
 const P0=grid(64,52,32,60);paintLady(P0,Object.assign({},o,{melt:0}));const G=grid(64,52,32,60),SH=i=>Math.round(mt*8.4*(1+.22*Math.sin(i*.33+1)+.1*Math.sin(i*.8))+mt*2.6*[-22,-9,4,17,26].reduce((a,c)=>a+Math.exp(-(((i-c)/1.7)**2)),0)),top=i=>Y0+SH(i);
 part(G,G=>{for(let i=X0;i<X1;i++){const t=top(i),sh=SH(i);for(let j=Y0;j<Y1;j++){if(j>=t){const c=K.get(P0,i,j-sh+(j>=Y1-2&&mt>=4?Math.floor((j-Y1+3)*2):0));if(c)put(G,i,j,c);continue;}
    const fy=FY,sk=((j===fy-1||j===fy-2)&&(i===-4||i===-3||i===2||i===3)||j===fy+5&&i>=-2&&i<=1||j===fy+4&&(i===-3||i===2)||Math.abs(Math.hypot(i/7.2,(j-fy)/9)-1)<.09||Math.abs(Math.hypot(i/14.5,(j+28.5)/4.4)-1)<.08||(j>-27&&Math.abs(Math.abs(i)-20-(j+27)*.6)<.45))&&mt>=2;
    /* streaks: the paint dragged down leaves thin runs of its colour above where it now sits */
    const st=hs(i,5)<.1&&j>t-2-Math.floor(3+hs(i,9)*sh*.45);
    put(G,i,j,st?K.get(P0,i,Math.min(Y1-1,j-sh+4)):sk?'#8a8478':shade(C.cv,.72-(j-Y0)*.004+(hs(i,j)<.1?-.12:0),i,j,.3));}}},{ol:null});
 return bake(G,{fade:o.fade});});}
/* ---- the dust sheet over the frame (entrance): 0 hangs over it all, 1..3 slides off to the left, 4 a heap on the floor ---- */
function cloth(f){return memo(M,'c'+f,()=>{const G=grid(96,80,48,74);
 const shapes=[[[-40,-70],[40,-70],[42,-50],[41,-4],[-41,-4],[-42,-50]],[[-46,-64],[28,-72],[38,-52],[34,-4],[-44,-4],[-48,-40]],
  [[-56,-50],[2,-60],[14,-40],[8,-4],[-50,-4],[-58,-26]],[[-62,-26],[-34,-34],[-24,-18],[-28,-4],[-58,-4],[-66,-12]],[[-62,-12],[-36,-16],[-28,-8],[-30,-2],[-60,-2],[-66,-6]]];
 part(G,G=>{poly(G,shapes[f],(i,j,u,v)=>{const fold=Math.sin(i*.45+j*.02*(f+1)+f)*.2+Math.sin(i*.17+f)*.1;return shade(C.sh,.66+fold-v*.12,i,j,.25);});
  /* old paint smears on the sheet: a few, each a few cells */for(const[x,y,c2]of[[-20,-40,'r'],[14,-55,'b'],[-6,-20,'y'],[24,-30,'r'],[-30,-60,'b']]){const X=x-f*9,Y=y+f*f*2.2;if(has(G,X,Y)&&has(G,X+2,Y+1)){put(G,X,Y,C.P[c2][2]);put(G,X+1,Y,C.P[c2][2]);put(G,X+1,Y+1,C.P[c2][1]);put(G,X+2,Y+1,C.P[c2][2]);}}},{ol:'#3a3630'});
 return bake(G);});}
/* ---- her arm out of the canvas: shoulder at 0,0 to the hand at dx,dy (cells). A velvet sleeve, a lace cuff, a pale hand, a long brush ---- */
function arm(dx,dy,b,col){dx=Math.round(dx/2)*2;dy=Math.round(dy/2)*2;const key='a'+dx+','+dy+b+col;return memo(M,key,()=>{
 const L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,G=grid(Math.abs(dx)+44,Math.abs(dy)+44,22-Math.min(0,dx),22-Math.min(0,dy));
 /* the elbow sits off the line, bent downward like a reaching arm */
 const bend=Math.max(2,14-L*.2),sg=dx<0?-1:1,ex=dx*.5+uy*bend*sg,ey=dy*.5-ux*bend*sg*-1;
 part(G,G=>{chain(G,[[0,0,3.4],[ex,ey,3],[dx-ux*2,dy-uy*2,2.6]],(i,j,t,n)=>oil(C.gw,.45-n*.3+(Math.abs(t-.5)<.04?.15:0),i,j));},{ol:C.gw[0]});
 /* the cuff: a band of gold and a fall of lace over the wrist */
 part(G,G=>{disc(G,dx-ux*2,dy-uy*2,2.8,(i,j,u,v)=>{const r=Math.hypot(u,v);return r>.7?shade(C.rf,.8-v*.3,i,j,0):shade(C.gd,.7-v*.3,i,j,0);});},{ol:'#5a5448'});
 /* the hand and the brush, by pose */
 const bx=dx,by=dy,BR=C.P[col]||null;
 const brush=(ax,ay,tx,ty)=>{line(G,ax,ay,tx,ty,'#7a4a20');line(G,ax+1,ay,tx+1,ty,'#a8703a');const mx=tx+(tx-ax)*.12,my=ty+(ty-ay)*.12;put(G,tx,ty,'#c8c8d0');
  const tip=BR?BR:[C.um[1],C.um[2],C.um[3],C.um[4]];disc(G,mx+(tx-ax)*.06,my+(ty-ay)*.06,2,(i,j,u,v)=>shade(tip,.75-v*.4,i,j,0));};
 part(G,G=>{const H={up:[[5,-15]],flick:[[13,8]],side:[[16,-2]],drip:[[2,14]]}[b]||[[5,-15]];const[tx,ty]=H[0];
  brush(bx-tx*.3,by-ty*.3,bx+tx,by+ty);ell(G,bx,by,2.4,2,(i,j,u,v)=>oil(C.sk,.75-v*.35-u*.2,i,j,.1));put(G,bx+1,by-1,C.sk[4]);},{ol:'#3a2418'});
 const bk=bake(G);return bk;},40);}
return{C,frame,lady,cloth,arm};})();
window.DUC=DUC; /* for contact sheets */
/* ---------- her jar scene ---------- */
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
   if(d>3.3&&!s.d2){s.d2=1;s.tx=[{s:'...just a sketch.',t:0,c:'#3a2a1a',sh:'#f4eedc',sz:17}];}}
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
  /* while she is off the wall: her nail, and the clean patch of wallpaper where she has hung for two hundred years */
  if(Math.abs(OX)+Math.abs(OY)>Q*1.5){const fr=DUC.frame({crack:0,drop:0});c.globalAlpha=.22;c.fillStyle='#e8d8b0';c.fillRect(Y.x0+fr.ax*Q+2*Q,Y.ay+fr.ay*Q+2*Q,(fr.w-4)*Q,(fr.h-4)*Q);c.globalAlpha=1;
   const nx=Y.x0,ny=Y.ay+fr.ay*Q-2*Q;c.fillStyle='#1a1008';c.fillRect(nx-Q,ny,3*Q,2*Q);c.fillStyle='#8a8a90';c.fillRect(nx,ny,Q,Q);}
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
 top(c,g,s,t){const F=FXS.B_paint,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;const n=s.tx.length;let k=0;
  for(const q of s.tx){const u=q.t,y=(q.y||Y.ay-14*Q)-(n-1-k)*24-Math.min(8,u*30),al=u<1.3?1:Math.max(0,1-(u-1.3)*2.5),sz=q.sz*(u<.08?.7+u*3.7:1);c.globalAlpha=al;
   T(c,q.s,Y.x0+2,y+2,sz,q.sh||'#14080a','center',FD);T(c,q.s,Y.x0,y,sz,q.c,'center',FD);k++;}c.globalAlpha=1;}
};
window.pntF=()=>{};
if(typeof OVY!=='undefined')OVY.paint=92; /* the map row the game over picture starts at */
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
/* ---------- The Portrait's map (art/maps/portrait-map.js, 19 Dec 2026): The Painted Field.
 The whole map is a landscape painting the Duchess has not finished. The painter works from the front to the back:
 the floor is finished, thick and bright; the middle terrace is painted in bold flat strokes; the top terrace is still bare canvas with the pencil
 drawing on it (a cottage, two trees, a fence, the perspective lines), its bottom edge just blocked in with green that drips down the wall.
 The sky is painted in horizontal daubs round a thick yellow sun, its top left corner left as bare canvas.
 Painter's things lie in the grass at giant size: tubes of paint oozing, a palette, a jar of brushes, an open paint box, a stool, a water jar.
 The Duchess (portrait.js parts) stands on a big wooden easel at 0.6 of her jar size. On the walk she is under her dust sheet.
 At the boss stop the sheet slides off and drops in a heap under the easel, she opens her eyes and smirks at you,
 then idles on a whole 8 s loop: her arm comes out through the canvas with her brush, paints a little red bird in the air, and the bird flies off.
 Requires map-kit.js, nb-kit.js, portrait.js and nbmap.js. ---------- */
if(typeof MPF!=='undefined')MPF.paint=()=>{const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,terraces,wall,lane,signs,clouds}=MK;
const C={cv:['#f2ead8','#e6dcc4','#d4c6a8','#b8a888'],pen:['#8a8478','#6a645a','#4e4a42'],
 sky:['#5a8ad0','#6a9ad8','#7eaade','#94bce4','#aacce8','#c4dcec','#dceaec','#f0eedc'],sun:['#fff6b0','#ffe060','#f8c030','#e09a20'],
 hill:['#8aa8d8','#7894c8','#6880b0'],hill2:['#6aa860','#58944e','#467e40'],pop:['#3e7a3c','#2c602e','#1e4622'],
 g1:['#8cc860','#74b450','#5e9c44','#4a8438','#386c2e'],g2:['#86c45a','#6eb04a','#58983e','#468232','#346a28'],g3:['#80c056','#68aa46','#52943a','#40802e','#2e6824'],
 st:['#a8c858','#8cc048','#6aa83e','#4e8c34','#c0d860','#5a9c40'],um:['#a07850','#865e3c','#6a462a','#4e321e','#36220e'],
 path:['#e8c890','#d6b07a','#c09464','#a47a50','#86603c'],red:['#f05a4a','#d03a34','#a02428'],blu:['#5a8ae8','#3a64c8','#284aa0'],yel:['#ffe060','#f4c030','#c89020'],
 wd:['#d8a468','#b8844c','#946436','#6e4824','#4a2e16'],tin:['#e8e8ec','#b8bcc8','#8a8e9c','#5e6270'],gls:['#e4f4f8','#b4dce8','#84b8cc'],
 wh:['#ffffff','#e8e8f0'],rag:['#e8dcc8','#c8b898'],bird:['#f04848','#b82c34','#ffc040']};
const sp=sprs(),R=.6,OX=68,OY=134,SHO=[-17,-21];
/* the painted grass: short strokes of mixed greens, laid in rows */
function stroke(x,y,S,v){const k=Math.floor((x+(y%3)*2)/4),h=hs(k,y),i=h<.18?0:h<.4?1:h<.7?2:h<.88?3:5;return v<2&&h>.5?S[4]:v>2&&h<.5?S[3]:S[i];}
/* -------- still world -------- */
function skyPaint(G){/* horizontal daubs of blue graded to the horizon, a bare canvas corner top left, a thick impasto sun */
 for(let y=0;y<45;y++)for(let x=0;x<W;x++){const hz=mT(x);if(y>hz+1)continue;const v=Math.pow(y/(hz+1),1.1)*(C.sky.length-1),k=Math.floor((x+(y%2)*3)/5),j=Math.max(0,Math.min(C.sky.length-1,Math.round(v+(hs(k,y)-.5)*1.3)));
  const corner=x*1.1+y*1.6;if(corner<20){px(G,x,y,(x+y)%2?C.cv[0]:C.cv[1]);continue;}if(corner<23&&by(x,y)<(23-corner)/3){px(G,x,y,C.cv[1]);continue;}px(G,x,y,C.sky[j]);}
 /* pencil lines left in the bare corner: the horizon and a cloud, sketched */for(let x=0;x<9;x++)if(x*1.1+3*1.6<20)px(G,x,3,C.pen[0]);for(const[x,y]of[[2,7],[3,6],[4,6],[5,7],[6,7],[7,8]])px(G,x,y,C.pen[0]);
 /* the sun: a disc of thick swirled paint */ob(G);for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const d=Math.hypot(i,j);if(d>6)continue;const a=Math.atan2(j,i),sw=Math.floor((a+Math.PI)/(Math.PI*2)*8+d*.6)%3;px(G,76+i,13+j,d>5.2?C.sun[3]:sw===0?C.sun[0]:sw===1?C.sun[1]:C.sun[2]);}ol(G,G.n,C.sun[3]);}
function hills(G){for(let x=0;x<W;x++){const hz=mT(x),t1=Math.round(hz-6-Math.sin(x/14)*3-Math.sin(x/5.3)*1.2),t2=Math.round(hz-2-Math.sin(x/9+1)*2);
  for(let y=t1;y<hz+2;y++){const k=Math.floor((x+(y%2)*2)/4);px(G,x,y,y===t1?C.hill[0]:hs(k,y)>.6?C.hill[1]:C.hill[2]);}
  for(let y=t2;y<hz+2;y++){const k=Math.floor((x+(y%2)*2)/3);px(G,x,y,y===t2?C.hill2[0]:hs(k,y+5)>.55?C.hill2[1]:C.hill2[2]);}}
 /* poplars: each one tall brushstroke */for(const[x,h]of[[26,11],[29,8],[88,10],[92,13]]){ob(G);const b=mT(x)+1;for(let j=0;j<h;j++){const w=j<2||j>h-3?0:1;for(let i=-w;i<=w;i++)px(G,x+i,b-h+j,i<0?C.pop[0]:i===0?C.pop[1]:C.pop[2]);}ol(G,G.n,C.pop[2]);}}
/* the pencil drawing on the bare top terrace: a cottage, two round trees, a fence, the perspective lines */
const VP=[48,30];
function pencil(G){const L=(a,b,c)=>{const n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])));for(let k=0;k<=n;k++){const x=Math.round(a[0]+(b[0]-a[0])*k/n),y=Math.round(a[1]+(b[1]-a[1])*k/n);if(mpd(x,y)>3)px(G,x,y,c||C.pen[1]);}};
 /* the cottage: walls, roof, door, two windows, a chimney; one wall already washed in ochre */
 for(let x=67;x<=77;x++)for(let y=44;y<=52;y++)if(hs(x,y)>.25)px(G,x,y,x<72?'#e8c890':'#ecd8b0');
 L([66,52],[86,52]);L([66,43],[66,52]);L([78,43],[78,52]);L([86,45],[86,52]);L([66,43],[72,37]);L([72,37],[78,43]);L([72,37],[82,36]);L([82,36],[86,45]);L([78,43],[86,45],C.pen[0]);
 L([70,52],[70,48]);L([73,52],[73,48]);L([70,48],[73,48]);for(const[x0,y0]of[[80,46],[67,45]])for(const[a,b]of[[[x0,y0],[x0+3,y0]],[[x0,y0],[x0,y0+3]],[[x0+3,y0],[x0+3,y0+3]],[[x0,y0+3],[x0+3,y0+3]],[[x0+1,y0],[x0+1,y0+3]]])L(a,b,C.pen[0]);
 L([80,36],[80,33]);L([82,36],[82,33]);L([80,33],[82,33]);
 /* two trees: scribbled crowns on single trunk lines */for(const[x,y,r]of[[8,48,5],[18,44,4]]){L([x,y],[x,y-r-2]);for(let a=0;a<44;a++){const t=a/44*Math.PI*2,rr=r+Math.sin(t*5)*.8,xx=Math.round(x+Math.cos(t)*rr),yy=Math.round(y-r-2+Math.sin(t)*rr*.85);px(G,xx,yy,C.pen[1]);}
  for(let k=0;k<6;k++){const a=hs(k,x)*Math.PI*2;px(G,Math.round(x+Math.cos(a)*r*.5)-1,Math.round(y-r-2+Math.sin(a)*r*.4),C.pen[0]);}}
 /* the fence */for(let x=2;x<16;x+=3){L([x,57],[x,53]);}L([2,54],[15,54],C.pen[0]);L([2,56],[15,56],C.pen[0]);
 /* the perspective lines from the vanishing point, faint */for(const e of[[0,46],[30,60],[96,48]])L(VP,e,C.cv[3]);}
/* a tube of paint lying in the grass, squeezed, its paint oozing out of the nozzle in a puddle; dir -1 nozzle left */
function tube(G,x,y,P,dir){ob(G);for(let i=0;i<10;i++){const w=i<2?1:i>7?2:1;for(let j=-w;j<=w;j++)px(G,x+dir*i,y+j,i>7?C.tin[3]:j<0?C.tin[0]:j===0?C.tin[1]:C.tin[2]);}for(let j=-1;j<=1;j++)px(G,x+dir*3+dir*0,y+j,P[1]);for(let j=-1;j<=1;j++)px(G,x+dir*4,y+j,P[1]);
 px(G,x-dir,y,C.tin[3]);px(G,x-dir*2,y,C.tin[2]);ol(G);
 ob(G);for(let i=0;i<5;i++)for(let j=0;j<2;j++){if(i===4&&j===0)continue;px(G,x-dir*(3+i),y+1+j,j===0?P[0]:P[1]);}px(G,x-dir*2,y+1,P[0]);ol(G,G.n,P[2]);}
/* the palette: a kidney of pale wood with a thumb hole and blobs of colour */
function palette(G,x,y){ob(G);for(let j=-4;j<=4;j++)for(let i=-10;i<=10;i++){const u=i/10,v=j/4.2,d=u*u+v*v;if(d>1)continue;if(Math.hypot(i-6,(j-1)*1.3)<1.6)continue;px(G,x+i,y+j,v<-.5?C.wd[0]:v>.5?C.wd[2]:C.wd[1]);}ol(G);
 for(const[i,j,P]of[[-7,-1,C.red],[-4,-2,C.yel],[-1,-2,C.blu],[2,-2,C.wh],[-6,2,C.st],[-2,1,C.red]]){px(G,x+i,y+j,P[0]);px(G,x+i+1,y+j,P[1]);px(G,x+i,y+j+1,P[1]);}}
/* a jar of brushes */
function brushes(G,x,y){for(const[dx,h,P]of[[-2,11,C.red],[0,13,C.yel],[2,10,C.blu]]){ob(G);for(let k=0;k<h;k++)px(G,x+dx+Math.round(k*dx*.08),y-5-k,k>h-3?P[1]:k>h-5?C.tin[1]:C.wd[k%2?1:2]);ol(G);}
 ob(G);rect(G,x-3,y-6,7,6,(i,j)=>j===0?C.gls[0]:i===0?C.gls[0]:i>4?C.gls[2]:j>3?'#8ab0a0':C.gls[1]);ol(G);}
/* the open paint box with tubes in it */
function box(G,x,y){ob(G);rect(G,x-6,y-4,13,5,(i,j)=>j===0?C.wd[0]:j===4?C.wd[3]:C.wd[1]);ol(G);ob(G);rect(G,x-6,y-11,13,7,(i,j)=>i===0||i===12||j===0?C.wd[2]:C.wd[3]);ol(G);
 for(let k=0;k<4;k++){const P=[C.red,C.yel,C.blu,C.st][k];px(G,x-4+k*3,y-3,P[0]);px(G,x-3+k*3,y-3,C.tin[1]);px(G,x-4+k*3,y-2,P[1]);px(G,x-3+k*3,y-2,C.tin[2]);}}
function stool(G,x,y){ob(G);for(let i=-4;i<=4;i++){px(G,x+i,y-6,C.wd[0]);px(G,x+i,y-5,C.wd[2]);}for(let j=0;j<5;j++){px(G,x-3-(j>2?1:0),y-4+j,C.wd[2]);px(G,x+3+(j>2?1:0),y-4+j,C.wd[3]);}ol(G);
 ob(G);for(const[i,j,P]of[[-2,-7,C.rag],[-1,-7,C.rag],[0,-8,C.rag],[1,-7,C.rag]])px(G,x+i,y+j,P[0]);px(G,x,y-7,C.red[1]);ol(G);}
function waterJar(G,x,y){ob(G);rect(G,x-2,y-6,5,6,(i,j)=>j===0?C.gls[0]:j<2?C.gls[1]:i>3?'#6a9a8a':'#8ab8a0');ol(G);px(G,x-1,y-3,C.gls[0]);}
/* the easel: two front legs splayed down to the grass, a mast up behind the frame, a ledge the frame stands on */
const EL=[[45,133],[41,152]],ER=[[89,133],[93,152]],EB=[[68,84],[68,132]];
function easel(G){const leg=(a,b,s)=>{ob(G);const n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]));for(let k=0;k<=n;k++){const x=Math.round(a[0]+(b[0]-a[0])*k/n),y=Math.round(a[1]+(b[1]-a[1])*k/n);px(G,x,y,C.wd[s]);px(G,x+1,y,C.wd[s+1]);}ol(G);};
 leg(EB[0],EB[1],1);leg(EL[0],EL[1],0);leg(ER[0],ER[1],1);ob(G);for(let x=42;x<=93;x++){px(G,x,133,C.wd[0]);px(G,x,134,C.wd[2]);px(G,x,135,C.wd[3]);}ol(G);
 ob(G);for(let i=-2;i<=2;i++){px(G,68+i,84,C.wd[1]);px(G,68+i,85,C.wd[2]);}ol(G);}
const world=function(){const G=cg();skyPaint(G);hills(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:12,ny:7,tint:(x,y,z,col,v,d)=>{
  if(z===1){const e=mEA(x)-1-y;if(e<3+by(x,y)*4+Math.sin(x*.7)*1.5)return stroke(x,y,C.st,v);return(x+y)%2?C.cv[0]:(x*3+y)%7===0?C.cv[2]:C.cv[1];}
  if(z===3){/* poppies dabbed in */if(hs(x>>1,y>>1)>.93&&x<26)return(x+y)%2?C.red[0]:C.red[1];return stroke(x,y,C.st,v);}
  if(z===5){if(hs(x>>1,(y>>1)+50)>.95&&(x<22||x>94))return(x+y)%3?C.wh[0]:C.yel[0];return stroke(x,y+7,C.g3,v);}
  return null;}});
 wall(G,2,C.um,{st:'stone',moss:[C.st[2],C.st[3]]});wall(G,4,C.um,{st:'stone',moss:[C.st[2],C.st[3]]});
 lane(G,{p:C.path,f:C.um,st:'sand'});pencil(G);
 /* the middle terrace */tube(G,11,90,C.red,-1);tube(G,16,99,C.blu,-1);tube(G,41,74,C.yel,1);palette(G,80,79);brushes(G,91,90);
 /* the floor */box(G,12,128);stool(G,6,146);waterJar(G,18,152);
 easel(G);return MK.cv(G);};
const fore=function(){const G=cg();const tuft=(cx,w,h,sd)=>{ob(G);for(let i=-w;i<=w;i++){const x=cx+i,u=Math.abs(i)/(w+1),hh=Math.max(1,Math.round(h*(1-u*u)*(.7+hs(x,sd)*.5)));for(let j=0;j<hh;j++)px(G,x,159-j,j>=hh-1?C.st[4]:j>hh*.5?C.st[1]:C.st[3]);}ol(G,G.n,C.st[3]);};
 tuft(2,4,7,1);tuft(9,2,4,2);ob(G);for(const[i,j]of[[3,151],[4,151],[3,152],[4,152]])px(G,i,j,C.red[0]);px(G,4,152,C.red[1]);ol(G);return MK.cv(G);};
const sign=signs({post:C.wd,board:C.wd,cloth:[C.cv[0],C.cv[1],C.cv[2],C.cv[3]],orn:G=>{px(G,1,1,C.red[0]);px(G,2,1,C.yel[0]);px(G,1,2,C.blu[0]);px(G,2,2,C.st[1]);},born:G=>{for(let k=0;k<4;k++)px(G,14,3+k,k<3?C.wd[2]:C.red[0]);}});
/* -------- live parts -------- */
const sh=(b,k)=>NBM.mem('pt'+k,()=>NBM.shrink(NBM.comp([[b(),0,0]]),R,{dw:1.2}));
const frame=()=>sh(()=>DUC.frame({}),'f');
const lady=o=>sh(()=>DUC.lady(o),'l'+JSON.stringify(o));
const cloth=f=>sh(()=>DUC.cloth(f),'c'+f);
const armS=(dx,dy,b)=>sh(()=>DUC.arm(dx,dy,b,'#f04848'),'a'+dx+','+dy+b);
const BN=['...hh......','..hrrr.....','.ykrrrrrr..','..rrrRRRrrr','...rrRRRr.r','....rrr....'],BU=['......RR...','.....RRR...','..hh.RR....','.hrrrrr....','ykrrrrrrrr.','..rrrrr..rr'],BD=['...hh......','..hrrr.....','.ykrrrrrrr.','..rrrRRRr.r','.....RRR...','......RR...'];
const bird=(P,cut)=>{const k='pb'+P.join('')+cut;return sp(k,13,8,G=>{ob(G);grid(P.map(r=>r.slice(0,cut).padEnd(r.length,'.')),{r:C.bird[0],R:C.bird[1],y:C.bird[2],h:'#ff9a88',k:'#2a1a1a'},G,1,1);ol(G);});};
/* her idle on a whole 8 s loop at 6 frames a second: the arm out, a bird painted in the air, the bird away */
function idle(q){const s=q/6;let arm=null,eyes='open',mouth='smile';
 if(s>=1.83&&s<2)eyes='closed';
 if(s>=2.5&&s<2.84)arm=[-6,-8,'up'];else if(s>=2.84&&s<3.17)arm=[-14,-18,'up'];else if(s>=3.17&&s<3.5)arm=[-24,-30,'up'];else if(s>=3.5&&s<4.5)arm=[-24+(q%2)*2,-30,q%2?'flick':'side'];else if(s>=4.5&&s<4.84)arm=[-14,-18,'up'];else if(s>=4.84&&s<5)arm=[-6,-8,'up'];
 if(s>=4.5&&s<6.5)mouth='smirk';return{o:{eyes,look:-1,mouth,arm:arm?0:1},arm};}
function wake(ea){/* sheet 0..4 then off, eyes, a look */const sht=ea<.3?0:ea<.45?1:ea<.6?2:ea<.75?3:ea<.9?4:5;
 const o={eyes:ea<1.5?'closed':ea<1.6?'half':'open',look:ea<1.8?0:-1,mouth:ea<1.9?'smile':'smirk',arm:1};return{o,sht};}
MAPS.paint={world,fore,sign,
 fx(b,t,P,st){const q=Math.floor(t*6);
  clouds(b,t,[[0,4,.4,30],[2,11,-.3,0],[1,18,.35,70]],[C.wh[0],C.cv[0],C.cv[1],C.sky[4]],sp,'pcl');
  /* green paint drips down the top wall from the freshly painted grass, each on its own whole 5 s cycle (grows, lets a drop go, dries away) */
  for(const[x,ph,P]of[[6,0,C.st],[20,.35,C.red],[78,.6,C.st],[90,.15,C.st]]){const u=(t/5+ph)%1,y0=mEA(x),len=u<.5?Math.round(u/.5*6):u<.7?6:0,dry=u>=.7&&u<.85;const k='pdr'+x;
   if(len||dry){const n=dry?6:len;b.push({k,x,y:y0,w:1,h:n+1,cv:sp(k+n+(dry?'d':''),1,n+1,G=>{for(let j=0;j<=n;j++){if(dry&&by(0,j)<(u-.7)/.15)continue;px(G,0,j,j===n?P[0]:P[1]);}})});}
   if(u>=.5&&u<.7){const fy=y0+7+Math.round((u-.5)/.2*6);b.push({k:k+'f',x,y:fy,w:1,h:1,cv:sp('pdf'+P[0],1,1,G=>px(G,0,0,P[0]))});}}
  const ea=MK.ST.ea,on=ea>=0,fr=frame(),z=OY+.5;let sht=0,lo,arm=null,bq=-1;
  if(!on){lo={eyes:'closed',look:0,mouth:'smile',arm:1};if(st&&st.cur>=1){const n=MAPS.paint.wn=(MAPS.paint.wn||0)+1;if(n<=48){const I=idle(n-1);lady(I.o);if(I.arm)armS(...I.arm);}else if(n<=60)lady(wake((n-49)/6).o);}}
  else if(ea<2.4){const w=wake(ea);lo=w.o;sht=w.sht;}else{bq=Math.floor((ea-2.4)*6)%48;const I=idle(bq);lo=I.o;arm=I.arm;sht=5;}
  b.push({k:'pfr',x:OX-fr.ox,y:OY-fr.oy,w:fr.w,h:fr.h,cv:fr.cv,z});const ld=lady(lo);b.push({k:'pld',x:OX-ld.ox,y:OY-ld.oy,w:ld.w,h:ld.h,cv:ld.cv,z:z+.01});
  /* the dust sheet: over the frame on the walk, sliding off at the stop, then a heap on the grass under the easel */
  if(sht<4){const c=cloth(sht);b.push({k:'pcl'+sht,x:OX-c.ox,y:OY-c.oy,w:c.w,h:c.h,cv:c.cv,z:z+.02});}
  else{const c=cloth(4),fu=sht===4?0:Math.min(1,(ea-.9)/.45),hx=Math.round(OX-c.ox+fu*16),hy=Math.round(OY-c.oy+fu*fu*16);b.push({k:'pcl4',x:hx,y:hy,w:c.w,h:c.h,cv:c.cv,z:fu>=1?hy+c.h:z+.02});}
  /* her arm out through the canvas, a ring of torn paint at the shoulder */
  if(arm){const a=armS(...arm),sx=Math.round(OX+SHO[0]*R),sy=Math.round(OY+SHO[1]*R);b.push({k:'parm',x:sx-a.ox,y:sy-a.oy,w:a.w,h:a.h,cv:a.cv,z:z+.03});
   b.push({k:'prg',x:sx-3,y:sy-2,w:7,h:5,z:z+.025,cv:sp('prg',7,5,G=>{for(let k=0;k<12;k++){const t2=k/12*Math.PI*2;px(G,Math.round(3+Math.cos(t2)*3),Math.round(2+Math.sin(t2)*2),k%2?'#140c08':'#c84a54');}})});}
  /* the little red bird she paints: brushed in from the beak back, then it flaps and flies away up over the garden */
  if(bq>=0){const s=bq/6,tx=Math.round(OX+(SHO[0]-24)*R)-9,ty=Math.round(OY+(SHO[1]-30)*R)-6;
   if(s>=3.67&&s<4.67){const cut=s<4?4:s<4.33?8:11;b.push({k:'pbd',x:tx,y:ty,w:13,h:8,cv:bird(BN,cut)});}
   else if(s>=4.67&&s<6.6){const u=(s-4.67)/1.93,x=Math.round(tx-u*58),y=Math.round(ty-u*44-Math.sin(u*Math.PI)*6);b.push({k:'pbd',x,y,w:13,h:8,cv:bird(bq%2?BU:BD,11)});}}}};};
})();
