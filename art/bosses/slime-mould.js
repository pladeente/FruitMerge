/* Overripe boss art: Slime Mould (sprite core). NOT wired into the game yet: see slime-mould-notes.md.
   Built the Kraken's way: nothing here is a finished frame. Every frame the stump, the blob, the slime threads and the crust on your score bar
   are stamped into a cell grid on the boss grid as materials and shades (bark, cut wood, eye glow, mould veins, mould film...), outlined, then
   coloured cell by cell and blitted at one pixel a cell, scaled up with smoothing off. So it stays true pixel art, but the walk, the turn,
   the arms, the eyes and the creeping mould all move smoothly at the full frame rate.
   The mould is real slime mould (Physarum): a bright yellow network of veins over a thinner film, thick at its growing edges, with
   stalked fruiting bodies once it is well grown. The veins pulse as the slime streams through them.
   Exposes SMK: grid, clear, box, stump, limb, blob, thread, fan, outline, paint, by, vn. */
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
const BARK=1,CUT=2,HOLE=3,EYE=4,PUP=5,VEIN=6,MAT=7,SPS=8,SPH=9,GLOB=10;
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

/* ---- the blob in the jar: a fan of slime with pseudopods that reach and pull back, veins running out to a bright growing edge ----
   cx,cy,R in cells. o: t, sd seed, vx vy its crawl (the pods stretch the way it is going), dry 0..1 */
function blob(G,cx,cy,R,o){if(R<1.5)return;const t=o.t,sd=o.sd||0,N=7,mv=Math.hypot(o.vx||0,o.vy||0),ma=Math.atan2(o.vy||0,o.vx||1),dry=o.dry||0;
 const pods=[];for(let k=0;k<N;k++){const a=-.55+k*(Math.PI+1.1)/(N-1)+.18*Math.sin(t*.7+k*1.9+sd),
  ext=.62+.3*Math.sin(t*(.55+.13*k)+k*2.3+sd)+.45*Math.max(0,Math.cos(a-ma))*cl(mv,0,1);
  pods.push({a,c:Math.cos(a),s:Math.sin(a),len:R*ext*(1-dry*.5),w:R*(.27+.05*Math.sin(t*.9+k))});}
 const rx=R*.6*(1-dry*.3),ry=R*.4*(1-dry*.3),ext=R*1.25;
 for(let j=Math.floor(cy-ext);j<=Math.ceil(cy+ext);j++)for(let i=Math.floor(cx-ext);i<=Math.ceil(cx+ext);i++){
  const x=i+.5-cx,y=j+.5-cy;let inn=0,best=9,edge=9,vein=9;
  const qx=x/rx,qy=(y+R*.08)/ry,q=qx*qx+qy*qy;if(q<1){inn=1;edge=(1-q)*rx;}
  for(const pd of pods){const sa=x*pd.c+y*pd.s,pp=-x*pd.s+y*pd.c;if(sa<0||sa>pd.len+pd.w)continue;const u=cl(sa/pd.len,0,1.2),
    r=pd.w*(1-.5*u)+pd.w*.55*Math.exp(-Math.pow((sa-pd.len)/(pd.w*.7),2)),ad=Math.abs(pp);
   if(ad<r){inn=1;edge=Math.min(edge,r-ad);if(sa>pd.len*.7)best=Math.min(best,r-ad);vein=Math.min(vein,ad+(sa<pd.len*.15?9:0));}}
  if(!inn)continue;
  /* the network inside: radial veins along each pod, a web of fine ones in the middle, a thick bright fringe at the reaching ends */
  const rv=Math.abs(vn(x*.45+sd*7+t*.15,y*.45+3)-.5)*2;let m=MAT,s=2;
  const lit=(-x*.55-y*.8)/R;s=lit>.25?3:lit>-.2?2:1;
  if(vein<.75){m=VEIN;s=3;}else if(best<1.5){m=VEIN;s=best<.8?4:3;}else if(edge<.9){m=VEIN;s=2;}else if(rv<.14){m=VEIN;s=2;}
  put(G,i,j,m,s,20,Math.hypot(x,y),0);}}

/* ---- a slime thread: a strand from a to b sagging under its own weight, with globs of your score running along it ----
   o: sag (cells, + droops), r0 r1 girth, t, gl [0..1 positions of globs], p part, wob (wobble) */
function thread(G,a,b,o){const sag=o.sag||0,mx=(a[0]+b[0])/2+Math.sin(o.t*1.3)*(o.wob||0),my=(a[1]+b[1])/2+sag+Math.cos(o.t*1.1)*(o.wob||0)*.5,n=Math.max(8,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.5));
 const pt=u=>{const v=1-u;return[v*v*a[0]+2*v*u*mx+u*u*b[0],v*v*a[1]+2*v*u*my+u*u*b[1]];};
 for(let k=0;k<=n;k++){const u=k/n,[x,y]=pt(u),r=(o.r0||1)+((o.r1||.6)-(o.r0||1))*u;
  for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++){const dx=i+.5-x,dy=j+.5-y;if(dx*dx+dy*dy>r*r+.15)continue;put(G,i,j,VEIN,dx+dy<-.3?3:2,o.p||22,u*30,0);}}
 for(const g of o.gl||[]){const[x,y]=pt(cl(g,0,1)),r=1.7;for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++){const dx=i+.5-x,dy=j+.5-y;if(dx*dx+dy*dy>r*r)continue;put(G,i,j,GLOB,dx+dy<-.5?4:dx+dy<.6?3:2,(o.p||22)+1,0,0);}}
 return pt;}

/* ---- the crust on your score bar: a small fan of the same mould spreading from the bar's end, bigger the more it has stolen ---- */
function fan(G,cx,cy,R,t){if(R<1)return;for(let j=Math.floor(cy-R*.6);j<=Math.ceil(cy+R*1.3);j++)for(let i=Math.floor(cx-R*1.6);i<=Math.ceil(cx+R*1.6);i++){
  const x=i+.5-cx,y=j+.5-cy,a=Math.atan2(y,x),r=Math.hypot(x/1.45,y),lim=R*(.72+.28*Math.sin(a*5+1.3+Math.sin(t*.8)*.3))*(y<0?.55:1);if(r>lim)continue;
  const rv=Math.abs(vn(x*.5+40,y*.5+12)-.5)*2,edge=lim-r;let m=MAT,s=2;if(edge<.9){m=VEIN;s=4;}else if(rv<.2){m=VEIN;s=3;}
  put(G,i,j,m,s,30,r*2,0);}
 /* drips hanging under it */
 for(let k=0;k<3;k++){const dx=(k-1)*R*.7,len=R*(.5+.4*Math.sin(t*1.4+k*2));for(let q=0;q<len;q+=.5)put(G,Math.floor(cx+dx),Math.floor(cy+R*.9+q),VEIN,q>len-1?4:3,30,0,0);}}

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
  let c,a=255,sh=s[k];
  if(ol[k]===2)c=OUT;
  else if(mm===BARK)c=PAL.bark[sh];else if(mm===CUT)c=PAL.cut[sh];else if(mm===HOLE)c=PAL.hole[sh];
  else if(mm===PUP)c=PUPC;
  else if(mm===EYE){const bd=by(i,j);c=dim>bd?PAL.eyeD[sh]:e2>bd?PAL.eye2[sh]:PAL.eye[sh];}
  else if(mm===SPH){c=dry>by(i,j)?DR[Math.min(4,sh)]:PAL.sph[sh];}
  else{ /* the mould: veins pulse as the slime streams through them */
   const pul=Math.sin(d[k]*.55+e[k]*.35-t*sp);if(mm===VEIN||mm===GLOB||mm===SPS){if(pul>.55&&sh<4)sh++;else if(pul<-.7&&sh>0)sh--;}
   const dz=dry>by(i>>1,j>>1);
   if(mm===MAT){c=dz?DR[Math.max(0,sh-1)]:MA[sh];a=ma;}else c=dz?DR[sh]:VE[sh];}
  D[q]=c[0];D[q+1]=c[1];D[q+2]=c[2];D[q+3]=a;}
 return b;}
const SMK={grid,clear,box,put,samples,limb,stump,blob,thread,fan,outline,paint,by,hs,vn,PAL,YT,YB,YE,YM,hwAt};
if(typeof module!=='undefined')module.exports=SMK;root.SMK=SMK;
})(typeof window!=='undefined'?window:globalThis);
