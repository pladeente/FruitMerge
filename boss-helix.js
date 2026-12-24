/* Helix (the Duet boss, id helix): her drawing kit and sprites (HLX), her jar scene (FXS.B_helix), arena, sounds and map (MPF.helix), all inside one function so nothing here clashes with another boss's file. Her rule is in engine.js (search hzTick). Loads after mapset.js; fxlab.html loads it after fx.js. See BOSSES.md "Helix". */
(function(){
if(typeof FXS==='undefined')return;
const HLX=(()=>{ /* the sprite kit */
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

return{grid,clear,box,put,idAt,samples,tree,root,coil,outline,paint,ramp,col,by,hs,DNA,dnaS,TWIG,tcx,thw,RAMPS,dead};
})(),{hs,by}=HLX,cl=(v,a,b)=>v<a?a:v>b?b:v;
/* ---- the scene. Who she is: Helice, the willow nymph who nursed Zeus on Mount Ida, now a dead willow behind your jar, its two great branches twisted into DNA. No face, no words (Dee).
   Live state (engine fxLv): B_helix:{p,ph,done,on,lf,ro,sk,st,sv,nr,won}
     lf 0 to 1, her bar: dead to full flower (the scene eases to it). ro one entry a root, [x,y,r] of the fruit it holds or null. sk one a root, 1 while it is frozen (skips a drink).
     st 1 while stunned. sv 1 while she holds nothing. nr how many roots are out. won 1 once her bar is full.
   Events: hgrab {k} root k takes a fruit; hjab {k,x,y,r,w} it reaches for one and flinches back (w: thorn, zap, glass); hpulse {k} it drinks; htear {k,x,y,r,w} it lost its fruit
     (w: merge, rock, blast, magnet, lead, thorn, or stone, limp, gone for a quiet release); hstone {k} its fruit turned to stone; hfrost {k}; hhurt {v} her bar lost v%; hnew {f:[[x,y,r,k],...]} phase 2; hwin.
   The tree and the roots are stamped cell by cell on a 12 fps clock. The hillside is painted once dead and once living, and the living one spreads out from her foot as her bar fills. */
/* Mount Ida: a grey dead dusk to start (the bg0 hillside paints over this and greens with her) */
ARENA.B_helix={sky:['#3c3a46','#6a6470'],gr:'#2c2620',wx:'dust',wn:.25,wc:['#cfc6b4','#8a8274'],dk:.08,jar:['#3a3428',.06],vg:.5};
if(typeof FXBD!=='undefined')FXBD.helix=4.8;
const ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},
 lerp=(a,b,u)=>a+(b-a)*u,mixP=(A,B,u)=>A.map((p,k)=>[lerp(p[0],B[k][0],u),lerp(p[1],B[k][1],u)]);
const GW=150,GH=152,GOX=75,GOY=112,RW=126,RH=152,ROX=63,ROY=14;
FXS.B_helix={
 /* the frame, in world units for its settled zoom (like the Kraken's), so it never moves while the zoom eases in */
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.helix)||1.5,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q);
  return{Q,z,sl,sr,st,hb,x0,rim,k:W+'x'+H+':'+Q+':'+Math.round(sl)};},
 lay2(g){const F=FXS.B_helix,Y=F.lay(g);if(!F.L||F.L.k!==Y.k){const mk=(w,h,ox,oy)=>{const G=HLX.grid(w,h,ox,oy),cv=document.createElement('canvas');cv.width=w;cv.height=h;
    return{G,cv,x:cv.getContext('2d'),img:new ImageData(w,h)};};F.L={k:Y.k,t:mk(GW,GH,GOX,GOY),d:mk(GW,GH,GOX,GOY),r:mk(RW,RH,ROX,ROY),yard:null,bed:null};F.L.d.done=0;}return Y;},
 /* ---- her roots: eight slots, used in this order as your score climbs (the engine passes how many she has, nr). Top roots come out of her foot,
   arch over the rim and hang down into the jar (0 and 1 at the corners, down the walls; 4 and 5 nearer the middle). Bottom roots (Dee: so she can
   reach the bottom of the jar) push up through the jar's floor (2 and 3 out wide, 6 and 7 near the middle). All in cells from her foot ---- */
 SL:[{b:0,e:46.4,T:36,r:3.1},{b:0,e:46.4,T:36,r:3.1},{b:1,e:31,T:22,r:2.8},{b:1,e:31,T:22,r:2.8},{b:0,e:24,T:28,r:2.6},{b:0,e:24,T:28,r:2.6},{b:1,e:11,T:18,r:2.4},{b:1,e:11,T:18,r:2.4}],
 rootIdle(k,t){const F=FXS.B_helix,L=F.SL[k],sx=k%2?1:-1,e=L.e,T=L.T,ph=k*1.7,wx=Math.sin(t*1.6+ph)*3.2,wy=Math.cos(t*1.15+ph)*2.2,cu=Math.sin(t*.9+ph*1.3),fy=F.fy||120;
  if(L.b)return[[sx*e,fy+7],[sx*e,fy+3],[sx*(e+.4),fy-1],[sx*(e-.3),fy-5],[sx*(e+.2),fy-9],[sx*(e-.2),fy-13],[sx*(e+wx*.3),fy-T*.7+wy*.4],[sx*(e+wx*.6),fy-T*.85+wy*.6],[sx*(e+wx),fy-T+wy-cu*2]];
  if(e>40)return[[sx*8,-1.5],[sx*17,-5.6],[sx*31,-7.4],[sx*42,-5],[sx*47.4,.6],[sx*46.8,9],[sx*45.6,19],[sx*(43.8-wx*.4),29+wy*.5],[sx*(41.2-wx),36+wy-cu*2]];
  return[[sx*5,-2],[sx*e*.4,-7.5],[sx*e*.75,-8.6],[sx*(e+1),-4],[sx*e,2],[sx*(e-.3),9],[sx*(e+.2),16],[sx*(e-wx*.4),T*.8+wy*.5],[sx*(e-.5-wx),T+wy-cu*2]];},
 rootGrab(k,tx,ty,tr){const F=FXS.B_helix,L=F.SL[k],sx=k%2?1:-1,e=L.e,I=F.rootIdle(k,0);
  if(L.b){const by2=ty+tr+3;return[I[0],I[1],I[2],I[3],[sx*e,lerp(I[4][1],by2,.4)],[lerp(sx*e,tx,.45),lerp(I[4][1],by2,.85)],[tx+sx*(tr+2)*.6,by2],[tx+sx*(tr+2.5),ty+tr*.3],[tx+sx*tr*.8,ty+tr*.1]];}
  const wl=e>40?46.4:e,w=Math.max(Math.abs(tx)+tr+3,Math.min(wl,Math.abs(tx)+tr+12)),dy=Math.max(8,ty-tr-4);
  return[I[0],I[1],I[2],I[3],I[4],[sx*(wl-.2),lerp(8,dy,.45)],[sx*Math.min(wl-.8,w),dy],[tx+sx*(tr+3),ty-tr*.45],[tx+sx*tr*.8,ty-tr*.2]];},
 /* for the engine's rule: where root k's tip waits, and the line root k follows while it holds fruit f, in world units */
 tip(g,k){const F=FXS.B_helix,Y=F.lay(g);F.fy=Math.round((g.bot-Y.rim)/Y.Q);const P=F.rootIdle(k,0),q=P[P.length-1];return[Y.x0+q[0]*Y.Q,Y.rim+q[1]*Y.Q];},
 vine(g,k,f){const F=FXS.B_helix,Y=F.lay(g);F.fy=Math.round((g.bot-Y.rim)/Y.Q);return F.rootGrab(k,(f.x-Y.x0)/Y.Q,(f.y-Y.rim)/Y.Q,g.W?FRUIT[f.l][1]*g.W/Y.Q:4).map(q=>[Y.x0+q[0]*Y.Q,Y.rim+q[1]*Y.Q]);},
 /* limp (stunned): a top root hangs short off the rim; a bottom root sinks back to a stub in the floor */
 rootLimp(k){const F=FXS.B_helix,L=F.SL[k],I=F.rootIdle(k,0),sx=k%2?1:-1;
  if(L.b){const x=I[0][0],fy=F.fy||120;return[I[0],I[1],I[2],[x,fy-2],[x+sx*.2,fy-2.6],[x,fy-3],[x-sx*.2,fy-3.3],[x,fy-3.6],[x,fy-3.8]];}
  const x=I[4][0];return[I[0],I[1],I[2],I[3],I[4],[x-sx*.3,5],[x-sx*.5,9],[x-sx*.9,12],[x-sx*1.3,14]];},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_helix,Y=F.lay2(g),{Q,x0,rim}=Y,K=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null,a=s.age;F.fy=Math.round((g.bot-rim)/Q);
  if(a<=dt*1.01||s.rt==null){Object.assign(s,{lf:0,lfS:0,tw:0,twq:0,sink:110,dna:0,rq:-1,gulp:0,stn:0,bl:0,wilt:0,aut:0,fall:0,unzip:0,
    rt:[0,1,2,3,4,5,6,7].map(k=>({g:0,e:0,cg:0,th:0,tg:null,lim:0,stn:0,wit:0,on:k<2,sh:0,jab:null,trn:0,ice:0})),hurt:0,wn:0,ov:null,mo:[],pu:[],ab:[],pt:[],said:{},sd:null,rS:[]});}
  /* ---- the intro: the dead willow pushes up from behind the jar, its DNA branches unfurl, its roots slither over the rim ---- */
  if(!dead){s.sink=a<1.5?Math.round((1-sm((a-.15)/1.35))*110):0;s.dna=cl((a-1.3)/.9,0,1);
   if(a>.2&&a<1.5&&Math.random()<dt*10)F.bits(s,x0+(Math.random()-.5)*30*Q,rim-Q,2,{c:['#8a8274','#5e574c'],v:30,up:40,gv:120,T:.8});
   if(a>2.25&&!s.said.in){s.said.in=1;if(!RMO)A.shakeJar(3*K,.35);}
   }
  /* ---- life: eased toward what the engine says, slowly, so she greens gradually through the jar ---- */
  const won=!!l.won&&!dead,lt=dead?s.lf:won?1:cl(l.lf||0,0,1);if(won)s.wn+=dt;s.hurt=Math.max(0,s.hurt-dt);s.lf=ez(s.lf,a<2.4&&!dead?0:lt,s.bl>0?3:1.1,dt);
  s.wilt=ez(s.wilt,(l.sv||s.hurt>0)&&!dead&&!won?1:0,s.hurt>0?4:1.2,dt);
  /* the DNA turns once she lives: still while dead, faster in flower, faster still in phase 2, winding down when beaten */
  const tws=dead?Math.max(0,1-s.dnt/1.6)*.8:s.lf*1.1+(p2?.9:0)+(won?2.2:0);s.tw+=dt*tws;
  if(s.gulp>0)s.gulp-=dt;
  /* ---- the roots ---- */
  const nr=dead||won?8:Math.min(8,l.nr||2),stun=!!l.st&&!dead;if(!p2)s.nrP=nr;
  for(let k=0;k<8;k++){const R=s.rt[k];if(k<nr&&(!p2||s.p2t>1.3||k<(s.nrP||2)))R.on=true;if(!R.on)continue;
   const gt=dead?R.g:a<2.2?0:stun?.92:1;R.g=ez(R.g,gt,stun?4:a<3.2?3.2:1.6,dt);if(!dead&&a>2.2&&a<3.2)R.g=Math.max(R.g,cl((a-2.2)/.9,0,1));
   const ro=l.ro&&l.ro[k];R.trn=Math.max(0,R.trn-dt);R.ice=ez(R.ice,l.sk&&l.sk[k]&&!dead?1:0,8,dt);
   /* a jab: she reaches for something nasty, is stung, and flinches back empty */
   if(R.jab&&(ro||stun||dead))R.jab=null;
   if(R.jab){const J=R.jab,t0=J.t;J.t+=dt;R.tg=J.tg;R.cg=0;R.th=0;R.e=J.t<.3?sm(J.t/.3):J.t<.5?1:1-sm((J.t-.5)/.45);
    if(t0<.3&&J.t>=.3){const x=x0+J.tg[0]*Q,y=rim+J.tg[1]*Q;R.trn=.5;F.bits(s,x,y,14,J.w==='zap'?{c:['#fff8c2','#f0d050','#4cc9f0'],v:150,up:20,gv:120,T:.55}:J.w==='glass'?{c:['#d8f3ff','#8fd4f4','#2a8fd0'],v:130,up:50,gv:320,T:.7}:{c:['#4f7a1f','#a6e454','#c02a2a'],v:110,up:40,gv:240,T:.65});}
    if(J.t>.95){R.jab=null;R.tg=null;R.e=0;}continue;}
   if(R.hold>0){R.hold-=dt;R.e=1;R.cg=Math.max(0,R.hold/1.1);R.th=0;continue;}
   /* turned to stone: the stone creeps up from the fruit into the root's tip before it lets go */
   if(R.stn>0&&R.stn<1&&R.tg){R.stn=Math.min(1,R.stn+dt*2.2);R.e=1;R.cg=1;if(R.stn>=1){const Y2=F.lay(g);F.bits(s,Y2.x0+R.tg[0]*Q,Y2.rim+R.tg[1]*Q,10,{c:['#a2a0a8','#74727a','#cac9ce'],v:80,up:30,gv:200,T:.7});R.tg=null;R.e=0;R.cg=0;}continue;}
   if(ro&&!stun&&!dead){const tx=(ro[0]-x0)/Q,ty=(ro[1]-rim)/Q,tr=ro[2]/Q;if(!R.tg||Math.hypot(R.tg[0]-tx,R.tg[1]-ty)>.6){R.tg=[tx,ty,tr];}
    R.e=Math.min(1,R.e+dt/.45);if(R.e>=1)R.cg=Math.min(1,R.cg+dt/.3);if(R.cg>=1)R.th+=dt;}
   else{R.cg=Math.max(0,R.cg-dt*(R.trn>0?12:3));if(R.cg<=0)R.e=Math.max(0,R.e-dt*(R.trn>0?3.2:1.5));R.th=0;if(R.e<=0)R.tg=null;}
   R.lim=ez(R.lim,stun?1:R.trn>.35?.55:0,stun||R.trn>.35?6:1.5,dt);if(!stun&&R.stn>=1&&R.lim<.05)R.stn=0;
   if(dead)R.wit=cl((s.dnt-.4)/1.2,0,1);
   /* drained life: a green mote leaves the fruit every so often and runs up the root */
   if(R.cg>=1&&!dead&&!stun){R.sh-=dt;if(R.sh<=0){R.sh=.42;s.mo.push({k,u:1});}}}
  for(const m of s.mo)m.u-=dt*.95;s.mo=s.mo.filter(m=>m.u>0&&s.rt[m.k].cg>.5);
  for(const p of s.pu){p.u-=dt*1.4;if(p.u<=0&&!p.done){p.done=1;s.gulp=.9;s.lfS=.6;F.bits(s,x0+(Math.random()-.5)*20*Q,rim-56*Q,10,{c:['#bce078','#6cb446','#f0dc66'],v:70,up:30,gv:60,T:1});}}s.pu=s.pu.filter(p=>p.u>-.1);
  /* stunned: she clenches, then goes dizzy until the engine says she's over it */
  if(stun){s.stn+=dt;}else if(s.stn>0)s.stn=0;
  /* ---- phase 2, New life: she draws up what she holds, then bursts into flower ---- */
  if(p2&&!dead){const q=s.p2t;if(q>1.2&&!s.said.nl){s.said.nl=1;s.bl=1;if(!RMO)A.shakeJar(5*K,.5);
    for(let k=0;k<26;k++)F.bits(s,x0+(Math.random()-.5)*90*Q,rim-(40+Math.random()*45)*Q,1,{c:['#bce078','#6cb446','#f0dc66','#fff8c2'],v:90,up:20,gv:40,T:1.6});}}
  /* ---- her bar is full: every root is out, she stays in full flower and her leaves grow up the jar from its floor until it is hers ---- */
  if(won){if(!s.said.w){s.said.w=1;s.bl=1;if(!RMO)A.shakeJar(6*K,.7);}if(Math.random()<dt*22)F.bits(s,x0+(Math.random()-.5)*110*Q,rim-(30+Math.random()*60)*Q,1,{c:['#f0a0c0','#fff6e8','#bce078','#f0dc66'],v:50,up:10,gv:50,T:1.8});F.over(g,s);}
  s.bl=Math.max(0,s.bl-dt*.7);
  for(const b of s.ab)b.u-=dt*.85;s.ab=s.ab.filter(b=>b.u>0);
  /* ---- beaten: autumn, her leaves turn and fall, her DNA unzips, her roots wither and let go, then she shrinks into a small shrivelled dead tree (Dee) ---- */
  if(dead){const d=s.dnt;if(!s.said.d){s.said.d=1;if(!RMO)A.shakeJar(3*K,.4);}
   s.aut=cl(d/1.1,0,1);s.fall=cl((d-.7)/1.5,0,1);s.unzip=cl((d-.5)/1.4,0,1);s.dz=cl((d-1.7)/1.1,0,1);if(d>1.7&&!s.said.dz){s.said.dz=1;if(!RMO)A.shakeJar(2*K,.3);for(let k=0;k<20;k++)F.bits(s,x0+(Math.random()-.5)*50*Q,rim-(10+Math.random()*60)*Q,1,{c:['#4c4440','#6e665e','#958c82'],v:40,up:10,gv:90,T:1.1});}
   if(d>.7&&d<2.4&&Math.random()<dt*24)F.leaf(s,x0+(Math.random()-.5)*110*Q,rim-(30+Math.random()*50)*Q,1);
}
  /* leaves fall now and then while she lives, more while she starves */
  if(!dead&&s.lf>.35&&Math.random()<dt*(.5+s.wilt*3))F.leaf(s,x0+(Math.random()-.5)*100*Q,rim-(25+Math.random()*45)*Q,0);
  for(const p of s.pt){p.t+=dt;p.vy+=p.gv*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.lf){p.vx=Math.sin(p.t*3+p.ph)*16*Q/4;p.vy=Math.min(p.vy,20*Q/4);}}s.pt=s.pt.filter(p=>p.t<p.T);
  /* ---- stamp the tree and the roots on the 12 fps clock ---- */
  const rq=RMO?0:Math.floor(a*12);if(rq!==s.rq){s.rq=rq;F.render(g,s);}},
 bits(s,x,y,n,o){for(let i=0;i<n;i++){const an=Math.random()*6.283,v=(o.v||60)*(.4+Math.random()*.8);s.pt.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v-(o.up||0),t:0,T:(o.T||.7)*(.6+Math.random()*.6),c:o.c[i%o.c.length],gv:o.gv||0});}},
 leaf(s,x,y,au){const A=au?['#ea9c2c','#bc6018','#fad66c']:['#6cb446','#357e32','#bce078'];s.pt.push({x,y,vx:0,vy:8,t:0,T:3.2,c:A[Math.floor(Math.random()*3)],gv:0,lf:1,ph:Math.random()*6});},
 /* the leaves that take the jar when she wins: placed once, sorted from the floor up, each stamped into one canvas as the growth reaches it */
 LF:[['..kkk..','.kllgk.','klvggGk','klgvgGk','kggGvGk','.kgGGk.','..kkk..'],['..kkk..','.kgllk.','kGggvlk','kGgvglk','kGvGggk','.kGGgk.','..kkk..'],['..k...','.klk..','klgk..','klvGk.','klvGGk','.kgvGk','.kgvGk','..kGGk','...kk.'],['...k..','..klk.','..kglk','.kGvlk','kGGvlk','kGvgk.','kGvgk.','kGGk..','.kk...']],
 FL:['..kkk..','.kpwpk.','kpwywpk','kwyYywk','kpwywpk','.kpwpk.','..kkk..'],LC:{k:'#0b2612',l:'#bce078',g:'#6cb446',G:'#357e32',v:'#1a4e22',p:'#f0a0c0',w:'#fff6e8',y:'#f0d050',Y:'#c4a42c'},
 over(g,s){const F=FXS.B_helix,Y=F.lay2(g),{Q,rim}=Y;if(!s.ov){const w=Math.ceil((g.R-g.L)/Q),h=Math.ceil((g.bot-rim)/Q)+4,cv=document.createElement('canvas');cv.width=w;cv.height=h;const L=[];
   for(let j=0,m=0;j<h+3;j+=4,m++)for(let i=-3;i<w;i+=5){const n=hs(i*3+m,j+7);L.push({x:Math.round(i+(m%2)*2+n*2),y:Math.round(h-j-3+hs(j,i)*2),k:n>.93?4:Math.floor(hs(i,j*5)*4),o:j/h+(hs(i,31)-.5)*.16+Math.abs(i/w-.5)*-.22+.1});}L.sort((a,b)=>a.o-b.o);s.ov={cv,c:cv.getContext('2d'),L,n:0,w,h};}
  const O=s.ov,u=sm(s.wn/3.1)*1.25;while(O.n<O.L.length&&O.L[O.n].o<u){const q=O.L[O.n++],G=q.k===4?F.FL:F.LF[q.k];for(let j=0;j<G.length;j++)for(let i=0;i<G[j].length;i++){const ch=G[j][i];if(ch!=='.'){O.c.fillStyle=F.LC[ch];O.c.fillRect(q.x+i,q.y+j,1,1);}}}},
 /* ---- stamping ---- */
 render(g,s){const F=FXS.B_helix,Y=F.lay2(g),{Q,x0,rim}=Y,l=s.l,T=F.L.t,Rl=F.L.r,tq=s.rq/12,dead=s.dnt!=null,p2=s.p2t!=null;
  HLX.clear(T.G);const lv=cl(s.lf+(s.lfS>0?.04:0),0,1),dz=s.dz||0;
  HLX.tree(T.G,{life:lv,tw:Math.round(s.tw*12)/12*Math.PI*.5,t:tq,aut:s.aut,fall:s.fall,unzip:s.unzip,sway:p2?1.5:1,bloom:s.bl,dna:s.dna,wilt:s.wilt});if(s.lfS>0)s.lfS=0;
  /* beaten: the big tree dissolves cell by cell (dithered) into the small dead one standing on the same foot */
  const D=F.L.d;if(dz>0&&!D.done){HLX.clear(D.G);HLX.dead(D.G,{});HLX.outline(D.G);D.done=1;}
  if(D.done){const bd=HLX.paint(D.G,D.img,dz>0?(i,j)=>by(i,j)<dz:()=>0);D.x.clearRect(0,0,GW,GH);if(bd)D.x.putImageData(D.img,0,0,bd[0],bd[1],bd[2]-bd[0]+1,bd[3]-bd[1]+1);if(!dz){D.done=0;}}
  HLX.outline(T.G);const b=HLX.paint(T.G,T.img,dz>0?(i,j)=>by(i,j)>=dz:null),pb=T.G.pb;if(pb)T.x.clearRect(pb[0],pb[1],pb[2]-pb[0]+1,pb[3]-pb[1]+1);if(b)T.x.putImageData(T.img,0,0,b[0],b[1],b[2]-b[0]+1,b[3]-b[1]+1);
  /* the roots */
  HLX.clear(Rl.G);s.rS=[];for(let k=0;k<8;k++){const R=s.rt[k],gg=R.g*(1-sm(R.wit));if(!R.on||gg<=.06){s.rS[k]=null;continue;}
   let P=F.rootIdle(k,tq);if(R.tg&&R.e>0)P=mixP(P,F.rootGrab(k,R.tg[0],R.tg[1],R.tg[2]),sm(R.e));if(R.lim>.01)P=mixP(P,F.rootLimp(k),sm(R.lim));
   if((R.trn>0||R.jab&&R.jab.t>.28&&R.jab.t<.6)&&!RMO){const w=(s.rq%2?1:-1)*.8;P=P.map((q,i)=>i>4?[q[0]+w*(i-4)*.35,q[1]-w*.3]:q);}
   const S=HLX.samples(P);s.rS[k]=S;const id=60+k*2,rr=F.SL[k].r,st=R.stn>0?.12+.25*R.stn:0;
   HLX.root(Rl.G,S,{r0:rr,r1:rr*.37,id,life:lv,g:gg,stone:st,wither:R.wit});
   if(R.tg&&R.cg>0&&R.lim<.3&&!R.wit)HLX.coil(Rl.G,R.tg[0],R.tg[1],R.tg[2],{id:id+1,life:lv,g:R.cg,a0:k%2?.4:2.7,sx:k%2?-1:1,stone:R.stn});
   if(R.ice>.05)for(const q of S){if(q.s<1-.5*R.ice)continue;for(let w=-2;w<=2;w++){const i=Math.round(q.x-q.ty*w),j=Math.round(q.y+q.tx*w),I=HLX.idAt(Rl.G,i,j);if(I===id&&by(i,j)<.8)HLX.put(Rl.G,i,j,HLX.col(w<0?'#e8f8ff':w<1?'#bfefff':'#4cc9f0'),id);}}}
  HLX.outline(Rl.G);const b2=HLX.paint(Rl.G,Rl.img),pb2=Rl.G.pb;if(pb2)Rl.x.clearRect(pb2[0],pb2[1],pb2[2]-pb2[0]+1,pb2[3]-pb2[1]+1);if(b2)Rl.x.putImageData(Rl.img,0,0,b2[0],b2[1],b2[2]-b2[0]+1,b2[3]-b2[1]+1);},
 /* ---- the hillside of Mount Ida, painted once per size in two states, dead and living, then mixed cell by cell from her foot outward ---- */
 yard(g){const F=FXS.B_helix,Y=F.lay2(g);if(F.L.yard)return F.L.yard;const{Q,sl,sr,st,rim,x0}=Y,pc=Math.ceil(fxPad(g,Y.z)/Q),ox=fq(sl-(8+pc)*Q,Q),oy=fq(st,Q),W0=Math.ceil((sr-sl+16*Q)/Q)+1,w=W0+2*pc,h=Math.ceil((g.H-st+8)/Q)+1; /* pc: landscape, the hillside goes on to the window's edges */
  const mk=()=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv;},D=mk(),Al=mk(),M=mk();
  const ci=x=>Math.floor((x-ox)/Q),cj=y=>Math.floor((y-oy)/Q),ri=pc?cj(rim):ci(rim),xi=ci(x0),Li=ci(g.L),Ri=ci(g.R),Bi=cj(g.bot);
  const IM=[];for(const[cv,live]of[[D,0],[Al,1]]){const im=new ImageData(w,h),d=new Uint32Array(im.data.buffer);IM.push(im);const P=(i,j,col)=>{if(i<0||j<0||i>=w||j>=h)return;d[j*w+i]=HLX.col(col);},row=(i0,i1,j,col)=>{for(let i=Math.max(0,i0);i<Math.min(w,i1);i++)P(i,j,col);};
   /* the sky: banded, dithered at the joins */
   const SK=live?['#6aaed4','#86c0dc','#a4d2e2','#c6e2e0','#e6f0d0','#f6eebc']:['#34323e','#3e3b48','#4a4652','#56515c','#625c64','#6e6768'];
   for(let j=0;j<h;j++){const u=cl(j/(ri-4),0,1)*(SK.length-1),b=Math.floor(u),f=u-b;for(let i=0;i<w;i++)P(i,j,SK[Math.min(SK.length-1,b+(by(i,j)<f?1:0))]);}
   /* a far mountain (Ida, snow on top when she lives) and the near hill */
   for(let i=0;i<w;i++){const mh=Math.round(ri-22-16*Math.exp(-(((i-pc-W0*.72)/(W0*.2))**2))-(pc?13*Math.exp(-(((i-pc+W0*.5)/(W0*.26))**2))+19*Math.exp(-(((i-pc-W0*1.7)/(W0*.24))**2)):0)-6*Math.sin((i-pc)*.07)-3*Math.sin((i-pc)*.19));
    for(let j=mh;j<ri;j++)P(i,j,j<mh+2&&live&&mh<ri-30?'#e8f0f4':live?(j-mh)%5===0&&hs(i,j)>.5?'#5a8a8e':'#6a9a9a':'#4a4756');
    const hh=Math.round(ri-8-5*Math.sin((i-pc)*.045+1)-2*Math.sin((i-pc)*.17));for(let j=hh;j<h;j++){const dpth=j-hh;P(i,j,live?(dpth<1?'#8ac85a':dpth<4?'#5aa040':j>ri+30&&hs(i,j)>.6?'#3a6a2a':'#467e34'):(dpth<1?'#7a7060':dpth<4?'#5e5648':hs(i,j*2)>.85?'#3e3830':'#4a443a'));}}
   /* cracked earth (dead) or grass tufts and flowers (living) on the near slope in the side strips */
   for(let k=0;k<(pc?620:140);k++){const i=Math.floor(hs(k,1)*w),j=ri-6+Math.floor(hs(k,2)*(h-ri+6));if(i>Li-2&&i<Ri+2&&j>ri)continue;
    if(live){const f=hs(k,3);if(f<.25){P(i,j,['#f0a0c0','#fff6e8','#f0d050','#b080e0'][k%4]);P(i,j+1,'#2e6a26');}else{P(i,j,'#7ac04a');P(i-1,j+1,'#3a7a2a');P(i+1,j+1,'#3a7a2a');}}
    else{if(hs(k,4)<.5){P(i,j,'#2e2a24');P(i+1,j+1,'#2e2a24');P(i+2,j+1,'#2e2a24');}else{P(i,j,'#7a6e5a');P(i,j-1,'#8a7e66');}}}
   /* landscape: old olive trees up the slope, bare and split when she is dead, silver green when she lives, and the rest of the colonnade lying among them */
   if(pc)for(const sd of[-1,1]){const e=sd<0?ci(sl)-8:ci(sr)+8;for(let d=12,q=0;d<pc;d+=27,q++){const x=Math.round(e+sd*d),b=ri+4+((q*7)%3)*6;
     if(q%3===1){for(let k=0;k<3;k++)for(let i=0;i<9;i++)for(let j=0;j<6;j++){const X=x+sd*(k*11-8)+i,Y2=b+10+k*2+j;if((i===0||i===8)&&(j===0||j===5))continue;P(X,Y2,j===5?'#5a5654':i===0||i===8?'#8a8480':j%2?'#c8c2ba':'#e4ded4');}continue;}
     const T=live?['#8a7a62','#6a5a46','#4a3e30']:['#7a7062','#5a5248','#3e3830'],br=(x0,y0,x1,y1,r)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0));for(let k=0;k<=n;k++){const u=k/n,R=r*(1-u*.6),X=x0+(x1-x0)*u+Math.sin(u*5+q)*.9,Y2=y0+(y1-y0)*u;for(let i=Math.round(-R);i<=R;i++)P(Math.round(X+i),Math.round(Y2),i<=-R+1?T[0]:i>=R-1?T[2]:T[1]);}};
     br(x,b,x-1,b-17,3.2);br(x-1,b-15,x-10,b-30,2);br(x,b-16,x+9,b-32,2);br(x-1,b-17,x-1,b-35,1.6);br(x-6,b-24,x-14,b-26,1.2);br(x+6,b-26,x+14,b-27,1.2);for(let i=-6;i<=6;i++)if(hs(i,q)>.3)P(x+i,b+1,T[2]);
     if(live)for(const[a,c2,r]of[[-10,-32,6],[0,-38,7],[10,-34,6],[-15,-27,4],[15,-28,4],[3,-29,5]])for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const m=i*i+j*j*1.5;if(m>r*r||hs(x+a+i,b+c2+j)<.13)continue;P(x+a+i,b+c2+j,j<-r*.3?'#a8c090':i<0?'#7a9a68':(i+j)%3?'#587a50':'#46643f');}}}
   /* the shrine: two broken marble columns on the slope, one each side, ivy on them when she lives */
   for(const[sx,ht]of[[-1,30],[1,22]]){const cx=sx<0?Math.round(ci(sl)+9):Math.round(ci(sr)-10),base=ri-4;
    for(let j=0;j<ht;j++){const y=base-j,brk=j>ht-4?Math.round(hs(j,sx)*3):0;for(let i=-3;i<=3-brk;i++){const fl=i===-2||i===1;P(cx+i,y,i===-3?'#9a9490':i===3?'#5a5654':fl?'#c8c2ba':'#e4ded4');}
     if(live&&hs(j,sx*5)>.55)P(cx+(hs(j,3)>.5?2:-2),y,hs(j,7)>.5?'#3a8a32':'#5aa040');}
    for(let i=-5;i<=5;i++){P(cx+i,base+1,'#b8b2aa');P(cx+i,base+2,'#7a7672');}for(let i=-4;i<=4;i++)P(cx+i,base-ht,i<-2||i>2?'#a8a29a':'#d8d2c8');}
   /* the spring: a stone basin with a lion's-head spout on the left slope (it runs when she lives: drawn live in bg0) */
   {const bx=Math.round(ci(sl)+11),by2=ri+16;for(let i=-7;i<=7;i++){P(bx+i,by2,'#a8a298');for(let j=1;j<=4;j++)P(bx+i,by2+j,Math.abs(i)===7||j===4?'#6a665e':live&&j<3?'#3a8ab0':'#5a554c');}
    for(let j=-9;j<0;j++)for(let i=5;i<=7;i++)P(bx+i,by2+j,i===5?'#b8b2a8':'#8a857c');P(bx+4,by2-7,'#8a857c');P(bx+3,by2-7,'#5a554c');P(bx+4,by2-8,'#2a2620');}
   /* the ground under the jar's foot */
   for(let j=Bi-2;j<h;j++)row(0,w,j,live?(j===Bi-2?'#6aa840':'#3e6a2a'):(j===Bi-2?'#6a6252':'#3e382e'));cv.getContext('2d').putImageData(im,0,0);}
  /* the order she greens in: out from her foot, ragged, through the Bayer table so it spreads cell by cell */
  const O=new Float32Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const d=pc?Math.min(.88,Math.hypot((i-xi)/W0*1.3,(j-ri)/h*1.1)):Math.hypot((i-xi)/w*1.3,(j-ri)/h*1.1),sky=j<ri-30&&!(j>ri-60&&Math.abs(i-xi)<W0*.2);O[j*w+i]=sky?.3+(ri-30-j)/(ri-30)*.85+by(i,j)*.1:d*1.5+by(i,j)*.12+hs(i>>2,j>>2)*.14;}
  F.L.yard={D,Al,M,O,w,h,ox,oy,step:-1,dd:IM[0],ad:IM[1],bx:Math.round(ci(sl)+11),by:ri+16};return F.L.yard;},
 /* the mixed hillside for her life now (rebuilt when it moves a 32nd) */
 yardMix(g,lf){const F=FXS.B_helix,yd=F.yard(g),st=Math.round(lf*32);if(st===yd.step)return yd.M;yd.step=st;const v=st/32,u=v*1.35+Math.max(0,v-.8)*1.25,{w,h,O}=yd,c=yd.M.getContext('2d'),im=c.createImageData(w,h),d=new Uint32Array(im.data.buffer),
  dd=new Uint32Array(yd.dd.data.buffer),ad=new Uint32Array(yd.ad.data.buffer);for(let k=0;k<w*h;k++)d[k]=O[k]<u?ad[k]:dd[k];c.putImageData(im,0,0);return yd.M;},
 bg0(c,g,s,t){if(!s.l||s.lf==null)return;const F=FXS.B_helix,Y=F.lay2(g),{Q,sl,sr,rim,x0,st}=Y,yd=F.yard(g),M=F.yardMix(g,s.lf);c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  c.drawImage(M,yd.ox,yd.oy,yd.w*Q,yd.h*Q);
  /* clouds drift across, slow, and wrap round (dead: low grey; living: white) */
  const lv=s.lf>.45;const pw=fxPad(g,Y.z);for(let k=0;k<(pw?11:4);k++){const kk=k%4,sp=6+kk*2.5,cw=(14+kk*5)*Q,span=sr-sl+2*pw+cw*2,x=sl-pw-cw+((k*span*.37+t*sp)%span),y=st+(18+kk*11)*Q;c.fillStyle=lv?'#ffffff':'#56525c';
   for(let j=0;j<4;j++){const hw=cw*(j===0?.45:j===3?.7:1)/2;c.fillRect(fq(x-hw,Q),fq(y+j*Q,Q),fq(hw*2,Q),Q);}c.fillStyle=lv?'#d8e8f0':'#48444e';c.fillRect(fq(x-cw*.35,Q),fq(y+4*Q,Q),fq(cw*.7,Q),Q);}
  /* the spring runs when she lives: a falling ribbon of water, stepped */
  if(s.lf>.3){const ox=yd.ox,oy=yd.oy,bx=ox+yd.bx*Q,byy=oy+yd.by*Q,f=Math.floor(t*10)%4;for(let j=0;j<7;j++){c.fillStyle=(j+f)%4===0?'#e8f8ff':'#7ac0e0';c.fillRect(bx+3*Q,byy-(7-j)*Q,Q,Q);}c.fillStyle='#e8f8ff';c.fillRect(bx+(2+(f%2))*Q,byy+Q,Q,Q);}
  /* fireflies once she is in flower; grey dust drifting while she is dead */
  const n=s.lf>.6?10:6;for(let k=0;k<n;k++){const u=((t*.03+hs(k,9))%1),x=sl+(sr-sl)*hs(k,2)+Math.sin(t*.7+k)*8*Q,y=rim-(5+u*60)*Q;if(s.lf>.6){if(Math.sin(t*3+k*2)>.2){c.fillStyle='#f6ff9a';c.fillRect(fq(x,Q),fq(y,Q),Q,Q);}}
   else{c.fillStyle='#8a8478';c.fillRect(fq(x,Q),fq(rim-u*80*Q,Q),Q,Q);}}
  c.restore();},
 /* the jar's floor: dead leaves and cracked dirt, which turns to moss and clover as she lives (painted per 8th of life) */
 bed(g,lf){const F=FXS.B_helix,Y=F.lay2(g),st=Math.round(lf*8);if(F.L.bed&&F.L.bed.st===st)return F.L.bed;const{Q}=Y,w=Math.ceil(g.R-g.L),h=12*Q,cv=F.L.bed?F.L.bed.cv:document.createElement('canvas');cv.width=w;cv.height=h;
  const c=cv.getContext('2d'),P=(x,y,col)=>{c.fillStyle=col;c.fillRect(x*Q,y*Q,Q,Q);},cw=Math.floor(w/Q),u=st/8*1.3;
  for(let i=0;i<cw;i++){const top=Math.round(7+1.2*Math.sin(i*.19)+hs(i,7)),live=(Math.abs(i-cw/2)/cw*1.4+hs(i,3)*.25)<u;for(let j=top;j<12;j++)P(i,j,live?(j===top?'#6ab84a':by(i,j)<.25?'#2e5a22':'#3e7a2e'):(j===top?'#7a6e5a':by(i,j)<.25?'#3a3228':'#4e463a'));
   if(live&&hs(i,5)>.84)P(i,top-1,['#fff6e8','#f0a0c0','#f0d050'][i%3]);if(!live&&hs(i,6)>.8){P(i,top-1,'#8a5a2a');P(i+1,top-1,'#6a4220');}}
  F.L.bed={cv,w,h,st};return F.L.bed;},
 /* ---- the layers ---- */
 back(c,g,s,t){if(!s.l||!s.rt)return;const F=FXS.B_helix,Y=F.lay2(g),{Q,x0,rim,sl,sr,st}=Y,T=F.L.t,dead=s.dnt!=null,dn=dead?s.dnt:0,al=1; /* the small dead tree stays */
  c.save();c.globalAlpha=s.p*Math.ceil(al*3)/3;c.imageSmoothingEnabled=false;
  const bd=F.bed(g,s.lf);c.save();c.globalAlpha*=sm(s.age/1.2);c.drawImage(bd.cv,g.L,g.bot-bd.h+2*Q);c.restore();
  /* the tree stands behind the jar: nothing of it shows in front of the glass below the rim, and while it rises or sinks nothing below the rim at all */
  c.beginPath();c.rect(sl-20*Q,st-20*Q,sr-sl+40*Q,rim-st+20*Q+Q*.0);if(s.sink<=0){c.rect(sl-20*Q,rim,g.L-(sl-20*Q),g.H);c.rect(g.R,rim,sr+20*Q-g.R,g.H);}c.clip();
  const sk=(s.sink||0)*Q,bb=HLX.box(T.G)||T.G.pb;if(bb){const w=bb[2]-bb[0]+1,h=bb[3]-bb[1]+1;c.drawImage(T.cv,bb[0],bb[1],w,h,x0+(bb[0]-GOX)*Q,rim+(bb[1]-GOY)*Q+sk,w*Q,h*Q);}
  if(F.L.d.done)c.drawImage(F.L.d.cv,0,0,GW,GH,x0-GOX*Q,rim-GOY*Q,GW*Q,GH*Q);
  c.restore();},
 front(c,g,s,t){if(!s.l||!s.rt)return;const F=FXS.B_helix,Y=F.lay2(g),{Q,x0,rim}=Y,l=s.l,Rl=F.L.r,dead=s.dnt!=null,dn=dead?s.dnt:0,al=1,P=(x,y,col,n=1)=>{c.fillStyle=col;c.fillRect(fq(x,Q),fq(y,Q),Q*n,Q*n);};
  c.save();c.globalAlpha=s.p*Math.ceil(al*3)/3;c.imageSmoothingEnabled=false;
  /* the fruit she drinks: its colour drains to grey, cell by cell, the longer she holds it */
  for(let k=0;k<8;k++){const R=s.rt[k],ro=l.ro&&l.ro[k];if(!ro||R.cg<.5||!R.on)continue;const[x,y,r]=ro,dr=R.stn>0?0:Math.min(.62,.12+R.th/3.5),stn=R.stn>0;
   for(let j=-r;j<=r;j+=Q)for(let i=-r;i<=r;i+=Q){if(i*i+j*j>(r-Q*.6)**2)continue;const ci=Math.round((x+i)/Q),cj=Math.round((y+j)/Q);if(!stn&&by(ci,cj)>=dr)continue;
    c.fillStyle=stn?(by(ci,cj)<.3?'#4a4850':by(ci,cj)<.75?'#74727a':'#a2a0a8'):(j<-r*.3?'#a8a69c':'#86847a');c.fillRect(fq(x+i,Q),fq(y+j,Q),Q,Q);}}
  /* the roots */
  /* (roots from the floor are cut at the jar's floor, and come out of a little heap of soil they push up) */
  const bb=HLX.box(Rl.G)||Rl.G.pb;if(bb){const w=bb[2]-bb[0]+1,h=bb[3]-bb[1]+1;c.save();c.beginPath();c.rect(-2*g.W,-2*g.H,5*g.W,g.bot+2*g.H);c.clip();c.drawImage(Rl.cv,bb[0],bb[1],w,h,x0+(bb[0]-ROX)*Q,rim+(bb[1]-ROY)*Q,w*Q,h*Q);c.restore();}
  for(let k=0;k<8;k++){const L=F.SL[k];if(!L.b||!s.rS[k])continue;const R=s.rt[k],u=sm(R.g*(1-sm(R.wit))*3),cx=x0+(k%2?1:-1)*L.e*Q,fy=fq(g.bot,Q),hw=Math.round((L.r+2)*u);if(hw<1)continue;
   for(let i=-hw-1;i<=hw+1;i++){const e=Math.abs(i)>hw,hh=e?0:Math.abs(i)>hw-2?1:2;for(let j=0;j<=hh;j++)P(cx+i*Q,fy-(j+1)*Q,j===hh?(hs(i,k)>.5?'#6e4a2c':'#8a6038'):j?'#4a3020':'#2e1c12');}
   if(u>.6){P(cx-(hw+2)*Q,fy-Q,'#6e4a2c');P(cx+(hw+3)*Q,fy-2*Q,'#8a6038');}}
  /* drained life running up the roots: green motes, and the bigger pulse when a drained fruit counts as a merge for her */
  const at=(k,u)=>{const S=s.rS[k];if(!S)return null;const L=S.len*u;let q=S[0];for(const p of S){if(p.L>=L){q=p;break;}}return[x0+q.x*Q,rim+q.y*Q];};
  for(const m of s.mo){const p=at(m.k,m.u);if(!p)continue;P(p[0],p[1],'#a6e454');P(p[0]+Q,p[1],'#4e9020');P(p[0],p[1]-Q,'#f0ffc2');}
  for(const pu of s.pu){if(pu.u<0)continue;const p=at(pu.k,cl(pu.u,0,1));if(!p)continue;c.fillStyle='#f0ffc2';c.fillRect(fq(p[0]-Q,Q),fq(p[1]-Q,Q),3*Q,3*Q);c.fillStyle='#a6e454';c.fillRect(fq(p[0]-2*Q,Q),fq(p[1],Q),Q,Q);c.fillRect(fq(p[0]+2*Q,Q),fq(p[1],Q),Q,Q);c.fillRect(fq(p[0],Q),fq(p[1]-2*Q,Q),Q,Q);c.fillRect(fq(p[0],Q),fq(p[1]+2*Q,Q),Q,Q);}
  /* phase 2: the fruit she holds ride up her roots, drained and shrinking, into the trunk */
  for(const b of s.ab){const p=at(b.k,b.u);if(!p)continue;const r=Math.max(2*Q,b.r*(.35+.65*b.u)),x=fq(p[0],Q),y=fq(p[1],Q);drawFruit(c,x,y,r,b.l||0);
   for(let j=-r;j<=r;j+=Q)for(let i=-r;i<=r;i+=Q){if(i*i+j*j>(r-Q*.6)**2||by(Math.round((x+i)/Q),Math.round((y+j)/Q))>=.3+(1-b.u)*.5)continue;c.fillStyle=j<-r*.3?'#a8a69c':'#86847a';c.fillRect(fq(x+i,Q),fq(y+j,Q),Q,Q);}}
  if(s.ov&&!dead)c.drawImage(s.ov.cv,g.L,g.bot-(s.ov.h-2)*Q,s.ov.w*Q,s.ov.h*Q);
  /* falling leaves and bits */
  for(const p of s.pt){const u=p.t/p.T;if(u>.85&&by(Math.round(p.x/Q),Math.round(p.y/Q))<(u-.85)/.15)continue;c.fillStyle=p.c;if(p.lf){const f=Math.floor((p.t+p.ph)*6)%2;c.fillRect(fq(p.x,Q),fq(p.y,Q),f?2*Q:Q,f?Q:2*Q);}else c.fillRect(fq(p.x,Q),fq(p.y,Q),Q,Q);}
  c.restore();},
 ev(s,n,o,A,g){if(!s.l||!s.l.p||s.dnt!=null||!s.rt)return;const F=FXS.B_helix,K=g.K||1;
  if(n==='hgrab'){const R=s.rt[o.k];if(R){R.stn=0;R.jab=null;}}
  if(n==='hjab'){const R=s.rt[o.k],Y=F.lay(g);if(R)R.jab={tg:[(o.x-Y.x0)/Y.Q,(o.y-Y.rim)/Y.Q,o.r/Y.Q],t:0,w:o.w};}
  if(n==='htear'){const R=s.rt[o.k];if(R&&o.w!=='stone'&&o.w!=='limp'){R.hold=0;if(o.w!=='gone'){R.trn=.7;F.bits(s,o.x,o.y-o.r*.5,16,{c:o.w==='blast'?['#2e2826','#e8590c','#95602c']:o.w==='rock'?['#8f8a99','#95602c','#5f5a6b']:['#95602c','#693a1a','#a6e454'],v:130,up:60,gv:380,T:.7});}else F.bits(s,o.x,o.y,5,{c:['#95602c','#693a1a'],v:60,up:20,gv:240,T:.5});}}
  if(n==='hfrost'){const R=s.rt[o.k],S=s.rS&&s.rS[o.k];if(R&&S){const Y=F.lay(g),q=S[Math.floor(S.length*.8)];if(q)F.bits(s,Y.x0+q.x*Y.Q,Y.rim+q.y*Y.Q,10,{c:['#e8f8ff','#bfefff','#4cc9f0'],v:70,up:10,gv:60,T:.8});}}
  if(n==='hhurt'){s.hurt=.9;const Y=F.lay(g);if(s.lf>.3)for(let k=0;k<Math.min(12,4-o.v*1.5);k++)F.leaf(s,Y.x0+(Math.random()-.5)*100*Y.Q,Y.rim-(30+Math.random()*45)*Y.Q,0);}
  if(n==='hpulse'){s.pu.push({k:o.k,u:1});}
  if(n==='hstone'){const R=s.rt[o.k];if(R)R.stn=.01;s.stn=.001;if(!RMO)A.shakeJar(5*K,.45);const Y=F.lay(g);for(let k=0;k<14;k++)F.leaf(s,Y.x0+(Math.random()-.5)*100*Y.Q,Y.rim-(30+Math.random()*45)*Y.Q,0);}
  if(n==='hnew'){for(const f of o.f||[]){s.ab.push({k:f[3],u:1,r:f[2],l:f[4]});const R=s.rt[f[3]];if(R&&R.tg){R.hold=1.1;R.trn=0;}}}}
};
if(FXS.B_queen&&FXS.B_queen.EVS)FXS.B_queen.EVS.push('hgrab','hnew');
if(typeof OVY!=='undefined')OVY.helix=26; /* the map row the game over picture starts at */
if(typeof SFX!=='undefined')Object.assign(SFX,{
 hxgrab(){tone(120,.34,{type:'sawtooth',vol:.07,slide:.62});tone(178,.22,{type:'triangle',vol:.09,at:.05,slide:.7});[0,.07,.13,.2].forEach((t,i)=>noise(.035,{vol:.09-i*.015,type:'bandpass',f:900-i*140,q:5,at:t}));}, /* old wood creaking as a root closes */
 hxdrink(n){for(let i=0;i<Math.min(4,n||1);i++){tone(150+i*34,.16,{vol:.17,slide:2.1,at:i*.13});noise(.05,{vol:.05,type:'bandpass',f:500+i*120,q:4,at:i*.13+.1});}}, /* a gulp for each root that drinks, rising */
 hxtear(){noise(.09,{vol:.2,type:'bandpass',f:2300,f2:700,q:1.4});tone(330,.1,{type:'square',vol:.06,slide:.4});tone(196,.24,{type:'triangle',vol:.1,at:.06,slide:.6});}, /* a root snaps */
 hxzap(){[0,.05,.1].forEach(t=>noise(.03,{vol:.12,type:'highpass',f:4200,at:t}));tone(980,.16,{type:'square',vol:.05,slide:.3});},
 hxstun(){tone(92,.5,{vol:.28,slide:.5});noise(.22,{vol:.16,type:'lowpass',f:700});[392,370,349].forEach((f,i)=>tone(f,.24,{type:'triangle',vol:.07,at:.2+i*.16,slide:.94}));}, /* stone knocks through her, then she droops */
 hxnew(){tone(98,.9,{type:'sawtooth',vol:.06,slide:2});[294,370,440,587,740,880].forEach((f,i)=>tone(f,.5,{type:'triangle',vol:.08,at:.5+i*.08}));noise(.8,{vol:.05,type:'highpass',f:3500,at:.6});}, /* she swells, then bursts into flower */
 hxwin(){tone(73,2.2,{type:'sawtooth',vol:.09,slide:1.5});[147,175,220,262,311,349].forEach((f,i)=>tone(f,1.4-i*.12,{type:'triangle',vol:.08,at:.25+i*.3,slide:1.02}));noise(2.6,{vol:.05,type:'bandpass',f:600,f2:2600,q:.8,at:.2});}}); /* the jar is overgrown: a diminished swell */
if(typeof HAP!=='undefined')Object.assign(HAP,{hxgrab:18,hxtear:[12,20,25],hxstun:[50,40,50],hxnew:[30,60,80],hxwin:[60,60,60,60,200]});
/* ---------- Helix's map (art/maps/helix-map.js, 21 Dec 2026): a dead hillside on Mount Ida at dusk. Helice, the willow nymph, nursed the infant Zeus here in the
 Idaean Cave, so the cave's mouth opens in the cliff of the top terrace, with a little altar. The whole slope is grey and dry: dead olive trees, a dry stream bed,
 broken and fallen marble columns, a dry lion's-head spring, cracked earth, and Amalthea's goat (the goat who fed Zeus) on a rock, chewing.
 Only round the boss stop does any life show: green shoots ring the cracked ground where the willow waits.
 Helix rises out of that ground at the boss stop, drawn by her own jar scene (FXS.B_helix) at four sevenths of her jar size (q 7), the way Bleak Night's
 moon is shrunk (q 7): she is as big as the Kraken in her jar and would not fit the map whole. On the map she is still nearly dead (a few buds), her DNA branches turning slowly. Her roots stay in her jar.
 Dust drifts and wraps, willow seeds float across on their fluff and wrap, the goat chews on a whole 2 s cycle and blinks every 5 s: nothing visibly restarts. ---------- */
if(typeof MPF!=='undefined')MPF.helix=()=>{const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,sprs,sky,ridge,terraces,wall,lane,signs,boss,rock,drift,deadTree,mist}=MK;
const C={sky:['#2e2c38','#36333f','#3e3a46','#48434e','#534d56','#5e575e','#6a6266','#766d6c','#827870'],
 mtn:['#5a5866','#4c4a58','#3e3c4a','#302e3c','#24222e'],snow:['#d8d4dc','#aaa6b4'],
 g1:['#7a7262','#6a6254','#5a5348','#4a443c','#3c3730'],g2:['#726a5a','#625a4e','#524b42','#433d36','#36312c'],g3:['#6a6254','#5a5348','#4a443c','#3c3730','#2e2a26'],
 stone:['#9a9488','#827c72','#6a645c','#544f48','#3e3a36'],path:['#a89c84','#928670','#7c715e','#665d4e','#504940'],
 marble:['#f0ece4','#d8d2c8','#b8b2a8','#8e8a82','#646058'],olive:['#7a6e62','#625850','#4c443e','#383230','#26221e'],
 crack:'#2a2622',shoot:['#9ad860','#5aa040','#3a7a2a'],goat:['#e8e2d6','#c8c0b2','#9a9284','#5e574e','#2e2a26'],horn:['#a89878','#6e6450'],
 dust:['#9a9284','#7a7266'],seed:['#fff8f0','#d8d4cc','#6a4a2a'],cave:['#141016','#0a080c'],cloth:['#5a8a3a','#467030','#335424','#203a18']};
const sp=sprs(),KO='#140b0e',dk=f=>(...a)=>{MK.setK(KO);try{return f(...a);}finally{MK.setK();}};
/* a marble column, standing (h tall, broken at the top) or fallen (lying w long) */
function column(G,x,y,h,brk){ob(G);for(let j=0;j<h;j++){const cut=j>h-3?Math.round(hs(j,x)*2*brk):0;for(let i=-2;i<=2-cut;i++)px(G,x+i,y-j,i===-2?C.marble[1]:i===2?C.marble[3]:i===0?C.marble[2]:C.marble[0]);}
 rect(G,x-3,y,7,1,C.marble[2]);rect(G,x-3,y+1,7,1,C.marble[3]);if(!brk){rect(G,x-3,y-h,7,1,C.marble[1]);rect(G,x-2,y-h-1,5,1,C.marble[0]);}ol(G);}
function fallen(G,x,y,w){ob(G);rect(G,x,y-3,w,4,(i,j)=>j===0?C.marble[0]:j===3?C.marble[3]:i%5===2?C.marble[2]:C.marble[1]);rect(G,x+w,y-4,2,6,(i,j)=>j===0?C.marble[1]:C.marble[2]);ol(G);}
/* a dead olive: a short gnarled trunk and twisted bare limbs */
function olive(G,x,y,h){deadTree(G,x,y,h,C.olive,{sd:x*3+y,lean:hs(x,y)-.5});}
/* cracked earth: a few dark zigzag splits */
function cracks(G,x,y,n){for(let k=0;k<n;k++){let X=x+Math.round((hs(k,x)-.5)*10),Y=y+Math.round((hs(k,y)-.5)*4);for(let s=0;s<5;s++){if(mpd(X,Y)>3)px(G,X,Y,C.crack);X+=hs(k,s)>.5?1:-1;Y+=s%2;}}}
/* the dry spring: a stone basin with a lion's head on a slab */
function spring(G,x,y){ob(G);rect(G,x,y-10,7,10,(i,j)=>i===0?C.stone[1]:i===6?C.stone[3]:j===0?C.stone[0]:C.stone[2]);ol(G);ob(G);ball(G,x+3,y-6,2,2,C.stone);px(G,x+3,y-5,C.crack);ol(G);
 ob(G);rect(G,x-3,y-2,13,3,(i,j)=>j===0?C.stone[0]:i===0||i===12?C.stone[3]:j===2?C.stone[4]:C.stone[2]);ol(G);rect(G,x-2,y-1,11,1,'#4a443c');}
/* the Idaean Cave: a dark mouth in the cliff, an altar stone in front */
function cave(G,x,y){ob(G);ball(G,x,y-6,13,9,C.stone);ol(G);for(let j=-9;j<=0;j++)for(let i=-6;i<=6;i++){const u=i/6,v=(j+9)/9;if(u*u+(1-v)*(1-v)*.9>1)continue;px(G,x+i,y-1+j,v>.75?C.cave[0]:C.cave[1]);}
 ob(G);rect(G,x-3,y,7,3,(i,j)=>j===0?C.marble[0]:i===0?C.marble[1]:C.marble[2]);ol(G);px(G,x,y-1,'#c8a040');}
const world=dk(function(){const G=cg();
 sky(G,C.sky,{pw:1.1,lx:70,ly:12,lr:20,la:.9});
 /* Mount Ida behind, snow on its crown */
 ridge(G,x=>12+9*Math.exp(-(((x-66)/18)**2))+Math.sin(x/9)*1.4+Math.sin(x/3.5)*.5,C.mtn,{lit:1,dn:1});
 for(let x=54;x<80;x++){const top=Math.round(mT(x)-12-9*Math.exp(-(((x-66)/18)**2))-Math.sin(x/9)*1.4-Math.sin(x/3.5)*.5);for(let j=0;j<3-Math.abs(x-66)/6;j++)px(G,x,top+j,C.snow[j?1:0]);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5,tint:(x,y,z,col,v,d)=>{
  /* round the boss stop the dead grass turns green, ragged, as her roots drink */
  if(z===5){const f=1-Math.hypot((x-48)/26,(y-146)/12);if(f>0&&by(x,y)<f*1.6)return f>.55?C.shoot[1]:C.shoot[2];}
  if(hs(Math.floor(x/2),Math.floor(y/2)*7)>.95&&mpd(x,y)>3)return C.crack;return null;}});
 wall(G,2,C.stone,{st:'block',moss:[C.olive[2],C.stone[3]]});wall(G,4,C.stone,{st:'stone',moss:[C.olive[2],C.shoot[2]]});
 lane(G,{p:C.path,f:C.stone,st:'stone'});
 /* the top terrace: the cave, its altar, dead olives, a column */
 cave(G,72,50);olive(G,10,52,16);olive(G,88,46,12);column(G,58,52,12,1);fallen(G,34,52,10);cracks(G,20,46,3);
 /* the middle terrace: the dry spring, a fallen column, more dead olives, the goat's rock (the goat is drawn in fx) */
 spring(G,78,98);fallen(G,10,98,12);column(G,90,96,16,1);olive(G,62,96,14);rock(G,54,82,5,3,C.stone,C.olive[2]);cracks(G,40,94,4);cracks(G,70,84,2);
 /* the floor: a column still standing either side of her ground, dead shrubs, cracks */
 column(G,8,150,20,0);column(G,90,146,14,1);olive(G,18,124,12);olive(G,82,124,10);cracks(G,30,132,3);cracks(G,66,136,3);rock(G,6,124,4,3,C.stone,C.olive[2]);
 /* fresh green shoots round her stop */
 for(let k=0;k<18;k++){const a=k/18*Math.PI*2,x=Math.round(48+Math.cos(a)*(16+hs(k,2)*8)),y=Math.round(146+Math.sin(a)*(5+hs(k,3)*3));if(mpd(x,y)<3)continue;px(G,x,y,C.shoot[0]);px(G,x,y+1,C.shoot[2]);if(hs(k,5)>.5)px(G,x+1,y,C.shoot[1]);}
 return MK.cv(G);});
const fore=dk(function(){const G=cg();olive(G,2,166,14);rock(G,94,164,4,3,C.stone,C.olive[2]);return MK.cv(G);});
const sign=dk(signs({post:C.olive,board:C.olive,cloth:C.cloth,
 orn:G=>{for(let i=0;i<4;i++)px(G,12+i,1+(i%2),C.shoot[i%2]);},
 born:G=>{px(G,16,3,C.marble[0]);px(G,17,4,C.marble[2]);px(G,16,5,C.marble[0]);}}));
/* Helix at the boss stop: captured from her jar scene at four sevenths size, nearly dead; she rises out of the ground */
const tree=boss({id:'B_helix',box:[-18,-28,136,126],at:[9,83],q:7,lay:['back'],n:72,hx:48,t0:3.6,z:138,lv:()=>({lf:.12,nr:2,ro:[null,null]}),enc:{k:'rise',dur:2.4,clip:()=>146},ol:'#140b0e'});
/* Amalthea's goat on its rock: chews on a whole 2 s cycle, blinks every 5 s */
const GT=[['....hh..','...hgg..','.gggggg.','gggggggf','.g.g..g.','.g.g..g.'],['....hh..','...hgg..','.gggggg.','gggggggf','.g.g..g.','.g..g.g.']];
const SEEDS=Array.from({length:5},(_,i)=>[hs(i,3),20+hs(i,4)*90,.8+hs(i,5)*.8]);
MAPS.helix={world,fore,sign,
 fx(b,t,P,st){
  /* grey dust drifts across the dead slope and wraps */
  for(let k=0;k<8;k++){const x=drift(t,1.2+k%3*.4,1,k*13),y=Math.round(40+hs(k,1)*110+Math.sin(t*.8+k)*2),kk='hxd'+(k%2);b.push({k:kk,x,y,w:1,h:1,bk:1,cv:sp(kk,1,1,G=>px(G,0,0,C.dust[k%2]))});}
  /* the goat: head down chewing, then up; blinks */
  {const ch=Math.floor(t*2)%2,bl=(t%5)>4.8?1:0,kk='hxg'+ch+bl;b.push({k:kk,x:51,y:73,w:9,h:7,bk:1,cv:sp(kk,9,7,dk(G=>{ob(G);const g=GT[ch];for(let j=0;j<g.length;j++)for(let i=0;i<8;i++){const c=g[j][i];if(c==='.')continue;px(G,i,j+1,c==='h'?C.horn[0]:c==='f'?C.goat[1]:j===2?C.goat[0]:C.goat[1]);}
   px(G,6,2,bl?C.goat[2]:C.goat[4]);px(G,7,4+ch,C.goat[2]);ol(G);}))});}
  /* willow seeds float across on their fluff and wrap (they come from her) */
  SEEDS.forEach(([ph,y0,v],i)=>{const x=drift(t,v,3,ph*120),y=Math.round(y0+Math.sin(t*1.3+i)*3),kk='hxs';b.push({k:kk,x,y,w:3,h:3,cv:sp(kk,3,3,G=>{px(G,1,2,C.seed[2]);px(G,0,0,C.seed[0]);px(G,2,0,C.seed[0]);px(G,1,1,C.seed[1]);})});});
  b.push(tree.frame(t));}};};
})();
