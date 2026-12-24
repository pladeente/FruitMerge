/* Spawn, the cane toad (Dee's drawing, 24 Dec 2026): his drawing kit. Needs NBK (boss-maestro.js). One cell = one boss cell. Origin: the rim, under his middle.
   Parts are drawn whole into one grid, back to front. Dry warty ochre skin, pale mottled belly, the bony ridge over each eye that meets above the nose, gold eyes with a level pupil,
   the big gland behind each eye, more glands down his back (Dee), and lime toxin running off him. */
(function(root){
const K=NBK,{grid,part,put,get,ell,poly,cap,chain,line,by,hs,bake}=K,cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,u)=>a+(b-a)*u;
const C={ol:'#1c0f14',
 skin:['#3f2a18','#6b4a22','#9c7232','#c89c48','#e8c878'],
 back:['#33241a','#573c20','#80602c','#a98440','#d0ac60'],
 blot:['#2a1814','#402616','#5a3a1c','#775026','#946a34'],
 bel:['#7c5a40','#a8825a','#d0b07c','#ecd6a2','#fbf0c8'],
 mot:['#5c4030','#7e5c3e','#9c7850','#b4925e','#c4a470'],
 gl:['#3e1420','#702a2a','#a84a30','#d67a40','#f4b474'],
 tox:['#38640e','#6fa812','#b2e01e','#e4fa58','#fbffc8'],
 gold:['#8a4a08','#d08a10','#f8c828','#fff08a'],void:'#0e060a',mouth:['#3a0e18','#7a2030']};
/* a closed smooth curve through points */
const smooth=(P,n=10)=>{const Q=[],L=P.length;for(let k=0;k<L;k++){const a=P[(k+L-1)%L],b=P[k],c=P[(k+1)%L],d=P[(k+2)%L];for(let q=0;q<n;q++){const t=q/n,t2=t*t,t3=t2*t,f=i=>.5*(2*b[i]+(c[i]-a[i])*t+(2*a[i]-5*b[i]+4*c[i]-d[i])*t2+(3*b[i]-a[i]-3*c[i]+d[i])*t3);Q.push([f(0),f(1)]);}}return Q;};
/* flat bands, light from the upper left, one row of dither where two bands meet */
const tone=(R,v,i,j)=>{const x=cl(v,0,.999)*R.length,b=Math.floor(x),f=x-b;return R[cl(f<.12&&(i+j)&1?b-1:b,0,R.length-1)];};
const li=(u,v)=>{const r=Math.min(1,u*u+v*v),w=Math.sqrt(1-r);return cl(.06+.66*w-.34*u-.44*v,0,1);};
const G0=()=>{const G=grid(132,120,66,96);G.ol=C.ol;return G;};
/* dark patches on his skin, fixed places in cells */
const PATCH=[[31,-24,6,5],[27,-47,4.5,6],[36,-13,4,4],[26,-12,4,3],[-30,-30,4,5],[-25,-13,4,3.4],[5,-74,4,2.4],[10,-63,4.5,3.4],[15,-54,2.6,3.6],[-27,-59,3.6,3],[-16,-68,3.4,2.2],[43,-8,3,3],[-5,-59.5,3.4,2],[-26,-72,3,2]];
const pat=(i,j)=>PATCH.some(([x,y,a,b])=>{const u=(i+.5-x)/a,v=(j+.5-y)/b;return u*u+v*v<1+.55*(hs(i>>1,j>>1)-.5);});
const skin=(i,j,v,R=C.skin)=>tone(pat(i,j)?C.blot:R,v,i,j);
/* a wart: a lit bump with a dark foot */
const wart=(G,x,y,r=1)=>{if(r<1.5){put(G,x,y,C.skin[4]);put(G,x+1,y,C.skin[2]);put(G,x,y+1,C.skin[1]);put(G,x+1,y+1,C.skin[0]);}
 else{for(const[a,b,k]of[[0,-1,4],[1,-1,3],[-1,0,4],[0,0,4],[1,0,3],[2,0,1],[-1,1,2],[0,1,2],[1,1,1],[2,1,0],[0,2,0],[1,2,0]])put(G,x+a,y+b,C.skin[k]);}};

/* ---- toxin: a thick wet skin, not a shape laid on top. S = streams, each a list of [x,y,half width]; they melt into one another where they meet.
   Its thickness is worked out cell by cell, then lit like a rounded, glossy surface. o.on: it lies on something already drawn, so it takes that thing's light and shade, thins to a see-through film
   at its edges and throws a small shadow; it stays inside the drawing unless a stream has .out (a drop hanging free) */
const rd=v=>[v&255,v>>8&255,v>>16&255],hx2=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)),toH=a=>'#'+a.map(v=>cl(Math.round(v),0,255).toString(16).padStart(2,'0')).join(''),mx=(A,B,u)=>toH(A.map((v,k)=>v+(B[k]-v)*u));
function goo(G,S,o={}){const R=(o.R||C.tox).map(hx2),E=[],K2=1.25;S.forEach((P,n)=>{for(let k=0;k+1<P.length;k++)E.push([...P[k],...P[k+1],P.out?1:0,n]);});let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[a,b,r,c,d,q]of E){const m=Math.max(r,q)+3;x0=Math.min(x0,a-m,c-m);x1=Math.max(x1,a+m,c+m);y0=Math.min(y0,b-m,d-m);y1=Math.max(y1,b+m,d+m);}
 x0=Math.floor(x0);y0=Math.floor(y0);const w=Math.ceil(x1)-x0+1,h=Math.ceil(y1)-y0+1,t=new Float32Array(w*h).fill(-9),ou=new Uint8Array(w*h),cr=new Uint8Array(w*h);
 const SU=new Float32Array(w*h),B1=new Float32Array(w*h).fill(9),B2=new Float32Array(w*h).fill(9),N1=new Int16Array(w*h).fill(-1);
 for(const[a,b,r,c,d,q,z,n]of E){const m=Math.max(r,q)+3,dx=c-a,dy=d-b,L2=dx*dx+dy*dy||1e-6,i0=Math.max(0,Math.floor(Math.min(a,c)-m-x0)),i1=Math.min(w-1,Math.ceil(Math.max(a,c)+m-x0)),j0=Math.max(0,Math.floor(Math.min(b,d)-m-y0)),j1=Math.min(h-1,Math.ceil(Math.max(b,d)+m-y0));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const X0=x0+i+.5-a,Y0=y0+j+.5-b,u=cl((X0*dx+Y0*dy)/L2,0,1),X=X0-dx*u,Y=Y0-dy*u,e=Math.sqrt(X*X+Y*Y)-(r+(q-r)*u);if(e>3)continue;const k=j*w+i;SU[k]+=Math.exp(-e*K2);if(z&&e<.5)ou[k]=1;if(e<B1[k]){if(n!==N1[k])B2[k]=B1[k];B1[k]=e;N1[k]=n;}else if(n!==N1[k]&&e<B2[k])B2[k]=e;}}
 for(let k=0;k<w*h;k++)if(SU[k]>0){const i=k%w,j=(k-i)/w;t[k]=Math.log(SU[k])/K2+(hs((x0+i)>>1,(y0+j)>>1)-.5)*(o.rough==null?.35:o.rough);cr[k]=B2[k]-B1[k]<.9&&B1[k]<.4&&B2[k]<.9?1:0;}
 const T=(i,j)=>i<0||j<0||i>=w||j>=h?-9:t[j*w+i],M=o.M||3.4,Z=v=>v<=0?0:M*Math.sqrt(1-Math.pow(1-Math.min(1,v/M),2)),src=G.c.slice(),at=(i,j)=>{const X=i+G.ox,Y=j+G.oy;return X<0||Y<0||X>=G.w||Y>=G.h?0:src[Y*G.w+X];};
 const W2=w+2,ZT=new Float32Array(W2*(h+2));for(let j=0;j<h;j++)for(let i=0;i<w;i++)ZT[(j+1)*W2+i+1]=Z(t[j*w+i]);const RH=R.map(toH),MM=new Map(),mm=(a,k,u)=>{const q=a+'|'+k+u;let v=MM.get(q);if(!v)MM.set(q,v=mx(rd(a),R[k],u));return v;},M3=new Map(),sh=a=>{let v=M3.get(a);if(!v)M3.set(a,v=mx(rd(a).map(q=>q*.72),[60,40,24],.3));return v;};
 const id=++G.pid;G.cur=id;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=T(i,j),X=x0+i,Y=y0+j,un=at(X,Y),free=ou[j*w+i]||!o.on;
  if(v<=0){if(o.on&&un&&(T(i-1,j-1)>.5||T(i,j-1)>.5)&&!o.nosh)put(G,X,Y,sh(un));continue;}
  if(!un&&!free)continue;
  const kk=(j+1)*W2+i+1,nx=ZT[kk+1]-ZT[kk-1],ny=ZT[kk+W2]-ZT[kk-W2],n=1/Math.sqrt(nx*nx+ny*ny+2.2),L=(nx*.52+ny*.66+1.483*.56)*n;/* the surface, lit from the upper left */
  let k=L>.86?3:L>.42?2:L>-.05?1:0;if(v>M*.98)k=2;const spec=L>.975&&v>.9&&v<M*.9;if(spec)k=4;else if(!o.nocr&&cr[j*w+i]&&v>.8&&k>1)k=1;
  const g=un?rd(un):null,lum=g?(g[0]*.3+g[1]*.55+g[2]*.15)/255:.6;if(o.on&&un&&!spec&&lum<.13&&k>1)k--;
  if(free&&!un||!o.on){const e=T(i+1,j)<=0||T(i,j+1)<=0||T(i-1,j)<=0||T(i,j-1)<=0;put(G,X,Y,RH[e?(T(i-1,j)<=0||T(i,j-1)<=0)&&T(i+1,j)>0&&T(i,j+1)>0?1:0:k]);continue;}
  if(v<.55&&g){put(G,X,Y,mm(un,L>.8?3:L>.1?1:0,L>.8?.55:.72));continue;}/* the film: skin through poison */
  
  put(G,X,Y,RH[k]);}
 /* a glint on the fat end of every run */
 for(const P of S){const[a,b,r]=P[P.length-1];if(r>1.7&&!o.dull){const X=Math.floor(a-r*.45),Y=Math.floor(b-r*.35);put(G,X,Y,C.tox[4]);put(G,X,Y-1,C.tox[4]);put(G,X+1,Y-1,C.tox[3]);}}G.cur=0;}
/* ---- body ---- */
const BODY=smooth([[-22,-46],[-28,-32],[-29,-14],[-23,-2],[0,0],[26,-1],[34,-9],[36,-22],[32,-36],[24,-50],[12,-62],[-8,-58]]);
function hind(G){part(G,G=>{ell(G,37,-13,9.5,12.5,(i,j,u,v)=>skin(i,j,li(u,v)-.05,C.back));});
 for(const[x,y]of[[37,-19],[41,-15],[36,-12],[43,-9]])wart(G,x,y);
 /* the long foot, folded flat along the rim */
 toes(G,[[31,-2.5,46,-1.6,2.3],[31,-1.5,44,1.4,2],[31,-1,39,2.6,1.8]]);}
function toes(G,T,R=C.skin){for(const[a,b,x,y,r]of T)part(G,G=>{cap(G,a,b,r,x,y,r*.72,(i,j,s,n)=>R[n<-.25?3:n<.5?2:1]);ell(G,x,y,r*1.02,r*.95,(i,j,u,v)=>R[u+v<-.3?4:u+v<.6?3:1]);});}
function body(G,br=0){part(G,G=>{poly(G,BODY.map(([x,y])=>[x*(1+br*.014),y-br*.6*Math.min(1,-y/30)]),(i,j)=>{const u=(i+.5-3)/33,v=(j+.5+30)/33;return skin(i,j,li(u*.95,v*.95)+(i>24?.0:.02),i>10?C.back:C.skin);});});
 /* the belly: a pale fat bulge with a mottled edge, one flat fold over it */
 part(G,G=>{const e=smooth([[-20,-30],[-24,-16],[-19,-3],[0,-1],[17,-3],[22,-16],[17,-31],[0,-38]].map(([x,y])=>[x*(1+br*.03),y]));poly(G,e,(i,j)=>{const u=(i+.5+1)/24,v=(j+.5+17)/21,r=Math.hypot(u,v);const m=r>.5&&hs(Math.floor((i+(j>>1&1))/3)*3+1,Math.floor(j/2)*5+2)<(r-.42)*.8;return tone(m?C.mot:C.bel,li(u*.85,v*.85)+.06,i,j);});},{ol:'#5a3a24'});
 for(const[a,b,c,d,q]of[[-12,-9,-5,-6.6,0],[-5,-6.6,5,-6.6,0],[5,-6.6,12,-9,0]])line(G,a,b,c,d,C.bel[1]);}
/* the row of glands down his back, on the outline as Dee drew them. pu 0..1 = how swollen */
const GL=[[17,-59,4],[24,-51,4.4],[29.5,-42,4.6],[33.5,-32,4.4]];
function glands(G,pu=0){for(const[x,y,r]of GL)part(G,G=>{ell(G,x,y,r+pu,r+pu,(i,j,u,v)=>{const d=Math.hypot(u-.25,v+.2);return d<.34?C.tox[d<.2?3:1]:d<.5?C.gl[0]:tone(C.gl,li(u,v)+.08,i,j);});});}
/* the big one behind his eye, swollen over the shoulder */
function paro(G,pu=0){part(G,G=>{const c=Math.cos(.95),s=Math.sin(.95);for(let j=-62;j<-28;j++)for(let i=2;i<36;i++){const x=i+.5-20,y=j+.5+46,a=(x*c+y*s)/(12+pu),b=(-x*s+y*c)/(6.6+pu);if(a*a+b*b>1)continue;const w=Math.sqrt(1-a*a-b*b);put(G,i,j,tone(C.gl,.02+.72*w-b*-.42-a*.2,i,j));}});
 /* pores, each a dark pit with toxin welling up in it */
 for(const[x,y,k]of[[15,-53,0],[19,-51,1],[16,-48,1],[21,-46,0],[19,-43,1],[25,-43,1],[23,-39,0],[27,-38,1]]){const P=k?[[0,-1,3],[1,-1,2],[0,0,2],[1,0,1]]:[[0,0,3]];for(const[a,b]of k?[[-1,-1],[-1,0],[0,1],[1,1],[2,0],[2,-1]]:[[1,0],[0,1],[-1,0]])put(G,x+a,y+b,C.gl[1]);for(const[a,b,q]of P)put(G,x+a,y+b,C.tox[q]);}}
/* ---- arms: planted like posts, hands spread over the rim ---- */
function farArm(G){part(G,G=>chain(G,[[-24,-39,6.5],[-31,-24,6.6],[-28,-6,4.6]],(i,j,t,n)=>skin(i,j,.5-n*-.32-t*.1)));
 for(const[x,y]of[[-31,-29],[-33,-21],[-28,-18]])wart(G,x,y);toes(G,[[-27,-3,-37,1,1.9],[-27,-3,-32,3.4,1.9],[-26,-3,-25.5,4,1.9],[-25,-3,-20,2,1.8]]);}
function nearArm(G){part(G,G=>chain(G,[[21,-37,8.5],[28,-21,8.4],[21,-6,5.4]],(i,j,t,n)=>skin(i,j,.52+n*-.34-t*.08)));
 for(const[x,y,r]of[[25,-30,2],[31,-22,1],[26,-20,1],[22,-34,1],[28,-14,2],[33,-27,1]])wart(G,x,y,r);
 toes(G,[[21,-3,10,1.4,2.1],[21,-3,15,4,2.1],[22,-3,22,4.8,2.1],[23,-3,29,3,2]]);}
/* ---- head: turned a little to the left, chin up, unimpressed ---- */
const HEAD=smooth([[-34,-55],[-31,-65],[-20,-69],[-8,-69],[6,-70],[15,-62],[18,-52],[12,-43],[2,-37],[-12,-35],[-25,-39],[-33,-47]]);
const mouthY=x=>{const u=(x+9)/24;return -55+Math.pow(Math.abs(u),2.3)*(x<-9?5.5:7.5)+(Math.abs(x+20)<3?-.6:0);};
function head(G,o={}){part(G,G=>poly(G,HEAD,(i,j)=>{const x=i+.5,y=j+.5,u=(x+9)/28,v=(y+54)/20,m=mouthY(x);
  if(y>m+1){const e=Math.hypot(u,(y+47)/12),q=e>.5&&hs(Math.floor((i+(j>>1&1))/3)*7,Math.floor(j/2)*3)<(e-.42)*.75;return tone(q?C.mot:C.bel,li(u*.9,(y+47)/13)+.05,i,j);}
  return skin(i,j,li(u*.9,v)+.04);}));
 /* the mouth: one long sour line, turned down at both ends, a lit lower lip and a fold at the near corner */
 for(let i=-33;i<17;i++){const y=Math.round(mouthY(i+.5));if(!K.has(G,i-2,y)||!K.has(G,i+2,y))continue;put(G,i,y,C.void);put(G,i,y+1,C.void);if(i>-31&&i<13)put(G,i,y+2,C.bel[i<4?4:3]);if(i>-31&&i<13)put(G,i,y-1,C.skin[1]);}
 for(const[a,b]of[[15,-46],[16,-45],[15,-44],[-31,-48],[-31,-47]])put(G,a,b,C.void);
 if(o.mo>0){const D=o.mo;for(let i=-26;i<9;i++){const q=(i+.5+9)/18,d=Math.round(D*Math.sqrt(Math.max(0,1-q*q))),y=Math.round(mouthY(i+.5));for(let j=0;j<=d;j++)put(G,i,y+j,j===d?C.void:j<2?C.void:j>d*.55?'#8e3040':'#4a1420');if(d>1){put(G,i,y+d+1,C.bel[4]);put(G,i,y+d+2,C.bel[3]);}}}
 for(const[a,b]of[[-24,-44],[-23,-43],[-22,-42],[-21,-42],[-3,-42],[-2,-43],[-1,-44],[0,-45]])put(G,a,b,C.bel[1]);
 for(const[x,y,r]of[[8,-57,2],[3,-60,1],[12,-53,1],[-4,-61,1],[-28,-59,1],[-9,-58,1],[14,-58,1],[6,-52,1]])wart(G,x,y,r);
 /* the round eardrum */
}
/* eyes: gold, a level pupil, a heavy lid; lk [-1..1], sh 0 open .. 1 shut, an 1 = angry */
function eye(G,x,y,r,s,o={}){const lk=o.lk||[0,0],sh=o.sh==null?.34:o.sh,ps=o.ps||1;
 part(G,G=>ell(G,x,y,r+2,r+1.6,(i,j,u,v)=>skin(i,j,li(u,v)+.1)));
 if(o.sp!=null){/* stunned: his eye is a slow spiral */part(G,G=>ell(G,x,y+.4,r+.4,r+.2,(i,j,u,v)=>{const d=Math.hypot(u,v),a=Math.atan2(v,u)/6.283;return((d*2.4-a*s+o.sp/8)%1+1)%1<.42?'#3a2a4c':d>.9?'#b8a8c8':'#f4ecf4';}),{ol:C.void});return;}
 part(G,G=>ell(G,x,y+.6,r,r-.4,(i,j,u,v)=>{const q=u*u+v*v;return C.gold[q>.72?1:v<-.05?3:2];}),{ol:C.void});
 const px=x+lk[0]*2,py=y+(sh>.2?1.2:.4)+lk[1];ell(G,px,py,r*.62*ps,r*.42*ps,()=>C.void);
 for(const[a,b]of[[-.75,.45],[.7,.5],[.35,.8],[-.3,.82]])put(G,x+a*r*.95,y+.6+b*r*.9,C.gold[0]);
 /* the lid comes down flat, lower towards the nose */
 const ly=(i)=>y-r-.6+(r*2+1.4)*sh+(i+.5-x)/r*s*1.5*(sh>.9?0:1);part(G,G=>{for(let j=Math.floor(y-r-2.4);j<y+r+1;j++)for(let i=Math.floor(x-r-2.6);i<x+r+3;i++){const u=(i+.5-x)/(r+2.2),v=(j+.5-y)/(r+2);if(u*u+v*v>1||j+.5>ly(i))continue;put(G,i,j,j+.5>ly(i)-1?C.skin[1]:j+.5>ly(i)-2.4?C.skin[4]:skin(i,j,li(u,v)+.16));}});}
/* the ridges: a heavy bony brow over each eye, running down to a point above the nose, so he always looks cross */
function brow(G,s,P){part(G,G=>chain(G,P,(i,j,t,n)=>{const q=n*s;return C.skin[q>.35?4:q>-.35?3:1];}));}
/* o: sh lid 0..1, lk [x,y] -1..1, ps pupil size, sp spiral 0..7, bw brows lifted by this many cells */
const eyes=(G,o={})=>{const w=o.bw||0,f=(P,q)=>P.map(([x,y,r],k)=>[x,y-w*(1+k*q),r]);eye(G,-25,-67,5.6,-1,o);eye(G,3,-68,7.4,1,o);
 brow(G,1,f([[-33,-70.5,1.3],[-28,-70,1.9],[-22,-67.6,2],[-17.5,-63.6,1.5]],.35));brow(G,1,f([[13,-72,1.4],[7,-71.6,2.2],[-2,-69.4,2.5],[-9,-66,2],[-14,-62.8,1.4]],.25));
 for(const[x,y,d]of[[-20,-59,-1],[-12,-59,1]]){put(G,x,y,C.void);put(G,x+d,y-1,C.void);put(G,x+d,y,C.void);put(G,x,y+1,C.skin[1]);put(G,x-d,y-1,C.skin[4]);}
 if(o.sp==null&&(o.sh==null||o.sh<.6)){const lk=o.lk||[0,0];for(const[x,y]of[[-28,-67],[1,-67]]){const a=Math.round(x+lk[0]*1.6);put(G,a,y+Math.round(lk[1]),'#ffffff');put(G,a+1,y+Math.round(lk[1]),'#ffffff');put(G,a,y+1+Math.round(lk[1]),'#ffffff');}}};
/* toxin on him: it wells out of the glands, slides round the shoulder and down the folds, gathers under his chin and runs off the belly in ropes that follow its bulge */
const RUN=[
 /* the big gland weeps: over the shoulder, into the fold between arm and belly, down to the rim */
 [[14,-50,1.4],[15.6,-45,2.4],[16,-39.6,3.4],[14.8,-33,3.2],[15.2,-26,2.2],[16.8,-19,2],[17.4,-13,2.8],[16.6,-7,3.4],[15.6,-1,2.8]],
 /* round the outside of the arm */
 [[21,-47,1.5],[24.6,-41,3],[28.6,-35,3.6],[31.4,-28.6,2.8],[32,-22,1.8],[30.4,-15.6,1.7],[28.8,-11.4,2.8]],
 [[23,-39,2],[23.4,-33,2.2],[24.4,-27.4,1.3],[24.4,-23.4,2.3]],
 /* the row down his back, each spilling onto the next */
 [[25,-51,1.2],[28,-46,1.6]],[[30.6,-41,1.4],[33.6,-34.6,2]],[[34,-31,1.4],[36.4,-26,2],[38.4,-20.6,1.5],[39.4,-15.4,2.4]],
 /* gathered under his chin on the gland's side, then ropes round the belly */
 [[15,-44,1.8],[10.6,-39.4,2.6],[4.6,-36,3],[-2,-34.6,2.4],[-8.4,-34.4,1.2]],
 [[7,-37,2.4],[9.6,-30,2.6],[11,-23.6,1.7],[10.8,-18,2.7]],
 [[-1,-35,2.2],[-2,-28.6,2.5],[-2.8,-21.6,1.7],[-3,-15,1.4],[-3,-10.6,2.7]],
 [[3,-35,1.5],[3.4,-30.4,1.8]],[[-7,-34,1.1],[-8,-30.4,1.6]],
 /* the far gland, hidden behind his jaw, runs down the far arm */
 [[-26,-39,1.8],[-29.4,-33.6,2.9],[-31,-27,2.9],[-31.4,-20.6,1.7],[-30.4,-15,2.5]],
 [[-26,-36,1.4],[-25.4,-31,1.6],[-25.6,-27.4,1.9]]];
/* the runs at moment p (0..1, a loop): a fat bead slides down each one in its own time. u 0..1 = how far they have run yet, up = cells his head has lifted */
function runs(p,u=1,up=0){const O=[];RUN.forEach((P,n)=>{const q=((p*(n%3?1:2)+n*.37)%1)*1.5-.25,m=P.length-1,E=[],e=cl(u*1.35-hs(n,3)*.35,0,1)*m;if(e<=.05)return;for(let k=0;k<=m;k++){const w=1+.42*Math.exp(-Math.pow((k/m-q)/.16,2))-(k&&k<m?.06:0);let[x,y,r]=P[k];if(k>e){const f=e-(k-1);if(f<=0)break;const[a,b,c]=P[k-1];x=lp(a,x,f);y=lp(b,y,f);r=Math.max(r,c*.9);}E.push([x,y-(y<-37?up:0),r*w]);if(k>e)break;}if(E.length>1)O.push(E);});return O;}
function wet(G,p=0,u=1,up=0){goo(G,runs(p,u,up),{on:1,rough:.12});}
/* his throat blown up like a cane toad's call: q 0..1 */
function sac(G,q){if(q<=0)return;const rx=9+q*13,ry=4+q*12,cx=-9,cy=-41+q*9;part(G,G=>{ell(G,cx,cy,rx,ry,(i,j,u,v)=>{const l=li(u,v),e=Math.hypot(u+.3,v+.35);if(e<.16)return'#fffdf0';if(v>-.2&&Math.abs(Math.sin(u*7+v*1.4))<.09&&q>.4)return C.bel[1];return tone(['#a8825a','#d0b07c','#ecd6a2','#fbf0c8','#fff8e0'],l+.1,i,j);});});}
/* the toad without his eyes and without the toxin. br breath 0..2, sac 0..1, mo mouth open in cells, tg tongue */
function base(o={}){const G=G0(),br=o.br||0,up=br>1?1:0;hind(G);glands(G,o.pu||0);body(G,br);farArm(G);G.oy-=up;head(G,o);sac(G,o.sac||0);G.oy+=up;G.oy-=up;paro(G,o.pu||0);G.oy+=up;nearArm(G);
 return G;}
/* his tongue hanging out, n -1..1 = the way it swings. Its own picture: it stays pink while the rest of him goes grey */
function tongue(G,n){part(G,G=>chain(G,[[-6,-51.4,3.2],[-5.4,-45,3.6],[-5+n,-37,4],[-5+n*2,-31.6,3.5]],(i,j,t,m)=>['#7a2440','#c8465e','#f4748a','#ffb0b8'][t<.1?0:m>.45?1:m<-.5?3:2]),{ol:'#2a1428'});line(G,-6,-47,-5+n*1.6,-34,'#c8465e');}
const copy=G=>({...G,c:G.c.slice(),id:G.id.slice()});
/* everything at once, for a still */
function toad(o={}){const G=base(o);eyes(G,o);wet(G,o.p||0,o.u==null?1:o.u,(o.br||0)>1?1:0);return G;}
/* his two hands coming over the rim, before the rest of him: n -1 far, 1 near */
function grab(G,n){const x=n<0?-27:21,r=n<0?4.6:5.4;part(G,G=>chain(G,[[x+n*1.4,-1,r*.8],[x+n*.5,-5.5,r],[x,-4,r]],(i,j,t,m)=>skin(i,j,.52-(j+7)*.04)));toes(G,n<0?[[-27,-3,-37,1,1.9],[-27,-3,-32,3.4,1.9],[-26,-3,-25.5,4,1.9],[-25,-3,-20,2,1.8]]:[[21,-3,10,1.4,2.1],[21,-3,15,4,2.1],[22,-3,22,4.8,2.1],[23,-3,29,3,2]]);}
/* drained of colour: b a baked picture, u 0..1 how far gone */
const GREY=['#17121f','#443c54','#7a7190','#a9a1ba','#e8e0ee'].map(hx2);
function grey(b,u){const w=b.w,h=b.h,cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),m=b.cv.getContext('2d').getImageData(0,0,w,h),d=m.data;for(let k=0;k<d.length;k+=4){if(!d[k+3])continue;const l=cl((d[k]*.32+d[k+1]*.5+d[k+2]*.18)/255*1.06,0,.999)*4,q=Math.floor(l),f=l-q;for(let c=0;c<3;c++){const g=GREY[q][c]+(GREY[q+1][c]-GREY[q][c])*f;d[k+c]=d[k+c]+(g-d[k+c])*u*.86;}}x.putImageData(m,0,0);return{...b,cv};}
root.CTD={C,G0,toad,base,copy,runs,grab,grey,sac,tongue,goo,mx,hx2,toH,toes,smooth,tone,li,skin,wart,hind,glands,body,farArm,nearArm,head,eyes,eye,wet,paro,GL,cl,lp};
})(typeof window!=='undefined'?window:globalThis);
/* ================= the small things in the jar =================
   On the pets' grid (g.P, 3 px a cell), drawn by hand cell by cell. A toad is the Cockatoo's size (it is 11 x 18 cells, a toad 15 x 13), a tadpole is as long as a Cherry is wide (13 cells): Dee, 25 Dec. */
(function(root){
const T=CTD,K=NBK,{C,cl,lp,goo}=T,{grid,part,put,ell,poly,cap,chain,hs,bake}=K;
const SP={k:'#1c0f14',d:'#4e3318',m:'#8a6430',l:'#b98c44',h:'#e2c47c',b:'#f0dca6',B:'#b8905a',y:'#f8c828',Y:'#d08a10',e:'#0e060a',w:'#ffffff',g:'#b2e01e',G:'#6fa812',r:'#a84a30',
 t:'#4a4258',u:'#7c7490',U:'#a8a0b8',p:'#ff6b8a',s:'#c8c0cc',S:'#8c849c',o:'#6e2a22',O:'#a04a30',
 n:'#0c0a18',a:'#1e1c34',c:'#3c3c64',v:'#7c80b0',f:'#98a4cc',F:'#5a6494',j:'#d8ecb0',J:'#8eb85c'};
const S={
sit:`..kkk.....kkk..
.klhlk...klhlk.
kkdllkkkkklldkk
kyekkkmmmkkkeyk
kyyYkmllmmkYyyk
kmmmmmlllmmmmdk
kmkkkkkkkkkkkdk
kkbbbbbbbbbBBkk
.kBbbbbbbbbBBk.
kmkkBbbbbbBkkdk
klmkbbbbbbBkmdk
kdmkBbbbbBBkmdk
klhlkkkkkkklhlk`,
sit2:`..kkk.....kkk..
.klhlk...klhlk.
kkdllkkkkklldkk
kyekkkmmmkkkeyk
kyyYkmllmmkYyyk
kmmmmmlllmmmmdk
kmmmmmmmmmmmmdk
kmkkkkkkkkkkkdk
kkbhhbbbbbbBBkk
kbbbbbbbbbbbBBk
kkkBbbbbbbBBkkk
klmkbbbbbbBkmdk
kdmkBbbbbBBkmdk
klhlkkkkkkklhlk`,
croak:`..kkk.....kkk..
.klhlk...klhlk.
kklllkkkkkllmkk
kkkkkmmmmmkkkkk
kmmmmmlllmmmmdk
kmkkkkkkkkkkkdk
kkbwhbbbbbbBBkk
kbwhbbbbbbbbBBk
kbhbbbbbbbbbBBk
kbbbbbbbbbbbBBk
kkBbbbbbbbbBBkk
kmkBBbbbbBBBkdk
klhlkkkkkkklhlk`,
duck:`..kkk.....kkk..
.klhlk...klhlk.
kyekkkkkkkkkeyk
kyymmmlllmmmyyk
kkkkkkkkkkkkkkk
kmkbbbbbbbbBkdk
klmkBbbbbBBkmdk
klhlkkkkkkklhlk`,
side2:`.........kkk....
........klhlk...
......kkkllkkk..
....kkrmkkeykk..
...klgmmmYyykmk.
..klmmrmmmmmmmlk
..kmmgmmmmkkkkkk
.kdmmmmmmkbhbbbk
.kdmdmmmmkbbbbbk
kkddmmddmmkbbbk.
klkddmmmdkmmkk..
kllkkmmmkkmmk...
.klllkkkllkllk..`,
blink:`..kkk.....kkk..
.klhlk...klhlk.
kklllkkkkkllmkk
kmllmkmmmkmllmk
kkkkkmllmmkkkkk
kmmmmmlllmmmmdk
kmkkkkkkkkkkkdk
kkbbbbbbbbbBBkk
.kBbbbbbbbbBBk.
kmkkBbbbbbBkkdk
klmkbbbbbbBkmdk
kdmkBbbbbBBkmdk
klhlkkkkkkklhlk`,
side:`.........kkk....
........klhlk...
......kkkllkkk..
....kkrmkkeykk..
...klgmmmYyykmk.
..klmmrmmmmmmmlk
..kmmgmmmmkkkkkk
.kdmmmmmmkbbbbk.
.kdmdmmmmmkbbk..
kkddmmddmmkbbk..
klkddmmmdkmmk...
kllkkmmmkkmmk...
.klllkkkllkllk..`,
leap:`..............kkk....
............kklhlk...
.........kkkkllkyyk..
......kkkllllmkkeykk.
.....klmmgmmmmmmmmmlk
....klmmmmmmmmmkkkkkk
...kdmmgmmmmmkbbbbbk.
..kkdmmmmmbbbbBkkkk..
.kmmkddmmBbbBkmmk....
kmmkkdkkkkkkkkkmmk...
kmk.kk.......kklhk...
klhk...........kk....
.kk..................`,
/* about to shrink the fruit it sits on: red-brown, throat blown up with poison, eyes lit */
hot:`..kkk.....kkk..
.kOgOk...kOgOk.
kkkOkkkkkkkOkkk
kgekkkOOOkkkegk
kgggkOOhOOkgggk
koOOOOOOOOOOOok
kokkkkkkkkkkkok
kGgghgggggggGGk
kGghggggggggGGk
kGgggggggggGGGk
kkGggggggGGGGkk
koOkGGGGGGGkOok
khOhkkkkkkkhOhk`,
hot2:`...kkk.....kkk...
..kOgOk...kOgOk..
.kkkOkkkkkkkOkkk.
.kwekkkOOOkkkewk.
.kgggkOOhOOkgggk.
.koOOOOOOOOOOOok.
kkkkkkkkkkkkkkkkk
kGgghhgggggggggGk
GghhgggggggggggGG
GghggggggggggggGG
kGgggggggggggGGGk
.kkGggggggGGGkkk.
.khOhkkkkkkkhOhk.`,
hotduck:`..kkk.....kkk..
.kOgOk...kOgOk.
kgekkkkkkkkkegk
kggOOOhhhOOOggk
kkkkkkkkkkkkkkk
kGghggggggggGGk
koOkGgggggGkOok
khOhkkkkkkkhOhk`,
hotleap:`..............kkk....
............kkOgOk...
.........kkkkgkkgek..
......kkkOOOOkkggkkk.
.....kOOgOOOOOOOOOOOk
....kOOOOgOOOkkkkkkkk
...koOOOOOOOkgggggGk.
..kkooOOOOOkgggggGk..
.kOOkooOOOOkGGGGkk...
kOOkkokkkkkkkkkOOk...
kOk.kk.......kkhOk...
khOk...........kk....
.kk..................`,
/* stunned: gone grey, tongue out, eyes crossed */
stun:`..kkk.....kkk..
.kUuuk...kUuuk.
kkuuukkkkkuuukk
kwkwkuuuuukwkwk
kkwkkuUUUukkwkk
kwkwkuuuuukwkwk
kukkkkkkkkkkkuk
kksssskppksSSkk
.kssskppkssSSk.
kukksskkkssSkuk
kUukssssssSkuuk
ktuksssssSSkutk
kUuUkkkkkkkUuUk`,
star:`..k..
.kyk.
kyhyk
.kyk.
..k..`,
swim:`..kkk.....kkk..
.klhlk...klhlk.
kkdllkkkkklldkk
kyekkkmmmkkkeyk
kyyYkmllmmkYyyk
kmmmmmlllmmmmdk
kmkkkkkkkkkkkdk
.kbbbbbbbbbBBk.`,
tad0:`.......kkkk..
......kcvvck.
.kk..kaccyyck
kffk.kaccyeck
.kfFkkaacccck
..kFFcaaaccck
...kkkkaaaak.
.......kkkk..`,
tad1:`.......kkkk..
......kcvvck.
.....kaccyyck
.kkk.kaccyeck
kffFkkaacccck
kfkFFcaaaccck
.k.kkkkaaaak.
.......kkkk..`,
tad2:`.......kkkk..
......kcvvck.
.kk..kaccyyck
kffk.kaccyeck
.kfFkkaacccck
..kFFcaaaccck
...kkkcaaaak.
...kcckkkkk..
...kkcvk.....
.....kk......`,
tad3:`......kkkk..
.....klhllkk
.kk.kdmmmkyk
kfFkkdmmmeyk
.kFcddmmmmmk
..kkddmBbbkk
...kmkkBkmk.
..kmkkmk.klk
..klhkklk.k.
...kk.kk....`,
hatch0:`.kk....
kcck...
kccek..
.kkck..
..kkk..`,
hatch1:`....kkk.
.k.kccyk
kFkkccek
.kFcackk
..kkkk..`};
/* one of these as a small canvas; flip mirrors it */
const SC=new Map();function spr(k,fl){const q=k+(fl?1:0);let v=SC.get(q);if(v)return v;const R=S[k].split('\n'),w=Math.max(...R.map(r=>r.length)),h=R.length,cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');R.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.'){x.fillStyle=SP[r[i]==='k'&&/^tad[012]|hatch/.test(k)?'n':r[i]];x.fillRect(fl?w-1-i:i,j,1,1);}});SC.set(q,v={cv,w,h});return v;}
/* at (x,y) = the middle of its feet, P px a cell */
function small(c,k,x,y,P,fl){const b=spr(k,fl),sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(b.cv,Math.round(x-b.w*P/2),Math.round(y-b.h*P),b.w*P,b.h*P);c.imageSmoothingEnabled=sm;}
/* cane toad spawn: black eggs in a row inside a long rope of clear jelly. pts: the rope's path in cells; st 0 round eggs, 1 stretched into commas, 2 empty jelly */
function eggs(pts,st=0){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of pts){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}const w=Math.ceil(x1-x0)+10,h=Math.ceil(y1-y0)+10,G=grid(w,h,Math.round(5-x0),Math.round(5-y0));G.ol='#4c6c28';
 const Q=[];for(let k=0;k<pts.length-1;k++){const p0=pts[Math.max(0,k-1)],p1=pts[k],p2=pts[k+1],p3=pts[Math.min(pts.length-1,k+2)];for(let q=0;q<12;q++){const t=q/12,f=i=>.5*(2*p1[i]+(p2[i]-p0[i])*t+(2*p0[i]-5*p1[i]+4*p2[i]-p3[i])*t*t+(3*p1[i]-p0[i]-3*p2[i]+p3[i])*t*t*t);Q.push([f(0),f(1)]);}}Q.push(pts[pts.length-1]);
 part(G,G=>{for(const[x,y]of Q)ell(G,x,y,1.8,1.8,(i,j,u,v)=>u+v<-.7?'#f4ffd8':u+v>.8?'#a4c878':'#cce6a0');});
 let d=0,n=0;for(let k=1;k<Q.length;k++){d+=Math.hypot(Q[k][0]-Q[k-1][0],Q[k][1]-Q[k-1][1]);if(d>=3.4){d=0;n++;const[x,y]=Q[k];if(st>1&&n%3)continue;const i=Math.floor(x-1),j=Math.floor(y-1);for(const[a,b,q]of st?[[0,0,'c'],[1,0,'a'],[0,1,'a'],[1,1,'n'],[2,1,'n'],[2,2,'a']]:[[0,0,'c'],[1,0,'n'],[0,1,'n'],[1,1,'n']])put(G,i+a,j+b,SP[q]);}}
 return bake(G);}
/* a fruit with toxin on it: it runs down the curve of the fruit, r = its radius in cells, u 0..1 how far. l = its size, so the poison takes the fruit's own light. Only the poison is returned */
function coat(l,r,u=.6,sd=1){const G=grid(Math.ceil(r*2)+12,Math.ceil(r*2)+14),n=Math.ceil(r*2)+2,o=document.createElement('canvas');o.width=o.height=n;const x=o.getContext('2d');drawFruit(x,n/2,n/2,r,l,'');const d=x.getImageData(0,0,n,n).data;for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(d[(j*n+i)*4+3]>120)put(G,i-(n>>1),j-(n>>1),T.toH([d[(j*n+i)*4],d[(j*n+i)*4+1],d[(j*n+i)*4+2]]));
 const b=G.c.slice(),W=[],at=(lo,la)=>[Math.sin(lo)*Math.cos(la)*r*.96,-Math.sin(la)*r*.96];
 W.push([-.9,-.55,-.15,.25,.6,.95].map((lo,k)=>{const q=at(lo*1.1,1.02-.12*Math.abs(lo));return[q[0],q[1],r*(.17+.05*Math.sin(k*2+sd))];}));
 const N=Math.max(4,Math.round(r/2.6));for(let k=0;k<N;k++){const lo=-1.15+2.3*(k+.5)/N+(hs(k,sd)-.5)*.2,len=(.35+hs(k,sd+5)*.95)*u*2.1,wd=Math.max(1.1,r*(.07+.075*hs(k,sd+9))),P=[];for(let q=0;q<=5;q++){const e=at(lo+Math.sin(q+k)*.04,1.05-len*q/5);P.push([e[0],e[1],wd*(q===5?1.35:1-q*.09)]);}W.push(P);}
 goo(G,W,{on:1,rough:.1,nocr:1,M:Math.max(1.5,r*.17)});for(let k=0;k<b.length;k++)if(G.c[k]===b[k])G.c[k]=0;return bake(G);}
/* the pop as it loses a size: poison and torn skin thrown outward from the old edge, r0 its old radius, col its two colours */
function pop(r0,col,k=0){const G=grid(Math.ceil(r0*4)+16,Math.ceil(r0*4)+16),W=[];G.ol=C.ol;for(let a=0;a<13;a++){const t=a/13*6.283+.24+hs(a,9)*.2,q=hs(a,3),l0=r0*(.92+k*.2),l1=l0+2.5+q*r0*.5,X=l=>Math.cos(t)*l,Y=l=>Math.sin(t)*l;if(a%4===1)part(G,G=>poly(G,[[-2.2,-1.5],[1.4,-2.2],[2.4,.8],[-.4,2.2]].map(([u,v])=>[X(l1)+u*Math.cos(t)-v*Math.sin(t),Y(l1)+u*Math.sin(t)+v*Math.cos(t)]),(i,j,u,v)=>col[u+v<1?1:0]));
  else{W.push([[X(l0),Y(l0),.7],[X((l0+l1)/2),Y((l0+l1)/2),1],[X(l1),Y(l1),1.4+q*.9]]);if(q>.45)W.push([[X(l1+4.5),Y(l1+4.5),1],[X(l1+5),Y(l1+5),1.1]]);}}goo(G,W,{rough:0});return bake(G);}
Object.assign(T,{small,spr,eggs,coat,pop,SP,SM:S});
})(typeof window!=='undefined'?window:globalThis);
