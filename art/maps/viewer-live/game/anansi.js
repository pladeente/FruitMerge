/* Overripe boss art: Anansi, the Collector (sprite core). NOT wired into the game yet: see anansi-notes.md.
   Like the Kraken, Anansi is not a set of finished cell maps. Every frame his body is stamped into a cell grid on the boss grid (fxBP) as
   materials and shades (chitin, gold bands, woven cloth, silk, eyes...), outlined, then coloured cell by cell and blitted at one pixel a cell,
   scaled up with smoothing off. So he stays true pixel art, but his limbs, his breathing and his changes of form glide every frame.
   Exposes ANS: grid(w,h), clear(G), box(G), ell(G,...), samples(pts), tube(G,S,o), poly(G,...), dot(G,...), outline(G,B), paint(G,img,o), by, hs. */
(function(root){
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(i,j)=>(BY[(i&3)*4+(j&3)]+.5)/16;
const hs=(a,b)=>{const h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h);};
const cl=(v,a,b)=>v<a?a:v>b?b:v;
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
/* materials. Each has five shades, dark to light. The palette is his own: dark umber chitin with ochre-gold bands, a woven cap and sash
   in gold, green and red, pale silk, and eyes that burn gold (red once he is angry). */
const M={CH:1,GB:2,RD:3,GN:4,SL:5,TH:6,EY:7,PU:8,GL:9,MO:10,FS:11,CL:12,LP:13,HR:14,SN:15,SB:16,FG:17};
const PAL={
 1:['#120a0c','#2a1614','#46261c','#6c3e26','#965c34'],   /* CH chitin and skin */
 2:['#3e2006','#7a4a0e','#b8781a','#e4aa34','#ffdc82'],   /* GB ochre-gold bands and beads */
 3:['#3a0a12','#781622','#b42a26','#e25634','#ff9462'],   /* RD red cloth and markings */
 4:['#0a2618','#14502c','#227e42','#3cae5e','#86de8e'],   /* GN green cloth */
 5:['#3a3a56','#6e6e90','#a2a2c2','#d2d2e6','#f8f8ff'],   /* SL silk */
 6:['#6e6250','#b0a48a','#e2d8bc','#f6f0dc','#ffffff'],   /* TH teeth and fangs */
 7:null,                                                   /* EY iris: from the eye set */
 8:['#0a0408','#0a0408','#0a0408','#0a0408','#0a0408'],   /* PU pupil */
 9:['#ffffff','#ffffff','#ffffff','#ffffff','#ffffff'],   /* GL glint */
 10:['#1a0408','#3a0a10','#5a1418','#7a2020','#9a3028'],  /* MO the mouth inside */
 11:['#140c1c','#1e1428','#281c34','#322440','#3c2c4c'],  /* FS the wanted fruit's shadow */
 12:['#2a1a10','#5a3e24','#8c6a42','#c4a070','#f0d8a8'],  /* CL claws and leg tips: horn */
 13:['#3a1010','#6a2020','#9a3a32','#c45a4a','#e8806a'],  /* LP lips */
 14:['#1a1210','#2a1c16','#3a281e','#4a3424','#5a4030'],  /* HR bark and husk */
 15:['#0e1608','#26341a','#46582a','#6e7c3a','#a4ac5c'],  /* SN Onini the python: olive */
 16:['#0a0c06','#16180c','#262a16','#363c20','#4a502c'],
 17:['#080404','#1a0e0a','#341e14','#583424','#84563a']}; /* SB the python's dark saddles */
const EYES={gold:['#4a1e04','#a8600e','#f0b028','#fff09a'],red:['#3a0404','#a41010','#ee3020','#ffb07a'],pale:['#3e3a44','#6e6a78','#a8a4b2','#e4e0ea']};
const OUT='#0c0610';
const RGB={};for(const k in PAL)if(PAL[k])RGB[k]=PAL[k].map(rgb);const ERGB={};for(const k in EYES)ERGB[k]=EYES[k].map(rgb);const C_OUT=rgb(OUT);
const PALE=['#2e2a36','#56525e','#8a8692','#bab6c2','#e8e4ee'].map(rgb);
/* a grid keeps the box it was stamped in (bb), so clearing, outlining and painting only touch that box */
function grid(w,h){return{w,h,m:new Uint8Array(w*h),s:new Uint8Array(w*h),p:new Uint8Array(w*h),o:new Uint8Array(w*h),bb:[w,h,-1,-1],pb:null};}
const box=G=>{const[x0,y0,x1,y1]=G.bb;return x1<0?null:[Math.max(0,x0-1),Math.max(0,y0-1),Math.min(G.w-1,x1+1),Math.min(G.h-1,y1+1)];};
function clear(G){const b=box(G);G.pb=b;if(b){for(let j=b[1];j<=b[3];j++){const a=j*G.w+b[0],e=j*G.w+b[2]+1;G.m.fill(0,a,e);G.p.fill(0,a,e);G.o.fill(0,a,e);}}G.bb=[G.w,G.h,-1,-1];}
function put(G,i,j,m,s,p){if(i<0||j<0||i>=G.w||j>=G.h)return;const k=j*G.w+i;G.m[k]=m;G.s[k]=s;G.p[k]=p;const b=G.bb;if(i<b[0])b[0]=i;if(j<b[1])b[1]=j;if(i>b[2])b[2]=i;if(j>b[3])b[3]=j;}
const get=(G,i,j)=>i<0||j<0||i>=G.w||j>=G.h?0:G.m[j*G.w+i];
/* light from the upper left; a shade 0..4 from a surface normal, dithered on the band edges so the bands read as pixel art */
const L3=[-.48,-.6,.64];
const band=(d,i,j,top)=>{d+=(by(i,j)-.5)*.1;return d<.02?0:d<.32?1:d<.58?2:d<.84?3:top?4:3;};
/* a rounded body: an ellipse lit as a dome. o: m material, p part, sh shade shift, top (allow the brightest shade), clip (last row),
   f(nx,ny,i,j,s) a hook that returns [m,s] to paint a pattern on it, or null to leave the cell out, flat (0..1 how flat the dome is) */
function ell(G,cx,cy,rx,ry,o){const m0=o.m||1,p=o.p||1,f=o.f,fl=o.flat||0;if(rx<=.3||ry<=.3)return;
 for(let j=Math.floor(cy-ry);j<=Math.ceil(cy+ry);j++){if(o.clip!=null&&j>o.clip)continue;if(o.clipT!=null&&j<o.clipT)continue;
  for(let i=Math.floor(cx-rx);i<=Math.ceil(cx+rx);i++){const nx=(i+.5-cx)/rx,ny=(j+.5-cy)/ry,q=nx*nx+ny*ny;if(q>=1)continue;
   const nz=Math.sqrt(1-q)*(1-fl)+fl;let d=(nx*L3[0]+ny*L3[1]+nz*L3[2])/Math.hypot(nx*(1-fl),ny*(1-fl),nz)+(o.sh||0)*.26;let s=band(d,i,j,o.top);
   let m=m0;if(f){const r=f(nx,ny,i,j,s,q);if(r===null)continue;if(r){m=r[0];s=r[1];}}put(G,i,j,m,s,p);}}}
/* a Catmull-Rom curve through pts, sampled about every 0.6 cells, with its length so far, tangent and s (0 at the root, 1 at the tip) */
function samples(pts){const out=[];let len=0;const n=pts.length,P=k=>pts[Math.max(0,Math.min(n-1,k))];
 for(let k=0;k<n-1;k++){const p0=P(k-1),p1=P(k),p2=P(k+1),p3=P(k+2),sl=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),N=Math.max(2,Math.ceil(sl/.6));
  for(let q=0;q<N;q++){const t=q/N,t2=t*t,t3=t2*t;
   const x=.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3);
   const y=.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3);
   if(out.length){const a=out[out.length-1];len+=Math.hypot(x-a.x,y-a.y);}out.push({x,y,L:len,u:k+t});}}
 const e=pts[n-1],a=out[out.length-1];len+=Math.hypot(e[0]-a.x,e[1]-a.y);out.push({x:e[0],y:e[1],L:len,u:n-1});
 for(let k=0;k<out.length;k++){const a=out[Math.max(0,k-1)],b=out[Math.min(out.length-1,k+1)],tx=b.x-a.x,ty=b.y-a.y,tl=Math.hypot(tx,ty)||1;out[k].tx=tx/tl;out[k].ty=ty/tl;out[k].s=len?out[k].L/len:0;}
 out.len=len;return out;}
/* a limb: discs along a curve, lit as a cylinder. o: r(s) the girth along it (or r0,r1), m, p, grow (0..1 how much of it has grown out,
   with a pointed leading end while it grows), s0,s1 the stretch to stamp, f(q,v,i,j,s) a pattern hook like ell's (v -1..1 across it) */
function tube(G,S,o){const p=o.p||1,m0=o.m||1,f=o.f,grow=o.grow==null?1:o.grow,Lm=grow*S.len,s0=o.s0||0,s1=o.s1==null?1:o.s1;
 const R=o.r||(q=>o.r1+(o.r0-o.r1)*Math.pow(1-q.s,o.pw||.7));if(Lm<=.2)return;
 let lastL=-9;for(let n=0;n<S.length;n++){const q=S[n];if(q.s<s0||q.s>s1||q.L>Lm)continue;let r=R(q);if(grow<1)r=Math.min(r,(Lm-q.L)*.75+.6);if(r<=.25)continue;
  if(q.L-lastL<Math.max(.45,r*.45)&&n!==S.length-1&&q.L<Lm-.5)continue;lastL=q.L;const nx=-q.ty,ny=q.tx;
  for(let j=Math.floor(q.y-r);j<=Math.ceil(q.y+r);j++){if(o.clip!=null&&j>o.clip)continue;
   for(let i=Math.floor(q.x-r);i<=Math.ceil(q.x+r);i++){const dx=i+.5-q.x,dy=j+.5-q.y;if(dx*dx+dy*dy>r*r)continue;
    const v=(dx*nx+dy*ny)/r,nz=Math.sqrt(Math.max(0,1-v*v)),d=.46*nz+.6*((dx*L3[0]+dy*L3[1])/r)+.1+(o.sh||0)*.26;
    let s=band(d,i,j,r>2.2&&o.top!==0),m=m0;if(r<1.3)s=Math.max(1,s);
    if(f){const rr=f(q,v,i,j,s,r);if(rr===null)continue;if(rr){m=rr[0];s=rr[1];}}put(G,i,j,m,s,p);}}}}
/* a filled polygon (claws, fangs, a cap's peak): every cell whose centre is inside. sh a fixed shade, or a function (i,j) */
function poly(G,pts,m,sh,p,clip){let y0=1e9,y1=-1e9;for(const q of pts){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);}
 for(let j=Math.floor(y0);j<=Math.ceil(y1);j++){if(clip!=null&&j>clip)continue;const y=j+.5,xs=[];for(let k=0;k<pts.length;k++){const a=pts[k],b=pts[(k+1)%pts.length];if((a[1]<=y)!==(b[1]<=y))xs.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]));}
  xs.sort((a,b)=>a-b);for(let k=0;k+1<xs.length;k+=2)for(let i=Math.ceil(xs[k]-.5);i<=Math.floor(xs[k+1]-.5);i++)put(G,i,j,m,typeof sh==='function'?sh(i,j):sh,p);}}
/* one cell, or a short run of cells */
function dot(G,i,j,m,s,p){put(G,Math.round(i),Math.round(j),m,s,p);}
/* outline: a dark cell round every shape, and between two parts where the later one lies over the earlier one.
   B: the layer behind (the front layer gets no outline where the same limb carries on in the layer behind, so the seam does not show).
   nol: a part id at or above which a part draws no outline between itself and what is behind it (the silk threads) */
function outline(G,B,nol){const{w,h,m,p,o}=G,b=box(G);if(!b)return;nol=nol||255;
 for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++){const k=j*w+i;if(m[k])continue;if(B&&B.m[k])continue;
  let t=0;if(i>0&&m[k-1])t=p[k-1];else if(i<w-1&&m[k+1])t=p[k+1];else if(j>0&&m[k-w])t=p[k-w];else if(j<h-1&&m[k+w])t=p[k+w];
  if(t&&t<nol)o[k]=1;}
 for(let j=Math.max(1,b[1]);j<=Math.min(h-2,b[3]);j++)for(let i=Math.max(1,b[0]);i<=Math.min(w-2,b[2]);i++){const k=j*w+i;if(!m[k])continue;const pk=p[k];
  for(const n of[k-1,k+1,k-w,k+w])if(m[n]&&p[n]>pk+1&&p[n]<nol&&(p[n]>>3)!==(pk>>3)){o[k]=2;break;}}}
/* paint into an ImageData of the grid's size. o: eye ('gold' 'red' 'pale'), pale 0..1 (beaten: the colour drains), flash 0..1 (a white flash),
   glow 0..1 (his gold bands brighten), dk 0..1 (everything a shade darker: in the cocoon) */
function paint(G,img,o){const{w,m,s,o:ol}=G,D=img.data,b=box(G);if(!b)return null;const E=ERGB[o.eye||'gold'],pale=o.pale||0,flash=o.flash||0,glow=o.glow||0,dk=o.dk||0;
 for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++){const k=j*w+i,q=k*4,mm=m[k];
  if(!mm){if(ol[k]){D[q]=C_OUT[0];D[q+1]=C_OUT[1];D[q+2]=C_OUT[2];D[q+3]=255;}else D[q+3]=0;continue;}
  let c,sh=s[k];
  if(ol[k]===2)c=C_OUT;
  else if(mm===7)c=pale>by(i,j)?ERGB.pale[Math.min(3,sh)]:E[Math.min(3,sh)];
  else{if(mm===2&&glow>by(i>>1,j>>1))sh=Math.min(4,sh+1);if(dk>by(i,j))sh=Math.max(0,sh-1);
   c=(pale>by(i>>1,j>>1)&&mm!==8)?PALE[sh]:RGB[mm][sh];if(flash>by(i,j))c=PALE[4];}
  D[q]=c[0];D[q+1]=c[1];D[q+2]=c[2];D[q+3]=255;}
 return b;}
const ANS={grid,clear,box,put,get,ell,samples,tube,poly,dot,outline,paint,by,hs,cl,M,PAL,EYES};
if(typeof module!=='undefined')module.exports=ANS;root.ANS=ANS;
})(typeof window!=='undefined'?window:globalThis);
