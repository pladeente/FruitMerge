/* Overripe mascot: the fruit fly, v2 (21 Dec 2026), bright colours (lime scheme) from the same day. Art only, nothing here touches the game yet; see fruit-fly-notes.md.
   v2 is the cute redesign (Dee: v1 looked a little creepy, and he will be shown small, like Balatro's Joker). A chibi fly:
   a big round golden head, big shiny eyes (red irises, black pupils, two white shines), rosy cheeks, ball-tipped antennae,
   a small round body, stubby limbs with mitts and round feet, little teardrop wings. Colours (Dee, 21 Dec: the game is bright
   and fun and he should be too; he need not be a real Queensland fruit fly): a lime green head, big dark eyes with two white shines, a teal
   banded body with orange stripes and shoulder spots, orange limbs, clear wings with a pink front-edge band, all from the
   game's own palette (PXP). Six legs (the front two are his hands, the middle two little nubs, the back two his feet).
   Cheeky and whimsical, with a top hat only in certain places. FLY.setPal('sunny'|'berry'|'brown') switches scheme for comparing.

   How it is drawn: every pose is its own set of parameters, and every frame is built cell by cell from shaded parts
   (discs, limbs, wing blades, hat), lit from the upper left with an ordered (Bayer) dither between shades and a dark
   outline drawn round each part, so a limb over the body keeps its line. A whole-figure turn (the backflip) turns the
   geometry before it becomes cells, so every frame is clean pixel art, never a rotated or squashed sprite.

   Grid: W x H cells, feet anchor at (OX, OY). He is about 34 cells tall (about 40 in the hat).
   API:
     FLY.cells(key)  -> {w,h,ox,oy,c:Array of '#rrggbb'|0}   a named frame (built once, cached)
     FLY.bake(key)   -> canvas at one pixel a cell (browser only), cached
     FLY.draw(ctx,key,x,y,px)  draws a frame with its feet anchor at x,y, px pixels a cell, smoothing off
     FLY.A           -> animations {name:{f:[key...], ms:[...]|n, loop:bool, hat:bool, move:bool, d:'what it is'}}
     FLY.FRAMES      -> every frame key, FLY.pose(o) builds any parameter set directly. */
(function(root){
const W=48,H=64,OX=24,OY=58,OUT='#2a1a3a';
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(i,j)=>(BY[((j&3))*4+(i&3)]+.5)/16;
/* ramps, dark to light */
/* colour schemes (21 Dec, Dee: brighter and fun, to match the game). lime is the default; the rest are for comparing */
const PALS={
 lime:{bod:['#0f4a45','#1d7d74','#35c2b4','#6fe0d2','#b0f5ea'],yel:['#c25400','#fb8500','#ffb703','#ffd43b'],leg:['#b04a00','#fb8500','#ffb35c','#ffd9a3'],leg2:['#8a3a00','#d06a00','#fb8500','#ffb35c'],
  face:['#38862a','#5fae3c','#7bc950','#b5e48c','#e2f7c8'],iris:['#120a18','#1c1026','#2a1a3a','#3d2a52','#5a4680'],band:['#c2185b','#ff4d8d','#ff8fab'],dark:1},
 sunny:{bod:['#3a2266','#6b3fb0','#8f62d6','#b388eb','#d9c2ff'],yel:['#c2185b','#ff4d8d','#ff8fab','#ffc2d6'],leg:['#b04a00','#fb8500','#ffb35c','#ffd9a3'],leg2:['#8a3a00','#d06a00','#fb8500','#ffb35c'],
  face:['#c97a00','#e09600','#ffc21f','#ffd43b','#fff1a0'],iris:['#7a0f2a','#c2183a','#ff4d6d','#ff8fab'],band:['#6b3fb0','#8f62d6','#b388eb']},
 berry:{bod:['#7a0f2a','#c2183a','#e63946','#ff6b6b','#ffa3a3'],yel:['#c97a00','#e09600','#ffd43b','#fff1a0'],leg:['#5a3a9a','#8f62d6','#b388eb','#d9c2ff'],leg2:['#3a2266','#6b3fb0','#8f62d6','#b388eb'],
  face:['#d06a7a','#ff8fab','#ffafcc','#ffd1e1','#fff0f5'],iris:['#0b4f6c','#1f7fb0','#4cc9f0','#a8ecff'],band:['#c2183a','#e63946','#ff6b6b']},
 brown:{bod:['#3a1610','#66281a','#923c20','#bb5a2c','#dd8448'],yel:['#8a5a0e','#c98e14','#f2bd2a','#ffe27a'],leg:['#6a3c16','#9a6428','#c99048','#ecbe78'],leg2:['#4e2a10','#7a4a1e','#a46e34','#cc9a58'],
  face:['#8a5220','#bb7a34','#e0a254','#f6c983','#fde0a8'],iris:['#6a0c18','#a8182a','#dc3a32','#ff7048'],band:['#4a2614','#6c3a1c','#8e5428']}};
const RP={hat:['#121019','#221d2e','#37304a','#565072'],hb:['#8a1a28','#c42a3e','#f2505e'],cane:['#16121e','#2a2436','#4a4262']};
let BAND,PALK,DARK;function setPal(k){PALK=k;const P=PALS[k];DARK=!!P.dark;for(const n of['bod','yel','leg','leg2','face','iris'])RP[n]=P[n];RP.abd=P.bod;BAND=P.band;}
setPal('lime');
const WG=['#7fa8c2','#aed2e4','#d6ecf6','#f4fbff'],TEETH='#fff6e0',MOUTH='#3a0e18',TNG='#ff6b8a',TNG2='#c9405e',GL='#ffffff',PUP='#1c0810',BLUSH='#ff8a96';
const L3=(()=>{const x=-.5,y=-.62,z=.6,n=Math.hypot(x,y,z);return[x/n,y/n,z/n];})();
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rad=d=>d*Math.PI/180;
function rot(x,y,a){const c=Math.cos(a),s=Math.sin(a);return[x*c-y*s,x*s+y*c];}
function sh(r,v,i,j){const n=r.length,t=v*n+(by(i,j)-.5)*.9;return r[clamp(Math.floor(t),0,n-1)];}
function lit(u,v){const z=Math.sqrt(Math.max(0,1-u*u-v*v));return clamp(.1+.95*Math.max(0,u*L3[0]+v*L3[1]+z*L3[2]),0,1);}

/* ---------- primitives: each tests a MODEL point and returns a colour or null ---------- */
function E(cx,cy,rx,ry,a,m){a=a||0;return(mx,my,T,i,j)=>{const[dx,dy]=rot(mx-cx,my-cy,-a),u=dx/rx,v=dy/ry;if(u*u+v*v>1)return null;
 const[nu,nv]=T.n(...rot(u,v,a));return m(nu,nv,u,v,i,j,lit(nu,nv));};}
function C(x1,y1,x2,y2,r,m){return(mx,my,T,i,j)=>{const ex=x2-x1,ey=y2-y1,L=ex*ex+ey*ey||1e-9,t=clamp(((mx-x1)*ex+(my-y1)*ey)/L,0,1),px=x1+ex*t,py=y1+ey*t,ox=(mx-px)/r,oy=(my-py)/r;
 if(ox*ox+oy*oy>1)return null;const[nu,nv]=T.n(ox,oy);return m(nu,nv,ox,oy,i,j,lit(nu,nv),t);};}
function B(cx,cy,hw,hh,a,m){a=a||0;return(mx,my,T,i,j)=>{const[dx,dy]=rot(mx-cx,my-cy,-a),u=dx/hw,v=dy/hh;if(Math.abs(u)>1||Math.abs(v)>1)return null;
 const[nu,nv]=T.n(...rot(u*.95,-.25,a));return m(nu,nv,u,v,i,j,lit(nu,nv));};}
const ramp=r=>(nu,nv,u,v,i,j,l)=>sh(r,l,i,j),flat=col=>()=>col;

/* a part: prims drawn in order (later wins), one id, outlined. ol:false = a detail painted with no outline; only:1 = only over filled cells */
function build(parts,T){
 const n=W*H,c=new Array(n).fill(0),id=new Uint16Array(n);let pid=0;
 for(const P of parts){pid++;const cells=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const[mx,my]=T.inv(x+.5-OX,y+.5-OY);let col=null;
   for(const pr of P.p){const r=pr(mx,my,T,x,y);if(r)col=r;}
   if(col){if(P.only&&(!c[y*W+x]||c[y*W+x]===OUT))continue;const k=y*W+x;c[k]=col;id[k]=pid;cells.push(k);}}
  if(P.ol===false)continue;
  for(const k of cells){const x=k%W;for(const d of[1,-1,W,-W]){const q=k+d;if(q<0||q>=n||(d===1&&x===W-1)||(d===-1&&x===0))continue;
   if(id[q]===pid||id[q]===65535)continue;c[q]=OUT;id[q]=65535;}}}
 /* clean: an outline cell with no filled (non-outline) 4-neighbour is a stray, drop it */
 for(let k=0;k<n;k++)if(id[k]===65535){const x=k%W;let ok=0;for(const d of[1,-1,W,-W]){const q=k+d;if(q<0||q>=n||(d===1&&x===W-1)||(d===-1&&x===0))continue;if(c[q]&&id[q]!==65535)ok=1;}if(!ok){c[k]=0;id[k]=0;}}
 return{w:W,h:H,ox:OX,oy:OY,c};}
function xf(o){const tx=o.x||0,ty=o.y||0,a=rad(o.rot||0),py=-14,s=o.flip?-1:1;
 return{inv:(sx,sy)=>{let[x,y]=[sx-tx,sy-ty-py];[x,y]=rot(x,y,-a);return[x*s,y+py];},n:(u,v)=>rot(u*s,v,a)};}

/* little teardrop wing: from its root, pointing at angle th (deg, 0 = straight out, - = up) */
function wing(side,th){const L=10.4,w=3.2,rx=side*3.6,ry=-11.0,a=rad(side>0?th:180-th),cx=rx+Math.cos(a)*L*.5,cy=ry+Math.sin(a)*L*.5,lead=side>0?-1:1;
 return E(cx,cy,L*.5,w,a,(nu,nv,u,v,i,j,l)=>{const vv=v*lead,wd=.55+.45*(u+1)/2;/* a teardrop: narrower at the root */
  if(Math.abs(v)>wd)return null;
  if(vv<-.62*wd&&u>-.6)return sh(BAND,.3+.7*l,i,j);          /* the band along the front edge */
  if(u>.05&&u<.55&&vv>-.25&&vv<.05)return GL;                  /* a glint */
  if(Math.abs(vv-.15)<.1&&u>-.5&&u<.75)return WG[1];           /* a vein */
  return sh(WG,.45+.55*l,i,j);});}

/* big shiny eye: state open|half|closed|happy|wide|star, look [-1..1,-1..1] */
function eye(side,cx,cy,st,look){const rx=DARK?2.6:3.2,ry=DARK?3.3:4.0,lk=look||[0,0];
 return E(cx,cy,rx,ry,0,(nu,nv,u,v,i,j,l)=>{
  const lidc=sh(RP.face,.4+.6*l,i,j);
  /* shut eyes: with the dark eyes, only a curve on the face, no eye shape behind it */
  if(st==='closed'){if(Math.abs(v-(.15+.3*u*u))<.2&&Math.abs(u)<.9)return OUT;return DARK?null:lidc;}
  if(st==='happy'){if(Math.abs(v-(.35-.65*(1-u*u)))<.2&&Math.abs(u)<.85)return OUT;return DARK?null:lidc;}
  const half=st==='half',lid=half?-.15+.22*side*u:-2;
  if(v<lid){if(v>lid-.22)return OUT;return lidc;}
  const pr=st==='wide'?.38:.56,pu=lk[0]*.28,pv=(half?.25:.08)+lk[1]*.22,du=(u-pu)/pr,dv=(v-pv)/(pr*1.08);
  /* shines: a big one upper left, a small one lower right (sit over pupil and iris alike) */
  if(DARK){if(!half&&Math.abs(u-pu+.32)<.3&&Math.abs(v-pv+.32)<.24)return GL;if(st!=='wide'&&Math.abs(u-pu-.34)<.14&&Math.abs(v-pv-.36)<.12)return GL;}
  else{const s1u=(u-pu+.26)/.27,s1v=(v-pv+.3)/.3;if(!half&&s1u*s1u+s1v*s1v<=1)return GL;
  const s2u=(u-pu-.3)/.13,s2v=(v-pv-.3)/.13;if(st!=='wide'&&s2u*s2u+s2v*s2v<=1)return GL;}
  if(st==='star'){const a=Math.atan2(dv,du),r=Math.hypot(du,dv),k=.55+.45*Math.abs(Math.cos(a*2.5));if(r<k)return '#ffe27a';}
  else if(!DARK&&du*du+dv*dv<=1)return PUP;
  /* dark eyes (lime): near black, a soft lighter glow low down; red eyes: lit irises round a pupil */
  if(DARK)return sh(RP.iris,clamp((v+.05)*.85,0,1)*.9,i,j);
  return sh(RP.iris,.25+.75*l,i,j);});}

/* mouths, painted onto the face (no outline). cx,cy the mouth centre */
function mouth(m,cx,cy){const P=[];const at=fn=>(mx,my,T,i,j)=>fn(mx-cx,my-cy,i,j);
 const line=(fx,x0,x1,th=.55)=>at((x,y)=>x>=x0&&x<=x1&&Math.abs(y-fx(x))<th?OUT:null);
 if(m==='smile')P.push(line(x=>.6-.14*x*x,-2.2,2.2));
 else if(m==='cat')P.push(line(x=>{const a=Math.abs(x)/1.15;return .55-.6*(a-1)*(a-1)+.1;},-2.4,2.4));
 else if(m==='smirk')P.push(line(x=>.3-.25*x-.08*x*x,-1.6,2.2));
 else if(m==='flat')P.push(line(()=>.2,-1.2,1.2));
 else if(m==='cheek'){P.push(line(x=>.3-.25*x-.08*x*x,-1.6,2.2));P.push(at((x,y)=>{const u=(x-1.5)/.9,v=(y+.1)/1.0;if(u*u+v*v>1||y<-.3)return null;return TNG;}));}
 else if(m==='grin2'){P.push(at((x,y0)=>{const y=y0+.3*x,hw=2.4,hh=1.7,top=-.4;if(Math.abs(x)>hw||y<top-.5)return null;const bot=top+hh*(1-(x/hw)*(x/hw));if(y>bot+.3)return null;
   const yy=y-top;if(yy<.6&&Math.abs(x)<hw-.7)return TEETH;if(yy>hh*.5&&Math.abs(x)<hw*.62)return TNG;return MOUTH;}));}
 else if(m==='tongue'){P.push(line(x=>.2-.12*x*x,-2,2));P.push(at((x,y)=>{const u=x/1.05,v=(y-1.1)/1.3;if(u*u+v*v>1||y<.1)return null;return Math.abs(x)<.3&&y>.6?TNG2:TNG;}));}
 else{const sz={grin:[2.4,1.8,-.4],laugh:[2.5,2.6,-.6],talkA:[1.7,1.7,-.4],talkB:[1.4,1.0,-.2],o:[1.0,1.4,-.3],shout:[1.8,2.4,-.6]}[m];if(!sz)return P;
  P.push(at((x,y)=>{const[hw,hh,top]=sz;
   if(m==='o'||m==='shout'){const u=x/hw,v=(y-top-hh*.5)/(hh*.55);if(u*u+v*v>1)return null;}
   else{if(Math.abs(x)>hw||y<top-.5)return null;const bot=top+hh*(1-(x/hw)*(x/hw));if(y>bot+.3)return null;}
   const yy=y-top;if((m==='grin'||m==='laugh')&&yy<.6&&Math.abs(x)<hw-.7)return TEETH;
   if(m!=='talkB'&&yy>hh*.5&&Math.abs(x)<hw*.62)return TNG;return MOUTH;}));}
 return P;}

/* the top hat: base centre (bx,by) on the head, turned by a (rad) */
function hat(bx,by,a){const at=(x,y)=>{const[rx,ry]=rot(x,y,a);return[bx+rx,by+ry];};const[c1x,c1y]=at(0,-3.8),[tx,ty]=at(0,-7.6),[bx2,by2]=at(0,-2.0);
 return[{p:[B(c1x,c1y,3.5,3.8,a,(nu,nv,u,v,i,j,l)=>RP.hat[u<-.5?3:u<.15?2:u<.7?1:0]),E(tx,ty,3.5,.9,a,ramp(RP.hat)),B(bx2,by2,3.55,.85,a,(nu,nv,u,v,i,j,l)=>sh(RP.hb,.2+.8*l,i,j))]},
  {p:[E(bx,by,6.0,1.25,a,(nu,nv,u,v,i,j,l)=>sh(RP.hat,.2+.6*l,i,j))]}];}

/* the cane: a shaft from the tip (x1,y1) to the crook end (x2,y2), the crook bending to side cs */
function cane(x1,y1,x2,y2,cs){const P=[C(x1,y1,x2,y2,.65,ramp(RP.cane))];const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy*cs,ny=ux*cs;let px=x2,py=y2;
 for(let k=1;k<=6;k++){const t=k/6*Math.PI,cx=x2+nx*1.3,cy=y2+ny*1.3,qx=cx-nx*1.3*Math.cos(t)+ux*1.3*Math.sin(t),qy=cy-ny*1.3*Math.cos(t)+uy*1.3*Math.sin(t);P.push(C(px,py,qx,qy,.65,ramp(RP.cane)));px=qx;py=qy;}
 P.push(E(x1-ux*.2,y1-uy*.2,.75,.75,0,()=>'#e8e0f0'));return{p:P};}

/* limbs: two segments with a mitt or a foot */
function limb(r,a,b,c,r1,r2,end){const P=[C(a[0],a[1],b[0],b[1],r1,ramp(r)),C(b[0],b[1],c[0],c[1],r2,ramp(r))];if(end)P.push(end);return{p:P};}
const foot=(x,y,s,ang)=>E(x+s*.5,y-.2,1.7,1.05,rad(ang||0)*s,ramp(RP.leg)),mitt=(x,y)=>E(x,y,1.35,1.3,0,ramp(RP.leg));

/* ---------- the pose builder ----------
   o: x,y,rot,flip  wings  eyes:[L,R] look:[x,y]  mouth  tilt (deg, head)  ant: up|boing|droop
   arms:[[ex,ey,hx,hy,back?],[...]]  mids:[[fx,fy],[...]]  legs:[[kx,ky,fx,fy,footAng],[...]]
   hat:null|{tilt,lift,dx} (on the head)|{at:[x,y,deg]} (free)  cane:[x1,y1,x2,y2,side]  sweat  noblush */
const BR={flat:[-26.4,-26.4],up:[-27.8,-28.2],down:[-25.9,-27.4],worry:[-27.6,-26.0]};
const WP={buzz0:[-38,-38],buzz1:[12,12],rest:[-14,-14],up:[-52,-52],flat:[2,2],fold:[50,50]};
const SH=[[-4.3,-11.2],[4.3,-11.2]];
function pose(o){
 const parts=[],tilt=rad(o.tilt||0),hx=0,hy=-13.4,ht=(x,y)=>{const[rx,ry]=rot(x-hx,y-hy,tilt);return[hx+rx,hy+ry];};
 const wv=typeof o.wings==='string'?WP[o.wings]:(o.wings||WP.rest);
 parts.push({p:[wing(-1,wv[0])]});parts.push({p:[wing(1,wv[1])]});
 const arms=o.arms||ARM.rest,legs=o.legs||LEG.stand,mids=o.mids||MID.rest;
 for(let s=0;s<2;s++){const A=arms[s];if(A&&A[4])parts.push(limb(RP.leg2,SH[s],[A[0],A[1]],[A[2],A[3]],1.0,.9,mitt(A[2],A[3])));}
 /* stubby legs under the body */
 for(let s=0;s<2;s++){const Lg=legs[s],sg=s?1:-1;parts.push(limb(RP.leg,[sg*2.4,-4.2],[Lg[0],Lg[1]],[Lg[2],Lg[3]],1.15,1.05,foot(Lg[2],Lg[3],sg,Lg[4])));}
 /* the round banded abdomen */
 parts.push({p:[E(0,-7.0,4.9,4.4,0,(nu,nv,u,v,i,j,l)=>{const my=-7+v*4.4;
  if((my>-8.6&&my<-7.7)||(my>-5.7&&my<-4.9))return sh(RP.abd,l*.6,i,j);return sh(RP.abd,l,i,j);})]});
 /* the middle legs: little nubs */
 for(let s=0;s<2;s++){const M=mids[s],sg=s?1:-1;if(M)parts.push({p:[C(sg*4.0,-8.4,M[0],M[1],.8,ramp(RP.leg2)),E(M[0],M[1],1.0,1.0,0,ramp(RP.leg2))]});}
 /* thorax: red-brown with yellow side stripes and shoulder spots */
 parts.push({p:[E(0,-11.6,5.2,3.3,0,(nu,nv,u,v,i,j,l)=>{const mx=u*5.2;if(Math.abs(mx)>3.0&&Math.abs(mx)<4.1)return sh(RP.yel,.3+.7*l,i,j);return sh(RP.bod,l,i,j);}),
  E(-4.5,-12.6,1.3,1.1,0,(nu,nv,u,v,i,j,l)=>sh(RP.yel,.35+.65*l,i,j)),E(4.5,-12.6,1.3,1.1,0,(nu,nv,u,v,i,j,l)=>sh(RP.yel,.35+.65*l,i,j))]});
 /* antennae with round tips (hidden under the hat) */
 const ant=o.ant||'up',hatOn=o.hat&&!o.hat.at&&!(o.hat.lift>4);
 if(!hatOn){const AN={up:[[2.0,-30.4],[3.4,-33.8]],boing:[[2.1,-30.4],[4.6,-35.4]],droop:[[2.1,-30.4],[4.9,-31.4]]}[ant];
  for(const sg of[-1,1]){const[ax,ay]=ht(sg*AN[0][0],AN[0][1]),[bx,by_]=ht(sg*AN[1][0],AN[1][1]);parts.push({p:[C(ax,ay,bx,by_,.7,ramp(RP.face)),E(bx,by_,1.3,1.3,0,ramp(RP.face))]});}}
 /* the big round head */
 const[hcx,hcy]=ht(0,-22);parts.push({p:[E(hcx,hcy,10,8.9,tilt,(nu,nv,u,v,i,j,l)=>sh(RP.face,.3+.7*l,i,j))]});
 if(!o.noblush)for(const sg of[-1,1]){const[bx,by_]=ht(sg*7.0,-17.2);parts.push({p:[E(bx,by_,1.6,.8,0,(nu,nv,u,v,i,j)=>((i+j)&1)&&Math.abs(u)<.95?BLUSH:(Math.abs(u)<.6?BLUSH:null))],ol:false,only:1});}
 const[mx_,my_]=ht(o.mx||0,-16.4);const mp=mouth(o.mouth||'smile',mx_,my_);if(mp.length)parts.push({p:mp,ol:false,only:1});
 const ey=o.eyes||['open','open'];for(let s=0;s<2;s++){const sg=s?1:-1,[ex,eyy]=ht(sg*(DARK?4.6:4.9),DARK?-21.8:-22.8);parts.push({p:[eye(sg,ex,eyy,ey[s],o.look)],ol:DARK&&(ey[s]==='closed'||ey[s]==='happy')?false:undefined});}
 /* brows: the larrikin's main tool (a raised brow, a stirrer's frown). [inner y, outer y] above each eye */
 const bw=o.brows||['flat','flat'];for(let s=0;s<2;s++){const b=BR[bw[s]];if(!b)continue;const sg=s?1:-1,[ix,iy]=ht(sg*2.5,b[0]),[mx2,my2]=ht(sg*4.6,(b[0]+b[1])/2-.35),[ox,oy]=ht(sg*6.7,b[1]);
  parts.push({p:[C(ix,iy,mx2,my2,.62,flat(OUT)),C(mx2,my2,ox,oy,.62,flat(OUT))],ol:false,only:1});}
 if(o.hat&&!o.hat.at){const lift=o.hat.lift||0,ha=tilt+rad(o.hat.tilt||0),[bx,by_]=ht(.5+(o.hat.dx||0),-30.2-lift);for(const p of hat(bx,by_,ha))parts.push(p);}
 for(let s=0;s<2;s++){const A=arms[s];if(A&&!A[4])parts.push(limb(RP.leg,SH[s],[A[0],A[1]],[A[2],A[3]],1.0,.9,mitt(A[2],A[3])));}
 if(o.cane)parts.push(cane(...o.cane));
 if(o.hat&&o.hat.at){const[x,y,d]=o.hat.at;for(const p of hat(x,y,rad(d)))parts.push(p);}
 if(o.sweat){const[sx,sy]=ht(9.4,-27.6);parts.push({p:[E(sx,sy,.9,1.3,0,(nu,nv,u,v,i,j,l)=>l>.7?'#ffffff':'#8fd6ff'),E(sx,sy-1.3,.45,.6,0,()=>'#8fd6ff')]});}
 return build(parts,xf(o));}

/* ---------- limb presets (model coords; feet at y 0, up is negative). arms [elbow x,y, hand x,y] ---------- */
const mir=a=>a&&[-a[0],a[1],-a[2],a[3],a[4]];
const pair=(l,r)=>[l,r||mir(l)];
const ARM={rest:pair([-6.8,-9.0,-7.2,-6.2]),hips:pair([-7.8,-10.4,-5.4,-7.6]),clasp:pair([-6.4,-8.8,-1.3,-7.2]),
 up:pair([-7.2,-14.4,-8.6,-18.2]),out:pair([-8.2,-12.2,-11.8,-13.2]),shrug:pair([-8.0,-9.6,-11.2,-12.2]),
 belly:pair([-7.0,-8.4,-3.0,-6.0]),tuck:pair([-6.4,-8.6,-3.6,-5.0]),cross:[[-6.6,-9.0,2.6,-10.2],[6.6,-8.4,-2.6,-9.2]],
 rub0:pair([-6.4,-9.0,-1.2,-11.6]),rub1:[[-6.4,-9.4,-.2,-12.2],[6.4,-8.6,.8,-10.8]],rub2:[[-6.4,-8.6,-.8,-10.8],[6.4,-9.4,.2,-12.2]],
 cheeks:pair([-7.6,-10.2,-7.4,-15.6]),
 lounge:pair([-12.4,-21.6,-7.2,-27.0,1])};
ARM.point=[ARM.hips[0],[7.6,-14.2,9.8,-18.6]];ARM.chin=[ARM.hips[0],[6.8,-9.0,2.6,-13.0]];ARM.gun=[ARM.hips[0],[7.8,-11.6,11.6,-11.8]];
ARM.wave=[ARM.rest[0],[7.4,-14.6,9.0,-18.6]];
const LEG={stand:pair([-2.8,-2.2,-3.0,-.4,0]),hang:pair([-2.6,-2.0,-2.4,.2,40]),crouch:pair([-4.2,-2.6,-3.2,-.4,0]),
 spring:pair([-2.4,-2.0,-1.8,.6,50]),tuck:pair([-4.4,-5.2,-2.8,-3.6,20]),
 stepL:[[-3.6,-2.8,-4.2,-1.4,10],[2.8,-2.2,2.4,-.4,0]],stepR:[[-2.8,-2.2,-2.4,-.4,0],[3.6,-2.8,4.2,-1.4,10]],
 kickL:[[-5.0,-3.4,-7.6,-2.6,-30],[2.8,-2.2,3.0,-.4,0]],kickR:[[-2.8,-2.2,-3.0,-.4,0],[5.0,-3.4,7.6,-2.6,-30]],
 cross:[[-1.6,-2.4,1.2,-.4,0],[2.8,-2.2,3.6,-.4,0]],tap:[[-2.8,-2.2,-3.0,-.4,0],[4.2,-2.8,4.8,-1.6,-35]],
 trail:[[-3.4,-2.8,-4.6,-.6,60],[1.6,-2.6,.4,-.2,60]]};
const MID={rest:pair([-6.0,-6.8]),out:pair([-7.0,-8.8]),up:pair([-6.8,-10.6]),tuck:pair([-5.2,-6.0]),down:pair([-5.6,-5.4]),
 swayL:[[-6.8,-10.4],[5.6,-5.6]],swayR:[[-5.6,-5.6],[6.8,-10.4]]};

/* ---------- the frames ---------- */
const F={},def=(k,o)=>{F[k]=o;};
const HV={legs:LEG.hang,mids:MID.down,arms:ARM.lounge};
/* idle: lounging in the air, hands behind his head, a smirk, looking about like he owns the place */
def('hov0',{...HV,y:-4,wings:'buzz0',mouth:'smirk',brows:['flat','up']});
def('hov1',{...HV,y:-5,wings:'buzz1',mouth:'smirk',brows:['flat','up']});
def('hovB',{...HV,y:-5,wings:'buzz1',mouth:'smirk',eyes:['closed','closed'],brows:['flat','up']});
def('hovL',{...HV,y:-4,wings:'buzz0',mouth:'smirk',look:[-1,0],brows:['up','flat'],tilt:-4});
def('hovR',{...HV,y:-5,wings:'buzz1',mouth:'smirk',look:[1,0],brows:['flat','up'],tilt:4});
/* talking: one hand on his hip, the other doing the talking */
const TKA=[ARM.hips[0],[8.4,-12.0,11.4,-14.2]],TKB=[ARM.hips[0],[8.6,-13.4,11.0,-17.0]];
def('tk0',{arms:TKA,mouth:'talkA',tilt:-5,brows:['up','flat']});
def('tk1',{arms:TKB,mouth:'talkB',tilt:-5,brows:['up','flat']});
def('tk2',{arms:TKA,mouth:'smirk',tilt:-5,brows:['flat','flat']});
def('tk3',{arms:TKB,mouth:'grin2',tilt:-3,look:[.6,-.3],brows:['up','up']});
/* tip: taps the side of his nose (between you and me), then the idea */
def('tip0',{arms:[ARM.hips[0],[9.6,-14.0,2.6,-19.0]],mouth:'smirk',eyes:['open','happy'],brows:['up','down'],tilt:6});
def('tip1',{wings:'up',arms:ARM.point,mouth:'grin2',eyes:['star','star'],brows:['up','up'],ant:'boing',y:-1});
def('tip2',{arms:ARM.point,mouth:'talkA',look:[.4,-.4],brows:['up','flat']});
/* wink and finger gun, held a beat */
def('wk0',{arms:ARM.hips,mouth:'smirk',brows:['up','down'],look:[.3,0]});
def('wk1',{arms:ARM.gun,mouth:'grin2',eyes:['open','happy'],brows:['up','down'],tilt:8});
def('wk2',{wings:'flat',arms:ARM.gun,mouth:'cheek',eyes:['open','happy'],brows:['up','down'],tilt:8});
/* scheming: rubs his hands, brows down, a sideways look */
def('rb0',{arms:ARM.rub0,mouth:'smirk',eyes:['half','half'],look:[-.8,0],brows:['down','down']});
def('rb1',{arms:ARM.rub1,mouth:'smirk',eyes:['half','half'],look:[-.8,0],brows:['down','down']});
def('rb2',{arms:ARM.rub2,mouth:'grin2',eyes:['half','half'],look:[-.8,0],brows:['down','down'],tilt:-4});
/* smug: arms crossed, one brow up, not even looking at you */
def('sm0',{arms:ARM.cross,mouth:'smirk',eyes:['half','half'],look:[.8,0],tilt:-8,brows:['flat','up']});
def('sm1',{arms:ARM.cross,mouth:'smirk',eyes:['half','half'],look:[.8,0],tilt:-8,brows:['flat','up'],ant:'boing'});
def('sm2',{arms:ARM.cross,mouth:'cheek',eyes:['open','half'],look:[-.4,0],tilt:-8,brows:['up','up']});
/* laugh: at you, slapping his knee */
const KS0=[8.6,-9.0,8.8,-3.4],KS1=[9.0,-11.6,11.4,-9.8];
def('lf0',{wings:'flat',arms:[ARM.belly[0],KS0],mouth:'laugh',eyes:['happy','happy'],brows:['up','up'],tilt:-9,y:-.4});
def('lf1',{arms:[ARM.belly[0],KS1],mouth:'laugh',eyes:['happy','happy'],brows:['up','up'],tilt:-4,y:.4,x:1});
def('lf2',{wings:'flat',arms:[ARM.belly[0],KS0],mouth:'grin2',eyes:['happy','happy'],brows:['up','up'],tilt:-9,y:-.4,x:-1});
/* raspberry: thumbs in his ears, waving his mitts */
const EAR0=pair([-10.6,-17.6,-10.4,-22.4]),EAR1=pair([-10.8,-18.6,-11.4,-24.0]);
def('rs0',{arms:EAR0,mouth:'tongue',eyes:['happy','happy'],brows:['up','up'],tilt:-7});
def('rs1',{wings:'flat',arms:EAR1,mouth:'tongue',eyes:['happy','happy'],brows:['up','up'],tilt:7});
/* shrug: she'll be right */
def('sh0',{arms:ARM.shrug,mids:MID.down,mouth:'flat',eyes:['half','half'],look:[0,-.6],brows:['up','up']});
def('sh1',{arms:pair([-8.4,-10.4,-12.0,-13.4]),mids:MID.down,mouth:'smirk',eyes:['half','half'],look:[.8,0],tilt:-7,y:-.6,brows:['flat','up']});
/* backflip, then a cocky landing: hand on hip, finger gun, wink */
def('bf0',{legs:LEG.crouch,arms:ARM.tuck,mids:MID.tuck,mouth:'smirk',y:1,eyes:['half','half'],look:[0,-.4],brows:['down','down']});
def('bf1',{wings:'up',legs:LEG.spring,arms:ARM.up,mids:MID.up,mouth:'grin2',y:-4,brows:['up','up']});
const tuckO={wings:'fold',legs:LEG.tuck,arms:ARM.tuck,mids:MID.tuck,mouth:'grin2',eyes:['happy','happy'],brows:['up','up']};
[[45,-10],[90,-13],[135,-15],[180,-15],[225,-13],[270,-11],[315,-7]].forEach(([r,y],k)=>def('bft'+k,{...tuckO,rot:-r,y}));
def('bf2',{wings:'up',legs:LEG.crouch,arms:ARM.out,mids:MID.out,mouth:'grin2',y:1,brows:['up','up']});
def('bf3',{arms:ARM.gun,mouth:'grin2',eyes:['open','happy'],brows:['up','down'],tilt:8});
/* dance: a bit of swagger */
def('dc0',{wings:'buzz0',legs:LEG.stepL,arms:[ARM.up[0],ARM.hips[1]],mids:MID.swayR,mouth:'grin2',tilt:-10,x:-1,eyes:['happy','happy'],brows:['up','up']});
def('dc1',{wings:'buzz1',arms:ARM.out,mouth:'smirk',y:-1,brows:['flat','up'],look:[.6,0]});
def('dc2',{wings:'buzz0',legs:LEG.stepR,arms:[ARM.hips[0],ARM.up[1]],mids:MID.swayL,mouth:'grin2',tilt:10,x:1,eyes:['happy','happy'],brows:['up','up']});
def('dc3',{wings:'buzz1',arms:ARM.up,mids:MID.out,mouth:'laugh',y:-1,eyes:['happy','happy'],brows:['up','up']});
def('dc4',{wings:'buzz0',legs:LEG.kickL,arms:ARM.hips,mids:MID.out,mouth:'cheek',tilt:-8,y:-.4,look:[-1,0],brows:['up','down']});
def('dc5',{wings:'buzz1',legs:LEG.kickR,arms:ARM.hips,mids:MID.out,mouth:'cheek',tilt:8,y:-.4,look:[1,0],brows:['down','up']});
/* slurp: helps himself to the juice */
def('sl0',{arms:[ARM.hips[0],[6.8,-9.4,3.0,-12.6]],mouth:'smirk',look:[.5,.6],brows:['flat','up']});
def('sl1',{arms:[ARM.hips[0],[6.4,-9.8,1.8,-13.4]],mouth:'tongue',eyes:['happy','happy'],brows:['up','up'],tilt:-3});
def('sl2',{wings:'flat',arms:ARM.belly,mouth:'smirk',eyes:['half','half'],brows:['flat','flat'],tilt:-7});
/* worried: the pile near the line */
def('wr0',{arms:ARM.cheeks,mouth:'o',eyes:['wide','wide'],look:[0,.8],sweat:1,ant:'droop',brows:['worry','worry']});
def('wr1',{wings:'buzz0',arms:pair([-7.8,-10.6,-7.6,-16.0]),mouth:'shout',eyes:['wide','wide'],look:[0,.8],sweat:1,ant:'droop',y:-.5,brows:['worry','worry']});
/* zoom: buzzes in like he owns the place */
def('zm0',{wings:'buzz0',rot:20,legs:LEG.trail,mids:MID.tuck,arms:[ARM.rest[0],[7.8,-12.4,11.4,-13.4]],mouth:'grin2',look:[1,0],brows:['down','down']});
def('zm1',{wings:'buzz1',rot:20,y:-.6,legs:LEG.trail,mids:MID.tuck,arms:[ARM.rest[0],[7.8,-12.4,11.4,-13.4]],mouth:'grin2',look:[1,0],brows:['down','down']});
/* top hat set (only in certain places) */
const H0={tilt:12,dx:.4},LIFT={tilt:-6,lift:5,dx:2.2};
def('ht0',{...HV,y:-4,wings:'buzz0',arms:ARM.hips,mouth:'smirk',hat:H0,eyes:['half','open'],tilt:-3,brows:['flat','up']});
def('ht1',{...HV,y:-5,wings:'buzz1',arms:ARM.hips,mouth:'smirk',hat:H0,eyes:['half','open'],tilt:-3,brows:['flat','up']});
const HANDUP=[11.6,-20.0,8.2,-33.4],HANDON=[11.4,-18.8,7.8,-29.6];
def('tp0',{arms:[ARM.hips[0],HANDON],mouth:'smirk',hat:{tilt:10,dx:.2},brows:['flat','up']});
def('tp1',{arms:[ARM.hips[0],HANDUP],mouth:'grin2',hat:LIFT,ant:'boing',eyes:['happy','happy'],brows:['up','up']});
def('tp2',{wings:'flat',arms:[[-7.2,-8.6,-3.0,-6.2],[8.6,-15.6,11.6,-18.4]],mids:MID.tuck,mouth:'grin2',eyes:['closed','closed'],tilt:-14,x:-1,y:1,rot:16,hat:{at:[11.2,-20.2,-30]},ant:'boing',brows:['up','up']});
def('tp3',{arms:[ARM.hips[0],HANDUP],mouth:'cheek',hat:LIFT,ant:'boing',eyes:['open','happy'],brows:['up','down']});
const CN=(hx,hy,a,cs)=>{const r=rad(a),L=9;return[hx+Math.sin(r)*L*.45,hy+Math.cos(r)*L*.45,hx-Math.sin(r)*L*.55,hy-Math.cos(r)*L*.55,cs];};
def('cd0',{arms:[ARM.hips[0],[8.0,-9.8,10.0,-7.6]],mouth:'smirk',hat:H0,cane:CN(10.0,-7.6,-12,1),tilt:-4,look:[.6,0],brows:['flat','up']});
def('cd1',{legs:LEG.tap,arms:[ARM.hips[0],[8.2,-11.0,10.8,-9.6]],mouth:'grin2',hat:H0,cane:CN(10.8,-9.6,-30,1),tilt:4,y:-.6,eyes:['happy','happy'],brows:['up','up']});
def('cd2',{wings:'buzz0',legs:LEG.cross,arms:[ARM.out[0],[8.0,-9.8,10.0,-7.6]],mids:MID.out,mouth:'cheek',hat:H0,cane:CN(10.0,-7.6,8,1),tilt:-8,x:1,look:[-.6,0],brows:['up','down']});
def('cd3',{wings:'buzz1',legs:LEG.kickR,arms:[ARM.out[0],[8.4,-13.4,11.6,-15.6]],mids:MID.up,mouth:'laugh',hat:H0,cane:CN(11.6,-15.6,-60,1),tilt:6,y:-1.2,eyes:['happy','happy'],brows:['up','up']});
def('hx0',{arms:[ARM.hips[0],HANDUP],mouth:'smirk',hat:{tilt:0,lift:5,dx:2.2},ant:'boing',look:[0,-.6],brows:['up','down']});
def('hx1',{wings:'up',arms:[ARM.hips[0],ARM.up[1]],mouth:'o',hat:{at:[3,-38,40]},look:[.3,-1],ant:'boing',brows:['up','up']});
def('hx2',{arms:[ARM.hips[0],ARM.rest[1]],mouth:'smirk',hat:{at:[1.6,-44,150]},look:[.1,-1],ant:'boing',brows:['flat','up']});
def('hx3',{arms:ARM.hips,mouth:'smirk',hat:{at:[1,-42.5,250]},look:[0,-1],ant:'boing',brows:['flat','up']});
def('hx4',{arms:ARM.hips,mouth:'grin2',hat:{at:[.7,-37,340]},look:[0,-1],ant:'boing',brows:['up','up']});
def('hx5',{wings:'flat',legs:LEG.crouch,arms:ARM.hips,mouth:'grin2',hat:{tilt:6,dx:.4},y:1,eyes:['closed','closed'],brows:['up','up']});
def('hx6',{arms:ARM.gun,mouth:'grin2',hat:H0,eyes:['open','happy'],tilt:8,brows:['up','down']});

const A={
 idle:{f:['hov0','hov1','hov0','hov1','hovL','hov1','hov0','hovR','hov0','hovB','hov0','hov1'],ms:90,loop:1,d:'Lounges in the air, hands behind his head, looks about'},
 talk:{f:['tk0','tk1','tk0','tk2','tk1','tk0','tk3','tk2'],ms:110,loop:1,d:'Talking, one hand on his hip, the other doing the talking'},
 tip:{f:['tip0','tip0','tip1','tip2','tip1','tip2'],ms:[400,400,160,200,160,600],loop:0,d:'A tip: taps his nose with a wink, then the idea'},
 wink:{f:['wk0','wk1','wk2','wk1'],ms:[350,180,700,400],loop:0,d:'Wink and finger gun, held a beat'},
 scheme:{f:['rb0','rb1','rb2','rb1','rb0','rb1','rb2','rb1'],ms:120,loop:1,d:'Rubs his hands, like a real fly'},
 smug:{f:['sm0','sm0','sm1','sm0','sm2','sm0'],ms:[500,400,120,400,500,500],loop:1,d:'Arms crossed, brow up, looking away, then a glance with his tongue out'},
 laugh:{f:['lf0','lf1','lf2','lf1'],ms:110,loop:1,d:'Laughs at you, slapping his knee'},
 raspberry:{f:['rs0','rs1'],ms:180,loop:1,d:'Thumbs in his ears, blowing a raspberry'},
 shrug:{f:['sh0','sh1','sh1','sh0'],ms:[200,700,200,300],loop:0,d:'She\'ll be right'},
 backflip:{f:['bf0','bf1','bft0','bft1','bft2','bft3','bft4','bft5','bft6','bf2','bf3'],ms:[240,90,70,70,70,70,70,70,80,160,900],loop:0,d:'Backflip, then lands it with a wink and a finger gun'},
 dance:{f:['dc0','dc1','dc2','dc3','dc4','dc5','dc4','dc5'],ms:150,loop:1,d:'Six-legged shuffle'},
 slurp:{f:['sl0','sl1','sl0','sl1','sl2'],ms:[300,220,180,260,600],loop:0,d:'Helps himself to the fruit juice'},
 worried:{f:['wr0','wr1'],ms:160,loop:1,d:'Pile near the line'},
 zoom:{f:['zm0','zm1'],ms:50,loop:1,move:1,d:'Buzzes in from the side'},
 hatIdle:{f:['ht0','ht1'],ms:90,loop:1,hat:1,d:'Top hat: hovers'},
 hatTip:{f:['ht0','tp0','tp1','tp2','tp2','tp3','tp0','ht1'],ms:[200,200,300,250,400,350,200,300],loop:0,hat:1,d:'Top hat: tips it and bows'},
 caneDance:{f:['cd0','cd1','cd2','cd3','cd2','cd1'],ms:160,loop:1,hat:1,d:'Top hat: soft-shoe with a cane'},
 hatToss:{f:['hx0','hx1','hx2','hx3','hx4','hx5','hx6'],ms:[250,110,110,110,110,200,600],loop:0,hat:1,d:'Top hat: tosses it and catches it on his head'},
};
let cache={},bk={};
function cells(k){return cache[k]||(cache[k]=pose(F[k]));}
function bake(k){if(bk[k])return bk[k];const g=cells(k),cv=document.createElement('canvas');cv.width=g.w;cv.height=g.h;const x=cv.getContext('2d'),im=x.createImageData(g.w,g.h);
 for(let n=0;n<g.c.length;n++){const col=g.c[n];if(!col)continue;im.data[n*4]=parseInt(col.slice(1,3),16);im.data[n*4+1]=parseInt(col.slice(3,5),16);im.data[n*4+2]=parseInt(col.slice(5,7),16);im.data[n*4+3]=255;}
 x.putImageData(im,0,0);return bk[k]=cv;}
function draw(ctx,k,x,y,px){const c=bake(k);ctx.imageSmoothingEnabled=false;ctx.drawImage(c,Math.round(x-OX*px),Math.round(y-OY*px),W*px,H*px);}
const FLY={cells,bake,draw,pose,A,F,FRAMES:Object.keys(F),W,H,OX,OY,ARM,LEG,MID,v:2,PALS,pal:()=>PALK,setPal:k=>{if(PALS[k]&&k!==PALK){setPal(k);cache={};bk={};}}};
if(typeof module!=='undefined')module.exports=FLY;else root.FLY=FLY;
})(typeof window!=='undefined'?window:globalThis);
