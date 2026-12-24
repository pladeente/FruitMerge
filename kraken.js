/* Overripe boss art: The Kraken (sprite core). From the Duet branch (art/bosses/kraken.js), in the game since the boss release. This file holds the sprites (KRK), the scene (FXS.B_kraken), the map (MPF.kraken) and the sounds.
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

/* Overripe boss scene: The Kraken. Loads after fx.js (and mapset.js). It adds the arena (ARENA.B_kraken), the scene (FXS.B_kraken),
   FXBD.kraken (3.1 s defeat), its map (MPF.kraken) and its sounds. The rule is in engine.js (kkTick and the lines round it).
   Who it is: an ancient, curious menace from the trench. It does not shout or laugh. It watches. It leans toward every fruit you hold,
   its slit pupils follow it, its skin ripples through red, purple, sea green and sand while it thinks. When a shifting fruit locks in a size
   you did not want, its skin flares and its eyes narrow, pleased. When you land a big merge it flinches pale for a moment, like a
   startled octopus. In phase 2 it shudders, its eyes go red, dark stripes race over its skin and it squeezes the jar.
   It is the biggest boss: like the Orchard Queen it needs the wide boss sky (BSKYB.kraken 1.1), so the camera pulls back and it wraps
   the whole jar: two great arms round the walls and under the bottom corners, two gripping the rim, two curling in the sky, two under its face.
   The trench has a life of its own: an anglerfish on the left wall whose lure goes dark and hides whenever the Kraken looks its way,
   a school of fish that scatters when an arm slams down, and a sunken galleon on the right. The jar's floor becomes seabed.
   Live state (engine fxLv): B_kraken:{p,ph,done,on,hx,hy,hr,sf,hs}
     hx,hy,hr  the held fruit (its eyes and lean follow it)
     sf        [x,y,r] of the shifting fruit while it falls (tinted in its colour), or null
     tp        bit 1 left, bit 2 right: a size 1 or 2 fruit is in that bottom corner
     hs        1 when the held fruit is shifting too (phase 2)
   Events: fx.ev('kshift',{x,y}) a shifting fruit is handed out; fx.ev('klock',{x,y,l}) it touched something and kept size l;
     fx.ev('kbig',{x,y}) a merge of size 6 or more.
   Smooth like the Leech: nothing here is a fixed frame. The head and every arm are rebuilt every frame on the boss grid from curves that sway with
   time and ease between poses, then coloured from the camouflage, so the colour waves and the arms glide. The trench behind it is cached. */
(function(){
if(typeof FXS==='undefined'||typeof KRK==='undefined')return;
/* the trench: blue-green light from far above, black water below, marine snow drifting down */
ARENA.B_kraken={sky:['#0e4a5a','#03121a'],gr:'#0a1418',wx:'dust',wn:.45,wc:['#bff4ee','#6ab8b8'],dk:.1,jar:['#1a6a7a',.08],vg:.62};
if(typeof FXBD!=='undefined')FXBD.kraken=3.1;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},
 vn2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=sm(x-i),v=sm(y-j),a=KRK.hs(i,j),b=KRK.hs(i+1,j),c=KRK.hs(i,j+1),d=KRK.hs(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;},
 bk=u=>{u=cl(u,0,1);const c1=1.6,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2);}, /* ease out with a little overshoot: the slam */
 hs=KRK.hs,by=KRK.by;
/* ---- the trench's own sprites, one pixel a cell, outlined ---- */
const spr=(rows,pal,ol)=>{const w=rows[0].length+2,h=rows.length+2,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),at=(i,j)=>{const r=rows[j];return r&&r[i]&&r[i]!=='.'?r[i]:null;};
  for(let j=-1;j<=rows.length;j++)for(let i=-1;i<=rows[0].length;i++){const q=at(i,j);if(q)c.fillStyle=pal[q];else if(ol&&(at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1)))c.fillStyle=ol;else continue;c.fillRect(i+1,j+1,1,1);}return cv;};
/* the anglerfish, facing the Kraken: jaws open and shut, each drawn whole */
const ANGP={a:'#8a7690',b:'#64526e',c:'#463852',d:'#2e2438',f:'#7a5668',g:'#a87a80',t:'#f4ecd2',m:'#8a2038',n:'#3a0a18',e:'#f6e27a',w:'#fffbe0',p:'#0a0612'},ANGT=['..........baaab...........','.......bbaaaaaabb.........','.....cbbbaaaaaaaabb.......','....cbbbbbaaaabbaaabb.....','g..ccbbbbbbbbeewbbaabb....','fg.ccbbbgbbbbeppebbbabb...','ffgccbbffgbbbbeebbbbbbbb..'];
const ANGS={open:ANGT.concat(['.fgcccbffgbbbbbbbbtbtbtbb.','.ffcccfffgcbbbbbbtntntnt..','fgccccbffccbbbbbmntnnnnt..','ffdcccbfcccccbbmmnnnnnnn..','f..dccccccccccbmmmtntntnt.','....dcccccccccccbtbtbtbtbb','.....ddccccccccccccbbbbbb.','......dddccccccccccccbbb..','.........ddfddcccccdd.....','..........fg.fg...........']),
 shut:ANGT.concat(['.fgcccbffgbbbbbbbbbbbbbbb.','.ffcccfffgcbbbbbbbbbbbbbb.','fgccccbffccbbbbtbtbtbtbtb.','ffdcccbfcccccbnntntntntnn.','f..dcccccccccctbtbtbtbtbb.','....dccccccccccccbbbbbbbbb','.....ddcccccccccccccbbbbb.','......dddcccccccccccccb...','.........ddfddccccdd......','..........fg.fg...........'])};
const FSHP={s:'#4e8492',S:'#8cc8d2',l:'#d4f4f6',t:'#3c6c7a',e:'#0a1a22'},FSH=[['t..sss..','ttSlllSs','.tSSSSeS','ttsSSSs.','t..sss..'],['...sss..','.tSlllSs','ttSSSSeS','.tsSSSs.','...sss..']];
const CORP={R:'#ff9a7c',r:'#e0584c',d:'#a02c3c'},CORAL=['...R.....R...','..Rr..R..Rr..','R.rd..Rr.rd.R','Rr.rd.rd.r.Rr','.rd.rdrdrd.rd','..rdrrrdr.rd.','...rrrrdrrd..','..R.rrdrrd...','..Rr.rrrd..R.','...rdrrd..Rr.','....rrrd.rd..','.....rrrrd...','.....rrdd....'];
const TUB=['.Rr..Rr.....','Rnnr.nnr.Rr.','Rrrd.Rrd.nnr','.rrd.Rrd.Rrd','.Rrd.rrdRrrd','.Rrrdrrdrrd.','..rrrrrrrdd.','...rrrrrdd..'],TUBP={R:'#d8a0f0',r:'#9a5cc4',d:'#5e3088',n:'#2a1244'};
const ANCP={a:'#b8c4cc',b:'#7c8a96',c:'#4e5a66',r:'#a8603a'},ANCH=['......aab......','.....a...b.....','.....b...c.....','......bcc......','..aaaaabbbbrc..','..bbbrbbbcccc..','......abc......','......abc......','......arc......','a.....abc.....b','ab....abc....bc','aab...abc...bbc','.abb..abr..bbc.','..abbbabcbbrc..','...bbrbbbbcc...','.....bbbcc.....'];
const SHLP={w:'#fff4e8',p:'#f0b8a8',q:'#c88478'},SHL1=['..wwp..','.wpwpp.','wpwpwpq','wpwpwpq','.pwpwq.','..qqq..'],SHL2=['.....w.','..wwwpp','.wpppqq','wpwwpq.','ppppq..','.qqq...'];
const STAP={o:'#e08030',O:'#ffb454',y:'#ffe0a0',d:'#a85418'},STAR=['....O....','....Od...','...OOo...','OOOOyOOOo','.oOyOyOd.','..OOyOo..','..OOoOo..','.OOd..Oo.','.o.....d.'];
const INKC=[[10,6,18],[26,16,46],[48,30,84],[84,58,132]];
let SPC2=null;const SPs=()=>SPC2||(SPC2={ao:spr(ANGS.open,ANGP,'#140e1c'),as:spr(ANGS.shut,ANGP,'#140e1c'),f0:spr(FSH[0],FSHP),f1:spr(FSH[1],FSHP),co:spr(CORAL,CORP,'#4a1024'),tu:spr(TUB,TUBP,'#1e0c34'),an:spr(ANCH,ANCP,'#1e2630'),s1:spr(SHL1,SHLP,'#6a3a3a'),s2:spr(SHL2,SHLP,'#6a3a3a'),st:spr(STAR,STAP,'#5a2408')});
FXS.B_kraken={
 /* the frame, in world units for its settled zoom (so it never moves while the zoom eases in), like the Orchard Queen's */
 lay(g){const W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.kraken)||1.1,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,Q=Math.min(fxBP(g),Math.floor((fxRim(g)-hb)/83*10)/10), /* its own cell: a touch smaller on the short, narrow phones where its crown would go under the score bar */
   x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),fy=fq(rim-24*Q,Q),ox=fq(sl-8*Q,Q),oy=fq(st,Q),gw=Math.ceil((sr-sl+16*Q)/Q),gh=Math.ceil((g.bot+24*Q-oy)/Q);
  return{Q,z,sl,sr,st,hb,x0,rim,fy,ox,oy,gw,gh,k:W+'x'+H+':'+Q+':'+Math.round(sl)};},
 /* one cell grid, ImageData and canvas per layer and size */
 lay2(g){const F=FXS.B_kraken,Y=F.lay(g);if(!F.L||F.L.k!==Y.k){const mk=()=>{const G=KRK.grid(Y.gw,Y.gh),cv=document.createElement('canvas');cv.width=Y.gw;cv.height=Y.gh;
    return{G,cv,x:cv.getContext('2d'),img:new ImageData(Y.gw,Y.gh)};};F.L={k:Y.k,b:mk(),f:mk(),bed:null,yard:null};}return Y;},
 /* ---- the arms: control points in world units, [rest pose] for one side (sx -1 left, +1 right) ---- */
 arms(g,Y,s,t){const{Q,x0,rim,fy,sl,sr}=Y,out=[],p2=s.p2t!=null,dead=s.dnt!=null,dn=dead?s.dnt:0,sq=s.sq||0,fl=s.flinch||0;
  for(const sx of[-1,1]){const wl=sx<0?g.L:g.R,so=sx<0?sl:sr,xm=(wl+so)/2,iw=-sx; /* iw: inward, toward the jar */
   /* the great wrap: out from under the face, over the shoulder of the jar, down the outside of the wall, under the bottom corner, curling up in front */
   const wrap=[[x0+sx*16*Q,fy+7*Q],[x0+sx*34*Q,fy+14*Q],[wl+sx*7*Q,rim-8*Q],[xm,rim+22*Q],[xm+sx*2*Q,g.bot-64*Q],[xm+iw*1*Q,g.bot-18*Q],[wl+iw*5*Q,g.bot+2*Q],[wl+iw*13*Q,g.bot-7*Q],[wl+iw*10*Q,g.bot-14*Q]];
   const sky=[[x0+sx*14*Q,fy-4*Q],[x0+sx*28*Q,fy-9*Q],[wl+sx*6*Q,fy-20*Q],[xm+sx*2*Q,fy-33*Q],[xm+iw*3*Q,fy-43*Q],[xm+iw*9*Q,fy-41*Q],[xm+iw*8*Q,fy-35*Q]];
   const grip=[[x0+sx*10*Q,fy+11*Q],[x0+sx*21*Q,fy+18*Q],[wl+iw*14*Q,rim-9*Q],[wl+iw*5*Q,rim-3*Q],[wl+iw*4*Q,rim+6*Q],[wl+iw*9*Q,rim+12*Q],[wl+iw*12*Q,rim+7*Q]];
   const curl=[[x0+sx*6*Q,fy+11*Q],[x0+sx*9*Q,fy+16*Q],[x0+sx*7*Q,fy+20*Q],[x0+sx*3*Q,fy+19*Q]];
   const A=[{k:'sky',pts:sky,r0:4.8,r1:1,p:sx<0?1:2,amp:3.2,w:[0,.2,.4,.7,.9,1,1],ph:sx*1.3+.4,fr:99},
    {k:'wrap',pts:wrap,r0:7,r1:1.4,p:sx<0?3:4,amp:1.6,w:[0,.2,.45,.55,.6,.4,.15,.5,1],ph:sx*.7,fr:5.25},
    {k:'grip',pts:grip,r0:4.4,r1:1,p:sx<0?5:6,amp:1.4,w:[0,.3,.5,.2,.15,.5,1],ph:sx*2.1+1,fr:3.1},
    {k:'curl',pts:curl,r0:3,r1:.9,p:sx<0?11:12,amp:1.2,w:[0,.4,.8,1],ph:sx*.9+2,fr:99}];
   for(const a of A){a.sx=sx;const n=a.pts.length,sp=p2?1.6:1,a0=a.pts;
    a.pts=a.pts.map((q,k)=>{let[x,y]=q;const w=a.w[k]*Q;
     /* the sway: every point drifts on its own slow beat, more toward the tip */
     x+=Math.sin(t*.9*sp+k*.75+a.ph)*a.amp*w;y+=Math.cos(t*.7*sp+k*.9+a.ph)*a.amp*w*.6;
     /* the squeeze (phase 2): the wraps pull in tight against the glass */
     if(a.k==='wrap'&&k>=3&&k<=7)x+=iw*(1.6*sq)*Q;
     /* a Cherry or Strawberry in the corner: the tip slides flat under the jar so it never hides one */
     if(a.k==='wrap'&&k>=6){const u=sm(s['tp'+(sx<0?0:1)]||0);x+=(wl+iw*[7,17,27][k-6]*Q-x)*u;y+=(g.bot+[4.5,9,11][k-6]*Q-y)*u;}
     /* a flinch (big merge): every arm jerks back out */
     if(k>0)x+=sx*fl*3*Q*a.w[k];
     /* the tap: the gripper nearer the shifting fruit lifts its tip toward it */
     if(a.k==='grip'&&s.shT!=null&&s.shS===sx&&k>=4){const u=sm(Math.min(cl(s.shT/.18,0,1),cl((.7-s.shT)/.25,0,1))),b=a0[3],vx=s.shX-b[0],vy=s.shY-b[1],d=Math.hypot(vx,vy)||1,L=cl(d-6*Q,9*Q,24*Q),z=(k-3)/3,tx=b[0]+vx/d*L*z,ty=b[1]+vy/d*L*z-Math.sin(Math.PI*z)*3.5*Q;x+=(tx-x)*u;y+=(ty-y)*u;} /* it uncurls into a straight reach */
     /* the taste: now and then a sky arm leans in over the fruit you hold */
     if(a.k==='sky'&&s.tsT!=null&&s.tsS===sx&&k>=4){const u=sm(Math.min(cl(s.tsT/.45,0,1),cl((1.6-s.tsT)/.5,0,1)));x+=iw*[2,8,15][k-4]*Q*u;y+=[1,2.5,6][k-4]*Q*u;} /* the tip unrolls inward and points down at it */
     /* defeat: the arms let go and slide away, down and out, their roots sinking with the head */
     if(dead&&k<=1)y+=(s.snk||0)*Q*(k?.6:1);
     if(dead&&k>0){const u=sm((dn-.5-(a.k==='grip'?0:a.k==='wrap'?.12:.22))/1.2);const w2=a.k==='wrap'?1:a.w[k];y+=u*u*(a.k==='wrap'?120:70)*Q*w2*(a.k==='curl'?.4:1);x+=sx*u*(a.k==='wrap'?9:14)*Q*w2;}
     return[x,y];});
    /* the intro: each arm shoots out along its own path from under the face, pointed at the leading end, and slams home */
    a.e=s.reach&&s.reach[a.k]!=null?s.reach[a.k]:1;out.push(a);}}
  return out;},
 /* its look right now: the head's options for KRK.head and the paint's options */
 now(g,Y,s,t){const l=s.l,p2=s.p2t!=null,dead=s.dnt!=null,dn=dead?s.dnt:0,a=s.age,{Q,x0,fy}=Y;
  const o={br:.5+.5*Math.sin(t*1.3),lean:s.lean,lx:s.lx,ly:s.ly,lid:.24,lidB:0,ang:.3,sink:0,d0:0};
  /* the rise: from behind the rim, eyes shut, then they open with a glint */
  if(!dead&&a<1.6){o.sink=Math.round((1-sm((a-.35)/1.15))*78);o.lid=1;}else if(!dead&&a<1.85){o.lid=1-sm((a-1.6)/.2)*.78;}
  if(s.blk>0)o.lid=Math.max(o.lid,1-Math.abs(s.blk-.07)/.07*.4);
  if(s.plT!=null){const u=Math.sin(Math.PI*cl(s.plT/1.2,0,1));o.lid=.22+.3*u;o.lidB=.35*u;}       /* pleased: a slow, smug squint */
  if(s.stT!=null){const u=1-cl(s.stT/.8,0,1);o.lid=Math.min(o.lid,.22-.22*u);o.sink-=Math.round(3*u*u);o.lean-=s.lean*u;} /* startled: eyes wide, it rears back */
  if(p2){o.ang=.75;o.lid=Math.max(.3,o.lid);const u=s.p2t;if(u<.7)o.sink+=Math.round((hs(Math.floor(t*24),5)-.5)*2);}  /* angry brows; a shudder as it changes */
  if(dead){o.lid=dn<.35?0:Math.min(1,.35+(dn-.35)*.7);o.sink=Math.round(sm((dn-.75)/1.6)*80);o.ang=0;}
  const pp={t,cyc:p2?t/2.4+4:t/7,amp:.7+(s.amp||0),wl:.07,sp:p2?3.2:1.4,p2:p2&&s.p2t>.6,pale:0,flash:s.flash||0,ink:0,iris:p2?'red':'gold'};
  if(p2&&s.p2t<.6)pp.cyc=s.p2t<.2?4:s.p2t<.4?6.5:4; /* the change: red, green, red (no faster than that: safe for flashes) */
  if(dead){pp.ink=dn<.12?dn/.12:Math.max(0,1-(dn-.12)/.4);pp.pale=sm((dn-.2)/.5);pp.iris=dn>.45?'pale':pp.iris;pp.p2=false;pp.amp=.2;}
  return{o,pp};},
 /* builds both layers for this frame into their canvases */
 render(g,s,t){const F=FXS.B_kraken,Y=F.lay2(g),{Q,ox,oy,x0,fy,rim}=Y,Lb=F.L.b,Lf=F.L.f,B=Lb.G,Fg=Lf.G,{o,pp}=F.now(g,Y,s,t),C=(x,y)=>[(x-ox)/Q,(y-oy)/Q];
  KRK.clear(B);KRK.clear(Fg);s.snk=o.sink;const arms=F.arms(g,Y,s,t),hcx=Math.round((x0-ox)/Q+o.lean*2),hcy=Math.round((fy-oy)/Q),clip=Math.round((rim-oy)/Q)+1,dead=s.dnt!=null;
  const stamp=(a,G,u0,u1)=>{if(a.e<=0)return;const S=KRK.samples(a.pts.map(q=>C(q[0],q[1])));KRK.arm(G,S,{r0:a.r0,r1:a.r1,p:a.p,suck:a.sx,u0,u1,d0:22,grow:a.k==='sky'?a.e*a.e*(3-2*a.e):1-Math.pow(1-a.e,2.2)});};
  /* back to front: the sky arms, the wraps and grippers (their back stretch), the head, then the curls under the face */
  for(const a of arms)if(a.k!=='curl')stamp(a,B,-1,a.fr+.3);
  KRK.head(B,hcx,hcy,Object.assign({},o,{p:10,sc:1.3,clip:dead||s.age<1.6?clip:null}));
  if(!(s.age<1.4&&!dead))for(const a of arms)if(a.k==='curl'){const sk=o.sink*Q;stamp(Object.assign({},a,{pts:a.pts.map(q=>[q[0]+o.lean*2*Q,q[1]+sk])}),B,-1,99);}
  /* the head sinking behind the rim also takes the curls (and, when beaten, the roots of the arms): clip them there too */
  if(o.sink>0){const j0=clip+1,i0=Math.ceil((g.L-ox)/Q),i1=Math.floor((g.R-ox)/Q);for(let j=j0;j<B.h;j++){const k0=j*B.w;for(let i=0;i<B.w;i++){const k=k0+i;if(B.p[k]>=10||dead&&i>=i0&&i<=i1)B.m[k]=0;}}}
  for(const a of arms)if(a.fr<99)stamp(a,Fg,a.fr,99);
  KRK.outline(B);KRK.outline(Fg,B);
  for(const L of[Lb,Lf]){const b=KRK.paint(L.G,L.img,pp),pb=L.G.pb;if(pb)L.x.clearRect(pb[0],pb[1],pb[2]-pb[0]+1,pb[3]-pb[1]+1);if(b)L.x.putImageData(L.img,0,0,b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1);}
  F.rt=t;F.Y=Y;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_kraken,Y=F.lay(g),{Q,x0,fy,rim}=Y,K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age;
  if(a<=dt*1.01||s.lean==null){Object.assign(s,{lean:0,lx:0,ly:.6,blk:0,bt:3,amp:0,flash:0,flinch:0,sq:0,reach:{wrap:0,grip:0,sky:0,curl:1},shT:null,plT:null,stT:null,tsT:null,ts:5,
    bub:[],ink:[],fish:null,ang:{lit:1,hide:0,gone:0},slam:{},bb:2,inkd:0});}
  /* ---- the intro: it rises from behind the jar, opens its eyes, then the arms whip out and slam round the jar ---- */
  const R=s.reach;if(!dead){R.wrap=cl((a-1.75)/.5,0,1);R.grip=cl((a-2.1)/.4,0,1);R.sky=cl((a-2.25)/1.05,0,1); /* the sky arms unfurl more slowly than the wraps slam, so the tip never leaps */
   const hit=(k,at,amp,dur)=>{if(a>=at&&!s.slam[k]){s.slam[k]=1;if(!RMO)A.shakeJar(amp*K,dur);F.scare(s);}};
   hit('w',2.12,7,.6);hit('g',2.42,4,.35);
   if(a>.2&&a<1.6&&Math.random()<dt*14)F.bubble(s,x0+(Math.random()-.5)*40*Q,rim+4*Q,1);
   if(a>=1.78&&!s.slam.eye){s.slam.eye=1;s.ampT=1.4;}}
  /* ---- its gaze and lean follow the fruit you hold ---- */
  const hx=l.hx!=null?l.hx:x0,hy=l.hy!=null?l.hy:rim;
  /* the taste target eases after the fruit you hold, so a sudden move of the fruit never snaps the reaching arm */
  if(s.tgx==null){s.tgx=hx;s.tgy=hy;s.tgr=l.hr||0;}s.tgx=ez(s.tgx,hx,5,dt);s.tgy=ez(s.tgy,hy,5,dt);s.tgr=ez(s.tgr,l.hr||0,5,dt);
  s.lean=ez(s.lean,dead?0:cl((hx-x0)/(g.W*.42),-1,1)*.7,2.2,dt);s.lx=ez(s.lx,cl((hx-x0)/(g.W*.32),-1,1),6,dt);s.ly=ez(s.ly,cl((hy-fy)/(g.H*.18),-1,1),6,dt);
  /* ---- the beats ---- */
  /* a colour pulse rises over about 0.15 s instead of snapping, then fades */
  if(s.ampT){s.amp=ez(s.amp,s.ampT,14,dt);if(s.amp>=s.ampT-.03)s.ampT=0;}else s.amp=Math.max(0,s.amp-dt*1.1);s.flash=Math.max(0,s.flash-dt*2.8);s.flinch=Math.max(0,s.flinch-dt*2.5);
  if(s.shT!=null){s.shT+=dt;if(s.shT>.7)s.shT=null;}
  if(s.plT!=null){s.plT+=dt;if(s.plT>1.2)s.plT=null;}
  if(s.stT!=null){s.stT+=dt;if(s.stT>.8)s.stT=null;}
  for(const k of[0,1])s['tp'+k]=ez(s['tp'+k]||0,l&&l.tp>>k&1?1:0,6,dt);
  if(s.tsT!=null){s.tsT+=dt;if(s.tsT>1.6)s.tsT=null;}
  if(!dead&&a>3){s.bt-=dt;if(s.bt<0&&s.blk<=0){s.blk=.14;s.bt=2.6+Math.random()*3.4;}s.ts-=dt;if(s.ts<0&&s.tsT==null&&s.stT==null){s.tsT=0;s.tsS=hx<x0?-1:1;s.ts=5+Math.random()*4;}
   s.bb-=dt;if(s.bb<0){s.bb=(p2?.9:2.2)+Math.random()*1.5;for(let k=0;k<3;k++)F.bubble(s,x0+(Math.random()-.5)*18*Q,fy-38*Q,.6+Math.random()*.6);}}
  if(s.blk>0)s.blk-=dt;
  /* phase 2: the change, then a steady squeeze */
  if(p2){if(s.p2t<.7&&!s.p2s){s.p2s=1;for(let k=0;k<14;k++)F.bubble(s,x0+(Math.random()-.5)*50*Q,fy-20*Q+Math.random()*30*Q,1);}
   if(s.p2t>=.6&&!s.p2q){s.p2q=1;if(!RMO)A.shakeJar(8*K,.7);F.scare(s);}s.sq=ez(s.sq,s.p2t<.6?0:.75+.25*Math.sin(a*1.7),5,dt);}
  /* defeat: an ink blast, it goes pale, the arms slide off and it sinks back into the trench */
  if(dead){const dn=s.dnt;if(!s.inkd){s.inkd=1;if(!RMO)A.shakeJar(6*K,.5);for(let k=0;k<15;k++){const an=Math.PI*(k/14),v=(26+hs(k,2)*34)*Q;s.ink.push({x:x0+Math.cos(an)*3*Q,y:fy+9*Q,vx:Math.cos(an)*v*1.15,vy:Math.sin(an)*v*.62-3*Q,r:(2+hs(k,9)*2)*Q,R:(8+hs(k,5)*7)*Q,t:0});}F.scare(s);}}
  for(const q of s.ink){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=Math.pow(.09,dt);q.vy*=Math.pow(.09,dt);q.r=ez(q.r,q.R,3.4,dt);q.R+=dt*2.5*Q;}s.ink=s.ink.filter(q=>q.t<2.3);
  for(const b of s.bub){b.t+=dt;b.y-=b.v*dt;b.x+=Math.sin(b.t*4+b.ph)*b.w*dt;}s.bub=s.bub.filter(b=>b.t<b.T&&b.y>Y.hb);
  /* ---- the trench's own cast ---- */
  F.cast(s,g,Y,dt,t=>0);
  F.render(g,s,a);},
 bubble(s,x,y,z){s.bub.push({x,y,v:(40+Math.random()*50)*z,w:10+Math.random()*16,ph:Math.random()*6,T:2+Math.random()*2.5,r:Math.random()<.3?2:1,t:0});},
 /* the fish scatter when an arm slams */
 scare(s){if(s.fish)for(const f of s.fish){f.sc=1;}},
 cast(s,g,Y,dt){const{Q,sl,sr,rim,fy,x0}=Y,p2=s.p2t!=null,dead=s.dnt!=null;
  if(!s.fish){s.fish=[];for(let k=0;k<11;k++)s.fish.push({u:k/11,o:(Math.random()-.5),sc:0,dx:0,dy:0,vx:0,vy:0});s.fx0=0;}
  s.fx0+=dt*(p2?.05:.035);for(const f of s.fish){if(f.sc>0){if(f.vx===0&&f.vy===0){const an=Math.random()*6.283;f.vx=Math.cos(an)*60*Q;f.vy=Math.sin(an)*30*Q;}f.sc=Math.max(0,f.sc-dt*.5);}
   f.dx+=f.vx*dt;f.dy+=f.vy*dt;f.vx*=Math.pow(.05,dt);f.vy*=Math.pow(.05,dt);if(f.sc<=0){f.vx=f.vy=0;f.dx=ez(f.dx,0,.8,dt);f.dy=ez(f.dy,0,.8,dt);}}
  /* the anglerfish: its lure glows, but dims and it ducks behind its rock whenever the Kraken looks its way. In phase 2 it gives up and swims off. */
  const an=s.ang,look=s.lx<-.25&&!dead;an.hide=ez(an.hide,look||p2&&an.gone<1?1:0,look?6:1.5,dt);an.lit=ez(an.lit,look?0:1,look?9:1.2,dt);if(p2&&s.p2t>1)an.gone=Math.min(1,an.gone+dt*.35);if(dead)an.gone=Math.max(0,an.gone-dt*.4);},
 /* ---- drawing ---- */
 /* the trench, painted once per size: god rays, the trench walls, the galleon, rocks and coral along the floor */
 /* painted at one pixel a cell and drawn scaled up, so it costs one small drawImage a frame */
 yard(g){const F=FXS.B_kraken,Y=F.lay2(g);if(F.L.yard)return F.L.yard;const{Q,sl,sr,st,rim}=Y,ox=fq(sl-8*Q,Q),oy=fq(st,Q),w=Math.ceil((sr-sl+16*Q)/Q)+1,h=Math.ceil((g.H-st+8)/Q)+1,mk=()=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv;},cv=mk(),c=cv.getContext('2d'),R=Math.round((rim-oy)/Q),S=SPs();
  const px=(i,j,col)=>{c.fillStyle=col;c.fillRect(Math.round(i),Math.round(j),1,1);},row=(a,b,j,col)=>{a=Math.round(a);b=Math.round(b);if(b>a){c.fillStyle=col;c.fillRect(a,Math.round(j),b-a,1);}};
  /* light from the surface: broad slanted shafts, a solid core and one checkered cell-band each side, dimmer with depth */
  const RAY=['#2c8c96','#1f7482','#175f6e','#114c5a','#0c3a48'],RL=R+4;for(let r=0;r<5;r++){const bx=w*(.02+r*.2),wd=[7,12,5,10,8][r];for(let j=0;j<RL;j++){const u=j/RL,x=bx+j*.34,hw=wd*(.5+u*.6),col=RAY[Math.min(4,Math.floor(u*5.2+(by(r,j)-.5)*.5))];
    for(let i=Math.floor(x-hw);i<=x+hw;i++){const e=Math.abs(i-x)/hw,k=(1-e)*1.5*(1-u*.75);if(k>.62||k>.26&&(i+j)%2===0||k>.1&&i%2===0&&j%4===(i%4?0:2))px(i,j,col);}}}
  /* the wreck: a galleon heeled over against the right wall, its stern windows still lit, its mainmast snapped, a rag of sail */
  {const gx=w-56,gy=R-39,tl=i=>Math.round(i*.16),OUTL='#07141a',wd=['#6a7a6c','#4a5c56','#354642','#243230','#18221f'];const G=new Map(),P=(i,j,col)=>G.set(Math.round(i)+','+Math.round(j),col);
   /* main mast, leaning, with its crow's nest and the snapped top */
   const mx=j=>16+j*.17;for(let j=0;j<50;j++){const x=Math.round(mx(j));P(x,-j,wd[1]);P(x+1,-j,wd[2]);if(j<30)P(x+2,-j,wd[3]);}P(mx(50),-50,wd[0]);P(mx(50)+1,-51,wd[1]);P(mx(50)+1,-50,wd[2]);
   for(let i=-4;i<=6;i++){P(mx(40)+i,-40,wd[0]);P(mx(40)+i,-39,wd[2]);if(i%2===0){P(mx(40)+i,-42,wd[1]);P(mx(40)+i,-41,wd[2]);}}for(let i=-4;i<=6;i++)P(mx(40)+i,-43,wd[1]);
   /* the yard, hanging crooked, and what is left of its sail */
   for(let i=-15;i<=15;i++){const y=-31+Math.round(i*.22);P(mx(31)+i,y,wd[0]);P(mx(31)+i,y+1,wd[2]);}
   const sc=['#9ab8b0','#7a9a96','#5a7a7a','#40605f'];for(let i=-13;i<=11;i++){const y0=-29+Math.round(i*.22),ln=Math.round(12+4*Math.sin(i*.8)+3*Math.sin(i*2.1)-(i>4?(i-4)*1.4:0));for(let j=0;j<ln;j++){if(Math.hypot(i+6,(j-6)*1.1)<2.3||Math.hypot(i-4,j-4)<1.6)continue;const f=((i+20)%6);P(mx(31)+i+Math.round(Math.sin(j*.35)*1.2),y0+j,sc[j<1?0:f<2?0:f<4?1:f<5?2:3]);}}
   /* ropes from the nest to the deck */
   for(let q=0;q<=26;q++){const u=q/26;if(q%4!==3){P(mx(40)-4-u*17,-39+u*37,wd[2]);P(mx(40)+6+u*14,-39+u*38,wd[2]);}}
   /* the hull: planks, a pale wale, gun ports, a hole stove in the side */
   for(let i=0;i<54;i++){const top=tl(i)+(i<5?2-Math.floor(i/2):0),bot=tl(i)+18-(i<9?Math.round((9-i)*1.3):0);for(let j=top;j<=bot;j++){const k=j-tl(i);let col=k<=0?wd[0]:k===5?wd[0]:k===6?wd[3]:k%3===2?wd[3]:(i*3+k*5)%11===0?wd[1]:wd[2];if(k>13)col=k%3===2?wd[4]:wd[3];if(k>=8&&k<=10&&i>8&&i<50&&i%8<3)col=k===8?wd[1]:OUTL;const hr=Math.hypot((i-21)*.8,k-12);if(hr<3.4)col=hr<2.6?OUTL:wd[1];P(i,j,col);}}
   for(let i=6;i<34;i+=3){P(i,tl(i)-1,wd[1]);P(i,tl(i)-2,wd[1]);}for(let i=5;i<34;i++)P(i,tl(i)-3,wd[0]);
   /* the stern castle and its lit windows */
   for(let i=34;i<54;i++)for(let k=1;k<=13;k++){const j=tl(i)-k;let col=k===13||k===7?wd[0]:k===12||k===6?wd[3]:i===34?wd[1]:k%3===0?wd[3]:wd[2];const v=(i-36)%6;if(i>=36&&v<3&&(k>=2&&k<=4||k>=8&&k<=10))col=v===1&&(k===3||k===9)?'#fff2b0':k===4||k===10?'#e8b048':'#f0cc68';P(i,j,col);}
   for(const[k,col]of G){const[i,j]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!G.has((i+a)+','+(j+b)))px(gx+i+a,gy+j+b,OUTL);}for(const[k,col]of G){const[i,j]=k.split(',').map(Number);px(gx+i,gy+j,col);}}
  /* the trench walls: ledges of dark rock in four shades, lit on their upper lips */
  const WL=['#2a5a62','#17383f','#0e252b','#081519'];for(const sd of[-1,1])for(let j=0;j<h;j++){const n=sd<0?0:40,lg=(j+n)%13,b0=(sd<0?22:24)+7*Math.sin((j+n)*.11)+4*Math.sin((j+n)*.37)+(lg<5?3-lg*.6:0),e=Math.round(b0);
   for(let k=0;k<e;k++){const i=sd<0?k:w-1-k,d=e-k;let c2=d<=1?1:d<=4?((k*3+j)%5===0?1:2):2+(vn2(i*.16,j*.2)>.52?1:0);if(lg===0&&d<8&&d>0&&hs(k>>1,j+n)>.25)c2=d<3?0:1;if(d>9)c2=3-(vn2(i*.12,j*.16)>.66?1:0);px(i,j,WL[c2]);}}
  /* coral and sponges on the ledges beside the jar, where the arms leave room */
  const wl=Math.round((g.L-ox)/Q),wr=Math.round((g.R-ox)/Q);for(const[k,i,j]of[['tu',1+8,R-8],['co',w-22,R-10],['co',7,R+46],['tu',w-20,R+58],['tu',8,R+92],['co',w-21,R+104]])c.drawImage(S[k],i,j);
  /* the ledge the anglerfish hides behind, a layer of its own */
  const rk=mk(),q=rk.getContext('2d'),RT=i=>R-24+Math.round(1.6*Math.sin(i*.5)+1.2*Math.sin(i*1.3))+(i>30?Math.round((i-30)*1.1):0);for(let i=0;i<42;i++)for(let j=RT(i);j<R+6;j++){const d=j-RT(i);q.fillStyle=d<0?0:d===0?'#4a7c80':d===1?WL[0]:vn2(i*.25,j*.3)>.55?WL[1]:WL[2];q.fillRect(i,j,1,1);}
  F.L.yard={cv,rk,ox,oy,cw:w,ch:h,w:w*Q,h:h*Q,R,lv:mk(),ik:mk()};F.L.yard.lx=F.L.yard.lv.getContext('2d');F.L.yard.ix=F.L.yard.ik.getContext('2d');return F.L.yard;},
 /* the backdrop: the still trench, then its live cast (kelp, the anglerfish, the fish) stamped on one small canvas a frame, one pixel a cell */
 bg0(c,g,s,t){if(!s.l)return;const F=FXS.B_kraken,Y=F.lay2(g),{Q,sl,sr,rim,fy}=Y,yd=F.yard(g),ga=fxArU(s);if(ga<=0)return;c.save();c.globalAlpha=ga;c.imageSmoothingEnabled=false;c.drawImage(yd.cv,yd.ox,yd.oy,yd.w,yd.h);
  const x=yd.lx,S=SPs(),R=yd.R,w=yd.cw;x.clearRect(0,0,w,yd.ch);x.globalAlpha=1;
  /* the fish school: little silver fish weaving across, scattering when an arm slams */
  if(s.fish)for(const f of s.fish){const u=((f.u+s.fx0)%1),i=(w+20)*u-10+f.dx/Q,j=(fy-yd.oy)/Q-36+Math.sin(u*9+f.o*2)*9+f.o*22+f.dy/Q,b=S[Math.floor(t*7+f.u*20)%2?'f0':'f1'];if(f.vx<0){x.save();x.translate(Math.round(i)+10,Math.round(j));x.scale(-1,1);x.drawImage(b,0,0);x.restore();}else x.drawImage(b,Math.round(i),Math.round(j));}
  /* the anglerfish: its lure sways and glows, it ducks behind its ledge when the Kraken looks its way */
  {const an=s.ang||{lit:1,hide:0,gone:0},i=Math.round(6-an.gone*42),j=Math.round(R-42+Math.sin(t*1.1)*1.2+an.hide*20),op=Math.sin(t*.9)>.2&&an.hide<.3;x.drawImage(S[op?'ao':'as'],i,j);
   const sw=Math.sin(t*1.7),pts=[[16,1],[17,-1],[18,-3],[20,-5],[22,-6],[24,-6],[26,-5+sw*.6],[27,-4+sw]];x.fillStyle='#64526e';for(const[a,b]of pts)x.fillRect(i+1+a,j+1+Math.round(b),1,1);
   const lx=i+1+28,ly=j+1+Math.round(-3+sw);if(an.lit>.1){const q=an.lit>.6?2:1;for(let b=-q-1;b<=q+1;b++)for(let a=-q-1;a<=q+1;a++){const d=Math.abs(a)+Math.abs(b);if(d>q+1)continue;if(d===q+1&&(a+b+9)%2===0)continue;x.fillStyle=d>=q?'#2f8f8c':d>0?'#8ff0dc':'#f4fff8';x.fillRect(lx+a,ly+b,1,1);}}else{x.fillStyle='#3a5a5c';x.fillRect(lx,ly,1,1);}
   x.drawImage(yd.rk,0,0);}
  /* kelp in the side strips: a stalk with blades and floats, swaying on slow sines */
  for(const sd of[-1,1])for(let k=0;k<2;k++){const bx=sd<0?5+k*8:w-7-k*8,b0=Math.round((g.bot-yd.oy)/Q)+4,n=k?74:56,C2=k?['#3f8a4e','#2a6a3e','#184a30']:['#2f7044','#205636','#123c28'];for(let j=0;j<n;j++){const sx=Math.round(Math.sin(t*.8+j*.09+k*2+sd)*j*.05),y=b0-j;x.fillStyle=C2[1];x.fillRect(bx+sx,y,1,1);x.fillStyle=C2[2];x.fillRect(bx+sx+1,y,1,1);
    if(j%7===3&&j<n-4){const z=(j/7|0)%2?1:-1,b1=bx+sx+(z>0?2:-1);x.fillStyle=C2[0];x.fillRect(b1,y,1,1);for(let q=1;q<5;q++){x.fillStyle=C2[q<3?0:1];x.fillRect(b1+z*q,y-q,1,1);x.fillStyle=C2[2];x.fillRect(b1+z*q,y-q+1,1,1);}}}}
  c.drawImage(yd.lv,yd.ox,yd.oy,yd.w,yd.h);fxSide(c,g,'kraken',Y.k,Q,yd.ox,yd.ox+yd.w,yd.oy,yd.ch,Y.z,F.side(R,Math.round((g.bot-yd.oy)/Q)),7);c.restore();},
 /* landscape: the trench goes on. The wall beside the jar is a pillar of rock; past it more open water, a kelp forest, a second pillar further off with lit vents, and far rock in the murk */
 side(R,B){return(P,sd,n,h)=>{const WL=['#2a5a62','#17383f','#0e252b','#081519'],s0=sd>0?40:0,H=(a,b)=>hs(a+(sd>0?313:0),b);
  /* far rock, flat, two planes */
  for(const[y0,am,col,f]of[[R-34,16,'#0c3038',.06],[R-8,12,'#0a262d',.1]])for(let d=0;d<n;d++){const t=y0-Math.round(am*Math.sin(d*f+sd)+am*.5*Math.sin(d*f*2.7+2));for(let j=t;j<h;j++)if(j>t+1||(d+j)%2)P(d,j,col);}
  /* shafts of light between the pillars */
  for(let r=0;r*34<n;r++)for(let j=0;j<R;j++){const u=j/R,x=30+r*34+(sd>0?j*.34:-j*.34)+H(r,2)*10,w=(4+H(r,3)*5)*(.6+u*.6);for(let i=Math.floor(x-w);i<=x+w;i++){const k=(1-Math.abs(i-x)/w)*1.4*(1-u*.8);if(k>.6||k>.25&&(i+j)%2===0)P(i,j,u<.25?'#1f7482':u<.5?'#175f6e':'#114c5a');}}
  /* the kelp forest: stalks from the seabed with floats and paired blades */
  for(let k=0;k<n/7;k++){const x=20+k*7+H(k,5)*5,nn=70+Math.floor(H(k,6)*80),C=k%3?['#2f7044','#205636','#123c28']:['#1c5040','#143c30','#0c2a24'];for(let j=0;j<nn;j++){const X=x+Math.sin(j*.07+k*1.7)*(2+j*.02),y=B+4-j;P(X,y,C[1]);P(X+1,y,C[2]);if(j%8===3&&j<nn-3){const z=(j>>3)%2?1:-1;P(X+z*2,y,'#6a9a4a');for(let q=1;q<7;q++){P(X+z*(q+1),y-Math.round(q*.8),C[0]);P(X+z*(q+1),y-Math.round(q*.8)+1,C[2]);}}}}
  /* a pillar: ledges every 13 rows with a lit lip, noise in four shades, its foot flaring into the seabed */
  const pil=(c0,w0,m)=>{for(let j=0;j<h;j++){const lg=(j+s0+m*5)%13,fl=j>B-26?Math.pow((j-B+26)/26,2)*9:0,wv=5*Math.sin((j+s0)*.11+m)+3*Math.sin((j+s0)*.37+m),a=m?Math.round(c0-w0-wv-(lg<5?3-lg*.6:0)-fl):-Math.round(3.2+1.6*Math.sin((j+s0)*.23)+1.3*Math.sin((j+s0)*.71)+(lg<5?1.4-lg*.3:0)),b=Math.round(c0+w0+wv*.8+(lg<5?3-lg*.6:0)+fl);
    for(let d=a;d<=b;d++){const e=Math.min(m?d-a:99,b-d);let q=e<=0?1:e<=3?((d*3+j)%5===0?1:2):2+(vn2(d*.14+m*9,j*.18)>.55?1:0);if(lg===0&&e<9&&H(d>>1,j)>.25)q=e<3?0:1;else if(lg===0&&H(d>>2,j)>.45)q=1;else if(lg===1&&e>8)q=3;P(d,j,WL[q]);}}};
  pil(4,9,0);for(let k=1;18+k*58<n+40;k++){pil(4+k*58,12+H(k,8)*6,k);}
  /* vents: cracks that glow, with a smoke of bubbles over each */
  for(let k=0;k*58<n;k++){const x=k?4+k*58:5,y=R+20+Math.floor(H(k,9)*50);for(let i=-3;i<=3;i++){const t=Math.round(Math.abs(i)*.5);P(x+i,y+t,'#ffb04a');P(x+i,y+t+1,'#c4501e');P(x+i,y+t-1,WL[0]);}for(let q=0;q<9;q++)P(x+Math.round(Math.sin(q*1.3)*2),y-5-q*5,q%3?'#4a9aa0':'#8ed0cc');}
  /* corals and tube sponges on the ledges and along the seabed */
  const cor=(x,y,k)=>{const C=[['#ff8a8a','#d84a5a','#8a2438'],['#ffc070','#e08a3a','#8a4a1e'],['#d8a0f0','#9a5ac0','#54306e']][k%3];if(k%2)for(const[a,l]of[[0,8],[-3,5],[3,6],[-5,3],[5,4]])for(let q=0;q<l;q++){P(x+a+(q>l-3&&a?Math.sign(a):0),y-q,C[q>l-2?0:1]);P(x+a+1,y-q,C[2]);}
   else for(const[a,l]of[[-3,6],[0,9],[3,5]]){for(let q=0;q<l;q++){P(x+a-1,y-q,C[0]);P(x+a,y-q,C[1]);P(x+a+1,y-q,C[2]);}P(x+a-1,y-l,C[1]);P(x+a,y-l,'#1a0a14');P(x+a+1,y-l,C[1]);}};
  for(let k=0;k<n/16;k++)cor(9+k*16+H(k,12)*7,B+2-Math.floor(H(k,13)*4),k+(sd>0?1:0));for(let k=0;k*58<n;k++)cor((k?20:15)+k*58,R+46-(k%2)*24,k+1);
  /* the seabed */
  for(let d=0;d<n;d++){const t=B+Math.round(1.5*Math.sin(d*.13)+Math.sin(d*.4));for(let j=t;j<h;j++)P(d,j,j===t?'#4a7c80':j<t+3?'#24505a':H(d,j)>.9?'#24505a':'#12323a');}};},
 /* the jar's floor becomes seabed: sand, shells, a coral, a half-buried anchor (painted once per size) */
 bed(g){const F=FXS.B_kraken,Y=F.lay2(g);if(F.L.bed)return F.L.bed;const{Q}=Y,cw=Math.ceil((g.R-g.L)/Q),ch=26,cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const c=cv.getContext('2d'),S=SPs(),top=i=>Math.round(17+1.4*Math.sin(i*.16)+.9*Math.sin(i*.41+1)),D=(k,u,y)=>c.drawImage(S[k],Math.round(cw*u-S[k].width/2),y);
  D('co',.3,5);D('an',.69,2);
  const SC=['#f4e2b0','#dcc288','#bfa068','#9a7c4c','#74593a'];for(let i=0;i<cw;i++){const y0=top(i);for(let j=y0;j<ch;j++){const d=j-y0;let k=d===0?0:d<3?1:d<6?2:3;const rp=Math.sin(i*.33+j*1.9);if(d>1&&rp>.86)k=Math.max(0,k-1);else if(d>1&&rp<-.88)k++;c.fillStyle=SC[k];c.fillRect(i,j,1,1);}}
  D('st',.45,12);D('s1',.56,14);D('s2',.83,14);
  F.L.bed={cv,w:cw*Q,h:ch*Q};return F.L.bed;},
 /* draws only the box the layer was stamped in this frame */
 blit(c,L,Y){const b=KRK.box(L.G)||L.G.pb;if(!b)return;const Q=Y.Q,w=b[2]-b[0]+1,h=b[3]-b[1]+1;c.drawImage(L.cv,b[0],b[1],w,h,Y.ox+b[0]*Q,Y.oy+b[1]*Q,w*Q,h*Q);},
 back(c,g,s,t){if(!s.l)return;const F=FXS.B_kraken,Y=F.lay2(g);if(F.rt==null)F.render(g,s,s.age);const{Q}=Y,dead=s.dnt!=null,dn=dead?s.dnt:0,a=dead?(dn<2.3?1:Math.max(0,1-(dn-2.3)/.6)):1;
  c.save();c.globalAlpha=s.p*Math.ceil(a*3)/3;c.imageSmoothingEnabled=false;
  const bd=F.bed(g);c.globalAlpha*=sm(s.age/1.2);c.save();c.beginPath();c.rect(g.L,g.bot-bd.h,g.R-g.L,bd.h+2*Q);c.clip();c.drawImage(bd.cv,g.L,g.bot-bd.h+2*Q,bd.w,bd.h);c.restore();c.globalAlpha=s.p*Math.ceil(a*3)/3;
  F.blit(c,F.L.b,Y);
  /* bubbles from its mantle */
  for(const b of s.bub){c.fillStyle='#bff4ff';const r=b.r*Q,x=fq(b.x,Q),y=fq(b.y,Q);c.fillRect(x,y-r,r,Q);c.fillRect(x-Q,y,Q,r);c.fillRect(x+r,y,Q,r);c.fillRect(x,y+r,r,Q);if(b.r>1){c.fillStyle='#ffffff';c.fillRect(x,y,Q,Q);}}
  c.restore();},
 front(c,g,s,t){if(!s.l)return;const F=FXS.B_kraken,Y=F.lay2(g),{Q}=Y,l=s.l,dead=s.dnt!=null,dn=dead?s.dnt:0,a=dead?(dn<2.3?1:Math.max(0,1-(dn-2.3)/.6)):1;
  c.save();c.globalAlpha=s.p*Math.ceil(a*3)/3;c.imageSmoothingEnabled=false;F.blit(c,F.L.f,Y);
  /* the shifting fruit: washed in the Kraken's colour right now, with a ring of its spots running round it */
  if(l.sf&&!dead){const[x,y,r]=l.sf,cyc=s.p2t!=null?s.age/2.4+4:s.age/7;F.tint(c,x,y,r,cyc,s.age,Q);}
  if(s.ink.length)F.inkDraw(c,g,s,Y);
  c.restore();},
 /* the ink: one billowing cloud from all the puffs, four shades lit from the upper left, eaten away in a dither as it thins */
 inkDraw(c,g,s,Y){const F=FXS.B_kraken,yd=F.yard(g),{Q}=Y;let a=1e9,b=1e9,e=-1e9,f=-1e9;const P=s.ink.map(q=>{const o={x:(q.x-yd.ox)/Q,y:(q.y-yd.oy)/Q,r:q.r/Q};a=Math.min(a,o.x-o.r);b=Math.min(b,o.y-o.r);e=Math.max(e,o.x+o.r);f=Math.max(f,o.y+o.r);return o;});
  a=Math.max(0,Math.floor(a)-1);b=Math.max(0,Math.floor(b)-1);e=Math.min(yd.cw-1,Math.ceil(e)+1);f=Math.min(yd.ch-1,Math.ceil(f)+1);const w=e-a+1,h=f-b+1;if(w<1||h<1)return;const im=yd.ix.createImageData(w,h),D=im.data,th=cl((s.ink[0].t-.75)/1.5,0,1);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){let m=0,lt=0;for(const o of P){const dx=(i+a-o.x)/o.r,dy=(j+b-o.y)/o.r,d=dx*dx+dy*dy;if(d<1){const v=1-d;if(v>m){m=v;lt=-(dx*.6+dy*.8);}}}
   if(m<=.04)continue;const n=by(i+a,j+b);if(m<.16&&n>m*6||n<th*1.15-(m-.4)*.5)continue;const k=lt*(1-m*.55)+(n-.5)*.22,C3=INKC[k>.58?3:k>.3?2:k>-.05?1:0],q=(j*w+i)*4;D[q]=C3[0];D[q+1]=C3[1];D[q+2]=C3[2];D[q+3]=255;}
  yd.ix.clearRect(0,0,yd.cw,yd.ch);yd.ix.putImageData(im,a,b);c.save();c.globalAlpha=1;c.drawImage(yd.ik,a,b,w,h,yd.ox+a*Q,yd.oy+b*Q,w*Q,h*Q);c.restore();},
 tint(c,x,y,r,cyc,t,Q){const col=KRK.tone(cyc,3),dk=KRK.tone(cyc,1);c.save();c.globalAlpha*=.26;c.fillStyle=col;for(let j=-r;j<=r;j+=Q){const hw=Math.sqrt(Math.max(0,r*r-j*j));c.fillRect(fq(x-hw,Q),fq(y+j,Q),fq(hw*2,Q)||Q,Q);}c.restore();
  c.fillStyle=dk;for(let k=0;k<8;k++){const an=t*2.2+k*Math.PI/4,R=r+Q*1.5;c.fillRect(fq(x+Math.cos(an)*R,Q),fq(y+Math.sin(an)*R,Q),Q,Q);}},
 top(c,g,s,t){if(!s.l)return;const l=s.l,Q=FXS.B_kraken.lay(g).Q;if(l.hs&&s.dnt==null&&l.hx!=null)FXS.B_kraken.tint(c,l.hx,l.hy,l.hr,s.age/2.4+4,s.age,Q);},
 ev(s,n,o,A,g){if(!s.l||!s.l.p||s.dnt!=null)return;const F=FXS.B_kraken,x0=(g.L+g.R)/2;
  if(n==='kshift'){s.shT=0;s.shX=o.x;s.shY=o.y;s.shS=o.x<x0?-1:1;s.ampT=Math.max(s.ampT||0,.5);}
  if(n==='klock'){s.plT=0;s.ampT=1.3;const Y=F.lay(g);for(let k=0;k<6;k++)F.bubble(s,Y.x0+(Math.random()-.5)*20*Y.Q,Y.fy-36*Y.Q,.8);}
  if(n==='kbig'){s.stT=0;s.flash=1;s.flinch=1;s.plT=null;s.tsT=null;}}
};
})();

/* ---------- The Kraken's map (art/maps/kraken-map.js, 18 Dec 2026): the deep. The whole road runs along the sea bed under green-blue water, light falling in shafts from the surface, reef walls crusted with coral, kelp swaying, a broken galleon on the top shelf with its mast snapped, an anchor, a sunken chest, sea urchins and shells, and an anglerfish lurking on the middle shelf with its lure.
 The Kraken rises out of the black trench on the floor, drawn by its own jar scene (FXS.B_kraken) at its true size, the biggest thing on any map.
 Kelp and light shafts sway on sines, fish schools and a jellyfish drift and wrap off the map, bubbles rise and wrap: nothing visibly restarts. ---------- */
if(typeof MPF!=='undefined')MPF.kraken=()=>{const{W,H,hs,by,vn,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,signs,boss,rock,drift,zz,own}=MK;
const C={sea:['#04121c','#061826','#081e2e','#0a2636','#0c2e40','#10384a','#144254','#1a4e60','#22596a'],
 g1:['#6e8a7e','#5e7a70','#4e6a62','#405a54','#324a46'],g2:['#62807a','#52706a','#44605c','#36504e','#2a4040'],g3:['#4a6866','#3c5858','#2e4a4c','#223c40','#162e34'],
 reef:['#7a7c86','#62646e','#4c4e5a','#383a46','#262834'],coral:['#e8705a','#c4504a','#8e3640'],coral2:['#e8a0c8','#b870a0','#7a4a74'],fan:['#f0c050','#c89838','#8a6a2a'],
 path:['#c8b890','#ae9e78','#928462','#766a50','#5a503e'],shell:['#f0e4d0','#c8b8a0','#8e8070'],wood:['#6a5040','#544032','#3e2e26','#2a2018','#1a140e'],
 sail:['#a8a490','#86826e','#625e50'],kelp:['#5a8a3a','#447030','#305626','#20401c'],urch:['#3a2a4a','#24182e'],gold:['#ffe066','#f0b030','#a87420'],
 iron:['#6a7078','#4e545c','#363a42'],light:['#1c5464','#16485a','#123e50'],bub:['#bfe8f0','#6ab0c4'],fish:['#e8c048','#a87820','#ffe890'],fish2:['#8cc8d8','#4a86a0','#e0f8ff'],
 jel:['#e0b0e0','#b080c0','#7a5a90'],ang:['#3a3040','#2a2230','#1a1420'],lure:['#e8fff0','#a0f0c8','#40c088'],cloth:['#2f9e8a','#217a6a','#165a4e','#0c3a34']};
const sp=sprs();
/* the broken galleon: a tilted hull with gun ports, a snapped mast, a rag of sail */
function galleon(G,x,y){ob(G);for(let j=0;j<9;j++){const l=x+Math.round(j*1.1)+(j<2?2-j:0),r=x+30-Math.round(j*.6)-(j<1?2:0);for(let i=l;i<=r;i++){const tilt=Math.round((i-x)*.08);const Y=y-9+j+tilt;
  px(G,i,Y,j===0?C.wood[0]:j===8?C.wood[4]:j===3&&(i-x)%5===2?C.wood[4]:(j%3===2?C.wood[3]:i===l?C.wood[1]:C.wood[2]));}}
 /* the stern castle */
 for(let j=0;j<6;j++)for(let i=0;i<7;i++)px(G,x+23+i,y-14+j+2,j===0?C.wood[0]:i===0?C.wood[1]:(i+j)%4===0?C.wood[4]:C.wood[2]);
 /* a hole broken in the side */
 ball(G,x+12,y-5,2.6,2,[C.sea[1],C.sea[1],C.sea[0],C.sea[0],C.sea[0]]);ol(G);
 ob(G);rope(G,[[x+15,y-9,1],[x+19,y-24,.8]],C.wood);rope(G,[[x+19,y-24,.6],[x+24,y-26,.5]],C.wood);ol(G);
 ob(G);for(let j=0;j<9;j++)for(let i=0;i<7-Math.floor(j/2);i++){if(hs(i,j*5)>.86)continue;px(G,x+20+i,y-23+j+Math.round(i*.2),j===0?C.sail[0]:i===0?C.sail[0]:C.sail[(i+j)%3?1:2]);}ol(G);}
/* the anchor half buried */
function anchor(G,x,y){ob(G);rect(G,x,y-10,1,10,C.iron[1]);rect(G,x-2,y-9,5,1,C.iron[0]);px(G,x,y-11,C.iron[0]);px(G,x-1,y-12,C.iron[1]);px(G,x+1,y-12,C.iron[1]);px(G,x,y-13,C.iron[1]);
 for(let i=1;i<=4;i++){px(G,x-i,y-Math.max(0,3-i),C.iron[i<3?1:0]);px(G,x+i,y-Math.max(0,3-i),C.iron[i<3?1:2]);}px(G,x-4,y-3,C.iron[0]);px(G,x+4,y-3,C.iron[2]);ol(G);}
/* the sunken chest, lid ajar */
function chest(G,x,y){ob(G);rect(G,x,y-5,9,6,(i,j)=>j===0?C.wood[0]:i===0||i===8||j===5?C.wood[3]:i===4?C.iron[1]:C.wood[2]);rect(G,x,y-8,9,2,(i,j)=>j===0?C.wood[1]:C.wood[3]);
 for(let i=1;i<8;i++)px(G,x+i,y-6,i%3===0?C.gold[0]:C.gold[1]);px(G,x+4,y-3,C.gold[2]);ol(G);}
/* coral: a branching red tree and a pink cluster and a gold fan */
function coralTree(G,x,y,h,S){ob(G);rope(G,[[x,y,1.2],[x,y-h,.6]],S);rope(G,[[x,y-h*.4,.8],[x-3,y-h*.8,.5]],S);rope(G,[[x,y-h*.55,.8],[x+3,y-h*.95,.5]],S);ol(G);}
function coralBall(G,x,y,S){ob(G);ball(G,x,y-2,3,2.2,[S[0],S[0],S[1],S[2],S[2]]);for(let i=-2;i<=2;i+=2)px(G,x+i,y-4,S[0]);ol(G);}
function fan(G,x,y,r){ob(G);for(let a=-1.3;a<=1.3;a+=.18)for(let k=1;k<=r;k++){const X=Math.round(x+Math.sin(a)*k),Y=Math.round(y-Math.cos(a)*k*.9);if(k===r||(k+Math.round(a*5))%3===0)px(G,X,Y,k===r?C.fan[0]:C.fan[1]);}rect(G,x,y-1,1,2,C.fan[2]);ol(G);}
function urchin(G,x,y){ob(G);ball(G,x,y-1,1.6,1.3,[C.urch[0],C.urch[0],C.urch[1],C.urch[1],C.urch[1]]);for(const[a,b]of[[-3,-1],[3,-1],[0,-4],[-2,-3],[2,-3]])px(G,x+a,y+b,C.urch[0]);ol(G);}
function shell(G,x,y){ob(G);px(G,x,y,C.shell[1]);px(G,x+1,y,C.shell[0]);px(G,x+2,y,C.shell[1]);px(G,x+1,y-1,C.shell[0]);px(G,x,y+1,C.shell[2]);px(G,x+2,y+1,C.shell[2]);ol(G);}
function skull(G,x,y){ob(G);rect(G,x,y-3,4,3,C.shell[1]);px(G,x+1,y-2,C.wood[4]);px(G,x+3,y-2,C.wood[4]);px(G,x+1,y,C.shell[2]);px(G,x+3,y,C.shell[2]);ol(G);}
function barrel(G,x,y){ob(G);rect(G,x,y-5,5,6,(i,j)=>j===1||j===4?C.iron[1]:i===0?C.wood[1]:i===4?C.wood[3]:C.wood[2]);ol(G);}
function world(){const G=cg();
 /* the water: dark at the surface edges, brightest where the light falls in */
 sky(G,C.sea.slice().reverse(),{pw:1,lx:46,ly:-6,lr:40,la:1.4});
 /* faint far reef ridge */
 ridge(G,x=>6+Math.sin(x/11)*1.4+Math.sin(x/4)*.5,[C.reef[3],C.reef[3],C.reef[4],C.reef[4],C.reef[4]],{lit:1,dn:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5,tint:(x,y,z,col,v,d)=>{if(z!==5)return null;
  /* the trench: the floor darkens to black where the Kraken rises */
  const f=(y-112)/40+Math.abs(x-48)/-90;if(f>.2&&by(x,y)<f-.2)return f>.75?C.sea[0]:f>.5?C.g3[4]:C.g3[3];return null;}});
 wall(G,2,C.reef,{st:'stone',moss:['#c4504a','#e8a0c8']});wall(G,4,C.reef,{st:'block',moss:['#f0c050','#5a8a3a']});
 lane(G,{p:C.path,f:C.shell,st:'sand'});
 /* the top shelf: the galleon, its spilled barrels, coral */
 galleon(G,60,52);barrel(G,54,52);barrel(G,92,50);coralTree(G,12,48,9,C.coral);coralBall(G,22,52,C.coral2);fan(G,40,42,5);urchin(G,30,47);shell(G,70,44);shell(G,8,54);skull(G,48,46);
 /* the middle shelf: the anchor, the chest, coral */
 anchor(G,78,98);chest(G,84,98);coralTree(G,90,92,10,C.coral);coralBall(G,70,100,C.coral2);fan(G,8,92,6);fan(G,52,100,4);urchin(G,16,99);urchin(G,62,84);shell(G,26,80);shell(G,44,96);
 /* the floor edge: a few rocks */
 rock(G,6,124,4,3,C.reef,C.coral[1]);rock(G,90,128,4,3,C.reef,C.fan[1]);coralBall(G,8,118,C.coral);
 return MK.cv(G);}
function fore(){const G=cg();rock(G,3,159,5,3,C.reef,C.coral[1]);rock(G,93,158,4,3,C.reef,C.coral2[1]);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let i=0;i<4;i++)px(G,12+i,1+(i%2),C.coral[i%2]);},
 born:G=>{px(G,16,3,C.shell[0]);px(G,17,4,C.shell[1]);px(G,16,5,C.shell[0]);}});
/* The Kraken, drawn for the map (18 Dec, second pass) in its jar's palette and design: the egg mantle running coral into violet, the broad violet head,
   two yellow eyes under heavy lids with slit pupils, and eight arms with rows of pale suckers (two curling up, two hanging long, two spreading, two small in front).
   Nothing is cut from the jar, so every arm ends in its own tip. Its arms sway on one 4 s cycle (24 cached frames) and it blinks once a cycle.
   Before the boss stop it is only a dark squid shape jetting across the far water. At the stop it jets in from the right in three strokes, arms trailing,
   stops in a burst of its own ink, and the ink clears on it rearing up over the player. */
const KP={r:['#f28a68','#cc4a3e','#962432','#5a1222','#2a0814'],p:['#cc94e0','#9a58c0','#683092','#3e1a60','#1e0c34'],su:'#f2dccc',e:['#fff09a','#e8b830','#a8700e','#4a2806'],o:'#0e0718',ink:['#1e0c34','#140a24','#0a0612']};
const KW=86,KH=64,KX=43,KPER=4,TAU=Math.PI*2;
/* arm shapes for the left side (the right mirrors them): bend th(s)=a0+k0*s+k1*s*s, swaying more toward the tip */
const KARM=[{l:0,bx:KX-10,by:39,L:29,r:2.3,a0:Math.PI-.15,k0:-.126,k1:.00282,ph:0,sw:.22},
 {l:0,bx:KX-9,by:31,L:27,r:2.1,a0:Math.PI+.25,k0:.02,k1:.0041,ph:1.3,sw:.28},
 {l:1,bx:KX-7,by:40,L:19,r:1.9,a0:2.5,k0:0,k1:.0058,ph:2.4,sw:.3},
 {l:1,bx:KX-3,by:41,L:10,r:1.4,a0:1.75,k0:0,k1:.0142,ph:3.1,sw:.35}];
function kArm(G,P,r0,S1,S2,sil,col){ob(G);const id=G.n,n=P.length,cut=Math.floor(n*.62),R=i=>Math.max(sil?.72:.55,r0*(1-.78*i/(n-1)));
 const seg=(a,b,S)=>rope(G,P.slice(a,b+1).map((p,j)=>[p[0],p[1],R(a+j)]),S,col?{f:()=>col}:{});seg(0,cut,S1);seg(cut,n-1,S2);
 if(!sil){for(let i=2;i<n-2;i+=2){const[x0,y0]=P[i-1],[x1,y1]=P[i+1],dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1,[ax,ay]=P[i-2],[bx2,by2]=P[i+2],cr=(x1-ax)*(by2-y1)-(y1-ay)*(bx2-x1),sg=cr>=0?1:-1,
   nx=-dy/d*sg,ny=dx/d*sg,r=R(i),X=Math.round(P[i][0]+nx*(r-.3)),Y=Math.round(P[i][1]+ny*(r-.3));if(own(G,X,Y,id)&&r>.9)px(G,X,Y,KP.su);}
  ol(G);}}
function kPts(A,sd,ph){const N=Math.ceil(A.L/1.1),ds=A.L/N,P=[];let x=A.bx,y=A.by;for(let i=0;i<=N;i++){const s=i*ds;P.push([sd>0?2*KX-x:x,y]);
  const th=A.a0+A.k0*s+A.k1*s*s+A.sw*Math.sin(ph+A.ph+(sd>0?1.9:0)-s*.2)*(s/A.L)*2;x+=Math.cos(th)*ds;y+=Math.sin(th)*ds;}return P;}
function kBody(G,cx,my,hy,mrx,mry,hrx,hry,sil,col){ob(G);
 for(let y=Math.floor(my-mry);y<=Math.ceil(my+mry);y++)for(let x=Math.floor(cx-mrx-2);x<=Math.ceil(cx+mrx+2);x++){const v=(y+.5-(my-mry))/(2*mry),rx=mrx*(.82+.22*v),u=(x+.5-cx)/rx,w=(y+.5-my)/mry,d=u*u+w*w;if(d>1.02)continue;
  if(sil){px(G,x,y,col);continue;}const L=(u*-.45+w*-.5)*.8+(1-d)*.35+.12+by(x,y)*.22-.11,k=L>.74?0:L>.42?1:L>.05?2:L>-.35?3:4,red=v<.4||(v<.52&&by(x,y)>(v-.4)/.12);
  px(G,x,y,(red?KP.r:KP.p)[k]);if(!red||hs(x,y)<.94)continue;px(G,x,y,KP.r[Math.min(4,k+1)]);}
 if(sil){for(let y=Math.floor(hy-hry);y<=hy+hry;y++)for(let x=Math.floor(cx-hrx);x<=cx+hrx;x++){const u=(x+.5-cx)/hrx,w=(y+.5-hy)/hry;if(u*u+w*w<=1.02)px(G,x,y,col);}return;}
 ball(G,cx,hy,hrx,hry,KP.p);}
function kEye(G,cx,cy,rx,ry,blink,look){ball(G,cx,cy,rx+1.6,ry+1.3,[KP.p[2],KP.p[2],KP.p[3],KP.p[3],KP.p[4]],{hl:0});
 for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const u=(x+.5-cx)/rx,w=(y+.5-cy)/ry,d=u*u+w*w;if(d>1.02)continue;
  const lid=blink?w<.75:w<-.2;if(lid){px(G,x,y,w>(blink?.45:-.5)?KP.p[3]:KP.p[1]);continue;}px(G,x,y,d>.6?KP.e[2]:u<-.2&&w<.3?KP.e[0]:KP.e[1]);}
 if(!blink){const Y=Math.round(cy+ry*.45),X=Math.round(cx+look);for(let i=-2;i<=1;i++)px(G,X+i,Y,i===-2||i===1?KP.e[3]:KP.o);px(G,Math.round(cx-rx*.5),Math.round(cy+ry*.05),'#ffffff');}}
/* the Kraken at rest: arms sway, eyes look down at the player and blink */
function kIdle(ph,blink){MK.setK(KP.o);try{const G=cg(KW,KH);
 for(const A of KARM.filter(a=>!a.l))for(const sd of[-1,1])kArm(G,kPts(A,sd,ph),A.r,KP.r.slice(0,4),KP.p.slice(1,5));
 kBody(G,KX,17,34,11.5,14.5,15,8.8);kEye(G,KX-7.5,34,3.6,3,blink,-.5);kEye(G,KX+7.5,34,3.6,3,blink,.5);ol(G);
 for(const A of KARM.filter(a=>a.l))for(const sd of[-1,1])kArm(G,kPts(A,sd,ph),A.r,A.bx>KX-5?KP.p.slice(0,4):KP.r.slice(0,4),KP.p.slice(1,5));
 return MK.cv(G);}finally{MK.setK();}}
/* the Kraken jetting left: mantle first, head and eye behind it, the eight arms trailing right; open spreads them for a stroke, 0 bunches them for the jet */
const SW_W=70,SW_H=44;
function kSwim(S,open,wv,sil,col){MK.setK(KP.o);try{const w=Math.ceil(SW_W*S)+2,h=Math.ceil(SW_H*S)+2,G=cg(w,h),cy=h/2;
 for(let i=0;i<8;i++){const L=(27+(i%3)*2.5)*S,N=Math.max(4,Math.ceil(L/1.1)),ds=L/N,P=[];let x=35*S,y=cy+(i-3.5)*1.4*S;
  for(let j=0;j<=N;j++){P.push([x,y]);const s=j*ds/S,th=(i-3.5)*(.07+.17*open)+.22*Math.sin(wv+i*.9-s*.3)*(s/27)+(s>20?(i<4?-1:1)*(s-20)*.03:0);x+=Math.cos(th)*ds;y+=Math.sin(th)*ds;}
  if(i%2===0)kArm(G,P,2.6*S,KP.r.slice(0,4),KP.p.slice(1,5),sil,col);}
 if(sil){ob(G);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=(x+.5-17*S)/(13*S),v=(y+.5-cy)/(8.5*S),u2=(x+.5-29*S)/(7*S),v2=(y+.5-cy)/(7.5*S);if(u*u+v*v<=1||u2*u2+v2*v2<=1)px(G,x,y,col);}}
 else{ob(G);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u0=(x+.5-17*S)/(13*S),v0=(y+.5-cy)/(8.5*S),rx=1-.18*Math.max(0,-u0),u=u0/rx,d=u*u+v0*v0;if(d>1.02)continue;
   const L=(u*-.3+v0*-.6)*.8+(1-d)*.35+.12+by(x,y)*.22-.11,k=L>.74?0:L>.42?1:L>.05?2:L>-.35?3:4,hh=(x+.5)/(30*S),red=hh<.45||(hh<.58&&by(x,y)>(hh-.45)/.13);px(G,x,y,(red?KP.r:KP.p)[k]);}
  ball(G,29*S,cy,7*S,7.5*S,KP.p);kEye(G,27.5*S,cy-1.5*S,3*S,2.5*S,0,-.8*S);ol(G);}
 for(let i=1;i<8;i+=2){const L=(27+(i%3)*2.5)*S,N=Math.max(4,Math.ceil(L/1.1)),ds=L/N,P=[];let x=34*S,y=cy+(i-3.5)*1.4*S;
  for(let j=0;j<=N;j++){P.push([x,y]);const s=j*ds/S,th=(i-3.5)*(.07+.17*open)+.22*Math.sin(wv+i*.9-s*.3)*(s/27)+(s>20?(i<4?-1:1)*(s-20)*.03:0);x+=Math.cos(th)*ds;y+=Math.sin(th)*ds;}
  kArm(G,P,2.6*S,KP.r.slice(0,4),KP.p.slice(1,5),sil,col);}
 return MK.cv(G);}finally{MK.setK();}}
const KC={};const kc=(k,f)=>KC[k]||(KC[k]=f());
/* one jet stroke over f in 0..1: the arms open while it coasts, then snap shut and it surges */
const kOpen=f=>f<.45?f/.45:Math.max(0,1-(f-.45)/.18),kMove=f=>f<.45?.1*f/.45:.1+.9*(1-Math.pow(1-(f-.45)/.55,2.2));
/* far off: a dark squid shape crossing the open water above the reef, one stroke a second, 34 strokes a crossing, so it wraps unseen */
function kFar(t){const S=.3,per=34,span=W+30,k=Math.floor(t),f=t-k,p=(((k%per)+kMove(f))/per)%1,op=Math.round(kOpen(f)*4)/4,wv=Math.floor(f*6)/6*TAU;
 const cv=kc('far'+op+'|'+Math.round(wv*10),()=>kSwim(S,op,wv,1,'#06141e'));return{k:'kfar'+op+'|'+Math.round(wv*10),x:Math.round(W+6-p*span),y:Math.round(6+Math.sin(t/per*TAU*2)*2),w:cv.width,h:cv.height,cv,bk:1};}
const KIX=48-KX,KIY=143-KH,KDUR=2.1;
/* the far shape fades out over KFD s once the player reaches the stop; the entrance waits KED s so the two never overlap */
const KFD=.8,KED=1;
function kDis(c,lv){const q=document.createElement('canvas');q.width=c.width;q.height=c.height;const g=q.getContext('2d');g.drawImage(c,0,0);const im=g.getImageData(0,0,q.width,q.height),D=im.data;
 for(let y=0;y<q.height;y++)for(let x=0;x<q.width;x++)if(by(x,y)<lv)D[(y*q.width+x)*4+3]=0;g.putImageData(im,0,0);return q;}
function kEnc(b,ea,t){const sx0=W+2,sx1=48-Math.round(29),sy=KIY+30-SW_H/2;
 if(ea<KDUR){const st=Math.min(2,Math.floor(ea/.7)),f=ea/.7-st,op=Math.round(kOpen(f)*4)/4,wv=Math.floor(ea*10)/10*TAU*1.6,q=(st+kMove(f))/3,x=Math.round(sx0+(sx1-sx0)*q),y=Math.round(sy+Math.sin(ea*3)*2);
  const key='ksw'+op+'|'+Math.round(wv*10)%63,cv=kc(key,()=>kSwim(1,op,wv,0));b.push({k:key,x,y,w:cv.width,h:cv.height,cv,z:146});
  for(let i=0;i<9;i++){const a=(ea*1.8+i/9)%1,bx2=x+46+i*3+Math.round(Math.sin(i*2.3+ea*4)*2),by2=Math.round(y+SW_H/2-a*14+(i%3)*2-2);if(bx2<W)b.push({k:'kb0',x:bx2,y:by2,w:1,h:1,cv:bub1,z:146.1});}}
 const ri=ea-KDUR;if(ri>=-.15){const ph=((t%KPER)+KPER)%KPER/KPER*TAU,fr=Math.floor(ph/TAU*24)%24,bl=fr===21||fr===22?1:0,key='kid'+fr+'b'+bl,cv=kc(key,()=>kIdle(fr/24*TAU,bl)),sh=ri>.15&&ri<.55?((Math.floor(ri*24)%2)?1:-1):0;
  if(ri>.12)b.push({k:key,x:KIX+sh,y:KIY,w:KW,h:KH,cv,z:146});
  if(ri<.75){const u=(ri+.15)/.9,key2='kink'+Math.floor(u*12),c2=kc(key2,()=>kInk(u));b.push({k:key2,x:44-31,y:KIY+2,w:62,h:56,cv:c2,z:146.2});}}}
/* the ink burst: dark violet puffs that swell, then thin out in a dither and are gone */
function kInk(u){const G=cg(62,56);const R=15+u*16,keep=u<.35?1:1-(u-.35)/.65;for(let k=0;k<9;k++){const a=k/9*TAU+.4,d=k?R*.55:0,cx=31+Math.cos(a)*d,cy=30+Math.sin(a)*d*.8,r=R*(k?.5:.7);
  for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){const dd=Math.hypot(x+.5-cx,y+.5-cy)/r;if(dd>1||by(x,y)>=keep*(1.15-dd*.5))continue;px(G,x,y,KP.ink[dd<.45?2:dd<.8?1:0]);}}return MK.cv(G);}
const bub1=(()=>{const G=cg(1,1);px(G,0,0,'#bfe8f0');return MK.cv(G);})();
/* light shafts from the surface: 8 cached frames, the shafts sway together on a whole 8 s cycle */
const SH=[];
function shaftF(k){if(SH[k])return SH[k];const G=cg(W,34),s=Math.sin(k/8*Math.PI*2);
 for(const[x0,w,sl]of[[14,4,.5],[36,6,.3],[58,3,.42],[76,5,.2]])for(let y=0;y<34;y++){const cx=x0+y*sl+s*(y/12),hw=w*(.6+y/40);for(let x=Math.floor(cx-hw);x<=cx+hw;x++){if(x<0||x>=W||y>=mT(x)-1)continue;const e=Math.abs(x-cx)/hw,f=(1-e)*(1-y/40);if(f>.45)px(G,x,y,C.light[1]);else if(f>.25)px(G,x,y,C.light[2]);else if(by(x,y)<f*2.4)px(G,x,y,C.light[2]);}}
 return SH[k]=MK.cv(G);}
/* kelp: three stalks, 12 cached sway frames on a whole 4 s cycle */
const KL=[[4,100,26],[34,148,22],[94,152,24]],KF=[];
function kelpF(k){if(KF[k])return KF[k];const G=cg(W,H),a=k/12*Math.PI*2;
 for(const[x,y,h]of KL){ob(G);for(let j=0;j<h;j++){const sw=Math.sin(a+j*.22)*(j/h)*3,X=Math.round(x+sw);px(G,X,y-j,C.kelp[j%5===0?0:1]);px(G,X+1,y-j,C.kelp[2]);if(j>3&&j%4===1){const s=(j>>2)%2?1:-1;px(G,X+(s>0?2:-1),y-j,C.kelp[0]);px(G,X+(s>0?3:-2),y-j-1,C.kelp[1]);}}ol(G);}
 return KF[k]=MK.cv(G);}
/* the anglerfish half hidden on the middle shelf; its lure pulses on a whole 3 s cycle and its jaw works slowly */
const ANG=[['...l.....','..l......','..d......','.aaaaa...','aaaaaaab.','aewaaaabb','attttaab.','.aaaaa...'],['...l.....','..l......','..d......','.aaaaa...','aaaaaaab.','aewaaaabb','attttaab.','.atatab..']];
const BUB=Array.from({length:14},(_,i)=>[6+hs(i,4)*84,hs(i,5),.6+hs(i,6)*.8]);
const SCH=[[3,19,0,C.fish],[2.4,66,40,C.fish2]],FISH=[['e...hhh..','ee.hffkf.','.eefffffh','ee.fffff.','e...eee..'],['....hhh..','e..hffkf.','eeefffffh','e..fffff.','....eee..']],JEL=[['..aaa..','.awaab.','aaaabbc','abbbbbc','.b.b.b.','.b.c.b.','b..c..b','b.c...b','..c..b.'],['..aaa..','.awaab.','aaaabbc','.bbbbb.','.b.b.b.','b..c..b','b...c.b','.b..c.b','...c.b.']];
MAPS.kraken={world,fore,sign,
 fx(b,t,P,st){const ea=MK.ST.ea;
  {const k=Math.floor(t*2)%8;b.push({k:'ksh'+k,x:0,y:0,w:W,h:34,bk:1,cv:shaftF(k)});}
  /* at the stop the far shape dissolves in a dither first (KFD s), and only then does the Kraken come in */
  if(!(ea>=0))b.push(kFar(t));else if(ea<KFD){const f=kFar(t),lv=Math.floor(ea/KFD*6+1)/7,key=f.k+'|d'+lv;f.cv=kc(key,()=>kDis(f.cv,lv));f.k=key;b.push(f);}
  {const k=Math.floor(t*3)%12;b.push({k:'kkl'+k,x:0,y:0,w:W,h:H,bk:1,z:150,cv:kelpF(k)});}
  /* the anglerfish, lure glowing */
  {const j=Math.floor(t/4)%2,g=(Math.sin(t/3*Math.PI*2)+1)/2,lc=g>.66?0:g>.33?1:2,kk='ang'+j+lc;b.push({k:kk,x:20,y:86,w:9,h:8,bk:1,cv:sp(kk,9,8,G=>{ob(G);grid(ANG[j],{l:C.lure[lc],d:C.ang[0],a:C.ang[1],b:C.ang[2],e:C.lure[1],w:C.ang[2],t:C.shell[0]},G,0,0);ol(G);})});}
  /* two fish schools swim across and wrap, a jellyfish drifts the other way */
  SCH.forEach(([v,y,ph,S],si)=>{for(let f=0;f<4;f++){const x=drift(t,v,10,ph+f*11+(f%2)*4),Y=Math.round(y+(f%3)*4+Math.sin(t*1.2+f)*1.5),q=Math.floor(t*4+f*1.7)%2,kk='kf'+si+q;b.push({k:kk,x:x-2,y:Y-1,w:11,h:7,cv:sp(kk,11,7,G=>{ob(G);grid(FISH[q],{f:S[0],e:S[1],h:S[2],k:'#1a1028'},G,1,1);ol(G);})});}});
  {const x=W-drift(t,1.2,9,30),bob=Math.sin(t/4*Math.PI*2),y=Math.round(40+bob*3),fr=bob>0?0:1,kk='kj'+fr;b.push({k:kk,x,y,w:9,h:11,cv:sp(kk,9,11,G=>{ob(G);grid(JEL[fr],{w:'#fff0ff',a:C.jel[0],b:C.jel[1],c:C.jel[2]},G,1,1);ol(G);})});}
  /* bubbles rise from the wreck and the reef and wrap */
  BUB.forEach(([x0,s,v],i)=>{const span=160,u=((t*v*6+s*span)%span),y=Math.round(150-u),x=Math.round(x0+Math.sin(t*1.5+i)*1.2),big=i%3===0,kk=big?'kb1':'kb0';b.push({k:kk,x,y,w:big?3:1,h:big?3:1,cv:sp(kk,big?3:1,big?3:1,G=>{if(big){px(G,1,0,C.bub[1]);px(G,0,1,C.bub[1]);px(G,2,1,C.bub[1]);px(G,1,2,C.bub[1]);px(G,0,0,C.bub[0]);}else px(G,0,0,C.bub[1]);})});});
  if(ea>=KED)kEnc(b,ea-KED,t);}};
};

/* its sounds: a wet blip as a shifting fruit comes to hand, a bubble at each step while it falls (low = bigger, high = smaller), the pop as it locks, the slams, the change, the ink */
Object.assign(SFX,{kkhand(){tone(250,.12,{vol:.1,slide:1.9});noise(.06,{vol:.04,type:'bandpass',f:900,q:2});},
 kkstep(d){tone(d>0?230:d<0?560:350,.08,{vol:.09,slide:1.35,attack:.003});},
 kklock(d){if(!d){tone(350,.09,{vol:.09,slide:.7});return;}noise(.07,{vol:.09,type:'bandpass',f:d>0?500:1500,q:1.5});tone(d>0?170:620,.2,{type:'triangle',vol:.16,slide:d>0?.6:1.5});tone(d>0?128:930,.16,{vol:.08,at:.05,slide:d>0?.7:1.2});},
 kkeye(){tone(1180,.28,{type:'triangle',vol:.05,slide:1.25});tone(1770,.22,{vol:.025,at:.06});},
 kkslam(b){noise(b?.35:.22,{vol:b?.3:.18,f:600,f2:80});tone(b?58:78,b?.55:.35,{vol:b?.36:.22,slide:.5});noise(.12,{vol:.07,type:'bandpass',f:1400,q:1,at:.04});},
 kkp2(){bsw([[0,95],[.35,150],[.9,52]],{type:'sawtooth',vol:.12,vib:9,vr:11,bp:420,q:1.4});noise(.9,{vol:.09,f:300,f2:900});noise(.3,{vol:.22,f:600,f2:80,at:.6});tone(55,.5,{vol:.3,slide:.5,at:.6});},
 kkink(){noise(.7,{vol:.2,type:'lowpass',f:1800,f2:160});bsw([[0,210],[1.3,42]],{type:'sawtooth',vol:.08,vib:14,vr:7,bp:380,q:1.2});for(let i=0;i<9;i++)tone(260+KRK.hs(i,3)*420,.07,{vol:.05,slide:1.6,at:.5+i*.17});}});
Object.assign(HAP,{kklock:d=>d?14:0,kkslam:b=>b?[60,30,30]:35,kkp2:[30,40,80],kkink:[50,30,20]});
