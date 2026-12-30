/* tygar-visit.js: a preview of the visit, NOT game code. It plays Tygar's pictures inside the game's own npc.js so the timing, sizes and places can be judged.
   The coins, prices and words in the box are stand-ins: the rules are Dee's to settle (NOTES.md). Needs three small hooks in npc.js, given in NOTES.md "Wiring" */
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
 return{hi:()=>'',coat:'case',byeT:36,bye:()=>TYGL.under[0][0],shop(){pal={k:'close_pal',t:E.now()};},end:()=>got===0?['loan','sale']:got===2?['swap','sale']:['nothing','nosale'],
 key:T=>[on,got,E.say()?scpAt(S.close_talk,Math.min(E.tk(E.lt()),99)):'',scpAt(S[pal.k],E.tk(pal.t)),E.U()==='u'&&T%46<2,on>=0?(T>>1)%6:0].join(),
 html(el,u,W){let h='';const z=u==='s'?6.7:6.9,say=E.say();[0,2].forEach(i=>{const[x,y]=W.places[i];h+=el('q',x-15,y-15,34,46,6,'',`data-p="${i}" aria-label="${i?'The swap':'The loan'}"`);if(got!==i)h+=el('p',x-12+W.price[0],y-12+W.price[1],15,9,8,i?'?':'15');});
  const P=W.pal;h+=el('q',P[0]-12,P[1]-12,P[2],P[3],6,'','data-h="1" aria-label="The fish"');if(got===0){const[a,b]=W.iou;h+=el('p',a-12+14,b-12+16,18,9,8,'15');}
  h+=el('i',...W.box,z,say?put('Tygar')+`<p class="say">${scpSay(say,999)}</p>`:on===0?put('A loan','<i style="color:#7a4a00">10 coins</i>')+'<p>10 coins now. Have 15 by the next boss. It goes up every jar after that.</p>':on===2?put('A swap')+'<p>One of yours for one of his. If you are short, pay by the next boss.</p>':got>=0?put('Done','')+(got?'<p>The swap is made.</p>':'<p>You owe him 15. It is on the slip.</p>'):put('What do you need?')+'<p>A loan, or one of his things for one of yours.</p>');
  const[a,b]=W.btn;if(got<0)h+=el('q',...a,8,on===2?'Swap':'Borrow',`data-b="1" class="svb gr${on<0?' off':''}"${on<0?' disabled':''}`);return h+el('q',...b,8,got<0?'Leave':'Done','data-d="1" class="svb"');},
 draw(x,P,pt,T){const u=E.U(),W=E.W();if(E.say())pt(scpAt(S.close_talk,Math.min(E.tk(E.lt()),99)));else if(u==='u'&&on>=0&&got<0)pt(on?'eye_right':'eye_left');if(u==='u'&&T%46<2)pt('eye_blink');
  if(pal.k==='close_poke'&&E.tk(pal.t)>=npLen(TYGA,'close_poke'))pal={k:'close_pal',t:E.now()};pt(scpAt(S[pal.k],E.tk(pal.t)));if(got===0)pt('iou');
  const bob=i=>on===i&&got<0?[0,1,2,2,1,0][(T>>1)%6]:0;[0,2].forEach(i=>{if(got===i)return pt('gone'+i);if(on===i)pt('chosen'+i);});
  if(got!==0)P('loan',W.places[0][0]+2,W.places[0][1]+2-bob(0));for(const[i,id]of[[1,V.mine],[2,V.his]]){if(got===2&&i===2)continue;const m=pxC(icn(got===2?V.his:id));if(m)P(m,W.places[i][0]+2,W.places[i][1]+2-bob(i));else E.re();}},
 tap(b){if(!b){on=-1;E.hush();return text();}if(b.dataset.h){pal={k:'close_poke',t:E.now()};return E.word('fish');}if(b.dataset.d)return E.done();E.hush();if(b.dataset.p!=null&&got<0){on=+b.dataset.p;return text();}if(b.dataset.b){got=on;on=-1;snd('rare');text();}}};}};
