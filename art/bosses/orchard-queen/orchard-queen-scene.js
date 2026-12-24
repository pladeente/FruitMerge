/* The Orchard Queen's jar scene, her new head (War). Loads after fx.js and orchard-queen.js. It replaces lay, face, bg0, tick and ev of FXS.B_queen in fx.js: her canopy, arms, hands and jar floor (build, back, front) are the game's own, untouched.
   Reads the same state as today: l: p, ph, done, hx. s.p2t = seconds since phase 2, s.dnt = seconds since beaten, s.cm = one of her two bosses has just struck. */
(function(){
const F=FXS.B_queen,O=OQN,K=NBK,cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,u)=>a+(b-a)*u,fq0=(v,f)=>Math.floor(v*f);
FXBD.queen=3.9;
Object.assign(F,{
 /* seconds: her eyes open, her entrance is over; the change to phase 2; the length of a strike */
 WK:1.05,DY:5,IN:2.3,PT:2.1,CM:.8,M:new Map(),
 /* her frame, as in fx.js, but for the sky the jar really has: beside Helix it is Helix's bigger one */
 lay(g){const on=k=>!!(FXC&&FXC.S[k]&&FXC.S[k].l&&FXC.S[k].l.p),Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,z=Math.min(g.z0||ZBS,H/((on('B_helix')?BSKYB.helix:BSKYB.queen)*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,x0=fq(g.L+(g.R-g.L)*.5,Q),rim=fq(fxRim(g),Q);
  /* she hangs 5 cells under the score panel, and right up against it above the five that stand tallest */return{Q,z,sl,sr,st,hb,x0,rim,fy:fq(hb+21*Q,Q),dy:['paint','beat','whale','web','neg'].some(k=>on('B_'+k))?0:F.DY};},
 /* her own cell: the boss cell, smaller only where the sky is too low for her */
 hq(Y){return Math.min(Y.Q,Math.floor((Y.rim-Y.hb)/96*20)/20);},
 ly(k,o){const key=k+JSON.stringify(o);let v=F.M.get(key);if(v===undefined){v=O.layer(k,o);F.M.set(key,v);if(F.M.size>420)F.M.delete(F.M.keys().next().value);}return v;},
 whole(o){const key='W'+JSON.stringify(o);let v=F.M.get(key);if(!v){v=O.head(O.G(),o);F.M.set(key,v);}return v;},
 turn(a,b,n,edge,inw){const key='T'+JSON.stringify([a,b,n,inw]);let v=F.M.get(key);if(v===undefined){v=O.turn(F.whole(a),F.whole(b),n,edge,inw);F.M.set(key,v);}return v;},
 /* the pose of this moment. sk skin, sw sway, fl mane thrown out, m mouth, nf nostrils, open/look/hot eyes, up/sad brows, pu ember pulse, dx/dy whole head in cells */
 pose(s,g,t,Y){const l=s.l,sw=RMO?0:fst(t,2.4)%4,look=cl(Math.round(((l.hx!=null?l.hx:g.W/2)-Y.x0)/(26*Y.Q)),-2,2),p2=s.p2t!=null,o={sk:p2?'r':'g',sw:[0,1,2,1][sw],fl:0,m:0,nf:0,open:1,look,hot:0,up:0,sad:0,pu:RMO?0:fst(t,3)%2,dx:0,dy:RMO?0:[0,0,1,1][fst(t,1.6)%4]};
  if(s.dnt!=null){const d=s.dnt;o.look=0;o.pu=0;o.dy=0;if(d<.55){o.m=d<.08?4:7;o.open=2;o.up=4;o.dx=RMO?0:fst(d,20)%2?1:-1;}else if(d<.8){o.m=4;o.open=1;o.up=3;o.dy=1;}else{o.m=-1;o.open=0;o.sad=1;o.up=0;o.dy=2;}o.noAp=d>.5?1:0;return o;}
  /* the entrance: her eyes are shut among the leaves, then they snap open and she roars */
  if(s.age<F.IN&&!p2){const a=s.age;if(a<F.WK){o.open=0;o.up=2;o.dy=0;}else if(a<F.WK+.16){o.open=1;o.hot=1;}else{const k=a-F.WK-.16;F.roar(o,k,.85,9);}return o;}
  if(p2&&s.p2t<F.PT){const k=s.p2t;if(k<.95){o.sk='g';o.open=0;o.up=0;o.look=0;o.pu=0;o.dy=k<.12?0:2;o.dx=RMO||k<.25?0:fst(k,22)%2?1:-1;o.tn=cl(Math.floor((k-.25)/.65*10)+1,0,10);if(k<.25)o.tn=0;}else F.roar(o,k-.95,1.05,10);return o;}
  if(s.cm>0){F.roar(o,F.CM-s.cm,F.CM,p2?9:7);return o;}
  if(s.sn>0){const k=1.1-s.sn;o.nf=k>.2&&k<.9?1:0;o.m=k<.12?0:k<.85?1:0;o.up=k>.1&&k<.9?-1:0;o.fl=k>.2&&k<.7?1:0;}
  else if(s.bk>0)o.open=0;
  return o;},
 /* a roar k seconds in, T long, opening to M */
 roar(o,k,T,M){const u=k/T;o.m=u<.06?2:u<.12?Math.round(M*.6):u<.72?(M-(RMO?0:fst(k,16)%2)):u<.82?Math.round(M*.5):u<.92?2:0;o.open=u<.86?2:1;o.hot=u<.75?1:0;o.up=u<.8?2:0;o.fl=u<.1?1:u<.75?2:u<.88?1:0;o.nf=u<.9?1:0;o.dy=u<.12?-1:u<.8?0:o.dy;},
 face(c,g,s,t,Y){const Q=F.hq(Y),o=F.pose(s,g,t,Y),dead=s.dnt!=null,d=dead?s.dnt:0,X=Y.x0+o.dx*Q,Z=fq(Y.hb,Y.Q)+(o.dy+Y.dy)*Q,D=(b,dx=0,dy=0)=>{if(b)c.drawImage(b.cv,X+(b.ax+dx)*Q,Z+(b.ay+dy)*Q,b.w*Q,b.h*Q);};
  const au=Math.min(1,s.age/.8);c.save();c.imageSmoothingEnabled=false;c.globalAlpha=s.p*Math.ceil(au*4)/4;
  if(o.tn!=null&&o.tn<10&&o.tn>0){D(F.turn(F.shutP('g'),F.shutP('r'),o.tn,O.SK.r.hot,0));c.restore();return;}
  if(o.tn===10)o.sk='r';
  if(dead&&d>=.8){const n=cl(Math.floor((d-.9)/.8*10),0,10),a=F.calmP(s.dsk||'g'),b=F.calmP('d');if(n<10){D(F.turn(a,b,n,s.dsk==='r'?O.SK.r.hot:['#6d6870','#8f8a8c','#d4cec8'],1));}
   else{/* her leaves go, a crack runs down the dead mask, and the halves drop away behind the jar */const m=cl(Math.floor((d-1.75)/.85*8),0,8),z=Math.floor((d-2.85)*24)/24;if(m<8)D(F.keep('mt'+m,()=>O.thin(F.keep('mtG',()=>O.raw('mane',{sk:'d'})),m)));
    if(z<0){D(F.keep('mask',()=>K.bake(F.mask())));const n=cl(Math.floor((d-2.25)/.1),0,4);if(n)D(F.keep('ri'+n,()=>F.rift(n)),d>2.6&&!RMO?(fst(d,20)%2?1:-1):0);}
    else for(const sd of[-1,1]){const k=z+(sd>0?.05:0);D(F.keep('hf'+sd,()=>O.half(F.mask(),sd)),sd*Math.round(1+k*12),Math.round(200*k*k-(sd<0?6:9)*k));}}c.restore();return;}
  for(const k of O.ORD)D(F.ly(k,F.part(k,o)));c.restore();},
 chg(s){return s.p2t!=null&&s.p2t<F.PT;}, /* the change to phase 2 is playing */
 rift(n){const G=O.G();O.rift(G,n);return K.bake(G);},
 keep(k,fn){let v=F.M.get(k);if(v===undefined){v=fn();F.M.set(k,v);}return v;},mask(){return F.keep('maskG',()=>O.head(O.G(),{...F.calmP('d'),noMane:1}));},
 shutP(sk){return{sk,open:0};},calmP(sk){return{sk,open:0,sad:1,m:-1,noAp:1};},
 /* only what a layer needs, so its key is short and it is painted once */
 part(k,o){const S={sk:o.sk};if(k==='mane'){S.sw=o.sw;S.fl=o.fl;}else if(k==='face'){S.m=o.m;S.nf=o.nf;}else if(k==='eyes'){S.open=o.open;S.look=o.open?o.look:0;S.hot=o.hot;}else if(k==='brows'){S.up=o.up;S.sad=o.sad;S.pu=o.sk==='r'?o.pu:0;}else if(k==='crown')S.noAp=o.noAp;return S;},
 /* getting ready: every pose she will need, painted one at a time while nothing is happening */
 jobs(p2){const J=[],sk=p2?'r':'g',L=(k,o)=>J.push(()=>F.ly(k,F.part(k,{sk,sw:0,fl:0,m:0,nf:0,open:1,look:0,hot:0,up:0,sad:0,pu:0,...o})));
  for(const M of p2?[9,10]:[7,9])for(const m of new Set([2,Math.round(M*.6),M,M-1,Math.round(M*.5)]))L('face',{m,nf:1});L('face',{m:1,nf:1});L('face',{m:1});L('face',{nf:1});
  for(let look=-2;look<3;look++){L('eyes',{look});L('eyes',{look,open:2,hot:1});}L('eyes',{open:0});for(const up of[-1,2])for(let pu=0;pu<=p2;pu++)L('brows',{up,pu});for(const fl of[0,1,2])for(const sw of[0,1,2])L('mane',{fl,sw});
  if(!p2){J.push(()=>F.whole(F.shutP('g')));J.push(()=>F.whole(F.shutP('r')));for(let n=1;n<10;n++)J.push(()=>F.turn(F.shutP('g'),F.shutP('r'),n,O.SK.r.hot,0));for(const m of[0,2,6,10,9,5])L('face',{sk:'r',m,nf:1});for(const k of O.ORD)J.push(()=>F.ly(k,F.part(k,{sk:'r',sw:0,fl:0,m:0,nf:0,open:0,look:0,hot:0,up:0,sad:0,pu:0})));L('horns',{sk:'r'});L('crown',{sk:'r'});L('brows',{sk:'r',up:2});L('brows',{sk:'r',up:2,pu:1});for(let look=-2;look<3;look++)L('eyes',{sk:'r',look,open:2,hot:1});L('mane',{sk:'r',fl:2});L('mane',{sk:'r',fl:1});}
  L('face',{m:4});L('face',{m:7});L('crown',{noAp:1});for(const k of['horns','crown','brows','eyes','face'])L(k,{...F.calmP(sk)});J.push(()=>F.keep('mask',()=>K.bake(F.mask())));for(const sd of[-1,1])J.push(()=>F.keep('hf'+sd,()=>O.half(F.mask(),sd)));for(let m=0;m<8;m++)J.push(()=>F.keep('mt'+m,()=>O.thin(F.keep('mtG',()=>O.raw('mane',{sk:'d'})),m)));for(let n=1;n<5;n++)J.push(()=>F.keep('ri'+n,()=>F.rift(n)));L('brows',{up:4});L('brows',{up:3});L('eyes',{open:2});J.push(()=>F.whole(F.calmP(sk)));J.push(()=>F.whole(F.calmP('d')));for(let n=0;n<10;n++)J.push(()=>F.turn(F.calmP(sk),F.calmP('d'),n,p2?O.SK.r.hot:['#6d6870','#8f8a8c','#d4cec8'],1));return J;},
 bg0(c,g,s,t){if(!(s.p>0))return;const Y=F.lay(g);F.build(g,s);const dead=s.dnt!=null,dn=dead?s.dnt:0,u=Math.min(1,s.age/1.2),p2=s.p2t!=null,f=RMO?0:fst(t,1.4)%2,dy=Math.round(Math.pow(1-u,2)*30+(dead&&dn>1.6?Math.pow(Math.min(1,(dn-1.6)/2),2)*40:0))*Y.Q,
   a=dead?Math.max(0,1-Math.max(0,dn-1.4)/1.9):1;if(!s.cv['g'+f])return;let up=0;const cw=s.cw*Y.Q,cv=(k,sy)=>{const I=s.cv[k+f];c.drawImage(I,s.ox,s.oy+sy,cw,s.chh*Y.Q);
   /* held sideways her canopy carries on to both edges of the window: the same picture, mirrored each time, its outermost 8 cells tucked under */if(up&&G.wd){const[a,b]=fxWE(g),st=cw-16*Y.Q;for(const sd of[-1,1])for(let n=1;n<6&&(sd<0?s.ox+8*Y.Q-(n-1)*st>a:s.ox+cw-8*Y.Q+(n-1)*st<b);n++){const x=s.ox+sd*n*st;c.save();if(n&1){c.translate(2*x+cw,0);c.scale(-1,1);}c.beginPath();c.rect(x+8*Y.Q,-9*g.H,st,18*g.H);c.clip();c.drawImage(I,x,s.oy+sy,cw,s.chh*Y.Q);c.restore();}}};c.save();c.globalAlpha=s.p*Math.ceil(a*u*3)/3;c.imageSmoothingEnabled=false;
  /* autumn spreads through the tree from her face as she burns */const k=p2?s.p2t:0,tr=p2&&!RMO&&k<1.35&&!dead,R=tr?Math.max(0,(k-.45)/.9)*Math.hypot(Y.sr-Y.sl,g.bot-Y.hb)*.95:0;
  const lay=sy=>{if(!p2||tr)cv('g',sy);else{cv('r',sy);return;}if(R){c.save();c.beginPath();const h=5*Y.Q,cy=Y.hb+16*Y.Q;for(let y=Math.floor(-R/h)*h;y<R;y+=h){const w=fq(Math.sqrt(Math.max(0,R*R-y*y)),h);if(w>0)c.rect(Y.x0-w,cy+y,2*w,h);}c.clip();cv('r',sy);c.restore();}};
  c.save();c.beginPath();c.rect(-4*g.W,Y.rim-2*Y.Q,9*g.W,3*g.H);c.clip();lay(dy);
  if(p2&&!tr&&!dead&&s.cr){const pu=RMO?1:fst(t,3)%2;for(const[i,j]of s.cr)fxR(c,s.ox+i*Y.Q,s.oy+j*Y.Q+dy,Y.Q,(i+j+pu)%2?'#ff8a2a':'#ffd040');}c.restore();
  c.save();c.beginPath();c.rect(-4*g.W,-g.H,9*g.W,Y.rim-2*Y.Q+g.H);c.clip();up=1;lay(-dy);c.restore();c.restore();
  if(!dead||dn<4.2){c.save();if(!dead)c.translate(0,-Math.round(dy*.6/Y.Q)*Y.Q);F.face(c,g,s,t,Y);c.restore();}},
 tick(s,g,dt,A){bossT(s,dt);const dead=s.dnt!=null,Y=F.lay(g),Q=F.hq(Y),R=(a,b)=>a+Math.random()*(b-a),shake=(a,d)=>{if(!RMO)A.shakeJar(a*(g.K||1),d);},hy=fq(Y.hb,Y.Q)+Y.dy*Q;
  if(s.a0==null||s.age<s.a0){s.cm=0;s.ap=null;s.ff={};s.lf=0;s.sn=0;s.snt=4;s.bk=0;s.bt=3;s.job=null;}s.a0=s.age;if(s.cm>0)s.cm-=dt;
  if(!dead){const m=s.p2t!=null?1:0;if(s.jm!==m||!s.job){s.jm=m;s.job=F.jobs(m);s.jn0=0;}if(s.job.length&&s.age>F.IN&&!F.chg(s)&&++s.jn0%3===0)s.job.shift()();}
  const once=(n,on,fn)=>{if(on&&!s.ff[n]){s.ff[n]=1;fn();}};
  const leaf=(n,p,cols,v)=>{if(RMO)n=Math.min(n,8);for(let k=0;k<n;k++){const a=R(-Math.PI,Math.PI),w=R(.5,1)*v;A.add({k:'sq',x:Y.x0+Math.cos(a)*24*Q,y:hy+(16+Math.sin(a)*18)*Q,vx:Math.cos(a)*w,vy:Math.sin(a)*w*.7-40,g:120,dr:1.2,T:R(1.1,2),col:cols[k%cols.length],s:k%3?2:1,sw:5,sf:3,ph:k,fa:.7,ly:0});}};
  const GC=['#24702c','#4fa637','#94d653','#ff86b4'],RC=['#a82414','#e4551a','#ffab3a'];
  if(!dead&&s.p2t==null)once('in',s.age>F.WK+.2&&s.age<F.IN,()=>{shake(4,.5);leaf(26,1,GC,230);});
  /* idle: a snarl with a hot breath, a blink */
  if(!dead&&s.age>F.IN&&!F.chg(s)){if(s.sn>0){s.sn-=dt;if(!RMO&&s.sn<.85&&s.sn>.35&&Math.random()<dt*34)for(const sd of[-1,1])A.add({k:'sq',x:Y.x0+sd*3.5*Q,y:hy+27*Q,vx:sd*R(30,70),vy:R(25,60),g:-90,T:R(.5,.9),col:s.p2t!=null?['#ff8420','#ffe07a','#d62a10'][Math.random()*3|0]:['#f07a18','#ffd23c','#b98a52'][Math.random()*3|0],s:Math.random()<.4?2:1,fa:.4,ly:0});}
   else if(!(s.cm>0)&&(s.snt-=dt)<0){s.sn=1.1;s.snt=s.p2t!=null?R(2.6,4.6):R(4.5,8);}
   if(s.bk>0)s.bk-=dt;else if((s.bt-=dt)<0){s.bk=.13;s.bt=R(2.8,6);}
   /* phase 2: embers climb off her */if(s.p2t!=null&&!RMO&&Math.random()<dt*9)A.add({k:'sq',x:Y.x0+R(-34,34)*Q,y:hy+R(4,34)*Q,vx:R(-14,14),vy:-R(20,50),T:R(.8,1.5),col:['#ff8420','#ffe07a','#e4551a'][Math.random()*3|0],s:1,fa:.4,ly:0});}
  /* leaves drift down from the canopy now and then, autumn leaves fast in phase 2 */
  s.lf-=dt;if(!RMO&&s.age>1&&(!dead||s.dnt<.3)&&s.lf<=0){s.lf=s.p2t!=null?.18:.55;const x=Y.sl+Math.random()*(Y.sr-Y.sl),y=Y.hb+8*Y.Q+Math.random()*6*Y.Q,cols=s.p2t!=null?['#b8401a','#ec7a26','#6a1c0c']:['#3d8a2a','#7cc84a','#ff9ec4'];A.add({k:'fn',x,y,vx:(Math.random()-.5)*30,vy:30+Math.random()*30,T:3,fa:.7,ly:0,ph:Math.random()*6,col:cols[Math.floor(Math.random()*3)],d:(c,q,g2)=>{const P=g2.P,sx=q.x+Math.sin(q.t*3+q.ph)*10,f=Math.floor(q.t*6+q.ph)%2;fxR(c,sx-P,q.y,P,'k',f?3:2,f?2:3);c.fillStyle=q.col;c.fillRect(fq(sx,P),fq(q.y,P),P*(f?2:1),P*(f?1:2));}});}
  if(!dead&&s.p2t!=null){once('p2a',s.p2t>.25&&s.p2t<.95,()=>shake(2.5,.7));once('p2',s.p2t>.97&&s.p2t<F.PT,()=>{shake(8,.6);leaf(44,1,RC,330);for(let k=0;k<(RMO?6:26);k++)A.add({k:'sq',x:R(Y.sl,Y.sr),y:Y.hb+R(0,14)*Y.Q,vx:R(-30,30),vy:R(40,120),T:R(2,3),col:RC[k%3],sw:6,sf:3,ph:k,fa:.7});});}
  if(dead){if(!s.ff.go){s.ff.go=1;s.dsk=s.p2t!=null?'r':'g';shake(6,.5);}const cols=s.dsk==='r'?RC:GC;
   once('fall',s.dnt>1.3,()=>{for(let k=0;k<(RMO?12:70);k++)A.add({k:'sq',x:R(Y.sl,Y.sr),y:Y.hb+R(0,18)*Y.Q,vx:R(-35,35),vy:R(30,120),T:R(2,3.4),col:[...cols,'#6d6870'][k%(cols.length+1)],s:k%4?1:2,sw:6,sf:3,ph:k,fa:.75,dl:R(0,1)});});
   once('split',s.dnt>2.85,()=>{shake(6,.4);if(!RMO)for(let k=0;k<26;k++)A.add({k:'sq',x:Y.x0+R(-3,3)*Q,y:hy+R(-6,48)*Q,vx:R(-150,150),vy:R(-120,20),g:420,T:R(.6,1.1),col:['#8f8790','#6a6270','#b5adb0'][k%3],s:k%3?1:2,ly:0});});
   if(s.dnt>.5&&!s.ap){s.ap={x:Y.x0,y:hy,vx:70,vy:-190};A.burst(s.ap.x,s.ap.y,['y','Y','w'],14,{v:170,T:.5});}}
  if(s.ap){const q=s.ap;q.vy+=900*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.y>g.bot-4*g.P){q.y=g.bot-4*g.P;q.vy*=-.4;q.vx*=.7;}if(q.x>g.R-4*g.P){q.x=g.R-4*g.P;q.vx=-Math.abs(q.vx)*.6;}}},
 ev(s,n,o,A,g){if(!s.l.p||s.dnt!=null||F.chg(s)||s.age<F.IN||!F.EVS.includes(n)||n==='drop')return;if(!(s.cm>F.CM*.5))s.cm=F.CM;s.sn=0;if(!RMO){const Y=F.lay(g),cols=s.p2t!=null?['#e4551a','#ffab3a','#ffd890']:['#ff9ec4','#fff4f8','#e8508a'];for(let k=0;k<10;k++)A.add({k:'sq',x:Y.x0+(Math.random()-.5)*60*Y.Q,y:Y.hb+10*Y.Q,vx:(Math.random()-.5)*110,vy:20+Math.random()*60,T:1.6,col:cols[k%3],sw:6,sf:3,ph:k,fa:.7,ly:0});}}
});})();
