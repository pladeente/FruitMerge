/* Overripe boss scene: The Maestro. NOT wired into the game yet: see maestro-notes.md for the engine, core.js and rogue.js parts.
   Load after fx.js, art/bosses/nb-kit.js and art/bosses/maestro.js (then art/bosses/maestro-music.js for the music and the beat clock). It adds the arena (ARENA.B_beat), the scene (FXS.B_beat) and FXBD.beat (3.4 s defeat).
   Who he is: a haunted gramophone who conducts the jar. Vain, exacting, theatrical. He sings along to his own record, beats time with his baton,
   beams and points when you merge on the beat, winces and shushes when you merge off it, and in phase 2 the needle skips, his enamel goes
   ember red and he lurches up to a faster tempo, and every 4th bar he holds up both hands for a rest.
   The ballroom has a life of its own: two ghost couples waltz on the dark floor in time with him, candles gutter in the sconces, moonlight
   falls through tall arched windows with torn red drapes. When he is beaten the dancers stop, bow and fade.
   Live state (engine fxLv): B_beat:{p,ph,done,on,bp,bpm,rest,wait,hx,hy,hr}
     bp    the beat clock in beats (a float; beat n starts at bp = n, bar beat = n % 4). The engine owns the clock and the rule reads the same one.
     bpm   the tempo now (102 in phase 1, MAEM.BPM2 in phase 2: see maestro-music.js)   rest 1 during a rest bar (phase 2)   wait 1 while your dropped fruit waits for the beat
     hx,hy,hr  the held fruit (his throat swings toward it)
   Events: fx.ev('mon',{x,y}) a merge on the beat (x2); fx.ev('moff',{x,y}) a merge off the beat (x1/2); fx.ev('mrest',{x,y}) a merge in a rest bar (scores 0);
     fx.ev('mbig',{x,y}) a merge of size 6 or more; fx.ev('mwait',{}) you dropped and the fruit is waiting for the beat.
   Art: every pose is a whole drawn cell map from MAE (maestro.js), cached and drawn with one blit at a grid-snapped spot. His place, the hands'
   conducting pattern and the bell's rise and sag are floats eased every frame and snapped only when drawn; poses change on the beat. */
(function(){
if(typeof FXS==='undefined'||typeof MAE==='undefined'||typeof NBK==='undefined')return;
/* night in an abandoned ballroom: plum dark above, moonlit dust in the air */
ARENA.B_beat={sky:['#140c26','#3a2048'],gr:'#1c1018',wx:'dust',wn:.35,wc:['#e8e0ff','#b0a0d8'],dk:.06,jar:['#5a3070',.05],vg:.6};
if(typeof FXBD!=='undefined')FXBD.beat=3.4;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},
 bk=u=>{u=cl(u,0,1);const c1=1.7,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2);},hs=NBK.hs,K=NBK,C=MAE.C;
/* the conducting pattern for 4/4, the right hand's place on each beat (cells from its home) */
const PAT=[[0,6],[-8,2],[7,1.5],[1,-6]];
const SAY={on:['BRAVO!','BELLISSIMO!','YES!','ON BEAT!'],off:['TSK!','LATE!','NO NO NO','SLOPPY!'],rest:['SHH!','REST!'],big:['MAGNIFICO!','FORTISSIMO!']};
FXS.B_beat={
 lay(g){const Q=fxBP(g),x0=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q);return{Q,x0,rim,k:g.W+'x'+g.H+':'+Q};},
 /* ---- the ballroom wall, built once per size on the boss grid ---- */
 hall(g){const F=FXS.B_beat,Y=F.lay(g);if(F.H0&&F.H0.k===Y.k)return F.H0;const Q=Y.Q,cw=Math.ceil(g.W/Q)+2,chh=Math.ceil(Y.rim/Q)+2,G=K.grid(cw,chh,0,0),k0=v=>K.shade(['#160c22','#22132e','#2c1a3a','#38224a','#4a2e5c'],v,0,0,0);
  const RIM=Math.round(Y.rim/Q),cx=Math.round(Y.x0/Q),wins=[[2,20],[cw-22,cw-4]];
  /* the wall: damask in two plums, darker toward the top, a gold picture rail */
  K.part(G,G=>{K.rect(G,0,0,cw,RIM,(i,j)=>{const u=j/RIM,dm=((i+(Math.floor(j/7)%2)*3)%6===0&&j%7===3)||((i+(Math.floor(j/7)%2)*3)%6===1&&j%7===2)||((i+(Math.floor(j/7)%2)*3)%6===5&&j%7===4);
    let v=.18+u*.4+(dm?.18:0);return K.shade(['#120a1c','#1a0f28','#241536','#2e1c44','#3a2450'],v,i,j,.4);});
   K.rect(G,0,RIM-11,cw,11,(i,j)=>j===0?'#8a6a2a':j===1?'#5a4018':K.shade(['#1a0c0c','#2a1410','#3a1c14','#4a2818'],.3+(i%9===0?-.2:i%9===1?.25:.1)+(j===10?-.2:0),i,j,0));
   K.rect(G,0,15,cw,1,'#5a4018');});
  /* two tall arched windows: moonlit sky, a big moon in the left one, a few panes broken; mullions; torn red drapes */
  for(const[a,b]of wins){const w=b-a,mx=(a+b)/2,top=22,spring=top+w/2,bot=RIM-13,left=a<cw/2;
   K.part(G,G=>{for(let j=top;j<bot;j++)for(let i=a;i<b;i++){const x=i+.5-mx,y=j+.5-spring;if(j<spring&&x*x+y*y>(w/2)*(w/2))continue;
     const fr=i===a||i===b-1||(j<spring&&x*x+y*y>(w/2-1)*(w/2-1))||j===bot-1,mu=Math.abs(x)<.6||(j-spring)%8===0&&j>spring;
     if(fr){K.put(G,i,j,K.shade(['#3a2410','#5a3a18','#7a5424','#9a6e34'],.5+(i===a?.2:-.1),i,j,0));continue;}if(mu){K.put(G,i,j,'#3a2410');continue;}
     const u=(j-top)/(bot-top);let col=K.shade(['#1a2450','#243266','#30427c','#3e5490','#5068a4'],.85-u*.7,i,j,.6);
     const pane=Math.floor((i-a)/(w/2))+Math.floor((j-spring)/8)*2;if(K.hs(pane,a)<.18&&j>spring)col=K.hs(i,j)<.5?'#0e0a18':'#18122a'; /* a broken pane */
     if(K.hs(i*7,j*3)<.012)col='#e8f0ff';K.put(G,i,j,col);}});
   if(left)K.part(G,G=>{K.disc(G,mx-3.8,spring-2.5,3,(i,j,u,v)=>{const cr=(u+.3)**2+(v+.1)**2<.06||(u-.25)**2+(v-.35)**2<.04;return K.shade(['#8890b8','#b8c0e0','#e2e6f8','#ffffff'],.95-u*.35-v*.35+(cr?-.35:0),i,j,0);});},{ol:'#3a3a6a'});
   else K.part(G,G=>{for(let q=0;q<3;q++)K.ell(G,mx-3+q*3,spring+6+q*5,5,1.2,(i,j,u,v)=>K.shade(['#2a3460','#3a4676','#4c5a8c'],.6-v*.4,i,j,.3));},{ol:null});
   /* the drapes, outside the frame: deep folds, a torn hem, a gold tie-back */
   for(const sd of[-1,1]){const dx=sd<0?a-4:b,dw=4;K.part(G,G=>{for(let j=17;j<bot+3;j++)for(let i=0;i<dw+(j>spring+6&&j<spring+16?1:0);i++){const ii=sd<0?dx+i:dx+i;
     if(j>bot-1&&K.hs(ii,9)<.5+(j-bot)*.2)continue;const fold=(i+(sd<0?0:1))%2;K.put(G,ii,j,K.shade(['#3a0a14','#5a1020','#7e1a2c','#a02838'],fold?.62:.3+(j<20?.3:0),ii,j,0));}});
    K.part(G,G=>{K.rect(G,sd<0?dx:dx,spring+10,dw+1,1,'#d4a43a');});}
   /* a cobweb in the arch's corner */K.part(G,G=>{for(let q=0;q<5;q++)K.line(G,left?a+1:b-2,top+w/2-4+q,left?a+5-q:b-6+q,top+w/2-4,'#8a8aa8');},{ol:null});}
  /* the sconces: a brass arm and two candles each, between the windows and the middle */
  F.sc=[[24,46],[cw-26,46]].map(([x,y])=>{K.part(G,G=>{K.rect(G,x-1,y,2,5,'#7a5424');K.rect(G,x-4,y+4,9,1,'#b07a22');K.rect(G,x-4,y+1,1,3,'#f6e6c0');K.rect(G,x+4,y+1,1,3,'#f6e6c0');});return[x*Q,y*Q];});
  /* moonlight falling from the windows: a dithered shaft across the wall */
  K.part(G,G=>{for(const[a,b]of wins){const left=a<cw/2;for(let j=30;j<RIM-11;j++){const sh=(j-30)*.55*(left?1:-1);for(let i=Math.floor(a+sh+3);i<b+sh-3;i++){if(K.by(i,j)<.25&&K.get(G,i,j)){K.put(G,i,j,'#4a3a6a');}}}}},{ol:null});
  const b=K.bake(G);b.k=Y.k;return F.H0=b;},
 say(s,txt,o={}){s.tx.push({s:txt,t:0,big:o.big||1,col:o.col||'#fff6e0',x:o.x,y:o.y,T:o.T||1.1});},
 bits(s,x,y,n,o){for(let i=0;i<n;i++){const a=(o.a0==null?0:o.a0)+Math.random()*(o.a1==null?6.28:o.a1),v=(o.v||60)*(.4+Math.random()*.8);s.pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),t:0,T:(o.T||.7)*(.6+Math.random()*.6),c:o.c[i%o.c.length],w:o.w||1,h:o.h||1,gv:o.gv||0,fy:o.fy});}},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_beat,Y=F.lay(g),Q=Y.Q,K2=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null;
  if(s.age<=dt*1.01||s.tx==null){Object.assign(s,{tx:[],pt:[],nt:[],rise:34,bob:0,lastN:null,lit:-1,fl:0,ex:null,exT:0,bl:0,bk:3,rh:[0,0],lh:[0,0],lhT:null,rec:0,cr:0,sag:0,hot:0,scr:0,hand:'open',fb:null,gh:[{x:.12,a:0,v:1},{x:.87,a:4,v:-1}],cnt:0,tw:0,turn:0,blkS:0,bat:null});}
  const t=s.age;
  /* ---- the beat ---- */
  const spb=60/(l.bpm||102),intro=!dead&&t<1.8+4*spb,bp=intro?(t-1.8)/spb:(l.bp!=null?l.bp:t/spb),n=Math.floor(bp),f=bp-n,bar=((n%4)+4)%4,rest=!!l.rest&&!dead;
  if(s.lastN!==n){s.lastN=n;if(!dead&&(!intro||t>=1.8)){s.lit=rest?-1:bar;s.fl=1;s.bob=1;
    if(intro&&t>=1.8){F.say(s,['1','2','3','4!'][bar],{big:bar===3?1.6:1.3,col:'#ffd43b'});if(bar===3)s.ex={mouth:'wide',eyes:'happy'},s.exT=.5;}
    else if(!rest&&!intro){/* a note out of the horn on every beat */{const sd=n%2?1:-1;s.nt.push({x:Y.x0+(s.dx||0)*Q+sd*(17+Math.random()*5)*Q,y:Y.rim-(62+Math.random()*4)*Q,t:0,vx:sd*(14+Math.random()*16),s:1,pair:bar===0||Math.random()<.3,c:['#ffd43b','#fff0a0','#ffb84a'][n%3],T:1.7});}}}}
  s.fl=Math.max(0,s.fl-dt*3);s.bob=Math.max(0,s.bob-dt*5);
  /* he dances while he conducts: the whole gramophone shuffles along the rim on its little feet, a step on every beat (a slow side to side
     waltz in phase 1, a wild stomp twice as wide in phase 2), and stands still in a rest bar and when he is beaten */
  {const P=[0,1,2,1,0,-1,-2,-1],w=p2?4:2.5;s.dxT=dead||rest||intro?0:P[((n%8)+8)%8]*w;s.dx=(s.dx||0)+(s.dxT-(s.dx||0))*Math.min(1,dt*(p2?18:12));}
  /* the rise at the start, the sag at the end */
  s.rise=intro?(t<.5?62:t<1.5?62*(1-bk((t-.5)/1)):0):0;
  if(dead){const d=s.dnt;s.sag=d<.5?0:sm((d-.5)/1.6)*7;}
  /* the record turns at 8 frames a turn; it slows to a stop when he is beaten */
  const spd=dead?Math.max(0,1-s.dnt/1.8):intro&&t<.5?0:(l.bpm||102)/102;s.rec=(s.rec+dt*8*spd*(p2?1.2:1))%8;s.cr=(s.cr+dt*3*spd*(dead?-1:1)+8)%8;
  /* blink */s.bk-=dt;if(s.bk<=0){s.bl=.13;s.bk=2.6+Math.random()*3;}s.bl=Math.max(0,s.bl-dt);
  /* he turns toward the held fruit */const tt=l.hx!=null&&!dead?cl((l.hx-Y.x0)/(g.W*.42),-1,1):0;s.turn=ez(s.turn,tt,4,dt);
  /* phase 2 arrives: the needle skips, he flares red */
  if(p2&&!dead){const q=s.p2t;if(q<dt*1.5){s.scr=.45;F.say(s,'SKRRRT!',{big:1.4,col:'#ff6a6a'});if(!RMO)A.shakeJar(5*K2,.5);s.ex={mouth:'wide',eyes:'shock'};s.exT=.7;}
   if(q>.7&&!s.hot){s.hot=1;s.ex={mouth:'grimace',eyes:'angry'};s.exT=1;F.say(s,'PRESTO!',{big:1.5,col:'#ff9a3a'});F.bits(s,Y.x0,Y.rim-50*Q,26,{c:[C.hot[3],C.hot[4],'#ffffff'],v:150,T:.7,gv:120});}}
  s.scr=Math.max(0,s.scr-dt);
  /* rest bars (phase 2): both hands up, everything stops */
  if(rest&&!s.inRest){s.inRest=1;F.say(s,'REST!',{big:1.4,col:'#ff9ad0'});}if(!rest)s.inRest=0;
  /* expressions on a timer */s.exT=Math.max(0,s.exT-dt);if(s.exT<=0)s.ex=null;if(s.lhT!=null){s.lhT-=dt;if(s.lhT<=0)s.lhT=null;}
  /* ---- the hands ---- */
  const hb=Math.floor(t*4)%2; /* a stepped float for the left hand */
  if(!intro&&!dead&&!rest){const a=PAT[bar],b=PAT[(bar+1)%4],u=sm(f),arc=-2.4*Math.sin(Math.PI*f);s.rh=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+arc+(f<.12?1.2*(1-f/.12):0)];
   const dx=b[0]-a[0],dy=b[1]-a[1];s.bat=[Math.round(cl(dx*.5+(bar===3?-2:2),-1,1)),Math.round(cl(dy*.3-.8+(bar===0?.6:0),-1,1))];if(!s.bat[0]&&!s.bat[1])s.bat=[1,-1];}
  else if(rest){s.rh=[ez(s.rh[0],-4,6,dt),ez(s.rh[1],-12,6,dt)];}
  else if(intro){const tap=t>1.4&&t<1.8;s.rh=[ez(s.rh[0],tap?-9:0,10,dt),ez(s.rh[1],tap?(Math.floor(t*10)%2?14:11):0,12,dt)];}
  if(rest)s.lh=[ez(s.lh[0],4,6,dt),ez(s.lh[1],-12,6,dt)];else s.lh=[ez(s.lh[0],s.lhT!=null&&s.hand==='point'?6:0,6,dt),ez(s.lh[1],s.lhT!=null&&s.hand==='point'?6:0,6,dt)];
  /* ---- the ghost dancers drift as they turn, one step a beat ---- */
  for(const q of s.gh){q.a=(q.a+dt*(l.bpm||100)/60*(dead?0:1)*2)%8;q.x+=q.v*dt*.012*(dead?0:1);if(q.x<.06||q.x>.24&&q.x<.5)q.v=Math.abs(q.v)*(q.x<.5&&q.x<.06?1:-1);if(q.x>.94||q.x<.76&&q.x>.5)q.v=q.x>.9?-Math.abs(q.v):Math.abs(q.v);}
  /* ---- the defeat ---- */
  if(dead){const d=s.dnt;if(!s.dd){s.dd=1;s.scr=.6;s.ex={mouth:'wide',eyes:'shock'};s.exT=.5;F.say(s,'SKRRRRK!',{big:1.5,col:'#ff6a6a'});if(!RMO)A.shakeJar(6*K2,.6);s.lit=-1;}
   if(d>1.2&&!s.d2){s.d2=1;/* keys knocked out of his mouth */F.bits(s,Y.x0,Y.rim-50*Q+s.sag*Q,16,{c:['#fff6e0','#e6dccb','#1a1420'],v:140,a0:Math.PI*1.1,a1:Math.PI*.8,T:1.4,gv:420,w:Q,h:2*Q,fy:Y.rim});
    /* the baton drops */s.fb={x:Y.x0+((s.dx||0)+31+s.rh[0])*Q,y:Y.rim+(-34+s.rh[1])*Q,vy:-60,vx:-30,t:0};F.say(s,'...',{col:'#c9c3d4'});}
   if(s.fb){s.fb.t+=dt;s.fb.vy+=600*dt;s.fb.x+=s.fb.vx*dt;s.fb.y+=s.fb.vy*dt;if(s.fb.y>Y.rim-2){s.fb.y=Y.rim-2;s.fb.vy*=-.35;s.fb.vx*=.5;}}}
  /* ---- notes, particles, text ---- */
  for(const q of s.nt){q.t+=dt;q.y-=dt*(22+10*q.s);q.x+=q.vx*dt+Math.sin(q.t*3+q.s)*.3;}s.nt=s.nt.filter(q=>q.t<q.T);
  for(const q of s.pt){q.t+=dt;q.vy+=q.gv*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.fy!=null&&q.y>q.fy){q.y=q.fy;q.vy*=-.3;q.vx*=.6;}}s.pt=s.pt.filter(q=>q.t<q.T);
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<q.T);},
 ev(s,n,o,A,g){const F=FXS.B_beat,Y=F.lay(g),Q=Y.Q;if(s.dnt!=null||!s.tx)return;const pick=a=>a[Math.floor(Math.random()*a.length)];
  if(n==='mon'){s.ex={mouth:'grin',eyes:'happy'};s.exT=.9;s.hand='point';s.lhT=.9;F.say(s,pick(SAY.on),{col:'#ffd43b',x:o.x,y:o.y-30});
   F.bits(s,o.x,o.y,14,{c:['#ffd43b','#fff0a0','#ffffff'],v:120,T:.6});for(let k=0;k<3;k++)s.nt.push({x:Y.x0+(k-1)*20*Q,y:Y.rim-(66-Math.abs(k-1)*6)*Q,t:0,vx:(k-1)*30,s:1,pair:k===1,c:'#ffd43b',T:1.4});}
  if(n==='moff'){s.ex={mouth:'grimace',eyes:'wince'};s.exT=.8;s.hand='hush';s.lhT=.8;F.say(s,pick(SAY.off),{col:'#c9c3d4',x:o.x,y:o.y-30});}
  if(n==='mrest'){s.ex={mouth:'o',eyes:'angry'};s.exT=.8;s.hand='hush';s.lhT=.8;F.say(s,pick(SAY.rest),{col:'#ff9ad0',x:o.x,y:o.y-30});}
  if(n==='mbig'){s.ex={mouth:'wide',eyes:'shock'};s.exT=.7;F.say(s,pick(SAY.big),{big:1.4,col:'#ffd43b'});}
  if(n==='mwait'){s.hand='open';s.lhT=.5;}},
 /* ---- behind the jar: the ballroom and its dancers ---- */
 bg(c,g,s,t){if(!s.tx)return;const F=FXS.B_beat,Y=F.lay(g),Q=Y.Q,H=F.hall(g),dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null&&s.hot;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  c.drawImage(H.cv,0,0,H.w*Q,H.h*Q);
  /* candle flames: 3 drawn shapes at 6 fps, never the same twice in a row on both */
  for(const[x,y]of F.sc||[])for(const sx of[-4,4]){const fr=(fst(t,6)+(sx>0?1:0)+Math.round(x/Q))%3,fx=x+sx*Q,fy=y+Q*0;const sh=[[[0,-1],[0,-2]],[[0,-1],[-1,-2],[0,-3]],[[0,-1],[1,-2]]][fr];
   c.fillStyle=p2?'#ff6a3a':'#ffd43b';for(const[a,b]of sh){c.fillRect(fx+a*Q,fy+b*Q,Q,Q);}c.fillStyle='#fff6c8';c.fillRect(fx,fy-Q,Q,Q);}
  /* the waltzing ghosts, on the floor line just above the rim */
  const ga=dead?Math.max(0,1-Math.max(0,dn-1.6)/1.2):Math.min(1,s.age/2.5);if(ga>0)for(const q of s.gh){const bw=dead?sm((dn-.4)/.8):0,b=MAE.ghost({fr:Math.floor(q.a)%8,p2:p2?1:0,bow:bw>.5?1:0});
   const x=Y.x0+(q.x-.5)*g.W;c.globalAlpha=s.p*.6*Math.ceil(ga*4)/4;NBK.draw(c,b,x,Y.rim-11*Q,Q);}
  if(s.rise>2)F.face(c,g,s,1);
  c.restore();},
 /* the horn alone, behind the jar and the cabinet while it rises out of the gramophone */
 face(c,g,s){const Y=FXS.B_beat.lay(g),Q=Y.Q;c.globalAlpha=s.p;NBK.draw(c,MAE.neck(Math.round(s.rise)),Y.x0,Y.rim,Q);NBK.draw(c,MAE.bell({mouth:'shut',eyes:'closed',look:[0,0],turn:0,hot:0,dent:0}),Y.x0,Y.rim+(MAE.BY+s.rise)*Q,Q);},
 /* ---- in front: the Maestro ---- */
 front(c,g,s,t){if(!s.tx)return;const F=FXS.B_beat,Y=F.lay(g),Q=Y.Q,l=s.l,dead=s.dnt!=null,dn=dead?s.dnt:0,p2=s.p2t!=null,intro=!dead&&s.age<4.2,rest=!!l.rest&&!dead;
  const fade=dead?Math.min(1,Math.max(0,(dn-2.4)/.9)):0,fq4=Math.round(fade*4)/4,a0=s.p;c.save();c.globalAlpha=a0;c.imageSmoothingEnabled=false;
  const x0=Y.x0+fq((s.dx||0)*Q,Q),by=Y.rim+(MAE.BY+s.rise+(s.bob>.5?1:0)+s.sag)*Q;
  /* the face */let mouth=['open','hum','o','hum'][((s.lastN%4)+4)%4]||'hum',eyes='open';if(intro){mouth=s.age<1.4?'shut':'hum';eyes=s.age<1.5?'closed':'open';}
  if(rest){mouth='shut';eyes='half';}if(s.ex){mouth=s.ex.mouth;eyes=s.ex.eyes;}if(s.bl>0&&eyes==='open')eyes='closed';
  if(dead){if(dn<.5){mouth='wide';eyes='shock';}else{mouth='slack';eyes=dn>1.6?'x':'half';}}
  const ly=l.hy!=null?cl((l.hy-by)/200,-1,1):0,look=[Math.round(cl(s.turn*1.4,-1,1)),Math.round(ly)],turn=Math.round(s.turn*4)/4;
  const bell=MAE.bell({mouth,eyes,look,turn:dead?0:turn,hot:s.hot?1:0,dent:dead&&dn>1.2?1:0,fade:fq4||undefined});
  const nk=MAE.neck(Math.round(s.rise+(s.bob>.5?1:0)+s.sag));
  if(s.rise<=2){NBK.draw(c,nk,x0,Y.rim,Q);NBK.draw(c,bell,x0,by,Q);}
  /* the cabinet */const arm=intro&&s.age<.45?'lift':s.scr>0?'scratch':'play',lamp=intro&&s.age<1.8?-1:s.lit;
  NBK.draw(c,MAE.cab({lamp,flash:Math.round(s.fl*2)/2,rec:Math.floor(s.rec),crank:Math.floor(s.cr),arm,hot:s.hot?1:0,fade:fq4||undefined}),x0,Y.rim,Q);
  /* the gloves: they arrive with a little pop of sparkle after the bell rises, and go limp at the end */
  const ha=intro?(s.age<1.3?0:Math.min(1,(s.age-1.3)/.3)):1;if(ha>0){const hf=fq4||undefined,bob=Math.floor(s.age*2)%2;
   let rp=dead?(dn<1.2?'baton':'limp'):rest?'open':intro&&s.age<1.8?'tap':'baton',lp=dead?(dn<.6?'open':'limp'):rest?'open':s.lhT!=null?s.hand:intro&&s.age>3.6?'open':'open';
   if(rp==='open'&&!dead&&!rest)rp='baton';
   const drop=dead?sm((dn-1.2)/1.4)*14:0,rx=x0+(31+s.rh[0])*Q,ry=Y.rim+(-34+s.rh[1]+drop)*Q,lx=x0+(-31+s.lh[0])*Q,lyy=Y.rim+(-31+s.lh[1]+(rest||dead?0:bob)+drop*1.1)*Q;
   NBK.draw(c,MAE.hand({side:-1,pose:lp,fade:hf}),lx,lyy,Q);
   NBK.draw(c,MAE.hand({side:1,pose:rp,bat:rp==='baton'||rp==='tap'?(rp==='tap'?[-1,1]:s.bat||[1,-1]):undefined,fade:hf}),rx,ry,Q);
   if(intro&&s.age>1.3&&s.age<1.75)for(const[hx,hy]of[[lx,lyy],[rx,ry]])for(let k=0;k<8;k++){const a=k*.785+(k%2?.4:0),r=(10+(s.age-1.3)*70)*(k%2?.7:1);c.fillStyle='#fff6c8';c.fillRect(fq(hx+Math.cos(a)*r,Q),fq(hy+Math.sin(a)*r,Q),Q,Q);}}
  /* the baton that falls when he is beaten */if(s.fb){c.fillStyle='#fff6e0';for(let k=0;k<7;k++)c.fillRect(fq(s.fb.x+k*Q*.9,Q),fq(s.fb.y-k*Q*.15,Q),Q,Q);c.fillStyle='#a4542c';c.fillRect(fq(s.fb.x-Q,Q),fq(s.fb.y,Q),2*Q,Q);}
  /* notes */for(const q of s.nt){const u=q.t/q.T,b=MAE.note({s:q.s>1.2?1.4:1,pair:q.pair,c:q.c,fade:u>.6?Math.ceil((u-.6)/.4*4)/4:undefined});NBK.draw(c,b,q.x,q.y,Q);}
  for(const q of s.pt){const u=q.t/q.T;if(u>.7&&NBK.by(Math.round(q.x/Q),Math.round(q.y/Q))<(u-.7)/.3)continue;c.fillStyle=q.c;c.fillRect(fq(q.x,Q),fq(q.y,Q),Math.max(Q,fq(q.w,Q)),Math.max(Q,fq(q.h,Q)));}
  c.restore();},
 /* over everything: his words, and the beat ring round your fruit while it waits */
 top(c,g,s,t){if(!s.tx)return;const F=FXS.B_beat,Y=F.lay(g),Q=Y.Q,l=s.l;
  if(l.wait&&l.hx!=null&&s.dnt==null){const r=(l.hr||20)+Q*2+Math.round((1-s.fl)*2)*Q;c.save();c.globalAlpha=s.p*.9;c.fillStyle=s.fl>.5?'#ffd43b':'#fff6e0';
   for(let k=0;k<16;k++){const a=k/16*Math.PI*2;if(k%2)continue;c.fillRect(fq(l.hx+Math.cos(a)*r,Q)-Q/2,fq(l.hy+Math.sin(a)*r,Q)-Q/2,Q,Q);}c.restore();}
  for(const q of s.tx){const u=q.t/q.T,sz=Math.round((18+7*(q.big-1)*2)*(g.K||1)*(u<.1?.6+u/.1*.4:1)),x=q.x!=null?cl(q.x,g.L+60,g.R-60):Y.x0,y=(q.y!=null?q.y:Y.rim-76*Q)-u*24;
   c.globalAlpha=s.p*Math.min(1,(1-u)*3);T(c,q.s,x+2,y+2,sz,'#1a1420','center',FD);T(c,q.s,x,y,sz,q.col,'center',FD);}c.globalAlpha=1;}
};
})();
