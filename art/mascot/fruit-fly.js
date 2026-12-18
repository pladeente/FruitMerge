/* Overripe mascot: the Queensland fruit fly (art only, nothing here touches the game yet; see fruit-fly-notes.md).
   A native fruit fly (Bactrocera tryoni) drawn as a cheeky little show-off: rusty red-brown body, the real fly's
   yellow shoulder spots and side stripes, banded abdomen, big red eyes, two black face spots, clear wings with a
   brown leading-edge band. He buzzes in to give tips at Ripeness 1, and in certain places wears a top hat.

   How it is drawn: every pose is its own set of parameters, and every frame is built cell by cell from shaded parts
   (discs, limbs, wing blades, hat), lit from the upper left with an ordered (Bayer) dither between shades and a dark
   outline drawn round each part, so a limb over the body keeps its line. A whole-figure turn (the backflip) turns
   the geometry before it becomes cells, so every frame is clean pixel art, never a rotated or squashed sprite.

   Grid: W x H cells, feet anchor at (OX, OY). One cell = one boss cell (fxBP, about 4px) or a coach cell (3px).
   API:
     FLY.cells(key)  -> {w,h,ox,oy,c:Array of '#rrggbb'|0}   a named frame (built once, cached)
     FLY.bake(key)   -> canvas at one pixel a cell (browser only), cached
     FLY.draw(ctx,key,x,y,px)  draws a frame with its feet anchor at x,y, px pixels a cell, smoothing off
     FLY.A           -> animations {name:{f:[key...], ms:[...]|n, loop:bool, hat:bool, d:'what it is'}}
     FLY.FRAMES      -> every frame key, FLY.pose(o) builds any parameter set directly. */
(function(root){
const W=64,H=92,OX=32,OY=84,SC=1.25,OUT='#2a1a3a';
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(i,j)=>(BY[((j&3))*4+(i&3)]+.5)/16;
/* ramps, dark to light, from the photo: rusty red-brown body, yellow markings, yellowish-brown legs, red eyes */
const RP={
 bod:['#3a1610','#66281a','#923c20','#bb5a2c','#dd8448'],
 abd:['#341410','#5e2418','#88361e','#b0522a','#d27840'],
 yel:['#8a5a0e','#c98e14','#f2bd2a','#ffe27a'],
 leg:['#5a3214','#8a5624','#bd8a44','#e6b872'],
 leg2:['#3e220e','#6a4019','#966a32','#c09454'],
 face:['#7a4418','#a8642a','#cf8a46','#eeb270'],
 eye:['#4a0812','#86121f','#c82a2a','#f05a3c','#ff9a6a'],
 hat:['#121019','#221d2e','#37304a','#565072'],
 hb:['#8a1a28','#c42a3e','#f2505e'],
 cane:['#16121e','#2a2436','#4a4262'],
};
const WG=['#7fa8c2','#aed2e4','#d6ecf6','#f4fbff'],BAND=['#4a2614','#6c3a1c','#8e5428'],TEETH='#fff6e0',MOUTH='#2a0e14',TNG='#ff6b8a',TNG2='#c9405e',GL='#fffaf0',PUP='#24040a',SPOT='#1a1018';
const L3=(()=>{const x=-.5,y=-.62,z=.6,n=Math.hypot(x,y,z);return[x/n,y/n,z/n];})();
const clamp=(v,a,b)=>v<a?a:v>b?b:v,rad=d=>d*Math.PI/180;
function rot(x,y,a){const c=Math.cos(a),s=Math.sin(a);return[x*c-y*s,x*s+y*c];}
/* shade a ramp: v 0..1 lit value, dithered between steps */
function sh(r,v,i,j){const n=r.length,t=v*n+(by(i,j)-.5)*.9;return r[clamp(Math.floor(t),0,n-1)];}
/* lit value of a unit-sphere normal (u,v) given in screen space */
function lit(u,v){const z=Math.sqrt(Math.max(0,1-u*u-v*v));return clamp(.1+.95*Math.max(0,u*L3[0]+v*L3[1]+z*L3[2]),0,1);}

/* ---------- primitives: each returns null (miss) or a colour for a model-space point ---------- */
/* T is the figure transform; a prim tests a MODEL point (mx,my) and gets screen-space normals through T.n */
function E(cx,cy,rx,ry,a,m){a=a||0;return(mx,my,T,i,j)=>{const[dx,dy]=rot(mx-cx,my-cy,-a),u=dx/rx,v=dy/ry,d=u*u+v*v;if(d>1)return null;
 const[nu,nv]=T.n(...rot(u,v,a));return m(nu,nv,u,v,i,j,lit(nu,nv));};}
function C(x1,y1,x2,y2,r,m){return(mx,my,T,i,j)=>{const ex=x2-x1,ey=y2-y1,L=ex*ex+ey*ey||1e-9,t=clamp(((mx-x1)*ex+(my-y1)*ey)/L,0,1),px=x1+ex*t,py=y1+ey*t,ox=(mx-px)/r,oy=(my-py)/r;
 if(ox*ox+oy*oy>1)return null;const[nu,nv]=T.n(ox,oy);return m(nu,nv,ox,oy,i,j,lit(nu,nv),t);};}
/* a box centred on (cx,cy), half sizes hw,hh, turned by a, shaded as an upright cylinder (u across) */
function B(cx,cy,hw,hh,a,m){a=a||0;return(mx,my,T,i,j)=>{const[dx,dy]=rot(mx-cx,my-cy,-a),u=dx/hw,v=dy/hh;if(Math.abs(u)>1||Math.abs(v)>1)return null;
 const[nu,nv]=T.n(...rot(u*.95,-.25,a));return m(nu,nv,u,v,i,j,lit(nu,nv));};}
/* a polygon (model points), flat lit by f */
function Pg(pts,m){return(mx,my,T,i,j)=>{let c=false;for(let k=0,q=pts.length-1;k<pts.length;q=k++){const[xa,ya]=pts[k],[xb,yb]=pts[q];
 if((ya>my)!==(yb>my)&&mx<(xb-xa)*(my-ya)/(yb-ya)+xa)c=!c;}return c?m(mx,my,i,j):null;};}
const ramp=r=>(nu,nv,u,v,i,j,l)=>sh(r,l,i,j),flat=col=>()=>col;

/* ---------- the figure ---------- */
/* a part: prims drawn in order (later wins), one id, outlined. o.ol false = no outline (details painted inside a part) */
function build(parts,T){
 const n=W*H,c=new Array(n).fill(0),id=new Uint16Array(n);let pid=0;
 for(const P of parts){pid++;const cells=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const[mx,my]=T.inv(x+.5-OX,y+.5-OY);let col=null;
   for(const pr of P.p){const r=pr(mx,my,T,x,y);if(r)col=r;}
   if(col){if(P.only&&!c[y*W+x])continue;const k=y*W+x;c[k]=col;id[k]=pid;cells.push(k);}}
  if(P.ol===false)continue;
  for(const k of cells){const x=k%W;for(const d of[1,-1,W,-W]){const q=k+d;if(q<0||q>=n||(d===1&&x===W-1)||(d===-1&&x===0))continue;
   if(id[q]===pid||id[q]===65535)continue;c[q]=OUT;id[q]=65535;}}}
 /* clean: an outline cell with no filled (non-outline) 4-neighbour is a stray, drop it */
 for(let k=0;k<n;k++)if(id[k]===65535){const x=k%W;let ok=0;for(const d of[1,-1,W,-W]){const q=k+d;if(q<0||q>=n||(d===1&&x===W-1)||(d===-1&&x===0))continue;if(c[q]&&id[q]!==65535)ok=1;}if(!ok){c[k]=0;id[k]=0;}}
 return{w:W,h:H,ox:OX,oy:OY,c};}

function xf(o){const tx=(o.x||0)*SC,ty=(o.y||0)*SC,a=rad(o.rot||0),px=0,py=-21,s=o.flip?-1:1;
 return{inv:(sx,sy)=>{let[x,y]=[sx-tx-px*SC,sy-ty-py*SC];[x,y]=rot(x,y,-a);return[x*s/SC+px,y/SC+py];},n:(u,v)=>rot(u*s,v,a)};}

/* the wing blade: from its root, pointing at angle th (deg, 0 = straight out, - = up), length L, half width w */
function wing(side,th,L,w){const rx=side*3.4,ry=-22.6,a=rad(side>0?th:180-th),cx=rx+Math.cos(a)*L*.5,cy=ry+Math.sin(a)*L*.5;
 const lead=side>0?-1:1;/* the leading edge is the upper edge whichever side */
 return E(cx,cy,L*.5,w,a,(nu,nv,u,v,i,j,l)=>{const vv=v*lead;
  if(vv<-.42&&u>-.75)return sh(BAND,.3+.7*l,i,j);            /* brown costal band along the front edge */
  if(u<-.55&&vv>.25&&u>-.95)return sh(BAND,.4+.5*l,i,j);      /* the dark streak at the base, behind */
  if(Math.abs(vv-.08)<.09&&u>-.6&&u<.85)return WG[1];          /* veins */
  if(Math.abs(vv+.12-.4*u*u)<.08&&u>-.2&&u<.8)return WG[1];
  return sh(WG,.45+.55*l,i,j);});}

/* eye: state open|half|closed|happy|squint|wide|star, look [-1..1,-1..1] */
function eye(side,cx,cy,a,st,look){const rx=3.75,ry=4.4,lk=look||[0,0];
 return E(cx,cy,rx,ry,a,(nu,nv,u,v,i,j,l)=>{
  const lidc=sh(RP.face,.35+.6*l,i,j);
  if(st==='closed'){if(Math.abs(v-(.1+.35*u*u))<.17)return OUT;return lidc;}
  if(st==='happy'){if(Math.abs(v-(.25-.55*(1-u*u)))<.17&&Math.abs(u)<.85)return OUT;return lidc;}
  const half=st==='half',lid=half?-.12+.22*side*u:(st==='low'?.25:-2);
  if(v<lid){if(v>lid-.2)return OUT;return lidc;}
  /* pupil and glint */
  const pr=st==='wide'?.26:.36,pu=lk[0]*.38,pv=(half?.32:0)+lk[1]*.3,du=(u-pu)/pr,dv=(v-pv)/(pr*1.15);
  if(du*du+dv*dv<=1){if(du<-.2&&dv<-.25&&du>-.9)return GL;return PUP;}
  if(!half&&st!=='low'&&u<-.32&&u>-.62&&v<-.38&&v>-.75)return GL;   /* the big shine, upper left */
  /* compound eye: a facet speckle on the mid tones, a green sheen band low down */
  const col=sh(RP.eye,.15+.85*l,i,j);
  if((i*3+j*5)%7===0&&l>.3&&l<.85)return RP.eye[1];
  return col;});}

/* mouth shapes, painted onto the face with no outline. cx,cy is the mouth centre, a the head turn */
function mouth(m,cx,cy,a){const P=[];const at=(fn)=>(mx,my,T,i,j)=>{const[x,y]=rot(mx-cx,my-cy,-a);return fn(x,y,i,j);};
 const line=(fx,x0,x1,th=.55)=>at((x,y)=>x>=x0&&x<=x1&&Math.abs(y-fx(x))<th?OUT:null);
 if(m==='smile')P.push(line(x=>.35-.12*x*x,-2.7,2.7));
 else if(m==='smirk')P.push(line(x=>.25-.2*x-.06*x*x,-2.4,2.8));
 else if(m==='flat')P.push(line(()=>0,-1.6,1.6));
 else if(m==='grin'||m==='laugh'||m==='talkA'||m==='o'||m==='talkB'||m==='shout'){
  const sz={grin:[3.2,2.0,-.6],laugh:[3.2,3.0,-.8],talkA:[2.2,1.9,-.5],talkB:[1.8,1.1,-.3],o:[1.2,1.6,-.4],shout:[2.4,2.8,-.9]}[m];
  P.push(at((x,y,i,j)=>{const[hw,hh,top]=sz;let inside;
   if(m==='o'||m==='shout'){const u=x/hw,v=(y-top-hh*.5)/(hh*.55);inside=u*u+v*v<=1;if(!inside)return null;}
   else{if(Math.abs(x)>hw||y<top-.5)return null;const bot=top+hh*(1-(x/hw)*(x/hw));if(y>bot+.3)return null;inside=true;}
   const yy=y-top;if((m==='grin'||m==='laugh')&&yy<.7&&Math.abs(x)<hw-.6)return TEETH;
   if(m!=='talkB'&&yy>hh*.55&&Math.abs(x)<hw*.6)return TNG;return MOUTH;}));}
 else if(m==='tongue'){P.push(line(x=>.1-.09*x*x,-2.6,2.6));P.push(at((x,y)=>{const u=x/1.25,v=(y-1.2)/1.5;if(u*u+v*v>1||y<-.1)return null;return Math.abs(x)<.35&&y>.5?TNG2:TNG;}));}
 return P;}

/* the top hat in its own frame: base centre (bx,by) on the head, turned by a (rad). parts list */
function hat(bx,by,a,o){o=o||{};const at=(x,y)=>{const[rx,ry]=rot(x,y,a);return[bx+rx,by+ry];};const[c1x,c1y]=at(0,-4.6),[brx,bry]=at(0,0),[tx,ty]=at(0,-9.2),[bx2,by2]=at(0,-2.5);
 return[{p:[B(c1x,c1y,4.3,4.6,a,(nu,nv,u,v,i,j,l)=>sh(RP.hat,.15+.85*lit(nu*.9,-.2),i,j)),E(tx,ty,4.3,1.0,a,ramp(RP.hat)),B(bx2,by2,4.35,.9,a,(nu,nv,u,v,i,j,l)=>sh(RP.hb,.2+.8*l,i,j))]},
  {p:[E(brx,bry,7.2,1.35,a,(nu,nv,u,v,i,j,l)=>sh(RP.hat,.2+.6*l,i,j))]}];}

/* the cane: a shaft from (x1,y1) to the crook end (x2,y2), the crook bending to side cs */
function cane(x1,y1,x2,y2,cs){const P=[C(x1,y1,x2,y2,.75,ramp(RP.cane))];const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=-uy*cs,ny=ux*cs;let px=x2,py=y2;
 for(let k=1;k<=6;k++){const t=k/6*Math.PI,cx=x2+nx*1.6,cy=y2+ny*1.6,qx=cx-nx*1.6*Math.cos(t)+ux*1.6*Math.sin(t),qy=cy-ny*1.6*Math.cos(t)+uy*1.6*Math.sin(t);P.push(C(px,py,qx,qy,.75,ramp(RP.cane)));px=qx;py=qy;}
 P.push(E(x1-ux*.2,y1-uy*.2,.8,.8,0,()=>'#e8e0f0'));return{p:P};}

/* limbs: a two-segment leg or arm with a foot or a mitt */
function limb(r,a,b,c,r1,r2,end){const P=[C(a[0],a[1],b[0],b[1],r1,ramp(r)),C(b[0],b[1],c[0],c[1],r2,ramp(r))];if(end)P.push(end);return{p:P};}
const foot=(x,y,s,ang)=>E(x+s*.9,y,1.9,.95,rad(ang||0)*s,ramp(RP.leg)),mitt=(x,y)=>E(x,y,1.35,1.25,0,ramp(RP.leg));

/* ---------- the pose builder ----------
   o: x,y,rot,flip  wings:[thL,thR] or 'buzz0'|'buzz1'|'rest'|'fold'  eyes:[stL,stR] look:[x,y]  mouth  tilt (deg, head)
   ant: 'up'|'boing'|'droop'|'none'  arms:[[ex,ey,hx,hy,back?],[...]]  mids:[[kx,ky,fx,fy],[...]]  legs:[[kx,ky,fx,fy,footAng],[...]]
   hat:null|{tilt,lift} (on the head)|{at:[x,y,deg]} (free)  cane:[x1,y1,x2,y2,side]  sweat, blush */
const WP={buzz0:[-38,-38],buzz1:[2,2],rest:[-18,-18],fold:[62,62],up:[-62,-62],flat:[-8,-8]};
function pose(o){
 const parts=[],tilt=rad(o.tilt||0),hx=0,hy=-26,ht=(x,y)=>{const[rx,ry]=rot(x-hx,y-hy,tilt);return[hx+rx,hy+ry];};
 const wv=typeof o.wings==='string'?WP[o.wings]:(o.wings||WP.rest);
 /* wings first, behind everything */
 parts.push({p:[wing(-1,wv[0],15.5,3.5)]});parts.push({p:[wing(1,wv[1],15.5,3.5)]});
 const arms=o.arms||ARM.rest,legs=o.legs||LEG.stand,mids=o.mids||MID.rest;
 for(let s=0;s<2;s++){const A=arms[s];if(A&&A[4])parts.push(limb(RP.leg2,[s?5.4:-5.4,-22.3],[A[0],A[1]],[A[2],A[3]],1.05,.9,mitt(A[2],A[3])));}
 /* hind legs from the thorax's lower sides, round the abdomen to the feet */
 for(let s=0;s<2;s++){const Lg=legs[s],sg=s?1:-1;parts.push(limb(RP.leg,[sg*4.4,-16.5],[Lg[0],Lg[1]],[Lg[2],Lg[3]],1.1,.9,foot(Lg[2],Lg[3],sg,Lg[4])));}
 /* abdomen: banded, a dark mid line, the pointed tip */
 parts.push({p:[E(0,-5.7,1.9,1.9,0,ramp(RP.abd)),E(0,-11.6,5.5,6.4,0,(nu,nv,u,v,i,j,l)=>{const my=-11.6+v*6.4;
  if((my>-14.2&&my<-13.2)||(my>-10.4&&my<-9.4)||(my>-7.2&&my<-6.4))return sh(RP.abd,l*.55,i,j);
  if(Math.abs(u)<.12&&v>-.6&&v<.75)return sh(RP.abd,l*.6,i,j);return sh(RP.abd,l,i,j);})]});
 for(let s=0;s<2;s++){const M=mids[s],sg=s?1:-1;if(M)parts.push(limb(RP.leg2,[sg*5.4,-18.6],[M[0],M[1]],[M[2],M[3]],.9,.8,E(M[2],M[3],1.05,1.05,0,ramp(RP.leg2))));}
 /* thorax: red-brown, yellow shoulder spots and side stripes */
 parts.push({p:[E(0,-20.8,6.4,5.0,0,(nu,nv,u,v,i,j,l)=>{const mx=u*6.4,my=-20.8+v*5.0;
  if(Math.abs(mx)>3.7&&Math.abs(mx)<5.0&&my>-21.6&&my<-16.4)return sh(RP.yel,.25+.75*l,i,j);
  return sh(RP.bod,l,i,j);}),E(-4.9,-23.4,1.6,1.3,0,(nu,nv,u,v,i,j,l)=>sh(RP.yel,.3+.7*l,i,j)),E(4.9,-23.4,1.6,1.3,0,(nu,nv,u,v,i,j,l)=>sh(RP.yel,.3+.7*l,i,j))]});
 /* head: face between the eyes, antennae, mouth, the two black face spots */
 const[hcx,hcy]=ht(0,-32),ant=o.ant||'up';
 if(ant!=='none'&&!(o.hat&&!o.hat.at&&!(o.hat.lift>5))){const AN={up:[[1.3,-38.4],[2.9,-42]],boing:[[1.5,-38.4],[3.8,-43.8]],droop:[[1.4,-38.4],[3.9,-39.8]]}[ant];
  for(const sg of[-1,1]){const[ax,ay]=ht(sg*AN[0][0],AN[0][1]),[bx,by_]=ht(sg*AN[1][0],AN[1][1]);parts.push({p:[C(ax,ay,bx,by_,.75,ramp(RP.face)),E(bx,by_,1.15,1.15,0,ramp(RP.face))]});
   const[ex,ey]=ht(sg*(AN[1][0]+1.4),AN[1][1]-1.6);parts.push({p:[C(bx,by_,ex,ey,.52,flat(OUT))],ol:false});}}
 parts.push({p:[E(hcx,hcy,8.8,7.3,tilt,(nu,nv,u,v,i,j,l)=>sh(RP.face,l,i,j))]});
 const fp=[];for(const sg of[-1,1]){const[sx,sy]=ht(sg*3.3,-28.6);fp.push(E(sx,sy,.6,.5,0,flat(SPOT)));}parts.push({p:fp,ol:false});
 const[mx_,my_]=ht(o.mx||0,-27.6);const mp=mouth(o.mouth||'smile',mx_,my_,tilt);if(mp.length)parts.push({p:mp,ol:false,only:1});
 const ey=o.eyes||['open','open'];for(let s=0;s<2;s++){const sg=s?1:-1,[ex,eyy]=ht(sg*4.9,-33.6);parts.push({p:[eye(sg,ex,eyy,tilt+sg*rad(-8),ey[s],o.look)]});}
 if(o.blush)for(const sg of[-1,1]){const[bx,by_]=ht(sg*5.4,-28.2);parts.push({p:[E(bx,by_,1.4,.7,0,(nu,nv,u,v,i,j)=>((i+j)&1)?'#ff7a8a':null)],ol:false,only:1});}
 /* hat on the head */
 if(o.hat&&!o.hat.at){const lift=o.hat.lift||0,ha=tilt+rad(o.hat.tilt||0),[bx,by_]=ht(.6+(o.hat.dx||0),-40.2-lift);for(const p of hat(bx,by_,ha))parts.push(p);}
 /* arms in front */
 for(let s=0;s<2;s++){const A=arms[s];if(A&&!A[4])parts.push(limb(RP.leg,[s?5.4:-5.4,-22.3],[A[0],A[1]],[A[2],A[3]],1.05,.9,mitt(A[2],A[3])));}
 if(o.cane)parts.push(cane(...o.cane));
 if(o.hat&&o.hat.at){const[x,y,d]=o.hat.at;for(const p of hat(x,y,rad(d)))parts.push(p);}
 if(o.sweat){const[sx,sy]=ht(9.4,-37);parts.push({p:[E(sx,sy,.9,1.3,0,(nu,nv,u,v,i,j,l)=>l>.7?'#ffffff':'#8fd6ff'),E(sx,sy-1.4,.45,.6,0,()=>'#8fd6ff')]});}
 return build(parts,xf(o));}

/* ---------- limb presets (model coords; feet at y 0, up is negative) ---------- */
const ARM={rest:[[-9.4,-19.6,-9.6,-15.8],[9.4,-19.6,9.6,-15.8]],
 hips:[[-10.2,-20.2,-6.6,-17.2],[10.2,-20.2,6.6,-17.2]],
 wave:[[-9.4,-19.6,-9.6,-15.8],[10.2,-26.4,12.4,-31.6]],wave2:[[-9.4,-19.6,-9.6,-15.8],[11.2,-25.6,14.6,-29.4]],
 point:[[-10.2,-20.2,-6.6,-17.2],[10.8,-26.4,13.4,-32.4]],
 cross:[[-8.8,-18.8,3.4,-20.8],[8.8,-17.2,-3.4,-18.4]],
 clasp:[[-8.8,-18.6,-1.5,-15.2],[8.8,-18.6,1.5,-15.2]],
 rub0:[[-8.6,-18,-1.5,-22.0],[8.6,-18,1.5,-22.0]],rub1:[[-8.6,-18.6,-.4,-23.0],[8.6,-17.4,.8,-21.0]],
 rub2:[[-8.6,-17.4,-.8,-21.0],[8.6,-18.6,.4,-23.0]],
 up:[[-9.6,-27.2,-11.2,-32.8],[9.6,-27.2,11.2,-32.8]],out:[[-10.8,-23.2,-15.6,-24.8],[10.8,-23.2,15.6,-24.8]],
 shrug:[[-10.6,-19.4,-14.8,-22.4],[10.6,-19.4,14.8,-22.4]],belly:[[-9.4,-18,-3.6,-14.4],[9.4,-18,3.6,-14.4]],
 tuck:[[-8.8,-18.4,-5.6,-12.6],[8.8,-18.4,5.6,-12.6]],
 chin:[[-10.2,-20.2,-6.6,-17.2],[8.4,-18.4,3.4,-24.6]],
 gun:[[-10.2,-20.2,-6.6,-17.2],[10.4,-22.6,14.8,-22.8]],
};
const LEG={stand:[[-8.6,-9.4,-6.6,-1.0,0],[8.6,-9.4,6.6,-1.0,0]],
 hang:[[-6.6,-9.6,-5.2,-3.0,40],[6.6,-9.6,5.2,-3.0,40]],
 crouch:[[-9.8,-7.4,-6.4,-1.0,0],[9.8,-7.4,6.4,-1.0,0]],
 tuck:[[-9.6,-14.8,-7.0,-9.4,20],[9.6,-14.8,7.0,-9.4,20]],
 spring:[[-6.4,-9.4,-4.6,-0.4,50],[6.4,-9.4,4.6,-0.4,50]],
 kickL:[[-11.2,-11.6,-14.6,-6.4,-30],[8.6,-9.4,6.6,-1.0,0]],kickR:[[-8.6,-9.4,-6.6,-1.0,0],[11.2,-11.6,14.6,-6.4,-30]],
 stepL:[[-9.6,-10.4,-9.0,-3.0,10],[7.6,-9.4,5.4,-1.0,0]],stepR:[[-7.6,-9.4,-5.4,-1.0,0],[9.6,-10.4,9.0,-3.0,10]],
 cross:[[-6.4,-9.6,3.6,-1.0,0],[8.6,-9.4,6.6,-1.0,0]],
 tap:[[-8.6,-9.4,-6.6,-1.0,0],[9.4,-10.4,8.2,-2.6,-35]],
};
const MID={rest:[[-9.8,-17.2,-11.0,-12.4],[9.8,-17.2,11.0,-12.4]],
 up:[[-10.2,-19.8,-12.6,-23.4],[10.2,-19.8,12.6,-23.4]],out:[[-10.4,-18.4,-13.8,-16.2],[10.4,-18.4,13.8,-16.2]],
 tuck:[[-8.6,-16.4,-8.2,-13.0],[8.6,-16.4,8.2,-13.0]],down:[[-9.0,-16.0,-9.6,-11.0],[9.0,-16.0,9.6,-11.0]],
 swayL:[[-10.4,-19.2,-13.4,-21.6],[9.6,-16.4,10.6,-11.8]],swayR:[[-9.6,-16.4,-10.6,-11.8],[10.4,-19.2,13.4,-21.6]],
};
const mir=A=>A.map(a=>a&&[-a[0],a[1],-a[2],a[3],a[4]]).reverse();

/* ---------- the frames ---------- */
const F={};
const def=(k,o)=>{F[k]=o;};
/* idle hover: wings buzz between two strokes, a one-cell bob, a blink */
def('hov0',{y:-6,wings:'buzz0',legs:LEG.hang,mids:MID.down,arms:ARM.clasp,mouth:'smile'});
def('hov1',{y:-7,wings:'buzz1',legs:LEG.hang,mids:MID.down,arms:ARM.clasp,mouth:'smile'});
def('hovB',{y:-7,wings:'buzz1',legs:LEG.hang,mids:MID.down,arms:ARM.clasp,mouth:'smile',eyes:['closed','closed']});
def('hovL',{y:-6,wings:'buzz0',legs:LEG.hang,mids:MID.down,arms:ARM.clasp,mouth:'smile',look:[-1,0]});
def('hovR',{y:-7,wings:'buzz1',legs:LEG.hang,mids:MID.down,arms:ARM.clasp,mouth:'smile',look:[1,0]});
/* talking: hands on hips, mouth shapes, a cheeky tilt */
def('tk0',{wings:'rest',arms:ARM.hips,mouth:'talkA',tilt:-4});
def('tk1',{wings:'rest',arms:ARM.hips,mouth:'talkB',tilt:-4});
def('tk2',{wings:'rest',arms:ARM.hips,mouth:'smile',tilt:-4});
def('tk3',{wings:'rest',arms:ARM.hips,mouth:'o',tilt:-2,look:[.6,-.4]});
/* tip: points up, wide eyes, "!" */
def('tip0',{wings:'rest',arms:ARM.chin,mouth:'smirk',eyes:['half','half'],look:[.6,-.6],tilt:4});
def('tip1',{wings:'up',arms:ARM.point,mouth:'grin',eyes:['wide','wide'],look:[.4,-.6],ant:'boing',y:-1});
def('tip2',{wings:'rest',arms:ARM.point,mouth:'talkA',look:[.4,-.4]});
/* wink and finger gun */
def('wk0',{wings:'rest',arms:ARM.hips,mouth:'smirk'});
def('wk1',{wings:'rest',arms:ARM.gun,mouth:'grin',eyes:['open','closed'],tilt:6});
def('wk2',{wings:'flat',arms:ARM.gun,mouth:'smirk',eyes:['open','closed'],tilt:6});
/* scheming: rubs his hands like a real fly, eyes half shut */
def('rb0',{wings:'rest',arms:ARM.rub0,mouth:'smirk',eyes:['half','half'],look:[-.6,0]});
def('rb1',{wings:'rest',arms:ARM.rub1,mouth:'smirk',eyes:['half','half'],look:[-.6,0],y:-.2});
def('rb2',{wings:'rest',arms:ARM.rub2,mouth:'grin',eyes:['half','half'],look:[-.6,0]});
/* smug: arms crossed, lids low, a smirk, antenna twitch */
def('sm0',{wings:'rest',arms:ARM.cross,mouth:'smirk',eyes:['half','half'],look:[.5,0],tilt:-6});
def('sm1',{wings:'rest',arms:ARM.cross,mouth:'smirk',eyes:['half','half'],look:[.5,0],tilt:-6,ant:'boing'});
def('sm2',{wings:'rest',arms:ARM.cross,mouth:'smirk',eyes:['closed','half'],look:[.5,0],tilt:-6});
/* laugh: head back, eyes happy, shaking */
def('lf0',{wings:'flat',arms:ARM.belly,mouth:'laugh',eyes:['happy','happy'],tilt:-8,y:-.4});
def('lf1',{wings:'rest',arms:ARM.belly,mouth:'laugh',eyes:['happy','happy'],tilt:-4,y:.4,x:1});
def('lf2',{wings:'flat',arms:ARM.belly,mouth:'grin',eyes:['happy','happy'],tilt:-8,y:-.4,x:-1});
/* raspberry: tongue out, eyes squeezed */
def('rs0',{wings:'rest',arms:ARM.hips,mouth:'tongue',eyes:['happy','happy'],tilt:-6});
def('rs1',{wings:'flat',arms:ARM.hips,mouth:'tongue',eyes:['happy','happy'],tilt:6});
/* shrug */
def('sh0',{wings:'rest',arms:ARM.shrug,mids:MID.down,mouth:'flat',eyes:['half','half'],look:[0,-.6]});
def('sh1',{wings:'rest',arms:[[-10.8,-20.4,-15.2,-23.6],[10.8,-20.4,15.2,-23.6]],mids:MID.down,mouth:'smirk',eyes:['half','half'],look:[0,-.6],tilt:-6,y:-.6});
/* backflip: crouch, spring, tuck through a full turn, land, ta-da */
def('bf0',{wings:'rest',legs:LEG.crouch,arms:ARM.tuck,mids:MID.tuck,mouth:'grin',y:1.4,eyes:['half','half'],look:[0,-.4]});
def('bf1',{wings:'up',legs:LEG.spring,arms:ARM.up,mids:MID.up,mouth:'o',y:-6,eyes:['wide','wide']});
const tuckO={wings:'fold',legs:LEG.tuck,arms:ARM.tuck,mids:MID.tuck,mouth:'grin',eyes:['happy','happy']};
[[45,-15],[90,-20],[135,-22],[180,-22],[225,-20],[270,-16],[315,-10]].forEach(([r,y],k)=>def('bft'+k,Object.assign({},tuckO,{rot:-r,y})));
def('bf2',{wings:'up',legs:LEG.crouch,arms:ARM.out,mids:MID.out,mouth:'grin',y:1.4,eyes:['wide','wide']});
def('bf3',{wings:'rest',arms:ARM.up,mids:MID.up,mouth:'laugh',eyes:['happy','happy'],ant:'boing',y:-1});
/* dance: a side-to-side shuffle, arms and middle legs pumping in turn (six legs, six moves) */
def('dc0',{wings:'buzz0',legs:LEG.stepL,arms:[[-10.2,-26.4,-12.4,-31.6],[9.4,-19.6,9.6,-15.8]],mids:MID.swayR,mouth:'grin',tilt:-8,x:-1,eyes:['happy','happy']});
def('dc1',{wings:'buzz1',legs:LEG.stand,arms:ARM.out,mids:MID.rest,mouth:'smile',tilt:0,y:-1,look:[0,0]});
def('dc2',{wings:'buzz0',legs:LEG.stepR,arms:[[-9.4,-19.6,-9.6,-15.8],[10.2,-26.4,12.4,-31.6]],mids:MID.swayL,mouth:'grin',tilt:8,x:1,eyes:['happy','happy']});
def('dc3',{wings:'buzz1',legs:LEG.stand,arms:ARM.up,mids:MID.out,mouth:'laugh',y:-1,eyes:['happy','happy']});
def('dc4',{wings:'buzz0',legs:LEG.kickL,arms:ARM.hips,mids:MID.out,mouth:'smirk',tilt:-6,y:-.4,look:[-1,0]});
def('dc5',{wings:'buzz1',legs:LEG.kickR,arms:ARM.hips,mids:MID.out,mouth:'smirk',tilt:6,y:-.4,look:[1,0]});
/* slurp: dabs a drop of fruit juice off his mitt with his tongue */
def('sl0',{wings:'rest',arms:[[-10.2,-20.2,-6.6,-17.2],[8.6,-18.2,4.2,-22.6]],mouth:'smile',look:[.5,.6]});
def('sl1',{wings:'rest',arms:[[-10.2,-20.2,-6.6,-17.2],[8.6,-19.2,2.6,-23.8]],mouth:'tongue',eyes:['happy','happy'],tilt:-3});
def('sl2',{wings:'flat',arms:ARM.belly,mouth:'grin',eyes:['happy','happy'],blush:1,tilt:-6});
/* worried: when the pile is near the line */
def('wr0',{wings:'rest',arms:[[-8.4,-19,-3.2,-24.2],[8.4,-19,3.2,-24.2]],mouth:'o',eyes:['wide','wide'],look:[0,.8],sweat:1,ant:'droop'});
def('wr1',{wings:'buzz0',arms:[[-8.4,-19.4,-3.4,-24.6],[8.4,-19.4,3.4,-24.6]],mouth:'shout',eyes:['wide','wide'],look:[0,.8],sweat:1,ant:'droop',y:-.5});
/* zoom: buzzes in across the screen, leaning into it, legs trailing */
def('zm0',{wings:'buzz0',rot:22,legs:[[-7.6,-9.4,-8.4,-2.6,60],[5.6,-9.6,2.4,-3.4,60]],mids:MID.tuck,arms:[[-9.6,-19.4,-8.6,-15.4],[10.8,-23.8,15.2,-25.6]],mouth:'grin',look:[1,0]});
def('zm1',{wings:'buzz1',rot:22,y:-.6,legs:[[-7.6,-9.4,-8.4,-2.6,60],[5.6,-9.6,2.4,-3.4,60]],mids:MID.tuck,arms:[[-9.6,-19.4,-8.6,-15.4],[10.8,-23.8,15.2,-25.6]],mouth:'grin',look:[1,0]});
/* top hat set (only in certain places) */
const H0={tilt:12,dx:.4};
def('ht0',{wings:'buzz0',legs:LEG.hang,mids:MID.down,arms:ARM.hips,mouth:'smirk',hat:H0,y:-6,eyes:['half','open'],tilt:-3});
def('ht1',{wings:'buzz1',legs:LEG.hang,mids:MID.down,arms:ARM.hips,mouth:'smirk',hat:H0,y:-7,eyes:['half','open'],tilt:-3});
/* hat tip: he lifts it, the antennae spring up underneath, a bow, back on */
def('tp0',{wings:'rest',arms:[[-10.2,-20.2,-6.6,-17.2],[9.6,-28.6,6.4,-35.4]],mouth:'smile',hat:{tilt:10,dx:.2}});
def('tp1',{wings:'rest',arms:[[-10.2,-20.2,-6.6,-17.2],[10.4,-31,8.6,-38.6]],mouth:'grin',hat:{tilt:-6,lift:6,dx:2.4},ant:'boing',eyes:['happy','happy']});
def('tp2',{wings:'flat',arms:[[-9.8,-18.2,-3.4,-14.6],[11.2,-26.4,14.6,-30.4]],mids:MID.tuck,mouth:'grin',eyes:['closed','closed'],tilt:-14,x:-1.4,y:1,rot:16,hat:{at:[13.6,-33.8,-30]},ant:'boing'});
def('tp3',{wings:'rest',arms:[[-10.2,-20.2,-6.6,-17.2],[10.4,-31,8.6,-38.6]],mouth:'smirk',hat:{tilt:-6,lift:6,dx:2.4},ant:'boing',eyes:['open','closed']});
/* soft-shoe with the cane */
const CN=(hx,hy,a,cs)=>{const r=rad(a),L=12;return[hx+Math.sin(r)*L*.45,hy+Math.cos(r)*L*.45,hx-Math.sin(r)*L*.55,hy-Math.cos(r)*L*.55,cs];};
def('cd0',{wings:'rest',legs:LEG.stand,arms:[[-10.2,-20.2,-6.6,-17.2],[10.6,-19.4,13.4,-16.2]],mids:MID.rest,mouth:'smile',hat:H0,cane:CN(13.4,-16.2,-12,1),tilt:-4,look:[.6,0]});
def('cd1',{wings:'rest',legs:LEG.tap,arms:[[-10.2,-20.2,-6.6,-17.2],[10.6,-21,14.2,-19.2]],mids:MID.rest,mouth:'grin',hat:H0,cane:CN(14.2,-19.2,-30,1),tilt:4,y:-.6,eyes:['happy','happy']});
def('cd2',{wings:'buzz0',legs:LEG.cross,arms:[[-10.8,-23.2,-14.6,-26.4],[10.6,-19.4,13.4,-16.2]],mids:MID.out,mouth:'smirk',hat:H0,cane:CN(13.4,-16.2,8,1),tilt:-8,x:1,look:[-.6,0]});
def('cd3',{wings:'buzz1',legs:LEG.kickR,arms:[[-10.8,-23.2,-14.6,-26.4],[10.8,-24.4,15.4,-27.6]],mids:MID.up,mouth:'laugh',hat:H0,cane:CN(15.4,-27.6,-60,1),tilt:6,y:-1.4,eyes:['happy','happy']});
/* hat toss: throws it up, it turns over in the air, drops back onto his head */
def('hx0',{wings:'rest',arms:[[-10.2,-20.2,-6.6,-17.2],[10.4,-31,8.6,-38.6]],mouth:'smirk',hat:{tilt:0,lift:6,dx:2.4},ant:'boing',look:[0,-.6]});
def('hx1',{wings:'up',arms:[[-10.2,-20.2,-6.6,-17.2],[9.6,-27.2,11.2,-32.8]],mouth:'o',hat:{at:[4,-50,40]},look:[.3,-1],ant:'boing'});
def('hx2',{wings:'rest',arms:[[-10.2,-20.2,-6.6,-17.2],[9.4,-19.6,9.6,-15.8]],mouth:'o',hat:{at:[2,-56,150]},look:[.1,-1],ant:'boing'});
def('hx3',{wings:'rest',arms:ARM.hips,mouth:'smile',hat:{at:[1,-54,250]},look:[0,-1],ant:'boing'});
def('hx4',{wings:'rest',arms:ARM.hips,mouth:'grin',hat:{at:[.8,-47,340]},look:[0,-1],ant:'boing',eyes:['wide','wide']});
def('hx5',{wings:'flat',legs:LEG.crouch,arms:ARM.hips,mouth:'grin',hat:{tilt:6,dx:.4},y:1,eyes:['closed','closed']});
def('hx6',{wings:'rest',arms:ARM.gun,mouth:'grin',hat:H0,eyes:['open','closed'],tilt:6});

const A={
 idle:{f:['hov0','hov1','hov0','hov1','hovL','hov1','hov0','hovR','hov0','hovB','hov0','hov1'],ms:90,loop:1,d:'Hovers, wings buzzing, looks about, blinks'},
 talk:{f:['tk0','tk1','tk0','tk2','tk1','tk0','tk3','tk2'],ms:110,loop:1,d:'Talking, hands on hips'},
 tip:{f:['tip0','tip0','tip1','tip2','tip1','tip2'],ms:[300,300,160,200,160,500],loop:0,d:'A tip: chin rub, then the idea'},
 wink:{f:['wk0','wk1','wk2','wk1'],ms:[300,200,350,500],loop:0,d:'Wink and finger gun'},
 scheme:{f:['rb0','rb1','rb2','rb1','rb0','rb1','rb2','rb1'],ms:120,loop:1,d:'Rubs his hands, like a real fly'},
 smug:{f:['sm0','sm0','sm1','sm0','sm2','sm0'],ms:[400,300,120,300,140,400],loop:1,d:'Arms crossed, antenna twitch'},
 laugh:{f:['lf0','lf1','lf2','lf1'],ms:110,loop:1,d:'Laughs at you'},
 raspberry:{f:['rs0','rs1'],ms:180,loop:1,d:'Blows a raspberry'},
 shrug:{f:['sh0','sh1','sh1','sh0'],ms:[200,500,200,300],loop:0,d:'Shrugs'},
 backflip:{f:['bf0','bf1','bft0','bft1','bft2','bft3','bft4','bft5','bft6','bf2','bf3'],ms:[240,90,70,70,70,70,70,70,80,160,600],loop:0,d:'Backflip and a ta-da'},
 dance:{f:['dc0','dc1','dc2','dc3','dc4','dc5','dc4','dc5'],ms:150,loop:1,d:'Six-legged shuffle'},
 slurp:{f:['sl0','sl1','sl0','sl1','sl2'],ms:[300,220,180,260,600],loop:0,d:'Licks fruit juice off his mitt'},
 worried:{f:['wr0','wr1'],ms:160,loop:1,d:'Pile near the line'},
 zoom:{f:['zm0','zm1'],ms:50,loop:1,move:1,d:'Buzzes in from the side'},
 hatIdle:{f:['ht0','ht1'],ms:90,loop:1,hat:1,d:'Top hat: hovers'},
 hatTip:{f:['ht0','tp0','tp1','tp2','tp2','tp3','tp0','ht1'],ms:[200,200,300,250,400,350,200,300],loop:0,hat:1,d:'Top hat: tips it and bows'},
 caneDance:{f:['cd0','cd1','cd2','cd3','cd2','cd1'],ms:160,loop:1,hat:1,d:'Top hat: soft-shoe with a cane'},
 hatToss:{f:['hx0','hx1','hx2','hx3','hx4','hx5','hx6'],ms:[250,110,110,110,110,200,600],loop:0,hat:1,d:'Top hat: tosses it and catches it on his head'},
};
const cache={},bk={};
function cells(k){return cache[k]||(cache[k]=pose(F[k]));}
function bake(k){if(bk[k])return bk[k];const g=cells(k),cv=document.createElement('canvas');cv.width=g.w;cv.height=g.h;const x=cv.getContext('2d'),im=x.createImageData(g.w,g.h);
 for(let n=0;n<g.c.length;n++){const col=g.c[n];if(!col)continue;im.data[n*4]=parseInt(col.slice(1,3),16);im.data[n*4+1]=parseInt(col.slice(3,5),16);im.data[n*4+2]=parseInt(col.slice(5,7),16);im.data[n*4+3]=255;}
 x.putImageData(im,0,0);return bk[k]=cv;}
function draw(ctx,k,x,y,px){const c=bake(k);ctx.imageSmoothingEnabled=false;ctx.drawImage(c,Math.round(x-OX*px),Math.round(y-OY*px),W*px,H*px);}
const FLY={cells,bake,draw,pose,A,F,FRAMES:Object.keys(F),W,H,OX,OY,ARM,LEG,MID};
if(typeof module!=='undefined')module.exports=FLY;else root.FLY=FLY;
})(typeof window!=='undefined'?window:globalThis);
