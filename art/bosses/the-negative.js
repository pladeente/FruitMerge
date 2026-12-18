/* Overripe boss art: The Negative, a lyrebird spirit (from Dee's drawing, 18 Dec 2026). NOT wired into the game yet: see the-negative-notes.md.
   Load after fx.js. Exposes NGV, the art core. Every pose is built here once, in code, as a cell map on the boss grid (fxBP), from drawn parts:
   the legs and feet, the body and folded wings, the head (turned left, ahead or right, beak shut or open, thrown back), the tail.
   Each map is rasterised once to a 1 px a cell image and cached; the scene only blits those images at whole-cell positions, scaled by the grid,
   so nothing is rotated, squashed or re-rasterised per frame and no pixel crawls.
   The bird is a male Superb Lyrebird (Menura novaehollandiae): pheasant-sized, small round head, short dark bill, bare skin round the eye,
   a rufous throat, short round wings with red-tinged flight feathers, long strong legs, big feet with long claws, and the male's tail of
   sixteen feathers: two broad S-curved lyrates (the outer pair) with see-through notches (lunules) on their inner vanes and curled dark tips,
   two wire-thin silvery medians that cross, and twelve lacy silvery filamentaries between them. In display he throws the tail forward
   over his head and body like a canopy and makes it shimmer, on a cleared mound of earth, singing other birds' calls and man-made sounds
   (a camera shutter among them). As a spirit he is drawn in pale moonlit blues; where the jar goes negative he turns into his own negative.
   Anchor: the feet's ground line at (0,0), up is negative, the bird faces the viewer. */
const NGV=(()=>{
 const K='#16233f'; /* the outline: deep navy, so the pale spirit glows against the night */
 const C={b:['#f4fbff','#d6eefb','#aed6f0','#80b2da','#5788bb'],u:['#eef4fa','#cdd9e6','#a7b8cc','#8197b2'],t:['#ffe2c2','#f2b98a','#d18e66'],
  w:['#9cc4ea','#6f9bd0','#4f78b4','#36589a'],f:['#d6c2f2','#a98fd6','#7d66b0'],e:'#0b1228',r:['#9ff8f4','#4fd0da'],bl:['#a9bbdc','#7f93bb','#566a92'],mo:'#c08ad0',
  g:['#93a9cc','#6c82aa','#4a5e86'],cl:'#e8f4ff',v:['#dcedf8','#b3d3ea','#7ea8d2'],vb:'#3f69a8',n:['#ffffff','#6f95c6'],x:['#2a3f74','#cfe8fa'],
  p:['#ffffff','#e2f3ff','#b4d8f2','#86b6e0'],m:['#f0faff','#a9cfec']};
 const k=(i,j)=>i+','+j,R=Math.round;
 /* ---- painting helpers: a layer is a Map 'i,j' -> colour; lit from the upper left ---- */
 const put=(m,i,j,c)=>m.set(k(R(i),R(j)),c);
 const ell=(m,cx,cy,rx,ry,col)=>{for(let j=Math.floor(cy-ry-1);j<=Math.ceil(cy+ry+1);j++)for(let i=Math.floor(cx-rx-1);i<=Math.ceil(cx+rx+1);i++){const u=((i-cx)/rx)**2+((j-cy)/ry)**2;if(u<=1.02){const v=typeof col==='function'?col(i,j,u):col;if(v)m.set(k(i,j),v);}}};
 const disc=(m,x,y,r,col)=>ell(m,x,y,r,r,col);
 const bez=(p,t)=>{const u=1-t;if(p.length===3)return[u*u*p[0][0]+2*u*t*p[1][0]+t*t*p[2][0],u*u*p[0][1]+2*u*t*p[1][1]+t*t*p[2][1]];
  return[u*u*u*p[0][0]+3*u*u*t*p[1][0]+3*u*t*t*p[2][0]+t*t*t*p[3][0],u*u*u*p[0][1]+3*u*u*t*p[1][1]+3*u*t*t*p[2][1]+t*t*t*p[3][1]];};
 /* a curve sampled finely; returns its cells in order (no repeats), with the arc position 0..1 of each */
 const walk=(p,n)=>{const out=[],seen=new Set();n=n||160;for(let s=0;s<=n;s++){const[x,y]=bez(p,s/n),i=R(x),j=R(y),kk=k(i,j);if(!seen.has(kk)){seen.add(kk);out.push([i,j,s/n,x,y]);}}return out;};
 /* the layers go back to front; each gets its own outline where it lies on what is behind it (internal lines only where parts overlap) */
 const comp=(layers)=>{const F=new Map();for(const L of layers){const m=L.m;if(!L.nol)for(const kk of m.keys()){const p=kk.indexOf(','),i=+kk.slice(0,p),j=+kk.slice(p+1);
    for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=k(i+a,j+b);if(!m.has(q)&&!(L.oin&&F.has(q)))F.set(q,K);}}
   for(const[kk,c]of m)F.set(kk,c);}return F;};
 /* ---- the tail ---- */
 /* a lyrate: a broad S-curved band along a chain of curves, from the rump to the curled tip (the lyre's arm: out low, in at the middle,
    out again at the top). Outer vane a plain stripe, then the shaft; the inner vane barred, dark bands with see-through notches
    (lunules, bright) between them; the tip dark with a pale rim, rolled outward into a hook.
    sd -1 the left one, 1 the right; segs the left one's curves (mirrored for the right); lit: how many lunule pairs glow (the countdown) */
 function lyrate(m,segs,sd,o){o=o||{};let cells=[],seen=new Set();segs.forEach(p=>{for(const c of walk(p.map(([x,y])=>[x*sd,y]),160)){const kk=k(c[0],c[1]);if(!seen.has(kk)){seen.add(kk);cells.push(c);}}});
  const n=cells.length;let nb=0;
  for(let q=0;q<n;q++){const u=q/(n-1),[i,j]=cells[q],nx=cells[Math.min(n-1,q+2)],px=cells[Math.max(0,q-2)],dx=nx[3]-px[3],dy=nx[4]-px[4],dl=Math.hypot(dx,dy)||1,
    nxv=-dy/dl,nyv=dx/dl,inn=(nxv*-sd+nyv*.0001)>0?1:-1,w=u<.08?1:u<.88?2:1,bar=q%3===0,lun=Math.floor(q/3);
   for(let s2=-w;s2<=w;s2++){const s=s2*inn,inner=s2>0;let col;
    if(u>.9)col=s2<0?C.x[1]:C.x[0];
    else if(s2===0)col=C.v[2];
    else if(!inner)col=s2===-2?C.v[2]:C.v[1];
    else col=bar?C.vb:(u>.12&&lun<Math.round((n/3)*(o.lit|0)/4)?C.n[0]:(s2===2?C.v[0]:C.n[1]));
    put(m,i+nxv*s,j+nyv*s,col);}}
  if(o.curl!==0){const[ti,tj]=cells[n-1];for(const[a,b]of[[1,0],[2,0],[2,1],[2,2],[1,2]])put(m,ti+a*sd,tj+b,b>=2?C.x[1]:C.x[0]);}}
 /* a filamentary: a lacy silvery plume, a 1-cell shaft with short barbs on alternate sides along its outer part, ending in a pale tip.
    sh: its shade (0 near, 1 far, so the spray has depth); ph: barb phase (only the display's shimmer frames swap it) */
 function filament(m,p,ph,sh){const cells=walk(p,180),n=cells.length;cells.forEach(([i,j,u],q)=>{
   put(m,i,j,u>.92?C.p[0]:u<.4?C.p[3]:(sh?C.p[2]:C.p[1]));
   if(u>.3&&u<.94&&(q+ph)%3===0){const nx=cells[Math.min(n-1,q+1)],pv=cells[Math.max(0,q-1)],dx=nx[3]-pv[3],dy=nx[4]-pv[4],dl=Math.hypot(dx,dy)||1,sd=((q+ph)/3|0)%2?1:-1;
    const kk=k(i+R(-dy/dl*sd),j+R(dx/dl*sd));if(!m.has(kk))m.set(kk,sh?C.p[3]:C.p[2]);}});}
 const FBY0=(i,j)=>[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][((i+64)&3)*4+((j+64)&3)];
 /* a median: a wire-thin silvery feather */
 function median(m,p){for(const[i,j,u]of walk(p,160))put(m,i,j,u<.5?C.m[1]:C.m[0]);}
 /* the tail shapes. o: the rump at (0,ry). Each returns three layers: filaments (no outline), medians (no outline), lyrates (outlined) */
 /* the lyre: the left lyrate's path for each tail shape (out low, in at the middle, out and curled at the top); w widens the bow */
 const LY=(ry,w,t)=>[[[1,ry],[10+w,ry-4],[13+w,ry-14]],[[13+w,ry-14],[16+w,ry-24],[7+w/2,ry-32],[9+w/2,ry-42]],[[9+w/2,ry-42],[10+w/2,ry-50],[16+w+t,ry-54],[20+w+t,ry-52]]];
 /* the filament spray: twelve plumes from the rump, fanned between the lyrates, tips on a low arch; sway shifts the tips a cell */
 const SPRAY=(fl,ry,sp,hgt,sw,ph)=>{for(let n=0;n<12;n++){const a=-1+n/11*2,s=Math.abs(a),tx=a*sp+(sw&&n%3===1?(a<0?-1:1):0),ty=ry-hgt+s*s*8;
   filament(fl,[[a*2,ry-2],[a*sp*.3,ry-hgt*.4],[a*sp*.9,ry-hgt*.75],[tx,ty]],ph?n+1:n,n%2);}};
 const TAIL={
  /* raised and spread behind him, the moment before the display */
  fan:(o)=>{const ry=o.ry,q=o.q|0,fl=new Map(),md=new Map(),ly=new Map(),wo=o.wide||0;
   SPRAY(fl,ry,15+wo,50,q,0);
   median(md,[[-1,ry-2],[-4,ry-24],[5,ry-40],[3,ry-52]]);median(md,[[1,ry-2],[4,ry-24],[-5,ry-40],[-3,ry-52]]);
   for(const sd of[-1,1])lyrate(ly,LY(ry,wo,q),sd,{lit:o.lit});
   return[{m:fl,nol:1},{m:md,nol:1},{m:ly}];},
  /* tail up tight, nearly upright, just before he throws it */
  rise:(o)=>{const ry=o.ry,fl=new Map(),md=new Map(),ly=new Map();
   SPRAY(fl,ry,8,58,0,0);
   median(md,[[-1,ry-2],[-3,ry-28],[3,ry-46],[2,ry-58]]);median(md,[[1,ry-2],[3,ry-28],[-3,ry-46],[-2,ry-58]]);
   for(const sd of[-1,1])lyrate(ly,[[[1,ry],[6,ry-6],[8,ry-18]],[[8,ry-18],[10,ry-30],[4,ry-40],[6,ry-52]],[[6,ry-52],[7,ry-58],[11,ry-62],[14,ry-60]]],sd,{lit:o.lit});
   return[{m:fl,nol:1},{m:md,nol:1},{m:ly}];},
  /* tipping forward over his head: the plumes arch over towards you, a half dome; the lyrates swing out to the sides */
  over:(o)=>{const ry=o.ry,fl=new Map(),md=new Map(),ly=new Map();
   for(let n=0;n<12;n++){const a=(-1+n/11*2),sp=Math.abs(a);filament(fl,[[a*2,ry-2],[a*8,ry-38],[a*18,ry-60+sp*2],[a*23,ry-38+sp*3]],n,n%2);}
   median(md,[[-1,ry-2],[-4,ry-40],[4,ry-62],[10,ry-46]]);median(md,[[1,ry-2],[4,ry-40],[-4,ry-62],[-10,ry-46]]);
   for(const sd of[-1,1])lyrate(ly,[[[1,ry],[8,ry-12],[10,ry-34]],[[10,ry-34],[11,ry-56],[24,ry-66],[31,ry-46]]],sd,{curl:1});
   return[{m:fl,nol:1},{m:md,nol:1},{m:ly}];},
  /* the display: the whole tail thrown forward over him, a veil of silver hanging in front of his head and body, the lyrates arching
    down at the sides. Two shimmer frames (q 0 or 1): he vibrates it. Drawn IN FRONT of the body */
  veil:(o)=>{const ry=o.ry,q=o.q|0,fl=new Map(),md=new Map(),ly=new Map();
   for(let n=0;n<12;n++){const a=(-1+n/11*2),sp=Math.abs(a),side=a<0?-1:1;const bx=a*26+(q&&n%2?side:0),by=ry+2-sp*sp*10;
    filament(fl,[[a*3,ry-48],[a*14,ry-52+sp*2],[a*24,ry-36+sp*4],[bx,by]],n+q,n%2);}
   median(md,[[-2,ry-48],[-14,ry-50],[-20,ry-30],[-16,ry-12]]);median(md,[[2,ry-48],[14,ry-50],[20,ry-30],[16,ry-12]]);
   for(const sd of[-1,1])lyrate(ly,[[[2,ry-48],[22,ry-56],[34+(q?1:0),ry-40],[30,ry-12]]],sd,{curl:1});
   return[{m:fl,nol:1},{m:md,nol:1},{m:ly}];},
  /* beaten: the tail drops, the plumes hang down behind him, the lyrates sag out to the sides */
  droop:(o)=>{const ry=o.ry,fl=new Map(),md=new Map(),ly=new Map();
   for(let n=0;n<12;n++){const a=(-1+n/11*2),sp=Math.abs(a);filament(fl,[[a*2,ry-2],[a*7,ry-15+sp*2],[a*17,ry-12+sp*3],[a*24+(a<0?-1:1),-1]],n,n%2);}
   median(md,[[-1,ry-2],[-6,ry-14],[-13,ry-10],[-17,-1]]);median(md,[[1,ry-2],[6,ry-14],[13,ry-10],[17,-1]]);
   for(const sd of[-1,1])lyrate(ly,[[[1,ry],[9,ry-15],[22,ry-16],[30,-3]]],sd,{curl:0});
   return[{m:fl,nol:1},{m:md,nol:1},{m:ly}];}};
 /* ---- the body ---- */
 /* the breast and belly, front on: a pear, widest low down, rows from the neck (j=-26) to the vent (j=-8) */
 const HW=[3,4,5,6,6,7,7,8,8,8,8,8,8,8,7,7,6,5,4];
 function body(o){const m=new Map(),y0=-26+(o.cr||0),bob=o.bob||0,lx=o.lx||0;
  HW.forEach((hw,r)=>{const j=y0+r+(r<6?bob:0);for(let i=-hw;i<=hw;i++){const x=i+lx,u=(i+hw)/(2*hw);let col;
    const br=Math.abs(i)<=hw-3&&r>3; /* the paler grey-brown underparts */
    if(br)col=r>15?C.u[2]:(i<-1&&r<9)?C.u[0]:(FBY0(x,j)<6&&r>11)?C.u[2]:C.u[1];
    else col=u<.25?C.b[1]:u<.5?C.b[2]:u<.75?(FBY0(x,j)<8?C.b[2]:C.b[3]):C.b[3];
    if(r<2)col=i<0?C.b[1]:C.b[2];put(m,x,j,col);}});
  /* feathered thighs over the tops of the legs */
  for(const sd of[-1,1]){const tx=sd*3+lx+(o.lg==='stepL'&&sd<0||o.lg==='stepR'&&sd>0?0:0);for(const[a,b]of[[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1],[0,2]])put(m,tx+a,y0+18+b,b===2?C.b[3]:sd<0?C.b[2]:C.b[3]);}
  return m;}
 /* the throat patch: rufous in life, a warm apricot glow on the spirit */
 function throat(m,o){const y0=-26+(o.cr||0)+(o.bob||0),lx=o.lx||0;for(const[a,b,c]of[[-1,0,0],[0,0,0],[1,0,1],[-2,1,1],[-1,1,0],[0,1,1],[1,1,1],[2,1,2],[-1,2,1],[0,2,1],[1,2,2],[0,3,2]])put(m,lx+a,y0+b,C.t[c]);}
 /* a folded wing at each side: short and round, rows of scalloped coverts, the red-tinged flight feathers at the bottom.
    w 'fold' against the body, 'out' held a little away (he beats them in the display), 'flare' wide (shock) */
 function wing(sd,o){const m=new Map(),y0=-24+(o.cr||0)+(o.bob||0),lx=o.lx||0,st=o.wg||'fold',ox=st==='out'?2:st==='flare'?4:0,oy=st==='flare'?-2:0;
  for(let r=0;r<15;r++){const j=y0+r+oy+(st!=='fold'?Math.floor(r/5):0),wd=r<2?2+r:r<11?4:r<13?3:2,x0=sd*(7+ox)+lx-(r<3?0:0);
   for(let c=0;c<wd;c++){const i=x0+sd*(c-1)-sd*(r<2?0:0),inner=c===0;let col=r<9?(((c+r)%3===0)?C.w[2]:C.w[1]):r<12?C.w[2]:(c%2?C.f[1]:C.f[0]);
    if(r<9&&(r%3===2))col=C.w[3]; /* the scallop line under each row of coverts */
    if(sd<0&&c===wd-1&&r<9)col=C.w[0];if(inner&&r>=9)col=C.f[2];put(m,i,j,col);}}
  return m;}
 /* legs and feet: long strong scaly legs, big feet with three long forward toes and long pale claws (he scratches the forest floor).
    lg 'stand', 'stepL' (left foot raised, mid step), 'stepR', 'bend' (crouched: knees out) */
 function legs(o){const m=new Map(),lg=o.lg||'stand',lx=o.lx||0,cr=o.cr||0;
  for(const sd of[-1,1]){const up=(lg==='stepL'&&sd<0)||(lg==='stepR'&&sd>0)?3:0,fx=sd*4+lx,top=-9+cr;
   if(lg==='bend'){for(let j=top;j<=-4;j++){const kx=fx+sd*(j<-6?1:0);put(m,kx,j,j%2?C.g[1]:C.g[0]);put(m,kx+sd,j,C.g[2]);}}
   else for(let j=top;j<=-4-up;j++){put(m,fx,j,j%2?C.g[1]:C.g[0]);put(m,fx+sd,j,C.g[2]);}
   const fy=-up;/* the foot: ankle, three toes splayed forward and out, claws */
   for(const[a,b,c]of[[0,-3,0],[1,-3,2],[0,-2,0],[1,-2,1],[-1,-1,0],[0,-1,1],[1,-1,1],[2,-1,2],[-2,0,1],[0,0,1],[2,0,2]])put(m,fx+a*(sd<0?-1:1)+(sd<0?1:0),fy+b,C.g[c]);
   for(const a of[-3,0,3])put(m,fx+(sd<0?1:0)+a*(sd<0?-1:1)*(a?1:1),fy+1,C.cl);}
  return m;}
 /* ---- the head ----
    d: -1 turned to your left, 0 ahead, 1 your right. op: beak open (singing, mimicking). up: thrown back (a loud call, a laugh, shock).
    The head is small and round on a slim neck; the bare skin round the eye (blue-grey in life) glows cyan on the spirit */
 function head(o){const m=new Map(),d=o.d|0,up=o.up|0,op=o.op|0,hx=(o.hx||0)+d,hy=-31+(o.cr||0)+(o.hy||0)+(o.bob||0)*0;
  /* the neck */
  for(let j=hy+3;j<=hy+6;j++)for(let i=-3;i<=3;i++)put(m,hx-d+i+(j<hy+5?d:0),j,i<-1?C.b[1]:i<2?C.b[2]:C.b[3]);
  /* the skull: rounder than wide, the crown a little peaked at the back of the head */
  ell(m,hx,hy,4.3,4.1,(i,j,u)=>{const a=(i-hx)+(j-hy)*1.1;return a<-4?C.b[0]:a<-1?C.b[1]:a<3?C.b[2]:C.b[3];});
  if(!up){put(m,hx-d,hy-5,C.b[1]);}
  const eye=(ex,ey,fr)=>{for(const[a,b]of[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]])put(m,ex+a,ey+b,(b<0||a<0)?C.r[0]:C.r[1]);put(m,ex,ey,C.e);};
  if(up){/* thrown back: we look up at the chin and throat, the beak points to the sky, the eyes high on the sides */
   eye(hx-3,hy-1);eye(hx+3,hy-1);
   for(const[a,b]of[[-1,-5],[0,-5],[1,-5],[0,-6],[-1,-4],[0,-4],[1,-4]])put(m,hx+a,hy+b,b<-4?C.bl[1]:C.bl[0]);
   if(op){for(const[a,b]of[[-1,-7],[0,-7],[1,-7],[0,-8],[0,-9]])put(m,hx+a,hy+b,C.bl[2]);put(m,hx,hy-6,C.mo);put(m,hx-1,hy-6,C.mo);put(m,hx+1,hy-6,C.bl[1]);}
   for(const[a,b,c]of[[-1,1,0],[0,1,0],[1,1,1],[-2,2,1],[-1,2,0],[0,2,0],[1,2,1],[2,2,2],[-1,3,1],[0,3,1],[1,3,2]])put(m,hx+a,hy+b,C.t[c]);}
  else if(d===0){eye(hx-3,hy-1);eye(hx+3,hy-1);
   /* the bill end on: a short dark wedge pointing at you */
   if(op){for(const[a,b]of[[-1,0],[0,0],[1,0]])put(m,hx+a,hy+b,C.bl[0]);for(const[a,b]of[[-1,1],[1,1]])put(m,hx+a,hy+b,C.bl[1]);put(m,hx,hy+1,C.mo);put(m,hx,hy+2,C.mo);for(const[a,b]of[[-1,2],[1,2],[0,3]])put(m,hx+a,hy+b,C.bl[1]);}
   else for(const[a,b,c]of[[-1,0,0],[0,0,0],[1,0,1],[-1,1,1],[0,1,0],[1,1,2],[0,2,2]])put(m,hx+a,hy+b,C.bl[c]);
   for(const[a,b,c]of[[-1,3,1],[0,3,0],[1,3,1],[0,4,1]])put(m,hx+a,hy+b,C.t[c]);}
  else{/* three quarters: the near eye towards the middle, the far one hidden, the bill pointing out to the side */
   eye(hx-d,hy-1);
   const bx=hx+d*4;if(op){for(const[a,b,c]of[[0,-1,0],[1,-1,0],[2,-1,1],[3,-1,1],[4,-1,2],[0,1,1],[1,1,1],[2,1,2],[3,2,2]])put(m,bx+a*d,hy+b,C.bl[c]);put(m,bx,hy,C.mo);put(m,bx+d,hy,C.mo);put(m,bx+2*d,hy,C.mo);}
   else for(const[a,b,c]of[[0,-1,0],[1,-1,0],[2,0,1],[3,0,2],[0,0,1],[1,0,1],[0,1,2]])put(m,bx+a*d,hy+b,C.bl[c]);
   for(const[a,b,c]of[[0,3,0],[1,3,1],[-1,3,0],[0,4,1],[d,2,0]])put(m,hx+a+d,hy+b,C.t[c]);}
  return m;}
 /* where the eye glints sit (the scene lights one cell in each visible eye, looking towards the held fruit) */
 function eyes(o){const d=o.d|0,up=o.up|0,hx=(o.hx||0)+d,hy=-31+(o.cr||0)+(o.hy||0);if(up||o.hide)return[];if(d===0)return[[hx-3,hy-1],[hx+3,hy-1]];return[[hx-d,hy-1]];}
 /* ---- the poses: each is a set of part settings, built and cached as one image ---- */
 const PO={
  idle0:{tail:'fan',lg:'stand'},idle1:{tail:'fan',lg:'stand',bob:1,q:1},
  step0:{tail:'fan',lg:'stepL',lx:-1,q:1},step1:{tail:'fan',lg:'stepR',lx:1},
  sing0:{tail:'fan',lg:'stand',op:1,wide:1,q:1},sing1:{tail:'fan',lg:'stand',op:1,bob:1,wide:2},
  call:{tail:'fan',lg:'stand',op:1,up:1,wide:2,q:1},
  laugh0:{tail:'fan',lg:'stand',op:1,up:1,wg:'out',wide:3},laugh1:{tail:'fan',lg:'stand',op:1,up:1,wg:'out',wide:3,bob:1,q:1},
  rise:{tail:'rise',lg:'stand',wg:'out'},over:{tail:'over',lg:'stand',wg:'out',op:1},
  veil0:{tail:'veil',lg:'stand',wg:'out',q:0,hide:1},veil1:{tail:'veil',lg:'stand',wg:'fold',q:1,hide:1,bob:1},
  play0:{tail:'fan',lg:'bend',cr:2,hy:1,wide:-2},play1:{tail:'fan',lg:'bend',cr:2,hy:2,wide:-2,q:1},
  shock:{tail:'fan',lg:'stand',wg:'flare',up:1,op:1,wide:4},
  droop0:{tail:'droop',lg:'bend',cr:2,hy:3,wg:'out'},droop1:{tail:'droop',lg:'bend',cr:3,hy:4,wg:'out'}};
 /* a pose is two cached maps: the tail (which varies with the countdown glow) and the rest of him (which varies with where he looks).
    The tail goes behind him, except the display's veil, which hangs in front */
 const CACHE=new Map();
 function tailMap(pn,lit){const o=PO[pn],kk='t|'+o.tail+'|'+(o.q|0)+'|'+(o.wide|0)+'|'+(o.cr|0)+'|'+(lit|0);if(!CACHE.has(kk))CACHE.set(kk,comp(TAIL[o.tail]({ry:-14+(o.cr||0),q:o.q,wide:o.wide||0,lit})));return CACHE.get(kk);}
 function bodyMap(pn,d){const kk='b|'+pn+'|'+(d|0);if(CACHE.has(kk))return CACHE.get(kk);const o=Object.assign({d},PO[pn]);
  const bd=body(o);throat(bd,o);const L=[{m:legs(o)},{m:bd}];for(const sd of[-1,1])L.push({m:wing(sd,o),oin:1});L.push({m:head(o),oin:1});
  const m=comp(L);CACHE.set(kk,m);return m;}
 function map(pn,d,lit){return{t:tailMap(pn,lit),b:bodyMap(pn,d),f:PO[pn].tail==='veil'};}
 /* rasterise a map to a 1 px a cell canvas, cached */
 const IMG=new Map();
 function img(m,inv){const kk=m;let e=IMG.get(kk);if(e)return e;let i0=1e9,i1=-1e9,j0=1e9,j1=-1e9;for(const kk2 of m.keys()){const p=kk2.indexOf(','),i=+kk2.slice(0,p),j=+kk2.slice(p+1);if(i<i0)i0=i;if(i>i1)i1=i;if(j<j0)j0=j;if(j>j1)j1=j;}
  const w=i1-i0+1,h=j1-j0+1,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');for(const[kk2,col]of m){const p=kk2.indexOf(','),i=+kk2.slice(0,p),j=+kk2.slice(p+1);x.fillStyle=col;x.fillRect(i-i0,j-j0,1,1);}
  e={c,i0,j0,w,h};IMG.set(kk,e);return e;}
 /* draw a cell map at (x,y) on grid Q, at whole cells */
 function blit(c,x,y,Q,m,al){const e=img(m),sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;if(al!=null&&al<1){c.save();c.globalAlpha*=al;}
  c.drawImage(e.c,Math.round(x/Q)*Q+e.i0*Q,Math.round(y/Q)*Q+e.j0*Q,e.w*Q,e.h*Q);if(al!=null&&al<1)c.restore();c.imageSmoothingEnabled=sm;}
 /* ---- small drawn sprites ---- */
 /* a loose lyrate feather falling in the defeat: three drawn tilts (no rotation); and a loose plume */
 const SPR={
  lyr:[['..xx','.xvx','.nv.','.bv.','.nv.','.bv.','.nv.','vv..','v...'],['xx....','.xv...','..nvv.','...bv.','....nv','.....v'],['xxx.....','..vnbnv.','......vv']],
  plu:[['..p','.p.','p.p','.p.','p..','.p.'],['p.p..','.p.p.','..p.p','...p.'],['..p..','.p.p.','p...p']],
  /* the camera shutter he mimics: a little aperture that snaps shut */
  sh:[['.kkk.','k.n.k','kn.nk','k.n.k','.kkk.'],['.kkk.','kvnvk','knnnk','kvnvk','.kkk.'],['.kkk.','kvvvk','kvkvk','kvvvk','.kkk.']]};
 const SCOL={x:C.x[0],v:C.v[1],n:C.n[0],b:C.vb,p:C.p[1],k:K};
 const SM=new Map();
 function spr(name,f){const kk=name+f;if(SM.has(kk))return SM.get(kk);const m=new Map();SPR[name][f].forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch!=='.')m.set(k(i,j),SCOL[ch]);}});SM.set(kk,m);return m;}
 /* the build list, for warming the caches a few at a time during the intro (so the flip never waits on a first build) */
 function jobs(){const J=[];for(const pn in PO)for(const d of[-1,0,1]){J.push(()=>img(bodyMap(pn,d)));}for(const pn in PO)for(let l=0;l<5;l++)J.push(()=>img(tailMap(pn,l)));for(const n of['plu','sh'])for(let f=0;f<3;f++)J.push(()=>img(spr(n,f)));return J;}
 /* draw a whole pose with its feet at (x,y) */
 function draw(c,x,y,Q,pn,d,lit,al){const p=map(pn,d,lit);if(p.f){blit(c,x,y,Q,p.b,al);blit(c,x,y,Q,p.t,al);}else{blit(c,x,y,Q,p.t,al);blit(c,x,y,Q,p.b,al);}}
 return{C,K,PO,map,img,blit,draw,jobs,eyes:(pn,d)=>eyes(Object.assign({d},PO[pn])),spr,FBY0,front:pn=>PO[pn].tail==='veil',
  /* the beak tip, for the shutter glyph and the thread he holds your fruit by */
  beak:(pn,d)=>{const o=Object.assign({d},PO[pn]);const hx=(o.hx||0)+d,hy=-31+(o.cr||0)+(o.hy||0);return o.up?[hx,hy-8]:d===0?[hx,hy+3]:[hx+d*8,hy];}};
})();
