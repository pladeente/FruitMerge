/* ---------- boss-react.js (27 Dec 2026): how fruit variants set the first six bosses off, and their new phase 2 moves (The Glutton, Mooleywonk, The Sky Whale, Slime Mould, Anansi, The Miser).
 The rules are in engine.js (glSpit, glEat, glTick, moLet, wlPrick, wlBolt, wlLift, sbTick, anM, anTick, mzRaid). This file draws them: each scene's ev / tick / back / front is wrapped, the drawing goes on the boss's own grid. New body poses are in the scenes themselves (they read s.spT, s.sug, s.shT, s.hid). ---------- */
const BRX=(()=>{
const K='#2a1a3a',by=(i,j)=>([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][(i&3)*4+(j&3)]+.5)/16,cl=(v,a,b)=>v<a?a:v>b?b:v,mem={},spr=(k,s,p)=>mem[k]||(mem[k]=fxGrid(s,p));
const im=(c,cv,x,y,P,fl,ax=.5,ay=.5)=>{c.save();c.imageSmoothingEnabled=false;c.translate(fq(x,P),fq(y,P));if(fl)c.scale(-1,1);c.drawImage(cv,-Math.round(cv.width*ax)*P,-Math.round(cv.height*ay)*P,cv.width*P,cv.height*P);c.restore();};
const cell=(c,x,y,P,col,w=1,h=1)=>{c.fillStyle=col;c.fillRect(fq(x,P),fq(y,P),w*P+.35,h*P+.35);};/* the .35: no hairlines between cells at an odd zoom */
/* cells in a map ('i,j' to a colour), with a dark line put round them all, drawn at (x,y) */
const cells=(c,m,x,y,P)=>{if(!m.cv){let a=1e9,b=1e9,A=-1e9,B=-1e9;for(const k of m.keys()){const[i,j]=k.split(',').map(Number);a=Math.min(a,i);A=Math.max(A,i);b=Math.min(b,j);B=Math.max(B,j);}const v=document.createElement('canvas');v.width=A-a+3;v.height=B-b+3;const q=v.getContext('2d');q.fillStyle=K;for(const k of m.keys()){const[i,j]=k.split(',').map(Number);for(const[e,f]of[[1,0],[-1,0],[0,1],[0,-1]])q.fillRect(i+e-a+1,j+f-b+1,1,1);}for(const[k,col]of m){const[i,j]=k.split(',').map(Number);q.fillStyle=col;q.fillRect(i-a+1,j-b+1,1,1);}m.cv=v;m.a=a-1;m.b=b-1;}
 c.imageSmoothingEnabled=false;c.drawImage(m.cv,fq(x,P)+m.a*P,fq(y,P)+m.b*P,m.cv.width*P,m.cv.height*P);};
/* the Grub's jaws round a fruit of R cells: two thick hooks of brown horn that start together over its top and bite in under its sides, cream teeth inside, op 0 (shut) to 3 (wide). Drawn once for each size and beat */
const JAWS={},jaws=(R,op)=>JAWS[R+','+op]||(JAWS[R+','+op]=(()=>{const m=new Map(),r0=R+2+op,a1=1.0-op*.13;for(const sd of[-1,1]){const n=Math.ceil(r0*5);for(let k=0;k<=n;k++){const u=k/n,a=-1.45+(a1+1.45)*u,w=u<.12?2+u*16:4*(1-Math.pow(u,2.4)*.72),r=r0+(u>.8?-(u-.8)*9:0);for(let q=0;q<=w;q+=.5){const i=Math.round(sd*Math.cos(a)*(r+q)-(sd<0?1:0)),j=Math.round(Math.sin(a)*(r+q));m.set(i+','+j,q<.6?'#5a3018':q>w-.9?'#7a4420':q>w*.45&&u<.7?'#e0a058':'#a8662e');}}
  for(const u of[.42,.58,.74]){const a=-1.45+(a1+1.45)*u;for(let q=0;q<2;q++){const i=Math.round(sd*Math.cos(a)*(r0-q)-(sd<0?1:0)),j=Math.round(Math.sin(a)*(r0-q));m.set(i+','+j,'#fff2d8');}}
  {const i=Math.round(sd*Math.cos(a1)*(r0-2)-(sd<0?1:0)),j=Math.round(Math.sin(a1)*(r0-2));m.set(i+','+j,'#fff2d8');}}
 /* the joint over the top, in his red with the orange V */
 for(let j=-3;j<=1;j++)for(let i=-4;i<=3;i++){const e=(i+.5)**2/17+(j+1)**2/6.5;if(e<=1)m.set(i+','+(j-r0-2),j<-1&&i<1?'#b03a48':j>0?'#4e1222':'#7a1e2e');}for(const[i,j]of[[0,-3],[-1,-3],[0,-2],[-1,-2],[-2,-1],[1,-1]])m.set(i+','+(j-r0-2),'#fb8500');return m;})());
/* the messenger: a small gold spider that shows the half Anansi wants. Hanging (head down) and running along the rim (two steps) */
const SPH=`
.k.........k.
k.k.......k.k
k..k.kkk.k..k
.k.kkyyykk.k.
..kkyhhyykk..
.kkkyhyyYkkk.
k..kyyyYYk..k
.kkkkYYYkkkk.
k..kkkkkkk..k
k.k.krgrk.k.k
.k..kgggk..k.
.....kkk.....`,SPR=[`
.....kkkk......
...kkyyyykk....
..kyhhyyyYkkkk.
..kyhyyyYYkgggk
..kyyyyYYYkgrgk
...kkYYYkkgggk.
..kkkkkkkkkkkk.
.Y..Y.Y..Y.Y..Y
Y...Y.Y..Y..Y.Y
Y..Y...Y..Y..Y.`,`
.....kkkk......
...kkyyyykk....
..kyhhyyyYkkkk.
..kyhyyyYYkgggk
..kyyyyYYYkgrgk
...kkYYYkkgggk.
..kkkkkkkkkkkk.
..Y.Y..Y.Y..Y..
.Y.Y...Y..Y..Y.
.Y..Y.Y...Y...Y`],SPP={k:K,y:'#ffc93a',h:'#fff6c0',Y:'#c07a14',g:'#8a4a14',r:'#ff3a30'};
/* a tuft of green mould that sprouts on the slime once it has fed */
const TUF=[`
..kk.
.kllk
kllgk
kggDk
.kkk.`,`
..kkk..
.kllgk.
kllggDk
klggDDk
kggDDk.
.kkkk..`,`
...kkk...
.kkllgkk.
kllllggDk
klllggDDk
kkggggDDk
.kDDDDkk.
..kkkk...`],TUP={k:'#1c2a10',l:'#b8d860',g:'#7a9e30',D:'#48661c'};
/* a pixel explosion, five drawn beats: flash, fireball, fireball breaking up, smoke, smoke thinning */
const boom=(c,x,y,P,R,k)=>{const n=[[1,0,.62],[1,1,1],[.9,2,1.08],[.75,3,1.15],[.5,4,1.2]][k];if(!n)return;const r=R*n[2],ri=Math.ceil(r);for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++){const a=Math.atan2(j,i),lob=1+.13*Math.sin(a*7+k)+.07*Math.sin(a*13+k*2),d=Math.hypot(i,j)/(r*lob);if(d>1)continue;let col;
 if(k===0)col=d>.8?'#ffd43b':'#ffffff';else if(k===1)col=d>.88?'#8a1c14':d>.66?'#e8501c':d>.4?'#ffa62a':d>.18?'#ffe27a':'#ffffff';
 else if(k===2){if(d<.3&&by(i,j)<.7)continue;col=d>.86?'#4a1420':d>.6?'#a83018':d>.42?'#f08020':'#ffd43b';}
 else{if(d<(k===3?.45:.62)||by(i,j)>(k===3?.85:.45))continue;col=(i+j)<-r*.3?'#a89cae':d>.85?'#4a3c50':'#786a80';}
 cell(c,x+i*P,y+j*P,P,col);}};
const addBoom=(A,x,y,r,dl=0)=>A.add({k:'fn',x,y,T:.55+dl,dl,fa:1,d:(c,q,g)=>{const P=fxBP(g);boom(c,x,y,P,r/P,Math.min(4,Math.floor((q.t-(q.dl||0))/.11)));}});
/* lightning between two points: a jagged run of cells, thick and white, then thin, then broken */
const bolt=(c,p,P,k)=>{for(let q=1;q<p.length;q++){const[x0,y0]=p[q-1],[x1,y1]=p[q],n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))/P));for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(k===2&&(i+q)%3)continue;if(k===0){cell(c,x-P,y-P,P,'#1592c4',3,3);}else if(k===1)cell(c,x-P,y,P,'#5fd0ff',2,2);}
 for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(k===2&&(i+q)%3)continue;cell(c,x,y,P,k===2?'#a8e8ff':'#ffffff');}}};
const jag=(x0,y0,x1,y1,P)=>{const L=Math.hypot(x1-x0,y1-y0)||1,n=Math.max(2,Math.round(L/(9*P))),nx=-(y1-y0)/L,ny=(x1-x0)/L,p=[[x0,y0]];for(let k=1;k<n;k++){const u=k/n,o=(k%2?1:-1)*(2+Math.random()*3)*P;p.push([x0+(x1-x0)*u+nx*o,y0+(y1-y0)*u+ny*o]);}p.push([x1,y1]);return p;};
const addBolt=(A,p,dl=0)=>A.add({k:'fn',x:p[0][0],y:p[0][1],T:.4+dl,dl,fa:1,d:(c,q,g)=>bolt(c,p,g.P,Math.min(2,Math.floor((q.t-(q.dl||0))/.12)))});
/* a four-point glint, three drawn sizes */
const glint=(A,x,y,dl,col='#fff6c0')=>A.add({k:'fn',x,y,T:.36+dl,dl,fa:1,d:(c,q,g)=>{const P=g.P,k=[1,3,2,1][Math.min(3,Math.floor((q.t-(q.dl||0))/.09))];cell(c,x-k*P,y,P,col,2*k+1,1);cell(c,x,y-k*P,P,col,1,2*k+1);cell(c,x,y,P,'#ffffff');}});
const wrap=(id,o)=>{const F=FXS[id];if(!F)return;for(const h in o){const f0=F[h],f1=o[h];F[h]=function(...a){if(f0)f0.apply(F,a);const s=h==='ev'||h==='tick'?a[0]:a[2];if(s&&s.l&&(h!=='ev'||s.l.p&&s.dnt==null))f1.apply(F,a);};}};

/* ---- The Glutton: his jaws close round the meal he has marked, and red rings mark the small fruit touching it, which go with it ---- */
wrap('B_glut',{
 tick(s,g,dt,A){const m=s.l.mk;s.mkT=m&&!m.c&&s.dnt==null?(s.mkT||0)+dt:0;if(s.spT>0)s.spT-=dt;s.sug=s.l.sw&&s.dnt==null?1:0;},
 front(c,g,s,t){const m=s.l.mk;if(!m||m.c||s.dnt!=null)return;const P=g.P,u=s.mkT,st=Math.floor(t*4)%4,op=u<.1?4:u<.2?2:u<.3?0:[1,0,0,1][st];c.save();c.globalAlpha=s.p;
  if(u>.25)for(const[x,y,r]of m.m||[]){const R=r+2*P,N=Math.round(R*6.283/P);for(let k=0;k<N;k++)if((k+Math.floor(t*6))%7<4){const a=k/N*6.283,X=x+Math.cos(a)*R,Y=y+Math.sin(a)*R;if(Math.hypot(X-m.x,Y-m.y)>m.r+4*P)cell(c,X,Y,P,'#e8344a');}}
  cells(c,jaws(Math.round(m.r/P),op),m.x,m.y,P);
  /* drool off the tips */
  const d=Math.floor(t*5)%7;if(u>.4&&d<5)cell(c,m.x-m.r*.45,m.y+m.r+(d*1.5-2)*P,P,'#b6e36a',1,d<2?1:2);c.restore();},
 ev(s,n,o,A,g){const P=g.P;
  if(n==='gspit'){s.spT=.9;s.lf=0;s.gl=null;A.burst(o.x,o.y,['#b6e36a','#7bc950','#4f7a1f','#fff2d8'],16,{v:210,vy:-90,g:420,T:.7});for(let k=0;k<7;k++){const a=-Math.PI*(.12+.76*k/6);A.add({k:'fn',x:o.x,y:o.y,vx:Math.cos(a)*170,vy:Math.sin(a)*190,g:520,T:.8,d:(c,q,g2)=>{const P=g2.P,f=fst(q.t,12)%2;cell(c,q.x,q.y,P,'#4f7a1f',2,3);cell(c,q.x,q.y,P,'#9ad84a',f?2:1,2);cell(c,q.x,q.y,P,'#eaffc0');}});}}
  if(n==='glut'){for(const[x,y,r]of o.m||[])A.burst(x,y,['#fff2d8','#d62f42','#b6e36a'],7,{v:120,T:.45});if(o.sw)for(let k=0;k<5;k++)glint(A,o.x+(Math.random()-.5)*60,o.y-20-Math.random()*50,k*.08,['#ff9ed0','#fff6c0'][k%2]);}}});

/* ---- Mooleywonk: a Boom goes off in his hand, and he drops what he was dragging ---- */
wrap('B_moo',{
 ev(s,n,o,A,g){const F=FXS.B_moo,Y=F.lay(g),Q=Y.Q;
  if(n==='mblow'){addBoom(A,o.x,o.y,Math.max(o.r*1.7,34*(g.K||1)));if(!RMO)A.shakeJar(5*(g.K||1),.35);A.burst(o.x,o.y,['#1a1408','#3a2c14','#6a5a2a'],12,{v:170,vy:-40,g:260,T:.8,s:2});
   let q=s.gs.find(v=>v.c==null);if(!q&&!s.cr){q=F.orig(g,Y,{t:.2,c:null,fx:o.x,eyes:1},'wall',o.side||1,o.x,o.y);s.gs.push(q);}if(q)Object.assign(q,{c:.34,fx0:o.x,fy0:o.y,r:o.r,l:0,no:1,eyes:1,wn:1});if(F.L)F.L.st=-1;}
  if(n==='mlet'){for(const L of[s.gs,s.cr?s.cr.gs:[]])for(const q of L)if(q.c!=null&&q.c<1&&!q.no){q.no=1;q.c=Math.max(q.c,.42);}if(F.L)F.L.st=-1;for(let k=0;k<5;k++)F.bubble(s,o.x+(Math.random()-.5)*o.r*2,o.y+(Math.random()-.5)*o.r,.5);A.burst(o.x,o.y,['#a8a47e','#e0dcb8','#4a3c22'],8,{v:90,T:.5});}
  if(n==='mgrab'&&o.gold)for(let k=0;k<4;k++)glint(A,o.x+[-.8,.7,.3,-.4][k]*o.r,o.y+[-.6,-.3,.7,.5][k]*o.r,k*.07);
  if(n==='mgrab'&&o.ch)A.burst(o.x,o.y,['#2fa84f','#f0b429','#4aa3ff','#ff5ca8'],12,{v:130,T:.6});}});

/* ---- The Sky Whale: a Charged merge is lightning, a floating Balloon hauls a Cloud up on its string ---- */
wrap('B_whale',{
 tick(s,g,dt){for(const q of s.zc||[])q.t+=dt;s.zc=(s.zc||[]).filter(q=>q.t<.5);},
 front(c,g,s,t){const P=g.P;c.save();c.globalAlpha=s.p;
  for(const[x,y,r,bx,b]of s.l.tl||[]){/* the string: down from the balloon's knot, then once round the cloud's middle */
   const y1=y-r*.55,n=Math.max(4,Math.ceil(Math.hypot(bx-x,b-y1)*1.6/P));for(const[d,col]of[[1,K],[0,'#fff0e0']])for(let k=0;k<=n;k++){const u=k/n,X=bx+(x-bx)*u+Math.sin(u*7+Math.floor(t*6))*1.2*P,Z=b+(y1-b)*u;cell(c,X-(d?P:0),Z,P,col,d?3:1,1);}
   for(const[d,col]of[[1,K],[0,'#e63946']])for(let k=-10;k<=10;k++){const u=k/10,X=x+u*r*.86,Z=y1+Math.sqrt(1-u*u*.98)*r*.34;cell(c,X-(d?P:0),Z-(d?P:0),P,col,d?3:2,d?3:1);}}
  for(const q of s.zc||[]){if(q.t<0)continue;const k=Math.floor(q.t/.1);if(k%2)continue;const R=q.r+2*P;for(let i=0;i<14;i++){const a=i/14*6.283+k,l=i%2?3:5;for(let d=0;d<l;d++)cell(c,q.x+Math.cos(a)*(R+d*P),q.y+Math.sin(a)*(R+d*P),P,d<2?'#ffffff':'#5fd0ff');}}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P;
  if(n==='whbolt'){addBoomFlash(A,o.x,o.y);(o.p||[]).forEach(([x,y,r],k)=>{addBolt(A,jag(o.x,o.y,x,y,P),k*.05);s.zc.push({x,y,r,t:-.08-k*.05});});if(!(o.p||[]).length)for(let k=0;k<3;k++)addBolt(A,jag(o.x,o.y,o.x+(k-1)*40*g.K,o.y-(50+Math.random()*30)*g.K,P),k*.05);s.ring=Math.max(s.ring||0,.8);if(!RMO)A.shakeJar(3*(g.K||1),.25);}
  if(n==='whpop'&&o.w==='thorn')A.add({k:'fn',x:o.x,y:o.y,T:.3,fa:1,d:(c,q,g2)=>{const P=g2.P,k=Math.min(2,Math.floor(q.t/.1)),r0=o.r*(.5+k*.3);for(let i=0;i<10;i++){const a=i/10*6.283+.3,L=[4,6,4][k];for(let d=0;d<L;d++){const x=o.x+Math.cos(a)*(r0+d*P),y=o.y+Math.sin(a)*(r0+d*P);cell(c,x-P,y-P,P,'#1f3a14',3,3);}for(let d=0;d<L;d++)cell(c,o.x+Math.cos(a)*(r0+d*P),o.y+Math.sin(a)*(r0+d*P),P,d<2?'#7bc950':'#d8f0a0');}}});}});
function addBoomFlash(A,x,y){A.add({k:'fn',x,y,T:.24,fa:1,d:(c,q,g)=>{const P=g.P,k=Math.floor(q.t/.08),R=[5,8,6][Math.min(2,k)];for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const a=Math.abs(i)+Math.abs(j);if(a>R||k===2&&by(i,j)>.5)continue;cell(c,x+i*P,y+j*P,P,a>R-2?'#5fd0ff':'#ffffff');}}});}

/* ---- Slime Mould: green mould sprouts on it once it has fed, sparks crawl over it once it is shocked ---- */
wrap('B_slime',{
 tick(s,g,dt){if(s.shT>0)s.shT-=dt;s.gwT=cl((s.gwT||0)+(s.l.gw?dt*3:-dt*4),0,1);for(const q of s.lid2||[])q.t+=dt;s.lid2=(s.lid2||[]).filter(q=>q.t<1.1);},
 front(c,g,s,t){const P=g.P,Q=fxBP(g),dead=s.dnt!=null;if(dead)return;c.save();c.globalAlpha=s.p;
  if(s.gwT>.05)s.blobs.forEach((b,n)=>{for(let k=0;k<8;k++){const a=k/8*6.283+n+(k%3)*.2,z=(k*5+n)%3,gr=s.gwT*3-(k%3)*.5;if(gr<.5)continue;const f=Math.min(z,Math.floor(gr)),R=b.r*(.62+(k%2)*.24),cv=spr('tuf'+f,TUF[f],TUP);im(c,cv,b.x+Math.cos(a)*R,b.y+Math.sin(a)*R+(Math.floor(t*2+k)%2)*0,P);}
   for(let k=0;k<4;k++){const u=(t*.6+k*.27+n*.4)%1,x=b.x+Math.sin(k*4+n+u*3)*b.r*.7,y=b.y-b.r*.4-u*b.r*1.1;if(u<.85)cell(c,x,y,P,u<.4?'#b8d860':'#7a9e30');}});
  if(s.l.zp)s.blobs.forEach((b,n)=>{const st=Math.floor(t*10),on=s.shT>0?1:(st+n*3)%9<3;if(!on)return;for(let k=0;k<(s.shT>0?4:2);k++){const a=fhs(st,k+n*7)*6.283,a2=a+.7+fhs(st+1,k)*.6,R=b.r*1.05,p=[];for(let q=0;q<=4;q++){const v=a+(a2-a)*q/4,r=R+(q%2?3:-1)*P;p.push([b.x+Math.cos(v)*r,b.y+Math.sin(v)*r]);}bolt(c,p,P,1);}});
  /* a skin of slime over an Overripe fruit that cannot ripen */
  for(const q of s.lid2||[]){const u=q.t,h=Math.min(1,u*4)*(u>.8?1-(u-.8)/.3:1),w=Math.round(q.r/P);for(let i=-w;i<=w;i++){const top=-Math.sqrt(Math.max(0,1-(i/w)**2))*q.r,L=Math.round((3+2*Math.abs(Math.sin(i*1.1))+((i+20)%5===0?5:0))*h);for(let j=0;j<L;j++)cell(c,q.x+i*P,q.y+top+j*P,P,j===0?'#fff29a':j===L-1?'#8a6a08':'#e8b81a');}}
  c.restore();},
 ev(s,n,o,A,g){const F=FXS.B_slime,P=g.P,Q=fxBP(g);
  if(n==='sgrow'){s.happy=2;s.ch=.75;A.burst(o.x,o.y,['#b8d860','#7a9e30','#48661c'],16,{v:110,vy:-50,g:120,T:.9});for(let k=0;k<8;k++)F.spore(s,s.x+(Math.random()-.5)*18*Q,fxRim(g)-35*Q,.7);if(s.owl)s.owl.sh=1.2;}
  if(n==='szap'){s.shT=1;s.stT=null;s.ch=0;s.happy=0;const b=s.blobs[o.i||0],h=s.hand;if(b){for(let k=0;k<4;k++){const a=k*1.6+.4;addBolt(A,jag(o.x,o.y,b.x+Math.cos(a)*b.r*1.3,b.y+Math.sin(a)*b.r*1.3,P),k*.04);}if(h)addBolt(A,jag(b.x,b.y-b.r*.8,h[0],h[1],P),.1);}A.burst(o.x,o.y,['#ffffff','#5fd0ff','#ffd632'],18,{v:190,T:.6});if(!RMO)A.shakeJar(3*(g.K||1),.25);if(s.owl)s.owl.sh=1.2;}
  if(n==='sovr')s.lid2.push({x:o.x,y:o.y,r:o.r,t:0});}});

/* ---- Anansi: a gold web hangs in the half he wants, his messenger under it, and a silk line splits the jar ---- */
const webAt=(c,x0,y0,dir,P,R,u,gold,al)=>{const seen=new Set(),px=(x,y,col)=>{const i=Math.round(x),j=Math.round(y),k=i+','+j;if(i<0||j<0||seen.has(k))return;seen.add(k);if(al<1&&by(i,j)>al)return;cell(c,x0+dir*i*P-(dir<0?P:0),y0+j*P,P,col);},G=gold?['#ffe27a','#d8941c','#fff6c0']:['#9a9ab8','#6a6a8a','#c8c8e0'],N=6;
  for(let k=0;k<N;k++){const a=Math.PI/2*(.03+.94*k/(N-1)),L=R*(k%2?.92:1)*u;for(let r=0;r<L;r+=.7)px(Math.cos(a)*r,Math.sin(a)*r,r>L-1?G[2]:G[0]);}
  for(let q=1;q<=5;q++){const r0=R*(.14+q*.155);if(r0>R*u)break;for(let k=0;k<N-1;k++){const a0=Math.PI/2*(.03+.94*k/(N-1)),a1=Math.PI/2*(.03+.94*(k+1)/(N-1));for(let v=0;v<=1;v+=.04){const a=a0+(a1-a0)*v,r=r0*(1-.13*Math.sin(v*Math.PI));px(Math.cos(a)*r,Math.sin(a)*r,G[1]);}}}};
wrap('B_collect',{
 tick(s,g,dt,A){const l=s.l,d=l.map?0:l.sd||0;if(d&&s.sd!==d){s.sdO=s.sd||0;s.sd=d;s.sdT=0;s.cvT=0;s.cvS=d;s.pnt=d;}if(!d&&s.sd){s.sdO=s.sd;s.sd=0;s.sdT=0;}s.sdT=(s.sdT||0)+dt;
  if(s.cvT!=null&&s.pnt){const Y=FXS.B_collect.lay(g);s.cvX=(g.L+(g.R-g.L)*(.5+.27*s.pnt)-Y.x0)/Y.Q;s.cvY=6;}else if(s.cvT==null)s.pnt=0;
  for(const q of s.nob||[])q.t+=dt;s.nob=(s.nob||[]).filter(q=>q.t<.6);},
 back(c,g,s,t){if(s.l.map||!(s.sd||s.sdO))return;const P=g.P,y0=fxRim(g)+P,u=s.sdT,mid=(g.L+g.R)/2,R=Math.round((g.R-g.L)*.34/P),W=g.R-g.L;c.save();c.beginPath();c.rect(g.L,fxRim(g)-30*P,W,g.bot);c.clip();c.globalAlpha=s.p;
  if(s.sdO&&u<.45)webAt(c,s.sdO<0?g.L:g.R,y0,s.sdO<0?1:-1,P,R,1,1,1-u/.45);
  if(s.sd){webAt(c,s.sd<0?g.L:g.R,y0,s.sd<0?1:-1,P,R,Math.min(1,Math.max(0,u-.35)/.6),1,1);
   const h=Math.min(1,s.sdO?1:u/.7)*(g.bot-y0);for(let y=0;y<h;y+=P){const k=Math.round(y/P);if(k%6<4)cell(c,mid,y0+y,P,k%6===1?'#eeeefa':'#a8a8c8');}
   /* dew runs down the wanted web */
   const a=Math.PI/2*(.03+.94*2/5),r=((t*.35)%1)*R*.9;if(u>1.1){const x=(s.sd<0?g.L:g.R)+(s.sd<0?1:-1)*Math.cos(a)*r*P,y=y0+Math.sin(a)*r*P;cell(c,x-P,y,P,'#fff6c0',3,1);cell(c,x,y-P,P,'#fff6c0',1,3);cell(c,x,y,P,'#ffffff');}}
  c.restore();},
 front(c,g,s,t){if(s.l.map)return;const P=g.P,y0=fxRim(g),W=g.R-g.L,mid=(g.L+g.R)/2;c.save();c.globalAlpha=s.p;
  if(s.sd&&s.dnt==null){const u=s.sdT,xT=mid+s.sd*W*.25,xO=s.sdO?mid+s.sdO*W*.25:xT,D=13*P;
   /* up its thread, along the rim, down into the half he wants */
   if(s.sdO&&u<.25){const k=1-u/.25;hang(c,xO,y0,D*k,P);}
   else if(s.sdO&&u<.85){const v=(u-.25)/.6,x=xO+(xT-xO)*v;im(c,spr('spr'+(Math.floor(t*14)%2),SPR[Math.floor(t*14)%2],SPP),x,y0+P,P,s.sd<0,.5,1);}
   else{const v=cl((u-(s.sdO?.85:.2))/.35,0,1);if(v>0)hang(c,xT,y0,(D+(v>=1?Math.round(Math.sin(t*1.6))*P:0))*v,P);}}
  /* he shakes a fruit off: a red silk cross over it */
  for(const q of s.nob||[]){const k=Math.min(q.r/P,Math.floor(q.t/.011)),al=q.t>.45?.5:1;for(const[d,col]of[[1,K],[0,'#e8344a']])for(let i=-k;i<=k;i++)for(const sg of[-1,1]){if(al<1&&by(i+40,sg+40)>al)continue;cell(c,q.x+i*.8*P-(d?P:0),q.y+sg*i*.8*P-(d?P:0),P,col,d?4:2,d?4:2);}}
  c.restore();},
 ev(s,n,o,A,g){
  if(n==='anno'){s.nob.push({x:o.x,y:o.y,r:o.r*.8,t:0});s.laT=0;s.cvT=null;}
  if(n==='anfool'){s.flash=1;A.burst(o.x,o.y,['#2fa84f','#f0b429','#4aa3ff','#ff5ca8'],18,{v:170,T:.7});for(let k=0;k<4;k++)glint(A,o.x+(Math.random()-.5)*o.r*2,o.y+(Math.random()-.5)*o.r*2,k*.07,'#d8ffb0');}}});
function hang(c,x,y0,d,P){for(let y=0;y<d;y+=P)cell(c,x,y0+y,P,'#eeeefa');im(c,spr('sph',SPH,SPP),x,y0+d,P,0,.5,0);}

/* ---- The Miser: his goblins steal a charge too, strip gold, and hide from a blast ---- */
wrap('B_miser',{
 tick(s,g,dt,A){if(s.sk2>0)s.sk2-=dt;if(!s.gb||s.dnt!=null)return;const h=!!s.l.hid;s.hid=h;
  if(h)for(const b of s.gb){if(b.st==='gone'||b.it||b.pq||b.st!=='idle'&&!b.rn)continue;if(b.fr==='K')continue;b.fr='H';b.j=b.rn?b.j:0;}},
 ev(s,n,o,A,g){const F=FXS.B_miser,P=g.P,rim=fxRim(g),jm=s.jm||[g.L+(g.R-g.L)*.62,rim-60],lh=s.lh||[g.L+(g.R-g.L)*.3,rim-40];
  if(n==='pick'&&s.pk)s.pk.ld=o.k||'coin';
  if(n==='mzgold'){for(let k=0;k<4;k++)F.fly(A,o.x+(k-1.5)*6*P,o.y-o.r*.5,lh[0]+(Math.random()-.5)*20,lh[1],.5+k*.1,'coin',k===3?()=>{s.ck=Math.max(s.ck,.9);}:null);A.burst(o.x,o.y,['#ffd43b','#e09600','#fff3a0'],12,{v:130,T:.5});
   /* three claw marks where the gold was */
   A.add({k:'fn',x:o.x,y:o.y,T:.5,fa:.9,d:(c,q,g2)=>{const P=g2.P,u=Math.min(1,q.t/.15);for(const k of[-1,0,1]){const L=Math.round(u*(k?1:1.35)*o.r/P),x0=o.x+(k*6-L*.35)*P,y0=o.y-L*.5*P;for(let v=0;v<L;v++){const w=v<2||v>L-3?1:v<4||v>L-5?2:3;cell(c,x0+v*.7*P,y0+v*P,P,'#5a3410',w,1);if(w>1)cell(c,x0+v*.7*P,y0+v*P,P,'#c88a2c');}}}});}
  if(n==='mzchg'){for(let k=0;k<3;k++)F.fly(A,o.x,o.y,jm[0],jm[1],.45+k*.12,'spark',()=>{s.n++;s.jg=.35;});s.ck=1.2;}
  if(n==='mzboo'){s.sk2=1.1;s.ck=0;s.bt=-1;for(const b of s.gb)if(b.st==='idle'&&!b.rn)for(let k=0;k<2;k++)A.add({k:'sq',x:b.x+(k?8:-8)*P,y:rim-18*P,vx:k?60:-60,vy:-70,g:300,T:.5,col:'#bfefff',s:1});}
  if(n==='mzsafe'){s.sk2=1.1;s.ck=0;}}});
return{boom,bolt,cells,jaws,SPH,SPR,SPP,TUF,TUP,spr,im,cell,webAt,hang};
})();
