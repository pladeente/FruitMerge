/* Overripe: the 21 looks kept out of the Daily shop, each opened by an award of its own (v1.269; the awards: ACH in rogue.js, "the kept looks"). Drawn in the art packs of 18 and 22 Dec 2026 (claude/overripe-art-pack, claude/awesome-heisenberg-64yxr6 art/social). Loaded after shop-looks.js and shop-backs.js, whose kits they share (pqSp, PFA, AVP, FMQ, FMK, bxHal). Names: COS in rogue.js. The 21st, the fruit skin Rogues' Gallery, is in draw.js. */
/* Fortune Teller (Tarot Deck, Fortune Teller, Wheel of Fortune): inside a fortune teller's tent. A midnight cloth printed with gold stars and moons, a red valance with gold fringe,
   velvet curtains tied back at both sides, a gold Wheel of Fortune on the back cloth, two brass lanterns with coloured glass, a round table in a red cloth with a crystal ball
   on a claw stand, candles either side, a fan of tarot card backs on the left and three cards face up on the right (the Sun, the Moon, the Star). Static: one cached frame, nothing live */
const TRG=['#fff4c0','#ffd84a','#e0a020','#9a6010'];
BGF.tarot=(c,W,H,t,ly,u)=>{bgCel(c,'tarot',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,bx=ix(.5),by=-17;
  bgSky(g,nx,A,B,[[-160,'#140c2a'],[-60,'#24164a'],[-20,'#2e1c58'],[0,'#2e1c58'],[1,'#120604'],[2,'#120604']],bxHal([[bx,by,15,[200,170,255],.7],[ix(.3),-9,6,[255,200,120],.5],[ix(.7),-9,6,[255,200,120],.5]]));
  /* the printed cloth: small gold stars and crescents on a lattice, faint vertical folds */
  const Cl=new Map();for(let i=0;i<nx;i++)for(let j=-150;j<0;j++){const a=((i%12)+12)%12,b=((j%14)+14)%14,odd=Math.floor(j/14)&1,a2=(a+(odd?6:0))%12;if(i%9===4&&bnD(i,j,.5))Cl.set(i+','+j,'#20124a');
   if(a2===6&&b===7)Cl.set(i+','+j,TRG[1]);if((a2===5||a2===7)&&b===7||a2===6&&(b===6||b===8))Cl.set(i+','+j,TRG[3]);
   if(a2===0&&(b===1||b===3))Cl.set(i+','+j,TRG[2]);if(a2===1&&b>=1&&b<=3)Cl.set(i+','+j,TRG[2]);}bgLay(g,A,Cl);
  /* the Wheel of Fortune on the back cloth */
  const Wh=new Map(),wx=bx,wy=-46,R=13;bnDisc(Wh,wx,wy,R,(i,j,d)=>{const an=Math.atan2(j,i),s8=((an/(2*Math.PI)*8)%1+1)%1,li=(-i-j)/(d||1);
   if(d>R-1.4)return li>0?TRG[1]:TRG[3];if(d>R-3.2)return s8>.42&&s8<.58?(li>0?TRG[0]:TRG[1]):'#6a2a8a';if(d>R-4.2)return TRG[2];if(d<2.4)return li>0?TRG[0]:TRG[2];if(s8<.08||s8>.92)return li>0?TRG[1]:TRG[2];return(d<R-6&&s8>.4&&s8<.6&&d>4)?'#8a3aaa':'#3a1a6a';});
  for(let k=0;k<8;k++){const an=k*Math.PI/4,x=Math.round(wx+Math.cos(an)*(R+1.6)),y=Math.round(wy+Math.sin(an)*(R+1.6));Wh.set(x+','+y,TRG[1]);}
  bgLay(g,A,Wh,'#1a0a2a');
  /* the valance: a deep red swag in scallops with a gold fringe, and the velvet curtains drawn back */
  const Va=new Map();for(let i=0;i<nx;i++){const p=((i%16)+16)%16,dep=Math.round(3+3*Math.sin(p/16*Math.PI));for(let j=-72;j<=-66+dep;j++){const e=-66+dep-j;Va.set(i+','+j,e===0?TRG[1]:e===1?TRG[3]:e<4?'#a8203a':bnD(i,j,.4)?'#6a1024':'#8a1830');}if(i%2===0)Va.set(i+','+(-65+dep),TRG[2]);}
  bgLay(g,A,Va,'#2a0410');
  /* the tent roof above the valance (seen at boss zoom): panels that meet at the peak, purple and red, shaded toward the seams */
  const Rf=new Map(),pk=-150;for(let i=0;i<nx;i++)for(let j=pk;j<-72;j++){const an=Math.atan2(i-bx,(j-pk)*1.6),p=((an/Math.PI*9)%1+1)%1,k=Math.floor(an/Math.PI*9+100)%2;const e=Math.min(p,1-p);
   Rf.set(i+','+j,e<.03?TRG[2]:k?(e<.15?'#24124a':bnD(i,j,.3)?'#2e1a5a':'#3a2270'):(e<.15?'#3a1450':bnD(i,j,.3)?'#4a1a64':'#5a2278'));}bgLay(g,A,Rf);
  const Cu=new Map();for(const s of[-1,1]){const e0=s<0?ix(.0):ix(1);for(let j=-66;j<=0;j++){const tie=j>=-34&&j<=-32,w=tie?5:j>-32?8+Math.round((j+32)*.25):j<-60?13:7+Math.round((-32-j)*.22);
    for(let a=0;a<=w+20;a++){const x=e0-s*(w-a),fold=Math.floor((a+(j>-32?0:0))/3)%3;Cu.set(x+','+j,tie?(a%2?TRG[1]:TRG[3]):a===0?'#c070e0':fold===0?'#7a2ab0':fold===1?'#5a1a8a':'#4a1474');}}}
  bgLay(g,A,Cu,'#1a0428');
  /* two brass lanterns on chains */
  const Ln=new Map(),LN=['...k...','...k...','...k...','..kkk..','.kyyyk.','kyRyGyk','kyRyGyk','kyRyGyk','.kyyyk.','..kkk..','...k...'];
  for(const f of[.26,.74]){const x=ix(f)-3;for(let j=-64;j<-60;j++)Ln.set((x+3)+','+j,'#8a6a2a');bnS(Ln,x,-60,LN,{k:TRG[3],y:TRG[2],R:f<.5?'#ff6a4a':'#4ae0ff',G:f<.5?'#ffd84a':'#b06aff'});}bgLay(g,A,Ln,'#1a0a14');
  /* the table: a red cloth with a gold hem and tassels, dark floor below */
  const Tb=new Map();for(let i=0;i<nx;i++)for(let j=-7;j<=34;j++){const f=Math.min(1,Math.max(0,(j-2)/24));if(j<1){const inT=i>=ix(.14)&&i<=ix(.86);if(!inT)continue;Tb.set(i+','+j,j===-7?'#e84a5a':j===-6?'#c8283a':j===0?TRG[1]:bnD(i,j,.3)?'#8a1424':'#a81c30');if(j===0&&i%4===0)Tb.set(i+',1',TRG[2]);}
   else if(!Tb.has(i+','+j))Tb.set(i+','+j,bnD(i,j,f)?'#120604':(i%10===0?'#2a1008':'#3a180c'));}bgLay(g,A,Tb,'#2a0408');
  /* the crystal ball on a gold claw stand: mist swirling inside, a bright highlight */
  const Bl=new Map(),r=9;bnDisc(Bl,bx,by,r,(i,j,d)=>{const sw=Math.sin(Math.atan2(j,i)*3+d*1.1);return d>r-.9?'#6a4ab0':(i<-3&&j<-3&&d>r-3.5&&d<r-1.5)?'#ffffff':sw>.8&&d<r-2&&d>2?'#e8d8ff':sw>.2?'#a890ec':d>r-2.5?'#7058c4':'#8a70dc';});
  bnS(Bl,bx-5,by+r-1,['.y.....y.','kyyyyyyyk','.kyYYYyk.','..kyyyk..','.kyyyyyk.'],{y:TRG[1],Y:TRG[0],k:TRG[3]});bgLay(g,A,Bl,'#1a0a30');
  const Gs=new Map();bxSpk(Gs,bx-5,by-5,'#ffffff','#e0d0ff',1);bgLay(g,A,Gs);
  /* candles on brass dishes, wax drips, a still flame */
  const Cd=new Map();for(const f of[.365,.635]){const x=ix(f);bnS(Cd,x-3,-18,['...y...','..yYy..','..yRy..','...o...','..www..','..wWw..','.wwWw..','..wWw..','..wWw..','..wWwd.','..wWw..','.yyyyy.','yyYYYyy'],{y:'#ffd84a',Y:'#fff6c0',R:'#ff8a2a',o:'#3a2a1a',w:'#f0e4d0',W:'#fffaf0',d:'#f0e4d0'});}bgLay(g,A,Cd,'#2a1408');
  /* tarot cards: a fan of backs on the left, three face up on the right */
  const Cr=[],card=(x,y,face)=>{const m=new Map();const back=['wwwwwww','wPPPPPw','wPyPyPw','wPPyPPw','wPyYyPw','wPPyPPw','wPyPyPw','wPPPPPw','wPPPPPw','wwwwwww'];
   const F={sun:['wwwwwww','wybbbyw','wbyYybw','wbYYYbw','wbyYybw','wybbbyw','wbbbbbw','wgggggw','wGGGGGw','wwwwwww'],moon:['wwwwwww','wnnnnnw','wnnYYnw','wnYnnnw','wnYnnnw','wnYnnnw','wnnYYnw','wnnnnnw','wnsnsnw','wwwwwww'],star:['wwwwwww','wnnnnnw','wnnYnnw','wnYYYnw','wYYYYYw','wnYYYnw','wnYnYnw','wnnnnnw','wbbbbbw','wwwwwww']};
   bnS(m,x,y,face?F[face]:back,{w:'#f4ead0',P:'#5a2a8a',y:TRG[2],Y:TRG[0],b:'#7ab8f0',g:'#6ab84a',G:'#3f8a3a',n:'#2a2a6a',s:TRG[1]});Cr.push(m);};
  for(let k=0;k<4;k++)card(ix(.1)+k*5,-17+Math.abs(k-1.5)*1.4|0,0);
  card(ix(.71),-17,'sun');card(ix(.71)+8,-16,'moon');card(ix(.71)+16,-17,'star');
  for(const m of Cr)bgLay(g,A,m,'#2a1408');
 });};
/* Volcano (Volcano, Powder Keg, Short Fuse, Cherry Bomb, Big Bang): an island volcano erupting at dusk. A red sky with ash clouds, a basalt cone lit from its crater,
   three lava rivers running down its slopes into a glowing lake at its foot, a charred tree and cracked rock with lava in the cracks, and a powder keg on the left rock with its fuse lit.
   Live: the lava rivers flow in four cached frames, a fountain of lava spurts from the crater in four drawn poses, smoke puffs rise and spread from the crater and wrap,
   three lava bombs arc out and land on their own beats, and the fuse sparks */
const VLL=['#fff6b0','#ffc840','#ff7a1a','#e0381a','#a01a10'],VLR=['#6a4050','#523040','#3e2232','#2c1624','#1c0c16'];
BGF.volcano=(c,W,H,t,ly,u)=>{const T=RMO?0:t,fr=RMO?0:Math.floor(T*6)%4;
 const G=bgCel(c,'volcano',W,H,ly,u,fr,(g,o)=>{const{nx,A,B,ix,fr}=o,cx=ix(.5),cy=-40;
  bgSky(g,nx,A,B,[[-170,'#10060e'],[-100,'#24081c'],[-64,'#4a1024'],[-40,'#8a2420'],[-22,'#d04a1e'],[-8,'#f07a2a'],[0,'#ff9a3a'],[1,'#0a0404'],[2,'#0a0404']],
   bxHal([[cx,cy-4,22,[255,150,60],.6]]));
  /* ash clouds: dark bands lit orange from below */
  const Cl=new Map();for(const[y,sd,w,x0]of[[-82,1,46,.1],[-72,2,38,.62],[-96,3,52,.3],[-62,4,30,-.05],[-66,5,26,.85]]){const m=new Map();bnCloud(m,w,sd,['#8a3a3a','#6a2a34','#4a1a2a','#3a1424','#c8502a'],1);for(const[k,col]of m){const p=k.indexOf(',');Cl.set((ix(x0)+(+k.slice(0,p)))+','+(y+(+k.slice(p+1))),col);}}bgLay(g,A,Cl);
  /* the cone: a basalt slope lit from the crater side, gullies, the crater rim */
  const Cn=new Map(),hw=j=>j<cy?0:Math.round(8+(j-cy)*1.05+Math.max(0,j+20)*.9),rv=[[-1,.0,3],[1,.6,2],[-1,1.9,2]];
  for(let j=cy;j<=2;j++){const w=hw(j);for(let i=-w;i<=w;i++){const e=w-Math.abs(i),gul=hsh(Math.round(i*.5+j*.18)*3.3)<.2,li=i<0?1:0,n=hsh(i*2.1+j*5.3);
    let col=e===0?(li?VLR[0]:VLR[3]):gul?VLR[3]:li?(bnD(i,j,.25+(-i/w)*.3)?VLR[1]:VLR[0]):(bnD(i,j,.35+i/w*.4)?VLR[3]:VLR[2]);if(n<.03)col=VLR[4];if(j===cy||j===cy+1&&Math.abs(i)<7)col=j===cy?'#ff9a3a':'#c04a2a';Cn.set((cx+i)+','+j,col);}}
  for(let i=-7;i<=7;i++){Cn.set((cx+i)+','+cy,Math.abs(i)<6?VLL[1]:'#ff7a1a');if(Math.abs(i)<6)Cn.set((cx+i)+','+(cy-1),Math.abs(i)<4?VLL[0]:VLL[1]);}
  /* lava rivers: they flow down in the colour cycle, offset each frame */
  const Lv=new Map(),rx=(s,ph,j)=>cx+s*Math.round((j-cy)*(.35+ph*.08)+Math.sin(j*.3+ph*3)*2+ph*2);
  for(const[s,ph,w]of rv)for(let j=cy+1;j<=-2;j++){const x=rx(s,ph,j),ww=w+(j>-14?1:0);for(let a=0;a<ww;a++){const ci=((j-fr*1+a)%4+4)%4;Lv.set((x+a)+','+j,a===0||a===ww-1?(ci<2?VLL[3]:VLL[4]):VLL[ci]);}}
  bgLay(g,A,Cn,'#140608');bgLay(g,A,Lv);
  /* the lava lake at the foot, crusted, glowing at the edges */
  const Lk=new Map();for(let i=ix(.22);i<=ix(.78);i++){const tp=-2-Math.round(Math.max(0,2.2-Math.abs(i-cx)/14)+Math.sin(i*.7)*.8);for(let j=tp;j<=0;j++){const cr=hsh(Math.floor(i/3)*2.7+Math.floor(j/2)*1.9+i*.01)<.5,ci=((i+fr+j*2)%4+4)%4;
   Lk.set(i+','+j,j===tp?VLL[1]:cr?(bnD(i,j,.5)?'#3a1a14':'#4a2218'):VLL[Math.min(3,ci+1)]);}}bgLay(g,A,Lk,'#2a0806');
  /* foreground rocks both sides with glowing cracks; the charred tree on the right; the powder keg on the left rock */
  const Rk=new Map(),Ck=new Map();for(const[a,b,top]of[[ix(-.4),ix(.2),i=>-14+Math.round(Math.abs(i-ix(.06))*.35+Math.sin(i*.4)*1.5)],[ix(.8),ix(1.4),i=>-12+Math.round(Math.abs(i-ix(.95))*.3+Math.sin(i*.37)*1.5)]])
   for(let i=a;i<=b;i++){const tp=top(i);for(let j=tp;j<=34;j++){const e=j-tp,f=Math.min(1,Math.max(0,(j-2)/26));Rk.set(i+','+j,e===0?'#6a3a3a':e<2?VLR[1]:bnD(i,j,f)?'#0a0404':bnD(i,j,.4)?VLR[3]:VLR[2]);
    if(j<2&&e>2&&hsh(Math.floor(i/2)*5.1+Math.floor(j/3)*3.7)<.06){Ck.set(i+','+j,VLL[(i+j+fr)%3+1]);}}}
  for(let i=0;i<nx;i++)for(let j=1;j<=34;j++)if(!Rk.has(i+','+j)){const f=Math.min(1,(j-1)/20);Rk.set(i+','+j,bnD(i,j,f)?'#0a0404':'#2a1210');}
  bgLay(g,A,Rk,'#0a0404');bgLay(g,A,Ck);
  const Tr=new Map(),tx=ix(.9);for(let j=-34;j<-12;j++){Tr.set(tx+','+j,'#1a0a0a');Tr.set((tx+1)+','+j,'#2a1210');}for(const[y,s,L]of[[-28,-1,7],[-24,1,6],[-31,1,4],[-20,-1,4]])for(let k=1;k<=L;k++)Tr.set((tx+(s>0?1:0)+s*k)+','+(y-Math.round(k*.6)),k===L?'#3a1a14':'#1a0a0a');for(let j=-34;j<-12;j++)Tr.set((tx-1)+','+j,'#a8401a');bgLay(g,A,Tr,'#120606');
  const Kg=new Map(),kx=ix(.07),ky=-14+Math.round(Math.sin(kx*.4)*1.5);bnS(Kg,kx-5,ky-11,['..kkkkkk..','.kbBbbbbk.','kbBBbbbbbk','kiiiiiiiik','kbBbbbbbbk','kbBbbbbbbk','kiiiiiiiik','kbBBbbbbbk','.kbBbbbbk.','..kkkkkk..'],{k:'#2a1408',b:'#8a5a2a',B:'#b07a44',i:'#5a5a66'});
  for(let k=0;k<5;k++)Kg.set((kx+1+k)+','+(ky-12-Math.round(Math.sin(k*.9)*1.2)),'#c8b48a');bgLay(g,A,Kg,'#1a0a04');
 });
 const{ix}=G,cx=ix(.5),cy=-40;
 /* the fuse spark */
 const kx=ix(.07),ky=-14+Math.round(Math.sin(kx*.4)*1.5),sp=RMO?0:Math.floor(T*10)%2;bnSpr(c,G,'vls'+sp,kx+4,ky-15,sp?['.y.y','..Y.','.y.y']:['y..y','.YY.','..y.'],{y:'#ffd84a',Y:'#ffffff'});
 if(RMO){bnSpr(c,G,'vlf0',cx-3,cy-6,['..y..','.yYy.','yYWYy'],{y:VLL[2],Y:VLL[1],W:VLL[0]});return;}
 /* smoke puffs: a column that leans downwind and spreads as it climbs; low puffs are lit from the crater */
 for(let k=0;k<18;k++){const p=((T*.045+k/18)%1),x=cx+Math.round(p*46+Math.sin(T*.4+k*1.7)*1.5+(hsh(k)-.5)*4),y=cy-4-Math.floor(p*(30+p*30)),r=Math.min(9,Math.round(1.5+p*11)),lo=p<.15;
  if(p>.8&&!bnD(x,y,(1-p)*5))continue;
  bnPut(c,G,bnImg('vlp'+r+(lo?'l':''),G.Q,M=>bnDisc(M,0,0,r,(a,b,d)=>{const sh=(a+b)/r;return d>r-.8?(lo?'#6a3a34':'#3e2a30'):sh>.5?(lo?'#c86a3a':'#4a363a'):sh<-.4?(lo?'#a8604a':'#76605c'):(lo?'#8a4a3a':'#5a4246');})),x,y);}
 /* the fountain */
 const ff=Math.floor(T*8)%4,FF=[['...r...','..ryr..','.ryYyr.','ryYWYyr'],['..r.r..','...y...','..rYr..','.ryYyr.','ryYWYyr'],['.r...r.','..y.y..','...Y...','..yYy..','.ryYyr.','ryYWYyr'],['r.....r','.r...r.','..y.y..','.......','.ryYyr.','ryYWYyr']][ff];
 bnSpr(c,G,'vlf'+ff,cx-3,cy-FF.length+1,FF,{r:VLL[3],y:VLL[2],Y:VLL[1],W:VLL[0]});
 /* lava bombs */
 for(let k=0;k<3;k++){const per=3.3+k*.7,p=((T+k*1.1)%per)/per;if(p>.75)continue;const s=p/.75,vx=[-24,18,-9][k],x=cx+Math.round(vx*s),y=cy-2-Math.round(24*s-32*s*s);
  bgPx(c,G,x,y,VLL[1]);bgPx(c,G,x+1,y,VLL[2]);bgPx(c,G,x,y+1,VLL[2]);bgPx(c,G,x+1,y+1,VLL[3]);const tx=cx+Math.round(vx*Math.max(0,s-.06)),ty=cy-2-Math.round(24*Math.max(0,s-.06)-32*Math.max(0,s-.06)**2);if(tx!==x||ty!==y)bgPx(c,G,tx,ty,VLL[3]);}};
/* Clockwork (Time Machine, Clockwork Jar, Metronome, Stopwatch, Hourglass): inside a clock tower. A dark panelled wall with copper steam pipes and a valve wheel,
   the back of a great clock face glowing with light from outside, a brass floor grate, a metronome on the left and an hourglass on the right.
   Live: five brass gears turn in whole steps and mesh (poses cached per gear), the clock hands move, the pendulum swings in nine cached poses, the metronome ticks,
   sand runs in the hourglass, and the valve lets out a puff of steam every 7 s */
const CGB=['#fff0b0','#e8c060','#c8963a','#8a5a20','#4a2a10'],CKC=['#ffc8a0','#e08a5a','#b05a34','#6a3018'];
const ckGear=(M,R,N,S,ang,P)=>{const RR=R+2;for(let j=-RR;j<=RR;j++)for(let i=-RR;i<=RR;i++){const d=Math.hypot(i,j);if(d>RR+.3)continue;const an=Math.atan2(j,i),ft=(((an-ang)/(2*Math.PI)*N)%1+1)%1,li=-(i+j)/(d||1);
  if(d>R+.4){if(ft<.45)M.set(i+','+j,li>.3?P[0]:li>-.3?P[1]:P[2]);continue;}
  const fs=(((an-ang)/(2*Math.PI)*S)%1+1)%1,sp=Math.min(fs,1-fs)*2*Math.PI*d/S<1.3;let col;
  if(d>R-2.2)col=d>R-.6?(li>0?P[0]:P[2]):li>.2?P[1]:P[2];else if(d<2.6)col=d<1.2?P[4]:li>0?P[0]:P[2];else if(sp)col=li>.2?P[1]:li>-.4?P[2]:P[3];else if(d<3.6)col=P[3];else continue;M.set(i+','+j,col);}};
const CKG=[[.08,-24,13,16,4,1],[0,0,7,8,4,-1,0,-58],[.9,-40,11,12,6,-1],[0,0,6,8,4,1,2,128],[0,0,8,8,4,1,2,-112]];
BGF.clock=(c,W,H,t,ly,u)=>{const T=RMO?0:t;
 const G=bgCel(c,'clock',W,H,ly,u,0,(g,o)=>{const{nx,A,B,ix}=o,cx=ix(.5),cy=-46,R=17;
  bgSky(g,nx,A,B,[[-170,'#1a100c'],[-60,'#2a1a12'],[0,'#2a1a12'],[1,'#0a0604'],[2,'#0a0604']],bxHal([[cx,cy,30,[255,220,150],.5]]));
  /* panelled wall */
  const Wl=new Map();for(let i=0;i<nx;i++)for(let j=-170;j<0;j++){const a=((i%20)+20)%20,b=((j%26)+26)%26;let col=null;if(a===0||b===0)col='#140a06';else if(a===1||b===1)col='#4a3020';else if(a===19||b===25)col='#1e120a';else if((a+Math.floor(hsh(Math.floor(i/20)*3.1)*5))%5===0&&hsh(i*1.3+Math.floor(j/7))<.6)col='#24160e';else if(a===2||a===18||b===2||b===24)col='#3a261a';if(col)Wl.set(i+','+j,col);}bgLay(g,A,Wl);
  /* steam pipes across the top with joints, and a valve wheel */
  const Pp=new Map();for(const y of[-72,-66])for(let i=0;i<nx;i++)for(let a=0;a<3;a++)Pp.set(i+','+(y+a),i%22===0?(a===1?CKC[1]:CKC[3]):a===0?CKC[0]:a===1?CKC[1]:CKC[2]);
  for(let j=-66;j<-40;j++)for(let a=0;a<3;a++)Pp.set((ix(.27)+a)+','+j,a===0?CKC[0]:a===1?CKC[1]:CKC[2]);
  bnDisc(Pp,ix(.27)+1,-52,3.5,(a,b,d)=>d>2.6?CGB[2]:d<1?CGB[3]:(Math.abs(a)<.6||Math.abs(b)<.6)?CGB[1]:null);bgLay(g,A,Pp,'#140806');
  /* the clock face from behind: lit glass, numeral marks reversed, a brass ring with rivets */
  const Fc=new Map();bnDisc(Fc,cx,cy,R+2.5,(i,j,d)=>{const an=Math.atan2(j,i),li=-(i+j)/(d||1);if(d>R+1.2)return li>0?CGB[1]:CGB[3];if(d>R)return CGB[4];
   const h=((an/(2*Math.PI)*12)%1+1)%1,mk=Math.min(h,1-h)*2*Math.PI*d/12;if(d>R-3&&mk<.7)return'#6a4a30';if(d>R-2&&Math.min(h,1-h)<.3&&(((an/(2*Math.PI)*60)%1+1)%1)<.3)return'#a88a60';
   return bnD(i,j,.2+d/R*.5)?'#ffe0a0':'#fff4d0';});
  for(let k=0;k<12;k++){const an=k*Math.PI/6;Fc.set(Math.round(cx+Math.cos(an)*(R+1.8))+','+Math.round(cy+Math.sin(an)*(R+1.8)),CGB[0]);}bgLay(g,A,Fc,'#140806');
  /* the floor grate */
  const Fl=new Map();for(let i=0;i<nx;i++)for(let j=-3;j<=34;j++){const f=Math.min(1,Math.max(0,(j-2)/24));Fl.set(i+','+j,j===-3?CGB[1]:j===-2?CGB[3]:bnD(i,j,f)?'#0a0604':(i%3===0||j%3===0)?'#4a3018':'#1a0e08');}bgLay(g,A,Fl);
  /* metronome body on the left, hourglass frame on the right */
  const Mt=new Map(),mx=ix(.2);for(let j=-20;j<-2;j++){const w=Math.round(2+(j+20)*.28);for(let a=-w;a<=w;a++)Mt.set((mx+a)+','+j,j===-20?'#c8864a':Math.abs(a)===w?'#5a2a14':a<0?'#a85a2a':'#8a4420');}
  for(let j=-14;j<-4;j++)Mt.set(mx+','+j,'#e8d8b0');for(let a=-3;a<=3;a++)Mt.set((mx+a)+',-5','#2a140a');bgLay(g,A,Mt,'#1a0a04');
  const Hg=new Map(),hx=ix(.8);for(let j=-22;j<-2;j++){const k=j+12,w=Math.max(1,Math.round(Math.abs(k)*.55));if(j<=-21||j>=-4){for(let a=-7;a<=7;a++)Hg.set((hx+a)+','+j,j===-22||j===-4?CGB[1]:CGB[3]);continue;}
   for(let a=-w-1;a<=w+1;a++)Hg.set((hx+a)+','+j,Math.abs(a)===w+1?'#c8e8f0':(k<0&&k>-7&&Math.abs(a)<w)||(k>5&&Math.abs(a)<w)?'#f0c870':'#e8f4f8');for(const s of[-6,6])Hg.set((hx+s)+','+j,CGB[2]);}
  bgLay(g,A,Hg,'#140806');
 });
 const{ix}=G,cx=ix(.5),cy=-46;
 /* gears */
 const pos=[];CKG.forEach((q,n)=>{let[f,y,R,N,S,dir,par,deg]=q,x;if(par!==undefined){const p=pos[par],an=deg*Math.PI/180,dd=p[2]+R+2;x=p[0]+Math.round(Math.cos(an)*dd);y=p[1]+Math.round(Math.sin(an)*dd);}else x=ix(f);pos.push([x,y,R]);
  const PP=4,U=N/S*PP,idx=(Math.floor(T*PP*.8)%U+U)%U,ang=dir*idx*(2*Math.PI/N)/PP+(n%2?Math.PI/N:0);bnPut(c,G,bnImg('ckg'+n+'_'+idx,G.Q,M=>ckGear(M,R,N,S,ang,CGB)),x,y);});
 /* the clock hands: a long minute hand, a short hour hand */
 const mi=Math.floor(T*1.5)%60,hr=Math.floor(T*1.5/12)%60;for(const[v,L,col,id]of[[hr,9,'#4a2a10','h'],[mi,14,'#2a1408','m']]){const an=v/60*2*Math.PI-Math.PI/2;
  bnPut(c,G,bnImg('ckh'+id+v,G.Q,M=>{for(let r=0;r<=L;r+=.5)M.set(Math.round(Math.cos(an)*r)+','+Math.round(Math.sin(an)*r),col);M.set('0,0',CGB[1]);}),cx,cy);}
 /* the pendulum: rod and bob, nine poses on a sine swing */
 const pi=RMO?4:Math.round(4+4*Math.sin(T*2.2));bnPut(c,G,bnImg('ckp'+pi,G.Q,M=>{const an=(pi-4)/4*.28,L=22;for(let r=0;r<L;r+=.5)M.set(Math.round(Math.sin(an)*r)+','+Math.round(Math.cos(an)*r),r<1?CGB[2]:CGB[3]);
  bnDisc(M,Math.round(Math.sin(an)*L),Math.round(Math.cos(an)*L),3.4,(a,b,d)=>d>2.6?CGB[3]:a+b<-1?CGB[0]:CGB[1]);}),cx,cy+20);
 /* the metronome arm */
 const mx=ix(.2),mp=RMO?2:[0,1,2,3,4,3,2,1][Math.floor(T*6)%8];bnPut(c,G,bnImg('ckm'+mp,G.Q,M=>{const an=(mp-2)*.22;for(let r=0;r<16;r++)M.set(Math.round(Math.sin(an)*r)+','+(-Math.round(Math.cos(an)*r)),r>14?CGB[0]:'#d8d8e0');
  const wy=-11;bnS(M,Math.round(Math.sin(an)*-wy)-1,wy-1,['kK','kk'],{k:CGB[1],K:CGB[0]});}),mx,-5);
 if(RMO)return;
 /* sand stream */
 const hx=ix(.8);for(let j=-12;j<-6;j++)if((j+Math.floor(T*10))%3)bgPx(c,G,hx,j,'#f0c870');
 /* steam from the valve */
 const sp=(T%7)/2.2;if(sp<1){const x=ix(.27)+4,y=-54-Math.floor(sp*10),r=1.5+sp*5;bnPut(c,G,bnImg('cks'+Math.round(r*2),G.Q,M=>bnDisc(M,0,0,r,(a,b,d)=>d>r-.8?'#c8c0c0':'#f4f0f0')),x+Math.round(sp*6),y);}};
Object.assign(PLS,{
 /* Short Fuse (Short Fuse, Fireworks, the bombs): a red cherry bomb with a metal cap and a lit fuse; the spark sputters, it trembles, the spark goes out in a puff of smoke, it sighs with relief, then the fuse crackles alight again and it grins */
 bomb:{w:14,h:20,L:84,f(b,s,i){const tr=!s&&i>=30&&i<46,out=!s&&i>=46&&i<64,ox=tr?(i%2?1:-1):0,rl=!s&&i>=64&&i<70;
  b.push({g:pkO(12,11,'a'),L:{a:['p','r','R']},x:1+ox,y:7,d2:1,ol:1});b.push({g:['aa','a.'],L:{a:'w'},x:3+ox,y:9,no:1});
  b.push({g:['aaaa','aaaa'],L:{a:['s','d','D']},x:5+ox,y:5,ol:1},{g:['a..a'],L:{a:'w'},x:5+ox,y:5,no:1});
  b.push({g:['..a','.a.','.a.','a..'],L:{a:['c','E','e']},x:6+ox,y:1,ol:1});
  if(!out){const k=tr?(i%3===0?2:1):rl?2:s?1:(i>>1)%3===0?1:(i>>1)%3===1?0:1;pqSp(b,8+ox,0,k);if(tr&&i%4<2)b.push({g:['a'],L:{a:'o'},x:10+ox,y:-1,no:1},{g:['a'],L:{a:'y'},x:6+ox,y:-2,no:1});}
  else{const k=Math.min(3,(i-46)>>2);pqPuff(b,8,1-Math.min(2,(i-46)>>3),k);}
  if(tr){b.push({g:['.w.','wkw','.w.'],L:{w:'w',k:'k'},x:4+ox,y:10,no:1},{g:['.w.','wkw','.w.'],L:{w:'w',k:'k'},x:8+ox,y:10,no:1});b.push({g:['.kk.','k..k','.kk.'],L:{k:'k'},x:5+ox,y:13,no:1});b.push({g:['a','b'],L:{a:'i',b:'b'},x:12+ox,y:8+((i-30)>>2)%3,ol:1});}
  else if(out&&i>=50){b.push({g:['kk'],L:{k:'k'},x:4,y:12,no:1},{g:['kk'],L:{k:'k'},x:8,y:12,no:1});b.push({g:['.kk.','k..k'],L:{k:'R'},x:5,y:14,no:1});}
  else{plEy(b,5+ox,8+ox,10,(!s&&i<2)||out);b.push(rl||(!s&&i>=70&&i<80)?{g:['k....k','.kkkk.','..ww..'],L:{k:'k',w:'w'},x:4+ox,y:13,no:1}:{g:['k..k','.kk.'],L:{k:'R'},x:5+ox,y:13,no:1});if(rl||(!s&&i>=70&&i<80))b.push({g:['k.','.k'],L:{k:'k'},x:4,y:8,no:1},{g:['.k','k.'],L:{k:'k'},x:8,y:8,no:1});}
  plFt(b,s,4,8,18);}},
 /* Pet Caterpillar (Pet Caterpillar, Chrysalis, Big Appetite): the game's own green caterpillar, round head, red-tipped feelers, rosy cheeks, its body humping along behind; a leaf drifts down, it chomps it to nothing and is very pleased */
 cater:{w:18,h:17,L:84,f(b,s,i){const lf=!s&&i>=26&&i<66,ch=!s&&i>=38&&i<64,hap=!s&&i>=64&&i<78,G=['l','g','G'],h1=s===1?-1:0,h2=s===2?-1:0;
  b.push({g:pkO(5,5,'a'),L:{a:G},x:0,y:9+h2,d2:1,ol:1},{g:pkO(7,7,'a'),L:{a:G},x:2,y:7+h1,d2:1,ol:1});
  b.push({g:['a.a'],L:{a:'G'},x:1,y:14+h2,ol:1},{g:['a.a'],L:{a:'G'},x:3,y:14+h1,ol:1});
  b.push({g:['k.','.k','.k'],L:{k:'G'},x:7,y:0,ol:1},{g:['.k','k.','k.'],L:{k:'G'},x:13,y:0,ol:1},{g:['a'],L:{a:'r'},x:7,y:-1,ol:1},{g:['a'],L:{a:'r'},x:14,y:-1,ol:1});
  b.push({g:pkO(11,10,'a'),L:{a:G},x:5,y:3,d2:1,ol:1});b.push({g:['ww','w.'],L:{w:'w'},x:7,y:5,no:1});
  if(hap)pqHp(b,8,13,6);else plEy(b,8,13,6,(!s&&i<2)||(ch&&(i>>2)%2));
  b.push({g:['a'],L:{a:'q'},x:6,y:9,no:1},{g:['a'],L:{a:'q'},x:15,y:9,no:1});
  b.push(ch&&(i>>1)%2?{g:['.kk.','kkkk','.kk.'],L:{k:'k'},x:9,y:9,no:1}:{g:['k..k','.kk.'],L:{k:'k'},x:9,y:9,no:1});
  if(lf){const t=i-26,fy=t<12?-2+Math.round(t*.75):7,fx=t<12?16-((t>>2)%2):15,bit=ch?Math.min(4,(i-38)>>2):0;
   const LF=['..aa','.aab','aaba','aba.','ba..'].map((r,y)=>[...r].map((c,x)=>c!=='.'&&x<bit-(y===2?0:1)?'.':c).join(''));
   if(i<62)b.push({g:LF,L:{a:['l','g','G'],b:'H'},x:fx,y:fy,ol:1});if(ch&&(i>>1)%2)b.push({g:['a'],L:{a:'g'},x:14,y:12+((i>>2)%2),no:1});}
  if(hap&&i<72)plStar(b,17,3,(i>>1)%2+1);
  plFt(b,s,8,12,15,'G');}},
 /* Prospector (Prospector, Pay Dirt, Gold Digger, Geode): a cherry in a yellow hard hat with a headlamp, dust on its cheek, a pickaxe on its shoulder; it swings, strikes sparks off the ground, a gold nugget flies up and it catches it under its hat */
 miner:{w:16,h:20,L:84,f(b,s,i){const sw=!s&&i>=30&&i<46,up=sw&&i<38,hit=sw&&i>=38,ng=!s&&i>=40&&i<56,hl=!s&&i>=50&&i<58,hap=!s&&i>=56&&i<72,hy=hl?(i<52?-1:i<56?-3:-1):0,E=['E','e','N'],M=['s','d','D'];
  b.push({g:pkO(10,10,'a'),L:{a:['p','r','R']},x:3,y:8,d2:1,ol:1});b.push({g:['aa','a.'],L:{a:'w'},x:4,y:10,no:1});
  b.push({g:['a.','.a'],L:{a:'#7a2a2a'},x:10,y:13,no:1});
  if(hap)pqHp(b,6,9,11);else if(sw)b.push({g:['kk'],L:{k:'k'},x:5,y:12,no:1},{g:['kk'],L:{k:'k'},x:9,y:12,no:1});else plEy(b,6,9,11,!s&&i<2);
  b.push(hap?{g:['k..k','.kk.'],L:{k:'k'},x:6,y:14,no:1}:sw?{g:['kkkk'],L:{k:'k'},x:6,y:15,no:1}:{g:['kk'],L:{k:'R'},x:7,y:14,no:1});
  b.push({g:['aaaaaaaaaaaa'],L:{a:['h','y','Y']},x:2,y:8+hy,ol:1},{g:['...aaaa...','.aaaaaaaa.','aaaaaaaaaa','aaaaaaaaaa'],L:{a:['h','y','Y']},x:3,y:4+hy,ol:1});
  if(!sw){const o=s===1?1:0;b.push({g:['.aaaa..','....aa.','.....a.','.....a.','.....a.'],L:{a:M},x:12,y:7+o,ol:1},{g:['...a...','..a....','.a.....','a......'],L:{a:E},x:12,y:9+o,ol:1},{g:['a'],L:{a:'w'},x:13,y:7+o,no:1});}
  b.push({g:['a','a','a'],L:{a:'Y'},x:7.5-.5,y:4+hy,no:1});const lp=(i>>2)%9===0||hl;b.push({g:['.aa.','abba','.aa.'],L:{a:'d',b:lp?'w':'h'},x:6,y:5+hy,no:1});
  if(up){b.push({g:['a','a','a','a','a','a','a'],L:{a:E},x:13,y:4,ol:1});b.push({g:['.aaaaa.','a.....a'],L:{a:M},x:10,y:2,ol:1},{g:['aaaaa'],L:{a:M},x:11,y:2,ol:1});}
  if(hit){b.push({g:['aa...','.aaa.','...aa'],L:{a:E},x:12,y:14,ol:1});b.push({g:['.a','aa','a.','a.'],L:{a:M},x:16,y:13,ol:1});if(i<44){pqSp(b,16,18,i<40?2:1);pqSp(b,13,18,i%2);b.push({g:['a'],L:{a:'y'},x:18,y:16-(i-38),no:1});}}
  if(ng&&!(hl&&i>=52)){const t=(i-40)/12,x=Math.round(16+(8-16)*t),y=Math.round(17-22*t+16*t*t);b.push({g:['.a.','aab','.bb'],L:{a:'h',b:'y'},x:x-1,y:y-1,ol:1});if(i%3===0)plStar(b,x+2,y-2,0);}
  if(hl&&i>=54)plStar(b,13,3,(i>>1)%2+1);
  plFt(b,s,5,9,18);}},
 /* Alchemist (Alchemy, Philosopher's Stone, Mutagen): a cherry wizard in a starry pointed hat with a white beard, holding a bubbling flask; it shakes the flask, the potion turns green, purple, then gold, and the cherry itself turns to gold for a moment before a puff turns it back */
 alch:{w:16,h:21,L:84,f(b,s,i){const sh=!s&&i>=30&&i<44,ox=sh?(i%2?1:-1):0,gd=!s&&i>=48&&i<64,pf=!s&&i>=62&&i<70,liq=!s?(i<34?0:i<38?1:i<44?2:i<64?2:0):0,LQ=[['l','g','G'],['P','V','x'],['h','y','Y']][liq];
  const bd=gd?['h','y','Y']:['p','r','R'];b.push({g:pkO(10,10,'a'),L:{a:bd},x:3,y:9,d2:1,ol:1});b.push({g:['aa','a.'],L:{a:'w'},x:4,y:10,no:1});
  if(gd)b.push({g:['.w.','wkw','.w.'],L:{w:'w',k:'k'},x:5,y:11,no:1},{g:['.w.','wkw','.w.'],L:{w:'w',k:'k'},x:8,y:11,no:1});else plEy(b,6,9,12,!s&&i<2);
  b.push({g:['aaaaaa','.aaaa.','..aa..'],L:{a:['w','c','s']},x:5,y:15,ol:1});b.push(gd?{g:['.k.','k.k','.k.'],L:{k:'k'},x:7,y:13,no:1}:{g:['kk'],L:{k:'R'},x:7,y:14,no:1});
  const C=['b','B','#16507a'];b.push({g:['aaaaaaaaaaaaaa'],L:{a:C},x:1,y:8,ol:1});
  b.push({g:['.......aa.','......aa..','.....aaa..','....aaaa..','...aaaaa..','..aaaaaaa.','.aaaaaaaaa','aaaaaaaaaa'],L:{a:C},x:3,y:0,ol:1});
  b.push({g:['a'],L:{a:'y'},x:8,y:3,no:1},{g:['.a.','aya','.a.'].map(r=>r),L:{a:'Y',y:'h'},x:4,y:5,no:1},{g:['a'],L:{a:'h'},x:11,y:6,no:1},{g:['aaaaaaaaaa'],L:{a:'y'},x:3,y:7,no:1});
  const fx=11+ox;b.push({g:['a'],L:{a:'N'},x:fx+2,y:11,ol:1},{g:['a'],L:{a:'j'},x:fx+2,y:12,ol:1});b.push({g:pkO(5,5,'a'),L:{a:['w','i','j']},x:fx,y:13,ol:1});b.push({g:['.aaa.','aaaaa','.aaa.'],L:{a:LQ},x:fx,y:15,no:1},{g:['a'],L:{a:'w'},x:fx+1,y:14,no:1});
  for(let k=0;k<2;k++){const t=((sh?i*2:i)+k*6)%12;if(t<8)b.push({g:['a'],L:{a:t<4?'w':'i'},x:fx+2+((t>>1)%2?1:0)-(k?1:0),y:10-(t>>1),no:1});}
  if(!s&&i>=44&&i<48)plStar(b,fx+2,9,i<46?2:1);if(gd){for(const[x,y,o]of[[1,10,0],[14,8,3],[2,17,6],[13,18,2]]){const q=((i>>1)+o)%6;if(q<3)plStar(b,x,y,q===1?1:0);}}
  if(pf)pqPuff(b,8,13-((i-62)>>2),Math.min(3,(i-62)>>1));
  plFt(b,s,5,9,19);}},
 /* Phoenix (the Phoenix legendary, Bonfire, Wildfire), drawn on half cells like the hard-award players: a round fire chick with a flickering crest, flame wings and tail, big eyes and a little beak; it flaps, bursts into a white-hot blaze, collapses into a pile of glowing ash, then a flame stirs and it pops back out of the ashes and shakes itself off */
 phoenix:{w:16,h:20,z:2,L:96,wi:1,f(b,s,i){const ph=i*.9,id=!s,fl=(cx,base,h,w,p,k)=>{const W=w+6,R=[];for(let y=0;y<h;y++){const u=(y+1)/h,hw=Math.max(.6,w/2*Math.pow(u,.75)),sw=Math.round(Math.sin(p+y*.55)*(1-u)*2.2);let r='';for(let x=0;x<W;x++){const d=Math.abs(x+.5-W/2-sw)/hw;r+=d>1?'.':y<2?'r':d<.35&&u>.35?'c':d<.7?'y':'o';}R.push(r);}b.push({g:R,L:{c:'h',y:'y',o:'o',r:'r'},x:cx-W/2,y:base-h,ol:1,...(k||{})});};
  const up=id&&i>=30&&i<40,bz=id&&i>=40&&i<52,ash=id&&i>=52&&i<88,ri=id&&i>=80&&i<88,shk=id&&i>=88&&i<94,ox=shk?((i>>1)%2?1:-1):0,dy=ri?Math.round((88-i)*1.4):0,hot=bz;
  const B=hot?{a:'w',b:'h',c:'y',d:'A'}:{a:'y',b:'A',c:'o',d:'O'};
  if(bz){fl(16,38,36,30,ph);fl(6,36,18,10,ph+2);fl(26,36,18,10,ph+4);}
  const chick=!ash||ri;
  if(chick){const X=ox,Y=dy,n0=b.length;
   fl(7+X,37+Y,8,5,ph+1);fl(25+X,37+Y,8,5,ph+3);
   const wu=up||(s===1);if(wu){b.push({g:pkO(10,6,'a'),L:{a:['A','o','O']},x:-1+X,y:15+Y,ol:1},{g:pkO(10,6,'a'),L:{a:['A','o','O']},x:23+X,y:15+Y,ol:1});b.push({g:['a.a.a'],L:{a:'y'},x:0+X,y:15+Y,ol:1},{g:['a.a.a'],L:{a:'y'},x:27+X,y:15+Y,ol:1});}
   else{b.push({g:pkO(6,10,'a'),L:{a:['A','o','O']},x:2+X,y:20+Y,ol:1},{g:pkO(6,10,'a'),L:{a:['A','o','O']},x:24+X,y:20+Y,ol:1});b.push({g:['a.a','.a.'],L:{a:'y'},x:3+X,y:30+Y,ol:1},{g:['a.a','.a.'],L:{a:'y'},x:26+X,y:30+Y,ol:1});}
   const ch=up?4:hot?12:0;fl(16+X,18+Y,10+ch,8+(ch>>1),ph);fl(11+X,19+Y,7+(ch>>1),5,ph+1.7);fl(21+X,19+Y,7+(ch>>1),5,ph+3.1);
   b.push({g:plSph(20,18),L:B,x:6+X,y:16+Y,ol:1});b.push({g:plSph(12,9),L:hot?{a:'w',b:'w',c:'h',d:'h'}:{a:'w',b:'h',c:'h',d:'y'},x:10+X,y:24+Y,no:1});
   const bl=(id&&i<2)||hot||(ri&&i<84);plE(b,11+X,20+Y,bl);plE(b,17+X,20+Y,bl);
   b.push({g:['aaaa','.aa.'],L:{a:['h','y','O']},x:14+X,y:25+Y,ol:1});b.push({g:['aa'],L:{a:'q'},x:8+X,y:26+Y,no:1},{g:['aa'],L:{a:'q'},x:22+X,y:26+Y,no:1});
   if(!ri)plFt2(b,s,10+X,18+X,34+Y,['y','Y','O']);
   if(shk)for(const[x,y,o]of[[4,22,0],[27,24,1],[9,16,1],[24,17,0]])b.push({g:['a'],L:{a:'d'},x:x+(o?1:-1)*((i-88)>>1),y:y+(i-88),no:1});
   if(id&&i>=90&&i<96)plStar(b,i%2?3:29,i%2?12:8,2);
   if(ri)for(let k=n0;k<b.length;k++){const p=b[k];p.g=p.g.slice(0,Math.max(0,36-Math.round(p.y)));}}
  if(ash){const T=i-52,P0=pkO(24,12,'a').slice(0,6),P=P0.slice(ri?Math.min(6,Math.max(0,(i-83)*1.5|0)):0);
   if(T<6)for(const[x,y]of[[10,26],[22,24],[16,20]])pqPuff(b,x,y-(T>>1),Math.min(3,T>>1));
   if(P.length){b.push({g:P,L:{a:['s','d','D']},x:4,y:37-P.length,d2:1,ol:1});const E=[[8,34],[13,32],[18,33],[23,35],[15,35],[11,36],[21,32]];E.forEach(([x,y],k)=>{if(y>=37-P.length+1){const q=((i>>1)+k*3)%7;b.push({g:['a'],L:{a:q<2?'y':q<4?'o':q<5?'r':'D'},x,y,no:1});}});
    if(T>=6&&i<74&&(i>>2)%3===0)b.push({g:['a','.','a'],L:{a:'s'},x:12+((i>>3)%2)*8,y:22-((i>>1)%4),no:1});
    if(i>=72&&i<82)fl(16,32,4+((i-72)>>1),4+((i-72)>>2),ph);}}
 }},
});
Object.assign(AVD,{
 /* Hot Streak: a cherry on fire streaks up and to the right with a set jaw, flames licking off it and speed lines behind */
 streak:AVP('#1b1029',8,100,'Hot Streak',(s,f,t)=>{const{circ,U,seg,R}=PFA,K=PFA.K,cx=20,cy=16,dx=-.8,dy=.6;
  for(const[ox,oy,ph]of[[3,4,0],[6,1,3],[0,9,5]]){const u=(t+ph/8)%1,x=6+ox-u*4,y=26+oy-u*3;s.line(x,y,x+3,y-2,'#4a3366');}
  const tongue=(k,len,w,ph)=>{const C=[];for(let i=0;i<=10;i++){const u=i/10,wv=Math.sin(u*5+t*PFA.TAU*2+ph)*1.4*u,px=-dy,py=dx;C.push(circ(cx+dx*(5+len*u)+px*(k+wv),cy+dy*(5+len*u)+py*(k+wv),w*(1-u*.85)));}return U(...C);};
  const L=[13,16,12,15,13,17,12,14][f];
  const T=[tongue(-4,L-3,3.2,0),tongue(0,L+2,4.6,1.7),tongue(3.8,L-4,3,3.1)];
  for(const tg of T)s.fill(tg,['#ffe066','#fb8500','#fb8500','#e63946','#a3202c'],{r:3,lift:-.15});
  for(const tg of T)s.fill(PFA.I(tg,circ(cx+dx*5,cy+dy*5,6.2)),['#fff8d0','#ffe066','#ffd43b'],{ol:0,r:2});
  s.fill(seg(cx+1,cy-6,cx+4,cy-11,.7),R.green.slice(1),{r:1});s.fill(PFA.ell(cx+6,cy-11,2.6,1.3),R.green,{r:1});
  s.fill(circ(cx,cy,7),R.red,{sph:[cx,cy,7]});s.p(cx-3,cy-4,'#ffffff');s.p(cx-4,cy-3,'#ffffff');s.p(cx-3,cy-3,'#ffb3b8');
  for(const ex of[cx-1,cx+3]){s.p(ex,cy-1,'#ffffff');s.p(ex+1,cy-1,'#ffffff');s.p(ex,cy,'#ffffff');s.p(ex+1,cy,K);s.line(ex-1,cy-3+(ex>cx?0:1),ex+1,cy-2-(ex>cx?1:0)+(ex>cx?0:0),K);}
  s.line(cx,cy+3,cx+3,cy+3,K);s.p(cx+3,cy+2,K);}),
 /* Knockout: a red boxing glove winds back and punches; a white and gold burst flashes where it lands */
 knock:AVP('#4a7fd0',8,95,'Knockout',(s,f,t)=>{const{ell,box,circ,poly,U,rot,R}=PFA,K=PFA.K,ox=[-1,-2,0,2,4,4,2,0][f];
  if(f>=3&&f<=5)for(const[y,l]of[[10,6],[16,8],[22,6]])s.line(1,y,1+l-(f===5?3:0),y,'#9fc4ff');
  const X=x=>x+ox;
  s.fill(box(X(6.5),17,3.6,6.8,1.2),R.cream,{r:2});s.line(X(4),11,X(4),23,'#b8a07c');
  for(const y of[13,17,21]){s.p(X(6),y,'#e63946');s.p(X(7),y+1,'#e63946');s.p(X(7),y,'#e63946');s.p(X(6),y+1,'#e63946');}
  s.fill(U(ell(X(17.5),17.5,8.4,7.6),ell(X(12),17.5,3,6.6)),R.red,{r:4});
  for(let y=11;y<=23;y++){const x=X(21)+Math.round(Math.sin((y-11)/12*Math.PI)*2.5);s.p(x,y,'#a3202c');}
  s.fill(rot(ell(X(16.5),10.6,6.2,2.6),X(16.5),10.6,-.08),R.red,{r:2});
  s.p(X(13),9,'#ffffff');s.p(X(14),9,'#ffffff');s.p(X(15),9,'#ffb3b8');s.p(X(11),14,'#ffb3b8');s.p(X(11),15,'#ffb3b8');
  if(f===4||f===5){const B=f===4?1:.75,pts=[];for(let i=0;i<16;i++){const a=i/16*PFA.TAU,r=(i%2?3.2:7)*B;pts.push([27.5+Math.cos(a)*r,16.5+Math.sin(a)*r]);}s.fill(poly(pts),['#ffffff','#fff8d0','#ffe066','#ffc61a'],{r:2});}
  if(f===6)for(const[x,y]of[[28,9],[30,22],[26,25]])s.twk(x,y,1);}),
 /* Trick Shot: a wooden slingshot pulls a cherry back, lets it fly off the top with a whoosh, and loads another */
 sling:AVP('#9fdcff',10,110,'Trick Shot',(s,f,t)=>{const{seg,circ,U,R}=PFA,K=PFA.K,py=[13,16,19,22,24,24,13,13,13,13][f],shake=f===5?1:0,loaded=f<6||f===9;
  s.fill(U(seg(16,30,16,20,2),seg(16,20,8.5,8,1.6),seg(16,20,23.5,8,1.6)),R.wood,{r:2});
  s.line(15,23,17,23,'#6e4420');s.line(15,25,17,25,'#6e4420');
  const band='#a3202c';
  if(loaded){const py2=f===9?12:py;s.line(8.5,8,16+shake-2,py2,band);s.line(23.5,8,16+shake+2,py2,band);}else{s.line(8.5,8,16,11,band);s.line(23.5,8,16,11,band);}
  s.fill(circ(8.5,7.5,1.7),R.wood,{r:1});s.fill(circ(23.5,7.5,1.7),R.wood,{r:1});
  const cherry=(x,y)=>{s.line(x+1,y-3,x+3,y-6,'#38862a');s.p(x+4,y-6,'#7bc950');s.fill(circ(x,y,3),R.red,{sph:[x,y,3]});s.p(x-1,y-1,'#ffffff');};
  if(f===9)cherry(16,9);else if(loaded)cherry(16+shake,py);
  if(f===6){cherry(16,3);for(const x of[13,16,19])s.line(x,9,x,14,'#ffffff');}
  if(f===7)for(const x of[14,18])s.line(x,1,x,6,'#ffffff');}),
 /* Phoenix: a fire bird beats its burning wings (raised, level, down and back), its crest and three tail plumes flicker and embers rise round it.
    Each feather runs dark red at the root to yellow at the tip */
 phoenix:AVP('#3a0d1a',8,110,'Phoenix',(s,f,t)=>{const{circ,ell,seg,U,rot,poly,R}=PFA,K=PFA.K,FG=['#fff8d0','#ffe066','#fb8500','#e63946','#a3202c'],
   W=[-1.0,-.68,-.25,.18,.4,.18,-.25,-.68][f],by=17+[1,1,0,0,-1,0,0,1][f];
  for(let k=0;k<7;k++){const u=(t+k/7)%1,x=3+k*4.3+Math.sin(u*6+k)*1.5,y=31-u*29;if(u<.8)s.p(x,y,u<.35?'#ffe066':'#fb8500');}
  const gr=(ax,ay,L)=>(x,y)=>{const d=Math.hypot(x-ax,y-ay)/L;return d<.3?4:d<.55?3:d<.75?2:d<.9?1:0;};
  for(let i=0;i<3;i++){const sw=Math.sin(t*PFA.TAU+i*2)*1.4,x0=16+(i-1)*1.6,x1=16+(i-1)*4.5+sw,y1=by+12,x2=x1-sw*1.4+(i-1)*1.5,y2=by+15.5;
   s.fill(U(seg(x0,by+4,x1,y1,1.9-Math.abs(i-1)*.4),seg(x1,y1,x2,y2,1.3),circ(x2,y2,1.2)),FG,{ix:gr(16,by+3,13.5)});}
  for(const sd of[-1,1]){const sx=16+sd*3.4,sy=by-2.5;
   for(let i=4;i>=0;i--){const a=W+(i-2)*.27,dx=sd*Math.cos(a),dy=Math.sin(a),L=[10,12.5,14,13,10.5][i],cx=sx+dx*L/2,cy=sy+dy*L/2;
    s.fill(rot(ell(cx,cy,L/2,2),cx,cy,Math.atan2(dy,dx)),FG,{ix:gr(sx,sy,L)});}
   const dx=sd*Math.cos(W),dy=Math.sin(W);s.fill(rot(ell(sx+dx*2.6,sy+dy*2.6,3.4,2.4),sx+dx*2.6,sy+dy*2.6,Math.atan2(dy,dx)),['#ffb347','#fb8500','#e63946','#a3202c','#5e0f1a'],{r:2});}
  s.fill(ell(16,by,4.6,6.4),['#ffb347','#fb8500','#e63946','#a3202c','#5e0f1a'],{r:3});s.fill(ell(16,by+1.2,2.5,4.4),['#fff8d0','#ffe066','#ffc61a'],{ol:0,r:2});
  const hy=by-8.5;for(let i=0;i<3;i++){const fl=[2,1,3,1,2,3,1,2][(f+i*3)%8],tx=12.5+i*3.5,ty=hy-6-fl+Math.abs(i-1);s.fill(U(seg(15+i,hy-2.5,tx,ty,1.1),circ(tx,ty,.9)),FG,{ix:gr(16,hy,8)});}
  s.fill(circ(16,hy,4.2),['#fff8d0','#ffe066','#ffb347','#fb8500','#c25400'],{r:2.5});
  s.fill(poly([[14.8,hy+1.4],[17.4,hy+1.4],[16.1,hy+4.2]]),R.gold,{r:1});
  const Hy=Math.round(hy);for(const ex of[13,18]){s.p(ex,Hy,K);s.p(ex+1,Hy,K);s.p(ex,Hy-1,K);s.p(ex+1,Hy-1,K);s.p(ex+(ex<16?0:1),Hy-1,'#ffffff');}
  s.line(12,Hy-3,14,Hy-2,K);s.line(20,Hy-3,18,Hy-2,K);}),
});
Object.assign(FMD,{
 /* Event Horizon (Singularity, Black Hole): a black band with a violet glow on its inner edge; a black hole sits on top in its bright ring,
    sparks orbit the frame and stars spiral in from the corners */
 void:FMQ(34,40,8,12,12,'Event Horizon',(s,f,t,G)=>{const{box,circ,ell,rot,D,I,R}=PFA,K=PFA.K,{cx,cy,Y0}=G,VI=['#ffffff','#e8d0ff','#b388eb','#6b3fb0','#3a1f66'];
  for(let k=0;k<4;k++){const u=((t+k/4)%1),a=k*PFA.TAU/4+PFA.TAU/8+u*2.2,r=21-u*13;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(u<.85)s.p(x,y,u<.5?'#ffffff':'#b388eb');}
  const B=s.fill(G.band(2.5),['#3a2a50','#241838','#160e24','#0c0816'],{r:2});
  for(const[x,y]of B){const d=PFA.box(cx,cy,9,9,2.5)(x+.5,y+.5);if(d<1)s.p(x,y,(x+y+f)%2?'#6b3fb0':'#4a2a7a');}
  for(let k=0;k<14;k++){const u=(t*(k%2?1:-1)*.5+k/14+1)%1,[x,y]=G.P(u,1.5);s.p(x,y,k%3===0?'#ffffff':k%3===1?'#d2b4ff':'#8a5ae0');}
  /* the black hole on top */
  const hy=Y0-5;s.fill(rot(ell(cx,hy,8.5,2.2),cx,hy,-.15),VI,{r:1.5,ix:(x,y)=>{const a=(Math.atan2(y-hy,x-cx)/PFA.TAU+1+t)%1;return a<.12?0:a<.3?1:a<.6?2:3;}});
  s.fill(circ(cx,hy,3.6),['#000000'],{ol:'#d2b4ff',flat:0});
  s.fill(I(rot(ell(cx,hy,8.5,2.2),cx,hy,-.15),PFA.box(cx,hy+1.6,9,1.6)),VI,{ol:0,r:1.5,ix:(x,y)=>{const a=(Math.atan2(y-hy,x-cx)/PFA.TAU+1+t)%1;return a<.12?0:a<.3?1:a<.6?2:3;}});
 }),
 /* Victory Laurel (winning runs, Juiced, Immortal): a thin gold band in a laurel wreath, a shine climbing its leaves; a red ribbon bow under it with fluttering tails,
    a star on top that turns and twinkles */
 laurel:FMQ(34,44,8,12,12,'Victory Laurel',(s,f,t,G)=>{const{box,circ,ell,rot,seg,poly,U,R}=PFA,K=PFA.K,{cx,cy,Y0,Y1}=G,LF=['#fff8d0','#ffe066','#ffc61a','#e09600','#9a5c00'];
  s.fill(G.band(2,2),R.gold,{r:2});
  /* leaves: two branches from the bow round both sides to the top */
  for(const sd of[-1,1])for(let i=0;i<9;i++){const u=i/8,a=Math.PI/2+sd*(.35+u*2.45),r=12.6,x=cx+Math.cos(a)*r*1.05,y=cy+Math.sin(a)*r*1.12,la=a+sd*1.9,sh=Math.abs(u-((t*1.25)%1.25))<.1;
   s.fill(rot(ell(x,y,2.6,1.2),x,y,la),sh?['#ffffff','#fff8d0','#ffe066','#ffc61a']:LF,{r:1});}
  /* the bow */
  const fl=Math.sin(t*PFA.TAU*2)*1;
  for(const sd of[-1,1]){s.fill(poly([[cx,Y1+4],[cx+sd*3,Y1+10+fl*sd],[cx+sd*5.5,Y1+9-fl*sd],[cx+sd*1.5,Y1+4]]),R.red,{r:1.5});s.fill(rot(ell(cx+sd*3.2,Y1+3.5,3,1.8),cx+sd*3.2,Y1+3.5,sd*.3),R.red,{r:1.5});}
  s.fill(circ(cx,Y1+3.6,1.6),R.red,{r:1});
  /* the star */
  const sa=t*PFA.TAU/5,P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*PFA.TAU/10+sa,r=i%2?2:4.4;P.push([cx+Math.cos(a)*r,Y0-6+Math.sin(a)*r*.95]);}
  s.fill(poly(P),LF,{r:1.5});if(f%6===0)s.twk(cx+5,Y0-9,2);
 }),
 /* Anansi's Web (the Collector): the band is a spider's web, three rings of silk crossed by twelve threads, anchored out to the corners, swaying a little;
    dew glints on it, a silk-wrapped catch hangs on the bottom right and a striped spider drops from the top on its thread and climbs back */
 web:FMQ(34,44,8,16,12,"Anansi's Web",(s,f,t,G)=>{const{box,circ,ell,seg,U,R}=PFA,K=PFA.K,{cx,cy,X0,X1,Y0,Y1}=G,SL='#ffffff',SD='#b8c0d4',SH='#3a2a50',bsd=PFA.box(cx,cy,9,9,2.5);
  const silk=(x,y,c)=>{if(!s.g(x,y+1))s.p(x,y+1,SH);s.p(x,y,c);};
  for(let y=0;y<44;y++)for(let x=0;x<34;x++){const d=bsd(x+.5,y+.5);if(d>-1&&d<=0)s.p(x,y,K);}
  for(const[a,b,c,d2]of[[X0-3,Y0-3,1,1],[X1+3,Y0-3,32,1],[X0-3,Y1+3,1,42],[X1+3,Y1+3,32,42]])s.line(a,b,c,d2,SD);
  for(let k=0;k<12;k++){const u=k/12+1/24,[a,b]=G.P(u,0),[c,d2]=G.P(u,4.2);s.line(a,b,c,d2,SD);}
  for(const r of[.8,2,3.3])for(let y=0;y<44;y++)for(let x=0;x<34;x++){const u=G.ang(x+.5,y+.5),d=bsd(x+.5,y+.5)-Math.sin(u*PFA.TAU*6+t*PFA.TAU)*.25;if(Math.abs(d-r)<.5)silk(x,y,r===2?SL:SD);}
  for(const[u,ph]of[[.08,0],[.3,4],[.55,8],[.8,2]]){const[x,y]=G.P(u,2);if((f+ph)%12<2)s.twk(x,y,2,'#ffffff','#9fe0ff');else s.p(x,y,'#bfe8ff');}
  /* the catch */
  const[wx,wy]=G.P(.45,3.6);s.fill(ell(wx,wy+1.5,1.6,2.4),['#ffffff','#e4e8f0','#c0c6d4','#8a92a8'],{r:1});s.line(wx-1,wy+.5,wx+1,wy+1.5,'#a8b0c4');s.line(wx-1,wy+2,wx+1,wy+3,'#a8b0c4');
  /* the spider */
  const dy=Math.round(2.5-Math.cos(t*PFA.TAU)*2.5),sy=5+dy;s.line(cx,0,cx,sy-1,SL);
  const kick=f%2;for(const sd of[-1,1])for(let l=0;l<4;l++){const lx=cx+sd*2,ly=sy+l*1.4,kx=lx+sd*3,ky=ly+(l-1.5)*1.6-1+(l%2?kick:-kick)*.6;s.line(lx,ly,kx,ky,'#c25400');s.line(kx,ky,kx+sd,ky+2,'#c25400');}
  s.fill(ell(cx,sy+3.4,2.6,3.2),['#ffd08a','#fb8500','#c25400','#7a3000'],{r:1.5});for(const yy of[2,4,6])s.line(cx-1,sy+yy,cx+1,sy+yy,'#2a1a3a');
  s.fill(circ(cx,sy,1.9),['#8a6a9a','#5a3f6e','#3e2a52'],{r:1});s.p(cx-1,sy,'#ff5a64');s.p(cx+1,sy,'#ff5a64');s.p(cx,sy-1,'#ffe066');
 }),
 /* Overripe (Compost, Rotten Egg, the Rot): a squashy band of fruit gone soft, brown and speckled, with mould on it; juice runs down both sides and drips,
    and a fruit fly loops round the top */
 rot:FMQ(32,42,7,12,12,'Overripe',(s,f,t,G)=>{const{box,circ,ell,seg,U,R}=PFA,K=PFA.K,{cx,cy,X0,X1,Y0,Y1}=G,RT=['#f8f2a8','#e0d470','#b8a840','#807224','#4a4410'],
   wob=(x,y)=>Math.sin(x*1.3+y*.7)*.7+Math.sin(x*.4-y*1.1)*.6;
  const bd=(x,y)=>G.band(2,3)(x,y)-wob(x,y)*(PFA.box(cx,cy,9,9,2)(x,y)>1.5?1:0);
  /* juice drips down the sides */
  for(const[x,ph]of[[X0-2,0],[X1+3,6],[cx+4,3]]){const k=(f+ph)%12,len=k<7?k*.7:5,y0=x===cx+4?Y1+3:cy+2;s.fill(U(seg(x,y0,x,y0+len,.8),circ(x,y0+len,1.1)),['#e8f0a0','#c8d860','#98b030','#607a18'],{r:1});
   if(k>=7){const dy=(k-7)*2.6;s.fill(circ(x,y0+7+dy,.9),['#e8f0a0','#c8d860','#98b030'],{r:1});}}
  const B=s.fill(bd,RT,{r:2,lift:.12});
  for(const[x,y]of B){const h=PFA.h(x,y),h2=PFA.h(Math.floor(x/2),Math.floor(y/2)+40);if(h2<.42)s.p(x,y,h<.45?'#5a3610':'#8a5a1c');else if(h<.07)s.p(x,y,'#5a3610');}
  for(const[x,y]of[[X0-2,Y0+3],[X1+2,Y0+12],[cx-6,Y1+2]]){for(const[a,b]of[[0,0],[1,0],[0,1],[-1,0],[0,-1],[1,1]])s.p(x+a,y+b,(a+b+f)%2?'#d8f0c8':'#a8c898');}
  /* the fruit fly: a little loop round the top right */
  const a=t*PFA.TAU,fx=Math.round(X1-1+Math.cos(a)*6),fy=Math.round(Y0-5+Math.sin(a*2)*2.2);
  const wu=f%2;s.fill(ell(fx+.5,fy-1.5-wu*.5,1.6,1.2),['#ffffff','#e4f4ff','#bfe2ff'],{r:1,ol:'#6a7a9a'});
  s.fill(ell(fx+1,fy+.5,1.8,1.2),['#c87a3a','#8a4a1a','#5a2a10'],{r:1});s.p(fx-1,fy,'#ff3a3a');s.p(fx-1,fy+1,'#c01a1a');
 }),
 /* Thunderhead (Stormcaller, Spark Plug, the Storm): a storm cloud crowns a slate band; lightning forks from it down the side, an electric spark races round the band,
    and rain slants past behind */
 storm:FMQ(34,44,8,16,12,'Thunderhead',(s,f,t,G)=>{const{box,circ,U,poly,R}=PFA,K=PFA.K,{cx,cy,X0,X1,Y0,Y1}=G,fl=f===3||f===4||f===9,CL=fl?['#ffffff','#e4ecf8','#c0cce0','#8f9ab4','#5f6880']:['#c0cce0','#8f9ab4','#5f6880','#3e4560','#262a40'];
  for(let k=0;k<12;k++){const u=(t*2+k/12)%1,x=1+((k*7)%33)-u*4,y=u*44;s.line(x,y,x-1,y+2,'#7a9ac8');}
  s.fill(G.band(2),['#9aa8c0','#6a7894','#4a5670','#303a50','#1c2234'],{r:2});
  const L=s.cells(G.band(2));for(const[x,y]of L){const u=G.ang(x+.5,y+.5),d=Math.abs(((u-t)%1+1)%1);if(d<.04||d>.98)s.p(x,y,'#ffffff');else if(d<.08)s.p(x,y,'#9fe0ff');}
  if(fl){const B=[[cx+6,Y0-3],[cx+9,Y0+2],[cx+7,Y0+3],[X1+4,Y0+9],[X1+2,Y0+10],[X1+5,Y0+16]];for(let i=0;i<B.length-1;i++)s.line(B[i][0],B[i][1],B[i+1][0],B[i+1][1],f===4?'#9fe0ff':'#ffffff');for(const[x,y]of B)s.p(x+1,y,'#ffe066');}
  s.fill(U(circ(cx-6,Y0-5,4),circ(cx,Y0-8,5.6),circ(cx+6,Y0-6,4.6),circ(cx+10,Y0-3.5,3),circ(cx-10,Y0-3.5,3),PFA.box(cx,Y0-3,11,2.4,2)),CL,{r:3});
  if(f===9)s.twk(cx-8,Y0+1,2,'#ffffff','#9fe0ff');
 }),
 /* Hellfire: a charred iron frame with cracks of cursed fire that pulse in turn round the loop, a crown of purple hellfire on top (five tongues that rise and fall
    on their own beats, bits of flame breaking off and rising), two curled ivory horns on the top corners and a skull on the bottom whose eyes burn. 12 frames */
 hell:{W:32,H:44,X0:7,Y0:16,F:12,d(px,f){const{K,TAU,h}=FMK,X0=7,Y0=16,CX=X0+9,t=f/12,sd=FMK.rr(X0,Y0,2),an=FMK.ang(X0,Y0),li=FMK.lit(X0,Y0),
   IR=['#6e6088','#4a3c62','#2e2342','#1a1229'],FI=['#fff0ff','#e4b8ff','#b070ff','#7a2fd0','#4a1490','#2a0a3d'];
  /* the band: charred iron lit from the upper left, flecks of soot, six cracks that glow in turn */
  const CRK=[.07,.22,.39,.56,.72,.89];
  for(let y=0;y<44;y++)for(let x=0;x<32;x++){const d=sd(x,y);if(d<=-1||d>3)continue;const b=an(x,y),l=li(x,y);
   if(d>2){px(x,y,K);continue;}
   let s=d>1?(l>.3?0:l<-.3?2:1):d>0?(l>.3?1:l<-.3?3:2):(l>.3?3:l<-.3?1:2);if(d>0&&h(Math.floor(b*80),Math.floor(d))>.85)s=Math.min(3,s+1);px(x,y,IR[s]);
   CRK.forEach((c,i)=>{const o=(b-c)*80,z=d>1?1:d>0?0:-1;if(Math.abs(o-z)<.5){const g=.5+.5*Math.sin(TAU*(t-i/6));px(x,y,g>.7?FI[1]:g>.35?FI[2]:FI[3]);}});}
  /* the fire: one shape made of five tongues on a bed of flame, shaded from the edge in (dark purple rim, violet, lilac, a white heart low down), with its own dark outline */
  const base=Y0-4,T=[[X0+1,5,.0],[X0+5,7,.35],[X0+9,9,.7],[X0+13,7,.15],[X0+17,5,.55]],tip=[];
  const fire=(x,y)=>{const u=base-y;if(u<0)return y<=base+1;if(u<=1&&x>=X0-1&&x<=X0+18)return 1;
   for(let k=0;k<5;k++){const[c,m,p]=T[k],H=m+1.6*Math.sin(TAU*(t*2+p))+.8*Math.sin(TAU*(t+p*1.7)),q=u/H;if(q>1)continue;
    const w=1.9*Math.pow(1-q,.8)+.3,cx=c+Math.sin(TAU*(t+k*.2))*q*q*1.6;if(Math.abs(x+.5-cx)<=w)return 1;}return 0;};
  const S=FMK.set();for(let y=2;y<=base;y++)for(let x=X0-2;x<=X0+19;x++)if(fire(x,y))S.add(x,y,0);
  /* bits that break off the tips and rise for three frames */
  for(let k=0;k<5;k++){const a=(f+k*5)%6;if(a>2)continue;const[c,m]=T[k],y=base-Math.round(m+2+a*1.5),x=Math.round(c+(k-2)*.3*a);if(y<2)continue;S.add(x,y,0);if(a<2)S.add(x,y+1,0);}
  const isF=(x,y)=>S.has(x,y)||y>base&&x>=X0-1&&x<=X0+18;
  for(const k of S.S.keys()){const[x,y]=k.split(',').map(Number);let e=3;
   for(let r=2;r>=1;r--)for(const[a,c]of[[r,0],[-r,0],[0,r],[0,-r]])if(!isF(x+a,y+c))e=Math.min(e,r);
   const u=base-y;S.S.set(k,e===1?FI[3]:e===2?FI[2]:u>=1&&u<=3&&Math.abs(x+.5-CX)<2.5?FI[0]:FI[1]);}
  for(const k of S.S.keys()){const[x,y]=k.split(',').map(Number);for(const[a,c]of[[1,0],[-1,0],[0,-1]])if(!S.has(x+a,y+c)&&(y+c<=base))px(x+a,y+c,FI[5]);}
  for(const[k,c]of S.S){const[x,y]=k.split(',').map(Number);px(x,y,c);}
  /* two embers drifting up */
  for(let k=0;k<3;k++){const u=(t*2+k/3)%1,x=Math.round(X0+3+k*6+Math.sin(TAU*(u+k*.3))*1.5),y=Math.round(base-11-u*3);if(y>=1)px(x,y,u<.5?FI[1]:FI[3]);}
  /* curled horns on the top corners: ivory, lit on the outside, darker at the root */
  const HN=['.kk....','kwak...','kwak...','.kwak..','.kwaak.','..kwaak','..kaabk','...kbbk','....kk.'],HL={k:K,w:'#fffaf0',a:'#e8dcc8',b:'#a89a86'};
  FMK.spr(px,X0-4,Y0-11,HN,HL);FMK.spr(px,X0+15,Y0-11,HN,HL,1);
  /* the skull on the bottom, eyes burning */
  const e=[FI[0],FI[1],FI[2],FI[1]][f%4],SK={k:K,w:'#efe6d6',W:'#c4b8a6',E:e,e:FI[3],T:'#ffffff'};
  FMK.spr(px,CX-5,Y0+18,['..kkkkk..','.kwwwwwk.','kwwwwwwWk','kwEekEewk','kweekeeWk','.kwWkWwk.','..kwwwk..','..kTkTk..','...kkk...'],SK);
 }},
 /* Cold Snap: a frame cut from ice (lit from the upper left, facets, a glint that sweeps across it), a cap of snow on top that droops over the corners with
    two sparkles that twinkle in turn, icicles hanging off the bottom with a drop that forms on the longest and falls, snowflakes drifting down both sides. 12 frames */
 frost:{W:32,H:44,X0:7,Y0:10,F:12,d(px,f){const{K,TAU,h}=FMK,X0=7,Y0=10,CX=X0+9,t=f/12,sd=FMK.rr(X0,Y0,2.5),an=FMK.ang(X0,Y0),li=FMK.lit(X0,Y0),
   IC=['#ffffff','#d8f3ff','#a6dcf5','#6db7e0','#3a7fb4','#24507e'],SN=['#ffffff','#eef8ff','#c8e6f8','#93c6e6'];
  /* the band: ice lit from the upper left, darker on the inner bevel, faint diagonal facets, a glint sweeping across in frames 0 to 6 */
  const gl=f<7?f*7-6:-99;
  for(let y=0;y<44;y++)for(let x=0;x<32;x++){const d=sd(x,y);if(d<=-1||d>3)continue;const l=li(x,y);
   if(d>2){px(x,y,K);continue;}
   let s=d>1?(l>.3?1:l<-.3?3:2):d>0?(l>.3?2:l<-.3?4:3):(l>.3?4:l<-.3?2:3);
   if(d>0&&((x+y)%9===0||(x+y)%9===1&&l>.2))s=Math.max(0,s-1);
   const g=x-X0+(y-Y0)-gl;if(d>-.2&&g>=0&&g<2)s=g<1?0:Math.max(0,s-2);
   px(x,y,IC[s]);}
  /* the snow cap: a lumpy slab sitting on the top edge, overhanging both corners and rounded down over them, three drips hanging over the band's top face,
     white on top, shading to blue underneath */
  const L0=X0-4,HG=[1,2,3,3,3,2,2,3,4,4,4,3,3,2,2,3,3,4,4,4,3,3,3,2,2,1],DR=[2,1,0,0,0,0,1,2,1,0,0,0,0,0,0,0,0,0,0,1,2,2,1,0,1,2],S=FMK.set();
  HG.forEach((g,i)=>{const x=L0+i,t0=Y0-4-g,b0=Y0-3+DR[i];for(let y=t0;y<=b0;y++){const e=y-t0,r=b0-y,dip=i>0&&i<25&&g<HG[i-1]&&g<HG[i+1];
   S.add(x,y,r===0?SN[3]:r===1&&DR[i]>1?SN[2]:e===0?(dip?SN[1]:SN[0]):e===1?SN[0]:SN[1]);}});
  for(const k of S.S.keys()){const[x,y]=k.split(',').map(Number);for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]])if(!S.has(x+a,y+c)&&(sd(x+a,y+c)>3||c===1&&DR[x-L0]>0))px(x+a,y+c,K);}
  for(const[k,c]of S.S){const[x,y]=k.split(',').map(Number);px(x,y,c);}
  /* two sparkles on the snow, twinkling in turn */
  const sp=(x,y,a)=>{if(a===1){px(x,y,'#fff');return;}px(x,y,'#fff');px(x-1,y,IC[1]);px(x+1,y,IC[1]);px(x,y-1,IC[1]);px(x,y+1,IC[1]);if(a===2){px(x-2,y,IC[2]);px(x+2,y,IC[2]);px(x,y-2,IC[2]);}};
  const a1=[1,2,3,2,1,0,0,0,0,0,0,0][f],a2=[0,0,0,0,0,0,1,2,3,2,1,0][f];
  if(a1)sp(X0+2,Y0-7,a1===3?2:a1===2?3:1);if(a2)sp(X0+14,Y0-7,a2===3?2:a2===2?3:1);
  /* icicles off the bottom: wide at the root, a white streak down the lit side */
  const ICL=[[X0+2,4],[X0+6,6],[X0+11,3],[X0+15,5]],bot=Y0+20,I=FMK.set();
  for(const[x,L]of ICL)for(let u=0;u<L;u++){if(u<Math.ceil(L*.45)){I.add(x-1,bot+u,IC[u?1:2]);I.add(x,bot+u,IC[2]);I.add(x+1,bot+u,IC[4]);}else I.add(x,bot+u,u===L-1?IC[3]:IC[1]);}
  for(const k of I.S.keys()){const[x,y]=k.split(',').map(Number);for(const[a,c]of[[1,0],[-1,0],[0,1]])if(!I.has(x+a,y+c)&&sd(x+a,y+c)>2.5)px(x+a,y+c,K);}
  for(const[k,c]of I.S){const[x,y]=k.split(',').map(Number);px(x,y,c);}
  /* the drop on the longest icicle: swells at the tip, falls, gone */
  const dx=X0+6,dt=bot+6;
  if(f>=3&&f<=6){px(dx,dt,IC[f<5?2:1]);if(f>=5){px(dx,dt+1,IC[1]);px(dx-1,dt+1,K);px(dx+1,dt+1,K);px(dx,dt+2,K);}else px(dx,dt+1,K);}
  else if(f>=7&&f<=8){const y=dt+(f-6)*2;px(dx,y,IC[0]);px(dx,y+1,IC[2]);px(dx,y-1,K);px(dx-1,y,K);px(dx+1,y,K);px(dx-1,y+1,K);px(dx+1,y+1,K);px(dx,y+2,K);}
  /* snowflakes drifting down both sides, each a twelve-cell fall that loops, a dot at each end and a cross in the middle */
  const FL=[[2,Y0-1,0],[2,Y0+15,.5],[29,Y0+4,.3],[29,Y0+19,.8]];
  FL.forEach(([x0,y0,p],k)=>{const u=(t+p)%1,y=y0+Math.floor(u*12),x=x0;if(y<1||y>42)return;
   if(u<.17||u>.83)px(x,y,u<.17?IC[2]:IC[1]);else{px(x,y,'#fff');px(x-1,y,IC[1]);px(x+1,y,IC[1]);px(x,y-1,IC[1]);px(x,y+1,IC[1]);}});
 }},
 /* Kraken's Grip: a brass porthole frame with rivets, a purple tentacle that comes up from behind the bottom left corner, wraps along the bottom and up the right side
    with a ripple running down it, and curls its tip over the top right corner; a smaller tip peeks over the top left and waves; bubbles rise up the left side. 12 frames */
 krak:{W:36,H:42,X0:8,Y0:12,F:12,d(px,f){const{K,TAU,h}=FMK,X0=8,Y0=12,CX=X0+9,CY=Y0+9,t=f/12,R=5,sd=FMK.rr(X0,Y0,R),li=FMK.lit(X0,Y0),
   BR=['#fff1b0','#f2c94c','#c8952a','#8a5a1a','#5a3510'],TE=['#efc6ff','#c88ae8','#9a52cc','#64289a'],SU=['#ffe0f0','#e8a0c8'];
  /* a point on the loop at fraction u (0 the top centre, clockwise), d cells out from the picture's edge */
  const pt=(u,d)=>{const a=9+d,r=R+d,sl=9-R,A=Math.PI/2*r,L=8*sl+4*A;let q=((u%1)+1)%1*L;const seg=[[sl,0],[A,1],[2*sl,2],[A,3],[2*sl,4],[A,5],[2*sl,6],[A,7],[sl,8]];
   for(const[l,i]of seg){if(q<=l||i===8){const f=l?q/l:0;let x,y;
    if(i===0){x=f*sl;y=-a;}else if(i===8){x=-sl+f*sl;y=-a;}else if(i%2===0){const k=i/2;const v=-sl+f*2*sl;[x,y]=[[a,v],[-v,a],[-a,-v]][k-1];}
    else{const c=[[sl,-sl],[sl,sl],[-sl,sl],[-sl,-sl]][(i-1)/2],th=-Math.PI/2+(i-1)/2*Math.PI/2+f*Math.PI/2;x=c[0]+r*Math.cos(th);y=c[1]+r*Math.sin(th);}
    return[CX+x,CY+y];}q-=l;}};
  /* the small tip over the top left, drawn first so the band hides its root: rises, hooks, sinks back */
  const TP=[null,["..kk..",".kbbk.",".kbck.",".kbck."],["..kk..",".kbbk.",".kbcbk","..kkbk","..kbck","..kbck"],[".kkk..","kbbbk.","kbkcbk",".k.kbk","...kbk","...kbk","..kbck","..kbck"]][[0,1,2,3,3,3,3,2,1,0,0,0][f]];
  if(TP)FMK.spr(px,X0+1,Y0-TP.length,TP,{k:K,a:TE[0],b:TE[1],c:TE[2]});
  /* the band: brass lit from the upper left, a dark inner bevel, a rivet every twelfth of the loop */
  for(let y=0;y<42;y++)for(let x=0;x<36;x++){const d=sd(x,y);if(d<=-1||d>3)continue;const l=li(x,y);
   if(d>2){px(x,y,K);continue;}
   px(x,y,BR[d>1?(l>.3?1:l<-.3?3:2):d>0?(l>.3?2:l<-.3?3:2):(l>.3?4:l<-.3?2:3)]);}
  for(let k=0;k<12;k++){const[x,y]=pt(k/12+1/24,1.3).map(Math.floor);px(x,y,BR[0]);px(x+1,y+1,BR[4]);}
  /* the arm: samples along a path lying on the band (the bottom and the right side), fat at the root where it comes up out of the deep past the bottom left corner,
     a bulge running along it; each cell takes the nearest sample in reach, shaded across the arm (light on the outer side, dark on the inner) */
  const SM=[];
  for(let i=0;i<=110;i++){const s=i/110,u=.655-s*.455,d=1.5+(s<.12?Math.pow((.12-s)/.12,1.4)*1.3:0)+(s>.82?(s-.82)/.18*1.2:0),w=(2.1*(1-s)+1.55)*(1+.22*Math.sin(TAU*(s*2.5-t)));
   const[x,y]=pt(u,d);SM.push([x,y,w,s]);}
  const S=FMK.set();
  for(let y=0;y<42;y++)for(let x=0;x<36;x++){if(sd(x,y)<-.5)continue;let best=null,bd=9;for(const sm of SM){const dd=Math.hypot(x+.5-sm[0],y+.5-sm[1]);if(dd<sm[2]&&dd<bd){bd=dd;best=sm;}}
   if(!best)continue;const ox=x+.5-CX,oy=y+.5-CY,sv=((x+.5-best[0])*ox+(y+.5-best[1])*oy)/(Math.hypot(ox,oy)||1)/best[2];
   S.add(x,y,best[3]<.06?(sv>.3?TE[2]:TE[3]):sv>.74?TE[0]:sv<-.5?TE[3]:sv<-.05?TE[2]:TE[1]);}
  /* suckers: a row of pale dots along the inner half, bigger near the root */
  for(let i=12;i<104;i+=9){const sm=SM[i],ox=sm[0]-CX,oy=sm[1]-CY,n=Math.hypot(ox,oy),r=sm[2]*.42,x=Math.floor(sm[0]-ox/n*r),y=Math.floor(sm[1]-oy/n*r);
   if(S.has(x,y)){S.add(x,y,SU[0]);if(i<50){const nx=Math.abs(ox)>Math.abs(oy)?0:1;if(S.has(x+nx,y+1-nx))S.add(x+nx,y+1-nx,SU[1]);}}}
  /* the tip leaves the band above the right side and curls over the top right corner: tight, easing open, tight again */
  const CU=[["..kkkk..",".kbbbbk.","kbckkcbk","kbk..kbk","kck.kbk.","kbck.kk.",".kbck...",".kbbck..","..kbbck."],
   ["...kkk..","..kbbbk.",".kbckcbk",".kbk.kbk",".kck..kk","kbck....","kbck....",".kbck...","..kbbck."],
   ["........","..kkkk..",".kbbbbk.","kbckkcbk","kbk.kbk.","kcbk.k..",".kbck...",".kbbck..","..kbbck."]][[0,0,0,2,2,1,1,1,2,2,0,0][f]];
  const CL={k:K,a:TE[0],b:TE[1],c:TE[2],d:TE[3]},[ex,ey]=pt(.2,2.7);
  for(const k of S.S.keys()){const[x,y]=k.split(',').map(Number);for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]])if(!S.has(x+a,y+c)&&sd(x+a,y+c)>-.5)px(x+a,y+c,K);}
  for(const[k,c]of S.S){const[x,y]=k.split(',').map(Number);px(x,y,c);}
  CU.forEach((r,y)=>{for(let x=0;x<8;x++){const c=r[7-x],X=Math.floor(ex)-2+x,Y=Math.floor(ey)-8+y;if(c!=='.'&&sd(X,Y)>-.5)px(X,Y,CL[c]);}});
  /* bubbles rising up the left side, wobbling, each popping at the top */
  for(let k=0;k<3;k++){const u=(t+k/3)%1,y=Math.round(Y0+16-u*15),x=X0-6+(Math.sin(TAU*(u*1.5+k*.4))>0?1:0),big=k!==1;
   if(u>.92){px(x,y,'#bff0ff');px(x-1,y-1,'#bff0ff');px(x+1,y-1,'#bff0ff');continue;}
   if(big){px(x,y-1,K);px(x+1,y-1,K);px(x-1,y,K);px(x+2,y,K);px(x-1,y+1,K);px(x+2,y+1,K);px(x,y+2,K);px(x+1,y+2,K);px(x,y,'#ffffff');px(x+1,y,'#7fd8ff');px(x,y+1,'#7fd8ff');px(x+1,y+1,'#4aa8e0');}
   else{px(x,y,'#bff0ff');px(x,y-1,K);px(x-1,y,K);px(x+1,y,K);px(x,y+1,K);}}
 }},
});
