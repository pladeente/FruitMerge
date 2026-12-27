/* The Sky Whale (rule whale), one of the Duet bosses: its drawing kit (NBK), its sprites (SWH), its jar scene (FXS.B_whale), arena, sounds and map (MPF.whale). Everything but the rule, which is in engine.js (search wlDrop). Loads after mapset.js; fxlab.html loads it after fx.js. */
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
/* ---------- its sprites ---------- */
/* The Sky Whale: an ancient humpback that swims above a sea of clouds at dawn, so old that an island has grown on its back: moss and boulders,
   a stone shrine with a lamp in it, a wind-bent pine, a spring that runs off its flank. It is slow, solemn and not cruel; it sings, and the sky answers.
   Humpback anatomy: a long flat snout with knobs, a jaw line that drops in front of a small low eye, throat grooves from the chin to the navel that follow the jaw,
   a small hooked back fin on a hump, white arms a third of its length with a knobbed front edge, flukes with a notch and a pattern of their own.
   Every pose is its own whole cell map on the boss grid, cached. The side view faces right (f:-1 for left).
     body(o)   o: eye open|half|closed|glow|sad, jaw 0|1|2 (singing), p2 (the scars and grooves glow), f. Anchor: the middle of the body
     fin(p,f)  the near arm from the shoulder (0,0), p 0 back, 1 down, 2 forward, 3 limp
     tail(p,f) the tail stock and flukes from (0,0), p 0..3 one stroke
     isle(o)   the island: crumb 0..3 (it falls apart), lf leaf frame 0..1, wf water frame 0..2, f
     spout(f)  the blow, f 0..7
     spy(o)    the head straight up out of the cloud: eye open|down|half|closed|glow|sad, lean -1..1, jaw 0|1, p2, fa 0..2 the arm's wave. Base (0,0)
     fluke(f)  the flukes going down, f 0 rising, 1 level, 2 spread, 3 sliding under. Base (0,0)
     nimb(o)   a Cloud in your jar: r cells, m mood 0..2 (it sours as it swells), b blink, w 1 just swollen, d drip frame 0..2 */
(function(root){
const K=NBK,{grid,part,put,ell,disc,rect,poly,chain,line,shade,lit,bake,memo}=K,hs=K.hs;
const C={
 sk:['#121830','#1e2a4c','#2c4068','#3e5a82','#587a9e','#86a4c0'],    /* its back: slate blue */
 bl:['#5c6890','#8a98b8','#b4c0d4','#d8e0ea','#f6f8fa'],               /* throat, belly, arms */
 wm:['#a87a98','#d8a0a8','#f4c4b4'],                                  /* the warm light the clouds throw up at it */
 tg:['#0c3a42','#1c8078','#48d8c0','#b8fff0'],                         /* the song */
 mo:['#1e3a22','#2e5e2a','#4c8a36','#78b44a','#aed46a'],               /* moss */
 rk:['#2c2a3a','#4a4a5e','#70707e','#9c9ca6','#c8c8cc'],               /* stone */
 wd:['#2c1a14','#4e3222','#755030','#a07848'],                         /* the pine's bark */
 lf:['#12382e','#1e5a3c','#32804a','#5aaa5a','#98d07a'],               /* its needles */
 wa:['#3a6a9a','#6aa4d0','#a8d8f4','#e8f8ff'],                         /* water */
 cl:['#6a5a8a','#a888a8','#e0a8b0','#f8d0c0','#fff0e0','#ffffff'],     /* dawn cloud */
 bar:['#5a5648','#96907c','#ccc6b0','#eeead8'],                        /* barnacles */
 ey:['#7a4a24','#d09048','#ffd890'],                                   /* its iris: amber */
 mt:['#2a0c1c','#5a1c30','#8a3448'],                                  /* the mouth */
 nb:['#34325a','#524f7c','#7672a0','#a09cc0','#ccc6dc','#fff2ea'],      /* a Cloud in the jar */
 k:'#0a0e1c'};
const M=new Map(),R=Math.round;
/* a smooth line through points [x,y], x rising */
const crv=P=>{const n=P.length,m=P.map((p,k)=>k===0?(P[1][1]-p[1])/(P[1][0]-p[0]):k===n-1?(p[1]-P[k-1][1])/(p[0]-P[k-1][0]):(P[k+1][1]-P[k-1][1])/(P[k+1][0]-P[k-1][0]));
 return x=>{if(x<=P[0][0])return P[0][1];if(x>=P[n-1][0])return P[n-1][1];let k=0;while(x>P[k+1][0])k++;const[a,b]=P[k],[c,d]=P[k+1],h=c-a,u=(x-a)/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b+(u3-2*u2+u)*h*m[k]+(3*u2-2*u3)*d+(u3-u2)*h*m[k+1];};};
/* ---- the side view ---- */
const X0=-31,X1=51,
 TOPY=crv([[-31,-1.6],[-24,-3.8],[-16,-6.8],[-8,-10],[2,-12.8],[12,-13.4],[22,-12],[29,-10.4],[33,-9],[40,-6.6],[46,-4.6],[50,-2.6],[52,-1]]),
 BOTY=crv([[-31,3.4],[-24,5.2],[-14,9],[-4,12.8],[8,16],[20,17.4],[31,16],[40,12.4],[46,9],[50,6],[52,4]]),
 MO=crv([[24,8.4],[25.5,6.6],[29,4.6],[36,2.6],[44,1.6],[52,1]]), /* the mouth */
 BND=crv([[-31,2.4],[-18,2.8],[-6,4.6],[6,6.6],[14,7.6],[24,8.6]]); /* where the slate meets the pale belly */
/* a barnacle: a pale ring with a dark mouth, 3 cells wide, or a single pale cell */
const barn=(G,x,y,b)=>{if(!b){put(G,x,y,C.bar[2]);put(G,x,y+1,C.bar[1]);return;}put(G,x-1,y,C.bar[2]);put(G,x,y-1,C.bar[3]);put(G,x+1,y,C.bar[1]);put(G,x,y+1,C.bar[1]);put(G,x,y,C.bar[0]);};
/* the eye, 4 cells wide: a heavy brow, a lit upper lid, an amber iris, a glint; wrinkles under it */
function eye(G,x,y,ey){const P=(a,b,c)=>put(G,x+a,y+b,c);
 for(let a=-3;a<=3;a++)P(a,-2,a>1?C.sk[2]:C.sk[0]);for(let a=-2;a<=3;a++)P(a,-1,C.sk[4]);for(const[a,b]of[[-3,0],[-3,1],[3,0],[3,1],[-2,2],[-1,2],[0,2],[1,2],[2,2]])P(a,b,C.sk[4]);
 const W=(q,r)=>{q.forEach((c,k)=>P(k-2,0,c));r.forEach((c,k)=>P(k-2,1,c));},k=C.k,i=C.ey;
 if(ey==='closed'){W([C.sk[3],C.sk[3],C.sk[3],C.sk[3],C.sk[3]],[k,k,k,k,k]);}
 else if(ey==='half')W([C.sk[3],C.sk[3],C.sk[3],C.sk[3],C.sk[3]],[i[0],k,k,i[1],C.bl[3]]);
 else if(ey==='sad'){W([C.sk[3],C.sk[3],C.sk[3],C.sk[3],k],[k,k,k,C.ey[0],C.bl[4]]);P(2,2,'#a8d8f4');P(2,3,'#e8f8ff');P(2,4,'#6aa4d0');}
 else if(ey==='glow')W([C.tg[1],C.tg[2],C.tg[3],C.tg[3],C.tg[2]],[C.tg[1],C.tg[2],C.tg[3],C.tg[2],C.tg[1]]);
 else W([i[0],k,k,'#ffffff',C.bl[3]],[i[1],k,k,i[1],C.bl[2]]);
 P(-1,4,C.sk[1]);P(0,4,C.sk[1]);P(1,4,C.sk[1]);P(-2,3,C.sk[1]);if(ey!=='sad')P(2,3,C.sk[1]);P(-5,0,C.sk[1]);P(-5,1,C.sk[1]);P(-4,2,C.sk[1]);}
function body(o={}){const jw=o.jaw||0,p2=o.p2?1:0,F=o.f===-1?-1:1,ey=o.eye||'open';return memo(M,'b'+ey+jw+p2+F,()=>{const G=grid(100,48,40,20);
 const gap=x=>x<26?0:jw*2.4*Math.pow((x-26)/25,.8),bot=x=>BOTY(x)+gap(x)*.9+(x<26&&x>0?jw*.8*Math.sin((x)/26*Math.PI*.5):0),xe=jw?X1-jw*1.4:X1;
 part(G,G=>{for(let i=X0;i<=X1;i++){const x=i+.5,tp=R(TOPY(x)),up=i>=24,m=up?R(MO(x)):0,g=up?R(gap(x)):0,bt=R(bot(x)),lipH=up?2.6*Math.min(1,(x-24)/7):0,T=up?MO(x)+g+1+lipH:BND(x)+(hs(i>>1,3)<.35?1:0);
   for(let j=tp;j<=bt;j++){let c;if(up&&j>m+g&&i>xe||g&&i>47&&j>m&&j<=m+g)continue;
    if(up&&j>=m&&j<=m+g){/* the mouth: a dark line, or open with a comb of baleen under the upper jaw */c=!g?C.k:j===m?C.k:j<=m+Math.ceil(g*.55)&&i<47?((i&1)?C.bar[3]:C.bar[1]):j===m+g?C.mt[2]:C.mt[j>m+g*.7?1:0];}
    else if(!up&&j<T||up&&j<m){/* the slate back: lit along the top, darker to the belly */const lo=up?m:BND(x),v=(j-tp)/Math.max(4,lo-tp);let q=.80-v*.56;if(v<.08)q=.86;q+=.05*Math.sin(x*.21+j*.5)+(hs(i,j)<.035?.18:0);c=shade(C.sk,q,i,j,.55);}
    else if(up&&j<T){/* the lower lip */c=j<m+g+2?C.sk[3]:C.sk[2];}
    else{/* the pale throat and belly, in shadow underneath, the last cells warm from the cloud light */const v=(j-T)/Math.max(1,bt-T);c=j>=bt?C.wm[1]:shade(C.bl,.93-v*.5,i,j,.2);if(j===bt-1&&(i&1))c=C.wm[0];}
    put(G,i,j,c);}}
  /* the back fin: small, hooked, on its hump */poly(G,[[-7,-9],[-11,-11.4],[-14.6,-12.4],[-17,-12],[-16.6,-10],[-18.4,-7.4],[-20,-4]],(i,j)=>shade(C.sk,.78-(j+15)*.05,i,j,.4));
  /* the knobs on its snout stand up out of the line of the head */for(const x of[34,38,42,46]){const y=R(TOPY(x+.5));put(G,x,y-1,C.sk[5]);put(G,x+1,y-1,C.sk[4]);put(G,x,y,C.sk[4]);put(G,x+1,y,C.sk[4]);}
  /* the splash guard in front of the blowhole */{const y=R(TOPY(30));for(let q=0;q<4;q++){put(G,30+q,y-1,C.sk[q<2?5:4]);put(G,30+q,y,C.sk[4]);}}},{ol:C.k});
 /* the rear end stays open: the tail stock runs on from under it */for(let j=R(TOPY(X0+.5));j<=R(BOTY(X0+.5));j++){const k=(j+G.oy)*G.w+X0-1+G.ox;G.c[k]=0;G.id[k]=0;}
 part(G,G=>{/* the throat grooves: each runs back from the chin along the curve of the jaw, and they close up as they near the chin */
  const gl=p2&&jw;for(let k=1;k<4;k++)for(let i=[0,1,-6,3][k];i<=47;i++){const x=i+.5;if(i>xe-2)continue;const up=i>=24,T=up?MO(x)+R(gap(x))+1+2.6*Math.min(1,(x-24)/7):BND(x)+.6,b=bot(x),sp=(b-T)/4;if(sp<1.7&&k%2)continue;if(sp<1)continue;put(G,i,R(T+(b-T)*k/4),gl?C.tg[jw>1?2:1]:C.bl[k>2?0:1]);}
  /* rake marks from old fights, three lines side by side, and a long scar over the head: they glow in phase 2 */
  const S=(x,y,n,dx)=>{for(let q=0;q<n;q++){const X=x+R(q*dx),Y=y+q;put(G,X,Y,p2?(q===0||q===n-1?C.tg[2]:C.tg[3]):C.bl[2]);if(p2){put(G,X-1,Y,C.tg[1]);put(G,X+1,Y,C.tg[1]);}}};
  S(-9,-5,6,-.7);S(-5,-5,7,-.7);S(-1,-4,6,-.7);S(17,-8,5,.8);S(20,-9,6,.8);S(41,-3,3,1.4);
  /* knobs along the lower lip and the side of the snout */for(const x of[33,37,41,45])if(x<xe-1)put(G,x,R(MO(x+.5)+gap(x+.5))+2,C.sk[4]);for(const x of[36,40,44]){const y=R((TOPY(x)+MO(x))/2);put(G,x,y,C.sk[5]);put(G,x,y+1,C.sk[1]);}
  /* the blowhole */{const y=R(TOPY(29));put(G,27,y,C.k);put(G,28,y,C.k);}
  /* barnacles: the chin, the snout, the hump */const cy=x=>R(bot(x));barn(G,46-jw,cy(46)-3,1);barn(G,42,cy(42)-3,1);barn(G,44-(jw>1?1:0),cy(44)-5,0);barn(G,39,cy(39)-2,0);barn(G,48-jw,cy(48)-3,0);barn(G,48,R(TOPY(48))+2,0);barn(G,-13,-10,0);barn(G,-20,-3,0);},{ol:null});
 part(G,G=>eye(G,20,3,ey),{ol:null});
 return bake(G,{flip:F<0});});}
/* the near arm: long, white, knobbed along its front edge, slate at the shoulder */
const FN=[[[0,0,4.6],[-5,6,4.5],[-11,13,3.8],[-17,19,2.9],[-22,24,1.9],[-25,26,1.1]],[[0,0,4.6],[-2,8,4.5],[-5,16,3.9],[-9,23,3],[-14,29,2],[-17,31,1.1]],[[0,0,4.6],[2,8,4.5],[2,16,3.9],[0,24,3],[-4,30,2],[-7,33,1.1]],[[0,0,4.6],[-7,3,4.4],[-14,7,3.7],[-21,12,2.8],[-27,17,1.9],[-30,20,1.1]]];
function fin(p,F=1){return memo(M,'f'+p+F,()=>{const P=FN[p],G=grid(60,52,40,8);
 part(G,G=>{chain(G,P,(i,j,t,n)=>n<-.62+t*.2?shade(C.bl,.3,i,j,.4):t<.2&&n<.5-t*2?C.sk[n<-.2?2:3]:t<.27&&n<.1&&hs(i,j)<.5?C.sk[3]:shade(C.bl,.74+n*.24-t*.08,i,j,.4));
  /* the knobs: two cells long, standing off the front edge */for(let k=1;k<5;k++)for(const h of[.05,.55]){const a=P[k],b=P[k+1],x=a[0]+(b[0]-a[0])*h,y=a[1]+(b[1]-a[1])*h,r=a[2]+(b[2]-a[2])*h,l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;if(k===4&&h>.1)continue;disc(G,x+nx*(r-.1),y+ny*(r-.1),1.15,C.bl[4]);}},{ol:C.k});
 return bake(G,{flip:F<0});});}
/* one half of the flukes: q runs 0 at the notch to 1 at the tip. le the front edge, te the back edge (above it), both cells from the joint */
function lobes(G,jx,jy,sp,le,te,col){const L=crv(le),T=crv(te);for(const sd of[-1,1])for(let x=0;x<=sp;x++){const q=x/sp,y1=R(jy+L(q)),y0=Math.min(R(jy+T(q)),y1);for(let j=y0;j<=y1;j++){
   /* the back edge is scalloped */if(j===y0&&y1-y0>2&&(x%6===3)&&q>.2)continue;put(G,jx+sd*x,j,col(jx+sd*x,j,q,sd,j-y0,y1-j));}}}
/* the tail stock and the flukes, seen a little from behind and above */
const TL=[{j:[-14,-19],le:[[0,3],[.35,2],[.7,-1],[1,-7]],te:[[0,-2],[.25,-5],[.6,-6],[1,-8]],sp:16},{j:[-15,-17],le:[[0,3],[.35,2.4],[.7,.8],[1,-3]],te:[[0,-2],[.25,-5],[.6,-5],[1,-4]],sp:17},{j:[-15,-15],le:[[0,3],[.35,2],[.7,2.4],[1,5]],te:[[0,-2],[.25,-5],[.6,-3],[1,4]],sp:16},{j:[-15,-17],le:[[0,3],[.35,3],[.7,1.4],[1,-4]],te:[[0,-2],[.25,-4.6],[.6,-5],[1,-5]],sp:17}];
function tail(p,F=1){return memo(M,'t'+p+F,()=>{const G=grid(64,46,44,34),q=TL[p],[jx,jy]=q.j;
 part(G,G=>{chain(G,[[4,.4,2.7],[-1,-.6,2.6],[-6,-2.8,2.4],[-10,-6.6,2.2],[-13,-11.5,2],[jx,jy+2,2.1]],(i,j,t,n)=>n>.3+t*.75?shade(C.bl,.75-(n-.3)*.5,i,j,.3):shade(C.sk,.56-n*.32,i,j,.4));},{ol:C.k});
 part(G,G=>{/* knuckles down the back of the stock */for(const[x,y]of[[-4,-4],[-8,-7],[-11,-12]])put(G,x,y,C.sk[5]);},{ol:null});
 part(G,G=>lobes(G,jx,jy,q.sp,q.le,q.te,(i,j,u,sd,ft,fl)=>fl<1&&u<.9?C.bl[2]:shade(C.sk,.68-u*.12-ft*.05+(ft<1?.1:0),i,j,.4)),{ol:C.k});
 part(G,G=>{put(G,jx,jy+1,C.sk[1]);put(G,jx,jy,C.sk[1]);put(G,jx,jy-1,C.k);},{ol:null});
 return bake(G,{flip:F<0});});}
/* ---- the island on its back ---- */
function isle(o={}){const cr=o.crumb||0,lf=o.lf||0,wf=o.wf||0,F=o.f===-1?-1:1;return memo(M,'i'+cr+lf+wf+F,()=>{const G=grid(52,48,26,36),lt=(u,v,w)=>lit(u*F,v,w,.2);
 /* the ground: a long mound of moss over stone, moss trailing down its flank; chunks go from the ends as it breaks */
 const xl=[-17,-17,-13,-9][cr],xr=[17,16,15,11][cr],top=crv([[-17,2],[-13,-1.5],[-7,-3.4],[0,-3.2],[7,-4.4],[12,-2.6],[17,2]]);
 part(G,G=>{for(let i=xl;i<=xr;i++){const t=R(top(i+.5)),e=Math.min(i-xl,xr-i),b=Math.min(4,t+2+e);for(let j=t;j<=b;j++){const d=j-t;put(G,i,j,d<1?C.mo[4]:d<2?C.mo[3]:d<3+hs(i,7)*2?shade(C.mo,.5-d*.06,i,j,.4):shade(C.rk,.62-(j-t)*.05-(i*F>6?.12:0)+(hs(i>>1,j)<.3?.14:0),i,j,.4));}}
  /* the trailing moss: strands of their own lengths */for(let i=xl+3;i<=xr-3;i+=1){const n=[3,1,0,2,5,2,0,1,4,1,2,0][((i%12)+12)%12]-(cr>1?1:0);for(let k=0;k<n;k++)put(G,i,5+k,k===n-1?C.mo[3]:C.mo[2]);}},{ol:C.k});
 /* boulders in the moss */
 part(G,G=>{ell(G,-13,-.2,2.6,2,(i,j,u,v,w)=>cr>1?null:shade(C.rk,lt(u,v,w),i,j,.3));},{ol:C.k});part(G,G=>{ell(G,13.5,-1.6,2.4,1.9,(i,j,u,v,w)=>cr>2?null:shade(C.rk,lt(u,v,w),i,j,.3));},{ol:C.k});
 /* the shrine: two steps, two posts, a stone roof with upturned ends, a lamp that burns inside. It leans, then only its posts are left */
 const sx=-6,sl=cr===2?1:0;if(cr<3){
  part(G,G=>{rect(G,sx-4,-5,9,1,C.rk[4]);rect(G,sx-5,-4,11,1,C.rk[2]);},{ol:C.k});
  part(G,G=>{rect(G,sx-3,-11,7,6,(i,j)=>i<2?C.rk[i?2:3]:i>4?C.rk[i>5?1:2]:'#1a1220');put(G,sx,-8,'#fff0b0');put(G,sx,-7,lf?'#ffb040':'#ffd060');put(G,sx-1,-7,lf?'#a05020':'#c87030');put(G,sx+1,-7,lf?'#c87030':'#a05020');put(G,sx,-6,'#c87030');},{ol:C.k});
  part(G,G=>{const y=-13+sl;rect(G,sx-5+sl,y,11,1,(i)=>C.rk[i<3?3:2]);put(G,sx-6+sl,y-1,C.rk[3]);put(G,sx+6+sl,y-1,C.rk[2]);rect(G,sx-4+sl,y-1,9,1,(i)=>C.rk[i<6?4:3]);rect(G,sx-2+sl,y-2,5,1,C.mo[3]);if(cr<2)put(G,sx,y-3,C.rk[4]);},{ol:C.k});}
 else part(G,G=>{rect(G,sx-3,-7,2,4,(i)=>C.rk[3-i]);rect(G,sx+2,-6,2,3,(i)=>C.rk[2-i]);},{ol:C.k});
 /* the pine: a trunk bent by the wind and flat pads of needles, each lit on top and dark below, blown back toward the tail */
 part(G,G=>{chain(G,[[7,-3,2],[8.5,-8,1.5],[6.5,-13,1.3],[8,-18,1.1],[5.5,-23,.8]],(i,j,t,n)=>shade(C.wd,.55-n*.35*F,i,j,.2));line(G,8,-10,12,-13,C.wd[2]);line(G,7,-15,2,-17,C.wd[2]);if(cr>2){line(G,8,-18,12,-20,C.wd[2]);line(G,3,-17,1,-19,C.wd[1]);}put(G,5,-3,C.wd[1]);put(G,10,-3,C.wd[1]);},{ol:C.k});
 if(cr<3)for(const[q,[x,y,rx,ry]]of[[13,-14,5.4,2.3],[0,-18,6.2,2.5],[9.5,-20,5.2,2.3],[4,-25,5.4,2.6]].entries()){if(cr===2&&(q===0||q===3))continue;const sh=lf&&q%2?-.6:0,k=cr?1:0;
  part(G,G=>{ell(G,x+sh,y,rx-k,ry,(i,j,u,v)=>{if(v>.35&&((i+q)%3===0))return null;if(cr&&hs(i,j+q)<.16)return null;return v<-.45?(u*F<.4?C.lf[4]:C.lf[3]):v<.05?C.lf[(i+j+lf)%4===0?4:3]:v<.45?C.lf[2]:C.lf[1];});},{ol:'#0a201c'});}
 /* the spring: out from under the boulder, over the edge and down its flank */
 part(G,G=>{for(let k=0;k<(cr?7:11);k++){const x=[11,12,12,12,13,13,13,13,13,13,13][k]-(cr>2?3:0);put(G,x,-1+k,C.wa[1+(k+wf)%3]);put(G,x-1,-1+k,C.wa[(k+wf)%3===2?1:0]);}},{ol:null});
 return bake(G,{flip:F<0});});}
/* ---- the blow: a jet that opens into a tall pear of mist, leans with the wind and comes apart ---- */
function spout(f){return memo(M,'s'+f,()=>{const G=grid(44,48,22,46),
 /* the jet: a chain that widens; the plume: lumps on top of it */J=[[[0,-1,1],[0,-4,1.2]],[[0,-1,1],[0,-7,1.5],[0,-11,2.4]],[[0,-1,.9],[0,-8,1.6],[0,-14,3]],[[0,-1,.9],[0,-8,1.5],[-1,-15,3.4]],[[0,-6,.7],[-1,-11,1.6],[-1,-16,3]],null,null,null][f],
 Q=[[],[],[[-2,-17,3.4],[2.4,-18,3.2],[0,-21,3]],[[-5,-19,4],[3,-20,4.2],[-1,-24,4.4],[1.5,-17,3.4]],[[-7,-21,4],[3,-22,4],[-3,-27,4.4],[-2,-19,3.4]],[[-9,-23,3.6],[2,-24,3.4],[-5,-30,3.8]],[[-12,-25,2.8],[0,-27,2.4],[-7,-33,3]],[[-14,-28,2],[-9,-35,2.2]]][f],fd=[0,0,0,0,.12,.3,.5,.7][f];
 part(G,G=>{if(J)chain(G,J,(i,j,t,n)=>K.by(i,j)<fd?null:n>.1?C.bl[4]:n>-.55?C.bl[3]:C.bl[2]);for(const[x,y,r]of Q.sort((a,b)=>a[1]-b[1]))disc(G,x,y,r,(i,j,u,v)=>K.by(i,j)<fd?null:v<-.1&&u<.6?C.bl[4]:v<.5?C.bl[3]:C.bl[2]);},{ol:null});
 /* drops falling out of it */part(G,G=>{if(f>1&&f<7)for(let k=0;k<7;k++){const x=R((hs(k,1)-.5)*16),y=-18+R((f-2)*3+hs(k,2)*5);if(y<-1)put(G,x,y,C.wa[2]);}},{ol:null});
 return bake(G);});}
/* ---- the spyhop: the head straight up, its throat to the jar on the left, the snout's back on the right ---- */
const SPH=48,spL=crv([[0,-14],[6,-14],[14,-12.4],[24,-10],[34,-7.8],[42,-5.6],[46,-3.2],[48,-.5]]),spR=crv([[0,13],[8,12.6],[16,10.8],[26,8.2],[36,6.2],[43,4.6],[47,2.6],[48,1]]),SPM=crv([[20,-6.4],[22,-3],[26,-1.4],[34,-1.6],[42,-1.4],[48,-.4]]),SPB=crv([[0,1],[8,-1.6],[14,-4],[20,-6.4]]);
function spy(o={}){const ey=o.eye||'open',ln=o.lean||0,jw=o.jaw||0,p2=o.p2?1:0,fa=o.fa||0;return memo(M,'y'+ey+ln+jw+p2+fa,()=>{const G=grid(76,66,48,60),xc=h=>ln*Math.pow(h/SPH,2)*3.4;
 /* the far arm spread on the cloud toward the jar */
 const A=[[[-9,-3,4.2],[-16,-8,3.9],[-23,-12,3.2],[-30,-14,2.3],[-36,-14,1.2]],[[-9,-3,4.2],[-17,-6,3.9],[-24,-9,3.2],[-31,-10,2.3],[-37,-9,1.2]],[[-9,-3,4.2],[-17,-4,3.9],[-24,-5.5,3.2],[-31,-5.5,2.3],[-37,-4,1.2]]][fa];
 part(G,G=>{chain(G,A,(i,j,t,n)=>n<-.55?shade(C.bl,.34,i,j,.4):shade(C.bl,.74+n*.24-t*.06,i,j,.4));for(let k=1;k<4;k++)for(const h of[0,.5]){const a=A[k],b=A[k+1],x=a[0]+(b[0]-a[0])*h,y=a[1]+(b[1]-a[1])*h,r=a[2]+(b[2]-a[2])*h;disc(G,x,y-r+.1,1.15,C.bl[4]);}},{ol:C.k});
 const jo=h=>h<20?0:jw*2.2*Math.pow((h-20)/28,.8);
 part(G,G=>{for(let j=-SPH;j<=2;j++){const h=Math.max(0,-j-.5),c0=xc(h),xl=R(c0+spL(h)-jo(h)),xr=R(c0+spR(h));for(let i=xl;i<=xr;i++){let c;const m=h>20?R(c0+SPM(h)):null;
    if(m!=null&&i>m-jo(h)-1&&i<=m){c=!jw?C.k:i===m?C.k:i>m-jo(h)*.55?((j&1)?C.bar[3]:C.bar[1]):C.mt[1];}
    else if(m!=null&&i<=m){/* the lower jaw: a slate lip by the mouth, the pale throat */const w=(i-xl)/Math.max(1,m-jo(h)-xl);c=i>=m-jo(h)-2.4?C.sk[i>=m-jo(h)-1.4?3:2]:i===xl?C.wm[1]:shade(C.bl,.62+w*.35,i,j,.5);}
    else{const b=m!=null?m:R(c0+SPB(h)),u=(i-b)/Math.max(1,xr-b);if(i<b){const w=(i-xl)/Math.max(1,b-xl);c=i===xl?C.wm[1]:shade(C.bl,.55+w*.4,i,j,.5);}else c=shade(C.sk,.80-u*.56+.05*Math.sin(j*.21+i*.5)+(hs(i,j)<.035?.18:0),i,j,.55);}
    put(G,i,j,c);}}
  /* knobs up the back of the snout */for(const h of[28,33,38,43]){const x=R(xc(h)+spR(h));put(G,x+1,-h,C.sk[3]);put(G,x+1,-h+1,C.sk[2]);put(G,x,-h,C.sk[4]);}},{ol:C.k});
 part(G,G=>{const gl=p2&&jw;/* the grooves run up the throat to the chin */for(let k=1;k<5;k++)for(let j=-42;j<=2;j++){const h=Math.max(0,-j-.5),c0=xc(h),L=c0+spL(h)-jo(h),B=h>20?c0+SPM(h)-jo(h)-3:c0+SPB(h),sp=(B-L)/5;if(sp<1.2&&k%2)continue;if(sp<.75)continue;put(G,R(L+(B-L)*k/5),j,gl?C.tg[2]:C.bl[k<2?0:1]);}
  const S=(x,h,n,dx)=>{for(let q=0;q<n;q++){const X=R(xc(h)+x+q*dx),Y=-h+q;put(G,X,Y,p2?(q===0||q===n-1?C.tg[2]:C.tg[3]):C.bl[2]);if(p2){put(G,X-1,Y,C.tg[1]);put(G,X+1,Y,C.tg[1]);}}};S(5,12,6,.3);S(8,11,6,.3);S(3,35,6,.35);
  for(const h of[25,30,35,40]){const m=R(xc(h)+SPM(h));put(G,m+3,-h,C.sk[5]);put(G,m+3,-h+1,C.sk[1]);if(h>26)put(G,R(m-jo(h))-2,-h,C.sk[4]);}
  const bx=(h,a)=>R(xc(h)+spL(h)-jo(h))+a;barn(G,bx(42,3),-42,1);barn(G,bx(38,2),-38,1);barn(G,bx(35,4),-35,0);barn(G,bx(45,4),-45,0);barn(G,bx(32,2),-32,0);},{ol:null});
 /* the eye: turned with the head, so the brow is on the right and it looks left, at your fruit, or down at the pile */
 part(G,G=>{const x=R(xc(17)+1),y=-18,P=(a,b,c)=>put(G,x+a,y+b,c),k=C.k,i=C.ey;for(let b=-3;b<=3;b++)P(4,b,b<2?C.sk[0]:C.sk[1]);for(const[a,b]of[[-2,-2],[-1,-3],[0,-3],[1,-3],[2,-3],[3,-2],[3,-1],[3,0],[3,1],[3,2],[-3,-1],[-3,0],[-3,1],[-2,2],[-1,3],[0,3],[1,3],[2,3]])P(a,b,C.sk[4]);
  for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){if(Math.abs(a)===2&&Math.abs(b)===2){P(a,b,C.sk[4]);continue;}let c;if(ey==='closed')c=b===0?k:C.sk[3];else if(ey==='glow')c=Math.hypot(a,b)<1.2?C.tg[3]:Math.hypot(a,b)<2.1?C.tg[2]:C.tg[1];
    else{const lid=ey==='half'?0:ey==='sad'?0:-2,dy=ey==='down'?1:0;if(b<=lid)c=C.sk[3];else{const d=Math.hypot(a+.6,b-dy);c=d<1.1?k:d<2?i[d<1.6?0:1]:C.bl[3];}}P(a,b,c);}
  if(ey==='open'||ey==='down'){P(0,ey==='down'?0:-1,'#ffffff');}if(ey==='sad'){P(-1,4,'#a8d8f4');P(-1,5,'#e8f8ff');P(-1,6,'#6aa4d0');}
  for(const[a,b]of[[-5,-1],[-5,0],[-4,2],[-1,5],[0,5],[1,5]])if(ey!=='sad'||b<5)P(a,b,C.sk[1]);},{ol:null});
 return bake(G);});}
/* ---- the flukes going down: the stock straight up out of the cloud, the pale undersides to you, each lobe with black marks of its own ---- */
const FK=[{y:-22,sp:22,le:[[0,5],[.3,2.5],[.65,5],[1,13]],te:[[0,-1],[.25,-4.5],[.6,-2],[1,11]]},{y:-27,sp:28,le:[[0,6],[.35,4.6],[.7,2],[1,-2]],te:[[0,-1],[.25,-5],[.6,-6],[1,-4]]},{y:-28,sp:29,le:[[0,6],[.35,4.6],[.7,-1.5],[1,-11]],te:[[0,-1],[.22,-5.4],[.55,-7.6],[.85,-10.4],[1,-13]]},{y:-28,sp:23,le:[[0,6],[.4,4],[.75,-5],[1,-15]],te:[[0,-1],[.25,-5.4],[.6,-10.4],[1,-18]]}];
function fluke(f){return memo(M,'k'+f,()=>{const G=grid(84,60,42,54),q=FK[f],dk=f===0;
 part(G,G=>{chain(G,[[0,4,5],[0,-6,4.2],[0,-13,3.5],[0,q.y+5,3.2]],(i,j,t,n)=>shade(C.sk,.55+n*.3,i,j,.4));for(let k=0;k<4;k++)put(G,-1,-3-k*4,C.sk[4]);},{ol:C.k});
 part(G,G=>lobes(G,0,q.y,q.sp,q.le,q.te,(i,j,u,sd,ft,fl)=>{if(dk)return shade(C.sk,.72-u*.14-ft*.035+(ft<1?.08:0),i,j,.4);
   if(fl<2)return shade(C.sk,.5-fl*.1,i,j,.3);const Y=q.y,P=sd<0?[[-7,-1,3.2,1.8],[-17,-5,2.6,1.6],[-12,2,1.6,1]]:[[5,-2,2.4,1.6],[14,-2,3.4,1.7],[20,-7,1.6,1.2]];
   for(const[px,py,rx,ry]of P){const lift=(crv(q.le)(Math.abs(px)/q.sp)+crv(q.te)(Math.abs(px)/q.sp))/2;if(Math.pow((i+.5-px)/rx,2)+Math.pow((j+.5-Y-lift-(py%2))/ry,2)<1)return C.sk[1];}
   return ft<1?C.bl[2]:shade(C.bl,.92-u*.16-(fl<4?.2:0),i,j,.5);}),{ol:C.k});
 part(G,G=>{for(let k=-1;k<4;k++)put(G,0,q.y+k,k<1?C.k:C.sk[0]);},{ol:null});
 return bake(G);});}
/* ---- a Cloud in your jar: a ring of puffs round a full body, as wide as its size, lit from above, slate underneath, with a sour face ---- */
/* its puffs: angle, size, how far out. Drawn from the top down, so each lower puff's lit cap sits in front of the shaded underside of the one above */
const PF=[[-1.5,.38,.66],[-2.42,.35,.69],[-.62,.35,.69],[2.98,.36,.68],[.22,.35,.69],[2.2,.31,.72],[1.0,.32,.71],[1.58,.27,.72]];
function nimb(o={}){const r=o.r||10,m=o.m||0,b=o.b||0,w=o.w||0,d=o.d||0;return memo(M,'n'+R(r*2)+m+b+w+d,()=>{const n=R(r*2+12),G=grid(n+n%2,n+n%2);
 part(G,G=>{const puff=(x,y,z,k)=>{const cx=x*r,cy=y*r,q=z*r*(w?1.1:1);disc(G,cx,cy,q,(i,j,u,v)=>{const e=Math.hypot(u,v),gl=(j+.5)/r,base=.60-gl*.16-k;
    /* a bright cap toward the light, a soft body, a dark underside; the very edge of the cap is white */
    const c=-(u*.45+v*.9);return shade(C.nb,base+c*(k?.22:.34)+(e>.62&&c>.5?.14:0)-(e>.78&&c<-.3?.12:0),i,j,.25);});};
  disc(G,0,0,r*.72,(i,j)=>shade(C.nb,.5-(j/r)*.2,i,j,.4));
  for(const[a,z,q]of PF)puff(Math.cos(a)*q,Math.sin(a)*q,z,0);
  /* the big puff in front that carries the face */puff(0,.12,.57,-.15);
  /* no single cells sticking out of the outline */const I=G.cur;for(let q=0;q<2;q++)for(let j=1;j<G.h-1;j++)for(let i=1;i<G.w-1;i++){const k=j*G.w+i;if(G.id[k]===I&&(G.id[k-1]===I)+(G.id[k+1]===I)+(G.id[k-G.w]===I)+(G.id[k+G.w]===I)<2){G.id[k]=0;G.c[k]=0;}}for(let j=1;j<G.h-1;j++)for(let i=1;i<G.w-1;i++){const k=j*G.w+i,c=G.c[k];if(c&&G.id[k-1]===I&&G.id[k+1]===I&&G.c[k-1]!==c&&G.c[k+1]!==c&&G.c[k-G.w]!==c&&G.c[k+G.w]!==c)G.c[k]=G.c[k-1];}},{ol:'#201c38'});
 /* the face: sleepy at first, cross, then furious with its cheeks full */
 part(G,G=>{const k='#181430',e=Math.max(2,R(r*.27)),y=R(r*.02),big=r>11?1:0,P=(x,Y,c)=>{put(G,x,Y,c);put(G,-1-x,Y,c);};
  /* mirrored about the middle line, between cells -1 and 0 */
  if(b){for(let a=-1;a<=1;a++)P(e+a,y+1,k);}else if(m===0){for(let a=-1;a<=1;a++)P(e+a,y,k);P(e-1,y+1,k);P(e,y+1,k);P(e+1,y+1,'#fff2ea');}
  else{for(let a=0;a<=big;a++)for(let q=0;q<=1+big;q++)P(e+a-(big?0:0),y+q,k);P(e+big,y,'#ffffff');}
  /* brows */if(m>0)for(let a=-1;a<=1+big;a++)P(e+a,y-2-(a>0?1:0)-(m>1&&a>1?1:0),k);
  /* mouth */const my=y+3+big;if(m===0){P(0,my,k);P(1,my+(r>9?1:0),k);}else if(m===1){P(0,my,k);P(1,my,k);P(2,my+1,k);}else{for(let a=0;a<=2;a++)P(a,my,k);P(3,my+1,k);P(0,my+1,'#ffffff');P(1,my+1,'#ffffff');P(2,my+1,k);P(0,my+2,k);P(1,my+2,k);
   /* cheeks */P(e+3,my-1,'#d088a8');P(e+4,my-1,'#d088a8');}},{ol:null});
 /* two or three drips under it */part(G,G=>{const y=R(r*.98);for(const[x,q]of[[-.42,0],[.05,1],[.46,2]]){const Y=y+(q+d)%3;put(G,R(x*r),Y,'#e8f8ff');put(G,R(x*r),Y+1,'#6ab0e8');}},{ol:null});
 return bake(G);});}
root.SWH={C,body,fin,tail,isle,spout,spy,fluke,nimb,crv,TOPY,BOTY,SPH};
})(X);
const SWH=window.SWHX=X.SWH;
/* ---------- its jar scene ---------- */
(function(){
/* dawn over a sea of clouds: indigo overhead, peach at the cloud line */
ARENA.B_whale={sky:['#141436','#f4a070'],gr:'#8a6a94',wx:'dust',wn:.12,wc:['#fff0e0','#f8d0c0'],dk:.05,jar:['#ffe0e8',.05],vg:.3};
if(typeof FXBD!=='undefined')FXBD.whale=5.6;
if(FXS.B_queen&&FXS.B_queen.EVS)FXS.B_queen.EVS.push('whcl','whsong');
if(typeof OVY!=='undefined')OVY.whale=0; /* the map row the game over picture starts at */
if(typeof SFX!=='undefined')Object.assign(SFX,{whblow(){noise(.5,{vol:.16,type:'bandpass',f:700,f2:2600,q:.8});noise(.35,{vol:.07,type:'highpass',f:3000,at:.12});tone(92,.4,{type:'sine',vol:.12,slide:1.3});}, /* the blow */
 whform(){noise(.22,{vol:.1,type:'lowpass',f:900,f2:300});tone(196,.2,{type:'sine',vol:.09,slide:.7});}, /* a Cloud settles into shape */
 whgrow(){noise(.16,{vol:.05,type:'bandpass',f:380,f2:760,q:1.2});tone(147,.16,{type:'sine',vol:.05,slide:1.35});}, /* Clouds swell */
 whpop(){noise(.12,{vol:.18,type:'bandpass',f:1300,f2:300,q:.9});for(let i=0;i<5;i++)tone(1400-i*130+Math.random()*90,.07,{type:'sine',vol:.05,slide:.7,at:.06+i*.045});}, /* burst, and it rains */
 whsong(){tone(104,1.5,{type:'sine',vol:.2,slide:1.6});tone(208,1.4,{type:'triangle',vol:.07,slide:1.55,at:.06});tone(312,1.0,{type:'sine',vol:.05,slide:.62,at:.9});tone(166,1.1,{type:'sine',vol:.12,slide:.7,at:1.05});}, /* the song */
 whend(){tone(156,2.4,{type:'sine',vol:.2,slide:.42});tone(312,2.1,{type:'triangle',vol:.05,slide:.42,at:.1});noise(1.6,{vol:.05,type:'lowpass',f:500,f2:140,at:.7});}});
if(typeof HAP!=='undefined')Object.assign(HAP,{whblow:30,whpop:[15,25,15],whsong:[60,60,90,60,120],whend:[120,80,200]});
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},hs=NBK.hs,K=NBK,C=SWH.C,FL=Math.floor,RN=Math.round;
const AIR_T=.45,SONG_T=2.2,BY=-32,WXO=5,BH=[28,RN(SWH.TOPY(28))-1],MOUTH=[50,2],LP=30.4,CLY=-5;
/* the swim, at cycle time u (seconds). k side|spy|fluke, X cells from the jar's middle, Y cells from the rim (side: the body's anchor; spy and fluke: how far under the cloud line), F facing.
   It cruises past high from left to right, stands its head up out of the cloud on the right and looks at your fruit, cruises back low, and dives with its flukes up on the left */
function swim(u){const P=[];
 if(u<10.9)P.push({k:'side',X:-122+u*22,Y:BY-3+RN(3*Math.sin(u*.6)),F:1});
 if(u>=11.1&&u<18)P.push({k:'spy',X:30,Y:RN((1-(u<12.4?sm((u-11.1)/1.3):u<16.7?1:1-sm((u-16.7)/1.3)))*56),lean:RN(Math.sin(u*1.2)*1.2),eye:u>15.95&&u<16.2?'closed':u>14.4&&u<15.9?'down':'open',fa:[0,1,2,1][FL(u*2.5)%4]});
 if(u>=18&&u<27.4)P.push({k:'side',X:122-(u-18)*20.5,Y:BY+8+RN(2*Math.sin(u*.7))+(u>25.2?RN(sm((u-25.2)/2)*48):0),F:-1});
 if(u>=26.4&&u<LP)P.push({k:'fluke',X:-26,Y:RN(u<27.5?(1-sm((u-26.4)/1.1))*50:u<28.7?0:sm((u-28.7)/1.6)*56),f:u<27?0:u<27.5?1:u<28.8?2:3});
 return P;}
const SKY=['#ffc888','#f4a070','#e07a68','#c05a6e','#9a4a72','#7a3c72','#5a3470','#3e2c66','#2c2458','#1e1c4a','#141436'],
 CL={far:['#2a2048','#3e2c5e','#5a3c70','#7a4e7e','#9e6688','#c08896'],mid:['#4a3870','#6a4c84','#8e6494','#b87e9e','#de9ea6','#f4c0b4'],near:C.cl,low:['#4a4474','#6a5e92','#9084b0','#b8aac8','#dccad8','#f8e4e0']},
 RK=['#241e3e','#3c3158','#5c4a74','#846890','#b48ea2','#ecc4b4'];
const AIR=['#a888a8','#94789e','#806a96','#6c5c8c','#5a4e80','#4a4272','#3c3664','#302c56'];
const SAY={intro:'HROOOOOOM',p2:'HOOOOOOOOM',song:['hooOOOM','mmmMMMM','OOOOooo'],pop:['PFFT','POOF','...hm.'],dead:'...hrooo.'};
FXS.B_whale={
 lay(g){const Q=fxBP(g),x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),z=Math.min(.94,g.H/((typeof BSKYB!=='undefined'?BSKYB.whale||1:1)*g.W+g.H-rim));return{Q,x0,rim,UP:Math.ceil((g.H/z-g.H+rim)/Q)+16,DN:Math.ceil((g.H-rim)/Q)+4,PD:Math.ceil((g.W/z-g.W)/2/Q)+18+Math.ceil(fxPad(g,z)/Q),pc:Math.ceil(fxPad(g,z)/Q),k:g.W+'x'+g.H+':'+Q+':'+rim+':'+fxPad(g,z)};}, /* as big as the boss zoom can show, and some more */
 /* ---- the dawn sky, cached: bands with a dithered row between, stars, streaks of high cloud, three far peaks with a shrine on one ---- */
 sky(g){const F=FXS.B_whale,Y=F.lay(g);if(F.S0&&F.S0.k===Y.k)return F.S0;const cw=Math.ceil(g.W/Y.Q)+2*Y.PD,H=Y.UP,G=K.grid(cw,H,0,H),x0=RN(Y.x0/Y.Q)+Y.PD;
  K.part(G,G=>K.rect(G,0,-H,cw,H,(i,jj)=>{const d=H-jj,f=d/9.5,b=FL(f),fr=f-b;let k=Math.min(SKY.length-1,b);if(fr>.78&&(i+jj)%2===0&&k<SKY.length-1)k++;
    if(d>52&&hs(i,jj*3)<(d>70?.013:.005))return hs(i,jj)<.5?'#fff0e0':'#c8c0ff';return SKY[k];}),{ol:null});
  /* high streaks: long thin bars, lit on top, tapering at both ends */
  K.part(G,G=>{for(let s=0;s<13+(Y.pc?Y.pc/6:0);s++){const y=-32-FL(hs(s,5)*30),x=FL(hs(s,6)*cw),n=10+FL(hs(s,7)*26);for(let a=0;a<n;a++){const t=a/n;K.put(G,x+a,y,y<-48?'#c07a94':'#f0a0a0');if(t>.18&&t<.8)K.put(G,x+a+1,y+1,y<-48?'#8a4a7a':'#b85a7a');}}},{ol:null});
  /* the far peaks: lit from the sun on the left, snow above, violet haze below */
  for(const[px,h,w]of[[x0-2,46,18],[x0+55,37,15],[x0-60,35,13],...(Y.pc?[[x0-96,42,17],[x0+92,44,17],[x0-134,33,14],[x0+130,34,14],[x0-172,40,16],[x0+168,38,16]]:[])])K.part(G,G=>{for(let i=-w;i<=w;i++){const q=Math.abs(i)/w,top=RN(-h+h*.62*Math.pow(q,.95)+(hs(i>>1,h)-.5)*1.6);for(let j=top;j<-10;j++){const rd=i+RN((j+h)*.12*Math.sin(j*.6)),sn=j<top+3+hs(i,h)*4&&q<.72;
     K.put(G,px+i,j,sn?(rd<0?'#fff0e4':'#c8a8c4'):rd<0?((i+j)%5===0?'#a86a8c':'#8c5684'):((i-j)%6===0?'#6a4278':'#583870'));}}},{ol:'#4a2e62'});
  /* a shrine on the second peak, with a light on */K.part(G,G=>{const X=x0+54,Y=-40;for(let k=0;k<2;k++){K.rect(G,X-1,Y+k*3+1,4,2,'#3c2450');K.rect(G,X-2-k,Y+k*3,6+2*k,1,'#5a2c50');}K.put(G,X,Y+5,'#ffd870');K.put(G,X+1,Y-1,'#5a2c50');},{ol:null});
  const b=K.bake(G);b.k=Y.k;return F.S0=b;},
 /* the sun: a pale core, a warm ring, a dithered halo */
 sun(){const F=FXS.B_whale;if(F.SU)return F.SU;const G=K.grid(44,44,22,22);K.part(G,G=>K.disc(G,0,0,19,(i,j)=>{const d=Math.hypot(i+.5,j+.5);return d<6.6?'#fff8e0':d<8.4?'#ffe8a8':d<10.4?'#ffc878':d<13?(i+j)%2===0?'#ffc070':null:(i%2===0&&j%2===0)?'#f8a878':null;}),{ol:null});return F.SU=K.bake(G);},
 /* ---- a cloud layer: a seamless strip of heaped puffs over a solid base, lit from the left, with creases where one sits in front of another ---- */
 strip(kind,per,n,r0,r1,seed,deep=16,rag=0){const F=FXS.B_whale;F.ST=F.ST||{};if(F.ST[kind])return F.ST[kind];const R=CL[kind],base=Math.ceil(r1*1.9)+2,h=base+deep,G=K.grid(per,h,0,0),pid=new Int16Array(per*h).fill(-1),P=[];
  /* a big puff, a ring of smaller ones over its top, lumps between the heaps, so the bank never repeats a shape */
  for(let k=0;k<n;k++){const r=r0+hs(k,seed+1)*(r1-r0),x=(k+.5)*per/n+(hs(k,seed)-.5)*per/n*.5,y=base-r*.45+(hs(k,seed+2)-.5)*3;P.push({x,y,r});
   const m=4+FL(hs(k,seed+3)*3);for(let q=0;q<m;q++){const an=-2.9+q*(2.65/(m-1))+(hs(k*7+q,seed+4)-.5)*.35,rr=r*(.3+hs(k*7+q,seed+5)*.25),dd=r*(.72+hs(k*7+q,seed+6)*.18);P.push({x:x+Math.cos(an)*dd,y:y+Math.sin(an)*dd,r:rr});}
   for(let q=0;q<per/n;q+=5){const rl=1.8+hs(k*31+q,seed+8)*2.6;P.push({x:k*per/n+q,y:base-rl*.2,r:rl});}
   const xb=x+per/n*.5,rb=r0*(.5+hs(k,seed+7)*.4);P.push({x:xb,y:base-rb*.3,r:rb});P.push({x:xb+rb*.8,y:base-rb*.1,r:rb*.7});}
  P.sort((a,b)=>b.r-a.r);
  K.part(G,G=>{P.forEach((p,q)=>{for(let i=FL(p.x-p.r-1);i<=p.x+p.r+1;i++)for(let j=FL(p.y-p.r);j<=p.y+p.r;j++){if(j<0||j>=h)continue;const ii=((i%per)+per)%per,dx=i+.5-p.x,dy=j+.5-p.y,d=Math.hypot(dx,dy);if(d>p.r)continue;
    const u=dx/p.r,v=dy/p.r,idx=j*per+ii,edge=d>p.r-1.2&&dy>-p.r*.25&&pid[idx]>=0;K.put(G,ii,j,R[edge?1:j>base+1?2:v<-.45&&u<.35?4:v<.2?3:2]);pid[idx]=q;}});
   for(let i=0;i<per;i++)for(let j=FL(base);j<h;j++){const idx=j*per+i;if(pid[idx]<0){K.put(G,i,j,R[2]);pid[idx]=999;}if(j>base+5&&(j>base+8||(i+j)%2===0))K.put(G,i,j,R[1]);}
   if(rag)for(let i=0;i<per;i++){const e=h-2-FL(rag*(.5+.3*Math.sin(i*Math.PI*2*5/per+seed)+.2*Math.sin(i*Math.PI*2*13/per))),z=h-e;for(let j=e-3;j<h;j++)if(j>=e||(i+j)%2===0)G.c[(j+G.oy)*G.w+i+G.ox]=0;} /* a ragged, dithered foot, so a bank thins out into the air */
   for(let i=0;i<per;i++)for(let j=0;j<h;j++)if(pid[j*per+i]>=0){K.put(G,i,j,R[R.length-1]);break;}},{ol:null});
  const b=K.bake(G);b.per=per;b.base=base;return F.ST[kind]=b;},
 /* the aurora of the song: curtains with a bright hem and rays that thin out upwards; four sway frames, three densities to fade in */
 aur(f,dn,g){const F=FXS.B_whale,Y=F.lay(g),k=f+':'+dn+':'+Y.k;F.AU=F.AU||new Map();return K.memo(F.AU,k,()=>{const cw=Math.ceil(g.W/Y.Q)+2*Y.PD,G=K.grid(cw,48,0,0);
  K.part(G,G=>{for(const[ph,y0,hh]of[[0,30,20],[2.4,42,16]])for(let i=0;i<cw;i++){const nv=Math.sin(i*.04+ph)+.45,tp=cl(nv*2.2,0,1),hem=y0+RN(4*Math.sin(i*.06+ph+f*Math.PI/2*.5)+2*Math.sin(i*.17-ph+f*Math.PI/2)),ray=tp*hh*(.55+.45*Math.sin(i*.55+ph*3+f*1.57)*Math.sin(i*.21+ph));if(nv<=0)continue;
    for(let j=0;j<ray;j++){const t=j/ray,y=hem-j;if(y<0)break;const on=(t<.12?1:1-t*1.15)*(.35+.65*tp);if(K.by(i,y)>on*(dn+1)/3)continue;K.put(G,i,y,t<.12?C.tg[3]:t<.45?C.tg[2]:t<.75?C.tg[1]:'#5a4aa0');}}},{ol:null});
  return K.bake(G);},14);},
 puff(z){const F=FXS.B_whale;F.PF=F.PF||[];if(F.PF[z])return F.PF[z];const G=K.grid(14,14,7,7),r=[1.4,2.3,3.2][z];K.part(G,G=>{K.disc(G,0,0,r,(i,j,u,v)=>v<0?'#ffffff':'#d0dcf0');if(z>1)K.disc(G,-2.4,1,1.8,(i,j,u,v)=>v<0?'#ffffff':'#d0dcf0');},{ol:'#6a78a4'});return F.PF[z]=K.bake(G);},
 /* the mountain your jar stands on: a cliff down both sides, snow on its ledges, a peak either side of the rim, a flag pole on the left, a cairn on the right */
 crag(g){const F=FXS.B_whale,Y=F.lay(g);if(F.CG&&F.CG.k===Y.k)return F.CG;const Q=Y.Q,hw=Math.ceil((g.R-g.L)/2/Q),wd=hw+Y.PD+6,G=K.grid(wd*2,Y.DN+30,wd,30);
  /* the drop: the air below gets darker and bluer in dithered bands, and the rock the jar stands on juts out into it on both sides, wider lower down */
  K.part(G,G=>{for(let i=-wd;i<wd;i++)for(let j=2;j<Y.DN;j++){const v=j/Y.DN*(AIR.length-1),k=FL(v);K.put(G,i,j,AIR[Math.min(AIR.length-1,k+(v-k>.7&&(i+j)%2===0?1:0))]);}},{ol:null});
  for(const sd of[-1,1])K.part(G,G=>{for(let j=-8;j<Y.DN;j++){const st=17,jo=Math.max(j,20)+(sd>0?8:0),row=FL(jo/st),jj=jo-row*st,w=5+hs(row,sd+4)*4+j*.035+jj*.22-(jj<1?1:0)+(hs(j>>1,sd)-.5)*1.4;for(let q=-1;q<w;q++){const x=sd>0?hw+q:-hw-1-q,e=w-q;
    let v=.5-j*.0016+(sd<0?.1:-.06)+(e<1.6?(sd<0?.2:-.12):0)-(jj>st-3?.18:0)+(hs((q+jj*.5)>>2,row*3+sd)<.3?-.13:0);const sn=j>20&&jj<2+hs(q>>1,row)*1.6-(q<1?1:0);K.put(G,x,j,sn?(jj<1?'#f4e4ec':j>Y.DN*.6?'#a898c4':'#c8b4d4'):K.shade(RK,v,x,j,.35));}
   }},{ol:'#1c1630'});
  /* small pines on the ledges, bent by the wind */for(const[sd,row,h]of[[-1,2,9],[1,1,8],[1,4,10],[-1,4,8]]){const y=row*17-(sd>0?8:0);if(y>Y.DN-6||y<12)continue;const x=sd*(hw+5+FL(y*.035));K.part(G,G=>{K.rect(G,x,y-3,1,4,C.wd[1]);for(let l=0;l<3;l++)for(let k=0;k<4;k++)for(let i=-k*(.5+l*.2);i<=k*(.5+l*.2);i++)K.put(G,RN(x+i),y-h+l*2+k,k===0?'#e8f0f0':i<0?C.mo[3]:C.mo[1]);},{ol:'#141028'});}
  const pk=(x,h,w,sd)=>K.part(G,G=>{for(let i=-w;i<=w;i++){const q=Math.abs(i)/w,top=RN(-h*(1-Math.pow(q,1.25))+(hs(i>>1,x)-.5)*1.6);for(let j=top;j<=0;j++){const rd=i+RN(2*Math.sin(j*.5)),sn=j<top+3+hs(i,3)*3&&q<.8;K.put(G,x+i,j,sn?(rd<0?'#fff4ec':'#d0b8d4'):K.shade(RK,(rd<0?.74:.4)-q*.12+(hs(i>>1,j>>1)<.2?.12:0),i,j,.4));}}},{ol:'#1c1630'});
  pk(-hw-15,20,13,-1);pk(hw+17,22,14,1);pk(-hw-2,11,10,-1);pk(hw+3,12,10,1);
  /* the pole */K.part(G,G=>{K.rect(G,-hw+2,-32,1,30,(i,j)=>j===0?'#f0d8a0':C.wd[2]);},{ol:'#1c1630'});
  /* the cairn: five flat stones */for(const[x,y,rx]of[[0,-7,4],[-.6,-9.6,3.2],[.5,-12,2.7],[0,-14.2,2],[.3,-16,1.3]])K.part(G,G=>K.ell(G,hw-1+x,y,rx,1.4,(i,j,u,v)=>K.shade(C.rk,.8-v*.3-u*.25,i,j,.2)),{ol:'#1c1630'});
  const b=K.bake(G);b.k=Y.k;b.hw=hw;return F.CG=b;},
 /* the flag on the pole: three frames of flutter, always toward the right (the wind that carries the clouds) */
 flag(f){const F=FXS.B_whale;F.FG=F.FG||[];if(F.FG[f])return F.FG[f];const G=K.grid(20,12,2,4),w=[[0,0,1,1,0,-1,-1,0,1],[0,1,1,0,-1,-1,0,1,1],[0,1,0,-1,-1,0,1,1,0]][f];K.part(G,G=>{w.forEach((d,i)=>{const h=i<6?4:i<8?3:2;for(let j=0;j<h;j++)K.put(G,1+i,d+j+(i>5?1:0)*(j?0:0),d>0?(j<1?'#f08070':'#d84a58'):d<0?'#a02c48':'#c03a50');});K.put(G,3,w[2]+1,'#ffe0a0');K.put(G,4,w[3]+1,'#ffe0a0');K.put(G,3,w[2]+2,'#ffe0a0');},{ol:'#1c1630'});return F.FG[f]=K.bake(G);},
 say(s,w,c,sz,lf,force){if(!force&&s.say>0)return;s.say=(lf||1.6);s.tx=[{s:w,t:0,c,sz,lf:lf||1.6}];},
 bits(s,x,y,k,cols,sp,gv,up=30,lf=.8){for(let i=0;i<k;i++){const a=Math.random()*6.3,v=30+Math.random()*sp;s.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-up,t:0,c:cols[FL(Math.random()*cols.length)],g:gv,sp:Math.random()<.3?2:1,lf:lf*(.7+Math.random()*.6)});}},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l||{},F=FXS.B_whale,Y=F.lay(g),Q=Y.Q,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age;
  if(!s.tx||a<=dt*1.01){Object.assign(s,{tx:[],pt:[],rg:[],P:[],blink:3,sp:-1,spT:6,spA:null,say:0,cr:0,cu:null,ring:0,rt:0,i0:0,i1:0,h2:0,d0:0,d0b:0,d1:0,dgo:[],airOn:0,sgOn:0,fgo:0,bh:null,mo:null});s.bd=[];for(let k=0;k<5;k++)s.bd.push({x:Math.random(),y:40+Math.random()*20,v:2+Math.random()*2,ph:Math.random()*6});}
  /* where it is: it rises out of the cloud, then swims on from the middle of its first pass (cycle time 5.8), a quarter faster in phase 2 */
  if(!dead){if(a>4.4)s.cu=((s.cu==null?5.8:s.cu)+dt*(p2?1.25:1))%LP;s.P=a<=4.4?[{k:'side',X:WXO,Y:BY-3+(a<2.2?RN(62*(1-sm(a/2.2))**1.6):0),F:1}]:swim(s.cu);}
  if(a>.35&&a<2&&Math.random()<dt*30)s.pt.push({x:Y.x0+(-40+Math.random()*90)*Q,y:Y.rim-14*Q,vx:(Math.random()-.5)*50,vy:-60-Math.random()*80,t:0,c:C.cl[3+FL(Math.random()*3)],g:160,sp:Math.random()<.4?2:1,lf:1});
  if(a>2.3&&!s.i0){s.i0=1;s.sp=0;snd('whblow');if(!RMO)A.shakeJar(2,.18);}
  if(a>2.8&&!s.i1){s.i1=1;F.say(s,SAY.intro,'#fff0e0',22,2,1);s.ring=1.2;snd('whsong');}
  /* idle life: it blinks, blows now and then, birds go past */
  s.blink-=dt;if(s.blink<-.18)s.blink=3+Math.random()*3;
  if(s.sp>=0){s.sp+=dt*9;if(s.sp>=8)s.sp=-1;}
  if(a>4.4&&!dead){s.spT-=dt;if(s.spT<=0){s.spT=7+Math.random()*5;if(s.sp<0&&s.bh)s.sp=0;}}
  for(const b of s.bd){b.x-=b.v*dt/140;if(b.x<-.2){b.x=1.2;b.y=38+Math.random()*24;}b.ph+=dt*8;}
  if(l.air&&!s.airOn){s.airOn=1;s.sp=0;}if(!l.air)s.airOn=0;
  const song=l.song!=null&&!dead;if(song){if(!s.sgOn){s.sgOn=1;s.ring=SONG_T-.3;}}else s.sgOn=0;s.sng=song||s.ring>0&&!dead;
  if(s.ring>0){s.ring-=dt;s.rt-=dt;if(s.rt<=0&&s.mo){s.rt=.38;s.rg.push({t:0,x:s.mo[0],y:s.mo[1],b:p2?1:0});}}
  for(const r of s.rg)r.t+=dt;s.rg=s.rg.filter(r=>r.t<1.5);
  if(p2&&!s.h2&&!dead){s.h2=1;F.say(s,SAY.p2,'#a8fff0',26,2.4,1);s.ring=2;if(!RMO)A.shakeJar(4,.35);}
  /* beaten: one low song, its eye closes, it sinks; the island breaks up and falls into the cloud. It dies where it swims if you can see it, else it surfaces in the middle first */
  if(dead){const d=s.dnt;if(!s.d0){s.d0=1;const sd=s.P.find(q=>q.k==='side'&&Math.abs(q.X)<58&&q.Y<BY+20);s.dp=sd?{X:sd.X,Y:sd.Y,F:sd.F,rise:0,TX:WXO*sd.F}:{X:WXO,Y:BY,F:1,rise:.5,TX:WXO};s.dgo=s.P.filter(q=>q.k!=='side').map(q=>Object.assign({},q));}
   const D=s.dp,d2=d-D.rise,sk=d2<0?RN(62*(1-sm(d/D.rise))):d2<.9?0:RN(70*Math.pow(sm((d2-.9)/2.8),1.3));
   if(d>.12&&!s.d0b){s.d0b=1;F.say(s,SAY.dead,'#f0e8ff',24,2.8,1);s.ring=1.6;snd('whend');}
   for(const q of s.dgo)q.Y=Math.min(64,q.Y+dt*60);s.dgo=s.dgo.filter(q=>q.Y<64);s.cr=d2<1.3?0:d2<1.9?1:d2<2.5?2:3;
   s.P=[{k:'side',X:RN(D.X+(D.TX-D.X)*sm(d/1.4)),Y:D.Y+sk,F:D.F}].concat(s.dgo);
   if(d2>1.2&&d2<3.2&&Math.random()<dt*14)s.pt.push({x:Y.x0+(D.TX+D.F*4-14+Math.random()*28)*Q,y:Y.rim+(D.Y-15+sk)*Q,vx:(Math.random()-.5)*50,vy:-20-Math.random()*40,t:0,c:Math.random()<.5?C.rk[1+FL(Math.random()*3)]:C.mo[1+FL(Math.random()*3)],g:280,sp:1+FL(Math.random()*2.6),lf:1.4,cut:1});
   if(d2>3.6&&!s.d1){s.d1=1;s.sp=0;s.spA=[Y.x0+(D.TX+D.F*28)*Q,Y.rim-11*Q];snd('whblow');}
   if(d2>3.5&&d2<4.5&&(s.fgo-=dt)<=0){/* its last breath, going up past the Jar cleared box */s.fgo=.06;s.pt.push({x:Y.x0+(D.TX+D.F*28+Math.sin(d2*9)*3)*Q,y:Y.rim-(16+Math.random()*10)*Q,vx:Math.sin(d2*5)*14,vy:-150-Math.random()*60,t:0,c:C.cl[4+FL(Math.random()*2)],g:20,pf:1+FL(Math.random()*2),lf:2.4});}
   if(d2>2&&d2<4)for(const b of s.bd)b.v=9;}
  /* the blowhole and the mouth of whichever pose is up; none if it is all under the cloud or out of the picture */
  s.bh=s.mo=null;const lim=(Y.CW=g.W/2/Q+8);for(const q of s.P){const X=Y.x0+q.X*Q;if(q.k==='side'){q.bob=dead?0:RN(Math.sin(a*.7)*1.5);const y=q.Y+q.bob;if(y>8)continue;if(Math.abs(q.X+q.F*BH[0])<lim)s.bh=[X+q.F*BH[0]*Q,Y.rim+(y+BH[1])*Q];if(Math.abs(q.X+q.F*MOUTH[0])<lim+8)s.mo=[X+q.F*MOUTH[0]*Q,Y.rim+(y+MOUTH[1])*Q];}
   else if(q.k==='spy'&&q.Y<30){s.bh=[X+12*Q,Y.rim+(CLY+q.Y-22)*Q];s.mo=[X-2*Q,Y.rim+(CLY+q.Y-46)*Q];}
   else if(q.k==='fluke'&&!dead&&q.f===2&&(s.fgo-=dt)<=0){/* cloud streams off the flukes' back edge while they are up */s.fgo=.05;s.pt.push({x:X+(Math.random()-.5)*52*Q,y:Y.rim-34*Q,vx:0,vy:10,t:0,c:C.cl[4+FL(Math.random()*2)],g:90,lf:.9,cut:1});}}
  if(!s.bh||!s.mo){const u=s.P[0]?cl(s.P[0].X,-46,46):s.cu>LP-3?-26:46,p=[Y.x0+u*Q,Y.rim+(CLY-3)*Q];s.bh=s.bh||p;s.mo=s.mo||p;s.hid=1;}else s.hid=0;
  if(l.air){const u0=cl(l.air.t/AIR_T,0,1);if(!s.a0||l.air.t<s.a0.t)s.a0={x:s.bh[0],y:s.bh[1]-4*Q,t:0};s.a0.t=l.air.t;if(Math.random()<dt*18){const[x,y]=F.arc(s.a0,l.air,u0,Q);s.pt.push({x,y,vx:(Math.random()-.5)*30,vy:(Math.random()-.5)*30,t:0,c:'#ffffff',g:0,lf:.4});}}else s.a0=null;
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<q.lf);if(s.say>0)s.say-=dt;
  for(const p of s.pt){p.t+=dt;if(p.t<0)continue;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}s.pt=s.pt.filter(p=>p.t<p.lf&&!(p.cut&&p.y>Y.rim-10*Q));if(s.pt.length>260)s.pt.splice(0,s.pt.length-260);},
 arc(o,to,u,Q){const cx=(o.x+to.x)/2,cy=Math.min(o.y,to.y)-26*Q;return[(1-u)*(1-u)*o.x+2*(1-u)*u*cx+u*u*to.x,(1-u)*(1-u)*o.y+2*(1-u)*u*cy+u*u*to.y];},
 ev(s,n,o,A,g){const F=FXS.B_whale;if(!s.tx)return;
  if(n==='whrain'){for(const[x,y,r]of o.p)for(let k=0;k<RN(r/2);k++)s.pt.push({x:x+(Math.random()-.5)*r*1.6,y:y+(Math.random()-.5)*r,vx:0,vy:60+Math.random()*60,t:-Math.random()*.6,c:Math.random()<.5?'#8ac0f0':'#c8e4ff',g:500,sp:1,lf:1.4});return;}
  if(s.dnt!=null)return;
  if(n==='whcl')F.bits(s,o.x,o.y,14,['#ffffff','#d0dcf0','#a09cc0'],80,-40);
  else if(n==='whgr')F.bits(s,o.x,o.y-o.r,3,['#ffffff','#d0dcf0'],30,-30);
  else if(n==='whpop'){F.bits(s,o.x,o.y,20,['#ffffff','#ccc6dc','#a09cc0','#c8e4ff'],150,240);for(let k=0;k<14;k++)s.pt.push({x:o.x+(Math.random()-.5)*o.r*1.7,y:o.y+(Math.random()-.3)*o.r*.6,vx:0,vy:60+Math.random()*90,t:-Math.random()*.15,c:k%3?'#6ab0e8':'#e8f8ff',g:600,sp:1,lf:.9});F.say(s,SAY.pop[FL(Math.random()*3)],'#c8e4ff',20,1.2);}
  else if(n==='whsong')F.say(s,SAY.song[FL(Math.random()*3)],'#a8fff0',22,1.8,1);},
 /* ---- behind the jar ---- */
 bg(c,g,s,t){const F=FXS.B_whale,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;const dead=s.dnt!=null,d=s.dnt||0,p2=s.p2t!=null;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  const X0=-Y.PD*Q,qn=!!(s.l&&s.l.q);if(!qn)K.draw(c,F.sky(g),X0,Y.rim,Q); /* on The Orchard Queen's jar her orchard stays: only the whale and one bank of cloud are drawn */
  /* the aurora comes up over a second of phase 2, and goes when it is beaten */
  if(s.h2&&!qn&&(!dead||d<1)){const u=dead?1-d:Math.min(1,s.p2t/1.2),dn=Math.min(2,FL(u*3));if(u>.05)K.draw(c,F.aur(RMO?0:FL(t*2.5)%4,dn,g),X0,Y.rim-108*Q,Q);}
  /* a few big stars that come and go */
  if(!qn)for(let k=0;k<9;k++){if(Math.sin(t*(1.3+k*.37)+k*2.1)>.6)continue;const x=fq(Y.x0+(hs(k,1)-.5)*g.W*1.15,Q),y=Y.rim-RN(66+hs(k,2)*34)*Q;c.fillStyle='#8a80c8';c.fillRect(x-Q,y,3*Q,Q);c.fillRect(x,y-Q,Q,3*Q);c.fillStyle='#ffffff';c.fillRect(x,y,Q,Q);}
  /* the sun comes up a cell every five seconds, out of the far cloud */if(!qn)K.draw(c,F.sun(),Y.x0-36*Q,Y.rim-Math.min(34,22+FL(t/5))*Q,Q);
  c.fillStyle='#3a2448';for(const b of s.bd){const x=fq(Y.x0+(b.x-.5)*g.W*1.3,Q),y=Y.rim-RN(b.y+Math.sin(b.ph*.3))*Q,up=FL(b.ph)%2?Q:0;c.fillRect(x,y,Q,Q);c.fillRect(x-Q,y-up,Q,Q);c.fillRect(x+Q,y-up,Q,Q);c.fillRect(x-2*Q,y-(up?2*Q:-Q),Q,Q);c.fillRect(x+2*Q,y-(up?2*Q:-Q),Q,Q);}
  /* the cloud layers drift left, a whole cell at a time */
  const x1=g.W+Y.PD*Q,lay=(st,sp,by)=>{const w=st.per*Q,y=by-st.base*Q;for(let x=X0-(FL((RMO?0:t)*sp)%st.per)*Q;x<x1;x+=w)K.draw(c,st,x,y,Q);};
  const G=F.crag(g);if(!qn){lay(F.strip('far',150,7,4,8,11),.5,Y.rim-20*Q);lay(F.strip('mid',190,6,5,10,23),.9,Y.rim-13*Q);
  K.draw(c,G,Y.x0,Y.rim,Q);K.draw(c,F.flag(RMO?0:FL(t*6)%3),Y.x0+(-G.hw+2)*Q,Y.rim-31*Q,Q);}
  /* the whale, cut off at the cloud line, so it rises out of the cloud and sinks into it; the near cloud hides the cut */
  c.save();c.beginPath();c.rect(X0,-3*g.H,x1-X0,Y.rim+3*g.H+(CLY+1)*Q);c.clip();
  for(const q of s.P)F.whale(c,g,s,t,q,Y,Q,dead,d,p2&&!dead);
  if(s.sp>=0){const f=Math.min(7,FL(s.sp)),b=s.spA||s.bh;if(b)K.draw(c,SWH.spout(f),fq(b[0],Q),fq(b[1],Q),Q);}
  c.restore();
  /* the near cloud, and three more banks that roll round the mountain below it */
  lay(F.strip('near',230,8,5,9,37,24,12),1.4,Y.rim+CLY*Q);if(qn){c.restore();return;}const lo=F.strip('low',170,5,4,8,53,12,8);for(const[y,v]of[[46,1.1],[82,1.7],[Y.DN-9,2.3]])lay(lo,v,Y.rim+y*Q);
  c.restore();},
 whale(c,g,s,t,q,Y,Q,dead,d,p2){const sing=s.sng||dead&&s.ring>0,bl=s.blink<0;
  if(q.k==='side'){const Fc=q.F,wx=Y.x0+q.X*Q,wy=Y.rim+(q.Y+(q.bob||0))*Q;if(Math.abs(q.X)>150)return;const dd=dead?d-s.dp.rise:0,cy=FL((RMO?0:t)/(dead?1.2:.7))%4;
   const eye=dead?(d<.55?'sad':'closed'):bl?'closed':p2||sing?'glow':'open',jaw=sing?(dead?1:2):0;
   K.draw(c,SWH.tail(dead&&dd>1?2:cy,Fc),wx-Fc*28*Q,wy+Q,Q);K.draw(c,SWH.body({eye,jaw,p2,f:Fc}),wx,wy,Q);
   K.draw(c,SWH.isle({crumb:dead?s.cr:0,lf:FL(t*1.6)%2,wf:FL(t*7)%3,f:Fc}),wx+Fc*3*Q,wy-13*Q,Q);K.draw(c,SWH.fin(dead&&dd>1?3:[0,1,2,1][cy],Fc),wx+Fc*13*Q,wy+7*Q,Q);}
  else if(q.k==='spy')K.draw(c,SWH.spy({eye:dead?'sad':bl?'closed':p2||sing?'glow':q.eye,lean:q.lean||0,jaw:sing?1:0,p2,fa:q.fa||0}),Y.x0+q.X*Q,Y.rim+(CLY+q.Y)*Q,Q);
  else K.draw(c,SWH.fluke(q.f),Y.x0+q.X*Q,Y.rim+(CLY+q.Y)*Q,Q);},
 /* a Cloud in your jar, drawn by the engine in place of the fruit. f: x, y, r, l its size, id, gt seconds since it swelled */
 cloudF(c,f,t,Q){const w=f.gt<.25?1:0,b=(t*.9+f.id*.37)%3.1<.16?1:0;K.draw(c,SWH.nimb({r:RN((f.r/Q+w*.5)*2)/2,m:f.l<4?0:f.l<6?1:2,b,w,d:RMO?0:FL(t*5+f.id)%3}),f.x,f.y,Q);},
 /* ---- over the fruit: the breath, the song's rings, the bits ---- */
 front(c,g,s,t){const F=FXS.B_whale,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;const l=s.l||{};c.save();c.globalAlpha=s.p;
  if(l.air&&s.dnt==null&&s.a0){const u0=cl(l.air.t/AIR_T,0,1);for(let k=3;k>=0;k--){const u=u0-k*.09;if(u<0)continue;const[x,y]=F.arc(s.a0,l.air,u,Q);K.draw(c,F.puff(k===0?2:k===1?1:0),fq(x,Q),fq(y,Q),Q);}}
  /* the rings of the song: whole-cell rings out of its mouth, in the sky only (never over your fruit), thinning out as they grow */
  for(const r of s.rg){const R=4+r.t*30,X=RN(r.x/Q),YY=RN(r.y/Q),fd=cl((r.t-.6)/.9,0,1),top=RN(Y.rim/Q)-1;for(let j=-Math.ceil(R*.72);j<=R*.72;j++){if(YY+j>top)break;const v=j/(R*.72),v2=j/((R-1.7)*.72),xo=RN(R*Math.sqrt(Math.max(0,1-v*v))),xi=Math.abs(v2)<1?RN((R-1.7)*Math.sqrt(1-v2*v2)):0;
    for(let i=xi;i<=xo;i++)for(const sd of i?[-1,1]:[1]){const ii=X+sd*i;if(fd&&K.by(ii,YY+j)<fd)continue;c.fillStyle=i===xo?C.tg[r.b?3:2]:C.tg[r.b?2:1];c.fillRect(ii*Q,(YY+j)*Q,Q,Q);}}}
  for(const p of s.pt){if(p.t<0)continue;const u=p.t/p.lf;if(u>.7&&K.by(RN(p.x/Q),RN(p.y/Q))<(u-.7)/.3)continue;if(p.pf){K.draw(c,F.puff(u>.55?0:p.pf),fq(p.x,Q),fq(p.y,Q),Q);continue;}const w=(p.sp||1)*Q;c.fillStyle=p.c;c.fillRect(fq(p.x,Q),fq(p.y,Q),w,w);}
  c.restore();},
 top(c,g,s,t){const F=FXS.B_whale,Y=F.lay(g),Q=Y.Q;if(!s.tx)return;
  for(const q of s.tx){const u=q.t,y=Math.max(Y.rim-77*Q-Math.min(8,u*30),g.sw?g.sw(0,90)[1]:-1e9),al=u<q.lf-.4?1:Math.max(0,(q.lf-u)/.4),sz=RN(q.sz*(g.K||1)*(u<.1?.6+u*4:1));c.globalAlpha=s.p*al;for(const[dx,dy]of[[-2,0],[2,0],[0,-2],[0,3],[2,2],[-2,2]])T(c,q.s,Y.x0+dx,y+dy,sz,'#1a1030','center',FD);T(c,q.s,Y.x0,y,sz,q.c,'center',FD);}c.globalAlpha=1;}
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
/* ---------- The Sky Whale's map (from art/maps, 19 Dec 2026): Above the Clouds at Dawn.
 A mountaintop meadow high above a sea of cloud, the sun just coming up out of it on the left, the last stars going out, two far snow peaks
 poking through on the right. The top terrace is the summit: prayer flags on a rope between two poles, a stone cairn, wind-bent pines,
 a kite on a long string. The middle terrace has an old stone windmill turning in the wind and a cluster of fruit balloons tied to posts.
 The floor has a brass telescope on a tripod pointed up at the sky, and a striped hot-air balloon moored to two stakes.
 The whale (skywhale.js parts, all composed and shrunk to half size as one sprite per pose) lies under the cloud sea on the walk:
 all you see is its little island, the moss, the shrine and the tree, sitting on the clouds out on the horizon.
 At the boss stop it surfaces: the island lifts, the clouds part round the whale's back, it blows, and then it idles on a whole 8 s loop
 (tail and fin on a slow stroke, a blow, a blink, a song that sends teal rings out from its mouth and lifts the fruit balloons on their strings). ---------- */
if(typeof MPF!=='undefined')MPF.whale=()=>{const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,terraces,wall,lane,signs,clouds,rock,bush}=MK;
const S=SWH.C,C={
 sky:['#26193e','#33204e','#45285e','#5a3070','#72407e','#8e5088','#ac6490','#c87a96','#e0929a','#f0ac9c','#f8c8a4','#ffdcae'],
 star:['#f0e4ff','#b8a4e0'],sun:['#fffce0','#fff0a0','#ffd870','#f8b058','#e88a48'],
 cl:S.cl,pk:['#f8e4e8','#d8b4c8','#a88aac','#7a6290','#5a4874'],
 g1:['#b4cc7a','#98b868','#7ea258','#668a48','#50723a'],g2:['#a8c870','#8eb460','#769e50','#5e8642','#4a6e36'],g3:['#a0c468','#86b058','#6e9a4a','#58843e','#446c32'],
 st:['#e4d8d4','#bcb0b4','#958a96','#6e6474','#4c4454'],wd:['#d4a070','#ac7a4c','#845a36','#5e3e24','#3e2616'],
 path:['#ead4b4','#d4b898','#b89a80','#9a7e6a','#7a6252'],
 fl:{b:['#4a7ae0','#2e56b0'],w:['#f4f0f0','#c8c4cc'],r:['#e84848','#b02c34'],g:['#48b060','#2e8444'],y:['#f8d040','#c8a028']},
 brass:['#fff0a0','#f0c850','#c89430','#966a20','#644414'],
 env:['#f05a5a','#c83a48','#8e2638'],cream:['#fff4dc','#f0d8b0','#c8a882'],
 bal:[['#ff8a8a','#e85060','#b02c44'],['#ffbe78','#f89238','#c06420'],['#c8a0f0','#9a68d0','#6a3ea0'],['#fff090','#f0d040','#b8962a'],['#b8f088','#78c850','#4a8e34']],
 leaf:['#c8f08a','#8ad46a','#4aaa4a','#2a7a3a','#1a4a2a'],k:'#1a1428'};
const sp=sprs(),R=.5,WX=31,WY=22,MOUTH=[50,4],BH=[30,Math.round(SWH.TOPY(30))];
/* the top of the near cloud bank: the whale is cut away under it, so it rises out of the clouds */
const PUF=[];for(let x=-4,i=0;x<W+6;i++){const r=3+hs(i,41)*3.2;PUF.push([x+r*.7,r]);x+=Math.round(r*1.15+1);}
const CL=x=>{let t=99;for(const[cx,r]of PUF){const d=x+.5-cx;if(Math.abs(d)<r){const y=mT(x)-3.2-Math.sqrt(r*r-d*d)*.55;if(y<t)t=y;}}return Math.round(Math.min(t,mT(x)-2));};
/* -------- still world -------- */
/* a band of cloud: puffs along a crest, lit peach on top, violet underneath */
function band(G,top,y1,L,sd){for(let x=0;x<W;x++){const t=top(x);for(let y=t;y<=y1(x);y++){const j=y-t,f=hs(x>>1,y+sd);px(G,x,y,j===0?L[0]:j===1?(f>.4?L[0]:L[1]):j<4?(f>.7?L[1]:L[2]):f>.8?L[2]:L[3]);}}}
function sea(G){/* far bank, mid bank, then the near bank down to the meadow's edge */
 const ftop=x=>Math.round(19-Math.sin(x/7+1)*1.2-Math.sin(x/3.1)*.8-(x>78?2:0)),mtop=x=>Math.round(22.5-Math.sin(x/5+2)*1.4-Math.sin(x/2.3+1)*.6);
 band(G,ftop,x=>mT(x)+1,[C.cl[3],C.cl[2],C.cl[1],C.cl[1]],3);band(G,mtop,x=>mT(x)+1,[C.cl[4],C.cl[3],C.cl[2],C.cl[1]],5);
 band(G,CL,x=>mT(x)+1,[C.cl[5],C.cl[4],C.cl[3],C.cl[2]],7);
 /* the shadow under each near puff on the left side away from the sun is not needed; the light comes low from the left, so the near crests are white */}
function peaks(G){/* two far summits on the right, snow on top, violet in shadow on the left faces */
 for(const[cx,top,w]of[[86,8,11],[94,12,8]]){for(let x=cx-w;x<=cx+w;x++){if(x<0||x>=W)continue;const u=Math.abs(x-cx)/w,t=Math.round(top+u*u*0+u*12+(hs(x,7)-.5));for(let y=t;y<24;y++){const sn=y<top+4+hs(x,y)*2,rt=x>cx;px(G,x,y,sn?(rt?C.pk[0]:C.pk[1]):rt?C.pk[2]:y%3===0&&hs(x,y)>.6?C.pk[2]:C.pk[3]);}if(x===cx-w||x===cx+w)continue;}
  for(let x=cx-w;x<=cx+w;x++){if(x<0||x>=W)continue;const u=Math.abs(x-cx)/w,t=Math.round(top+u*12+(hs(x,7)-.5));px(G,x,t-1,C.pk[4]);}}}
function sun(G){/* the sun, half up out of the cloud sea: a disc of rings, its lower half hidden by the banks drawn after it */
 const X=9,Y=20;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const d=Math.hypot(i+.5,j+.5);if(d>6)continue;px(G,X+i,Y+j,d<2.5?C.sun[0]:d<4?C.sun[1]:d<5.2?C.sun[2]:C.sun[3]);}}
/* a wind-bent pine: a trunk leaning left and flat tiers of needles swept to the left */
function pine(G,x,y,h){/* the trunk: two cells wide at the foot, leaning away from the wind, then one cell to the top */
 const lx=j=>Math.round(-j*j/(h*3.4));ob(G);const id=G.n;for(let j=0;j<h;j++){px(G,x+lx(j),y-j,C.wd[3]);if(j<h*.45)px(G,x+lx(j)+1,y-j,C.wd[2]);}px(G,x-1,y,C.wd[3]);px(G,x+2,y,C.wd[3]);ol(G,id);
 /* three flat tiers of needles, all swept to the left, light on top and dark underneath, with the trunk showing between them */
 for(let k=0;k<3;k++){ob(G);const id2=G.n,j=Math.round(h*.42+k*h*.24),cx=x+lx(j),L=Math.round((3-k)*2.2+2),Rr=Math.round((3-k)*.9+1);
  for(let i=-L;i<=Rr;i++){const e=i===-L||i===Rr,yy=y-j+(i<-L+2?1:0);px(G,cx+i,yy,e?C.leaf[2]:C.leaf[1]);px(G,cx+i,yy+1,C.leaf[3]);if(!e&&i>-L+1&&i<Rr)px(G,cx+i,yy-1,i%3===0?C.leaf[0]:C.leaf[1]);}ol(G,id2);}}
/* the cairn: flat stones stacked, smaller to the top */
function cairn(G,x,y){/* rounded flat stones stacked by walkers, smaller to the top, each a little off true */for(const[dx,dy,rx,ry]of[[0,-1,5.2,1.6],[-1,-3.6,4.2,1.5],[1,-6,3.4,1.4],[0,-8.2,2.5,1.2],[0,-10,1.5,1]]){ob(G);ball(G,x+dx,y+dy,rx,ry,[C.st[0],C.st[1],C.st[2],C.st[3]]);ol(G);}}
/* the prayer flags' two poles; the flags themselves flutter in fx */
const FP=[[3,46],[23,44]],FL=k=>{const[a,b]=FP,u=k/9;return[Math.round(a[0]+(b[0]-a[0])*u),Math.round(a[1]-11+(b[1]-a[1])*u+Math.sin(u*Math.PI)*3)];};
function poles(G){for(const[x,y]of FP){ob(G);for(let j=0;j<12;j++)px(G,x,y-j,j===11?C.wd[0]:C.wd[2]);ol(G);}
 /* the rope sagging between them */for(let k=0;k<=20;k++){const u=k/20,x=Math.round(FP[0][0]+(FP[1][0]-FP[0][0])*u),y=Math.round(FP[0][1]-11+(FP[1][1]-FP[0][1])*u+Math.sin(u*Math.PI)*3);px(G,x,y,C.wd[3]);}}
/* the kite's stake and string: the kite itself flies in fx */
const KS=[86,41],KT=[90,13];
function kiteLine(G){ob(G);px(G,KS[0],KS[1],C.wd[3]);px(G,KS[0],KS[1]-1,C.wd[2]);px(G,KS[0],KS[1]-2,C.wd[1]);px(G,KS[0]+1,KS[1]-1,C.cream[1]);ol(G);
 for(let k=0;k<=34;k++){const u=k/34,x=Math.round(KS[0]+(KT[0]-KS[0])*u+Math.sin(u*Math.PI)*2.2),y=Math.round(KS[1]-2+(KT[1]-KS[1]+2)*u);if(y<mT(x)-1&&y>CL(x))continue;px(G,x,y,'#f4ece4');}}
/* the windmill: a stone tower tapering up, a wooden cap, a door and a window; the sails turn in fx */
const MX=81,MY=100;
function windmill(G){ob(G);for(let j=0;j<18;j++){const w=Math.round(5-j*.13);for(let i=-w;i<=w;i++){const x=MX+i,y=MY-j;px(G,x,y,i<=-w+1?C.st[1]:i>=w-1?C.st[3]:(j%3===0&&((i+j)&3)===0)?C.st[3]:C.st[2]);}}
 for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)px(G,MX+i,MY-j,j===2&&i!==0?C.st[3]:C.wd[3]);px(G,MX+2,MY-10,C.wd[4]);px(G,MX+2,MY-11,'#ffd870');ol(G);
 ob(G);for(let j=0;j<5;j++){const w=j<1?2:j<2?4:5;for(let i=-w;i<=w;i++)px(G,MX+i,MY-18-4+j,j===0?C.wd[0]:i<0?C.wd[1]:C.wd[2]);}ol(G);}
/* the balloon posts and the telescope */
const BP=[[6,98],[17,96]];
function posts(G){for(const[x,y]of BP){ob(G);for(let j=0;j<5;j++)px(G,x,y-j,j===4?C.wd[0]:C.wd[2]);px(G,x+1,y-3,C.wd[3]);ol(G);}}
function telescope(G){const X=13,Y=152;ob(G);/* three tripod legs */for(const[dx]of[[-4],[0],[4]])for(let j=0;j<8;j++)px(G,X+Math.round(dx*j/8),Y-8+j,dx===0?C.wd[3]:C.wd[2]);ol(G);
 ob(G);/* the tube, pointing up and to the right at the sky: a stepped barrel, wider at the eyepiece end... no, wider at the far end */
 for(let k=0;k<13;k++){const x=X-5+k,y=Y-9-Math.round(k*.62),r=k<3?0:k<9?1:1;for(let j=-r;j<=r+ (k>9?1:0);j++)px(G,x,y+j,j<0?C.brass[1]:j===0?C.brass[2]:C.brass[3]);if(k===8)for(let j=-1;j<=1;j++)px(G,x,y+j,C.brass[4]);}
 px(G,X-6,Y-8,C.k);px(G,X-6,Y-9,C.brass[3]);ol(G);ob(G);px(G,X+7,Y-17,'#bfe8ff');px(G,X+7,Y-16,'#6ab0e0');px(G,X+8,Y-17,'#6ab0e0');ol(G);}
/* the hot-air balloon's two stakes (the balloon bobs in fx) */
const HB=[80,122],HS=[[67,152],[93,150]];
function stakes(G){for(const[x,y]of HS){ob(G);for(let j=0;j<3;j++)px(G,x,y-j,C.wd[j===2?1:2]);ol(G);}}
const world=function(){const G=cg();sky(G,C.sky,{pw:1.15,lr:22,lx:9,ly:20,la:3});
 /* the last stars, high up and faint */for(const[x,y,k]of[[30,3,0],[44,7,1],[62,2,0],[73,9,1],[55,12,1],[37,14,1],[84,4,0],[20,6,1],[6,3,1]])px(G,x,y,C.star[k]);
 sun(G);peaks(G);sea(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:12,ny:7,tint:(x,y,z,col,v,d)=>{
  /* alpine flowers: blue gentians on the summit and white edelweiss on the floor */
  if(z===1&&hs(x>>1,(y>>1)+9)>.94&&(x<20||x>60))return(x+y)%2?'#4a6ae0':'#7a9af0';
  if(z===3&&hs(x>>1,(y>>1)+23)>.95&&x>30&&x<70)return(x+y)%2?'#f8d040':'#ffffff';
  if(z===5&&hs(x>>1,(y>>1)+50)>.95&&(x<22||x>58))return(x+y)%3?'#ffffff':'#f8e8a0';return null;}});
 wall(G,2,C.st,{st:'stone',moss:[C.g1[2],C.g1[3]]});wall(G,4,C.st,{st:'stone',moss:[C.g2[2],C.g2[3]]});
 lane(G,{p:C.path,f:C.st,st:'cobble'});
 /* the summit */poles(G);cairn(G,75,54);pine(G,89,57,13);pine(G,70,44,10);rock(G,12,56,3,2,C.st);rock(G,60,52,2,1,C.st);kiteLine(G);
 /* the middle terrace */windmill(G);posts(G);rock(G,50,100,3,2,C.st);
 /* the floor */telescope(G);stakes(G);rock(G,6,136,4,3,C.st);rock(G,90,158,3,2,C.st);
 return MK.cv(G);};
const fore=function(){const G=cg();const tuft=(cx,w,h,sd)=>{ob(G);for(let i=-w;i<=w;i++){const x=cx+i,u=Math.abs(i)/(w+1),hh=Math.max(1,Math.round(h*(1-u*u)*(.75+hs(x,sd)*.4)));
   for(let j=0;j<hh;j++)px(G,x,159-j,j>=hh-1?C.g3[0]:j>hh*.55?C.g3[1]:j>hh*.25?C.g3[2]:C.g3[3]);if(hh>3&&hs(x,sd+3)>.55)px(G,x+(i<0?-1:1),160-hh,C.g3[0]);}ol(G,G.n,C.g3[4]);};
 tuft(2,4,7,1);tuft(9,2,4,2);tuft(93,4,6,3);
 /* an edelweiss in the left clump */ob(G);for(let y=149;y<154;y++)px(G,4,y,C.g3[2]);for(const[i,j]of[[0,-1],[-1,0],[1,0],[0,1]])px(G,4+i,147+j,'#ffffff');px(G,4,147,'#f8e080');ol(G,G.n,'#8a8478');
 return MK.cv(G);};
const sign=signs({post:C.wd,board:C.wd,cloth:[C.cl[5],C.cl[4],C.cl[3],C.cl[2]],orn:G=>{px(G,1,1,C.fl.b[0]);px(G,2,1,C.fl.w[0]);px(G,1,2,C.fl.r[0]);px(G,2,2,C.fl.g[0]);},born:G=>{for(let k=0;k<4;k++)px(G,14,3+k,k<3?C.wd[2]:C.fl.y[0]);}});
/* -------- live parts -------- */
/* the whale: tail, body, fin and island composed at the jar's own offsets, then shrunk to half size as one sprite, once per pose */
/* tl: the tail hangs that many cells lower while the whale is still under the clouds, so its flukes stay hidden till it surfaces */
const whale=(cyc,eye,jaw,lf,wf,tl=0)=>NBM.mem('sw|'+cyc+eye+jaw+lf+wf+'|'+tl,()=>{const fp=[0,1,2,1][cyc],tp=[1,2,1,0][cyc];
 return NBM.shrink(NBM.comp([[SWH.tail(tp),-28,1+tl],[SWH.body({eye,jaw}),0,0],[SWH.fin(fp),16,7],[SWH.isle({crumb:0,lf,wf}),4,-13]]),R,{dw:1.2});});
const spout=f=>NBM.mem('ss|'+f,()=>NBM.shrink(NBM.comp([[SWH.spout(f),0,0]]),R,{dw:1.2}));
/* the whale's pose for a moment: idle(q) on a whole 8 s loop at 6 frames a second */
function idle(q){const s=q/6;const sing=s>=3.5&&s<5.5;return{cyc:Math.floor(s)%4,eye:s>=7&&s<7.17?'closed':sing?'glow':'open',jaw:sing?(s<3.67||s>=5.33?1:2):0,lf:Math.floor(s*2)%2,wf:q%3,bob:Math.round(Math.sin(s/8*Math.PI*2)),sp:s<1?Math.floor(q%6):-1,sing:sing?s-3.5:-1};}
/* the walk: only the island shows, the whale lies 9 rows down under the cloud tops; the surfacing at the boss stop takes it up over 2 s */
const DEEP=12;
function wake(ea){const u=Math.max(0,Math.min(1,(ea-.6)/2)),e=1-Math.pow(1-u,2.2);return{cyc:ea<.6?1:Math.floor(ea+1)%4,eye:ea<2?'closed':'open',jaw:0,lf:Math.floor(ea*2)%2,wf:Math.floor(ea*6)%3,dy:Math.round(DEEP*(1-e)),tl:0,sp:ea>=2.6&&ea<3.6?Math.floor((ea-2.6)*6):-1};}
/* a puff of cloud the whale pushes up as it breaks the surface: 5x3, three frames, lit on top */
const PF=[['.aab.','abbcb','.ccc.'],['.ab..','abbc.','.cc..'],['..a..','.bb..','.....']];
const puff=f=>sp('swpf'+f,5,3,G=>grid(PF[f],{a:C.cl[5],b:C.cl[4],c:C.cl[3]},G,0,0));
/* the prayer flags: nine on the rope, five colours in order, two flutter frames each */
const flag=(k,f)=>sp('swfl'+k+f,3,4,G=>{const P=C.fl['bwrgy'[k%5]];ob(G);const rows=f?['aa.','aab','ab.','b..']:['aaa','aab','abb','.b.'];grid(rows,{a:P[0],b:P[1]},G,0,0);ol(G);});
/* the kite: a diamond with a cross spar and a ribbon tail that waves */
const kite=f=>sp('swkt'+f,9,14,G=>{ob(G);grid(['....a....','...aab...','..aaabb..','.aaacbbb.','aaacccbbb','.dddcfff.','..ddcff..','...dcf...','....c....'],{a:'#f05a5a',b:'#c83a48',c:'#5e3e24',d:'#f8d040',f:'#c8a028'},G,0,0);ol(G);
 const T=f?[[4,9],[5,10],[5,11],[4,12],[3,13]]:[[4,9],[3,10],[3,11],[4,12],[5,13]];T.forEach(([x,y],i)=>px(G,x,y,i%2?'#4a7ae0':'#f4f0f0'));});
/* the windmill's sails: four lattice sails drawn at 0, 30 and 60 degrees (a quarter turn repeats), turning a step every 1/3 s */
const SR=10;
const sails=f=>sp('swsl'+f,SR*2+5,SR*2+5,G=>{const c=SR+2,a0=f*Math.PI/6;
 for(let k=0;k<4;k++){const a=a0+k*Math.PI/2,ca=Math.cos(a),sa=Math.sin(a),nx=-sa,ny=ca;ob(G);
  for(let r=2;r<=SR;r++){const x=c+ca*r,y=c+sa*r;px(G,Math.round(x),Math.round(y),C.wd[2]);for(let w=1;w<=3;w++){const X=Math.round(x+nx*w),Y=Math.round(y+ny*w);px(G,X,Y,(r%3===0||w===3)?C.wd[1]:C.cream[r%2?0:1]);}}ol(G);}
 ob(G);px(G,c,c,C.wd[3]);px(G,c+1,c,C.wd[4]);px(G,c,c+1,C.wd[4]);px(G,c+1,c+1,C.wd[3]);ol(G);});
/* a fruit balloon: the fruit's colour washed pale, a shine, a leaf on top, a knot under it */
const fball=k=>sp('swbl'+k,7,9,G=>{const P=C.bal[k];ob(G);ball(G,3,4,3,3.3,[P[0],P[0],P[1],P[2]]);ol(G);px(G,1,2,'#ffffff');px(G,2,1,'#ffffff');
 ob(G);px(G,3,8,P[2]);px(G,2,8,P[2]);px(G,4,8,P[2]);ol(G);ob(G);px(G,4,0,C.leaf[1]);px(G,5,0,C.leaf[2]);ol(G);});
/* where each balloon floats (its post, its height, its sway phase) */
const BL=[[0,0,-12,0],[0,1,-17,.3],[1,2,-14,.6],[1,3,-19,.15],[0,4,-22,.45]];
/* the hot-air balloon: a striped envelope, a skirt, ropes down to a wicker basket */
const hab=()=>sp('swhab',23,30,G=>{const cx=11;ob(G);for(let j=0;j<21;j++){const yy=j-10,w=j<14?Math.sqrt(Math.max(0,1-Math.pow((j-10)/10.5,2)))*11:Math.max(3,11*(1-(j-13)/10)+.5);for(let i=-Math.round(w);i<=Math.round(w);i++){const g=Math.floor((i/(w+.01)+1)*3.5),st=g%2,lit=i<-w*.35?0:i>w*.45?2:1;px(G,cx+i,j+1,st?C.cream[lit]:C.env[lit]);}}ol(G);
 ob(G);for(let i=-3;i<=3;i++){px(G,cx+i,22,C.env[2]);}ol(G);
 for(const i of[-3,3])for(let j=23;j<25;j++)px(G,cx+(i<0?-2:2),j,C.wd[3]);
 ob(G);rect(G,cx-3,25,7,4,(i,j)=>j===0?C.wd[0]:(i+j)%2?C.wd[1]:C.wd[2]);ol(G);});
MAPS.whale={world,fore,sign,
 fx(b,t,P,st){const q6=Math.floor(t*6);
  /* the far clouds drift behind the whale */const n0=b.length;clouds(b,t,[[0,5,.3,20],[2,10,-.25,60],[1,15,.2,5]],[C.cl[5],C.cl[4],C.cl[3],C.cl[2]],sp,'swc');for(let i=n0;i<b.length;i++)b[i].bk=1;
  /* two birds far off over the cloud sea */for(const[ph,y]of[[0,8],[.4,12]]){const u=((t/30+ph)%1),x=Math.round(-4+u*104),up=Math.floor(t*3+ph*7)%2;b.push({k:'swbd'+y,x,y:y+(up?0:1),w:3,h:2,bk:1,cv:sp('swbd'+up,3,2,G=>{if(up){px(G,0,0,'#3a2448');px(G,2,0,'#3a2448');px(G,1,1,'#3a2448');}else{px(G,0,1,'#3a2448');px(G,1,0,'#3a2448');px(G,2,1,'#3a2448');}})});}
  /* the whale */
  const ea=MK.ST.ea,on=ea>=0;let w;
  if(!on){w=wake(0);if(st&&st.cur>=1){const n=MAPS.whale.wn=(MAPS.whale.wn||0)+1;if(n<=48){const I=idle(n-1);whale(I.cyc,I.eye,I.jaw,I.lf,I.wf);if(I.sp>=0)spout(I.sp);}else if(n<=72){const K=wake(.6+(n-49)/12*2);whale(K.cyc,K.eye,K.jaw,K.lf,K.wf,K.dy*2);}}}
  else if(ea<3.6)w=wake(ea);else{const I=idle(Math.floor((ea-3.6)*6)%48);w=Object.assign(I,{dy:I.bob});}
  if(!on)w.wf=q6%3;
  w.tl=Math.max(0,w.dy)*2;const wc=whale(w.cyc,w.eye,w.jaw,w.lf,w.wf,w.tl),ws=NBM.spr('swh',wc,WX,WY+w.dy,{z:1});b.push(NBM.clipS(ws,CL,'swh'));
  /* its blow, straight up from the blowhole */
  if(w.sp>=0){const s=spout(w.sp),o=NBM.spr('sws',s,Math.round(WX+BH[0]*R),Math.round(WY+w.dy+BH[1]*R),{z:1.1});b.push(o);}
  /* the clouds part as it surfaces: puffs thrown up along its back, falling away */
  if(on&&ea>=.6&&ea<3.2){for(let k=0;k<6;k++){const u=(ea-.6-k*.25);if(u<0||u>=.9)continue;const x=WX-18+k*7+Math.round(hs(k,5)*3),f=Math.min(2,Math.floor(u/.3));b.push({k:'swpf'+k,x,y:CL(x+2)-2-Math.round(u*3),w:5,h:3,z:1.2,cv:puff(f)});}}
  /* the song: three teal rings go out from its mouth, each a right-facing arc, dithered thin as it grows */
  if(on&&w.sing>=0){const mx=Math.round(WX+MOUTH[0]*R),my=Math.round(WY+w.dy+MOUTH[1]*R);for(let k=0;k<3;k++){const u=w.sing-k*.5;if(u<0||u>=1.2)continue;const r=2+Math.floor(u*6)*2,ky='swrg'+r;
    b.push({k:'swrg'+k,x:mx,y:my-r,w:r+1,h:r*2+1,z:1.3,cv:sp(ky,r+1,r*2+1,G=>{for(let a=-50;a<=50;a+=4){const A=a*Math.PI/180,x=Math.round(Math.cos(A)*r),y=Math.round(r+Math.sin(A)*r);if(y>=r+3)continue;px(G,x,y,r<8?'#a8fff0':'#3ac8b0');if(r<8)px(G,Math.max(0,x-1),y,'#3ac8b0');}})});}}
  /* the prayer flags flutter, each on its own beat */
  for(let k=1;k<=8;k++){const[x,y]=FL(k),f=(Math.floor(t*4)+k)%3===0?1:0;b.push({k:'swfl'+k,x:x-1,y:y+1,w:3,h:4,z:47,cv:flag(k,f)});}
  /* the kite bobs on the wind */{const f=Math.floor(t*3)%2,dy=Math.round(Math.sin(t*1.3));b.push({k:'swkt',x:KT[0]-4,y:KT[1]-8+dy,w:9,h:14,bk:1,cv:kite(f)});}
  /* the windmill's sails */{const f=Math.floor(t*3)%3,s=sails(f);b.push({k:'swsl',x:MX-SR-2,y:MY-20-SR-2,w:s.width||SR*2+5,h:SR*2+5,z:MY+.5,cv:s});}
  /* the fruit balloons on their strings: each sways on its own 4 s cycle; when the whale sings they pull up two rows */
  const lift=on&&w.sing>=0?(w.sing<.3||w.sing>1.7?1:2):0;
  for(const[pi,k,h,ph]of BL){const[px0,py0]=BP[pi],sw=Math.round(Math.sin((t/4+ph)*Math.PI*2)*1.3),bx=px0+sw+(k%2?2:-2),by0=py0+h-lift;
   b.push({k:'swbl'+k,x:bx-3,y:by0-9,w:7,h:9,z:py0+.2,cv:fball(k)});
   const L=py0-4-by0,kk='swst'+k+'|'+(bx-px0)+'|'+L;b.push({k:'swst'+k,x:Math.min(px0,bx),y:by0,w:Math.abs(bx-px0)+1,h:L+1,z:py0+.1,cv:sp(kk,Math.abs(bx-px0)+1,L+1,G=>{for(let j=0;j<=L;j++){const u=j/L,x=Math.round((bx-Math.min(px0,bx))*(1-u)+(px0-Math.min(px0,bx))*u+Math.sin(u*Math.PI)*(k%2?1:-1)*.6);px(G,Math.max(0,Math.min(Math.abs(bx-px0),x)),j,'#f4ece4');}})});}
  /* the hot-air balloon bobs a row on an 8 s cycle; its two tether ropes go taut down to the stakes */
  {const dy=Math.floor(t/2)%4===1?-1:Math.floor(t/2)%4===3?1:0,hx=HB[0]-11,hy=HB[1]-15+dy;b.push({k:'swhab',x:hx,y:hy,w:23,h:30,z:HB[1]+14,cv:hab()});
   for(const[i,[sx,sy]]of HS.entries()){const ax=hx+11+(i?3:-3),ay=hy+28,kk='swtr'+i+dy;const x0=Math.min(ax,sx),y0=Math.min(ay,sy-2),ww=Math.abs(ax-sx)+1,hh=Math.abs(ay-(sy-2))+1;
    b.push({k:'swtr'+i,x:x0,y:y0,w:ww,h:hh,z:sy+.1,cv:sp(kk,ww,hh,G=>{const n=Math.max(ww,hh);for(let k=0;k<=n;k++){const u=k/n;px(G,Math.round(ax-x0+(sx-ax)*u),Math.round(ay-y0+(sy-2-ay)*u),'#d8c8a8');}})});}}
 }};
};
})();
