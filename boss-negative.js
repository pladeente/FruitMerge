/* The Negative (boss id neg), whole except its hooks in engine.js (grep ng): art core (NGV), scene (FXS.B_neg), arena, sounds, HUD bars, its aim, its copy of the run, its map (MPF.neg).
   A lyrebird spirit, from Dee's drawing, 18 Dec 2026. NGV is the art core. Every pose is built here once, in code, as a cell map on the boss grid (fxBP), from drawn parts:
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
 const SPRAY=(fl,ry,sp,hgt,sw,ph,dr=8)=>{for(let n=0;n<12;n++){const a=-1+n/11*2,s=Math.abs(a),tx=a*sp+(sw&&n%3===1?(a<0?-1:1):0),ty=ry-hgt+s*s*dr;
   filament(fl,[[a*2,ry-2],[a*sp*(dr>8?.7:.3),ry-hgt*.4],[a*sp*.9,ry-hgt*.75+(dr>8?s*s*dr*.5:0)],[tx,ty]],ph?n+1:n,n%2);}};
 const TAIL={
  /* raised and spread behind him, the moment before the display */
  fan:(o)=>{const ry=o.ry,q=o.q|0,fl=new Map(),md=new Map(),ly=new Map(),wo=o.wide||0;
   SPRAY(fl,ry,11+wo/2,50,q,0,24); /* the outer plumes are shorter, so no ends poke out past the lyrates */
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
/* ---- the scene ---- (Dee's drawing and his answer, 18 Dec 2026). Adds ARENA.B_neg, FXBD.neg (3.4 s defeat), NGV.FL, NGV.SP and FXS.B_neg.
   The rule (Dee): a PvE race. The jar has two sides. On yours you play; on the other side, the Upside Down, the Negative (a large lyrebird
   spirit, the great mimic) plays its own game with your fruit and your charms, trying to beat you to the highest score.
   Every 4th drop of yours (phase 2 "Unfair advantage": every 2nd) the jar spins over and it plays 4 drops (phase 2: 3), then it spins back.
   The look of it:
   - Idle: he stands with his lyre tail raised, breathing, now and then strutting a step or two; his eyes follow your fruit.
   - The countdown: each drop of yours lights more of the see-through notches (lunules) on his two big lyre feathers; when they are all lit he spins.
   - The spin: he raises the tail and throws it forward over his head (his display), and the jar spins half a turn, clockwise, in drawn frames:
     it lifts a cell and winds back, turns in 22 to 27 degree steps (each frame the jar is drawn again cell by cell at its angle, on the boss
     grid, drawn back to 0.8 size on its side so all of it stays on screen; the fruit ride round with it, drawn upright at their turned
     places and kept inside the glass), overshoots and drops back. At the half way frame, the jar
     on its side, a camera flash (he mimics a shutter) and the world turns into its negative: the Upside Down. The second half brings his pile
     round into view, so it lands the right way up. Back is the same half turn again, still clockwise.
   - The Upside Down: everything in negative (one 'difference' fill: the night forest goes pale, the pale spirit becomes a real brown
     lyrebird), pale spores drifting up, film strips down the jar's sides. He crouches and holds his fruit on one silver plume from his beak,
     aims, and each drop makes a camera-shutter click; the film winds on a frame. When he merges he laughs like a kookaburra.
   - Phase 2: a second exposure of him, a faint double a few cells over, and a faster spin.
   - He wins (he reaches the target first): the full display, shimmering, then he laughs; the jar stays on his side.
   - Beaten: shock, the tail droops to the ground, plumes drift off and he fades out; if the jar was on his side it spins back.
   Live state the engine passes (fxLv): B_neg:{p, ph, done, hx, hy, hr (the held fruit: yours, or his on his turn), bot (1 while he plays),
   cd (your drops since the last spin), cm (drops between spins: 4, phase 2: 2)}.
   Events: fx.ev('ngspin',{to:1|0}) to spin to his side and back, fx.ev('ngdrop') on each of his drops, fx.ev('ngmerge',{l,bot}) on every
   merge (bot 1 if his), fx.ev('ngwin') when he reaches the target first.
   Passes the engine calls: bg (arena and bird, behind the jar); while FXS.B_neg.spinning(s) the engine draws neither the jar nor the fruit
   and calls spin(c,g,s,yours,his) in their place (each pile a list of {x,y,r,l,st 1 a rock}); neg after the jar, fruit, front and falling fruit, before
   the HUD; top after the held fruit. */
ARENA.B_neg={sky:['#07131f','#112b3b'],gr:'#0c1612',jar:['#163246',.05],vg:.45};
if(typeof FXBD!=='undefined')FXBD.neg=3.4;
/* the spin, per phase: lead = the display before the jar moves, ft = seconds a frame (12 and 18 fps).
   NGV.SP: the drawn frames of the half turn, [angle in degrees, lift in cells]: wind back, turn, overshoot, drop back.
   Frame 4 (90, the jar on its side) is the flash, where the world turns over */
NGV.FL={1:{lead:.36,ft:.08},2:{lead:.24,ft:.055}};
NGV.SP=[[-9,1],[18,1],[45,1],[68,1],[90,1],[112,1],[135,1],[162,1],[189,1],[180,0]];
(()=>{
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);};
const BY=(i,j)=>FBY[((i+64)&3)*4+((j+64)&3)];
/* a fixed hash, so stars, bark, spores and plumes keep their places (no crawling) */
const HS=i=>{let h=(i*374761393)^0x5bd1e995;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;};
const U=s=>Math.ceil(Math.min(1,(s.age||0)/.6)*(s.p==null?1:s.p)*3)/3;
/* the forest: night sky in stepped bands, a moonbeam, mountain ash trunks with ribbons of bark, tree ferns at the edges */
const SK=['#061019','#081620','#0a1c28','#0d2330','#102a38'],TR=['#4b6c7c','#3a5868','#2b4554','#1d3340'],RB=['#7fa2b0','#5f8392'],
 FN=['#3e8a76','#2c6a5b','#1e4c42','#13342e'],FT='#0e1c1a',MB='#24485a',MI=['#9fc3cf','#6f97a6'];
FXS.B_neg={
 /* the frame in world units at the settled zoom, as the Masks do */
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.neg)||1,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,
   cx=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),pc=Math.ceil(fxPad(g,z)/Q),ox=fq(sl-(4+pc)*Q,Q),oy=fq(st-4*Q,Q),gw=Math.ceil((sr-sl+(8+2*pc)*Q)/Q),gh=Math.ceil((rim+4*Q-oy)/Q),
   ci=Math.round((cx-ox)/Q),fr=Math.round((rim-oy)/Q),lc=Math.round((sl-ox)/Q),rc=Math.round((sr-ox)/Q);
  return{Q,z,sl,sr,st,cx,rim,pc,fy:rim-Q,ox,oy,gw,gh,ci,fr,lc,rc,k:[W,H,Q,Math.round(sl),g.L,g.R,g.bot,pc].join('|')};},
 /* the arena, cached once per frame size */
 ar(g){const Y=this.lay(g);if(this._a&&this._a.k===Y.k)return this._a;const Q=Y.Q,B=document.createElement('canvas');B.width=Y.gw*Q;B.height=Y.gh*Q;const x=B.getContext('2d'),
   R=(i,j,col)=>{x.fillStyle=col;x.fillRect(i*Q,j*Q,Q,Q);};
  /* the sky: five bands, dithered into each other two cells deep */
  const bh=Y.fr/SK.length;for(let j=0;j<Y.gh;j++){const b=Math.min(SK.length-1,Math.floor(j/bh)),f=(j-b*bh)/bh;for(let i=0;i<Y.gw;i++){let k=b;if(b<SK.length-1&&f>.8&&BY(i,j)<(f-.8)*5*16)k=b+1;R(i,j,SK[k]);}}
  /* stars, a few, fixed */
  for(let n=0;n<(Y.pc?96:26);n++){const i=Math.floor(HS(n*7+1)*Y.gw),j=Math.floor(HS(n*11+3)*Y.fr*.45);R(i,j,n%4?'#3d5d70':'#8fb3c4');}
  /* the moonbeam: a pale shaft from the top down onto where he stands, a dither that thins out at its edges */
  for(let j=0;j<Y.fr;j++)for(let i=-16;i<=16;i++){const a=Math.abs(i)/16,d=(1-a)*(.35+.4*j/Y.fr);if(BY(Y.ci+i,j)<d*16*.55)R(Y.ci+i,j,MB);}
  /* mountain ash: tall pale trunks behind, with long ribbons of shed bark hanging */
  for(const[ti,w,sh]of[[-30,5,2],[-50,4,3],[27,6,1],[47,4,3],[-12,3,3],[14,3,3],...(Y.pc?Array.from({length:Math.ceil(Y.pc/8)},(_,k)=>[(k%2?1:-1)*(64+(k>>1)*17+Math.floor(HS(k*3+5)*7)),3+Math.floor(HS(k*5+2)*4),1+Math.floor(HS(k*9+4)*3)]):[])]){const i0=Y.ci+ti,sk=sh;for(let j=0;j<Y.fr;j++)for(let i=0;i<w;i++){const col=i===0?TR[Math.min(3,sk)]:i===w-1?TR[3]:TR[Math.min(3,sk-1+((i+j)%7===0?1:0))];R(i0+i,j,col);}
   for(let r=0;r<3;r++){const ri=i0+1+Math.floor(HS(ti*13+r)*(w-1)),rj=Math.floor(HS(ti*7+r)*Y.fr*.6),rl=6+Math.floor(HS(ti+r*5)*10);for(let j=0;j<rl;j++)R(ri+(j>rl*.6?1:0),rj+j,RB[sh>2?1:0]);}}
  /* tree ferns at the edges: dark trunks, crowns of arching fronds with leaflets */
  const fern=(fi,fj,sd)=>{for(let j=fj;j<Y.fr+4;j++){R(fi,j,FT);R(fi+1,j,FT);}
   for(let n=0;n<7;n++){const an=(-80+n*27)*Math.PI/180,L=14+(n%2)*4;let px=fi,py=fj;for(let s=0;s<L;s++){const u=s/L,dx=Math.sin(an)*1.1,dy=-Math.cos(an)*1.1+u*2.1,ii=Math.round(fi+dx*s*1.2),jj=Math.round(fj+(dy*s*.6+u*u*L*.6));
     R(ii,jj,FN[1]);if(s%2&&s>2){R(ii,jj+1,FN[2]);R(ii+(dx>0?1:-1),jj-1,FN[0]);}px=ii;py=jj;}R(px,py+1,FN[3]);}};
  fern(Y.lc+3,Math.round(Y.fr*.5),1);fern(Y.rc-5,Math.round(Y.fr*.56),-1);fern(Y.lc-2,Math.round(Y.fr*.7),1);fern(Y.rc,Math.round(Y.fr*.74),-1);if(Y.pc)for(let k=0;k*13<Y.pc;k++)for(const sd of[-1,1])fern((sd<0?Y.lc-18:Y.rc+16)+sd*(k*26+Math.floor(HS(k+sd*7+9)*8)),Math.round(Y.fr*(.52+HS(k*3+sd+4)*.24)),sd);
  /* the forest floor at the rim line */
  for(let j=Y.fr-2;j<Y.gh;j++)for(let i=0;i<Y.gw;i++)R(i,j,j===Y.fr-2?'#1a2a22':'#0c1612');
  this._a={B,Y,k:Y.k};
  /* the mist: one tile, 64 cells wide, two rows of dithered wisps; it scrolls a cell at a time and wraps, so it never seams */
  const M=document.createElement('canvas');M.width=64*Q;M.height=6*Q;const mx=M.getContext('2d');
  for(let j=0;j<6;j++)for(let i=0;i<64;i++){const d=.5+.5*Math.sin(i/64*Math.PI*4+j*.7),e=1-Math.abs(j-2.5)/3;if(BY(i,j)<d*e*16*.5){mx.fillStyle=MI[j<3?0:1];mx.fillRect(i*Q,j*Q,Q,Q);}}
  this._a.M=M;return this._a;},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l||{},F=this,dead=s.dnt!=null;
  if(!s.ini){s.ini=1;s.sp=null;s.side=0;s.act=null;s.d=0;s.sh=null;s.fe=[];s.film=0;s.fst=0;s.lf=null;s.win=null;s.wq=NGV.jobs();
   /* the spin frames' jars join the warm-up list, so the first spin never waits on a build */
   for(let k=0;k<NGV.SP.length;k++){const a=NGV.SP[k][0];s.wq.push(()=>F.jar(g,a));}}
  /* warm the caches a little each frame: at least one job, then more only while under 4 ms */
  {const t0=performance.now();do{if(s.wq.length)s.wq.shift()();}while(s.wq.length&&performance.now()-t0<4);}
  s.t=(s.t||0)+dt;
  /* where he looks: at the held fruit, turning his head left, ahead or right, with a little give */
  const Y=F.lay(g),dx=(l.hx!=null?l.hx:Y.cx)-Y.cx,dz=6*Y.Q;if(dx>dz)s.d=1;else if(dx<-dz)s.d=-1;else if(Math.abs(dx)<dz*.4)s.d=0;
  if(s.sp){s.sp.t+=dt;const fl=s.sp.FL;if(s.sp.t>=fl.lead+NGV.SP.length*fl.ft){s.side=s.sp.to;s.sp=null;if(A&&A.shakeJar)A.shakeJar(1.2,.15);}}
  if(s.act){s.act.t+=dt;if(s.act.t>s.act.d)s.act=null;}
  if(s.sh){s.sh.t+=dt;if(s.sh.t>.3)s.sh=null;}
  if(s.fst>0)s.fst-=dt;
  if(s.win!=null)s.win+=dt;
  /* beaten: if the jar is on his side it spins back; plumes come loose and drift off */
  if(dead){if(s.side&&!s.sp)F.ev(s,'ngspin',{to:0},A,g);
   if(s.dnt>.9&&s.fe.length<10&&s.t-(s.lf||0)>.12){s.lf=s.t;const k=s.fe.length;s.fe.push({x:(HS(k*3+1)*2-1)*26,y:-34-HS(k*5)*24,vx:(HS(k)*2-1)*6,vy:6+HS(k*9)*6,f:0,ft:0,k});}
   for(const f of s.fe){f.x+=f.vx*dt;f.y+=f.vy*dt;f.ft+=dt;if(f.ft>.18){f.ft=0;f.f=(f.f+1)%4;}}}
  /* the falling leaf: every so often one gum leaf spins down through the scene */
  if(!s.lv&&!dead&&s.t>4&&HS(Math.floor(s.t*2))<.02)s.lv={x:(HS(Math.floor(s.t))*2-1)*50,y:-50,t:0};
  if(s.lv){s.lv.t+=dt;s.lv.y+=7*dt;s.lv.x+=Math.sin(s.lv.t*1.3)*3*dt;if(s.lv.y>0)s.lv=null;}},
 ev(s,n,o,A,g){if(!s.ini)return;const ph=(s.l&&s.l.ph)||1;
  if(n==='ngspin'){if(s.sp||s.side===(o.to|0))return;s.sp={to:o.to|0,t:0,FL:NGV.FL[ph>1?2:1]};s.act=null;}
  if(n==='ngdrop'){s.sh={t:0};s.act={k:'click',t:0,d:.3};s.fst=.34;s.film++;}
  if(n==='ngmerge'){if(o.bot)s.act={k:'laugh',t:0,d:1};else if((o.l|0)>=6)s.act={k:'shock',t:0,d:.9};else s.act={k:'sing',t:0,d:.5};}
  if(n==='ngwin'){s.win=0;s.act=null;}},
 /* the spin now: null before the jar moves or when there is none; else {k frame, a angle, up lift in cells, from, to} */
 sf(s){const w=s&&s.sp;if(!w)return null;const u=w.t-w.FL.lead;if(u<0)return null;const k=Math.min(NGV.SP.length-1,Math.floor(u/w.FL.ft)),f=NGV.SP[k];return{k,a:f[0],up:f[1],from:1-w.to,to:w.to};},
 /* for the engine: while this is true it draws neither the jar nor the fruit, and calls spin() in their place */
 spinning(s){return!!FXS.B_neg.sf(s);},
 /* is the world shown the Upside Down (negative) now */
 isNeg(s){const f=FXS.B_neg.sf(s);if(f)return f.k>=4?f.to:f.from;return s.side;},
 /* the jar at an angle, drawn cell by cell on the boss grid: every cell's centre is turned back into the jar's own frame and
    coloured by where it falls (inside, the frame band, the frame's edges). Cached per angle; the colours are the jar skin's own */
 /* how far the jar draws back at each angle: 1 upright or upside down, 0.8 on its side, in steps of 0.05 */
 jz(a){return Math.round((1-.2*Math.abs(Math.sin(a*Math.PI/180)))*20)/20;},
 jar(g,a){const F_z=v=>this.jz(v);const Q=fxBP(g),cl0=(typeof jaF==='function'?jaF(1.2):'#f6dcc0'),ce=(typeof jaE==='function'?jaE(1.2):'#c4935f'),ci=(typeof LK!=='undefined'&&LK.jk&&LK.jk.i)||'#fffaf3',
   kk=[a,Q,g.L,g.R,g.top,g.bot,cl0,ce,ci].join('|');this._j=this._j||new Map();let e=this._j.get(kk);if(e)return e;
  /* the jar draws back a little as it turns side on, so the whole of it stays on screen */
  const th=a*Math.PI/180,z=F_z(a),iw=(g.R-g.L)/2*z,ih=(g.bot-g.top)/2*z,B=8,ow=iw+B,oh=ih+B,rr=14,cs=Math.cos(th),sn=Math.sin(th),
   ext=Math.ceil(Math.hypot(ow,oh)/Q)+1,n=2*ext+1,cv=document.createElement('canvas');cv.width=n;cv.height=n;const x=cv.getContext('2d'),im=x.createImageData(n,n),
   hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],rgb=v=>{if(v[0]==='#'&&v.length>=7)return hex(v);const m=v.match(/\d+(\.\d+)?/g);if(!m)return[240,220,190];
    /* an hsl() skin (the prism) */const H=+m[0]/360,S=+m[1]/100,L=+m[2]/100,q=L<.5?L*(1+S):L+S-L*S,pp=2*L-q,f=t=>{t=(t+1)%1;return t<1/6?pp+(q-pp)*6*t:t<.5?q:t<2/3?pp+(q-pp)*(2/3-t)*6:pp;};return[f(H+1/3),f(H),f(H-1/3)].map(v2=>Math.round(v2*255));},
   CF=rgb(cl0),CE=rgb(ce),CI=rgb(ci);
  /* the distance from a point outside to the rounded outer edge (negative inside) */
  const sd=(u,v)=>{const qx=Math.abs(u)-(ow-rr),qy=Math.abs(v)-(oh-rr);return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-rr;};
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const wx=(i-ext)*Q,wy=(j-ext)*Q,u=wx*cs+wy*sn,v=-wx*sn+wy*cs,d=sd(u,v);if(d>0)continue;let col;
   if(Math.abs(u)<iw&&Math.abs(v)<ih)col=(Math.abs(u)>iw-Q||Math.abs(v)>ih-Q)?CE:CI;else col=d>-Q?CE:CF;
   const o=(j*n+i)*4;im.data[o]=col[0];im.data[o+1]=col[1];im.data[o+2]=col[2];im.data[o+3]=255;}
  x.putImageData(im,0,0);e={c:cv,ext,z,iw,ih};this._j.set(kk,e);if(this._j.size>40)this._j.delete(this._j.keys().next().value);return e;},
 /* the spin pass: the jar at this frame's angle and the pile riding round with it (his or yours), each fruit drawn upright at its turned
    place, snapped to the grid. At the half way frame the jar is on its side and the flash hides the fruit */
 spin(c,g,s,pa,pb){const F=FXS.B_neg,f=F.sf(s);if(!f)return;const Q=fxBP(g),px=fq((g.L+g.R)/2,Q),py=fq((g.top+g.bot)/2,Q)-f.up*Q,e=F.jar(g,f.a);
  c.save();const sm=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;c.drawImage(e.c,px-e.ext*Q,py-e.ext*Q,e.c.width*Q,e.c.height*Q);c.imageSmoothingEnabled=sm;
  if(f.k!==4){const pile=f.k<4?(f.from?pb:pa):(f.to?pb:pa),th=(f.k<4?f.a:f.a-180)*Math.PI/180,cs=Math.cos(th),sn=Math.sin(th),ox=(g.L+g.R)/2,oy=(g.top+g.bot)/2,z=e.z,
    t2=f.a*Math.PI/180,c2=Math.cos(t2),s2=Math.sin(t2),hx=e.iw-Q,hy=e.ih-Q;
   /* the fruit stay inside the glass: clipped to the turned inside of the jar, whose wall is drawn right against it */
   c.beginPath();for(const[u,v]of[[-hx,-hy],[hx,-hy],[hx,hy],[-hx,hy]])c.lineTo(px+u*c2-v*s2,py+u*s2+v*c2);c.closePath();c.clip();
   for(const q of pile||[]){const dx=(q.x-ox)*z,dy=(q.y-oy)*z;(q.st?drawStone:drawFruit)(c,fq(px+dx*cs-dy*sn,Q),fq(py+dx*sn+dy*cs,Q),Math.max(2,q.r*z),q.l);}}
  c.restore();},
 /* which drawn pose he is in now */
 pose(s){const l=s.l||{},t=s.t,age=s.age||0,dead=s.dnt!=null;
  if(dead){const d=s.dnt;return d<.5?'shock':d<1.2?'droop0':'droop1';}
  if(s.win!=null){const w=s.win;if(w<.2)return'rise';if(w<.34)return'over';if(w<1.6)return Math.floor(w*12)%2?'veil1':'veil0';return Math.floor(w*8)%2?'laugh1':'laugh0';}
  if(age<1.1)return age<.7?'call':'idle0';
  if(s.sp){const w=s.sp,L=w.FL.lead;if(w.to){if(w.t<L*.55)return'rise';if(w.t<L)return'over';return Math.floor(w.t*12)%2?'veil1':'veil0';}
   const e=L+NGV.SP.length*w.FL.ft;return w.t<e*.35?'veil0':w.t<e*.6?'over':w.t<e*.85?'rise':'idle0';}
  const a=s.act;
  if(a&&a.k==='laugh')return Math.floor(a.t*8)%2?'laugh1':'laugh0';
  if(a&&a.k==='shock')return'shock';
  if(a&&a.k==='sing')return a.t<.25?'sing0':'sing1';
  if(s.side||l.bot){if(a&&a.k==='click')return'sing0';return Math.floor(t*2)%2?'play1':'play0';}
  /* now and then a little strut: two steps */
  const sc=t%7;if(sc>5&&sc<6.6)return Math.floor(sc*4)%2?'step1':'step0';
  return Math.floor(t*1.25)%2?'idle1':'idle0';},
 /* the lunules lit: your drops since the last spin, out of four steps; all lit while the jar is on his side */
 lit(s){const l=s.l||{};if(s.dnt!=null)return 0;if(s.side||s.sp||s.win!=null)return 4;const cm=l.cm||4;return Math.round(4*cl(l.cd|0,0,cm)/cm);},
 bg(c,g,s,t,A){if(!s.ini)return;const F=this,T=F.ar(g),Y=T.Y,Q=Y.Q,u=U(s);if(u<=0)return;const dead=s.dnt!=null,dn=dead?s.dnt:0;
  c.save();c.globalAlpha=u;const sm0=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;if(!fxQn())c.drawImage(T.B,Y.ox,Y.oy);
  /* the mist, low, drifting a cell every 0.4 s */
  const mo=Math.floor(s.t/.4)%64;for(let k=-1;k*64<Y.gw+64;k++)c.drawImage(T.M,Y.ox+(k*64-mo)*Q,Y.oy+(Y.fr-9)*Q);
  /* the leaf: two drawn turns, flat and edge on */
  if(s.lv){const lx=Y.cx+Math.round(s.lv.x)*Q,ly=Y.fy+Math.round(s.lv.y)*Q,fl=Math.floor(s.lv.t*3)%2;c.fillStyle='#4f7d5a';
   for(const[a,b]of fl?[[0,0],[0,1],[1,1],[1,2]]:[[0,0],[1,0],[2,1],[1,1]])c.fillRect(lx+a*Q,ly+b*Q,Q,Q);c.fillStyle='#8fb38a';c.fillRect(lx,ly,Q,Q);}
  /* the bird */
  const pn=F.pose(s),lit=F.lit(s),bx=Y.cx,by=Y.fy;let al=1;if(dead&&dn>1.6)al=Math.max(0,Math.ceil((1-(dn-1.6)/1.4)*4)/4);
  if(al>0){
   /* phase 2, the unfair advantage: a second exposure of him a few cells over, faint, swapping sides now and then */
   if(s.p2t!=null&&!dead){const sd=Math.floor(s.t/1.6)%2?1:-1,ga=Math.min(1,s.p2t/.4);if(ga>0){NGV.draw(c,bx+sd*5*Q,by-Q,Q,pn,-s.d||0,lit,.3*Math.ceil(ga*3)/3);}}
   NGV.draw(c,bx,by,Q,pn,s.d,lit,al);
   /* his eyes: the pupil looks at the fruit */
   const l=s.l||{};for(const[i,j]of NGV.eyes(pn,s.d)){const ex=bx+i*Q,ey=by+j*Q,dx=(l.hx!=null?l.hx:bx)-ex,dy=(l.hy!=null?l.hy:ey)-ey,px=Math.abs(dx)>4*Q?Math.sign(dx):0,py=dy>6*Q?1:dy<-6*Q?-1:0;
    c.globalAlpha=u*al;c.fillStyle=NGV.C.r[1];c.fillRect(ex,ey,Q,Q);c.fillStyle=NGV.C.e;c.fillRect(ex+px*Q,ey+py*Q,Q,Q);}}
  /* loose plumes drifting down in the defeat: three drawn tilts and back */
  c.globalAlpha=u;for(const f of s.fe){const fr=[0,1,2,1][f.f];NGV.blit(c,Y.cx+Math.round(f.x)*Q,Y.fy+Math.round(f.y)*Q,Q,NGV.spr('plu',fr),dead?Math.max(0,1-Math.max(0,s.dnt-2.6)/.6):1);}
  c.imageSmoothingEnabled=sm0;c.restore();},
 /* the Upside Down: everything drawn so far turns into its negative with one 'difference' fill. Then, in colour over it: pale spores
    drifting up a cell at a time, the film strips down the jar's sides (they wind on a frame each of his drops), and the camera flash on
    the half way frame of the spin (a dither of white over the whole view) */
 neg(c,g,s){if(!s||!s.ini)return;const F=FXS.B_neg,Y=F.lay(g),Q=Y.Q,f=F.sf(s);
  if(F.isNeg(s)){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='difference';c.fillStyle='#ffffff';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore();
   c.save();
   /* the spores: 28, each on its own slow climb and sideways drift, stepping a whole cell; three sizes of grey-lilac ash */
   for(let n=0;n<28;n++){const sp=.9+HS(n*7)*1.6,ph=HS(n*3+2),span=(g.H-Y.st)/Q+8,yv=Math.floor((ph*span-s.t*sp)%span+span)%span,xv=Math.floor(HS(n*5+1)*(Y.sr-Y.sl)/Q)+Math.round(Math.sin(s.t*.7+n)*1.4),
     X=fq(Y.sl,Q)+xv*Q,YY=fq(Y.st,Q)+yv*Q,sz=n%7===0?2:1;c.fillStyle=n%3?'#5d5474':'#8e84a8';c.fillRect(X,YY,sz*Q,sz*Q);if(n%5===0){c.fillStyle='#b9b0cf';c.fillRect(X,YY,Q,Q);}}
   /* the film strips: orange film base with dark sprocket holes, outside both jar walls from the rim down (not while the jar turns) */
   if(!f){const rt=Y.rim,fo=s.fst>0?Math.floor((1-s.fst/.34)*4):0,sh=(s.film*4+fo)%4;
    for(const sx of[g.L-3*Q,g.R+Q]){const x0=fq(sx,Q);for(let j=0;;j++){const yj=rt+j*Q;if(yj>g.bot+Q)break;c.fillStyle=j===0?'#e6a35a':'#b8631e';c.fillRect(x0,yj,2*Q,Q);if((j+sh)%4===1){c.fillStyle='#2a1206';c.fillRect(x0+(sx<g.L?0:Q),yj,Q,Q);}}}}
   c.restore();}
  /* the flash: on the half way frame, white over every other cell, then a lighter dither the frame after */
  if(f&&(f.k===4||f.k===5)){if(!F._fp||F._fq!==Q){const p=document.createElement('canvas');p.width=p.height=4*Q;const x=p.getContext('2d');x.fillStyle='#ffffff';
    for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(BY(i,j)<8)x.fillRect(i*Q,j*Q,Q,Q);F._fp=p;F._fq=Q;const p2=document.createElement('canvas');p2.width=p2.height=4*Q;const x2=p2.getContext('2d');x2.fillStyle='#ffffff';
    for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(BY(i,j)<3)x2.fillRect(i*Q,j*Q,Q,Q);F._fp2=p2;}
   c.save();c.fillStyle=c.createPattern(f.k===4?F._fp:F._fp2,'repeat');c.translate(fq(Y.sl,Q),fq(Y.st,Q));c.fillRect(-8*Q,-8*Q,Y.sr-Y.sl+16*Q,g.H-Y.st+16*Q);c.restore();}},
 /* the held fruit: in the Upside Down it is turned too; while he plays he holds it on a silver plume from his beak, and each of his drops
    he makes a camera-shutter click (the little shutter snaps shut by his beak) */
 top(c,g,s){if(!s||!s.ini)return;const F=FXS.B_neg,Y=F.lay(g),Q=Y.Q,l=s.l||{};if(F.spinning(s))return;
  if(F.isNeg(s)&&l.hx!=null&&l.hy!=null){c.save();c.beginPath();c.arc(l.hx,l.hy,(l.hr||10)+1,0,7);c.clip();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='difference';c.fillStyle='#ffffff';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore();}
  if(s.dnt!=null||s.win!=null)return;const pn=F.pose(s),[bi,bj]=NGV.beak(pn,s.d),bx=Y.cx+bi*Q,by=Y.fy+bj*Q;
  c.save();c.imageSmoothingEnabled=false;
  if(s.side&&l.bot&&!s.sp&&l.hx!=null){const tx=l.hx,ty=l.hy-(l.hr||10),n=Math.max(2,Math.ceil(Math.hypot(tx-bx,ty-by)/Q));let pi=null,pj=null;
   for(let k=0;k<=n;k++){const u=k/n,x=bx+(tx-bx)*u,yv=by+(ty-by)*u+Math.sin(u*Math.PI)*3*Q,i=Math.round(x/Q),j=Math.round(yv/Q);if(i===pi&&j===pj)continue;pi=i;pj=j;
    c.fillStyle=(k+Math.floor(s.t*6))%5===0?'#7ff3f0':'#16233f';c.fillRect(i*Q,j*Q,Q,Q);}}
  if(s.sh){const f=s.sh.t<.08?0:s.sh.t<.16?1:s.sh.t<.24?2:1;NGV.blit(c,bx+(s.d>=0?3:-8)*Q,by-6*Q,Q,NGV.spr('sh',f));}
  c.restore();},
 back(){},front(){}};
})();
/* ---- sounds ---- a two-blade camera shutter, a kookaburra's laugh, a lyrebird's whistle */
if(typeof SFX!=='undefined')Object.assign(SFX,{
 ngshut(){noise(.018,{vol:.2,type:'highpass',f:2600});tone(180,.03,{type:'square',vol:.05,slide:.5});noise(.03,{vol:.15,type:'bandpass',f:1700,q:1.4,at:.055});tone(120,.04,{type:'square',vol:.04,slide:.6,at:.055});},
 nglaugh(){for(let i=0;i<9;i++){const up=i<5?1+i*.09:1.45-(i-5)*.05,f=430*up,at=i*(i<3?.12:.085);bsw([[0,f*.8],[.025,f*1.35],[.07,f*.85]],{type:'sawtooth',vol:.05+Math.min(i,5)*.008,at,bp:1300,q:1.6});}},
 nglyre(){bsw([[0,1500],[.07,2500],[.13,1900],[.2,3000]],{vol:.08});bsw([[0,2900],[.05,2100],[.1,3100],[.15,2200],[.2,3300],[.3,1700]],{vol:.08,at:.24,vib:160,vr:34});}});
/* ---- its game ---- it plays in a second makeGame (ng.g in engine.js) whose run hooks carry ro.his. ngRun: the run it plays with, a copy of yours made afresh each turn, so its merges never grow your charms or pay you; no tools, no awards, no coins shown */
function ngRun(R2){const R=RUN,c=JSON.parse(JSON.stringify({ch:R.ch,or:R.or,sd:R.sd,up:R.up,st:R.st||{},sch:R.sch||null,sch2:R.sch2||null,tg:R.tg||{}}));return Object.assign(R2,R,c,{tl:[],seed:0,pile:null,cfg:null});}
function ngRo(R2,his){const r=RG.ro(R2,()=>{},()=>{},()=>{});r.his=his;r.ev=()=>{};r.oc=()=>{};return r;}
/* where it drops a fruit: for each of 33 columns, where the fruit first lands and on what. Best is its twin, better still when the merge lands beside the next size up; else a low spot on a bigger fruit, never burying small ones or near the line. ms: how likely it is to miss (phase 1), by up to a fifth of the jar */
const NGM={1:.3,2:0};
function ngAim(g,l,st,ms){const r=g.rad(l),K=g.K,F=g.fr.filter(f=>!f.dead),ok=f=>f.l===l&&!st&&f.sp!=='stone'&&l<10,x0=g.L+r+1,x1=g.R-r-1;let bx=(x0+x1)/2,bv=-1e9;
 for(let i=0;i<=32;i++){const x=x0+(x1-x0)*i/32;let y=g.bot-r,h=null;for(const f of F){const R=r+g.rad(f.l),d=Math.abs(f.x-x);if(d<R){const q=f.y-Math.sqrt(R*R-d*d);if(q<y){y=q;h=f;}}}
  let v=(y-g.top)/(g.bot-g.top)*140;const near=F.filter(f=>Math.hypot(f.x-x,f.y-y)<g.rad(f.l)+r+10*K),tw=h&&ok(h)?h:near.find(ok);
  if(tw){v+=(tw===h?900:520)+l*30;const mx=(tw.x+x)/2,my=(tw.y+y)/2,r2=g.rad(Math.min(10,l+1));let q=l+1;for(const f of F.filter(f=>f!==tw).sort((a,b)=>a.l-b.l))if(f.l===q&&f.sp!=='stone'&&Math.hypot(f.x-mx,f.y-my)<g.rad(f.l)+r2+14*K){v+=260;q++;}}
  else{if(h&&h.sp!=='stone')v+=h.l>l?40-Math.min(5,h.l-l)*6:-30*(l-h.l);if(st)v-=near.length*25;for(const f of F)if(!st&&f.l===l&&f.sp!=='stone')v-=Math.min(1,Math.abs(f.x-x)/(g.R-g.L))*30;if(y-r<g.top+r*1.5)v-=700;}
  v-=Math.abs(x-(l>4?x0:x1))/(g.R-g.L)*(l>4?26:6);if(v>bv){bv=v;bx=x;}}
 if(Math.random()<ms)bx+=(Math.random()<.5?-1:1)*(.07+Math.random()*.13)*(g.R-g.L);return Math.max(x0,Math.min(x1,bx));}
/* the race on the HUD: your bar over its bar, both to one target. t 1 on its turn (the bar of whoever is playing is ringed); mk: where its phase 2 starts on your bar */
function ngBars(c,x,y,w,o){const B2=(yy,v,col,dk,lab,on)=>{const p=Math.max(0,Math.min(1,v/o.q));c.fillStyle=on?'#ffc94d':'#3b234659';rr(c,x,yy,w,15,5);c.fill();c.fillStyle='#2a1a3a';rr(c,x+2,yy+2,w-4,11,3);c.fill();
  if(p>0){const f=Math.max(6,(w-4)*p);c.fillStyle=dk;rr(c,x+2,yy+2,f,11,3);c.fill();c.fillStyle=col;rr(c,x+2,yy+2,f,8,3);c.fill();c.fillStyle='#ffffff55';c.fillRect(x+5,yy+3,Math.max(0,f-6),1.5);}
  if(o.mk&&lab==='You'){const m=Math.round(x+2+(w-4)*o.mk);c.fillStyle='#fff3e6';c.fillRect(m-1,yy-1,2,17);}
  const s=shortN(Math.floor(v))+(lab==='You'?' / '+shortN(o.q):''),tx=(t,X,al)=>{for(const[a,b]of[[-1.3,0],[1.3,0],[0,-1.3],[0,1.3]])T(c,t,X+a,yy+8.5+b,12,'#2a1a3a',al,FD);T(c,t,X,yy+8.5,12,'#fff8ec',al,FD);};tx(lab,x+7,'left');tx(s,x+w-7,'right');};
 B2(y,o.you,o.done?'#38b000':'#2fb3c0',o.done?'#26800a':'#1c7f8a','You',!o.t);B2(y+18,o.it,o.it>=o.q?'#e63946':'#9a5fe0',o.it>=o.q?'#a3202c':'#6a3aa8','It',o.t);}
/* ---------- The Negative's map (23 Dec 2026, Dee's idea: a night forest where the lyrebird's reflection in a pool is the brown bird).
 A wet mountain-ash gully at night, the jar's forest: tall pale trunks with ribbons of shed bark, tree ferns, a mossy fallen log with glowing fungi, glow-worms on the bank, low mist,
 and at the bottom a still black pool in a moonbeam. The pale lyrebird spirit stands on the far bank of the pool, and in the water his reflection is his own negative: the real brown bird.
 He is there the whole walk, head bobbing, eyes on the player, and the lunules on his lyrates light one by one as the player comes down the map (his countdown, as in the jar).
 At the boss stop he calls, throws his tail up, then forward over his head in the full display and shimmers, and the reflection does the same. When Start jar is pressed a camera flash
 goes off and a shutter closes over the map (he mimics a camera), and the jar starts (go:{dur}).
 The bird is drawn by his own art core (NGV) at 2 px a cell and taken down to 2/3 size by the most common colour in each block (the way the other maps take bosses
 down), so he fits beside the path at full display. The reflection is that same frame flipped, inverted cell by cell, darkened by the water and broken by ripples. ---------- */
(()=>{const f=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,rock,mist,drift,zz}=MK;
const C={sky:['#061019','#081620','#0a1c28','#0d2330','#102a38','#12303e','#153644','#183c4a','#1b4250'],
 far:['#0c1c24','#09161d','#061016'],g1:['#173230','#142c2a','#112624','#0e201e','#0b1a18'],g2:['#152c2c','#122626','#0f2020','#0c1a1a','#091414'],g3:['#1a302a','#162a24','#12241e','#0e1e18','#0a1812'],
 stone:['#5a7480','#465e6a','#344a56','#253842','#18262e'],moss:['#3e8a76','#2c6a5b'],path:['#4a5a52','#3e4c46','#323e3a','#26302e','#1a2222'],plank:['#5a4a3a','#463a2e','#342a22','#241c16','#16100c'],
 tr:['#6a8e9c','#4b6c7c','#3a5868','#2b4554','#1d3340'],rb:['#9fc0cc','#7fa2b0','#5f8392'],fn:['#3e8a76','#2c6a5b','#1e4c42','#13342e'],ft:'#0e1c1a',
 log:['#3a3428','#2c2820','#1e1c16'],fung:['#c8f0e0','#7fd8c0'],glow:['#9ff8f4','#4fd0da'],pool:['#05101a','#081822','#0b202c','#2a5060','#5a8a9a'],mb:'#24485a',
 mist:['#9fc3cf','#6f97a6','#4f7584'],leaf:['#4f7d5a','#8fb38a'],cloth:['#5788bb','#3f69a8','#2b4f86','#1c3564']};
const sp=sprs();
/* the pool: a still black oval at the bottom right, its near edge kept off the path */
const PX=77,PY=145,PRX=18.5,PRY=15.5,BANK=130;
const pool=(x,y)=>{if(zz(x,y)!==5||mpd(x,y)<4.6)return false;const w=Math.sin(x/3.1)*.5+Math.sin(y/2.3+x/5)*.4,dx=(x-PX)/PRX,dy=(y-PY)/PRY;return dx*dx+dy*dy<1+w*.06&&y>BANK;};
/* a mountain ash: a tall pale trunk with ribbons of shed bark hanging off it */
function ash(G,x,y0,y1,w){ob(G);for(let y=y0;y<=y1;y++)for(let i=0;i<w;i++)px(G,x+i,y,i===0?C.tr[1]:i===w-1?C.tr[4]:C.tr[(i+y)%7===0?3:2]);ol(G);
 for(let r=0;r<3;r++){const ri=x+1+Math.floor(hs(x*13,r)*(w-2)),rj=y0+Math.floor(hs(x*7,r)*(y1-y0)*.6),rl=4+Math.floor(hs(x,r*5)*7);for(let j=0;j<rl;j++)px(G,ri+(j>rl*.6?1:0),rj+j,C.rb[j%3===0?0:1]);}}
/* a tree fern: a dark furry trunk and a crown of arching fronds with leaflets (the jar's fern, at map size) */
function tfern(G,x,y,h,s){ob(G);for(let j=0;j<h;j++){px(G,x,y-j,C.ft);px(G,x+1,y-j,j%3?C.ft:C.log[1]);}ol(G);const top=y-h;
 for(let n=0;n<7;n++){const an=(-80+n*27)*Math.PI/180,L=Math.round((8+(n%2)*3)*s);let lx=x,ly=top;for(let q=0;q<L;q++){const u=q/L,dx=Math.sin(an)*1.1,dy=-Math.cos(an)*1.1+u*2.1,ii=Math.round(x+dx*q*1.1),jj=Math.round(top+(dy*q*.55+u*u*L*.5));
   px(G,ii,jj,C.fn[1]);if(q%2&&q>1){px(G,ii,jj+1,C.fn[2]);px(G,ii+(dx>0?1:-1),jj-1,C.fn[0]);}lx=ii;ly=jj;}px(G,lx,ly+1,C.fn[3]);}}
/* a mossy fallen log with glowing fungi along it */
function logF(G,x,y,w){ob(G);rect(G,x,y-3,w,4,(i,j)=>j===0?C.moss[i%3?1:0]:j===3?C.log[2]:i===0||i===w-1?C.log[1]:C.log[j===1?0:1]);ol(G);ob(G);rect(G,x-1,y-3,2,4,(i,j)=>j===0||j===3?C.log[2]:C.log[0]);px(G,x,y-2,C.log[2]);px(G,x,y-1,C.log[1]);ol(G);
 for(let k=0;k<4;k++){const X=x+3+k*Math.floor(w/4);px(G,X,y-4,C.fung[0]);px(G,X+1,y-4,C.fung[1]);}}
/* a clump of ground ferns */
function ferns(G,x,y){if(mpd(x,y)<3)return;for(const[dx,dy,c]of[[0,0,1],[-1,-1,0],[1,-1,0],[-2,-1,1],[2,-1,1],[0,-2,0],[-3,0,2],[3,0,2]])px(G,x+dx,y+dy,C.fn[c]);}
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:72,ly:8,lr:26,la:1.4});stars(G,9,['#3d5d70','#8fb3c4'],12,[72,8,8]);
 /* the far canopy, then the moonbeam falling through the gully onto the pool */
 ridge(G,x=>6+vn(x/5,1)*4+Math.sin(x/3)*.8,C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:7,ny:4,tint:(x,y,z,col,v,d)=>{if(z===5&&pool(x,y)){const dy=y-BANK;return C.pool[dy<2?2:dy<6?1:0];}return null;}});
 wall(G,2,C.stone,{st:'stone',moss:C.moss});wall(G,4,C.stone,{st:'block',moss:C.moss});
 lane(G,{p:C.path,f:C.plank,st:'plank'});
 /* the pool's rim: moss and wet stones, and the flat stone he stands on */
 for(let y=120;y<H;y++)for(let x=0;x<W;x++)if(!pool(x,y)&&zz(x,y)===5&&mpd(x,y)>=3.8&&(pool(x+1,y)||pool(x-1,y)||pool(x,y+1)||pool(x,y-1)))px(G,x,y,(x+y)%3?C.moss[1]:C.stone[3]);
 rock(G,BX+1,BANK-.5,11.5,2,C.stone,C.moss[0]);rock(G,BX-12,BANK+1,3,1.5,C.stone,C.moss[1]);rock(G,BX+14,BANK+1,3.5,1.6,C.stone,C.moss[1]);
 /* the top terrace: mountain ash trunks and tree ferns */
 ash(G,6,0,54,4);ash(G,86,0,50,5);ash(G,64,0,42,3);tfern(G,30,52,6,1);for(const[x,y]of[[16,44],[44,46],[60,54],[92,56],[22,56]])ferns(G,x,y);
 /* the middle terrace: the fallen log, a tree fern, glow-worm bank */
 logF(G,4,88,16);tfern(G,88,100,7,1.1);tfern(G,24,100,5,.9);for(const[x,y]of[[24,80],[70,78],[48,100],[56,86],[16,102]])ferns(G,x,y);
 /* the floor: ferns round the pool, a small tree fern on the left */
 tfern(G,8,150,6,.9);for(const[x,y]of[[16,120],[40,124],[6,134],[20,156],[92,126],[58,126]])ferns(G,x,y);
 return MK.cv(G);}
function fore(){const G=cg();for(const[x,y]of[[2,160],[92,160]])for(const[dx,dy,c]of[[0,0,1],[-1,-1,0],[1,-1,0],[0,-2,0],[2,-1,1]])px(G,x+dx,y+dy,C.fn[c]);return MK.cv(G);}
const sign=signs({post:C.plank,board:C.plank,cloth:C.cloth,
 orn:G=>{px(G,12,2,C.rb[0]);px(G,13,1,C.rb[0]);px(G,14,0,C.rb[1]);px(G,16,0,C.rb[1]);px(G,17,1,C.rb[0]);px(G,18,2,C.rb[0]);},
 born:G=>{px(G,16,3,C.glow[0]);px(G,17,4,C.glow[1]);}});
/* ---- the bird ---- */
const HAS=()=>typeof NGV!=='undefined',BX=72,BY=BANK,QD=2,BK=3,SW=78,SH=78,AX=39,AY=74;
const SC={};let SCn=0;const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
/* a pose at 2/3 size: drawn by NGV at 2 px a cell, then each 3 px block takes its most common colour (half empty stays empty). Feet at (AX*2/3, AY*2/3) */
const OW=Math.ceil(SW*QD/BK),OH=Math.ceil(SH*QD/BK),FX=Math.round(AX*QD/BK),FY=Math.round(AY*QD/BK);
function birdD(pn,d,lit){const key=pn+d+lit;if(SC[key])return SC[key];const c=cvs(SW*QD,SH*QD);NGV.draw(c.getContext('2d'),AX*QD,AY*QD,QD,pn,d,lit,1);
 const s=c.getContext('2d').getImageData(0,0,SW*QD,SH*QD).data,o=cvs(OW,OH),ox=o.getContext('2d'),im=ox.createImageData(OW,OH),D=im.data,KY=[],CN=[];
 for(let j=0;j<OH;j++)for(let i=0;i<OW;i++){let na=0,nk=0,best=-1,bk=0;for(let y=0;y<BK;y++)for(let x=0;x<BK;x++){const X=i*BK+x,Y=j*BK+y,q=(Y*SW*QD+X)*4;if(X>=SW*QD||Y>=SH*QD||s[q+3]<128){na++;continue;}const kk=s[q]<<16|s[q+1]<<8|s[q+2];let m=0;while(m<nk&&KY[m]!==kk)m++;if(m===nk){KY[m]=kk;CN[m]=0;nk++;}if(++CN[m]>best){best=CN[m];bk=kk;}}
  if(na*2>BK*BK)continue;const q=(j*OW+i)*4;D[q]=bk>>16&255;D[q+1]=bk>>8&255;D[q+2]=bk&255;D[q+3]=255;}
 ox.putImageData(im,0,0);return SC[key]={cv:o,D,eyes:NGV.eyes(pn,d).map(([i,j])=>[FX+Math.round(i*QD/BK),FY+Math.round(j*QD/BK)])};}
/* the bird with his eyes on the player: the pupil a cell toward them */
function birdF(pn,d,lit,lx){const key='b'+pn+d+lit+lx;if(SC[key])return SC[key];const B=birdD(pn,d,lit),o=cvs(OW,OH),x=o.getContext('2d');x.drawImage(B.cv,0,0);
 for(const[ex,ey]of B.eyes){x.fillStyle=NGV.C.r[0];x.fillRect(ex,ey,1,1);x.fillStyle=NGV.C.e;x.fillRect(ex+lx,ey,1,1);}return SC[key]={cv:o,D:x.getImageData(0,0,OW,OH).data};}
/* his reflection: the same frame flipped about the bank, every cell inverted (the negative: the pale spirit turns into the real brown bird), sunk a little into the dark water,
   rows nudged by the ripples (4 frames), and only where the pool is */
function reflF(pn,d,lit,lx,k){const key='r'+pn+d+lit+lx+k;if(SC[key])return SC[key];if(++SCn>500){for(const q in SC)if(q[0]==='r')delete SC[q];SCn=0;}
 const B=birdF(pn,d,lit,lx),o=cvs(OW,OH),x=o.getContext('2d'),im=x.createImageData(OW,OH),D=im.data,x0=BX-FX,y0=BY+1;
 for(let j=0;j<OH;j++){const sj=FY-j;if(sj<0)break;const sh=Math.round(Math.sin(j*.9+k*Math.PI/2)*.7*Math.min(1,j/4));
  for(let i=0;i<OW;i++){const si=i-sh;if(si<0||si>=OW)continue;const q=(sj*OW+si)*4;if(!B.D[q+3])continue;if(!pool(x0+i,y0+j))continue;const dk=j%3===1&&by(i,j)<.35?.62:.82-Math.min(.3,j*.012),r=(255-B.D[q])*dk,g=(255-B.D[q+1])*dk,b=(255-B.D[q+2])*dk,p=(j*OW+i)*4;
   D[p]=r;D[p+1]=g;D[p+2]=b;D[p+3]=255;}}
 x.putImageData(im,0,0);return SC[key]={cv:o};}
/* what he does: on the walk he idles (head bob, a step every 7 s); at the stop he calls, throws his tail up and over into the full display, shimmers, and settles to watch */
function pose(t,ea){if(ea>=0){if(ea<.4)return'call';if(ea<.8)return'rise';if(ea<1)return'over';if(ea<2.6)return Math.floor(ea*6)%2?'veil1':'veil0';if(ea<2.8)return'over';if(ea<3.1)return'rise';}
 const u=t%7;if(u<.5)return u<.25?'step0':'step1';return Math.floor(t*2)%2?'idle1':'idle0';}
/* ---- the Start gag: a camera flash, then a shutter closing over the map ---- */
const FL=n=>sp('nfl'+n,W,H,G=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(by(x,y)<n)px(G,x,y,'#ffffff');});
const SHT=r=>sp('nsh'+r,W,H,G=>{const cx=48,cy=80;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=Math.atan2(y-cy,x-cx),d=Math.hypot(x-cx,y-cy),hex=r/Math.cos(((a+Math.PI*2)%(Math.PI/3))-Math.PI/6);if(d>hex){const bl=Math.floor(((a+Math.PI)/(Math.PI/3)+d/40))%6;px(G,x,y,d<hex+1.5?'#2a3640':bl%2?'#0a0e12':'#111820');}}});
const LEAF=[[0,0],[1,0],[2,1],[1,1]],LEAF2=[[0,0],[0,1],[1,1],[1,2]];
MAPS.neg={world,fore,sign,go:{dur:.95},
 fx(b,t,P,st){const ea=MK.ST.ea,go=MK.ST.go,k4=Math.floor(t*2)%4;
  /* the moonbeam on the pool: a dithered shaft, its edge breathing on a whole 6 s cycle */
  {const k=Math.floor(t*2)%12;b.push({k:'nmb'+k,x:56,y:0,w:40,h:BANK,bk:1,cv:sp('nmb'+k,40,BANK,G=>{const s=Math.sin(k/12*Math.PI*2)*.04;for(let y=8;y<BANK;y++)for(let x=0;x<40;x++){const cx=20+(y-BANK)*.12,a=Math.abs(x-cx)/14,dd=(1-a)*(.22+.25*y/BANK+s);if(a<1&&by(x,y)<dd*.55)px(G,x,y,C.mb);}})});}
  /* mist lying low on each terrace, drifting a cell at a time and wrapping */
  [[48,104,6,.3,0],[56,150,7,.22,30],[40,60,5,.4,60]].forEach(([w,y,h,v,ph],i)=>{const d=drift(t,v,w,ph);b.push({k:'nmi'+i,x:d,y,w,h,bk:1,cv:sp('nmi'+i,w,h,G=>{for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const e=Math.min(xx,w-1-xx)/8,v2=1-Math.abs(yy-h/2)/(h/2),dd=Math.min(1,e)*v2*(.5+.5*Math.sin(xx/w*Math.PI*3+i));if(by(xx,yy)<dd*.45)px(G,xx,yy,C.mist[yy<h/2?1:2]);}})});});
  /* glow-worms on the log's bank and the wall: each one glows and fades on its own whole cycle */
  for(let i=0;i<14;i++){const x=Math.round(hs(i,21)*90+3),y=Math.round(i<8?98+hs(i,22)*6:62+hs(i,23)*5),per=2+i%3,u=((t+i*.37)%per)/per;if(u<.6&&mpd(x,y)>3){const c=u<.15||u>.45?1:0;b.push({k:'ngw'+c,x,y,w:1,h:1,bk:1,cv:sp('ngw'+c,1,1,G=>px(G,0,0,C.glow[c]))});}}
  /* the fungi on the log pulse */
  if(Math.floor(t*1.5)%3===0)b.push({k:'nfg',x:7,y:83,w:16,h:2,bk:1,cv:sp('nfg',16,2,G=>{for(let k=0;k<4;k++){px(G,k*5,1,C.glow[0]);px(G,k*5+1,0,C.glow[1]);}})});
  /* a gum leaf spins down through the gully on a whole 11 s cycle */
  {const u=(t%11)/11,x=Math.round(30+u*30+Math.sin(u*14)*6),y=Math.round(10+u*120),fl=Math.floor(t*3)%2;if(mpd(x,y)>2)b.push({k:'nlf'+fl,x,y,w:3,h:3,cv:sp('nlf'+fl,3,3,G=>{for(const[a,c]of fl?LEAF2:LEAF)px(G,a,c,C.leaf[0]);px(G,0,0,C.leaf[1]);})});}
  if(!HAS())return;
  /* the bird and his reflection: head and eyes turned to the player, the lunules lit as they come down the map */
  const pp=st&&typeof MPP!=='undefined'&&MPP[st.idx]?MPP[st.idx]:[48,147],d=pp[0]<BX-8?-1:pp[0]>BX+8?1:0,lx=pp[0]<BX-4?-1:pp[0]>BX+4?1:0,
   lit=typeof MPI!=='undefined'&&st?Math.max(0,Math.min(4,Math.floor((st.idx||0)/MPI[2]*4.99))):0,pn=pose(t,ea),ltn=ea>=1&&ea<2.6?Math.floor(ea*8)%5:lit;
  const B=birdF(pn,d,ltn,lx),R=reflF(pn,d,ltn,lx,k4);
  b.push({k:'nrf'+pn+d+ltn+lx+k4,x:BX-FX,y:BY+1,w:OW,h:OH,bk:1,cv:R.cv});
  b.push({k:'nbd'+pn+d+ltn+lx,x:BX-FX,y:BY-FY,w:OW,h:OH,cv:B.cv,z:BY+.5});
  /* Start jar: the flash, then the shutter */
  if(go>=0&&go<.95){if(go<.18)b.push({k:'nfl'+(go<.09?.8:.45),x:0,y:0,w:W,h:H,z:200,cv:FL(go<.09?.8:.45)});
   else{const r=Math.max(0,Math.round(20*(1-Math.pow(Math.min(1,(go-.18)/.6),1.4)))*6);b.push({k:'nsh'+r,x:0,y:0,w:W,h:H,z:200,cv:SHT(r)});}}}};
};if(typeof MPF!=='undefined')MPF.neg=f;})();
