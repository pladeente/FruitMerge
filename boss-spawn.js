/* Spawn, the cane toad (rule spawn, a final boss, Famine of the four Horsemen, drawn by Duet for v1.215): his drawing kit (CTD), his plague of toads (PLG), his jar scene (FXS.B_spawn), arena and run map (MPF.spawn). His rule is in engine.js (search spwTick), his numbers in BOSS.spawn (rogue.js). Loads after boss-maestro.js (NBK, NBM), mapkit.js and rogue-ui.js. See BOSSES.md "Spawn". */
if(typeof FXS!=='undefined'){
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
/* ---------- Spawn's plague (PLG): every egg, tadpole and toad, where they are, how they move and which picture. The engine owns one a jar (spw.pg) and ticks it; the scene only draws it (on fxlab the scene keeps its own).
   api: eggsAt(x,y0,n); drop() = one of the player's drops has landed; stunAt(x,y,r) = a merge there; tick(dt,g,fr,hooks); draw(c,P,t); leave() = he is beaten, they all go. po = the pool's depth in px.
   fr: the fruit [{x,y,r,l,ref,air,no}] (no = he can't shrink it). hooks: shrink(ref,1) a toad has shrunk a fruit; ev(name,{x,y}). The numbers are BOSS.spawn's (rogue.js) ---------- */
(function(root){
const T=CTD,{small,cl,lp}=T,hs=NBK.hs;
const SB=BOSS.spawn,R={get egg(){return SB.egg[0];},get tad(){return SB.tad;},get lay(){return SB.lay;},get from(){return SB.two;},get stun(){return SB.stun;},get per(){return SB.per;},get max(){return SB.max;}}; /* read as he arrives, so the bot can test other numbers */
let ID=1;
class Plague{
 constructor(po=52){this.po=po;this.t=0;this.toads=[];this.tads=[];this.eggs=[];this.fx=[];this.gone=null;this.R={...R};}
 rnd(){this.q=(this.q||0)+1;return hs(this.q*1.37,this.seed||5);}
 eggsAt(x,y,n=R.from,fast){this.eggs.push({x,y,vy:fast?0:30,n,age:0,v:Math.floor(this.rnd()*4),id:ID++,in:0,t:0});}
 toad(x,y,o={}){const q={x,y,vx:0,vy:0,st:'fall',t:0,fl:this.rnd()<.5,id:ID++,age:0,ph:this.rnd()*9,nx:1+this.rnd()*4,face:this.rnd()<.55?'sit':'side',...o};this.toads.push(q);return q;}
 tadAt(x,y,age=0){this.tads.push({x,y,dir:this.rnd()<.5?1:-1,age,ph:this.rnd()*9,v:14+this.rnd()*16,id:ID++,yy:y});}
 /* the height of the pile at x for a toad's feet: fruit, or the back of a toad already settled below */
 top(x,g,fr,B){let y=g.bot-12*g.P,on=null;for(const f of fr){if(f.air&&f.y<g.top+120)continue;const W=f.r+6,d=Math.abs(x-f.x);if(d<W){const q=f.y-Math.sqrt(W*W-d*d)+7;if(q<y){y=q;on=f;}}}for(const t of B){const d=Math.abs(t.x-x);if(d<33){const q=t.sy-Math.sqrt(1-d*d/1089)*29;if(q<y){y=q;on=null;}}}return[y,on];}
 /* a jump: high enough to look like a toad's, T seconds */
 hop(t,x,y,h,T,then){Object.assign(t,{st:'hop',t:0,x0:t.x,y0:t.y,x1:x,y1:y,h,T,then});t.fl=x<t.x;}
 drop(){if(this.gone!=null)return;const R=this.R,L=this.toads;
  for(const q of this.tads){q.age++;if(q.age>=R.tad)q.out=1;}
  for(const e of this.eggs)e.age++;for(const e of this.eggs)if(e.age>=R.egg&&!e.dead){e.dead=1;for(let k=0;k<e.n;k++)this.tadAt(e.x+(k-(e.n-1)/2)*22,e.y-6,0);this.fx.push({k:'hatch',x:e.x,y:e.y,t:0});}
  for(const t of L){if(t.n>0){if(--t.n<=0){t.st='wake';t.t=0;}continue;}t.age++;if(t.age===R.lay&&!t.laid){t.laid=1;t.lq=1;}}
  /* last drop's hunters strike; new ones are picked from those sitting on fruit */
  for(const t of L)if(t.hot&&!t.n&&t.st!=='strike')t.want='strike';
  const nA=L.filter(t=>!t.n).length,k0=Math.min(R.max,Math.ceil(nA/R.per)),by=(a,b)=>hs(a.id,this.t*9|0)-hs(b.id,this.t*9|0),aw=L.filter(t=>!t.n&&!t.hot&&!(t.soon>0)&&t.st!=='strike').sort(by),used=new Set(L.filter(t=>t.hot&&t.on).map(t=>t.on.ref));let m=0,k=k0;
  /* a light in the jar (R.lure): one toad more, the nearest one, and it goes for the Glowing fruit */
  if(R.lure&&aw.length){const f=(this.fr||[]).find(f=>f.gl&&!f.no&&!f.air&&!used.has(f.ref)),t=f&&aw.filter(t=>t.st==='sit').sort((a,b)=>Math.hypot(a.x-f.x,a.y-f.y)-Math.hypot(b.x-f.x,b.y-f.y))[0];if(!t)k++;else{used.add(f.ref);if(t.on&&t.on.ref===f.ref)t.soon=.3;else{const y1=f.y-f.r+4;this.hop(t,f.x,y1,Math.max(26,t.y-y1+24),.45);t.soon=.6;}aw.splice(aw.indexOf(t),1);}}
  for(const t of aw){if(m>=k)break;if(!t.on||t.on.no||used.has(t.on.ref))continue;used.add(t.on.ref);t.soon=.3+this.rnd()*.3;m++;}
  /* not enough of them sit on a fruit he can shrink: others hop to the nearest one */
  for(const t of aw){if(m>=k)break;if(t.soon>0||t.st!=='sit')continue;const f=(this.fr||[]).filter(f=>!f.no&&!f.air&&!used.has(f.ref)).sort((a,b)=>Math.abs(a.x-t.x)+Math.abs(a.y-t.y)*.5-Math.abs(b.x-t.x)-Math.abs(b.y-t.y)*.5)[0];if(!f)break;used.add(f.ref);const y1=f.y-f.r+4;this.hop(t,f.x,y1,Math.max(26,t.y-y1+24),.45);t.soon=.6+this.rnd()*.2;m++;}}
 stunAt(x,y,r){let n=0;for(const t of this.toads)if(t.st!=='hop'&&Math.hypot(t.x-x,t.y-18-y)<r+30&&!t.n){t.n=this.R.stun;t.hot=0;t.coat=null;t.f=null;t.soon=0;t.want=null;t.st='fall';t.vy=-90;t.hit=.12;n++;}return n;}
 leave(){if(this.gone==null){this.gone=0;for(const t of this.toads){if(t.st==='strike'||t.st==='lay')t.st='sit';t.coat=null;t.f=null;t.lq=0;t.n=0;t.hot=0;t.soon=0;t.want=null;t.go=.9+this.rnd()*2.1;}for(const q of this.tads)q.out=1;}}
 tick(dt,g,fr,H={}){this.t+=dt;this.fr=fr;const P=g.P,pool=g.bot-this.po,flo=g.bot-4*P,ev=H.ev||(()=>{});if(this.gone!=null)this.gone+=dt;
  for(const f of this.fx)f.t+=dt;this.fx=this.fx.filter(f=>f.t<(f.T||.5));
  for(const e of this.eggs){e.t+=dt;if(!e.in){e.vy+=520*dt;e.y+=e.vy*dt;if(e.y>=pool){e.in=1;e.vy=Math.min(60,e.vy*.2);ev('plop',{x:e.x,y:pool});}}else if(e.y<flo-2*P){e.vy=Math.max(9,e.vy-120*dt);e.y=Math.min(flo-2*P,e.y+e.vy*dt);}}
  this.eggs=this.eggs.filter(e=>!e.dead);
  for(const q of this.tads){if(q.out&&this.gone==null&&(q.wt=(q.wt==null?this.rnd()*.7:q.wt)-dt)<0){q.dead=1;const x=cl(q.x+(this.rnd()-.5)*90,g.L+26,g.R-26),B=this.toads.filter(t=>t.st!=='hop'),[y]=this.top(x,g,fr,B),t=this.toad(q.x,pool+4);this.hop(t,x,y,Math.max(40,t.y-y+36),.55);ev('plop',{x:q.x,y:pool});continue;}
   if(q.yy<pool+14)q.yy=pool+14;q.x=cl(q.x,g.L+22,g.R-22);q.x+=q.dir*q.v*dt*(this.gone!=null?3:1);q.y=q.yy+Math.sin(this.t*1.7+q.ph)*5;if(q.x<g.L+24||q.x>g.R-24){q.dir=q.x<g.L+24?1:-1;}else if(this.rnd()<dt*.25)q.dir*=-1;}
  this.tads=this.tads.filter(q=>!q.dead);
  /* toads, lowest first, so each one can rest on those already placed. Someone jumping out of the pile lets the rest drop */
  const B=[],L=this.toads.slice().sort((a,b)=>b.y-a.y);
  for(const t of L){t.t+=dt;if(t.hit>0)t.hit-=dt;if(this.gone==null&&t.st!=='hop')t.x=cl(t.x,g.L+20,g.R-20);
   if(t.st==='hop'){const u=Math.min(1,t.t/t.T);t.x=lp(t.x0,t.x1,u);t.y=lp(t.y0,t.y1,u)-Math.sin(u*Math.PI)*t.h*(1-.0*u);if(u>=1){if(t.off){t.dead=1;continue;}t.st='land';t.t=0;t.y=t.y1;t.vy=0;if(t.then){const f=t.then;t.then=null;f(t);}}else continue;}
   let[y,on]=this.top(t.x,g,fr,B);if(!on&&!t.hot&&t.st!=='strike'&&y<g.bot-14*P){const L1=t.x>g.L+40?this.top(t.x-18,g,fr,B)[0]:-1e9,R1=t.x<g.R-40?this.top(t.x+18,g,fr,B)[0]:-1e9;if(Math.max(L1,R1)>y+3.2){t.x+=(Math.abs(L1-R1)<1?(t.id%2?1:-1):L1>R1?-1:1)*130*dt;[y,on]=this.top(t.x,g,fr,B);}}
   if(!t.hot&&t.st!=='strike')for(let k=0;k<2;k++){const a=t.x>g.L+25?this.top(t.x-3,g,fr,B)[0]:-1e9,b=t.x<g.R-25?this.top(t.x+3,g,fr,B)[0]:-1e9;if(a>y+2.4&&a>=b){t.x-=60*dt;}else if(b>y+2.4)t.x+=60*dt;else break;[y,on]=this.top(t.x,g,fr,B);}
   if(t.y<y-1){t.vy=Math.min(620,t.vy+900*dt);t.y=Math.min(y,t.y+t.vy*dt);if(t.y>=y&&t.vy>200&&t.st!=='strike'){t.st='land';t.t=0;}if(t.y>=y)t.vy=0;}else{t.y=Math.max(y,t.y-240*dt);t.vy=0;}
   t.on=Math.abs(t.y-y)<5?on:null;t.sy=t.y;B.push(t);const still=t.y>=y-3;
   if((t.st==='land'||t.st==='wake')&&t.t>(t.st==='land'?.12:.4))t.st='sit';if(t.st==='fall'&&still&&!t.n)t.st='sit';
   if(this.gone!=null){if((t.go-=dt)<0&&still){const d=t.dir||(t.dir=t.x<(g.L+g.R)/2?-1:1),rim=g.top-10;
      if(!t.up){t.up=1;this.hop(t,d<0?g.L-6-this.rnd()*12:g.R+6+this.rnd()*12,rim,Math.max(30,34),.62,q=>{q.st='rim';q.t=0;});t.face='side';}}continue;}
   if(t.n>0)continue;
   if(t.soon>0&&(t.soon-=dt)<=0){t.hot=1;t.st='sit';t.t=0;ev('hot',{x:t.x,y:t.y});}
   if(t.lq&&still&&!t.hot&&t.st==='sit'){t.lq=0;t.st='lay';t.t=0;}
   if(t.st==='lay'){if(t.t>.45&&!t.eg){t.eg=1;this.eggsAt(t.x+(t.fl?14:-14),t.y-8,R.from,1);this.eggs[this.eggs.length-1].small=1;}if(t.t>.9){t.st='sit';t.eg=0;}}
   if(t.want==='strike'){t.want=null;if(t.on&&!t.on.no){t.st='strike';t.t=0;t.f=t.on;t.done=0;}else t.hot=0;}
   if(t.st==='strike'){const f=t.f&&fr.find(q=>q.ref===t.f.ref);if(!f||f.no&&!t.done){t.st='sit';t.hot=0;t.coat=null;}else{t.f=f;t.x=lp(t.x,f.x,Math.min(1,dt*8));t.coat=cl((t.t-.14)/.6,0,1);if(t.t>=.86&&!t.done){t.done=1;t.coat=null;this.fx.push({k:'pop',x:f.x,y:f.y,r:f.r,l:f.l,t:0,T:.34});if(H.shrink)H.shrink(f.ref,1,f);t.vy=-210;}if(t.t>1){t.st='fall';t.hot=0;t.f=null;}}}
   /* restless: now and then an idle one hops to another spot */
   if(t.st==='sit'&&!t.hot&&(t.nx-=dt)<0&&still){t.nx=2.5+this.rnd()*6;const top=!L.some(q=>q!==t&&q.st!=='hop'&&Math.abs(q.x-t.x)<26&&q.y<t.y-12);if(top){const x=cl(t.x+(this.rnd()-.5)*190,g.L+26,g.R-26),y1=this.top(x,g,fr,L.filter(q=>q!==t&&q.st!=='hop').map(q=>({x:q.x,sy:q.y})))[0];if(y1>g.top+50)this.hop(t,x,y1,Math.max(26,t.y-y1+24),.42+Math.abs(x-t.x)*.0012);}}
  }
  for(const t of this.toads)if(t.st==='rim'&&(t.t+=dt)>.24){const d=t.dir;t.off=1;this.hop(t,t.x+d*(90+this.rnd()*70),g.bot+60,70+this.rnd()*30,.95);}
  this.toads=this.toads.filter(t=>!t.dead);}
 /* what one toad looks like now */
 pic(t,tm){const w=Math.floor(tm*5+t.ph*3);
  if(t.n>0)return'stun';if(t.st==='hop'){const u=t.t/t.T;return u<.1?(t.hot?'hotduck':'duck'):t.hot?'hotleap':'leap';}
  if(t.st==='land')return t.hot?'hotduck':'duck';if(t.st==='wake')return w%2?'blink':'stun';if(t.st==='lay')return t.t<.3?'duck':'croak';
  if(t.st==='strike')return t.t<.12?'hotduck':t.done?'hot':w%2?'hot2':'hot';
  if(t.hot)return Math.floor(tm*7+t.ph)%4<2?'hot2':'hot';
  const c=(tm*.21+t.ph)%1;if(t.face==='side')return w%6<2?'side2':'side';if(c>.9)return Math.floor(tm*9)%2?'croak':'sit2';if(w%17===0)return'blink';return w%6<2?'sit2':'sit';}
 back(c,P,tm){/* in the pool: eggs and tadpoles */
  for(const e of this.eggs){const st=e.age>=1?1:0,wv=e.in?Math.floor(tm*2+e.id)%4:Math.floor(tm*9)%4,b=T.eggPic(e.small?1:0,e.in?0:1,wv,st);c.imageSmoothingEnabled=false;c.drawImage(b.cv,Math.round(e.x+b.ax*P),Math.round(e.y+(e.in?-3*P:0)+b.ay*P),b.w*P,b.h*P);}
  for(const q of this.tads){const f=Math.floor(tm*7+q.ph)%2,k=q.age>=2?(q.out?'tad3':'tad2'):f?'tad1':'tad0';small(c,k,q.x,q.y+12,P,q.dir<0);}
  for(const f of this.fx)if(f.k==='hatch')for(let k=0;k<4;k++)small(c,k%2?'hatch0':'hatch1',f.x+(k-1.5)*(8+f.t*30),f.y-Math.sin(f.t*6+k)*8,P,k<2);}
 draw(c,P,tm){const L=this.toads.slice().sort((a,b)=>a.y-b.y);for(const t of L){const x=t.x+(t.hit>0?(Math.floor(tm*30)%2?2:-2):0);small(c,this.pic(t,tm),x,t.y,P,t.fl);
   if(t.n>0){const a=tm*5+t.ph;for(let k=0;k<3;k++){const q=a+k*2.09;if(Math.sin(q)>-.75)small(c,'star',x+Math.cos(q)*8*P,t.y-13*P+Math.sin(q)*2*P,P);}}}
 }}
/* egg ropes, a few shapes each: in the water, falling, and a short one for a toad */
const EP=new Map();T.eggPic=(sm,fall,wv,st)=>{const k=[sm,fall,wv,st].join();let v=EP.get(k);if(v)return v;const n=sm?3:5,w=[0,1,0,-1][wv],P=[];for(let q=0;q<n;q++){const s=(q%2?1:-1)*2.2+(q%2?w:-w)*.9;P.push(fall?[s,q*6]:[(q-(n-1)/2)*6.4,s*.7]);}EP.set(k,v=T.eggs(P,st));return v;};
root.PLG=Plague;
})(typeof window!=='undefined'?window:globalThis);
/* ---------- his jar scene: FXS.B_spawn, ARENA.B_spawn, BSKYB.spawn, FXBD.spawn. Reads l: p, ph, done, hx, n = his bar 0..100, fr = the fruit [{x,y,r,l,ref}], pg = the engine's plague (none: it keeps its own), po = the pool's depth in px, won = he has won, st = he is stunned (drops left; nothing in the game does this yet).
   Events: splay (he croaks out a string of eggs; the engine drops it .62 s in), spgain (his bar went up), and only for a plague of its own spdrop and spmerge {x,y,l} ---------- */
(function(){
const T=CTD,K=NBK,{C,cl,lp,goo,small}=T,{grid,part,put,ell,poly,cap,chain,line,by,hs,bake}=K,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);},st=(v,f)=>Math.floor(v*f+.001)/f;
BSKYB.spawn=1.2;FXBD.spawn=6;
ARENA.B_spawn={sky:['#1c0f36','#e0703c'],gr:'#2a1626',wx:'embers',wn:.35,wc:['#ffb03a','#ff7a2a'],dk:0,jar:['#d8f060',.05],vg:.4};
const WD=()=>typeof G!=='undefined'&&G.wd?1:0,OV=()=>typeof G!=='undefined'&&G.ovY||0;
const F=FXS.B_spawn={L:null,IN:3.6,NF:24,
 lay(g){const W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,wd=WD(),ov=OV(),z=Math.min(g.z0||ZBS,(H+(wd?ov:0))/(BSKYB.spawn*W+H-l0)),sl=W/2-(W/2-(wd?G.wx[0]:0))/z,sr=W/2+((wd?G.wx[1]:W)-W/2)/z,st=H-(H+ov)/z,hb=H+((wd?6-ov:82)-H)/z,/* under his bar */Q=Math.min(fxBP(g),Math.floor((fxRim(g)-hb)/80*20)/20),x0=Math.round((g.L+g.R)/2/Q)*Q,rim=Math.round(fxRim(g)/Q)*Q,Y={Q,sl,sr,st,x0,rim,cw:Math.max(84,Math.ceil(Math.max(x0-sl,sr-x0)/Q)+4),cu:Math.max(114,Math.ceil((rim-st)/Q)+4),k:[W,H,Q,Math.round(sl),Math.round(st)].join()};if(!F.L||F.L.k!==Y.k)F.L={k:Y.k,m:new Map(),pm:new Map()};return Y;},
 p(k,fn){let v=F.L.m.get(k);if(v===undefined){v=fn();F.L.m.set(k,v);if(F.L.m.size>420){const o=F.L.m.keys().next().value;F.L.m.delete(o);}}return v;},
 blit(c,b,Y,dx=0,dy=0){if(!b)return;c.imageSmoothingEnabled=false;c.drawImage(b.cv,Y.x0+(b.ax+dx)*Y.Q,Y.rim+(b.ay+dy)*Y.Q,b.w*Y.Q,b.h*Y.Q);},
 /* ---- the place: a Queensland cane field at dusk, burning off far away ---- */
 field(g){const Y=F.lay(g),{Q}=Y,i0=Math.floor((Y.sl-Y.x0)/Q)-2,i1=Math.ceil((Y.sr-Y.x0)/Q)+2,j0=Math.floor((Y.st-Y.rim)/Q)-2,j1=Math.ceil((g.H-Y.rim)/Q)+2,w=i1-i0,h=j1-j0,G=grid(w,h,-i0,-j0);G.ol=null;
  const S=['#1c1038','#2c1546','#441c52','#662858','#8e3856','#b84e4e','#de6e44','#f29a48','#fbc466'],H=-13;
  for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const u=cl((j-(-84))/(H+84),0,.999)*S.length,b=Math.floor(u),f=u-b;put(G,i,j,S[f>.8&&(i+j)&1?Math.min(8,b+1):b]);}
  /* the sun, low and swollen, behind him */
  ell(G,-34,-22,15,15,(i,j,u,v)=>{const d=Math.hypot(u,v);return((j-H)%4===0&&j>-26)?null:d>.86?'#fbc466':'#ffe8a0';});
  /* long flat clouds */
  for(const[x,y,l]of[[-46,-50,26],[34,-62,22],[-30,-74,20],[52,-42,24],[-58,-38,16],[-112,-56,24],[118,-52,26],[-148,-40,20],[156,-66,22],[-104,-82,18],[108,-84,20]])for(let a=0;a<3;a++){const n=l-a*5;for(let i=-n;i<n;i++)if(i>-n+2&&i<n-2||(i+a)&1){put(G,x+i+a*3,y-a,a===2?'#b84e4e':'#662858');}}
  /* the ranges */
  for(let i=i0;i<i1;i++){const a=Math.round(-19-7*Math.sin(i*.055+1)-3*Math.sin(i*.15)),b=Math.round(-15-4*Math.sin(i*.08+3)-1.6*Math.sin(i*.23));for(let j=a;j<H+3;j++)put(G,i,j,j===a?'#74345c':'#572850');for(let j=b;j<H+3;j++)put(G,i,j,j===b?'#4e2348':'#3a1a3c');}
  /* the sugar mill far off, one chimney smoking */
  for(let j=-30;j<-14;j++)for(let i=43;i<46;i++)put(G,i,j,i===43?'#5a2a50':'#2c1430');for(let j=-22;j<-14;j++)for(let i=34;i<43;i++)put(G,i,j,j<-20+((i-34)%4)*.5?'#5a2a50':'#2c1430');for(const i of[36,39])for(let j=-18;j<-16;j++)put(G,i,j,'#fbc466');
  for(let k=0;k<7;k++)ell(G,45+k*2.6+Math.sin(k)*1.2,-32-k*3.4,1.6+k*.62,1.3+k*.5,(i,j,u,v)=>v<-.3?'#7a3a62':'#572850');
  /* the cane: two rows far off, dark ploughed ground, then tall stands down both sides, stalk by stalk with ringed joints and long arched leaves */
  const leaf=(x,y,d,L,dr,c1,c2,wd)=>{for(let k=0;k<=L;k++){const u=k/L,X=x+d*k,Z=y-Math.sin(u*2.4)*L*.34+u*u*dr;put(G,X,Z,u>.12?c2:c1);if(wd&&u<.86)put(G,X,Z+1,c1);if(wd&&u<.5)put(G,X,Z+2,c1);}};
  const far=(y,h0,sp,c1,c2,sd)=>{for(let x=i0;x<i1;x+=sp){const q=hs(x,sd),hh=Math.round(h0*(.8+q*.45));for(let j=-hh;j<8;j++)put(G,x,y+j,c1);for(let a=0;a<4;a++)leaf(x,y-hh+a*2,a%2?1:-1,3+(a>>1)+Math.round(q*2),3.4,c1,a<2?c2:c1);if(q>.6)for(let k=0;k<4;k++)put(G,x+(k&1),y-hh-k,'#b8705c');}};
  far(-11,6,2,'#4a2246','#6a3450',1);far(-4,9,3,'#2e1a34','#523048',2);
  for(let j=1;j<j1;j++)for(let i=i0;i<i1;i++){const r=(j+Math.round(Math.sin(i*.09)*1.4)+600)%9;put(G,i,j,r===0?'#432538':r===1&&by(i,j)<.5?'#432538':r>6?'#1c0f1c':'#2a1626');}
  const near=(x,top,sd)=>{const P=['#141a16','#2c3a20','#4c6428','#7c9438'],q=hs(x,sd),y0=Math.round(top-q*10);part(G,G=>{for(let j=y0;j<j1;j++){const sw=Math.round(Math.sin(j*.045+q*6)*1.3),jt=((j+Math.round(q*9))%11+11)%11;for(let a=0;a<4;a++)put(G,x+sw+a,j,jt===0?P[0]:jt===1?P[3]:P[a===0?2:a===3?0:1]);}},{ol:'#0c0a14'});
    for(let a=0;a<7;a++){const d=(a+(q>.5?1:0))%2?1:-1,yy=y0+2+a*8;part(G,G=>leaf(x+1+Math.sin(yy*.045+q*6)*1.3+(d>0?2:0),yy,d,9+Math.round(hs(x+a,sd+4)*6),7+a*.6,P[1],a<3?P[3]:P[2],1),{ol:'#0c0a14'});}
    part(G,G=>{for(let k=0;k<11;k++){const n=k<3?1:k<8?2:1;for(let a=-n;a<=n;a++)if((a+k)%2===0||a===0)put(G,x+1+a+Math.round(k*.2),y0-k,k%3?'#d89a78':'#f4c49c');}},{ol:'#3a1a30'});};
  for(let n=0,x=-83;x>i0-6;n++,x-=13+Math.round(hs(n,71)*5))near(x,-28+Math.round(hs(n,72)*14),7);for(let n=0,x=79;x<i1+6;n++,x+=13+Math.round(hs(n,73)*5))near(x,-28+Math.round(hs(n,74)*14),7); /* held sideways the field goes on */
  for(const[x,t]of[[-69,-24],[-54,-30],[50,-27],[65,-22],[-62,-15],[-49,-12],[57,-10],[47,-4]])near(x,t,7);
  return bake(G);},
 /* ---- the fumes: every puff is a small round picture; the whole cloud is put together on a little canvas at one pixel a cell, eight times a second, then blown up in one go.
    His own plume climbs from the glands, curls over his head and thins out on the left. Behind it a second cloud grows outward puff by puff as his bar fills, until the sky is gone ---- */
 PAL:[['#4a4a22','#7c8026','#aeb42e','#d8dc4c','#f6f698'],['#33331c','#53561f','#767a26','#9aa02e','#c4c84a'],['#45481f','#5f6322','#7e8228','#9ea432','#c8ce50']],
 puff(r,pal,curl,soft){r=Math.max(1,Math.round(r*2)/2);const k=[r,pal,curl,soft].join();let v=F.L.pm.get(k);if(v)return v;const P=F.PAL[pal],rx=r*(soft?1.2:1.3),G=grid(Math.ceil(rx*2)+6,Math.ceil(r*2)+6);G.ol=null;
  if(soft===2)ell(G,0,0,rx,r,(i,j,u,v)=>{const q=Math.hypot(u,v);return q>.55&&by(i,j)<(q-.5)*2.1?null:F.PAL[1][1];});
  else{part(G,G=>ell(G,0,0,rx,r,(i,j,u,v)=>{const d=Math.hypot(u,v),l=-v*.8-u*.35,h=by(i,j);if(soft?d>.62&&h<(d-.6)*2.3:d>.8&&l<.35&&(i+j)&1)return null;return P[l>.62-(soft?.1*h:0)?3:l>.2-(soft?.12*h:0)?2:l>-.35?1:0];}),{ol:soft?null:'#5c5e22'});
   if(curl)for(let q=0;q<60;q++){const t=q/59,a=(curl>0?-.4:3.5)+curl*t*8.6,rr=1-t*.82;put(G,Math.cos(a)*rr*rx*.74,Math.sin(a)*rr*r*.74,t<.6?P[4]:P[3]);}}
  v=bake(G);F.L.pm.set(k,v);return v;},
 PATH:[[35,-30,1.6],[34,-37,3.6],[38,-45,5],[36,-54,5.4],[40,-63,6.2],[39,-72,6.8],[31,-79,7.2],[18,-81.5,6.6],[4,-83,6.8],[-11,-84,6.8],[-25,-82.5,6.2],[-37,-80,4.6],[-47,-76,2]],
 PAT2:[[41,-52,3],[47,-60,4.6],[50,-69,5],[48,-78,5.4],[40,-86,4],[33,-92,2]],
 along(P,s){const q=cl(s,0,1)*(P.length-1),k=Math.min(P.length-2,Math.floor(q)),f=q-k;return P[k].map((v,i)=>lp(v,P[k+1][i],f));},
 cloud(Y){if(F.L.cl)return F.L.cl;const L=[],eq=Math.ceil((Y.cw-84)/14),er=Math.ceil((Y.cu-114)/8.6);for(let r=-er;r<12;r++)for(let q=-eq;q<13+eq;q++){const x=-84+q*14+(r%2?7:0)+(hs(q,r+40)-.5)*11,y=-114+r*8.6+(hs(r+3,q+60)-.5)*8,d=Math.min(Math.hypot((x-38)*.8,y+66),Math.hypot(x*.55,(y+86)*1.2)),z=hs(q+7,r+80);L.push([x,y,5.5+z*z*9,d+hs(q,r+90)*10,hs(q+1,r+21)]);}return F.L.cl=L.sort((a,b)=>a[3]-b[3]);},
 /* u his bar 0..1, on how much of his own plume there is (it starts with him, stops while he is stunned), ph how far it has climbed */
 fumes(s,Y,u,on,ph,t){let q=F.L.fc;const OX=Y.cw+26,OY=Y.cu+4,CW=OX*2,CH=OY+12;if(!q){const cv=document.createElement('canvas');cv.width=CW;cv.height=CH;q=F.L.fc={cv,x:cv.getContext('2d'),k:'',b:{cv,w:CW,h:CH,ax:-OX,ay:-OY}};}
  const key=[Math.round(u*200)*(u>0?1:0)>>1,Math.round(on*24),Math.floor(t*(RMO?0:8))].join();if(q.k===key)return q.b;q.k=key;const x=q.x;x.clearRect(0,0,CW,CH);const D=(b,a,c)=>x.drawImage(b.cv,Math.round(OX+a+b.ax),Math.round(OY+c+b.ay));
  const L=F.cloud(Y),nf=L.length*Math.pow(cl((u-.06)/.84,0,1),1.7),n=Math.ceil(nf),far=[];for(let k=0;k<n;k++){const e=L[k],w=RMO?0:t*.55+k*1.7;far.push([e[0]+Math.sin(w)*2.6,e[1]+Math.cos(w*.8)*1.4,e[2],e[4],nf-k,k]);}
  for(const[a,b,r,z,g]of far)D(F.puff(r*1.7*cl(.25+g/14,.25,1),1,0,2),a,b);far.sort((a,b)=>a[3]-b[3]);
  for(const[a,b,r,z,g,k]of far){const rr=r*cl(.3+g/12,.3,1);D(F.puff(rr,z<.45?1:2,z>.3&&rr>5.5&&k%2?(k%4===1?1:-1):0,1),a,b);}
  if(on>0){const A=[],N=26,n2=9;for(let k=0;k<N;k++){const s1=(k+ph%1)/N,id=k-Math.floor(ph);if(s1>on)continue;const[a,b,r]=F.along(F.PATH,s1),w=((id%7)+7)%7;A.push([a+Math.sin(id*2.4)*2.6,b+Math.cos(id*1.9)*2.2,r*(.82+w*.05),((id%3)+3)%3===0?(id%2?1:-1):0,s1]);}
   for(let k=0;k<n2;k++){const s1=(k+ph*.5%1)/n2,id=k-Math.floor(ph*.5);if(s1>on*1.6-.6)continue;const[a,b,r]=F.along(F.PAT2,s1);A.push([a+Math.sin(id*2.1)*2,b,r,((id%2)+2)%2?0:1,.3+s1*.3]);}
   A.sort((p,q)=>q[4]-p[4]);for(const[a,b,r,cu]of A)D(F.puff(r,0,r>3.4?cu:0,0),a,b);
   x.fillStyle='#aeb42e';for(let k=0;k<70;k++){const s1=(hs(k,31)+ph/26)%1;if(s1>on)continue;const[a,b,r]=F.along(k%3?F.PATH:F.PAT2,s1),q=hs(k,33)*6.28,l=r*1.35+1+hs(k,34)*5;x.fillStyle=F.PAL[0][1+k%3];x.fillRect(Math.round(OX+a+Math.cos(q)*l*1.3),Math.round(OY+b+Math.sin(q)*l),1,1);}}
  return q.b;},
 /* ---- on the jar: poison over the rim and down the inside in ropes of every length. u 0..1 how far they have run, f 0..11 a slow loop: each rope swells as the next bead comes down it ---- */
 DR:[[3,30,2.1],[8.6,9,1.5],[14,17,2.5],[17.4,8,1.3],[23.5,33,2.7],[29.4,12,1.9],[33.4,20,1.5],[40,8,2.2],[46.4,14,1.6],[51.6,25,2.4],[55.4,11,1.3],[61.6,40,3.1],[68,14,2],[73.4,7,1.6],[79,27,2.2],[84,12,1.6],[88.4,19,1.9]],
 drips(g,u,f){const Y=F.lay(g),{Q}=Y,a=Math.round((g.L-Y.x0)/Q),b=Math.round((g.R-Y.x0)/Q),G=grid(130,100,65,14),S=[],top=[],m=(a+b)/2;
  for(let x=a+2;x<=b-2;x+=3){if(Math.abs(x-m)>(b-a)*.52*Math.min(1,u*2.2))continue;top.push([x,2.6+Math.sin(x*.31)*.7,((x<a+4||x>b-6?1.9:2.6)+Math.sin(x*.47+1)*.7)*Math.min(1,.4+u*2)]);}if(top.length>1)S.push(top);
  const v=cl(u*1.5-.5,0,1);if(v>0){F.DR.forEach(([dx,l0,w],k)=>{const x=a+dx;if(x>b-2)return;const q=(f/12+k*.37)%1,l=l0*v+(v===1?Math.sin(q*6.283)*.9:0),s1=Math.sin(k*2.1)*.7,B=e=>w*.5*Math.exp(-Math.pow((q*1.3-.1-e)/.15,2)),P=[[x-w*.3,2.4,w*1.45],[x,2+l*.22,w*1.02+B(.22)],[x+s1*.6,2+l*.5,w*.7+B(.5)],[x+s1,2+l*.8,w*.62+B(.8)],[x+s1*.8,2+l,w*(.92+.2*q)]];S.push(P);});
   for(const[x,l0,w]of[[a+.4,58,2.2],[b-.4,46,2]]){const l=l0*v;S.push([[x,5,w*1.3],[x,l*.35,w],[x,l*.7,w*.62],[x,l,w*1.05]]);}}
  if(!S.length)return null;goo(G,S,{rough:.12});return bake(G);},
 /* ---- the pool: thick, slow, scummed over, with lumps rising in it. h its depth in cells ---- */
 PH:(g,po)=>Math.round(po/F.lay(g).Q)+2,
 pool(g,h){const Y=F.lay(g),{Q}=Y,a=Math.round((g.L-Y.x0)/Q),b=Math.round((g.R-Y.x0)/Q),fy=Math.round((g.bot-Y.rim)/Q),G=grid(130,h+31,65,0);G.oy=h+25-fy;G.ol=null;const top=i=>fy-h+Math.sin(i*.21)*1.3+Math.sin(i*.083+1)*1.4,P=['#3f6e0c','#558a0e','#6fa812','#86bc14','#9ed01a'];
  for(let i=a;i<b;i++)for(let j=Math.round(top(i));j<fy;j++){const v=(j-top(i))/h,q=v*4.4+Math.sin(i*.17+j*.9)*.38+Math.sin(i*.41-j*.5)*.22,k=cl(4-Math.floor(q),0,4);put(G,i,j,P[k]);}
  for(let q=0;q<26;q++){const x=a+4+hs(q,51)*(b-a-8),y=top(x)+4+hs(q,52)*(h-7),l=2+hs(q,53)*5;for(let i=-l;i<l;i++)put(G,x+i,y+Math.round(Math.sin(i*.8+q)*.6),q%3?'#a6d81c':'#558a0e');}
  return bake(G);},
 /* its skin, drawn in front of whatever stands in it: a rolled wet lip and slow lumps. f 0..7 */
 lip(g,h,f){const Y=F.lay(g),{Q}=Y,a=Math.round((g.L-Y.x0)/Q),b=Math.round((g.R-Y.x0)/Q),fy=Math.round((g.bot-Y.rim)/Q),G=grid(130,h+31,65,0),w=f/8*6.283,top=i=>fy-h+Math.sin(i*.21)*1.3+Math.sin(i*.083+1)*1.4,S=[[]];G.oy=h+25-fy;G.ol=null;
  for(let i=a;i<=b+2;i+=3)S[0].push([i,top(i)+1+Math.sin(i*.35-w)*.5,1.6+Math.sin(i*.37-w)*.6+Math.sin(i*.9)*.25]);
  [[9,3.4],[31,2.6],[36,3.6],[57,3],[78,3.8],[84,2.4]].forEach(([x,r],k)=>{const q=r*(1+.16*Math.sin(w+k*1.9));S.push([[a+x-q*.7,top(a+x)+1.8-q*.12,q*.62],[a+x+q*.7,top(a+x)+1.4-q*.12,q*.62]]);});
  goo(G,S,{rough:.05,dull:1,nocr:1,M:2});return bake(G);},
 /* a bubble: 0..3 grows, 4 bursts */
 bubb(r,n){return F.p('bb'+r+n,()=>{const G=grid(20,20);G.ol=null;if(n===4){for(let q=0;q<7;q++){const a=-.2-q*.45;put(G,Math.cos(a)*(r+1.6),Math.sin(a)*(r+1.6),q%2?'#e4fa58':'#b2e01e');}}else{const R=r*[.45,.7,.9,1][n];ell(G,0,-R*.4,R,R,(i,j,u,v)=>{const d=Math.hypot(u,v);return d>.72?'#5f9410':u+v<-.5&&d>.3?'#fbffc8':'#c6ec4a';});}return bake(G);});},
 /* a loose drop, falling n 0, landing n 1..3 */
 drop(n){return F.p('dp'+n,()=>{const G=grid(20,16,10,10);if(!n)goo(G,[[[0,-3,.5],[0,-1,.8],[0,1,1.4]]],{rough:0});else goo(G,n===1?[[[-1,-.5,1.2],[1,-.5,1.2]],[[-3,-2.4,.8],[-3.1,-2.4,.8]],[[3,-2.8,.8],[3.1,-2.8,.8]]]:n===2?[[[-2.4,0,.9],[2.4,0,.9]],[[-4.6,-3.4,.6],[-4.7,-3.4,.6]],[[4.4,-4,.6],[4.5,-4,.6]]]:[[[-3.4,.3,.6],[3.4,.3,.6]]],{rough:0,dull:1});return bake(G);});},

 /* ---- him ---- */
 br(f){return[0,0,0,1,1,1,2,2,2,1,1,0][f%12];},
 B(o){const k='B'+[o.br||0,o.sac||0,o.mo||0].join();return F.p(k,()=>T.base(o));},
 /* f 0..23, a loop of two breaths and one bead down every run. sc 0..6 his throat, mo mouth, u 0..8 how far the poison has run, g 0..4 how grey */
 body(f,sc=0,mo=0,u=8,gr=0){const k='T'+[f,sc,mo,u,gr].join();return F.p(k,()=>{if(gr)return T.grey(F.body(f,sc,mo,u,0),gr/4);const br=sc?0:F.br(f),G=T.copy(F.B({br,sac:sc/6,mo}));if(u)T.wet(G,f/F.NF,u/8,br>1?1:0);return bake(G);});},
 face(o,gr=0){const k='E'+[o.sh,o.lk,o.ps,o.sp,o.bw,gr].join();return F.p(k,()=>{if(gr)return T.grey(F.face(o,0),gr/4*(o.sp!=null?.7:1));const G=T.G0();T.eyes(G,o);return bake(G);});},
 hand(n){return F.p('H'+n,()=>{const G=T.G0();T.grab(G,n);return bake(G);});},
 tong(n){return F.p('G'+n,()=>{const G=T.G0();T.tongue(G,n);return bake(G);});},
 star(n){return F.p('S'+n,()=>{const G=grid(20,20);part(G,G=>poly(G,n?[[-3,-1],[-1,-1],[0,-5],[1,-1],[3,-1],[3,1],[1,1],[0,5],[-1,1],[-3,1]]:[[-5,-1],[-1.2,-1.2],[0,-5],[1.2,-1.2],[5,0],[1.2,1.2],[0,5],[-1.2,1.2],[-5,1]],(i,j)=>Math.abs(i+.5)+Math.abs(j+.5)<2?'#fffbe0':'#ffd43b'),{ol:'#3a2a10'});return bake(G);});},
 /* ---- beaten: he runs like wax. n 0..20. All of him sinks in slow soft lumps (slide), and inside that thin tongues of him run ahead of the rest (tng), so his face comes down in drips. What is under him is toads ---- */
 vn(x,w,r){const a=Math.floor(x/w),f=x/w-a,e=f*f*(3-2*f);return lp(hs(a+90,r),hs(a+91,r),e);},
 slide(i,n){const v=n/20,q=F.vn(i+3,21,7),o=Math.abs(i)/60;return Math.pow(cl(v*1.4-q*.36+o*.14,0,1),1.6)*(88+q*20);},
 tng(i,n){const v=n/20,q=Math.pow(F.vn(i+1,4.6,12),2.2);return q*40*Math.pow(cl(v*1.7,0,1),1.2)+Math.sin(i*.22+1)*5*cl(v*2,0,1);},
 melt(n){return F.p('M'+n,()=>{const G=T.copy(F.B({br:0,mo:9}));T.eyes(G,{sh:.06,ps:.5,bw:3});T.wet(G,.3,1,0);const w=G.w,h=G.h,c=new Uint32Array(w*h),R=G.oy+1,o=K.ci('#1c0f14');if(!n)return bake(G);
   for(let x=0;x<w;x++){let y0=0;while(y0<h&&!G.c[y0*w+x])y0++;if(y0>R+4)continue;const s=Math.round(F.slide(x-G.ox,n)),t=F.tng(x-G.ox,n),a=y0+s;for(let y=a;y<=R;y++){const q=Math.round(y-s-Math.max(0,t)*cl((y-a)/14,0,1)+Math.min(0,t)*0),v=G.c[cl(q,Math.min(y0+3,h-1),h-1)*w+x]||G.c[cl(q,y0,h-1)*w+x];if(v)c[y*w+x]=n>5&&y===a+1&&K.ci?K.ci('#ecd094'):v;}}
   for(let y=1;y<=R;y++)for(let x=1;x<w-1;x++){const k=y*w+x;if(!c[k]&&((c[k+w]&&c[k+w]!==o)||(c[k-1]&&c[k-1]!==o)||(c[k+1]&&c[k+1]!==o)))c[k]=o;}
   G.c=c;return bake(G);});},
 /* the toads he is made of: rows of them filling his outline */
 crowd(g){const Y=F.lay(g),b=F.B({br:0}),H=[];for(let j=-2,r=0;j>-84;j-=7.6,r++)for(let q=0;q<11;q++){const i=-50+(r%2)*5+q*10+(hs(q,r+3)-.5)*4.4,y=j+(hs(q+4,r)-.5)*3;let n=0;for(const[a,c]of[[-4,-2],[4,-2],[-3,-7],[3,-7],[0,-4]])if(K.has(b,i+a,y+c))n++;if(n>=5||n>=4&&hs(q,r+50)<.6)H.push([i,y,r]);}return H;},

 /* ---- time ---- */
 mode(s,m){s.mo=m;s.mt=0;},
 ev(s,n,o={},A,g){if(!(s.l&&s.l.p)||!s.pg)return;const own=!s.l.pg;if(n==='spdrop'){if(own)s.pg.drop();}else if(n==='splay'){if(s.dnt==null&&s.mo==='idle')F.mode(s,'lay');}else if(n==='spmerge'&&own&&o.x!=null&&s.dnt==null)s.pg.stunAt(o.x,o.y,(FRUIT[Math.min(10,o.l||0)]||[0,.08])[1]*g.W);else if(n==='spgain')s.gn=.5;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,Y=F.lay(g),{Q,x0,rim}=Y,P=g.P,dead=s.dnt!=null,shake=(a,d)=>{if(!RMO&&!l.map)A.shakeJar(a*(g.K||1),d);},R=(a,b)=>a+Math.random()*(b-a);s.p=Math.max(s.p,.01);
  if(s.age<=dt*1.01||!s.pg){Object.assign(s,{pg:l.pg||new PLG(g.W*BOSS.spawn.pool[0]),mo:l.map?'idle':'in',mt:0,ph:0,on:l.map?1:0,ru:l.map?1:0,u:0,gn:0,bk:2,bl:0,lx:0,dp:[],bb:[],q:{},gr:0,cr:null,frt:0,ex:6});if(l.map)s.age=9;}if(l.pg)s.pg=l.pg;const po=l.po||s.pg.po;s.hh=F.PH(g,g.W*BOSS.spawn.pool[l.ph>1&&l.po?1:0]);
  if(!l.map&&s.mo==='idle'){if(!F.L.J)F.L.J=F.jobs(g);if(F.L.J.length&&(s.jt=(s.jt||0)+1)%3===0)F.L.J.shift()();}
  s.mt+=dt;s.frt+=dt;const m=s.mo,k=s.mt,at=(n,T,fn)=>{if(k>=T&&!s.q[n]){s.q[n]=1;if(k<T+.4)fn();}},stun=(l.st||0)>0&&!dead;
  s.u=s.u+((dead?0:l.won?1:cl((l.n||0)/100,0,1))-s.u)*Math.min(1,dt*(dead?1.1:1.4));if(dead&&s.u<.012)s.u=0;
  /* the plague */
  const fr=l.fr||[],ev=(n,o)=>{if(n==='plop'){s.dp.push({x:o.x,y:o.y,n:1,t:0,big:1});}};if(!l.map&&(!l.pg||dead))s.pg.tick(dt,g,fr,{ev});if(l.won&&!(s.gn>0)&&!RMO)s.gn=.5; /* the engine ticks its own plague until he is beaten. He has won: he croaks and croaks */
  /* loose drops off the ropes, and bubbles in the pool */
  const wet=s.ru>=1&&!dead&&!stun;if(wet&&Math.random()<dt*3.2){const a=Math.round((g.L-x0)/Q),d=F.DR[Math.random()*F.DR.length|0],x=a+d[0];if(x<(g.R-x0)/Q-3)s.dp.push({x:x0+x*Q,y:rim+(4+d[1]+d[2])*Q,v:20,n:0,t:0});}
  for(const d of s.dp){d.t+=dt;if(!d.n){d.v+=700*dt;d.y+=d.v*dt;let y=g.bot-po;for(const f of fr){const e=Math.abs(d.x-f.x);if(e<f.r*.9)y=Math.min(y,f.y-Math.sqrt(f.r*f.r-e*e));}if(d.y>=y){d.y=y;d.n=1;d.t=0;}}else d.n=1+Math.min(3,Math.floor(d.t*11));}s.dp=s.dp.filter(d=>d.n<4);
  if(s.ru>.9&&s.bb.length<6&&Math.random()<dt*2.2)s.bb.push({x:R(g.L+14,g.R-14),r:[1.6,2.4,3][Math.random()*3|0],t:0,T:R(.9,2)});for(const b of s.bb)b.t+=dt;s.bb=s.bb.filter(b=>b.t<b.T+.16);
  if(s.gn>0)s.gn-=dt;
  /* the fumes climb; they stop dead while he is stunned */
  s.ph+=dt*(stun?0:dead?3.4:1.9+s.u*1.2);
  if(dead){if(m!=='dead'){F.mode(s,'dead');s.q={};s.pg.leave();}
   const d=s.dnt;s.on=1-sm(.6,2.6,d);s.ru=1-sm(1.4,3.4,d);
   if(d>.42&&!s.cr){const H=F.crowd(g);s.cr=H.reverse().map(([i,j,r],n)=>({x:x0+i*Q,y:rim+j*Q,r,ph:hs(n,3)*9,fl:hs(n,4)<.5,face:['sit','side','sit','croak','sit','sit2'][Math.floor(hs(n,5)*6)],st:'in',t:0,d:i<2?-1:1,go:2.75+(80+j)/80*1.7+hs(n,6)*.35}));let b=0;const sc=q=>Math.abs(q.x-x0)+(rim-q.y)*4;for(let n=1;n<s.cr.length;n++)if(sc(s.cr[n])<sc(s.cr[b]))b=n;s.cr[b].y=rim;s.cr[b].face='sit';s.cr[b].last=1;s.cr[b].go=5.1;}
   const D=(n,T,fn)=>{if(d>=T&&!s.q[n]){s.q[n]=1;if(d<T+.4)fn();}};D('hit',.02,()=>{shake(7,.5);});D('m',.6,()=>shake(3,1.4));D('all',2.35,()=>shake(4,.3));
   if(d>.7&&d<2.2&&!RMO&&Math.random()<dt*22)A.add({k:'sq',x:x0+R(-30,34)*Q,y:rim-R(0,8)*Q,vx:R(-60,60),vy:-R(30,90),g:420,T:R(.4,.7),col:['#9c7232','#c89c48','#b2e01e','#6fa812'][Math.random()*4|0],s:2});
   if(s.cr)for(const q of s.cr){q.t+=dt;if(q.st==='in'&&d>q.go){q.st='hop';q.t=0;q.n=0;Object.assign(q,F.leapTo(q,g,Y,0));}else if(q.st==='hop'){const u=Math.min(1,q.t/q.T);q.x=lp(q.x0,q.x1,u);q.y=lp(q.y0,q.y1,u)-Math.sin(u*Math.PI)*q.h;if(u>=1){q.n++;if(q.n>1&&(q.x<Y.sl-30||q.x>Y.sr+30||q.y>g.H))q.st='gone';else{q.t=-.07;q.st='wait';}}}else if(q.st==='wait'&&q.t>=0){q.st='hop';q.t=0;Object.assign(q,F.leapTo(q,g,Y,q.n));}}
   if(l.fr&&!s.q.dry){}return;}
  if(m==='in'){at('h1',.35,()=>{shake(3,.18);A.burst(x0-27*Q,rim,['#c89c48','#6b4a22'],5,{v:90,vy:-50,s:2});});at('h2',.72,()=>{shake(3,.18);A.burst(x0+21*Q,rim,['#c89c48','#6b4a22'],5,{v:90,vy:-50,s:2});});at('up',2.02,()=>{shake(8,.5);A.burst(x0-20*Q,rim,['#c89c48','#e8c878','#6b4a22'],12,{v:190,vy:-80,s:2});A.burst(x0+24*Q,rim,['#c89c48','#e8c878','#6b4a22'],12,{v:190,vy:-80,s:2});});
   s.ru=cl((k-2.15)/1.35,0,1);s.on=cl((k-2.1)/1.6,0,1);if(k>=F.IN){s.on=1;s.ru=1;F.mode(s,'idle');s.q={};}return;}
  s.on=1;s.ru=1;
  /* stunned: he goes grey, his eyes spin, everything of his stops */
  if(stun&&m!=='stun'){F.mode(s,'stun');s.gr=0;shake(6,.35);A.burst(x0-6*Q,rim-64*Q,['#ffd43b','#fff6c8','#ffffff'],18,{v:220,vy:-40,s:2});}
  if(m==='stun'){s.gr=cl(s.gr+dt*(stun?5:-3.2),0,1);if(!stun&&s.gr<=0){F.mode(s,'idle');s.gn=.5;}return;}s.gr=0;
  if(m==='lay'){at('e',.62,()=>{if(!l.pg)s.pg.eggsAt(x0+R(-12,6)*Q,rim+4*Q);shake(2,.15);});if(k>1.5){F.mode(s,'idle');s.q={};}}
  /* eyes: he follows the fruit in your hand, blinks slowly, and blows up his throat when his bar goes up */
  if(s.bl>0)s.bl-=dt;else if((s.bk-=dt)<=0){s.bl=.34;s.bk=R(2.2,5);}const hx=l.hx!=null?l.hx:x0;s.lx+=(cl((hx-x0)/(g.W*.38),-1,1)-s.lx)*Math.min(1,dt*5);},
 leapTo(q,g,Y,n){const d=q.d,far=n?70+hs(q.ph*9,n)*50:Math.max(24,(d<0?q.x-(g.L-8):g.R+8-q.x)*(.7+hs(q.ph,2)*.5)),x1=q.x+d*far,out=x1<g.L-4||x1>g.R+4,y1=out?Math.max(q.y,Y.rim)+(n?150+hs(q.ph,n)*90:70):Y.rim;return{x0:q.x,y0:q.y,x1,y1,h:out&&n?50:46+hs(q.ph,5)*34,T:n?.6:.5,fl:d<0};},

 /* ---- drawing ---- */
 bg0(c,g,s,t){const Y=F.lay(g),u=s.u||0;F.blit(c,F.p('fd',()=>F.field(g)),Y);if(u>0){const a=c.globalAlpha;c.globalAlpha=a*u*.42;c.fillStyle='#5c6418';c.fillRect(Y.sl-8,Y.st-8,Y.sr-Y.sl+16,g.H-Y.st+16);c.globalAlpha=a;}},
 bg(c,g,s,t){const Y=F.lay(g);if(s.pg)F.blit(c,F.fumes(s,Y,s.u,s.on,s.ph,s.mo==='stun'?0:s.frt),Y);
  /* behind the rim while he climbs */
  if(s.mo==='in'&&s.mt<2.02){const k=s.mt,h=k<1.05?62:k<1.62?52:0,dy=k<1.0?70:k<1.16?lp(70,52,st((k-1)/.16,8)):k<1.66?52:Math.round(lp(52,-4,Math.pow(st((k-1.66)/.36,12),.8)));if(k<1)return;c.save();c.beginPath();c.rect(Y.sl-20,Y.st-20,Y.sr-Y.sl+40,Y.rim-Y.st+20);c.clip();const lx=k<1.28?0:k<1.44?-1:k<1.6?1:0,sh=k>1.2&&k<1.27?.96:.34;F.blit(c,F.body(0,0,0,0),Y,0,dy);F.blit(c,F.face({sh,lk:[lx,0]}),Y,0,dy);c.restore();}},
 clip(c,g,Y){c.beginPath();c.rect(g.L,Y.rim-6*Y.Q,g.R-g.L,g.bot-Y.rim+6*Y.Q);c.clip();},
 /* the picture is as deep as the pool will ever be in this phase, held down while it rises */
 sink(s,g){const h=s.hh,p=s.l&&s.l.po?s.l.po/F.lay(g).Q+2:h;return Math.round((1-cl(s.ru*1.15,0,1))*(h+2)+(h-p)*cl(s.ru*1.15,0,1));},
 back(c,g,s,t){const Y=F.lay(g);if(!s.pg)return;c.save();F.clip(c,g,Y);F.blit(c,F.p('pl'+s.hh,()=>F.pool(g,s.hh)),Y,0,F.sink(s,g));c.restore();},
 front(c,g,s,t){const Y=F.lay(g),{Q}=Y,P=g.P;if(!s.pg)return;const tm=s.frt,sk=F.sink(s,g),pg=s.pg,put1=(b,x,y,q)=>{c.imageSmoothingEnabled=false;c.drawImage(b.cv,Math.round(x+b.ax*q),Math.round(y+b.ay*q),b.w*q,b.h*q);};
  c.save();F.clip(c,g,Y);
  for(const q of pg.toads)if(q.coat>0&&q.f){const f=q.f,n=Math.max(1,Math.round(q.coat*8));put1(F.p('ct'+[f.l,Math.round(f.r),n],()=>T.coat(f.l,f.r/P,.12+n/8*.88,1)),f.x,f.y,P);}
  if(sk<s.hh+2){c.globalAlpha=.66;F.blit(c,F.p('pl'+s.hh,()=>F.pool(g,s.hh)),Y,0,sk);c.globalAlpha=1;pg.back(c,P,tm);F.blit(c,F.p('lp'+s.hh+(RMO?0:Math.floor(tm*6)%8),()=>F.lip(g,s.hh,RMO?0:Math.floor(tm*6)%8)),Y,0,sk);
   for(const b of s.bb){const n=b.t>b.T?4:Math.min(3,Math.floor(b.t/b.T*5));put1(F.bubb(b.r,n),b.x,g.bot-(s.hh-1.5)*Q+sk*Q,Q);}}
  for(const f of pg.fx)if(f.k==='pop')put1(F.p('po'+[f.l,Math.floor(f.t/.34*4)],()=>T.pop(f.r/P*.8,[lpc(FRUIT[f.l][0]),FRUIT[f.l][0]],Math.floor(f.t/.34*4)*.9)),f.x,f.y,P);
  pg.draw(c,P,tm);
  for(const d of s.dp)put1(F.drop(d.n),d.x,d.y,Q);
  if(s.ru>0){const u=Math.round(s.ru*12)/12,f=RMO||s.mo==='stun'?0:Math.floor(tm*6)%12;F.blit(c,F.p('dr'+u+(u<1?'':f),()=>F.drips(g,u,u<1?0:f)),Y);}
  c.restore();
  if(s.mo==='dead'){F.dying(c,g,s,Y);return;}
  if(s.mo==='in'){const k=s.mt;if(k<2.02){if(k>.35)F.blit(c,F.hand(-1),Y,0,k<.42?-2:0);if(k>.72)F.blit(c,F.hand(1),Y,0,k<.79?-2:0);return;}const dy=k<2.1?1:k<2.18?-1:0,u=Math.round(cl((k-2.15)/1.3,0,1)*8);F.blit(c,F.body(0,0,0,u),Y,0,dy);F.blit(c,F.face({sh:k<2.3?.7:.34,lk:[0,0]}),Y,0,dy);return;}
  const f=RMO?0:Math.floor(tm*8)%F.NF,k=s.mt;
  if(s.mo==='stun'){const gr=Math.round(s.gr*4),wob=k<.12?(Math.floor(k*30)%2?2:-2):!((s.l.st||0)>0)?(Math.floor(tm*16)%2?1:-1):0,dy=k<.1?2:Math.round(Math.sin(tm*1.7)*.8),ff=Math.floor(tm*3)%F.NF,sp=Math.floor(tm*9)%8;
   F.blit(c,F.body(ff-ff%3,0,6,8,gr),Y,wob,dy);F.blit(c,F.face(gr>1?{sh:0,sp,bw:3}:{sh:.06,ps:.5,bw:3},gr),Y,wob,dy);if(gr>1)F.blit(c,F.tong(Math.round(Math.sin(tm*2.6))),Y,wob,dy);
   if(gr>1)for(let q=0;q<5;q++){const a=tm*2.6+q*1.2566,z=Math.sin(a);if(z>-.86)F.blit(c,F.star((q+Math.floor(tm*5))%2),Y,-10+Math.round(Math.cos(a)*34)+wob,-80+Math.round(z*5)+dy);}return;}
  let sc=0,sh=.34;if(s.mo==='lay'){sc=k<.5?Math.round(sm(0,.42,k)*6):k<.74?Math.max(0,Math.round(6-(k-.5)*30)):0;sh=k<.62?.7:k<.9?.5:.34;}else if(s.gn>0)sc=Math.round(Math.sin((1-s.gn/.5)*Math.PI)*3);
  if(s.bl>0){const q=1-s.bl/.34;sh=q<.2?.62:q<.62?.97:.62;}
  const up=!sc&&F.br(f)>1?-1:0,dy=s.mo==='lay'&&k>.56&&k<.7?1:0;F.blit(c,F.body(f,sc),Y,0,dy);F.blit(c,F.face({sh,lk:[Math.round(s.lx*2)/2,0]}),Y,0,dy+up);},
 /* he freezes, runs like wax off a pile of toads that has his shape, they all look at you, and then they go */
 dying(c,g,s,Y){const d=s.dnt,P=g.P,{Q}=Y,x0=Y.x0,tm=s.frt;
 if(s.cr)for(const q of s.cr){if(q.st==='gone')continue;const i=Math.round((q.x-x0)/Q),j=(q.y-Y.rim)/Q;if(q.st==='in'&&d<2.3){const n=cl((d-.5)/1.75,0,1)*20;let e=-1e9;for(let a=-5;a<6;a+=2)e=Math.max(e,F.meltTop(i+a,n));if(e<j-7)continue;}
   const w=Math.floor(tm*5+q.ph*3),k=q.st==='hop'?(q.t<.05?'duck':'leap'):q.st==='wait'?'duck':d<2.35?(w%7===0?'blink':q.face):d>2.45&&d<2.62?'blink':w%6<2&&q.face==='sit'?'sit2':q.face;small(c,k,q.x,q.y,P,q.fl);}
  if(d<.5){const w=RMO?0:Math.floor(d*30)%2?1:-1;F.blit(c,F.melt(0),Y,w,0);if(d<.07){}}
  else if(d<2.3){const n=Math.min(20,Math.floor((d-.5)/1.75*20));if(n<20)F.blit(c,F.melt(n),Y);}},
 /* the top of what is left of him in column i, in cells above the rim */
 meltTop(i,n){let T0=F.L.mt;if(!T0){const b=F.B({br:0});T0=F.L.mt={};for(let x=-60;x<60;x++){let y=-96;while(y<8&&!K.has(b,x,y))y++;T0[x]=y;}}return(T0[i]==null?8:T0[i])+F.slide(i,Math.floor(n));},
 /* pictures he will need, one at a time while he is only sitting there, so nothing has to be made in the middle of a move */
 jobs(g){const J=[];{const h=F.PH(g,g.W*BOSS.spawn.pool[1]);J.push(()=>F.p('pl'+h,()=>F.pool(g,h)));}for(let f=0;f<F.NF;f++)J.push(()=>F.body(f));for(let k=1;k<=6;k++)J.push(()=>F.B({sac:k/6,mo:0}));for(let f=0;f<12;f++)J.push(()=>F.p('dr1'+f,()=>F.drips(g,1,f)));for(let f=0;f<8;f++)for(const q of[0,1]){const h=F.PH(g,g.W*BOSS.spawn.pool[q]);J.push(()=>F.p('lp'+h+f,()=>F.lip(g,h,f)));}for(let f=0;f<F.NF;f+=3)J.push(()=>F.body(f,0,6,8,4));for(let n=0;n<20;n++)J.push(()=>F.melt(n));for(let q=0;q<8;q++)J.push(()=>F.face({sh:0,sp:q,bw:3},4));return J;}
};
const lpc=h=>K.mix(h,'#2a0a14',.4);
})();
}
/* ---------- Spawn's run map (24 Dec 2026): the Cane Fields at Sundown. North Queensland sugar country: a mill smoking on the horizon, a cane train hauling its bins past it, cane in flower on the top terrace,
 cut cane and a toad-crossing sign in the middle, and at the bottom a farm dam gone green. The path ends on its bank.
 On the walk he is asleep in the dam, only his back and his shut eyes above the water, easy to take for a mossy rock. One eye opens a crack now and then.
 At the boss stop the eyes open and find the player, he heaves himself up out of the water, the toxin runs, the fumes climb and he croaks. Young toads hop about on the bank, tadpoles go round in the dam.
 When Start jar is pressed his tongue shoots out, sticks to the player, snaps back, and he gulps (go:{dur}).
 He is drawn by his own kit (CTD, spawn.js), whole poses shrunk once with NBM at 4/7 of his jar size and cached. Everything else is drawn cell by cell on the 96x160 grid. All of it runs on whole cycles.
 Needs map-kit.js, nbmap.js (NBM), boss-maestro.js (NBK) and spawn.js. Without CTD the map still draws, with no Spawn. ---------- */
(()=>{const f=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,tufts,signs,clouds,rock,mist,drift,zz}=MK;
const C={sky:['#1c0f36','#2a143e','#3c1a48','#56224e','#742c4e','#96384a','#b84a42','#d8643a','#f08a3e','#ffb858'],
 cloud:['#e08a5a','#a04a52','#6a2c50','#461e46'],sun:['#fff0a8','#ffd866','#ffb040','#f08a3e'],far:['#5a2648','#46203e','#341832'],
 g1:['#8a7a34','#74662c','#5e5426','#4a4220','#38321a'],g2:['#9a5c34','#84492c','#6c3a26','#542c20','#3e2018'],g3:['#80602e','#6a4e28','#563e22','#42301c','#302216'],
 brick:['#c07a48','#a05e3a','#7e462e','#5e3224','#40201a'],
 path:['#d0a060','#b48448','#946838','#724e2c','#4e3420'],plank:['#a07848','#84603a','#68482c','#4c3220','#342216'],
 cane:['#a8c050','#7e9a38','#567628','#38561e','#223c16'],stalk:['#c8b060','#9a8a40','#6a6a2c'],plume:['#ffd8b0','#f0b088','#c88068'],
 slime:['#2c4a10','#3e6614','#5a8a1a','#86b826','#b8e23a','#e8ff8a'],scum:['#b8e23a','#86b826'],
 iron:['#c8c0b8','#8e8a8c','#5e5a64','#3a3644'],yel:['#ffe04a','#f0b820','#b07c14'],blk:'#1a1020',mill:['#8a5a58','#6a4048','#4c2c3c','#fff0a8'],
 toad:['#e8c878','#c49448','#946a30','#64441f','#3a2414'],belly:'#f4e0b0',eye:'#ffc030',tong:['#ffa0a8','#e8606c','#a83848'],fume:['#e4e86a','#b8bc38','#82862a','#54581e'],cloth:['#6a8a24','#52701c','#3a5414','#24380c']};
const sp=sprs(),TAU=Math.PI*2,HAS=()=>typeof CTD!=='undefined'&&typeof NBK!=='undefined'&&typeof NBM!=='undefined';
/* the dam: the right of the floor, a wavy bank, never on the path */
const bankX=y=>53+Math.sin(y/6)*1.6+Math.sin(y/2.7+2)*.8+Math.max(0,138-y)*.75+Math.max(0,y-153)*-.8,bankY=x=>121+Math.sin(x/6)*1.4+Math.sin(x/2.7)*.6-Math.max(0,x-78)*.9;
const dam=(x,y)=>zz(x,y)===5&&mpd(x,y)>=4.6&&x>bankX(y)&&y>bankY(x);
const shore=(x,y)=>!dam(x,y)&&zz(x,y)===5&&mpd(x,y)>=3.4&&(dam(x+2,y)||dam(x+1,y)||dam(x,y+2)||dam(x+2,y+1));
/* cane: a clump of jointed stalks with arching leaves, h tall, a flower plume on some */
function cane(G,x,y,h,fl){ob(G);for(const[dx,k]of[[-2,.82],[2,.9],[0,1]]){const n=Math.round(h*k);for(let j=0;j<n;j++){px(G,x+dx,y-j,j%3===2?C.stalk[2]:C.stalk[dx?1:0]);}
  const t=y-n;for(const[s,l,q]of[[-1,5,.5],[1,5,.45],[-1,4,-.35],[1,4,-.3]])for(let i=1;i<=l;i++)px(G,x+dx+s*i,Math.round(t+1-i*(q<0?.8:.9)*1+i*i*(q<0?.12:.24)),C.cane[i===l?2:i>2?1:q<0?0:2]);
  for(const s of[-1,1])for(let i=1;i<4;i++)px(G,x+dx+s*i,Math.round(t+n*.45-i+i*i*.45),C.cane[i>2?3:2]);
  if(fl&&k!==.82)for(let j=0;j<4;j++){px(G,x+dx+(j>2?1:0),t-1-j,C.plume[j===0?2:j<3?0:1]);if(j>0&&j<3)px(G,x+dx+1,t-1-j,C.plume[2]);}}ol(G);}
/* cut cane: a row of short stubs and a trash of dry leaf */
function stubs(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*4;if(mpd(X,y)<4)continue;px(G,X,y,C.stalk[2]);px(G,X+1,y,K);px(G,X,y-1,C.stalk[1]);px(G,X,y-2,C.stalk[0]);px(G,X+1,y-1,C.stalk[2]);px(G,X-1,y+1,C.g2[4]);px(G,X,y+1,C.g2[4]);if(k%2)px(G,X+2,y+1,C.stalk[1]);}}
/* a heap of cut cane, butts to the front */
function heap(G,x,y){ob(G);for(let r=0;r<3;r++)for(let i=0;i<5-r;i++){const X=x+r*1.5+i*3,Y=y-r*3;for(const[a,b,c]of[[0,0,1],[1,0,0],[0,-1,0],[1,-1,1],[2,0,2],[2,-1,2]])px(G,X+a,Y+b,C.stalk[c]);px(G,X+1,Y-(r+i)%2,C.belly);}ol(G);}
/* the toad-crossing sign: a yellow diamond on a post */
const SG=['.....kk','..kkkyk','.kkkkkk','kkkkkk.','kk..kk.'];
function road(G,x,y){ob(G);for(let j=0;j<8;j++){px(G,x+7,y-j,C.iron[1]);px(G,x+8,y-j,C.iron[2]);}for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.abs(i)+Math.abs(j);if(d>7)continue;px(G,x+7+i,y-14+j,d===6?C.blk:i+j>4?C.yel[1]:C.yel[0]);}grid(SG,{k:C.blk,y:C.yel[0]},G,x+4,y-16);ol(G);}
/* a rainwater tank on a stand */
function tank(G,x,y){ob(G);for(const X of[x+1,x+9])for(let j=0;j<6;j++)px(G,X,y-j,C.plank[j%2?2:3]);rect(G,x,y-7,11,1,C.plank[1]);for(let j=0;j<9;j++)for(let i=0;i<11;i++){const u=i/10;px(G,x+i,y-8-j,j%3===2?C.iron[u<.7?2:3]:u<.12?C.iron[1]:u<.36?C.iron[0]:u<.7?C.iron[1]:C.iron[2]);}for(let i=2;i<9;i++)px(G,x+i,y-17,C.iron[1]);px(G,x+3,y-9,'#a05e3a');px(G,x+3,y-10,'#a05e3a');px(G,x+7,y-13,'#a05e3a');ol(G);}
/* the mill: sheds and two stacks on the horizon */
function mill(G,x){const y=mT(x+8)+1;ob(G);for(let i=0;i<19;i++){const r=i<11?Math.abs(i-5)*.45:2;for(let j=0;j<7-r;j++)px(G,x+i,y-j,i===0||i===11?C.mill[2]:j>5-r?C.mill[0]:C.mill[1]);}for(const[X,h]of[[x+13,15],[x+16,12]])for(let j=6;j<h;j++){px(G,X,y-j,C.mill[0]);px(G,X+1,y-j,C.mill[2]);if(j===h-2){px(G,X,y-j,C.mill[2]);px(G,X+1,y-j,C.mill[1]);}}for(const i of[2,5,8,13,16])px(G,x+i,y-2,C.mill[3]);const id=G.n;for(let k=0;k<G.c.length;k++)if(G.o[k]===id)G.o[k]=-3;}
/* reeds at the water */
function reed(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*3,h=6+Math.floor(hs(x,k)*4),s=k%2?1:-1;for(let j=0;j<h;j++){const q=X+(j>h*.6?s:0);px(G,q,y-j,C.cane[j>h-3?0:1]);px(G,q+1,y-j,C.cane[3]);}if(k%2===0){ob(G);for(let j=0;j<4;j++)px(G,X+s,y-h-j,C.plank[j===3?0:j===0?3:1]);ol(G);}}}
function world(){const G=cg();sky(G,C.sky,{pw:1.05,lx:20,ly:29,lr:20,la:2.4});stars(G,8,['#6a4a78','#c8a0b0'],9);
 /* the sun, half down, cut by bands of haze */
 for(let y=17;y<34;y++)for(let x=8;x<34;x++){const d=Math.hypot(x+.5-20,y+.5-27);if(d>8.2||y>mT(x))continue;if((y===27||y===30)&&hs(x>>2,y)>.35)continue;px(G,x,y,C.sun[d>7.2?2:y>28?1:0]);}
 ridge(G,x=>2.5+Math.max(0,8-Math.abs(x-52)*.42)+vn(x/6,3)*2,C.far,{lit:1});mill(G,68);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:4,tint:(x,y,z,col,v,d)=>{
  if(z===3&&(y-zt3(x))%6===0&&hs(x>>1,y)>.25&&mpd(x,y)>4)return C.g2[3];/* plough lines */
  if(z===5&&dam(x,y)){const s=vn(x/7,y/2.6),e=dam(x-3,y)&&dam(x,y-3);return e?C.slime[s>.66?2:s<.3?0:1]:C.slime[2];}
  if(z===5&&shore(x,y))return C.g3[(x*3+y)%5===0?2:3];return null;}});
 wall(G,2,C.brick,{st:'stone',moss:C.cane.slice(1,3)});wall(G,4,C.brick,{st:'stone',moss:C.slime.slice(3)});
 lane(G,{p:C.path,f:C.plank,st:'sand'});
 /* scum along the bank */
 for(let y=112;y<H;y++)for(let x=0;x<W;x++)if(dam(x,y)&&(!dam(x-1,y)||!dam(x,y-1)))px(G,x,y,C.scum[(x*2+y)%3?0:1]);
 /* the poison seeps over the wall into the dam: one wet sheet that breaks into runs */
 {const at=(x,j)=>{for(const[c,w,l]of[[81,1.5,7],[86.2,2.2,13],[91,1.6,10]]){const q=j/l,r=w*(1.25-q*.75+(q>.7?(q-.7)*2:0));if(j<l&&Math.abs(x+.5-c)<r)return 1;}return j<2&&x>78&&x<94&&j<1+hs(x>>1,4)*1.6;};
  for(let x=77;x<95;x++)for(let j=0;j<14;j++){if(!at(x,j))continue;const L=!at(x-1,j),R0=!at(x+1,j),B=!at(x,j+1);px(G,x,mEB(x)+j,C.slime[j===0?5:L?4:R0||B?2:x%5===1&&j%6===3?5:3]);}}
 /* the top terrace: cane in flower, both sides of the path */
 for(const[x,y,h,fl]of[[5,44,13,1],[12,42,11,0],[70,41,12,1],[79,40,11,0],[89,42,13,1],[6,55,15,1],[14,56,13,1],[74,54,15,1],[83,56,14,0],[92,55,15,1],[66,57,12,1],[27,57,10,0]])if(mpd(x,y)>6)cane(G,x,y,h,fl);
 for(const[x,y]of[[36,56],[48,40],[56,55]])tufts(G,x,y,C.cane,3);
 /* the middle terrace: cut cane, the heap, the sign, the tank */
 for(const[x,y,n]of[[3,79,4],[52,78,4],[22,100,1],[50,86,6]])stubs(G,x,y,n);heap(G,60,97);tank(G,82,92);road(G,4,97);
 for(const[x,y]of[[24,86],[52,94],[78,100]])tufts(G,x,y,C.cane,2);
 /* the floor */
 reed(G,93,150,1);reed(G,72,119,2);rock(G,8,124,3.4,2.2,C.brick,C.cane[1]);rock(G,20,154,2.6,1.7,C.brick);for(const[x,y]of[[6,140],[20,120],[26,136],[38,156],[4,156]])tufts(G,x,y,C.cane,3);
 /* a string of his eggs lying in the shallows */
 for(let k=0;k<16;k++){const x=58+k,y=157+Math.round(Math.sin(k*.9)*1.2);if(!dam(x,y))continue;px(G,x,y,k%2?C.blk:'#dff0b0');px(G,x,y-1,'#b8d878');px(G,x,y+1,C.slime[1]);}
 return MK.cv(G);}
const zt3=x=>mEA(x)+MFH;
function fore(){const G=cg();ob(G);for(const[x,s,h]of[[0,1,15],[4,1,11],[95,-1,13],[91,-1,9]])for(let q=0;q<3;q++)for(let i=0;i<h;i++){const X=x+s*(i*.35+q*2)+s*i*i*.02*(q+1),Y=161-i+i*i*.03*(q+1);px(G,X,Y,C.cane[i>h-3?1:2+(q&1)]);px(G,X+s,Y,C.cane[3]);}ol(G);return MK.cv(G);}
const sign=signs({post:C.plank,board:C.plank,cloth:C.cloth,orn:G=>{for(const[x,y,c]of[[11,1,0],[12,1,1],[13,2,2],[10,2,1],[12,0,0]])px(G,x,y,C.cane[c]);},born:G=>{for(const[x,y,c]of[[14,4,4],[14,5,4],[14,6,3],[5,4,4],[5,5,3]])px(G,x,y,C.slime[c]);}});
/* ---- small things, hand drawn ---- */
const TL={o:C.toad[4],a:C.toad[0],b:C.toad[1],c:C.toad[2],d:C.toad[3],e:C.eye,w:C.belly,k:C.blk};
const TO={sit:['..oo...oo..','.oeeoooeeo.','.okebbbeko.','oabbbbbbbao','obdddddddbo','obwwwwwwwbo','ocbwwwwwbco','ocoooooooco'],sit2:['...........','..oo...oo..','.oeeoooeeo.','.okebbbeko.','oadddddddao','obwwwwwwwbo','ocwwwwwwwco','ocoooooooco'],bl:['..oo...oo..','.occooocco.','.oddbbbddo.','oabbbbbbbao','obdddddddbo','obwwwwwwwbo','ocbwwwwwbco','ocoooooooco'],
 leap:['........ooo..','.....oooeko..','...ooabbbbbo.','..obbbbbbbbbo','.occcbbwwwwo.','occoooccoooo.','ooo...occo...','.............']};
const td=(k,fl)=>sp('td'+k+(fl?1:0),13,8,G=>{const g=TO[k],w=g[0].length;grid(fl?g.map(r=>[...r].reverse().join('')):g,TL,G,k==='leap'?0:1,0);});
const tad=(k,fl)=>sp('tp'+k+(fl?1:0),6,3,G=>grid((k?['.kk...','kkkkd.','.kk.d.']:['.kk.d.','kkkkd.','.kk...']).map(r=>fl?[...r].reverse().join(''):r),{k:C.blk,d:'#2e2434'},G,0,0));
const puff=(n,q)=>sp('pf'+n+q,13,11,G=>{const r=[1.6,2.6,3.8,4.8][n];ob(G);ball(G,6.5,5.5,r*1.15,r,C.fume);if(n>1){px(G,6+q,5,C.fume[0]);px(G,7+q,4,C.fume[0]);px(G,8,5+q,C.fume[2]);px(G,7,6,C.fume[2]);}if(q===2)for(let k=0;k<G.c.length;k++)if(by(k%13,(k/13)|0)<.5)G.c[k]=null;});
/* the cane train, far off along the horizon: a little loco and nine wire bins */
const train=sp('trn',62,6,G=>{const D=['#3a2034','#5a3040','#ffd866'];rect(G,0,1,7,4,D[1]);rect(G,5,0,4,5,D[1]);px(G,6,1,D[2]);px(G,1,0,D[0]);px(G,0,3,D[2]);for(const x of[1,4,7])px(G,x,5,D[0]);for(let k=0;k<9;k++){const x=11+k*5.6|0;rect(G,x,2,4,3,D[0]);px(G,x,1,C.stalk[1]);px(G,x+1,1,C.stalk[0]);px(G,x+2,1,C.stalk[1]);px(G,x+3,2,D[1]);px(G,x,5,D[0]);px(G,x+3,5,D[0]);px(G,x-1,4,D[0]);}});
/* ---- him ---- */
const R7=4/7,MX=72,MY=151,WL=149;
const base={},bs=(br,sac,mo)=>base[br+'|'+sac+'|'+mo]||(base[br+'|'+sac+'|'+mo]=CTD.base({br,sac,mo}));
/* one pose at the jar's size, then 4/7 of it: br 0..2, s throat 0..3, m mouth 0..9, u toxin 0..1, p its loop 0..7, e eyes */
const EY={shut:{sh:1},crack:{sh:.72,lk:[-1,0]},open:{sh:.34,lk:[-1.5,.5]},half:{sh:.62,lk:[-1,0]},wide:{sh:.1,lk:[-2,.5],bw:2}};
const pose=(br,s,m,u,p,e)=>{const k='sp'+[br,s,m,u,p,e].join();return NBM.fr(k,()=>{const G=CTD.copy(bs(br,s/3,m));if(u)CTD.wet(G,p/8,u,0);CTD.eyes(G,EY[e]);const b=NBK.bake(G);return NBM.shrink(NBM.comp([[b,0,0]]),R7);});};
/* the ragged waterline across him */
const wl=(x,k)=>WL+Math.round(Math.sin(x*.8+k*1.57)*.8+Math.sin(x*.33-k*1.57)*.6);
const CLP={};function wet(c,y,k,key){const kk=key+'@'+y+':'+k;if(CLP[kk])return CLP[kk];const cv=document.createElement('canvas');cv.width=c.w;cv.height=c.h;const x=cv.getContext('2d'),X0=MX-c.ox,Y0=y-c.oy;x.drawImage(c.cv,0,0);for(let i=0;i<c.w;i++){const L=wl(X0+i,k)-Y0;if(L<c.h)x.clearRect(i,Math.max(0,L),1,c.h);}return CLP[kk]={cv,w:c.w,h:c.h,x:X0,y:Y0};}
const ring=(k,w)=>sp('rg'+k+':'+w,w+8,4,G=>{for(let x=0;x<w+8;x++){const e=Math.abs(x-(w+8)/2)/((w+8)/2),Y=1+Math.round(Math.sin(x*.8+k*1.57)*.8);if(e>.97)continue;px(G,x,Y,C.slime[e<.8?5:3]);if((x+k)%4!==0)px(G,x,Y+1,C.slime[e<.7?3:2]);if(e>.7&&(x+k)%3===0)px(G,x,Y-1,C.slime[4]);}});
const drop=(n)=>sp('dr'+n,2,3,G=>{px(G,0,0,C.slime[4]);px(G,0,1,C.slime[5]);if(n){px(G,1,1,C.slime[3]);px(G,0,2,C.slime[3]);}});
const ez=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
/* ---- the tongue: from his mouth to the player and back ---- */
const TM=[61,121],TP=[47,141],DUR=1.3,reach=g=>g<.2?0:g<.32?(g-.2)/.12:g<.44?1:g<.66?1-Math.pow((g-.44)/.22,1.4):0;
function tongue(g){const v=reach(g);if(v<=0)return null;const q=Math.round(v*12)/12;return{k:'tg'+q,x:36,y:112,w:38,h:40,z:160,cv:sp('tg'+q,38,40,G=>{const x0=TM[0]-36,y0=TM[1]-112,x1=x0+(TP[0]-TM[0])*q,y1=y0+(TP[1]-TM[1])*q;ob(G);const P=[];for(let i=0;i<=6;i++){const u=i/6;P.push([x0+(x1-x0)*u-Math.sin(u*Math.PI)*2*q,y0+(y1-y0)*u-Math.sin(u*Math.PI)*3*q,1.1+(u>.8?.8:0)]);}rope(G,P,C.tong);ol(G);})};}
function pl(){const g=MK.ST.go;if(g==null||g<0||g<.32)return null;if(g<.44)return{dx:Math.floor(g*40)%2,dy:0};if(g<.66){const v=1-reach(g);return{dx:Math.round((TM[0]-TP[0])*v),dy:Math.round((TM[1]-TP[1])*v*.9)};}return{hide:1};}
MAPS.spawn={world,fore,sign,pl,go:{dur:DUR},
 fx(b,t,P,ms){const ea=MK.ST.ea,go=MK.ST.go,k4=Math.floor(t*3)%4,q8=Math.floor(t*8);
  clouds(b,t,[[2,5,.6,20],[1,11,.9,70],[0,2,.45,0]],C.cloud,sp,'spc');
  /* mill smoke, two stacks, each puff grows and thins; whole cycles */
  for(const[X,Y,ph]of[[82,16,0],[85,19,.5]])for(let k=0;k<5;k++){const u=((t/7+ph+k/5)%1+1)%1,n=u<.2?0:u<.55?1:2;if(u>.92)continue;b.push({k:'ms'+n+(u>.7?2:0),x:Math.round(X-6-u*20),y:Math.round(Y-6-u*9),w:13,h:11,bk:1,cv:sp('ms'+n+(u>.7?2:0),13,11,G=>{const r=[1.2,2,2.9][n];ball(G,6.5,5.5,r*1.3,r,['#c07868','#96586a','#6e3e5c','#4e2a4c']);if(u>.7)for(let i=0;i<G.c.length;i++)if(by(i%13,(i/13)|0)<.5)G.c[i]=null;})});}
  /* the cane train: 44 s from side to side, seen only while on the map */
  {const x=Math.round(96-((t*4.2)%190));if(x>-62)b.push({k:'trn',x,y:27,w:62,h:6,bk:1,cv:train});}
  /* the skin of the dam: slow glints, 12 steps on a 4 s cycle */
  {const k=Math.floor(t*3)%12;b.push({k:'dm'+k,x:50,y:112,w:46,h:H-112,bk:1,cv:sp('dm'+k,46,H-112,G=>{for(let y=112;y<H;y++)for(let x=50;x<W;x++){if(!dam(x,y)||!dam(x-1,y)||!dam(x+1,y)||!dam(x,y-1))continue;const row=Math.floor(hs(y,5)*12),u=(x+k*(y%2?1:-1)+row+120)%12;if(u<3&&hs(y,9)>.5)px(G,x-50,y-112,C.slime[u===1?4:3]);}})});}
  /* a bubble comes up and bursts, 3 of them on 5 s cycles */
  [[72,155,0],[90,140,1.7],[61,152,3.4]].forEach(([X,Y,ph],i)=>{const u=(t+ph)%5;if(u<1){const n=u<.3?0:u<.75?1:2;b.push({k:'bb'+n,x:X-2,y:Y-2,w:5,h:4,z:Y,cv:sp('bb'+n,5,4,G=>{if(n===2){px(G,0,1,C.slime[5]);px(G,4,1,C.slime[5]);px(G,2,0,C.slime[4]);}else{ob(G);ball(G,2.5,2.5,1+n*.8,1+n*.6,[C.slime[5],C.slime[4],C.slime[3],C.slime[2]]);}})});}});
  /* tadpoles, round and round in the shallows */
  for(let i=0;i<5;i++){const a=t*(.32+i*.03)*TAU/6+i*1.9,X=Math.round(78+Math.cos(a)*(9+i*1.6)),Y=Math.round(155+Math.sin(a)*2.6+(i%2?1:-1)),fl=Math.sin(a)<0;if(dam(X,Y)&&dam(X+5,Y+1)&&X<91)b.push({k:'tp'+(Math.floor(t*6+i)%2)+(fl?1:0),x:X,y:Y,w:6,h:3,z:152+i*.1,cv:tad(Math.floor(t*6+i)%2,!fl)});}
  /* young toads: on the bank, by the cane, on the heap. Each sits, blinks, and hops to its other spot and back on its own 12 to 17 s cycle */
  [[8,139,17,149,13,0],[36,124,42,133,17,6],[62,88,72,90,15,3],[30,83,16,88,14,9],[84,101,74,102,12,5]].forEach(([x0,y0,x1,y1,T,ph],i)=>{const u=((t+ph)%T)/T,j=.55/T;let x=x0,y=y0,k='sit',fl=x1<x0;if(u>=.5){x=x1;y=y1;fl=!fl;}const s=u>=.5?u-.5:u,v=(s-(.5-j))/j;if(v>0){const from=u>=.5?[x1,y1]:[x0,y0],to=u>=.5?[x0,y0]:[x1,y1];x=from[0]+(to[0]-from[0])*v;y=from[1]+(to[1]-from[1])*v-Math.sin(v*Math.PI)*8;k='leap';}else{const w=Math.floor(t*4+i*3)%16;k=w===0?'bl':w%4===1?'sit2':'sit';}
   const lf=k==='leap'&&(u>=.5?x0:x1)<(u>=.5?x1:x0);b.push({k:'td'+k+(lf?1:0),x:Math.round(x)-6,y:Math.round(y)-7,w:13,h:8,z:Math.round(Math.max(y0,y1)),cv:td(k,lf)});});
  if(!HAS())return;
  /* asleep in the dam: his back and his shut eyes. One eye line opens a crack for a second every 11 s */
  const dy=ea>=0?Math.round(29*(1-ez((ea-.55)/.75))-(ea>1.2&&ea<1.36?2:0)):29,up=ea>=1.3;
  let br=[0,0,1,1,2,2,1,1][Math.floor(t*(up?4:2))%8],s=0,m=0,u=0,p=0,e='shut';
  if(!(ea>=0)){br=br>1?1:br;const w=t%11;e=w>9.6&&w<10.8?'crack':'shut';}
  else if(ea<.55){br=0;e=ea<.2?'shut':ea<.36?'crack':'open';}
  else if(ea<1.3){br=0;e='open';}
  else{u=Math.min(1,Math.floor((ea-1.3)/.7*4)/4);p=Math.floor(t*6)%8;const w=(ea-1.9)%8;if(w>=0&&w<.9){s=w<.12?1:w<.24?2:w<.6?3:w<.74?2:1;e='half';br=0;}else e=t%4<.1||t%4>3.9?'half':t%4<.2?'shut':'open';}
  if(go>=0){u=1;br=0;s=0;p=0;e='wide';m=go<.1?4:go<.68?9:0;if(go>=.68){e=go<.8?'half':'shut';s=go<.86?3:go<.98?2:go<1.08?1:0;}}
  const c=pose(br,s,m,u,p,e),Y=MY+dy+(go>=.1&&go<.2?1:0),key=[br,s,m,u,p,e].join(),S=wet(c,Y,k4,key);
  b.push({k:'sb'+key+Y+k4,x:S.x,y:S.y,w:S.w,h:S.h,cv:S.cv,z:146});
  /* the ring where he breaks the water */
  {const w=dy>20?28:dy>8?36:40,sx=MX-w/2+(dy>16?1:3);b.push({k:'rg'+k4+':'+w,x:Math.round(sx),y:WL-2,w:w+8,h:4,cv:ring(k4,w),z:146.5});}
  /* the water he throws up as he rises */
  if(ea>.6&&ea<1.9)for(let i=0;i<14;i++){const v=ea-.6-hs(i,2)*.5;if(v<0||v>.7)continue;const d=(hs(i,5)-.5)*46,x=MX+5+d*(.6+v*.7),y=WL-3-(26+hs(i,7)*26)*v+60*v*v;if(y>WL)continue;b.push({k:'dr'+(i%2),x:Math.round(x),y:Math.round(y),w:2,h:3,cv:drop(i%2),z:147});}
  /* fumes off his back: they start once he is up, climb and curl over his head to the left; 9 puffs on a whole 4.5 s cycle */
  if(ea>1.6){const on=Math.min(1,(ea-1.6)/2),F=[];for(let k=0;k<9;k++){const v=((t/4.5+k/9)%1+1)%1;if(v>on)continue;const a=[[89,130],[92,116],[88,104],[75,98],[59,97],[44,95]],q=v*5,i=Math.min(4,Math.floor(q)),fr=q-i,x=a[i][0]+(a[i+1][0]-a[i][0])*fr+Math.sin(k*2.4)*1.5,y=a[i][1]+(a[i+1][1]-a[i][1])*fr+Math.cos(k*1.7)*1.3,n=v<.12?0:v<.3?1:v<.75?2+(k%2):v<.9?2:1;F.push([v,{k:'pf'+n+(v>.85?2:k%2),x:Math.round(x)-6,y:Math.round(y)-5,w:13,h:11,cv:puff(n,v>.85?2:k%2),z:145+v*.1}]);}F.sort((a,c2)=>c2[0]-a[0]);F.forEach((q,i)=>{q[1].z=145+i*.01;b.push(q[1]);});}
  if(go>=0){const T=tongue(go);if(T)b.push(T);}
  if(ms&&ms.cur>=1&&!(ea>=0))F1();
 }};
/* his poses made ahead of time, one a few frames apart, while the player walks the last leg */
let WQ=null,wn=0;function F1(){if(!WQ){WQ=[];for(const e of['shut','crack','open'])WQ.push([0,0,0,0,0,e]);for(const u of[.25,.5,.75])WQ.push([0,0,0,u,0,'open']);for(let p=0;p<8;p++)WQ.push([[0,0,1,1,2,2,1,1][p],0,0,1,p,'open']);for(const s of[1,2,3])WQ.push([0,s,0,1,0,'half']);WQ.push([0,0,4,1,0,'wide'],[0,0,9,1,0,'wide']);}if(WQ.length&&++wn%4===0)pose(...WQ.shift());}
};if(typeof MPF!=='undefined')MPF.spawn=f;})();
