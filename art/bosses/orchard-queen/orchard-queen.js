/* The Orchard Queen as War: her head, drawn by Duet (25 Dec 2026). Art only. Needs NBK (boss-maestro.js).
   One cell = one boss cell (4 px). x 0 = the middle of her face, y 0 = the line under the score panel (hb in her scene's lay), y grows down. */
(function(root){
const K=NBK,{grid,part,put,ell,poly,cap,chain,line,bake,hs}=K,cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,u)=>a+(b-a)*u;
/* four skins: g the living tree, r phase 2 (charred, embers in the cracks), a beaten, the fire going out, d dead wood */
const SK={
 g:{ol:'#1a0c14',B:['#331a12','#5c361e','#87552f','#b37a43','#dba968'],v:'#12060c',lp:['#5c0f2c','#9c1f45','#d4406a'],t:['#b98a52','#f0d79c','#fff6d4'],L:['#123f22','#24702c','#4fa637','#94d653'],bl:['#c22e6e','#ff86b4','#fff0f6'],E:['#7a2a08','#e8830c','#ffd23c','#fffbd8'],th:['#4a0f10','#a3280f','#f07a18'],ap:['#a85e00','#f2b01e','#ffe169','#fffbe0']},
 r:{ol:'#14060a',B:['#1f0b0c','#43181a','#6b2c22','#97462a','#cf7238'],v:'#0c0306',lp:['#4a0818','#8e1626','#e23a2a'],t:['#a8683c','#f2c98a','#fff2cc'],L:['#5a100e','#a82414','#e4551a','#ffab3a'],bl:['#8e1626','#ff5a2a','#ffd890'],E:['#7a0a14','#f02a1c','#ff9a2a','#fff6c8'],th:['#6a0c10','#e23a12','#ffc040'],ap:['#a85e00','#f2b01e','#ffe169','#fffbe0'],hot:['#d62a10','#ff8420','#ffe07a']},
 d:{fc:'#d4cec8',ol:'#17131c',B:['#2a2530','#474050','#6a6270','#8f8790','#b5adb0'],v:'#141018',lp:['#3a343f','#575060','#77707a'],t:['#77707a','#b0a8a8','#d4cec8'],L:['#33303a','#4d4954','#6d6870','#8f8a8c'],bl:['#6a6270','#8f8790','#b5adb0'],E:['#2a2530','#474050','#6a6270','#8f8790'],th:['#1c1720','#2a2530','#474050'],ap:['#a85e00','#f2b01e','#ffe169','#fffbe0']}};
const P=(G,S,fn)=>part(G,fn,{ol:S.ol});
/* draw one half and its mirror: f(s,Q) with s = -1 left (lit), 1 right (shaded); Q flips a list of points */
const two=f=>{for(const s of[-1,1])f(s,pts=>pts.map(([x,y,...r])=>[x*s,y,...r]));};

/* ---- the mane: big pointed leaves thrown back off her face, three rows, dark at the back ---- */
const LEAF=[ /* row, x, y of the root, angle out from straight up (deg), length, half width */
 [0,14,-6,38,20,5],[0,21,-2,62,22,5.5],[0,25,5,84,23,5.5],[0,26,13,104,23,5.5],[0,25,20,124,22,5.5],[0,21,27,142,21,5],[0,15,33,156,18,4.5],
 [1,18,-3,52,16,4.5],[1,23,2,74,18,5],[1,25,10,95,18,5],[1,25,17,114,18,5],[1,22,24,134,17,4.6],[1,17,30,150,15,4]];
function mane(G,S,sw=0,fl=0){const R=S.L;for(const row of[0,1])two(s=>{LEAF.forEach((q,k)=>{if(q[0]!==row)return;const a=(q[3]+(sw&&(k+sw)%3===0?3:0)-fl*9)*Math.PI/180,L=q[4]+fl*2+(sw&&(k+sw)%3===1?1:0),w=q[5],dx=Math.sin(a)*s,dy=-Math.cos(a),nx=-dy,ny=dx,at=(u,v)=>[q[1]*s+dx*L*u+nx*v*s,q[2]+dy*L*u+ny*v*s];
  /* the blade bends down a little at its tip */const bend=u=>u*u*3;P(G,S,G=>{poly(G,[[0,-w*.5],[.28,-w],[.62,-w*.78],[1,0],[.62,w*.78],[.28,w],[0,w*.5]].map(([u,v])=>{const p=at(u,v);return[p[0],p[1]+bend(u)];}),(i,j)=>{const px=i+.5-q[1]*s,py=j+.5-q[2],u=(px*dx+py*dy)/L,v=(px*nx+(py-bend(u))*ny)*s;if(Math.abs(v)<.55&&u<.86)return R[row?1:0];const up=v*(s<0?1:1)<0;return row?(up?R[s<0?3:2]:R[s<0?2:1]):(up?R[s<0?2:1]:R[s<0?1:0]);});});});});
 /* blossom where the rows meet */for(const[x,y]of[[35,19],[26,34],[-36,16],[-28,33]])flower(G,S,x,y);}
function flower(G,S,x,y,big){const B=S.bl;P(G,S,G=>{for(const[a,b]of[[0,-1],[-1,0],[1,0],[0,1]])put(G,x+a,y+b,B[a+b<0?2:1]);put(G,x-1,y-1,B[1]);put(G,x+1,y+1,B[0]);if(big){for(const[a,b]of[[0,-2],[-2,0],[2,0],[0,2]])put(G,x+a,y+b,B[1]);put(G,x+1,y-1,B[1]);put(G,x-1,y+1,B[1]);}put(G,x,y,S.fc||S.ap[2]);});}

/* ---- her two horns of gnarled branch, forked, blossom on the twigs ---- */
function horns(G,S){const B=S.B;two((s,Q)=>{for(const c of[[[30,5,1.7],[36,13,1],[37,16,.5]],[[27,3,1.8],[30,-6,1.2],[28,-13,.6]],[[38,4,1.6],[41,-5,1.1],[39,-12,.5]],[[42,3,1.5],[49,8,1],[51,12,.5]]])P(G,S,G=>chain(G,Q(c),(i,j,t,n)=>B[(n*s*(c[1][1]<0?-1:1)>0?3:2)-(s>0?1:0)]));
 P(G,S,G=>chain(G,Q([[17,0,5],[27,4,4.4],[37,4,3.3],[46,-1,2.4],[52,-8,1.5],[53,-15,.6]]),(i,j,t,n)=>{const m=s<0?n:-n,k=m>.45?4:m>-.1?3:m>-.6?2:1,ring=((t*7+.1*m)%1)<.13;return B[Math.max(0,(ring?k-1:k)-(s>0?1:0))];}));
 for(const[x,y]of[[28,-14],[39,-13],[52,12]])flower(G,S,s>0?x:-1-x,y,1);});}

/* ---- the crown: a woven circlet, thorn spikes, the golden apple in the middle ---- */
function crown(G,S,o={}){const B=S.B;for(const[x,h,w]of[[0,22,2.6],[-7,18,2.2],[7,18,2.2],[-13,13,1.9],[13,13,1.9]])P(G,S,G=>chain(G,[[x,-4,w],[x*1.12,-h*.55,w*.72],[x*1.3+(x?Math.sign(x)*1:0),-h,.5]],(i,j,t,n)=>B[n>.2?1:n>-.5?2:3]));
 P(G,S,G=>{for(let i=-19;i<19;i++){const u=(i+.5)/19,y=Math.round(-6+u*u*5);for(let d=0;d<4;d++)put(G,i,y+d,B[((i+d*2)%6+6)%6<2?1:d===0?4:d<2?3:2]);}});
 for(const x of[-15,-9,8,14]){const u=x/19;flower(G,S,x,Math.round(-5+u*u*5),1);}
 if(!o.noAp)apple(G,S,0,0);}
function apple(G,S,x,y){const A=S.ap;P(G,S,G=>{[4,5,5,5,5,5,4,3].forEach((w,r)=>{for(let i=-w;i<w;i++){if(r===0&&(i===-1||i===0))continue;put(G,x+i,y-4+r,A[r>5||i>2+(r<3?1:0)?0:r<3&&i<-1&&i+r<0?2:1]);}});for(const[a,b]of[[-4,-3],[-4,-2],[-3,-3]])put(G,x+a,y+b,A[3]);});P(G,S,G=>{for(let b=-6;b<-3;b++)put(G,x,y+b,S.B[1]);});P(G,S,G=>{for(const[a,b,k]of[[1,-6,2],[2,-6,3],[3,-6,2],[1,-5,1],[2,-5,2]])put(G,x+a,y+b,S.L[k]);});}

/* ---- the face ---- */
const HF=[[0,-5],[13,-4],[20,1],[24,8],[26,15],[27,19],[24,24],[18.5,29.5],[16.5,34],[15,37],[0,38]];
const wd=j=>{for(let k=0;k+1<HF.length;k++){const[a,b]=HF[k],[c,d]=HF[k+1];if(j>=b&&j<=d&&d>b)return lp(a,c,(j-b)/(d-b));}return 13;};
/* the long wedges of grain: x at the top, slope, first row, last row */
const GR=[[8,.12,2,9],[15,.25,3,8],[21,-.1,22,27],[17,-.42,24,33],[6,.05,28,31]];
function bark(S,i,j,s){const x=Math.abs(i+.5),e=wd(j+.5)-x,B=S.B;for(const[x0,m,a,b]of GR)if(j>=a&&j<=b){const c=x0+(j-a)*m,h=Math.min(1.1,.5+Math.min(j-a,b-j)*.25);if(Math.abs(x-c)<h)return B[1];if(s<0&&x-c>=h&&x-c<h+1)return B[3];}
 return B[s<0?(e<2?4:e<4.5?3:2):(e<3?1:x<4?2:e<8?1:2)];}
/* her jaw, dy cells down from shut; it goes behind the upper face */
function jaw(G,S,dy=0){const B=S.B;P(G,S,G=>{for(let j=30;j<49;j++){const w=j<37?16.5-(j-30)*.12:j<43?lp(15.5,8.5,(j-37)/6):lp(8.5,2.5,Math.pow((j-43)/5,1.1));for(let a=0;a<w;a++)for(const s of[-1,1]){const e=w-a;put(G,s>0?a:-1-a,j+dy,B[s<0?(e<2?4:e<4?3:2):(e<3?1:2)]);}}});
 /* chin: a knot */P(G,S,G=>ell(G,0,45+dy,2.6,1.7,(i,j,u,v)=>B[u+v<-.4?4:u+v<.5?3:1]));}
/* the mouth: m 0 a clenched snarl, up to 9 a roar. Teeth are splinters of pale wood */
const MW=14,LIP=x=>x<3?31.4+x*.1:x<7?31.7-(x-3)*.22:30.8+Math.pow((x-7)/7,1.4)*5.6,LOW=(x,m)=>x<9?37+m:37+m-(x-9)*(.02+m*.085)+(x-9)*.13;
function mouth(G,S,m=0){if(m<0){P(G,S,G=>{for(let x=0;x<12;x++)for(const s of[0,1]){const y=Math.round(34+Math.pow(x/11,2)*1.6),i=s?x:-1-x;put(G,i,y-1,S.lp[x<9&&!s?2:1]);if(x<11)put(G,i,y-2,S.lp[s?1:2]);if(x<10){put(G,i,y+1,S.lp[1]);put(G,i,y+2,S.lp[0]);}put(G,i,y,S.v);}});return;}const T=S.t,top=[],bot=[];for(let x=0;x<=MW;x++){top[x]=Math.round(LIP(x+.5));bot[x]=Math.max(top[x]+1,Math.round(LOW(x+.5,m)));}
 /* the lips: berry red, rolled back off the teeth */P(G,S,G=>{for(let x=0;x<=MW+1;x++)for(const s of[0,1]){const X=Math.min(x,MW),i=s?x:-1-x,t=top[X]+(x>MW?1:0),b=bot[X];for(let j=t-2;j<=b+2;j++){if(x>MW&&(j<t-1||j>b+1))continue;put(G,i,j,j<t?S.lp[j===t-2&&!s?2:s?0:1]:S.lp[j>b+1?0:s?1:x<8&&j===b+1?2:1]);}}});
 /* inside: the dark, a furnace in her throat when it opens; then the fangs, lower ones first, each with its own dark edge */
 P(G,S,G=>{const roar=m>2,hm=(top[0]+bot[0])/2+1,H=(bot[0]-top[0])/2;for(let x=0;x<MW;x++)for(const s of[0,1])for(let j=top[x];j<=bot[x];j++){let c=S.v;if(roar){const r=Math.hypot((x+.5)/12.5,(j+.5-hm)/(H*1.02));c=r<.45?S.th[2]:r<.75?S.th[1]:r<1?S.th[0]:S.v;}put(G,s?x:-1-x,j,c);}
  const fang=(x0,w,h,up)=>{for(const g of[1,0])for(const s of[0,1])for(let a=-g;a<w+g;a++){const x=x0+a,X=x<0?-1-x:x;if(X>=MW)continue;const mid=(w-1)/2,n=Math.round((h+g*1.6)*(1-Math.abs(a-mid)/(w/2+.35+g)));for(let q=0;q<n;q++){const j=up?top[X]+q:bot[X]-q;if(j<top[X]||j>bot[X])continue;put(G,s?x:-1-x,j,g?S.v:T[Math.max(0,(up?2:1)-(a>mid?1:0)-(s&&up?1:0))]);}}};
  const U=roar?(m>5?[[-2,4,4],[2,5,8],[8,4,5]]:[[-2,4,4],[2,5,7],[8,4,4]]):[[-2,4,4],[2,5,6],[8,4,5]],D=roar?(m>5?[[-2,4,2],[2,4,5],[8,4,4]]:[[-2,4,2],[2,4,4],[8,4,3]]):[[0,2,2],[2,3,2],[6,3,3],[10,3,3]];
  for(const t of D)fang(...t,0);for(const t of U)fang(...t,1);});}
/* the nose: a hard wedge with wide nostrils */
function nose(G,S,f=0){const B=S.B;P(G,S,G=>{poly(G,[[-2,12],[2,12],[2,19],[5,24],[5.6,26.5],[2,28.5],[-2,28.5],[-5.6,26.5],[-5,24],[-2,19]],(i,j)=>i<-2?B[3]:i<0?B[4]:i<2?B[2]:B[1]);for(const s of[-1,1])for(const[a,b]of[[2,26],[3,26],[3,25],[4,25],...(f?[[2,25],[4,26]]:[])])put(G,s>0?a:-1-a,b,S.v);for(const[j]of[[15],[18]])for(let i=-2;i<2;i++)put(G,i,j,B[1]);});}
/* one eye: a slanted hollow and the fire in it. open 0 shut .. 2 wide, look -2..2, hot 1 = flaring */
const EY=[[4.5,17.5],[8,14.5],[15,11],[23.5,8],[24,12],[21.5,16.5],[17,19.5],[10,20.5],[5.5,19.5]];
function socket(G,S){two((s,Q)=>P(G,S,G=>poly(G,Q(EY),()=>S.v)));}
function eyes(G,S,o={}){const E=S.E,op=o.open==null?1:o.open,lk=o.look||0;if(op<=0){/* shut: a heavy bark lid, the lash line low */two((s,Q)=>{poly(G,Q(EY),(i,j,u,v)=>S.B[Math.max(0,(v<.3?1:2)+(s<0?1:0)-(((Math.abs(i+.5)*.5+j)%5)<1?1:0))]);for(let x=5;x<24;x++){const q=(x-5)/18,y=Math.round(19.4+Math.sin(q*Math.PI)*1.1-Math.pow(q,1.7)*6.4);for(let k=0;k<2;k++)put(G,s>0?x:-1-x,y+k,S.v);}});return;}
 two(s=>{for(let x=6;x<23;x++){const u=(x-6)/16,mid=17.6-u*5.2,h=(op>1?5:3.7)*Math.pow(Math.sin(Math.min(1,u*.88+.12)*Math.PI),.6),lid=mid-h*(op>1?1:.85),low=mid+h*.95;for(let j=Math.round(lid);j<=Math.round(low);j++){const d=Math.min(j-lid,low-j),e=Math.min(x-6,22-x);put(G,s>0?x:-1-x,j,E[d<.7||e<1?0:d<1.7||e<3?1:2]);}}
  /* the white heat follows your fruit, with a slit of dark in it */
  const cx=(s>0?14:-15)+lk*2+(s>0?-1:1)*0,cy=Math.round(17.6-((s>0?cx:-1-cx)-6)/16*5.2),r=op>1?3:2;for(let b=-r;b<=r;b++)for(let a=-2;a<=2;a++){if(Math.abs(a)+Math.abs(b)>r+1)continue;put(G,cx+a,cy+b,E[3]);}for(let b=-r;b<=r;b++)put(G,cx,cy+b,S.v);if(op<=1)put(G,cx+(s>0?0:0),cy-r,S.v);});
 if(o.hot)two(s=>{for(const[x,y,k]of[[25,6,2],[26,5,1],[27,4,1],[28,2,0],[25,8,1],[27,6,0],[24,5,1],[26,3,0],[29,1,0]])put(G,s>0?x:-1-x,y,E[k]);});}
/* the brows: two slabs of knotted bark crushed down into a V. up lifts them (cells), sad 1 = the anger gone */
function brows(G,S,o={}){const B=S.B,u=o.up||0;two((s,Q)=>{const T=o.sad?[[28,11],[25,6],[17,3],[8,4],[2,7],[3,11],[8,9],[17,8],[24,11]]:[[31,0],[25,1],[15,5.5],[7,10],[1.5,14],[2,19],[6,19.5],[13,15],[22,11],[29,8.5]];P(G,S,G=>poly(G,Q(T.map(([x,y])=>[x,y-u*(o.sad?1:lp(1,.5,x/30))])),(i,j,a,b)=>{const x=Math.abs(i+.5),top=o.sad?0:(x<7?14-(x-1.5)*.73:x<15?10-(x-7)*.56:x<25?5.5-(x-15)*.45:1)-u*lp(1,.5,x/30),d=o.sad?(b*9):j+.5-top;const kn=((x*1.0+j*.6)%8)<1.1;let k=d<2?4:d<5?3:2;if(kn)k--;return B[Math.max(0,k-(s>0?1:0))];}));});
 if(!o.sad)for(const[i,a,b]of[[-1,5,11],[0,5,11],[-4,3,7],[3,3,7]])for(let j=a;j<b;j++)put(G,i,j-u,B[0]);}
function plate(G,S){P(G,S,G=>poly(G,[...HF,...HF.slice().reverse().map(([x,y])=>[-x,y])],(i,j)=>bark(S,i,j,i<0?-1:1)));
 /* cheekbones, two smears of berry war paint on each */two((s,Q)=>P(G,S,G=>poly(G,Q([[9,23.5],[16,21.5],[23,17.5],[26.5,13.5],[27.5,19],[23.5,24.5],[16,27],[10.5,26]]),(i,j,a,b)=>{const x=Math.abs(i+.5),q=x+(j-20)*.75;return(q>12.5&&q<15.6)||(q>18&&q<21.4)?S.lp[s<0?2:1]:S.B[(b<.45?4:3)-(s>0?1:0)];})));}
/* thorn lashes off the outer corner of each eye */
function lash(G,S){two((s,Q)=>{for(const[a,b]of[[[23,12],[31,7.5]],[[22.5,14],[30.5,12]]])P(G,S,G=>cap(G,a[0]*s,a[1],1.3,b[0]*s,b[1],.4,()=>S.v));});}
/* the ember cracks of phase 2, p 0/1 the pulse */
const CRK=[[[-24,22],[-21,24],[-20,27],[-17,29]],[[22,23],[19,25],[19,28]],[[-12,1],[-10,4],[-11,7],[-8,9]],[[13,0],[12,3],[14,5]],[[-13,37],[-10,39],[-9,42]],[[9,37],[11,40]]];
function cracks(G,S,p,only){if(!S.hot)return;CRK.forEach((q,k)=>{if(only!=null&&k>=only)return;for(let n=0;n+1<q.length;n++)line(G,...q[n],...q[n+1],(i,j)=>S.hot[(i+j+p)%2?1:(p?2:0)]);});}
/* her layers, back to front, each baked on its own and kept. A pose is a handful of drawImage calls */
const LY={
 mane:(G,S,o)=>mane(G,S,o.sw||0,o.fl||0),horns,
 face:(G,S,o)=>{const m=o.m||0;jaw(G,S,Math.max(0,m));plate(G,S);mouth(G,S,m);nose(G,S,o.nf);socket(G,S);},
 eyes:(G,S,o)=>eyes(G,S,o),
 brows:(G,S,o)=>{brows(G,S,o);cracks(G,S,o.pu||0,o.ck);},crown};
const ZG={mane:[116,78,58,27],horns:[118,42,59,22],face:[60,70,30,8],eyes:[62,28,31,-2],brows:[70,58,35,8],crown:[46,40,23,30]};
const ORD=['mane','horns','face','eyes','brows','crown'];
function layer(k,o){const S=SK[o.sk||'g'],G=grid(...ZG[k]);G.ol=S.ol;LY[k](G,S,o);return bake(G);}
/* all of her on one grid (for the burn from one skin to the next, and pictures) */
function head(G,o={}){const S=SK[o.sk||'g'];G.ol=S.ol;for(const k of ORD)if(!(k==='mane'&&o.noMane))LY[k](G,S,o);return G;}
/* skin a turning into skin b (two whole heads in the same pose), n of 10: it spreads from the middle of her brow, or closes in from the edges, with a bright edge */
function turn(A,Bb,n,edge,inw){const G={...Bb,c:new Uint32Array(Bb.c.length)},q=n/10*86;for(let y=0;y<G.h;y++)for(let x=0;x<G.w;x++){const k=y*G.w+x,i=x-G.ox,j=y-G.oy;if(!A.c[k]&&!Bb.c[k])continue;let d=Math.hypot(i,(j-14)*1.25)+(hs(Math.floor(i/2),Math.floor(j/2))-.5)*9;if(inw)d=74-d;const e=q-d;G.c[k]=e<0?A.c[k]:e<2.2&&edge&&Bb.c[k]?K.ci(edge[e<.8?0:e<1.6?1:2]):Bb.c[k];}return bake(G);}
/* the leaves gone from her: n of 8 */
/* her dead face in two halves along a crack, sd -1 the left one, 1 the right */
const ZZ=j=>[0,1,2,1,0,-1,-2,-1][(((Math.floor(j/2))%8)+8)%8];
function half(A,sd){const G={...A,c:A.c.slice()},dk=K.ci(SK.d.v);for(let y=0;y<G.h;y++)for(let x=0;x<G.w;x++){const k=y*G.w+x,e=(x-G.ox-ZZ(y-G.oy))*sd;if(!G.c[k])continue;if(sd>0?e<0:e<=0)G.c[k]=0;else if(e<=(sd>0?0:1))G.c[k]=dk;}return bake(G);}
/* the crack before she parts, n of 4 down her face */
function rift(G,n){const q=-8+n/4*62;for(let j=-8;j<q;j++){put(G,ZZ(j),j,SK.d.v);put(G,ZZ(j)-1,j,SK.d.v);}}
function raw(k,o){const S=SK[o.sk||'g'],G=grid(...ZG[k]);G.ol=S.ol;LY[k](G,S,o);return G;}
function thin(A,n){const G={...A,c:A.c.slice()};for(let y=0;y<G.h;y++)for(let x=0;x<G.w;x++)if(hs(Math.floor((x-G.ox)/3)+7,Math.floor((y-G.oy)/3))<n/8)G.c[y*G.w+x]=0;return bake(G);}
root.OQN={SK,mane,horns,crown,apple,flower,jaw,mouth,nose,socket,eyes,brows,plate,cracks,layer,ORD,turn,raw,thin,half,rift,head,G:()=>{const G=grid(132,92,66,30);return G;}};
})(typeof window!=='undefined'?window:globalThis);
