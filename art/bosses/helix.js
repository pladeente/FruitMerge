/* Overripe boss art: Helix (sprite core, 21 Dec 2026). From Dee's notebook sketch (art/bosses/helix-sketch.pdf). NOT wired into the game yet: see helix-notes.md.
   Helix is a willow, after Helice, the willow nymph who nursed Zeus (willow bark gave the world its first painkiller). A twisted trunk (no face: Dee),
   tall crown limbs on top and two great DNA double helices for branches, looping out over the side strips and down to the jar; surface roots run
   everywhere, along the rim and down the outside of the jar.
   It starts the jar dead and grey, and comes alive (buds, leaves, weeping fronds, catkins) as it drains the fruit its roots hold, until moss and mushrooms sprout on it. Beaten, it turns into a small shrivelled dead tree (dead()).
   It is bigger than the Kraken (BSKYB.helix 1.5), so it is stamped into a cell grid each time it changes (life, twist, sway) and blitted at one
   pixel a cell, scaled up with smoothing off: it stays true pixel art on the boss grid. The scene only re-stamps it on a 12 fps clock.
   Exposes HLX: grid(w,h,ox,oy), clear(G), box(G), samples(pts), tree(G,o), dead(G,o), root(G,S,o), coil(G,x,y,r,o), outline(G), paint(G,img,keep), DNA, ramp, by, hs. */
(function(GL){
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],by=(i,j)=>(BY[((j&3)<<2)+(i&3)]+.5)/16;
const hs=(a,b=0)=>{const h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h);};
const cl=(v,a,b)=>v<a?a:v>b?b:v;
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const pk=a=>((255<<24)|(Math.round(a[2])<<16)|(Math.round(a[1])<<8)|Math.round(a[0]))>>>0;
const mixA=(a,b,u)=>a.map((v,k)=>v+(b[k]-v)*u);
/* ramps, dark to light. Dead (D) and living (A) pairs are mixed by how alive the tree is. */
const RAMPS={
 barkD:['#171312','#2e2826','#4c4440','#6e665e','#958c82'],barkA:['#1e0e08','#41210f','#693a1a','#95602c','#c28a4c'],
 wandD:['#202026','#3c3c46','#62626e','#9494a0'],wandA:['#163210','#2f5e16','#5e9424','#acd646'],
 sapD:['#272320','#47413c','#6f6862','#a29b94'],sapA:['#401c06','#80420e','#c8841e','#f6c856'],
 leaf:['#0b2612','#1a4e22','#357e32','#6cb446','#bce078'],aut:['#331404','#74300c','#bc6018','#ea9c2c','#fad66c'],
 cat:['#6e5a0e','#c4a42c','#f0dc66','#fff8c2'],eye:['#183208','#4e9020','#a6e454','#f0ffc2'],eyeD:['#1a1a18','#3c3c34','#6a6a5e','#9a9a8c'],
 stone:['#2a282e','#4a4850','#74727a','#a2a0a8','#cac9ce'],wilt:['#2a2414','#4e4426','#7a6a3c','#a4925a','#c8b882'],
 baseD:['#5a5a62','#7a7a84'],moss:['#1c3a12','#3a6a20','#6a9a34'],
 brack:['#4a2c12','#8a5a24','#d0a050','#f4dca0'],dry:['#1c1816','#3c3430','#62574f','#8c8176','#b8ad9e'],toad:['#ffffff','#e8e0d0','#c02a2a','#f0e8dc','#e84a3a'],pale:['#e8f8e8','#b8d8c0','#f0fff0','#d0e8d0']};
const BASE={A:['#9a2a22','#e8483c'],T:['#1e5aa8','#3c8ae8'],G:['#a87a10','#f0c030'],C:['#6a2a9a','#b45ae0']},PAIR={A:'T',T:'A',G:'C',C:'G'},BK='ATGC';
const RH={};for(const k in RAMPS)RH[k]=RAMPS[k].map(hx);
/* a ramp mixed between two, cached in 16 steps, as packed colours */
const RC={};function ramp(a,b,u){const st=Math.round(cl(u,0,1)*16),k=a+'|'+(b||'')+'|'+st;let v=RC[k];if(v)return v;const A=RH[a],B=b?RH[b]:null;
 v=RC[k]=A.map((c,i)=>pk(B?mixA(c,B[Math.min(i,B.length-1)],st/16):c));return v;}
const C1={};const col=h=>typeof h==="number"?h:C1[h]||(C1[h]=pk(hx(h)));
const PUP=col('#0c1a06'),OUT=col('#140b0e'),OUTG=col('#0b2010');
/* ---- the grid: packed colours and the part that wrote each cell. Parts 200+ are soft (leaves, fronds): no dark line round them ---- */
function grid(w,h,ox,oy){return{w,h,ox,oy,c:new Uint32Array(w*h),id:new Uint16Array(w*h),bb:[w,h,-1,-1],pb:null,cur:1};}
function box(G){const[x0,y0,x1,y1]=G.bb;return x1<0?null:[Math.max(0,x0-1),Math.max(0,y0-1),Math.min(G.w-1,x1+1),Math.min(G.h-1,y1+1)];}
function clear(G){const b=box(G);G.pb=b;if(b)for(let j=b[1];j<=b[3];j++){const a=j*G.w+b[0],e=j*G.w+b[2]+1;G.c.fill(0,a,e);G.id.fill(0,a,e);}G.bb=[G.w,G.h,-1,-1];}
function put(G,i,j,c,id){i=Math.floor(i)+G.ox;j=Math.floor(j)+G.oy;if(i<0||j<0||i>=G.w||j>=G.h||!c)return;const k=j*G.w+i;G.c[k]=c;G.id[k]=id==null?G.cur:id;
 const b=G.bb;if(i<b[0])b[0]=i;if(j<b[1])b[1]=j;if(i>b[2])b[2]=i;if(j>b[3])b[3]=j;}
const HLXid=(G,i,j)=>idAt(G,i,j);
function idAt(G,i,j){i=Math.floor(i)+G.ox;j=Math.floor(j)+G.oy;if(i<0||j<0||i>=G.w||j>=G.h)return 0;return G.id[j*G.w+i];}
/* outline: a dark cell round every hard part, and on a part's edge where a later hard part lies over it */
function outline(G){const{w,h,c,id}=G,b=box(G);if(!b)return;const add=[];
 for(let j=b[1];j<=b[3];j++)for(let i=b[0];i<=b[2];i++){const k=j*w+i;if(id[k])continue;
  for(const n of[k-1,k+1,k-w,k+w]){if(n<0||n>=w*h)continue;const q=id[n];if(q&&q<200){add.push(k);break;}}}
 for(const k of add){c[k]=OUT;id[k]=65535;}
 for(let j=Math.max(1,b[1]);j<=Math.min(h-2,b[3]);j++)for(let i=Math.max(1,b[0]);i<=Math.min(w-2,b[2]);i++){const k=j*w+i,p=id[k];if(!p||p>=200||p===65535)continue;
  for(const n of[k-1,k+1,k-w,k+w]){const q=id[n];if(q>p&&q<200&&q!==65535){c[k]=OUT;break;}}}
 const bb=G.bb;bb[0]=Math.max(0,bb[0]-1);bb[1]=Math.max(0,bb[1]-1);bb[2]=Math.min(w-1,bb[2]+1);bb[3]=Math.min(h-1,bb[3]+1);}
function paint(G,img,keep){const b=box(G);if(!b)return null;const D=new Uint32Array(img.data.buffer),{w,c}=G;
 for(let j=b[1];j<=b[3];j++){const a=j*w;for(let i=b[0];i<=b[2];i++)D[a+i]=keep&&!keep(i,j)?0:c[a+i];}return b;}
/* ---- Catmull-Rom samples through pts [x,y] (cells): x,y, length so far L, s 0..1, unit tangent tx,ty ---- */
function samples(pts,step=.5){const out=[];let len=0;const n=pts.length,P=k=>pts[Math.max(0,Math.min(n-1,k))];
 for(let k=0;k<n-1;k++){const p0=P(k-1),p1=P(k),p2=P(k+1),p3=P(k+2),sl=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),N=Math.max(2,Math.ceil(sl/step));
  for(let q=0;q<N;q++){const t=q/N,t2=t*t,t3=t2*t,f=(a,b,c,d)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);
   const x=f(p0[0],p1[0],p2[0],p3[0]),y=f(p0[1],p1[1],p2[1],p3[1]);if(out.length){const a=out[out.length-1];len+=Math.hypot(x-a.x,y-a.y);}out.push({x,y,L:len,u:k+t});}}
 const e=pts[n-1],a=out[out.length-1];len+=Math.hypot(e[0]-a.x,e[1]-a.y);out.push({x:e[0],y:e[1],L:len,u:n-1});
 for(let k=0;k<out.length;k++){const a=out[Math.max(0,k-1)],b=out[Math.min(out.length-1,k+1)],tx=b.x-a.x,ty=b.y-a.y,tl=Math.hypot(tx,ty)||1;out[k].tx=tx/tl;out[k].ty=ty/tl;out[k].s=out[k].L/(len||1);}
 out.len=len;return out;}
/* a disc of cells, coloured by f(i,j,dx,dy,r) */
function disc(G,x,y,r,f,id){for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++){const dx=i+.5-x,dy=j+.5-y;if(dx*dx+dy*dy>r*r)continue;put(G,i,j,f(i,j,dx,dy,r),id);}}
/* a shade 0..n-1 from a lit value, with a dithered band edge so the bands read as pixel art */
const band=(v,i,j,n,dz=.1)=>{v=cl(v+(by(i,j)-.5)*dz,0,.999);return Math.floor(v*n);};

/* ======== the tree ======== */
/* the two DNA branches: control points for the left one in cells from the trunk's foot (the right one is its mirror).
   They leave the crown, arch up and out over the side strip, come down outside the jar's wall and curl their tips onto the glass. */
const DNA=[[-12,-56],[-20,-65],[-32,-73],[-46,-73.5],[-56.5,-64],[-61.5,-46],[-62,-27],[-59.5,-10],[-55.5,4],[-52.5,12.5],[-50.6,10.5]];
const DNAS={};function dnaS(sx){return DNAS[sx]||(DNAS[sx]=samples(DNA.map(p=>[p[0]*sx,p[1]]),.45));}
/* the twigs on the crown: bare and broken while it is dead; they leaf and bear catkins as it lives */
const TWIG=[[[.2,-42,7],[.8,-57,5.4],[-.8,-71,4.2],[.6,-84,3.1],[-.6,-95,2.1],[.4,-103,1.3],[1.4,-108,.8]],
 [[-.4,-64,3],[-6,-72,2.4],[-12,-80,1.9],[-15,-89,1.4],[-14,-96,.9]],[[-12,-80,1.4],[-19,-85,1.1],[-23.5,-83,.8]],
 [[.4,-76,2.7],[6,-84,2.1],[10,-93,1.5],[9,-100,.9]],[[.8,-58,2.7],[8,-63,2.1],[13,-63,1.5],[17.5,-66,1]],[[-.6,-88,2],[-5,-96,1.4],[-6.5,-102,.8]],
 [[-2,-42,6.2],[-7,-50,5.2],[-12,-56,4.7]],[[2,-42,6.2],[7,-50,5.2],[12,-56,4.7]]];
/* her surface roots (the left ones; the right mirror them): m the root as [x,y,girth] from her foot, over the rim and down the outside of the jar into the ground; f its forks */
const SROOT=[
 {m:[[-8,.4,3.4],[-15,-1.4,2.9],[-22,-2.2,2.6],[-30,-1.2,2.3],[-37,-2.4,2.1],[-44,-1.8,1.9],[-49.5,1,1.7],[-52,6,1.6],[-51,12,1.5],[-53.5,18,1.4],[-55,25,1.2],[-53.5,31,1.1],[-56,37,.9],[-58,43,.7],[-57,48,.5]],
  f:[[[-52,6,1.2],[-58,9,1],[-63,8,.8],[-67,12,.6],[-69,17,.4]],[[-55,25,1],[-61,28,.8],[-64,33,.6],[-63,38,.4]],[[-37,-2.4,1.2],[-39,-5.5,.9],[-42,-6.5,.6],[-45,-6,.4]]]},
 {m:[[-10,-.3,2.8],[-18,-3.2,2.3],[-27,-4.6,2],[-36,-4,1.8],[-44,-5,1.6],[-51,-3.4,1.4],[-57,-.6,1.3],[-62,3.5,1.1],[-66,2.6,.9],[-71,6,.8],[-74,11,.6],[-77,13,.4]],
  f:[[[-62,3.5,.9],[-63,10,.7],[-61,15,.5],[-62,20,.4]],[[-27,-4.6,1.1],[-29,-8,.8],[-27,-10.5,.5]]]},
 {m:[[-6,.6,2.4],[-12,-1.6,2],[-18,-1,1.7],[-24,-2.6,1.4],[-29,-1.4,1.1],[-33,-2.6,.8],[-36,-1.8,.5]],f:[[[-18,-1,1],[-20,-4,.7],[-23,-5,.4]]]}];
/* bracket fungi up her trunk [row, side] and toadstools among her roots [x,y,red] */
const FUNGI=[[-13,-1,2],[-25,1,2],[-35,-1,1],[-7,1,1]],
 /* toadstools [x,y (the cell under the stem),size 1..3, red], in clusters on her root flare and roots, outside the jar's walls lower down */
 TOAD=[[-17,-2,3,1],[-14,-2,1,1],[-20,-3,2,1],[15,-2,2,0],[18,-3,1,0],[-29,-2,2,0],[30,-4,3,1],[33,-4,1,1],[-44,-2,3,1],[-41,-3,1,0],[42,-4,2,0],[22,-2,2,1],
  [-38,-3,1,0],[-56,24,2,1],[57,24,2,0],[-61,6,1,1],[63,9,2,1],[-53,16,1,0]];
/* beard moss hanging from her DNA arches and limbs once she is lush [x,y,length] (left side; mirrored) */
const BEARD=[[-14,-57,6],[-21,-66,5],[-31,-69,7],[-42,-63,6],[-49,-50,5],[-51,-36,6],[-8,-50,4]];
/* a branch or root as a tapered chain through [x,y,girth], lit from the upper left */
function stick(G,P,bark,ok,id,mo,ms){for(let k=0;k+1<P.length;k++){const a=P[k],b=P[k+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),N=Math.ceil(L/Math.max(.4,Math.min(a[2],b[2])*.55)),tx=(b[0]-a[0])/L,ty=(b[1]-a[1])/L;
 for(let q=0;q<=N;q++){const u=q/N,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,r=a[2]+(b[2]-a[2])*u;
  disc(G,x,y,r,(i,j,dx,dy)=>{if(ok&&!ok(j))return 0;const v=.5+.4*(-.55*dx-.8*dy)/r;let s=band(v,i,j,5);if(hs(i>>1,j)>.9)s=Math.max(0,s-1);if(mo>0&&dy<-r*.15&&hs(i*5+1,j*3)>1-mo)return ms[s>3?2:s>1?1:0];return bark[s];},id);}}}
/* a toadstool, its stem foot at (x,y): size 1 a pin, 2 a small cap, 3 a big one; red caps have white spots, pale ones a soft sheen */
function toad(G,x,y,sz,red,C){const cap=red?[pk(hx('#7a1414')),C[2],C[4],C[0]]:[pk(hx('#8aa890')),C[1],C[3],C[2]],st=pk(hx('#e8e0d0')),sd=pk(hx('#b4a890'));
 if(sz===1){put(G,x,y,st,55);put(G,x,y-1,cap[1],55);put(G,x-1,y-1,cap[0],55);put(G,x+1,y-1,cap[2],55);return;}
 const hw=sz===2?2:3,sh=sz===2?2:3;for(let j=0;j<sh;j++){put(G,x,y-j,j?st:sd,55);if(sz===3)put(G,x+1,y-j,sd,55);}
 const top=y-sh;for(let i=-hw;i<=hw;i++){put(G,x+i,top,i<0?pk(hx('#c8bca4')):pk(hx('#a89c84')),55);put(G,x+i,top-1,i<-hw+2?cap[2]:i>hw-2?cap[0]:cap[1],55);}
 for(let i=-hw+1;i<=hw-1;i++)put(G,x+i,top-2,i<0?cap[2]:cap[1],55);if(sz===3)for(let i=-1;i<=1;i++)put(G,x+i,top-3,cap[i<0?2:1],55);
 if(red){put(G,x-hw+1,top-1,cap[3],55);put(G,x+1,top-2,cap[3],55);if(sz===3){put(G,x-1,top-3,cap[3],55);put(G,x+hw-1,top-1,cap[3],55);}}else put(G,x-1,top-2,cap[3],55);}
/* ---- beaten: a small, shrivelled dead willow (about 42 cells tall), its foot at (0,0): a thin hunched trunk, bare crooked twigs, dry dead strands
   hanging, and her two DNA branches shrunk to limp frayed coils with their rungs broken ---- */
function dead(G,o){o=Object.assign({},o);const B=ramp('dry'),W=ramp('wilt'),S=ramp('wandD');
 /* the hunched trunk, a lean and a twist, and a split near the top */
 stick(G,[[-1,0,4.4],[-2.8,-8,3.5],[-1.5,-16,3],[1.5,-23,2.6],[2.5,-29,2.1],[.5,-35,1.6],[-1.5,-39,1.1],[-1,-42,.6]],B,null,50);
 /* small gnarled roots gripping the rim */
 for(const sx of[-1,1])stick(G,[[sx*2,-.2,2.4],[sx*6,-.8,1.7],[sx*10,.2,1.2],[sx*13,-.4,.8],[sx*15.5,.8,.5]],B,null,50);
 stick(G,[[-4,-.6,1.2],[-7,-2.5,.8],[-9,-2,.5]],B,null,50);
 /* crooked branches, drooping, one snapped off short */
 for(const P of[[[2,-25,1.8],[8,-29,1.3],[12,-27,.9],[14.5,-22,.6],[15,-19,.4]],[[1,-31,1.5],[-5,-35,1.1],[-10,-33,.8],[-12.5,-28,.5]],[[-1.5,-17,1.8],[-7,-20,1.2],[-10.5,-17,.8],[-11.5,-14,.5]],
  [[0,-36,1.1],[4,-40,.8],[6.5,-38.5,.5]],[[2.5,-13,1.4],[5.5,-14.5,1]]])stick(G,P,B,null,50);
 /* her DNA, shrunk to two limp frayed threads hanging off her shoulders, a broken rung here and there */
 for(const sx of[-1,1]){const Sm=samples([[sx*2,-28],[sx*8,-31.5],[sx*13,-28.5],[sx*15,-21],[sx*14.5,-13],[sx*15.5,-8]],.4);
  for(const q of Sm){const r=1.3-.5*q.s,ph=q.L/8*Math.PI*2,sn=Math.sin(ph),nx=-q.ty,ny=q.tx;
   for(const a of[0,1]){const sg=a?-1:1;put(G,q.x+nx*r*sn*sg,q.y+ny*r*sn*sg,S[cl(Math.round(1.6+Math.cos(ph)*sg*1.4),0,3)],a?12:10);}
   if(hs(Math.round(q.L),sx)>.8&&Math.abs(sn)>.5)put(G,q.x,q.y,W[3],230);}}
 /* dry dead strands hanging, frayed */
 for(const[x,y,n]of[[-12.5,-28,7],[-11.5,-14,5],[15,-19,6],[12,-27,5],[-10,-33,4],[6.5,-38.5,4],[8,-29,3]])for(let j=0;j<n;j++){if(hs(x*3+j,y)>.84)continue;put(G,x+(j>n*.6?(x>0?1:-1):0),y+1+j,W[j===n-1?2:j%3?3:4],220);}}

/* the trunk's middle and half width at row y (cells above the foot are negative) */
const tcx=y=>1.3*Math.sin(y*.075),thw=y=>y>-9?11+8.5*Math.exp(y/2.6):11-(-y-9)*.045;
/* ids: 10 and 12 the left DNA's back and front strands, 20 and 22 the right's, 50 all the wood, 210 leaves, 220 fronds, 230 rungs (200+ are soft: no dark line) */
function tree(G,o){o=Object.assign({life:0,tw:0,t:0,aut:0,fall:0,unzip:0,sway:1,bloom:0,stone:0,clip:null,dna:1,wilt:0},o);
 const life=o.life,lv=life*(1-o.wilt*.6),bark=ramp('barkD','barkA',lv),moss=ramp('moss');
 const clipOK=j=>o.clip==null||j<=o.clip;
 /* ---- the DNA branches ---- */
 for(const sx of[-1,1]){const S=dnaS(sx),base=sx<0?10:20,wa=ramp('wandD','wandA',lv),sp=ramp('sapD','sapA',lv),per=21,gy=ramp('baseD');
  const st=[],rungs=[];let lastR=-9,m=0;const sh=o.dna;
  for(const q of S){if(q.s>sh)break;const r=(5.8-2.6*q.s)*(q.s>.93?cl((1-q.s)/.07,0,1)*.7+.3:1),ph=q.L/per*Math.PI*2+o.tw*sx,sn=Math.sin(ph),cs=Math.cos(ph),nx=-q.ty,ny=q.tx;
   for(const a of[0,1]){const sg=a?-1:1;st.push({x:q.x+nx*r*sn*sg,y:q.y+ny*r*sn*sg,z:cs*sg,a,s:q.s});}
   if(q.L-lastR>=2.1){lastR=q.L;m++;rungs.push({q,r,sn,cs,m,nx,ny});}}
  const sR=q=>1.2-.3*q.s;
  const MS=ramp('moss'),stamp=(p,id)=>{const R=p.a?sp:wa,rr=sR(p);disc(G,p.x,p.y,rr,(i,j,dx,dy)=>{if(!clipOK(j))return 0;const d=(-.6*dx-.8*dy)/rr,sh=cl(Math.round(1.2+1.1*d+p.z*.9),0,3);
   /* moss creeps along her DNA as she flowers */if(lv>.55&&hs(i>>1,j*7+sx)>1-(lv-.55)*.9)return MS[Math.min(2,sh)];return R[sh];},id);};
  for(const p of st)if(p.z<0)stamp(p,base);
  /* the rungs: base pairs, each half its own colour. Dead: grey, some missing. They fill with colour from the crown out as it lives; beaten, they break from the tip in */
  for(const R of rungs){const{q,r,sn,m}=R;if(Math.abs(sn)<.22)continue;const h0=hs(m,sx*7),lost=h0<.3*(1-life)||q.s>1-o.unzip;if(lost)continue;
   const lit=q.s<life*1.3-.08+(hs(m,3)-.5)*.16,b=BK[Math.floor(hs(m,sx*3+1)*4)],b2=PAIR[b],n=Math.ceil(Math.abs(r*sn)*2);
   for(let k=0;k<=n*2;k++){const u=k/(n*2),x=q.x+R.nx*r*sn*(1-2*u),y=q.y+R.ny*r*sn*(1-2*u);if(!clipOK(y))continue;const cc=lit?BASE[u<.5?b:b2][R.cs*(u<.5?1:-1)>0?1:0]:gy[u<.5?1:0];if(HLXid(G,x,y)===base)continue;put(G,x,y,col(cc),230);}}
  for(const p of st)if(p.z>=0)stamp(p,base+2);
  /* buds and willow leaves on the outer side of every other rung, from the crown out as it lives */
  for(const R of rungs){if(R.m%2)continue;const{q}=R,g=cl((life-(.1+q.s*.45+hs(R.m,sx)*.12))/.22,0,1)*(1-(o.fall>hs(R.m,sx*5)?1:0));if(g<=0)continue;
   const ox=-R.nx*sx>0?R.nx:-R.nx,oy=-R.nx*sx>0?R.ny:-R.ny,x=q.x+ox*(R.r+1.6),y=q.y+oy*(R.r+1.6),au=o.aut>hs(R.m,sx*9)?1:0,L=au?ramp('aut'):ramp('leaf');
   if(g<.5){put(G,x,y,L[3],210);continue;}
   /* a narrow willow leaf, drooping: three cells out and down */
   const d=sx*(ox>0?1:-1);put(G,x,y,L[2],210);put(G,x+ox*1.1,y+oy*1.1+.6,L[3],210);put(G,x+ox*2,y+oy*2+1.4,L[1],210);if(hs(R.m,11)>.5)put(G,x+ox*1.6+d*.5,y+oy*1.6+2.2,L[2],210);}}
 /* ---- the twigs and the crown limbs ---- */
 for(let n=0;n<TWIG.length;n++){const P=TWIG[n],id=50;
  for(let k=0;k+1<P.length;k++){const a=P[k],b=P[k+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),N=Math.ceil(L/Math.max(.4,Math.min(a[2],b[2])*.3));
   for(let q=0;q<=N;q++){const u=q/N,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,r=a[2]+(b[2]-a[2])*u,tx=(b[0]-a[0])/L,ty=(b[1]-a[1])/L;
    disc(G,x,y,r,(i,j,dx,dy)=>{if(!clipOK(j))return 0;const nn=(dx*-ty+dy*tx)/r,v=.5-.42*nn*Math.sign(-ty||1)+(-.3*dx-.4*dy)/r*.3;let s=band(v,i,j,5);
     if(hs(i>>1,j)>.9)s=Math.max(0,s-1);if(life>.62&&dy<-r*.15&&hs(i*5,j*3)>1.2-(life-.62)*1.4)return moss[s>3?2:s>1?1:0];return bark[s];},id);}}}
 /* leaves and catkins on the twigs */
 for(let n=0;n<6;n++){const P=TWIG[n];for(let k=0;k+1<P.length;k++){const a=P[k],b=P[k+1];for(let q=1;q<=3;q++){const u=q/4,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,h=hs(n*9+k*3+q,2),g=cl((life-(.15+h*.3))/.2,0,1);if(g<=0||o.fall>h)continue;
   const au=o.aut>hs(n*9+k,q)?1:0,L=au?ramp('aut'):ramp('leaf'),sd=h>.5?1:-1,r=a[2]+(b[2]-a[2])*u+.6;
   if(g<.5){put(G,x+sd*r,y,L[3],210);continue;}put(G,x+sd*r,y,L[2],210);put(G,x+sd*(r+1),y+1,L[3],210);put(G,x+sd*(r+1.5),y+2,L[1],210);
   if(life>.72&&h>.55&&!au){const C=ramp('cat');put(G,x-sd*r,y+1,C[2],211);put(G,x-sd*r,y+2,C[1],211);}}}}
 /* ---- the trunk: twisted grain that spirals round it (a helix), cracks while it is dead, moss as it lives ---- */
 const top=-49;for(let j=Math.floor(top);j<=3;j++){if(!clipOK(j))continue;const cx=tcx(j),hw=thw(j)-(j<-42?(j+42)*-.9:0);if(hw<=0)continue;
  for(let i=Math.floor(cx-hw);i<=Math.ceil(cx+hw);i++){const n=(i+.5-cx)/hw;if(Math.abs(n)>1)continue;const w=Math.sqrt(1-n*n),v=.18+.6*w-.28*n;let s=band(v,i,j,5,.06);
   const gr=((j*.13+Math.asin(n)/Math.PI*1.6)%1+1)%1;if(gr<.09)s=Math.max(0,s-2);else if(gr<.17)s=Math.min(4,s+1);
   let c=bark[s];if(life<.4&&hs(i,j*3+1)>.975-(.4-life)*.03)c=bark[0];
   if(life>.45&&j>-12-(life-.45)*60&&hs(i*3,j)>.86-(life-.45)*.7&&gr<.4)c=moss[s>2?2:s>1?1:0];
   if(life>.6&&j>-7+hs(i,3)*3-(life-.6)*10&&hs(i*7,j*5)>1.35-life)c=moss[s>2?2:s>1?1:0];
   put(G,i,j,c,50);}}
 /* the root flare at its foot, each side */
 /* cracks: three splits down the dead bark, healed as it lives */
 if(life<.55){const CR=[[[-6,-13],[-5,-18],[-6.5,-23],[-5.5,-28]],[[6,-4],[5,-10],[6.5,-15]],[[1,-46],[2,-43],[1,-41]],[[-8,-30],[-7,-34]]];
  for(const P of CR)for(let k=0;k+1<P.length;k++){const a=P[k],b=P[k+1],N=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*1.6);for(let q=0;q<=N;q++){const u=q/N;if(hs(k,q)<life/.55)continue;put(G,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,bark[0],50);}}}
 /* ---- surface roots: a willow's roots run everywhere. They spread from her foot over the rim and down the outside of the jar into the ground,
   and more of them push out as she lives ---- */
 const nsr=1+Math.floor(cl(lv,0,.999)*3),mo=life>.6?(life-.6)*1.1:0;for(const sx of[-1,1])for(let k=0;k<nsr;k++){const R=SROOT[k],mx=P=>P.map(p=>[p[0]*sx,p[1],p[2]]);
  stick(G,mx(R.m),bark,clipOK,50,mo,moss);R.f.forEach((F,n)=>{if(lv>.15+k*.2+n*.12)stick(G,mx(F),bark,clipOK,50,mo,moss);});}
 /* ---- as she comes into full life: shelves of bracket fungi up her trunk, toadstools in clusters on her roots, beard moss hanging ---- */
 const BR=RH.brack.map(pk),TS=RH.toad.map(pk),PL=RH.pale.map(pk);
 FUNGI.forEach(([y,sd,n],k)=>{const g=cl((lv-.58-k*.045)/.18,0,1);if(g<=0||o.fall>.5)return;const x0=Math.round(tcx(y)+sd*(thw(y)-.5));
  /* each shelf a half fan out from the bark: a pale rim, a warm cap, dark gills under it; the tiers step out of line like a real cluster */
  for(let t=0;t<n;t++){const w=Math.max(2,Math.round((7-t*2)*g)),yy=y-t*5,xo=t%2?-sd:0;
   for(let i=0;i<w;i++){const xx=x0+xo+sd*i,u=i/(w-.5),hh=u<.6?2:u<.9?1:0,edge=i===w-1;
    for(let q=0;q<=hh;q++)put(G,xx,yy-q,q===hh?(edge?BR[3]:BR[2]):(edge?BR[2]:BR[1]),55);put(G,xx,yy+1,edge?BR[1]:BR[0],55);}}});
 TOAD.forEach(([x,y,z,red],k)=>{const g=cl((lv-.64-k*.016)/.16,0,1);if(g<=0||o.fall>.4)return;const sz=Math.max(1,Math.round(z*g)),C=red?TS:PL;toad(G,x,y,sz,red,C);});
 if(lv>.74&&o.fall<.6)for(const sx of[-1,1])BEARD.forEach(([x,y,n],k)=>{const m=Math.round(n*cl((lv-.74-k*.02)/.2,0,1));for(let j=1;j<=m;j++){if(hs(k*9+j,sx)>.86)continue;
  put(G,sx*x+(j>m*.6&&hs(k,sx)>.5?sx:0),y+j,moss[j===m?2:j%2?1:2],223);if(j%3===1)put(G,sx*x+(hs(k,j)>.5?1:-1),y+j+1,moss[1],223);}});
/* ---- her crown's leaf: clumps of willow leaf round every limb joint, growing as she comes into full life ---- */
 for(let n=0;n<6;n++){const P=TWIG[n];for(let k=1;k<P.length;k++){if(n===0&&k<3)continue;const h=hs(n*11+k,6),g=cl((life-.48-h*.18)/.26,0,1);if(g<=0||o.fall>h*.8+.15)continue;
  const[x,y]=P[k],r=(2+2.6*h)*g+.6,cy=y-.8,au=o.aut>h*.85+.05,R=au?ramp('aut'):ramp('leaf');
  disc(G,x,cy,r,(i,j,dx,dy)=>{if(dx*dx+dy*dy>r*r*(.62+.38*hs(i*3,j*5)))return 0;let s=band(.55+.45*(-.5*dx-.85*dy)/r,i,j,5);if(hs(i*7,j*3)>.84)s=Math.max(0,s-2);return R[s];},40);}}
 /* ---- weeping fronds: long strands of leaves hanging from the DNA arches and the twigs, swaying; they grow as it lives ---- */
 const L=ramp('leaf'),AU=ramp('aut'),CT=ramp('cat'),WI=ramp('wilt');
 let fi=0;for(const sx of[-1,1]){const S=dnaS(sx);for(let k=0;k<10;k++){const s=.05+k*.042,q=S[Math.min(S.length-1,Math.round(s*(S.length-1)))];frond(G,q.x,q.y+3.2,sx,fi++,o,L,AU,CT,WI);}}
 /* her crown in full leaf: weeping fronds from every limb, so the whole top is a willow's cascade, not bare fingers */
 const oc=Object.assign({},o,{life:o.life-.12,mx:30});for(let n=0;n<6;n++){const P=TWIG[n];for(let k=1;k<P.length;k++){if(n===0&&k<P.length-2||n>0&&k<2)continue;const[x,y]=P[k];frond(G,x+(hs(n,k)>.5?1:-1),y+1,x<0?-1:x>0?1:(k%2?1:-1),fi++,oc,L,AU,CT,WI);}}
 for(const[x,y]of[[-23.5,-83],[17.5,-66],[-15,-89],[9,-100]])frond(G,x,y+1,x<0?-1:1,fi++,o,L,AU,CT,WI);}
function frond(G,ax,ay,sx,n,o,L,AU,CT,WI){const h=hs(n,4),maxL=Math.min(o.mx||58,(-16)-ay)*(.72+.28*h),g=cl((o.life-.2-h*.16)/.42,0,1),len=Math.floor(maxL*g*(1-o.fall*(.6+.4*hs(n,9))));if(len<2)return;
 const A=(1.8+1.2*h)*o.sway,ph=h*6.28;let px=null;
 for(let j=0;j<=len;j++){const u=j/len,x=ax+A*Math.pow(j/40,1.35)*Math.sin(o.t*1.25+ph+j*.07),y=ay+j;if(o.clip!=null&&y>o.clip)break;
  const au=o.aut>hs(n*31+j,1)*.9+.05,R=au?AU:o.wilt>.3?WI:L,xi=Math.round(x);
  /* the stem, with a one-cell step where the sway moves it so it never breaks */
  if(px!=null&&Math.abs(xi-px)>1)put(G,(xi+px)/2,y-.5,R[1],220);put(G,xi,y,R[u>.85?2:1],220);px=xi;
  /* narrow leaves either side, every row, lighter on the lit (left) side */
  const e=hs(n*13+j,5);if(e<.82)put(G,xi-1,y,R[e<.4?3:2],221);if(e>.18)put(G,xi+1,y,R[e>.6?2:1],221);if(j%5===2&&e>.5&&j<len-2)put(G,xi+(e>.75?2:-2),y+1,R[3],221);
  /* catkins: soft yellow tails, once it is in flower */
  if(o.life>.7&&!au&&j%7===4&&hs(n,j)>.35){put(G,xi+(e>.5?1:-1),y+1,CT[2],222);put(G,xi+(e>.5?1:-1),y+2,CT[1],222);put(G,xi+(e>.5?1:-1),y,CT[3],222);}}}
/* ======== a root ======== */
/* S: samples of its path (cells). o: r0, r1 its girth at the foot and the tip, id, life, stone 0..1 (how much of the tip has turned to stone),
   wither 0..1 (beaten), g 0..1 how far it has grown along S. Rings and rootlets so it reads as a root, not a tentacle. */
function root(G,S,o){o=Object.assign({r0:3.4,r1:1.1,id:60,life:0,stone:0,wither:0,g:1},o);const bk=ramp('barkD','barkA',o.life*(1-o.wither)),ST=ramp('stone'),Lm=S.len*o.g;
 let last=-9;for(const q of S){if(q.L>Lm)break;const r=o.r1+(o.r0-o.r1)*Math.pow(1-q.s,.7);if(q.L-last<Math.max(.4,r*.45)&&q.L<Lm-.4)continue;last=q.L;const nx=-q.ty,ny=q.tx,stn=q.s>1-o.stone;
  disc(G,q.x,q.y,Math.min(r,(Lm-q.L)*.8+.8),(i,j,dx,dy,rr)=>{const v=.5+.42*(-.55*dx-.8*dy)/rr+.12*Math.sqrt(Math.max(0,1-((dx*nx+dy*ny)/rr)**2));let s=band(v,i,j,5);
   if(((q.L*.36)%1)<.12&&rr>1.6)s=Math.max(0,s-1); /* growth rings */
   if(stn){if(hs(i,j)>.88)return ST[0];return ST[Math.min(4,s)];}return bk[s];},o.id);}
 /* rootlets: little hairs off the sides */
 for(const q of S){if(q.L>Lm-3||q.s<.25)continue;const h=hs(Math.round(q.L),o.id);if(h>.1)continue;const sd=h<.05?1:-1,r=o.r1+(o.r0-o.r1)*Math.pow(1-q.s,.7),x=q.x-q.ty*sd*(r+.6),y=q.y+q.tx*sd*(r+.6);
  put(G,x,y,bk[1],o.id);put(G,x-q.ty*sd+q.tx*.7,y+q.tx*sd+q.ty*.7+.6,bk[0],o.id);}}
/* the coil a root wraps round a fruit: tilted bands across its front, as a cord wound round a ball looks (cells; x,y the fruit's centre, r its radius).
   sx: the side the root comes from, so the bands lean away from it. Bands behind the fruit are hidden by it. */
function coil(G,x,y,r,o){o=Object.assign({id:61,life:0,stone:0,g:1,sx:1,wither:0},o);const bk=ramp('barkD','barkA',o.life*(1-o.wither)),ST=ramp('stone'),R=r+.45,turns=1.6*o.g,al=-o.sx*.62,ax=Math.cos(al),ay=Math.sin(al);
 for(let u=0;u<=turns;u+=.005){const th=u*Math.PI*2*o.sx+(o.sx>0?0:Math.PI),cs=Math.cos(th),sn=Math.sin(th),a=R*.42*sn+(u/1.6-.5)*r*1.2,v=R*cs;
  const cx=x+ax*a-ay*v,cy=y+ay*a+ax*v,front=sn>-.05,inside=(cx-x)**2+(cy-y)**2<(r-.3)**2;if(!front&&inside)continue;
  disc(G,cx,cy,1.05,(i,j,dx,dy)=>{const s=band(.58-.45*(dx*.6+dy*.8)-(front?0:.25),i,j,5);return o.stone>.01?ST[Math.min(4,s)]:bk[s];},o.id);}}

const HLX={grid,clear,box,put,idAt,samples,tree,root,coil,outline,paint,ramp,col,by,hs,DNA,dnaS,TWIG,tcx,thw,RAMPS,dead};
if(typeof module!=="undefined")module.exports=HLX;GL.HLX=HLX;
})(typeof window!=='undefined'?window:globalThis);
