/* Mooleywonk, the Hawkesbury River monster (from Dee's drawing): his drawing kit (MWK), his jar scene (FXS.B_moo), arena, sounds and run map (MPF.moo). Loads after fx.js, mapset.js and rogue-ui.js; fxlab.html loads it after fx.js.
   The rule is the engine's: MOO, moDrop, moTick and moTake in engine.js. BOSS.moo is in rogue.js, his icon in icons.js. How he works and looks: BOSSES.md.

   The drawing kit. A shaggy mass of long kelp hair with two eyes peering out and a dark hollow of a mouth, and the legend's long eel body (brown, spotted, humped, weed and glowing algae on it).
   Every pose is stamped into a cell grid as materials and shades by code, outlined, then coloured from a palette at one pixel a cell and drawn scaled up with smoothing off. The scene caches each finished frame.
   The hair drifts in 12 drawn frames (a seamless loop): each lock is a curve from the crown whose bends sway a little more toward the tip. The eyes are not in the cached frames: the scene draws them live so they follow the fruit. */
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
 /* the silhouette far back in the murk: darker than the water, never clear, but there if you look */
 sil:{flat:['#0f0f06','#151408','#1b190b'],out:'#0b0b04'},
 /* the same shape under the river on his map: a breath darker than the water, easy to miss */
 silm:{flat:['#1d1b0c','#211f0e','#252211'],out:'#1a180a'},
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
function paint(G,img,o){o=o||{};const{w,m,s,t,o:ol}=G,D=img.data,b=box(G);if(!b)return null;const M=RG.main,SIL=(o.pal==='sil'||o.pal==='silm'),pale=o.pale||0,tw=o.tw||0,sh=o.shade|0,D2=v=>v>sh?v-sh:0;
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

/* ---------------- the scene ----------------
   An urban legend: something in the brown water under the oyster leases that nobody gets a good look at. Most of the fight he is only a shape in the murk, sliding in and out of drifting silt behind the weed, two glints now and then.
   When he takes a fruit the dark thickens just outside the jar, a lock of kelp lashes out of it (through the near wall with a coil where it goes through the glass, hooked over the rim from behind the jar, or a long reach from the far wall), winds round the fruit and drags it into the dark. Sometimes two eyes open in there while he does it. Each catch has its own lock, any number at once.
   Now and then he rises behind the rim, half in shadow, and watches the fruit you hold; sometimes only his eyes. Every few drops he swims right across the jar: a lock from his mouth takes each fruit you drop and his hair closes over it.
   Phase 2: he bursts up behind the jar and roars (after his swim, if he is on one), his eyes go orange and his hair churns. Beaten: he rises one last time, coughs up pips, his hair goes limp and he sinks back into the murk.
   Live state (engine fxLv): B_moo:{p,ph,done,on,hx,hy,hr}   hx,hy,hr the held fruit (his eyes follow it)
   Events (fx.ev): 'mwarn' {x,y,ty,side}  a drop he will take (rolled at the drop): x,y where it is, ty about where he will catch it, side -1 left / +1 right. The dark gathers where the lock will come from
                   'mgrab' {x,y,r,l,side,cross}  the catch: the engine has taken the fruit out at x,y (radius r, size l); the scene draws it from now on. cross 1: caught as he swims
                   'mcross' {dir}  he swims across (dir +1 left to right)
                   'mbig' {x,y}  a merge of size 6 or more: he flinches
                   'mpeek' {x,dur,v}  (fxlab only) a peek now; v 'head' or 'eyes'. 'mwarn' and 'mgrab' may carry st 'wall'|'rim'|'far' and eyes there
   Every pose is a cached frame drawn by the kit, the hair drifts in 12 frames at 6 fps (9 in phase 2), every position snaps to the boss grid, the locks are rebuilt at 12 fps. Only the eyes are drawn live, a cell at a time. */
(function(){
/* the river bottom: brown-olive water lit faintly from above, black below, silt drifting with the current */
ARENA.B_moo={sky:['#36341b','#090805'],gr:'#0b0a06',wx:'dust',wn:.7,wc:['#5e5430','#3c3620'],dk:.16,jar:['#2e2a16',.42],vg:.95};
FXBD.moo=3.4;FXS.B_queen.EVS.push('mgrab','mcross');
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},hs=MWK.hs,by=MWK.by,NF=MWK.NF;
const EYC={n:['#3a4a06','#9ac21a','#d6f04a','#f6ffb0'],p2:['#4a1a04','#c25a0a','#f09a1a','#ffe08a'],dz:['#2a2a1c','#5a5a40','#8a8a66','#b0b090']};
const IRIS=[[-1,-1,1],[0,-1,2],[1,-1,1],[-2,0,1],[-1,0,2],[0,0,3],[1,0,2],[2,0,1],[-1,1,0],[0,1,1],[1,1,0]];
const T_LASH=.14,T_WRAP=.34,T_TUG=.42,T_DRAG=1,T_GONE=1.9,SW_T=4.5,SW_IN=26,SW_TL=62,SW_TT=1.6; /* SW_: his swim: SW_T seconds from his head coming in at one edge (SW_IN cells off screen) to it leaving at the other (MOO.SW in engine.js), then SW_TT for the last SW_TL cells of tail */ /* the grab's beats, in seconds from the catch: lashed, wound, tugged, dragged out of sight, all gone */
const MK=['#050403','#0a0805','#0e0c07'];const SLT=['#3a3520','#35311d','#302c1a']; /* the dark he comes out of */
const F=FXS.B_moo={
 /* the frame, in world units for its settled zoom, like the Kraken's */
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.moo)||1.1,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,
   x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),ox=fq(sl-8*Q,Q),oy=fq(st,Q),gw=Math.ceil((sr-sl+16*Q)/Q),gh=Math.ceil((g.H+8*Q-oy)/Q);
  return{Q,z,sl,sr,st,hb,x0,rim,ox,oy,gw,gh,k:W+'x'+H+':'+Q+':'+Math.round(sl)};},
 lay2(g){const Y=F.lay(g);if(!F.L||F.L.k!==Y.k){const mk=()=>{const G=MWK.grid(Y.gw,Y.gh),cv=document.createElement('canvas');cv.width=Y.gw;cv.height=Y.gh;return{G,cv,x:cv.getContext('2d'),img:new ImageData(Y.gw,Y.gh)};};
   F.L={k:Y.k,b:mk(),f:mk(),sp:{},yard:null,near:[],bed:null,st:-1};}return Y;},
 /* ---- the cached frames: each drawn once by mooleywonk.js at one pixel a cell ---- */
 spr(key,w,h,fn,po){const C=F.L.sp;if(C[key])return C[key];const G=MWK.grid(w,h),info=fn(G);MWK.outline(G);const img=new ImageData(w,h);MWK.paint(G,img,po||{});
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').putImageData(img,0,0);return C[key]=Object.assign({cv,w,h},info);},
 /* the head face on: anchor (the middle between the eyes) at cell (23,28) */
 head(fr,mo,ag,lp,pl,tw,sh){sh=sh|0;return F.spr('h'+fr+':'+mo+':'+ag+':'+lp+':'+pl+':'+tw+':'+sh,46,60,G=>Object.assign(MWK.head(G,23,28,{fr,mouth:mo,agit:ag,limp:lp}),{ax:23,ay:28}),{pale:pl,tw:sh?0:tw,shade:sh});},
 /* swimming: anchor the middle between the eyes */
 swim(fr,dir,mo,ag,tw,sh){sh=sh|0;const ax=dir>0?80:28;return F.spr('s'+fr+':'+dir+':'+mo+':'+ag+':'+tw+':'+sh,108,64,G=>Object.assign(MWK.swim(G,ax,26,{fr,dir,mouth:mo,agit:ag}),{ax,ay:26}),{tw:sh?0:tw,shade:sh});},
 /* the shape in the murk: the same creature drawn small and flat */
 sil(fr,dir){const ax=dir>0?46:16;return F.spr('v'+fr+':'+dir,62,38,G=>Object.assign(MWK.swim(G,ax,16,{fr,dir,sc:.56,len:46}),{ax,ay:16}),{pal:'sil'});},
 silH(fr){return F.spr('w'+fr,30,36,G=>Object.assign(MWK.head(G,15,17,{fr,sc:.56}),{ax:15,ay:17}),{pal:'sil'});},
 /* the ends of his hair hooked over the rim while he peeks, two to a side so the face is clear: they start up in his hair and hang into the jar. Anchor: the middle of his head, at the rim */
 drape(fr){return F.spr('d'+fr,42,24,G=>{const ph=fr/NF*Math.PI*2;[[-14,6,-1],[-10,10,-.5],[10,8,.5],[14,5,1]].forEach(([x,len,b],k)=>{const P=[];for(let u=0;u<=6;u++){const f=u/6,h=Math.max(0,f-.45);P.push([21+x-b*2*(1-f)+Math.sin(ph+k*1.7+f*2.2)*h*1.8,10-8*(1-f)+(len)*f]);}MWK.ribbon(G,MWK.samples(P),{w0:1.5,w1:.7,p:2+k,tone:k===2?1:0});});return{ax:21,ay:10};},{shade:2});},
 /* a cloud of dark silt: radius R cells, 3 drawn frames that churn (6 fps). A solid black core, then dithered edges */
 murk(R,fr){const key='m'+R+':'+fr,C=F.L.sp;if(C[key])return C[key];const n=2*R+5,cv=document.createElement('canvas');cv.width=n;cv.height=n;const c=cv.getContext('2d'),o=R+2;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const an=Math.atan2(j-o,i-o),d=Math.hypot(i-o,(j-o)*1.15)/R+.16*Math.sin(an*3+fr*2.1)+.1*Math.sin(an*5-fr*1.3),b=by(i+fr,j);
   const col=d<.55?MK[0]:d<.75?(b<.75?MK[0]:MK[1]):d<.92?(b<.5?MK[1]:null):d<1.08?(b<.22?MK[2]:null):null;if(col){c.fillStyle=col;c.fillRect(i,j,1,1);}}
  return C[key]={cv,w:n,h:n,ax:o,ay:o};},
 /* a veil of drifting silt: two drawn shapes, dithered at half and a quarter, darker than the water */
 veil(k){const key='u'+k,C=F.L.sp;if(C[key])return C[key];const w=k?72:52,h=k?20:15,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=(i-w/2)/(w/2),v=(j-h/2)/(h/2),d=Math.hypot(u,v*1.1)+.18*Math.sin(u*7+k*2)*(1-Math.abs(v))+.12*Math.sin(v*5+u*3),b=by(i,j);
   const col=d<.5?(b<.5?SLT[0]:null):d<.8?(b<.25?SLT[1]:null):d<1?(b<.1?SLT[2]:null):null;if(col){c.fillStyle=col;c.fillRect(i,j,1,1);}}
  return C[key]={cv,w,h,ax:w>>1,ay:h>>1};},
 /* eyes in the dark: just the two irises, 3 by 2 cells each, 6 cells apart; lid 1 a slit; lx the look */
 eyes2(c,x,y,Q,o){const cs=o.p2?EYC.p2:EYC.n,px=Math.round(cl(o.lx||0,-1,1));for(const d of[-3,3]){const X=fq(x,Q)+d*Q,Yy=fq(y,Q);
   if(o.lid>=2)continue;c.fillStyle=cs[1];c.fillRect(X-Q,Yy,3*Q,Q);if(o.lid!==1){c.fillStyle=cs[2];c.fillRect(X-Q,Yy-Q,3*Q,Q);c.fillStyle=cs[3];c.fillRect(X+(px>0?-1:1)*Q,Yy-Q,Q,Q);}
   if(o.lid!==1){c.fillStyle='#050603';c.fillRect(X+px*Q,Yy-Q,Q,2*Q);}}},
 blit(c,S,x,y,Q){c.drawImage(S.cv,fq(x,Q)-S.ax*Q,fq(y,Q)-S.ay*Q,S.w*Q,S.h*Q);},
 /* the eyes, live, a cell at a time: lid 0 open, 1 half, 2 shut; lx,ly look -1..1; k the colours; dz dazed (beaten) */
 eyes(c,S,x,y,Q,o){const X0=fq(x,Q)-S.ax*Q,Y0=fq(y,Q)-S.ay*Q,cs=o.dz?EYC.dz:o.p2?EYC.p2:EYC.n,px=Math.round(cl(o.lx||0,-1,1)),py=o.ly>.45?1:0;
  for(const[ex,ey]of S.eyes){const cx=X0+ex*Q,cy=Y0+ey*Q;if(o.lid>=2)continue;
   if(o.dz){for(const[i,j]of[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]]){c.fillStyle=cs[i===0?2:1];c.fillRect(cx+i*Q,cy+j*Q,Q,Q);}continue;}
   for(const[i,j,s]of IRIS){if(o.lid===1&&j<0)continue;c.fillStyle=cs[s];c.fillRect(cx+i*Q,cy+j*Q,Q,Q);}
   c.fillStyle='#050603';c.fillRect(cx+px*Q,cy+(o.lid===1?0:py-1)*Q,Q,(o.lid===1?1:2)*Q);
   if(o.lid!==1&&!o.wide){c.fillStyle='#ffffff';c.fillRect(cx+(px>0?-1:px<0?1:-1)*Q,cy-Q,Q,Q);}
   if(o.wide){c.fillStyle=cs[3];c.fillRect(cx-2*Q,cy-Q,Q,Q);c.fillRect(cx+2*Q,cy-Q,Q,Q);c.fillRect(cx,cy-2*Q,Q,Q);}}},
 /* the hair frame now: 6 fps, 9 in phase 2 */
 fr(s,t){return Math.floor(t*(s.p2t!=null?9:6))%NF;},
 /* ---- the river, painted once per size at one pixel a cell ---- */
 yard(g){const Y=F.lay2(g);if(F.L.yard)return F.L.yard;const{Q,sl,sr,st,rim,ox,oy}=Y,w=Y.gw+1,h=Y.gh+1,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
  const I=x=>Math.floor((x-ox)/Q),J=y=>Math.floor((y-oy)/Q),P=(i,j,col)=>{c.fillStyle=col;c.fillRect(i,j,1,1);},row=(i0,i1,j,col)=>{if(i1>i0){c.fillStyle=col;c.fillRect(i0,j,i1-i0,1);}};
  const iL=I(g.L),iR=I(g.R),jr=J(rim),jb=J(g.bot),jt=J(st);
  /* light from the surface: a few broad shafts of muddy light, a shade lighter than the water, slanting, with stepped dithered edges */
  for(let r=0;r<4;r++){const b0=I(sl+(sr-sl)*(.1+r*.26)),wd=6+r%2*4;for(let j=jt;j<jr+24;j++){const u=(j-jt)/(jr+24-jt),i0=b0+Math.round((j-jt)*.22),ww=Math.round(wd*(1+u*.9)),lv=u<.45?2:u<.75?1:0;
   for(let i=i0;i<i0+ww;i++){const e=Math.min(i-i0,i0+ww-1-i);if(e<1&&by(i,j)>.5)continue;if(lv===0&&by(i,j)>.5)continue;c.fillStyle=lv===2?'rgba(110,102,58,.11)':'rgba(110,102,58,.07)';c.fillRect(i,j,1,1);}}}
  /* far weed: dark ribbon weed standing up from the bottom far behind, in the sky band above the rim */
  for(let k=0;k<22;k++){const i0=Math.floor(hs(k,21)*w),hgt=Math.floor(18+hs(k,22)*34),j0=jr+4,col=k%3?'#24220f':'#2a2812';for(let j=0;j<hgt;j++){const i=i0+Math.round(Math.sin(j*.22+k)*1.6*(j/hgt));row(i,i+(j<hgt-4?2:1),j0-j,col);}}
  /* the sandstone banks of the gorge, each side: ledges stepping down, lit on top */
  for(const sd of[-1,1]){for(let j=jt;j<h;j++){const base=sd<0?I(sl)+Math.round(6+4*Math.sin(j*.09)+2*Math.sin(j*.31)+(j>jr?(j-jr)*.04:0)):I(sr)-Math.round(7+4*Math.sin(j*.1+2)+2*Math.sin(j*.27)+(j>jr?(j-jr)*.04:0));
    const ledge=Math.floor((j-jt)/14),lip=(j-jt)%14===0;
    if(sd<0){row(0,base,j,lip?'#4a3a1e':ledge%2?'#2a2010':'#241b0d');P(base,j,'#3a2c16');if(lip)row(base-4,base+1,j,'#5c4a28');}
    else{row(base,w,j,lip?'#4a3a1e':ledge%2?'#2a2010':'#241b0d');P(base,j,'#3a2c16');if(lip)row(base,base+5,j,'#5c4a28');}}}
  /* old roots hanging off the top of the banks (the casuarinas and mangroves along the river) */
  for(let k=0;k<9;k++){const sd=k%2?1:-1,i0=sd<0?I(sl)+2+Math.floor(hs(k,31)*12):I(sr)-3-Math.floor(hs(k,31)*12),L=14+Math.floor(hs(k,32)*26);let i=i0;for(let j=jt;j<jt+L;j++){i+=hs(j,k)>.7?sd*-1:hs(j,k+9)>.85?sd:0;P(i,j,'#1a140a');if(j%5===0)P(i+(sd<0?1:-1),j,'#1a140a');}}
  /* oyster lease posts on the left: old grey timber crusted with oysters */
  for(let k=0;k<2;k++){const i=I(sl)+9+k*7,top=jt+20+k*14;for(let j=top;j<h;j++){row(i,i+3,j,j%11===0?'#3a362a':'#2c2920');P(i,j,'#36332a');P(i+3,j,'#141310');}
   for(let q=0;q<6;q++){const j=top+10+Math.floor(hs(q,k+40)*(h-top-20)),sd=hs(q,k+41)>.5?-1:3;row(i+sd-(sd<0?1:0),i+sd+(sd<0?1:2),j,'#5e594c');P(i+sd,j+1,'#7c7666');P(i+sd+(sd<0?-1:1),j+1,'#4a463c');}}
  /* a snag: a drowned gum tree lying across the right side */
  {let i=I(sr)-2,j=jr-22;for(let k=0;k<34;k++){row(i-1,i+3,j,k%6===0?'#3a2c18':'#2c2212');P(i,j-1,'#4a3a20');i-=1;if(k%2)j+=1;if(k===12){for(let q=0;q<9;q++)P(i-q,j-q-1,'#2c2212');}}}
  /* the mud at the bottom, each side of the jar, and in it the crack where he goes down (the abyss) */
  for(const sd of[-1,1]){const iA=sd<0?I(sl):iR,iB=sd<0?iL:I(sr)+8;for(let i=iA-8;i<iB;i++){const top=jb-Math.round(5+3*Math.sin(i*.25+sd)+2*hs(i,7));for(let j=top;j<h;j++)P(i,j,j===top?'#4a3c22':j<top+2?'#30261a':by(i,j)<.3?'#1e170d':'#261d10');}
   const ic=sd<0?Math.round((iA+iL)/2)-1:Math.round((iR+iB-8)/2);for(let j=jb-9;j<h;j++){const hw=Math.max(1,Math.round(3-Math.abs(j-jb+3)*.12+Math.sin(j*.7)));row(ic-hw,ic+hw,j,'#050402');P(ic-hw-1,j,'#120e07');}}
  F.L.yard={cv,w:w*Q,h:h*Q};return F.L.yard;},
 /* landscape: the banks of the gorge in section: sandstone in layers (the room's own ledges, every 14 rows, carry on), roots, burrows with something looking out, oysters, a buried anchor and bones; every so often a side channel of murky water */
 side(jr,jb,jt){return(P,sd,n,h)=>{const H=(a,b)=>hs(a+(sd>0?217:0),b),S=['#241b0d','#2a2010','#32260f','#1e160a'];
  const ch=d=>{const u=((d+18)%74)-52;return u<0?null:u;}; /* a channel 22 cells wide in every 74 */
  for(let j=0;j<h;j++){const l=Math.floor((j-jt)/14),r=((j-jt)%14+14)%14;for(let d=0;d<n;d++){const u=ch(d+Math.round(2.4*Math.sin(j*.13)+1.6*Math.sin(j*.31)));
    if(u!=null&&u<22&&j<jb-6){const e=Math.min(u,21-u);if(e<1)P(d,j,r===0?'#5c4a28':'#3a2c16');else if(e<3)P(d,j,(d+j)%2?'#17130a':'#0f0d08');continue;}
    let c=r===0?'#4a3a1e':r===1?'#1a1309':S[((l%2)+2)%2];const v=H(d>>2,j>>1);if(r>1){if(v>.88)c='#35281a';else if(v<.1)c=S[3];else if(r===8&&H(d>>3,l)>.5)c='#3a2c16';}else if(r===0&&H(d>>1,l)>.72)c='#5c4a28';P(d,j,c);}}
  /* ribbon weed standing in the channels */
  for(let k=0;k*74<n+30;k++)for(let q=0;q<5;q++){const x=38+k*74+q*4,m=30+Math.floor(H(k*5+q,3)*60);for(let j=0;j<m;j++){const X=x+Math.round(Math.sin(j*.13+q*2)*2.2);P(X,jb-7-j,q%2?'#3a4a1e':'#2c3a18');if(j<m-5)P(X+1,jb-7-j,'#1e2810');}}
  /* roots of the casuarinas down from the top */
  for(let k=0;k<n/9;k++){let x=k*9+H(k,31)*7;const L=16+Math.floor(H(k,32)*34);for(let j=jt;j<jt+L;j++){x+=H(j,k)>.7?1:H(j,k+9)<.22?-1:0;P(x,j,'#1a140a');if(j<jt+L*.5)P(x+1,j,'#3a2c18');if(j%7===0){P(x+2,j+1,'#1a140a');P(x+3,j+2,'#1a140a');}}}
  /* burrows, one in three with eyes in it */
  for(let k=0;k<n/17;k++){const x=8+k*17+H(k,41)*6,y=jr+8+Math.floor(H(k,42)*(jb-jr-26));if(ch(x+4)!=null&&ch(x+4)<24||ch(x-4)!=null&&ch(x-4)<24)continue;const w=4+Math.round(H(k,43)*2);for(let j=-3;j<=3;j++)for(let i=-w;i<=w;i++){const e=(i/w)**2+(j/3.2)**2;if(e<=1)P(x+i,y+j,e>.62?(j<0?'#120d06':'#4a3a1e'):'#050402');}if(k%3===0){P(x-1,y,'#9ac21a');P(x+2,y,'#9ac21a');}}
  /* oysters in clusters on the ledges */
  for(let k=0;k<n/11;k++){const x=5+k*11+H(k,51)*6,l=2+Math.floor(H(k,52)*((h-jt)/14-3)),y=jt+l*14-1;if(ch(x)!=null&&ch(x)<24)continue;for(const[a,b]of[[0,0],[3,0],[1,-2]]){P(x+a,y+b,'#7c7666');P(x+a+1,y+b,'#5e594c');P(x+a,y+b-1,'#9a9484');P(x+a+1,y+b-1,'#7c7666');P(x+a+2,y+b,'#36332a');}}
  /* set in the stone: an old anchor on one side, the ribs of something very big on the other */
  if(sd<0){const x=17,y=jr+44,C=['#7a5a38','#54391f','#2e1e10'];for(let j=0;j<20;j++){P(x,y+j,C[0]);P(x+1,y+j,C[1]);P(x+2,y+j,C[2]);}for(let i=-5;i<=7;i++){P(x+i,y+4,C[0]);P(x+i,y+5,C[2]);}for(let q=-9;q<=9;q++){const v=y+20-Math.round(q*q*.09);P(x+1+q,v,C[1]);P(x+1+q,v+1,C[2]);}for(const s of[-1,1])for(let q=0;q<4;q++)P(x+1+s*(9-q),y+11+q,C[0]);for(const[a,b]of[[0,-3],[1,-4],[2,-3],[-1,-2],[3,-2],[0,-1],[2,-1]])P(x+a,y+b,C[1]);}
  else for(let k=0;k<6;k++)for(let a=0;a<15;a++){const u=a/14,X=6+k*5+Math.sin(u*Math.PI)*4,Y2=jr+36+u*(20-Math.abs(k-2)*2);P(X,Y2,'#b0a688');P(X+1,Y2,'#6e6650');if(a===0)for(let i=-2;i<=3;i++){P(X+i,Y2-1,'#8e8468');P(X+i,Y2-2,'#c4ba9a');}}
  /* the mud on the river's floor */
  for(let d=0;d<n;d++){const t=jb-Math.round(5+3*Math.sin(d*.25+sd)+2*H(d,7));for(let j=t;j<h;j++)P(d,j,j===t?'#4a3c22':j<t+2?'#30261a':by(d,j)<.3?'#1e170d':'#261d10');}};},
 /* the weed in front of the shape in the murk: tall ribbon weed in the side strips, 6 drawn frames that loop (5 fps) */
 near(g,k){const Y=F.lay2(g);if(F.L.near[k])return F.L.near[k];const{Q,sl,sr,ox,oy}=Y,G=MWK.grid(Y.gw,Y.gh),I=x=>(x-ox)/Q,J=y=>(y-oy)/Q,ph=k/6*Math.PI*2;let p=1;
  for(let n=0;n<9;n++){const sd=n%2?1:-1,x0=sd<0?I(sl)+3+(n>>1)*3.6:I(sr)-4-(n>>1)*3.4,y0=J(g.bot)+2,H=34+hs(n,51)*40,pts=[];
   for(let u=0;u<=6;u++){const f=u/6;pts.push([x0+Math.sin(ph+n*1.3+f*2.4)*f*2.2+(hs(n,52)-.5)*f*6,y0-f*H]);}
   MWK.ribbon(G,MWK.samples(pts),{w0:1.3,w1:.8,p:p++,tone:n%3===1?1:n%3===2?2:0,dim:.15});}
  MWK.outline(G);const img=new ImageData(Y.gw,Y.gh);MWK.paint(G,img,{});const cv=document.createElement('canvas');cv.width=Y.gw;cv.height=Y.gh;cv.getContext('2d').putImageData(img,0,0);return F.L.near[k]=cv;},
 /* the jar's floor becomes river mud: oyster shells, a sunken bottle, tufts of weed */
 bed(g){const Y=F.lay2(g);if(F.L.bed)return F.L.bed;const{Q}=Y,w=Math.ceil(g.R-g.L),h=14*Q,cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d'),P=(x,y,col)=>{c.fillStyle=col;c.fillRect(x*Q,y*Q,Q,Q);},cw=Math.floor(w/Q);
  for(let i=0;i<cw;i++){const top=Math.round(8+1.2*Math.sin(i*.19)+hs(i,7));for(let j=top;j<14;j++)P(i,j,j===top?'#5e4c2a':by(i,j)<.3?'#2e2414':'#3a2e1a');}
  for(let k=0;k<6;k++){const i=Math.floor(hs(k,8)*(cw-4))+2,j=Math.round(8+1.2*Math.sin(i*.19))-1;P(i,j,'#a89e86');P(i+1,j,'#7e7664');P(i,j+1,'#5c5648');}
  {const i=Math.floor(cw*.7),j=7;for(let q=0;q<5;q++){P(i+q,j-Math.floor(q/2),'#2e5a3a');P(i+q,j+1-Math.floor(q/2),'#1e3e28');}P(i+5,j-3,'#3e7a50');P(i+1,j-1,'#5aa070');}
  for(let k=0;k<5;k++){const i=Math.floor(hs(k,9)*(cw-3))+1,j=Math.round(8+1.2*Math.sin(i*.19));for(let q=1;q<4+k%3;q++)P(i+(q%2),j-q,k%2?'#3e4c18':'#56662a');}
  F.L.bed={cv,w,h};return F.L.bed;},
 bubble(s,x,y,z){s.bub.push({x,y,v:(34+Math.random()*40)*z,w:8+Math.random()*12,ph:Math.random()*6,T:1.6+Math.random()*2,r:Math.random()<.3?2:1,t:0});},
 puff(s,x,y,n,Q){for(let k=0;k<n;k++)s.mud.push({x:x+(Math.random()-.5)*10*Q,y:y+(Math.random()-.5)*4*Q,vx:(Math.random()-.5)*30*Q/4,vy:-(4+Math.random()*10)*Q/4,r:(2+Math.random()*3)*Q,t:0});},
 /* ---- where he is: the path of the shape in the murk (one loop every 36 s) ---- */
 lurk(g,Y,a){const{Q,sl,sr,rim}=Y,T=36,u=((a%T)+T)%T,span=sr-sl+70*Q;
  if(u<12){const f=u/12;return{k:'swim',dir:1,x:sl-35*Q+f*span,y:rim-70*Q+Math.sin(f*5)*6*Q};}
  if(u<15)return null;
  if(u<26){const f=(u-15)/11;return{k:'swim',dir:-1,x:sr+35*Q-f*span,y:rim-24*Q+Math.sin(f*4+1)*5*Q};}
  if(u<27)return null;
  /* settles on the river bed far behind the jar, right of the middle: only his crown and two glints show over the rim, among the far weed */
  const f=(u-27)/9,rise=f<.15?f/.15:f>.85?(1-f)/.15:1;return{k:"rest",x:fq(sl+(sr-sl)*.8,Q),y:rim+(6-rise*10)*Q,blink:Math.floor(u*1.3)%5===0};},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,Y=F.lay2(g),{Q,x0,rim,sl,sr}=Y,K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age;
  if(a<=dt*1.01||!s.bub){Object.assign(s,{bub:[],mud:[],pips:[],m:null,gs:[],pk:7+Math.random()*5,hide:0,lx:0,ly:0,blk:0,bt:2.5,cr:null,fish:null,fx0:0,scare:0,intro:0,ip:0,lst:'',pu:null,p2x:null,p2a:0,p2b:0,d1:0});}
  const hx=l.hx!=null?l.hx:x0,hy=l.hy!=null?l.hy:rim;
  /* the shape in the murk fades out (in dithered steps) whenever he is busy somewhere else */
  const rr=p2&&(s.pu==null||s.pu<1.9);const up=s.m||s.cr||s.gs.length||rr||dead;s.hide=ez(s.hide,up?1:0,up?7:1.2,dt);
  s.blk-=dt;s.bt-=dt;if(s.bt<0){s.blk=.16;s.bt=2.4+Math.random()*3.5;}
  /* the intro: the camera pulls back, silt puffs off the bottom, two glints open in the murk, then shut */
  if(a<3&&!s.intro){if(a>.3&&Math.random()<dt*10)F.bubble(s,x0+(Math.random()-.5)*60*Q,rim-6*Q,.7);if(a>.5&&!s.ip){s.ip=1;F.puff(s,sr-12*Q,g.bot+2*Q,8,Q);}}
  /* ---- a peek: he rises behind the rim, half in shadow, and watches the fruit you hold. Or only his eyes, in a patch of dark ---- */
  if(!dead&&!s.m&&!s.cr&&!s.gs.length&&a>4&&!rr){s.pk-=dt;if(s.pk<0){const sd=Math.random()<.5?-1:1;s.m={k:'peek',v:Math.random()<.45?'eyes':'head',t:0,x:fq(cl(x0+sd*(40+Math.random()*90)*K,g.L+70*K,g.R-70*K),Q),dur:4.2+Math.random()*1.6};s.pk=(p2?7:10)+Math.random()*7;}}
  const m=s.m;if(m){m.t+=dt;if(m.t>m.dur)s.m=null;}
  /* ---- the locks: each catch has its own, from the dark outside the jar ---- */
  for(const o of s.gs){o.t+=dt;if(o.c!=null){o.c+=dt;const c=o.c;
    if(c>=T_TUG&&!o.tg){o.tg=1;if(!RMO)A.shakeJar(2*K,.2);}
    if(c>=T_DRAG&&!o.gn){o.gn=1;if(o.st!=='rim')F.puff(s,o.ox,o.oy,4,Q);}
    if(c>=T_DRAG+.45&&!o.bp){o.bp=1;s.bub.push({x:o.st==='rim'?o.ox:o.ox,y:o.st==='rim'?rim-2*Q:o.oy-4*Q,v:30*K,w:4,ph:0,T:2.6,r:3,t:0});}}}
  s.gs=s.gs.filter(o=>o.c!=null?o.c<T_GONE:o.t<4.5);
  /* ---- the swim across ---- */
  if(s.cr){const cr=s.cr;cr.t+=dt;for(const o of cr.gs)o.c+=dt;cr.gs=cr.gs.filter(o=>o.c<T_DRAG);if(cr.fd!=null)cr.fd+=dt;
   if(cr.t>=SW_T+SW_TT||cr.fd>.4)s.cr=null;else if(Math.random()<dt*3)F.bubble(s,cr.x!=null?cr.x:x0,(cr.y||rim)-10*Q,.6);}
  /* phase 2: he bursts up behind the jar and roars */
  if(p2&&!dead&&(s.pu!=null||!s.cr)){s.pu=(s.pu||0)+dt;const u=s.pu;if(s.p2x==null)s.p2x=fq(x0+(hx<x0?1:-1)*46*K,Q); /* he bursts up on the side away from the fruit you hold, so you see his face */
   if(u>.3&&!s.p2a){s.p2a=1;if(s.m)s.m=null;for(let k=0;k<16;k++)F.bubble(s,s.p2x+(k%2?1:-1)*(13+Math.random()*15)*Q,rim-(2+Math.random()*20)*Q,1.1); /* off to both sides, never over his face */}
   if(u>.42&&!s.p2b){s.p2b=1;if(!RMO)A.shakeJar(8*K,.7);s.scare=1;snd('mooroar');}}
  if(dead){const dn=s.dnt;if(!s.d1){s.d1=1;s.m=null;if(s.cr)s.cr.fd=0;}
   if(dn>.6&&dn<1.5&&Math.random()<dt*14)s.pips.push({x:x0+.5*Q,y:rim-12*Q,vx:(Math.random()-.5)*110,vy:-(40+Math.random()*80),t:0,k:Math.floor(Math.random()*3)});
   if(dn>1.4&&Math.random()<dt*8)F.bubble(s,x0+(Math.random()-.5)*14*Q,rim-14*Q,.6);}
  /* the eyes follow the fruit you hold, or the one he is taking */
  let tx=hx,ty=hy,ex=x0,ey=rim;if(m){ex=m.x;ey=rim-3*Q;}const go=s.gs.find(o=>o.c!=null&&o.c<T_DRAG);if(s.cr&&s.cr.x!=null){ex=s.cr.x;ey=s.cr.y;}if(go&&go.cx!=null){tx=go.cx;ty=go.cy;ex=go.ox;ey=go.oy;}
  s.lx=ez(s.lx,cl((tx-ex)/(40*Q),-1,1),8,dt);s.ly=ez(s.ly,cl((ty-ey)/(30*Q),-1,1),8,dt);
  for(const b of s.bub){b.t+=dt;b.y-=b.v*dt;b.x+=Math.sin(b.t*4+b.ph)*b.w*dt;}s.bub=s.bub.filter(b=>b.t<b.T&&b.y>Y.hb);
  for(const q of s.mud){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=Math.pow(.3,dt);q.vy*=Math.pow(.4,dt);q.r+=dt*3*Q;}s.mud=s.mud.filter(q=>q.t<2.2);
  for(const q of s.pips){q.t+=dt;q.vy+=260*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;}s.pips=s.pips.filter(q=>q.t<1.4);
  /* the fish: a little school of bream nosing about above the jar, that bolts when the dark moves */
  if(!s.fish){s.fish=[];for(let k=0;k<9;k++)s.fish.push({u:k/9*.4,o:Math.random()-.5,dx:0,dy:0,vx:0,vy:0});}
  if(s.scare){s.scare=0;for(const f of s.fish){const an=Math.random()*6.283;f.vx=Math.cos(an)*70*Q;f.vy=Math.sin(an)*30*Q;}}
  s.fx0+=dt*(up?.06:.022);for(const f of s.fish){f.dx+=f.vx*dt;f.dy+=f.vy*dt;f.vx*=Math.pow(.06,dt);f.vy*=Math.pow(.06,dt);if(Math.abs(f.vx)<2){f.dx=ez(f.dx,0,.5,dt);f.dy=ez(f.dy,0,.5,dt);}}},
 /* where a lock comes from: 'wall' the dark just outside the side wall nearest the fruit, level with the catch; 'far' from the far side, a long reach across the jar;
    'rim' from behind the jar, over the rim between the fruit and the nearest wall */
 orig(g,Y,o,st,side,fx,ty){const{Q,rim}=Y,sd=st==='far'?-side:side,wx=sd<0?g.L:g.R;o.st=st;o.sd=sd;o.wx=wx;
  if(st==='rim'){o.ox=fq(fx+(wx-fx)*.55,Q);o.oy=rim;o.wy=rim;return o;}
  o.wy=fq(cl(ty+(st==='far'?-4:6)*Q,rim+14*Q,g.bot-14*Q),Q);o.ox=fq(wx+sd*16*Q,Q);o.oy=o.wy+3*Q;return o;},
 /* ---- a lock's path: from the dark, to the fruit ---- */
 path(g,Y,m,step){const{Q,rim}=Y,sd=m.sd,fx=m.fx0,fy=m.fy0,w=k=>Math.sin(step*.9+k*1.7)*1.1*Q;
  /* over the top while he swims across: a short lash straight from his mouth, one wave in it */
  if(m.cross){const ax=m.mx,ay=m.my,P=[[ax,ay]];for(let k=1;k<=3;k++){const f=k/3;P.push([ax+(fx-ax)*f+(k<3?Math.sin(step*.9+k*2)*1.2*Q:0),ay+(fy-ay)*f+(k<3?(k%2?-1:1)*2.5*Q:0)]);}return P;}
  /* hooked over the rim: up from behind the jar, a hook over the edge, then down to the fruit */
  if(m.st==='rim'){const ox=m.ox,dx=fx-ox,P=[[ox,rim+Q],[ox+w(1)*.5,rim-6*Q],[ox+dx*.18,rim-10*Q+w(2)*.5],[ox+dx*.38,rim-7*Q],[ox+dx*.5,rim+2*Q]];
   const y0=rim+2*Q,n=3;for(let k=1;k<=n;k++){const f=k/n;P.push([ox+dx*.5+(fx-ox-dx*.5)*f+(k<n?(k%2?1:-1)*2*Q+w(k+3)*.6:0),y0+(fy-y0)*f]);}return P;}
  /* through the wall: out of the dark, a coil where it goes through the glass (Dee's sketch), then wavy to the fruit. From the far side it is a long reach */
  const wx=m.wx,wy=m.wy,pts=[[m.ox,m.oy],[m.ox-sd*5*Q,(m.oy+wy)/2+w(1)],[wx+sd*4*Q,wy-2*Q+w(2)]];
  for(let k=0;k<=10;k++){const an=-Math.PI/2+k/10*Math.PI*2*-sd,r=4.5*Q;pts.push([wx-sd*Math.cos(an)*r*.8,wy+r+Math.sin(an)*r]);}
  const n=m.st==='far'?6:4;for(let k=1;k<=n;k++){const f=k/n;pts.push([wx+(fx-wx)*f+(k<n?w(k+3)*.6:0),wy+(fy-wy)*f+(k<n?(k%2?1:-1)*2.5*Q+w(k+5):0)]);}
  return pts;},
 /* builds every lock and its coil round the fruit into the layer grids, at 12 fps steps */
 rend(g,s,t){const Y=F.lay2(g),{Q,ox,oy}=Y,B=F.L.b,Fg=F.L.f,C=([x,y])=>[(x-ox)/Q,(y-oy)/Q],cg=s.cr&&s.cr.mx!=null?s.cr.gs:[],L=s.gs.filter(o=>o.c!=null&&o.c<T_DRAG);
  const step=Math.floor(t*12),key=step+':'+L.length+':'+cg.length;if(F.L.st===key)return;F.L.st=key;
  MWK.clear(B.G);MWK.clear(Fg.G);const tone=s.p2t!=null?1:0;
  const one=(o,pi)=>{const c=o.c,full=F.path(g,Y,o,step).map(C),S=MWK.samples(full);
   /* the lash shoots out; then (once wound) the fruit is dragged back along it, out of sight */
   const lash=c<T_LASH?sm(c/T_LASH)*.8+.2*(c/T_LASH):1,dr=c<T_TUG?0:sm((c-T_TUG)/(T_DRAG-T_TUG)),tug=c>=T_WRAP&&c<T_TUG?.03:0;
   const Lf=S.len*(1-dr*.985)-tug*S.len;let fp=S[S.length-1];for(const q of S)if(q.L>=Lf){fp=q;break;}
   o.cx=ox+fp.x*Q;o.cy=oy+fp.y*Q;if(c>=T_DRAG)return;
   const lenF=c<T_LASH?lash:Lf/S.len;const rb={w0:1.25,w1:.95,p:300+pi*40,tone,len:lenF,lit:.04};
   if(o.st==='rim'&&!o.cross){let k=0;for(let q=1;q<S.length;q++)if(S[q].y<S[k].y)k=q;const a=S.slice(0,k+1),b=S.slice(k),G=Fg.G,jr=Math.round((Y.rim-oy)/Q);a.len=b.len=S.len;MWK.ribbon(G,a,{...rb,p:299+pi*40});const i0=Math.round(S[0].x);for(let j=jr;j<jr+6;j++)for(let i=i0-6;i<=i0+6;i++){const q=j*G.w+i;if(G.p[q]===299+pi*40){G.m[q]=0;G.p[q]=0;}}MWK.ribbon(G,b,rb);} /* the hook's root stands behind the jar's edge */
   else MWK.ribbon(Fg.G,S,rb);
   if(c>=T_LASH&&!o.no){const turns=cl((c-T_LASH)/(T_WRAP-T_LASH),0,1)*1.7,r=o.r/Q;MWK.coil(B.G,fp.x,fp.y,r,{turns,a0:step*.3,front:0,p:310+pi*40,tone});MWK.coil(Fg.G,fp.x,fp.y,r,{turns,a0:step*.3,front:1,p:320+pi*40,tone});}};
  L.forEach(one);cg.forEach((o,k)=>{o.mx=s.cr.mx;o.my=s.cr.my;one(o,9+k);});
  for(const Lr of[B,Fg]){MWK.outline(Lr.G);Lr.x.clearRect(0,0,Lr.cv.width,Lr.cv.height);const b=MWK.paint(Lr.G,Lr.img,{shade:1});if(b)Lr.x.putImageData(Lr.img,0,0,b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1);}},
 lblit(c,L,Y){const b=MWK.box(L.G);if(!b)return;const Q=Y.Q,w=b[2]-b[0]+1,h=b[3]-b[1]+1;c.drawImage(L.cv,b[0],b[1],w,h,Y.ox+b[0]*Q,Y.oy+b[1]*Q,w*Q,h*Q);},
 /* the alpha of the whole scene: fades in steps as he arrives and when the beaten scene ends */
 al(s){const dn=s.dnt;return s.p*(dn!=null&&dn>3?Math.max(0,1-(dn-3)/.4):1);},
 /* ---- behind the jar ---- */
 bg0(c,g,s,t){if(!s.l||!s.bub)return;const Y=F.lay2(g),{Q,sl,sr,rim,ox,oy}=Y,yd=F.yard(g),a=s.age,dead=s.dnt!=null,p2=s.p2t!=null,A0=F.al(s),AU=A0*(typeof fxArU==='function'?Math.ceil(fxArU(s)*4)/4:1);c.save();c.globalAlpha=AU;c.imageSmoothingEnabled=false;
  /* the river fades with the sky when he is beaten (fxArU), in steps */
  c.drawImage(yd.cv,ox,oy,yd.w,yd.h);
  /* the shape in the murk */
  const vis=(1-s.hide)*(a<1.2?0:Math.min(1,(a-1.2)/1.5));
  if(vis>.02&&!dead){const P=F.lurk(g,Y,a-1.2),fr=Math.floor(t*5)%NF;c.globalAlpha=A0*Math.ceil(vis*3)/3*.85;
   if(P&&P.k==='swim'){const S=F.sil(fr,P.dir);F.blit(c,S,P.x,P.y,Q);
    /* now and then two faint glints */
    if(Math.floor(t*.7+P.dir)%4===0){c.globalAlpha=A0*Math.ceil(vis*3)/3*.8;c.fillStyle=p2?'#c8640e':'#8a9e1e';for(const[ex,ey]of S.eyes)c.fillRect(fq(P.x,Q)+(ex-S.ax)*Q,fq(P.y,Q)+(ey-S.ay)*Q,Q,Q);}}
   if(P&&P.k==='rest'){const S=F.silH(fr);F.blit(c,S,P.x,P.y,Q);if(!P.blink){c.globalAlpha=A0*Math.ceil(vis*3)/3;c.fillStyle=p2?'#e0801e':'#b0cc2a';for(const[ex,ey]of S.eyes){c.fillRect(fq(P.x,Q)+(ex-S.ax)*Q,fq(P.y,Q)+(ey-S.ay)*Q,Q,Q);c.fillRect(fq(P.x,Q)+(ex-S.ax+1)*Q,fq(P.y,Q)+(ey-S.ay)*Q,Q,Q);}}}}
  /* the intro: two glints open in the murk at the foot of the right bank, then shut */
  if(a>.8&&a<2.6&&!dead){c.globalAlpha=A0*(a<1?.5:a>2.4?.5:1);c.fillStyle='#9ac21a';const gx=fq(sr-14*Q,Q),gy=fq(g.bot-6*Q,Q);if(Math.floor(a*4)%7){c.fillRect(gx,gy,2*Q,Q);c.fillRect(gx+6*Q,gy,2*Q,Q);}}
  c.globalAlpha=AU;
  /* the fish */
  if(s.fish)for(const f of s.fish){const u=((f.u+s.fx0)%1),x=sl-10*Q+(sr-sl+20*Q)*u+f.dx,y=rim-58*Q+Math.sin(u*8+f.o*2)*7*Q+f.o*7*Q+f.dy,X=fq(x,Q),Yy=fq(y,Q);c.fillStyle='#7a7e5a';c.fillRect(X,Yy,2*Q,Q);c.fillStyle='#b4b48a';c.fillRect(X+2*Q,Yy,Q,Q);c.fillStyle='#4a4c32';c.fillRect(X-Q,Yy-Q,Q,Q);c.fillRect(X-Q,Yy+Q,Q,Q);}
  /* veils of silt drifting slowly across, in front of the shape: he slides into them and is gone (moving a cell at a time) */
  {const span=sr-sl+200*Q;for(const[k,yy,sp,o]of[[1,-92,-.7,.15],[0,-64,1.4,0],[1,-36,-1,.45],[0,-14,.8,.75],[1,26,-.6,.3],[0,60,.9,.6]]){const V=F.veil(k),x=sl-100*Q+((o*span+sp*Q*t)%span+span)%span;c.globalAlpha=AU*.8;F.blit(c,V,x,rim+yy*Q,Q);}c.globalAlpha=AU;}
  /* the weed in front of the shape */
  c.drawImage(F.near(g,Math.floor(t*5)%6),ox,oy,Y.gw*Q,Y.gh*Q);
  fxSide(c,g,'moo',Y.k,Q,ox,ox+yd.w,oy,Math.round(yd.h/Q),Y.z,F.side(Math.floor((rim-oy)/Q),Math.floor((g.bot-oy)/Q),Math.floor((Y.st-oy)/Q)));
  c.restore();},
 bg(c,g,s,t){if(!s.l||!s.bub)return;const Y=F.lay2(g),{Q,x0,rim}=Y,a=s.age,dead=s.dnt!=null,p2=s.p2t!=null,fr=F.fr(s,t),A0=F.al(s),m=s.m,tw=Math.floor(t*3)%4;c.save();c.globalAlpha=A0;c.imageSmoothingEnabled=false;
  const ag=p2?1:0,lid=s.blk>0?(s.blk>.08?1:2):0;
  /* a peek: his crown and eyes over the rim, in shadow (the jar hides the rest); or only two eyes in a patch of dark */
  if(m&&m.k==='peek'){const u=m.t,rise=u<.45?u/.45:u>m.dur-.5?(m.dur-u)/.5:1;
   if(m.v==='eyes'){const y=fq(rim-4*Q+(1-sm(rise))*12*Q,Q),R=rise<.34?4:rise<.67?7:9;F.blit(c,F.murk(R,Math.floor(t*6)%3),m.x,y,Q);if(rise>.6)F.eyes2(c,m.x,y,Q,{lx:s.lx,lid:u<.9?1:lid,p2});m.y=rim+9*Q;}
   else{const y=fq(rim-7*Q+(1-sm(rise))*28*Q,Q),S=F.head(fr,0,ag,0,0,tw,2);F.blit(c,S,m.x,y,Q);F.eyes(c,S,m.x,y,Q,{lx:s.lx,ly:s.ly,lid:u<.6?1:lid,p2});m.y=y;}}
  /* over the rim the dark gathers behind the jar's edge (the jar hides its lower half) */
  for(const o of s.gs){if(o.st!=='rim')continue;const k=o.c==null?(o.t<.08?1:o.t<.16?2:3):o.c<T_DRAG+.4?3:o.c<T_DRAG+.55?2:o.c<T_DRAG+.7?1:0;if(k)F.blit(c,F.murk([0,3,6,8][k],(Math.floor(t*6)+1)%3),o.ox,rim+3*Q,Q);}
  /* a fruit dragged over the rim slips down behind the jar, and is gone */
  for(const o of s.gs)if(!o.no&&o.st==='rim'&&o.c!=null&&o.c>=T_DRAG&&o.c<T_DRAG+.24)drawFruit(c,fq(o.ox,Q),fq(rim+Q+(o.c-T_DRAG)/.24*(o.r*2+2*Q),Q),o.r,o.l);
  /* phase 2: he bursts up behind the jar's middle and roars */
  if(p2&&s.pu!=null&&s.pu<1.9&&!dead){const u=s.pu,rise=u<.3?u/.3:u>1.4?Math.max(0,1-(u-1.4)/.5):1,y=fq(rim+8*Q-Math.pow(rise,.6)*30*Q+(u>.42&&u<1.1?(hs(Math.floor(u*20),3)-.5)*2*Q:0),Q),
    S=F.head(fr,u>.3&&u<1.3?3:1,u>.3?1:0,0,0,tw,1),px=s.p2x!=null?s.p2x:x0;F.blit(c,S,px,y,Q);F.eyes(c,S,px,y,Q,{lx:s.lx,ly:s.ly,lid:0,p2:u>.3,wide:u>.3&&u<1.2});}
  /* beaten: he rises one last time, coughs up pips, his hair goes limp and he sinks away into the murk */
  if(dead){const dn=s.dnt,rise=dn<.5?dn/.5:1,lp=dn<1.4?0:1,sink=dn>1.5?sm((dn-1.5)/1.7):0,pl=Math.min(3,Math.floor(Math.max(0,dn-1.3)*2.4))/3,
    y=fq(rim+10*Q-Math.pow(rise,.6)*30*Q+sink*58*Q,Q),mo=dn<.6?1:dn<1.5?(Math.floor(dn*6)%2?3:1):0,S=F.head(lp?0:fr,mo,0,lp,pl,0);
   c.globalAlpha=A0*(dn>2.6?Math.ceil((1-(dn-2.6)/.8)*3)/3:1);F.blit(c,S,x0,y,Q);if(dn<2.4)F.eyes(c,S,x0,y,Q,{dz:dn>.55,lx:0,ly:0,lid:dn>2?1:0});c.globalAlpha=A0;}
  c.restore();},
 /* ---- in the jar ---- */
 back(c,g,s,t){if(!s.l||!s.bub)return;const Y=F.lay2(g),{Q}=Y,A0=F.al(s);c.save();c.globalAlpha=A0*Math.ceil(sm(s.age/1.2)*3)/3;c.imageSmoothingEnabled=false;
  c.globalAlpha=A0*(typeof fxArU==='function'?Math.ceil(fxArU(s)*4)/4:1);const bd=F.bed(g);c.drawImage(bd.cv,g.L,g.bot-bd.h+2*Q);
  F.rend(g,s,t);c.globalAlpha=A0;F.lblit(c,F.L.b,Y);c.restore();},
 front(c,g,s,t){if(!s.l||!s.bub)return;const Y=F.lay2(g),{Q,rim,x0}=Y,A0=F.al(s),m=s.m,fr=F.fr(s,t),p2=s.p2t!=null,tw=Math.floor(t*3)%4;c.save();c.globalAlpha=A0;c.imageSmoothingEnabled=false;
  /* the swim across: in the upper jar, over the fruit, in shadow, watching you as he goes. Each fruit he snaps up is pulled into his hair and is gone, so he can take the next */
  const cr=s.cr,sunk=o=>o.c>T_DRAG-.24; /* the last beat of a catch: the fruit sinks into his hair */
  if(cr){const w=Y.sr-Y.sl,d=cr.t<SW_T?cr.t/SW_T*(w+2*SW_IN*Q):w+2*SW_IN*Q+(cr.t-SW_T)/SW_TT*SW_TL*Q,x=fq(cr.dir>0?Y.sl-SW_IN*Q+d:Y.sr+SW_IN*Q-d,Q),y=fq(rim+30*Q+Math.sin(cr.t*1.35)*3*Q,Q),lg=cr.gs[cr.gs.length-1],
    mo=lg?(lg.c<T_LASH?3:lg.c<T_DRAG-.1?2:3):1,S=F.swim(fr,cr.dir,mo,p2?1:0,tw,1);cr.x=x;cr.y=y;cr.mx=x+(S.mouth[0]-S.ax)*Q;cr.my=y+(S.mouth[1]-S.ay)*Q;if(cr.fd!=null)c.globalAlpha=A0*Math.max(0,Math.ceil((1-cr.fd/.4)*3)/3);
   for(const o of cr.gs)if(!o.no&&sunk(o)&&o.cx!=null)drawFruit(c,fq(o.cx,Q),fq(o.cy,Q),o.r,o.l); /* drawn behind his head, so the hair closes over it and it is gone */
   F.blit(c,S,x,y,Q);F.eyes(c,S,x,y,Q,{lx:lg?cl((lg.fx0-x)/(30*Q),-1,1):s.lx,ly:lg?0:s.ly,lid:s.blk>0?1:0,p2});c.globalAlpha=A0;}
  /* the caught fruit, held in the coil and dragged off (drawn between the back and front halves of the coil) */
  for(const o of s.gs)if(!o.no&&o.c!=null&&o.c<T_DRAG&&o.cx!=null){c.save();if(o.st!=='rim'){c.beginPath();c.rect(o.sd<0?o.wx-2*Q:o.wx-398*Q,o.cy-60*Q,400*Q,120*Q);c.clip();}drawFruit(c,fq(o.cx,Q),fq(o.cy,Q),o.r,o.l);c.restore();} /* past the glass it is in the dark, so no piece of it shows out there */
  if(cr)for(const o of cr.gs)if(!o.no&&!sunk(o)&&o.cx!=null)drawFruit(c,fq(o.cx,Q),fq(o.cy,Q),o.r,o.l);
  F.lblit(c,F.L.f,Y);
  /* the dark the locks come out of: it gathers just outside the jar as you drop, swallows the fruit, and thins away. Sometimes two eyes open in it */
  for(const o of s.gs){if(o.st==='rim')continue;const full=cl(Math.ceil((o.r||28)/Q)+7,10,21),k=o.c==null?(o.t<.08?1:o.t<.16?2:3):o.c<T_DRAG+.45?3:o.c<T_DRAG+.6?2:o.c<T_DRAG+.75?1:0;
   if(!k)continue;const R=[0,4,Math.round(full*.62),full][k];c.save();c.beginPath();c.rect(o.sd<0?o.wx-402*Q:o.wx+2*Q,o.oy-80*Q,400*Q,160*Q);c.clip(); /* only outside the glass */
   F.blit(c,F.murk(R,(Math.floor(t*6)+o.sd+1)%3),o.ox,o.oy,Q);if(o.c!=null&&o.c>T_WRAP&&k===3){const R2=o.c>T_TUG+.12?full:Math.round(full*.62);F.blit(c,F.murk(R2,(Math.floor(t*6)+o.sd)%3),o.wx+o.sd*Math.round(R2*.62)*Q,o.oy-3*Q,Q);} /* it reaches the glass before the fruit does */
   if(o.eyes&&!s.cr&&o.c!=null&&o.c>.12&&o.c<T_DRAG+.4){const bl=o.c>.55&&o.c<.62||o.c>T_DRAG+.3;F.eyes2(c,o.ox-o.sd*2*Q,o.oy-5*Q,Q,{lx:o.cx!=null&&o.c<T_DRAG?cl((o.cx-o.ox)/(20*Q),-1,1):0,lid:bl?1:0,p2});}c.restore();}
  /* locks hang over the rim while he peeks */
  if(m&&m.k==='peek'&&m.v!=='eyes'&&m.y!=null&&m.y<rim+2*Q){const D=F.drape(fr);F.blit(c,D,m.x,rim,Q);}
  /* pips (when beaten), bubbles, silt */
  for(const q of s.pips){c.fillStyle=['#f0e2b4','#d8c48a','#6a4a2a'][q.k];c.fillRect(fq(q.x,Q),fq(q.y,Q),Q,q.k===2?Q:2*Q);}
  for(const b of s.bub){c.fillStyle='#a8a47e';const r=b.r*Q,x=fq(b.x,Q),y=fq(b.y,Q);c.fillRect(x,y-r,r,Q);c.fillRect(x-Q,y,Q,r);c.fillRect(x+r,y,Q,r);c.fillRect(x,y+r,r,Q);if(b.r>1){c.fillStyle='#e0dcb8';c.fillRect(x,y,Q,Q);}}
  for(const q of s.mud){const u=q.t/2.2,R=Math.round(q.r/Q),x=fq(q.x,Q),y=fq(q.y,Q),fd=.62*(1-u);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=(i*i+j*j)/(R*R+.5);if(d<=1&&by(i+R,j+R)<fd*(1.35-d*.8)){c.fillStyle=j<-R*.3?'#4a3c22':d<.4?'#2a2212':'#362a16';c.fillRect(x+i*Q,y+j*Q,Q,Q);}}} /* silt: dithered, thinning as it spreads */
  c.restore();},
 ev(s,n,o,A,g){if(!s.l||!s.l.p||s.dnt!=null||!s.bub)return;const Y=F.lay(g),{Q}=Y;
  /* which way the lock comes in: mostly through the nearest wall, else over the rim, else from the far low corner; never the same way twice running */
  const pick=()=>{let st;do{const r=Math.random();st=r<.45?'wall':r<.75?'rim':'far';}while(st===s.lst&&Math.random()<.7);return s.lst=st;};
  const side=v=>v.side||(v.x<Y.x0?-1:1);
  if(n==='mwarn'){if(s.m)s.m.t=Math.max(s.m.t,s.m.dur-.3);const st=o.st||pick(),q=F.orig(g,Y,{t:0,c:null,fx:o.x,fy:o.y,eyes:o.eyes!=null?o.eyes:st==='wall'?Math.random()<.55:st==='far'?Math.random()<.3:0},st,side(o),o.x,o.ty!=null?o.ty:o.y+60*Q);s.gs.push(q);s.scare=1;}
  if(n==='mgrab'){if(o.cross&&s.cr){s.cr.gs.push({c:0,cross:1,fx0:o.x,fy0:o.y,r:o.r,l:o.l});if(F.L)F.L.st=-1;return;}
   let q=s.gs.find(v=>v.c==null);if(!q){const st=o.st||pick();q=F.orig(g,Y,{t:.2,c:null,fx:o.x,eyes:st==='wall'?Math.random()<.55:0},st,side(o),o.x,o.y);s.gs.push(q);s.scare=1;}
   else if(Math.abs(o.x-q.fx)>40*(g.K||1)||Math.abs(o.y-q.wy)>30*Q&&q.st!=='rim')F.orig(g,Y,q,q.st,side(o),o.x,o.y); /* a slung fruit is caught far from where he looked for it */
   Object.assign(q,{c:0,fx0:o.x,fy0:o.y,r:o.r,l:o.l});if(F.L)F.L.st=-1;}
  if(n==='mcross'){if(s.m)s.m=null;s.cr={dir:o.dir||1,t:0,gs:[]};s.scare=1;}
  /* for fxlab: a peek now (x in world units, or a random spot) */
  if(n==='mpeek'&&!s.m&&!s.cr){const K=g.K||1;s.m={k:'peek',v:o.v||'head',t:0,x:fq(o.x!=null?o.x:cl(Y.x0+(Math.random()<.5?-1:1)*(40+Math.random()*90)*K,g.L+70*K,g.R-70*K),Q),dur:o.dur||5};}
  if(n==='mbig'){if(s.m)s.m.t=Math.max(s.m.t,s.m.dur-.3);s.blk=.16;}}
};
})();

/* his sounds: water, never a voice until he roars. moodk the dark gathers, moolash a lock lashes out, moogone the fruit goes under, mooswim he comes in, mooroar phase 2 */
Object.assign(SFX,{moodk(){tone(70,.35,{vol:.1,slide:1.25});noise(.3,{vol:.04,type:'lowpass',f:260,f2:420});},
 moolash(){noise(.14,{vol:.12,type:'bandpass',f:500,f2:2200,q:1.4});tone(190,.16,{vol:.1,slide:.55,at:.1});noise(.3,{vol:.07,type:'lowpass',f:900,f2:250,at:.36});},
 moogone(){tone(150,.12,{vol:.12,slide:2.1});tone(210,.12,{vol:.09,slide:2.2,at:.13});},
 mooswim(){tone(52,1.3,{vol:.16,slide:1.4,attack:.3});noise(1.4,{vol:.05,type:'lowpass',f:200,f2:500});for(const a of[.3,.55,.7,1.05])tone(260+a*160,.09,{vol:.05,slide:1.9,at:a});},
 mooroar(){tone(74,.9,{type:'sawtooth',vol:.13,slide:.6});tone(111,.8,{type:'sawtooth',vol:.07,slide:.55,at:.04});noise(.9,{vol:.13,type:'lowpass',f:700,f2:160});}});
/* the map row the game over picture starts at (OVY, rogue-ui.js) */
if(typeof OVY!=='undefined')OVY.moo=97;

/* ---------- his run map (MPF.moo, from the art pack, 23 Dec 2026): the Hawkesbury at dusk. Sandstone ridges with gum trees, a mangrove mudflat with oyster-lease posts and a beached dinghy,
 and at the bottom the river itself, murky brown-olive water with a drowned gum and ribbon weed, the path ending on a sandstone ledge at the water's edge.
 He is played as the jar plays him, an urban legend: on the walk he is only ever a faint shape gliding under the river, or two eyes in the mangrove shade.
 At the boss stop the shape dissolves, the water beside the ledge goes dark, two eyes open in it and his kelp head rises out of the river in shadow and watches you.
 When Start jar is pressed a lock of his hair lashes out of the water, winds round the player and drags it under (go:{dur}).
 The head, the silhouette and the lock are drawn by his own sprite core (MWK, above) at one map cell a cell, the jar's true size; the eyes are drawn live and follow the player.
 Everything else is drawn cell by cell on the 96x160 grid. Water shimmer, mist, flying foxes, the shape's 36 s round, the eye glints, his hair (12 frames at 6 fps) and his blink all run on whole cycles: nothing visibly restarts. ---------- */
if(typeof MPF!=='undefined')MPF.moo=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,rock,mist,drift,zz}=MK;
const C={sky:['#0e1210','#121812','#161e14','#1c2616','#222e18','#2a361a','#34401c','#40481e','#4e5222'],
 cloud:['#3a3c22','#2e301c','#242616','#1a1c10'],moon:['#e8e2c0','#c8c09a','#a49c78','#7a7456'],far:['#141a10','#10150c','#0c1008'],
 g1:['#5e6630','#525a2a','#464e24','#3a421e','#2e3618'],g2:['#4a4426','#3e3a20','#34301a','#2a2616','#201e12'],g3:['#6a5a36','#5a4c2e','#4a3e26','#3c321e','#2e2618'],
 sand:['#e0bc7a','#c49c5c','#a07c44','#7a5c30','#523e20'],mud:['#3a3220','#2e2818','#221e12'],
 river:['#2e2c16','#28260f','#22200c','#3c3a20','#5a5638'],foam:['#8a8662','#6a6648'],
 path:['#c8a46a','#ac8a54','#8e7042','#6e5634','#4e3c24'],plank:['#8a6e48','#705838','#58442a','#40301e','#2a1e12'],
 gum:['#dcd8c8','#b4ae9c','#8a8674','#5e5a4c'],leaf:['#6a7a40','#56663a','#44522e','#323e22'],
 mang:['#40602c','#324e22','#263c1a','#1c2c12'],root:['#4e3e28','#3a2e1c','#282012'],oyst:['#b0a890','#7e7864'],
 weed:['#5a7a2a','#46621e','#344a16'],fox:'#140e0a',cloth:['#2f6a3a','#25562e','#1b4222','#123018']};
const sp=sprs();
/* the river: the right of the floor and its bottom edge, a wavy bank, never on the path */
const bankX=y=>57+Math.sin(y/8.5)*4+Math.sin(y/3.7+1)*1.6+Math.max(0,118-y)*.9,bankY=x=>153+Math.sin(x/6.5+1)*2.2+Math.sin(x/2.9)*1+Math.max(0,40-x)*.06;
const shoreD=(x,y)=>Math.min(x-bankX(y),y-bankY(x)>0?99:99,y>bankY(x)?99:Math.max(x-bankX(y),-(bankY(x)-y)));
const river=(x,y)=>{if(zz(x,y)!==5||mpd(x,y)<4.5)return false;return x>bankX(y)&&y>113+Math.sin(x/5)*1.5||y>bankY(x);};
/* the mud bank: a strip of wet mud along the water */
const bank=(x,y)=>!river(x,y)&&zz(x,y)===5&&mpd(x,y)>=3.5&&(river(x+2,y)||river(x+3,y)||river(x,y+2)||river(x+2,y+2));
/* a gum: a pale smooth trunk that forks, with clumps of olive leaves */
function gum(G,x,y,h,lean){ob(G);for(let j=0;j<h;j++){const X=Math.round(x+lean*j*j/(h*h)*4),w=j<3?2:1;for(let i=-w;i<=w;i++)px(G,X+i,y-j,i<0?C.gum[0]:i>0?C.gum[2]:C.gum[1]);if(j===Math.floor(h*.6)){for(let k=1;k<5;k++)px(G,X-k,y-j-k,C.gum[k<3?1:2]);for(let k=1;k<4;k++)px(G,X+k,y-j-k-1,C.gum[2]);}}ol(G);
 const tx=Math.round(x+lean*4);ob(G);for(const[dx,dy,r]of[[-6,-h-2,3.4],[-1,-h-4,3.8],[4,-h-2,3.2],[-3,-h+1,2.6],[3,-h+1,2.4]])ball(G,tx+dx,y+dy,r,r*.7,C.leaf);ol(G);}
/* a sandstone outcrop: flat beds stacked, honey to rust, with dark bedding lines */
function crop(G,x,y,w,h){ob(G);for(let j=0;j<h;j++){const sh=Math.round(Math.sin(j*1.3+x)*1.2),l=x+sh+(j===0?1:0),r=x+w+sh-(j===0?1:0);for(let i=l;i<=r;i++){const bed=(j+Math.round(Math.sin(i/3)*.6))%3===2;px(G,i,y-h+j,bed?C.sand[3]:i===l?C.sand[1]:i>=r-1?C.sand[3]:j===0?C.sand[0]:C.sand[(i+j*3)%7===0?2:1]);}}ol(G);}
/* a mangrove: a dark rounded crown over a tangle of arching stilt roots */
function mangrove(G,x,y,s){ob(G);for(const k of[-3,-2,-1,1,2,3]){for(let u=0;u<=8;u++){const f=u/8,X=Math.round(x+k*2.2*f),Y=Math.round(y-5+5*f*f-(1-f)*f*2);px(G,X,Y,C.root[f>.6?2:1]);}}for(let j=4;j<7+s;j++){px(G,x,y-j,C.root[1]);px(G,x+1,y-j,C.root[2]);}ol(G);
 ob(G);ball(G,x,y-8-s,4.6+s,2.8+s*.6,C.mang);ball(G,x-4,y-7-s,2.8,1.9,C.mang);ball(G,x+4,y-7-s,3,2,C.mang);ol(G);}
/* an oyster-lease post: a grey stake crusted with oysters at the water line */
function lease(G,x,y,h){ob(G);rect(G,x,y-h,2,h,(i,j)=>j>h-4?(i?C.oyst[1]:C.oyst[0]):i?C.plank[3]:C.plank[2]);ol(G);}
/* the dinghy beached on the mud, tipped */
function dinghy(G,x,y){ob(G);for(let j=0;j<4;j++){const l=x+j,r=x+13-Math.round(j*.5);for(let i=l;i<=r;i++)px(G,i,y-3+j,j===0?C.plank[0]:j===3?C.plank[4]:(i===l?C.plank[1]:'#3a6a6e'));}ol(G);ob(G);rect(G,x+4,y-4,1,1,C.plank[2]);rect(G,x+9,y-4,1,1,C.plank[2]);ol(G);}
/* the drowned gum: a dead pale trunk leaning out of the river, bare forks */
function drowned(G,x,y){ob(G);for(let j=0;j<16;j++){const X=x+Math.round(j*.55);px(G,X,y-j,C.gum[2]);px(G,X+1,y-j,C.gum[3]);if(j===9){for(let k=1;k<6;k++)px(G,X-k,y-j-Math.round(k*.8),C.gum[2]);}if(j===13){for(let k=1;k<5;k++)px(G,X+1+k,y-j-k,C.gum[3]);}}ol(G);}
/* ribbon weed at the water's edge */
function weed(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*2,h=3+Math.floor(hs(x,k)*3);for(let j=0;j<h;j++)px(G,X+(j>2?(k%2?1:-1):0),y-j,C.weed[j===h-1?0:j%2?1:2]);}}
function world(){const G=cg();sky(G,C.sky,{pw:1.2,lx:22,ly:12,lr:22,la:1.8});stars(G,6,['#4a5040','#8a8a6a'],12,[22,12,9]);moon(G,22,12,5,C.moon,{cr:[[2,-1]]});
 /* the far sandstone ridges and their gum line */
 ridge(G,x=>4+vn(x/7,2)*5+(x>60?2:0),C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:4,tint:(x,y,z,col,v,d)=>{if(z===3&&x>54&&vn(x/5,y/3)>.45&&d>3)return C.mud[v>2?2:v>1?1:0];if(z===5&&river(x,y)){const rp=(Math.floor(x/4)*3+y*5)%11===0&&by(x,y)<.5;return rp?C.river[3]:C.river[vn(x/6,y/2)>.6?0:y>150?2:1];}if(z===5&&bank(x,y))return C.mud[(x+y)%4===0?0:1];return null;}});
 wall(G,2,C.sand,{st:'block',moss:C.leaf.slice(1,3)});wall(G,4,C.sand,{st:'stone',moss:C.weed.slice(1)});
 lane(G,{p:C.path,f:C.plank,st:'plank'});
 /* the water's edge: a pale scum line where the river meets the bank */
 for(let y=110;y<H;y++)for(let x=0;x<W;x++)if(river(x,y)&&(!river(x-1,y)||!river(x,y-1)))px(G,x,y,C.foam[(x+y)%3?1:0]);
 /* the top terrace: gums, sandstone outcrops, scrub */
 gum(G,66,52,12,-.3);gum(G,88,44,11,.4);crop(G,74,58,10,4);crop(G,30,48,7,3);for(const[x,y]of[[22,40],[44,44],[72,40],[52,54],[94,54]])tufts(G,x,y,C.leaf,3);
 /* the middle terrace: the mangrove mudflat, oyster-lease posts, the dinghy */
 mangrove(G,64,96,1);mangrove(G,76,92,0);mangrove(G,90,98,1);for(const x of[54,58,62])lease(G,x,102,6);dinghy(G,10,96);crop(G,26,84,8,3);for(const[x,y]of[[18,80],[40,100],[50,82]])tufts(G,x,y,C.leaf,2);
 /* the floor: the sandstone ledge the path ends on, the drowned gum, ribbon weed */
 crop(G,30,152,10,3);crop(G,8,128,9,4);drowned(G,84,124);weed(G,60,128,3);weed(G,64,152,4);weed(G,90,148,3);for(const[x,y]of[[6,140],[20,118],[16,152]])tufts(G,x,y,C.leaf,2);
 return MK.cv(G);}
function fore(){const G=cg();weed(G,0,160,2);weed(G,88,160,3);return MK.cv(G);}
const sign=signs({post:C.plank,board:C.plank,cloth:C.cloth,
 orn:G=>{px(G,12,1,C.weed[0]);px(G,13,0,C.weed[1]);px(G,14,1,C.weed[0]);px(G,15,0,C.weed[1]);px(G,16,1,C.weed[2]);},
 born:G=>{px(G,16,3,'#d6f04a');px(G,18,3,'#d6f04a');}});
const TAU=Math.PI*2,HAS=()=>typeof MWK!=='undefined';
/* ---- his sprites, drawn by MWK at one cell a cell and cached ---- */
const SC={},cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
function mw(key,w,h,fn,po){if(SC[key])return SC[key];const G=MWK.grid(w,h),info=fn(G)||{};MWK.outline(G);const cv=cvs(w,h),x=cv.getContext('2d'),img=x.createImageData(w,h);MWK.paint(G,img,po||{});x.putImageData(img,0,0);return SC[key]=Object.assign({cv,w,h},info);}
/* the head face on, in shadow (he only shows face on in the dark): anchor the middle between the eyes at (23,28) */
const headS=(fr,mo)=>mw('h'+fr+':'+mo,46,60,G=>Object.assign(MWK.head(G,23,28,{fr,mouth:mo}),{ax:23,ay:28}),{shade:1});
/* the shape under the water: the jar's silhouette (flat, two tones a breath darker than the river) */
const silS=(fr,dir)=>{const ax=dir>0?46:16;return mw('v'+fr+':'+dir,62,38,G=>Object.assign(MWK.swim(G,ax,16,{fr,dir,sc:.56,len:46}),{ax,ay:16}),{pal:'silm'});};
/* a sprite clipped to the river cells (and dissolved in a dither when a<1), cached by position */
const CL={};let CLn=0;
function clipR(S,key,x0,y0,a,cut,any){const k=key+'@'+x0+','+y0+':'+a;if(CL[k])return CL[k];if(++CLn>400){for(const q in CL)delete CL[q];CLn=0;}
 const cv=cvs(S.w,S.h),c=cv.getContext('2d');c.drawImage(S.cv,0,0);const im=c.getImageData(0,0,S.w,S.h),D=im.data;
 for(let j=0;j<S.h;j++)for(let i=0;i<S.w;i++){const X=x0+i,Y=y0+j,q=(j*S.w+i)*4;if(!D[q+3])continue;if((!any&&!river(X,Y))||(cut&&cut(X,Y))||by(i,j)>=a)D[q+3]=0;}c.putImageData(im,0,0);return CL[k]={cv,w:S.w,h:S.h};}
/* eyes: the jar's iris, 5 by 3 cells, pupil turned to the player; lid 0 open, 2 shut */
const EYC=['#3a4a06','#9ac21a','#d6f04a','#f6ffb0'],IRIS=[[-1,-1,1],[0,-1,2],[1,-1,1],[-2,0,1],[-1,0,2],[0,0,3],[1,0,2],[2,0,1],[-1,1,0],[0,1,1],[1,1,0]];
const eyeS=(lx,py)=>sp('me'+lx+py,5,4,G=>{for(const[i,j,c]of IRIS)px(G,2+i,1+j,EYC[c]);px(G,2+lx,py,'#050603');px(G,2+lx,py+1,'#050603');if(py===0)px(G,2+(lx>0?-1:lx<0?1:-1),0,'#ffffff');});
/* two irises in the dark, 3 by 2 each, 6 apart (the jar's eyes2) */
const eye2=lid=>sp('m2'+lid,9,2,G=>{for(const d of[1,7]){px(G,d-1,1,EYC[1]);px(G,d,1,EYC[1]);px(G,d+1,1,EYC[1]);if(!lid){px(G,d-1,0,EYC[2]);px(G,d,0,EYC[3]);px(G,d+1,0,EYC[2]);px(G,d,1,'#050603');}}});
/* the dark he comes out of: a churning patch of black silt, dithered at the edge, 3 sizes x 3 churn frames */
const MKC=['#050403','#0a0805','#0e0c07'];
const murk=(R,fr)=>sp('mk'+R+':'+fr,2*R+9,R+9,G=>{const o=R+4,oy=(R+9)>>1;for(let j=0;j<R+9;j++)for(let i=0;i<2*R+9;i++){let d=9;for(const[bx,byy,br]of[[0,0,1],[-.55,.15,.62],[.5,.1,.66],[.15,-.2,.5]]){const dx=(i-o)/R-bx,dy=((j-oy)/R-byy*.5)*2.1;d=Math.min(d,Math.hypot(dx,dy)/br);}
 const an=Math.atan2(j-oy,i-o);d+=.1*Math.sin(an*3+fr*2.1)+.07*Math.sin(an*5-fr*1.3);const b=by(i+fr,j);
 const col=d<.5?MKC[0]:d<.72?(b<.75?MKC[0]:MKC[1]):d<.9?(b<.5?MKC[1]:null):d<1.06?(b<.22?MKC[2]:null):null;if(col&&river(MX-o+i,MY-oy+j))px(G,i,j,col);}});
/* ---- where he is ---- */
const MX=77,MY=138,WL=144,EY=129;
/* the shape's 36 s round under the river: in from the right, a turn under the drowned gum, out again lower down; unseen the rest */
function silAt(t){const u=((t%36)+36)%36,F=Math.floor(t*6)%12;
 if(u<7){const v=u/7;return{x:Math.round(104-v*36),y:126,dir:-1,fr:F,a:Math.min(1,u*2)};}
 if(u<8)return{x:68,y:126,dir:-1,fr:F,a:Math.max(0,8-u)*.999};
 if(u<9)return{x:70,y:143,dir:1,fr:F,a:Math.min(1,u-8)};
 if(u<16){const v=(u-9)/7;return{x:Math.round(70+v*40),y:143,dir:1,fr:F,a:1};}return null;}
/* the waterline across his head: a ragged line, never straight, that moves with the ripples */
const wl=(x,k)=>WL+Math.round(Math.sin(x*.9+k*1.6)*.8+Math.sin(x*.37-k)*.6);
function headF(fr,mo,ey,k){const S=headS(fr,mo),x0=MX-S.ax,y0=ey-S.ay,key='H'+fr+':'+mo+':'+ey+':'+k;
 const R=clipR(S,key,x0,y0,1,(X,Y)=>Y>=wl(X,k),1);return{k:'mH'+key,x:x0,y:y0,w:S.w,h:S.h,cv:R.cv,z:145,S};}
/* the ring of ripples where he breaks the water, 4 frames */
const ringF=(k,w)=>sp('mr'+k+':'+w,w+6,3,G=>{for(let x=0;x<w+6;x++){const e=Math.abs(x-(w+6)/2)/((w+6)/2),Y=1+Math.round(Math.sin(x*.9+k*1.6)*.6);if(e>.95)continue;if((x+k)%3!==0||e<.7)px(G,x,Y,C.foam[e>.75?1:0]);if(e<.8&&(x*2+k)%5===0)px(G,x,Y+1,C.foam[1]);if(e>.6&&e<.9&&(x+k)%4===0)px(G,x,Y-1,C.foam[1]);}});
/* ---- the lock that takes you: a strand of his hair from the water to you, wound round you, dragging you in ---- */
const LR=[70,146],LX0=36,LY0=118,LW=58,LHH=40;
function lockF(g){const st=Math.min(16,Math.floor(g*12)),key='L'+st;if(SC[key])return SC[key];const v=g,pl=plMoo0(v),cx=48+pl.dx-LX0,cy=141+pl.dy-LY0;
 return mw(key,LW,LHH,G=>{const r0=[LR[0]-LX0,LR[1]-LY0];if(pl.hide&&v>1)return{};
  const lash=Math.min(1,v/.14),P=[];for(let u=0;u<=6;u++){const f=u/6;P.push([r0[0]+(cx+4-r0[0])*f,r0[1]+(cy-r0[1])*f-Math.sin(f*Math.PI)*(7-4*Math.min(1,v/.4))+Math.sin(f*7+v*20)*(1-f)*.8]);}
  MWK.strand(G,P,{len:lash,w0:1.6,w1:.9,p:200,tone:0});
  if(v>.14&&!pl.hide)MWK.coil(G,cx,cy,4.5,{turns:Math.min(1.6,(v-.14)/.2*1.6),p:230,tone:0,front:1});
  return{};},{shade:1});}
/* the player: wound, tugged, then dragged down into the river and gone */
const ez=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
function plMoo0(g){if(g<.34)return{dx:0,dy:0};if(g<.42)return{dx:Math.round((g-.34)/.08*2),dy:0};if(g<.9){const v=Math.pow((g-.42)/.48,1.6);return{dx:Math.round(2+v*20),dy:Math.round(v*6)};}return{hide:1,dx:22,dy:6};}
function plMoo(){const g=MK.ST.go;if(g==null||g<0)return null;return plMoo0(g);}
const BAT=[['f...f','ff.ff','.fff.'],['.....','fffff','f.f.f'],['.....','.fff.','ff.ff']];
const MS=[];
MAPS.moo={world,fore,sign,pl:plMoo,go:{dur:1.35},
 fx(b,t,P,st){const ea=MK.ST.ea,go=MK.ST.go,q6=Math.floor(t*6)/6,k4=Math.floor(t*3)%4;
  clouds(b,t,[[0,6,.7,0],[2,16,.5,45],[1,22,.9,20]],C.cloud,sp,'moc');
  /* flying foxes cross the dusk sky and wrap */
  [[3,18,0],[2.6,26,40],[3.4,12,70]].forEach(([v,y,ph],i)=>{const x=drift(t,v,5,ph),fr=Math.floor(t*5+i)%3,Y=Math.round(y+Math.sin(t*.7+i*2)*2);b.push({k:'mf'+fr,x,y:Y,w:5,h:3,cv:sp('mf'+fr,5,3,G=>grid(BAT[fr],{f:C.fox},G,0,0))});});
  /* the river's skin: ripple dashes drifting downstream, 12 frames on a whole 4 s cycle */
  {const k=Math.floor(t*3)%12;b.push({k:'mrv'+k,x:0,y:110,w:W,h:H-110,bk:1,cv:sp('mrv'+k,W,H-110,G=>{for(let y=110;y<H;y++)for(let x=0;x<W;x++){if(!river(x,y)||!river(x-1,y)||!river(x+1,y))continue;const row=Math.floor(hs(y,3)*12),u=(x+k*(y%2?1:-1)+row+120)%12;if(u<2&&hs(y,7)>.45&&by(x,y)<.6)px(G,x,y-110,C.river[u<1?3:0]);}})});}
  /* mist lying on the water, drifting and wrapping */
  [[40,120,7,.35,0],[52,140,8,.25,40]].forEach(([w,y,h,v,ph],i)=>{const d=drift(t,v,w,ph);b.push({k:'mm'+i,x:d,y,w,h,bk:1,cv:MS[i]||(MS[i]=mist(w,h,['#4a4c34','#3e4030','#34362a'],i+5))});});
  /* a bream jumps: a ring of ripples on a whole 9 s cycle */
  {const u=(t%9)/9;if(u<.3){const r=Math.round(1+u/.3*5),kk='mj'+r;b.push({k:kk,x:88-r,y:150,w:2*r+1,h:1,bk:1,cv:sp(kk,2*r+1,1,G=>{for(let a=0;a<=2*r;a+=2)px(G,a,0,C.foam[0]);})});}}
  /* two eyes in the mangrove shade now and then, on a whole 14 s cycle */
  {const u=t%14;if(u>9&&u<11.2&&!(ea>=0)){const lid=u<9.2||u>11||(u>10.1&&u<10.25)?1:0;b.push({k:'mg'+lid,x:72,y:94,w:9,h:2,cv:eye2(lid)});}}
  if(!HAS())return;
  /* the shape under the river; at the stop it dissolves first */
  {const s=silAt(t);if(s){let a=s.a;if(ea>=0)a*=Math.max(0,1-ea/.8);a=Math.floor(a*6)/6;if(a>0){const S=silS(s.fr,s.dir),x0=s.x-S.ax,y0=s.y-S.ay,R=clipR(S,'s'+s.fr+':'+s.dir,x0,y0,a);b.push({k:'ms'+s.fr+s.dir+x0+','+y0+a,x:x0,y:y0,w:S.w,h:S.h,cv:R.cv,bk:1});}}}
  if(!(ea>=0))return;
  /* the stop: the water goes dark, two eyes open in it, then his head rises out of the river in shadow */
  const R=ea<.3?0:ea<1?Math.min(11,Math.round((ea-.3)/.7*11)):ea<2.3?11:9,mf=Math.floor(t*6)%3;
  if(R>=3){const M=murk(R,mf);b.push({k:'mk'+R+':'+mf,x:MX-R-4,y:MY-((R+9)>>1),w:2*R+9,h:R+9,cv:M,bk:1});}
  if(ea>=1&&ea<1.5){const lid=ea<1.1?1:0;b.push({k:'m2'+lid,x:MX-4,y:EY+9,w:9,h:2,cv:eye2(lid),z:145});}
  if(ea>=1.3){const rv=Math.min(1,(ea-1.3)/1),ey=Math.round(EY+31-ez(rv)*31),fr=Math.floor(t*6)%12,gq=go>=0?go:-1,mo=gq>=0?(gq<.14?2:gq<.9?3:1):ea<2.6?1:0,H2=headF(fr,mo,ey,k4);b.push(H2);
   /* his eyes, live: turned to the player, a blink on a whole 4 s cycle */
   const pp=st&&typeof MPP!=='undefined'&&MPP[st.idx]?MPP[st.idx]:[48,147],lx=pp[0]<MX-6?-1:pp[0]>MX+6?1:0,shut=(t%4)<1/6&&gq<0;
   if(!shut)for(const[ex,ey2]of H2.S.eyes){const X=H2.x+ex,Y=H2.y+ey2;if(Y+2<wl(X,k4))b.push({k:'me'+lx+1,x:X-2,y:Y-1,w:5,h:4,cv:eyeS(lx,1),z:145.1});}
   b.push({k:'mr'+k4+':30',x:MX-18,y:WL-1,w:36,h:3,cv:ringF(k4,30),z:145.2});}
  /* Start jar: the lock */
  if(go>=0&&go<1.35){const L=lockF(go);if(L&&L.cv)b.push({k:'ml'+Math.min(16,Math.floor(go*12)),x:LX0,y:LY0,w:LW,h:LHH,cv:L.cv,z:148});
   if(go>.85){const u=(go-.85)/.5,r=Math.round(1+u*6),kk='mp'+r;b.push({k:kk,x:70-r,y:152,w:2*r+1,h:1,z:146,cv:sp(kk,2*r+1,1,G=>{for(let a=0;a<=2*r;a+=2)px(G,a,0,C.foam[0]);})});if(go>1.05)b.push({k:'mbb',x:70,y:Math.round(150-(go-1.05)*20),w:2,h:2,z:146,cv:sp('mbb',2,2,G=>{px(G,0,0,C.foam[0]);px(G,1,1,C.foam[1]);})});}}}};
};
