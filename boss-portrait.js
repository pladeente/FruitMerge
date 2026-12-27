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
return{grid,part,put,get,has,ell,disc,rect,poly,cap,chain,line,shade,lit,by,hs,bake,draw,memo,mix,ramp,ci,OUT};})();
/* ---------- her sprites ---------- */
/* the fixed art of 23 Dec (art/bosses/portrait.js on the art pack branch), cell for cell */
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
/* ---- the pencil underdrawing the painter laid down three hundred years ago, found when the paint slides off: a real study of her, not
   a blank egg. Light construction lines (a centre line and the eye line), then the drawing in a darker lead: the cap with its pearls
   and lace edge, the curls at her temples, arched brows, almond eyes with irises and lids, the nose and nostrils, her lips with the bow
   of the upper lip, the earrings, the neck, the pleated ruff, the gown, the stomacher with its bows, her folded hands, a few strokes for
   the drape, and hatching on the shadow side. ---- */
function sketch(){return memo(M,'sk',()=>{const G=grid(64,52,32,60),D='#5e584c',L='#9a9282',fy=FY;
 const pt=(x,y,c)=>put(G,x,y,c),ln=(a,b,c2,d,c,gap)=>line(G,a,b,c2,d,(i,j,k)=>gap&&hs(i*7+j,k+3)<gap?null:c);
 const ring=(cx,cy,rx,ry,c,a0=0,a1=6.283,gap)=>{const n=Math.ceil((rx+ry)*4);let px=null,py=null;for(let k=0;k<=n;k++){const a=a0+(a1-a0)*k/n,x=Math.round(cx+Math.cos(a)*rx-.5),y=Math.round(cy+Math.sin(a)*ry-.5);if(x===px&&y===py)continue;px=x;py=y;if(!(gap&&hs(x*5+y,k)<gap))pt(x,y,c);}};
 /* construction: just the line of the eyes, very light, running past the face */
 ln(-11,fy-1,-8,fy-1,L,.3);ln(8,fy-1,11,fy-1,L,.3);
 /* the drape: a few long strokes behind her shoulder */
 for(const k of[0,1,2,3])ln(1+k*7,-60,6+k*7,-47+k*1.5,L,.3);ln(-1,-47,29,-38,L,.35);
 /* the face */
 ring(0,fy+.5,7.2,9,D);
 /* the cap: its crown hatched so it reads as a dark mass, the lace edge as a row of small loops, the pearls and the jewel */
 ring(0,fy-8.4,8.4,5.2,D,3.3,6.15);
 for(let k=-9;k<=9;k+=2){for(let y=fy-13;y<=fy-7;y++){const x=k+(y-(fy-13))*.6;if(((x/8.2)**2+((y+.5-(fy-8.4))/5)**2)<1&&!(Math.abs(x)<7&&y>fy-8))pt(x,y,L);}}
 for(let k=-4;k<=4;k++)pt(k*1.7,fy-6.6+(Math.abs(k)>3?.8:0),D);
 pt(0,fy-12,D);pt(-1,fy-12,L);pt(1,fy-12,L);
 /* curls at the temples: a loop each side */
 for(const sd of[-1,1])ring(sd*8.6,fy-3,1.4,2.4,D);
 /* brows: light arcs */for(const[x,y]of[[-6,fy-4],[-5,fy-5],[-4,fy-5],[3,fy-5],[4,fy-5],[5,fy-4]])pt(x,y,L);
 /* eyes: the upper lid with a flick at the outer corner, the iris under it */
 for(const cx of[-5,1]){for(let d=0;d<4;d++)pt(cx+d,fy-2,D);pt(cx===-5?cx-1:cx+4,fy-3,D);pt(cx+1+(cx<0?1:0),fy-1,D);pt(cx+1+(cx<0?0:1),fy-1,L);}
 /* the nose: two light cells down its side, one nostril */
 pt(1,fy+1,L);pt(1,fy+2,L);pt(0,fy+3,D);
 /* the mouth: the line between the lips, turned up at the corners in her smile */
 const my=fy+6;pt(-3,my-1,D);for(let x=-2;x<=1;x++)pt(x,my,D);pt(2,my-1,D);
 /* a little hatching on the shadow side of the cheek */
 for(let k=0;k<3;k++)ln(4+k,fy+2+k,5+k,fy+1+k,L);
 /* earrings */for(const sd of[-1,1]){pt(sd*7.6-.5,fy+3,D);pt(sd*7.6-.5,fy+5,D);}
 /* the neck */ln(-2,fy+8,-2,-31,D);ln(2,fy+8,2,-31,D);ln(1,-33,1,-31,L);
 /* the ruff: its scalloped outline, the neck opening, short pleat marks round the edge */
 for(let k=0;k<48;k++){const a=k/48*6.283,w=1+.07*Math.cos(k*2*Math.PI/3);pt(Math.round(Math.cos(a)*14.5*w-.5),Math.round(-28.5+Math.sin(a)*4.4*w-.5),D);}
 ring(0,-28.7,4.6,1.8,D);for(let k=0;k<16;k++){const a=k/16*6.283;pt(Math.round(Math.cos(a)*11.5-.5),Math.round(-28.5+Math.sin(a)*3.4-.5),L);}
 /* the gown: shoulders and sleeves, the stomacher with its bows, folds hatched */
 ln(-14,-26,-22,-25,D);ln(-22,-25,-27,-19,D);ln(-27,-19,-30,-12,D);ln(14,-26,22,-25,D);ln(22,-25,27,-19,D);ln(27,-19,30,-12,D);
 ln(-5,-25,-3,-12,D);ln(5,-25,3,-12,D);for(const y of[-22,-17]){pt(-1,y,D);pt(0,y,D);pt(-2,y-1,D);pt(1,y-1,D);pt(-2,y+1,D);pt(1,y+1,D);}
 for(const sd of[-1,1])for(let k=0;k<4;k++)ln(sd*(10+k*4),-23+k,sd*(12+k*4),-13,L,.3);
 /* the hands folded at the waist: the left over the right, fingers marked */
 ring(4,-13.4,4.2,2,D);ring(-3,-12.6,3.8,1.8,D,1.2,5.4);for(const x of[2,4,6])pt(x,-13,L);
 return G;});}
function lady(o={}){const key='l'+JSON.stringify(o);return memo(M,key,()=>{const mt=o.melt||0;
 if(!mt){const G=grid(64,52,32,60);paintLady(G,o);return bake(G,{fade:o.fade});}
 /* melting (beaten): the whole painting slides down the canvas. Above it the bare canvas and a pencil sketch of her; streaks of colour left behind */
 const SKG=sketch(),P0=grid(64,52,32,60);paintLady(P0,Object.assign({},o,{melt:0}));const G=grid(64,52,32,60),SH=i=>Math.round(mt*8.4*(1+.22*Math.sin(i*.33+1)+.1*Math.sin(i*.8))+mt*2.6*[-22,-9,4,17,26].reduce((a,c)=>a+Math.exp(-(((i-c)/1.7)**2)),0)),top=i=>Y0+SH(i);
 part(G,G=>{for(let i=X0;i<X1;i++){const t=top(i),sh=SH(i);for(let j=Y0;j<Y1;j++){if(j>=t){const c=K.get(P0,i,j-sh+(j>=Y1-2&&mt>=4?Math.floor((j-Y1+3)*2):0));if(c)put(G,i,j,c);continue;}
    const fy=FY,sk=((j===fy-1||j===fy-2)&&(i===-4||i===-3||i===2||i===3)||j===fy+5&&i>=-2&&i<=1||j===fy+4&&(i===-3||i===2)||Math.abs(Math.hypot(i/7.2,(j-fy)/9)-1)<.09||Math.abs(Math.hypot(i/14.5,(j+28.5)/4.4)-1)<.08||(j>-27&&Math.abs(Math.abs(i)-20-(j+27)*.6)<.45))&&mt>=2;
    /* streaks: the paint dragged down leaves thin runs of its colour above where it now sits */
    const st=hs(i,5)<.1&&j>t-2-Math.floor(3+hs(i,9)*sh*.45);
    const pc=mt>=2?K.get(SKG,i,j):0;put(G,i,j,st?K.get(P0,i,Math.min(Y1-1,j-sh+4)):pc?pc:shade(C.cv,.72-(j-Y0)*.004+(hs(i,j)<.1?-.12:0),i,j,.3));}}},{ol:null});
 return bake(G,{fade:o.fade});});}
/* ---- the dust sheet over the frame (entrance): 0 hangs over it all, 1..3 slides off to the left, 4 a heap on the floor ---- */
function cloth(f){return memo(M,'c'+f,()=>{const G=grid(96,80,48,74);
 const shapes=[[[-40,-70],[40,-70],[42,-50],[41,-4],[-41,-4],[-42,-50]],[[-46,-64],[28,-72],[38,-52],[34,-4],[-44,-4],[-48,-40]],
  [[-56,-50],[2,-60],[14,-40],[8,-4],[-50,-4],[-58,-26]],[[-62,-26],[-34,-34],[-24,-18],[-28,-4],[-58,-4],[-66,-12]],[[-62,-12],[-36,-16],[-28,-8],[-30,-2],[-60,-2],[-66,-6]]];
 part(G,G=>{poly(G,shapes[f],(i,j,u,v)=>{const fold=Math.sin(i*.45+j*.02*(f+1)+f)*.2+Math.sin(i*.17+f)*.1;return shade(C.sh,.66+fold-v*.12,i,j,.25);});
  /* old paint smears on the sheet: a few, each a few cells */for(const[x,y,c2]of[[-20,-40,'r'],[14,-55,'b'],[-6,-20,'y'],[24,-30,'r'],[-30,-60,'b']]){const X=x-f*9,Y=y+f*f*2.2;if(has(G,X,Y)&&has(G,X+2,Y+1)){put(G,X,Y,C.P[c2][2]);put(G,X+1,Y,C.P[c2][2]);put(G,X+1,Y+1,C.P[c2][1]);put(G,X+2,Y+1,C.P[c2][2]);}}},{ol:'#3a3630'});
 return bake(G);});}
/* ---- her arm out of the canvas: shoulder at 0,0 to the hand at dx,dy (cells). It is drawn as a real arm, never a cone: a puffed velvet
   upper sleeve slashed with gold, a bent elbow (always bent, pushed out and down), a fitted forearm, a gold band and a fall of lace at
   the wrist, and a full-size hand (as long as her face is wide) gripping a long brush: four fingers curled round the handle, the
   thumb pressed along it, the end of the handle showing behind the fist. Brush poses: up|flick|side|drip ---- */
function arm(dx,dy,b,col){dx=Math.round(dx/2)*2;dy=Math.round(dy/2)*2;const key='a'+dx+','+dy+b+col;return memo(M,key,()=>{
 const L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,G=grid(Math.abs(dx)+60,Math.abs(dy)+60,30-Math.min(0,dx),30-Math.min(0,dy));
 /* the elbow: off the shoulder-hand line, to the side that points down (or out to the viewer's left when she reaches straight down) */
 let px=-uy,py=ux;if(py<-.2||(Math.abs(py)<=.2&&px>0)){px=-px;py=-py;}
 const bend=Math.min(10,Math.max(5,L*.3)),ex=dx*.47+px*bend,ey=dy*.47+py*bend;
 const fl=Math.hypot(dx-ex,dy-ey)||1,fx=(dx-ex)/fl,fy=(dy-ey)/fl,wx=dx-fx*4.2,wy=dy-fy*4.2;
 const vel=(i,j,s,n,L0)=>oil(C.gw,L0-n*.34+(n<-.55?.14:0),i,j);
 /* the upper arm: a puffed sleeve, widest at the shoulder, gathered toward the elbow, with two gold slashes showing the lining */
 part(G,G=>{chain(G,[[0,0,3.7],[ex*.5,ey*.5,3.4],[ex,ey,2.8]],(i,j,s,n)=>vel(i,j,s,n,.56));
  const el=Math.hypot(ex,ey)||1,qx=-ey/el,qy=ex/el;for(const o of[-1.5,1.3]){line(G,ex*.1+qx*o,ey*.1+qy*o,ex*.42+qx*o*.85,ey*.42+qy*o*.85,C.gd[3]);line(G,ex*.1+qx*(o+.9),ey*.1+qy*(o+.9),ex*.42+qx*(o+.8)*.85,ey*.42+qy*(o+.8)*.85,C.gw[0]);}},{ol:C.gw[0]});
 /* the forearm: a fitted sleeve, narrower, its own part so the elbow joint shows as a fold over it */
 part(G,G=>{chain(G,[[ex,ey,2.5],[wx,wy,2]],(i,j,s,n)=>vel(i,j,s,n,.5+(s<.15?-.1:0)));},{ol:C.gw[0]});
 /* the elbow: the upper sleeve laps over the forearm, a crease on the inside of the bend */
 part(G,G=>{disc(G,ex,ey,2.4,(i,j,u,v)=>oil(C.gw,.6-v*.25-u*.15,i,j));},{ol:C.gw[0]});
 {const ix=ex-px*1.6,iy=ey-py*1.6;put(G,ix,iy,C.gw[0]);put(G,ix+fx,iy+fy,C.gw[1]);}
 /* the cuff: a gold band, then a fall of lace flaring over the wrist */
 part(G,G=>{cap(G,wx-fx*1.4,wy-fy*1.4,2.5,wx,wy,2.6,(i,j,s,n)=>shade(C.gd,.78-n*.3,i,j,0));},{ol:C.gd[0]});
 part(G,G=>{cap(G,wx,wy,2.7,wx+fx*1.8,wy+fy*1.8,3.4,(i,j,s,n,d)=>{const sc=(Math.round((n+1)*3)+Math.round(s*2))%2;return shade(C.rf,(sc?.85:.55)-s*.15-n*.12,i,j,0);});},{ol:'#6a645a'});
 /* the brush: the handle runs right through the fist; the butt shows behind, the ferrule and the loaded tip in front */
 const T={up:[5,-15],flick:[13,8],side:[16,-2],drip:[2,14]}[b]||[5,-15],tl=Math.hypot(T[0],T[1]),tx=T[0]/tl,ty=T[1]/tl,hx=dx+fx*1.2,hy=dy+fy*1.2;
 const BR=C.P[col]||null,tip=BR?BR:[C.um[1],C.um[2],C.um[3],C.um[4]];
 part(G,G=>{const bx=hx-tx*5.5,by=hy-ty*5.5,fx2=hx+tx*(tl-3.5),fy2=hy+ty*(tl-3.5);
  cap(G,bx,by,1.1,fx2,fy2,.9,(i,j,s,n)=>n<0?'#b07a40':'#7a4a20');
  cap(G,fx2,fy2,1.1,fx2+tx*2,fy2+ty*2,1.2,(i,j,s,n)=>n<0?'#e8e8f0':'#9a9aa8');
  cap(G,fx2+tx*2,fy2+ty*2,1.4,fx2+tx*4.4,fy2+ty*4.4,.6,(i,j,s,n)=>shade(tip,.7-n*.3,i,j,0));},{ol:'#2a1608'});
 /* the hand: a fist round the handle, drawn cell by cell for each way the brush can point (never turned or flipped): the back of the
    hand toward you, a band per finger with its knuckle lit, the creases between them, the thumb pressed along the handle */
 const FI={h:{o:[5,4],m:[".kkkkkkkk.","k33333333k","k43434343k","k32323232k","k32323232k","k3232kkkkk","k22k34444k",".kkkkkkkk."]},
  u:{o:[4,5],m:[".kkkkkkk.","k4333kk4k","k3222k34k","k4333k34k","k3222k34k","k4333k33k","k3222kkkk","k4333332k","k3222222k",".kkkkkkk."]},
  d:{o:[4,5],m:[".kkkkkkk.","k4444443k","k3222222k","k4333kkkk","k3222k43k","k4333k43k","k3222k33k","k4333k33k","k3222kk3k",".kkkkkkk."]}};
 const fi=FI[{up:'u',drip:'d'}[b]||'h'],SK={k:'#1a0c06','1':C.sk[1],'2':C.sk[2],'3':C.sk[3],'4':C.sk[4]};
 part(G,G=>{fi.m.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch!=='.')put(G,Math.round(hx)-fi.o[0]+i,Math.round(hy)-fi.o[1]+j,SK[ch]);}});},{ol:null});
 return bake(G);},40);}
return{C,frame,lady,cloth,arm};})();
window.DUC=DUC; /* for contact sheets */
/* ---------- her jar scene ---------- */
ARENA.B_paint={sky:['#1a120c','#33231a'],gr:'#1c120c',wx:'dust',wn:.2,wc:['#fff0c8','#d8c8a0'],dk:0,jar:['#ffe8c0',.05],vg:.4,stay:1}; /* the attic itself is the scene's bg0; stay: she is left hanging in it, a drawing */
if(typeof FXBD!=='undefined')FXBD.paint=3.8; /* the melt is done by the time Jar cleared comes up (1.1 s), the drawing looks out over the top of it */
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},hs=NBK.hs,K=NBK,C=DUC.C,PC=C.P,MUD=['#2a1a0a','#5a3a1a','#8a5a2a','#b08a5a'];
const BR_T=.6,BR_H=.25,BR_B=.45,SW_T=.9; /* the stroke's timing: the same as PNR, PNH, PNB and PNS in engine.js */
const SAY={dab:['THERE.','MUCH BETTER.','HOLD STILL.'],mix:['MUD. WORTHLESS.','NOTHING FOR THAT.','HOW VULGAR.'],match:['EXQUISITE!','A MASTERPIECE.','YES! YES!'],stripe:['WRONG!','ALL OF IT. AGAIN.','STAND STILL!']};
const CN={r:'A TOUCH OF RED.',b:'BLUE SUITS YOU.',y:'YELLOW. OBVIOUSLY.'};
/* the anchor is the middle of the jar, 2 cells above the rim; her right shoulder (the viewer's left) sits on the canvas here */
const AY=-2,SHO=[-17,-21];
FXS.B_paint={
 lay(g){const Q=fxBP(g),x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),pc=Math.ceil(fxPad(g,Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),g.H/(((typeof BSKYB!=='undefined'&&BSKYB.paint)||BSKY)*g.W+g.H-(g.l0!=null?g.l0:g.top))))/Q);return{Q,x0,rim,pc,ay:rim+AY*Q,k:g.W+'x'+g.H+':'+Q+':'+Math.round(rim)+':'+pc};},
 /* ---- the attic (redrawn 23 Dec), as wide and tall as the boss zoom shows: a plank wall under slanting rafters, a skylight with a cold moon and its shaft of light, the pale patch
         and the nail where she has hung for two hundred years. On her left an easel with a half finished fruit, on her right a wooden lay figure pointing at her, small pictures above.
         In the strips beside the jar the floor runs down to the viewer: paint pots, a stool with a candle, books; rolled canvases, a trunk, a palette, splashes in her three colours ---- */
 attic(g){const F=FXS.B_paint,Y=F.lay(g);if(F.S0&&F.S0.k===Y.k)return F.S0;const Q=Y.Q,H0=Math.ceil(g.W*.78/Q),HW=H0+Y.pc,UP=Math.ceil((Y.rim+g.H*.42)/Q)+2,DN=Math.ceil((g.H-Y.rim)/Q)+4,G=K.grid(HW*2,UP+DN,HW,UP),FL=-3,OLK='#0c0604';
  const WD=['#170d08','#24150c','#332014','#432b1b','#553824','#6a4a31'],RF=['#0c0604','#1e120a','#332012','#4a301c','#644428'],WO=['#4a2a12','#7a4a22','#a87038','#d09a58','#f0c888'],CO=['#8a7e68','#b8ac92','#dcd2ba','#f2ead6'],ME=['#26262e','#4a4a56','#787888','#b0b0c0'],GI=['#3a2008','#7a5014','#b88428','#e8c050','#fff0a0'];
  /* the wall: boards seven wide, each its own shade, grain, knots, nail heads; light from the skylight falls across it in a dithered shaft */
  K.part(G,G=>{for(let y=-UP;y<FL;y++)for(let x=-HW;x<HW;x++){const X=x+700,bd=Math.floor(X/7),m=X%7;if(m===0){K.put(G,x,y,WD[0]);continue;}
    const s=x+y*-.62,sh=s>-22&&s<14&&y>-78&&x>-58,shE=sh&&(s<-17||s>9)?((x+y)&1):sh;
    let L=.44+(hs(bd,3)-.5)*.2+(m===1?.08:m===6?-.08:0)+(hs(bd*7+m,y>>3)<.16?-.09:0)-Math.pow(Math.min(Math.abs(x),H0)/90,2)*.3-Math.max(0,(-y-70)*.006);
    if(shE)L+=.13;const kn=hs(bd,Math.floor(y/17)+90)<.2,kd=kn?Math.hypot(m-3.5,((y%17)+17)%17-8):9;if(kd<1.2)L=.05;else if(kd<2.3)L-=.14;
    if((((y+bd*5)%29)+29)%29===4&&m===2){K.put(G,x,y,'#5c4c40');continue;}K.put(G,x,y,K.shade(WD,L,x,y,.18));}},{ol:null});
  /* the clean patch of wall where she has hung for three hundred years: the same boards, paler and warmer, a ring of old dust where the frame's edge met the wall, soft at the corners,
     in the frame's own outline (moulding, corner scrolls, the shell); only seen when she drifts off it */
  {const CL=['#2a1c12','#46301e','#5e4228','#785638','#94704a'],DU=['#140c06','#22150c'],inF=(x,y)=>(x>=-37&&x<37&&y>=-66&&y<-5)||(y<-66&&((x+.5)/9)**2+((y+.5+67)/4.5)**2<1)||[[-35,-64],[34,-64],[-35,-8],[34,-8]].some(([a,b])=>((x+.5-a)/4.6)**2+((y+.5-b)/4)**2<1);
   K.part(G,G=>{for(let y=-73;y<-2;y++)for(let x=-41;x<41;x++){if(!inF(x,y)||y+AY>=FL)continue;const Y0=y+AY,X=x+700,bd=Math.floor(X/7),m=X%7,ed=!inF(x-1,y)||!inF(x+1,y)||!inF(x,y-1)||!inF(x,y+1),e2=!ed&&(!inF(x-2,y)||!inF(x+2,y)||!inF(x,y-2)||!inF(x,y+2)),o=(x+y)&1;
    if(ed){K.put(G,x,Y0,(x+y+300)%3===0?DU[1]:DU[0]);continue;}if(m===0){K.put(G,x,Y0,e2&&o?DU[1]:CL[0]);continue;}if(e2&&!o){K.put(G,x,Y0,CL[1]);continue;}
    const kn=hs(bd,Math.floor(Y0/17)+90)<.2&&Math.hypot(m-3.5,((Y0%17)+17)%17-8)<1.6;K.put(G,x,Y0,kn?CL[1]:K.shade(CL,.52+(hs(bd,3)-.5)*.18-(y<-58?(-58-y)*.01:0),x,Y0,.35));}},{ol:null});}
  /* the skylight up on her left: a four pane window, a thin moon, frost on the glass */
  const wx=-57,wy=-69;K.part(G,G=>{K.rect(G,wx-9,wy-10,19,20,(i,j)=>{const x=i-9,y=j-10;if(i<2||i>16||j<2||j>17||x===0||y===0)return K.shade(WO,(i<2||j<2?.6:.34)-(x===0||y===0?.1:0),i,j,0);const mo=Math.hypot(x-4,y+4)<2.7&&Math.hypot(x-5.4,y+4.8)>2.3;if(mo)return'#fff8dc';if(hs(i,j)<.04)return'#e8f0ff';return K.shade(['#1c2c50','#2c4470','#46659a','#7a9ac8'],.72-j*.03-(x+y>12?.2:0)+((x-y)%7===0?.18:0),i,j,.2);});},{ol:OLK});
  /* the rafters: two heavy beams from the corners up to the ridge, a tie beam between them, pegs and a cobweb */
  for(const sd of[-1,1])K.part(G,G=>{for(let k=0;k<=92;k++)for(let q=0;q<6;q++){const x=sd*(H0-k)-(sd>0?1:0),y=-77-Math.round(k*.5)+q;K.put(G,x,y,K.shade(RF,.82-q*.14+((k+q*2)%13===0?-.2:0),x,y,.1));}},{ol:OLK});
  K.part(G,G=>{K.rect(G,-HW,-92,HW*2,5,(i,j)=>K.shade(RF,.8-j*.15+((i+j*3)%17===0?-.2:0),i,j,.1));},{ol:OLK});
  K.part(G,G=>{const x0=H0-9,y0=-64;for(let k=0;k<5;k++){const a=1.75+k*.33;K.line(G,x0+6,y0-4,x0+6+Math.cos(a)*15,y0-4+Math.sin(a)*15,'#7a6e62');}for(let r=4;r<15;r+=3)for(let a=1.75;a<3.05;a+=.06)K.put(G,x0+6+Math.cos(a)*(r+Math.abs(Math.sin((a-1.75)*9.5))*-1),y0-4+Math.sin(a)*r,'#5e5248');},{ol:null});
  /* landscape: the attic goes on under the eaves. A king post each side where the room used to end, the roof boards sloping down behind it, and what two hundred years left there */
  if(Y.pc)for(const sd of[-1,1]){const X=(d,w=1)=>sd<0?-H0-d-w:H0+d,ry=d=>-77+Math.round(d*.42);
   K.part(G,G=>{for(let d=0;d<Y.pc;d++){const x=X(d),r=ry(d);for(let y=-UP;y<r;y++){const m=((r-y)%8);K.put(G,x,y,m===0?RF[0]:K.shade(RF,.4-Math.min(.25,(r-y)*.004)+(hs(d>>4,(r-y)>>3)-.5)*.16,x,y,.15));}}},{ol:null});
   K.part(G,G=>{for(let d=0;d<Y.pc;d++)for(let q=0;q<6;q++)K.put(G,X(d),ry(d)+q,K.shade(RF,.82-q*.14+((d+q*2)%13===0?-.2:0),d,q,.1));},{ol:OLK});
   for(let d=0;d<Y.pc;d+=46)K.part(G,G=>K.rect(G,X(d,6),-UP,6,UP+FL,(i,j)=>K.shade(RF,.78-i*.13-(hs(i,j>>4)<.2?.12:0)+(j%31===0?.15:0),i,j,.1)),{ol:OLK});
   for(let d=9,q=0;d<Y.pc;d+=46,q++){const k=(q+(sd>0?1:0))%2;
    if(k===0){ /* canvases leaning with their backs to us: stretcher bars, a torn corner; a shelf of pigment jars above */
     for(const[o,w,h]of[[15,17,30],[2,20,23]]){const x=X(d+o,w);K.part(G,G=>K.rect(G,x,FL+8-h,w,h,(i,j)=>{const bar=i<2||j<2||i>=w-2||j>=h-2,cr=Math.abs(i-(w>>1))<1||Math.abs(j-(h>>1))<1;return bar||cr?K.shade(WO,(cr?.38:.56)-j*.004-(i>=w-2?.15:0),i,j,.1):K.shade(CO,.42-j*.006-((i+j)%9===0?.12:0),i,j,.3);}),{ol:OLK});}
     const sx=X(d+3,28),sy=-46;K.part(G,G=>{K.rect(G,sx,sy,28,2,(i,j)=>WO[j?0:2]);for(const e of[3,23])K.line(G,sx+e,sy+2,sx+e+2,sy+6,WO[1]);},{ol:OLK});
     ['r','b','y','o','g'].forEach((c,i)=>{const R=C.P[c],h=5+((i*3)%4),x=sx+2+i*5;K.part(G,G=>{K.rect(G,x,sy-h,4,h,(a,b)=>b<2?(b?'#8a9aa0':'#c8d4d8'):K.shade([R[0],R[1],R[2]],.8-a*.2,a,b,0));K.rect(G,x,sy-h-1,4,1,()=>WO[1]);},{ol:OLK});});
    }else{ /* a chair under a dust sheet, and a hat and smock on a peg */
     const x=X(d+4,26);K.part(G,G=>{for(let j=0;j<34;j++){const w0=j<14?9:j<17?9+(j-13)*3:19+Math.round((j-17)*.28),l=0;for(let i=l;i<w0+2;i++){const f=Math.sin(i*.75+(j>16?j*.03:0)),e=j===33&&hs(i,3)<.35;if(e)continue;K.put(G,x+(sd<0?25-i:i),FL+10-34+j,K.shade(CO,.56+f*.22-(i/(w0+2))*.22-(j===17?-.2:0)-j*.004,i,j,.3));}}},{ol:OLK});
     const px=X(d+14,1),py=-50;K.part(G,G=>{K.rect(G,px-7,py,15,2,(i,j)=>WO[j?0:2]);},{ol:OLK});K.part(G,G=>{K.ell(G,px-2,py+3,5.5,1.6,(i,j,u,v)=>K.shade(['#1a1020','#2e1c38','#483058'],.8-v*.4-u*.2,i,j,0));K.ell(G,px-2,py+.5,3,2.6,(i,j,u,v)=>K.shade(['#1a1020','#2e1c38','#483058'],.9-u*.35-v*.2,i,j,0));},{ol:OLK});
     K.part(G,G=>{for(let j=0;j<19;j++){const w=2+Math.round(j*.22);for(let i=-w;i<=w;i++)K.put(G,px+5+i,py+2+j,hs(i>>1,j>>1)<.12?C.P['rby'[(j+9)%3]][1]:K.shade(['#2a3a4a','#3e5468','#587288'],.62+Math.sin(i*1.1)*.2-j*.01,i,j,.2));}},{ol:OLK});}}}
  /* a little picture she did not like: a cherry, crossed out */
  const pic=(x,y,w,h,f)=>K.part(G,G=>{K.rect(G,x,y,w,h,(i,j)=>{if(i<2||j<2||i>=w-2||j>=h-2)return K.shade(GI,(i<2||j<2?.7:.35)-((i===1||j===1||i===w-2||j===h-2)?.15:0),i,j,0);return f(i-2,j-2);});K.put(G,x+(w>>1),y-3,'#a8a8b4');},{ol:OLK});
  pic(51,-78,15,17,(i,j)=>{if(i===j-1||i===10-j+1)return C.P.r[1];const d=Math.hypot(i-5,j-7.5);if(d<3.4)return K.shade(['#6a0a1a','#b01a30','#e8405a'],.8-(i+j-10)*.09,i,j,0);if(j<6&&j>1&&i===5+(j<4?1:0))return'#4a8a3a';return'#2c2436';});
  /* the floor: boards running down to the viewer, darker with depth, splashed with sixty years of paint */
  K.part(G,G=>{for(let y=FL;y<DN;y++)for(let x=-HW;x<HW;x++){const z=1+(y-FL)*.011,u=(x/z+700)/9,bd=Math.floor(u),e=u-bd,jn=((y+bd*37)%53)===0;let L=.5+(hs(bd,8)-.5)*.22-(y-FL)*.0016+(hs(bd*5+Math.floor(e*4),y>>4)<.18?-.1:0)-Math.pow(Math.min(Math.abs(x),H0)/95,2)*.12;if(e<1/(9*z)*1.05||jn)L=.02;if(y===FL)L=.92;if(y===FL+1)L=.7;K.put(G,x,y,K.shade(WD,L,x,y,.2));}
   for(let k=0;k<46;k++){const sd=k&1?1:-1,x=sd*(52+hs(k,1)*20),y=4+hs(k,2)*(DN-12),r=.7+hs(k,3)*2.1,R=C.P['rby'[k%3]];K.ell(G,x,y,r*1.5,r,(i,j,u,v)=>K.shade([R[0],R[1],R[2]],.45-v*.3,i,j,0));if(r>1.7)for(const[a,b]of[[3,-1],[-3,1],[4,1]])K.put(G,x+a*r*.6,y+b*r,R[1]);}},{ol:null});
  /* her left: the easel, with a half painted orange on it: the right half still pencil */
  const ex=-58,ey=12;K.part(G,G=>{for(const[a,b,c,d,r]of[[ex,ey-50,ex,ey-10,1],[ex-1,ey-62,ex-11,ey,1.3],[ex+1,ey-62,ex+11,ey,1.3]])K.cap(G,a,b,r,c,d,r,(i,j,s,n)=>K.shade(WO,.5-n*.25-(r===1?.3:0),i,j,0));K.rect(G,ex-12,ey-24,25,3,(i,j)=>K.shade(WO,.75-j*.2,i,j,0));},{ol:OLK});
  K.part(G,G=>{K.rect(G,ex-10,ey-51,21,27,(i,j)=>{const x=i-10,y=j-14,d=Math.hypot(x/7.2,y/7.2);if(i===0||j===0)return CO[3];if(d<1){if(x<1||x===1&&(j&1))return K.shade([C.P.o[0],C.P.o[1],C.P.o[2],C.P.o[3]],.72-x*.03-y*.05-d*.1,i,j,.2);if(d>.86||(x+y)%4===0)return'#7a7264';}if(j>5&&j<8&&(i===10||i===11))return x<1?C.P.g[1]:'#7a7264';if(j>20&&j<24&&x<4-(j-20))return K.shade(['#4a5a7a','#6a7a9a'],.5,i,j,0);return K.shade(CO,.74-i*.012-j*.006,i,j,.2);});for(const[x,y]of[[-3,-2],[-3,-1]])K.put(G,ex+x,ey-37+y,OLK);},{ol:OLK});
  /* her right: the lay figure, jointed wood, one arm out straight at her */
  const lx=60,ly=13;K.part(G,G=>K.ell(G,lx,ly,9,3,(i,j,u,v)=>K.shade(WO,.45-v*.3,i,j,0)),{ol:OLK});
  K.part(G,G=>K.cap(G,lx+2,ly-2,.9,lx+2,ly-26,.9,(i,j,s,n)=>K.shade(ME,.6-n*.3,i,j,0)),{ol:OLK});
  const seg=(a,b,r0,c,d,r1)=>K.part(G,G=>K.cap(G,lx+a,ly+b,r0,lx+c,ly+d,r1,(i,j,s,n)=>K.shade(WO,.62-n*.3-(s>.9?.12:0),i,j,.2)),{ol:OLK}),jo=(a,b,r)=>K.part(G,G=>K.disc(G,lx+a,ly+b,r,(i,j,u,v)=>K.shade(WO,.72-u*.3-v*.35,i,j,0)),{ol:OLK});
  seg(4,-25,2.2,5,-14,1.6);jo(5,-13,1.6);seg(5,-12,1.6,6,-3,1.2);seg(-2,-25,2.2,-4,-15,1.6);jo(-4,-14,1.6);seg(-4,-13,1.6,-3,-3,1.2);seg(-4,-2,1.3,-7,-1,1);seg(6,-2,1.3,8,-1,1);
  seg(6,-41,1.8,9,-33,1.4);jo(9,-32,1.4);seg(9,-31,1.4,7,-23,1.1);
  K.part(G,G=>K.poly(G,[[lx-6,ly-44],[lx+7,ly-44],[lx+5,ly-34],[lx+4,ly-31],[lx-3,ly-31],[lx-4,ly-34]],(i,j,u,v)=>K.shade(WO,.78-u*.42-v*.12,i,j,.2)),{ol:OLK});jo(.5,-29,2.6);K.part(G,G=>K.ell(G,lx+.5,ly-26,5,2.8,(i,j,u,v)=>K.shade(WO,.66-u*.35-v*.25,i,j,0)),{ol:OLK});
  jo(-6,-42,2);seg(-7,-42,1.7,-12,-43,1.3);jo(-13,-43,1.4);seg(-14,-43,1.3,-18,-44,1);
  jo(.5,-46,1.5);K.part(G,G=>K.ell(G,lx+.5,ly-52,4,5.2,(i,j,u,v)=>(Math.abs(u+.1)<.1&&v>-.6)||(Math.abs(v+.05)<.09&&u<.8)?WO[1]:K.shade(WO,.82-u*.34-v*.2,i,j,.2)),{ol:OLK});
  /* the strip beside the jar, left: two open pots of paint, a stool with a candle, a pile of books */
  const pot=(x,y,q,w)=>K.part(G,G=>{const R=C.P[q];K.rect(G,x,y,w,8,(i,j)=>K.shade(ME,.75-i/w*.6-(j===5?.15:0),i,j,0));K.ell(G,x+w/2,y,w/2+.4,1.7,(i,j,u,v)=>Math.hypot(u,v)>.8?ME[3]:K.shade(R,.75-u*.3,i,j,0));for(const[a,l]of[[1,4],[2,6],[w-3,3]])for(let k=1;k<l;k++)K.put(G,x+a,y+k,R[k===l-1?1:2]);},{ol:OLK});
  pot(-69,24,'r',8);pot(-62,28,'b',8);pot(-67,35,'y',9);
  const sx=-61,sy=62;K.part(G,G=>{for(const[a,b]of[[-6,-8],[6,8],[0,1]])K.cap(G,sx+a*.8,sy+2,1,sx+b,sy+19,.9,(i,j,s,n)=>K.shade(WO,.45-n*.25-(a===0?.2:0),i,j,0));K.rect(G,sx-6,sy+12,13,1,()=>WO[1]);},{ol:OLK});K.part(G,G=>K.ell(G,sx+.5,sy,9,2.8,(i,j,u,v)=>K.shade(WO,.72-v*.3-u*.15+(Math.abs(v)<.12?-.12:0),i,j,0)),{ol:OLK});
  K.part(G,G=>{K.ell(G,sx+.5,sy-1.5,4.4,1.6,(i,j,u,v)=>K.shade(GI,.6-v*.4,i,j,0));K.rect(G,sx-1,sy-10,4,9,(i,j)=>K.shade(CO,.85-i*.2+(j<2?.1:0),i,j,0));K.put(G,sx-2,sy-6,CO[2]);K.put(G,sx-2,sy-5,CO[1]);K.put(G,sx+3,sy-7,CO[1]);},{ol:OLK});
  [[-70,104,18,5,'#7a2430'],[-68,99,15,5,'#2a5a4a'],[-71,94,17,5,'#3a4a7a'],[-67,90,13,4,'#a87a2a']].forEach(([x,y,w,h,c])=>K.part(G,G=>K.rect(G,x,y,w,h,(i,j)=>i>w-3?(j&1?'#d8ccb0':'#b4a688'):i===2||i===w-5?GI[3]:K.mix(c,'#000000',j===0?0:j*.1)),{ol:OLK}));
  /* right: rolled canvases in a tub, her trunk with a brass lock, her palette laid on it */
  const tx=61;for(const[a,h,L]of[[-6,24,.5],[5,27,.45],[-1,31,.75]])K.part(G,G=>{K.rect(G,tx+a-2,56-h,5,h,(i,j)=>K.shade(CO,L+.15-i*.13,i,j,.2));K.ell(G,tx+a+.5,56-h,2.6,1.3,(i,j,u,v)=>Math.hypot(u,v)<.45?'#5a4e3c':CO[3]);},{ol:OLK});
  K.part(G,G=>K.poly(G,[[tx-10,50],[tx+10,50],[tx+8,64],[tx-8,64]],(i,j,u,v)=>j===53||j===60?ME[2]:K.shade(WO,.55-u*.35+(i%4===0?-.18:0),i,j,0)),{ol:OLK});
  K.part(G,G=>{K.rect(G,tx-11,86,23,18,(i,j)=>{if(i<2||i>20||j<2||j>15)return K.shade(GI,.5-(i>20||j>15?.2:0),i,j,0);if(j===6)return OLK;if(i>8&&i<14&&j>4&&j<11)return i===11&&j>6&&j<9?OLK:K.shade(GI,.8-(i-8)*.08,i,j,0);return K.shade(['#2a1420','#4a2234','#68304a'],.7-j*.02-((i+3)%6===0?.3:0),i,j,.2);});},{ol:OLK});
  K.part(G,G=>{K.ell(G,tx-.5,84,9.5,4.2,(i,j,u,v)=>(u-.55)**2*2+(v-.1)**2<.09?null:K.shade(WO,.75-u*.15-v*.3,i,j,0));for(const[a,b,q]of[[-7,83,'r'],[-4,81,'y'],[0,81,'b'],[-5,86,'g'],[-1,86,'p']])for(const[c,d,k]of[[0,0,2],[1,0,2],[0,1,1],[1,1,1],[0,0,3]])K.put(G,tx+a+c,b+d,C.P[q][k]);},{ol:OLK});
  /* her nail, left in the wall where the wire hung */
  K.part(G,G=>{K.put(G,0,-74+AY,'#9a9aa8');K.put(G,1,-73+AY,'#0c0704');K.put(G,0,-73+AY,'#4a4a54');},{ol:null});
  const b=K.bake(G);b.k=Y.k;b.cd=[(sx+1),sy-11];return F.S0=b;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_paint,Y=F.lay(g),Q=Y.Q,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age,R=Math.random;
  if(!s.tx||a<s.a0){Object.assign(s,{tx:[],pt:[],blink:3,lk:0,say:0,smk:0,mad:0,joy:0,cry:0,mt:0,fx:0,fy:0,gx:0,gy:0,gT:1,i0:0,i1:0,i2:0,h2:0,d0:0,d1:0,d2:0,band:null,out:0,hx:Y.x0+SHO[0]*Q,hy:Y.ay+SHO[1]*Q});}s.a0=a;
  const pt=o=>{if(s.pt.length<140)s.pt.push(Object.assign({t:0,sp:1},o));};
  /* the entrance: the sheet over the frame, it slides off and falls, her eyes open, she looks you over */
  s.sheet=a<.6?0:a<1.5?1+Math.min(3,Math.floor((a-.6)/.22)):5;
  if(a>.6&&!s.i0){s.i0=1;for(let k=0;k<26;k++)pt({x:Y.x0+(R()-.5)*74*Q,y:Y.ay-(10+R()*60)*Q,vx:(R()-.5)*40,vy:-10-R()*30,t:-R()*.6,c:k%2?'#d8ccb0':'#a89a80',g:30});}
  if(a>1.2&&!s.i1){s.i1=1;A.shakeJar(1.5,.12);for(let k=0;k<14;k++)pt({x:Y.x0+(-60+R()*36)*Q,y:Y.ay-2*Q,vx:(R()-.3)*80,vy:-20-R()*50,c:'#c8bca0',g:60});}
  if(a<3){s.eyes=a<1.8?'closed':a<2.05?'half':'open';s.lk=a<2.25?0:a<2.55?-1:a<2.9?1:0;}
  if(a>2.5&&!s.i2){s.i2=1;s.tx=[{s:'HOLD STILL, DARLING.',t:0,c:'#ffe8c8',sz:17}];s.say=2;}
  /* she will not stay on her nail: after the entrance the whole portrait lifts off the wall and floats about, drifting to a new spot every few seconds; before
     she paints she leans over toward the fruit; in phase 2 she darts in jerks; beaten, she drops back to the nail. Still under reduced motion */
  {const br0=l&&l.br;if(RMO){s.gx=s.gy=0;}else if(!dead&&a>3.4){s.gT-=dt;if(br0){s.gx=br0.k==='dab'?cl(Math.round((br0.x-Y.x0)/Q*.3),-12,12):0;s.gy=0;}else if(s.gT<=0){s.gT=p2?1.2+R()*1.2:3.5+R()*2.5;let n;do{n=Math.round((R()*2-1)*(p2?14:11));}while(Math.abs(n-s.gx)<5);s.gx=n;s.gy=-1-Math.round(R()*2);}}
   else{s.gx=0;s.gy=0;}
   const k=dead?10:p2?8:2.6;s.fx=ez(s.fx,s.gx,k,dt);s.fy=ez(s.fy,s.gy+(dead||a<3.4||RMO?0:Math.round(Math.sin(a*(p2?2.6:1.4))*1.2)),k,dt);}
  const OX=fq(s.fx*Q,Q),OY=fq(s.fy*Q,Q);s.OX=OX;s.OY=OY;
  /* her eyes follow the fruit you hold, then the one she means to paint, then her brush; a blink and a smirk now and then */
  const br=l&&l.br;if(a>3&&!dead){const tx=br?br.x:l&&l.gl&&Math.floor(a/1.3)%2?l.gl.x:l&&l.hx!=null?l.hx:Y.x0;s.lk=ez(s.lk,cl((tx-Y.x0-OX)/(g.W*.28),-1,1),6,dt);}
  s.blink-=dt;if(s.blink<-.13)s.blink=2.2+R()*3;if(a>4&&!dead&&s.smk<=0&&R()<dt*.15)s.smk=1.4;for(const k of['smk','mad','joy','say'])if(s[k]>0)s[k]-=dt;
  /* her arm: hx,hy is her hand. It starts at her shoulder, stretches out of the canvas, dabs and goes home; the stripe crosses the whole jar */
  const sx=Y.x0+OX+SHO[0]*Q,sy=Y.ay+OY+SHO[1]*Q;let tx=sx,ty=sy,pose='up';s.out=0;
  if(br&&!dead){s.out=1;const t=br.t;
   if(br.k==='dab'){const fx=br.x-2*Q,fy=br.y-br.r-12*Q;if(t<BR_T){const u=sm(t/BR_T);tx+=(fx-tx)*u;ty+=(fy-ty)*u-Math.sin(u*Math.PI)*10*Q;if(u>.8)pose='drip';}
     else if(t<BR_T+BR_H){tx=fx;ty=fy+Q*(Math.floor((t-BR_T)/.08)%2);pose='drip';}else{const u=sm((t-BR_T-BR_H)/BR_B);tx=fx+(tx-fx)*u;ty=fy+(ty-fy)*u;s.out=u<.98?1:0;}}
   else{const y=br.y+2*Q,x0=br.x0-12*Q,x1=br.x1-20*Q;pose='side';if(t<BR_T){const u=sm(t/BR_T);tx+=(x0-tx)*u;ty+=(y-ty)*u;}
     else if(t<BR_T+SW_T){const u=(t-BR_T)/SW_T;tx=x0+(x1-x0)*u;ty=y+Math.round(Math.sin(u*14))*Q;s.band={y:br.y,h:br.h,c:br.c,x0:br.x0,x1:Math.min(br.x1,tx+15*Q),t:0};if(R()<dt*30)pt({x:tx+16*Q,y:ty-2*Q,vx:(R()-.5)*60,vy:-20-R()*60,c:PC[br.c][2],g:300});}
     else{const u=sm((t-BR_T-SW_T)/BR_B);tx=x1+(tx-x1)*u;ty=y+(ty-y)*u;pose='up';s.out=u<.98?1:0;}}}
  s.hx=tx;s.hy=ty;s.pose=pose;s.bc=br?br.c:l&&l.c||s.bc||'r';if(s.band&&!(br&&br.k==='sweep')){s.band.t+=dt;if(s.band.t>1||dead)s.band=null;}
  /* phase 2: WRONG! ALL WRONG!: the gilt splits, the varnish crazes, the paint runs from her eyes */
  if(p2&&!s.h2&&!dead){s.h2=1;s.tx=[{s:'WRONG! ALL WRONG!',t:0,c:'#ff5a4a',sz:20}];s.say=2.4;A.shakeJar(5,.4);for(let k=0;k<18;k++)pt({x:Y.x0+(R()<.5?-1:1)*(30+R()*8)*Q,y:Y.ay-R()*64*Q,vx:(R()-.5)*90,vy:-30-R()*70,c:k%3?'#ecc44c':'#f4ecdc',g:300});}
  s.hot=p2&&!dead;if(s.hot)s.cry=Math.min(3,(s.cry||0)+dt*1.2);
  /* beaten: all her paint slides off the canvas and runs down the frame, and there was only ever a drawing under it; the frame slips on its nail */
  if(dead){const d=s.dnt;s.mt=cl(Math.floor((d-.12)/.2)+1,0,5);
   if(!s.d0){s.d0=1;s.tx=[{s:'NO... NOT MY FACE...',t:0,c:'#ff8a7a',sz:18}];A.shakeJar(4,.35);}
   if(d>.1&&d<2.4&&R()<dt*(RMO?6:26)){const cols=[C.gw[3],C.gw[2],C.um[3],C.dr[2],C.sk[2],C.rf[2],PC.r[2],PC.b[2],PC.y[2]];pt({x:Y.x0+(-30+R()*60)*Q,y:Y.ay-6*Q,vx:0,vy:10,c:cols[Math.floor(R()*cols.length)],g:260,dr:1,lf:2});}
   if(d>1.5&&!s.d1){s.d1=1;A.shakeJar(3,.2);}if(d>1.9&&!s.d2){s.d2=1;s.tx=[{s:'...just a sketch.',t:0,c:'#efe4cc',sz:15,up:1}];}}
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<1.8);for(const p of s.pt){p.t+=dt;if(p.t<0)continue;p.vy+=(p.g||300)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}s.pt=s.pt.filter(p=>p.t<(p.lf||1)&&!(p.dr&&p.y>Y.rim-Q));},
 ev(s,n,o,A,g){if(!s.tx)return;const R=Math.random,splat=(x,y,c,k,sp)=>{for(let i=0;i<k&&s.pt.length<160;i++){const a=R()*6.3,v=40+R()*(sp||90);s.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,t:0,c:(c==='m'?MUD:PC[c])[1+Math.floor(R()*3)],g:400,sp:1});}};
  if(n==='pwash'){for(const[x,y,r,c]of o.p)splat(x,y,c,6,60);return;}
  if(s.dnt!=null)return;const say=(k,c,w)=>{if(s.say>0)return;s.say=2.2;s.tx=[{s:w||SAY[k][Math.floor(R()*SAY[k].length)],t:0,c:c||'#ffe8c8',sz:16}];};
  if(n==='pdab'){splat(o.x,o.y-o.r*.5,o.c,8);if(!o.s){s.smk=1;say('dab',null,R()<.6?CN[o.c]:null);}}
  else if(n==='pmix'){splat(o.x,o.y,'m',10,120);s.say=0;say('mix','#d8b088');s.mad=1.4;}
  else if(n==='pmatch'){splat(o.x,o.y,o.c,14,140);s.say=0;say('match','#fff0a0');s.joy=1.6;}
  else if(n==='pstripe'){s.say=0;say('stripe','#ff6a5a');A.shakeJar(2,.2);}
  else if(n==='pnone'){s.mad=1;say('mix','#ffe8c8','NOTHING TO PAINT.');}},
 /* the place: the attic, its candle, motes in the shaft of moonlight. Left out when the Orchard Queen, the Reaper or the Melon Queen share the jar and bring theirs */
 bg0(c,g,s,t,A){if(!s.tx||FXAR_PRI.some(k=>A.S[k]&&A.S[k].p>0))return;const F=FXS.B_paint,Y=F.lay(g),Q=Y.Q,al=Math.ceil(Math.min(1,s.age/.5)*3)/3*s.p,b=F.attic(g),ft=RMO?0:Math.floor(t*8);c.save();c.globalAlpha=al;K.draw(c,b,Y.x0,Y.rim,Q);
  const[cx,cy]=b.cd,X=Y.x0+cx*Q,Z=Y.rim+cy*Q,h=s.p2t!=null&&s.dnt==null,w=[0,1,0,-1][ft%4],P=(i,j,q)=>{c.fillStyle=q;c.fillRect(X+i*Q,Z+j*Q,Q,Q);};
  for(const[i,j]of[[0,-1],[-1,-2],[0,-2],[1,-2],[0,-3]])P(i,j,h?'#ff5a3a':'#ffb03a');P(0,-2,'#fff2b0');P(w,-4,h?'#e83a3a':'#ff8a2a');if(ft%3)P(w,-5,h?'#a01a24':'#d0601a');P(0,0,'#2a1a10');
  if(!RMO)for(let k=0;k<12;k++){const u=(hs(k,4)+t*(.012+hs(k,5)*.02))%1,x=-46+u*30+Math.sin(t*.7+k)*2+hs(k,6)*14,y=-66+u*58;c.fillStyle=k%3?'#b8c4d8':'#fff4d8';c.globalAlpha=al*(.35+.4*Math.abs(Math.sin(t*.9+k*2)));c.fillRect(Y.x0+Math.round(x)*Q,Y.rim+Math.round(y)*Q,Q,Q);}
  if(h){c.globalAlpha=al*(RMO?.13:.11+.03*(ft&1));c.fillStyle='#c01020';c.fillRect(-4*g.W,-g.H,9*g.W,2*g.H+400);} /* phase 2: the light goes red */
  c.restore();},
 /* the frame, the painting and the dust sheet */
 bg(c,g,s,t,A){if(!s.tx)return;const F=FXS.B_paint,Y=F.lay(g),Q=Y.Q,l=s.l,dead=s.dnt!=null,d=s.dnt||0,al=s.p;
  const fd=dead&&d>1.45?(d<1.57?Math.round((d-1.45)/.12*3):d<1.65?2:3):0,OX=s.OX||0,OY=s.OY||0,fy=Y.ay+OY+fd*Q,fx=Y.x0+OX,hg=(s.age<3.4||dead)&&!fd&&Math.abs(OX)+Math.abs(OY)<Q*1.5;
  /* her shadow on the wall while she floats */if(!hg&&!dead){c.globalAlpha=al*.3;c.fillStyle='#000000';c.fillRect(fx-34*Q,fy-62*Q,74*Q,60*Q);c.globalAlpha=al;}
  const eyes=s.hot?'wide':s.blink<0?'closed':s.mad>0?'half':s.joy>0?'wide':s.eyes||'open',mouth=s.hot?(s.say>0||Math.floor(t*3)%3?'shout':'open'):s.mad>0?'flat':s.joy>0?'open':s.smk>0?'smirk':'smile';
  const o=dead?{eyes:'closed',mouth:'open',look:0,arm:1,melt:s.mt}:{eyes,mouth,look:Math.round(s.lk),arm:s.out?0:1,cry:s.hot?Math.floor(s.cry):0,crk:s.hot?1:0,hot:s.hot?1:0};
  K.draw(c,DUC.frame({crack:s.h2?(s.p2t!=null&&s.p2t>.6?2:1):0,drop:hg?0:1}),fx,fy,Q,al);K.draw(c,DUC.lady(o),fx,fy,Q,al);s.fd=fd;
  /* where her arm leaves the canvas: a ring of torn canvas and wet paint */
  if(s.out)for(let k=0;k<14;k++){const a=k/14*6.283;c.fillStyle=k%2?C.um[0]:C.gw[4];c.fillRect(fq(fx+SHO[0]*Q+Math.cos(a)*5*Q,Q),fq(fy+SHO[1]*Q+Math.sin(a)*4*Q,Q),Q,Q);}
  /* the dust sheet: over the frame, dragged off to one side, then down behind the rim */
  if(s.age<2.2){c.save();c.beginPath();c.rect(-4*g.W,-g.H,9*g.W,g.H+Y.rim);c.clip();const f=Math.min(4,s.sheet),fall=s.age>1.26?(s.age-1.26)**2*900:0;K.draw(c,DUC.cloth(f),Y.x0,fq(Y.ay+fall,Q),Q,al);c.restore();}
  c.globalAlpha=1;},
 /* on the glass, behind the fruit: the stripe itself, dry brush marks that fade in a second */
 back(c,g,s){const b=s.band;if(!b)return;const Y=FXS.B_paint.lay(g),Q=Y.Q,R=PC[b.c],n=Math.round(b.h/Q/2),y0=fq(b.y,Q),a=Math.ceil((1-b.t)*4)/4*.62*s.p;c.save();c.beginPath();c.rect(g.L,g.top,g.R-g.L,g.bot-g.top);c.clip();c.globalAlpha=a;
  for(let j=-n;j<=n;j++){const e=Math.abs(j)/n,x0=b.x0+hs(j,1)*5*Q*e,x1=b.x1-hs(j,2)*(3+9*e)*Q;if(x1<=x0)continue;c.fillStyle=R[e>.86?1:(j+n)%4===0?3:(j+n)%4===2&&e>.2?1:2];if(e<.7||hs(j,3)>.3)c.fillRect(fq(x0,Q),y0+j*Q,fq(x1-x0,Q),Q);}
  c.restore();},
 /* over the fruit: the mark on her next fruit, the stripe's mark, her arm and the flying paint */
 front(c,g,s,t){const F=FXS.B_paint,Y=F.lay(g),Q=Y.Q,l=s.l,h=Math.max(2,Math.round(Q/2)),u=RMO?0:Math.floor(t*5)%2;if(!s.tx)return;c.save();
  const mark=(o,R)=>{const r=Math.round((o.r+h*(2+u))/h)*h,x=fq(o.x,h),y=fq(o.y,h),n=Math.max(3,Math.round(o.r/h*.5));for(const e of[1,0])for(const a of[-1,1])for(const b of[-1,1]){c.fillStyle=e?'#1a0c08':R[u?3:2];const p=e?h:0,X=x+a*r,Z=y+b*r;c.fillRect((a<0?X:X-n*h)-p,Z-h-p,n*h+p*2,h*2+p*2);c.fillRect(X-h-p,(b<0?Z:Z-n*h)-p,h*2+p*2,n*h+p*2);}}; /* four brackets round the fruit, in the paint it will get */
  if(l&&l.gl&&s.dnt==null)mark(l.gl,PC[l.c||'r']);
  if(l&&l.mk&&s.dnt==null){const m=l.mk,R=PC[m.c],o=RMO?0:Math.floor(t*8)%6;for(const b of[-1,1]){const y=fq(m.y+b*m.h/2,h);for(let x=g.L+6,k=0;x<g.R-8;x+=h*2,k++){if((k+(b<0?o:6-o))%6>3)continue;c.fillStyle='#1a0c08';c.fillRect(fq(x,h),y-h,h*2,h*3);c.fillStyle=R[2];c.fillRect(fq(x,h),y,h*2,h);}}for(const q of m.tg||[])mark(q,R);}
  if(s.out){const ax=Y.x0+(s.OX||0)+SHO[0]*Q,ay=Y.ay+(s.OY||0)+SHO[1]*Q;K.draw(c,DUC.arm(Math.round((fq(s.hx,Q)-ax)/Q),Math.round((fq(s.hy,Q)-ay)/Q),s.pose,s.bc),ax,ay,Q);}
  for(const p of s.pt){if(p.t<0)continue;c.fillStyle=p.c;if(p.dr)c.fillRect(fq(p.x,Q),fq(p.y,Q)-Q,Q,Q*2);else{const w=(p.sp||1)*Q;c.fillRect(fq(p.x,Q),fq(p.y,Q),w,w);}}c.restore();},
 /* her lines: each on a plate that grows out of the name plate at the foot of her frame, dark umber in a gilt rim with cut corners, so the words never sit on the gilt or the paint. It moves
    with the frame; a long line shrinks to 70 cells. q.up: over the shell instead, clear of the Jar cleared box */
 top(c,g,s){const F=FXS.B_paint,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;c.save();const px=Y.x0+(s.OX||0),MW=70*Q,B=(q,a,b,w,h)=>{c.fillStyle=q;c.fillRect(a,b,w,h);};for(const q of s.tx){const u=q.t,al=s.p*(u<1.4?1:Math.max(0,Math.ceil((1.8-u)/.4*3)/3)),pop=u<.08?.7+u*3.7:1;
   let sz=q.sz*(g.K||1)/Math.max(.72,g.z||1)*.92;c.font=`800 ${sz*FS}px ${FD}`;let w=c.measureText(q.s).width;if(w>MW-6*Q){sz*=(MW-6*Q)/w;w=MW-6*Q;}
   const bw=Math.ceil((w*pop+6*Q)/Q/2)*2*Q,bh=Math.ceil((sz*FS*pop+4*Q)/Q)*Q,py=Y.ay+(s.OY||0)+((s.fd||0)-(q.up?66:7))*Q,x=fq(px-bw/2,Q),y=fq(py-bh/2,Q);c.globalAlpha=al;
   B('#120804',x+Q,y,bw-2*Q,bh);B('#120804',x,y+Q,bw,bh-2*Q);B(C.gd[2],x+Q,y+Q,bw-2*Q,bh-2*Q);B(C.gd[4],x+Q,y+Q,bw-3*Q,Q);B(C.gd[4],x+Q,y+Q,Q,bh-3*Q);B(C.gd[0],x+2*Q,y+bh-2*Q,bw-3*Q,Q);B(C.gd[0],x+bw-2*Q,y+2*Q,Q,bh-3*Q);B('#24140a',x+2*Q,y+2*Q,bw-4*Q,bh-4*Q);B('#2e1a0e',x+2*Q,y+2*Q,bw-4*Q,Q);
   T(c,q.s,px+Q*.5,y+bh/2+Q*.5,sz*pop,'#0a0402','center',FD);T(c,q.s,px,y+bh/2,sz*pop,q.c,'center',FD);}c.restore();}
};
/* ---------- the paint on a fruit (engine.js drawF): a thick coat over the crown and round the edge, its face left clear so its size is still plain. Each colour is laid on in its own way,
   so they read without colour: red runs in long drips, blue is lapped on in waves, yellow is slashed on in points. One pixel of paint = one pixel of the fruit; it turns with the fruit ---------- */
const PNC=new Map();
function pnCoat(l,p){const k=l+p;let b=PNC.get(k);if(b)return b;const w=typeof ARW!=='undefined'&&SPR[l]?ARW[l]:24,cv=document.createElement('canvas');cv.width=cv.height=w;const x=cv.getContext('2d',{willReadFrequently:true}),m=(w-1)/2,rr=w/2;x.imageSmoothingEnabled=false;
 if(SPR[l])x.drawImage(SPR[l],0,0,w,w);else{x.fillStyle='#000';x.beginPath();x.arc(w/2,w/2,rr,0,7);x.fill();}
 const src=x.getImageData(0,0,w,w).data,im=x.createImageData(w,w),on=new Uint8Array(w*w),in_=(i,j)=>i>=0&&j>=0&&i<w&&j<w&&src[(j*w+i)*4+3]>127,R=PC[p];
 const lo=u=>{const a=Math.abs(u);if(p==='r'){const d=[[-.72,.5],[-.45,-.12],[-.12,-.5],[.2,-.34],[.52,.12],[.78,.62]];let y=-.62;for(const[c,e]of d)if(Math.abs(u-c)<.105)y=Math.max(y,e-Math.pow((u-c)/.105,2)*.12);return Math.max(y,-.62+a*a*.5);}
  if(p==='b')return -.52+Math.sin(u*9.5+.6)*.13+Math.pow(a,2.4)*1.1;return -.6+Math.abs(((u*2.6+10.2)%1)-.5)*.62+Math.pow(a,2.6)*1.05;};
 for(let j=0;j<w;j++)for(let i=0;i<w;i++){if(!in_(i,j))continue;const u=(i-m)/rr,v=(j-m)/rr,r=Math.hypot(u,v);if(v<lo(u)||r>.8+(p==='y'?.05*Math.sin(Math.atan2(v,u)*14):p==='b'?.05*Math.sin(Math.atan2(v,u)*7):.03*Math.sin(Math.atan2(v,u)*5)))on[j*w+i]=1;}
 const px=(i,j,h)=>{const q=(j*w+i)*4;im.data[q]=parseInt(h.slice(1,3),16);im.data[q+1]=parseInt(h.slice(3,5),16);im.data[q+2]=parseInt(h.slice(5,7),16);im.data[q+3]=255;},O=(i,j)=>i>=0&&j>=0&&i<w&&j<w&&on[j*w+i];
 for(let j=0;j<w;j++)for(let i=0;i<w;i++){if(!on[j*w+i])continue;const ed=!in_(i-1,j)||!in_(i+1,j)||!in_(i,j-1)||!in_(i,j+1),inn=!ed&&(!O(i,j+1)||!O(i+1,j)||!O(i-1,j)||!O(i,j-1)),u=(i-m)/rr,v=(j-m)/rr;
  if(ed||inn){px(i,j,p==='y'?'#5a3e00':R[0]);continue;}const lt=-u*.55-v*.75;px(i,j,lt>.62&&(i+j*2)%5<2?'#ffffff':lt>.38?R[3]:lt>-.3?R[2]:R[1]);}
 x.clearRect(0,0,w,w);x.putImageData(im,0,0);PNC.set(k,b=cv);return b;}
window.pntF=(c,f,r,t)=>{const l=f.l,b=pnCoat(l,f.pnt),q=r*(SPR[l]?ARS[l]||1:1),u=f.pnT==null||RMO?1:Math.min(1,Math.max(.1,(t-f.pnT)/.3)),h=Math.max(1,Math.round(b.height*u)),sm=c.imageSmoothingEnabled;c.save();c.translate(f.x,f.y);c.rotate(f.a||0);c.imageSmoothingEnabled=false;c.drawImage(b,0,0,b.width,h,-q,-q,q*2,q*2*h/b.height);c.imageSmoothingEnabled=sm;c.restore();};
/* ---- her sounds: silk and canvas as the arm comes out, a wet dab, the long stroke, mud, a matching pair, and all of it running off her ---- */
if(typeof SFX!=='undefined')Object.assign(SFX,{pnreach(){noise(.34,{vol:.055,type:'bandpass',f:700,f2:2400,q:1.4});tone(196,.3,{type:'triangle',vol:.045,slide:1.5});},
 pndab(){noise(.07,{vol:.12,type:'lowpass',f:900,f2:260,q:3});tone(310,.09,{type:'sine',vol:.13,slide:.5});tone(620,.06,{type:'triangle',vol:.05,at:.05,slide:1.5});},
 pnstripe(){[392,466,554].forEach((f,i)=>tone(f,.22,{type:'sawtooth',vol:.03,at:i*.05}));noise(.9,{vol:.09,type:'bandpass',f:1500,f2:480,q:1.6,at:.6});noise(.9,{vol:.04,type:'highpass',f:3800,at:.6});},
 pnmud(){tone(150,.34,{type:'triangle',vol:.16,slide:.5});tone(158,.3,{type:'sawtooth',vol:.035,slide:.55,at:.03});noise(.2,{vol:.09,type:'lowpass',f:420,f2:140,q:2});},
 pnmatch(){[523,659,784,1047].forEach((f,i)=>tone(f,.26,{type:'triangle',vol:.075,at:i*.055}));},
 pnwash(){noise(1.1,{vol:.1,type:'lowpass',f:2200,f2:240,q:1.5});[660,587,494,392,294].forEach((f,i)=>tone(f,.3,{type:'triangle',vol:.06,at:i*.13,slide:.86}));}});
if(typeof HAP!=='undefined')Object.assign(HAP,{pndab:10,pnstripe:[15,30,40],pnmud:[20,30,20]});
if(typeof FXS!=='undefined'&&FXS.B_queen&&FXS.B_queen.EVS)FXS.B_queen.EVS.push('pdab','pstripe'); /* the Orchard Queen turns to look when her painter acts */
if(typeof OVY!=='undefined')OVY.paint=83; /* the map row the game over picture starts at */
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
const armS=(dx,dy,b)=>sh(()=>DUC.arm(dx,dy,b,'r'),'a'+dx+','+dy+b);
const BN=['...hh......','..hrrr.....','.ykrrrrrr..','..rrrRRRrrr','...rrRRRr.r','....rrr....'],BU=['......RR...','.....RRR...','..hh.RR....','.hrrrrr....','ykrrrrrrrr.','..rrrrr..rr'],BD=['...hh......','..hrrr.....','.ykrrrrrrr.','..rrrRRRr.r','.....RRR...','......RR...'];
const bird=(P,cut)=>{const k='pb'+P.join('')+cut;return sp(k,13,8,G=>{ob(G);grid(P.map(r=>r.slice(0,cut).padEnd(r.length,'.')),{r:C.bird[0],R:C.bird[1],y:C.bird[2],h:'#ff9a88',k:'#2a1a1a'},G,1,1);ol(G);});};
/* her idle on a whole 8 s loop at 6 frames a second: the arm out, a bird painted in the air, the bird away */
function idle(q){const s=q/6;let arm=null,eyes='open',mouth='smile';
 if(s>=1.83&&s<2)eyes='closed';
 if(s>=2.5&&s<2.84)arm=[-6,-4,'up'];else if(s>=2.84&&s<3.17)arm=[-16,-10,'up'];else if(s>=3.17&&s<3.5)arm=[-26,-14,'up'];else if(s>=3.5&&s<4.5)arm=[-30+(q%2)*4,-16,'up'];else if(s>=4.5&&s<4.84)arm=[-16,-10,'up'];else if(s>=4.84&&s<5)arm=[-6,-4,'up'];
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
