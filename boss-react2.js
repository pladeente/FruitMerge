/* ---------- boss-react2.js (27 Dec 2026, v1.238): how fruit variants set the second six bosses off, and their new phase 2 moves (The Twins, The Rot, The Quarry, The Storm, The Gambler, The Wilt).
 The rules are in engine.js (twMg, twTick, roTick, roSp, qrDrop, qrMg, smTick, smMg, smMelt, gmR, gmDrop, gmMg, wiGo, wiO). This file draws them with the kit of boss-react.js (BRX): in the jar on the charm grid (g.P), on a boss on its own grid. ---------- */
(()=>{
const{K,by,cl,spr,im,cell,jag,bolt,addBolt,addBoom,glint,wrap}=BRX,st=(t,f)=>RMO?0:Math.floor(t*f);
/* a run of cells through points, w wide, with a dark line under it */
const run=(c,pts,P,cols,w=2)=>{for(const o of[1,0])for(let q=1;q<pts.length;q++){const[x0,y0]=pts[q-1],[x1,y1]=pts[q],n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))/P));for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(o)cell(c,x-P*(w/2+1),y-P*(w/2+1),P,K,w+2,w+2);else{cell(c,x-P*w/2,y-P*w/2,P,cols[1],w,w);cell(c,x-P*w/2,y-P*w/2,P,(q*3+i)%7===0?cols[2]:cols[0],Math.max(1,w-1),Math.max(1,w-1));}}}};
const flyTo=(A,x0,y0,x1,y1,T,up,d,end,dl=0)=>A.add({k:'fn',x:x0,y:y0,T:T+dl,dl,d:(c,q,g)=>{const u=cl((q.t-(q.dl||0))/T,0,1);d(c,x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(Math.PI*u)*up,g,u,q.t);},end});
const ringC=(c,x,y,r,P,f)=>{const n=Math.max(8,Math.round(6.283*r/P));for(let i=0;i<n;i++){const col=f(i,n);if(col)cell(c,x+Math.cos(i/n*6.283)*r-P/2,y+Math.sin(i/n*6.283)*r-P/2,P,col);}};

/* ---- The Twins: two Evil Cherries on one thorny stem, hooked over a fruit ---- */
const LEAF=`
...kkkkk..
.kkllggGk.
kllllggGGk
klggggggGk
.kgGGgGGk.
..kkkkkk..`,LFP={k:K,l:'#b6e36a',g:'#5f9e2e',G:'#2f6420'},CANDY=`
kkk....kkkkk....kkk
kppk.kkpwwppkk.kppk
kpPPkppwwpPPPPkpPPk
.kPPkpwwpPPwPPkPPk.
.kPDkpppPPwwPDkPDk.
kpPPkpPPPwwPPDkpPPk
kPDk.kkPPPPDkk.kPDk
kkk....kkkkk....kkk`,CNP={k:K,p:'#ff8ab8',P:'#e0457b',D:'#96204e',w:'#ffffff'},STM=['#6ea83a','#355f1c','#a8d85a'];
const stem=(c,a,b,f,P,t)=>{const p=[];let ax,ay;if(f){const R=f[2]+1.5*P,a0=Math.atan2(a[1]-f[1],a[0]-f[0]),b0=Math.atan2(b[1]-f[1],b[0]-f[0]);let d=b0-a0;while(d<0)d+=6.283;if(d>6.283)d-=6.283;if((a[0]<f[0])===(b[0]<f[0])){if(d>3.142)d-=6.283;}else if(a[0]>f[0])d-=6.283;p.push(a);for(let k=0;k<=12;k++){const v=a0+d*k/12;p.push([f[0]+Math.cos(v)*R,f[1]+Math.sin(v)*R]);}p.push(b);[ax,ay]=p[7];}
 else{const mx=(a[0]+b[0])/2,h=Math.min(a[1],b[1])-9*P;for(let k=0;k<=10;k++){const u=k/10;p.push([a[0]*(1-u)*(1-u)+2*mx*u*(1-u)+b[0]*u*u,a[1]*(1-u)*(1-u)+2*(h-6*P)*u*(1-u)+b[1]*u*u]);}[ax,ay]=p[5];}
 run(c,p,P,STM,2);
 /* thorns outward, then the knot and its leaf at the top */
 for(let k=2;k<p.length-2;k+=2){const[x,y]=p[k],cx=f?f[0]:ax,cy=f?f[1]:ay+20*P,d=Math.hypot(x-cx,y-cy)||1;cell(c,x+(x-cx)/d*2.4*P-P/2,y+(y-cy)/d*2.4*P-P/2,P,'#2a1a3a');cell(c,x+(x-cx)/d*1.6*P-P/2,y+(y-cy)/d*1.6*P-P/2,P,'#e8f0b0');}
 cell(c,ax-2*P,ay-2*P,P,K,4,4);cell(c,ax-P,ay-P,P,'#8a5a30',2,2);cell(c,ax-P,ay-P,P,'#c08a50');im(c,spr('twlf',LEAF,LFP),ax+2*P,ay-(2+(f?0:st(t,5)%2))*P,P,0,0,1);};
wrap('B_twins',{
 tick(s,g,dt){for(const q of s.wh||[])q.t+=dt;s.wh=(s.wh||[]).filter(q=>q.t<.45);if(s.cdT>0)s.cdT-=dt;},
 front(c,g,s,t){const P=g.P;c.save();c.globalAlpha=s.p;for(const q of s.l.tw||[])stem(c,q.a,q.b,q.f,P,t);
  /* a snapped stem: both halves whip back and curl */
  for(const q of s.wh||[]){const u=q.t/.45;for(const sd of[-1,1]){const x0=sd<0?q.x:q.x2,y0=sd<0?q.y:q.y2,p=[];for(let k=0;k<=5;k++){const v=k/5,a=-1.57+sd*(.4+u*2.4)*v;p.push([x0+Math.cos(a)*v*13*P*(1-u*.4),y0+Math.sin(a)*v*13*P*(1-u*.4)]);}if(u<.8||st(q.t,20)%2)run(c,p,P,STM,2);}}
  /* the sweet they fight over, tugged between the two mouths */
  if(s.cdT>0&&s.h&&s.dnt==null){const Q=fxBP(g),x=FXS.B_twins.x(g),k=st(s.cdT,11)%2?1:-1,rim=fxRim(g);im(c,spr('twcn',CANDY,CNP),x+k*2*Q,rim-7*Q,Q,k<0);}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P,Q=fxBP(g),x=FXS.B_twins.x(g),rim=fxRim(g);
  if(n==='twins'&&o.pr&&s.h){const h=s.h.find(h=>h.st!=='spit');if(h){const d=s.h.indexOf(h),sd=d?1:-1;h.st='spit';h.tm=0;h.tx=o.x;A.burst(x+sd*12*Q,rim-8*Q,['r','q','w','R'],9,{v:130,vy:-20,T:.4});}}
  if(n==='twcandy'){flyTo(A,o.x,o.y,x,rim-7*Q,.35,40*g.K,(c,X,Y,g2)=>im(c,spr('twcn',CANDY,CNP),X,Y,g2.P));s.cdT=1.3;s.snt=0;s.sn=5;for(let k=0;k<4;k++)glint(A,o.x+(k-1.5)*7*P,o.y-(k%2)*8*P,k*.06,'#ffd0e4');}
  if(n==='twhook'){for(let k=0;k<5;k++)A.add({k:'fn',x:o.x+(k-2)*4*P,y:o.y-o.r,vx:(k-2)*45,vy:-90-k%2*40,g:260,T:.8,fa:.7,d:(c,q,g2)=>{const P=g2.P,f=st(q.t,8)%2;cell(c,q.x-P,q.y-P,P,K,4,f?3:4);cell(c,q.x,q.y,P,'#8fd04a',2,f?1:2);}});if(!RMO)A.shakeJar(2*(g.K||1),.18);}
  if(n==='twsnap'){(s.wh=s.wh||[]).push({x:o.x,y:o.y,x2:o.x2,y2:o.y2,t:0});A.burst((o.x+o.x2)/2,Math.min(o.y,o.y2)-6*P,['#b6e36a','#5f9e2e','#e8f0b0'],14,{v:170,vy:-60,g:300,T:.6});if(s.h)for(const h of s.h)if(h.st==='idle'){h.st='rec';h.tm=0;}}
  if(n==='twseed')A.burst(o.x,o.y,['#8e1b3a','#e63946','#3a0c1c'],10,{v:120,vy:-60,g:300,T:.5});}});

/* ---- The Rot: spores jump from fruit to fruit, a Glowing fruit burns them off ---- */
const SPOR=`
..kkkk..
.kllggk.
klhlgggk
kllggGgk
kggGggGk
kgggGGGk
.kgGGGk.
..kkkk..`,SOP={k:'#1c2a10',h:'#f0ffc0',l:'#c0e060',g:'#7a9e30',G:'#48661c'};
const MUS=[`
.kkk.
krwRk
kkkkk`,`
..kkk..
.krwrk.
krrrrRk
.kkckk.
..kck..`,`
...kkk...
.kkrwwkk.
krrrwrrRk
kwwrrrRRk
kkrrRRRkk
..kkckk..
...kcsk..
...kcsk..
...kkkk..`],MUP={k:'#2a1a3a',r:'#a878e8',R:'#6a3ab0',w:'#f4e8ff',c:'#fff2d8',s:'#c8b08a'};
wrap('B_rot',{
 front(c,g,s,t){if(s.dnt!=null)return;const P=g.P;c.save();c.globalAlpha=s.p;
  /* the drop before it spreads: every mouldy fruit swells with spores */
  if(s.l.nx===1)for(const m of s.l.m||[])if(m.m>=1){const f=st(t,5)%4,r=m.r+(1+f)*P,n=Math.round(6.283*r/P);for(let i=0;i<n;i++){if((i+f*2)%(4+f)>1)continue;const a=i/n*6.283;cell(c,m.x+Math.cos(a)*r-P/2,m.y+Math.sin(a)*r-P/2,P,f<2?'#d8f080':'#8fb63a');if((i+f*2)%(4+f)===0&&f<3)cell(c,m.x+Math.cos(a)*(r-P)-P/2,m.y+Math.sin(a)*(r-P)-P/2,P,'#8fb63a');}
   for(let k=0;k<4;k++){const a=k*1.57+st(t,5)*.4,q=m.r+(6+((k*3+st(t,5))%4))*P;cell(c,m.x+Math.cos(a)*q-P/2,m.y+Math.sin(a)*q-P/2,P,'#48661c',2,2);cell(c,m.x+Math.cos(a)*q-P/2,m.y+Math.sin(a)*q-P/2,P,'#d8f080');}}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P,Q=fxBP(g);
  if(n==='ropick'){const x0=(s.cx!=null?s.cx:g.W/2)+(s.side?-6:6)*Q,y0=fxRim(g)-15*Q;s.pf=.7;flyTo(A,x0,y0,o.x,o.y,.4,50*g.K,(c,X,Y,g2,u,t2)=>{im(c,spr('rosp',SPOR,SOP),X,Y,Math.max(g2.P,Math.round(g2.P*1.6)),st(t2,10)%2);},A2=>A2.burst(o.x,o.y,['#c0e060','#7a9e30','#48661c'],18,{v:170,vy:-40,g:160,T:.8}));}
  if(n==='rosp'){/* a root of mould creeps across, then sprouts */const p=[],L=Math.hypot(o.tx-o.x,o.ty-o.y)||1,nx=-(o.ty-o.y)/L,ny=(o.tx-o.x)/L,N=9,sd=Math.random()*6;for(let k=0;k<=N;k++){const u=k/N,w=Math.sin(u*Math.PI)*Math.sin(u*7+sd)*3*P;p.push([o.x+(o.tx-o.x)*u+nx*w,o.y+(o.ty-o.y)*u+ny*w]);}A.add({k:'fn',x:o.x,y:o.y,T:1.2,fa:.75,d:(c,q,g2)=>{const P=g2.P,n2=Math.max(1,Math.min(N,Math.ceil(q.t/.3*N))),w=k=>3+(k%3===1?1:0);
    /* the root: fat, lit along its top, white hairs off both sides; then toadstools come up where it took */
    for(const o2 of[2,1,0])for(let k=1;k<=n2;k++){const[x0,y0]=p[k-1],[x1,y1]=p[k],m=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/P));for(let i=0;i<m;i++){const x=x0+(x1-x0)*i/m,y=y0+(y1-y0)*i/m,z=w(k);if(o2===2)cell(c,x-(z/2+1)*P,y-(z/2+1)*P,P,'#1c2a10',z+2,z+2);else if(o2===1)cell(c,x-z/2*P,y-z/2*P,P,'#7a9e30',z,z);else cell(c,x-z/2*P,y-z/2*P,P,i%3?'#c0e060':'#f0ffc0',z-1,1);}if(o2===0&&k%2){const d=Math.hypot(x1-x0,y1-y0)||1,ux=-(y1-y0)/d,uy=(x1-x0)/d;for(const sd of[-1,1])for(let e=3;e<6;e++)cell(c,x1+ux*sd*e*P-P/2,y1+uy*sd*e*P-P/2,P,e>4?'#8fb63a':'#e8f8b0');}}
    if(n2>=N)for(const k of[-1,1,0]){const v=q.t-.3-(k+1)*.09,z=v<0?0:v<.08?1:v<.16?2:3;if(z)im(c,spr('romu'+z,MUS[z-1],MUP),o.tx+k*o.tr*.42,o.ty-o.tr*(k?.12:.34),P,k<0,.5,1);}}});}
  if(n==='roovr'){A.burst(o.x,o.y,['#8a3b6b','#48661c','#c0e060'],16,{v:140,vy:-60,g:300,T:.7});for(let k=0;k<3;k++)A.add({k:'fn',x:o.x,y:o.y-o.r,T:1.6,fa:.8,d:(c,q,g2)=>{const P=g2.P,a=q.t*(5+k)+k*2.1,x=o.x+Math.cos(a)*(o.r*.7+k*3*P),y=o.y-o.r-4*P+Math.sin(a*1.7)*5*P;cell(c,x-P,y,P,'#1c1020',3,1);cell(c,x,y-P,P,st(q.t,16)%2?'#e8f0ff':'#8090b0');}});}
  if(n==='rocure'){/* light: long and short rays that step outward, flakes of mould blown off what it cured */
   A.add({k:'fn',x:o.x,y:o.y,T:.6,fa:.8,d:(c,q,g2)=>{const P=g2.P,k=Math.min(4,Math.floor(q.t/.12));for(let i=0;i<14;i++){const a=i/14*6.283,L=(i%2?5:9)-k,r0=o.r+(1+k*3)*P;for(let d=0;d<L;d++)cell(c,o.x+Math.cos(a)*(r0+d*P)-P/2,o.y+Math.sin(a)*(r0+d*P)-P/2,P,d<L*.35?'#ffffff':d<L*.7?'#fff29a':'#ffc93a',d<L*.5?2:1,d<L*.5?2:1);}}});
   for(const q of o.c)A.burst(q.x,q.y,['#7a9e30','#48661c','#c0e060'],12,{v:150,vy:-50,g:360,T:.8});for(const q of o.c)glint(A,q.x-q.r*.4,q.y-q.r*.4,.15,'#fffbe0');
   if(s.st==='idle'&&s.age>2){s.st='crouch';s.tm=.1;}}}});

/* ---- The Quarry: dynamite strapped to his rocks, split rocks, his nose for gold ---- */
const DYN=`
.kkkkkkkkkkk.
kwcSkwcSkwcSk
kqrRkqrRkqrRk
kqrRkqrRkqrRk
kyyYyyyYyyYok
kYYoYYYoYYYok
kqrRkqrRkqrRk
kqrRkqrRkqrRk
kqRRkqRRkqRRk
.kkkkkkkkkkk.`,DY1=`
.kkkkk.
kwcccSk
kqrrrRk
kyyYYok
kqrrrRk
kqrrRRk
.kkkkk.`,DYP={k:K,w:'#fff6e0',c:'#e8d0a8',S:'#b08a60',q:'#ff8a78',r:'#e63946',R:'#98203a',y:'#ffe27a',Y:'#d8941c',o:'#8a5a14'},NUG=`
..kkkkkkkkkkk..
.kwwwwwwwwwwwk.
kwwwwwkkkwwwwwk
kwwwkkhyykkwwwk
kwwkhhyyyyYkwwk
kwwkhyyyYyYkwwk
kwwkyyYyyYYkwwk
kwwwkkYYYkkwwsk
kwwwwwkkkwwwssk
.kwwwwwwwwwssk.
..kkkwwskkkkk..
....kwwk.......
....kwk........
.....k.........`,NGP={k:K,w:'#ffffff',s:'#c8c4d8',h:'#fff6c0',y:'#ffd43b',Y:'#d8941c'};
/* half a rock, w cells in radius: a round back with flat facets lit from the upper left, and a broken face, paler, with grit in it */
const HC={},half=R=>HC[R]||(HC[R]=(()=>{const W=R+4,H=2*R+3,m=new Map(),jag=j=>Math.round(2*Math.sin(j*.9)+1.4*Math.sin(j*2.3+1));for(let j=-R;j<=R;j++){const x1=Math.round(Math.sqrt(R*R+.5-j*j)),x0=jag(j)+1;for(let i=x0;i<=x1;i++){const u=i/R,v=j/R,f=v<-.45?0:u+v<.25?1:u-v>.75?3:v>.5?4:2;m.set(i+','+j,i<x0+2?(fhs(i,j)>.75?'#8f8aa0':'#dedae8'):fhs(i*3,j)>.93?'#544e62':['#c8c4d4','#b4aec0','#948ea2','#7a7488','#665f74'][f]);}}for(const k of[...m.keys()]){const[i,j]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!m.has((i+a)+','+(j+b)))m.set((i+a)+','+(j+b),K);}
 const cv=document.createElement('canvas');cv.width=W+4;cv.height=H;const x=cv.getContext('2d');for(const[k,v]of m){const[i,j]=k.split(',').map(Number);x.fillStyle=v;x.fillRect(i+4,j+R+1,1,1);}return cv;})());
const spark=(c,x,y,P,f)=>{const k=[2,3,1][f%3];for(let d=-k;d<=k;d++){cell(c,x+d*P,y,P,Math.abs(d)>1?'#ff922b':'#ffe27a');cell(c,x,y+d*P,P,Math.abs(d)>1?'#ff922b':'#ffe27a');}if(f%3!==2)for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]])cell(c,x+a*P*(1+f%2),y+b*P*(1+f%2),P,'#ffb03b');cell(c,x,y,P,'#ffffff');};
wrap('B_stone',{
 tick(s,g,dt){if(s.psT>0)s.psT-=dt;const n=(s.l.gd||[]).length;if(n&&!s.gd0)s.gbT=2.2;s.gd0=n;if(s.gbT>0)s.gbT-=dt;s.glT=(s.glT||0)+dt;},
 bg(c,g,s,t){if(!(s.gbT>0)||s.dnt!=null)return;const o=FXS.B_stone.geo(g),Q=o.Q,u=s.gbT,k=u>2.05?1:0;c.save();c.globalAlpha=s.p*(u<.2?.5:1);im(c,spr('qrng',NUG,NGP),o.x0+(o.fx-7)*Q,o.rim-(o.ej+32-k*2)*Q,Q,1,.5,1);c.restore();},
 front(c,g,s,t){if(s.dnt!=null)return;const P=g.P;c.save();c.globalAlpha=s.p;
  for(const q of s.l.fz||[]){const big=q.r>8*P,cv=big?spr('qrdy',DYN,DYP):spr('qrd1',DY1,DYP),h=cv.height,f=st(t,q.n<2?16:9),bl=q.n<2&&st(t,8)%2;im(c,cv,q.x,q.y,P);
   if(bl){c.globalAlpha=s.p*.45;cell(c,q.x-Math.floor(cv.width/2-1)*P,q.y-Math.floor(h/2-1)*P,P,'#ffffff',cv.width-2,h-2);c.globalAlpha=s.p;}
   /* the fuse burns down a turn each drop */
   const L=q.n*3+1,p=[];for(let k=0;k<=L;k++)p.push([q.x+Math.round(Math.sin(k*.55)*2.4)*P,q.y-(h/2+k*.8)*P]);run(c,p,P,['#e8d0a8','#a07848','#fff6e0'],1);const e=p[p.length-1];spark(c,e[0],e[1],P,f);}
  /* a Magnet hauls rocks: arcs of pull on the rock's near side */
  for(const q of s.l.mg||[]){const a=Math.atan2(q.my-q.y,q.mx-q.x),f=st(t,8)%4;for(let k=0;k<2;k++){const r=q.r+(2+((f+k*2)%4)*2)*P;for(let v=-.55;v<=.56;v+=P/r)cell(c,q.x+Math.cos(a+v)*r-P/2,q.y+Math.sin(a+v)*r-P/2,P,k?'#4cc9f0':'#e63946',2,2);}}
  c.restore();
  if(s.glT>1.3){s.glT=0;s.gl2=1;}},
 ev(s,n,o,A,g){const P=g.P;
  if(n==='qrlit'){s.ps='yank';s.psT=.5;}
  if(n==='qrblast'){addBoom(A,o.x,o.y,o.r*1.7);for(let k=0;k<9;k++){const a=k/9*6.283;A.add({k:'fn',x:o.x,y:o.y,vx:Math.cos(a)*230,vy:Math.sin(a)*230-90,g:800,T:.9,fa:.7,d:(c,q,g2)=>{const P=g2.P,z=k%3?2:3;cell(c,q.x-P,q.y-P,P,K,z+2,z+2);cell(c,q.x,q.y,P,'#7a7488',z,z);cell(c,q.x,q.y,P,'#c8c4d4',z-1,1);}});}if(!RMO)A.shakeJar(5*(g.K||1),.4);s.ps='stomp';s.psT=.9;}
  if(n==='qrout'){for(let k=0;k<5;k++)A.add({k:'fn',x:o.x+(k-2)*2*P,y:o.y-o.r*.4,vx:(k-2)*12,vy:-46-k%2*16,T:.9+k*.06,dl:k*.05,fa:.6,d:(c,q,g2)=>{const P=g2.P,r=1+Math.floor((q.t-(q.dl||0))*3.4);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+.5)cell(c,q.x+i*P,q.y+j*P,P,j<0&&i<=0?'#ffffff':j>r*.4?'#9a94a8':'#d0ccdc');}});
   A.add({k:'fn',x:o.x,y:o.y,vx:70,vy:-190,g:760,T:.9,fa:.7,d:(c,q,g2)=>im(c,o.r>8*P?spr('qrdy',DYN,DYP):spr('qrd1',DY1,DYP),q.x,q.y,g2.P)});s.ps='rage';s.psT=1;}
  if(n==='qrsplit'){for(let k=0;k<2;k++)addBolt(A,jag(o.mx,o.my,o.x,o.y,P),k*.06);A.burst(o.x,o.y,['#ffffff','#5fd0ff','#c8c4d4'],14,{v:190,T:.5});for(const sd of[-1,1])A.add({k:'fn',x:o.x+sd*o.r*.4,y:o.y,vx:sd*120,vy:-110,g:700,T:.42,fa:.25,d:(c,q,g2)=>im(c,half(Math.max(5,Math.round(o.r/g2.P)-1)),q.x+sd*o.r*.2,q.y,g2.P,sd<0)});s.ps='shock';s.psT=.9;}}});

/* ---- The Storm: a cloud of its own gathers over your highest fruit, then his bolt ---- */
const CLD=`
.......kkkkk.........
.....kkhhhLLkkkk.....
....khhhLLLLkhhLk....
..kkkhLLLMMLLLLMMkk..
.khhLLLLMMMMLLMMMMMk.
khhLLLMMMMMMMMMMDDDDk
khLLMMMMDDMMMMDDDDDDk
kLMMMDDDDDDMDDDDDDDDk
.kDDDDDDDDDDDDDDDDkk.
..kkkkkkkkkkkkkkkk...`,CDP={k:'#10131f',h:'#aab8dc',L:'#7486b4',M:'#46547e',D:'#2b3455'},DROP=`
..k..
.kwk.
kwbbk
kbbBk
kbBBk
.kkk.`,DRP={k:'#123a6a',w:'#e8f8ff',b:'#5fb8ff',B:'#2a78d0'},SPRT=`
.kkkk.kkkk.
klllgkgGGGk
klgggkgggGk
.kkggkggkk.
...kkgkk...
....kgk....
....kGk....`;
const PIP=`
..kkkkk
.kwwyk.
.kwyk..
kwyykk.
kkkyyk.
..kyk..
.kyk...
.kk....`,PIPP={k:K,w:'#ffffff',y:'#ffd23f'};
const pip=(c,x,y,P,n)=>{/* a small bolt a drop left */for(let k=0;k<n;k++)im(c,spr('smpi',PIP,PIPP),x+(k-(n-1)/2)*7*P,y,P);};
wrap('B_storm',{
 tick(s,g,dt){for(const q of s.mlt||[])q.t+=dt;s.mlt=(s.mlt||[]).filter(q=>q.t<1.4);s.mkA=s.l.mk?Math.min(1,(s.mkA||0)+dt*3):0;},
 front(c,g,s,t){if(s.dnt!=null)return;const P=g.P;c.save();c.globalAlpha=s.p;
  const M=s.l.mk;if(M){const f=st(t,7),yC=M.y-M.r-(9+Math.round((1-s.mkA)*10))*P,p=[];ringC(c,M.x,M.y,M.r+2*P,P,(i)=>(i+f)%5<2?'#ffffff':(i+f)%5<3?'#7fe8ff':0);
   if(f%3===0){const x=M.x+((f%4)-1.5)*3*P;bolt(c,jag(x,yC+2*P,M.x,M.y-M.r,P),P,1);}im(c,spr('smcl',CLD,CDP),M.x,yC,P,f%2,.5,1);if(f%3===1)for(const i of[-6,0,5])cell(c,M.x+i*P,yC-3*P,P,'#ffe46a',2,1);}
  for(const q of s.l.zp||[]){const f=st(t+q.x*.01,9);for(let k=0;k<3;k++){const a=k*2.09+(f%6)*.35,p=[];for(let i=0;i<=4;i++){const v=a+i*.22,r=q.r+(i%2?2.5:-.5)*P;p.push([q.x+Math.cos(v)*r,q.y+Math.sin(v)*r]);}bolt(c,p,P,1);}pip(c,q.x,q.y-q.r*.1,P,q.t);}
  for(const q of s.mlt||[]){const u=q.t/1.4;for(let k=0;k<7;k++){const d=(k*.37+u*1.2)%1,x=q.x+Math.sin(k*2.3+u*5)*q.r*(.4+u),y=q.y+q.r*.3+d*22*P;if(y>g.bot-P)continue;cell(c,x,y,P,k%2?'#ff8ab8':'#e0457b',k%3?2:1,k%3?2:1);}}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P,Q=fxBP(g),strike=(x,y)=>{s.sc=.6;s.bt=.32;s.fl=.12;s.th=.7;s.bx=x;s.by=y;};
  if(n==='smhit'){strike(o.x,o.y-o.r*.4);for(let k=0;k<5;k++){const a=k*1.26+.3;addBolt(A,jag(o.x,o.y,o.x+Math.cos(a)*o.r*2,o.y+Math.sin(a)*o.r*2,P),.05+k*.03);}A.burst(o.x,o.y,['#ffffff','#7fe8ff','#ffe46a'],22,{v:260,T:.6});if(!RMO)A.shakeJar(4*(g.K||1),.3);}
  if(n==='smmiss'){const sd=Math.random()<.5?-1:1,x=sd<0?g.L+3*P:g.R-3*P,y=g.top+(g.bot-g.top)*.12;strike(x,y);A.burst(x,y,['#ffffff','#7fe8ff'],12,{v:170,T:.45});}
  if(n==='smcall'){strike(o.x,o.y-o.r*.5);for(let k=0;k<4;k++){const a=k*1.57+.5;addBolt(A,jag(o.x,o.y,o.x+Math.cos(a)*o.r*2.1,o.y+Math.sin(a)*o.r*2.1,P),.04*k);}}
  if(n==='smsoak'){for(let k=0;k<14;k++){const sd=k%2?1:-1,x0=o.x+sd*(20+k*7)*g.K,y0=Math.max(o.wy,o.y-20)+(k%4)*9*g.K;flyTo(A,x0,y0,o.x,o.y,.45,12*g.K,(c,X,Y,g2)=>{im(c,spr('smdr',DROP,DRP),X,Y,g2.P);},null,k*.03);}
   A.add({k:'fn',x:o.x,y:o.y-o.r,T:1.3,fa:.8,d:(c,q,g2)=>{const h=Math.min(1,q.t/.3);const f=o.f&&!o.f.dead?o.f:o,y=f.y-o.r+g2.P;c.save();c.beginPath();c.rect(f.x-8*g2.P,y-9*g2.P*h,16*g2.P,9*g2.P*h);c.clip();im(c,spr('smsp',SPRT,LFP),f.x,y,g2.P,0,.5,1);c.restore();}});}
  if(n==='smmelt'){(s.mlt=s.mlt||[]).push({x:o.x,y:o.y,r:o.r,t:0});A.burst(o.x,o.y,['#ff8ab8','#e0457b','#ffffff'],12,{v:90,vy:-30,g:120,T:.7});}}});

/* ---- The Gambler: he shows a bad spin early, takes your coin, bites your gold, and his siren goes off when you cheat ---- */
const SIR=`
....kkkkk....
..kkwqrrRkk..
.kwqqrrrrRRk.
.kwqrrrrrRRk.
kwqrrrrrrRRRk
kqqrrrrrRRRDk
kqrrrrrrRRRDk
kkkkkkkkkkkkk
kwcccSSSSSDDk
kcccSSSSSDDDk
kkkkkkkkkkkkk`,SRP={k:K,w:'#ffffff',q:'#ff9a90',r:'#ff4d5e',R:'#b81e3c',D:'#5e1028',c:'#c8c8dc',S:'#8a8aa4'};
const LMP=`
..kkkk..
.kwqqrk.
kwwqqrrk
kwqqqrrk
kqqqrrdk
kqqrrrdk
.krrddk.
..kkkk..`,LP1={k:K,w:'#ffffff',q:'#ffb0a0',r:'#ff4d5e',d:'#b81e3c'},LP0={k:K,w:'#b05868',q:'#7a2238',r:'#5e1028',d:'#3a081a'},LPG={k:K,w:'#ffffff',q:'#c8ffc0',r:'#4ecb5e',d:'#23803a'};
const NUGG=`
..kkkk...
.khhyyk..
khwyyyYk.
khyyYyyok
kyyYyyook
.kyyooook
..kkkkkk.`,NUP={k:K,w:'#ffffff',h:'#fff0a0',y:'#ffd43b',Y:'#f0b020',o:'#b87410'};
const gmAt=(s,g)=>{const F=FXS.B_gamble,p=F.pose(s,g,s.age||0);return{Q:p.Q,x:p.x0,rim:p.rim,mx:p.x0,my:p.rim-(15-p.dy)*p.Q,dy:p.dy};};
wrap('B_gamble',{
 tick(s,g,dt){if(s.srT>0)s.srT-=dt;if(s.ss&&s.ss.h){if(s.l.wn)s.ss.t=Math.min(s.ss.t,2.4);else if(s.l.dg)s.ss.t=Math.min(s.ss.t,2.4);}},
 front(c,g,s,t){if(s.dnt!=null||!(s.rs>.9)||!g)return;const a=gmAt(s,g),Q=a.Q;c.save();c.globalAlpha=s.p;
  if(s.srT>0){const y=a.rim-(39-a.dy)*Q,f=st(t,9)%4,k=s.srT>1.5?Math.round((s.srT-1.5)*12):0;for(const e of[-1,1]){const X=a.x+e*27*Q;im(c,spr('gmsi',SIR,SRP),X,y+k*Q,Q,e>0,.5,1);for(let q=0;q<5;q++){const an=-Math.PI*(.12+q*.19),L=(f+q)%2?5:3;for(let d=0;d<L;d++)cell(c,X+Math.cos(an)*(9+d)*Q,y+(k-5)*Q+Math.sin(an)*(9+d)*Q,Q,d<2?'#ffffff':'#ff4d5e');}}}
  /* no wins next spin: his 777 is struck out */
  if(s.l.xw&&!s.ss){const y=a.rim-(53-a.dy)*Q;run(c,[[a.x-18*Q,y+4*Q],[a.x,y],[a.x+18*Q,y-4*Q]],Q,['#ff4d5e','#b81e3c','#ffb0a0'],3);}
  if(s.l.co){const X=a.x-48*Q,y=a.rim-(3-a.dy)*Q;fxCoin(c,X,y-(st(t,3)%2)*Q,Q,[4,3,1,3][st(t,3)%4],0,4);}
  /* a bad result is coming: a red ring of warning lights over the held fruit's side of the rim, one lit a drop left; it goes out once dodged */
  if(s.l.wn||s.l.dg){const n=s.l.nb,y=a.rim-(4-a.dy)*Q;for(let k=0;k<2;k++){const on=s.l.dg||k<n&&(st(t,n<2?9:4)%2||n>1&&k===0);im(c,spr(s.l.dg?'gmlg':on?'gml1':'gml0',LMP,s.l.dg?LPG:on?LP1:LP0),a.x+(k?21:-21)*Q,y,Q);}}
  c.restore();},
 ev(s,n,o,A,g){if(!g)return;const a=gmAt(s,g),Q=a.Q,P=g.P,coin=(c,X,Y,g2,t2,z=.7)=>fxCoin(c,X,Y,fxBP(g2)*z,[3,2,1,2][st(t2,14)%4],0,3);
  if(n==='gmwarn'){s.ss={t:.3,k:o.k,bad:1,h:1};s.yk=.55;s.sp=0;}
  if(n==='slot'&&s.ss)s.ss.h=0;
  if(n==='gmdodge'){flyTo(A,o.x,o.y,a.mx,a.my,.3,30*g.K,(c,X,Y,g2)=>{const P=g2.P;for(let d=-3;d<=3;d++){cell(c,X+d*P,Y,P,Math.abs(d)>1?'#8fe060':'#ffffff');cell(c,X,Y+d*P,P,Math.abs(d)>1?'#8fe060':'#ffffff');}},A2=>{A2.burst(a.mx,a.my,['#c8ffc0','#8fe060','#ffffff','#c8c8dc'],18,{v:210,vy:-60,g:400,T:.6});if(!RMO)A2.shakeJar(2.5*(g.K||1),.2);});if(s.ss)s.ss.bad=0;}
  if(n==='gmcoin')flyTo(A,o.x,o.y,a.x-48*Q,a.rim-(4-a.dy)*Q,.5,60*g.K,(c,X,Y,g2,u,t2)=>coin(c,X,Y,g2,t2),A2=>{A2.burst(a.x-48*Q,a.rim-(4-a.dy)*Q,['#ffd43b','#fff6c0','#ffffff'],12,{v:120,T:.4});glint(A2,a.x-48*Q,a.rim-(8-a.dy)*Q,0);});
  if(n==='gmagain'){s.yk=.55;for(let k=0;k<5;k++)glint(A,a.mx+(k-2)*7*Q,a.my-(k%2)*5*Q,k*.06,'#c8ffc0');}
  if(n==='gmgold'){for(let k=0;k<5;k++)flyTo(A,o.x+(k-2)*3*P,o.y,a.mx+(k-2)*3*Q,a.my,.45,50*g.K,(c,X,Y,g2,u,t2)=>im(c,spr('gmnu',NUGG,NUP),X,Y,g2.P,st(t2,8)%2),k===4?A2=>A2.burst(a.mx,a.my,['#ffd43b','#e09600','#fff6c0'],16,{v:160,vy:-60,g:400,T:.6}):null,k*.05);}
  if(n==='gmcheat')s.srT=1.7;
  if(n==='slotd'&&o.k==='miss'){A.burst(a.mx,a.my,['#c8c8dc','#8a8aa4','#ffd43b'],20,{v:200,vy:-80,g:500,T:.8});for(let k=0;k<4;k++)A.add({k:'fn',x:a.mx+(k-1.5)*6*Q,y:a.my-4*Q,vx:(k-1.5)*20,vy:-40,T:.9,dl:k*.08,fa:.4,d:(c,q,g2)=>{const Q=fxBP(g2),r=1+Math.floor((q.t-(q.dl||0))*3);for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&by(i,j)<.8)cell(c,q.x+i*Q,q.y+j*Q,Q,j<0?'#ffffff':'#b0aac0');}});if(s.ss)s.ss=null;}}});

/* ---- The Wilt: a pillar of fire down through the pile, a parasol, a lens, dried fruit ---- */
const PAR=`
..........k..........
.........kyk.........
......kkkkykkkk......
....kktttcccTttkk....
...ktttccccccTttTk...
..ktttcccccccCTttTk..
.ktttccccccccCCtttTk.
.kttcccccccccCCCttTk.
ktttcccccccccCCCtttTk
kttkcccckccckCCCkttTk
kTk.kCCk.kCk.kCk.kTTk
.k...kk...k...k...kk.`,PRP={k:K,y:'#ffd43b',t:'#35c2b4',T:'#1c6e74',c:'#fff6e0',C:'#d8c4a0'};
const pillar=(c,x,y0,y1,P,w,t)=>{const f=st(t,16),cols=['#d6262a','#ff922b','#ffe066','#ffffff'];for(let y=y0,j=0;y<y1;y+=2*P,j++){const h=Math.min(2,(y1-y)/P),w0=w+Math.round(fhs(j,f)*2);for(let k=0;k<4;k++){const q=Math.max(1,w0-k*2-(k===3?1:0));if(k&&w0-k*2<1)break;cell(c,x-q*P,y,P,cols[k],q*2,h);}}};
wrap('B_wilt',{
 tick(s,g,dt){if(s.fl2>0)s.fl2-=dt;for(const q of s.lns||[])q.t+=dt;s.lns=(s.lns||[]).filter(q=>q.t<.6);if(!(s.bm>0))s.cx2=null;},
 back(c,g,s,t){/* scorched floor under the last pillar */if(s.dnt!=null||!(s.fl2>0))return;const P=g.P,w=Math.round(12*Math.min(1,s.fl2/1.2));for(let i=-w;i<=w;i++){const h=1+Math.round((1-Math.abs(i)/w)*2+fhs(i,3));cell(c,s.fx2+i*P,g.bot-h*P,P,Math.abs(i)<w*.4&&s.fl2>1.4?'#ff922b':'#5a2408',1,h);}},
 front(c,g,s,t){if(s.dnt!=null)return;const l=s.l,P=g.P;c.save();c.globalAlpha=s.p;
  if(l.cn&&l.n===1&&l.tg&&!(s.bm>0)&&s.age>1&&!(l.pa&&l.pa.length)){/* the drop before: a line of embers down the column he will burn, and a mark on each fruit in it */
   const f=st(t,8),x=l.tg.x;for(let y=fxRim(g)+2*P,j=0;y<g.bot-P;y+=P,j++){if((j+f)%6>2)continue;cell(c,x,y,P,K,2,1);cell(c,x-P,y,P,(j+f)%6?'#ff922b':'#ffe066',2,1);}
   for(const q of l.cn)for(const[a,b]of[[1,0],[-1,0]])for(let e=0;e<3;e++){cell(c,q.x+a*(q.r+(1+e)*P)-P/2,q.y-e*P,P,K,2,2+e*2);cell(c,q.x+a*(q.r+(1+e)*P)-P/2,q.y-e*P,P,e?'#ffe066':'#d6262a',1,1+e*2);}}
  for(const q of l.pa||[])im(c,spr('wipa',PAR,PRP),q.x,q.y-q.r*.72+(st(t,2)%2?P:0),Math.max(P,Math.round(q.r*2.3/21)),0,.5,1);
  if(s.bm>0&&s.cx2!=null){const u=.62-s.bm,e=cl((u-.06)/.1,0,1),w=s.bm<.15?Math.max(1,Math.round(5*s.bm/.15)):5,y0=fxRim(g)-P;if(e>0){pillar(c,s.cx2,y0,y0+(g.bot-y0)*e,P,w,t);if(e>=1)for(let k=0;k<7;k++){const a=-Math.PI*(k+.5)/7,r=(6+(k+st(t,14))%3*2)*P;for(let d=3;d<r/P;d+=1)cell(c,s.cx2+Math.cos(a)*d*P,g.bot-P+Math.sin(a)*d*P*.7,P,d<5?'#ffffff':d<7?'#ffe066':'#ff922b');}}}
  /* a lens: the light comes in on one side and fans out onto what it touches */
  for(const q of s.lns||[]){const k=q.t>.45?1:2;for(const[x,y]of q.q){const n=Math.ceil(Math.hypot(x-q.x,y-q.y)/P);for(let i=0;i<=n;i++){const v=i/n;cell(c,q.x+(x-q.x)*v-P,q.y+(y-q.y)*v-P,P,'#ff922b',k+1,k+1);}for(let i=0;i<=n;i++){const v=i/n;cell(c,q.x+(x-q.x)*v,q.y+(y-q.y)*v,P,v>.8?'#ffe066':'#ffffff',k-1||1,k-1||1);}}ringC(c,q.x,q.y,q.r,P,i=>i%4<2?'#ffffff':'#ffe066');}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P;
  if(n==='wilt'){if(o.col){s.bf=null;s.cx2=o.x;s.bx=o.x;s.by=fxRim(g)-2*P;s.fx2=o.x;s.fl2=4;for(const q of o.n)A.burst(q.x,q.y,['#ff922b','#ffe066','#5a2408'],9,{v:140,vy:-40,g:200,T:.6});if(!RMO)A.shakeJar(3*(g.K||1),.35);}else s.cx2=null;}
  if(n==='wipar'){s.bm=.62;s.lf=0;s.bf=null;s.bx=o.x;s.by=o.y-o.r*1.5;s.br=o.r;s.cx2=null;A.add({k:'fn',x:o.x,y:o.y-o.r*.7,vx:60,vy:-150,g:240,T:1.2,fa:.75,d:(c,q,g2)=>im(c,spr('wipa',PAR,PRP),q.x,q.y,Math.max(g2.P,Math.round(o.r*2.3/21)),st(q.t,5)%2,.5,1)});A.burst(o.x,o.y-o.r,['#35c2b4','#fff6e0','#ffe066'],16,{v:190,vy:-60,g:260,T:.7});}
  if(n==='wilens')(s.lns=s.lns||[]).push({x:o.x,y:o.y,r:o.r,q:o.q.map(q=>[q.x,q.y]),t:0});
  if(n==='wiovr'){A.burst(o.x,o.y,['#a5672a','#5a2408','#e0b070'],14,{v:90,vy:-30,g:220,T:.8});for(let k=0;k<3;k++)A.add({k:'fn',x:o.x+(k-1)*o.r*.6,y:o.y-o.r*.6,vy:-34,T:.9,dl:k*.1,fa:.4,d:(c,q,g2)=>{const P=g2.P,u=q.t-(q.dl||0);for(let j=0;j<7;j++)cell(c,q.x+Math.round(Math.sin(j*.9+u*7)*1.6)*P,q.y-j*P,P,j<3?'#ffffff':'#ffe9c0',j<3?2:1,1);}});}}});
})();
