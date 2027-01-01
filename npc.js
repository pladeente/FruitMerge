/* npc.js: a visit to a character met on the map (Spanna and Dodgy, and Tygar in tygar.js; the Scalper has his own in scalper.js, which this one follows). NPW[who] = {n name, D pictures (regular.js), L lines (lines.js), and his own part of the visit}.
   A character can also have far() (the street he is seen in first, ph far), near_ pictures (the wall behind him as he talks), back() (what falls behind him) and, in his own part, ln() (a line with its own loop).
   What they have and what it does to the run: RG.np*, RG.reg* and RG.sw* in rogue.js. R.npc.v is who is at this stop.
   Parts of a visit (ph): talk, coat (he opens up), in (the picture closes in), shop (the close-up), out, end, bye. A tap moves the talk on */
const NPW={};
const NPIM={},npIm=(D,id)=>{const K=D.id+'|'+id;return NPIM[K]||(NPIM[K]=rlIm(D,id));},
 npLast={},npPick=(w,k)=>{const L=LNS[w][k],q=w+k;let i=rint(L.length);if(L.length>1&&i===npLast[q])i=(i+1)%L.length;npLast[q]=i;return L[i];},npLen=(D,k)=>D.S[k].reduce((a,q)=>a+q[1],0),
 /* the icon of item g, and the same one seen double: a second one, every other cell, dx to the side */
 npIc=g=>g.k==='us'?'us_'+g.o.id:icn(g.o.id),npDb=(g,dx)=>{const id=npIc(g),K='db|'+id+'|'+dx;if(NPIM[K])return NPIM[K];const m=pxC(id);if(!m)return null;const c=document.createElement('canvas');c.width=32;c.height=24;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(m,4+dx,0,24,24);for(let j=0;j<24;j++)for(let i=0;i<32;i++)if(i+j&1)x.clearRect(i,j,1,1);x.drawImage(m,4-dx,0,24,24);return NPIM[K]=c;};
/* the swap card when a row or the bag is full: pick one of yours to let go */
const npTk=(R,i)=>R.npc.v.w==='tyg'?RG.tyBuy(R,i):RG.regTake(R,i); /* what taking item i from who is here does */
function npCard(i,b){const V=RUN.npc.v,g=V.s[i],k=g.k,D=k==='us'?USB:k==='tl'?TL:CH;tipClose();
 const own=k==='us'?Object.keys(RUN.bag).flatMap(q=>Array(RUN.bag[q]).fill({id:q})):k==='ch'?RUN.ch:k==='or'?RUN.or:RUN.tl;
 tipShow(b,`<div class="th"><div><b>Make room</b></div></div><p>${k==='us'?'Pick one to throw away.':'Pick one of yours to sell.'}</p><div class="sw">${own.map((o,j)=>`<button class="swb" data-a="rnps" data-i="${i}" data-j="${j}"${k==='us'||RG.swK(RUN,k,j,C=>npTk(C,i))?'':' disabled'}>${k==='us'?tile('us_'+o.id,'r'+USB[o.id].r):tile(o.id,(k==='tl'?(D[o.id].fu?'r3':'tl'):'r'+CH[o.id].r)+edc(o))}<small>${D[o.id].n}<br>${k==='us'?'':o.ns?"Can't be sold":`+<i class="coin"></i>${RG.sv(RUN,o,k==='tl')}`}</small></button>`).join('')}</div>`);}
function npSwap(i,j){const V=RUN.npc&&RUN.npc.v,g=V&&V.s&&V.s[i],p=$('#npcP');if(!g||!p)return;const k=g.k;
 if(k==='us'){const o=Object.keys(RUN.bag).flatMap(q=>Array(RUN.bag[q]).fill(q))[j];if(!o||!RG.usUse(RUN,o))return;snd('pop');tipClose();return p._take(i);}
 const L=k==='ch'?RUN.ch:k==='or'?RUN.or:RUN.tl,o=L[j],m=L.length;if(!o||!RG.swK(RUN,k,j,C=>npTk(C,i)))return;
 if(k==='ch'?RG.sell(RUN,j):k==='or'?RG.sellOr(RUN,j):RG.sellTl(RUN,j)){if(k==='ch'&&RG.has(RUN,'lchange'))shJing('lchange',2);rgEv(RUN,'sell',{id:o.id,k:k==='tl'?'tl':'ch'});tipClose();p._take(i);const N=k==='ch'?RUN.ch:k==='or'?RUN.or:RUN.tl;if(N.length===m&&N[m-1].id===g.o.id&&j<m-1)N.splice(j,0,N.pop());rgHead();rgSave();}}
function npOpen(){if(!RUN||G.state!=='rogue'||$('#npcP')||$('#scpP'))return;const N=RUN.npc,V=N&&N.v;if(!V||V.dn)return;if(typeof tipClose==='function')tipClose();if(G.mpSh)rgMs('rmsx');
 const w=V.w,C=NPW[w],D=C.D,first=!(N.m[w]>1||V.m)&&!(PF.d&&PF.d.stats['npm.'+w]);RG.npMet(RUN);rgSave();const again=N.m[w]>1;
 const p=document.createElement('div'),cv=document.createElement('canvas'),tx=document.createElement('div');p.id='npcP';p.className='npcP';p.setAttribute('role','dialog');p.setAttribute('aria-label',C.n);tx.className='svx';p.append(cv,tx);$('#app').appendChild(p);
 let u,W,s,n,d,CW,CH_,ox,oy,box,ph='talk',A,line='',lt=0,Q=[],nx=null,lt0=0,sayT=0,zt=0,zf='open',rs=0,lf='',dead=0,bz=0,wide=0,pg=0,shT=0;const now=()=>performance.now(),tk=t=>Math.floor((now()-t)/1000*12);
 const loop=(k,once,then)=>{A={k,t:now(),once,then};},
 /* say the lines one after the other: a = the loop while he talks, b = the one while he waits */
 say=(L,a,b,then)=>{Q=L.slice();pg=0;nx={a,b,then};nxt();},
 nxt=()=>{if(!Q.length){const f=nx&&nx.then;nx=null;line='';text();if(f)f();return;}line=Q.shift();lt0=now();rs=0;const q9=ph==='talk'&&H.ln&&H.ln(line,!Q.length);if(q9){nx.a=q9[0];nx.b=q9[1];}const z=/^Zzz/i.test(line)&&D.S.nod,la=/^(Haha|Huehue|Hehe)/i.test(line)&&D.S.laugh;loop(z?'nod':la?'laugh':nx.a==='talk'&&D.S.tip&&(pg++||!Q.length&&rint(2))?'tip':nx.a,!!z||!!la||!!(q9&&q9[2]));if(RMO)lt0=0;text();},
 full=()=>[...line].filter(c=>c!=='*').length,typed=()=>Math.floor((now()-lt0)/1000*(/^Zzz/i.test(line)?6:38)),
 lay=()=>{const E=$('#app'),w=E.clientWidth,h=E.clientHeight;d=window.devicePixelRatio||1;u=w>h?'s':'u';W=D.W[u];const[sw,sh]=W.screen;CW=Math.round(w*d);CH_=Math.round(h*d);n=Math.max(1,Math.floor(Math.min(CW/sw,CH_/sh)+.04));s=n/d;ox=Math.floor((CW-sw*n)/2);oy=Math.floor((CH_-sh*n)/2);wide=ox>14*n||oy>24*n;if(!wide)oy=Math.min(oy,12*n);cv.width=CW;cv.height=CH_;cv.style.width=w+'px';cv.style.height=h+'px';p.style.setProperty('--b',s+'px');const x0=wide?Math.max(0,ox-12*n):0,y0=wide?Math.max(0,oy-12*n):0,x1=wide?Math.min(CW,ox+(sw+12)*n):CW,y1=wide?Math.min(CH_,oy+(sh+12)*n):CH_;box={x0,y0,x1,y1};p.classList.toggle('up',u==='u');lf='';text();},
 /* how far a taller screen lets him down, in cells: his box goes with him */
 low=()=>(CH_-box.y1)/n,
 /* where he stands in the talk: his picture's top left corner, in cells of the screen */
 at=()=>u==='s'?[2,(CH_-oy)/n-114]:[0,(CH_-oy)/n-114],/* on the screen's own bottom edge, never on the frame's: a taller screen showed a flat cut with the wall under it (the user, 1 Jan) */
 el=(c,x,y,w,h,z,t,a='')=>`<${c==='q'?'button':'div'} class="sv${c}" style="left:${ox/d+x*s}px;top:${oy/d+y*s}px;width:${w*s}px;height:${h*s}px;font-size:${z*s}px" ${a}>${t}</${c==='q'?'button':'div'}>`,
 text=()=>{if(!W||dead)return;lt=0;let h='';if(ph==='shop')h=H.html(el,u,W);
  else if(line&&ph!=='in'&&ph!=='out'){const[px,py]=at(),dy=low(),B=u==='s'?[138,26+dy]:[5,py-56],T=u==='s'?[152,37+dy,88,31]:[14,py-46,110,38],N=u==='s'?[151,22+dy]:[13,py-60];h+=el('n',N[0],N[1],46,10,6.2,C.n)+el('t',...T,6.7,`<p>${scpSay(line,RMO?999:typed())}</p>`);h+=typed()>=full()?el('g',B[0]+(u==='s'?95:112),B[1]+(u==='s'?35:38),8,6,6,''):'';}
  tx.innerHTML=h.replace(/class="sv(\w)"([^>]*?) class="([^"]*)"/g,'class="sv$1 $3"$2');for(const e of tx.querySelectorAll('.svi,.svt')){let z=parseFloat(e.style.fontSize)*(TZ>1?1.1:1);const lo=9;e.style.fontSize=z+'px';const H=e.querySelector('.svh');while(z>lo&&(e.scrollHeight>e.clientHeight+1||H&&H.scrollWidth>H.clientWidth)){z-=.5;e.style.fontSize=z+'px';}}},
 go=k=>{ph=k;line='';if(k==='shop')shT=now();text();},
 /* a word in the close-up, in the box */
 word=k=>{line=npPick(w,k)[0];sayT=now()+2600+line.length*22;lt0=now();text();},
 coat=()=>{go('coat');loop('opencoat',1,()=>{const f=()=>{loop('openidle');bz=setTimeout(()=>{if(ph==='coat')zin();},RMO?900:700);};if(H.coat&&!first&&!V.st)say(npPick(w,H.coat).slice(0,1),'opentalk','openidle',f);else f();});},
 zin=()=>{clearTimeout(bz);if(RMO){go('shop');if(H.shop)H.shop();return;}zf=A?cur():D.W.open;go('in');zt=now();},
 done=()=>{V.dn=1;rgSave();if(RMO){go('out');end();return;}zf=D.W.open;go('out');zt=now();},
 end=()=>{ph='end';loop('shutcoat',1,()=>{const[k,q]=H.end();say(npPick(w,k),q,q,bye);});},
 bye=()=>{ph='bye';line='';loop('bye',1,close);text();},
 close=()=>{if(dead)return;dead=1;clearTimeout(bz);if(typeof tipClose==='function')tipClose();p.remove();G.npGo=RUN&&RUN.depth+'.'+RUN.jar;if(RUN&&G.state==='rogue'&&RUN.at==='hub'){rgHead();rgHub();bagSync();}else if(RUN&&G.state==='rogue'&&RUN.at==='shop'){rgHead();rgShop(1);bagSync();}},
 /* the frame he is in, by the loop's own clock */
 cur=()=>RMO?ph==='talk'?'rest':ph==='coat'?D.W.open:ph==='bye'?D.W.bye:scpAt(D.S[A.k],99,1):scpAt(D.S[A.k],tk(A.t),A.once),
 /* how far the close-up goes on the zoom's stage: to its frame, else past the screen's edges as far as it is drawn */
 reach=m=>wide?[box.x0,box.y0,box.x1,box.y1]:[Math.min(0,ox-12*n),Math.min(0,oy-12*n),Math.max(CW,ox+(m.width-12)*n),Math.max(CH_,oy+(m.height-12)*n)],
 /* the picture closes in and out again, .65 s (npZoom, scalper.js). The wall comes nearer with him, half as much, from the bottom up */
 zoom=(x,back)=>{const q=Math.min(1,(now()-zt)/650);if(q>=1){zk={};if(back)end();else{go('shop');if(H.shop)H.shop();npIn(tx);}lf='';return draw();}const[px,py]=at(),nr=D.F['near_'+u];npZoom(x,back?1-q:q,{CW,CH:CH_,n,ox,oy,px,py,im:npIm(D,zf),fc:W.face||[68,66],cut:!!W.face,r:reach(npIm(D,'close_'+u)),ax:ox+(W.chin[0]-12)*n,ay:oy+(W.chin[1]-12)*n,wide,k:zk,mk:y=>{stg=1;shopD(y,tk(0));stg=0;},
  bg:(t,X)=>{if(nr){const k=1+.5*t;x.setTransform(k,0,0,k,X*(1-k),CH_*(1-k));wall(x);x.setTransform(1,0,0,1,0,0);}x.fillStyle=`rgba(18,12,34,${nr?t:.8+.2*t})`;x.fillRect(0,0,CW,CH_);}});},
 /* a screen a little bigger than the drawing: its last row and columns go on to the edge */
 /* the close-up, on the screen or on the zoom's stage */
 shopD=(x,T)=>{x.imageSmoothingEnabled=false;const P=(id,a,b)=>{const m=typeof id==='string'?D.F[id]?npIm(D,id):scpIm(id):id;x.drawImage(m,Math.round(ox+(a-12)*n),Math.round(oy+(b-12)*n),m.width*n,m.height*n);};x.fillStyle='#120c22';x.fillRect(0,0,CW,CH_);x.save();x.beginPath();if(stg&&!wide)x.rect(-99*n,-99*n,CW+198*n,CH_+198*n);else x.rect(box.x0,box.y0,box.x1-box.x0,box.y1-box.y0);x.clip();P('close_'+u,0,0);if(!wide)edge(x,npIm(D,'close_'+u));
   const pt=k=>{const q=u+'_'+k;if(k&&D.F[q])P(q,...D.A[q]);};H.draw(x,P,pt,T);if(wide){x.strokeStyle='#c8860f';x.lineWidth=2*n;x.strokeRect(box.x0+n,box.y0+n,box.x1-box.x0-2*n,box.y1-box.y0-2*n);}x.restore();},
 /* the wall behind him, and the old bill on it, which keeps its place under his words */
 wall=x=>{bg(x,npIm(D,'near_'+u));const B=W.bill,m=B&&npIm(D,'bill');if(m)x.drawImage(m,ox+(B[0]-12)*n,oy+(B[1]-12+(u==='s'?low():0))*n,m.width*n,m.height*n);},
 bg=(x,m)=>{const[l,t]=W.pad||[0,0];x.drawImage(m,ox-(12+l)*n,oy-(12+t)*n,m.width*n,m.height*n);edge(x,m,l,t);}, /* a street or a wall, drawn W.pad bigger than the rest */
 edge=(x,m,l=0,t=0)=>{const a=ox-(12+l)*n,b=oy-(12+t)*n,w=m.width*n,h=m.height*n,R=CW-a-w,B=CH_-b-h;if(a>0)x.drawImage(m,0,0,1,m.height,0,b,a,h);if(R>0)x.drawImage(m,m.width-1,0,1,m.height,a+w,b,R,h);if(b>0)x.drawImage(m,0,0,m.width,1,a,0,w,b);if(B>0){x.drawImage(m,0,m.height-1,m.width,1,a,b+h,w,B);if(a>0)x.drawImage(m,0,m.height-1,1,1,0,b+h,a,B);if(R>0)x.drawImage(m,m.width-1,m.height-1,1,1,a+w,b+h,R,B);}},
 fr=()=>{if(dead||!p.isConnected)return;if(!RUN||G.state==='menu'){dead=1;p.remove();return;}if(!RMO||now()-lt>=200||H.fast&&H.fast()){lt=now();try{draw();}catch(e){console.error(e);if(typeof errLog!=='undefined')errLog.e=e;}}requestAnimationFrame(fr);};
 let ly=-1,zk={},stg=0;const draw=()=>{const x=cv.getContext('2d'),T=tk(0);
  if(line&&ph!=='shop'){const q=Math.min(typed(),full());if(q!==ly){ly=q;const e=tx.querySelector('.svt p');if(e)e.innerHTML=scpSay(line,RMO?999:q);if(q>=full())text();}
   if(!rs&&q>=full()&&nx&&(!A.once||tk(A.t)>=npLen(D,A.k))){rs=1;const b=nx.b;if(A.k==='tip')loop('tipend',1,()=>loop(b));else if(A.k!==b)loop(b);}}else ly=-1;
  if(ph==='shop'&&line&&now()>=sayT){line='';text();}
  if(A&&A.once&&(RMO||tk(A.t)>=npLen(D,A.k))&&A.then){const f=A.then;A.then=null;if(RMO&&ph==='bye')setTimeout(f,1400);else f();if(dead||!A)return;}
  if(ph==='bye'&&H.bye&&!line&&(RMO||tk(A.t)>=H.byeT)){line=H.bye();lt0=now();text();}
  if(ph==='far'){x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=false;if(C.far(x,{D,u,n,ox,oy,W,at,CW,CH:CH_,bg,wall,
   /* the street gives way to him, lv sixteenths through */
   into:lv=>{if(!zk.t)zk.t=npStage(CW,CH_,n,ox,oy,0,[0,0,CW,CH_],[0,0,0,0],y=>{wall(y);const[px,py]=at(),m=npIm(D,'rest');y.drawImage(m,ox+px*n,oy+py*n,m.width*n,m.height*n);});npShow(x,zk.t,lv);}},(now()-ft)/1000*12))hi();return;}
  const sh=ph==='shop',id=sh||ph==='in'||ph==='out'||!A?'':cur(),key=[ph,id,!!line,sh?H.key(T):'',CW,CH_].join();if(key===lf&&ph!=='in'&&ph!=='out')return;lf=key;x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=false;x.clearRect(0,0,CW,CH_);
  if(ph==='in')return zoom(x,0);if(ph==='out')return zoom(x,1);
  if(sh)return shopD(x,T);
  const P=(id,a,b)=>{const m=typeof id==='string'?D.F[id]?npIm(D,id):scpIm(id):id;x.drawImage(m,Math.round(ox+(a-12)*n),Math.round(oy+(b-12)*n),m.width*n,m.height*n);};
  if(D.F['near_'+u])wall(x);else{x.fillStyle='rgba(18,12,34,.8)';x.fillRect(0,0,CW,CH_);}if(!A)return;if(C.back){C.back(x,{D,n,ox,oy,CW,CH:CH_},T);lf='';}const[px,py]=at();P(id,px+12,py+12);
  if(line){const dy=low();P(u==='s'?'box_side':'box_up',(u==='s'?138:5)+12,(u==='s'?26+dy:py-56)+12);P('plate',(u==='s'?151:13)+12,(u==='s'?21+dy:py-61)+12);}},
 /* a tap in the talk: the whole line at once, then the next one */
 tap=()=>{if(ph==='far')return hi();if(ph==='bye')return close();if(line&&nx){if(typed()<full()){lt0=0;return;}return nxt();}if(ph==='coat'){if(A.k==='opencoat'&&A.then){const f=A.then;A.then=null;f();}else zin();}},
 /* what his own part gets to use */
 H=C.mk({V,p,el,text,word,done,now,tk,first,U:()=>u,W:()=>W,say:()=>line&&now()<sayT?line:'',lt:()=>lt0,W0:()=>[ox/d,oy/d,s],hush:()=>{line='';},word1:()=>{line='';},re:()=>{lf='';}});
 p._lay=lay;p._ph=()=>ph;p.addEventListener('click',e=>{e.stopPropagation();if(G.tipSkip){G.tipSkip=0;return;}const b=e.target.closest('button');if(ph!=='shop'){snd('ui');return tap();}if(now()-shT<450)return;H.tap(b&&!b.disabled?b:null,b);});
 const ft=now(),hi=()=>{ph='talk';lf='';say(first?LNS[w].hello[0]:V.st?npPick(w,'pick'):npPick(w,H.hi&&H.hi()||(again?'again':'hello')),'talk','wait',coat);};lay();if(C.far&&!RMO)ph='far';else hi();fr();}
window.addEventListener('resize',()=>setTimeout(()=>{const p=$('#npcP');if(p&&p._lay)p._lay();},0));
/* ---- on the map: he stands by the stop that is up next, as the Scalper does ---- */
const npBub=C=>MPC['npb|'+C.w]||(MPC['npb|'+C.w]=(()=>{const c=document.createElement('canvas');c.width=21;c.height=12;const x=c.getContext('2d'),r=(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(a,b,w,h);};r(1,0,19,10,'#2a1422');r(0,1,21,8,'#2a1422');r(1,1,19,8,'#fff3df');r(1,8,19,1,'#ecd4ba');r(8,9,5,1,'#2a1422');r(9,9,3,1,'#fff3df');r(9,10,3,1,'#2a1422');r(10,10,1,1,'#fff3df');r(10,11,1,1,'#2a1422');C.bub.forEach((q,j)=>[...q].forEach((v,i)=>{if(v==='a')r(Math.floor((21-C.bub[0].length)/2)+i,2+j,1,1,'#7c2a40');}));return c;})());
function npMap(m,id,J){const V=RUN&&RUN.npc&&RUN.npc.v,k=RUN&&RUN.depth+'.'+RUN.jar,go=G.npGo===k;G.npGo=0;if(!V||V.dn&&!go||V.w==='tygc')return;const v=m.querySelector('.mpv');if(!v)return;const C=NPW[V.w],D=C.D;C.w=V.w;const[X,Y]=scpSpot(id,J),b=document.createElement('button'),c=document.createElement('canvas'),x0=clampN(X-2,1,MW-23),fl=X+9>MW/2?1:-1;b.className='scm npm';b.dataset.a='rnpc';b.setAttribute('aria-label',C.n);c.width=22;c.height=29;b.appendChild(c);Object.assign(b.style,{left:x0/MW*100+'%',top:(Y-12)/MH*100+'%',width:22/MW*100+'%',height:29/MH*100+'%'});if(V.dn)b.disabled=true;[...v.querySelectorAll('.mps')].pop().after(b);
 const x=c.getContext('2d'),t0=performance.now(),X1=X-x0,I=npLen(D,'map_idle'),PS=npLen(D,'map_psst')*3;let lf=-1;const fr=()=>{if(!b.isConnected)return;const t=Math.floor((performance.now()-t0)/1000*12);if(t!==lf){lf=t;x.clearRect(0,0,22,29);
  if(V.dn){const w=Math.max(0,t-26),q=t<20?scpAt(D.S.map_tip,t,1):w<1?'m_stand':w>40?D.S.map_gone[0][0]:scpAt(D.S.map_go,w),o=Math.min(9,w>>1);if(RMO||w>46){b.remove();return;}b.style.transform=`translateX(${fl*o/22*100}%)`;x.save();if(w&&fl<0){x.translate(22,0);x.scale(-1,1);}x.drawImage(npIm(D,q),X1,12);x.restore();if(w>20)for(let j=12;j<29;j++)for(let i=0;i<22;i++)if((i*7+j*13)%26<w-20)x.clearRect(i,j,1,1);}
  else{const q=t%(I+PS+10),ps=!RMO&&q<PS;x.drawImage(npIm(D,RMO?'m_stand':ps?scpAt(D.S.map_psst,q):scpAt(D.S.map_idle,q-PS)),X1,12);if(RMO||ps)x.drawImage(npBub(C),clampN(X1-1,0,1),0);}}
  if(!RMO)requestAnimationFrame(fr);};fr();}
/* ---- Spanna ---- */
/* what he says things are called: the first sounds of two words swapped (Cherry Bomb, Berry Chomb), or of a word's two halves. A name he can not get wrong gets an sh */
const rgHs=s=>{let h=7;for(const c of s)h=h*31+c.charCodeAt(0)|0;return Math.abs(h);},
 regNm=s=>{const W=s.split(' '),cut=w=>{const m=/^([^aeiouyé]*qu|[^aeiouyé]*)(.*)$/i.exec(w);return m?[m[1],m[2]]:['',w];},cap=(a,b)=>/^[A-Z]/.test(b)?a[0].toUpperCase()+a.slice(1).toLowerCase():a.toLowerCase(),big=W.map((w,i)=>i).filter(i=>W[i].length>2&&!/^(the|and|of|for|your|with|[ivx]+)$/i.test(W[i]));
  if(big.length>1){const i=big[0],j=big[big.length-1],a=cut(W[i]),b=cut(W[j]);if(a[0].toLowerCase()!==b[0].toLowerCase()){W[i]=cap(b[0]+a[1],W[i]);W[j]=cap(a[0]+b[1],W[j]);return W.join(' ');}}
  const i=big.length?big[0]:0,w=W[i],a=cut(w),m=/^([aeiouyé]+[bcdfghjklmnprstvwxz]*?)([bcdfghjklmnprstvwxz])([aeiouyé].*)$/i.exec(a[1]);if(a[0]&&m&&m[2].toLowerCase()!==a[0].toLowerCase()&&!/^[ck]+$/i.test(m[2]+a[0].slice(0,1))){W[i]=cap(m[2]+m[1]+a[0]+m[3],w);return W.join(' ');}
  const t=/^S(?!h)/.test(s)?s.replace(/^S/,'Sh'):s.replace(/s+(?!h)/,'sh');return t!==s?t:s+'-o';},
 /* what he says they do: the numbers and one of the things are gone, nothing in it is false */
 regDs=(s,k)=>{const h=rgHs(k),P=(a,n)=>a[(h+n)%a.length];let i=0,t=s.replace(/<br\s*\/?>/g,' ').replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
  t=t.replace(/\b\d+ in \d+\b/g,'one in a few').replace(/\bevery \d+(st|nd|rd|th)?\b/gi,m=>(m[0]==='E'?'E':'e')+'very so many').replace(/[×x]\s?\d+(\.\d+)?/g,()=>P(['heaps of','a lot of','times-something'],i++)).replace(/\+\s?\d+(\.\d+)?%?/g,()=>P(['a bit more','a fair bit more','a few more','some extra'],i++)).replace(/-\s?\d+(\.\d+)?%?/g,'a bit less').replace(/\b\d+(\.\d+)?%/g,'a fair bit').replace(/\b1 (coin|drop|fruit|charm|tool|jar|size|charge|second|copy|point|time)\b/g,'a $1').replace(/\bsize \d+\b/g,'a certain size').replace(/\(\s*\d+[^)]*\)/g,'').replace(/\b\d+(\.\d+)?(st|nd|rd|th)\b/g,'other').replace(/\b\d+(\.\d+)?\b/g,()=>P(['a few','a couple of','some'],i++));
  const W=[...t.matchAll(/\b(fruit|coins?|merges?|drops?|charms?|jars?|bosse?s?|combos?|tools?|seeds?|pets?)\b/gi)];if(W.length){const m=W[h%W.length];t=t.slice(0,m.index)+(/s$/i.test(m[0])&&!/boss$/i.test(m[0])?'thingos':'thingo')+t.slice(m.index+m[0].length);}
  t=t.replace(/\ba (a|some|heaps)\b/g,'$1').replace(/([.:] )([a-z])/g,(m,p,c)=>p[0]==='.'?p+c.toUpperCase():m).replace(/\bof of\b/g,'of').replace(/\bsome times\b/g,'a few times').replace(/\s+/g,' ').replace(/\s+([.,])/g,'$1').replace(/^./,c=>c.toUpperCase());const f=t.match(/[^.]+\.?/g)||[t];return f.slice(0,2).join('').trim()+' '+P(['I reckon.','Or something.','Give or take.','Don\'t quote me.'],0);},
 regTg=g=>{const r=RG.scR(g.k,g.o.id);return g.k==='us'&&USB[g.o.id].jk?'<i style="color:#7a5c3c">Junk</i>':`<i style="color:${SCRC[g.k==='tl'?0:r]}">${g.k==='tl'?'Tool':RAR[r]+(g.k==='us'?' bag item':g.k==='or'?' Orchard item':' charm')}</i>`;},
 regTd=g=>g.k==='us'?USB[g.o.id].s:fvD(g.o.id,g.o.fv).replace(/<\/?u\b[^>]*>/g,'');
REGA.id='reg';REGA.S.wait=[...REGA.S.gag,...REGA.S.idle];REGA.W.bye='bye2';REGA.W.open='open';
NPW.reg={n:'Spanna',D:REGA,bub:['.aaa..aaa..a','a...a..a...a','a...a..a...a','a...a..a....','.aaa..aaa..a'],mk(E){const{V,p,text}=E;let on=-1,pal={k:'close_pal',t:E.now()},got=V.s.findIndex(g=>g.x);const S=REGA.S;
 return{hi:()=>RG.regGum(RUN)&&Math.random()<.6?'gum':'',coat:'esky',byeT:33,bye:()=>LNS.reg.under[0][0],shop(){pal={k:'close_pal',t:E.now()};},
 end(){const g=V.s[got];return !g?['nothing','nosale']:[g.k==='us'&&USB[g.o.id].jk?'junk':'take','sale'];},
 key:T=>[on,got,E.say()?scpAt(S.close_talk,Math.min(E.tk(E.lt()),99)):'',scpAt(S[pal.k],E.tk(pal.t)),E.U()==='u'&&T%46<2,RMO?0:T>>3&3,on>=0?(T>>1)%6:0].join(),
 html(el,u,W){let h='';W.places.forEach(([x,y],i)=>{if(V.s[i]&&!V.s[i].x)h+=el('q',x-15,y-15,34,46,6,'',`data-p="${i}" aria-label="${regNm(RG.scX(V.s[i]).n).replace(/"/g,'')}, free"`);});const P=W.pal;h+=el('q',P[0]-12,P[1]-12,P[2],P[3],6,'','data-h="1" aria-label="The ibis"');
  const g=got>=0?V.s[got]:V.s[on],say=E.say(),no=g&&got<0?RG.itNo(RUN,g):'',sw=/full\.$/.test(no),z=u==='s'?6.7:6.9;
  h+=el('i',...W.box,z,`<div class="svh"><b>${say?'Spanna':g?got>=0?RG.scX(g).n:regNm(RG.scX(g).n):'Take one'}</b>${g&&!say?regTg(g):''}</div>`+(say?`<p class="say">${scpSay(say,999)}</p>`:g?`<p>${got>=0?'<i class="yo">So that is what it was.</i><br>'+regTd(g):regDs(regTd(g),g.o.id)}</p>${no?`<p class="no">${no}${sw?' Make room for it.':''}</p>`:''}`:'<p>It is free. He sees double and he is only nearly right.</p>'));
  const[a,b]=W.btn,ok=g&&got<0&&(!no||sw);if(got<0)h+=el('q',...a,8,sw?'Swap':'Take',`data-b="1" class="svb gr${ok?'':' off'}"${ok?'':' disabled'}`);return h+el('q',...b,8,got<0?'Leave':'Done','data-d="1" class="svb"');},
 draw(x,P,pt,T){const u=E.U(),W=E.W();if(E.say()&&!RMO)pt(scpAt(S.close_talk,Math.min(E.tk(E.lt()),99)));else if(u==='u'&&on>=0&&got<0)pt(on===1?'eye_right':on===0?'eye_left':'');if(u==='u'&&!RMO&&T%46<2)pt('eye_blink');
  if(pal.k==='close_poke'&&E.tk(pal.t)>=npLen(REGA,'close_poke'))pal={k:'close_pal',t:E.now()};if(!RMO)pt(scpAt(S[pal.k],E.tk(pal.t)));
  W.places.forEach(([a,b],i)=>{const g=V.s[i];if(!g||g.x)return pt('gone'+i);const c=i===on&&got<0;if(c)pt('chosen'+i);const dx=[1,2,3,2][RMO?1:T>>3&3],m=npDb(g,dx);if(!m)return E.re();P(m,a-2,b+2-(c&&!RMO?[0,1,2,2,1,0][(T>>1)%6]:0));});},
 tap(b,raw){if(!b){if(on>=0||E.say()){on=-1;E.hush();text();}return;}if(b.dataset.h){snd('pop');pal={k:'close_poke',t:E.now()};return E.word('ibis');}snd('ui');if(b.dataset.d)return E.done();E.hush();if(b.dataset.p!=null){if(got>=0)return text();const i=+b.dataset.p;on=on===i?-1:i;return text();}
  if(b.dataset.b){const g=V.s[on];if(!g)return;if(/full\.$/.test(RG.itNo(RUN,g)))return npCard(on,b);p._take(on);}},
 _t:p._take=i=>{const g=RG.regTake(RUN,i);if(!g)return snd('nope');got=i;on=-1;const jk=g.k==='us'&&USB[g.o.id].jk;rgEv(RUN,'take',{id:g.o.id,k:g.k==='or'?'ch':g.k,tier:'reg'});if(jk)rgEv(RUN,'junk',{id:g.o.id});snd(jk?'pop':'rare');rgHead();bagSync(1);rgSave();E.hush();text();}};}};
/* ---- Dodgy: pick a charm, pick a speed, follow the cup, pick a cup ----
   st (step): ask, speed, hide (the charm goes under), shuf, pick, show. Places are cells of the screen, the pictures are drawn 12 further in. A cup's rim is W.rim, SWD how long a swap takes at each speed (s) */
SWNA.id='swin';SWNA.W.open='o0';SWNA.S.wait=[...SWNA.S.idle,...SWNA.S.gag];SWNA.S.won=SWNA.S.sale;
const SWD=[.62,.38,.24],SWL=[['c','Slow'],['j','Quick'],['a','Blur']];
NPW.swin={n:'Dodgy',D:SWNA,bub:['aaa.a.aaa.a.a','a.a.a.a...a.a','aaa.a.a...aa.','a...a.a...a.a','a...a.aaa.a.a'],mk(E){const{V,p,text}=E,S=SWNA.S;let st=V.st===2?'show':V.st===1?'pick':'ask',on=-1,sp=-1,t0=E.now(),kp=-9e9,said='',pr=null,sc={};
 const L=()=>RG.swCh(RUN),kids=Math.max(RUN.npc.m.swin||1,PF.d&&PF.d.stats['npm.swin']||0),s=()=>(E.now()-t0)/1000,ease=q=>q<=0?0:q>=1?1:q*q*(3-2*q),lerp=(a,b,q)=>a+(b-a)*q,
 /* the line he says at this step stays in the box until the next one */
 go=(k,w)=>{st=k;t0=E.now();said=w?npPick('swin',w)[0]:'';E.word1(said);text();},ed=()=>ED['cja'[st==='speed'?sp:V.sp]],per=()=>{const n=L().length,W=E.W();return E.U()==='s'?[W.row[0],W.row[1],Math.min(34,190/n),n]:n>8?[4,W.row[1]+6,26,5]:[W.row[0],W.row[1]+6,31,4];},
 at=i=>{const[x,y,d,k]=per();return[Math.round(x+i%k*d),y+Math.floor(i/k)*31];},
 /* where the cups are: [x, how far up, how far to the front, whose cup] for each, and the paws */
 cups=()=>{const W=E.W(),X=W.cups,C=[0,1,2].map(i=>({x:X[i],u:0,f:0,i})),R=E.U()==='s'?{l:[27,W.edge+2],r:[219,W.edge+2]}:{l:[20,W.edge+2],r:[117,W.edge+2]},P={l:R.l.slice(),r:R.r.slice()},top=c=>[c.x,W.rim-43-c.u+c.f];
  let O={}; /* O: whose cup each paw is on while two are being swapped, so the arm goes before and behind the others with it */
  if(st==='ask'&&E.U()==='s'){P.l=[28,14];return{C:[],P,O};}
  if(st==='hide'){const t=s(),u=Math.round(30*(t<.9?ease(t/.3):1-ease((t-1)/.25))),c=C[V.a],k=V.a===2?'r':'l',q=ease(Math.min(t/.15,(1.6-t)/.2));c.u=u;P[k]=[0,1].map(i=>lerp(R[k][i],top(c)[i],q));}
  if(st==='shuf'){const D=SWD[V.sp],G=D*.3,t=s(),n=Math.min(V.sw.length,Math.floor(t/(D+G))),o=[0,1,2];let l=0,r=2;for(let i=0;i<n;i++){const[a,b]=V.sw[i];[o[a],o[b]]=[o[b],o[a]];l=Math.max(a,b);r=Math.min(a,b);}
   o.forEach((i,j)=>{C[i].x=X[j];C[i].j=j;});const w=V.sw[n];if(w){const q=t-n*(D+G),e=ease((q-G)/D),lo=Math.min(...w),hi=Math.max(...w),fr=w[0],A=C[o[lo]],B=C[o[hi]],bow=Math.sin(Math.PI*e);A.x=lerp(X[lo],X[hi],e);B.x=lerp(X[hi],X[lo],e);const F=fr===lo?A:B,K=F===A?B:A;F.f=Math.round(7*bow);K.f=-Math.round(6*bow);if(q>=G)O={[A.i]:'l',[B.i]:'r'};
     const h=ease(q/G),pl=n?X[l]:R.l[0],pr_=n?X[r]:R.r[0],y=W.rim-43;P.l=[lerp(pl,A.x,h),n?y+A.f:lerp(R.l[1],y,h)];P.r=[lerp(pr_,B.x,h),n?y+B.f:lerp(R.r[1],y,h)];}}
  if(st==='show'){const t=s(),c=C[V.p],k=V.p===2?'r':'l',lift=(c,k,a)=>{const q=ease((t-a)/.25);c.u=Math.round(30*q);const h=ease((t-a+.2)/.2);P[k]=[0,1].map(i=>lerp(R[k][i],top(c)[i],h));};lift(c,k,.2);const z=V.win?-1:V.c;if(z>=0)lift(C[z],k==='l'?'r':'l',1);C.forEach((q,i)=>{if(i!==V.p&&i!==z&&bab(i))q.u=Math.round(17*ease((t-1.3)/.2));});}
  return{C,P,O};},
 /* which cups have a baby under them: the wrong one that was picked first, one more from the second meeting on */
 bab=i=>{if(i===V.c)return 0;const O=[0,1,2].filter(j=>j!==V.c).sort((a,b)=>(b===V.p)-(a===V.p));return O.indexOf(i)<kids?1:0;},
 /* a sleeve, cell by cell, from the side of the screen to the cuff. It keeps above the cups (v1.302.1, the user: his arm went through one) and comes down to the paw from there */
 slv=(P,k)=>{const W=E.W(),w=W.screen[0]+24,h=W.edge+90;if(!sc[k]||sc[k].width!==w||sc[k].height!==h){const c=sc[k]=document.createElement('canvas');c.width=w;c.height=h;}const c=sc[k],x=c.getContext('2d'),l=k==='l',d=l?-1:1,key=P[k].map(Math.round).join();if(c.key===key)return c;c.key=key;x.clearRect(0,0,w,h);const dot=(a,b,r,c)=>{x.fillStyle=c;for(let j=-Math.ceil(r);j<=r;j++){const q=Math.sqrt(Math.max(0,r*r-j*j));if(q>0)x.fillRect(Math.round(a-q),Math.round(b+j),Math.round(a+q)-Math.round(a-q),1);}};
  const ex=P[k][0]+12+d*22,ey=P[k][1]+27,sx=l?-10:w+10,L=Math.abs(ex-sx),hi=Math.min(ey,W.rim-32),y0=Math.min(hi+3,W.edge+42),B=[[sx,y0],[ex+d*L*.5,hi-2],[ex+d*Math.min(30,L*.35),hi-3],[ex,ey]],N=Math.max(8,Math.ceil(L*.6)),pt=[];for(let i=0;i<=N;i++){const q=i/N,u=1-q,m=[u*u*u,3*u*u*q,3*u*q*q,q*q*q];pt.push([0,1].map(a=>m.reduce((t,v,j)=>t+v*B[j][a],0)));}
  for(const[a,b]of pt)dot(a,b,11,'#2a1422');for(const[a,b]of pt)dot(a,b,10,l?'#b4acc8':'#7a7096');for(const[a,b]of pt)dot(a,b-1.6,8.4,l?'#dcd6e6':'#b4acc8');for(const[a,b]of pt)dot(a,b-4,5,l?'#faf6fc':'#dcd6e6');return c;},
 icon=(P,id,x,y)=>{const m=pxC(icn(id));if(m)P(m,Math.round(x)+12,Math.round(y)+12);else E.re();},anim=()=>st==='hide'||st==='shuf'||st==='show'&&s()<2.4||E.now()-kp<700;
 if(st==='show')t0-=9e3;
 return{coat:'ask',byeT:16,bye:()=>npPick('swin','bye')[0],hi:()=>'',shop(){if(st==='pick'){said=npPick('swin','pick')[0];}t0=E.now()-(st==='show'?9e3:0);text();},fast:anim,
 end:()=>V.st===2?V.win?['win','won']:['lose','lost']:['nothing','nosale'],
 key:T=>[st,on,sp,anim()?E.now():0,said&&E.now()-t0<1500?scpAt(S.close_talk,Math.floor((E.now()-t0)/83)):'',RMO?0:T%53<2,RMO?0:T%71<3].join(),
 html(el,u,W){let h='';const z=u==='s'?6.7:6.9,b=(a,c,t,x='',off='')=>el('q',...a,8,t,`${c} class="svb${x}${off?' off':''}"${off?' disabled':''}`),[a1,a2]=W.btn,ti=(a,t='')=>`<div class="svh"><b>${a}</b>${t}</div>`,A=L(),o=st==='ask'?A[on]:RUN.ch.find(c=>c.id===(st==='speed'?pr:V.id)),rr=id=>`<i style="color:${SCRC[CH[id].r]}">${RAR[CH[id].r]} charm</i>`,say=said?`<p class="say">${scpSay(said,999)}</p>`:'';let t='';
  if(kids>2)h+=el('q',2,W.kids[1]-36,64,36,6,'','data-h="1" aria-label="The babies"');
  if(st==='ask'){A.forEach((c,i)=>{const[x,y]=at(i);h+=el('q',x,y,Math.min(30,per()[2]),30,6,'',`data-p="${i}" aria-label="${CH[c.id].n}"`);});t=o?ti(CH[o.id].n,rr(o.id))+`<p>Find it and it comes back better. Pick the wrong cup and he gives you another ${RAR[CH[o.id].r]} charm.</p>`:ti('Which charm?')+(say||'<p>He puts it under a cup. Keep your eye on that cup.</p>');h+=b(a1,'data-b="1"','Lend',' gr',!o)+b(a2,'data-d="1"','Leave');}
  if(st==='speed'){W.cups.forEach((x,i)=>{h+=el('q',x-18,W.rim-34,36,38,6,'',`data-s="${i}" aria-label="${SWL[i][1]}"`);});const no=sp>=0&&!RG.swOk(o,sp);t=sp>=0?ti(SWL[sp][1],`<i>${SWNP[sp]} swaps</i>`)+`<p>Find ${CH[o.id].n} and it comes back ${ed().n}: ${ed().d}.</p>${no?'<p class="no">It is that good already.</p>':''}`:ti('How fast?')+say+'<p>Pick a cup. The faster, the better it comes back.</p>';h+=b(a1,'data-b="1"','Start',' gr',sp<0||no)+b(a2,'data-k="1"','Back');}
  if(st==='hide'||st==='shuf')t=ti('Dodgy')+(say||`<p>Watch the cup with ${CH[V.id].n} under it.</p>`);
  if(st==='pick'){W.cups.forEach((x,i)=>{h+=el('q',x-(u==='s'?24:19),W.rim-38,u==='s'?48:38,44,6,'',`data-c="${i}" aria-label="Cup ${i+1}"`);});t=ti('Which cup?')+say+`<p>Where is ${CH[V.id].n}?</p>`;}
  if(st==='show'){const q=s();if(V.win)t=q<.45?ti('Which cup?'):ti(CH[V.id].n,`<i class="yo">${ed().n}</i>`)+`<p>You found it. It is ${ed().n} now: ${ed().d}.</p>`;else t=q<.45?ti('Which cup?'):q<1.9?ti('Not that one'):ti(CH[V.n].n,rr(V.n))+`<p><i class="yo">He keeps ${CH[V.id].n}. You get this.</i><br>${fvD(V.n).replace(/<\/?u\b[^>]*>/g,'')}</p>`;if(q>=(V.win?1:1.9))h+=b(a2,'data-d="1"','Done');}
  return h+el('i',...W.box,z,t);},
 draw(x,P,pt,T){const u=E.U(),W=E.W(),q=s(),{C,P:H,O}=cups(),tk=said&&q<1.5;
  if(tk&&!RMO&&st!=='shuf')pt(scpAt(S.close_talk,Math.floor(q*12)));else if(st==='shuf'||st==='show'&&!V.win&&q>.5)pt('grin');else if(st==='show'&&V.win&&q>.5)pt(q<1.4?'oh':'frown');
  if(u==='u'){if(!RMO&&T%53<2)pt('eye_blink');else if(st==='show'&&V.win&&q>.5&&q<1.6)pt('eye_wide');else if(st==='hide'||st==='shuf')pt('eye_down');}
  const AR={l:1,r:1},arm=k=>{if(!AR[k])return;AR[k]=0;P(slv(H,k),0,0);if(k==='r')P('pawr',Math.round(H.r[0])-20+12,Math.round(H.r[1])+12);else if(u!=='s'||st!=='ask')P('pawl',Math.round(H.l[0])-28+12,Math.round(H.l[1])+12);else P('pawl',28-28+12,W.rim-56-9+14);},bb=i=>'baby'+(!RMO&&(T+i*17)%71<3?1:0),cup=(c,y=0)=>{if(!c.u)P('shade',Math.round(c.x)-20+12,W.rim+c.f-4+12);P('cup',Math.round(c.x)-20+12,W.rim-34-c.u+c.f-y+12);};
  if(st==='ask'){if(u==='s')P('stack',28-20+12,W.rim-56+14);else for(const c of C)P('cup',c.x-20+12,W.edge+27-34+12);}
  else for(const c of C.slice().sort((a,b)=>a.f-b.f)){const up=st==='show'||st==='hide';if(up&&c.u>3){P('shade',c.x-20+12,W.rim-4+12);if(st==='hide')icon(P,V.id,c.x-12,W.rim-25);else if(c.i===V.c){if(V.win||q<1.8)icon(P,V.id,c.x-12,W.rim-25);}else if(bab(c.i))P(c.i===V.p&&q<.9?'baby2':bb(c.i),c.x-21+12,W.rim-39+12-(c.i===V.p&&!V.win&&q>=1.9?16:0));}cup(c,st==='speed'&&sp===c.i?3:0);if(O[c.i]&&Math.abs(c.f)>1)arm(O[c.i]);if(st==='speed')P('sign'+c.i,c.x-14+12,W.rim-19-(sp===c.i?3:0)+12);}
  if(st==='show'&&!V.win&&q>=1.9){const c=C[V.p];P('matc',c.x-15+12,W.rim-24+12);icon(P,V.n,c.x-12,W.rim-21);}
  if(st==='show'&&V.win&&q>.45&&!RMO){const c=C[V.p],k=Math.floor(q*12);x.save();for(const[a,b,d]of[[-19,-22,0],[17,-26,3],[-15,-4,5],[19,-8,2]])if((k+d)%8<4)P(npStar((k+d)%8<2),c.x+a-2+12,W.rim+b+12);x.restore();}
  arm('l');arm('r');
  if(st==='ask')L().forEach((c,i)=>{const[a,b]=at(i),k=i===on?2:0;P(i===on?'matc':'mat',a+12,b-k+12);icon(P,c.id,a+3,b+3-k);});
  const nk=Math.min(3,kids-2),j=(E.now()-kp)/1000;for(let i=0;i<nk;i++){const J=j<.7&&!RMO?Math.round(Math.abs(Math.sin(j*9+i))*7*(1-j/.7)):0;P(j<.9?'baby2':bb(i+4),[16,34,52][i]-21+12,W.kids[1]-39-(i&1)*3-J+12);}
  if(st==='hide'&&q>1.65)go('shuf','shuffle');else if(st==='shuf'&&q>V.sw.length*SWD[V.sp]*1.3+.25)go('pick','pick');else if(st==='show'){const m=q<.45?0:q<1?1:q<1.9?2:3;if(m!==E.m){E.m=m;text();}}},
 tap(b){if(!b)return;if(b.dataset.h){snd('pop');kp=E.now();if(st==='ask'||st==='speed'||st==='pick'){said=npPick('swin','baby')[0];t0=E.now();}return text();}snd('ui');if(b.dataset.d)return E.done();
  if(b.dataset.p!=null){const i=+b.dataset.p;on=on===i?-1:i;said='';return text();}if(b.dataset.s!=null){sp=+b.dataset.s;return text();}if(b.dataset.k){sp=-1;on=-1;return go('ask');}
  if(b.dataset.b){if(st==='ask'){pr=L()[on].id;return go('speed','speed');}if(st==='speed'&&RG.swGo(RUN,pr,sp)){rgSave();return go('hide');}return;}
  if(b.dataset.c!=null&&st==='pick'){const o=RUN.ch.find(c=>c.id===V.id);if(!RG.swEnd(RUN,+b.dataset.c))return;if(!V.win&&o)rgEv(RUN,'take',{id:V.n,k:'ch',tier:'swin'});rgSave();setTimeout(()=>snd(V.win?'rare':'nope'),RMO?0:380);rgHead();E.m=0;go('show');}}};}};
const npStar=b=>NPIM['*'+b]||(NPIM['*'+b]=(()=>{const c=document.createElement('canvas');c.width=c.height=5;const x=c.getContext('2d');for(const[i,j,k]of b?[[2,0,1],[2,1,1],[0,2,1],[1,2,1],[2,2,2],[3,2,1],[4,2,1],[2,3,1],[2,4,1]]:[[2,1,1],[1,2,1],[2,2,2],[3,2,1],[2,3,1]]){x.fillStyle=k===2?'#ffffff':'#ffe680';x.fillRect(i,j,1,1);}return c;})());
