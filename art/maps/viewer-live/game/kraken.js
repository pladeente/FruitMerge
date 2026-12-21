/* Overripe boss art: The Kraken (sprite core). NOT wired into the game yet: see kraken-notes.md.
   The Kraken's skin changes colour every frame (camouflage), so it is not a set of finished cell maps like the other bosses.
   Instead each frame it is stamped into a cell grid as materials and shades (skin shade 0..4, sucker rim, sucker hole, iris, pupil...),
   outlined, then coloured cell by cell from its camouflage field and blitted at one pixel a cell, scaled up with smoothing off.
   So it stays true pixel art on its grid, but the colour waves, the arms and the eyes move smoothly every frame.
   Exposes KRK: grid(w,h), clear(G), head(G,ci,cj,o), arm(G,pts,o), outline(G), paint(G,img,o), SETS, IRIS, ORDER. */
(function(root){
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(i,j)=>(BY[(i&3)*4+(j&3)]+.5)/16;
const hs=(a,b)=>{const h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h);};
const cl=(v,a,b)=>v<a?a:v>b?b:v;
/* camouflage colour sets, dark to light (5 shades). The skin drifts red, purple, sea green, sand and round again. */
const SETS={red:['#2a0814','#5a1222','#962432','#cc4a3e','#f28a68'],purple:['#1e0c34','#3e1a60','#683092','#9a58c0','#cc94e0'],
 green:['#08262a','#0f4a48','#1a7a68','#36a88a','#7cdcb0'],sand:['#2a1a0e','#58381e','#8a6234','#bc9052','#e6c486'],
 pale:['#3e3a48','#6e6a7c','#a29eb0','#cfcad8','#f2eef6']};
const ORDER=['red','purple','green','sand'];
const IRIS={gold:['#4a2806','#a8700e','#e8b830','#fff09a'],red:['#3a0606','#a01414','#e83a2a','#ffb08a'],pale:['#4a4a52','#7a7a86','#b0b0bc','#e8e8f0']};
const OUT='#0e0718',PUP='#0a0610',GLN='#ffffff',SRIM='#f2dccc',SHOLE='#6a2a3a';
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const RGB={};for(const k in SETS)RGB[k]=SETS[k].map(rgb);const IRGB={};for(const k in IRIS)IRGB[k]=IRIS[k].map(rgb);
const C_OUT=rgb(OUT),C_PUP=rgb(PUP),C_GLN=rgb(GLN),C_SRIM=rgb(SRIM),C_SHOLE=rgb(SHOLE);
/* materials */
const SKIN=1,SRM=2,SHL=3,IRS=4,PUPL=5,GLNT=6,LID=7,SPOT=8,OUTL=9;
/* a grid keeps the box it was stamped in (bb), so clearing, outlining and painting only touch that box */
function grid(w,h){return{w,h,m:new Uint8Array(w*h),s:new Uint8Array(w*h),p:new Uint8Array(w*h),d:new Float32Array(w*h),o:new Uint8Array(w*h),bb:[w,h,-1,-1],pb:null};}
const box=G=>{const[x0,y0,x1,y1]=G.bb;return x1<0?null:[Math.max(0,x0-1),Math.max(0,y0-1),Math.min(G.w-1,x1+1),Math.min(G.h-1,y1+1)];};
function clear(G){const b=box(G);G.pb=b;if(b){for(let j=b[1];j<=b[3];j++){const a=j*G.w+b[0],e=j*G.w+b[2]+1;G.m.fill(0,a,e);G.p.fill(0,a,e);G.o.fill(0,a,e);}}G.bb=[G.w,G.h,-1,-1];}
function put(G,i,j,m,s,p,d){if(i<0||j<0||i>=G.w||j>=G.h)return;const k=j*G.w+i;G.m[k]=m;G.s[k]=s;G.p[k]=p;G.d[k]=d;const b=G.bb;if(i<b[0])b[0]=i;if(j<b[1])b[1]=j;if(i>b[2])b[2]=i;if(j>b[3])b[3]=j;}
/* light from the upper left: a shade 0..4 from a surface normal, with a dither on the band edges so the bands read as pixel art */
const L3=[-.45,-.62,.64];
const band=(d,i,j,top)=>{d+=(by(i,j)-.5)*.09;return d<.04?0:d<.34?1:d<.6?2:d<.84?3:top?4:3;};

/* ---- the head: a mantle like a great bulb, a wide face with two eye bulges, a web where the arms meet ----
   ci,cj: the face's centre in grid cells. o: br breath 0..1, lean -1..1 (the mantle top sways), lx,ly look -1..1,
   lid 0 (wide) .. 1 (shut), lidB lower lid 0..1 (a squint or a smirk), ang 0..1 (brows slant down to the middle), p 'part' id,
   sink cells to push it down (it rises from behind the rim and sinks on defeat), d0 the camouflage distance at its centre */
function head(G,ci,cj,o){o=Object.assign({br:0,lean:0,lx:0,ly:0,lid:.22,lidB:0,ang:0,p:10,sink:0,d0:0,clip:null,sc:1},o);cj+=o.sink;const sc=o.sc;
 const mrx=15.5*(1+.03*o.br),mry=21.5*(1+.025*o.br),EY=-5.2,EX=12.5,RE=5;
 const prim=[];
 for(let j=Math.floor(-47*sc);j<=Math.ceil(11*sc);j++){const gj=cj+j;if(gj<0||gj>=G.h||(o.clip!=null&&gj>o.clip))continue;
  for(let i=Math.floor(-24*sc);i<=Math.ceil(24*sc);i++){const gi=ci+i;if(gi<0||gi>=G.w)continue;
   const y=j/sc,x=i/sc-o.lean*Math.max(0,-y-6)/40*4;
   /* the primitives, nearest first: eye bulges, face, mantle, web */
   let best=null;
   for(const sd of[-1,1]){const dx=(x-sd*EX)/7.6,dy=(y-EY)/7.4,q=dx*dx+dy*dy;if(q<1){best={k:'eye',sd,nx:dx,ny:dy,q};break;}}
   if(!best){const dx=x/20.5,dy=(y+3.5)/9,q=dx*dx+dy*dy;if(q<1)best={k:'face',nx:dx,ny:dy,q};}
   let mq=9;{const ry=mry,yy=(y+22)/ry,rx=mrx*(1-.12*cl(yy,0,1)),xx=x/rx;mq=xx*xx+yy*yy;if(!best&&mq<1)best={k:'mantle',nx:xx,ny:yy,q:mq};}
   if(!best){const dx=x/16,dy=(y-3.5)/6.5,q=dx*dx+dy*dy;if(q<1)best={k:'web',nx:dx,ny:dy,q};}
   if(!best)continue;
   const nz=Math.sqrt(Math.max(0,1-best.nx*best.nx-best.ny*best.ny));let d=best.nx*L3[0]+best.ny*L3[1]+nz*L3[2];
   let s=band(d,gi,gj,best.k==='mantle');
   if(best.k==='face'&&mq<1&&best.ny<-.55)s=Math.min(s,1); /* the fold where the mantle meets the face */
   if(best.k==='eye'&&best.q>.8)s=Math.min(s,best.ny<0?1:2); /* the bulge's rim */
   if(best.k==='web')s=Math.min(s,2);
   let m=SKIN;
   /* chromatophore warts on the mantle and the face (they pulse in paint) */
   if((best.k==='mantle'||best.k==='face')&&hs((i+80)>>1,(j+80)>>1)>.94&&best.q<.8)m=SPOT;
   /* mantle wrinkles: two soft rings round the bulb */
   if(best.k==='mantle'&&(Math.abs(best.ny-.42)<.04||Math.abs(best.ny-.7)<.035)&&Math.abs(best.nx)<.8)s=Math.max(0,s-1);
   /* the eyes */
   if(best.k==='eye'){const sd=best.sd,ex=x-sd*EX,ey=y-EY,r=Math.hypot(ex,ey);
    if(r<RE){const inner=ex*-sd/RE,lidY=-RE+2*RE*o.lid+o.ang*inner*2.6,lowY=RE-2*RE*o.lidB;
     if(ey<lidY){m=SKIN;s=Math.max(0,s-1);if(ey>lidY-1.05)m=LID;}
     else if(ey>lowY){m=SKIN;s=Math.max(0,s-1);if(ey<lowY+1.05)m=LID;}
     else{const px=o.lx*1.7,py=o.ly*1.3+.3,dy=ey-py;
      if(r>RE-1)m=IRS,s=0;else{m=IRS;s=ey<lidY+1.6?1:ey<RE*.35?2:3;}
      if(Math.abs(dy)<=.95&&Math.abs(ex-px)<=3.3-Math.abs(dy)*1.3)m=PUPL;
      if((Math.round(ex)===-2||Math.round(ex)===-1)&&Math.round(ey)===-2&&ey>lidY+.5)m=GLNT;}}}
   put(G,gi,gj,m,s,o.p,o.d0+Math.hypot(i,j)*.8);}}}

/* ---- an arm: a Catmull-Rom curve through pts (grid cells), sampled into discs that taper from r0 to r1 ----
   o: r0, r1, p part id, suck +1/-1 (which side the suckers are on), s0..s1 the stretch to stamp (an arm passes behind the jar and then
   in front of it, so it is stamped in two layers), d0 the camouflage distance at its base. Returns the samples (x,y,s) for the caller. */
function samples(pts){const out=[];let len=0;const n=pts.length;
 const P=k=>pts[Math.max(0,Math.min(n-1,k))];
 for(let k=0;k<n-1;k++){const p0=P(k-1),p1=P(k),p2=P(k+1),p3=P(k+2),sl=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),N=Math.max(2,Math.ceil(sl/.7));
  for(let q=0;q<N;q++){const t=q/N,t2=t*t,t3=t2*t;
   const x=.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3);
   const y=.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3);
   if(out.length){const a=out[out.length-1];len+=Math.hypot(x-a.x,y-a.y);}out.push({x,y,L:len,u:k+t});}}
 const e=pts[n-1],a=out[out.length-1];len+=Math.hypot(e[0]-a.x,e[1]-a.y);out.push({x:e[0],y:e[1],L:len,u:n-1});
 for(let k=0;k<out.length;k++){const a=out[Math.max(0,k-1)],b=out[Math.min(out.length-1,k+1)],tx=b.x-a.x,ty=b.y-a.y,tl=Math.hypot(tx,ty)||1;out[k].tx=tx/tl;out[k].ty=ty/tl;out[k].s=out[k].L/len;}
 out.len=len;return out;}
function arm(G,S,o){o=Object.assign({r0:4,r1:1,p:1,suck:1,s0:0,s1:1,u0:-1,u1:99,d0:0,grow:1},o);const Lm=o.grow*S.len,inR=q=>q.s>=o.s0&&q.s<=o.s1&&q.u>=o.u0&&q.u<=o.u1&&q.L<=Lm;
 /* the girth: thick for most of its length, tapering to a point; while it grows out, its leading end is pointed too */
 const R=q=>Math.min(o.r1+(o.r0-o.r1)*Math.pow(1-q.s,.62),o.grow<1?(Lm-q.L)*.7+.9:99);
 let lastL=-9;for(const q of S){if(!inR(q))continue;const r=R(q);if(q.L-lastL<Math.max(.5,r*.5)&&q.L<Lm-.5&&q!==S[S.length-1])continue;lastL=q.L;const nx=-q.ty,ny=q.tx;
  for(let j=Math.floor(q.y-r);j<=Math.ceil(q.y+r);j++)for(let i=Math.floor(q.x-r);i<=Math.ceil(q.x+r);i++){
   const dx=i+.5-q.x,dy=j+.5-q.y,dd=dx*dx+dy*dy;if(dd>r*r)continue;
   const v=(dx*nx+dy*ny)/r,nz=Math.sqrt(Math.max(0,1-v*v)),d=.42*nz+.58*((dx*-.6+dy*-.8)/r)+.12;
   let s=band(d,i,j,d>.88&&r>2.5);if(r<1.6)s=Math.max(1,s);
   put(G,i,j,SKIN,s,o.p,o.d0+q.L);}}
 /* suckers on the underside: a pale rim round a dark hole, spaced by the arm's girth, none near the base */
 let next=6;for(const q of S){if(q.L<next)continue;if(!inR(q)){next=q.L+Math.max(2.1,R(q)*.95);continue;}const r=R(q);next=q.L+Math.max(2.1,r*.95);if(q.s<.16||r<1.2)continue;
  const rs=Math.max(.8,r*.34),cx=q.x-q.ty*o.suck*r*.52,cy=q.y+q.tx*o.suck*r*.52;
  for(let j=Math.floor(cy-rs-1);j<=Math.ceil(cy+rs+1);j++)for(let i=Math.floor(cx-rs-1);i<=Math.ceil(cx+rs+1);i++){
   const dx=i+.5-cx,dy=j+.5-cy,dd=Math.sqrt(dx*dx+dy*dy);if(dd>rs)continue;if(i<0||j<0||i>=G.w||j>=G.h)continue;const k=j*G.w+i;if(G.p[k]!==o.p)continue;
   G.m[k]=dd<rs*.5&&rs>1?SHL:SRM;}}}

/* outline: a dark cell round every shape, and between two parts where the later one lies over the earlier */
/* B: the layer behind (the front layer gets no outline where the same arm carries on in the layer behind, so the seam does not show) */
function outline(G,B){const{w,h,m,p,o}=G,b=box(G);if(!b)return;
 for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++){const k=j*w+i;if(m[k])continue;if(B&&B.m[k])continue;
  if((i>0&&m[k-1])||(i<w-1&&m[k+1])||(j>0&&m[k-w])||(j<h-1&&m[k+w]))o[k]=1;}
 for(let j=Math.max(1,b[1]);j<=Math.min(h-2,b[3]);j++)for(let i=Math.max(1,b[0]);i<=Math.min(w-2,b[2]);i++){const k=j*w+i;if(!m[k])continue;const pk=p[k];
  for(const n of[k-1,k+1,k-w,k+w])if(m[n]&&p[n]>pk){o[k]=2;break;}}}

/* paint into an ImageData of the grid's size. o: t time, cyc the slow colour cycle (1 = one set further), amp ripple strength,
   wl ripple wavelength, sp ripple speed, p2 (dark stripes racing across), pale 0..1 (beaten), flash 0..1 (startled), iris key, spots pulse */
function paint(G,img,o){const{w,h,m,s,d,o:ol}=G,D=img.data,b=box(G);if(!b)return null;const t=o.t,amp=o.amp,wl=o.wl,sp=o.sp,cyc=o.cyc,pale=o.pale||0,flash=o.flash||0,ink=o.ink||0;
 const IR=IRGB[o.iris||'gold'],SETL=ORDER.map(k=>RGB[k]),PALE=RGB.pale;
 for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++){const k=j*w+i,q=k*4,mm=m[k];
  if(!mm){if(ol[k]){D[q]=C_OUT[0];D[q+1]=C_OUT[1];D[q+2]=C_OUT[2];D[q+3]=255;}else D[q+3]=0;continue;}
  let c;
  if(ol[k]===2)c=C_OUT;
  else if(mm===PUPL)c=C_PUP;else if(mm===GLNT)c=pale>.5?IR[3]:C_GLN;
  else if(mm===IRS)c=(pale>by(i,j))?IRGB.pale[s[k]]:IR[s[k]];
  else if(mm===SRM)c=(pale>by(i,j)||flash>by(i,j))?PALE[4]:C_SRIM;else if(mm===SHL)c=C_SHOLE;
  else{ /* skin: which set this cell shows, from the slow cycle plus a ripple running out along the arms */
   const w2=Math.sin(d[k]*wl-t*sp)+.45*Math.sin(d[k]*wl*.37+t*sp*.6+1.3),v=cyc+amp*(.5+.5*Math.max(-1,Math.min(1,w2*1.6))),set=Math.floor(v+(by(i,j)-.5)*.2);
   let sh=s[k];if(mm===LID)sh=0;
   if(mm===SPOT&&Math.sin(t*2.2+hs(i,j)*20)>-.2)sh=Math.max(0,sh-1);
   if(o.p2&&Math.sin(d[k]*.42-t*8.5+j*.12)>.45)sh=Math.max(0,sh-2); /* phase 2: dark stripes race outward over the skin */
   if(ink>0)sh=Math.max(0,sh-Math.round(ink*4));
   let S2=SETL[((set%4)+4)%4];const b2=by(i>>1,j>>1);if(pale>b2||flash>b2)S2=PALE;
   c=S2[sh];}
  D[q]=c[0];D[q+1]=c[1];D[q+2]=c[2];D[q+3]=255;}
 return b;}
/* the skin's main colour right now (for the shifting fruit's tint) */
function tone(cyc,sh){const b=Math.floor(cyc);return SETS[ORDER[((b%4)+4)%4]][sh];}
const KRK={grid,clear,box,head,samples,arm,outline,paint,tone,SETS,ORDER,IRIS,by,hs};
if(typeof module!=='undefined')module.exports=KRK;root.KRK=KRK;
})(typeof window!=='undefined'?window:globalThis);
