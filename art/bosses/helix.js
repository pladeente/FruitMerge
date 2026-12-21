/* Overripe boss art: Helix (sprite core, 21 Dec 2026). From Dee's notebook sketch (art/bosses/helix-sketch.pdf). NOT wired into the game yet: see helix-notes.md.
   Helix is a willow, after Helice, the willow nymph who nursed Zeus (willow bark gave the world its first painkiller). A twisted trunk with a sleeping
   face in the bark, bare broken twigs on top and two great DNA double helices for branches, looping out over the side strips and down to the jar.
   It starts the jar dead and grey, and comes alive (buds, leaves, weeping fronds, catkins) as it drains the fruit its roots hold.
   Like the Kraken it is big (BSKYB.helix 1.1), so it is stamped into a cell grid each time it changes (life, twist, sway, face) and blitted at one
   pixel a cell, scaled up with smoothing off: it stays true pixel art on the boss grid. The scene only re-stamps it on a 12 fps clock.
   Exposes HLX: grid(w,h,ox,oy), clear(G), box(G), samples(pts), tree(G,o), root(G,S,o), coil(G,x,y,r,o), outline(G), paint(G,img), DNA, ramp, by, hs. */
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
 baseD:['#5a5a62','#7a7a84'],moss:['#1c3a12','#3a6a20','#6a9a34']};
const BASE={A:['#9a2a22','#e8483c'],T:['#1e5aa8','#3c8ae8'],G:['#a87a10','#f0c030'],C:['#6a2a9a','#b45ae0']},PAIR={A:'T',T:'A',G:'C',C:'G'},BK='ATGC';
const RH={};for(const k in RAMPS)RH[k]=RAMPS[k].map(hx);
/* a ramp mixed between two, cached in 16 steps, as packed colours */
const RC={};function ramp(a,b,u){const st=Math.round(cl(u,0,1)*16),k=a+'|'+(b||'')+'|'+st;let v=RC[k];if(v)return v;const A=RH[a],B=b?RH[b]:null;
 v=RC[k]=A.map((c,i)=>pk(B?mixA(c,B[Math.min(i,B.length-1)],st/16):c));return v;}
const C1={};const col=h=>typeof h==="number"?h:C1[h]||(C1[h]=pk(hx(h)));
const PUP=col('#0c1a06'),OUT=col('#140b0e'),OUTG=col('#0b2010'),EYEK=col('#0c0608'),MOUTHK=col('#080304');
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
function paint(G,img){const b=box(G);if(!b)return null;const D=new Uint32Array(img.data.buffer),{w,c}=G;
 for(let j=b[1];j<=b[3];j++){const a=j*w;for(let i=b[0];i<=b[2];i++)D[a+i]=c[a+i];}return b;}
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
const TWIG=[[[.2,-42,6.6],[.6,-53,4.9],[-.6,-62,3.7],[.8,-70,2.7],[-.2,-77,1.8],[.6,-82,1.1]],
 [[-.4,-61,2.7],[-6,-66,2.1],[-13,-70,1.6],[-18,-70,1.2],[-21.5,-68,.8]],[[-13,-70,1.3],[-15,-76,1],[-14,-80,.7]],
 [[.6,-68,2.3],[6,-73,1.8],[9,-79,1.3],[8,-83,.8]],[[.8,-55,2.5],[7,-59,1.9],[12,-58,1.4],[15.5,-60,.9]],
 [[-2,-42,6.2],[-7,-50,5.2],[-12,-56,4.7]],[[2,-42,6.2],[7,-50,5.2],[12,-56,4.7]]];
/* the trunk's middle and half width at row y (cells above the foot are negative) */
const tcx=y=>1.3*Math.sin(y*.075),thw=y=>y>-9?11+8.5*Math.exp(y/2.6):11-(-y-9)*.045;
const EY=-38,MY=-31; /* the eyes' and the mouth's rows */
/* ids: 10 and 12 the left DNA's back and front strands, 20 and 22 the right's, 50 all the wood, 210 leaves, 220 fronds, 230 rungs (200+ are soft: no dark line) */
function tree(G,o){o=Object.assign({life:0,tw:0,t:0,lid:1,lx:0,ly:0,brow:0,mouth:'line',eye:null,aut:0,fall:0,unzip:0,sway:1,bloom:0,stone:0,clip:null,dna:1,wilt:0},o);
 const life=o.life,lv=life*(1-o.wilt*.6),bark=ramp('barkD','barkA',lv),moss=ramp('moss');
 const clipOK=j=>o.clip==null||j<=o.clip;
 /* ---- the DNA branches ---- */
 for(const sx of[-1,1]){const S=dnaS(sx),base=sx<0?10:20,wa=ramp('wandD','wandA',lv),sp=ramp('sapD','sapA',lv),per=21,gy=ramp('baseD');
  const st=[],rungs=[];let lastR=-9,m=0;const sh=o.dna;
  for(const q of S){if(q.s>sh)break;const r=(5.8-2.6*q.s)*(q.s>.93?cl((1-q.s)/.07,0,1)*.7+.3:1),ph=q.L/per*Math.PI*2+o.tw*sx,sn=Math.sin(ph),cs=Math.cos(ph),nx=-q.ty,ny=q.tx;
   for(const a of[0,1]){const sg=a?-1:1;st.push({x:q.x+nx*r*sn*sg,y:q.y+ny*r*sn*sg,z:cs*sg,a,s:q.s});}
   if(q.L-lastR>=2.1){lastR=q.L;m++;rungs.push({q,r,sn,cs,m,nx,ny});}}
  const sR=q=>1.2-.3*q.s;
  const stamp=(p,id)=>{const R=p.a?sp:wa,rr=sR(p);disc(G,p.x,p.y,rr,(i,j,dx,dy)=>{if(!clipOK(j))return 0;const d=(-.6*dx-.8*dy)/rr;return R[cl(Math.round(1.2+1.1*d+p.z*.9),0,3)];},id);};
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
     if(hs(i>>1,j)>.9)s=Math.max(0,s-1);return bark[s];},id);}}}
 /* leaves and catkins on the twigs */
 for(let n=0;n<5;n++){const P=TWIG[n];for(let k=0;k+1<P.length;k++){const a=P[k],b=P[k+1];for(let q=1;q<=3;q++){const u=q/4,x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u,h=hs(n*9+k*3+q,2),g=cl((life-(.15+h*.3))/.2,0,1);if(g<=0||o.fall>h)continue;
   const au=o.aut>hs(n*9+k,q)?1:0,L=au?ramp('aut'):ramp('leaf'),sd=h>.5?1:-1,r=a[2]+(b[2]-a[2])*u+.6;
   if(g<.5){put(G,x+sd*r,y,L[3],210);continue;}put(G,x+sd*r,y,L[2],210);put(G,x+sd*(r+1),y+1,L[3],210);put(G,x+sd*(r+1.5),y+2,L[1],210);
   if(life>.72&&h>.55&&!au){const C=ramp('cat');put(G,x-sd*r,y+1,C[2],211);put(G,x-sd*r,y+2,C[1],211);}}}}
 /* ---- the trunk: twisted grain that spirals round it (a helix), cracks while it is dead, moss as it lives ---- */
 const top=-47;for(let j=Math.floor(top);j<=3;j++){if(!clipOK(j))continue;const cx=tcx(j),hw=thw(j)-(j<-42?(j+42)*-.9:0);if(hw<=0)continue;
  for(let i=Math.floor(cx-hw);i<=Math.ceil(cx+hw);i++){const n=(i+.5-cx)/hw;if(Math.abs(n)>1)continue;const w=Math.sqrt(1-n*n),v=.18+.6*w-.28*n;let s=band(v,i,j,5,.06);
   const gr=((j*.13+Math.asin(n)/Math.PI*1.6)%1+1)%1;if(gr<.09)s=Math.max(0,s-2);else if(gr<.17)s=Math.min(4,s+1);
   let c=bark[s];if(life<.4&&hs(i,j*3+1)>.975-(.4-life)*.03)c=bark[0];
   if(life>.45&&j>-12&&hs(i*3,j)>.86-(life-.45)*.25&&gr<.3)c=moss[s>2?2:s>1?1:0];
   put(G,i,j,c,50);}}
 /* the root flare at its foot, each side */
 /* cracks: three splits down the dead bark, healed as it lives */
 if(life<.55){const CR=[[[-6,-13],[-5,-18],[-6.5,-23],[-5.5,-28]],[[6,-4],[5,-10],[6.5,-15]],[[1,-46],[2,-43],[1,-41]],[[-8,-30],[-7,-34]]];
  for(const P of CR)for(let k=0;k+1<P.length;k++){const a=P[k],b=P[k+1],N=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*1.6);for(let q=0;q<=N;q++){const u=q/N;if(hs(k,q)<life/.55)continue;put(G,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,bark[0],50);}}}
 /* ---- the face: a sleeping nymph in the bark ---- */
 face(G,o,bark,lv);
 /* ---- weeping fronds: long strands of leaves hanging from the DNA arches and the twigs, swaying; they grow as it lives ---- */
 const L=ramp('leaf'),AU=ramp('aut'),CT=ramp('cat'),WI=ramp('wilt');
 let fi=0;for(const sx of[-1,1]){const S=dnaS(sx);for(let k=0;k<10;k++){const s=.05+k*.042,q=S[Math.min(S.length-1,Math.round(s*(S.length-1)))];frond(G,q.x,q.y+3.2,sx,fi++,o,L,AU,CT,WI);}}
 for(const[x,y]of[[-18,-70],[15.5,-60],[-21.5,-68]])frond(G,x,y+1,x<0?-1:1,fi++,o,L,AU,CT,WI);}
function frond(G,ax,ay,sx,n,o,L,AU,CT,WI){const h=hs(n,4),maxL=Math.min(58,(-16)-ay)*(.72+.28*h),g=cl((o.life-.2-h*.16)/.42,0,1),len=Math.floor(maxL*g*(1-o.fall*(.6+.4*hs(n,9))));if(len<2)return;
 const A=(1.8+1.2*h)*o.sway,ph=h*6.28;let px=null;
 for(let j=0;j<=len;j++){const u=j/len,x=ax+A*Math.pow(j/40,1.35)*Math.sin(o.t*1.25+ph+j*.07),y=ay+j;if(o.clip!=null&&y>o.clip)break;
  const au=o.aut>hs(n*31+j,1)*.9+.05,R=au?AU:o.wilt>.3?WI:L,xi=Math.round(x);
  /* the stem, with a one-cell step where the sway moves it so it never breaks */
  if(px!=null&&Math.abs(xi-px)>1)put(G,(xi+px)/2,y-.5,R[1],220);put(G,xi,y,R[u>.85?2:1],220);px=xi;
  /* narrow leaves either side, every row, lighter on the lit (left) side */
  const e=hs(n*13+j,5);if(e<.82)put(G,xi-1,y,R[e<.4?3:2],221);if(e>.18)put(G,xi+1,y,R[e>.6?2:1],221);if(j%5===2&&e>.5&&j<len-2)put(G,xi+(e>.75?2:-2),y+1,R[3],221);
  /* catkins: soft yellow tails, once it is in flower */
  if(o.life>.7&&!au&&j%7===4&&hs(n,j)>.35){put(G,xi+(e>.5?1:-1),y+1,CT[2],222);put(G,xi+(e>.5?1:-1),y+2,CT[1],222);put(G,xi+(e>.5?1:-1),y,CT[3],222);}}}
/* the face. Its features are cut in the bark: hand-placed cells, one shape per state, so nothing ever slides between cells */
function face(G,o,bark,lv){const cx=Math.round(tcx(EY)),ey=EY,E=o.life>.02?ramp('eyeD','eye',Math.min(1,o.life*1.5+o.bloom)):ramp('eyeD'),put2=(i,j,c)=>{if(o.clip==null||j<=o.clip)put(G,i,j,c,50);};
 const kind=o.eye||(o.lid>=.85?'shut':o.lid>=.55?'half':o.lid>=.2?'open':'wide'),lx=cl(Math.round(o.lx),-1,1),ly=cl(Math.round(o.ly),0,1);
 for(const sd of[-1,1]){const ex=cx+sd*5;
  /* the brow: a ridge of light bark over a dark fold; brow>0 slants it down to the nose (hungry), brow<0 lifts the inner end (sad or sleepy) */
  for(let k=-3;k<=3;k++){const inn=k*sd<0,dy=Math.round(o.brow*(inn?1:-.4)*(Math.abs(k)/3));put2(ex+k,ey-4+dy,bark[4]);put2(ex+k,ey-3+dy,bark[1]);}
  if(kind==='shut'){ /* asleep: a soft downward curve with lashes */
   for(const[i,j]of[[-3,-1],[-2,0],[-1,0],[0,0],[1,0],[2,0],[3,-1]])put2(ex+i,ey+j,EYEK);put2(ex-2,ey+1,bark[1]);put2(ex,ey+1,bark[1]);put2(ex+2,ey+1,bark[1]);continue;}
  if(kind==='squeeze'){ /* stunned: squeezed shut, > < */
   for(const[i,j]of[[-2,-2],[-1,-1],[0,0],[1,0],[-1,1],[-2,2]])put2(ex+i*-sd,ey+j,EYEK);continue;}
  if(kind==='half'){ /* drowsy or content: a heavy lid over a sliver of glow */
   for(let k=-3;k<=3;k++)put2(ex+k,ey-1,EYEK);for(let k=-2;k<=2;k++)put2(ex+k,ey,k===lx?PUP:E[2]);put2(ex-3,ey,EYEK);put2(ex+3,ey,EYEK);for(let k=-2;k<=2;k++)put2(ex+k,ey+1,EYEK);continue;}
  const wide=kind==='wide',r0=wide?-2:-1;
  for(let k=-2;k<=2;k++)put2(ex+k,ey+r0-1,EYEK);
  for(let j=r0;j<=0;j++){put2(ex-3,ey+j,EYEK);put2(ex+3,ey+j,EYEK);for(let k=-2;k<=2;k++)put2(ex+k,ey+j,E[j===r0?3:2]);}
  for(let k=-2;k<=2;k++)put2(ex+k,ey+1,EYEK);
  /* the pupil, a slit that follows your fruit, and a glint beside it */
  for(let j=(wide?r0+1:r0);j<=0;j++)put2(ex+lx,ey+j-(ly&&!wide?0:0),PUP);if(wide)put2(ex+lx,ey+r0,E[1]);put2(ex+lx+(lx>0?-1:1),ey+r0,E[3]);}
 /* the nose: a faint ridge */
 put2(cx,ey-1,bark[3]);put2(cx,ey,bark[3]);put2(cx,ey+1,bark[3]);put2(cx,ey+2,bark[2]);put2(cx-1,ey+3,bark[1]);put2(cx+1,ey+3,bark[1]);
 /* the mouth: a split in the bark */
 const my=MY,M=o.mouth,glow=col(o.life>.3?'#4e9020':'#3c3c34');
 if(M==='open'){for(let k=-2;k<=2;k++){put2(cx+k,my-1,MOUTHK);put2(cx+k,my+2,MOUTHK);}for(let j=0;j<=1;j++){put2(cx-3,my+j,MOUTHK);put2(cx+3,my+j,MOUTHK);for(let k=-2;k<=2;k++)put2(cx+k,my+j,j?MOUTHK:Math.abs(k)<2?glow:MOUTHK);}}
 else if(M==='smile'){for(let k=-3;k<=3;k++)put2(cx+k,my+(Math.abs(k)===3?-1:0),MOUTHK);put2(cx-4,my-1,bark[1]);put2(cx+4,my-1,bark[1]);put2(cx,my+1,bark[3]);}
 else if(M==='frown'){for(let k=-3;k<=3;k++)put2(cx+k,my+(Math.abs(k)===3?1:0),MOUTHK);}
 else if(M==='wobble'){for(let k=-3;k<=3;k++)put2(cx+k,my+(k%2?1:0),MOUTHK);}
 else{for(let k=-2;k<=2;k++)put2(cx+k,my,MOUTHK);put2(cx-3,my,bark[1]);put2(cx+3,my,bark[1]);}}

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

const HLX={grid,clear,box,put,idAt,samples,tree,root,coil,outline,paint,ramp,col,by,hs,DNA,dnaS,TWIG,tcx,thw,EY,MY,RAMPS};
if(typeof module!=="undefined")module.exports=HLX;GL.HLX=HLX;
})(typeof window!=='undefined'?window:globalThis);
