/* ---------- v1.163 pet and levelling-tool portraits (step 13 part 1, the user: in tone with Overripe's art and the bosses, one portrait each, as large as looks good).
 A portrait is built from parts on a PZW x PZH cell grid: shaded ellipses, capsules and polygons lit from the top left with 3 to 4 shades and a checker dither where two shades meet (the bosses' look), optional speckle texture, and hand-placed decals. pzRen rasterises the parts back to front, adds the game's dark outline (PXP k) round the silhouette and a darker line where a part sits over another. Puppet joints (pzG, pzJ) and keyframes (pzK) pose it per frame; frames at 12 fps are cached as canvases.
 PZB[k] = {L: loop seconds, f(b,t)}: push parts to b for time t. ---------- */
const PZW=64,PZH=48,PZC={},PZO='#2a1a3a';
/* ramps: highlight, light, mid, shade, dark */
const PZR={
 vel:['#c9c3d4','#9a93a8','#77708a','#5a5470','#3e3950'], /* mole velvet */
 pnk:['#ffe0e8','#ffb3c6','#ff8fab','#d9607f','#a83c5c'],
 clw:['#ffffff','#fff2d8','#e3cfa6','#b8a07a','#86704f'],
 drt:['#d9a066','#b07a45','#8a5a2e','#6e4420','#4a2d14'],
 dkd:['#6e4420','#5a3519','#4a2d14','#3a2210','#2a180a'],
 stn:['#e9e3d6','#bfb6a5','#948a79','#6c6354','#4b4439']};
const PZL=[-.56,-.66,.5].map((v,_,a)=>v/Math.hypot(...a)),pzH=(x,y)=>{let h=(x*374761393+y*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296;};
/* parts: o = {r:ramp, n:'name', on:'name' clip to a part, us:1 shade like the part under it, gl:1 highlight, nl:1 no inner line, no:1 no outline, t:tone shift, fl:fixed light, tx:speckle 0..1} */
const pzE=(x,y,rx,ry,o={},rt=0)=>({k:'e',x,y,rx,ry,rt,...o}),pzC=(x1,y1,x2,y2,r1,r2,o={})=>({k:'c',x1,y1,x2,y2,r1,r2:r2==null?r1:r2,...o}),pzP=(pts,o={})=>({k:'p',pts,...o}),pzD=(x,y,rows,map,o={})=>({k:'d',x,y,rows,map,...o});
function pzRen(b){const W=PZW,H=PZH,N=W*H,id=new Int16Array(N).fill(-1),col=new Array(N),lt=new Float32Array(N),nm=new Array(N);
 const shade=(p,i,x,y)=>{const R=PZR[p.r]||PZR.vel,d=(x+y)%2?.07:-.07,v=i+d;let k=v>.86?0:v>.5?1:v>.1?2:v>-.32?3:4;if(!p.gl&&k===0)k=1;if(p.tx&&k>0&&k<4&&pzH(x,y)<p.tx)k++;k=Math.max(0,Math.min(4,k+(p.t||0)));return R[k];};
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
   if(c){i=lt[j]||0;if(!/^#|^rgb/.test(c))c=PZR[c.slice(0,-1)][+c.slice(-1)];}
   else if(p.us&&id[j]>=0)i=lt[j];else{const nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));i=nx*PZL[0]+ny*PZL[1]+nz*PZL[2];if(p.fl!=null)i=p.fl;}
   id[j]=pi;lt[j]=i;nm[j]=p.n||'#'+pi;col[j]=c||shade(p,i,x,y);}});
 const out=col.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const j=y*W+x,a=id[j];if(a<0)continue;const p=b[a];if(p.nl||p.k==='d')continue;
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const q=id[Y*W+X];if(q>=0&&q<a&&!b[q].nl&&nm[Y*W+X]!==nm[j]&&!(p.on&&b[q].n===p.on)){out[j]=p.lc||(PZR[p.r]||PZR.vel)[4];break;}}}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const j=y*W+x;if(id[j]>=0)continue;let best=-1;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const q=id[Y*W+X];if(q>best&&!b[q].no)best=q;}if(best>=0)out[j]=b[best].oc||PZO;}
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');for(let j=0;j<N;j++)if(out[j]){c.fillStyle=out[j];c.fillRect(j%W,Math.floor(j/W),1,1);}return cv;}
/* draw subject k at time t onto context c, s device pixels a cell */
function pzDraw(c,k,t,s){const S=PZB[k],n=Math.round(S.L*12),fr=RMO?0:Math.floor(t*12)%n,key=k+'|'+fr;let cv=PZC[key];
 if(!cv){const b=[];try{S.f(b,fr/12);}catch(e){if(typeof errLog!=='undefined')errLog.e=e;}cv=PZC[key]=pzRen(b);}
 c.imageSmoothingEnabled=false;c.clearRect(0,0,PZW*s,PZH*s);c.drawImage(cv,0,0,PZW*s,PZH*s);}
const pzS=Math.sin,pzT=Math.PI*2;
/* keyframes: pzK(t,[[t0,v0],[t1,v1],...]) eases between keys, holds outside them */
function pzK(t,k){if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<=k[i][0]){const[a,u]=k[i-1],[z,v]=k[i],q=(t-a)/(z-a||1),e=q*q*(3-2*q);return u+(v-u)*e;}return k[k.length-1][1];}
/* puppet joints: pzG(x,y,s) places design units on the grid; pzJ(g,px,py,a,dx,dy,sx,sy) turns a child about a pivot, moves and squashes it. Parts through a joint: qE qC qP qD */
const pzG=(x,y,s)=>({s,a:0,sx:1,sy:1,p:(u,v)=>[x+u*s,y+v*s]}),pzJ=(g,px,py,a=0,dx=0,dy=0,sx=1,sy=1)=>{const c=Math.cos(a),n=Math.sin(a);return{s:g.s,a:g.a+a,sx:g.sx*sx,sy:g.sy*sy,p:(x,y)=>{const u=(x-px)*sx,v=(y-py)*sy;return g.p(px+u*c-v*n+dx,py+u*n+v*c+dy);}};},
 qE=(g,x,y,rx,ry,o,rt=0)=>{const[a,b]=g.p(x,y);return pzE(a,b,rx*g.s*g.sx,ry*g.s*g.sy,o,rt+g.a);},qC=(g,x1,y1,x2,y2,r1,r2,o)=>{const[a,b]=g.p(x1,y1),[c,d]=g.p(x2,y2);return pzC(a,b,c,d,r1*g.s,(r2==null?r1:r2)*g.s,o);},
 qP=(g,pts,o)=>pzP(pts.map(q=>g.p(q[0],q[1])),o),qD=(g,x,y,rows,map,o)=>{const[a,b]=g.p(x,y);return pzD(Math.round(a),Math.round(b),rows,map,o);};
const PZB={
/* Mole: pops out of its molehill, velvet body speckled, a tapered snout with a small pink nose pad, pinprick eyes, big pink spade hands with pale claws on the dirt. 4 s: breathes and sniffs, scrapes dirt off the hill with its right hand, sniffs again, ducks into the hole and pops back up shedding crumbs */
mole:{L:4,f(b,t){const gy=47,G=pzG(32,gy,1.3),Rd=Math.round,
 duck=pzK(t,[[3.05,0],[3.25,5],[3.45,5],[3.6,-1],[3.7,0]]),brt=Rd(pzS(t/2*pzT)*.6),snf=(t>.5&&t<1.3)||(t>2.6&&t<3)?Rd(pzS(t*pzT*3.5)):0,
 scr=t>1.6&&t<2.5?pzS((t-1.6)/.3*Math.PI):0,M=pzJ(G,0,-8,0,0,duck+brt*.5),H=pzJ(M,-3,-18,snf*.05+(duck>2?.1:0),0,0);
 /* the hill: back slope, the dark hole */
 b.push(qE(G,0,3,24,13,{r:'drt',tx:.18,n:'hill'}));
 for(const[x,y,r]of[[-17,-4,2],[14,-6,1.6],[19,-1,2.2],[-21,0,1.5],[6,-9,1.4]])b.push(qE(G,x,y,r,r*.8,{r:'drt',gl:1}));
 b.push(qE(G,0,-8.5,11,3.4,{r:'dkd',fl:-1,nl:1,n:'hole'}));
 /* the body coming up out of the hole */
 b.push(qE(M,1,-12,11,10,{r:'vel',tx:.14,n:'body',gl:1}));
 b.push(qE(M,0,-19,9,7.5,{r:'vel',tx:.14,n:'body',nl:1,gl:1}));
 /* snout: a cone tapering left and down, a flat pink pad at the tip, nostril, whiskers */
 b.push(qC(H,-6,-18.5,-15,-15.5,4.2,1.7,{r:'vel',tx:.1,n:'snout'}));
 b.push(qE(H,-16,-15.2,1.4,1.7,{r:'pnk',gl:1},.4));b.push(qD(H,-17,-15,['k'],{k:'pnk4'}));
 b.push(qD(H,-20,-17.5,snf>0?['ww..','..ww']:['wwww'],{w:'vel1'},{nl:1,no:1}));b.push(qD(H,-20,-13.5,snf<0?['..ww','ww..']:['wwww'],{w:'vel1'},{nl:1,no:1}));
 b.push(qD(H,-12,-14,['..k','kk.'],{k:'vel4'},{nl:1}));
 /* pinprick eye with a glint */
 b.push(qD(H,-6,-22,t>3.5&&t<3.62?['kk']:['kw','kk'],{k:PZO,w:'#c9c3d4'}));
 /* the front lip of the hole, over the body's base */
 b.push(qE(G,0,-4.5,14,4.2,{r:'drt',tx:.2,n:'lip'}));
 /* spade hands on the lip, palms out, five claws each; the right one scrapes */
 for(const sd of[-1,1]){const a=sd>0?-scr*.5:0,A=pzJ(M,sd*8,-10,a,0,sd>0?-scr*2:0),hx=sd*14,hy=-6;
  b.push(qC(A,sd*7,-11,hx-sd*2,hy-1,3.4,2.8,{r:'vel',tx:.12}));
  b.push(qE(A,hx,hy,4.6,4.4,{r:'pnk',gl:1},sd*.3));b.push(qE(A,hx-sd*.8,hy-.6,2.6,2.6,{r:'pnk',on:'#'+(b.length-1),us:1,t:-1,nl:1},sd*.45));b.push(qD(A,hx-1,hy-1,sd>0?['..k','.k.','...','.k.']:['k..','.k.','...','.k.'],{k:'pnk4'},{nl:1}));
  for(let c=0;c<4;c++){const an=-.55+c*.45,ca=Math.cos(an),sa=Math.sin(an),bx=hx+sd*ca*3.6,by=hy+sa*3.8;b.push(qC(A,bx,by,bx+sd*ca*4.6,by+sa*3+1.8,1.35,.5,{r:'clw',gl:1}));}}
 /* clods flicked off by the scrape, crumbs shed on the pop-up */
 if(t>1.7&&t<2.7)for(let q=0;q<4;q++){const u=((t-1.7)*1.4+q*.27)%1;b.push(qE(G,16+u*14,-6-u*12+u*u*16,1.1,1,{r:q%2?'drt':'dkd',gl:1}));}
 if(t>3.55)for(let q=0;q<5;q++){const u=Math.min(1,(t-3.55)/.45),x=-8+q*4;b.push(qE(G,x+(q%2?1:-1)*u*2,-22+u*14+(q%3),.8,.8,{r:'drt',nl:1}));}
}}};
