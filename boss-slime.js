/* Slime Mould (the Creeping Blob), the first Duet boss: its drawing kit (SMK), its jar scene (FXS.B_slime), its sounds and its map (MPF.slime). Loads after fx.js, mapset.js and rogue-ui.js; fxlab.html loads it after fx.js.
   The rule is the engine's: sbTick, sbPick, sbTop and the merge check in engine.js. BOSS.slime is in rogue.js, its icon in icons.js. How it works and looks: BOSSES.md.

   The drawing kit. Nothing here is a finished frame: the stump, the blobs, the slime threads and the crust on your score bar are stamped into a cell grid on the boss grid as materials and shades (bark, cut wood, eye glow, mould veins, film), outlined,
   then coloured cell by cell and blitted at one pixel a cell. The stump and the blobs only change on a 10 fps clock (12 in phase 2), so their pixels hold still between frames like the other bosses'.
   The mould is real slime mould (Physarum): a bright yellow network of veins, thick at its growing edges, with stalked fruiting bodies once it is well grown. The veins pulse as the slime streams through them. */
(function(root){
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(i,j)=>(BY[(i&3)*4+(j&3)]+.5)/16;
const hs=(a,b)=>{const h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h);};
const cl=(v,a,b)=>v<a?a:v>b?b:v;
/* value noise from a small table (fast enough to run on every cell every frame) */
const NT=new Float32Array(64*64);for(let k=0;k<NT.length;k++)NT[k]=hs(k%64+.37,Math.floor(k/64)+.71);
function vn(x,y){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),
 a=NT[(xi&63)+((yi&63)<<6)],b=NT[((xi+1)&63)+((yi&63)<<6)],c=NT[(xi&63)+(((yi+1)&63)<<6)],d=NT[((xi+1)&63)+(((yi+1)&63)<<6)];
 return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
const fbm=(x,y)=>vn(x,y)*.62+vn(x*2.1+17,y*2.1+5)*.38;
/* materials */
const BARK=1,CUT=2,HOLE=3,EYE=4,PUP=5,VEIN=6,MAT=7,SPS=8,SPH=9,GLOB=10,HOL=11; /* HOL: a gap in the blob's net. The fruit shows through it under a thin wash, and it counts as part of the shape so no outline runs round it */
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],P=a=>a.map(rgb);
/* palettes, dark to light */
const PAL={bark:P(['#1c1008','#3a2412','#5e3c1e','#86582c','#ad7a42']),cut:P(['#4a2a12','#865a2c','#b48244','#d8ac6a','#f0d29a']),
 hole:P(['#0a0503','#2a0c08','#4e1810','#7a2a18']),eye:P(['#3e4c06','#8aa814','#d2ec3a','#fbffc4']),eye2:P(['#4a0c04','#b42a0a','#ff6418','#ffd2a0']),
 eyeD:P(['#2a2a1c','#4a4a34','#6a6a50','#8a8a6c']),
 vein:P(['#5a3e00','#9a7200','#dcac0c','#ffd632','#fff29a']),mat:P(['#2e2a0a','#4a4214','#6a5e1e','#8a7a2a','#a89436']),
 dry:P(['#2e2618','#5a4c34','#867458','#b0a07e','#d6cba8']),sph:P(['#6a2c00','#b45a06','#e8961a','#ffd060','#fff0a8'])};
const OUT=rgb('#120a06'),PUPC=rgb('#0e1206');
function grid(w,h){return{w,h,m:new Uint8Array(w*h),s:new Uint8Array(w*h),p:new Uint8Array(w*h),d:new Float32Array(w*h),e:new Float32Array(w*h),o:new Uint8Array(w*h),bb:[w,h,-1,-1],pb:null};}
const box=G=>{const[x0,y0,x1,y1]=G.bb;return x1<0?null:[Math.max(0,x0-1),Math.max(0,y0-1),Math.min(G.w-1,x1+1),Math.min(G.h-1,y1+1)];};
function clear(G){const b=box(G);G.pb=b;if(b){for(let j=b[1];j<=b[3];j++){const a=j*G.w+b[0],e=j*G.w+b[2]+1;G.m.fill(0,a,e);G.p.fill(0,a,e);G.o.fill(0,a,e);}}G.bb=[G.w,G.h,-1,-1];}
/* d: a surface coordinate the mould and the pulse read (across the bark); e: a second one (down the bark) */
function put(G,i,j,m,s,p,d,e){if(i<0||j<0||i>=G.w||j>=G.h)return;const k=j*G.w+i;G.m[k]=m;G.s[k]=s;G.p[k]=p;G.d[k]=d;G.e[k]=e;const b=G.bb;if(i<b[0])b[0]=i;if(j<b[1])b[1]=j;if(i>b[2])b[2]=i;if(j>b[3])b[3]=j;}
const band=(d,i,j,top)=>{d+=(by(i,j)-.5)*.1;return d<.05?0:d<.34?1:d<.6?2:d<.84?3:top?4:3;};

/* ---- a Catmull-Rom curve through pts, sampled densely: [{x,y,L,s,tx,ty}] ---- */
function samples(pts){const out=[];let len=0;const n=pts.length,Pk=k=>pts[Math.max(0,Math.min(n-1,k))];
 for(let k=0;k<n-1;k++){const p0=Pk(k-1),p1=Pk(k),p2=Pk(k+1),p3=Pk(k+2),sl=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),N=Math.max(2,Math.ceil(sl/.6));
  for(let q=0;q<N;q++){const t=q/N,t2=t*t,t3=t2*t;
   const x=.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3);
   const y=.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3);
   if(out.length){const a=out[out.length-1];len+=Math.hypot(x-a.x,y-a.y);}out.push({x,y,L:len});}}
 const e=pts[n-1],a=out[out.length-1];len+=Math.hypot(e[0]-a.x,e[1]-a.y);out.push({x:e[0],y:e[1],L:len});
 for(let k=0;k<out.length;k++){const a=out[Math.max(0,k-1)],b=out[Math.min(out.length-1,k+1)],tx=b.x-a.x,ty=b.y-a.y,tl=Math.hypot(tx,ty)||1;out[k].tx=tx/tl;out[k].ty=ty/tl;out[k].s=out[k].L/(len||1);}
 out.len=len;return out;}

/* ---- a limb (a root leg, a branch arm, a twig finger): discs along a curve, shaded as a round branch lit from the upper left ----
   pts in grid cells. o: r0 (base girth), r1 (tip), p part, d0 e0 (the mould's surface coordinates at its base), clip (no cells below this row) */
function limb(G,pts,o){const S=samples(pts),r0=o.r0,r1=o.r1;let last=-9;
 for(const q of S){const r=r1+(r0-r1)*Math.pow(1-q.s,.8);if(q.L-last<Math.max(.4,r*.45)&&q!==S[S.length-1])continue;last=q.L;const nx=-q.ty,ny=q.tx;
  for(let j=Math.floor(q.y-r);j<=Math.ceil(q.y+r);j++){if(o.clip!=null&&j>o.clip)continue;for(let i=Math.floor(q.x-r);i<=Math.ceil(q.x+r);i++){
   const dx=i+.5-q.x,dy=j+.5-q.y;if(dx*dx+dy*dy>r*r)continue;
   const v=(dx*nx+dy*ny)/r,nz=Math.sqrt(Math.max(0,1-v*v)),d=.46*nz+.54*((dx*-.6+dy*-.8)/r)+.1;
   let s=band(d,i,j,d>.86&&r>2);if(r<1.3)s=Math.max(1,Math.min(s,3));
   /* bark: a groove running along the branch */
   if(r>1.8&&Math.abs(v-.15)<.16&&hs(Math.round(q.L*.7),o.p)>.3)s=Math.max(0,s-1);
   put(G,i,j,BARK,s,o.p,(o.d0||0)+q.L*.9,(o.e0||0)+q.L*.5);}}}
 return S;}

/* ---- the stump: a walking tree stump, cut flat on top, carved face, root legs, branch arms ----
   ci,cj: the middle of its base on the rim, in grid cells. o (all optional):
   phi turn (0 faces you, + turned toward your right), bob cells up, br breath 0..1, lean, lx ly look -1..1,
   lid 0 open..1 shut, lidB lower lid (a greedy squint), ang brows (+ angry, - worried), mo mouth open 0..1, smile -1..1,
   legs {l:[x,y],r:[x,y]} feet in cells from the base middle, arms {l:[[x,y]..],r:[[x,y]..]} shoulder to hand, fl fr finger spread,
   L mould level (0 none .. 1 covered, more in phase 2), dry (0..1 the mould dries, 1..2 it flakes off), clip (no cells below this row), t time */
const YT=-31,YB=-6,YE=-19.5,YM=-10.2,EU=5.2;
function hwAt(y,br){const u=cl((y-YT)/(YB-YT),0,1);return(10.4+1.4*u+3.4*Math.pow(Math.max(0,(u-.66)/.34),2)+.45*Math.sin(y*.55+1)+.3*Math.sin(y*1.3))*(1+.022*br);}
function stump(G,ci,cj,o){o=Object.assign({phi:0,bob:0,br:0,lean:0,lx:0,ly:0,lid:0,lidB:0,ang:0,mo:0,smile:0,L:.2,clip:null,t:0,fl:.5,fr:.5},o);
 const bob=o.bob,phi=o.phi,clip=o.clip,inC=j=>clip==null||j<=clip;
 const xc=y=>o.lean*(YB-y)*.09; /* the trunk leans from its base */
 /* the right arm and the right root go behind the trunk (part ids lower than the trunk's 10), the left ones in front */
 const legs=o.legs||{l:[-6,0],r:[6,0]};
 for(const sd of[1,-1]){const f=legs[sd<0?'l':'r'],hx=sd*5.4+xc(YB)-Math.sin(phi)*1.2,hy=YB-1.5-bob,fx=f[0],fy=f[1],kx=(hx+fx)/2+sd*1.2,ky=(hy+fy)/2-.4;
  const p=sd<0?14:4,pts=[[ci+hx,cj+hy],[ci+kx,cj+ky],[ci+fx,cj+fy-1.2]];
  limb(G,pts,{r0:3.6,r1:2.7,p,d0:40+sd*20,e0:0,clip});
  /* root toes splaying on the rim */
  for(const[dx,dy,len]of[[-1,.35,2.6],[.15,.6,1.8],[1,.35,2.6]]){const tx=ci+fx+dx*1.6,ty=cj+fy-.9;limb(G,[[tx,ty],[tx+dx*len*.6,ty+dy*len*.6],[tx+dx*len,ty+dy*len]],{r0:1.25,r1:.6,p,d0:48+sd*20+dx*3,e0:2,clip});}}
 const arm=(pts,sd,spread)=>{const p=sd<0?16:6,P2=pts.map(q=>[ci+q[0],cj+q[1]]);const S=limb(G,P2,{r0:2.7,r1:1.5,p,d0:60+sd*30,e0:6,clip}),e=S[S.length-1];
  /* twig fingers fanning round the hand's direction */
  const a0=Math.atan2(e.ty,e.tx);for(let f=-1;f<=1;f++){const a=a0+f*(.38+.5*spread),len=2.6+(f===0?.7:0);
   limb(G,[[e.x,e.y],[e.x+Math.cos(a)*len*.55,e.y+Math.sin(a)*len*.55],[e.x+Math.cos(a+f*.25)*len,e.y+Math.sin(a+f*.25)*len]],{r0:1.05,r1:.55,p,d0:75+sd*30+f*4,e0:9,clip});}};
 const A=o.arms||{l:[[-10,-20],[-15.5,-17],[-17.5,-11]],r:[[10,-20],[15.5,-17],[17.5,-11]]};
 arm(A.r.map(q=>[q[0],q[1]-bob]),1,o.fr);
 /* the trunk and the cut top */
 const yT=YT-bob,yB=YB-bob,rx=hwAt(YT,o.br)*.98,ry=3.5;
 for(let j=Math.floor(cj+yT-ry-1);j<=Math.ceil(cj+yB+1);j++){if(!inC(j))continue;const y=j+.5-cj,yy=y+bob;
  const hw=hwAt(yy,o.br);
  for(let i=Math.floor(ci-hw-4);i<=Math.ceil(ci+hw+4);i++){const x=i+.5-ci-xc(yy);
   /* the cut top: rings round a dark pith, a light bark lip */
   const ex=x/rx,ey=(y-yT)/ry,q=ex*ex+ey*ey;
   if(q<1){const r=Math.sqrt(q);let m=CUT,s;
    if(q>.8){m=BARK;s=ey<0?4:3;}
    else{const ring=Math.floor(r*5.2+vn(ex*3+9,ey*3)*.7);s=r<.16?0:ring%2?2:3;if(ex<-.3&&ey<0&&s>1)s++;if(ex>.4&&ey>.2)s=Math.max(1,s-1);}
    put(G,i,j,m,s,10,Math.atan2(ey,ex)*4,yy-3);continue;}
   if(yy<YT||yy>YB||Math.abs(x)>=hw)continue;
   const nx=x/hw,nz=Math.sqrt(1-nx*nx),th=Math.asin(nx),tb=th-phi,u=tb*11; /* u: across the bark in body cells (it turns with the stump) */
   const d=-.5*nx+.66*nz+.06+(yy>YB-4?-.18*(yy-(YB-4))/4:0);let s=band(d,i,j,false),m=BARK;
   /* bark plates: grooves running down the trunk, following its turn */
   const gv=(u/2.5+vn(u*.6+30,yy*.18)*.9)%1,g2=gv<0?gv+1:gv;if(g2<.2)s=Math.max(0,s-1);else if(g2<.3&&s<3&&nx<.3)s++;
   /* ---- the face ---- */
   for(const sd of[-1,1]){const ue=sd*EU,dx=u-ue,dy=yy-YE,inner=dx*-sd/4.4;
    const brow=YE-3.3+o.ang*inner*1.7-o.ang*.5;
    if(Math.abs(dx)<5.4&&yy<=brow+.2&&yy>=brow-1.7+Math.abs(dx)*.08){m=BARK;s=yy<brow-.9?4:3;if(Math.abs(dx)>4.6)s=2;}
    else if(dx*dx/(4.3*4.3)+dy*dy/(3.4*3.4)<1&&yy>brow+.2){
     const lidT=brow+(YE+3.4-brow)*o.lid,lidB=YE+3.4-6.8*o.lidB*.5;
     if(yy<lidT){m=BARK;s=yy>lidT-1?1:2;}
     else if(yy>lidB){m=BARK;s=yy<lidB+1?3:2;}
     else{m=HOLE;s=0;const ox=dx-o.lx*1.25,oy=dy-o.ly*1.05-.2,er=Math.hypot(ox,oy*1.05);
      if(er<2.45){m=EYE;s=er<.9?3:er<1.65?2:1;const px=ox-o.lx*.5,py=oy-o.ly*.3;if(Math.abs(px)<.62&&Math.abs(py)<1.15&&o.lid<.6)m=PUP;}}}}
   /* the knot of a nose */
   {const kx=u-.2,ky=yy+14.6,kq=kx*kx/2.6+ky*ky/1.5;if(kq<1){m=BARK;s=kq<.35?0:kx<0&&ky<0?4:2;}}
   /* the mouth: a jagged split in the wood, with splinter teeth along its top */
   {const w=6.6+o.mo*.8,ux=u/w;if(Math.abs(ux)<1){const cv=Math.sqrt(1-ux*ux),sm=o.smile*1.6*ux*ux,top=YM-.55-o.mo*2.9*cv-sm+.35*Math.sin(u*2.4),bot=YM+.55+o.mo*2.5*cv-sm*.7+.3*Math.sin(u*1.7+1);
     if(yy>top-1.1&&yy<top&&Math.abs(ux)<.98){m=BARK;s=4;}
     if(yy>=top&&yy<=bot){m=HOLE;s=yy>bot-1.3&&o.mo>.25?2:yy>bot-2.4&&o.mo>.45?1:0;
      if(o.mo>.15&&yy<top+o.mo*1.5&&((Math.floor(u*.8+20)%2)===0)&&Math.abs(ux)<.85){m=CUT;s=yy<top+.8?4:3;}}
     else if(yy>bot&&yy<bot+1&&Math.abs(ux)<.9){m=BARK;s=Math.max(0,s-1);}}}
   put(G,i,j,m,s,10,u,yy);}}
 /* the left arm, in front of the trunk */
 {const keep=[];for(let k=0;k<G.m.length;k++){const mm=G.m[k];if(mm===HOLE||mm===EYE||mm===PUP)keep.push(k,mm,G.s[k],G.p[k],G.d[k],G.e[k]);}
 arm(A.l.map(q=>[q[0],q[1]-bob]),-1,o.fl);
 /* the eyes always stay in front of the left shoulder and arm */
 for(let n=0;n<keep.length;n+=6){const k=keep[n];G.m[k]=keep[n+1];G.s[k]=keep[n+2];G.p[k]=keep[n+3];G.d[k]=keep[n+4];G.e[k]=keep[n+5];}}
 mould(G,o);
 spores(G,ci,cj,o,rx,ry);}

/* ---- the slime mould over the bark: it creeps from the cut top and up from the roots, thickest where it has been longest ----
   every cell keeps its surface coordinates (d across, e down), so the network sticks to the bark while it turns and walks */
function mould(G,o){const L=o.L,b=box(G);if(!b||L<=0)return;const{w,m,s,d,e,p}=G,dry=o.dry||0;
 for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++){const k=j*w+i,mm=m[k];if(mm!==BARK&&mm!==CUT)continue;
  const u=d[k],yy=e[k],limbC=p[k]!==10;
  /* how long the mould has been here: the cut top first, then down from it and up from the roots; the eyes stay clear longest */
  let bias=limbC?(yy<2?.5-yy*.02:.34):mm===CUT?-.05:Math.min(Math.abs(yy-YT),Math.max(0,-yy-1)*.75)/16;
  if(!limbC&&Math.abs(yy-YE)<5.5&&Math.abs(Math.abs(u)-EU)<5.5)bias+=.3;
  if(!limbC&&Math.abs(yy-YM)<3&&Math.abs(u)<7.5)bias+=.12;
  const f=fbm(u*.19+3,yy*.19+7)*.62+bias*.66,core=L-f;if(core<0)continue;
  /* the network: noise contours make the veins; a film between them; a thick bright edge where it is still advancing */
  const rv=Math.abs(vn(u*.33+50,yy*.33+11)-.5)*2,rv2=Math.abs(vn(u*.7+90,yy*.7+31)-.5)*2;
  let nm=0,ns=0;
  if(core<.035){nm=VEIN;ns=s[k]<2?2:3;}
  else if(rv<.07+core*.22||rv2<.05+core*.08){nm=VEIN;ns=rv<.05?4:3;if(s[k]<2)ns--;}
  else if(core>.16){nm=MAT;ns=cl(s[k]-1,0,3);}
  else if(rv<.2&&core>.06){nm=VEIN;ns=1;}
  if(!nm)continue;
  /* the mould dries out and flakes off as it is beaten */
  if(dry>1&&vn(u*.5+7,yy*.5+70)<(dry-1)*1.1)continue;
  m[k]=nm;s[k]=ns;}}

/* ---- the fruiting bodies (sporangia): little stalks with round heads, sprouting where the mould is thickest ---- */
const SPOT=[[0,.55,.32,3.6],[2.1,.45,.4,3],[-2.2,.5,.42,3.2],[1,.8,.56,2.6],[-1.1,.75,.6,2.8],[2.8,.7,.7,2.2],[-.2,.25,.78,4],[-2.8,.85,.86,2.4],[.5,.35,.92,3.4],[1.7,.2,.98,2.8]];
function spores(G,ci,cj,o,rx,ry){const L=o.L,t=o.t;if(L<.3||(o.dry||0)>1.3)return;
 for(let k=0;k<SPOT.length;k++){const[a,r,th,h]=SPOT[k],gr=cl((L-th)*5,0,1);if(gr<=0)continue;
  const ax=ci+o.lean*(YB-YT)*.09+rx*r*Math.sin(a+o.phi),ay=cj+YT-o.bob+ry*r*Math.cos(a+o.phi)*.9,hh=h*gr*(1+.15*Math.sin(t*1.3+k)),sw=Math.sin(t*1.7+k*2.1)*.5*gr;
  const dz=(o.dry||0)>.4;
  for(let q=0;q<=hh;q+=.5){const x=ax+sw*q/hh,y=ay-q;put(G,Math.floor(x),Math.floor(y),SPS,dz?2:3,12,0,0);}
  const hx=ax+sw,hy=ay-hh-.6,hr=.9+.6*gr;
  for(let j=Math.floor(hy-hr);j<=Math.ceil(hy+hr);j++)for(let i=Math.floor(hx-hr);i<=Math.ceil(hx+hr);i++){const dx=i+.5-hx,dy=j+.5-hy;if(dx*dx+dy*dy>hr*hr)continue;
   put(G,i,j,SPH,dx+dy<-.6?4:dx+dy<.3?3:dx+dy<1?2:1,12,k*3,0);}}}

/* ---- the blob in the jar: a net of slime (Physarum): veins run out from its middle to a thick bright growing edge, finer ones tie them together and the gaps show the fruit under it ----
   cx,cy,R in cells: the edge is drawn on the circle the rule uses, so a merge you see inside it is a merge it eats. o: t, sd seed, vx vy its crawl (the edge bulges the way it is going), dry 0..1, br how near each vein has been fed (0..1, a steal makes it swell) */
function blob(G,cx,cy,R,o){if(R<1.5)return;const t=o.t,sd=o.sd||0,dry=o.dry||0,fd=o.fd||0,N=R>13?8:R>9?7:6,mv=cl(Math.hypot(o.vx||0,o.vy||0),0,1),ma=Math.atan2(o.vy||0,o.vx||1),ps=[],H=(k,q)=>hs(k+sd*3.1+.5,q);
 /* the pods: uneven round the edge, some long, some short, each reaching and pulling back in its own time; its vein curls on the way out */
 for(let k=0;k<N;k++){const a=(k+.5+(H(k,1)-.5)*.75)/N*6.2832+.1*Math.sin(t*.8+k*1.9);ps.push([a,.35+.45*H(k,2)+.2*Math.sin(t*(.7+.12*k)+k*2.3+sd),(H(k,3)-.5)*1.5,.75+H(k,4)*.7]);}
 const hx=-R*.14,hy=-R*.16,ex=R*1.3+4,bw=Math.max(1.7,R*.13);
 for(let j=Math.floor(cy-ex);j<=Math.ceil(cy+ex);j++)for(let i=Math.floor(cx-ex);i<=Math.ceil(cx+ex);i++){
  const x=i+.5-cx,y=j+.5-cy,r=Math.hypot(x,y);if(r>ex)continue;const a=Math.atan2(y,x),px=x-hx,py=y-hy,pr=Math.hypot(px,py),pa=Math.atan2(py,px);let lob=0,vd=99;
  for(const[va,ln,cu,w0]of ps){let da=a-va;da=Math.atan2(Math.sin(da),Math.cos(da));lob=Math.max(lob,ln*Math.exp(-da*da*N*N/(3.2*w0)));
   let dv=pa-va-cu*(pr/R-.9)-.12*Math.sin(pr*.6+va*5);dv=Math.atan2(Math.sin(dv),Math.cos(dv));if(Math.abs(dv)<1)vd=Math.min(vd,Math.abs(dv)*pr-(1-pr/R)*.45);}
  const lim=R*(.8+.33*lob+.14*mv*Math.max(0,Math.cos(a-ma))+.03*Math.sin(a*11+t))*(1-dry*.12);if(r>lim)continue;
  const edge=lim-r,lit=(-x*.55-y*.8)/R,web=Math.abs(vn(x*.36+sd*7+20,y*.36+3+t*.06)-.5)*2;let m=HOL,s=0;
  if(edge<bw*(.55+lob*.6)){m=VEIN;s=lit>.42&&edge<1.6?4:lit>-.3||edge<.9?3:2;}
  else if(pr<R*(.2+.06*Math.sin(pa*3+1))){m=VEIN;s=px<-.5&&py<-.5?4:py<R*.1?3:2;} /* the heart, up and to one side, where the veins meet */
  else if(vd<.55+fd*.5){m=VEIN;s=lit>0?3:2;}
  else if(web<.045+fd*.06&&R>8){m=VEIN;s=2;}
  else if(y>R*.32&&vn(x*.3+40+sd,y*.3+9)>.5-(y/R-.32)*.35){m=MAT;s=y>R*.62?1:2;} /* the film pools along its lower side */
  if(dry>.5&&m===HOL&&web<.3){m=MAT;s=1;}
  put(G,i,j,m,s,20,r,0);}
 /* drips hanging off its lower edge, each swelling and drawing back */
 if(R>5&&dry<.4)for(let k=0;k<3;k++){const dx=Math.round(R*(-.52+k*.5+(H(k,7)-.5)*.25)),len=R*(.16+.2*H(k,8))*(.65+.35*Math.sin(t*(.9+k*.23)+k*2)),y0=cy+Math.sqrt(Math.max(0,R*R*.62-dx*dx))-1;
  for(let q=0;q<=len+1;q++){put(G,cx+dx,Math.floor(y0+q),VEIN,q>len-1?4:3,20,R+q,0);if(R>9&&q>len-1.6)put(G,cx+dx+1,Math.floor(y0+q),VEIN,2,20,R+q,0);}}}

/* ---- the feelers: thin veins creeping over the pile from the blob to where its next crawl would end, forked at the tip ----
   pts in cells, u 0..1 how far they have grown */
function feel(G,pts,u,t){const S=samples(pts),L=S.len*u;for(const[k,am,ln]of[[0,.4,1],[1,1.7,.8],[2,-1.7,.62]]){let e=null;for(const q of S){if(q.L>L*ln)break;const w=am*Math.min(1,q.L*.12)+.8*Math.sin(q.L*.5+k*2+t*1.4),x=q.x-q.ty*w,y=q.y+q.tx*w-1;put(G,Math.floor(x),Math.floor(y),VEIN,k?2:3,20,q.L*.8,0);e=[x,y,q];}
  /* a bright bead at each growing tip */
  if(e&&u>.2){const X=Math.floor(e[0]),Y=Math.floor(e[1]);for(const[i,j]of k?[[0,0],[0,-1]]:[[0,0],[1,0],[0,-1],[1,-1]])put(G,X+i,Y+j,VEIN,j?4:3,20,L,0);}}}

/* ---- a slime thread: a strand from a to b sagging under its own weight, with globs of your score running along it ----
   o: sag (cells, + droops), r0 r1 girth, t, gl [0..1 positions of globs], p part, wob (wobble) */
function thread(G,a,b,o){const sag=o.sag||0,mx=(a[0]+b[0])/2+Math.sin(o.t*1.3)*(o.wob||0),my=(a[1]+b[1])/2+sag+Math.cos(o.t*1.1)*(o.wob||0)*.5,n=Math.max(8,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.5));
 const pt=u=>{const v=1-u;return[v*v*a[0]+2*v*u*mx+u*u*b[0],v*v*a[1]+2*v*u*my+u*u*b[1]];};
 for(let k=0;k<=n;k++){const u=k/n,[x,y]=pt(u),r=(o.r0||1)+((o.r1||.6)-(o.r0||1))*u;
  for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++){const dx=i+.5-x,dy=j+.5-y;if(dx*dx+dy*dy>r*r+.15)continue;put(G,i,j,VEIN,dx+dy<-.3?3:2,o.p||22,u*30,0);}}
 for(const g of o.gl||[]){const[x,y]=pt(cl(g,0,1)),r=1.7;for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++){const dx=i+.5-x,dy=j+.5-y;if(dx*dx+dy*dy>r*r)continue;put(G,i,j,GLOB,dx+dy<-.5?4:dx+dy<.6?3:2,(o.p||22)+1,0,0);}}
 return pt;}

/* ---- the crust on your score bar: a small fan of the same mould hanging under the bar's end, bigger the more it has eaten (never over the number in the bar) ---- */
function fan(G,cx,cy,R,t){if(R<1)return;const jb=Math.floor(cy)+2;for(let j=Math.floor(cy-1);j<=jb;j++)for(let i=Math.floor(cx-R*1.6);i<=Math.ceil(cx+R*1.6);i++){
  const x=i+.5-cx,y=j+.5-cy,a=Math.atan2(y,x),r=Math.hypot(x/1.45,y),lim=R*(.72+.28*Math.sin(a*5+1.3+Math.sin(t*.8)*.3))*(y<0?.55:1);if(r>lim)continue;
  const rv=Math.abs(vn(x*.5+40,y*.5+12)-.5)*2,edge=lim-r;let m=MAT,s=2;if(edge<.9){m=VEIN;s=4;}else if(rv<.2){m=VEIN;s=3;}
  put(G,i,j,m,s,30,r*2,0);}
 /* drips hanging under it */
 for(let k=0;k<3;k++){const dx=(k-1)*R*.7,len=R*(.5+.4*Math.sin(t*1.4+k*2));for(let q=0;q<len;q+=.5)put(G,Math.floor(cx+dx),Math.min(jb,Math.floor(cy+R*.5+q)),VEIN,q>len-1?4:3,30,0,0);}}

/* nothing past the jar's walls and floor: called before outline, which then closes the edge along the glass */
function trim(G,i0,i1,j1){const b=box(G);if(!b)return;for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++)if(i<i0||i>i1||j>j1)G.m[j*G.w+i]=0;}
/* the dried blob flakes off: its cells drop out in clumps, u 0..1 */
function crumb(G,u){if(u<=0)return;const b=box(G);if(!b)return;for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++)if(vn(i*.45+9,j*.45+4)*.7+by(i,j)*.3<u*1.02){const k=j*G.w+i;G.m[k]=0;G.o[k]=0;}}

/* outline: a dark cell round every shape, and between two parts where the later one lies over the earlier (mould and spores never get inner lines) */
function outline(G){const{w,h,m,p,o}=G,b=box(G);if(!b)return;
 for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++){const k=j*w+i;if(m[k])continue;
  if((i>0&&m[k-1])||(i<w-1&&m[k+1])||(j>0&&m[k-w])||(j<h-1&&m[k+w]))o[k]=1;}
 for(let j=Math.max(1,b[1]);j<=Math.min(h-2,b[3]);j++)for(let i=Math.max(1,b[0]);i<=Math.min(w-2,b[2]);i++){const k=j*w+i;if(!m[k])continue;const pk=p[k];
  if(pk>=12)continue;for(const n of[k-1,k+1,k-w,k+w])if(m[n]&&p[n]>pk&&p[n]<12){o[k]=2;break;}}}

/* paint into an ImageData of the grid's size. o: t, sp (how fast the slime streams), e2 0..1 (red phase 2 eyes), dim 0..1 (eyes going out),
   dry 0..1 (the mould dried to tan), mat (alpha of the thin film: the blob shows the fruit through it) */
function paint(G,img,o){const{w,m,s,d,e,o:ol}=G,D=img.data,b=box(G);if(!b)return null;const t=o.t||0,sp=o.sp||3,e2=o.e2||0,dim=o.dim||0,dry=o.dry||0,ma=o.mat==null?255:o.mat;
 const VE=PAL.vein,MA=PAL.mat,DR=PAL.dry;
 for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++){const k=j*w+i,q=k*4,mm=m[k];
  if(!mm){if(ol[k]){D[q]=OUT[0];D[q+1]=OUT[1];D[q+2]=OUT[2];D[q+3]=255;}else D[q+3]=0;continue;}
  if(mm===HOL){const z=dry>by(i,j);D[q]=z?150:238;D[q+1]=z?134:176;D[q+2]=z?100:0;D[q+3]=z?46:84;continue;} /* a thin wash of slime over the gaps, so they never read as bare jar */
  let c,a=255,sh=s[k];
  if(ol[k]===2)c=OUT;
  else if(mm===BARK)c=PAL.bark[sh];else if(mm===CUT)c=PAL.cut[sh];else if(mm===HOLE)c=PAL.hole[sh];
  else if(mm===PUP)c=PUPC;
  else if(mm===EYE){const bd=by(i,j);c=dim>bd?PAL.eyeD[sh]:e2>bd?PAL.eye2[sh]:PAL.eye[sh];}
  else if(mm===SPH){c=dry>by(i,j)?DR[Math.min(4,sh)]:PAL.sph[sh];}
  else{ /* the mould: veins pulse as the slime streams through them */
   const pul=Math.sin(d[k]*.55+e[k]*.35-t*sp);if(mm===VEIN||mm===GLOB||mm===SPS){if(pul>.55&&sh<(o.top||4))sh++;else if(pul<-.7&&sh>0)sh--;}
   const dz=dry>by(i>>1,j>>1);
   if(mm===MAT){c=dz?DR[Math.max(0,sh-1)]:MA[sh];a=ma;}else c=dz?DR[sh]:VE[sh];}
  D[q]=c[0];D[q+1]=c[1];D[q+2]=c[2];D[q+3]=a;}
 return b;}
const SMK={grid,clear,box,put,samples,limb,stump,blob,feel,thread,fan,trim,crumb,outline,paint,by,hs,vn,PAL,YT,YB,YE,YM,hwAt};
root.SMK=SMK;
})(typeof window!=='undefined'?window:globalThis);

/* ---- the scene ----
   Who it is: a greedy old tree stump that the slime mould has been eating for years, and it has come to like it. It walks in along the rim off a dead branch, turns to face you and watches your fruit with glowing eyes. A slime thread runs from its left hand
   down to the blob in your jar, and another from its mouldy crown to the end of your score bar. When a merge lands inside a blob it yanks the thread, a glob of your score runs up into its hand and it chomps it, squinting with pleasure. The mould on it spreads as your score climbs.
   Phase 2: it roars with its arms up, the jar shakes, the mould bursts over it, spores puff from its crown, its eyes burn red and the blob splits in two, tied by a strand. Beaten: it gasps, the mould dries to tan and flakes away, its eyes go out and it sinks behind the rim.
   The forest: an owl on a dead branch watches it and flies off when it roars, fireflies scatter from every steal, glowing mushrooms pulse at the foot of the trees, slime veins climb the inside of your jar as the mould grows.
   Live state (engine fxLv) B_slime:{p,ph,done,on,pg,st,bl:[{x,y,r,pth}],hb:[x,y,w,h],hx,hy,hr}: pg your jar score / the target, st points eaten / the target (the crust on your bar), bl the blobs (pth: the feelers' path to where the next crawl would end), hb the score bar's box on screen, hx hy hr the held fruit.
   Event: slime {x,y,r,h,i} on a merge inside blob i, h = the points it ate. */
(function(){
if(typeof FXS==='undefined'||typeof SMK==='undefined')return;
ARENA.B_slime={sky:['#0a1410','#1c2e20'],gr:'#0c120a',wx:'spores',wn:.5,wc:['#ffd43b','#e09600','#fff6b8'],dk:.18,jar:['#5a6a1e',.08],vg:.55};
FXBD.slime=3.6;FXBZ.B_slime=[0,.55];FXS.B_queen.EVS.push('slime');
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},lerp=(a,b,u)=>a+(b-a)*u,
 hs=SMK.hs,mixF=(A,B,u)=>A.map((p,k)=>[lerp(p[0],B[k][0],u),lerp(p[1],B[k][1],u)]),qn=(v,n)=>Math.round(v*n)/n;
/* the stump is drawn like the game's other sprites: its pose is snapped to a few drawn steps and redrawn only on its own frame clock
   (10 frames a second, 12 in phase 2), so its outline holds still between frames and moves on whole pixels */
const snap=o=>{o.bob=Math.round(o.bob);o.br=o.br>.5?1:0;o.lean=Math.round(o.lean*2.25)/2.25;o.lx=qn(o.lx,2);o.ly=qn(o.ly,2);o.lid=qn(o.lid,2);o.lidB=qn(o.lidB,2);
 o.ang=qn(o.ang,3);o.mo=qn(o.mo,3);o.smile=qn(o.smile,3);o.L=qn(o.L,12);o.dry=qn(o.dry,3);o.t=Math.floor(o.t*2)/2;o.sink=Math.round(o.sink||0);
 for(const k of['l','r'])o.legs[k]=o.legs[k].map(Math.round);o.arms={l:o.arms.l.map(q=>q.map(Math.round)),r:o.arms.r.map(q=>q.map(Math.round))};return o;};
/* arm poses, shoulder to hand, in cells from the base middle (left arm; mir() gives the right one) */
const AR={hang:[[-10,-20],[-15.5,-17],[-17.5,-11]],walkF:[[-10,-20],[-14,-15],[-12.5,-9.5]],walkB:[[-10,-20],[-16.5,-18],[-20,-14]],
 reach:[[-10,-21],[-17.5,-21],[-25,-17.5]],yank:[[-10,-20],[-14.5,-13.5],[-7.5,-12]],up:[[-10,-21],[-16,-28],[-17.5,-36]],claw:[[-10,-20],[-17,-21],[-20,-16]],
 shock:[[-10,-21],[-17,-24],[-21.5,-29]],droop:[[-10,-19],[-12.8,-12],[-13.2,-4.5]]};
const mir=P=>P.map(q=>[-q[0],q[1]]);
FXS.B_slime={
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=typeof BSKY!=='undefined'?BSKY:.7,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,
   rim=fq(fxRim(g),Q),ox=fq(sl-8*Q,Q),oy=fq(st,Q),gw=Math.ceil((sr-sl+16*Q)/Q),gh=Math.ceil((g.bot+24*Q-oy)/Q);
  return{Q,z,sl,sr,st,rim,ox,oy,gw,gh,k:W+'x'+H+':'+Q+':'+Math.round(sl)};},
 lay2(g){const F=FXS.B_slime,Y=F.lay(g);if(!F.L||F.L.k!==Y.k){const mk=()=>{const G=SMK.grid(Y.gw,Y.gh),cv=document.createElement('canvas');cv.width=Y.gw;cv.height=Y.gh;
    return{G,cv,x:cv.getContext('2d'),img:new ImageData(Y.gw,Y.gh)};};F.L={k:Y.k,b:mk(),j:mk(),f:mk(),t:mk(),yard:null,veins:null,vtree:null,mush:null};}return Y;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_slime,Y=F.lay(g),{Q,rim}=Y,K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age;
  if(s.x==null){Object.assign(s,{x:Y.sl-22*Q,gp:0,v:0,wa:0,lx:.8,ly:.3,lean:0,bk:2.5,blT:9,L:.2,e2:0,stT:null,ch:0,happy:0,gl:[],blobs:[],crL:0,thr:0,thr2:0,
    par:[],ff:null,owl:{sh:0,fly:0,bl:9,bk:3},shk:0,pop:0});}
  /* where it stands: a rim spot on the right; it walks in off the dead branch on the left, then turns to face you */
  const spot=typeof fxRX==='function'?fxRX('B_slime',.8,150,g):g.L+(g.R-g.L)*.8,x0=Y.sl-22*Q,WK=2.3,px=s.x;
  if(a<WK&&!dead){const u=a/WK;s.x=x0+(spot-x0)*(1-Math.pow(1-u,1.7));}else s.x=ez(s.x,spot,5,dt);
  s.v=ez(s.v,Math.abs(s.x-px)/Math.max(dt,1e-4)/(55*Q),10,dt);s.gp+=Math.abs(s.x-px)/(8.5*Q)*Math.PI;s.wa=cl(s.v*1.6,0,1);
  /* its eyes and lean follow your held fruit */
  const hx=l.hx!=null?l.hx:g.W/2,hy=l.hy!=null?l.hy:rim-20,eyY=rim-19.5*Q;
  const tlx=a<2.2&&!dead?.85:cl((hx-s.x)/(g.W*.3),-1,1),tly=a<2.2&&!dead?.2:cl((hy-eyY)/(30*Q),-1,1);s.lx=ez(s.lx,tlx,6,dt);s.ly=ez(s.ly,tly,6,dt);
  s.lean=ez(s.lean,(a<2.3?.5*s.wa:0)+.3*Math.sin(a*.55)+s.lx*.25,4,dt);
  s.bk-=dt;if(s.bk<0){s.blT=0;s.bk=2.4+Math.random()*3;}s.blT+=dt;
  /* the mould spreads with your score and bursts over it in phase 2 */
  s.L=ez(s.L,p2?.9:.2+.5*cl(l.pg||0,0,1),p2?2.2:1.1,dt);
  if(p2&&s.p2t>.25)s.e2=ez(s.e2,1,4,dt);
  if(s.stT!=null){s.stT+=dt;if(s.stT>1.05)s.stT=null;}
  /* the blobs are the engine's: drawn exactly where they are (the rule is what you see). Only their crawl speed, a swell when they eat and how far the feelers have grown are kept here */
  const bl=l.bl||[];s.blobs.length=Math.min(s.blobs.length,bl.length);bl.forEach((q,i)=>{const b=s.blobs[i]||(s.blobs[i]={x:q.x,y:q.y,vx:0,vy:0,sd:i*3.7,fd:0,fu:0,pth:null});
   b.vx=ez(b.vx,(q.x-b.x)/Math.max(dt,1e-4)/(24*Q),8,dt);b.vy=ez(b.vy,(q.y-b.y)/Math.max(dt,1e-4)/(24*Q),8,dt);b.x=q.x;b.y=q.y;b.r=q.r;b.fd=Math.max(0,b.fd-dt*1.4);
   if(q.pth&&!dead){b.pth=q.pth;b.fu=Math.min(1,b.fu+dt*1.6);}else{b.fu=Math.max(0,b.fu-dt*4);if(!b.fu)b.pth=null;}});
  /* the threads shoot out once it has arrived: hand to blob, crown to your score bar */
  if(!dead){if(a>2.6)s.thr=ez(s.thr,1,5,dt);if(a>3)s.thr2=ez(s.thr2,1,4,dt);}
  /* stolen score: globs run up the thread to its hand, and it chomps each one */
  for(const q of s.gl){if(q.lk>0){q.lk-=dt*2.2;continue;}q.u+=dt*1.15;}if(s.gl.some(q=>q.u>=1)){s.ch=.75;s.happy=1.3;}s.gl=s.gl.filter(q=>q.u<1);
  s.ch=Math.max(0,s.ch-dt);s.happy=Math.max(0,s.happy-dt);
  s.crL=ez(s.crL,Math.min(3.4,(l.st||0)*24),3,dt);
  /* phase 2: it roars, the jar shakes, spores burst from its crown */
  if(p2&&!dead){if(s.p2t>.3&&!s.shk){s.shk=1;if(!(typeof RMO!=='undefined'&&RMO)&&A){if(A.shakeJar)A.shakeJar(2.6*K,.55);else{A.jsA=2.6*K;A.jsT=.55;}}}
   if(s.p2t>.55&&!s.pop){s.pop=1;for(let k=0;k<26;k++)F.spore(s,s.x+(Math.random()-.5)*20*Q,rim-36*Q,1);}
   if(Math.random()<dt*.5)F.spore(s,s.x+(Math.random()-.5)*16*Q,rim-35*Q,.4);}
  /* beaten: flakes of dried mould fall away */
  if(dead){const d=s.dnt;if(d>1.5&&d<2.7&&Math.random()<dt*28)s.par.push({k:'f',x:s.x+(Math.random()-.5)*24*Q,y:rim-(6+Math.random()*28)*Q,vx:(Math.random()-.5)*20,vy:-10,g:160,t:0,T:1.2});}
  /* drips off its fingers and the corners of its mouth */
  if(!dead&&a>2.4&&Math.random()<dt*(s.ch>0?3:.9)){const sd=Math.random()<.5?-1:1,hand=Math.random()<.5;s.par.push({k:'d',x:s.x+sd*(hand?17.5:3.5)*Q,y:rim-(hand?10:12)*Q,vx:0,vy:0,g:220,t:0,T:1.1,hang:.35+Math.random()*.4,sd,hand});}
  /* a drip that has not let go yet rides on the hand or the mouth it hangs from, as last drawn */
  if(s.so)for(const q of s.par)if(q.hang&&q.t<q.hang){const o=s.so,h=o.arms[q.sd<0?'l':'r'][2],by=(o.sink||0)-Math.round(o.bob);q.x=Y.ox+(s.sci+(q.hand?h[0]:q.sd*3))*Q;q.y=rim+((q.hand?h[1]+2:-12)+by)*Q;}
  for(const q of s.par){q.t+=dt;if(q.hang&&q.t<q.hang)continue;q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.k==='s')q.vx+=Math.sin(q.t*3+q.y)*12*dt;}
  s.par=s.par.filter(q=>q.t<q.T);
  F.life(s,g,Y,dt);s.rt=null;},
 spore(s,x,y,v){s.par.push({k:'s',x,y,vx:(Math.random()-.5)*60*v,vy:-(40+Math.random()*70)*v,g:-6,t:0,T:1.6+Math.random()*1.2});},
 life(s,g,Y,dt){const{Q,sl,sr,rim,st}=Y,dead=s.dnt!=null,p2=s.p2t!=null;
  if(!s.ff){s.ff=[];for(let k=0;k<11;k++){const side=k%3;s.ff.push({hx:side===0?sl+(4+Math.random()*8)*Q:side===1?sr-(4+Math.random()*8)*Q:g.L+(g.R-g.L)*(.1+Math.random()*.5),
    hy:side===2?st+(30+Math.random()*25)*Q:rim+(Math.random()*120-40)*Q,ph:Math.random()*9,kx:0,ky:0,gone:0});}}
  for(const f of s.ff){f.kx=ez(f.kx,0,.8,dt);f.ky=ez(f.ky,0,.8,dt);f.gone=ez(f.gone,p2&&!dead?1:0,p2?1.2:.6,dt);}
  const o=s.owl;o.sh=Math.max(0,o.sh-dt);o.bk-=dt;if(o.bk<0){o.bl=0;o.bk=2+Math.random()*4;}o.bl+=dt;
  if(p2&&!dead&&s.p2t>.35)o.fly+=dt;if(dead&&o.fly>0)o.fly=Math.max(0,o.fly-dt*.8);},
 /* its pose right now, as options for SMK.stump, in cells */
 now(g,Y,s){const a=s.age,dead=s.dnt!=null,p2=s.p2t!=null,dn=dead?s.dnt:0,t=a;
  let L=AR.hang.map(q=>q.slice()),R=mir(AR.hang),fl=.5,fr=.5;const mixP=(A,B,u)=>mixF(A,B,Math.round(cl(u,0,1)*2)/2);
  const o={t,phi:0,bob:0,br:.5+.5*Math.sin(t*(p2?2.6:1.7)),lean:s.lean,lx:s.lx,ly:s.ly,lid:0,lidB:0,ang:0,mo:0,smile:.15,L:s.L,dry:0,legs:{l:[-6,0],r:[6,0]}};
  /* the walk: a waddle on its roots with the arms swinging, turned toward where it is going */
  const wa=s.wa>.25?1:0;if(wa){const gp=Math.floor(s.gp/(Math.PI/2))*(Math.PI/2),sw=Math.round(Math.sin(gp));
   o.legs={l:[-6+3.4*wa*Math.sin(gp),-Math.max(0,Math.cos(gp))*2.6*wa],r:[6+3.4*wa*Math.sin(gp+Math.PI),-Math.max(0,Math.cos(gp+Math.PI))*2.6*wa]};
   o.bob=wa*(.45+.45*Math.cos(2*gp));
   L=mixP(L,sw>0?AR.walkF:AR.walkB,wa*Math.abs(sw));R=mixP(R,mir(sw>0?AR.walkB:AR.walkF),wa*Math.abs(sw));}
  {const ph=dead?0:a<2.15?.5:.5*(1-sm((a-2.15)/.6));o.phi=ph>.41?.5:ph>.23?.32:ph>.07?.15:0;} /* the turn: four drawn frames */
  if(a>2.2&&a<2.9&&!dead)o.bob-=Math.sin(sm((a-2.2)/.7)*Math.PI)*.9;
  if(s.blT<.24)o.lid=s.blT<.08||s.blT>.16?.5:1;
  /* stealing: the left hand lunges for the thread and yanks it back to its mouth, with a greedy squint */
  if(s.stT!=null){const u=s.stT,P1=mixP(L,AR.reach,sm(u/.22)),P2=mixP(P1,AR.yank,sm((u-.25)/.3));L=mixP(P2,AR.hang,sm((u-.62)/.43));fl=u<.25?1:u<.62?0:.5;
   o.lidB=.55*Math.sin(cl(u/1.05,0,1)*Math.PI);o.smile=.5;o.ang=.35;o.mo=.55*Math.sin(cl((u-.25)/.45,0,1)*Math.PI);o.lean-=.25*Math.sin(cl(u/.5,0,1)*Math.PI);}
  if(s.ch>0){const u=1-s.ch/.75;o.mo=Math.max(o.mo,.5*Math.abs(Math.sin(u*Math.PI*3.5))*(1-u*.3));o.bob+=.4*Math.abs(Math.sin(u*Math.PI*3.5));}
  if(s.happy>0){const h=Math.min(1,s.happy*2);o.lidB=Math.max(o.lidB,.6*h);o.smile=lerp(o.smile,.9,h);}
  /* shocked (a Charged merge inside it): arms flung out, eyes wide, shivering */
  if(s.shT>0&&!dead){const u=sm((1-s.shT)/.12)*(1-sm((.3-s.shT)/.3));L=mixP(L,AR.shock,u);R=mixP(R,mir(AR.shock),u);fl=fr=1;o.mo=Math.max(o.mo,.8*u);o.ang=-1;o.smile=-.6;o.lid=o.lidB=0;o.lean+=Math.sin(t*50)*.3*u;o.bob+=u;}
  /* phase 2: it roars with its arms up, then stays angry with its claws half raised */
  if(p2){const u=s.p2t,up=sm(u/.3)*(1-sm((u-1)/.4));L=mixP(mixP(L,AR.claw,sm((u-.9)/.5)),AR.up,up);R=mixP(mixP(R,mir(AR.claw),sm((u-.9)/.5)),mir(AR.up),up);
   o.ang=lerp(o.ang,1,sm(u/.3));o.mo=Math.max(o.mo,up*(.85+.15*Math.sin(u*40)),.12);o.smile=lerp(o.smile,.35,sm(u/.5));fl=fr=up>.5?1:.7;
   o.bob+=up*1.2;o.lean+=Math.sin(u*31)*.25*up;}
  /* beaten: a gasp with arms flung out, the mould dries and flakes, its eyes go out, arms droop, it sinks behind the rim */
  if(dead){const sh=sm(dn/.15)*(1-sm((dn-.45)/.6)),dr=sm((dn-.6)/1.1);L=mixP(mixP(L,AR.droop,dr),AR.shock,sh);R=mixP(mixP(R,mir(AR.droop),dr),mir(AR.shock),sh);
   o.mo=lerp(.25,.75,sh);o.ang=-1;o.smile=-.6;o.lid=Math.max(o.lid,sm((dn-1.4)/.6)*.95);o.lidB=0;fl=fr=sh>.3?1:.2;
   o.dry=cl((dn-.4)/1.1,0,1)+cl((dn-1.55)/1,0,1);o.bob+=sh*1.2;o.lean=lerp(o.lean,0,sm(dn/.6))+Math.sin(dn*45)*.18*(1-sm((dn-1.5)/.5));
   o.sink=Math.pow(cl((dn-2.1)/1.3,0,1),1.8)*52;}
  o.arms={l:L,r:R};o.fl=fl;o.fr=fr;return o;},
 /* stamp and paint all three layers for this frame */
 render(g,s){const F=FXS.B_slime,Y=F.lay2(g),{Q,ox,oy,rim}=Y,Lb=F.L.b,Lf=F.L.f,Lt=F.L.t,dead=s.dnt!=null,dn=dead?s.dnt:0,t=s.age,p2=s.p2t!=null,C=(x,y)=>[(x-ox)/Q,(y-oy)/Q];
  SMK.clear(Lf.G);SMK.clear(Lt.G);
  /* the stump: a new drawn frame only when its frame clock ticks */
  const FPS=p2?12:10,sf=Math.floor(t*FPS),rr=Math.round((rim-oy)/Q);let o=s.so;
  if(s.sf!==sf||!o||s.sk!==F.L.k){s.sf=sf;s.sk=F.L.k;o=s.so=snap(F.now(g,Y,s));s.sci=Math.round((s.x-ox)/Q);o.clip=rr;
   SMK.clear(Lb.G);if(!(dead&&dn>3.5))SMK.stump(Lb.G,s.sci,rr+o.sink,o);SMK.outline(Lb.G);
   SMK.paint(Lb.G,Lb.img,{t:sf/FPS,sp:p2?6.5:3.2,e2:s.e2,dim:dead?qn(sm((dn-.5)/1.1),3):0,dry:dead?qn(cl((dn-.4)/1.1,0,1),3):0,mat:255});
   const bb=SMK.box(Lb.G)||Lb.G.pb;if(bb)Lb.x.putImageData(Lb.img,0,0,bb[0],bb[1],bb[2]-bb[0]+1,bb[3]-bb[1]+1);}
  const ci=s.sci,cj=rr+o.sink;
  const hl=o.arms.l[2],hand=[ox+(ci+hl[0]-1)*Q,oy+(cj+hl[1]-o.bob+1)*Q],crown=[ox+(ci-3+o.lean*2.2)*Q,oy+(cj+SMK.YT-o.bob-3)*Q];s.hand=hand;
  const dry=dead?cl((dn-.4)/1.1,0,1):0;
  /* the blobs and their feelers, on a layer of their own: redrawn when a blob crosses a cell or its 10 fps clock ticks, still between (like the stump) */
  const Lj=F.L.j,jf=Math.floor(t*(p2?12:10)),jk=F.L.k+'|'+jf+'|'+s.blobs.map(b=>Math.round((b.x-ox)/Q)+','+Math.round((b.y-oy)/Q)+','+qn(b.r/Q,2)).join('|');
  if(s.jk!==jk){s.jk=jk;SMK.clear(Lj.G);const jt=jf/(p2?12:10);
   for(const b of s.blobs)if(b.pth&&b.fu>.05&&!dead)SMK.feel(Lj.G,b.pth.map(q=>C(q[0],q[1])),sm(b.fu),jt);
   for(const b of s.blobs)if(b.r>=Q){const[cx,cy]=C(b.x,b.y);SMK.blob(Lj.G,Math.round(cx),Math.round(cy),qn(b.r/Q,2)*(b.fd>0?1+.05*Math.sin(b.fd*9):1),{t:jt*(p2?1.6:1),sd:b.sd,vx:qn(b.vx,4),vy:qn(b.vy,4),fd:qn(b.fd,3),dry:qn(dry,3)});}
   SMK.trim(Lj.G,Math.ceil((g.L-ox)/Q)+1,Math.floor((g.R-ox)/Q)-2,Math.floor((g.bot-oy)/Q)-2);SMK.outline(Lj.G);if(dead)SMK.crumb(Lj.G,cl((dn-1.3)/1.7,0,1));
   SMK.paint(Lj.G,Lj.img,{t:jt,sp:p2?6.5:3.2,e2:0,dim:0,dry,mat:150,top:3});const bb=SMK.box(Lj.G)||Lj.G.pb;if(bb)Lj.x.putImageData(Lj.img,0,0,bb[0],bb[1],bb[2]-bb[0]+1,bb[3]-bb[1]+1);}
  const b0=s.blobs[0];
  if(b0&&b0.r>Q*3&&s.thr>.02&&!(dead&&dn>1.1)){const A0=C(hand[0],hand[1]),B0=C(b0.x,b0.y-b0.r*.82);
   if(!dead){const e=sm(s.thr),Bx=[lerp(A0[0],B0[0],e),lerp(A0[1],B0[1],e)];SMK.thread(Lf.G,A0,Bx,{sag:6*e,r0:1.15,r1:.85,t,wob:1.2,gl:s.gl.filter(q=>!(q.lk>0)).map(q=>1-q.u),p:22});
    /* phase 2: a strand ties the second blob to the first, what it eats runs along it */
    const b1=s.blobs[1];if(b1){const dx=b0.x-b1.x,dy=b0.y-b1.y,D=Math.hypot(dx,dy)||1,e1=b1.r*.9/D,e0=b0.r*.9/D;if(D>b0.r+b1.r)SMK.thread(Lf.G,C(b1.x+dx*e1,b1.y+dy*e1),C(b0.x-dx*e0,b0.y-dy*e0),{sag:3,r0:.85,r1:.85,t:t+3,wob:.8,gl:s.gl.filter(q=>q.lk>0).map(q=>1-q.lk),p:22});}}
   else if(dn<.35)SMK.thread(Lf.G,A0,B0,{sag:6,r0:1.15,r1:.85,t,wob:.4,p:22});
   else{const u=sm((dn-.35)/.6),mx=(A0[0]+B0[0])/2,my=(A0[1]+B0[1])/2+3;/* it snaps in the middle and both ends whip back */
    SMK.thread(Lf.G,A0,[lerp(mx,A0[0],u),lerp(my,A0[1],u)+5*(1-u)],{sag:2,r0:1.1,r1:.7,t,p:22});SMK.thread(Lf.G,B0,[lerp(mx,B0[0],u),lerp(my,B0[1],u)+7*(1-u)],{sag:2,r0:1,r1:.6,t,p:22});}}
  const l=s.l,sw=g.sw||((x,y)=>[x,y]);
  if(s.thr2>.02&&!(dead&&dn>1.2)){const hb=l.hb||[54,26,g.W-158,20],[bx,by]=sw(Math.min(hb[0]+hb[2]*.97,hb[0]+hb[2]*cl(l.pg||0,.04,1)+9),hb[1]+hb[3]+3),A1=C(crown[0],crown[1]),B1=C(bx,by),e=sm(s.thr2)*(dead?1-sm((dn-.35)/.7):1);
   if(e>.02)SMK.thread(Lt.G,A1,[lerp(A1[0],B1[0],e),lerp(A1[1],B1[1],e)],{sag:9*e,r0:1.05,r1:.7,t:t*.8+1,wob:1.6,p:22});
   const fr=(1.6+s.crL*1.5)*(dead?1-sm((dn-.3)/.9):1);if(s.crL>.05&&fr>.6)SMK.fan(Lt.G,B1[0],B1[1],fr,t);}
  const sp=p2?6.5:3.2,e2=s.e2,dim=dead?sm((dn-.5)/1.1):0;
  for(const[Lx,mat]of[[Lf,205],[Lt,255]]){SMK.outline(Lx.G);SMK.paint(Lx.G,Lx.img,{t,sp,e2,dim,dry,mat});const b=SMK.box(Lx.G)||Lx.G.pb;if(b)Lx.x.putImageData(Lx.img,0,0,b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1);}
  s.rt=s.age;},
 blit(c,L,Y){const b=SMK.box(L.G);if(!b)return;const Q=Y.Q,w=b[2]-b[0]+1,h=b[3]-b[1]+1;c.drawImage(L.cv,b[0],b[1],w,h,Y.ox+b[0]*Q,Y.oy+b[1]*Q,w*Q,h*Q);},
 ready(g,s){const F=FXS.B_slime;F.lay2(g);if(s.rt!==s.age)F.render(g,s);},
 /* the forest: painted once at one pixel a cell */
 yard(g){const F=FXS.B_slime,Y=F.lay2(g),e=Math.ceil(fxPad(g,Y.z)/Y.Q);if(F.L.yard&&F.L.yard.e===e)return F.L.yard;const{Q,sl,sr,st,rim}=Y,ox=fq(sl-8*Q,Q)-e*Q,oy=fq(st,Q),w0=Math.ceil((sr-sl+16*Q)/Q)+1,w=w0+2*e/* sideways the forest runs on to the window's edges */,h=Math.ceil((g.H-st+8)/Q)+1,
   cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),by=SMK.by,vn=SMK.vn;
  const Rw=y=>Math.floor((y-oy)/Q),Cc=x=>Math.floor((x-ox)/Q),rr=Rw(rim),jl=Cc(g.L),jr=Cc(g.R),bt=Rw(g.bot);
  const px=(i,j,col)=>{c.fillStyle=col;c.fillRect(i,j,1,1);},row=(i0,i1,j,col)=>{if(i1>i0){c.fillStyle=col;c.fillRect(i0,j,i1-i0,1);}};
  /* sky: deep green-black, lighter toward the misty treeline, dithered between bands */
  const SK=['#04080a','#071010','#0b1814','#102018','#16291d','#1d3322'];
  for(let j=0;j<h;j++){const u=cl((j-4)/(rr-6),0,1)*(SK.length-1),k=Math.floor(u),f=u-k;for(let i=0;i<w;i++)px(i,j,SK[Math.min(SK.length-1,k+(by(i,j)<f?1:0))]);}
  for(let k=0;k<40*w/w0;k++){const i=Math.floor(hs(k,3)*w),j=Math.floor(8+hs(k,5)*(rr-30));px(i,j,hs(k,7)>.7?'#c8d8b0':'#5a6a50');}
  /* a sickly yellow-green moon with a dithered halo */
  const mx=e+Math.round(w0*.27),my=rr-40,mr=6;
  for(let j=-16;j<=16;j++)for(let i=-16;i<=16;i++){const d=Math.hypot(i,j);if(d<=mr){const sh=(i+j*.6)>3.5,cr=vn(i*.6+mx,j*.6)>.68;px(mx+i,my+j,sh?'#b4c07a':cr?'#c8d08c':'#e2eaae');}
   else if(d<mr+3&&by(mx+i,my+j)<.55*(1-(d-mr)/3))px(mx+i,my+j,'#3e4c30');else if(d<15&&by(mx+i,my+j)<.18*(1-(d-mr)/9))px(mx+i,my+j,'#2c3a26');}
  /* far pines on a ridge, mist, nearer pines darker */
  const pine=(cx,base,ht,col,wd)=>{for(let q=0;q<ht;q++){const tier=(q%5)/5,hw=Math.max(0,Math.round(wd*(1-q/ht)*(1-.35*tier)));row(cx-hw,cx+hw+1,base-q,col);}row(cx,cx+1,base-ht,col);};
  for(let i=-4;i<w+4;i+=5){const b=rr-12+Math.round(2*Math.sin(i*.09)+1.5*Math.sin(i*.23));pine(i+Math.round(hs(i,1)*3),b+Math.round(hs(i,2)*3),9+Math.round(hs(i,4)*7),'#0e1d16',3.2);}
  for(let j=rr-14;j<rr-2;j++)for(let i=0;i<w;i++){const d=Math.abs(j-(rr-8))/6;if(by(i,j)<(.32-.25*d))px(i,j,'#2a4030');}
  for(let i=-6;i<w+6;i+=8){const b=rr-2+Math.round(hs(i,9)*4),ht=16+Math.round(hs(i,8)*14);pine(i+Math.round(hs(i,6)*5),b,ht,'#08130d',5.5);}
  /* dark mossy ground, where the jar stands */
  for(let j=rr-1;j<h;j++)for(let i=0;i<w;i++){const u=(j-rr)/(h-rr);px(i,j,by(i,j)<.25+u*.5?'#060c08':'#0a140c');}
  for(let i=0;i<w;i++){const j=bt+2-Math.round(hs(i,11)*2);row(i,i+1,j,'#14261a');if(hs(i,12)>.6)px(i,j-1,'#1e3a22');}
  /* the dead tree on the left: twisted trunk, the branch it walks in along (at the rim), the owl's branch, slime on the bark */
  const tl=Math.max(2,jl-9);
  for(let j=0;j<h;j++){const wb=Math.round(1.5*Math.sin(j*.11)),x0=tl+wb-3,x1=tl+wb+4+(j>bt-6?Math.round((j-bt+6)*.6):0);for(let i=x0;i<x1;i++){const u=(i-x0)/(x1-x0);px(i,j,u<.2?'#2a1c12':u<.55?'#3a2818':u<.8?'#2e2014':'#1a110a');}
   if(hs(j,21)>.8)px(x0+1+Math.floor(hs(j,22)*3),j,'#140c06');}
  const branch=(j0,i1,th,droop)=>{for(let i=tl;i<i1;i++){const u=(i-tl)/(i1-tl),jj=j0+Math.round(droop*u*u),tk=Math.max(1,Math.round(th*(1-u*.6)));for(let q=0;q<tk;q++)px(i,jj+q,q===0?'#4a3420':q===tk-1?'#1a110a':'#33231a');}};
  branch(rr-1,jl+3,3,1);branch(rr-31,jl+18,3,-2);branch(rr-52,jl+7,2,-3);
  for(let k=0;k<60;k++){const j=Math.floor(hs(k,31)*h),i=tl-2+Math.floor(hs(k,32)*7);if(hs(k,33)>.45)px(i,j,hs(k,34)>.5?'#d8a810':'#8a6a08');}
  /* the right: a big pine trunk at the edge; mushrooms at the foot of both trees */
  const tr=Math.min(w-3,jr+8);for(let j=0;j<h;j++)for(let i=tr-3;i<tr+5;i++){const u=(i-tr+3)/8;px(i,j,u<.25?'#2a1c14':u<.6?'#20160f':'#140d08');}
  F.L.mush=[[tl+4,bt+1,1],[tl+7,bt+2,0],[jl-2,bt+1,0],[tr-4,bt+1,1],[tr-7,bt+2,0],[jr+3,bt+1,0],[tl+5,rr-2,0]];
  for(const[i,j,big]of F.L.mush){const r=big?2:1;row(i,i+1,j,'#cfd8c0');row(i,i+1,j-1,'#cfd8c0');for(let q=-r;q<=r;q++)row(i-r-1+Math.abs(q),i+r+2-Math.abs(q),j-2-(r-Math.abs(q)),'#5ad0b0');px(i-r+1,j-3,'#bff8e8');}
  return F.L.yard={cv,ox,oy,w,h,e};},
 bg0(c,g,s,t){if(!s.l)return;const F=FXS.B_slime,Y=F.lay2(g),{Q}=Y,yd=F.yard(g),a=s.age;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  c.drawImage(yd.cv,yd.ox,yd.oy,yd.w*Q,yd.h*Q);
  const cell=(x,y,col)=>{c.fillStyle=col;c.fillRect(fq(x,Q),fq(y,Q),Q,Q);};
  /* glowing mushrooms pulse slowly */
  for(const[i,j,big]of F.L.mush||[]){const x=yd.ox+i*Q,y=yd.oy+(j-2)*Q,p=.5+.5*Math.sin(a*1.3+i);if(p<.35)continue;c.globalAlpha=s.p*(p>.75?.5:.28);const r=(big?4:3)*Q;
   for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[-.7,-.7],[.7,-.7]])cell(x+dx*r,y+dy*r,'#5ad0b0');}
  /* fireflies drift and blink, scatter from a steal, flee from the roar */
  for(const f of s.ff||[]){if(f.gone>.97)continue;const x=f.hx+Math.sin(a*.6+f.ph)*14*Q+f.kx,y=f.hy+Math.sin(a*.45+f.ph*1.7)*8*Q+f.ky-f.gone*80*Q;
   if(Math.sin(a*2.2+f.ph*3)<-.3)continue;c.globalAlpha=s.p*(1-f.gone);cell(x,y,'#f4ff8a');c.globalAlpha=s.p*(1-f.gone)*.35;cell(x-Q,y,'#c8e040');cell(x+Q,y,'#c8e040');cell(x,y-Q,'#c8e040');cell(x,y+Q,'#c8e040');}
  c.globalAlpha=s.p;F.owl(c,g,s,Y,yd);c.restore();},
 /* the owl on its branch: it watches the stump, goes wide-eyed at a steal, flies off when the stump roars */
 owl(c,g,s,Y,yd){const o=s.owl,Q=Y.Q,jl=Math.floor((g.L-yd.ox)/Q),tl=Math.max(2,jl-9),bx=yd.ox+(tl+13)*Q,byy=Y.rim-32*Q,fl=o.fly,a=s.age,
   x=bx-fl*fl*60*Q-fl*30*Q,y=byy-fl*70*Q;if(fl>2.2)return;
  const P=(i,j,col)=>{c.fillStyle=col;c.fillRect(fq(x+i*Q,Q),fq(y+j*Q,Q),Q,Q);},Rw=(i0,i1,j,col)=>{c.fillStyle=col;c.fillRect(fq(x+i0*Q,Q),fq(y+j*Q,Q),(i1-i0)*Q,Q);};
  const B='#4a3a2a',D='#2a2018',E='#7a6248';
  if(fl>0){const up=Math.sin(a*22)>0;Rw(-2,3,-1,B);Rw(-2,3,0,B);Rw(-1,2,1,D);if(up){Rw(-6,-2,-3,B);Rw(3,7,-3,B);Rw(-5,-2,-2,D);Rw(3,6,-2,D);}else{Rw(-6,-2,1,B);Rw(3,7,1,B);}P(-1,-1,'#ffd23a');P(1,-1,'#ffd23a');return;}
  for(let j=-3;j<=4;j++){const hw=j<-1?2:j<3?3:2;Rw(-hw,hw+1,j,j>0?E:B);}Rw(-2,3,5,D);P(-1,6,'#c8a040');P(1,6,'#c8a040');
  for(let j=0;j<4;j++){P(-3,j,D);P(3,j,D);}
  Rw(-3,4,-6,B);Rw(-3,4,-5,B);Rw(-3,4,-4,B);P(-3,-7,B);P(3,-7,B);
  const lk=s.x>bx+20*Q?1:0,wide=o.sh>0,bl=o.bl<.15;
  for(const sd of[-1,1]){const ex=sd*1.5-.5;if(bl){Rw(ex,ex+2,-5,D);continue;}c.fillStyle='#ffd23a';c.fillRect(fq(x+ex*Q,Q),fq(y-6*Q,Q),Q*2,Q*2);
   c.fillStyle='#120a04';if(wide)c.fillRect(fq(x+(ex+.5)*Q,Q),fq(y-5.5*Q,Q),Q,Q);else c.fillRect(fq(x+(ex+lk)*Q,Q),fq(y-5*Q,Q),Q,Q);}
  P(0,-4,'#c8a040');},
 /* the jar: slime veins climb the inside of the glass from its corners as the mould grows (cached, grown in 24 steps) */
 veins(g,lv){const F=FXS.B_slime,Y=F.lay2(g),Q=Y.Q,st=Math.round(cl(lv,0,1)*24),k='v'+st;if(F.L.veins&&F.L.veins.k===k)return F.L.veins;
  const w=Math.ceil((g.R-g.L)/Q),h=Math.ceil((g.bot-Y.rim)/Q);
  if(!F.L.vtree){const cells=[];let sd=17;const r=()=>(sd=(sd*1664525+1013904223)>>>0)/4294967296;
   const walk=(x,y,dx,dy,b0,len,dep)=>{for(let q=0;q<len;q++){cells.push([Math.round(x),Math.round(y),b0+q/len*.5,dep]);x+=dx+(r()-.5)*.9;y+=dy+(r()-.5)*.5;dx*=.98;
     if(dep<2&&r()<.06)walk(x,y,dx+(r()-.5)*1.2,dy*.8,b0+q/len*.5,len*.45,dep+1);}};
   for(let n=0;n<4;n++)walk(n%2?w-1:0,h-1,(n%2?-1:1)*(.3+r()*.4),-.8,n*.08,h*.55,0);
   for(let n=0;n<3;n++)walk(w*(.2+n*.3),0,(r()-.5)*.6,.7,.25+n*.1,h*.35,0);
   F.L.vtree=cells;}
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),lim=st/24;
  for(const[i,j,b,dep]of F.L.vtree){if(b>lim||i<0||i>=w)continue;x.fillStyle=lim-b<.04?'#fff29a':dep?'#c89a10':'#e8b81a';x.fillRect(i,j,dep?1:2,1);}
  return F.L.veins={k,cv,w,h};},
 back(c,g,s,t){if(!s.l)return;const F=FXS.B_slime,Y=F.lay2(g);F.ready(g,s);const{Q,rim}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0;
  c.save();c.imageSmoothingEnabled=false;
  const V=F.veins(g,(s.L-.15)/.83),va=s.p*.42*(dead?1-sm((dn-.6)/1.5):sm((s.age-2.4)/1.5));if(va>0){c.globalAlpha=va;c.drawImage(V.cv,g.L,rim,V.w*Q,V.h*Q);}
  c.globalAlpha=s.p;F.blit(c,F.L.b,Y);
  for(const q of s.par){const u=q.t/q.T,hang=q.hang&&q.t<q.hang;c.fillStyle=q.k==='d'?(hang?'#ffd632':'#dcac0c'):q.k==='s'?(u<.5?'#ffd060':'#e8961a'):'#b0a07e';
   c.globalAlpha=s.p*(u>.7?Math.ceil((1-u)/.3*3)/3:1);const x=fq(q.x,Q),y=fq(q.y,Q);c.fillRect(x,y,Q,hang?Math.ceil(q.t/q.hang*2+1)*Q:Q);}
  c.restore();},
 front(c,g,s,t){if(!s.l)return;const F=FXS.B_slime,Y=F.lay2(g);F.ready(g,s);c.save();c.imageSmoothingEnabled=false;c.globalAlpha=s.p;F.blit(c,F.L.j,Y);F.blit(c,F.L.f,Y);c.restore();},
 top(c,g,s,t){if(!s.l)return;const F=FXS.B_slime,Y=F.lay2(g);F.ready(g,s);c.save();c.imageSmoothingEnabled=false;c.globalAlpha=s.p;F.blit(c,F.L.t,Y);c.restore();},
 ev(s,n,o,A,g){if(n!=='slime'||!s.l||!s.l.p||s.dnt!=null)return;s.stT=0;s.gl.push({u:0,lk:o.i>0?1:0});{const b=s.blobs[o.i||0];if(b)b.fd=1;}if(s.owl)s.owl.sh=1.2;
  if(A&&A.burst)A.burst(o.x,o.y,['#ffd632','#dcac0c','#fff29a'],10,{v:110,vy:-60,T:.6});
  for(const f of s.ff||[]){const dx=f.hx-(s.x||0),d=Math.abs(dx)+40;f.kx+=Math.sign(dx||1)*9000/d;f.ky-=30;}}
};
})();

/* its sounds: a blob crawling, a merge eaten */
Object.assign(SFX,{squelch(){tone(120,.22,{vol:.12,slide:1.5});noise(.2,{vol:.07,type:'lowpass',f:420,f2:900});tone(95,.16,{vol:.09,slide:.7,at:.2});noise(.12,{vol:.05,type:'lowpass',f:800,f2:260,at:.2});},
 slurp(){noise(.22,{vol:.09,type:'bandpass',f:500,f2:1900,q:3});tone(190,.2,{vol:.12,slide:2.1});tone(150,.12,{vol:.14,slide:.6,at:.2});}});
/* the map row the game over picture starts at (OVY, rogue-ui.js) */
if(typeof OVY!=='undefined')OVY.slime=95;

/* ---------- Slime Mould's map (from art/maps/slime-map.js, 18 Dec 2026): a dank pine forest at night under a sickly green moon. Tall black pines hung with moss, mist lying in the hollows, fallen logs crusted with yellow mould, slime trails glistening beside the path, clumps of glowing mushrooms, ferns, and an old owl watching from a dead branch.
 The mouldy stump waits at the boss stop, drawn by its own jar scene (FXS.B_slime) at its true size. Its thread to the score bar is left off the map.
 The mushrooms pulse on a whole 4 s cycle, fireflies wander on closed loops, mould drips on a whole 3 s cycle, the owl blinks and turns its head on whole cycles and the mist creeps and wraps: nothing visibly restarts. ---------- */
if(typeof MPF!=='undefined')MPF.slime=()=>{const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,signs,boss,rock,drift,mist,deadTree,shroom}=MK;
const C={sky:['#060e0c','#08130f','#0a1812','#0c1e16','#10241a','#142a1e','#183022','#1c3626','#223c2a'],
 hill:['#14241c','#101e18','#0c1814','#081410','#06100c'],pine:['#0c1a14','#08140f','#040e0a'],moss:['#5a7a3a','#40602c','#2c4620'],
 g1:['#3e5640','#344a36','#2a3e2e','#203226','#18281e'],g2:['#3a503a','#304430','#263828','#1e2e20','#16241a'],g3:['#34483a','#2a3c30','#203026','#18261e','#101c16'],
 stone:['#5a6a60','#46564c','#36443c','#26322c','#18221e'],path:['#8a8a6a','#747458','#5e5e48','#4a4a3a','#36362c'],wood:['#6a5038','#54402c','#3e3022','#2a2018','#1a140e'],
 mould:['#e8e050','#c8b830','#94882a'],slime:['#b8f060','#78c040','#4a8a30'],cap:['#a0ffd0','#58d8a0'],cap2:['#c8a0ff','#8a68d8'],stem:['#d8e0c8'],
 fern:['#4a7a3a','#36602c','#244420'],fly:['#f0ff90','#c0e060'],owl:['#8a7058','#6a5440','#4a3a2c','#e8c040'],mist:['#2c4034','#24382c','#1e3026'],moonc:['#6a8a48','#e8ffb0','#c4e088','#94b464'],
 cloth:['#5c940d','#4a780a','#365a08','#223c04']};
const sp0=sprs(),KB='#06120c',dk=f=>(...a)=>{MK.setK(KB);try{return f(...a);}finally{MK.setK();}},sp=(k,w,h,fn)=>sp0(k,w,h,fn&&dk(fn));
/* a tall pine with moss hanging off its tiers */
function pine(G,x,y,h,mo=1){ob(G);rect(G,x,y-3,1,4,C.wood[3]);const T=Math.max(3,Math.round(h/4)),th=h/T;for(let k=0;k<T;k++){const ty=y-3-k*th,w=Math.round((T-k)*1.7+1);for(let j=0;j<=Math.round(th);j++){const ww=Math.round(w*(j+1)/(th+1));for(let i=-ww;i<=ww;i++)px(G,x+i,Math.round(ty-th+j),j===Math.round(th)&&i<0?C.pine[0]:i<-ww/2?C.pine[0]:i>0?C.pine[2]:C.pine[1]);}
  if(mo)for(let i=-w;i<=w;i+=3)if(hs(i+x,k)>.5){const L=1+Math.floor(hs(k,i+x)*3);for(let q=0;q<L;q++)px(G,x+i,Math.round(ty+1+q),C.moss[q===0?1:2]);}}px(G,x,Math.round(y-3-h-1),C.pine[1]);ol(G);}
/* a fallen log crusted with mould */
function log(G,x,y,w){ob(G);rect(G,x,y-3,w,4,(i,j)=>j===0?C.wood[1]:j===3?C.wood[4]:i===0?C.wood[1]:(i+j*3)%7===0?C.wood[4]:C.wood[2]);rect(G,x+w-1,y-3,1,4,(i,j)=>j===0||j===3?C.wood[2]:C.wood[0]);px(G,x+w-1,y-2,C.wood[3]);
 for(let i=1;i<w-1;i++)if(hs(i,x)>.45){px(G,x+i,y-3,C.mould[hs(x,i)>.5?0:1]);if(hs(i,y)>.6)px(G,x+i,y-4,C.mould[1]);if(hs(y,i)>.7)px(G,x+i,y-2,C.mould[2]);}ol(G);}
/* a fern */
function fern(G,x,y){if(mpd(x,y)<3)return;for(const[a,b,c]of[[0,-3,0],[-1,-2,1],[1,-2,1],[-2,-1,2],[2,-1,2],[-3,0,2],[3,0,2],[0,-2,1],[0,-1,1]])px(G,x+a,y+b,C.fern[c]);}
/* a slime trail beside the path */
function trail(G,pts){for(let k=0;k<pts.length-1;k++){const[a,b]=pts[k],[c,d]=pts[k+1],n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let i=0;i<=n;i++){const X=Math.round(a+(c-a)*i/n),Y=Math.round(b+(d-b)*i/n);px(G,X,Y,i%5===0?C.slime[0]:C.slime[2]);if(i%3===0)px(G,X,Y+1,C.slime[2]);}}}
/* a mould patch on the ground */
function patch(G,x,y,r){for(let i=-r;i<=r;i++)for(let j=-1;j<=1;j++){if(Math.abs(i)/r+Math.abs(j)/1.5>1||hs(i+x,j+y)<.25||mpd(x+i,y+j)<3)continue;px(G,x+i,y+j,C.mould[(i+j)%3===0?0:Math.abs(i)>r/2?2:1]);}}
const world=dk(function(){const G=cg();sky(G,C.sky,{pw:1.2,lx:22,ly:9,lr:26,la:1.5});stars(G,5,['#3a5a40','#6a8a60'],10);
 moon(G,22,9,7,C.moonc,{full:1,cr:[[-2,-1],[2,2],[1,-3]]});
 ridge(G,x=>9+Math.sin(x/12+1)*2+Math.sin(x/4)*.5,C.hill,{lit:1,dn:1});
 /* a dense pine line on the horizon */
 for(let x=-2;x<W;x+=2+Math.floor(hs(x,7)*3))pine(G,x,mT(x)+1,8+Math.floor(hs(x,2)*10),0);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:10,ny:6,tint:(x,y,z,col,v,d)=>{const n=hs(Math.floor(x/2),Math.floor(y/2)*5);if(n>.95&&mpd(x,y)>3)return C.moss[2];return null;}});
 wall(G,2,C.stone,{st:'stone',moss:[C.moss[0],C.mould[2]]});wall(G,4,C.stone,{st:'stone',moss:[C.slime[2],C.moss[1]]});
 lane(G,{p:C.path,f:C.stone,st:'none'});
 /* slime trails creep along beside the path */
 trail(G,[[60,36],[56,40],[50,43],[42,46]]);trail(G,[[28,60],[36,61],[44,62]]);trail(G,[[66,72],[64,78],[60,83]]);trail(G,[[34,99],[32,104],[32,112]]);
 /* the top terrace: pines, a log, ferns, mould */
 pine(G,6,54,20);pine(G,90,52,22);pine(G,80,48,14);log(G,64,52,14);patch(G,70,46,4);for(const[x,y]of[[18,50],[30,44],[46,52],[74,44],[56,48]])fern(G,x,y);
 /* the middle terrace: the owl's dead tree, a log, ferns */
 deadTree(G,80,98,24,C.wood,{sd:13,lean:.1});pine(G,4,96,18);log(G,14,96,12);patch(G,50,96,5);patch(G,26,84,3);for(const[x,y]of[[40,80],[66,90],[60,100],[22,92],[94,92]])fern(G,x,y);
 /* the floor edges */
 pine(G,8,140,22);pine(G,92,134,20);log(G,74,154,14);patch(G,20,124,4);for(const[x,y]of[[16,150],[88,150],[28,138],[6,118]])fern(G,x,y);rock(G,86,116,4,3,C.stone,C.moss[1]);
 return MK.cv(G);});
const fore=dk(function(){const G=cg();pine(G,2,166,20);pine(G,95,168,18);return MK.cv(G);});
const sign=dk(signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let i=0;i<4;i++)px(G,12+i,1+(i%2),C.mould[i%2]);},
 born:G=>{px(G,16,3,C.slime[0]);px(G,17,4,C.slime[1]);px(G,16,5,C.slime[0]);}}));
const stump=boss({id:'B_slime',box:[54,40,50,44],keep:[[64,50,92,76]],at:[44,101],lay:['back'],n:47,hx:48,lv:()=>({pg:.6})});
/* glowing mushroom clumps: each clump is drawn twice, the pulse picks one */
const SH=[[30,52,0],[58,99,1],[12,100,0],[86,148,1],[24,150,0],[90,100,1]];
function clump(k,g){return sp('sm'+k+g,7,5,G=>{const S=k?C.cap2:C.cap;const cap=g?[S[0],S[0]]:[S[1],S[1]];shroom(G,1,4,cap,C.stem,3);shroom(G,4,4,cap,C.stem,4);shroom(G,6,4,cap,C.stem,2);});}
const FLY=Array.from({length:10},(_,i)=>[8+hs(i,3)*80,40+hs(i,4)*110,hs(i,5)*6,4+hs(i,6)*6]);
const MS=dk(mist)(60,8,C.mist,7);
MAPS.slime={world,fore,sign,
 fx(b,t,P,st){
  [[.5,58,0],[.4,104,30],[.55,150,15]].forEach(([v,y,ph])=>b.push({k:'sms',x:drift(t,v,60,ph),y,w:60,h:8,bk:1,cv:MS}));
  /* the mushrooms pulse, each clump a little out of step */
  SH.forEach(([x,y,k],i)=>{const g=Math.sin((t/4+i/6)*Math.PI*2)>0?1:0;b.push({k:'sm'+k+g,x:x-3,y:y-5,w:7,h:5,bk:1,cv:clump(k,g)});});
  /* mould drips from the top log, a whole 3 s cycle */
  {const u=(t%3)/3;const y=Math.round(50+u*u*7);b.push({k:'smd',x:70,y,w:1,h:2,bk:1,cv:sp('smd',1,2,G=>{px(G,0,0,C.mould[1]);px(G,0,1,C.mould[0]);})});}
  /* the owl on its branch: turns its head on a 10 s cycle and blinks every 4 s */
  {const bl=(t%4)>3.8?1:0,hd=Math.sin(t/10*Math.PI*2)>.5?1:Math.sin(t/10*Math.PI*2)<-.5?-1:0,kk='sow'+bl+hd;
   b.push({k:kk,x:83,y:73,w:7,h:9,bk:1,cv:sp(kk,7,9,G=>{ob(G);rect(G,1,2,5,6,(i,j)=>j>3&&i>0&&i<4?C.owl[0]:i===0?C.owl[1]:C.owl[2]);rect(G,1,0,5,3,(i,j)=>i===2&&j===2?C.owl[0]:C.owl[1]);px(G,1,-0,C.owl[2]);px(G,5,0,C.owl[2]);
    const ex=1+hd;if(bl){px(G,ex+0,1,C.owl[2]);px(G,ex+2,1,C.owl[2]);}else{px(G,Math.max(1,ex),1,C.owl[3]);px(G,Math.min(5,ex+2),1,C.owl[3]);}px(G,2,8,C.owl[3]);px(G,4,8,C.owl[3]);ol(G);})});}
  /* fireflies wander on closed loops and blink */
  FLY.forEach(([x0,y0,ph,r],i)=>{const a=t/(5+i%3)*Math.PI*2+ph,x=Math.round(x0+Math.cos(a)*r),y=Math.round(y0+Math.sin(a*2)*r*.5),on=Math.sin(t*1.7+ph*3)>-.2;if(!on)return;const kk='sff'+(i%2);b.push({k:kk,x,y,w:1,h:1,cv:sp(kk,1,1,G=>px(G,0,0,C.fly[i%2]))});});
  b.push(stump.frame(t));}};
};
