/* ---------- boss-react4.js (27 Dec 2026, v1.242): how fruit variants set the fourth five bosses off, and their new phase 2 moves (The Swarm, The Taxman, The Pruner, The Thief, The Auditor).
 The rules are in engine.js (one block before mlTick: b4*, sw*, tx*, pr*, th*, au*). This file draws them with the kit of boss-react.js (BRX): in the jar on the charm grid (g.P), on a boss on its own grid. ---------- */
(()=>{
const{K,by,cl,spr,im,cell,jag,addBolt,glint,wrap}=BRX,st=(t,f)=>RMO?0:Math.floor(t*f);
const flyTo=(A,x0,y0,x1,y1,T,up,d,end,dl=0)=>A.add({k:'fn',x:x0,y:y0,T:T+dl,dl,d:(c,q,g)=>{const u=cl((q.t-(q.dl||0))/T,0,1);d(c,x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(Math.PI*u)*up,g,u,q.t);},end});
const ringC=(c,x,y,r,P,f)=>{const n=Math.max(8,Math.round(6.283*r/P));for(let i=0;i<n;i++){const col=f(i,n);if(col)cell(c,x+Math.cos(i/n*6.283)*r-P/2,y+Math.sin(i/n*6.283)*r-P/2,P,col);}};
/* one block with a dark line round it, and a row of them: a block for each drop left */
const pip=(c,x,y,P,col,z=2)=>{cell(c,x-(z/2+1)*P,y-z/2*P,P,K,z+2,z);cell(c,x-z/2*P,y-(z/2+1)*P,P,K,z,z+2);cell(c,x-z/2*P,y-z/2*P,P,col,z,z);cell(c,x-z/2*P,y-z/2*P,P,'#ffffff');},pips=(c,x,y,P,n,col)=>{for(let k=0;k<n;k++)pip(c,x+(k-(n-1)/2)*5*P,y,P,col,3);};
/* small letters, 3 by 5 */
const GL={A:['.#.','#.#','###','#.#','#.#'],D:['##.','#.#','#.#','#.#','##.'],E:['###','#..','##.','#..','###'],I:['###','.#.','.#.','.#.','###'],L:['#..','#..','#..','#..','###'],O:['###','#.#','#.#','#.#','###'],K:['#.#','#.#','##.','#.#','#.#'],P:['##.','#.#','##.','#..','#..'],T:['###','.#.','.#.','.#.','.#.'],'5':['###','#..','##.','..#','##.'],'%':['#.#','..#','.#.','#..','#.#'],'-':['...','...','###','...','...'],'3':['##.','..#','.#.','..#','##.']};
const txt=(c,s,x,y,P,col)=>{const w=s.length*4-1;for(let n=0;n<s.length;n++)GL[s[n]].forEach((r,j)=>{for(let i=0;i<3;i++)if(r[i]==='#')cell(c,x+(n*4+i-w/2)*P,y+(j-2.5)*P,P,col);});};
/* a rubber stamp's print: a frame with letters in it, w cells wide */
const PRC={},print=(c,s,x,y,P,col)=>{const w=s.length*4+5,v=PRC[s+col]||(PRC[s+col]=(()=>{const v=document.createElement('canvas');v.width=w+2;v.height=13;const q=v.getContext('2d'),r=(x,y,w,h,f)=>{q.fillStyle=f;q.fillRect(x,y,w,h);};r(0,1,w+2,11,K);r(1,0,w,13,K);r(1,1,w,11,'#fff6e0');r(1,11,w,1,'#d8c8a4');r(2,1,w-2,1,col);r(2,11,w-2,1,col);r(1,2,1,9,col);r(w,2,1,9,col);for(let n=0;n<s.length;n++)GL[s[n]].forEach((l,j)=>{for(let i=0;i<3;i++)if(l[i]==='#')r(4+n*4+i,4+j,1,1,col);});return v;})());im(c,v,x,y,P);};
/* the wooden stamp that comes down on a thing, and leaves the print (p) for a while */
const STMP=`
....kkkkk....
...khhwwNk...
...khwwwNk...
...kwwwNNk...
....kwNNk....
.....kNk.....
.....khk.....
....khwNk....
..kkhwwwNkk..
.khhwwwwwNNk.
kkkkkkkkkkkkk
krrRRRRRRRddk
.kkkkkkkkkkk.`,STP={k:'#2a1420',h:'#e8b878',w:'#c08a4c',N:'#7a4c24',r:'#ff7a7a',R:'#e0303c',d:'#8a1424'};
const stamp=(A,x,y,s,z,col,end)=>A.add({k:'fn',x,y,T:1.5,fa:.8,ly:1,d:(c,q,g)=>{const P=g.P,t=q.t,v=spr('b4stm',STMP,STP),d=t<.14?(1-t/.14)*34:t<.26?0:Math.pow((t-.26)/.24,1.5)*46;if(t>=.14)print(c,s,x,y,P*z,col);if(t<.5){c.save();c.globalAlpha*=t>.38?Math.max(0,1-(t-.38)/.12):1;im(c,v,x,y-(2+d)*P,P*z,0,.5,1);c.restore();}if(t>=.14&&!q.hit){q.hit=1;if(end)end();}}});
/* the Next box and a charm's slot, in the scene's own units: upright on the canvas, sideways where the side panels are */
const domPos=(g,e,fx0,fy0,ux=.5)=>{let x=fx0,y=fy0;if(typeof G!=='undefined'&&G.wd&&e){let a=e.offsetWidth*ux,b=e.offsetHeight/2;for(let n=e;n&&n.id!=='app';n=n.offsetParent){a+=n.offsetLeft;b+=n.offsetTop;}x=(a-G.vox)/G.vk;y=(b-G.voy)/G.vk;}return g.sw?g.sw(x,y):[x,y];},nxPos=g=>domPos(g,G.wd&&WDE&&WDE.wdN1,g.W-46,64),chPos=(g,k)=>domPos(g,G.wd&&WDE&&WDE.wdC,28+k*38,24,.12+k*.19);

/* ---- The Swarm: eggs laid on a fruit, a bug zapper, sweets that breed them, an Overripe eaten smaller ---- */
const EGP={k:'#4a3418',w:'#fffdf0',c:'#f3e6b0',C:'#d9c07c',i:'#a98848',r:'#e63946',d:'#241018',y:'#ffd43b',g:'#8a9a50'};
const EG=[`
..kkk..
.kwwck.
kwwcccK
kwcccCk
kcccCCk
kccCCik
.kCCik.
..kkk..`,`
..kkk..
.kwkck.
kwkcccK
kkcckCk
kckkCkk
kccCCik
.kCCik.
..kkk..`,`
.k...k.
kwk.kck
kckdkCk
.kdddk.
kdrdrdk
kcdddCk
.kCCik.
..kkk..`].map(s=>s.replace(/K/g,'k'));
/* where the eggs sit on a fruit of R cells: rows over its top half, back to front */
const EGS={},eggs=R=>EGS[R]||(EGS[R]=(()=>{const a=[];for(const[r,n,o]of[[.92,Math.max(3,Math.round(R/4.2)),0],[.55,Math.max(2,Math.round(R/6)),.5],[.18,Math.max(1,Math.round(R/11)),0]])for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0,an=-1.571+u*(r>.9?1.15:r>.5?.95:.5);a.push([Math.round(Math.cos(an)*r*R*1.02),Math.round(Math.sin(an)*r*R),(i*7+Math.round(r*10))%5]);}return a;})());
const ZAP=`
.......kkk.......
......k...k......
......k...k......
.......kkk.......
...kkkkkkkkkkk...
..kwwssSSSSSDDk..
.kwwsssSSSSSSDDk.
kkkkkkkkkkkkkkkkk
.kDkVVkVVVkvvkDk.
.kskVVkVVVkvvkDk.
.kskVVkVVVkvvkDk.
.kkkkkkkkkkkkkkk.
.kskVVkVVVkvvkDk.
.kskVVkVVVkvvkDk.
.kskVVkVVVkvvkDk.
.kkkkkkkkkkkkkkk.
.kskVVkVVVkvvkDk.
.kskVVkVVVkvvkDk.
.kDkVVkVVVkvvkDk.
kkkkkkkkkkkkkkkkk
.kwssSSSSSSSDDDk.
..kkkkkkkkkkkkk..
....kDDDDDDDk....
.....kkkkkkk.....`,ZP=on=>({k:'#1c1830',w:'#dfe6f2',s:'#a4aec4',S:'#6f7a94',D:'#474f68',V:on?'#ffffff':'#b48cff',v:on?'#c8b0ff':'#7a4ce0'});
const zpAt=(s,g)=>{const P=fxBP(g),x=g.L+(g.R-g.L)*.8,u=cl(Math.min((2.8-(s.zp||0))/.3,(s.zp||0)/.25),0,1),y=fxRim(g)-(50+(1-u)*(1-u)*70)*P;return{P,x,y:y+12*P,top:y};};
wrap('B_swarm',{
 tick(s,g,dt,A){if(s.zp>0){s.zp-=dt;const q=zpAt(s,g);s.zk=(s.zk||0)-dt;if(s.zp<2.4&&s.zp>.35&&s.zk<=0&&s.g){s.zk=.1;let b=null,d=1e9;for(const e of s.g){const v=Math.hypot(e.x-q.x,e.y-q.y);if(v<d){d=v;b=e;}}if(b){s.zf=.07;addBolt(A,jag(b.x,b.y,q.x+(Math.random()-.5)*8*q.P,q.y,g.P));A.burst(b.x,b.y,['#ffffff','#c8b0ff','#1c1830'],4,{v:80,vy:20,g:300,T:.5});s.g.splice(s.g.indexOf(b),1);}}if(s.zf>0)s.zf-=dt;
   if(s.g&&s.zp>.3)for(const e of s.g){const dx=q.x-e.x,dy=q.y-e.y,d=Math.hypot(dx,dy)||1;e.vx+=dx/d*1500*(g.K||1)*dt;e.vy+=dy/d*1500*(g.K||1)*dt;}}},
 top(c,g,s,t){if(s.dnt!=null)return;const P=g.P;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  /* the eggs: a sticky web under them, more of them cracked as the drops run out, all of them hatching at one */
  for(const f of s.l.eg||[]){const R=Math.round(f.r/P),E=eggs(R),hot=f.n<=1;ringC(c,f.x,f.y,f.r+2*P,P,()=>K);ringC(c,f.x,f.y,f.r+P,P,i=>(i+st(t,8))%6<3?(hot?'#ff4d5e':'#f3e6b0'):(hot?'#a01830':'#a98848'));
   for(let i=-R;i<=R;i++){const h=Math.sqrt(Math.max(0,R*R-i*i)),n=Math.round(h*.55+fhs(i+50,3)*4);for(let j=0;j<n;j++)if(by(i+64,j+64)<.5-j/n*.42)cell(c,f.x+i*P,f.y+(-h+j)*P,P,(i+j)%3?'#f3e6b0':'#d9c07c');}
   E.forEach(([a,b,h],n)=>{const k=f.n>=4?0:f.n===3?(h<2?1:0):f.n===2?(h<4?1:0):h<3?2:1,w=k===2||hot?(st(t,10)+n)%4===0?1:0:0;im(c,spr('swe'+k,EG[k],EGP),f.x+(a+w)*P,f.y+b*P,P);});pips(c,f.x,f.y-f.r-9*P,P,f.n,hot?'#ff4d5e':'#ffd43b');}
  /* the bug zapper on its chain, flashing white with each gnat it gets */
  if(s.zp>0){const q=zpAt(s,g),on=s.zf>0;c.fillStyle=K;for(let y=q.top;y>q.top-60*q.P;y-=2*q.P){cell(c,q.x-q.P,y-2*q.P,q.P,K,2,1);cell(c,q.x,y-3*q.P,q.P,'#8a94ac');}
   {c.save();c.globalAlpha*=on?.5:.26;for(let j=-15;j<=15;j++)for(let i=-15;i<=15;i++){const d=Math.hypot(i,j);if(d<15&&by(i+64,j+64)>d/15*.9+.1)cell(c,q.x+i*q.P,q.y+j*q.P,q.P,'#c8b0ff');}c.restore();}im(c,spr('swz'+(on?1:0),ZAP,ZP(on)),q.x,q.y,q.P);}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P,dive=(k,x,y,r,T)=>{let m=0;for(const q of s.g||[]){if(m>=k)break;q.dv=T;q.dx=x+(Math.random()-.5)*r*1.6;q.dy=y+(Math.random()-.5)*r*1.2;m++;}};
  if(n==='swzap'){s.zp=2.8;s.zk=0;addBolt(A,jag(o.x,o.y,g.L+(g.R-g.L)*.8,fxRim(g)-30*fxBP(g),P));A.burst(o.x,o.y,['#ffffff','#ffe45c','#7df9ff'],14,{v:190,T:.5});}
  if(n==='swlay'){dive(60,o.x,o.y-o.r*.4,o.r,1.1);for(let k=0;k<8;k++)A.add({k:'fn',x:o.x,y:o.y,T:.5+k*.07,dl:k*.07,d:(c,q,g2)=>{const u=cl((q.t-(q.dl||0))/.4,0,1),a=-2.6+k*.3,P=g2.P;im(c,spr('swe0',EG[0],EGP),o.x+Math.cos(a)*o.r*(2.2-u*1.3),o.y+Math.sin(a)*o.r*(2.2-u*1.3)-10*P*(1-u),P);}});}
  if(n==='swhat'){dive(20,o.x,o.y-60*g.K,o.r*2,.6);for(let k=0;k<14;k++){const a=k/14*6.283;A.add({k:'fn',x:o.x+Math.cos(a)*o.r*.6,y:o.y+Math.sin(a)*o.r*.6,vx:Math.cos(a)*170,vy:Math.sin(a)*150-90,g:520,T:.8,fa:.6,d:(c,q,g2)=>{const P=g2.P,f=(st(q.t,12)+k)%2;cell(c,q.x-2*P,q.y-P,P,EGP.k,5,4);cell(c,q.x-P,q.y,P,'#f3e6b0',3,1);cell(c,q.x-(f?1:0)*P,q.y+P,P,'#fffdf0',2,1);}});}
   A.burst(o.x,o.y,['#e63946','#ff6b7d','#fffdf0'],16,{v:200,vy:-60,T:.6});if(!RMO)A.shakeJar(2.5*g.K,.3);}
  if(n==='sweat'){/* the fruit as it was, bitten away in four mouthfuls: the smaller one is under it */dive(80,o.x,o.y,o.r,.95);const R=Math.ceil(o.r*1.15),v=document.createElement('canvas');v.width=v.height=R*2;const q=v.getContext('2d');drawFruit(q,R,R,o.r,o.l);let done=0;const BT=[.22,.38,.54,.7],BA=[-.7,2.2,.6,-2.3];
   A.add({k:'fn',x:o.x,y:o.y,T:.8,fa:1,d:(c,z,g2)=>{const P=g2.P;while(done<4&&z.t>=BT[done]){const a=BA[done],m=R/P,bx=m+Math.cos(a)*m*.62,by2=m+Math.sin(a)*m*.62,br=m*.62;for(const[z2,col]of[[2,'#4a1c10'],[1,'#ffd9a0'],[0,0]]){q.globalCompositeOperation=col?'source-atop':'destination-out';q.fillStyle=col||'#000';for(let e=-3;e<=3;e++){const an=a+Math.PI+e*.5,tx=bx+Math.cos(an)*br*.72,ty=by2+Math.sin(an)*br*.72,tr=br*.34+z2;for(let j=-Math.ceil(tr);j<=tr;j++){const w=Math.round(Math.sqrt(Math.max(0,tr*tr-j*j)));q.fillRect(Math.round(tx-w)*P,Math.round(ty+j)*P,w*2*P,P);}}const r2=br*.8+z2;for(let j=-Math.ceil(r2);j<=r2;j++){const w=Math.round(Math.sqrt(Math.max(0,r2*r2-j*j)));q.fillRect(Math.round(bx-w)*P,Math.round(by2+j)*P,w*2*P,P);}}q.globalCompositeOperation='source-over';A.burst(o.x+Math.cos(a)*o.r*.6,o.y+Math.sin(a)*o.r*.6,[FRUIT[o.l][0],'#ffd9a0','#4a1c10'],9,{v:140,vy:-60,g:420,T:.5});done++;}if(done<4)c.drawImage(v,o.x-R,o.y-R);}});}
  if(n==='swfeed'){dive(90,o.x,o.y,o.r,1.2);for(let k=0;k<9;k++){const dl=k*.09,x=o.x+(fhs(k,2)-.5)*o.r*2.4;A.add({k:'fn',x,y:o.y-o.r*.5,vy:-46-k*3,T:.9+dl,dl,fa:.7,sw:5,sf:2,ph:k,d:(c,q,g2)=>{const P=g2.P;for(const[i,j,w]of[[-3,-2,2],[1,-2,2],[-4,-1,8],[-4,0,8],[-3,1,6],[-2,2,4],[-1,3,2]])cell(c,q.x+(i-(j<0?0:0))*P,q.y+j*P,P,K,w,1);for(const[i,j,w]of[[-3,-1,2],[1,-1,2],[-3,0,6],[-2,1,4],[-1,2,2]])cell(c,q.x+i*P,q.y+j*P,P,j<0?'#ff9ab0':'#ff4d6d',w,1);}});}A.burst(o.x,o.y,['#ffffff','#ff8fab','#c98a48'],14,{v:130,g:300,T:.6});}}});

/* ---- The Taxman: a red tag on a fruit, the repossession claw, gold into his sack, a ghost in his ledger, a late fee ---- */
const TAG=`
......kkk......
.....krrrk.....
....krrkRRk....
...krrk.kRRk...
..krrrrkRRRRk..
.krrrrrwRRRRdk.
.krrrwwwwwRRdk.
.krrwwrwRRRRdk.
.krrwwrwRRRRdk.
.krrrwwwwRRRdk.
.krrrrrwRwRRdk.
.krrrrrwRwRRdk.
.krrwwwwwRRRdk.
.krrrrrwRRRRdk.
.krrrRRRRRRddk.
.kRRRRRRRddddk.
.kkkkkkkkkkkkk.`,TGP={k:'#2a0c18',r:'#ff6a6a',R:'#e0303c',d:'#8e1626',w:'#fff6e0'},TGH={k:'#2a0c18',r:'#ffd0a0',R:'#ff8a3c',d:'#c0402a',w:'#ffffff'};
/* the claw: a yellow head with a warning stripe, two steel hooks round a fruit of R cells, op 0 (shut) to 4 (wide), each opening its own drawing */
const CLW={},claw=(R,op)=>CLW[R+','+op]||(CLW[R+','+op]=(()=>{const m=new Map(),r0=R+2,a0=-1.35,hy=-r0-3;for(const sd of[-1,1]){const n=Math.ceil(r0*5);for(let k=0;k<=n;k++){const u=k/n,a=a0+u*(2.05-op*.18),w=u<.1?2:u>.86?3*(1-u)/.14+.6:3.4,ox=sd*op*1.6*u;for(let q=0;q<=w;q+=.5){const i=Math.round(sd*Math.cos(a)*(r0+q)+ox-(sd<0?1:0)),j=Math.round(Math.sin(a)*(r0+q));m.set(i+','+j,q<.6?'#4a5470':q>w-.9?'#e8eef8':q>w*.5?'#aab6cc':'#78849e');}}
  for(const u of[.42,.72]){const a=a0+u*(2.05-op*.18);for(let e=-1;e<=1;e++)for(let q=0;q<=1;q++){const i=Math.round(sd*Math.cos(a)*(r0+1.5)+sd*op*1.6*u+e-(sd<0?1:0)),j=Math.round(Math.sin(a)*(r0+1.5))+q;m.set(i+','+j,q?'#b87410':'#ffd43b');}}}
 for(let j=-6;j<=2;j++){const w=j<-4?3:j<-3?6:8;for(let i=-w;i<w;i++)m.set(i+','+(hy+j),j<-4?(i<0?'#aab6cc':'#5a6480'):j===-3?'#fff2a8':j>0?((i+j+40)%6<3?'#2a2433':'#ffd43b'):i>w-3?'#b87410':'#f4bb3a');}
 const v=document.createElement('canvas');let a=1e9,b=1e9,X=-1e9,Y=-1e9;for(const k of m.keys()){const[i,j]=k.split(',').map(Number);a=Math.min(a,i);X=Math.max(X,i);b=Math.min(b,j);Y=Math.max(Y,j);}v.width=X-a+3;v.height=Y-b+3;const q=v.getContext('2d');q.fillStyle=K;for(const k of m.keys()){const[i,j]=k.split(',').map(Number);for(const[e,f]of[[1,0],[-1,0],[0,1],[0,-1]])q.fillRect(i+e-a+1,j+f-b+1,1,1);}for(const[k,col]of m){const[i,j]=k.split(',').map(Number);q.fillStyle=col;q.fillRect(i-a+1,j-b+1,1,1);}return{v,a:a-1,b:b-1,top:hy-6};})());
const drawClaw=(c,x,y,P,R,op,y0)=>{const o=claw(R,op);c.imageSmoothingEnabled=false;for(let v=y+o.top*P,k=0;v>y0;v-=P,k++){cell(c,x-2*P,v,P,K,4,1);cell(c,x-P,v,P,k%3?'#8a94ac':'#e8eef8',2,1);}c.drawImage(o.v,fq(x,P)+o.a*P,fq(y,P)+o.b*P,o.v.width*P,o.v.height*P);};
const GHO=[`
....kkkkk....
..kkwwwwwkk..
.kwwwwwwwwlk.
.kwwwwwwwwlk.
kwwkkwwkkwllk
kwwkkwwkkwllk
kwwwwwwwwwllk
kwwwkkkwwwllk
kwwwkkkwwwllk
kwwwwwwwwlllk
kwwwwwwwlllLk
kwlkwllkllkLk
.kk.kk.kk.kk.`,`
....kkkkk....
..kkwwwwwkk..
.kwwwwwwwwlk.
.kwwwwwwwwlk.
kwwkkwwkkwllk
kwwkkwwkkwllk
kwwwwwwwwwllk
kwwwwkwwwwllk
kwwwkkkwwwllk
kwwwwwwwwlllk
kwwwwwwwlllLk
kkwllkllkllLk
..kk.kk.kk.k.`],GHP={k:'#4a3f7a',w:'#ffffff',l:'#d9d2ff',L:'#a89ce0'};
/* a page of his ledger, whole, and the two halves it tears into, each drawn */
const PGE=[`
kkkkkkkkkkkkkkk
kwwwwwwwwwwwwsk
kwrrrrrwwwrrwsk
kwwwwwwwwwwwwsk
kwllllwwwwllwsk
kwwwwwwwwwwwwsk
kwlllllwwwllwsk
kwwwwwwwwwwwwsk
kwlllwwwwwllwsk
kwwwwwwwwwwwwsk
kwllllllwwllwsk
kwwwwwwwwwwwwsk
kwllllwwwwllwsk
kwwwwwwwwwwwwsk
kssssssssssssSk
kkkkkkkkkkkkkkk`,`
kkkkkkkk..
kwwwwwwk..
kwrrrrk...
kwwwwwwk..
kwllllwwk.
kwwwwwwk..
kwlllllk..
kwwwwwk...
kwlllwwk..
kwwwwwwwk.
kwllllllk.
kwwwwwwk..
kwllllk...
kwwwwwwk..
ksssssssk.
kkkkkkkkk.`,`
...kkkkkkk
..kwwwwwsk
.kwwwrrwsk
..kwwwwwsk
...kwllwsk
..kwwwwwsk
..kwwllwsk
.kwwwwwwsk
..kwwllwsk
...kwwwwsk
...kwllwsk
..kwwwwwsk
.kwwwllwsk
..kwwwwwsk
...kssssSk
...kkkkkkk`],PGP={k:'#3a2a3a',w:'#fffaf0',s:'#d8cdb8',S:'#b8a88c',l:'#8a90b0',r:'#e0303c'};
wrap('B_tax',{
 tick(s,g,dt){if(s.tgw>0)s.tgw-=dt;},
 front(c,g,s,t){if(s.dnt!=null)return;const P=g.P;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  for(const f of s.l.tg||[]){if(s.tgw>0)continue;const hot=f.n<=1,fl=hot&&st(t,6)%2,sw=[0,1,1,0,-1,-1][st(t,4)%6],x=f.x+sw*P,y=f.y+f.r*.12;ringC(c,f.x,f.y,f.r+2*P,P,()=>'#2a0c18');ringC(c,f.x,f.y,f.r+P,P,i=>(i+st(t,8))%8<5?(fl?'#ffd0a0':'#ff4d5e'):'#8e1626');
   /* the string from the stem, then the tag */const x0=f.x,y0=f.y-f.r*.95,x1=x,y1=y-6*P,N=Math.max(4,Math.round((y1-y0)/P));for(const e of[1,0])for(let k=0;k<=N;k++){const u=k/N,X=x0+(x1-x0)*u-Math.sin(u*3.14)*2*P;cell(c,X-e*P,y0+(y1-y0)*u,P,e?'#2a0c18':'#fff6e0',e?3:1,1);}
   im(c,spr('txt'+(fl?1:0),TAG,fl?TGH:TGP),x,y+2*P,P);pips(c,f.x,f.y-f.r-9*P,P,f.n,hot?'#ff4d5e':'#ffd43b');}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P,F=FXS.B_tax,B=fxBP(g),mt=F.mouth(s,g);
  if(n==='txtag'){s.tgw=.42;flyTo(A,mt[0],mt[1]-6*B,o.x,o.y,.42,50*g.K,(c,X,Y,g2)=>im(c,spr('txt0',TAG,TGP),X,Y,g2.P),A2=>{A2.burst(o.x,o.y,['#ff6a6a','#fff6e0','#8e1626'],12,{v:150,T:.45});if(!RMO)A2.shakeJar(1.6*g.K,.18);});}
  if(n==='txtake'){if(o.pay){for(let k=0;k<3;k++)A.add({k:'fn',x:0,y:0,T:.02+k*.16,d(){},end:()=>F.ev(s,'tax',{},A,g)});A.add({k:'fn',x:o.x,y:o.y,vy:-120,vx:(mt[0]-o.x)*.5,g:160,T:1.1,fa:.7,d:(c,q,g2)=>im(c,spr('txt0',TAG,TGP),q.x,q.y,g2.P)});}
   else{const R=Math.round(o.r/P),up=g.top-o.r-18*P,ax=F.atoX(g),ay=fxRim(g)-4*B;A.add({k:'fn',x:o.x,y:o.y,T:1.45,fa:1,ly:1,d:(c,q,g2)=>{const t=q.t,P=g2.P,e=v=>v*v*(3-2*v);let x=o.x,y=o.y,op=4,has=1;if(t<.3){y=up+(o.y-up)*e(t/.3);}else if(t<.45)op=[4,2,1,0][Math.floor((t-.3)/.0376)]||0;else{op=0;y=o.y+(up-o.y)*Math.pow((t-.45)/.55,1.6);if(t>1)has=0;}
      if(has)drawFruit(c,o.x,t<.45?o.y:y,o.r,o.l);const y1=(g2.sw?g2.sw(0,0)[1]:0)-6*P;if(t<1)drawClaw(c,x,y,P,R,op,y1);else{if(t<1.3){const v=(t-1)/.3;drawClaw(c,o.x,up-v*v*(o.r*2+80*P),P,R,Math.min(4,1+Math.floor(v*10)),y1-90*P);}const u=(t-1)/.45,z=u<.35?1:u<.7?.7:.42;drawFruit(c,o.x+(ax-o.x)*e(u),up+(ay-up)*e(u)-Math.sin(u*3.14)*24*P,Math.max(8*P,o.r*z),o.l);}},end:()=>{s.eat=0;A.burst(ax,ay,[FRUIT[o.l][0],'#fff2d8','#ffd43b'],16,{v:170,vy:-80,T:.6});}});}}
  if(n==='txgold'){const N=Math.min(8,o.n+2);for(let k=0;k<N;k++)flyTo(A,o.x+(k%3-1)*8*P,o.y-(k%2)*6*P,mt[0],mt[1],.55,(50+k*7)*g.K,(c,X,Y,g2,u,t2)=>fxCoin(c,X,Y,g2.P,[4,3,1,3][(st(t2,14)+k)%4],0,4),k===N-1?A2=>{s.bag=Math.min(6,s.bag+.6);s.bmp=.2;F.feed(s,g,A2);A2.burst(mt[0],mt[1],['#ffd43b','#fff2a8','#b87410'],14,{v:130,vy:-50,T:.5});}:null,k*.06);}
  if(n==='txghost'){const x1=s.x+5*B,y1=fxRim(g)-16*B;flyTo(A,o.x,o.y,x1,y1,.8,70*g.K,(c,X,Y,g2,u,t2)=>im(c,spr('txg'+st(t2,7)%2,GHO[st(t2,7)%2],GHP),X+Math.sin(t2*9)*4*g2.P,Y,g2.P),A2=>{A2.burst(x1,y1,['#ffffff','#d9d2ff','#a89ce0'],16,{v:130,T:.6});});
   A.add({k:'fn',x:x1,y:y1,T:2.5,dl:.8,fa:.85,ly:1,d:(c,q,g2)=>{const u=q.t-.8,Q=B;if(u<.5)im(c,spr('txp0',PGE[0],PGP),x1,y1-Math.round(Math.min(1,u/.16)*12)*Q,Q);else{const v=u-.5;im(c,spr('txp1',PGE[1],PGP),x1-(5+v*26)*Q,y1-(12+v*10-v*v*26)*Q,Q);im(c,spr('txp2',PGE[2],PGP),x1+(5+v*26)*Q,y1-(12+v*14-v*v*26)*Q,Q);}}});}
  if(n==='txlate')stamp(A,o.x,o.y,'LATE',1.4,'#e0303c',()=>{if(!RMO)A.shakeJar(1.5*g.K,.15);F.ev(s,'tax',{},A,g);});}});

/* ---- The Pruner: what he cuts, on two boards on his shed; a rock that chips his blades; vines on a fruit that ripened ---- */
const FMP={st:[0,7],be:[1,2],ci:[3,4],po:[5,6]};
const BRD=`
.k.............k.
kykkkkkkkkkkkkkyk
knwwwwwwwwwwwwwnk
kwEEEEEEEEEEEEEnk
kwEEEEEEEEEEEEenk
kwEEEEEEEEEEEEenk
kwEEEEEEEEEEEEenk
kwEEEEEEEEEEEEenk
kwEEEEEEEEEEEEenk
kwEEEEEEEEEEEEenk
kwEEEEEEEEEEEEenk
kwEEEEEEEEEEEEenk
kwEEEEEEEEEEEEenk
kwEeeeeeeeeeeeenk
knnnnnnnnnnnnnnnk
.kkkkkkkkkkkkkkk.`,BDP={k:'#2a1420',y:'#ffd43b',w:'#d8a060',n:'#7a4c28',E:'#f6ead0',e:'#d8c49c'},BDR={...BDP,w:'#ff8a7a',n:'#8e1626',y:'#ff4d5e'};
const LF=[`
...kkkk..
..kGGggk.
.kGGlggDk
kGGlgggDk
kGlggDDk.
kgggDDk..
.kkkkk...`,`
..kkkk...
.kggGGk..
kDgglGGk.
kDggglGGk
.kDDgglGk
..kDDgggk
...kkkkk.`],LFP={k:'#143018',G:'#9be04a',g:'#4faa38',D:'#2a6a2c',l:'#d8ffa0'};
wrap('B_prune',{
 tick(s,g,dt){const k=(s.l.ct||[]).join();if(s.ck0!==k){s.bA=s.ck0==null?9:0;s.ck0=k;}s.bA=(s.bA||0)+dt;},
 bg(c,g,s,t){if(s.dnt!=null||!(s.p>0)||s.age<.6)return;const P=fxBP(g),F=s.l.ct||[],n=F.length,x0=fq(g.L+(g.R-g.L)*.14,P),y0=fxRim(g)-37*P;c.save();c.globalAlpha=s.p*Math.min(1,(s.age-.6)*3);c.imageSmoothingEnabled=false;
  F.forEach((f,i)=>{const nx=i===1&&s.l.nx,sh=nx&&st(t,2)%2?s.l.nx:f,x=x0+(n>1?(i?9:-9):0)*P,dy=i===n-1&&s.bA<.5?-Math.round(Math.abs(Math.cos(Math.min(1,s.bA/.4)*4.71))*(1-Math.min(1,s.bA/.4))*16):0,y=y0+dy*P;
   for(const e of[-6,6]){cell(c,x+(e-1.5)*P,y+7*P,P,K,3,5);cell(c,x+(e-.5)*P,y+7*P,P,'#7a4c28',1,5);}
   im(c,spr('prb'+(nx?1:0),BRD,nx?BDR:BDP),x,y,P);const[a,b]=FMP[sh]||[0,7];drawFruit(c,x+2.4*P,y+.4*P,4.6*P,b);drawFruit(c,x-3.2*P,y+1.6*P,3.6*P,a);
   if(!(nx&&sh===s.l.nx)){for(const[w,col]of[[2,'#5a0c18'],[1,'#ff4d5e']])for(let k=-5;k<=5;k++)cell(c,x+(k-(w>1?1:0))*P,y+(-k-(w>1?1:0)+.5)*P,P,col,w>1?3:1,w>1?3:2);}
   if(i===1)pips(c,x,y+10*P,P*.8,s.l.nn,s.l.nn<=1?'#ff4d5e':'#ffd43b');});c.restore();},
 front(c,g,s,t){if(s.dnt!=null)return;const P=g.P;c.save();c.globalAlpha=s.p;
  /* a fruit that ripened: a vine right round it with leaves, he will cut its next merge */
  for(const f of s.l.og||[]){const R=f.r+P;ringC(c,f.x,f.y,R+P,P,()=>LFP.k);ringC(c,f.x,f.y,R-2*P,P,()=>LFP.k);ringC(c,f.x,f.y,R,P,i=>i%5?'#4faa38':'#9be04a');ringC(c,f.x,f.y,R-P,P,i=>i%4?'#2a6a2c':'#4faa38');const n=Math.max(5,Math.round(f.r/P/3.2));for(let k=0;k<n;k++){const a=k/n*6.283-1.2,b=st(t+k*.3,1.5)%2;im(c,spr('prl'+(Math.cos(a)<0?1:0),LF[Math.cos(a)<0?1:0],LFP),f.x+Math.cos(a)*(R+b*P),f.y+Math.sin(a)*R,P);}}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P;
  if(n==='prrock'){const L={x:o.mx,y:o.my,r:o.mr,t:0};if(!s.lg)s.lg=L;A.add({k:'fn',x:o.x,y:o.y,T:.34,d(){},end:()=>{const x=(o.x+o.mx)/2,y=(o.y+o.my)/2;A.burst(x,y,['#ffffff','#ffe45c','#ff9a3c'],26,{v:280,vy:-60,g:500,T:.55});if(!RMO)A.shakeJar(2.5*g.K,.25);
     A.add({k:'fn',x,y,T:.28,fa:.6,d:(c,q,g2)=>{const P=g2.P,r=[4,9,7,5][Math.min(3,Math.floor(q.t/.06))];for(const[z,col]of[[1,K],[0,'#fff8c8']])for(let a=0;a<8;a++){const l=a%2?r*.6:r;for(let e=0;e<=l;e++)cell(c,x+(Math.cos(a*.785)*e-(z?1:0))*P,y+(Math.sin(a*.785)*e-(z?1:0))*P,P,col,z?3:1,z?3:1);}}});
     /* a chip off the blade spins away */for(let k=0;k<3;k++)A.add({k:'fn',x,y,vx:(k-1)*130+30,vy:-190-k*30,g:560,T:1.1,fa:.8,d:(c,q,g2)=>{const P=g2.P,f=(st(q.t,14)+k)%2;cell(c,q.x-P,q.y-P,P,K,f?5:3,f?3:5);cell(c,q.x,q.y,P,'#eef1f6',f?3:1,f?1:3);cell(c,q.x,q.y,P,'#ffffff');}});}});}
  if(n==='prnext'||n==='prnew'){const B=fxBP(g),x=g.L+(g.R-g.L)*.14+9*B,y=fxRim(g)-37*B;if(n==='prnew')A.burst(x,y,['#9be04a','#4faa38','#d8a060'],16,{v:130,vy:-50,g:300,T:.7});for(let k=0;k<4;k++)glint(A,x+(k%2?7:-7)*B,y+(k<2?-6:6)*B,k*.07,'#ff8a7a');}}});

/* ---- The Thief: his sack with your fruit in it, a spotlight, pocketed gold, a mask on a Chameleon ---- */
const SAK=`
......kkkkkkkkkkk......
....kkEEEEEEeeeeekk....
...kEEkkkkkkkkkkkeek...
..kEEkxxxxxxxxxxxkeNk..
..kEekxxxxxxxxxxxkNNk..
..kEeekkkkkkkkkkkNNNk..
...kEeeeeeeeeeNNNNNk...
....kkeeeeeeNNNNNkk....
.....kTTTTTTTttttk.....
....kkkkkkkkkkkkkkk....
...kEEeeeeeeeNNNNNNk...
..kEEeeeeeeeeeNNNNNNk..
.kEEeeeeyyyyyeeNNNNNNk.
.kEEeeeyyeyeeeeNNNNNnk.
kEEeeeeyyeyeeeeeNNNNnnk
kEeeeeeeyyyyyeeeNNNNnnk
kEeeeeeeeeyeyyeNNNNNnnk
kEeeeeeeeeyeyyeNNNNnnnk
kEeeeeeyyyyyyeNNNNNnnnk
keeeeeeeeeeeeNNNNNnnnnk
.keeeeeeeeeNNNNNNnnnnk.
.kkeeeeNNNNNNNnnnnnnkk.
...kkkkkkkkkkkkkkkkk...`,SKP={k:'#2a1420',E:'#e8b878',e:'#c08a4c',N:'#96642e',n:'#6a4420',x:'#2a1420',T:'#e63946',t:'#a01830',y:'#ffd43b'};
const inSack=(c,k,x,y,r)=>{if(k.sp==='stone')drawStone(c,x,y,r);else drawFruit(c,x,y,r,k.l,'',!!k.g||k.sp==='gapl');};
const skAt=g=>{const P=fxBP(g);return{P,x:fq(fxRX('B_thief_sk',.88,34,g),P),y:fq(fxRim(g),P)};};
/* a bandit's mask for a fruit of R cells: a band with two eye holes, a knot and two tails, drawn once a size and beat */
const MSK={},mask=(R,f)=>MSK[R+','+f]||(MSK[R+','+f]=(()=>{const h=Math.max(4,Math.round(R*.34)),W=R*2+15,H=h*2+7,v=document.createElement('canvas');v.width=W;v.height=H;const q=v.getContext('2d'),m=new Map(),cx=R+1,cy=h+2,set=(i,j,col)=>m.set(i+','+j,col);for(let j=-h;j<=h;j++)for(let i=-R;i<=R;i++){const u=i/R,top=-h*(.78-.16*Math.cos(u*3)),b=h*(.72-.3*Math.exp(-(u*u)*26));if(j<top||j>b)continue;let col=j<top+1.2?'#5a5478':j>b-1.2?'#120c1c':'#2a2440';for(const e of[-1,1]){const d=((i-e*R*.42)/(R*.24))**2+((j+.2)/(h*.42))**2;if(d<=1)col=0;else if(d<1.7)col='#120c1c';}if(col)set(cx+i,cy+j,col);}
 for(let k=0;k<10;k++)for(const e of[0,1]){const y=cy-1+(e?Math.round(k*.55):-Math.round(k*.2))+((k+f*2)%4<2?0:1);for(let z=0;z<3;z++)set(cx+R+1+k,y+z,z<1?'#5a5478':z>1?'#120c1c':'#2a2440');}
 q.fillStyle='#0c0814';for(const k of m.keys()){const[i,j]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!m.has((i+a)+','+(j+b)))q.fillRect(i+a,j+b,1,1);}for(const[k,col]of m){const[i,j]=k.split(',').map(Number);q.fillStyle=col;q.fillRect(i,j,1,1);}return{v,cx,cy};})());
wrap('B_thief',{
 tick(s,g,dt,A){s.lt=cl((s.lt||0)+(s.l.lt?dt*4:-dt*3),0,1);if(s.skw>0)s.skw-=dt;if(s.l.sk)s.ska=cl((s.ska||0)+dt*2.5,0,1);
  /* caught in the light he does not jump, and the charms he took fly home; he starts again when it goes */if(s.l.lt&&s.st==='idle'){s.w=.4;if(s.got>0&&s.lt>=1){s.got=0;s.bag=3;}}},
 back(c,g,s,t){},
 front(c,g,s,t){if(s.dnt!=null||s.x==null)return;const P=g.P,B=fxBP(g),rim=fxRim(g);c.save();c.imageSmoothingEnabled=false;
  /* the light on him: a round white patch, he freezes in it, sweating */
  if(s.lt>0){const R=Math.round(19*s.lt),y=rim-9*B;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const d=Math.hypot(i,j);if(d>R||y+j*B>rim+2*B)continue;c.globalAlpha=s.p*(d>R-2?.85:.34);if(d>R-2||by(i+64,j+64)<.8)cell(c,s.x+i*B,y+j*B,B,d>R-2?'#ffe45c':'#fffbd8');}c.globalAlpha=s.p;for(let k=0;k<3;k++){const u=(t*1.4+k/3)%1;cell(c,s.x+(k-1)*7*B,rim-(17-u*7)*B,B,u<.6?'#7fd8ff':'#3a9ad0',1,2);}pips(c,s.x,rim-31*B,B*.8,s.l.lt,'#ffe45c');}
  c.globalAlpha=s.p;
  /* his mask on a Chameleon */
  for(const f of s.l.cm||[]){const o=mask(Math.round(f.r/P),st(t,3)%2);const L=f.x>(g.L+g.R)/2?-1:1;c.save();c.translate(fq(f.x,P),fq(f.y-f.r*.22,P));c.scale(L,1);c.drawImage(o.v,(-o.cx-(L<0?1:0))*P,-o.cy*P,o.v.width*P,o.v.height*P);c.restore();}
  /* the sack: the fruit in it looks out over the edge */
  if(s.l.sk){const{x,y}=skAt(g),v=spr('thk',SAK,SKP),u=s.ska||0,bz=s.skw>0?(st(s.skw,14)%2?1:-1):0,y0=y+Math.round((1-u)*(1-u)*-60)*B,X=x+bz*B,tp=y0-23*B;im(c,v,X,y0,B,0,.5,1);
   if(!(s.skw>.25)){c.save();c.beginPath();c.rect(X-14*B,tp-24*B,28*B,28.5*B);c.clip();const r=6.2*B;inSack(c,s.l.sk,X,tp-1.5*B+(st(t,2)%2)*B*.5,r);c.restore();c.save();c.beginPath();c.rect(X-14*B,tp+4.5*B,28*B,20*B);c.clip();im(c,v,X,y0,B,0,.5,1);c.restore();}
   pips(c,X,tp-14*B,B*.8,s.l.sn,s.l.sn<=1?'#ff4d5e':'#ffd43b');}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P,B=fxBP(g),rim=fxRim(g);
  if(n==='thlight'){const x=s.x,y=rim-9*B;A.add({k:'fn',x:o.x,y:o.y,T:.7,fa:.7,ly:1,d:(c,q,g2)=>{const P=g2.P,u=Math.min(1,q.t/.18),dx=x-o.x,dy=y-o.y,L=Math.hypot(dx,dy)||1,n=Math.floor(L/P*u);for(let k=0;k<n;k++){const v=k*P/L,w=2+v*11;for(let e=-w;e<=w;e++){const X=o.x+dx*v-dy/L*e*P,Y=o.y+dy*v+dx/L*e*P;if(by(Math.round(X/P)+640,Math.round(Y/P)+640)<(Math.abs(e)>w-1.5?.75:.34))cell(c,X,Y,P,Math.abs(e)>w-1.5?'#ffd43b':'#fff6b0');}}}});A.burst(o.x,o.y,['#fff6b0','#ffe45c','#ffffff'],16,{v:170,T:.5});
   if(s.st==='idle'||s.st==='land')for(let k=0;k<(s.got||0);k++)flyTo(A,x-6*B,y,...chPos(g,k),.7,30*g.K,(c,X,Y,g2,u,t2)=>{for(let e=0;e<8;e++){const a=e*.785+t2*4,r=(e%2?4:7);cell(c,X+Math.cos(a)*r*g2.P,Y+Math.sin(a)*r*g2.P,g2.P,e%2?'#ffffff':'#ffe45c',2,2);}cell(c,X-2*g2.P,Y-2*g2.P,g2.P,'#fff6b0',4,4);},null,k*.12);}
  if(n==='thgold'){for(let k=0;k<14;k++){const a=k*2.4,r=Math.sqrt((k+.5)/14)*o.r;flyTo(A,o.x+Math.cos(a)*r,o.y+Math.sin(a)*r,s.x-5*B,rim-10*B,.6,(40+k%4*10)*g.K,(c,X,Y,g2,u,t2)=>{const P=g2.P,f=(st(t2,14)+k)%3;cell(c,X-P,Y-P,P,'#5a3408',f?5:4,f===1?5:4);cell(c,X,Y,P,f?'#ffd43b':'#fff2a8',f?3:2,f===1?3:2);cell(c,X,Y,P,'#fffbe0');},k===13?A2=>{s.bag=Math.min(7,(s.bag||3)+.8);s.snk=.9;A2.burst(s.x-5*B,rim-10*B,['#ffd43b','#fff2a8'],12,{v:120,vy:-40,T:.5});}:null,k*.03);}}
  if(n==='thcham'){flyTo(A,s.x,rim-14*B,o.x,o.y-o.r*.2,.35,40*g.K,(c,X,Y,g2)=>{const m=mask(Math.round(o.r/g2.P*.7),0);c.imageSmoothingEnabled=false;c.drawImage(m.v,fq(X,g2.P)-m.cx*g2.P,fq(Y,g2.P)-m.cy*g2.P,m.v.width*g2.P,m.v.height*g2.P);},A2=>A2.burst(o.x,o.y,['#2a2440','#5a5478','#ffffff'],12,{v:140,T:.4}));}
  if(n==='thswap'){const k=skAt(g),q=nxPos(g),y=k.y-26*B;s.skw=.75;const now=s.l.sk,old=s.sk1||{l:2,sp:'stone'};flyTo(A,q[0],q[1],k.x,y,.5,20*g.K,(c,X,Y,g2)=>inSack(c,o,X,Y,6.2*B),A2=>A2.burst(k.x,y,['#c08a4c','#e8b878','#ffffff'],12,{v:120,vy:-60,T:.5}));flyTo(A,k.x,y,q[0],q[1],.5,46*g.K,(c,X,Y,g2)=>inSack(c,o.o||old,X,Y,6.2*B));if(s.st==='idle')s.snk=.9;}}});

/* ---- The Auditor: a receipt she wants, a sweet for a bribe, a claim struck out, false papers ---- */
const RCP=`
kkkkkkkkkkkkkkkkk
kwwwwwwwwwwwwwwsk
kwwrrrwrrwrrrwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwwwwwwwwwwwwwwsk
kwllllwwwwwlllwsk
kwwwwwwwwwwwwwwsk
kwlllwwwwwwwllwsk
kwwwwwwwwwwwwwwsk
kwBwBBwBwBBBwBwsk
kwBwBBwBwBBBwBwsk
kwwwwwwwwwwwwwwsk
kwwskwwskwwskwwsk
kwsk.ksk.ksk.kssk
kkk...k...k...kk.`,RCPP={k:'#2a2433',w:'#fffdf4',s:'#d4ccb8',l:'#8a90b0',B:'#2a2433',r:'#c0304a'},RCH={...RCPP,w:'#ffe4de',s:'#f0a8a0'};
const BON=`
kk...kkkkk...kk
kPkkkPPpppkkkPk
kpPkPwwPpppkPpk
.kpkPwPPPppkpk.
.kpkPPPrrppkpk.
kpPkPPrrpppkPpk
kPkkkpppppkkkPk
kk...kkkkk...kk`,BNP={k:'#4a1030',P:'#ff8ac0',p:'#d8408c',w:'#ffffff',r:'#ffe066'};
const PSP=`
kkkkkkkkkkkkk
kgGGGGGGGGGDk
kgGGGGGGGGGDk
kgGGyyyyyGGDk
kgGyyGGGyyGDk
kgGyGwwwGyGDk
kgGyGwkwGyGDk
kgGyGwwwGyGDk
kgGyyGGGyyGDk
kgGGyyyyyGGDk
kgGGGGGGGGGDk
kgGyyyyyyyGDk
kgGGGGGGGGGDk
kgGGyyyyyGGDk
kDDDDDDDDDDDk
kkkkkkkkkkkkk`,PPP={k:'#0c2a24',g:'#5cd0a0',G:'#1f8f6a',D:'#125a48',y:'#ffd43b',w:'#ffffff'};
const SLP=`
kkkkkkkkkkkkkkk
kwwwwwwwwwwwwsk
kwllllllwwllwsk
kwwwwwwwwwwwwsk
kwlllllwwwllwsk
kwwwwwwwwwwwwsk
kwllllwwwlllwsk
kwwwwwwwwwwwwsk
kssssssssssssSk
kkkkkkkkkkkkkkk`;
const rcAt=g=>{const P=fxBP(g);return{P,x:fq(fxRX('B_audit_rc',.89,30,g),P),y:fq(fxRim(g),P)};};
wrap('B_audit',{
 tick(s,g,dt){const r=s.l.rc;if(r&&(!s.rc0||s.rc0.l!==r.l||r.n>s.rc0.n))s.rcA=0;s.rc0=r?{l:r.l,n:r.n}:s.rc0&&s.rcX>0?s.rc0:null;s.rcA=(s.rcA||0)+dt;if(s.rcX>0)s.rcX-=dt;},
 front(c,g,s,t){if(s.dnt!=null)return;const B=fxBP(g);c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  /* the receipt she wants, on a spike on the rim: the fruit on it, a block a drop left */
  const r=s.l.rc,q=r||(s.rcX>0?s.rc0:null);if(q){const{x,y}=rcAt(g),hot=r&&r.n<=1,fl=hot&&st(t,6)%2,rows=Math.max(1,Math.min(26,Math.round(s.rcA/.35*26))),v=spr('aur'+(fl?1:0),RCP,fl?RCH:RCPP);
   cell(c,x-6*B,y-3*B,B,K,12,4);cell(c,x-5*B,y-2*B,B,'#8a94ac',10,2);cell(c,x-5*B,y-2*B,B,'#dfe6f2',10,1);
   /* it feeds up out of the holder, printing as it comes */c.drawImage(v,0,0,17,rows,fq(x-8.5*B,B),y-(rows+3)*B,17*B,rows*B);if(rows>=26){const fy=y-20.5*B;drawFruit(c,x-.5*B,fy,5*B,q.l);if(r)pips(c,x,y-33*B,B*.8,r.n,hot?'#ff4d5e':'#ffd43b');if(!r&&s.rcG){for(const[z,col]of[[1,'#0c3a18'],[0,'#6be04a']])for(const[i,j]of[[-5,0],[-4,1],[-3,2],[-2,3],[-1,2],[0,1],[1,0],[2,-1],[3,-2],[4,-3],[5,-4]])cell(c,x+(i-(z?1:0))*B,fy+(j-(z?1:0))*B,B,col,z?3:1,z?4:2);}else if(!r)print(c,'-5%',x,fy,B,'#e0303c');}}
  /* the bribe: a sweet on the rim for each merge she still cuts harder */
  if(s.l.br>0){const x0=fq(fxRX('B_audit_br',.68,40,g),B),y=fxRim(g);for(let k=0;k<s.l.br;k++)im(c,spr('aub',BON,BNP),x0+(k===2?0:(k?7:-7))*B,y-(k===2?7:0)*B,B,0,.5,1);}
  c.restore();},
 ev(s,n,o,A,g){const P=g.P,B=fxBP(g);
  if(n==='auask'){s.gt=.35;}
  if(n==='aurcpt'){s.rcX=1.3;s.rcG=1;const q=rcAt(g);for(let k=0;k<6;k++)flyTo(A,o.x+Math.cos(k)*o.r,o.y+Math.sin(k)*o.r,q.x,q.y-20*B,.4,30*g.K,(c,X,Y,g2)=>pip(c,X,Y,g2.P,'#6be04a',2),k===5?A2=>A2.burst(q.x,q.y-20*B,['#6be04a','#d8ffc0','#ffffff'],14,{v:140,T:.5}):null,k*.03);}
  if(n==='aufine'){s.rcX=1.5;s.rcG=0;s.hf=0;const q=rcAt(g);A.burst(q.x,q.y-20*B,['#e0303c','#ff8a7a','#fffdf4'],16,{v:170,T:.5});if(!RMO)A.shakeJar(2.5*g.K,.3);}
  if(n==='aubribe'){const x=(g.L+g.R)/2,y=fxRim(g)-16*B;flyTo(A,o.x,o.y,x,y,.55,60*g.K,(c,X,Y,g2)=>im(c,spr('aub',BON,BNP),X,Y,g2.P),A2=>{A2.burst(x,y,['#ff8ac0','#ffe066','#ffffff'],14,{v:130,T:.5});s.gt=.35;});}
  if(n==='audbl')A.add({k:'fn',x:o.x,y:o.y-o.r-16*P,T:1.3,fa:.8,ly:1,d:(c,q,g2)=>{const P=g2.P,t=q.t,v=spr('aus',SLP,PGP),d=t<.15?Math.round((1-t/.15)*12):0;im(c,v,q.x-(3+d)*P,q.y-3*P,P);im(c,v,q.x+(3+d)*P,q.y+2*P,P);if(t>.3){const n=Math.min(9,Math.round((t-.3)/.02));for(const[z,col]of[[1,'#4a0810'],[0,'#e8283c']])for(let k=0;k<n;k++)for(const e of[-1,1])cell(c,q.x+(3+(k-4)*e*1.3-(z?1:0))*P,q.y+(2+(k-4)-(z?1:0))*P,P,col,z?4:2,z?3:1);}}});
  if(n==='aufls')A.add({k:'fn',x:o.x,y:o.y-o.r-12*P,vy:-20,T:1.4,fa:.8,ly:1,d:(c,q,g2)=>{const P=g2.P;im(c,spr('aup',PSP,PPP),q.x,q.y,P);if(q.t>.25)print(c,'OK',q.x+6*P,q.y+7*P,P,'#2a9a4a');}});}});
})();
