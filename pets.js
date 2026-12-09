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
 stn:['#e9e3d6','#bfb6a5','#948a79','#6c6354','#4b4439'],
 lim:['#efffb8','#b4f24e','#7bd62c','#4a9e22','#2c6e1a'],lef:['#c8f08a','#7bc950','#4fa33a','#38862a','#1f5a1c'],
 yel:['#fff6c2','#ffd43b','#f2b21e','#c47a0c','#8a5208'],bkf:['#6a6680','#45405a','#2f2b3e','#221f2e','#16131e'],wng:['#ffffff','#effaff','#cdeaf7','#9fcbe0','#78a6bf'],
 red:['#ffc0b8','#ff5a4a','#e63946','#a3202c','#6e1420'],mgk:['#8a9ee0','#46528a','#2a2f50','#1d2038','#121426'],wht:['#ffffff','#f6f3fb','#dcd7ea','#b3acc8','#8780a2'],
 spn:['#ecd3a6','#bf9459','#906634','#62441e','#3e2a10'],crm:['#fff4dc','#f3dcb4','#dcbd8e','#b8956a','#8a6a45'],brk:['#b89070','#8f6a4a','#6c4c34','#523826','#382618'],
 wod:['#e8b070','#c27f40','#955a2b','#6e4420','#4a2d14'],lth:['#c98a5a','#a0643a','#7a4626','#5a3018','#3a1e0c'],rbr:['#ff9aa0','#ff4d5a','#d42838','#9a1828','#640e1a'],
 chr:['#ffffff','#e4ebf2','#b6c3cf','#8494a5','#5a6576'],gld:['#fffbe0','#ffe066','#f7b928','#c98612','#8e5a0a'],gry:['#d4d0dc','#a9a4b4','#827c90','#5f5a6b','#433e4e']};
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
function pzDraw(c,k,t,s){const S=PZB[k],n=Math.round(S.L*12),fr=RMO?0:Math.floor(t*12)%n,key=k+'|'+fr,W=S.v?PKW:PZW,H=S.v?PKH:PZH;let cv=PZC[key];
 if(!cv){const b=[];try{S.f(b,fr/12);}catch(e){if(typeof errLog!=='undefined')errLog.e=e;}cv=PZC[key]=S.v?pkRen(b):pzRen(b);}
 c.imageSmoothingEnabled=false;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(cv,0,0,c.canvas.width,c.canvas.height);}
const pzS=Math.sin,pzT=Math.PI*2;
/* keyframes: pzK(t,[[t0,v0],[t1,v1],...]) eases between keys, holds outside them */
function pzK(t,k){if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<=k[i][0]){const[a,u]=k[i-1],[z,v]=k[i],q=(t-a)/(z-a||1),e=q*q*(3-2*q);return u+(v-u)*e;}return k[k.length-1][1];}
/* puppet joints: pzG(x,y,s) places design units on the grid; pzJ(g,px,py,a,dx,dy,sx,sy) turns a child about a pivot, moves and squashes it. Parts through a joint: qE qC qP qD */
const pzG=(x,y,s)=>({s,a:0,sx:1,sy:1,p:(u,v)=>[x+u*s,y+v*s]}),pzJ=(g,px,py,a=0,dx=0,dy=0,sx=1,sy=1)=>{const c=Math.cos(a),n=Math.sin(a);return{s:g.s,a:g.a+a,sx:g.sx*sx,sy:g.sy*sy,p:(x,y)=>{const u=(x-px)*sx,v=(y-py)*sy;return g.p(px+u*c-v*n+dx,py+u*n+v*c+dy);}};},
 qE=(g,x,y,rx,ry,o,rt=0)=>{const[a,b]=g.p(x,y);return pzE(a,b,rx*g.s*g.sx,ry*g.s*g.sy,o,rt+g.a);},qC=(g,x1,y1,x2,y2,r1,r2,o)=>{const[a,b]=g.p(x1,y1),[c,d]=g.p(x2,y2);return pzC(a,b,c,d,r1*g.s,(r2==null?r1:r2)*g.s,o);},
 qP=(g,pts,o)=>pzP(pts.map(q=>g.p(q[0],q[1])),o),qD=(g,x,y,rows,map,o)=>{const[a,b]=g.p(x,y);return pzD(Math.round(a),Math.round(b),rows,map,o);};
/* v1.163.1 hand-drawn portraits (the user: the built ones were noisy and out of place; real effort and care, like the bosses, and cuter). 48x36 cells, 4 CSS px a cell like the bosses' grid, colours from the game palette FXP only. A portrait is a list of parts {g:rows, L:legend, x, y, ol:1 outline it over the parts under it, no:1 no outline}. A legend maps a character to an FXP letter (flat) or to [light, mid, dark] (a material: a one-cell light edge top left, a dark edge bottom right, d2:1 on the part doubles the dark edge at the bottom). The whole picture gets the game's dark outline (k). pkM mirrors a left half into a symmetric grid. */
const PKW=48,PKH=36;
const pkM=(rows,odd=0)=>rows.map(r=>r+[...r].reverse().join('').slice(odd?1:0));
function pkRen(parts){const W=PKW,H=PKH,N=W*H,col=new Array(N).fill(null),own=new Int16Array(N).fill(-1);
 parts.forEach((p,pi)=>{const R=p.g,L=p.L,X=Math.round(p.x),Y=Math.round(p.y),mine=[];
  for(let j=0;j<R.length;j++){const r=R[j];for(let i=0;i<r.length;i++){const ch=r[i],v=L[ch];if(v==null)continue;const x=X+i,y=Y+j;if(x<0||y<0||x>=W||y>=H)continue;let c=v;
   if(Array.isArray(v)){const S=(a,b)=>{const q=R[j+b];return!!q&&q[i+a]===ch;};c=(!S(0,1)||!S(1,0)||(p.d2&&!S(0,2)))?v[2]:(!S(0,-1)||!S(-1,0))?v[0]:v[1];}
   col[y*W+x]=c;own[y*W+x]=pi;mine.push(y*W+x);}}
  if(p.ol)for(const k of mine){const x=k%W,y=(k-x)/W;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X2=x+a,Y2=y+b;if(X2<0||Y2<0||X2>=W||Y2>=H)continue;const q=Y2*W+X2;if(own[q]>=0&&own[q]<pi&&!parts[own[q]].no)col[q]='k';}}});
 const out=col.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(own[k]>=0)continue;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X2=x+a,Y2=y+b;if(X2<0||Y2<0||X2>=W||Y2>=H)continue;const q=own[Y2*W+X2];if(q>=0&&!parts[q].no){out[k]='k';break;}}}
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');for(let k=0;k<N;k++){const v=out[k];if(!v)continue;c.fillStyle=v[0]==='#'?v:FXP[v]||'#f0f';c.fillRect(k%W,(k-k%W)/W,1,1);}return cv;}
const PZB={
/* Mole (hand-drawn, v1.163.1): a round grey bean popping out of its molehill, big shiny eyes, a round pink nose, pink mitten hands with cream claws on the dirt. 4 s: breathes and sniffs, scrapes dirt off the hill with its right hand, ducks into the hill and pops back up with happy eyes, blinks */
mole:{v:2,L:4,f(b,t){const fr=Math.floor(t*12),br=fr%12<6?0:1,duck=t>2.8&&t<3.3?Math.min(6,Math.round((t-2.8)*30)):0,pop=t>=3.3&&t<3.75,snf=t>.6&&t<1.2&&fr%2,scr=t>1.6&&t<2.4?(fr%4<2?1:2):0,bl=t>=3.85;
 const V={v:['s','d','D']},bx=12,by=7+br+duck;
 b.push({g:pkM(['....NNNNNNNNNN','..NNNNNNNNNNNN','NNNNNNNNNNNNNN']),L:{N:'N'},x:10,y:22});
 b.push({g:pkM(['........vvvv','.....vvvvvvv','...vvvvvvvvv','..vvvvvvvvvv','.vvvvvvvvvvv','.vvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','vvvvvvvvvvvv','.vvvvvvvvvvv','.vvvvvvvvvvv','.vvvvvvvvvvv','..vvvvvvvvvv','..vvvvvvvvvv']),L:V,x:bx,y:by,d2:1});
 /* sheen on the head */
 b.push({g:['.ww','w..'],L:{w:'s'},x:bx+6,y:by+2,no:1});
 /* eyes: shiny ovals, happy arcs after the pop, a line when blinking */
 const E=pop?['.k.','k.k']:bl?['...','...','kk.']:['wk','kk','kk'];for(const ex of[7,15])b.push({g:E,L:{k:'k',w:'w'},x:bx+ex,y:by+6+(pop?1:0),no:1});
 b.push({g:['qq'],L:{q:'q'},x:bx+4,y:by+11,no:1});b.push({g:['qq'],L:{q:'q'},x:bx+18,y:by+11,no:1});
 /* nose and smile */
 b.push({g:['.pp.','pppp','.mm.'],L:{p:'p',m:'m'},x:bx+10,y:by+9-(snf?1:0),ol:1});b.push({g:['w'],L:{w:'w'},x:bx+11,y:by+9-(snf?1:0),no:1});
 b.push({g:['k..k','.kk.'],L:{k:'k'},x:bx+10,y:by+13,no:1});
 /* the hill, in front of the body */
 const hill=[];for(let j=0;j<13;j++){let r='';for(let i=0;i<48;i++){const u=(i+.5-24)/25,v=(j+23.5-36)/12.6;r+=u*u+v*v<=1?'h':'.';}hill.push(r);}
 b.push({g:hill,L:{h:['E','n','N']},x:0,y:24,d2:1,ol:1});
 b.push({g:['..e.......N...........e........N','.......e.......N.....................e','N.............................N','..........e.........'],L:{e:'e',N:'N'},x:9,y:28,no:1});
 for(const[x,y,g]of[[2,32,['.l.','gl.','g.g']],[43,31,['.l','lg','gg']],[38,33,['l.','gl']],[6,30,['.l','gg']]])b.push({g,L:{l:'l',g:'g'},x,y});
 b.push({g:['.s.','sdd','.D.'],L:{s:'s',d:'d',D:'D'},x:30,y:28});b.push({g:['ss','dD'],L:{s:'s',d:'d',D:'D'},x:15,y:31});
 /* the hands on the lip; the right one scrapes */
 const H0=['.c.c.c...','.c.c.c...','ppppppp..','pppppppp.','pppppppp.','.pppppp..','..pppp...'],H1=['c..c..c..','.c.c.c...','..ppppp..','.ppppppp.','pppppppp.','.pppppp..','..pppp...'],HL={c:'c',p:['p','p','m']};
 b.push({g:H0,L:HL,x:6,y:24+(duck?1:0),ol:1});
 const hr=scr?H1:H0;b.push({g:hr.map(r=>[...r].reverse().join('')),L:HL,x:33,y:24-(scr===1?3:scr===2?1:0)+(duck?1:0),ol:1});
 /* clods off the scrape, crumbs on the pop */
 if(t>1.65&&t<2.6)for(let q=0;q<3;q++){const u=((t-1.65)*1.5+q*.33)%1;b.push({g:[q%2?'ee':'e'],L:{e:q%2?'e':'N'},x:38+u*9,y:21-u*12+u*u*14});}
 if(t>=3.3&&t<3.8){const u=(t-3.3)/.5;for(let q=0;q<4;q++)b.push({g:['e'],L:{e:q%2?'e':'E'},x:14+q*6+(q%2?u*2:-u*2),y:5+u*10+(q%3)});}
}},
/* Hedgehog: in a grass patch with fallen leaves; a dome of spines (spikes drawn as a fringe), a cream face, a black button nose. 4 s: breathes and sniffs, bristles its spines and hunches, shuffles a step forward and back, blinks */
hog:{L:4,f(b,t){const G=pzG(32,44,1.25),e=(...a)=>b.push(qE(...a)),c=(...a)=>b.push(qC(...a)),pp=(...a)=>b.push(qP(...a)),d=(...a)=>b.push(qD(...a)),Rd=Math.round,
 br=pzK(t,[[1.5,0],[1.7,1],[2.3,1],[2.5,0]]),sh=pzK(t,[[2.6,0],[2.85,-2],[3.1,-2],[3.35,0]]),hop=t>2.6&&t<3.35?Math.abs(pzS((t-2.6)/.375*Math.PI))*1.2:0,snf=(t>.4&&t<1.2)?Rd(pzS(t*pzT*3)):0,brt=pzS(t/2*pzT)*.4,
 M=pzJ(G,0,0,0,sh,-hop+br*.5-brt,1+br*.04,1-br*.06),H=pzJ(M,-11,-8,snf*.06-br*.12,br*1,br*.5);
 e(G,0,4,30,6,{r:'lef',tx:.25,n:'grs'});for(let q=0;q<9;q++){const x=-26+q*6.5+(q%2)*2,h=3+(q*7)%4;pp(G,[[x-1.5,1],[x+(q%3-1),-h],[x+1.5,1]],{r:'lef',gl:1});}
 for(const[x,y,r,k]of[[-22,1,3,'red'],[20,0,2.6,'yel'],[25,2,2.2,'drt']])e(G,x,y,r,r*.55,{r:k,gl:1},.3);
 for(const sd of[-1,1])e(M,sd*6+2,-1.5,2.6,1.6,{r:'drt'});
 const N=17,sp=1+br*.25;for(let q=0;q<N;q++){const a=Math.PI*(1.02+q/(N-1)*.98),ca=Math.cos(a),sa=Math.sin(a),rx=15,ry=11,L=(4.5+(q%2)*1.5)*sp,bx=3+ca*rx*.9,by=-9+sa*ry*.9;
  pp(M,[[bx-sa*2.2,by+ca*2.2*.7],[bx+ca*L,by+sa*L],[bx+sa*2.2,by-ca*2.2*.7]],{r:'spn',tx:.2,n:'sp'});}
 e(M,3,-9,15,11,{r:'spn',tx:.45,n:'dome'});
 for(let q=0;q<11;q++){const a=Math.PI*(1.15+q/10*.75),bx=3+Math.cos(a)*9,by=-9+Math.sin(a)*7,L=3.5*sp;pp(M,[[bx-1.4,by+.6],[bx+Math.cos(a)*L,by+Math.sin(a)*L],[bx+1.4,by-.6]],{r:'spn',t:-1,tx:.2});}
 e(M,-4,-3,9,5,{r:'crm',n:'belly'});
 e(H,-11,-8.5,8,7,{r:'crm',tx:.12,n:'face'});c(H,-14,-7,-19,-5.5,3.8,2.1,{r:'crm',n:'face',nl:1});
 e(H,-20+snf*.3,-5.6,2.1,1.9,{r:'bkf',gl:1});e(H,-8,-14,2.4,2.2,{r:'crm'});e(H,-8,-13.6,1.2,1.1,{r:'drt',on:'#'+(b.length-1),nl:1});
 d(H,-14,-12.5,t>3.55&&t<3.68?['..','..','kk']:['kw','kk','kk'],{k:PZO,w:'#ffffff'});d(H,-17,-3.5,['k..k','.kk.'],{k:'crm4'},{nl:1});d(H,-12,-8,['pp'],{p:'pnk2'},{nl:1});
}},
/* Busy Bee: hovers by a daisy, fuzzy striped body, wings a blur of three poses, pollen sacks on its legs. 3 s: hovers, dips into the flower (it nods, pollen puffs), rises with full sacks */
bee:{L:3,f(b,t){const G=pzG(32,46,1.2),e=(...a)=>b.push(qE(...a)),c=(...a)=>b.push(qC(...a)),pp=(...a)=>b.push(qP(...a)),d=(...a)=>b.push(qD(...a)),fr=Math.floor(t*12),
 dip=pzK(t,[[1.1,0],[1.5,1],[2.1,1],[2.5,0]]),hx=-6+dip*11+pzS(t/1.5*pzT)*1.5,hy=-24+dip*5+Math.round(pzS(t*pzT*2)),nod=pzK(t,[[1.4,0],[1.55,.18],[1.8,.06],[2.1,0]]);
 /* the daisy */
 const F=pzJ(G,14,0,nod+pzS(t/3*pzT)*.04,0,0);e(G,0,3,28,5,{r:'lef',tx:.25});c(F,14,2,15,-16,1.1,1,{r:'lef'});e(F,10,-6,4,1.8,{r:'lef',gl:1},-.5);e(F,19,-9,4,1.8,{r:'lef',gl:1},.5);
 for(let q=0;q<9;q++){const a=q/9*pzT;e(F,16+Math.cos(a)*5.2,-19+Math.sin(a)*3,3.2,1.6,{r:'wht',gl:1,n:'pet'},a);}e(F,16,-19,3.6,2.4,{r:'yel',tx:.35,gl:1});
 if(dip>.8)for(let q=0;q<5;q++){const u=((t-1.5)*1.8+q*.2)%1;e(G,16+(q-2)*2.5*u*2,-22-u*7,.8,.8,{r:'yel',nl:1});}
 /* the bee, body tilted, flying left to right */
 const B=pzJ(G,hx,hy,-.15,0,0),w=fr%3;
 for(const[sx,a0]of[[1,-.9],[-1,-1.3]]){const a=a0+[0,.5,1][w]*sx*.5;e(B,hx+sx*1.5-1,hy-6,5.5,2.6,{r:'wng',gl:1,oc:'#5a7d96'},a);}
 for(const sd of[0,1])c(B,hx-2+sd*3,hy+3,hx-3+sd*3.5,hy+7,.7,.6,{r:'bkf'});if(dip>.5||t>2.1){e(B,hx-3,hy+7.5,1.6,1.4,{r:'yel',gl:1});e(B,hx+.5,hy+7.5,1.6,1.4,{r:'yel',gl:1});}
 e(B,hx+6,hy+1,7.5,5.8,{r:'yel',tx:.25,gl:1,n:'abd'},.25);for(const x of[3,7.5])c(B,hx+x,hy-5,hx+x+1.5,hy+7,1.3,1.3,{r:'bkf',on:'abd',us:1,t:1,nl:1});pp(B,[[hx+13,hy+2],[hx+16.5,hy+3.5],[hx+12.5,hy+4.5]],{r:'bkf'});
 e(B,hx-1,hy-.5,4.6,4.4,{r:'yel',tx:.5,t:1});e(B,hx-6.5,hy,4.8,4.5,{r:'yel',gl:1,tx:.15});d(B,hx-9,hy-2.5,fr%40>37?['..','..','kk']:['kw','kk','kk'],{k:PZO,w:'#ffffff'});d(B,hx-10,hy+1,['p'],{p:'pnk2'},{nl:1});d(B,hx-7,hy+1.5,['k.k','.k.'],{k:'yel4'},{nl:1});
 c(B,hx-7,hy-4,hx-11,hy-8.5,.5,.5,{r:'bkf'});c(B,hx-5,hy-4,hx-6,hy-9.5,.5,.5,{r:'bkf'});e(B,hx-11,hy-8.5,.9,.9,{r:'bkf'});e(B,hx-6,hy-9.5,.9,.9,{r:'bkf'});
}},
/* Ladybird: walks along a leaf; a glossy red dome with black spots, black head with white cheeks. 4 s: walks, stops and twitches its antennae, lifts its shell and buzzes its wings, closes up, blinks */
lady:{L:4,f(b,t){const G=pzG(32,44,1.3),e=(...a)=>b.push(qE(...a)),c=(...a)=>b.push(qC(...a)),pp=(...a)=>b.push(qP(...a)),d=(...a)=>b.push(qD(...a)),fr=Math.floor(t*12),
 wk=t<1.2,op=pzK(t,[[1.9,0],[2.15,1],[2.9,1],[3.15,0]]),bob=wk?Math.round(pzS(t*pzT*3))*.5:0,tw=t>1.3&&t<1.8?pzS(t*pzT*4)*.25:0,M=pzJ(G,0,0,0,wk?pzS(t/1.2*Math.PI)*-2:0,bob);
 pp(G,[[-31,4],[-12,-2],[14,-3],[31,1],[31,6],[-31,6]],{r:'lef',tx:.15,n:'leaf'});c(G,-30,3,30,-0.5,.6,.6,{r:'lef',on:'leaf',t:-1,nl:1});for(const x of[-18,-4,10,22])c(G,x,1.5-x*.04,x+5,-1.5-x*.04,.5,.5,{r:'lef',on:'leaf',t:1,nl:1});
 for(let q=0;q<3;q++)for(const sd of[0,1]){const lx=-6+q*6,ph=wk?pzS(t*pzT*3+q*2+sd*Math.PI)*1.2:0;c(M,lx+sd*1.5,-3,lx-2+ph+sd*1.5,1.5,.6,.5,{r:'bkf'});}
  e(M,2,-8,13,8,{r:'bkf',n:'under'});
 if(op>.05){const fl=fr%2;for(const sd of[0,1])e(M,13+sd*4,-15-op*5-sd*2,12*op,(fl?3.2:5)*op+.5,{r:'wng',gl:1,oc:'#5a7d96'},-.55-sd*.4-(fl?.2:0));}
 const S=pzJ(M,-7,-10,-op*.55,0,-op*1.5);e(S,3,-10,13,9.5,{r:'red',gl:1,n:'shell'});for(const[x,y,r]of[[-3,-13,2.6],[5,-15,2.4],[10,-9,2.3],[1,-7,2.2],[-7,-8,1.8],[12,-14,1.4]])e(S,x,y,r,r*.9,{r:'bkf',on:'shell',us:1,t:2,nl:1});
 c(S,-8,-11,13,-5,.5,.5,{r:'red',on:'shell',t:2,nl:1});
 const H=pzJ(M,-10,-6,tw*.3,0,0);e(H,-11,-6,5.8,5.2,{r:'bkf',gl:1});const ey=t>3.5&&t<3.62?['....','....','wwww']:['.ww.','wkww','wkkw','.ww.'];d(H,-16,-9,ey,{k:PZO,w:'#ffffff'});d(H,-11.5,-9.5,ey,{k:PZO,w:'#ffffff'});d(H,-14,-4.5,['p..p','.pp.'],{p:'pnk2'},{nl:1});c(H,-13,-10,-17,-14+tw*4,.5,.5,{r:'bkf'});c(H,-11,-10.5,-12,-15-tw*4,.5,.5,{r:'bkf'});e(H,-17,-14+tw*4,.9,.9,{r:'bkf'});e(H,-12,-15-tw*4,.9,.9,{r:'bkf'});
}},
/* Magpie: perched on a branch beside a gold coin; black with a blue sheen, white shoulder and belly, a long tail. 4 s: tilts its head at the coin, flicks its tail, hops along, pecks the coin (it glints), flicks again, blinks */
mag:{L:4,f(b,t){const G=pzG(32,40,1.25),e=(...a)=>b.push(qE(...a)),c=(...a)=>b.push(qC(...a)),pp=(...a)=>b.push(qP(...a)),d=(...a)=>b.push(qD(...a)),fr=Math.floor(t*12),
 hp=t>1.2&&t<1.75?Math.sin((t-1.2)/.55*Math.PI)*4:0,hx=pzK(t,[[1.2,0],[1.75,-4],[3.4,-4],[3.9,0]]),tl=pzK(t,[[.5,0],[.6,-.35],[.8,0],[3,0],[3.1,-.35],[3.3,0]]),pk=pzK(t,[[2,0],[2.2,1],[2.35,.6],[2.5,1],[2.7,0]]),tilt=pzK(t,[[.2,0],[.5,.25],[1,.25],[1.2,0]]);
 c(G,-30,2,30,0,2.2,1.8,{r:'brk',tx:.2});c(G,14,1,22,-6,1.2,.8,{r:'brk'});e(G,23,-7,3,1.6,{r:'lef',gl:1},-.6);e(G,-24,3,3,1.6,{r:'lef',gl:1},.5);
 e(G,-16,-2,3.2,2.4,{r:'gld',gl:1});d(G,-17,-3,['ww','w.'],{w:'#fffbe0'},{nl:1});if(pk>.9&&fr%2)d(G,-21,-8,['..w..','.....','w.w.w','.....','..w..'],{w:'#ffffff'},{nl:1});
 const M=pzJ(G,0,0,0,hx,-hp),T=pzJ(M,7,-10,tl,0,0),H=pzJ(M,-5,-14,-tilt-pk*.7,0,pk*3);
 pp(T,[[6,-12],[24,-2],[25,1],[22,1],[5,-7]],{r:'mgk',gl:1,tx:.1});
 for(const sd of[0,1])c(M,-1+sd*3,-4,-2+sd*3,0,.6,.5,{r:'gry'});
 e(M,1,-10,8.5,6.5,{r:'mgk',gl:1,n:'bd'},-.2);e(M,-1,-7,5.5,3.6,{r:'wht',on:'bd',us:1,nl:1},-.2);e(M,4,-12,5,2.4,{r:'wht',gl:1},-.35);
 e(H,-6,-17.5,5.6,5.2,{r:'mgk',gl:1});pp(H,[[-10.5,-18.2],[-14,-16.6],[-10.5,-15.4]],{r:'gry',gl:1});d(H,-9,-20,t>3.6&&t<3.72?['....','....','wwww']:['.ww.','wkww','wkkw','.ww.'],{k:PZO,w:'#ffffff'});
}},
/* Caterpillar: on a bitten leaf, lime green segments, red-tipped antennae, a cheerful face. 4 s: inches forward (an arch runs tail to head), munches the leaf edge (crumbs), looks up and smiles, blinks */
cat:{L:4,f(b,t){const G=pzG(30,40,1.45),e=(...a)=>b.push(qE(...a)),c=(...a)=>b.push(qC(...a)),pp=(...a)=>b.push(qP(...a)),d=(...a)=>b.push(qD(...a)),fr=Math.floor(t*12),
 inch=t<1.6?t/1.6:1,mu=t>1.8&&t<2.8?Math.round(pzS((t-1.8)*pzT*3)):0,lk=pzK(t,[[2.9,0],[3.1,1],[3.6,1],[3.8,0]]),bl=t>3.65&&t<3.77;
 pp(G,[[-31,6],[-24,-1],[-6,-3],[10,-3],[22,-2],[24,-5],[27,-4],[26,-1],[30,0],[31,6]],{r:'lef',tx:.12,n:'leaf'});c(G,-30,4,30,1,.6,.6,{r:'lef',on:'leaf',t:-1,nl:1});for(const x of[-20,-6,8])c(G,x,3,x+6,-1,.5,.5,{r:'lef',on:'leaf',t:1,nl:1});
 const n=6,R=[4.6,4.4,4.2,4,3.7,3.4];let x=-13+inch*2;const P=[];for(let q=0;q<n;q++){const wv=t<1.6?Math.max(0,pzS((inch*1.6-q*.18)*Math.PI*1.4))*2.5:0;P.push([x+q*5.6,-5-wv-(q===0?lk*1.5:0)]);}
 for(let q=n-1;q>=1;q--){const[sx,sy]=P[q];for(const sd of[-1,1])c(G,sx+sd*1.2,sy+3,sx+sd*1.4,sy+5.2,.7,.6,{r:'lim',t:2});e(G,sx,sy,R[q],R[q]*.92,{r:'lim',gl:1,tx:.08});e(G,sx+.5,sy+2.4,R[q]*.55,R[q]*.3,{r:'lim',on:'#'+(b.length-1),us:1,t:-1,nl:1});}
 const[hx,hy]=P[0],H=pzJ(G,hx,hy,-lk*.15,0,mu>0?1:0);
 c(H,hx-1,hy-4,hx-4,hy-9,.5,.5,{r:'bkf'});c(H,hx+2,hy-4,hx+3,hy-9.5,.5,.5,{r:'bkf'});e(H,hx-4,hy-9,1.2,1.2,{r:'red',gl:1});e(H,hx+3,hy-9.5,1.2,1.2,{r:'red',gl:1});
 e(H,hx,hy,R[0]+.6,R[0]+.3,{r:'lim',gl:1,tx:.06,n:'hd'});
 d(H,hx-4,hy-2,bl?['kk..kk']:lk>.5?['.k..k.','kwk.kw','.k..k.']:['kw..kw','kk..kk','kk..kk'],{k:PZO,w:'#ffffff'});d(H,hx-5,hy+1,['rr....rr'],{r:'red1'},{nl:1});
 d(H,hx-2,hy+2,mu>0?['kkkk','krrk','.kk.']:lk>.5?['k..k','.kk.']:['.kk.'],{k:PZO,r:'red2'});
 if(t>1.9&&t<2.9)for(let q=0;q<3;q++){const u=((t-1.9)*2+q*.33)%1;e(G,hx-6-u*4,hy+4+u*8,.8,.8,{r:'lef',nl:1});}
}},
/* Slingshot: a wooden fork in a grass tuft, red bands to a leather pouch with a cherry. 3 s: pulls back (bands stretch, it trembles), lets go (the cherry flies off up left with speed lines), bands wobble, a new cherry drops into the pouch */
sling:{L:3,f(b,t){const G=pzG(30,46,1.25),e=(...a)=>b.push(qE(...a)),c=(...a)=>b.push(qC(...a)),pp=(...a)=>b.push(qP(...a)),d=(...a)=>b.push(qD(...a)),fr=Math.floor(t*12),
 pull=pzK(t,[[.2,0],[1,1],[1.4,1],[1.45,-.35],[1.6,.2],[1.75,-.1],[1.9,0]]),tr=t>1&&t<1.4?(fr%2?.4:-.4):0,has=t<1.42||t>2.6,drop=t>2.3&&t<2.6?(2.6-t)/.3:0;
 e(G,0,3,24,5,{r:'lef',tx:.25});for(let q=0;q<7;q++){const x=-14+q*4.6,h=4+(q*5)%4;pp(G,[[x-1.6,1],[x+(q%3-1)*1.2,-h],[x+1.6,1]],{r:'lef',gl:1});}
 const tl=[-9,-27],tr2=[9,-27];c(G,0,0,0,-14,2.4,2.2,{r:'wod',tx:.15});c(G,-.5,-5,-.5,-10,2.6,2.6,{r:'lth',tx:.2});for(const y of[-6,-8,-10])c(G,-3,y,2.5,y+.8,.4,.4,{r:'lth',t:2,nl:1});
 c(G,0,-14,tl[0],tl[1],2.2,1.6,{r:'wod',tx:.15});c(G,0,-14,tr2[0],tr2[1],2.2,1.6,{r:'wod',tx:.15});e(G,0,-14.5,2.8,2.4,{r:'wod',gl:1});
 const px=tr+pull*12,py=-24+pull*7+tr;c(G,tl[0],tl[1],px-2,py,.8,.8,{r:'rbr'});
 e(G,px,py,3,2.4,{r:'lth',gl:1,n:'pch'});if(has){const cy=drop?py-3-drop*14:py-3;e(G,px,cy,2.6,2.6,{r:'red',gl:1});c(G,px+.5,cy-2.5,px+2,cy-5,.4,.4,{r:'lef'});e(G,px+2.8,cy-5.2,1.3,.7,{r:'lef',gl:1},-.4);}
 c(G,tr2[0],tr2[1],px+2,py,.8,.8,{r:'rbr'});
 if(t>=1.42&&t<1.95){const u=(t-1.42)/.53,cx=px-u*40,cy=py-3-u*32;e(G,cx,cy,2.6,2.6,{r:'red',gl:1});for(let q=1;q<4;q++)c(G,cx+q*3,cy+q*2.4,cx+q*3+1.6,cy+q*2.4+1.2,.4,.4,{r:'wht',fl:.6,no:1,nl:1});}
}},
/* Stopwatch: a chrome stopwatch on a cushion, crown and side button, white face with ticks, a red second hand that steps, a small lap dial. 4 s: ticks round, the crown is pressed (it clicks down, the face flashes, the hand snaps back to 12 and the watch jumps), ticks on */
stopw:{L:4,f(b,t){const G=pzG(32,46,1.04),e=(...a)=>b.push(qE(...a)),c=(...a)=>b.push(qC(...a)),pp=(...a)=>b.push(qP(...a)),d=(...a)=>b.push(qD(...a)),fr=Math.floor(t*12),
 pr=pzK(t,[[2,0],[2.08,1],[2.3,1],[2.4,0]]),jp=t>2.05&&t<2.35?Math.sin((t-2.05)/.3*Math.PI)*2.5:0,fl=t>2.05&&t<2.2,tk=Math.floor(t*4),ha=(t<2.08?tk:Math.max(0,tk-8))/32*pzT,M=pzJ(G,0,0,0,0,-jp);
 e(G,0,0,20,5,{r:'red',tx:.15,gl:1,n:'cush'});c(G,-19,0,19,0,.6,.6,{r:'gld',on:'cush',nl:1});for(const sd of[-1,1])e(G,sd*19,-1,2,2,{r:'gld',gl:1});
 const cx=0,cy=-19;c(M,cx,cy-15,cx,cy-17-(1-pr)*1.2,2,2,{r:'chr',gl:1});e(M,cx,cy-19.5+pr*1.2,3.6,1.8,{r:'chr',gl:1});
 c(M,cx-3.5,cy-17.5,cx+3.5,cy-17.5,1.6,1.6,{r:'chr',gl:1,n:'ring',nl:1});c(M,cx+10,cy-10,cx+12.5,cy-12.5,1.6,1.6,{r:'chr',gl:1});
 e(M,cx,cy,15,15,{r:'chr',gl:1,n:'case'});e(M,cx,cy,12.3,12.3,{r:fl?'yel':'wht',fl:.75,n:'face'});
 for(let q=0;q<12;q++){const a=q/12*pzT,r1=q%3?10.6:9.6;c(M,cx+Math.sin(a)*r1,cy-Math.cos(a)*r1,cx+Math.sin(a)*11.5,cy-Math.cos(a)*11.5,.45,.45,{r:'gry',on:'face',t:q%3?0:2,nl:1});}
 e(M,cx,cy+5,3.2,3.2,{r:'wht',on:'face',fl:.2,nl:1});c(M,cx,cy+5,cx+Math.sin(tk/4)*2.4,cy+5-Math.cos(tk/4)*2.4,.4,.4,{r:'gry',t:2,on:'face',nl:1});
 c(M,cx-Math.sin(ha)*2.5,cy+Math.cos(ha)*2.5,cx+Math.sin(ha)*10,cy-Math.cos(ha)*10,.55,.55,{r:'red',fl:.4,nl:1});e(M,cx,cy,1.4,1.4,{r:'red',gl:1,nl:1});
 const sw=(t*.5)%1;if(sw<.25){const q=sw/.25*26-13;c(M,cx+q-3,cy-12,cx+q-9,cy+12,.9,.9,{r:'wht',fl:1.2,on:'face',nl:1,gl:1});}
 if(fl)for(let q=0;q<8;q++){const a=q/8*pzT;c(G,cx+Math.cos(a)*18,cy+Math.sin(a)*18-jp,cx+Math.cos(a)*21,cy+Math.sin(a)*21-jp,.5,.5,{r:'yel',fl:.8,no:1,nl:1});}
}}};