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
