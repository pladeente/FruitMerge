/* Overripe boss scene: Slime Mould (the Creeping Blob). NOT wired into the game yet: see slime-mould-notes.md for the engine and rogue.js parts.
   Load after fx.js and art/bosses/slime-mould.js. It adds the boss's arena (ARENA.B_slime), its scene (FXS.B_slime) and its palette shades.
   Live state it reads (engine fxLv): B_slime:{p,ph,done,on,pg,st,bl:[{x,y,r}],hb:[x,y,w,h],hx,hy,hr}
     pg   your jar score / the target (the mould grows at 25, 50, 75%)
     st   points the blob has stolen / the target (the crust on your bar thickens with it)
     bl   the blobs, in px: one, two in phase 2 (the engine owns where they are; the scene eases toward it)
     hb   the score bar's box, as for The Leech; hx,hy,hr the held fruit (its eyes follow it)
   Event: fx.ev('slime',{x,y,r,h}) on a merge under a blob: h = the points it took. The stump snatches it and a glob of your score runs up the thread.
   How it stays smooth (the Leech's way): everything is driven by continuous time. Positions, the blob, the threads and the globs move as floats every frame
   and are snapped to the boss grid only when drawn, so they step one cell at a time at the full frame rate. Only the stump's pose changes on a beat (8 fps,
   as ART.md asks for charm loops); its poses are cell maps cached by key and built in idle time, so a frame only blits. */
(function(){
if(typeof FXS==='undefined'||typeof SMM==='undefined')return;
Object.assign(FXP,SMM.pal);
/* a dank old forest at night: pines in mist, a sickly moon, glowing yellow spores drifting up */
ARENA.B_slime={sky:['#0a120c','#2a3a1c'],gr:'#0c0a06',sc:'trees',o:{k:'pine'},sk:['#1c2814','#0c1408'],st:1,sun:['#e8eca0',.24,.32,10],cl:{n:4,v:-14,c:['#22301a','#121a0c'],y:[.04,.36],s:1.3},wx:'spores',wn:1,wc:['#ffd43b','#e09600','#fff6b8'],dk:.22,jar:['#5a6a1e',.08],vg:.55};
if(typeof FXBD!=='undefined')FXBD.slime=3.6;
const HAND={hang:[[-16.6,9.6],[16.6,9.6]],steal:[[-19.8,17.8],[16.8,28.4]],roar:[[-21,26.2],[21,26.2]],shock:[[-13.4,24.8],[13.4,24.8]],walk:[[-11.8,9.8],[-3.5,6.6]]};
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k);
FXS.B_slime={
 M:{},Q:[],H:{},busy:0,
 /* a pose's cell map, by key; built now if nothing close is cached, otherwise queued for idle time and the nearest cached pose stands in */
 pose(o,near){const k=JSON.stringify(o),F=FXS.B_slime;if(F.M[k])return F.last=F.M[k];
  const n=(near&&near.map(x=>F.M[JSON.stringify(Object.assign({},o,x))]).find(Boolean))||F.last;if(!n){F.M[k]=SMM.stump(o);return F.last=F.M[k];}
  if(!F.Q.includes(k)){F.Q.push(k);F.idle();}return n;},
 idle(){const F=FXS.B_slime;if(F.busy||!F.Q.length)return;F.busy=1;const run=()=>{const k=F.Q.shift();if(k&&!F.M[k])F.M[k]=SMM.stump(JSON.parse(k));F.busy=0;if(F.Q.length)F.idle();};
  if(typeof requestIdleCallback==='function')requestIdleCallback(run,{timeout:400});else setTimeout(run,0);},
 bm:{},blobM(R,f,dry){const k=R+'|'+(Math.floor(f*4)%16)+'|'+(dry?1:0),F=FXS.B_slime;return F.bm[k]||(F.bm[k]=SMM.blob(R,Math.floor(f*4)/4,{dry}));},
 holder(k){const H=FXS.B_slime.H;return H[k]||(H[k]={keep:1});},
 tick(s,g,dt,A){bossT(s,dt);{const F=FXS.B_slime;if(!F.warm){F.warm=1;for(let w=0;w<4;w++)F.Q.push(JSON.stringify({th:1,w:w/4,arms:'walk',look:1,f:w}));F.Q.push(JSON.stringify({th:.6,f:1}),JSON.stringify({th:.28,f:1}));F.idle();}} /* build the walk-in and turn poses in idle time at the start, so the turn never waits on a stand-in pose */const l=s.l,P=fxBP(g),dead=s.dnt!=null,p2=s.p2t!=null,t=s.age,K=g.K||1,sw=g.sw||((x,y)=>[x,y]);
  if(s.age<=dt*1.01||s.x==null){s.x=g.L-30*P;s.bt=0;s.st=0;s.gl=[];s.bk=3+Math.random()*2;s.sn=0;s.blobs=[];s.lk=0;s.ch=0;s.fz=0;s.cr=0;}
  s.bt+=dt*(p2?2.2:1.6); /* beats: drips, sway, blob pulse (faster in phase 2) */
  /* where it stands: a rim spot on the right; it walks in from the left and turns to face you */
  const spot=fxRX('B_slime',.8,150,g),wk=s.age<2.4&&!dead;s.wk=wk;s.x=wk?g.L-30*P+(spot-g.L+30*P)*cl(s.age/2.2,0,1):ez(s.x,spot,6,dt);s.y=fxRim(g);
  const hx=l.hx!=null?sw(l.hx,0)[0]:g.W/2;s.lk=ez(s.lk,cl((hx-s.x)/(g.W*.35),-1,1),5,dt);
  s.stage=p2?3:Math.min(3,Math.floor((l.pg||0)*4));
  if(s.stT!=null){s.stT+=dt;if(s.stT>.62)s.stT=null;}if(s.bk>0)s.bk-=dt;else{s.blk=.14;s.bk=2.5+Math.random()*2.5;}if(s.blk>0)s.blk-=dt;
  if(p2&&s.p2t<dt*1.5&&!dead&&!RMO){A.jsA=2.5*K;A.jsT=.5;}
  /* the blobs ease toward the engine's spots and sizes (it moves on each drop; here it crawls there) */
  const bl=l.bl||[];while(s.blobs.length<bl.length){const b=bl[s.blobs.length],o=s.blobs[0];s.blobs.push({x:o?o.x:b.x,y:o?o.y:b.y,r:o?o.r*.6:0});}
  s.blobs.forEach((b,i)=>{const q=bl[i];if(!q){b.r=ez(b.r,0,4,dt);return;}b.x=ez(b.x,q.x,1.6,dt);b.y=ez(b.y,q.y,1.6,dt);b.r=ez(b.r,dead?q.r*.9:q.r,2,dt);});
  /* stolen score: a glob runs up the thread from the blob to the stump's claw; the stump chews when it lands */
  for(const q of s.gl)q.u+=dt*1.35;const got=s.gl.filter(q=>q.u>=1);if(got.length){s.ch=.5;s.cr=Math.min(1,s.cr+.25);}s.gl=s.gl.filter(q=>q.u<1);if(s.ch>0)s.ch-=dt;
  s.crL=ez(s.crL||0,Math.min(3.4,(l.st||0)*24),3,dt); /* crust level: full at an eighth of the target stolen */
  if(dead&&!s.pop&&s.dnt>=.9){s.pop=1;A.burst(s.x,s.y-30*P,['f','F','e','c'],30,{v:220,vy:-120,T:1.1});if(!RMO){A.jsA=2*K;A.jsT=.35;}}},
 ev(s,n,o,A,g){if(n!=='slime'||!s.l||!s.l.p||s.dnt!=null)return;s.stT=0;s.gl.push({u:0,b:0});A.burst(o.x,o.y,['y','Y','h'],10,{v:110,vy:-60,T:.6});},
 /* the stump's pose right now */
 now(s){const p2=s.p2t!=null,dead=s.dnt!=null,f=Math.floor(s.bt*2)/2,lk=Math.round(s.lk*2)/2,st=s.stage||0;
  if(s.wk){const w=Math.floor(s.age*8)%4;return{o:{th:1,w:w/4,arms:'walk',look:1,f:w},arms:'walk'};}
  if(s.age<2.7&&!dead)return{o:{th:s.age<2.55?.6:.28,f:1},arms:'hang'};
  if(dead){const d=s.dnt;if(d<.45)return{o:{stage:3,arms:'shock',brow:'worried',mo:.6,f:0},arms:'shock'};if(d<.9)return{o:{stage:3,arms:'shock',brow:'worried',mo:.6,slump:2,dry:.4,f:1},arms:'shock'};
   if(d<1.5)return{o:{stage:3,arms:'shock',blink:1,mo:.3,slump:4,dry:.8,f:2},arms:'shock'};return{o:{stage:3,arms:'hang',blink:1,mo:.2,slump:6,dry:1,f:3},arms:'hang',sink:Math.min(48,(d-1.5)*30)};}
  if(p2&&s.p2t<1.1){const a=s.p2t<.35||s.p2t>.85;return{o:a?{stage:3,p2:1,arms:'roar',mo:.7,f:0}:{stage:3,p2:1,arms:'roar',mo:1,slump:-2,br:1,f:1},arms:'roar'};}
  if(s.stT!=null){const k=Math.min(3,Math.floor(s.stT/.155));return{o:[{stage:st,p2:+p2,arms:'steal',f:0},{stage:st,p2:+p2,arms:'steal',mo:.55,slump:-1.5,f:1},{stage:st,p2:+p2,arms:'steal',mo:1,br:.4,f:2},{stage:st,p2:+p2,arms:'steal',mo:.15,br:1,f:3}][k],arms:'steal'};}
  const br=[0,.5,1,.5][Math.floor(s.bt*2)%4],mo=s.ch>0?(Math.floor(s.ch*12)%2?.35:0):0;
  return{o:{stage:st,p2:+p2,br,look:lk,blink:s.blk>0?1:0,mo,f},arms:'hang',near:[{look:0},{look:0,f:0,br:0},{look:0,br:0,blink:0,mo:0,f:0}]};},
 /* the threads: blob to claw (low), fist to the end of your score bar (over the HUD) */
 thread(c,g,nm,x0,y0,x1,y1,f,u,sway,dry){const P=fxBP(g),m=SMM.tendril(0,0,(x1-x0)/P,-(y1-y0)/P,f,u,sway);if(dry)for(const[k,v]of m)m.set(k,{h:'c',y:'f',Y:'F',l:'f',w:'c'}[v]||v);fxBlobI(c,x0,y0,P,m,FXS.B_slime.holder(nm));},
 /* the slime veins creeping up the back of the jar, one cached layer per mould stage */
 jarV(g,st){const key='slV|'+st+'|'+g.W+'|'+g.H+'|'+g.P;if(FXSC[key])return FXSC[key];const P=g.P,w=Math.ceil(g.R-g.L),h=Math.ceil(g.bot-fxRim(g)),cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');
  let sd=91;const r=()=>(sd=(sd*1664525+1013904223)>>>0)/4294967296,N=[3,5,8,11][st],L=[.25,.4,.55,.7][st];
  for(let n=0;n<N;n++){let px=(n%2?w-P:0)+(r()-.5)*w*.5,py=h,dx=(n%2?-1:1)*(.3+r()*.5),len=h*L*(.6+r()*.6);px=Math.max(P,Math.min(w-P,px));
   for(let k=0;k<len/P;k++){x.fillStyle=k%9===0?FXP.h:FXP.y;x.fillRect(fq(px,P),fq(py,P),P,P);py-=P;px+=(dx+(r()-.5)*1.6)*P;dx*=.97;if(r()<.06){const bx=px,by=py;let qx=bx,qy=by;for(let q=0;q<5+r()*8;q++){x.fillRect(fq(qx,P),fq(qy,P),P,P);qx+=(r()<.5?-1:1)*P;qy-=P*(r()<.6?1:0);}}}
   x.fillStyle=FXP.Y;x.fillRect(fq(px,P)-P,fq(py,P),P*3,P);}
  return FXSC[key]=cv;},
 back(c,g,s,t){if(!s.l)return;const dead=s.dnt!=null,a=s.p*(dead?Math.max(0,Math.ceil((1-s.dnt/2)*3)/3):Math.min(1,Math.max(0,s.age-1)/1.5));if(a<=0)return;c.save();c.globalAlpha=a*.5;c.drawImage(FXS.B_slime.jarV(g,s.stage||0),g.L,fxRim(g));c.restore();},
 /* over the fruit: the blob(s), and the thread from the blob up to the stump's claw */
 front(c,g,s,t){if(!s.l||s.age<2)return;const F=FXS.B_slime,P=fxBP(g),dead=s.dnt!=null,a=s.p*(dead?Math.max(0,Math.ceil((1-Math.max(0,s.dnt-1.6)/1.4)*3)/3):Math.min(1,(s.age-2)/.6));if(a<=0)return;c.save();c.globalAlpha=a;
  const pz=F.now(s),hd=HAND[pz.arms]||HAND.hang,sink=(pz.sink||0)*P;
  s.blobs.forEach((b,i)=>{const R=Math.max(3,Math.round(b.r/P));if(b.r<P*2)return;c.save();c.globalAlpha=a*.86;fxBlobI(c,b.x,b.y,P,F.blobM(R,s.bt+i*1.7,dead&&s.dnt>.6),F.holder('bl'+i));c.restore();
   if(i===0&&!s.wk&&!(dead&&s.dnt>1.2)){const hx=s.x+hd[0][0]*P,hy=s.y-hd[0][1]*P+sink;F.thread(c,g,'thB',b.x,b.y-b.r*.5,hx,hy,s.bt,s.gl.map(q=>q.u),dead?0:1.2,dead);}});
  c.restore();},
 /* the stump on the rim (behind the HUD's level, over the jar frame) */
 bg(c,g,s,t){if(!s.l)return;const F=FXS.B_slime,P=fxBP(g),pz=F.now(s),m=F.pose(pz.o,pz.near),sink=(pz.sink||0)*P,dead=s.dnt!=null;if(dead&&s.dnt>3.3)return;
  c.save();c.globalAlpha=s.p;if(sink){c.beginPath();c.rect(-g.W,-g.H,g.W*3,g.H+s.y+P);c.clip();}fxBlobI(c,s.x,s.y+sink,P,m,F.holder("st"));c.restore();},
 /* over the HUD: the thread from its fist to the end of your score bar, and the mould crust it leaves on the bar */
 top(c,g,s,t){if(!s.l||s.wk||s.age<2.7)return;const F=FXS.B_slime,P=fxBP(g),l=s.l,dead=s.dnt!=null,sw=g.sw||((x,y)=>[x,y]);if(dead&&s.dnt>1.2)return;
  const hb=l.hb||[54,26,g.W-158,20],[bx,by]=sw(hb[0]+hb[2]*cl(l.pg||0,.04,.96),hb[1]+hb[3]),pz=F.now(s),fx0=s.x+(bx<s.x?-3:3)*P,fy0=s.y-(32+(pz.o.br||0))*P;/* the thread rises from the mould on its crown, so it never crosses the face */
  c.save();c.globalAlpha=s.p*(dead?1-s.dnt/1.2:1);F.thread(c,g,'thH',fx0,fy0,bx,by,s.bt*.8+1,null,1.8,dead);
  const lv=Math.max(0,Math.min(3,Math.floor(s.crL)));fxBlobI(c,bx,by-P,P,SMM.crust(lv,s.bt),F.holder('cr'));c.restore();}
};
})();
/* Where the blob crawls (shared by the engine and the viewer). On every drop each blob moves up to a step toward the biggest cluster of fruit
   (real slime mould grows toward food) and settles on the cluster's top. Phase 2: two blobs, the second hunting the next biggest cluster, and longer steps.
   fr: live fruit [{x,y,r}]; bl: the blobs now [{x,y,r}] or []; o: {K,ph,pg,L,R,top,bot}. Returns the new blobs. */
function slimeMove(fr,bl,o){const K=o.K||1,p2=o.ph>1,R=(34+30*Math.min(1,o.pg||0))*K*(p2?.85:1),step=(p2?130:75)*K,sg=80*K,n=p2?2:1;
 const pick=(av)=>{let best=null,bs=-1;for(const c of fr){if(av&&Math.hypot(c.x-av.x,c.y-av.y)<R*2.4)continue;let s=0;for(const f of fr){const d=Math.hypot(f.x-c.x,f.y-c.y);s+=f.r*f.r*Math.exp(-d*d/(2*sg*sg));}if(s>bs){bs=s;best=c;}}return best;};
 const top=(x)=>{let y=o.bot-R*.5;for(const f of fr)if(Math.abs(f.x-x)<f.r+R*.5)y=Math.min(y,f.y-f.r*.35);return Math.max(o.top+R*.5,y);};
 const out=[];let prev=null;for(let i=0;i<n;i++){const tg=pick(prev)||pick(null)||{x:(o.L+o.R)/2};prev=tg;const b=bl[i]||bl[0]||{x:tg.x,y:top(tg.x)};
  const dx=tg.x-b.x,d=Math.abs(dx),x=Math.max(o.L+R*.6,Math.min(o.R-R*.6,b.x+Math.sign(dx)*Math.min(d,step)));out.push({x,y:top(x),r:R});}
 return out;}
if(typeof window!=='undefined')window.slimeMove=slimeMove;
