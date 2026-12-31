/* tygar.js: Tygar the loan shark (v1.301), a visit in the frame of npc.js. Pictures tygar-art.js (TYGA), lines LNS.tyg and LNS.tygc (lines.js), rules RG.ty* (rogue.js).
   NPW.tyg: the offer, met on the map. Six windows: 0 the loan, 1 to 5 the items (V.s[i-1]). NPW.tygc: he collects, over the shop after the boss he was to be paid by (rgShop opens it, RG.tyTake has done it already).
   The "Pay back Tygar?" bar of the shop and its card are at the end */
TYGA.id='tyg';TYGA.S.wait=[...TYGA.S.idle,...TYGA.S.gag];
const tyPut=(a,b)=>`<div class="svh"><b>${a}</b>${b||''}</div>`,tyPc=Math.round(TYI*100),
 /* the way he is drawn as he collects: the c_ loops in place of his friendly ones, take_ in place of the close-up */
 TYGC=(D=>{const S={...D.S},F={...D.F};for(const k in S)if(k.startsWith('c_'))S[k.slice(2)]=S[k];delete S.tip;delete S.tipend;delete S.laugh;for(const u of'su')F['close_'+u]=F['take_'+u];return{...D,id:'tygc',S,F,W:{...D.W,open:'mo3',bye:'mbye'}};})(TYGA),
 /* the icon of an item that is gone: every other cell of it */
 tyGh=id=>{const K='tygh|'+id;if(NPIM[K])return NPIM[K];const m=pxC(id);if(!m)return null;const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(m,0,0,24,24);for(let j=0;j<24;j++)for(let i=0;i<24;i++)if(i+j&1)x.clearRect(i,j,1,1);return NPIM[K]=c;};
NPW.tyg={n:'Tygar',D:TYGA,bub:['aaa.a.a..a','a...a.a..a','aa...a...a','a....a....','aaa..a...a'],
 /* the way in: the lamp comes on, he flips his coin, he sees you, the picture runs in on his face. t in ticks (12 a second). True when it is over */
 far(x,{D,u,n,ox,oy,W,at,CW,CH,edge},t){const fl=D.W.flicker,[Z,F]=D.W.zoom,loop=npLen(D,'far');let k=0,on=1;for(const[a,b]of fl){if(t>=k&&t<k+b)on=a;k+=b;}
  const lit=im=>{const id=(on?'far_':'faroff_')+u,K='tyfar|'+id+'|'+im;return NPIM[K]||(NPIM[K]=(()=>{const m=npIm(D,id),c=document.createElement('canvas');c.width=m.width;c.height=m.height;const y=c.getContext('2d');y.drawImage(m,0,0);y.drawImage(npIm(D,im),...W.wee);return c;})());};
  x.fillStyle='#120e24';x.fillRect(0,0,CW,CH);const z=t-k-loop;
  if(z<0){const m=lit(t<k?'wee0':scpAt(D.S.far,Math.floor(t-k),1));x.drawImage(m,ox-12*n,oy-12*n,m.width*n,m.height*n);edge(x,m);return 0;}
  if(z>=Z)return 1;const q=z/Z,e=q*q*(3-2*q),f=1+(F-1)*e,hx=W.wee[0]+D.W.head[0]-12,hy=W.wee[1]+D.W.head[1]-12,[px,py]=at(),X=ox+(hx+(px+68-hx)*e)*n,Y=oy+(hy+(py+46-hy)*e)*n,m=lit('wee_look');
  x.drawImage(m,Math.round(X-(hx+12)*n*f),Math.round(Y-(hy+12)*n*f),Math.round(m.width*n*f),Math.round(m.height*n*f));return 0;},
 mk(E){const{V,p,text}=E,S=TYGA.S;let on=-1,n=10,pal={k:'close_pal',t:E.now()},hd=0,skp=0;const got=()=>V.got,item=i=>V.s[i-1],
  /* the loan's size: a tap is one step, held it runs on, faster after a second. The numbers are changed where they stand, so the button that is held stays */
  step=d=>{const m=clampN(n+d,1,TYL);if(m===n)return;n=m;for(const e of p.querySelectorAll('.tyN'))e.textContent=n;snd('ui');},stop=()=>{clearTimeout(hd);hd=0;};
  p.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-n]');if(!b||!+b.dataset.n)return;skp=1;stop();const d=+b.dataset.n,t0=E.now();step(d);const go=()=>{if(!p.isConnected)return stop();step(E.now()-t0>1400&&Math.abs(d)>1?d*5:d);hd=setTimeout(go,E.now()-t0>1000?50:90);};hd=setTimeout(go,420);});
  for(const k of['pointerup','pointercancel','pointerleave'])p.addEventListener(k,stop);p.addEventListener('contextmenu',e=>e.preventDefault());
 return{hi:()=>'',coat:'case',byeT:75,bye:()=>npPick('tyg','bye')[0],shop(){pal={k:'close_pal',t:E.now()};},end:()=>got()<0?['nothing','nosale']:got()===0?['loan','sale']:[V.owe?'item':'paid','sale'],
 key:T=>[on,got(),E.say()?scpAt(S.close_talk,Math.min(E.tk(E.lt()),99)):'',RMO?0:scpAt(S[pal.k],E.tk(pal.t)),E.U()==='u'&&T%46<2,on>=0&&!RMO?(T>>1)%6:0].join(),
 html(el,u,W){let h='';const z=u==='s'?6.7:6.9,say=E.say(),g=on>0?item(on):null,dn=got()>=0;
  W.places.forEach(([x,y],i)=>{const q=i&&item(i);if(i&&!q)return;if(!dn)h+=el('q',x-13,y-13,32,46,6,'',`data-p="${i}" aria-label="${i?RG.scX(q).n.replace(/"/g,'')+', '+q.p+' coins':'The loan'}"`);
   if(i!==got())h+=el('p',x-12+W.price[0],y-12+W.price[1],15,9,8,i?q.p:`<span class="tyN">${n}</span>`,i&&!dn&&RUN.coins<q.p?'data-no="1"':'');else if(V.owe)h+=el('p',x-20+15,y-18+19,20,9,8,V.owe);});
  const P=W.pal,B=W.box;h+=el('q',P[0]-12,P[1]-12,P[2],P[3],6,'','data-h="1" aria-label="The seagull"');
  const no=g?RG.itNo(RUN,g):'',sw=/full\.$/.test(no),pay=g?RG.tyPay(RUN,g):0,co=`<span class="svc"><i class="coin"></i>${RUN.coins}</span>`,tag=g?`<i style="color:${SCRC[RG.scR(g.k,g.o.id)]}">${RAR[RG.scR(g.k,g.o.id)]}, ${ED[g.o.e].n}</i>`:'';
  h+=el('i',...B,z,say?tyPut('Tygar')+`<p class="say">${scpSay(say,999)}</p>`:dn?tyPut('Done',co)+(V.owe?`<p>You owe him ${V.owe}. It grows ${tyPc}% every shop you leave unpaid. Pay at the top of the shop, before you beat the boss of Depth ${RUN.depth+1}.</p>`:'<p>All paid. You owe him nothing.</p>')
   :on===0?tyPut('A loan',co)+`<p>Up to ${TYL} coins. It grows ${tyPc}% every shop you leave unpaid.</p><div class="tysp"></div>`
   :g?tyPut(RG.scX(g).n,tag)+`<p>${no&&!sw?`<i class="no">${no}</i>`:`<i class="yo">${sw?no+' Swap one. ':''}${pay<g.p?`You pay ${pay} and owe him ${g.p-pay}.`:`You pay ${g.p}.`}</i>`}</p><p>${fvD(g.o.id,g.o.fv).replace(/<\/?u\b[^>]*>/g,'')}<br>${ED[g.o.e].n}: ${ED[g.o.e].d}.</p>`
   :tyPut('What do you need?',co)+`<p>A loan, or one of these. Short on coins? Take it and owe him the rest. It grows ${tyPc}% every shop you leave unpaid. Beat the boss of Depth ${RUN.depth+1} first and he takes it all back.</p>`);
  if(on===0&&!dn&&!say){const y=B[1]+B[3]-13,w=[18,14,24,14,18],d=[-10,-1,0,1,10];let x=B[0]+Math.floor((B[2]-w.reduce((a,b)=>a+b,8))/2);d.forEach((k,i)=>{h+=k?el('q',x,y,w[i],10,7.4,(k>0?'+':'−')+Math.abs(k),`data-n="${k}" class="svb" aria-label="${k>0?'Borrow '+k+' more':'Borrow '+-k+' less'}"`):el('q',x,y,w[i],10,9,`<i class="coin"></i><span class="tyN">${n}</span>`,'data-n="0" class="tynm" tabindex="-1" aria-live="polite"');x+=w[i]+2;});}
  const[a,b]=W.btn,ok=on===0||g&&(!no||sw);if(!dn)h+=el('q',...a,8,g?sw?'Swap':'Take it':'Borrow',`data-b="1" class="svb gr${ok?'':' off'}"${ok?'':' disabled'}`);return h+el('q',...b,8,dn?'Done':'Leave','data-d="1" class="svb"');},
 draw(x,P,pt,T){const u=E.U(),W=E.W(),g=got();if(E.say()&&!RMO)pt(scpAt(S.close_talk,Math.min(E.tk(E.lt()),99)));else if(u==='u'&&on>=0&&g<0)pt(on%3===0?'eye_left':on%3===2?'eye_right':'');if(u==='u'&&!RMO&&T%46<2)pt('eye_blink');
  if(pal.k==='close_poke'&&E.tk(pal.t)>=npLen(TYGA,'close_poke'))pal={k:'close_pal',t:E.now()};if(!RMO)pt(scpAt(S[pal.k],E.tk(pal.t)));
  W.places.forEach(([a,b],i)=>{const q=i&&item(i);if(i&&!q||g===i)return pt('gone'+i);const c=on===i&&g<0;if(c)pt('chosen'+i);const m=i?pxC(icn(q.o.id)):'loan';if(!m)return E.re();P(m,a+2,b+2-(c&&!RMO?[0,1,2,2,1,0][(T>>1)%6]:0));});
  if(g>=0&&V.owe)P('iou',W.places[g][0]-8,W.places[g][1]-6);},
 tap(b){if(!b){if(on>=0||E.say()){on=-1;E.hush();text();}return;}if(b.dataset.n!=null){if(!skp)step(+b.dataset.n);skp=0;return;}if(b.dataset.h){snd('pop');pal={k:'close_poke',t:E.now()};return E.word('gull');}snd('ui');if(b.dataset.d)return E.done();E.hush();if(b.dataset.p!=null){if(got()<0){const i=+b.dataset.p;on=on===i?-1:i;}return text();}
  if(b.dataset.b&&got()<0){if(on===0){if(!RG.tyLoan(RUN,n))return snd('nope');snd('coin');return aft();}const g=item(on);if(!g)return;if(/full\.$/.test(RG.itNo(RUN,g)))return npCard(on-1,b);p._take(on-1);}},
 _t:p._take=i=>{const g=RG.tyBuy(RUN,i);if(!g)return snd('nope');rgEv(RUN,'buy',{id:g.o.id,k:'ch'});snd('rare');aft();}};
 function aft(){on=-1;rgHead();bagSync(1);rgSave();E.hush();text();}}};
/* ---- he collects ---- */
NPW.tygc={n:'Tygar',D:TYGC,bub:NPW.tyg.bub,
 /* the rain falls behind him: one 64x64 tile, moved */
 back(x,{D,n,ox,oy,CW,CH},t){if(RMO)t=0;const m=npIm(D,'rain'),q=Math.floor(t),w=64*n,X=((-q*3%64)*n+ox%w)-w,Y=((q*9%64)*n+oy%w)-w;for(let a=X-w;a<CW+w;a+=w)for(let b=Y-w;b<CH;b+=w)x.drawImage(m,Math.round(a),Math.round(b),w,w);},
 /* the way in, in ticks: [until, lamp, he is there]. An empty street, the lamp goes, he is under it; it goes again, two eyes, he is in your face */
 far(x,o,t){const{D,u,n,ox,oy,W,at,CW,CH,edge}=o,Q=[[14,1,0],[15,0,0],[17,1,0],[21,0,0],[35,1,1],[36,0,1],[38,1,1],[44,0,0]],z=Q.find(q=>t<q[0]);
  if(z){const m=npIm(D,(z[1]?'far_':'faroff_')+u);x.drawImage(m,ox-12*n,oy-12*n,m.width*n,m.height*n);edge(x,m);if(z[2]){const w=npIm(D,'wee_mad');x.drawImage(w,ox+(W.wee[0]-12)*n,oy+(W.wee[1]-12)*n,w.width*n,w.height*n);}if(!z[1]){x.fillStyle='rgba(10,6,24,.55)';x.fillRect(0,0,CW,CH);}this.back(x,o,t);return 0;}
  const k=t-44;if(k>=npLen(D,'dark'))return 1;const m=npIm(D,'near_'+u),[px,py]=at(),e=npIm(D,scpAt(D.S.dark,Math.floor(k),1));x.drawImage(m,ox-12*n,oy-12*n,m.width*n,m.height*n);edge(x,m);x.fillStyle='rgba(10,6,24,.86)';x.fillRect(0,0,CW,CH);this.back(x,o,t);x.drawImage(e,Math.round(ox+px*n),Math.round(oy+py*n),e.width*n,e.height*n);return 0;},
 mk(E){const{V,p,text}=E,S=TYGC.S,had=V.had,owe=V.owe,val=V.val||0,nm=V.id?CH[V.id].n:'',end=had-owe-val;let t0=0,step=0,pal={k:'close_pal',t:E.now()};
 /* s = seconds in. T0 the coins start to go, TI the hand comes for the item (or, for one that is gone, its value starts to go), TE it is over */
 const T0=1.5,TD=2.4,TI=T0+TD+1.1,TG=TI+14/12,TE=val?TI+2.8:TI+2.2,s=()=>RMO?99:t0?(E.now()-t0)/1000:0,ez=q=>q<=0?0:q>=1?1:q<.5?q*q*2:1-(1-q)*(1-q)*2,left=()=>had-Math.round(owe*ez((s()-T0)/TD))-(val?Math.round(val*ez((s()-TI-.4)/1.3)):0),
 num=c=>`<i class="tyn" style="color:${c<0?'#ff8a6a':'#ffe680'}">${c}</i>`,
 /* his hand: which picture, and how far what he takes has gone up with it */
 hand=()=>{if(val)return null;const k=Math.floor((s()-TI)*12);return k<0||k>=14?null:k<1?['t_grab1',0]:k<8?['t_grab2',0]:k<9?['t_grab1',-14]:['t_grab3',-30];},gone=()=>!val&&s()>=TG,over=()=>s()>=TE;
 return{hi:()=>'hello',ln:(l,z)=>z?['rage','mad',1]:['talk','wait'],byeT:75,bye:()=>npPick('tygc','bye')[0],shop(){t0=E.now();step=RMO?9:0;if(!RMO)E.word('take');else text();},end:()=>['end','madtalk'],
 key:T=>[left(),over()?'':T,(hand()||[]).join(),gone(),E.say()?scpAt(S.close_talk,Math.min(E.tk(E.lt()),99)):'',RMO?0:scpAt(S[pal.k],E.tk(pal.t)),E.U()==='u'&&T%46<2].join(),
 html(el,u,W){const z=u==='s'?6.7:6.9,say=E.say(),K=W.take,c=left();let h=el('p',K.plaque[0]-12+K.num[0],K.plaque[1]-12+K.num[1],K.num[2],K.num[3],Math.abs(c)>999?12:16,num(c));const P=W.pal;h+=el('q',P[0]-12,P[1]-12,P[2],P[3],6,'','data-h="1" aria-label="The seagull"');
  h+=el('i',...W.box,z,say?tyPut('Tygar')+`<p class="say">${scpSay(say,999)}</p>`:over()?tyPut(end<0?'In debt':'Taken')+`<p>He took the ${owe} you owed${val?`, and ${val} for ${nm}, which you no longer have`:V.id?` and your ${nm}`:''}. ${end<0?`You are ${-end} coins in debt. You can not buy until what you earn has paid it off.`:`You have ${end} left.`}</p>`:tyPut('You did not pay')+`<p>You owe him ${owe}.</p>`);if(over())h+=el('q',...W.btn[1],8,'Leave','data-d="1" class="svb"');return h;},
 draw(x,P,pt,T){const u=E.U(),W=E.W(),K=W.take,q=s(),c=left(),G=S.coin,sh=()=>{E.hush();text();};
  if(step<1&&c<0&&had>=0&&q<TI-.7){step=1;snd('nope');E.word('below');pal={k:'close_poke',t:E.now()};}if(step<2&&q>TI-.7){step=2;E.word(val?'sold':'item');}if(step<3&&gone()){step=3;snd('rare');sh();}if(step<4&&over()){step=4;sh();}
  if(E.say()&&!RMO)pt('t_'+scpAt(S.close_talk,Math.min(E.tk(E.lt()),99)));if(u==='u'&&!RMO&&T%46<2)pt('t_blink');if(pal.k==='close_poke'&&E.tk(pal.t)>=npLen(TYGC,'close_poke'))pal={k:'close_pal',t:E.now()};if(!RMO)pt(scpAt(S[pal.k],E.tk(pal.t)));if(c<0)pt('t_debt');if(gone())pt('t_gone');
  const e=p.querySelector('.tyn');if(e&&e.textContent!==''+c)e.outerHTML=num(c);
  /* the coins: out of the plaque in an arc, into the heap */
  const N=26,[a,b]=K.plaque,H=u==='s'?118:270,fl=(t1,td,N)=>{for(let i=0;i<N;i++){const t=(q-t1-i*td/N)/.55;if(t<0||t>1)continue;const r=(i*37%11)/11,x0=a+14+r*46,X=x0+((u==='s'?190+r*46:30+r*110)-x0)*t,Y=b+16-26*t*(1-t)*4*.7+(H-b-16)*t*t;P(scpAt(G,Math.floor(q*12)+i),Math.round(X)-6,Math.round(Y)-6);}};fl(T0,TD,N);if(val)fl(TI+.4,1.3,14);
  const hd=hand();if(!gone()){const m=V.id?val?tyGh(icn(V.id)):pxC(icn(V.id)):'loan';if(m)P(m,K.item[0]+2,K.item[1]+2+(hd?hd[1]:0));else E.re();}if(hd)pt(hd[0]);if(!over())E.re();},
 tap(b){if(!b)return;if(b.dataset.h){snd('pop');pal={k:'close_poke',t:E.now()};return over()?E.word('gull'):0;}if(b.dataset.d){snd('ui');return E.done();}}};}};
/* ==== the shop's bar and its card ==== */
let tyFc='';const tyFace=()=>tyFc||(tyFc=npIm(TYGA,'m_stand').toDataURL()),
 tyInf=()=>{const T=RUN.ty,l=T.due>RUN.depth?`the boss of Depth ${T.due}`:"this depth's boss";return{o:T.o,g:Math.ceil(T.o*TYI),l};},
 /* the bar over the shop, upright. Sideways and on a PC wuShopD draws its own from the same words */
 tyBar=()=>{if(!RUN.ty)return'';const q=tyInf();return`<button class="tyb" data-a="rtyg"><i class="tyf" style="background-image:url(${tyFace()})"></i><span><b>Pay back Tygar?</b><small>+${q.g} if you leave without paying</small></span><em><i class="coin"></i>${q.o}</em></button>`;};
/* the card: how much to pay, all you can to begin with */
function tyCard(b){const T=RUN.ty;if(!T)return;const q=tyInf(),mx=Math.min(T.o,Math.max(0,RUN.coins));tipClose();
 tipShow(b,`<div class="th tyc"><i class="tyf" style="background-image:url(${tyFace()})"></i><div><b>You owe Tygar <i class="coin"></i>${T.o}</b><small>${scpSay(npPick('tyg','owe')[0],999)}</small></div></div><p>${T.add?`Up ${T.add} since the last shop. `:''}+${q.g} if you leave without paying. Beat ${q.l} first and he takes it all${T.id?` and your ${CH[T.id].n}`:''}, even if that puts you in debt.</p>${mx?`<div class="tys"><button class="go alt sm" data-a="rtya" data-n="-10">−10</button><button class="go alt sm" data-a="rtya" data-n="-1">−1</button><b class="tyv" data-m="${mx}">${mx}</b><button class="go alt sm" data-a="rtya" data-n="1">+1</button><button class="go alt sm" data-a="rtya" data-n="10">+10</button></div><button class="go typ" data-a="rtyp">Pay <i class="coin"></i><span class="tyv2">${mx}</span></button>`:'<p class="none">You have no coins to pay with.</p>'}`);}
function tyStep(d){const v=document.querySelector('#tip .tyv');if(!v)return;const m=+v.dataset.m,n=clampN(+v.textContent+d,1,m);v.textContent=n;document.querySelector('#tip .tyv2').textContent=n;snd('ui');}
function tyPayGo(){const v=document.querySelector('#tip .tyv'),n=v&&RG.tyBack(RUN,+v.textContent);tipClose();if(!n)return snd('nope');snd('coin');rgSave();rgHead();rgShop(1);if(!RUN.ty){const a=ui.querySelector('h3.sgn,.wust');if(a)tipShow(a,`<div class="th tyc"><i class="tyf" style="background-image:url(${tyFace()})"></i><div><b>All paid</b><small>${scpSay(npPick('tyg','back')[0],999)}</small></div></div>`);}}
