/* Great Wave (Teppanyaki): after Hokusai's print. A cream paper sky with a red sun, Mount Fuji small and far off on the right, and the great wave on the left: its back rises from the left, the crest curls over to the right and its clawed lip reaches down over the boats. Rows of swells with white caps run along the line.
   Live: the wave crashes on an 8 s loop, drawn as 48 poses at 6 a second (no smooth motion): a low swell builds, rears up, curls, holds, breaks (the lip falls, the claws scatter into foam drops), washes out as whitewater and sinks back into the swell it started as, so the last pose leads into the first. Each pose is a cell map cached once at one pixel a cell. The swells roll sideways one cell at a time (24-cell tiles, no seam); two boats of rowers ride the swells */
const WBT=['...W.W.W.W.W.W..','K..K.K.K.K.K.K..','KKKKKKKKKKKKKKKK','.KBBBBBBBBBBBBK.','..KKKKKKKKKKKK..'],WBP={K:'#1a2440',W:'#f4ecd8',B:'#e0c07a'},
 /* keyframes: [time s, spine from the root up to the lip tip as [x,j,radius] cells (x to the right of the root, j up from the water), claws 0..1] */
 WVK=[[0,[[-44,0,10],[-28,-3,9],[-12,-6,7],[0,-7,5],[8,-5,4],[14,-2,3]],0],
  [2.2,[[-44,0,10],[-28,-8,9],[-14,-18,7],[-4,-24,5],[4,-25,4],[10,-22,3]],.1],
  [3.5,[[-44,0,10],[-30,-12,9],[-18,-26,7],[-8,-36,6],[4,-40,5],[14,-37,4],[19,-30,3],[20,-24,2]],.6],
  [4.3,[[-44,0,10],[-30,-14,9],[-19,-30,7],[-8,-41,6],[5,-45,5],[17,-42,4],[24,-34,3],[25,-26,2.5],[22,-21,2]],1],
  [5.2,[[-44,0,10],[-30,-14,9],[-19,-30,7],[-8,-41,6],[5,-45,5],[17,-42,4],[24,-34,3],[25,-26,2.5],[22,-21,2]],1],
  [5.8,[[-44,0,10],[-30,-12,9],[-18,-25,7],[-6,-31,6],[7,-30,5.5],[16,-22,5],[21,-12,4.5],[22,-3,4]],.5],
  [6.6,[[-44,0,10],[-28,-6,9],[-12,-11,8],[4,-11,7],[18,-7,6],[30,-2,5]],0],
  [8,[[-44,0,10],[-28,-3,9],[-12,-6,7],[0,-7,5],[8,-5,4],[14,-2,3]],0]],
 WVL=8,WVF=6,WVC={},WVR={},
 WVP={o:'#0f1d36',f:'#fffdf6',p:'#a9c3df',l:'#5b86c0',m:'#2f5b9a',s:'#4a78b8',d:'#1b3a6b'};
/* one pose: the spine resampled by length, blended between two keyframes, swept with discs; bands by depth from the edge; foam on the lip's top; claws off the lip; falling drops and whitewater after the break */
function wvPose(n){let e=WVC[n];if(e)return e;const tau=n/WVF,N=56,ss=a=>a*a*(3-2*a),
 rs=P=>{const L=[0];for(let k=1;k<P.length;k++)L.push(L[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));const o=[];for(let q=0;q<N;q++){const d=L[L.length-1]*q/(N-1);let k=1;while(k<P.length-1&&L[k]<d)k++;const f=(d-L[k-1])/((L[k]-L[k-1])||1);o.push([0,1,2].map(z=>P[k-1][z]+(P[k][z]-P[k-1][z])*f));}return o;};
 let k=0;while(k<WVK.length-2&&WVK[k+1][0]<=tau)k++;const A=WVK[k],B=WVK[k+1],f=ss(Math.min(1,(tau-A[0])/(B[0]-A[0]))),sa=rs(A[1]),sb=rs(B[1]),sp=sa.map((p,q)=>p.map((v,z)=>v+(sb[q][z]-v)*f)),cl=A[2]+(B[2]-A[2])*f;
 const S=new Map(),key=(i,j)=>(j+128)*512+i+256,cx=sp.reduce((m,p)=>p[1]<sp[m][1]?sp.indexOf(p):m,0); /* cx: the crest sample */
 sp.forEach(([x,y,r],q)=>{for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++)if(j<=2&&(i-x)*(i-x)+(j-y)*(j-y)<=r*r)S.set(key(i,j),q);});
 /* the body under the back, down to the sea; its front face is concave, from under the crest out to the right at the water */
 const cX=sp[cx][0],cY=sp[cx][1],face=j=>cX+Math.pow(Math.max(0,(j-cY)/Math.max(1,-cY)),1.6)*Math.max(4,-cY*.3),top={};
 for(const[k2,q]of S)if(q<=cx){const i=(k2&511)-256,j=(k2>>9)-128;if(top[i]==null||j<top[i])top[i]=j;}
 const i0=Math.min(...Object.keys(top).map(Number));for(let i=i0;i<=Math.ceil(face(2));i++)for(let j=top[i]!=null?top[i]:Math.ceil(cY);j<=2;j++)if(i<=face(j)&&!S.has(key(i,j)))S.set(key(i,j),cx);
 /* depth from the edge */
 const D=new Map(),nb=[1,-1,512,-512];let fr=[];for(const k2 of S.keys()){const j=(k2>>9)-128;for(const o of nb)if(!S.has(k2+o)&&(o!==512||j<=1)){D.set(k2,1);fr.push(k2);break;}}
 for(let d=2;d<18&&fr.length;d++){const nf=[];for(const k2 of fr)for(const o of nb){const k3=k2+o;if(S.has(k3)&&!D.has(k3)){D.set(k3,d);nf.push(k3);}}fr=nf;}
 const M=new Map(),F=new Map(),lip=q=>q>=cx-6,lc0=sp.slice(cx).reduce((m,p)=>[m[0]+p[0],m[1]+p[1]],[0,0]).map(v=>v/(N-cx)),lcx=lc0[0],lcy=lc0[1]+2;
 /* outer: the side of the spine away from the curl's hollow (for the back, the top) */
 const outer=(i,j,q)=>{const[x,y]=sp[q];return q<cx?j<y:(i-x)*(x-lcx)+(j-y)*(y-lcy)>0;};
 for(const[k2,q0]of S){const i=(k2&511)-256,j=(k2>>9)-128,d=D.get(k2)||9;let q=cx>8?0:N-1,bd=1e9;if(d<=3)for(let z=0;z<N;z++){const x=sp[z][0]-i,y=sp[z][1]-j,dd=x*x+y*y;if(dd<bd){bd=dd;q=z;}}
  const o=outer(i,j,q);let col;
  if(lip(q)&&o&&d<=2)col=WVP.f;else if(lip(q)&&o&&d===3)col=WVP.p;else if(!lip(q)&&o&&d===1)col=q>cx-14?WVP.f:WVP.p;else if(!lip(q)&&o&&d===2&&q>cx-14)col=WVP.p;
  else if(d===1)col=WVP.l;else if(d===2)col=lip(q)?WVP.l:WVP.m;else col=d%4===0?WVP.s:d%4===3?WVP.d:d>12?WVP.d:WVP.m;M.set(k2,col);}
 /* claws: hooked fingers of foam off the outer edge of the lip, each curling the way the lip runs */
 const nC=Math.round(cl*9),C=new Map();
 for(let c3=0;c3<nC;c3++){const q=Math.min(N-2,cx-6+Math.round(c3*(N-2-cx+6)/Math.max(1,nC-1)));const[x,y,r]=sp[q],tx=sp[q+1][0]-sp[q-1][0],ty=sp[q+1][1]-sp[q-1][1],tl=Math.hypot(tx,ty)||1;let nxv=-ty/tl,nyv=tx/tl;if(!outer(Math.round(x+nxv*r*2),Math.round(y+nyv*r*2),q)){nxv=-nxv;nyv=-nyv;}
  const len=3+(c3%3===1?2:c3%3===2?1:0)+(cl>.8?1:0);for(let s2=0;s2<=len;s2++){const h=s2*s2*.34,bk=Math.max(0,s2-2)**2*.3,fx=x+nxv*(r+s2*.95-bk)+tx/tl*h,fy=y+nyv*(r+s2*.95-bk)+ty/tl*h;for(const w of s2<len?[0,1]:[0]){const ci=Math.round(fx+tx/tl*w),cj=Math.round(fy+ty/tl*w);if(cj<=1&&!S.has(key(ci,cj)))C.set(key(ci,cj),WVP.f);}}}
 /* after the break (drawn in front of the swells): foam drops fall from the lip, a splash bursts up where it lands, whitewater spreads and sinks */
 const tip=sp[N-1],fb=(tau-5.2)/.9;if(fb>0&&fb<1)for(let q=0;q<12;q++){const x=Math.round(tip[0]-2+hsh(q*1.7)*12+(hsh(q*3.3)-.2)*6*fb),y=Math.round(tip[1]-6+hsh(q*2.9)*10+fb*fb*(26+hsh(q*4.1)*10));if(y<=0&&!S.has(key(x,y)))F.set(key(x,y),hsh(q*5.3)<.65?WVP.f:WVP.p);}
 const g2=(tau-5.6)/1.2;if(g2>0&&g2<1)for(let q=0;q<26;q++){const v=12+hsh(q*2.3)*16,x=Math.round(12+hsh(q*1.1)*16+(hsh(q*3.7)-.45)*26*g2),y=Math.round(-v*2*g2*(1-g2)-1),big=q%3===0;if(y<=0){F.set(key(x,y),WVP.f);if(big){F.set(key(x+1,y),WVP.f);F.set(key(x,y+1),WVP.p);F.set(key(x+1,y+1),WVP.p);}}}
 /* whitewater: a heap of foam where the lip landed, solid on top with pale scallops under it, spreading out then sinking into the swells */
 const ww=tau<5.75?0:tau<6.3?(tau-5.75)/.55:tau<7.8?1-(tau-6.3)/1.5:0;if(ww>0){const sp2=Math.round(ww*10);for(let i=-6;i<=48;i++){const e2=Math.max(0,1-Math.abs(i-20)/(22+sp2)),h=Math.round(ww*e2*(6+2*Math.sin(i*.7)+((i*7)%5)*.5));if(h<1)continue;for(let y=-h-1;y<=-1;y++){const top=y===-h-1,cap=y>=-h&&y<=-h+1||y===-h+2&&i%3===0;F.set(key(i,y),top?WVP.l:cap?WVP.f:WVP.p);}}}
 /* draw at one pixel a cell: the wave with its outline, and the foam in front on a canvas of its own */
 const img=(ms)=>{let a=1e9,b=-1e9,p=1e9,qq=-1e9;for(const m of ms)for(const k2 of m.keys()){const i=(k2&511)-256,j=(k2>>9)-128;a=Math.min(a,i-1);b=Math.max(b,i+1);p=Math.min(p,j-1);qq=Math.max(qq,j+1);}
  if(a>b)return null;const w=b-a+1,h=qq-p+1;return{w,h,d:new Uint8ClampedArray(w*h*4),a,p};},
  W1=img([M,C]),W2=img([F]),rgb=x=>[parseInt(x.slice(1,3),16),parseInt(x.slice(3,5),16),parseInt(x.slice(5,7),16)],
  put=(o,k2,col)=>{z=(((k2>>9)-128-o.p)*o.w+((k2&511)-256-o.a))*4,v=WVR[col]||(WVR[col]=rgb(col));o.d[z]=v[0];o.d[z+1]=v[1];o.d[z+2]=v[2];o.d[z+3]=255;},
  fin=o=>{if(!o)return null;const cv=document.createElement('canvas');cv.width=o.w;cv.height=o.h;const g=cv.getContext('2d'),id=g.createImageData(o.w,o.h);id.data.set(o.d);g.putImageData(id,0,0);return{cv,a:o.a,p:o.p};};
 for(const k2 of C.keys())for(const o of nb){const n2=k2+o;if(!C.has(n2)&&!M.has(n2))put(W1,n2,WVP.m);}
 for(const k2 of M.keys()){const j=(k2>>9)-128;for(const o of nb){const n2=k2+o;if(!M.has(n2)&&(o===-512||j<=(o===512?0:1)))put(W1,n2,WVP.o);}}
 for(const[k2,col]of C)put(W1,k2,col);for(const[k2,col]of M)put(W1,k2,col);if(W2)for(const[k2,col]of F)put(W2,k2,col);
 const e1=fin(W1);return WVC[n]={cv:e1.cv,a:e1.a,p:e1.p,f:fin(W2)};}
BGF.wave=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'wave',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o;
  bgSky(g,nx,A,B,[[-190,'#e8dcbc'],[-80,'#f0e4c4'],[-20,'#f4ead0'],[0,'#f2e6c8'],[1,'#2a4a8a'],[30,'#1e3a72'],[90,'#142a58']],(i,j)=>j<0&&(i*5+j*11)%29===0?[1,[224,210,176]]:0); /* paper fibres */
  const S=new Map();bnDisc(S,ix(.84),-90,7,(a,b,d)=>d>6.2?'#b82a2a':'#d8402e');bgLay(g,A,S);
  /* Fuji: small and far, a blue cone with a jagged snow cap, a lighter flank */
  const F=new Map(),fx=ix(.7);for(let j=-16;j<=0;j++){const w=Math.round(2+(j+16)*1.35);for(let a=-w;a<=w;a++){const sn=j<-11+((a*7+40)%3)-(Math.abs(a)%4===1?2:0);F.set((fx+a)+','+j,sn?(a<0?'#ffffff':'#d8e0ec'):a<-w/3?'#5a7ab8':'#3e5e9e');}}const O=new Map();for(const k2 of F.keys()){const[i,j]=k2.split(',').map(Number);for(const[x,y]of[[1,0],[-1,0],[0,-1]]){const n2=(i+x)+','+(j+y);if(!F.has(n2))O.set(n2,'#1a2440');}}for(const[k2,v]of O)F.set(k2,v);bgLay(g,A,F);}); /* outlined on the top and sides only: its foot sits in the sea behind the swells */
 const{ix}=G,Q=G.Q,e=wvPose(RMO||W<150?Math.round(4.3*WVF):Math.floor(T*WVF)%(WVL*WVF)),sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;
 const dI=o=>{c.imageSmoothingEnabled=false;c.drawImage(o.cv,G.X0+(ix(.2)+o.a)*Q,G.L0+(-4+o.p)*Q,o.cv.width*Q,o.cv.height*Q);c.imageSmoothingEnabled=sm;};dI(e);
 /* each swell row is one strip image (a 24-cell tile repeated past both edges), slid a whole cell at a time */
 const sw=(j,v,ph,cols,n)=>{const o=RMO?0:Math.floor(T*v+ph)%24,i0=ix(-.45)-24,e=bnImg('wsw'+n+'|'+G.nx,G.Q,M=>{for(let i=i0;i<ix(1.45)+48;i++){const p=(((i-i0)%24)+24)%24,h=Math.round(3*Math.sin(p/24*Math.PI*2))+3;for(let y=0;y<=h;y++)M.set(i+','+(-y),y===h?cols[0]:y===h-1?cols[1]:cols[2]);if(p===6||p===7)M.set(i+','+(-h-1),'#f4ecd8');}});bnPut(c,G,e,-o-((i0%24)+24)%24,j);};
 sw(-6,2,0,['#f4ecd8','#4a7ac0','#2a58a8'],0);sw(-3,3,9,['#f4ecd8','#3e6eb8','#22489a'],1);sw(0,4,17,['#f4ecd8','#2a58a8','#1e3e88'],2);
 /* the boat rides the middle swell */
 const bx=ix(.55),o=RMO?0:Math.floor(T*3+9)%24,p=(((bx+o)%24)+24)%24,bh=Math.round(3*Math.sin(p/24*Math.PI*2))+3;bnSpr(c,G,'wbt',bx-8,-3-bh-4,WBT,WBP,0);
 if(e.f)dI(e.f);};
