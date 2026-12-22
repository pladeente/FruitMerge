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
