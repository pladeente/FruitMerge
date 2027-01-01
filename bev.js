/* bev.js: Big Bev the cassowary (v1.304), a visit in the frame of npc.js. Pictures bev-art.js (BEVA), lines LNS.bev (lines.js), rules RG.bev* (rogue.js), where each picture goes tools/lou-bev/README.md.
   She eats one Orchard item for good (bevCard: which), then spits out its seeds: a tray of ten fruit, + and - to share the levels out, nothing counts until Plant them. What is left to plant is kept in the run (V.n), so she starts again at the tray if the game was closed */
BEVA.id='bev';BEVA.S.wait=[...BEVA.S.idle,...BEVA.S.gag];BEVA.W.s.face=[61,68];BEVA.W.s.up=14;/* her words stand higher, clear of her family */BEVA.W.u.face=[71,69];
/* fruit l, 13 cells wide, its middle at X, Y. O = where the screen starts and how big a cell is, in page pixels */
const bevFr=(x,O,l,X,Y)=>{const m=FSK&&FSK[l]||SPR[l],d=window.devicePixelRatio||1,k=O[2]*d;if(!m)return;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(m,Math.round(O[0]*d+(X-6.5)*k),Math.round(O[1]*d+(Y-6.5)*k),Math.round(13*k),Math.round(13*k));x.imageSmoothingEnabled=false;};
NPW.bev={n:'Big Bev',D:BEVA,bub:['a.a.a.a.a...a','a.a.a.a.aa.aa','.a..a.a.a.a.a','.a..a.a.a...a','.a..aaa.a...a'],
 /* her family stand by. As she goes they turn round and run, one chick stays (on her own pictures) */
 kin(x,o){const{D,n,ox,oy,W,k,t}=o,bye=k==='bye'&&!RMO,off=o.off!=null?o.off:bye?Math.max(0,t-16)*4:0,hop=o.hop!=null?o.hop:bye&&off>0&&off<110?1:0;if(off>150)return;W.kin.forEach(([a,b],i)=>{const m=npIm(D,i?'chick':'dad'),X=ox+(a-3+off)*n,Y=oy+(b-3-(hop&&(Math.floor(t)+i)%2?hop:0))*n;if(bye&&off){x.save();x.translate(X+m.width*n,Y);x.scale(-1,1);x.drawImage(m,0,0,m.width*n,m.height*n);x.restore();}else x.drawImage(m,X,Y,m.width*n,m.height*n);});},
 kt:(k,t)=>k==='bye'&&!RMO&&t>=16?Math.min(t,60):0,shk:(k,id,t)=>k==='rise'&&t>=10&&t<12?2:0,
 /* the way in, in ticks: they run in from the right, the ground shakes three times and they jump. Then she comes up (rise) */
 far(x,{D,u,n,ox,oy,W,bg},t){t=Math.floor(t);if(t>=61)return 1;let off=0,hop=0,dy=0;if(t<8)off=140;else if(t<28){off=Math.max(0,70-(t-8)*4);hop=t<26?1:0;}else if(t>=34){const j=Math.floor((t-34)/9),q=(t-34)%9;if(q<4)dy=[3,-2,2,-1][q]*(j?1:.7);if(q<5)hop=2;}
  x.save();x.translate(0,Math.round(dy*n));bg(x,npIm(D,'near_'+u));this.kin(x,{D,n,ox,oy,W,k:'',t,off,hop});x.restore();return 0;},
 mk(E){const{V,p,text,f}=E,S=BEVA.S,Q=BEVA.W.pocket;let m='wait',t0=0,A=Array(11).fill(0),pr=null,hd=0,skp=0,pal={k:'close_pal',t:0},tp=-99;
  const q=()=>(E.now()-t0)/1000*12,set=k=>{m=k;t0=E.now();text();},ln=k=>npPick('bev',k)[0],got=()=>A.reduce((a,b)=>a+b,0),left=()=>V.n-got(),nm=()=>CH[V.id]?CH[V.id].n:'',rr=()=>CH[V.id]?RAR[CH[V.id].r]:'',
  lv=n=>`${n} level${n===1?'':'s'}`,
  ask=()=>f.ask(LNS.bev.hello[0][1],'tip','idle',[['Feed her',bevCard,1,1],['No thanks',()=>{V.dn=1;rgSave();f.say([ln('no')],'nosale','idle',f.bye);}]]),
  step=(l,d)=>{if(m!=='tray'||d>0?left()<1:A[l]<1)return false;if(m!=='tray')return false;A[l]+=d;snd('ui');pr={l,d,t:E.now()};E.hush();text();return true;},stop=()=>{clearTimeout(hd);hd=0;};
  p._eat=j=>{const o=RG.bevEat(RUN,V,j);if(!o)return snd('nope');tipClose();rgHead();rgSave();snd('pop');f.say([ln('eat')],'talk','idle',()=>{snd('crsh');f.loop('eat',1,()=>f.say([ln('seeds')],'talk','idle',f.coat));});};
  p.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-l]');if(!b||E.ph()!=='shop')return;skp=1;stop();const l=+b.dataset.l,d=+b.dataset.n;if(!step(l,d))return;const go=()=>{if(!p.isConnected||!step(l,d))return stop();hd=setTimeout(go,130);};hd=setTimeout(go,450);});
  for(const k of['pointerup','pointercancel','pointerleave'])p.addEventListener(k,stop);p.addEventListener('contextmenu',e=>e.preventDefault());
 return{hi:()=>'',seen:()=>!!V.id,
  begin(){if(V.id){f.loop('rise',1,V.n?()=>f.say([ln('left')],'talk','idle',f.coat):()=>f.bye());return 1;}f.loop('rise',1,()=>{const L=E.first?LNS.bev.hello[0]:npPick('bev',RUN.npc.m.bev>1?'again':'hello'),a=L.length>1?L.slice(0,-1):L;f.say(a,'talk','wait',ask);});return 1;},
  shop(){pal={k:'close_pal',t:E.now()};set(RMO?'tray':'spit');},
  after(){f.loop('shutcoat',1,()=>f.loop('sale',1,()=>f.say([ln('bye')],'talk','idle',f.bye)));return 1;},end:()=>['bye','sale'],
  ok:(id,t)=>id==='eat4'?t<16:'',over(P,id,k,t){const i=['eat1','eat2','eat3','eat4'].indexOf(id);if(k!=='eat'||i<0||i===3&&t>15||!V.id)return;const m=pxC(icn(V.id)),c=BEVA.W.toss[i];if(m)P(m,c[0],c[1]);},
  key:T=>[m,got(),m==='spit'?Math.floor(q()*2):m==='grow'?Math.floor(q()):'',pr&&E.now()-pr.t<150?pr.l+','+pr.d:'',E.say()?1:'',RMO?0:T].join(),
  html(el,u,W){const say=E.say(),z=u==='s'?6.7:6.9,s=u==='s',K=Q[s?0:1],P=W.pal,l=left(),L=m==='grow'?'All planted':lv(l)+' left';let h=el('q',P[0]-12,P[1]-12,P[2],P[3],6,'','data-h="1" aria-label="The chick"');
   W.pockets.forEach(([x,y],i)=>{const g=A[i+1],N=fnm(i+1),c=g?'#c6ee84':'#fff3df',t=(at,w,v,c,z)=>el('p',x+at[0]-w/2,y+at[1]-5,w,10,z,`<i style="color:${c};font-style:normal;white-space:nowrap">${v}</i>`);h+=t(K.lv,24,'Lv '+(RUN.sd[i+1]+(m==='grow'?0:g)),c,7.4);if(m!=='tray')return;if(g)h+=t(K.add,14,'+'+g,'#c6ee84',7.4);
    h+=el('q',x+K.minus[0]-2,y+K.minus[1]-2,18,16,6,'',`data-l="${i+1}" data-n="-1" aria-label="One less for ${N}"`)+el('q',x+K.plus[0]-2,y+K.plus[1]-2,18,16,6,'',`data-l="${i+1}" data-n="1" aria-label="One more for ${N}"`);});
   const who=`<i style="color:#b06a00">${nm()}</i>`;
   if(s)h+=el('i',...W.box,z,say?`<p class="say">${scpSay(say,999)}</p>`:`<p>${who} was ${rr()}. She left you ${lv(V.n0)}.</p>`)+el('i',...W.left,8,`<p class="bvl">${L}</p>`);
   else h+=el('i',...W.box,z,say?`<p class="say">${scpSay(say,999)}</p>`:tyPut(L)+`<p>${who} was ${rr()}. She left you ${lv(V.n0)}.</p>`);
   if(m!=='grow')h+=el('q',...W.btn[0],8,'Plant them',`data-b="1" class="svb${m==='tray'&&!l?' gr':' off'}"`);return h;},
  draw(x,P,pt,T){const u=E.U(),W=E.W(),s=u==='s',K=Q[s?0:1],t=m==='wait'?0:q(),k=Math.floor(t),l=m==='tray'?left():m==='spit'?Math.min(V.n,Math.floor(t/5)):0;let face='',eye=u==='u'&&!RMO&&T%47<2?'blink':'';
   if(m==='spit'){if(t>=V.n*5+1){set('tray');return this.draw(x,P,pt,T);}face=k%5<2?scpAt(S.close_spit,k%5,1):'shut';}else if(m==='grow')face=k<40?scpAt(S.close_good,Math.min(k,20),1):'';else if(pr&&pr.d<0&&E.tk(pr.t)<3)face='oh';else if(E.say()&&!RMO)face=scpAt(S.close_talk,Math.min(E.tk(E.lt()),99));
   if(face){pt(face);eye='';}if(eye)pt('eye_'+eye);if(pal.k!=='close_pal'&&E.tk(pal.t)>=npLen(BEVA,pal.k))pal={k:'close_pal',t:E.now()};if(!RMO)pt(scpAt(S[pal.k],E.tk(pal.t)));if(m==='tray'&&!RMO&&!face&&T%70<npLen(BEVA,'close_tap'))pt(scpAt(S.close_tap,T%70));
   const[a,b]=W.seeds,bx=86,by=s?20:66;for(let i=0;i<l;i++)P('seed',a+12+i*9,b+12);if(m==='spit'&&l<V.n){const v=(t%5)/5;P('seed',bx+(a+l*9-bx)*v+12,by+(b-by)*v-Math.sin(Math.PI*v)*12+12);}
   W.pockets.forEach(([X,Y],i)=>{const g=A[i+1],x0=X+12,y0=Y+12;bevFr(x,E.W0(),i+1,X+K.fruit[0],Y+K.fruit[1]);
    if(m!=='grow'){const d=pr&&E.now()-pr.t<150&&pr.l===i+1?pr.d:0;for(const[id,c,on,v]of[['minus',K.minus,m==='tray'&&g>0,-1],['plus',K.plus,m==='tray'&&l>0,1]])P(id+(d===v?'d':on?'':'g'),x0+c[0]-1,y0+c[1]-1);}
    else if(g){const w=K.w-(s?8:24)-12,sp=g>1?Math.min(10,w/(g-1)):0;for(let j=0;j<g;j++){const o=k-i*2-j*2;if(o>=0)P(scpAt(S.grow,o,1),x0+(s?8:24)+Math.round(j*sp),y0+K.h-15);}}});
   if(m==='grow'&&t>=52){m='done';E.done();}if(pr)E.re();},
  tap(b){if(!b)return;if(b.dataset.l){if(skp){skp=0;return;}step(+b.dataset.l,+b.dataset.n);return;}skp=0;if(b.dataset.h){pal={k:'close_poke',t:E.now()};E.word('chick');return;}
   if(b.dataset.b&&m==='tray'){if(left()){snd('nope');return E.word('left');}if(!RG.bevPlant(RUN,V,A))return snd('nope');const L=A.map((n,l)=>n?l:0).filter(Boolean);V.dn=1;rgSave();for(const l of L)rgEv(RUN,'grow',{l});rgHead();snd('rare');E.word('plant');set('grow');}}};}};
/* which one she eats: a card with every Orchard item you hold */
function bevCard(b){tipClose();tipShow(b,`<div class="th"><div><b>What does she eat?</b></div></div><p>It is gone for good. The rarer it is, the more seed levels you get.</p><div class="bvc">${RUN.or.map((o,i)=>{const d=CH[o.id],ok=RG.bevOk(RUN,i);return`<div class="bvr">${tile(o.id,'r'+d.r+edc(o))}<div><b class="nr${d.r}">${d.n}</b> ${chip(d.r)}<small>${fvD(o.id,o.fv)}</small></div><button class="go sm" data-a="rbve" data-i="${i}"${ok?'':' disabled'}>${ok?RG.bevN(o.id)+' levels':'A pet is in it'}</button></div>`;}).join('')}</div>`);}
function bevAct(b){const p=$('#npcP');if(!p||!p._eat)return;if(!b.dataset.sure){for(const e of document.querySelectorAll('#tip [data-sure]')){delete e.dataset.sure;e.textContent=RG.bevN(RUN.or[+e.dataset.i].id)+' levels';}b.dataset.sure=1;b.textContent='Sure?';return;}p._eat(+b.dataset.i);}
