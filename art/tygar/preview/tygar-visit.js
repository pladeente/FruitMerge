/* tygar-visit.js: a preview of the visit, NOT game code. It plays Tygar's pictures inside the game's own npc.js so the timing, sizes and places can be judged.
   The coins, prices and words in the box are stand-ins: the rules are Dee's to settle (NOTES.md). Needs a few small hooks in npc.js, given in NOTES.md "Wiring" */
LNS.tygar=TYGL;TYGA.id='tygar';TYGA.S.wait=[...TYGA.S.idle,...TYGA.S.gag];
NPW.tygar={n:'Tygar',D:TYGA,bub:['aaa.a.a..a','a...a.a..a','aa...a...a','a....a....','aaa..a...a'],
 /* the way in: the lamp comes on, he flips his coin, he sees you, the picture runs in on his face. t in ticks (12 a second). True when it is over */
 far(x,{D,u,n,ox,oy,W,at,CW,CH,edge},t){const fl=D.W.flicker,[Z,F]=D.W.zoom,loop=npLen(D,'far');let k=0,on=1;for(const[a,b]of fl){if(t>=k&&t<k+b)on=a;k+=b;}
  const lit=im=>{const id=(on?'far_':'faroff_')+u,K='farx|'+id+'|'+im;return NPIM[K]||(NPIM[K]=(()=>{const m=npIm(D,id),c=document.createElement('canvas');c.width=m.width;c.height=m.height;const y=c.getContext('2d');y.drawImage(m,0,0);y.drawImage(npIm(D,im),...W.wee);return c;})());};
  x.fillStyle='#120e24';x.fillRect(0,0,CW,CH);const z=t-k-loop;
  if(z<0){const m=lit(t<k?'wee0':scpAt(D.S.far,Math.floor(t-k),1));x.drawImage(m,ox-12*n,oy-12*n,m.width*n,m.height*n);edge(x,m);return 0;}
  if(z>=Z)return 1;const q=z/Z,e=q*q*(3-2*q),f=1+(F-1)*e,hx=W.wee[0]+D.W.head[0]-12,hy=W.wee[1]+D.W.head[1]-12,[px,py]=at(),X=ox+(hx+(px+68-hx)*e)*n,Y=oy+(hy+(py+46-hy)*e)*n,m=lit('wee_look');
  x.drawImage(m,Math.round(X-(hx+12)*n*f),Math.round(Y-(hy+12)*n*f),Math.round(m.width*n*f),Math.round(m.height*n*f));return 0;},
 mk(E){const{V,p,text}=E,S=TYGA.S,put=(a,b)=>`<div class="svh"><b>${a}</b>${b||''}</div>`;let on=-1,got=-1,pal={k:'close_pal',t:E.now()};
 return{hi:()=>'',coat:'case',byeT:1e9,bye:()=>'',shop(){pal={k:'close_pal',t:E.now()};},end:()=>got===0?['loan','sale']:got===2?['swap','sale']:['nothing','nosale'],
 key:T=>[on,got,E.say()?scpAt(S.close_talk,Math.min(E.tk(E.lt()),99)):'',scpAt(S[pal.k],E.tk(pal.t)),E.U()==='u'&&T%46<2,on>=0?(T>>1)%6:0].join(),
 html(el,u,W){let h='';const z=u==='s'?6.7:6.9,say=E.say();[0,2].forEach(i=>{const[x,y]=W.places[i];h+=el('q',x-15,y-15,34,46,6,'',`data-p="${i}" aria-label="${i?'The swap':'The loan'}"`);if(got!==i)h+=el('p',x-12+W.price[0],y-12+W.price[1],15,9,8,i?'?':'15');});
  const P=W.pal;h+=el('q',P[0]-12,P[1]-12,P[2],P[3],6,'','data-h="1" aria-label="The seagull"');if(got===0){const[a,b]=W.iou;h+=el('p',a-12+14,b-12+16,18,9,8,'15');}
  h+=el('i',...W.box,z,say?put('Tygar')+`<p class="say">${scpSay(say,999)}</p>`:on===0?put('A loan','<i style="color:#7a4a00">10 coins</i>')+'<p>10 coins now. Have 15 by the next boss. It goes up every jar after that.</p>':on===2?put('A swap')+'<p>One of yours for one of his. If you are short, pay by the next boss.</p>':got>=0?put('Done','')+(got?'<p>The swap is made.</p>':'<p>You owe him 15. It is on the slip.</p>'):put('What do you need?')+'<p>A loan, or one of his things for one of yours.</p>');
  const[a,b]=W.btn;if(got<0)h+=el('q',...a,8,on===2?'Swap':'Borrow',`data-b="1" class="svb gr${on<0?' off':''}"${on<0?' disabled':''}`);return h+el('q',...b,8,got<0?'Leave':'Done','data-d="1" class="svb"');},
 draw(x,P,pt,T){const u=E.U(),W=E.W();if(E.say())pt(scpAt(S.close_talk,Math.min(E.tk(E.lt()),99)));else if(u==='u'&&on>=0&&got<0)pt(on?'eye_right':'eye_left');if(u==='u'&&T%46<2)pt('eye_blink');
  if(pal.k==='close_poke'&&E.tk(pal.t)>=npLen(TYGA,'close_poke'))pal={k:'close_pal',t:E.now()};pt(scpAt(S[pal.k],E.tk(pal.t)));if(got===0)pt('iou');
  const bob=i=>on===i&&got<0?[0,1,2,2,1,0][(T>>1)%6]:0;[0,2].forEach(i=>{if(got===i)return pt('gone'+i);if(on===i)pt('chosen'+i);});
  if(got!==0)P('loan',W.places[0][0]+2,W.places[0][1]+2-bob(0));for(const[i,id]of[[1,V.mine],[2,V.his]]){if(got===2&&i===2)continue;const m=pxC(icn(got===2?V.his:id));if(m)P(m,W.places[i][0]+2,W.places[i][1]+2-bob(i));else E.re();}},
 tap(b){if(!b){on=-1;E.hush();return text();}if(b.dataset.h){pal={k:'close_poke',t:E.now()};return E.word('gull');}if(b.dataset.d)return E.done();E.hush();if(b.dataset.p!=null&&got<0){on=+b.dataset.p;return text();}if(b.dataset.b){got=on;on=-1;snd('rare');text();}}};}};

/* ---- the collection. The same pictures, with the c_ loops in place of his friendly ones and take_ in place of the close-up ---- */
const TYGC=(D=>{const S={...D.S},F={...D.F},A={...D.A};for(const k in S)if(k.startsWith('c_'))S[k.slice(2)]=S[k];delete S.tip;delete S.tipend;delete S.laugh;for(const u of'su'){F['close_'+u]=F['take_'+u];}
 return{...D,id:'tygc',S,F,A,W:{...D.W,open:'mo3',bye:'mbye'}};})(TYGA);
LNS.tygc=TYGCL;
NPW.tygc={n:'Tygar',D:TYGC,bub:NPW.tygar.bub,
 /* the rain falls behind him: one 64x64 tile, moved */
 back(x,{D,n,ox,oy,CW,CH},t){const m=npIm(D,'rain'),q=Math.floor(t),w=64*n,X=((-q*3%64)*n+ox%w)-w,Y=((q*9%64)*n+oy%w)-w;for(let a=X-w;a<CW;a+=w)for(let b=Y-w;b<CH;b+=w)x.drawImage(m,Math.round(a),Math.round(b),w,w);},
 /* the way in, in ticks: [until, what]. An empty street, the lamp goes, he is under it; it goes again, two eyes, he is in your face */
 far(x,o,t){const{D,u,n,ox,oy,W,at,CW,CH,edge}=o,Q=[[14,1,0],[15,0,0],[17,1,0],[21,0,0],[35,1,1],[36,0,1],[38,1,1],[44,0,0]],z=Q.find(q=>t<q[0]);
  if(z){const m=npIm(D,(z[1]?'far_':'faroff_')+u);x.drawImage(m,ox-12*n,oy-12*n,m.width*n,m.height*n);edge(x,m);if(z[2]){const w=npIm(D,'wee_mad');x.drawImage(w,ox+(W.wee[0]-12)*n,oy+(W.wee[1]-12)*n,w.width*n,w.height*n);}if(!z[1]){x.fillStyle='rgba(10,6,24,.55)';x.fillRect(0,0,CW,CH);}this.back(x,o,t);return 0;}
  const k=t-44;if(k>=npLen(D,'dark'))return 1;const m=npIm(D,'near_'+u),[px,py]=at(),e=npIm(D,scpAt(D.S.dark,Math.floor(k),1));x.drawImage(m,ox-12*n,oy-12*n,m.width*n,m.height*n);edge(x,m);x.fillStyle='rgba(10,6,24,.86)';x.fillRect(0,0,CW,CH);this.back(x,o,t);x.drawImage(e,Math.round(ox+px*n),Math.round(oy+py*n),e.width*n,e.height*n);return 0;},
 mk(E){const{V,p,text}=E,S=TYGC.S,put=(a,b)=>`<div class="svh"><b>${a}</b>${b||''}</div>`,had=V.had,owe=V.owe,all=had+owe;let t0=0,step=0,pal={k:'close_pal',t:E.now()};
 const num=c=>`<i class="tyn" style="color:${c<0?'#ff8a6a':'#ffe680'}">${c}</i>`,s=()=>t0?(E.now()-t0)/1000:0,T0=1.5,TD=2.4,TI=T0+TD+1.1,left=()=>{const q=Math.max(0,Math.min(1,(s()-T0)/TD));return had-Math.round(all*(q<.5?q*q*2:1-(1-q)*(1-q)*2));},
 /* his hand: which picture, and how far the item has gone up with it */
 hand=()=>{const k=Math.floor((s()-TI)*12);return k<0||k>=14?null:k<1?['t_grab1',0]:k<8?['t_grab2',0]:k<9?['t_grab1',-14]:k<14?['t_grab3',-30]:null;},gone=()=>s()>=TI+14/12,over=()=>s()>TI+2.6;
 return{ln:l=>l===TYGCL.hello[0][3]?['rage','mad',1]:TYGCL.hello[0].includes(l)?['talk','wait']:null,hi:()=>'',byeT:1e9,bye:()=>'',shop(){t0=E.now();step=0;E.word('take');},end:()=>['end','madtalk'],
 key:T=>[left(),s()<T0+TD+1?T:'',(hand()||[]).join(),gone(),over(),E.say()?scpAt(S.close_talk,Math.min(E.tk(E.lt()),99)):'',scpAt(S[pal.k],E.tk(pal.t)),E.U()==='u'&&T%46<2].join(),
 html(el,u,W){const z=u==='s'?6.7:6.9,say=E.say(),K=W.take,c=left();let h=el('p',K.plaque[0]-12+K.num[0],K.plaque[1]-12+K.num[1],K.num[2],K.num[3],16,num(c));const P=W.pal;h+=el('q',P[0]-12,P[1]-12,P[2],P[3],6,'','data-h="1" aria-label="The seagull"');
  h+=el('i',...W.box,z,say?put('Tygar')+`<p class="say">${scpSay(say,999)}</p>`:over()?put('Taken')+`<p>All ${had} of your coins, and your item. You are ${owe} coins in debt.</p>`:put('You did not pay')+'<p>He takes what he is owed.</p>');const b=W.btn[1];if(over())h+=el('q',...b,8,'Leave','data-d="1" class="svb"');return h;},
 draw(x,P,pt,T){const u=E.U(),W=E.W(),K=W.take,q=s(),c=left(),G=S.coin;
  if(step<1&&c<0){step=1;snd('nope');E.word('below');pal={k:'close_poke',t:E.now()};}if(step<2&&q>TI-.7){step=2;E.word('item');}if(step<3&&gone()){step=3;snd('rare');E.hush();text();}if(step<4&&over()){step=4;E.hush();text();}
  if(E.say())pt('t_'+({talk:'talk',oh:'oh'}[scpAt(S.close_talk,Math.min(E.tk(E.lt()),99))]||''));if(u==='u'&&T%46<2)pt('t_blink');if(pal.k==='close_poke'&&E.tk(pal.t)>=npLen(TYGC,'close_poke'))pal={k:'close_pal',t:E.now()};pt(scpAt(S[pal.k],E.tk(pal.t)));if(c<0)pt('t_debt');if(gone())pt('t_gone');
  const e=p.querySelector('.tyn');if(e&&e.textContent!==''+c)e.outerHTML=num(c);
  /* the coins: out of the plaque in an arc, into the heap */
  const N=26,[a,b]=K.plaque,H=u==='s'?118:270;for(let i=0;i<N;i++){const t=(q-T0-i*TD/N)/.55;if(t<0||t>1)continue;const r=(i*37%11)/11,x0=a+14+r*46,X=x0+((u==='s'?190+r*46:30+r*110)-x0)*t,Y=b+16-26*t*(1-t)*4*.7+(H-b-16)*t*t;P(scpAt(G,Math.floor(q*12)+i),Math.round(X)-6,Math.round(Y)-6);}
  const hd=hand();if(!gone()){const m=pxC(icn(V.item));if(m){const y=hd?hd[1]:0;P(m,K.item[0]+2,K.item[1]+2+y);}else E.re();}if(hd)pt(hd[0]);if(q<TI+3)E.re();},
 tap(b){if(!b){return;}if(b.dataset.h){pal={k:'close_poke',t:E.now()};return over()?E.word('gull'):0;}if(b.dataset.d)return E.done();}};}};
