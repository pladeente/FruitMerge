/* The Reaper's jar scene: three forms. Loads after fx.js and reaper.js; replaces FXS.B_reaper, ARENA.B_reaper and BSKYB.reaper.
   form 1, the small one: stands on the right end of the rim, a pale moon behind him.
   form 2, the giant: he grows when the rule changes (phase 2), the moon goes black.
   form 3: at AT.last of the target left his hood burns off and the lock bursts; the Mark of Death (mark()) starts.
   Reads l: p, ph, done, hx, hy, hr (as today), hp = 1 - jar score / target, qn = the Orchard Queen's jar (he stays small), map = his run map, mk = {x,y,r,n,of} the marked fruit and the drops it has left. */
(function(){
RPR.tone(2); /* look B, Dee's pick */const {C,cl,lp}=RPR,K=NBK,{put,part,ell,cap,chain,by,hs,bake}=K,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);},st=(v,f)=>Math.floor(v*f+.001)/f;
BSKYB.reaper=1.1;FXBD.reaper=4.4;
const A1={sky:['#04080f','#17393e'],sk:['#0e2a32','#07161d'],cl:['#0e2832','#091b24']},A2={sky:['#0c0209','#5e1620'],sk:['#360a1a','#180510'],cl:['#380c1c','#210714']};
ARENA.B_reaper={sky:A1.sky,gr:'#060b12',sc:'grave',sk:A1.sk,cl:{n:6,v:-30,c:A1.cl,y:[0,.5],s:1.4},wx:'ash',wn:.8,wc:['#bff4e4','#6ab8a8'],dk:0,jar:['#1c4450',.10],vg:.5};
const TEAL=['#0f2c35','#1f5557','#4d9e8f','#d2fae6'],RED=['#3a0c1a','#7a1c24','#c8472c','#ffcf8a'],EMB=['#1f5557','#38c9a0','#a8ffe0','#ffffff'],EMR=['#7a1c24','#ff3b1f','#ffb03a','#fff6c8'];
const CRT=[[-6,-4,4],[5,3,5],[-3,8,3],[8,-7,2.5]];
const mk=(fn,d)=>{const G=K.grid(...(d||[160,240,80,96]));G.ol=C.ol;fn(G);return bake(G);},SG=[96,84,56,68],Z={ey:[56,26,28,66],hd:[80,76,40,94],lo:[78,54,39,40],rh:[54,38,58,14],arm:[112,96,26,66],la:[46,52,64,50],sc:[160,180,80,96],mane:[108,82,54,98],ch:[90,48,45,38],cape:[104,52,52,58],sun:[130,106,64,98]}; /* a grid no bigger than the part: a bake costs by its area */
const F=FXS.B_reaper={L:null,AT:{last:.25},
 /* seconds: the entrance, the growth, the change to form 3, a reap (small, giant) */
 IN:1.9,GT:3.3,BT:2.5,RS:.8,RT:1.25,
 X1:31, /* where the small one stands, cells right of the jar's middle */
 lay2(g){const W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,z=Math.min(g.z0||ZBS,H/(BSKYB.reaper*W+H-l0)),hb=H+(60-H)/z,rim=fxRim(g),Q=Math.min(fxBP(g),Math.floor((rim-hb)/84*20)/20),x0=Math.round((g.L+g.R)/2/Q)*Q,Y={Q,x0,rim:Math.round(rim/Q)*Q,k:W+'x'+H+':'+Q};if(!F.L||F.L.k!==Y.k)F.L={k:Y.k,m:new Map()};return Y;},
 p(k,fn,d){let v=F.L.m.get(k);if(v===undefined){v=mk(fn,d);F.L.m.set(k,v);if(F.L.m.size>900){const o=F.L.m.keys().next().value;F.L.m.delete(o);}}return v;},
 blit(c,b,Y,dx=0,dy=0){if(b)c.drawImage(b.cv,Y.x0+(b.ax+dx)*Y.Q,Y.rim+(b.ay+dy)*Y.Q,b.w*Y.Q,b.h*Y.Q);},

 /* ---- the sky: u 0 a pale moon .. 8 the black sun, its rings of light flat like the banded skies ---- */
 sun(u,red){return F.p('sun'+u+red,G=>{const e=u/8,R=red?RED:TEAL,rm=lp(15,34,sm(.45,1,e)),cy=lp(-41,-50,e),cx=lp(-22,0,sm(.1,1,e)),bx=cx+lp(-2.3,0,sm(0,.55,e))*rm,ring=sm(.5,1,e);for(let j=-96;j<6;j++)for(let i=-62;i<62;i++){const x=i+.5,y=j+.5,r=Math.sqrt((x-cx)**2+(y-cy)**2);if(r>rm+20)continue;const rb=r<rm?Math.sqrt((x-bx)**2+(y-cy)**2):0;let c=null;if(r<rm){c=rb<rm*1.02&&e>0?(rb>rm*.96&&e<.6?R[1]:'#07040f'):(Math.hypot(x-cx+5,y-cy+4)<rm*.62?R[3]:r>rm-2?'#8fd0bc':'#b9ead6');if(c!=='#07040f'&&c!==R[1]&&CRT.some(q=>Math.hypot(x-cx-q[0],y-cy-q[1])<q[2]))c='#7dbfae';}
   else{const o=r-rm,b=[2,6,12,19].map(q=>q*ring);if(ring>0){c=o<b[0]?R[3]:o<b[1]?R[2]:o<b[2]?R[1]:o<b[3]?R[0]:null;const q=b.find(v=>o>=v-1.4&&o<v);if(q===b[3]&&(i+j)&1)c=null;}else if(o<2.5&&(i+j)&1)c=R[1];else if(o<1.4)c=R[2];}
   if(c)put(G,i,j,c);}},Z.sun);},

 /* ---- the small one ---- */
 sIDLE:[13,-16,.0],
 sSwing(k){const I=F.sIDLE,B=[14,-20,-.62],E=[9,-15,1.32],m=(p,q,u)=>p.map((v,i)=>lp(v,q[i],u));if(k<.22)return m(I,B,1-Math.pow(1-cl(st(k,30)/.2,0,1),2));if(k<.27)return B;if(k<.37)return m(B,E,Math.pow(cl(st(k-.27,60)/.09,0,1),1.6));if(k<.52)return E;return m(E,I,sm(0,1,st(k-.52,20)/.26));},
 sBody(f,br,w){return F.p('sb'+f+br+w,G=>{RPR.sRobe(G,f,{br});RPR.sKeys(G,w);},SG);},
 sHead(lx,br){return F.p('sh'+lx+br,G=>RPR.sHood(G,lx,br),SG);},
 sEye(lx,br,f,big){return F.p('se'+[lx,br,f,big],G=>RPR.sEyes(G,lx,br,C.eye,f,big),SG);},
 sScy(q){return F.p('ss'+q.map(v=>v.toFixed(2)),G=>RPR.scythe(G,q[0],q[1],q[2],{k:.42,U:28,dn:16}),SG);},
 sArm(q){return F.p('sa'+q.map(v=>v.toFixed(2)),G=>RPR.sArm(G,...q),SG);},
 sAll(G){RPR.scythe(G,...F.sIDLE,{k:.42,U:28,dn:16});RPR.sRobe(G,0);RPR.sKeys(G,0);RPR.sHood(G,0);RPR.sArm(G,...F.sIDLE);},
 /* whole, crumbling: n of 12 steps gone */
 sAsh(n){return F.p('sx'+n,G=>{F.sAll(G);RPR.eat(G,n/12,EMB,-38,2,.45);},SG);},
 small(c,Y,s,t){const X=F.X1,a=s.age,D=(b,dx=0,dy=0)=>F.blit(c,b,Y,X+dx,dy);
  if(s.dnt!=null){const d=s.dnt,n=cl(Math.floor((d-.55)/1.25*12),0,12);if(n<12){const sh=d<.5?(fst(t,18)%2):0;D(F.sAsh(n),sh);if(d<.9&&fst(t,16)%3)D(F.sEye(0,0,0,d<.12),sh);}return;}
  if(a<F.IN){const n=12-cl(Math.floor((a-.25)/1.05*12),0,12);if(n>=12)return;if(n>0){D(F.sAsh(n));return;}}
  const gk=s.fm===2?s.ct:null,k=s.rp>0?F.RS-s.rp:9;let q=k<F.RS?F.sSwing(k):F.sIDLE,dy=0;const br=RMO?0:fst(t,2.2)%4===1||fst(t,2.2)%4===2?1:0,hx=s.l.hx!=null?s.l.hx:0,lx=gk!=null?0:cl(Math.round((hx-Y.x0-X*Y.Q)/(34*Y.Q)),-1,1),h=RMO?0:fst(t,5)%5,w=[0,1,0,-1][RMO?0:fst(t,2.6)%4];
  if(gk!=null){const u=st(gk,20);q=[13,-16-(u<.34?5*sm(0,.3,u):u<.44?5*(1-(u-.34)/.1):0),0].map((v,i)=>i===1?Math.round(v):v);}
  const fr=k>.24&&k<.6;if(!fr)D(F.sScy(q),0,dy);D(F.sBody(h,br,w),0,dy);D(F.sHead(lx,br),0,dy);const hot=k<.55||gk>.3||s.fl>0;if(a>F.IN-.45&&(hot||s.bk<=0))D(F.sEye(lx,br,fst(t,8)%2,hot?1:0),0,dy);
  if(fr){if(k>.28&&k<.46){const p=F.sSwing(Math.max(.27,k-.07));if(q[2]-p[2]>.05)D(F.smear(p,q,.42,0,SG,28));}D(F.sScy(q),0,dy);}D(F.sArm(q),0,dy);},

 /* ---- the smear of a sweep between two grips: three flat tones, solid at the blade ---- */
 smear(q0,q1,k,hot,d,u0){return F.p('sm'+[...q0,...q1].map(v=>v.toFixed(2))+k+hot,G=>{const R=hot?['#3a1070','#7a24d0','#e6a8ff']:['#2e5a68','#7fb8bc','#eafff8'],n=Math.round(90*Math.max(.6,k)),L=100*k,U=u0||44*k,tk=(k<.6?1.15:1)*k;const XE=[],YE=[];for(let e=6;e<=100;e++){const v=e/100;XE[e]=4*k-v*L;YE[e]=-U-6*k-9*k*Math.sin(Math.min(1,v*1.15)*Math.PI*.55)+34*k*Math.pow(v,2.3)+18*tk*Math.pow(1-v,.62);}for(let a=0;a<n;a++){const u=a/n;if(u<.22)continue;const gx=lp(q0[0],q1[0],u),gy=lp(q0[1],q1[1],u),an=lp(q0[2],q1[2],u),cs=Math.cos(an),sn=Math.sin(an);for(let e=6;e<=100;e+=k<.6?2:1.0){const v=e/100,x=XE[e],y=YE[e],X=Math.floor(gx+x*cs+y*sn),Z=Math.floor(gy-x*sn+y*cs),f=u*(.4+.6*v);if(f<.22)continue;if(f<.45&&(X+Z)&1)continue;const c=R[f<.5?0:f<.8?1:2];put(G,X,Z,c);put(G,X+1,Z,c);}}},d);},

 /* ---- the giant ---- */
 IDLE:[52,-30,.02],BACK:[59,-37,-.34],CUT:[5,-29,1.12],
 swing(k,again){const I=again?F.MID:F.IDLE,B=F.BACK,E=F.CUT,m=(p,q,u)=>p.map((v,i)=>lp(v,q[i],u));if(k<.34)return m(I,B,1-Math.pow(1-cl(st(k,30)/.34,0,1),2.2));if(k<.38)return B;if(k<.54)return m(B,E,Math.pow(cl(st(k-.38,60)/.15,0,1),1.7));if(k<.74){const u=st(k-.54,20)/.2;return[E[0]-2*Math.sin(u*Math.PI),E[1],E[2]+.08*Math.sin(cl(u,0,1)*Math.PI*.9)];}if(k<1.25)return m(E,F.IDLE,sm(0,1,st(k-.74,30)/.51));return F.IDLE;},
 now(s,t){const k=s.rp>0?F.RT-s.rp:9,ag=s.ag&&k<.34;return{k,q:k<F.RT?F.swing(k,ag):F.IDLE,front:!!(ag||k>=.34&&k<1.12)};},
 robe(f){return F.p('robe'+f,G=>RPR.robe(G,{sw:[0,1,1.7,1,0,-1,-1.7,-1][f]}));},
 scy(q,h){return F.p('sc'+q.map(v=>v.toFixed(2))+h,G=>RPR.scythe(G,q[0],q[1],q[2],{hot:h}),Z.sc);},
 arm(q,open){return F.p('ar'+q.map(v=>v.toFixed(2))+(open||0),G=>{RPR.sleeve(G,[[32,-36,8],[lp(32,q[0],.5)+8,lp(-36,q[1],.5)+12,9],[q[0]+6,q[1]+3,8]],{s:1});if(!open)RPR.fist(G,q[0]+1,q[1],q[2]);},Z.arm);},
 larm(){return F.p('la',G=>RPR.sleeve(G,[[-32,-36,8],[-42,-24,9],[-33,-11,9]],{s:1}),Z.la);},
 head(lx,h,jw,cg){return F.p('hd'+[lx,h,jw,cg],G=>{if(h)RPR.collar(G);else RPR.hood(G,{lx});RPR.skull(G,{lx,shade:h?6:10,jaw:jw});if(cg>0)RPR.crown(G,{lx,hot:h,g:cg});},Z.hd);},
 /* the hood on its own, burning: n of 8 */
 burn(n){return F.p('bu'+n,G=>{RPR.hood(G,{lx:0});RPR.eat(G,n/8,EMR,-72,-20,.35);},Z.hd);},
 bones(jw){return F.p('bo'+jw,G=>{RPR.collar(G);RPR.skull(G,{shade:8,jaw:jw});RPR.crown(G,{hot:1});},Z.hd);},
 eye(lx,h,f){return F.p('ey'+[lx,h,f],G=>RPR.eyes(G,lx,0,h?C.eye2:C.eye,f),Z.ey);},
 eyeB(lx,h){return F.p('eb'+[lx,h],G=>{const R=h?C.eye2:C.eye;RPR.eyes(G,lx,0,R,0);for(const s of[-1,1])for(const[a,b,k]of[[13,-3,0],[14,-4,1],[15,-5,1],[16,-6,0],[12,-3,0],[14,-2,0],[13,-1,1],[15,-3,0]])put(G,s<0?-a-1+lx:a+lx,-50+b,R[k]);},Z.ey);},
 lock(n){return F.p('lo'+n,G=>{RPR.lock(G);if(n)for(const[a,b,k]of[[-1,-15,1],[-2,-14,1],[0,-13,1],[-1,-12,1],[2,-11,2],[1,-10,2],[3,-9,2],[-3,-8,2],[-4,-7,2],[-5,-6,3],[4,-6,3],[5,-5,3],[0,-6,3],[-1,-5,3],[-6,-3,3],[6,-13,3],[-7,-12,3]])if(k<=n)put(G,a,b,k===1?EMR[3]:EMR[2]);},Z.lo);},
 rh(up,h){return F.p('rh'+up,G=>RPR.rimHand(G,-31,1,up),Z.rh);},
 grow(e,f){return F.p('gr'+e.toFixed(2)+f,G=>RPR.grow(G,e,f,EMB),[160,100+Math.round(134*Math.pow(cl((e-.35)/.65,0,1),1.4)),80,96]);},
 /* how grown he is, k seconds in: three surges, each overshoots */
 ge(k){const q=st(k,24),up=(a,b,k0,d)=>{const u=cl((q-k0)/d,0,1);return a+(b-a)*(1+.16*Math.sin(u*Math.PI)*u)*sm(0,1,u);};return q<.95?up(0,.24,.62,.2):q<1.45?up(.24,.54,1.0,.24):Math.min(1.04,up(.54,1,1.5,.42));},
 /* the giant whole, crumbling: n of 14 */
 /* its base is painted a part at a time (abs), so it can be got ready quietly beforehand */
 abs:[(G,h)=>RPR.robe(G),(G,h)=>RPR.cape(G),(G,h)=>{if(h)RPR.chest(G,0);},(G,h)=>{if(h)RPR.collar(G);else RPR.hood(G,{});},(G,h)=>RPR.skull(G,{shade:h?6:10,jaw:5}),(G,h)=>{if(!h)RPR.lock(G);},(G,h)=>RPR.sleeve(G,[[-32,-36,8],[-42,-24,9],[-33,-11,9]],{s:1}),(G,h)=>RPR.sleeve(G,[[32,-36,8],[46,-21,9],[58,-27,8]],{s:1})],
 base(h,all){const k='abase'+h;let G=F.L.m.get(k);if(!G){G=K.grid(160,240,80,96);G.ol=C.ol;G.st=0;F.L.m.set(k,G);}do{if(G.st<F.abs.length)F.abs[G.st++](G,h);}while(all&&G.st<F.abs.length);return G;},
 ash(n,h){const k='ash'+n+h;if(!F.L.m.has(k)){const b=F.base(h,1),G={...b,c:b.c.slice()};if(n)RPR.eat(G,n/14,h?EMR:EMB,-76,120,.6);F.L.m.set(k,bake(G));}return F.L.m.get(k);},
 /* getting ready: every pose he will need is drawn once ahead of time, one every third frame while he is only standing there, so a swing, the growth or the defeat never bakes in the middle. Each job draws one coming moment on a canvas that draws nothing */
 NUL:(()=>{const n=()=>{};return new Proxy({},{get:(o,k)=>k in o?o[k]:n,set:(o,k,v)=>{o[k]=v;return true;}});})(),
 jobs(fm,s,g){const J=[],T=F.RT,at=(o,f)=>J.push(()=>{const q={...s,rp:0,ag:0,fl:0,ct:null,dnt:null,di:-1,bk:0,l:{...s.l,mk:null},...o};f(q);}),bd=q=>{F.body(F.NUL,g,q,0,F.lay2(g));if(!q.l.map&&F.fr0)F.fr0(F.NUL,g,q,0);};
  const sw=(m,R0)=>{for(let k=0;k<R0;k+=k>.26&&k<.57?1/60:1/30)at({fm:m,rp:R0-k-.0005},bd);if(m>1)for(let k=0;k<.34;k+=1/30)at({fm:m,rp:R0-k-.0005,ag:1},bd);};
  if(fm===1){sw(1,F.RS);for(let k=.02;k<F.GT;k+=1/24)at({fm:2,ct:k},bd);for(let u=0;u<=8;u++)J.push(()=>F.sun(u,0));for(let i=0;i<8;i++)J.push(()=>F.robe(i));for(let n=0;n<12;n++)J.push(()=>F.sAsh(n));}
  else if(fm===2){sw(2,T);for(let lx=-2;lx<3;lx++)J.push(()=>{F.head(lx,0,0,1);F.eye(lx,0,0);F.eye(lx,0,1);F.eye(lx,0,2);F.eyeB(lx,0);});for(let i=0;i<4;i++)J.push(()=>F.rh(i,0));for(let i=0;i<8;i++)J.push(()=>F.base(0));for(let k=.02;k<F.BT;k+=1/24)at({fm:3,ct:k},bd);J.push(()=>F.sun(8,1));for(let n=0;n<14;n++)J.push(()=>F.ash(n,0));}
  else{sw(3,T);for(let lx=-2;lx<3;lx++)J.push(()=>{F.head(lx,1,0,1);F.eye(lx,1,0);F.eye(lx,1,1);F.eye(lx,1,2);F.eyeB(lx,1);});for(let i=0;i<8;i++)J.push(()=>F.base(1));for(let n=0;n<14;n++)J.push(()=>F.ash(n,1));}
  if(fm>1)for(let u=0;u<1.3;u+=1/24)J.push(()=>F.scy([52+st(u,24)*10,-30+st(u,24)**2*120,.02-st(u,24)*1.1],fm===3?1:0));return J;},

 tick(s,g,dt,A){bossT(s,dt);const l=s.l,dead=s.dnt!=null,Y=F.lay2(g),{Q,x0,rim}=Y,R=(a,b)=>a+Math.random()*(b-a),shake=(a,d)=>{if(!RMO&&!l.map)A.shakeJar(a*(g.K||1),d);};F.cur=s;
  if(!l.map&&!dead&&s.fm!=null){if(s.wfm!==s.fm||s.wk!==Y.k){s.wfm=s.fm;s.wk=Y.k;s.job=F.jobs(s.fm,s,g);s.wn0=0;}if(s.job.length&&s.ct==null&&++s.wn0%3===0)s.job.shift()();}
  if(s.age<=dt*1.01||s.fm==null)Object.assign(s,{fm:1,ct:null,rp:0,nx:0,ag:0,fl:0,bk:0,bt:3,dr:4,di:-1,q:{},wT:null,dgo:null,arp:null});
  /* which form the score calls for */
  const hp=l.hp!=null?l.hp:1,want=l.qn||l.map?1:l.ph>=2?(hp<=F.AT.last?3:2):1;
  if(!dead){if(s.ct==null&&want>s.fm){s.fm++;s.ct=s.fm===2&&s.age<.3?1.45:0;s.q={};s.rp=0;s.nx=0;if(RMO)s.ct=9;} /* a jar that starts in phase 2 (Ripeness 8): he comes up already growing */
   if(s.ct!=null){s.ct+=dt;const k=s.ct,at=(n,T,fn)=>{if(k>=T&&!s.q[n]){s.q[n]=1;if(k<T+.3)fn();}};
    if(s.fm===2){at('butt',.44,()=>{shake(4,.3);A.burst(x0+(F.X1+13)*Q,rim,EMB,10,{v:150,vy:-60,s:2});s.fl=.4;});at('g1',.64,()=>shake(4,.25));at('g2',1.02,()=>shake(6,.3));at('g3',1.55,()=>{shake(9,.55);A.burst(x0,rim-30*Q,EMB,26,{v:300,vy:-40,g:60,s:2,T:1,w:60*Q});});at('hand',2.22,()=>{shake(7,.35);A.burst(x0-31*Q,rim+2*Q,['#ecdcb6','#8a6c70','#4d9e8f'],10,{v:140,vy:-70,s:2});});if(k>=F.GT)s.ct=null;}
    else{if(k>.15&&k<.95&&!RMO&&Math.random()<dt*26)A.add({k:'sq',x:x0+R(-22,22)*Q,y:rim-R(40,68)*Q,vx:R(-20,20),vy:-R(50,120),T:R(.4,.8),col:EMR[1+(Math.random()*3|0)],s:2,fa:.3});at('blow',.95,()=>{shake(9,.6);for(let i=0;i<14;i++){const a=R(-2.9,-.2),v=R(160,340);A.add({k:'sq',x:x0,y:rim-10*Q,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:520,T:R(.7,1.1),col:['#d6aa54','#966c28','#8494b4','#f4f8ff'][i%4],s:i%3?2:3});}A.burst(x0,rim-14*Q,C.fire,24,{v:260,vy:-90,g:-60,s:2,T:.9});});if(k>=F.BT)s.ct=null;}}}
  /* a reap */
  const T0=s.fm===1?F.RS:F.RT;if(s.rp>0)s.rp-=dt;if(s.fl>0)s.fl-=dt;if(s.nx>0&&s.ct==null&&!(s.rp>(s.fm===1?.1:.253))){s.ag=s.rp>0&&s.fm>1?1:0;s.nx=0;s.rp=T0;s.hit=0;}
  if(s.rp>0){const k=T0-s.rp;if(k>=(s.fm===1?.34:.5)&&!s.hit){s.hit=1;shake(s.fm===1?2.5:5,.3);}}
  /* idle life: he blinks (small), drums one finger after another on the rim (giant) */
  if(s.bk>0)s.bk-=dt;else if((s.bt-=dt)<0){s.bk=.12;s.bt=R(2.5,5);}
  if(s.di>=0){s.dp+=dt;if(s.dp>.11){s.dp=0;s.di++;if(s.di>7)s.di=-1;}}else if((s.dr-=dt)<0){s.di=0;s.dp=0;s.dr=R(5,9);}
  if(dead){const d=s.dnt;if(s.dgo==null){s.dgo=s.fm===1||s.fm===2&&s.ct!=null&&s.ct<1.5?1:2;s.dh=s.fm===3&&!(s.ct!=null&&s.ct<.95)?1:0;s.rp=0;s.nx=0;s.dq={};if(s.dgo===1)s.fm=1;shake(6,.4);}
   const at=(n,T,fn)=>{if(d>=T&&!s.dq[n]){s.dq[n]=1;fn();}};
   if(s.dgo===1){if(!RMO&&d>.55&&d<1.9&&Math.random()<dt*40)A.add({k:'sq',x:x0+(F.X1+R(-9,12))*Q,y:rim-R(2,34)*Q,vx:R(20,70),vy:-R(20,60),T:R(.5,1),col:['#38c9a0','#4c3650','#1f1136'][Math.random()*3|0],s:2,fa:.4});at('sl',1,()=>F.free(A,x0+F.X1*Q,rim-18*Q,3,Q,0));}
   else{at('crown',.7,()=>{shake(4,.3);if(!RMO)for(let k=0;k<5;k++){const vx=(k-2)*46+R(-12,12),vy=-R(150,230),a0=k*2,x=x0+(k-2)*8*Q,y=rim-70*Q;A.add({k:'fn',x,y,T:1.5,fa:.2,d:(c,q)=>{const b=F.L&&F.key(((a0+Math.floor(q.t*11))%8+8)%8),X=x+vx*q.t,Z=y+vy*q.t+330*q.t*q.t;if(b)c.drawImage(b.cv,fq(X,Q)+b.ax*Q,fq(Z,Q)+b.ay*Q,b.w*Q,b.h*Q);}});}});
    at('scy',1.25,()=>shake(5,.3));if(!RMO&&d>1&&d<3.3&&Math.random()<dt*70){const v=(d-1)/2.3;A.add({k:'sq',x:x0+R(-50,50)*Q*(.4+.6*v),y:rim+lp(-72,20,v)*Q+R(-8,8)*Q,vx:R(30,110),vy:-R(20,80),T:R(.6,1.3),col:(s.dh?['#ff3b1f','#4c1420','#1f1136']:['#38c9a0','#4c3650','#1f1136'])[Math.random()*3|0],s:Math.random()<.4?3:2,fa:.4});}
    at('sl',1.7,()=>F.free(A,x0,rim-24*Q,9,Q,s.dh));}}
 },
 /* the souls he kept go free */
 free(A,x,y,n,Q,h){if(RMO)n=Math.min(n,3);for(let k=0;k<n;k++){const a=-Math.PI/2+(k-(n-1)/2)*.27,v=70+hs(k,3)*70,dl=k%3*.12;A.add({k:'fn',x,y,T:2.2+dl,dl,fa:.75,d:(c,q)=>{const t=q.t-dl,b=F.L&&F.soul(0,(Math.floor(t*9)+k)%4,0),X=x+Math.cos(a)*v*t*1.3+Math.sin(t*4+k)*6,Z=y+Math.sin(a)*v*t*(1+t*.5);if(b)c.drawImage(b.cv,fq(X,Q)+b.ax*Q,fq(Z,Q)+b.ay*Q,b.w*Q,b.h*Q);}});}},
 key(a){return F.p('key'+a,G=>RPR.looseKey(G,a*Math.PI/4),[36,36,18,18]);},
 /* a freed soul, 8 cells wide: f a wave of its tail, dn diving back to your drops */
 soul(h,f,dn){return F.p('so'+[h,f,dn],G=>{const R=h?['#7a24d0','#c060ff','#f0d0ff','#ffffff']:['#1f8a72','#5fe0ba','#c8fff0','#ffffff'],s=dn?-1:1;part(G,G=>{for(let q=0;q<10;q++){const w=q<5?4:4-(q-4)*.75,ox=Math.round(Math.sin(q*.9+f*1.571)*(q>3?1+(q-3)*.2:0));for(let i=-Math.round(w);i<Math.round(w);i++){if(q===0&&Math.abs(i+.5)>2.6)continue;put(G,i+ox,s*(q-2),R[q<2?3:q<6?(i>1?1:2):q<8?1:0]);}}},{ol:'#0a1420'});for(const[a,b]of[[-3,0],[-2,0],[1,0],[2,0],[-3,1],[-2,1],[1,1],[2,1],[-1,3],[0,3]])put(G,a,b*s,'#0a1420');},[30,30,15,12]);},

 bg0(c,g,s,t){if(!s.l||s.l.map)return;const Y=F.lay2(g),a=fxArU(s),dead=s.dnt!=null,red=s.fm===3&&!(s.ct!=null&&s.ct<.95)?1:0,big=s.fm>1,AR=ARENA.B_reaper,P=red?A2:A1;AR.sky=P.sky;AR.sk=P.sk;AR.cl.c=P.cl;AR.wc=red?['#ffb03a','#c8472c']:['#bff4e4','#6ab8a8'];if(s.arp!==red){s.arp=red;for(const k in FXSC)if(k.startsWith('B_reaper|'))delete FXSC[k];}
  const u=!big?0:s.fm===2&&s.ct!=null?cl(Math.floor((s.ct-.25)/1.75*8),0,8):8;c.save();c.globalAlpha=a;c.imageSmoothingEnabled=false;F.blit(c,F.sun(u,red),Y);
  if(big&&!(s.fm===2&&s.ct!=null&&s.ct<2.05)&&!(dead&&s.dgo===1)){c.globalAlpha=dead?1:s.p;if(dead){const n=F.dn(s);if(n<14)F.blit(c,F.ash(n,s.dh),Y,F.dsh(s,t));}else{F.blit(c,F.robe(RMO?0:fst(t,3)%8),Y);const o=F.now(s,t);if(!o.front)F.blit(c,F.scy(o.q,s.fm===3?red:0),Y);}}c.restore();},
 dn(s){return cl(Math.floor((s.dnt-.8)/1.8*14),0,14);},dsh(s,t){return s.dnt<.8?(fst(t,20)%2?1:-1):0;},
 bg(c,g,s,t){if(!s.l||s.l.map)return;const Y=F.lay2(g);c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;F.body(c,g,s,t,Y);c.restore();},
 body(c,g,s,t,Y){const D=(b,dx,dy)=>F.blit(c,b,Y,dx,dy),k=s.ct;if(s.dnt!=null&&s.dgo===1||s.fm===1||s.fm===2&&k!=null&&k<.6){F.small(c,Y,s,t);return;}
  if(s.dnt!=null){F.dying(c,Y,s,t);return;}
  if(s.fm===2&&k!=null&&k<2.05){const e=F.ge(k),x=Math.round(lp(F.X1,0,sm(0,1,e))),f=fst(k,12)%4;D(F.p('gs'+e.toFixed(2),G=>RPR.scythe(G,lp(13,52,e),lp(-16,-30,e),.02,{k:lp(.42,1,e),U:lp(28,44,e),dn:lp(16,58,e)}),Z.sc),x);D(F.grow(e,f),x);return;}
  const lv=s.fm===2&&k!=null,ch=s.fm===3&&k!=null,burst=s.fm===3&&!(ch&&k<.95),hx=s.l.hx!=null?s.l.hx:g.W/2,lx=lv||ch?0:cl(Math.round((hx-Y.x0)/(40*Y.Q)),-2,2),o=F.now(s,t),h=burst?1:0;
  const br=RMO||lv?0:fst(t,1.6)%4===1||fst(t,1.6)%4===2?1:0,sk=o.k<.34?-1:o.k<.62?2:0,hd=br+sk;
  if(burst){if(!RMO){const wu=ch?cl((k-.95)/.9,0,1):1;for(const[x,y,m,n]of[[-50,-66,0,0],[63,-74,1,1],[-60,-42,0,2]]){const f=[0,1,2,1][(fst(t,8)+n)%4];D(F.p('wr'+f+m,G=>RPR.wraith(G,f,0,0,m),[24,40,12,8]),Math.round(lp(0,x,sm(0,1,wu))),Math.round(lp(-18,y,Math.sqrt(wu))+Math.sin(t*1.3+n*2)*2));}}
   const mh=ch&&k<1.45?[.35,.7,1.12,1.2,1.05][cl(Math.floor((k-.95)*10),0,4)]:1;D(F.p('mane'+fst(t,8)%6+mh,G=>RPR.mane(G,RMO?0:fst(t,8)%6,mh),Z.mane),0,br);}
  else if(ch&&k>.35)D(F.p('mane'+fst(t,8)%6+(k>.65?.35:.18),G=>RPR.mane(G,fst(t,8)%6,k>.65?.35:.18),Z.mane),0,br);
  if(!o.front)D(F.scy(o.q,h));D(F.p('cape',G=>RPR.cape(G),Z.cape),0,br);if(burst)D(F.p('chest'+fst(t,6)%4,G=>RPR.chest(G,RMO?0:fst(t,6)%4),Z.ch),0,br);
  if(ch&&!burst){D(F.bones(0),0,0);D(F.burn(cl(Math.floor(k/.95*8),0,7)),0,0);D(F.p('sk0',G=>{RPR.skull(G,{shade:10});RPR.crown(G,{hot:0});},Z.hd),0,0);}
  else{const cg=lv?(k<2.35?0:[.3,.75,1.2,1][cl(Math.floor((k-2.35)*14),0,3)]):1;D(F.head(lx,h,0,cg),0,hd);}
  const flare=o.k<.9||lv&&k>2.6||ch&&k<1.6||s.fl>0;if(lv&&k<2.6){}else if(ch&&k>.72&&k<.95){}else D(flare?F.eyeB(lx,h):F.eye(lx,h,RMO?0:fst(t,7)%3),0,hd);
  if(!burst)D(F.lock(ch?cl(1+Math.floor(k/.3),1,3):0),ch&&!RMO?(fst(k,22)%2?1:-1):0,br);
  D(F.larm(),0,br);if(!o.front)D(F.arm(o.q));
  /* the flash as he is whole: one frame of light round his edge */
  },
 dying(c,Y,s,t){const d=s.dnt,h=s.dh,n=F.dn(s),D=(b,dx,dy)=>F.blit(c,b,Y,dx,dy),sx=F.dsh(s,t);if(h&&d<.7)D(F.p('mane'+fst(t,8)%6+[1,.7,.35][cl(Math.floor(d/.23),0,2)],G=>RPR.mane(G,fst(t,8)%6,[1,.7,.35][cl(Math.floor(d/.23),0,2)]),Z.mane),sx);
  /* the scythe slips out of his hand and falls away behind the jar */
  const u=Math.max(0,st(d-.45,24));if(u<1.3){const q=[52+u*10,-30+u*u*120,.02-u*1.1];D(F.scy(q,h));}
  if(n<14)D(F.ash(n,h),sx);if(d<.7)D(F.p('dc'+h,G=>RPR.crown(G,{hot:h}),Z.hd),sx,d>.35?1:0);
  /* his eyes go last */
  if(d<2.1){const f=d<1.2?fst(t,14)%4:fst(t,18)%2;if(f)D(d<.3?F.eyeB(0,h):F.eye(0,h,f%3),sx);}},
 front(c,g,s,t){if(!s.l)return;const Y=F.lay2(g);c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  if(s.l.map){F.small(c,Y,s,t);c.restore();return;}
  const big=s.fm>1&&!(s.dnt!=null&&s.dgo===1),k=s.fm===2?s.ct:null;
  if(big&&!(k!=null&&k<2.08)){const up=s.di>=0&&s.di%2===0?s.di>>1:-1;let dy=k!=null?[-16,-9,-3,1][cl(Math.floor((k-2.08)*24),0,4)]||0:0;if(s.dnt!=null)dy=s.dnt<2.5?0:Math.round(Math.pow(s.dnt-2.5,2)*150);if(dy<160){F.blit(c,F.rh(s.dnt!=null?(s.dnt>2.1?3:s.dnt>1.7?2:-1):up),Y,0,dy);}}
  if(big&&s.dnt==null&&s.ct==null)F.fr0(c,g,s,t);
  c.restore();if(s.l.mk&&F.mark)F.mark(c,g,s,t);},
 fr0(c,g,s,t){if(s.fm<2)return;const Y=F.lay2(g);{const o=F.now(s,t),h=s.fm===3?1:0;if(o.front){if(o.k>.40&&o.k<.62){const a=F.swing(Math.max(.38,o.k-.07)),b=o.q;if(b[2]-a[2]>.05)F.blit(c,F.smear(a,b,1,h,Z.sc),Y);}F.blit(c,F.scy(o.q,h),Y);F.blit(c,F.arm(o.q),Y);}}},
 /* a reap: the blade comes down, a pale cut opens over the merge, and the soul it frees drops back to you. The engine writes "+1 drop" itself */
 ev(s,n,o,A,g){if(!s.l.p||s.dnt!=null)return;if(F.markEv&&F.markEv(s,n,o,A,g))return;if(n!=='reap')return;const T0=s.fm===1?F.RS:F.RT,busy=s.ct!=null,late=s.rp>0||busy;if(busy){}else if(late)s.nx=1;else{s.ag=0;s.rp=T0;s.hit=0;}s.fl=.7;const D=late?.2:s.fm===1?.34:.5;F.cut(A,o.x,o.y,o.r||20,D,s.fm===3?1:0,g);
  const h=s.fm===3?1:0,x0=o.x,y0=o.y,T1=1.7,Q=g.P;A.add({k:'fn',x:x0,y:y0,T:T1+D,dl:D,fa:.86,d:(c,q,g)=>{const tt=q.t-D,u=tt/T1,f=fst(tt,9)%4,yy=u<.28?y0-34*Math.sin(u/.28*Math.PI/2):y0-34+(g.H+50-y0+34)*Math.pow((u-.28)/.72,1.8),xx=x0+Math.sin(tt*5)*7,b=F.L&&F.soul(h,f,u>=.30?1:0);if(b)c.drawImage(b.cv,fq(xx,Q)+b.ax*Q,fq(yy,Q)+b.ay*Q,b.w*Q,b.h*Q);}});},
 cut(A,x0,y0,r0,D,h,g){const Q=g.P,col=h?C.fire[2]:C.eye[1];A.add({k:'fn',x:x0,y:y0,T:.36+D,dl:D,fa:1,d:(c,q,g)=>{const e=(q.t-D)/.36,v=Math.min(1,e*3.4);for(let k=-14;k<=14;k++){const f=(k+14)/28;if(1-f>v)continue;const th=Math.max(0,Math.round((3.4-e*4)*(1-Math.pow(k/14,2))+.6));for(let d=0;d<th;d++)fxR(c,x0+k*r0*.11,y0-k*r0*.075+Math.pow(k/14,2)*r0*.35+(d-th/2)*Q,Q,d===Math.floor(th/2)?'#ffffff':col);}}});}
};
F.MID=F.swing(.98);
FXFR.add('B_reaper');delete FXBZ.B_reaper;
})();
