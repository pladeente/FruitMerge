/* ---------- v1.163 pet and levelling-tool portraits (step 13 part 1, the user: Pokémon Black and White 2 sprites, 7 forms a pet or tool that change with its skill tree: one per pure build, one per pair of branches, one for all three, plus the plain form before any skill).
 A portrait is built from parts on a SPW x SPH cell grid: shaded ellipses, capsules and polygons lit from the top left with 4 to 5 shade ramps (no dithered blends, clean bands like BW), plus hand-drawn decals (faces, claws, gems). spRen rasterises the parts back to front, shades them, adds a dark outline outside the silhouette and darker lines where a part sits over another, and white glints on glossy parts. Frames (SPF a loop) are cached as canvases, so a frame costs one drawImage.
 Each subject is SPB[k](f,b,ph): f the form key (the branch ids learned, in tree order, '' none), b the part list to push to, ph 0..1 the loop phase. ---------- */
const SPW=64,SPH=48,SPF=8,SPC={};
/* ramps: highlight, light, mid, shade, dark, outline */
const SPR={
 vel:['#b3a9c4','#8d82a3','#6c6283','#514865','#3a3249','#1d1726'], /* mole velvet */
 pnk:['#ffe1e6','#ffb3c1','#f2879c','#c95f78','#9a3d57','#4a1828'],
 clw:['#fffdf2','#f1e6c8','#cdbd96','#a08d68','#71603f','#2e2412'],
 stl:['#ffffff','#dfe7ee','#b0bfcc','#7f8fa0','#56606f','#1f2430'],
 gls:['#e8fbff','#8de4ff','#3fb6e8','#1f7fb0','#185a85','#0b2238'],
 brs:['#fff1b8','#f0c45a','#c9902f','#93601c','#643e12','#2a1806'],
 hlm:['#fff6c2','#ffd43b','#f0a417','#c47a0c','#8a5208','#3a2204'],
 gld:['#fffbe0','#ffe066','#f7b928','#c98612','#8e5a0a','#3d2402'],
 stn:['#e9e3d6','#bfb6a5','#948a79','#6c6354','#4b4439','#1f1b15'],
 drt:['#d9a066','#b07a45','#8a5a2e','#69421f','#4a2d14','#22140a'],
 cap:['#ff9aa8','#e63946','#b82434','#8a1826','#5e0f1a','#2a050b'],
 lea:['#d7b48a','#a9713a','#83532a','#62391b','#432510','#1c0f05'],
 gem:['#ffffff','#9dfcd6','#2ee6a0','#13a874','#0b7350','#032b1d'],
 rby:['#ffe0e6','#ff6b8a','#e0244f','#a3122f','#6e0a1e','#2c030a'],
 bk:['#4a4458','#2e2a38','#22202b','#1a1822','#121018','#07060a']};
const SPL=[-.56,-.66,.5].map((v,_,a)=>v/Math.hypot(...a)); /* light from the top left, towards the viewer */
/* part makers: x,y in cells; o = options {r:ramp, z, on:'name' clip to a part, us:1 use the shading under it, gl:1 glints, nl:1 no inner line, n:'name', t:tone shift} */
const spE=(x,y,rx,ry,o={},rt=0)=>({k:'e',x,y,rx,ry,rt,...o}),spC=(x1,y1,x2,y2,r1,r2,o={})=>({k:'c',x1,y1,x2,y2,r1,r2:r2==null?r1:r2,...o}),spP=(pts,o={})=>({k:'p',pts,...o}),spD=(x,y,rows,map,o={})=>({k:'d',x,y,rows,map,...o});
function spRen(b,t=0){const W=SPW,H=SPH,N=W*H,id=new Int16Array(N).fill(-1),col=new Array(N),lt=new Float32Array(N),nm=new Array(N);
 const shade=(p,i)=>{const R=SPR[p.r]||SPR.vel;let k=i>.84?0:i>.5?1:i>.12?2:i>-.3?3:4;if(!p.gl&&k===0)k=1;k=Math.max(0,Math.min(4,k+(p.t||0)));return R[k];};
 b.forEach((p,pi)=>{let x0,x1,y0,y1;
  if(p.k==='e'){const m=Math.max(p.rx,p.ry)+1;x0=p.x-m;x1=p.x+m;y0=p.y-m;y1=p.y+m;}
  else if(p.k==='c'){const m=Math.max(p.r1,p.r2)+1;x0=Math.min(p.x1,p.x2)-m;x1=Math.max(p.x1,p.x2)+m;y0=Math.min(p.y1,p.y2)-m;y1=Math.max(p.y1,p.y2)+m;}
  else if(p.k==='p'){const xs=p.pts.map(q=>q[0]),ys=p.pts.map(q=>q[1]);x0=Math.min(...xs);x1=Math.max(...xs);y0=Math.min(...ys);y1=Math.max(...ys);}
  else{x0=p.x;y0=p.y;x1=p.x+Math.max(...p.rows.map(r=>r.length));y1=p.y+p.rows.length;}
  const pcx=(x0+x1)/2,pcy=(y0+y1)/2,phw=Math.max(1,(x1-x0)/2),phh=Math.max(1,(y1-y0)/2);
  for(let y=Math.max(0,Math.floor(y0));y<=Math.min(H-1,Math.ceil(y1));y++)for(let x=Math.max(0,Math.floor(x0));x<=Math.min(W-1,Math.ceil(x1));x++){const j=y*W+x,X=x+.5,Y=y+.5;let nx,ny,ins=false,c=null;
   if(p.on&&nm[j]!==p.on)continue;
   if(p.k==='e'){const cs=Math.cos(-p.rt),sn=Math.sin(-p.rt),lx=(X-p.x)*cs-(Y-p.y)*sn,ly=(X-p.x)*sn+(Y-p.y)*cs,u=lx/p.rx,v=ly/p.ry;if(u*u+v*v<=1){ins=true;const c2=Math.cos(p.rt),s2=Math.sin(p.rt);nx=u*c2-v*s2;ny=u*s2+v*c2;}}
   else if(p.k==='c'){const dx=p.x2-p.x1,dy=p.y2-p.y1,L=dx*dx+dy*dy||1;let s=((X-p.x1)*dx+(Y-p.y1)*dy)/L;s=Math.max(0,Math.min(1,s));const qx=p.x1+dx*s,qy=p.y1+dy*s,r=p.r1+(p.r2-p.r1)*s,ex=X-qx,ey=Y-qy,d=Math.hypot(ex,ey);if(d<=r){ins=true;nx=ex/r;ny=ey/r;}}
   else if(p.k==='p'){let inn=false;const P=p.pts;for(let a=0,z=P.length-1;a<P.length;z=a++){const[xa,ya]=P[a],[xz,yz]=P[z];if((ya>Y)!==(yz>Y)&&X<(xz-xa)*(Y-ya)/(yz-ya)+xa)inn=!inn;}if(inn){ins=true;nx=Math.max(-.95,Math.min(.95,(X-pcx)/phw*.8));ny=Math.max(-.95,Math.min(.95,(Y-pcy)/phh*.8));}}
   else{const r=p.rows[y-p.y];const ch=r&&r[x-p.x];if(ch&&ch!=='.'&&ch!==' '){const v=p.map[ch];if(v){ins=true;c=v;}}}
   if(!ins)continue;let i;
   if(c){i=lt[j]||0;if(!/^#|^rgb/.test(c))c=SPR[c.slice(0,-1)][+c.slice(-1)];}
   else if(p.us&&id[j]>=0)i=lt[j];else{const nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));i=nx*SPL[0]+ny*SPL[1]+nz*SPL[2];if(p.fl!=null)i=p.fl;}
   id[j]=pi;lt[j]=i;nm[j]=p.n||'#'+pi;col[j]=c||shade(p,i);}});
 /* inner lines: a pixel of a front part next to a pixel of a part behind it takes the front part's dark shade */
 const out=col.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const j=y*W+x,a=id[j];if(a<0)continue;const p=b[a];if(p.nl||p.k==='d')continue;
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const q=id[Y*W+X];if(q>=0&&q<a&&!b[q].nl&&nm[Y*W+X]!==nm[j]&&!(p.on&&b[q].n===p.on)){out[j]=(SPR[p.r]||SPR.vel)[4];break;}}}
 /* the outline, outside the silhouette, in the outline colour of the frontmost neighbour */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const j=y*W+x;if(id[j]>=0)continue;let best=-1;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const q=id[Y*W+X];if(q>best&&!b[q].no)best=q;}if(best>=0){const p=b[best];out[j]=p.oc||(SPR[p.r]||SPR.bk)[5];}}
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');for(let j=0;j<N;j++)if(out[j]){c.fillStyle=out[j];c.fillRect(j%W,Math.floor(j/W),1,1);}return cv;}
/* the ground under every portrait: a flat shadow oval, dithered at its ends */
function spSh(b,x,y,rx){const rows=[];for(let r=-2;r<=2;r++){let s='';for(let c=0;c<SPW;c++){const u=(c+.5-x)/rx,v=(r+.5)/2.6,d=u*u+v*v;s+=d<.7||(d<1&&(c+r)%2===0)?'s':'.';}rows.push(s);}b.unshift(spD(0,y-2,rows,{s:'rgba(42,26,58,.22)'},{no:1,nl:1}));}
/* draw subject k in form f at time t onto context c, s device pixels a cell */
function spDraw(c,k,f,t,s){const T=RMO?0:t,fr=Math.floor(T*8)%SPF,bl=(T%3.6)>3.42,key=k+'|'+f+'|'+fr+'|'+(bl?1:0);let cv=SPC[key];
 if(!cv){const b=[];try{SPB[k](f,b,fr/SPF,bl);}catch(e){errLog&&(errLog.e=e);}cv=SPC[key]=spRen(b);}
 c.imageSmoothingEnabled=false;c.clearRect(0,0,SPW*s,SPH*s);c.drawImage(cv,0,0,SPW*s,SPH*s);}
const spS=Math.sin,spT=Math.PI*2;
const SPB={
/* Mole: velvet body with pink shovel paws and a pink star nose. Digger (d) aviator goggles and steel-capped claws; Prospector (t) a yellow miner's helmet with a lamp and a gold nugget; Tremor (e) stone shoulder plates and pebbles hopping out of cracks. More branches, a bigger mole; all three: the Mole King (gold crown-helmet with a gem lamp, a red cape) */
mole(f,b,ph,bl){const D=f.includes('d'),P=f.includes('t'),E=f.includes('e'),n=f.length,K=n===3,sc=[.86,.94,1,1.06][n],cx=33,gy=43,X=v=>cx+v*sc,Y=v=>gy+v*sc,R=v=>v*sc,br=Math.round(spS(ph*spT)),pw=Math.round(spS(ph*spT+2)),Rd=Math.round;
 spSh(b,cx,gy+1,R(17));
 if(E)for(const[sx,pts]of[[1,[[5,0],[8,1],[11,0],[15,1.5],[19,.5]]],[-1,[[5,.5],[8,1.5],[12,.5],[15,1.5]]],[1,[[11,0],[13,-1.5]]]])for(let i=1;i<pts.length;i++)b.push(spC(X(sx*pts[i-1][0]),gy+1+pts[i-1][1],X(sx*pts[i][0]),gy+1+pts[i][1],.5,.5,{r:'drt',fl:-1,no:1,nl:1}));
 if(K){b.push(spP([[X(-6),Y(-24)],[X(10),Y(-24)],[X(19),Y(0)],[X(-15),Y(0)]],{r:'cap',n:'cape'}));b.push(spC(X(-15),Y(-.6),X(19),Y(-.6),R(1),R(1),{r:'gld',on:'cape',nl:1}));}
 b.push(spC(X(13),Y(-4),X(17),Y(-2.5),R(1.3),R(.8),{r:'pnk'}));
 for(const sd of[-1,1])b.push(spE(X(sd*7+1),Y(-1.6),R(4.2),R(2.2),{r:'pnk'}));
 b.push(spE(X(2),Y(-11)-br*.5,R(13),R(10.5)+br*.5,{r:'vel',n:'body'}));
 b.push(spE(X(0),Y(-8)-br*.5,R(8),R(6),{r:'vel',on:'body',us:1,t:-1,nl:1}));
 if(E)for(const sd of[-1,1]){const ox=X(2+sd*10.5),oy=Y(-17)-br*.5;b.push(spE(ox,oy,R(6),R(4.5),{r:'stn',gl:1},sd*.4));b.push(spE(ox+sd*R(2),oy+R(3),R(4),R(2.8),{r:'stn'},sd*.4));b.push(spD(Rd(ox-1),Rd(oy-1),['k..','.k.','..k'].map(r=>sd<0?r:r.split('').reverse().join('')),{k:'stn4'},{nl:1}));}
 const hy=Y(-21)-br,tw=Rd(spS(ph*spT*2)*.5);b.push(spE(X(0),hy,R(9),R(7.5),{r:'vel',n:'head'}));
 b.push(spC(X(-5),hy+R(1),X(-13),hy+R(3),R(3.3),R(2),{r:'vel',n:'snout'}));
 b.push(spE(X(-14.8)+tw,hy+R(3.2),R(2.6),R(2.2),{r:'pnk',gl:1}));
 b.push(spD(Rd(X(-11)),Rd(hy+R(5.4)),['ww'],{w:'#fffaf0'}));
 const gog=gy0=>{b.push(spC(X(-8.5),gy0,X(8.8),gy0-R(.8),R(1.2),R(1.2),{r:'lea'}));for(const[ex,er]of[[-5,3.3],[2.5,2.8]]){b.push(spE(X(ex),gy0-R(.2),R(er),R(er),{r:'brs',gl:1}));b.push(spE(X(ex),gy0-R(.2),R(er-1),R(er-1),{r:'gls',gl:1,nl:1}));}
  if(Math.floor(ph*8)%8<2)b.push(spD(Rd(X(-6.5)),Rd(gy0-R(2.2)),['w.','.w'],{w:'#ffffff'}));},hat=P||K;
 if(D&&!hat)gog(hy-R(2));else for(const ex of[-6,1])b.push(spD(Rd(X(ex)),Rd(hy-R(2.5)),bl?['kkk']:['.k.','k.k'],{k:'bk2'}));
 b.push(spD(Rd(X(-3)),Rd(hy+R(1.5)),['pp'],{p:'pnk2'}));
 if(P||K){const hr=K?'gld':'hlm';b.push(spE(X(1),hy-R(5),R(8.6),R(5.6),{r:hr,gl:1,n:'hat'}));b.push(spC(X(-9.5),hy-R(3),X(11),hy-R(3.4),R(1.5),R(1.4),{r:hr}));
  b.push(spE(X(-1),hy-R(7),R(2.7),R(2.5),{r:K?'gem':'stl',gl:1}));b.push(spE(X(-1),hy-R(7),R(1.5),R(1.4),{r:K?'gem':'hlm',t:-1,gl:1,nl:1}));
  if(K)for(const sx of[-5,1.5,8]){b.push(spP([[X(sx-2),hy-R(9)],[X(sx),hy-R(13.5)],[X(sx+2),hy-R(9)]],{r:'gld',gl:1}));b.push(spE(X(sx),hy-R(13.5),1,1,{r:'rby',gl:1,nl:1}));}
  if(Math.floor(ph*8)%4<2)b.push(spD(Rd(X(-3)),Rd(hy-R(9.6)),['y.y','.y.','y.y'],{y:'#fff6c2'},{nl:1}));if(D)gog(hy-R(4.6));}
 for(const sd of[-1,1]){const px=X(2+sd*13),py=Y(-9)-br+(sd<0?pw:-pw);b.push(spE(px,py,R(4.6),R(4),{r:'pnk',gl:1},sd*.5));
  for(let c=0;c<4;c++){const ax=px+sd*R(3)-R(.3)*sd*Math.abs(c-1.5),ay=py-R(2.6)+R(1.75)*c;b.push(spC(ax,ay,ax+sd*R(2.8),ay+R(.9),R(.9),R(.5),{r:D?'stl':'clw',gl:D?1:0}));}}
 if(P){const nx=X(-12),ny=Y(-14.5)-br+pw;b.push(spP([[nx-3,ny],[nx-1,ny-3],[nx+2,ny-2.5],[nx+3.2,ny+.5],[nx+.5,ny+2.8],[nx-2.5,ny+2.2]],{r:'gld',gl:1}));}
 if(E)for(let q=0;q<3;q++){const pp=(ph+q/3)%1,hp=Math.max(0,spS(pp*Math.PI))*R(6);b.push(spE(X(q%2?-13-q*2:16+q*2),gy-hp,1.5,1.3,{r:q%2?'stn':'drt'}));}
}};
