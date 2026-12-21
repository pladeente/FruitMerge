/* ---------- map kit (art/maps/map-kit.js, 18 Dec 2026): shared drawing tools for the hand-drawn boss maps. Load after maps.js and map-hooks.js, before the boss map files.
 Everything is drawn cell by cell on the map's 96x160 grid (one cell = one map pixel), three to five shades a material lit from the upper left, dark outlines, ordered dither only for gradients.
 MK.boss() draws a boss from its own jar scene in fx.js at the jar's boss grid (one boss cell = one map cell), so every boss keeps its true size next to the others.
 Every moving part must loop with no visible restart: things that travel wrap while off screen or out of sight, cycles use whole periods, and a boss plays a loop whose last frame leads straight into its first. ---------- */
const MK=(()=>{
const W=MW,H=MH,K='#2a1a3a',hs=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s);},by=(x,y)=>(FBY[((x+64)&3)*4+((y+64)&3)]+.5)/16;
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=hs(i,j),b=hs(i+1,j),c=hs(i,j+1),d=hs(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;};
const cg=(w=W,h=H)=>({w,h,c:new Array(w*h).fill(null),o:new Int32Array(w*h).fill(-1),n:0});
let GND=0;const px=(G,x,y,col)=>{x=Math.round(x);y=Math.round(y);if(!col||x<0||y<0||x>=G.w||y>=G.h)return;const k=y*G.w+x;G.c[k]=col;G.o[k]=GND?-3:G.n;};
const gt=(G,x,y)=>x<0||y<0||x>=G.w||y>=G.h?null:G.c[y*G.w+x];
const own=(G,x,y,id=G.n)=>x>=0&&y>=0&&x<G.w&&y<G.h&&G.o[y*G.w+x]===id;
let OK=K;const setK=c=>{OK=c||K;};
const ob=G=>++G.n;
function ol(G,id=G.n,col=OK){const A=[];for(let k=0;k<G.c.length;k++)if(G.o[k]===id)A.push(k);
 for(const k of A){const x=k%G.w,y=(k-x)/G.w;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=G.w||Y>=G.h)continue;const q=Y*G.w+X;if(G.o[q]!==id&&G.c[q]!==col){G.c[q]=col;G.o[q]=-2;}}}}
function cv(G){const c=document.createElement('canvas');c.width=G.w;c.height=G.h;const x=c.getContext('2d');for(let k=0;k<G.c.length;k++){const v=G.c[k];if(!v)continue;x.fillStyle=v[0]==='#'?v:FXP[v]||'#f0f';x.fillRect(k%G.w,(k-k%G.w)/G.w,1,1);}if(G.w===W&&G.h===H)c.__z=depth(G);return c;}
/* depth (18 Dec): every standing thing in a finished world gets the row its foot stands on, so the player, the signs and the boss can pass behind it.
 A thing is one id (ob) and one 8-connected piece. Ground (terraces, walls, the lane, sky, tufts) carries no depth, and neither do flat things (under 3 rows),
 backdrops whose foot is on the horizon, or things hung on a wall's face. An outline takes the depth of the thing it rings. */
function depth(G){const n=W*H,Z=new Int16Array(n).fill(-1),O=G.o,Cc=G.c,seen=new Uint8Array(n),stk=[];
 for(let k=0;k<n;k++){if(seen[k]||!Cc[k]||O[k]<=0)continue;const id=O[k],cells=[];stk.push(k);seen[k]=1;let y0=1e9,y1=-1,xs=0,nb=0;
  while(stk.length){const q=stk.pop();cells.push(q);const x=q%W,y=(q-x)/W;if(y<y0)y0=y;if(y>y1){y1=y;xs=0;nb=0;}if(y===y1){xs+=x;nb++;}
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const r=Y*W+X;if(!seen[r]&&Cc[r]&&O[r]===id){seen[r]=1;stk.push(r);}}}
  const bx=Math.round(xs/Math.max(1,nb)),z=zz(bx,y1);if(y1-y0<3||(z!==1&&z!==3&&z!==5)||y1<=mT(bx)+2)continue;for(const q of cells)Z[q]=y1;}
 const Z2=Z.slice();for(let k=0;k<n;k++){if(O[k]!==-2||!Cc[k])continue;const x=k%W,y=(k-x)/W;let m=-1;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;m=Math.max(m,Z[Y*W+X]);}Z2[k]=m;}
 return Z2;}

function ball(G,cx,cy,rx,ry,s,o={}){const lx=o.lx==null?-.45:o.lx,ly=o.ly==null?-.5:o.ly;for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry,d=u*u+v*v;if(d>1.02)continue;if(o.cut&&o.cut(x,y))continue;
 const l=(u*lx+v*ly)*.8+(1-d)*.35+.12,b=by(x,y)*.22-.11,L=l+b;let col=L>.74&&o.hl!==0?s[0]:L>.42?s[1]:L>.05?s[2]:L>-.35?s[3]:s[4]||s[3];px(G,x,y,col);}}
function rope(G,pts,s,o={}){for(let i=0;i<pts.length-1;i++){const[a,b,r0]=pts[i],[c,d,r1]=pts[i+1],n=Math.ceil(Math.hypot(c-a,d-b)*3)+1;for(let k=0;k<=n;k++){const t=k/n,x=a+(c-a)*t,y=b+(d-b)*t,r=r0+(r1-r0)*t;
 for(let j=Math.floor(y-r-1);j<=Math.ceil(y+r+1);j++)for(let ii=Math.floor(x-r-1);ii<=Math.ceil(x+r+1);ii++){const dx=ii+.5-x,dy=j+.5-y;if(Math.hypot(dx,dy)>r+.05)continue;const lit=(-dx*.6-dy*.8)/(r||1);
  let col=s.length>3?(lit>.35?s[0]:lit>-.25?s[1]:lit>-.7?s[2]:s[3]):(lit>.2?s[0]:lit>-.45?s[1]:s[2]);if(o.f)col=o.f(ii,j,col)||col;px(G,ii,j,col);}}}}
const qd=(a,b,c,n)=>{const r=[];for(let k=0;k<=n;k++){const t=k/n,u=1-t;r.push([u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]);}return r;};
const grid=(rows,L,G,x0,y0)=>rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch!=='.'&&L[ch]!=null)px(G,x0+i,y0+j,L[ch]);}});
const rect=(G,x,y,w,h,col)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(G,x+i,y+j,typeof col==='function'?col(i,j):col);};
let ZC=null;const zz=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return mZ(x,y);if(!ZC)ZC=new Int8Array(W*H).fill(-9);const k=y*W+x;return ZC[k]===-9?(ZC[k]=mZ(x,y)):ZC[k];};
/* the terrace edges of a zone */
const zt=(z,x)=>z===1?mT(x):z===3?mEA(x)+MFH:mEB(x)+MFH,zb=(z,x)=>z===1?mEA(x):z===3?mEB(x):H;
/* a ramp of n shades from a colour: lighter and warmer up, darker and cooler down (k how far each way) */
const hx2=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),rgb=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
function ramp(c,n=5,k=.5,mid){const a=hx2(c),m=mid==null?Math.floor(n/2):mid,r=[];for(let i=0;i<n;i++){const d=(i-m)/Math.max(1,n-1)*2*k;r.push(rgb(d<0?a.map((v,j)=>v+(255-v)*-d*.8+(j===0?12:j===2?-6:0)*-d):a.map((v,j)=>v*(1-d*.75)+(j===2?18:j===0?-6:0)*d)));}return r;}
/* a sprite cache per map; each pose drawn once */
const sprs=()=>{const SC={};return(k,w,h,fn)=>SC[k]||(SC[k]=(()=>{const G=cg(w,h);fn(G);return cv(G);})());};

/* ---- sky: a dithered fall from s[0] at the top to the last shade at the horizon, a halo round a light (o.lx,o.ly,o.lr,o.la) ---- */
function sky(G,s,o={}){const n=s.length;for(let y=0;y<45;y++)for(let x=0;x<W;x++){const hz=mT(x);if(y>hz+1)continue;const v=Math.max(0,Math.pow(Math.max(0,y)/(hz+1),o.pw||1.5))*(n-1.2),hd=o.lr?Math.hypot(x+.5-o.lx,(y+.5-o.ly)*1.1):1e9,hal=hd<o.lr?Math.pow((o.lr-hd)/o.lr,1.6)*(o.la||4):0,q=Math.min(n-1,v+hal),i=Math.floor(q),f=q-i;px(G,x,y,s[Math.min(n-1,i+(f>by(x,y)?1:0))]);}}
function stars(G,n,cols,maxY=14,avoid){for(let i=0;i<n;i++){const x=Math.floor(hs(i,3)*94)+1,y=Math.floor(hs(i,4)*maxY)+1;if(avoid&&Math.hypot(x-avoid[0],y-avoid[1])<avoid[2])continue;px(G,x,y,cols[i%4?0:1]);}}
/* a crescent (ox>0) or full moon: s = [rim, lit, mid, inner edge] */
function moon(G,X,Y,R0,s,o={}){const R1=o.r1||R0-1,ox=o.ox==null?R0*.58:o.ox,oy=o.oy==null?-1.2:o.oy,M=[];for(let y=-R0-2;y<=R0+2;y++)for(let x=-R0-2;x<=R0+2;x++){const d0=Math.hypot(x+.5,y+.5),d1=o.full?1e9:Math.hypot(x+.5-ox,y+.5-oy);if(d0<=R0&&d1>R1)M.push([x,y,R0-d0,d1-R1]);}
 const S=new Set(M.map(([x,y])=>x+','+y)),nb=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>S.has((x+a)+','+(y+b))).length;ob(G);const id=G.n;
 for(const[x,y,e0,e1]of M){if(!o.full&&(nb(x,y)<2||e0+e1<1.7))continue;const col=o.full?(e0<.9?s[0]:(x*.45+y*.6)<-R0*.3?s[1]:(x*.45+y*.6)>R0*.35?s[3]:s[2]):e0<.9?s[0]:e1<.8?s[3]:e1<1.8?s[2]:s[1];px(G,X+x,Y+y,col);}
 for(const[cx,cy]of(o.cr||[])){px(G,X+cx,Y+cy,s[3]);if(own(G,X+cx+1,Y+cy,id))px(G,X+cx+1,Y+cy,s[2]);}return id;}
/* a ridge band along the horizon: top = mT(x) - h(x) */
function ridge(G,hf,s,o={}){for(let x=0;x<W;x++){const hz=mT(x),top=Math.round(hz-hf(x));for(let y=top;y<hz+(o.dn||2);y++){const j=y-top;px(G,x,y,j===0?s[0]:j<(o.lit||3)?s[1]:s[2]);}}}

/* ---- the terraces: T.g1, T.g2, T.g3 = five shades each for the top terrace, the middle and the floor; T.tint(x,y,z,col) may change a cell ---- */
function terraces(G,T){for(let y=20;y<H;y++)for(let x=0;x<W;x++){const z=zz(x,y);if(z!==1&&z!==3&&z!==5)continue;const S=z===1?T.g1:z===3?T.g2:T.g3,top=zt(z,x),bot=zb(z,x),j=y-top,e=bot-1-y;
 const n=vn(x/(T.nx||13)+z*7,y/(T.ny||9)),d=by(x,y);let v=n>.66?(n-.66)*12>d?1:2:n<.3?(.3-n)*12>d?3:2:2;
 if(z!==1&&j<3)v=Math.max(v,j===0?4:j===1?3:d>.5?3:v);if(z===1&&j<2)v=3;if(z!==5&&e===0)v=0;else if(z!==5&&e===1)v=1;
 if(z===5){const fd=Math.max(0,(y-150)/10);if(fd*1.5>d)v=Math.max(v,3);}
 let col=S[v];if(T.tint)col=T.tint(x,y,z,col,v,d)||col;px(G,x,y,col);}}
/* a terrace wall (z 2 or 4): o.st 'stone' (two courses of rounded stones), 'brick', 'plank', 'block' (big cut blocks); S five shades; o.moss a colour for the lip */
function wall(G,z,S,o={}){const E=x=>z===2?mEA(x):mEB(x),st=o.st||'stone';for(let x=0;x<W;x++){const e=E(x);px(G,x,e,S[2]);px(G,x,e+MFH-1,S[4]);}
 const rows=st==='block'?[[1,6,z*11]]:st==='brick'?[[1,2,z*11],[3,2,z*11+5],[5,2,z*11+9]]:[[1,3,z*11],[4,3,z*11+5]];
 for(const[r0,rh,sd]of rows){let x=-Math.floor(hs(sd,1)*5),k=0;while(x<W){const w=st==='brick'?5:st==='block'?9+Math.floor(hs(sd,k)*5):st==='plank'?W:4+Math.floor(hs(sd,k)*4),tone=hs(k,sd)>.72?1:0;
   for(let i=0;i<w;i++){const X=x+i;if(X<0||X>=W)continue;const e=E(X);for(let yy=0;yy<rh;yy++){const Y=e+r0+yy;let col;
     if(st==='plank'){col=yy===0?S[1]:yy===rh-1?S[3]:(hs(X>>2,Y)>.8?S[3]:S[2]);if((X+Y*3)%17===0)col=S[4];}
     else if(i===0)col=S[4];else{const cn=st==='stone'&&(i===1||i===w-1)&&(yy===0||yy===rh-1);if(cn)col=S[4];else if(yy===0)col=S[0+tone];else if(i===1)col=S[1+tone];else if(yy===rh-1||i===w-1)col=S[3];else col=S[1+tone];}
     px(G,X,Y,col);}}
   x+=w;k++;}}
 for(let x=0;x<W;x++){const e=E(x);if(hs(x,e*3)>.25)px(G,x,e,S[1]);if(o.moss&&hs(Math.floor(x/5),z)>.6&&hs(x,z)>.3)px(G,x,e,o.moss[0]);if(o.moss&&hs(x,e)>.92)px(G,x,e+1,o.moss[1]);}}
/* the lane: o.p five shades of the trodden ground, o.f five shades of what is set in it, o.st 'flag' | 'plank' | 'cobble' | 'none'; o.stp five shades for the steps down a wall */
function lane(G,o){const P=o.p,F=o.f,ST=o.stp||F;for(let y=26;y<H;y++)for(let x=0;x<W;x++){const d=mpd(x,y);if(d>2.6)continue;const z=zz(x,y);if(!z)continue;
 if(z===2||z===4){const e=z===2?mEA(x):mEB(x),j=y-e;if(d>2.2)continue;const tread=(j%2)===0;px(G,x,y,d>1.7?ST[4]:tread?(d<1?ST[0]:ST[1]):j===MFH-1?ST[4]:ST[3]);continue;}
 if(d>2.15){if(by(x,y)>.5)px(G,x,y,P[4]);continue;}
 let col=d>1.65?P[3]:d>.7?P[2]:P[1];
 if(o.st==='flag'||!o.st){const fy=Math.floor(y/4),fx=Math.floor((x+(fy%2)*2)/4),fi=(x+(fy%2)*2)%4,fj=y%4;
  if(d<1.75&&hs(fx,fy)>.35&&fi<3&&fj<3&&!((fi===0||fi===2)&&(fj===0||fj===2)&&hs(fx*3,fy)>.5))col=fj===0||fi===0?F[1]:fj===2||fi===2?F[3]:F[2];}
 else if(o.st==='plank'){if(d<1.8){const r=y%3;col=r===0?F[1]:r===2?F[3]:F[2];if((x*7+Math.floor(y/3)*13)%11===0)col=F[4];}}
 else if(o.st==='cobble'){const fy=Math.floor(y/3),fi=(x+(fy%2))%3,fj=y%3;if(d<1.8)col=fj===2||fi===2?F[4]:fj===0&&fi===0?F[1]:F[2];}
 else if(o.st==='sand'){if(d<1.6&&(x*3+y*5)%9===0)col=F[1];if(d<1.6&&(x*5+y*3)%13===0)col=F[3];}
 px(G,x,y,col);}}
/* small things at a foot of a wall or round props, kept off the path */
function tufts(G,x,y,S,n=3){for(let k=0;k<n;k++){const X=Math.round(x+(k-(n-1)/2)*2.5+hs(x,k)),Y=y;if(mpd(X,Y)<3.2||gt(G,X,Y)==null)continue;px(G,X,Y,S[1]);px(G,X-1,Y,S[2]);px(G,X+1,Y,S[2]);px(G,X,Y-1,S[0]);if(hs(k,x)>.5){px(G,X+1,Y-1,S[1]);px(G,X+1,Y-2,S[0]);}}}
function rock(G,x,y,rx,ry,S,moss){ob(G);ball(G,x,y,rx,ry,S);const id=G.n;if(moss)for(let i=-2;i<=2;i++)if(own(G,Math.round(x+i),Math.round(y-ry+.5),id)&&hs(i,x)>.3)px(G,x+i,y-ry+.5,moss);ol(G,id);}
/* a dark pit or hollow an ellipse wide: s four shades from rim to depth */
function hollow(G,X,Y,R,RY,s,rim){ob(G);for(let y=Y-RY-1;y<=Y+RY;y++)for(let x=X-R-1;x<=X+R+1;x++){const u=(x+.5-X)/R,v=(y+.5-Y)/RY,d=u*u+v*v+(hs(x,3)-.5)*.08;if(d>1)continue;const q=Math.sqrt(Math.max(0,d));px(G,x,y,q>.9&&v<0?rim[0]:q>.9?rim[1]:s[Math.min(3,Math.max(0,Math.floor((1-q)*3.4+(by(x,y)-.5)*.7)))]);}ol(G);}

/* ---- signs: the same sizes and anchors as the game's (16x18 a jar, 18x25 a mini boss), so taps land where they did.
 T.board five shades, T.post three, T.cloth four, T.orn(G) a small ornament over the board's corner, T.bornn(G) one on the banner's crossbar ---- */
function signs(T){return function(k){const[ty,id,dn]=k.split(':'),B=T.post,Wd=T.board;let w=16,h=18;
 if(ty==='j'){const G=cg(w,h);ob(G);for(let y=9;y<17;y++){px(G,7,y,B[0]);px(G,8,y,B[1]);}px(G,7,12,B[2]);ol(G);
  ob(G);if(T.jar)T.jar(G);else{for(let y=2;y<9;y++)for(let x=2;x<14;x++)px(G,x,y,y===2||y===6?Wd[0]:y===5||y===8?Wd[3]:x===13?Wd[2]:Wd[1]);for(const[x,y]of[[3,3],[12,3],[3,7],[12,7]])px(G,x,y,Wd[4]);}ol(G);
  if(T.orn){ob(G);T.orn(G);ol(G);}
  const c=cv(G),I=dn?{g:MDG.ck,L:{a:['l','g','G']},x:5,y:3,ol:1}:{g:MDG[id],L:{a:'c'},x:6,y:3,no:1};if(I&&I.g)c.getContext('2d').drawImage(pkRen([I],w,h),0,0);return{cv:c,w,h};}
 w=18;h=25;const G=cg(w,h);ob(G);for(let y=2;y<24;y++){px(G,2,y,B[0]);px(G,3,y,B[1]);}for(let x=1;x<17;x++)px(G,x,2,x===1?B[0]:B[1]);px(G,16,1,B[1]);ol(G);
 const S=dn?['#a6dc6a','#7bc950','#38862a','#1e4a16']:T.cloth;ob(G);for(let y=3;y<20;y++)for(let x=3;x<17;x++){const nt=y>=17&&Math.abs(x-9.5)<(y-16)*1.5;if(nt)continue;const f=(x-3)%5;px(G,x,y,y===3?S[3]:f===0?S[2]:f===1?S[0]:f===4?S[2]:S[1]);}ol(G);
 if(T.born){ob(G);T.born(G);ol(G);}
 const c=cv(G),I=dn?{g:MDG.ck,L:{a:['h','c','s']},x:7,y:8,ol:1}:mIcon(id,4,4);if(I)c.getContext('2d').drawImage(pkRen([I],w,h),0,0);return{cv:c,w,h};};}

/* ---- clouds: hand-drawn shapes, a,b,c,d top to underside; they drift and wrap only while off the map, so they never jump ---- */
const CLG=[['..........aaaa..............','.....aaaabbbbbaa....aaa.....','...aabbbbbcccbbbaaaabbbaa...','.aabbbcccccccccbbbbbbcccbba.','abbcccccccccccccccccccccccba','.cccdddddddddddddddddddddcc.','...ddddd...dddddddd...ddd...'],
 ['.......aaaa.........','...aaabbbbbaa.......','.aabbbcccccbbaaaa...','abbccccccccccbbbbaa.','bcccccccccccccccccba','.dddddddddddddddddd.'],
 ['.............aaaaa................','.....aaaa..aabbbbbaa..............','...aabbbbaabbcccccbbaaaa....aaa...','.aabbccccbbccccccccccbbbbaaabbbaa.','abbcccccccccccccccccccccccbbbcccba','.ccddddddddddddddddddddddddddddcc.','....dddd...ddddddd....ddddd.......']];
/* list: [[shape, y, speed cells/s (sign = direction), phase]], s four shades; quantised to 6 steps a second */
function clouds(b,t,list,s,sp,key='cl'){const q=Math.floor(t*6)/6;list.forEach(([v,y,v0,ph],i)=>{const sh=CLG[v],w=sh[0].length,h=sh.length,span=W+w+12,u=((q*v0+ph)%span+span)%span,x=Math.round(u-w-6);b.push({k:key+i,x,y,w,h,cv:sp(key+'s'+v,w,h,G=>grid(sh,{a:s[0],b:s[1],c:s[2],d:s[3]},G,0,0))});});}

/* ---- the boss, drawn by its own jar scene ----
 The scene runs in its own fx system at the game's real grid (K 1, a boss cell 4 px) and each frame is read back one boss cell to one map cell (the colour most of the cell's pixels have).
 o.id the scene (B_fog), o.box [x, y, w, h] the part of the jar view to take, in boss cells (100 cells = the jar's width), o.at [x, y] where its top left goes on the map,
 o.lv(u) extra live state at time u, o.lay the hooks to draw (default bg, back, front), o.pp particle layers to draw too ([0,1]), o.t0 seconds to let it arrive and settle first,
 o.around(f) runs f (the scene's ticks and draws) inside whatever the map needs, such as a steadier clock for one part, o.steady 0 turns off the one-frame flicker filter, o.tk scene ticks per map frame (default 10, i.e. the jar's 60 a second; a scene whose tick is heavy can take fewer, coarser ones), o.n frames in the loop at 6 fps (found by measuring where the scene's last frame meets its first), o.hx the map x its eyes follow.
 Frames are made one at a time as the map first plays them (a few ms each), then every frame is a cached image. Random numbers are seeded, so the loop is the same every time. */
const BG={L:12,R:388,top:324,bot:712,W:400,H:725,K:1,P:3,hy:444,z:1,sw:(x,y)=>[x,y]};

/* encounters (18 Dec): a boss that is not on the map until the player reaches its stop, then comes on as a surprise.
 MK.ST.ea is how long the player has stood at the boss stop (map-hooks.js sets it; below 0 before they arrive). e={k,dur,from,clip,far,d}:
  side: in from the left (from:-1) or right edge;  drop: down from above the map;  rise: up from behind a line (clip(x) the map row it hides below, the horizon or the ground);  fade: dithers in where it stands.
  far(T) may give a small sprite to show before they arrive (the boss far off), or nothing. The boss keeps its post after. */
const ST={ea:-1,L:[]},EN={},ease=u=>{const c=1.4;u=Math.min(1,Math.max(0,u));return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2);};
/* far cameo while the boss waits off-stage: a small dark silhouette of its live frame swimming or drifting across a band, wrapping off-screen so the loop never shows a reset */
function swim(f){return (T,s)=>{const per=f.per||46,w=f.w||20,h=Math.max(1,Math.round(w*s.h/s.w)),u=((T/per)%1+1)%1,span=W+w*2,dx=Math.round(u*span)-w,x=f.dir<0?W-dx-w:dx,y=f.y+Math.round(Math.sin(T*(f.bob||.9))*(f.amp==null?2:f.amp));
 const k=s.k+'~far',c=EN[k]||(EN[k]=document.createElement('canvas'));if(c.width!==w||c.height!==h){c.width=w;c.height=h;}const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);
 if(f.dir<0){g.save();g.translate(w,0);g.scale(-1,1);g.drawImage(s.cv,0,0,w,h);g.restore();}else g.drawImage(s.cv,0,0,w,h);g.globalCompositeOperation='source-in';g.fillStyle=f.col||'#0b1f2c';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';
 return{k,x,y,w,h,cv:c,bk:1};};}
function enc(e,s,T){const ea=MK.ST.ea;if(!(ea>=0))return e.far?e.far(T,s):null;const dur=e.dur||1.4,u=ea/dur;if(u>=1&&!(e.shake&&ea<dur+.35))return s;
 const v=e.k==='fade'||e.k==='rise'?Math.min(1,Math.max(0,u)):ease(u),o=Object.assign({},s);
 if(e.k==='side'){const d=e.from<0?-(s.x+s.w+2):(W-s.x+2);o.x=Math.round(s.x+d*(1-v));}
 else if(e.k==='drop'){o.y=Math.round(s.y-(s.y+s.h+4)*(1-v));}
 if(u>=1&&e.shake){o.x=s.x+((Math.floor(ea*24)%2)?1:-1);return o;}
 if(e.k==='rise'||e.k==='fade'){const key=s.k+'|enc';let c=EN[key];if(!c){c=EN[key]=document.createElement('canvas');c.width=s.w;c.height=s.h;}const x=c.getContext('2d');x.clearRect(0,0,s.w,s.h);
  if(e.k==='rise'){const dy=Math.round((e.d||s.h)*(1-v));x.drawImage(s.cv,0,dy);if(e.clip)for(let i=0;i<s.w;i++){const L=e.clip(s.x+i)-s.y;if(L<s.h)x.clearRect(i,Math.max(0,L),1,s.h);}}
  else{x.drawImage(s.cv,0,0);const im=x.getImageData(0,0,s.w,s.h),D=im.data;for(let j=0;j<s.h;j++)for(let i=0;i<s.w;i++)if(by(i+s.x,j+s.y)>=v)D[(j*s.w+i)*4+3]=0;x.putImageData(im,0,0);}
  o.cv=c;}
 return o;}
function boss(o){const N=o.n||60,F=[],[bx,by0,bw,bh]=o.box,Q=o.q||4,ow=Math.ceil(bw*4/Q),oh=Math.ceil(bh*4/Q);let fx=null,cvs=null,t=0,rs=1,start=null;
 const rnd=()=>{rs|=0;rs=rs+0x6D2B79F5|0;let q=Math.imul(rs^rs>>>15,1|rs);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296;};
 const hr=FRUIT[1][1]*BG.W,lv=()=>{const hx=o.hx==null?200:200+(o.hx-(o.at[0]-bx+50))*4;return{[o.id]:Object.assign({p:1,on:1,ph:1,done:false,hx,hy:BG.top-hr-6,hr,hp:.35,can:true,ck:.3,m:[],sk:[],l:1,n:0},o.lv?o.lv(t):{})};};
 const run=f=>o.around?o.around(f):f(),TK=o.tk||10,DT=1/(6*TK),step=n=>run(()=>{const mr=Math.random;Math.random=rnd;try{for(let i=0;i<n;i++){fx.tick(DT,BG,lv());if(o.fix&&fx.S[o.id])o.fix(fx.S[o.id]);t+=DT;}}finally{Math.random=mr;}});
 const shot=()=>{const x=cvs.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cvs.width,cvs.height);x.translate(-bx*4,-by0*4);const mr=Math.random;Math.random=rnd;
  try{const S=fx.S[o.id],sc=FXS[o.id];run(()=>{for(const h of(o.lay||['bg','back','front']))if(sc[h])sc[h](x,BG,S,t,fx);for(const ly of(o.pp||[]))fxPP(x,BG,fx.pp,t,ly);});}catch(e){console.error(e);}finally{Math.random=mr;}
  const d=x.getImageData(0,0,bw*4,bh*4).data,G=document.createElement('canvas');G.width=ow;G.height=oh;const gx=G.getContext('2d'),im=gx.createImageData(ow,oh),D=im.data,Q2=Q*Q;
  const KY=new Int32Array(Q2),CN=new Int32Array(Q2);
  for(let j=0;j<oh;j++)for(let i=0;i<ow;i++){let best=-1,bk=0,na=0,nk=0;for(let yy=0;yy<Q;yy++)for(let xx=0;xx<Q;xx++){const X=i*Q+xx,Y=j*Q+yy;if(X>=bw*4||Y>=bh*4){na++;continue;}const k=(Y*bw*4+X)*4;if(d[k+3]<128){na++;continue;}const key=(d[k]<<16)|(d[k+1]<<8)|d[k+2];let m=0;while(m<nk&&KY[m]!==key)m++;if(m===nk){KY[m]=key;CN[m]=0;nk++;}const c=++CN[m];if(c>best){best=c;bk=key;}}
   if(na*2>Q2||(o.mask&&o.mask(o.at[0]+i,o.at[1]+j)))continue;const q=(j*ow+i)*4;D[q]=bk>>16&255;D[q+1]=bk>>8&255;D[q+2]=bk&255;D[q+3]=255;}
  if(o.cut||o.keep||o.tip)iso(D);if(o.post)o.post(D,ow,oh,fx.S[o.id]||{},t);gx.putImageData(im,0,0);return G;};
 /* isolating the boss (18 Dec, the user's second review: bosses were lifted with a rectangle and kept their scenery and the jar's cut edges):
   cut(X,Y,r,g,b) clears a cell of scenery (X,Y in jar cells); keep is a list of jar-cell rects, and only the pieces of art (8-connected) that touch one stay, so the sprite is cut along its own outline;
   tip {y,k} ends limbs the jar never finished (they ran on below the jar) in tapered points over k cells above jar row y; every cell the cutting exposes takes the outline colour ol */
 const JX=i=>bx+(i+.5)*Q/4,JY=j=>by0+(j+.5)*Q/4,OL=o.ol||'#140c14',olc=[parseInt(OL.slice(1,3),16),parseInt(OL.slice(3,5),16),parseInt(OL.slice(5,7),16)];
 function iso(D){const n=ow*oh,was=new Uint8Array(n);for(let p=0;p<n;p++)was[p]=D[p*4+3]?1:0;
  if(o.cut)for(let p=0;p<n;p++)if(was[p]){const i=p%ow,j=(p-i)/ow;if(o.cut(JX(i),JY(j),D[p*4],D[p*4+1],D[p*4+2]))D[p*4+3]=0;}
  if(o.keep){const L=new Int32Array(n).fill(-1),ok=[];let c=0;for(let p=0;p<n;p++)if(D[p*4+3]&&L[p]<0){const st=[p];L[p]=c;let hit=false;while(st.length){const q=st.pop(),i=q%ow,j=(q-i)/ow,X=JX(i),Y=JY(j);
     if(!hit)for(const r of o.keep)if(X>=r[0]&&X<=r[2]&&Y>=r[1]&&Y<=r[3]){hit=true;break;}
     for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const I=i+dx,J=j+dy;if(I<0||J<0||I>=ow||J>=oh)continue;const r=J*ow+I;if(D[r*4+3]&&L[r]<0){L[r]=c;st.push(r);}}}ok[c++]=hit;}
   for(let p=0;p<n;p++)if(L[p]>=0&&!ok[L[p]])D[p*4+3]=0;}
  if(o.tip){const Yc=Math.round((o.tip.y-by0)*4/Q),k=o.tip.k||8;for(let j=Math.max(0,Yc-k);j<oh;j++){const f=j>=Yc?0:(Yc-j)/k;let i=0;while(i<ow){if(!D[(j*ow+i)*4+3]){i++;continue;}let e=i;while(e<ow&&D[(j*ow+e)*4+3])e++;
     const c0=(i+e-1)/2,hw=(e-i)/2*f;for(let x=i;x<e;x++)if(f<=0||Math.abs(x+.5-(c0+.5))>Math.max(.5,hw)+.01)D[(j*ow+x)*4+3]=0;i=e;}}}
  for(let p=0;p<n;p++){if(!D[p*4+3])continue;const i=p%ow,j=(p-i)/ow;let ex=false;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const I=i+dx,J=j+dy;if(I<0||J<0||I>=ow||J>=oh)continue;const r=J*ow+I;if(was[r]&&!D[r*4+3]){ex=true;break;}}
   if(ex){D[p*4]=olc[0];D[p*4+1]=olc[1];D[p*4+2]=olc[2];}}}
 /* the loop: N frames, then the next M frames dissolve into the first M (a Bayer dither, as the jar's own fades), so the last frame leads straight into the first */
 /* steady (18 Dec): a cell that flips to a near shade for one frame and straight back (A B A) is read-back noise, the scene's sub-cell moves landing on a 4 px block's edge, not motion.
  Each frame is kept until the next is read, and such a cell keeps the colour either side of it, so the art never shimmers. Real sparkles and glints change to far colours, or don't come back, and are kept */
 const R=[],dat=c=>c.getContext('2d').getImageData(0,0,ow,oh),near=o.near||150,steady=(a,c,d)=>{if(!a||o.steady===0)return c;const A=dat(a).data,I=dat(c),Cc=I.data,Dd=dat(d).data;let n=0;
  for(let k=0;k<ow*oh*4;k+=4){if(A[k]===Dd[k]&&A[k+1]===Dd[k+1]&&A[k+2]===Dd[k+2]&&A[k+3]===Dd[k+3]&&(A[k]!==Cc[k]||A[k+1]!==Cc[k+1]||A[k+2]!==Cc[k+2]||A[k+3]!==Cc[k+3])){
   let ok;if(A[k+3]&&Cc[k+3])ok=Math.abs(A[k]-Cc[k])+Math.abs(A[k+1]-Cc[k+1])+Math.abs(A[k+2]-Cc[k+2])<=near;
   else{const p=k/4,x=p%ow,y=(p-x)/ow;ok=false;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<ow&&Y<oh&&A[(Y*ow+X)*4+3]&&Cc[(Y*ow+X)*4+3]){ok=true;break;}}}
   if(ok){Cc[k]=A[k];Cc[k+1]=A[k+1];Cc[k+2]=A[k+2];Cc[k+3]=A[k+3];n++;}}}
  if(n)c.getContext('2d').putImageData(I,0,0);return c;};
 const M=o.m==null?6:o.m,B=[],P0=Math.round((o.t0||4)*6*TK);let pn=0;const ini=()=>{fx=fxNew();cvs=document.createElement('canvas');cvs.width=bw*4;cvs.height=bh*4;rs=o.seed||7;},cap=()=>{if(!R.length){if(!fx)ini();step(P0-pn);pn=P0;R.push(shot());step(TK);}
  R.push(shot());step(TK);const i=F.length;F.push(steady(R[i-1],R[i],R[i+1]));
  if(F.length===N+M)for(let j=0;j<M;j++){const u=(j+1)/(M+1),a=F[N+j].getContext('2d').getImageData(0,0,ow,oh),b=F[j].getContext('2d').getImageData(0,0,ow,oh),c=document.createElement('canvas');c.width=ow;c.height=oh;
   for(let y=0;y<oh;y++)for(let x=0;x<ow;x++)if(by(x,y)<u){const k=(y*ow+x)*4;for(let q=0;q<4;q++)a.data[k+q]=b.data[k+q];}c.getContext('2d').putImageData(a,0,0);B[j]=c;}};
 /* v1.188 pre(ms): the slow start (the scene's arrival, then the frames mpSP looks at) in slices of ms, so the shop can get the next map ready (mpWarm); true once done */
 const pre=ms=>{const a=performance.now(),q=()=>performance.now()-a<ms;if(!fx)ini();while(!R.length&&pn<P0&&q()){step(1);pn++;}while(pn>=P0&&F.length<Math.min(22,N+M)&&q())cap();return F.length>=Math.min(22,N+M);};ST.L.push(pre);
 return{n:N,o,w:ow,h:oh,frame(T){if(start==null)start=T;const d6=Math.floor((T-start)*6),want=((d6%N)+N)%N,lap=d6>=N||d6<0;
  const t0=performance.now();let k=0;while(F.length<N+M&&(F.length<=want||want>=N-M*2||lap)&&(k===0||performance.now()-t0<(F.length<=want?10:4))){cap();k++;}
  const f=B[want]&&lap?B[want]:F[Math.min(want,F.length-1)],z=o.z!=null?o.z:o.at[1]+oh-1-(o.zb||0),s={k:o.key||o.id,x:o.at[0],y:o.at[1],w:ow,h:oh,cv:f,bk:o.bk,z};return o.enc?enc(o.enc,s,T):s;},
 /* the whole loop at once (for tests and for measuring the seam) */
 all(n){while(F.length<n)cap();return F;},loop(){while(F.length<N+M)cap();return Array.from({length:N},(_,j)=>B[j]||F[j]);}};}

const gw=f=>function(){GND=1;try{return f.apply(this,arguments);}finally{GND=0;}};
return{setK,ramp,rgb,hx2,W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,cv,ball,rope,qd,grid,rect,zz,zt,zb,sprs,sky:gw(sky),stars:gw(stars),moon,ridge:gw(ridge),terraces:gw(terraces),wall:gw(wall),lane:gw(lane),tufts:gw(tufts),rock,hollow,signs,CLG,clouds,boss,BG,ST,enc,swim};})();

/* ---------- props shared by the boss maps: each drawn cell by cell, lit from the upper left, outlined ---------- */
Object.assign(MK,(()=>{const{cg,px,gt,own,ob,ol,ball,rope,hs,by,vn,rect,grid,W,H}=MK;
/* a bare tree: a tapering trunk that forks into crooked boughs and twigs (S four bark shades), root flare at the foot */
function deadTree(G,x,y,h,S,o={}){const sd=o.sd||x*7+y,lean=o.lean||0;ob(G);const id=G.n;
 const br=(x0,y0,a,len,r,d)=>{const pts=[[x0,y0,r]];let X=x0,Y=y0,A=a;const n=Math.max(2,Math.round(len/3));for(let i=1;i<=n;i++){A+=(hs(sd+d*13,i)-.5)*.5;X+=Math.cos(A)*len/n;Y+=Math.sin(A)*len/n;pts.push([X,Y,Math.max(.45,r*(1-i/(n+1)))]);}
  rope(G,pts,S);if(d<3){const k=d===0?3:2;for(let j=0;j<k;j++){const p=pts[Math.min(pts.length-1,1+Math.floor(hs(sd+d,j*5)*(pts.length-1)))],s=(j%2?1:-1)*(.5+hs(sd,j+d*3)*.5);br(p[0],p[1],A+s,len*.55,Math.max(.45,p[2]*.75),d+1);}}};
 for(const s of[-1,1])rope(G,[[x+s*.5,y-2,1.2],[x+s*2.5,y,.8],[x+s*4,y+.5,.45]],S);
 const tx=x+lean*h*.3,ty=y-h*.55;rope(G,[[x,y,h/9+.6],[x+lean*h*.15,y-h*.3,h/11+.5],[tx,ty,h/13+.45]],S);
 br(tx,ty,-Math.PI/2-.55+lean*.3,h*.5,h/16+.45,1);br(tx,ty,-Math.PI/2+.5+lean*.3,h*.45,h/18+.45,1);if(o.hollow)ball(G,x+.3,y-h*.22,1,1.5,[S[3],S[3],S[3],S[3]]);ol(G,id);return id;}
/* a leafy tree: trunk and a crown of overlapping lit clumps (L five leaf shades) */
function leafTree(G,x,y,r,L,S,o={}){ob(G);const tid=G.n;rope(G,[[x,y,1.5],[x+.3,y-r*.8,1.1]],S);for(const s of[-1,1])rope(G,[[x+s*.6,y-1,1],[x+s*2.6,y+.4,.5]],S);rope(G,[[x,y-r*.6,.8],[x-r*.45,y-r*1.05,.5]],S);rope(G,[[x,y-r*.7,.8],[x+r*.5,y-r*1.1,.5]],S);ol(G,tid);
 const cl=o.n||7,cy=y-r*1.45;ob(G);const id=G.n;const P=[[0,-r*.35,r*.72,r*.62]];for(let i=0;i<cl-1;i++){const a=Math.PI*(1.05+i/(cl-2)*.9)+(hs(o.sd||x,i)-.5)*.3,d=r*.62;P.push([Math.cos(a)*d*1.15,Math.sin(a)*d*.55+r*.15,r*(.5+hs(i,x)*.12),r*(.45+hs(x,i)*.1)]);}
 P.sort((a,b)=>a[1]-b[1]);for(const[dx,dy,rx,ry]of P.reverse())ball(G,x+dx,cy+dy,rx,ry,L);for(const[dx,dy,rx,ry]of P)for(let k=0;k<3;k++){const X=Math.round(x+dx+(hs(k,dx)-.5)*rx),Y=Math.round(cy+dy+ry*.75);if(own(G,X,Y,id)&&own(G,X,Y+1,id))px(G,X,Y,L[4]||L[3]);}ol(G,id);}
/* a headstone (kind 0 round, 1 cross, 2 slab tilted), S five stone shades, moss colour */
function grave(G,x,y,S,kind=0,moss){ob(G);if(kind===1){rect(G,x-1,y-8,2,9,(i,j)=>i===0?S[1]:S[3]);rect(G,x-3,y-6,6,2,(i,j)=>j===0?S[1]:S[2]);}
 else{const w=kind===2?5:6,h=kind===2?7:8;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const r=kind===0&&j<2&&(i===0||i===w-1);if(r)continue;const X=x-(w>>1)+i+(kind===2&&j<3?1:0);px(G,X,y-h+1+j,i===0||j===0?S[1]:i===w-1?S[3]:j===h-1?S[3]:S[2]);}
  if(kind===0){px(G,x-1,y-4,S[4]);px(G,x,y-4,S[4]);px(G,x-1,y-3,S[3]);}}
 if(moss){px(G,x-2,y,moss);px(G,x+1,y,moss);if(hs(x,y)>.4)px(G,x,y-1,moss);}ol(G);}
/* an iron fence from x0 to x1 standing on y: spiked palings every 2 cells and two rails */
function fence(G,x0,x1,y,S,o={}){ob(G);for(let x=x0;x<=x1;x++){if(o.skip&&o.skip(x))continue;px(G,x,y-3,S[1]);px(G,x,y-1,S[2]);if((x-x0)%2===0){for(let j=0;j<6;j++)px(G,x,y-j,j===5?S[0]:S[1+(j>2?0:1)]);if(!(o.broken&&hs(x,y)>.75))px(G,x,y-6,S[0]);}}ol(G);}
/* a lamp post with a lit lantern (glow drawn by the map's fx) */
function lamp(G,x,y,S,lit){ob(G);rect(G,x,y-12,1,13,(i,j)=>j===12?S[3]:S[1]);rect(G,x-1,y,3,1,S[2]);px(G,x+1,y-12,S[1]);px(G,x+2,y-12,S[1]);ol(G);ob(G);rect(G,x+1,y-11,3,4,(i,j)=>i===1&&j>0&&j<3?lit[0]:j===0?S[0]:lit[1]);ol(G);}
/* a bush of lit clumps */
function bush(G,x,y,r,L,n=3){ob(G);for(let i=0;i<n;i++)ball(G,x+(i-(n-1)/2)*r*.9,y-r*.6-(i%2)*r*.25,r*.75,r*.6,L);ol(G);}
/* a toadstool or a cluster of them */
function shroom(G,x,y,cap,stem,h=3){ob(G);rect(G,x,y-h+1,1,h,stem[0]);ol(G);ob(G);for(let i=-2;i<=2;i++){px(G,x+i,y-h,i<0?cap[0]:cap[1]);if(Math.abs(i)<2)px(G,x+i,y-h-1,i<1?cap[0]:cap[1]);}px(G,x-1,y-h-1,cap[2]||'#fff');ol(G);}
/* a barrel or crate (kind 'b' or 'c'), S five wood shades, hoop colour */
function crate(G,x,y,S,kind='c',hoop){ob(G);if(kind==='c'){rect(G,x,y-6,8,7,(i,j)=>j===0?S[0]:i===0||i===7||j===6?S[3]:(i+j)%7===0?S[3]:S[1]+'');}
 else{for(let j=0;j<8;j++){const w=j===0||j===7?5:6;for(let i=0;i<w;i++)px(G,x+i+(w===5?.5:0),y-7+j,j===2||j===5?hoop||S[4]:i===0?S[0]:i>=w-2?S[3]:S[1]);}}ol(G);}
/* a soft band of mist: a cached canvas w by h, its top edge a few rounded bumps, dithered thin at the bottom and ends */
function mist(w,h,cols,sd=1){const G=cg(w,h);for(let x=0;x<w;x++){const top=Math.round(h*.35-Math.sin(x/w*Math.PI)*h*.25+Math.sin(x*.35+sd)*1.2+Math.sin(x*.13+sd*2)*1.8);for(let y=Math.max(0,top);y<h;y++){const e=Math.min(x,w-1-x)/6,v=(y-top)/(h-top+1),a=Math.min(1,e)*(1-v*.9);if(a<by(x,y))continue;px(G,x,y,y-top<1?cols[0]:a>.75?cols[1]:cols[2]);}}return MK.cv(G);}
/* a sprite that drifts across and wraps only while off the map: returns x for speed sp (cells/s), width w, phase ph */
const drift=(t,sp,w,ph=0)=>{const q=Math.floor(t*6)/6,span=W+w+12,u=((q*sp+ph)%span+span)%span;return Math.round(u-w-6);};
return{deadTree,leafTree,grave,fence,lamp,bush,shroom,crate,mist,drift};})());

/* ---------- staging a boss on the map (18 Dec, the user's second review). A jar draws its boss standing on the jar's floor or rising from below it, so the art stops in a straight line there.
 On the map that line is never shown: it sinks behind a heap of earth the boss has broken out of, a pool it rises from, a bank of fog or cloud, or the floor of a stage. ---------- */
Object.assign(MK,(()=>{const{cg,px,ob,ol,hs,by,ball,cv}=MK;const BC={};
/* a heap of broken earth w wide and h tall: a ragged lit crest, clods and stones, highest in the middle, thinning to nothing at the ends; S five earth shades light to dark, R three stone shades */
function mound(w,h,S,R,sd=1,o={}){const G=cg(w,h),c=(w-1)/2;ob(G);const id=G.n,top=new Int16Array(w);
 for(let x=0;x<w;x++){const u=Math.abs(x-c)/(w/2),b=Math.pow(Math.max(0,1-u*u),o.fl||.45),n=.72+hs(x>>1,sd)*.28+(hs(x,sd*3)>.82?.12:0);top[x]=Math.round(h-1-(h-1)*b*n);}
 for(let x=0;x<w;x++)for(let y=top[x];y<h;y++){const d=y-top[x],e=(x-c)/w;let k=d<1?0:d<3?1:2;if(e>.15&&d>0)k++;if(y>h-3&&k<3)k++;if(by(x,y)<.25&&k>1)k--;px(G,x,y,S[Math.min(4,k)]);}
 const nst=o.st==null?Math.round(w/5):o.st;for(let i=0;i<nst;i++){const x=Math.round(2+hs(i,sd*7)*(w-5)),y=Math.round(top[x]+1+hs(sd,i*3)*Math.max(1,h-top[x]-3));if(y>=h-1)continue;
  px(G,x,y,R[0]);px(G,x+1,y,R[1]);px(G,x,y+1,R[1]);px(G,x+1,y+1,R[2]);}
 /* clods sitting on the crest */
 for(let i=0;i<Math.round(w/8);i++){const x=Math.round(3+hs(i,sd*11)*(w-7));const y=top[x]-1;if(y<1)continue;px(G,x,y,S[0]);px(G,x+1,y,S[1]);}
 ol(G,id);const C=cv(G);C.top=top;return C;}
/* earth thrown up as a boss breaks out: n clods fly from the line x0..x0+w at y0 and fall back, over the first dur seconds after ea 0 (pushed to b with depth z) */
function burst(b,ea,x0,y0,w,cols,z,o={}){const dur=o.dur||1.6,n=o.n||18;if(!(ea>=0)||ea>dur)return;
 for(let i=0;i<n;i++){const t0=hs(i,3)*dur*.45,tt=ea-t0;if(tt<0)continue;const vx=(hs(i,5)-.5)*(o.vx||16),vy=(o.vy||22)*(.6+hs(i,7)*.5),x=Math.round(x0+hs(i,9)*w+vx*tt),y=Math.round(y0-vy*tt+20*tt*tt);if(y>y0+2)continue;
  const sz=hs(i,11)>.7?2:1,col=cols[i%cols.length],k='bc'+col+sz;const c=BC[k]||(BC[k]=(()=>{const q=document.createElement('canvas');q.width=sz;q.height=sz;const g=q.getContext('2d');g.fillStyle=col;g.fillRect(0,0,sz,sz);if(sz>1){g.fillStyle=MK.K;g.fillRect(sz-1,sz-1,1,1);}return q;})());
  b.push({k,x,y,w:sz,h:sz,cv:c,z});}}
/* a low bank of cloud or fog w wide and h tall: puffs along the top, dithered thin below and at the ends (cols light, mid, dark); seen from the front, so it hides what stands in it */
function bank(w,h,cols,sd=1,o={}){const G=cg(w,h),top=new Float32Array(w);
 /* the crest: a row of puffs of different sizes */const P=[];for(let x=-3;x<w+3;){const r=3+hs(x,sd)*4;P.push([x+r*.6,r]);x+=Math.round(r*1.1+1);}
 for(let x=0;x<w;x++){let t=h;for(const[cx,r]of P){const d=x-cx;if(Math.abs(d)<r){const y=h*.55-Math.sqrt(r*r-d*d)*.9;if(y<t)t=y;}}top[x]=Math.max(0,Math.round(t));}
 for(let x=0;x<w;x++)for(let y=top[x];y<h;y++){const e=Math.min(1,Math.min(x,w-1-x)/(o.fe||7)),f=(y-top[x])/(h-top[x]+1),a=e*(y>h*.6?1-(y-h*.6)/(h*.4+1)*.9:1);if(a<by(x,y))continue;
  const crest=y===top[x]||(y===top[x]+1&&(top[x-1]>y||top[x+1]>y)),under=P.some(([cx,r])=>{const d=x-cx-1.2;return Math.abs(d)<r-1&&y>h*.55-Math.sqrt(Math.max(0,(r-1)*(r-1)-d*d))*.9+1&&y<h*.55+1&&x>cx;});
  px(G,x,y,crest?cols[0]:under?cols[2]:f<.3?cols[1]:f<.65?(by(x,y)<.5?cols[1]:cols[2]):cols[2]);}
 if(o.ol!==0)for(let x=0;x<w;x++){const y=top[x]-1;if(y>=0&&Math.min(x,w-1-x)>=2)px(G,x,y,o.olc||MK.K);}return cv(G);}
/* a pool seen at a slant (an ellipse w by h): a rim of rim[0..2], dark inside, a few glints */
function pool(w,h,in_,rim,sd=1){const G=cg(w,h);ob(G);const id=G.n,cx=(w-1)/2,cy=(h-1)/2;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=(x-cx)/(w/2),v=(y-cy)/(h/2),d=u*u+v*v;if(d>1)continue;
  px(G,x,y,d>.72?(v<0?rim[0]:u<0?rim[1]:rim[2]):d>.45?in_[1]:in_[0]);}for(let i=0;i<Math.round(w/10);i++){const x=Math.round(cx+(hs(i,sd)-.5)*w*.5),y=Math.round(cy+(hs(sd,i)-.5)*h*.3);px(G,x,y,in_[2]||rim[0]);px(G,x+1,y,in_[2]||rim[0]);}
 ol(G,id);return cv(G);}
return{mound,burst,bank,pool};})());
Object.assign(MK,(()=>{const{cg,px,ob,ol,hs,by,ball,cv,rect}=MK;
/* an office desk seen from the front, w wide: the top lit along its edge with papers and a stamp on it, a panelled front with two drawers; W five wood shades, P three paper shades */
function desk(w,W5,P,o={}){const h=12,G=cg(w,h);ob(G);const id=G.n;
 for(let x=0;x<w;x++){px(G,x,3,W5[0]);px(G,x,4,W5[1]);for(let y=5;y<h;y++)px(G,x,y,y===h-1?W5[4]:x===0||x===w-1?W5[3]:(x%9===0)?W5[3]:y===5?W5[3]:W5[2]);}
 for(const dx of[3,w-12]){rect(G,dx,7,9,3,(i,j)=>i===0||j===0?W5[1]:i===8||j===2?W5[4]:W5[2]);px(G,dx+4,8,o.knob||'#e0a820');}
 ol(G,id);ob(G);const pid=G.n;rect(G,4,0,7,3,(i,j)=>j===0?P[0]:i===6?P[2]:P[1]);rect(G,5,1,7,2,(i,j)=>j===0?P[0]:P[1]);for(let i=6;i<11;i+=2)px(G,i,2,P[2]);ol(G,pid);
 ob(G);const sid=G.n;rect(G,w-9,0,2,3,o.ink||'#3a4a6a');rect(G,w-10,2,4,1,o.red||'#a51d1d');ol(G,sid);return cv(G);}
/* the steps of a throne's dais, w wide: n stone steps narrowing upward, a carpet run down the middle edged in gold; S five stone shades, R three carpet shades, A gold */
function dais(w,S,R,A,n=3){const sh=3,h=n*sh+1,G=cg(w,h);for(let i=0;i<n;i++){const inset=(n-1-i)*4,y0=i*sh,x0=inset,x1=w-1-inset;ob(G);const id=G.n;
  for(let x=x0;x<=x1;x++)for(let y=y0;y<y0+sh+(i===n-1?1:0);y++){const top=y===y0,fc=x===x0||x===x1;px(G,x,y,top?S[0]:y===y0+sh-1&&i<n-1?S[3]:fc?S[3]:(x+y)%7===0?S[2]:S[1]);}
  const c=(w-1)/2;for(let x=Math.round(c-5);x<=Math.round(c+5);x++)for(let y=y0;y<y0+sh;y++)px(G,x,y,Math.abs(x-c)>4.4?A:y===y0?R[0]:R[1]);ol(G,id);}return cv(G);}
/* a cave in a rock face, w by h: a heap of boulders with a dark mouth at its foot, mw wide and mh tall, centred; S five rock shades, D two shades of the dark inside */
function cave(w,h,mw,mh,S,D,sd=1){const G=cg(w,h),c=(w-1)/2;ob(G);const id=G.n,top=new Int16Array(w);
 for(let x=0;x<w;x++){const u=Math.abs(x-c)/(w/2);top[x]=Math.round((h-1)*(1-Math.pow(Math.max(0,1-u*u),.5)*(.85+hs(x>>2,sd)*.15)));}
 for(let x=0;x<w;x++)for(let y=top[x];y<h;y++){const bx=Math.floor(x/7+(Math.floor(y/5)%2)*.5),bk=hs(bx,Math.floor(y/5)+sd),ex=(x+(Math.floor(y/5)%2)*3)%7,ey=y%5;
  px(G,x,y,ex===0||ey===4?S[4]:ey===0&&ex<5?S[bk>.5?0:1]:(x-c)/w>.2?S[3]:S[bk>.6?1:2]);}
 const mx=c,my=h-1;for(let y=h-mh;y<h;y++)for(let x=0;x<w;x++){const u=(x-mx)/(mw/2),v=(y-my)/mh;if(u*u+v*v>1)continue;px(G,x,y,u*u+v*v>.7?D[1]:D[0]);}
 ol(G,id);const C=cv(G);C.mouth=[mx,my,mw/2,mh];return C;}
return{desk,dais,cave};})());
