/* Overripe boss scene: The Chef (designed by Sarah). NOT wired into the game yet: the mechanic is still to be picked (see chef-notes.md).
   Load after fx.js, art/bosses/nb-kit.js and art/bosses/chef.js. It adds the arena (ARENA.B_chef), the scene (FXS.B_chef) and FXBD.chef (3.4 s defeat).
   Who the chef is: skinny, sweaty, scared, under pressure, frantic and tired, and clearly French. Always one ticket behind. The pan smokes on a
   little gas burner on the rim, the chef tosses it and waves a wooden spoon, sweat flies, and a rat lives in the hat and sometimes peeks out.
   The kitchen has a life of its own: order tickets on the rail, copper pots, jam on the shelf, a pie and a pavlova on the counter, a cake by the
   window, and Paris at night outside (the Eiffel Tower blinks). A service bell dings when things get busy.
   Live state (engine fxLv): B_chef:{p,ph,done,on,mood,rat,hx,hy,hr}
     mood  'cook' (default) | 'rush' (under pressure, frantic) | 'scared' | 'tired'. The engine sets it from the rule once one is picked (for example
           'rush' when an order's timer runs low, 'tired' when the player is ahead). Phase 2 is always frantic, with the pan on fire.
     rat   1 to send the rat out now (it also comes out by itself every so often)
     hx,hy,hr  the held fruit (the chef glances at it)
   Events: fx.ev('drop',{x,y,l}) a glance at the drop; fx.ev('big',{x,y,l}) a merge of size 6 or more (relief: OUF!);
     fx.ev('cburn',{}) something burns: the pan flares and the chef panics; fx.ev('cding',{}) the service bell rings (an order is up).
   Art: every pose is a whole drawn cell map from CHF (chef.js), cached and drawn with one blit at a grid-snapped spot. Flames, smoke, sweat,
   tossed fruit and words are cells drawn on the boss grid. */
(function(){
if(typeof FXS==='undefined'||typeof CHF==='undefined'||typeof NBK==='undefined')return;
/* a warm kitchen at night: the light from the stove, steam in the air */
ARENA.B_chef={sky:['#140c0c','#3a2018'],gr:'#1c1210',wx:'dust',wn:.3,wc:['#fff0d8','#d8c0a8'],dk:.06,jar:['#6a3a20',.05],vg:.6};
if(typeof FXBD!=='undefined')FXBD.chef=3.4;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ez=(v,to,k,dt)=>v+(to-v)*Math.min(1,dt*k),sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);},
 bk=u=>{u=cl(u,0,1);const c1=1.7,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2);},hs=NBK.hs,K=NBK,C=CHF.C,pick=a=>a[Math.floor(Math.random()*a.length)];
const SAY={cook:['Allez...','Oui chef!','Un moment!','Ça arrive!','Attention...'],rush:['VITE! VITE!','ALLEZ ALLEZ!','NON NON NON!','SERVICE!','PLUS VITE!'],
 scared:['MON DIEU!','SACREBLEU!','AU SECOURS!','AÏE AÏE AÏE!'],tired:['Je suis épuisé...','Encore une commande?','...ouaaah','Pas encore...'],
 rat:['Pas maintenant!','NON! Pas toi!','Chut! Rentre!','Allez, ouste!'],big:['OUF!','Magnifique!','Parfait!'],fire:['LE FEU!','FWOOMP!']};
const FL=['#ffffff','#fff6c8','#ffd43b','#ff9a2a','#e8521a','#a8260e'],SMK=['#6a6070','#8a8090','#a8a0ac','#4a4250'];
FXS.B_chef={
 /* the chef stands a little left of the middle so the pan and the burner fit on the right */
 lay(g){const Q=fxBP(g),x0=fq((g.L+g.R)/2-6*Q,Q),rim=fq(fxRim(g),Q);return{Q,x0,rim,k:g.W+'x'+g.H+':'+Q};},
 /* ---- the kitchen wall, built once per size on the boss grid ---- */
 hall(g){const F=FXS.B_chef,Y=F.lay(g);if(F.H0&&F.H0.k===Y.k)return F.H0;const Q=Y.Q,cw=Math.ceil(g.W/Q)+2,chh=Math.ceil(Y.rim/Q)+2,G=K.grid(cw,chh,0,0);
  const RIM=Math.round(Y.rim/Q),cx=Math.round(Y.x0/Q),TL=RIM-42;
  /* plaster up top, bistro-green tiles below, lit warm from the stove: brighter near the chef, darker toward the corners */
  K.part(G,G=>{K.rect(G,0,0,cw,RIM,(i,j)=>{const d=Math.hypot((i-cx-8)/(cw*.7),(j-RIM+20)/(RIM*.9)),lw=cl(1-d,0,1)*.4;
   if(j<TL){return K.shade(['#0e0808','#160c0c','#20140e','#2c1c14','#3a2618'],.12+j/TL*.25+lw,i,j,.5);}
   const r=j-TL,row=Math.floor(r/3),off=row%2?2:0,ti=(i+off)%5,tj=r%3;if(ti===0||tj===0)return'#060e10';
   return K.shade(['#0a1a1c','#10282c','#183a3e','#224c50','#2e6266'],.18+lw+(ti===1&&tj===1?.18:0)+(ti===4||tj===2?-.08:0),i,j,.5);},);
   /* the brass rail between plaster and tiles */K.rect(G,0,TL-1,cw,2,(i,j)=>j?'#6a3a14':'#d8983c');},{ol:null});
  /* the order rail up top, a few tickets clipped to it (more slide on when it gets busy) */
  K.part(G,G=>{K.rect(G,2,15,cw-4,2,(i,j)=>j?'#4a4e58':'#b0bac8');},{ol:'#1a1420'});
  const tk=(x,y,h,s)=>K.part(G,G=>{K.rect(G,x,y,6,h,(i,j)=>{if(j===0)return'#8a8090';const line=j>1&&j<h-1&&j%2===0&&i>0&&i<5&&K.hs(i+s,j)<.75;return line?'#7a7080':K.shade(['#c8c0b0','#e6e0d4','#fbf8f0'],.6-j/h*.2,i,j,.4);});},{ol:'#1a1420'});
  tk(5,17,9,1);tk(13,17,7,2);tk(cw-13,17,8,3);
  /* a copper pot rack on the left: an iron bar, three pots and a ladle on hooks */
  K.part(G,G=>{K.rect(G,2,RIM-66,26,1,'#4a4250');},{ol:'#1a1420'});
  const cu=CHF.C.cu,pot=(x,y,rx,ry,hd)=>{K.part(G,G=>{K.line(G,x,RIM-65,x,y-ry-1,'#6a6078');});K.part(G,G=>{K.ell(G,x,y,rx,ry,(i,j,u,v,w)=>K.shade(cu,K.lit(u,v,w,.2)+(v<-.75?.2:0),i,j,.4));if(hd)K.cap(G,x+rx,y-ry*.4,.8,x+rx+hd,y-ry*.9,.8,cu[2]);});};
  pot(6,RIM-55,4.5,3.2,3);pot(15,RIM-56,3.5,2.6,2);K.part(G,G=>{K.line(G,23,RIM-65,23,RIM-56,'#8a849c');K.disc(G,23,RIM-54,2,(i,j,u,v)=>v>-.2?'#a6a6b8':'#4a4a5c');});
  /* a shelf of jam jars: strawberry, apricot, blackcurrant, gingham lids */
  K.part(G,G=>K.rect(G,2,RIM-30,24,2,(i,j)=>j?'#3e220e':'#9a6228'));
  for(const[x,cc]of[[4,['#5a0a14','#a01e2a','#e04a4a']],[10,['#7a3a06','#d8781a','#ffb84a']],[16,['#2a0a2e','#5a1a5e','#9a4a9a']]]){
   K.part(G,G=>{K.rect(G,x,RIM-37,5,6,(i,j)=>j===0?'#d0d0d8':(i===1&&j<4)?'#fff6f0':K.shade(cc,.7-i*.12,i,j,.4));});K.part(G,G=>K.rect(G,x-.0,RIM-39,5,2,(i,j)=>(i+j)%2?'#ffffff':'#d03a3a'));}
  /* the counter along the rim: brushed steel */
  K.part(G,G=>K.rect(G,0,RIM-6,cw,6,(i,j)=>j===0?'#d8e0ea':j===1?'#8a94a4':K.shade(['#1e222a','#2e343e','#3e4652','#566070'],.5-j*.06+(i%17===0?-.25:0)+(K.hs(i,0)<.1?.1:0),i,j,.5)),{ol:'#14101a'});
  /* on the counter, the banquet waiting to go out: a lattice pie and a pavlova on the left, a cake on a stand by the window */
  K.part(G,G=>{K.ell(G,8,RIM-7,5.5,1.6,'#8a849c');K.ell(G,8,RIM-8.5,5,2.6,(i,j,u,v,w)=>{if(v>.4)return'#8a5a28';const lat=((i+j+40)%3===0)||((i-j+40)%3===0);return lat?'#f0c070':(i+j)%2?'#c8283a':'#a01e2a';});});
  K.part(G,G=>{K.ell(G,19,RIM-7,5,1.3,'#d8d8e0');K.ell(G,19,RIM-9.5,4.4,3.2,(i,j,u,v,w)=>{const L=K.lit(u,v,w,.35);if(v<-.55&&K.hs(i,j)<.6)return K.hs(i+1,j)<.5?'#e0283a':K.hs(i,j+3)<.5?'#5aa02a':'#3a3aa0';return K.shade(['#c8bca8','#eae2d2','#fffaf0'],L,i,j,.4);});});
  {const kx=cw-9;K.part(G,G=>{K.rect(G,kx-1,RIM-10,3,4,'#b0bac8');K.ell(G,kx,RIM-10,6,1,'#d8e0ea');});
   K.part(G,G=>{K.rect(G,kx-5,RIM-16,11,5,(i,j)=>j===0?'#ffffff':K.shade(['#e0a0b0','#f4c4d0','#ffe4ec'],.7-i*.04,i,j,.4));K.rect(G,kx-3,RIM-20,7,4,(i,j)=>j===0?'#ffffff':K.shade(['#e0a0b0','#f4c4d0','#ffe4ec'],.75-i*.05,i,j,.4));});
   K.part(G,G=>{for(const[x,y]of[[kx-4,RIM-17],[kx,RIM-17],[kx+4,RIM-17],[kx,RIM-21]]){K.put(G,x,y,'#c8283a');K.put(G,x+1,y,'#ff6a6a');}},{ol:null});}
  /* the window on the right: Paris at night, the Eiffel Tower, the rooftops, the moon */
  {const wx0=cw-27,wx1=cw-5,wy0=RIM-66,wy1=RIM-30,mx=(wx0+wx1)/2,ar=(wx1-wx0)/2;
   K.part(G,G=>{for(let j=wy0-ar;j<=wy1;j++)for(let i=wx0-2;i<=wx1+2;i++){const inA=j>=wy0||Math.hypot(i+.5-mx,j+.5-wy0)<=ar+2;if(!inA)continue;const inner=j>=wy0?(i>=wx0&&i<=wx1):Math.hypot(i+.5-mx,j+.5-wy0)<=ar;
     if(!inner){K.put(G,i,j,K.shade(['#2a160a','#4a2a14','#6a3c1c'],.5-(i>mx?.2:0),i,j,.4));continue;}
     const u=(j-(wy0-ar))/(wy1-(wy0-ar));let col=K.shade(['#0a0e24','#121a3a','#1e2a52','#2e3a6a'],.15+u*.7,i,j,.5);
     if(K.hs(i,j*3)<.035&&u<.7)col='#fff6d0';
     /* the moon */if(Math.hypot(i+.5-(wx0+5),j+.5-(wy0-ar+8))<2.6)col=Math.hypot(i+.5-(wx0+6),j+.5-(wy0-ar+7.5))<2.2?'#fff6d0':'#2e3a6a';
     /* rooftops and chimneys */const rf=wy1-4-(Math.floor((i-wx0)/4)%2)*2-((i-wx0)%9===2?3:0);if(j>=rf)col=K.hs(i,j)<.08&&j<wy1-1?'#ffc84a':'#0c0a14';
     /* the tower: four legs to an arch, narrowing to a spire */const tb=wy1-3,tt=wy0-ar+5,ty=(j-tt)/(tb-tt);if(ty>=0&&ty<=1){const hw=.4+Math.pow(ty,2.3)*6,dx=Math.abs(i+.5-mx);
      if(dx<=hw){const arch=ty>.82&&dx<hw-1.6&&Math.hypot(dx,(j-tb)*1.2)<3.4,lat=ty>.15&&(((i+j)%2===0)&&dx<hw-.8&&hw>1.6);if(!arch)col=lat?'#2a2040':'#120c1c';if(ty>.45&&ty<.48||ty>.7&&ty<.73)col='#3a2a50';}}
     K.put(G,i,j,col);}
    /* the mullions */for(let j=wy0-ar;j<=wy1;j++){if(j>=wy0||Math.hypot(.5,j+.5-wy0)<=ar)K.put(G,Math.round(mx),j,'#4a2a14');}for(let i=wx0;i<=wx1;i++)K.put(G,i,wy0+8,'#4a2a14');
    for(let i=wx0-2;i<=wx1+2;i++){K.put(G,i,wy1+1,'#9a6228');K.put(G,i,wy1+2,'#4a2a14');}},{ol:'#140a08'});
   F.TW={x:Math.round(mx),y:wy0-ar+5};}
  /* the service bell on the counter, left of the chef */
  K.part(G,G=>{K.rect(G,cx-23,RIM-7,7,1,'#6a3a14');K.ell(G,cx-19.5,RIM-8.5,3,2.2,(i,j,u,v,w)=>v>.4?null:K.shade(CHF.C.br,K.lit(u,v,w,.25),i,j,.4));K.put(G,cx-20,RIM-11,'#d8983c');});
  F.BELL={x:cx-19.5,y:RIM-11};
  const b=K.bake(G);F.H0={cv:b.cv,w:b.w,h:b.h,k:Y.k};return F.H0;},
 say(s,txt,o={}){if(o.x==null)s.tx=s.tx.filter(q=>q.x!=null);s.tx.push({s:txt,t:0,big:o.big||1,col:o.col||'#fff6e0',x:o.x,y:o.y,T:o.T||1.2});if(s.tx.length>3)s.tx.shift();},
 bits(s,x,y,n,o){for(let i=0;i<n;i++){const a=(o.a0==null?0:o.a0)+Math.random()*(o.a1==null?6.28:o.a1),v=(o.v||60)*(.4+Math.random()*.8);s.pt.push({x,y,vx:Math.cos(a)*v+(o.vx||0),vy:Math.sin(a)*v-(o.up||0),t:0,T:(o.T||.7)*(.6+Math.random()*.6),c:o.c[i%o.c.length],w:o.w||1,h:o.h||1,gv:o.gv||0,fy:o.fy,k:o.k});}},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l,F=FXS.B_chef,Y=F.lay(g),Q=Y.Q,K2=g.K||1,dead=s.dnt!=null,p2=s.p2t!=null&&!dead;
  if(s.age<=dt*1.01||s.tx==null){Object.assign(s,{tx:[],pt:[],sm:[],rise:72,dx:0,jit:0,toss:0,tossN:1.2,say:2,bl:0,bk:2.5,lift:0,lean:0,rat:null,ratN:7+Math.random()*4,
   ex:null,exT:0,fire:0,flare:0,ding:0,glance:0,gl:0,sw:1.5,mood:'cook',mt:0,lookX:1,sink:0,hatF:null,runner:null,fz:0,soot:0,lit:0});}
  const t=s.age,intro=!dead&&t<3.2;
  /* the mood: from the engine, frantic in phase 2 */
  const m0=p2?'rush':(l.mood||'cook');if(m0!==s.mood){s.mood=m0;s.mt=0;s.say=.15;if(m0==='scared'){s.flare=1.2;F.say(s,'FWOOMP!',{big:1.5,col:'#ff9a3a',y:Y.rim-30*Q});if(!RMO)A.shakeJar(4*K2,.4);}}s.mt+=dt;const md=dead?'dead':s.mood;
  /* the rise at the start: up from behind the counter */
  s.rise=intro?(t<.2?72:72*(1-bk((t-.2)/1))):0;
  if(intro&&t>=1.25&&!s.litd){s.litd=1;s.flare=.6;F.say(s,'fwoosh',{col:'#8ab8f0',x:Y.x0+31*Q,y:Y.rim-14*Q});}
  if(intro&&t>=1.5&&!s.hi){s.hi=1;s.ex={mouth:'smile',eyes:'open',brow:'worry'};s.exT=.8;F.say(s,'Bonjour!',{big:1.2,col:'#ffe4ec'});}
  if(intro&&t>=2.4&&!s.sv){s.sv=1;s.toss=.5;s.ex={mouth:'wail',eyes:'wide',brow:'high'};s.exT=.7;F.say(s,'SERVICE!',{big:1.6,col:'#ffd43b'});F.toss(s,Y,Q,10);}
  s.lit=intro?(t>1.25?1:0):dead?Math.max(0,1-s.dnt/1.5):1;
  /* phase 2 arrives: the pan catches fire */
  if(p2&&s.p2t<dt*1.5){s.flare=1.5;F.say(s,'LE FEU!!',{big:1.6,col:'#ff6a3a'});if(!RMO)A.shakeJar(5*K2,.5);s.ex={mouth:'wail',eyes:'wide',brow:'high'};s.exT=1;}
  s.fire=p2?1:0;s.fz=p2||md==='rush'||dead?1:0;
  /* tossing the pan */
  const tossEvery=md==='rush'?.75:md==='cook'?2.4:md==='tired'?5.5:0;
  if(!intro&&!dead&&tossEvery){s.tossN-=dt;if(s.tossN<=0){s.tossN=tossEvery*(.85+Math.random()*.3);s.toss=.42;F.toss(s,Y,Q,md==='rush'?7:5);}}s.toss=Math.max(0,s.toss-dt);
  /* the jitter: shaking when scared, twitchy when frantic */
  s.jit=dead||intro?0:md==='scared'?(Math.floor(t*14)%2?1:-1):md==='rush'?(Math.floor(t*9)%3===0?1:0):0;
  /* words */
  if(s.rat)s.say=Math.max(s.say,.8);
  if(!intro&&!dead){s.say-=dt;if(s.say<=0){const L=SAY[md]||SAY.cook;F.say(s,pick(L),{big:md==='rush'?1.35:md==='scared'?1.3:1,col:md==='rush'?'#ffd43b':md==='scared'?'#ff9a9a':md==='tired'?'#c9c3d4':'#fff6e0'});
    s.say=md==='rush'?1.6:md==='scared'?1.9:md==='tired'?3.6:3.2+Math.random()*1.5;if(md==='rush'||md==='scared'){s.ding=.3;}}}
  if(md==='rush'&&!dead&&Math.floor(t*1.3)!==Math.floor((t-dt)*1.3)&&Math.random()<.5)s.ding=.3;s.ding=Math.max(0,s.ding-dt);
  /* sweat: off the brow and flung about when it gets bad */
  s.sw-=dt;if(!intro&&!dead&&s.sw<=0){const n=md==='rush'||md==='scared'?2:1;s.sw=md==='rush'?.22:md==='scared'?.35:md==='tired'?1.6:1.3;
   const hx=Y.x0+(s.dx+s.jit)*Q,hy=Y.rim+(-46+(md==='tired'?3:0)+s.rise)*Q;for(let k=0;k<n;k++){const sd=Math.random()<.5?-1:1;s.pt.push({x:hx+sd*(5+Math.random()*4)*Q,y:hy+Math.random()*3*Q,vx:sd*(md==='rush'||md==='scared'?60+Math.random()*80:6),vy:md==='rush'||md==='scared'?-90-Math.random()*60:10,t:0,T:1.2,c:'#8ab8f0',w:1,h:md==='cook'||md==='tired'?2:1,gv:420,fy:Y.rim-Q,k:'sw'});}}
  /* the rat: every so often (or when the engine asks) it lifts the hat and peeks out */
  if(!intro&&!dead&&!s.rat){s.ratN-=dt*(md==='tired'?1.5:1);if(s.ratN<=0||l.rat&&!s.ratL){s.rat={t:0,sd:Math.random()<.6?-1:1};s.ratN=9+Math.random()*6;}}s.ratL=l.rat;
  if(s.rat){const r=s.rat;r.t+=dt;if(dead&&!r.out)s.rat=null;else{if(r.t>.9&&!r.seen&&md!=='tired'){r.seen=1;F.say(s,pick(SAY.rat),{col:'#ffbcc4'});}else if(r.t>1.6&&!r.seen&&md==='tired'){r.seen=1;F.say(s,'...hein?',{col:'#c9c3d4'});}if(r.t>3.4)s.rat=null;}}
  {const r=s.rat,tg=r?(r.t<.2?r.t/.2*2:r.t<3.1?2+(r.t>2.5&&r.sd<0?-1.5:0):Math.max(0,(3.4-r.t)/.3*2)):0;s.lift=ez(s.lift,tg,14,dt);s.lean=r&&r.t<3.1?(r.sd>0?-1:1):0;}
  /* expressions on a timer, blinks, a glance at the drop */
  s.exT=Math.max(0,s.exT-dt);if(s.exT<=0)s.ex=null;s.bk-=dt;if(s.bk<=0){s.bl=md==='tired'?.4:.13;s.bk=(md==='scared'?4:md==='tired'?2.2:2.8)+Math.random()*2;}s.bl=Math.max(0,s.bl-dt);
  s.glance=Math.max(0,s.glance-dt);s.flare=Math.max(0,s.flare-dt);s.dx=ez(s.dx,0,6,dt);
  /* smoke off the pan, thicker when it burns; steam when it is frantic */
  const P=CHF.panAt({armR:F.armR(s),slump:md==='tired'?2:0}),px=Y.x0+(P[0]+s.dx+s.jit)*Q,py=Y.rim+(P[1]+s.rise)*Q;
  s.smN=(s.smN||0)-dt;if(s.lit>0&&s.smN<=0&&!intro||dead&&s.dnt<2.4&&s.smN<=0){s.smN=s.fire||s.flare>0||dead?.06:md==='rush'?.12:md==='tired'?.4:.22;
   s.sm.push({x:px+(Math.random()-.5)*12*Q,y:py-2*Q,t:0,T:1.6+Math.random(),vx:(Math.random()-.4)*10,s:Math.random()<.4?2:1,dk:s.fire||dead?1:0});}
  for(const q of s.sm){q.t+=dt;q.y-=dt*(26+q.t*14)*K2;q.x+=q.vx*dt+Math.sin(q.t*2.4+q.s*3)*.35*K2;}s.sm=s.sm.filter(q=>q.t<q.T);
  /* the defeat: the pan goes up in flames, the hat flops, the rat bolts with a strawberry, the chef quits and sinks out of sight */
  if(dead){const d=s.dnt;if(!s.dd){s.dd=1;s.flare=1.4;F.say(s,'FWOOOMP!',{big:1.7,col:'#ff9a3a',y:Y.rim-30*Q});if(!RMO)A.shakeJar(6*K2,.6);s.ex=null;
    F.bits(s,px,py-4*Q,24,{c:FL.slice(1,5),v:170,a0:Math.PI*1.05,a1:Math.PI*.9,T:.8,gv:200});}
   if(d>.35)s.soot=1;
   if(d>.75&&!s.d2){s.d2=1;F.bits(s,Y.x0,Y.rim-64*Q,12,{c:['#ffffff','#dcd8e6'],v:70,T:.6,gv:100});s.runner={x:Y.x0+(-12.4)*Q,y:Y.rim-Q,t:0};F.say(s,'!',{col:'#ffbcc4',x:Y.x0-14*Q,y:Y.rim-52*Q});}
   if(d>1.5&&!s.d3){s.d3=1;F.say(s,'...je démissionne.',{col:'#c9c3d4',T:1.7});}
   s.sink=d<1.9?0:sm((d-1.9)/1.3)*60;}
  if(s.runner){const r=s.runner;r.t+=dt;r.x+=(r.t<.25?0:150*K2)*dt;if(r.x>g.W+30)s.runner=null;}
  /* particles and words */
  for(const q of s.pt){q.t+=dt;q.vy+=q.gv*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.k==='fd'&&q.vy>0&&q.y>q.ty){q.t=q.T;}if(q.fy!=null&&q.y>q.fy){q.y=q.fy;q.vy*=-.2;q.vx*=.4;if(q.k==='sw')q.t=Math.max(q.t,q.T-.15);}}s.pt=s.pt.filter(q=>q.t<q.T);
  for(const q of s.tx)q.t+=dt;s.tx=s.tx.filter(q=>q.t<q.T);},
 /* fruit bits fly up out of the pan and drop back in */
 toss(s,Y,Q,n){const P=CHF.panAt({armR:'toss'}),x=Y.x0+(P[0]+s.dx)*Q,y=Y.rim+(P[1]+s.rise)*Q,cols=[['#c8283a','#ff6a6a'],['#e87a10','#ffb84a'],['#5aa02a','#a8e060'],['#7a2fe0','#b48aff']];
  for(let k=0;k<n;k++){const c=cols[k%cols.length];s.pt.push({x:x+(Math.random()-.5)*10*Q,y,vx:(Math.random()-.55)*40,vy:-170-Math.random()*90,t:0,T:2,c:c[0],c2:c[1],w:2*Q,h:2*Q,gv:620,ty:Y.rim+(-15+s.rise)*Q,k:'fd'});}},
 armR(s){const md=s.dnt!=null?'dead':s.mood;if(md==='dead')return'down';if(s.toss>.2)return'toss';if(md==='tired')return'down';return'hold';},
 ev(s,n,o,A,g){const F=FXS.B_chef,Y=F.lay(g),Q=Y.Q;if(s.dnt!=null||!s.tx||s.age<3.2)return;
  if(n==='drop'){s.glance=.7;s.lookX=o.x<Y.x0?-1:1;}
  if(n==='big'){s.ex={mouth:'smile',eyes:'shut',brow:'worry'};s.exT=.9;F.say(s,pick(SAY.big),{col:'#a8e060',x:o.x,y:o.y-30});}
  if(n==='cburn'){s.flare=1.2;s.ex={mouth:'wail',eyes:'wide',brow:'high'};s.exT=1;F.say(s,pick(SAY.fire),{big:1.4,col:'#ff9a3a'});}
  if(n==='cding'){s.ding=.35;}},
 /* ---- behind the jar: the kitchen ---- */
 bg(c,g,s,t){if(!s.tx)return;const F=FXS.B_chef,Y=F.lay(g),Q=Y.Q,H=F.hall(g),dead=s.dnt!=null,md=dead?'dead':s.mood,busy=md==='rush'||md==='scared';c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  c.drawImage(H.cv,0,0,H.w*Q,H.h*Q);
  /* more tickets slide onto the rail when it gets busy, and they flutter in the heat */
  const nT=busy?4:md==='cook'?2:1;for(let k=0;k<nT;k++){const tx=fq((22+k*9)*Q+(k>1?34*Q:0),Q),fl=fst(t,busy?8:3)+k;const h=7+(k*3)%3;
   c.fillStyle='#1a1420';c.fillRect(tx-Q,17*Q-Q,8*Q,(h+2)*Q);c.fillStyle='#8a8090';c.fillRect(tx,17*Q,6*Q,Q);for(let j=1;j<h;j++){const sw=fl%2&&j>h-3?Q:0;c.fillStyle=j%2?'#fbf8f0':'#e6e0d4';c.fillRect(tx+sw,(17+j)*Q,6*Q,Q);if(j%2===0&&j<h-1){c.fillStyle=k===0&&busy?'#c8283a':'#7a7080';c.fillRect(tx+Q+sw,(17+j)*Q,3*Q,Q);}}}
  /* the tower blinks on the hour, the way it does */
  if(F.TW&&fst(t,4)%2&&Math.floor(t/3)%2===0)for(let k=0;k<5;k++){c.fillStyle='#fff6d0';c.fillRect((F.TW.x+(k%2?1:-1)*(k>>1))*Q,(F.TW.y+3+k*4)*Q,Q,Q);}
  /* the service bell rings */
  if(s.ding>0&&F.BELL){const bx=F.BELL.x*Q,by=F.BELL.y*Q;c.fillStyle='#fff6c8';for(const[a,b]of[[-3,-2],[3,-2],[-4,0],[4,0],[0,-3]])c.fillRect(fq(bx+a*Q*(1+(.35-s.ding)*3),Q),fq(by+b*Q*(1+(.35-s.ding)*2),Q),Q,Q);T(c,'DING!',bx,by-7*Q,12*(g.K||1),'#ffd43b','center',FD);}
  /* phase 2: the kitchen glows red */
  if(s.fire&&!dead){c.globalAlpha=s.p*(.08+.06*(fst(t,6)%2));c.fillStyle='#ff4a1a';c.fillRect(0,0,g.W,Y.rim);}
  c.restore();},
 /* ---- in front: the chef, the burner, the pan's fire and smoke ---- */
 front(c,g,s,t){if(!s.tx)return;const F=FXS.B_chef,Y=F.lay(g),Q=Y.Q,l=s.l,dead=s.dnt!=null,dn=dead?s.dnt:0,md=dead?'dead':s.mood,intro=!dead&&s.age<3.2;
  const fade=dead?Math.min(1,Math.max(0,(dn-2.6)/.7)):0,fq4=Math.round(fade*4)/4;c.save();c.globalAlpha=s.p;c.imageSmoothingEnabled=false;
  const x0=Y.x0+fq((s.dx+s.jit)*Q,Q),yb=Y.rim+fq((s.rise+s.sink)*Q,Q);
  /* the burner and its flame: blue at the base, orange tips, three drawn shapes */
  NBK.draw(c,CHF.stove({glow:s.lit>0?1:0,fade:fq4||undefined}),Y.x0+31*Q,Y.rim,Q);
  if(s.lit>0){const fr=fst(t,10)%3,bx=Y.x0+31*Q,by=Y.rim-10*Q,big=s.flare>0?2:md==='rush'?1:0;for(let i=-5;i<=5;i++){const h=Math.max(0,Math.round((2+big+((i+fr*7+20)%3===0?1:0))*(1-Math.abs(i)/7)*(s.lit)));for(let j=0;j<h;j++){c.fillStyle=j===0?'#4a8aff':j===1?'#8ab8f0':j===h-1?'#ffd43b':'#ff9a2a';c.fillRect(bx+i*Q,by-j*Q,Q,Q);}}}
  /* clip at the counter so the chef can rise up from behind it and sink back down */
  c.save();c.beginPath();c.rect(0,0,g.W,Y.rim+Q);c.clip();
  /* the pose */
  const r=s.rat,ratO=r&&s.lift>.6?{pose:r.t<.7?'peek':r.t<1.7?'sniff':r.t<2.6?(r.sd<0?'chew':'grin'):'peek',side:r.sd,tw:fst(t,8)%2}:null;let o;
  if(dead){o={eyes:dn<.35?'wide':dn<1.5?'shut':'tired',brow:dn<.35?'high':'droop',mouth:dn<.35?'wail':'slack',sweat:0,soot:s.soot,frizz:1,slump:dn>1.2?2:0,hat:{flop:dn>.75?1:0},armL:dn<.35?'cover':'limp',armR:'down',pan:{char:1}};}
  else if(intro){o={eyes:s.age<1.1?'shut':'open',brow:'worry',mouth:'shut',sweat:1,armL:s.age<2.2?'spoon':'wave2',armR:F.armR(s),pan:{food:1}};}
  else if(md==='rush'){const f=fst(t,6)%2;o={eyes:'wide',brow:'high',mouth:fst(t,3.3)%2?'wail':'grit',sweat:2,flush:1,frizz:1,look:[s.toss>0?1:-1,0],armL:f?'wave1':'wave2',armR:F.armR(s),pan:{food:1,char:s.fire}};}
  else if(md==='scared'){const ph=Math.floor(s.mt/1.2)%2;o={eyes:'wide',brow:'high',mouth:s.flare>.4?'wail':'wobble',sweat:2,look:[1,-1],armL:ph?'clutch':'cover',armR:'down',pan:{char:1}};}
  else if(md==='tired'){const cy=s.mt%5.2,yawn=cy>3.4&&cy<4.7,wipe=s.mt%3.8>2.6;o={eyes:yawn?'shut':'tired',brow:'droop',mouth:yawn?'yawn':'shut',sweat:1,slump:2,armL:wipe?'wipe':'limp',armR:'down',pan:{food:1}};}
  else{const cy=s.mt%6.4;o={eyes:'open',brow:'worry',mouth:s.say>2.8?'o':'shut',sweat:1,look:[s.glance>0?s.lookX:1,s.glance>0?1:0],armL:cy>4.8&&cy<5.6?'thumb':'spoon',armR:F.armR(s),pan:{food:1}};}
  if(s.ex&&!dead)Object.assign(o,s.ex);
  if(ratO&&!dead){o.rat=ratO;if(r.t>.8&&r.t<3.1&&md!=='tired'){o.eyes='wide';o.look=[r.sd,-1];o.brow='high';o.mouth=r.t>1.3&&r.t<2?'o':'wobble';if(r.sd<0&&r.t>2.4)o.armL='pat';}}
  if(s.bl>0&&(o.eyes==='open'||o.eyes==='tired'))o.eyes='shut';
  o.hat=o.hat||{};if(!o.hat.flop){o.hat.lift=Math.round(s.lift);o.hat.lean=s.lean||(md==='rush'?(fst(t,3)%2?1:0):0);}
  if(fq4)o.fade=fq4;
  NBK.draw(c,CHF.pose(o),x0,yb,Q);
  /* the pan's fire: in phase 2, in a flare, and up in flames when it is all over */
  const P=CHF.panAt(o),px=x0+P[0]*Q,py=yb+(P[1]-2)*Q,fh=s.fire||s.flare>0||dead&&dn<2.2?(s.flare>0?Math.min(1,s.flare*1.6)*14:dead?10*(1-dn/2.2):6):0;
  if(fh>0){const fr=fst(t,12);for(let i=-7;i<=7;i++){const h=Math.round(fh*(1-Math.pow(i/8,2))*(.55+.45*hs(i,fr)));for(let j=0;j<h;j++){const u=j/Math.max(1,h);c.fillStyle=FL[Math.min(5,Math.floor(u*4.2)+(i%3===0?0:1))];if(u>.8&&hs(i+j,fr)<.4)continue;c.fillRect(px+i*Q,py-j*Q,Q,Q);}}}
  c.restore();
  /* smoke */for(const q of s.sm){const u=q.t/q.T;if(u>.55&&NBK.by(Math.round(q.x/Q),Math.round(q.y/Q))<(u-.55)/.45)continue;c.fillStyle=q.dk?(u<.3?SMK[3]:SMK[0]):(u<.3?SMK[2]:SMK[1]);const sz=(q.s+(u>.4?1:0))*Q;c.fillRect(fq(q.x,Q),fq(q.y,Q),sz,sz);}
  /* the hat's landing puff, the rat running off with a strawberry */
  if(s.runner){const rr=s.runner;NBK.draw(c,CHF.rat({fr:fst(t,14)%4,carry:1}),rr.x,rr.y,Q);}
  for(const q of s.pt){const u=q.t/q.T;if(q.k!=='fd'&&u>.7&&NBK.by(Math.round(q.x/Q),Math.round(q.y/Q))<(u-.7)/.3)continue;c.fillStyle=q.c;c.fillRect(fq(q.x,Q),fq(q.y,Q),Math.max(Q,fq(q.w,Q)),Math.max(Q,fq(q.h,Q)));if(q.k==='fd'){c.fillStyle=q.c2;c.fillRect(fq(q.x,Q),fq(q.y,Q),Q,Q);}}
  c.restore();},
 /* over everything: the chef's words */
 top(c,g,s,t){if(!s.tx)return;const F=FXS.B_chef,Y=F.lay(g),Q=Y.Q;
  for(const q of s.tx){const u=q.t/q.T,sz=Math.round((17+7*(q.big-1)*2)*(g.K||1)*(u<.1?.6+u/.1*.4:1)),x=q.x!=null?cl(q.x,g.L+70,g.R-70):cl(Y.x0+30*Q,g.L+80,g.R-80),y=(q.y!=null?q.y:Y.rim-60*Q)-u*20;
   c.globalAlpha=s.p*Math.min(1,(1-u)*3);T(c,q.s,x+2,y+2,sz,'#1a1420','center',FD);T(c,q.s,x,y,sz,q.col,'center',FD);}c.globalAlpha=1;}
};
})();
