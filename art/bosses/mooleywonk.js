/* Overripe boss art: Mooleywonk, the Hawkesbury River monster (sprite core). NOT wired into the game yet: see mooleywonk-notes.md.
   Drawn from Dee's sketch: a shaggy mass of long kelp hair with two eyes peering out and a dark hollow of a mouth, and from the legend
   (a long eel-like river serpent, brown and spotted, humps, glowing eyes, a little bony crest, weed and glowing algae on it).
   Every pose is stamped into a cell grid as materials and shades by code, outlined, then coloured from a palette at one pixel a cell
   and drawn scaled up with smoothing off. The scene caches each finished pose and frame, so nothing is rebuilt while it plays.
   The hair drifts in 12 drawn frames (a seamless loop): each lock is a curve from the crown whose bends sway a little more toward the tip.
   Exposes MWK: grid(w,h), clear, box, head(G,ci,cj,o), swim(G,ci,cj,o), strand(G,pts,o), coil(G,cx,cy,r,o), outline(G), paint(G,img,o),
   EYE (the eye cells), PAL, NF (hair frames). The eyes are not in the cached frames: the scene draws them live so they follow the fruit. */
(function(root){
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(i,j)=>(BY[(i&3)*4+(j&3)]+.5)/16;
const hs=(a,b)=>{const h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h);};
const cl=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2,NF=12;
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
/* palettes, dark to light. tones of hair: 0 olive kelp, 1 ochre weed, 2 the dark back locks */
const PAL={main:{hair:[['#131a07','#2a3810','#46591a','#6a8426','#9cb246'],['#1f1407','#3e280e','#634218','#8e662a','#bc964a'],['#0d1105','#1b230b','#2c3913','#41521c','#596c28']],
  shd:['#090a04','#13160a'],sock:'#040502',maw:['#150506','#2c0c0c'],gum:['#4a1412','#78241e'],tooth:['#8c8668','#d6d0ae'],
  body:['#181007','#30210d','#4e3718','#725428','#987640'],spot:'#1e1409',belly:['#4e4024','#7a6a40','#a89a68'],bone:['#5c5644','#9a947c','#d4cfb8'],
  alg:['#3fbf92','#9cf6cc'],out:'#060702'},
 /* the silhouette far back in the murk: two tones a breath darker than the water, so it is easy to miss */
 sil:{flat:['#1d1b0c','#211f0e','#252211'],out:'#1a180a'},
 /* beaten: the colour drains to the grey-green of old weed */
 pale:{hair:['#1a1c14','#2e3226','#464c3a','#62684e','#808666']}};
const RG={};const conv=v=>typeof v==='string'?rgb(v):v.map(conv);for(const k in PAL){RG[k]={};for(const q in PAL[k])RG[k][q]=conv(PAL[k][q]);}
/* materials */
const HAIR=1,SHD=2,SOCK=3,MAW=4,GUM=5,TOOTH=6,BODY=7,BELLY=8,BONE=9,ALG=10,SPOT=11;
function grid(w,h){return{w,h,m:new Uint8Array(w*h),s:new Uint8Array(w*h),t:new Uint8Array(w*h),p:new Uint16Array(w*h),o:new Uint8Array(w*h),bb:[w,h,-1,-1]};}
const box=G=>{const[x0,y0,x1,y1]=G.bb;return x1<0?null:[Math.max(0,x0-1),Math.max(0,y0-1),Math.min(G.w-1,x1+1),Math.min(G.h-1,y1+1)];};
function clear(G){const b=box(G);if(b){for(let j=b[1];j<=b[3];j++){const a=j*G.w+b[0],e=j*G.w+b[2]+1;G.m.fill(0,a,e);G.p.fill(0,a,e);G.o.fill(0,a,e);G.t.fill(0,a,e);}}G.bb=[G.w,G.h,-1,-1];}
function put(G,i,j,m,s,p,t){if(i<0||j<0||i>=G.w||j>=G.h)return;const k=j*G.w+i;G.m[k]=m;G.s[k]=s;G.p[k]=p;G.t[k]=t||0;const b=G.bb;if(i<b[0])b[0]=i;if(j<b[1])b[1]=j;if(i>b[2])b[2]=i;if(j>b[3])b[3]=j;}
const band=(d,i,j)=>{d+=(by(i,j)-.5)*.1;return d<.08?0:d<.36?1:d<.62?2:d<.86?3:4;};

/* a Catmull-Rom curve through pts, sampled about every .5 cell, with the tangent, the length so far and s (0 root .. 1 tip) */
function samples(pts){const out=[];let len=0;const n=pts.length,P=k=>pts[Math.max(0,Math.min(n-1,k))];
 for(let k=0;k<n-1;k++){const p0=P(k-1),p1=P(k),p2=P(k+1),p3=P(k+2),sl=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),N=Math.max(2,Math.ceil(sl/.5));
  for(let q=0;q<N;q++){const t=q/N,t2=t*t,t3=t2*t;
   const x=.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3);
   const y=.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3);
   if(out.length){const a=out[out.length-1];len+=Math.hypot(x-a.x,y-a.y);}out.push({x,y,L:len});}}
 const e=pts[n-1],a=out[out.length-1];len+=Math.hypot(e[0]-a.x,e[1]-a.y);out.push({x:e[0],y:e[1],L:len});
 for(let k=0;k<out.length;k++){const a=out[Math.max(0,k-1)],b=out[Math.min(out.length-1,k+1)],tx=b.x-a.x,ty=b.y-a.y,tl=Math.hypot(tx,ty)||1;out[k].tx=tx/tl;out[k].ty=ty/tl;out[k].s=len?out[k].L/len:0;}
 out.len=len;return out;}

/* a kelp ribbon along a curve: wide at the root, narrowing, a little wider again in the blade before the tip (like ribbon weed),
   lit from the upper left across its width, with a darker midrib. o: w0 root half-width, w1 tip, p part id, tone, len (0..1 how much of it shows) */
function ribbon(G,S,o){o=Object.assign({w0:1.4,w1:.55,p:1,tone:0,len:1,lit:0,m:HAIR,dim:0},o);const Lm=o.len*S.len;
 const W=q=>{const s=q.s;let w=o.w0+(o.w1-o.w0)*s;w*=1+.28*Math.sin(Math.PI*cl((s-.45)/.5,0,1));if(o.len<1)w=Math.min(w,(Lm-q.L)*.6+.55);return w;};
 let last=-9;for(const q of S){if(q.L>Lm)break;const r=W(q);if(q.L-last<.4&&q!==S[S.length-1])continue;last=q.L;const nx=-q.ty,ny=q.tx;
  for(let j=Math.floor(q.y-r-1);j<=Math.ceil(q.y+r);j++)for(let i=Math.floor(q.x-r-1);i<=Math.ceil(q.x+r);i++){
   const dx=i+.5-q.x,dy=j+.5-q.y,dd=dx*dx+dy*dy;if(dd>r*r)continue;
   const v=(dx*nx+dy*ny)/r; /* across the ribbon: the side toward the light is lit, the other side falls into shadow */
   const lv=(nx*-.7+ny*-.7)>=0?v:-v;let d=.5+.42*lv+o.lit;
   if(Math.abs(v)<.22&&r>1.05)d-=.22; /* the midrib */
   d-=.18*q.s*q.s+o.dim;
   put(G,i,j,o.m,band(d,i,j),o.p,o.tone);}}}

/* ---------------- the head, face on ----------------
   ci,cj: the middle between the eyes, in cells. o: fr hair frame 0..NF-1, mouth 0 shut .. 3 wide, agit 0..1 (phase 2: the hair churns),
   limp 0..1 (beaten: the hair hangs straight), sc scale, crest (the bony nub), p0 the first part id.
   Drawn like Dee's sketch: a peak of hair at the crown, wavy locks falling from it, parting round two almond hollows where the eyes sit,
   a big dark hollow of a mouth low in the middle with one lock falling across it, a ragged fringe of lock ends below.
   Each lock is [tone, layer, half-width, points...] in cells from (ci,cj) at sc 1. layer 0 behind the mass, 1 over it, 2 over the hollows. */
const LOCKS=[
 [2,0,1.7,[-1,-16],[-6,-15],[-11,-11],[-14,-5],[-15,1],[-17,7],[-16,13],[-18,18],[-17,23]],
 [2,0,1.7,[1,-16],[6,-15],[11,-11],[14,-5],[15,1],[17,7],[16,13],[18,18],[17,23]],
 [2,0,1.3,[0,-16],[-3,-18],[-7,-17],[-10,-14]],
 [2,0,1.3,[0,-16],[3,-18],[7,-17],[10,-14]],
 [1,0,1.4,[-8,6],[-10,11],[-8,16],[-10,21],[-9,25]],
 [0,0,1.4,[-3,9],[-4,14],[-2,19],[-4,24]],
 [1,0,1.4,[3,9],[2,14],[4,19],[2,24]],
 [0,0,1.4,[8,6],[10,11],[8,16],[10,21],[9,25]],
 [0,1,1.9,[-2,-16],[-6,-14],[-9,-10],[-10,-5],[-12,0],[-11,5],[-13,10],[-12,15],[-14,20],[-13,24]],
 [1,1,1.9,[2,-16],[6,-14],[9,-11],[11,-6],[11,-1],[13,4],[12,9],[14,14],[13,19],[15,23]],
 [0,1,1.7,[-1,-16],[-3,-12],[-5,-8],[-8,-4],[-9,1],[-8,6],[-9,11],[-7,16],[-8,21]],
 [0,1,1.7,[1,-16],[3,-12],[5,-8],[8,-4],[9,1],[8,6],[9,11],[7,16],[8,20]],
 [1,1,1.3,[1,-12],[2,-7],[2,-3],[4,2],[5,7],[4,12],[6,17]],
 [0,2,1.2,[0,-16],[0,-11],[-1,-6],[0,-2],[1,3],[-1,7],[-3,11],[-2,15],[-4,19]]];
/* the eyes and the mouth, in cells from (ci,cj) at sc 1 */
const EYE=[[-5,0],[5,0]],MTH=[.5,7];
function head(G,ci,cj,o){o=Object.assign({fr:0,mouth:0,agit:0,limp:0,sc:1,crest:1,p0:1,stream:0},o);const sc=o.sc,ph=o.fr/NF*TAU,A=(1.4+1.3*o.agit)*(1-o.limp*.85);
 const X=x=>ci+x*sc,Y=y=>cj+y*sc,lk=o.limp*3;
 /* the mass under the hair: dark, a deeper hollow in the middle */
 for(let j=Math.floor(-17*sc);j<=Math.ceil(16*sc);j++)for(let i=Math.floor(-14*sc);i<=Math.ceil(14*sc);i++){
  const x=i/sc,y=j/sc-lk,dx=x/(12-Math.max(0,-y-6)*.55),dy=(y+1)/(y<-1?15.5:14),q=dx*dx+dy*dy;if(q>1)continue;put(G,Math.round(ci+i),Math.round(cj+j),SHD,q<.55?0:1,o.p0,0);}
 /* the bony crest, the nub the old drawings give it, peeping through the crown */
 let p=o.p0+1;
 const lock=(L,k)=>{const[tone,lay,w,...pts]=L,n=pts.length,phl=k*1.7+lay*.9;
  const P=pts.map((q,u)=>{const f=u/(n-1),f2=Math.pow(f,1.25);let x=q[0],y=q[1];
   if(o.limp){const x0=pts[Math.min(1,n-1)][0];x+=(x0+(x-x0)*.4-x)*o.limp*f;y+=o.limp*(lk+f*2);}
   if(o.stream){x-=o.stream*f2*(4+Math.max(0,q[1]+16)*.38);y-=f2*Math.max(0,q[1]+4)*.22;}
   x+=A*f2*Math.sin(ph+phl+f*2.6);y+=A*.3*f2*Math.cos(ph+phl*1.3+f*2);
   return[X(x),Y(y)];});
  ribbon(G,samples(P),{w0:w*sc,w1:Math.max(.5,.45*w*sc),p:p++,tone:o.limp?2:tone,dim:lay?0:.1});};
 LOCKS.forEach((L,k)=>{if(L[1]===0)lock(L,k);});
 LOCKS.forEach((L,k)=>{if(L[1]===1)lock(L,k);});
 /* the hollows, cut through the hair: two almond sockets slanting down to the middle, and the mouth */
 const hp=p++;
 for(const[ex,ey]of EYE){const sd=Math.sign(ex);for(let j=-4;j<=4;j++)for(let i=-5;i<=5;i++){const yy=j+i*sd*.22,q=(i/3.9)**2+(yy/(2.3+(o.limp?-.6:0)))**2;if(q<=1)put(G,Math.round(X(ex+o.limp*0)+i),Math.round(Y(ey+lk*.6)+j),SOCK,0,hp,0);}}
 const mo=o.mouth,mrx=3.6+mo*1.3,mry=3.4+mo*.95,mx=X(MTH[0]),my=Y(MTH[1]+mo*.5+lk*.6);
 for(let j=-Math.ceil(mry)-1;j<=Math.ceil(mry)+1;j++)for(let i=-Math.ceil(mrx)-1;i<=Math.ceil(mrx)+1;i++){
  const yy=j,xx=i*(1+(yy<0?.18*-yy/mry:0)),q=(xx/mrx)**2+(yy/mry)**2;if(q>1)continue;const gi=Math.round(mx+i),gj=Math.round(my+j);
  let m=MAW,s=q>.55?1:0;if(mo>0){if(q>.6&&j<0){m=GUM;s=0;}if(q>.6&&j>0){m=GUM;s=1;}
   if(mo>=2){const tt=(i+20)%2===0;if(j===Math.round(-mry+1.5)&&tt&&Math.abs(xx)<mrx-1)m=TOOTH,s=1;if(j===Math.round(-mry+2.5)&&tt&&Math.abs(xx)<mrx-2)m=TOOTH,s=0;
    if(j===Math.round(mry-1.5)&&!tt&&Math.abs(xx)<mrx-1.2)m=TOOTH,s=1;}}
  put(G,gi,gj,m,s,hp,0);}
 LOCKS.forEach((L,k)=>{if(L[1]===2)lock(L,k);});
 /* glowing algae on a few locks: specks that the paint makes twinkle */
 if(!o.limp)for(const[x,y]of[[-12,6],[10,-8],[-6,-11],[13,12],[-8,17],[8,18],[-15,-1],[16,4],[3,-14]]){const i=Math.round(X(x)),j=Math.round(Y(y)),k=j*G.w+i;if(i>=0&&j>=0&&i<G.w&&j<G.h&&G.m[k]===HAIR){G.m[k]=ALG;G.s[k]=(x+y)&1;}}
 return{eyes:EYE.map(([x,y])=>[Math.round(X(x)),Math.round(Y(y+lk*.6))]),mouth:[Math.round(mx),Math.round(my)],p:p};}

/* ---------------- swimming: the long humped eel body trailing behind, the head still turned to watch you, its locks streaming back ----------------
   dir +1 swims right, -1 left. o: fr 0..NF-1 (one loop of the body's S and the hair), sc scale, len body length in cells, mouth, agit.
   The light still comes from the upper left whichever way it swims, so the two ways are each drawn, not mirrored. */
function swim(G,ci,cj,o){o=Object.assign({fr:0,dir:1,sc:1,len:50,mouth:0,p0:1,agit:0},o);const sc=o.sc,dir=o.dir,ph=o.fr/NF*TAU,X=x=>ci+x*sc,Y=y=>cj+y*sc;
 /* the body: out of the back of the mass, an S that runs back along it as it swims (one wave a loop), humps rising, tapering to the tail */
 const pts=[];for(let u=0;u<=16;u++){const f=u/16,x=-dir*(4+f*o.len),y=5+Math.sin(f*TAU*1.35-ph)*(2.6+f*3.4)-Math.sin(f*Math.PI)*2;pts.push([X(x),Y(y)]);}
 const S=samples(pts),R=q=>Math.max(.6,(6-5.2*Math.pow(q.s,1.05))*sc);let p=o.p0;
 for(const q of S){const r=R(q),nx=-q.ty,ny=q.tx,sg=ny>=0?1:-1;
  for(let j=Math.floor(q.y-r-1);j<=Math.ceil(q.y+r);j++)for(let i=Math.floor(q.x-r-1);i<=Math.ceil(q.x+r);i++){const dx=i+.5-q.x,dy=j+.5-q.y,dd=dx*dx+dy*dy;if(dd>r*r)continue;
   const v=cl((dx*nx+dy*ny)/r*sg,-1,1);/* -1 the back, +1 the belly */const nz=Math.sqrt(Math.max(0,1-v*v));const d=.62*nz-.3*v-.05;
   let m=BODY,s=band(d,i,j);if(s>3)s=3;if(v>.55&&r>1.8){m=BELLY;s=v>.8?0:1;}
   else if(r>1.4&&v<.35&&v>-.75&&hs(Math.floor(q.L/(2.4*sc)),Math.floor(v*2.2+3))>.7)m=SPOT;
   put(G,i,j,m,s,p,0);}}
 /* weed trailing off the ridge of its back */
 p++;for(let k=10;k<S.length-6;k+=Math.max(5,Math.round(13/sc))){const q=S[k],r=R(q),sg=q.tx*dir>=0?1:-1,bx=q.x+q.ty*r*.7*dir*0,b2=q.y-r*.75,fl=hs(k,3)*2.5,w=Math.sin(ph*1+k*.9);
  const a=[[q.x,b2],[q.x-dir*(1.5+fl*.5)*sc,b2-1.4*sc+w*.5*sc],[q.x-dir*(3.5+fl)*sc,b2-1.6*sc+w*.9*sc],[q.x-dir*(5+fl)*sc,b2-.8*sc+w*1.2*sc]];
  ribbon(G,samples(a),{w0:Math.max(.7,.85*sc),w1:.5,p:p++,tone:k%3===0?1:0});}
 /* the tail: a ragged fan of weed */
 {const q=S[S.length-1];for(let k=-2;k<=2;k++){const a=[[q.x,q.y],[q.x-dir*3*sc,q.y+k*1.3*sc+Math.sin(ph+k)*.6*sc],[q.x-dir*6.5*sc,q.y+k*2.3*sc+Math.sin(ph+k+1)*sc]];ribbon(G,samples(a),{w0:.9,w1:.5,p:p++,tone:2});}}
 /* the head over the front of it, its locks swept back */
 if(o.nohead)return{eyes:[],p};
 const h=head(G,ci,cj,{fr:o.fr,mouth:o.mouth,agit:o.agit,sc:.92*sc,p0:p+1,stream:dir});
 return{eyes:h.eyes,mouth:h.mouth,tail:[S[S.length-1].x,S[S.length-1].y],p:h.p};}

/* ---------------- the grab: one lock lashed out ----------------
   pts in cells from its root to its tip; o: len 0..1 (how far it has shot out), w0 root half-width, p, tone */
function strand(G,pts,o){o=Object.assign({len:1,w0:1.5,w1:.9,p:200,tone:0},o);const S=samples(pts);ribbon(G,S,{w0:o.w0,w1:o.w1,p:o.p,tone:o.tone,len:o.len,lit:.04});return S;}
/* a lock wound round and round a fruit: turns of ribbon from the angle a0, the part over the fruit's front gets the higher part id.
   o: turns (0..2), r the fruit's radius in cells, p base part id, tone. Returns nothing: draw the fruit between the back and the front pass. */
function coil(G,cx,cy,r,o){o=Object.assign({turns:1.5,a0:0,p:220,tone:0,front:1,sq:0,w:.75},o);const n=Math.max(8,Math.ceil(o.turns*r*4)),pts=[];
 for(let k=0;k<=n;k++){const f=k/n,a=o.a0+f*o.turns*TAU,rr=r*(1.02-o.sq*.08)+.3;pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.38+(f-.5)*r*.8,Math.sin(a+Math.PI/2)>0]);}
 /* split into runs: the turns across the fruit's face are the front pass, the rest the back; each run is one ribbon so it reads as one lock */
 let run=[pts[0]],q=0;const flush=()=>{if(run.length>1&&run[0][2]===!!o.front)ribbon(G,samples(run.map(v=>[v[0],v[1]])),{w0:o.w,w1:o.w*.9,p:o.p+q,tone:o.tone,lit:o.front?.14:-.06});q++;};
 for(let k=1;k<=n;k++){if(pts[k][2]!==run[0][2]){run.push(pts[k]);flush();run=[pts[k]];}else run.push(pts[k]);}flush();}

/* outline: a dark cell round every shape, and a dark seam where a later part lies over an earlier one, so every lock reads */
function outline(G){const{w,h,m,p,o}=G,b=box(G);if(!b)return;
 for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++){const k=j*w+i;if(m[k])continue;if((i>0&&m[k-1])||(i<w-1&&m[k+1])||(j>0&&m[k-w])||(j<h-1&&m[k+w]))o[k]=1;}
 for(let j=Math.max(1,b[1]);j<=Math.min(h-2,b[3]);j++)for(let i=Math.max(1,b[0]);i<=Math.min(w-2,b[2]);i++){const k=j*w+i,mk=m[k];if(!mk||mk===SHD||mk===SOCK||mk===MAW)continue;const pk=p[k];
  for(const n of[k-1,k+1,k-w,k+w])if(m[n]&&p[n]>pk&&m[n]!==SHD){o[k]=2;break;}}}

/* paint into an ImageData of the grid's size. o: pal 'main' or 'sil', p2 (phase 2: the hair darkens toward red-brown at the tips),
   pale 0..1 (beaten), tw the algae twinkle step, shade 0..2 (in the murk: every shade steps that many darker) */
function paint(G,img,o){o=o||{};const{w,m,s,t,o:ol}=G,D=img.data,b=box(G);if(!b)return null;const M=RG.main,SIL=o.pal==='sil',pale=o.pale||0,tw=o.tw||0,sh=o.shade|0,D2=v=>v>sh?v-sh:0;
 const SF=RG.sil.flat,SO=RG.sil.out;
 for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++){const k=j*w+i,q=k*4,mm=m[k];
  if(!mm){if(ol[k]){const c=SIL?SO:M.out;D[q]=c[0];D[q+1]=c[1];D[q+2]=c[2];D[q+3]=255;}else D[q+3]=0;continue;}
  let c;
  if(SIL){c=ol[k]===2?SO:(mm===SHD||mm===SOCK||mm===MAW)?SO:SF[s[k]>2?2:s[k]>0?1:0];}
  else if(ol[k]===2)c=M.out;
  else switch(mm){
   case HAIR:{const pl=pale>by(i>>1,j>>1);c=(pl?RG.pale.hair:M.hair[t[k]])[D2(s[k])];break;}
   case SHD:c=M.shd[sh?0:s[k]];break;case SOCK:c=M.sock;break;case MAW:c=M.maw[s[k]];break;
   case GUM:c=M.gum[sh?0:s[k]];break;case TOOTH:c=M.tooth[sh>1?0:s[k]];break;
   case BODY:c=M.body[D2(s[k])];break;case SPOT:c=M.spot;break;case BELLY:c=M.belly[D2(s[k])];break;case BONE:c=M.bone[D2(s[k])];break;
   case ALG:c=pale>.3?M.hair[0][2]:M.alg[(!sh&&(tw+i*3+j*5)%4===0)?1:0];break;
   default:c=M.out;}
  D[q]=c[0];D[q+1]=c[1];D[q+2]=c[2];D[q+3]=255;}
 return b;}
const MWK={grid,clear,box,samples,ribbon,head,swim,strand,coil,outline,paint,PAL,EYE,MTH,NF,by,hs,HAIR,SHD};
if(typeof module!=='undefined')module.exports=MWK;root.MWK=MWK;
})(typeof window!=='undefined'?window:globalThis);
