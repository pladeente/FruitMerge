/* splash8.js (v1.282): the scenes of batch 6 (DESIGN.md "Batch 6 of the 64 ideas"). On the jar rim, solid: Rainy Day Fund, Antiques Fair, First Pancake, Lemonade. Small bits out of the merge: Golden Delicious.
   SP8 = their poses, made with the kit of splash2.js. Loads after splash7.js. */
const SP8=(()=>{const{Z,S,L,F,T,C}=SP2,K=NBK,I=(G,i,j,c)=>K.put(G,i,j,c),gold=SP6.C6.gold,
 iron=['#16122a','#2c2646','#4a4268','#746c94','#a8a2c4'],enam=['#0e3a48','#1a6272','#2f97a4','#74cbc8','#cdf4e8'],lem=['#8a5a00','#d89a08','#ffd21e','#ffe968','#fffbd0'],glas=['#7fb4d0','#a8d8ec','#d2f0fa','#ffffff'],bat=['#8a4a14','#c87a24','#eda63e','#ffcf6e','#fff0b0'],lin=['#a89ab8','#d8cee0','#f6f0fa','#ffffff'];
 const bits={},g=(k,r,P,ol)=>bits[k]||(bits[k]=Z('s8'+k,24,24,G=>{K.part(G,()=>r.forEach((q,j)=>[...q].forEach((z,i)=>z!=='.'&&I(G,i-(q.length>>1),j-(r.length>>1),P[z]))),ol?{ol}:undefined);}));
 return{
 /* the savings jar under its umbrella: n = how full (0 to 6), d = the umbrella dips by this many cells as a coin lands */
 rainy:(n,d)=>Z('rn'+n+','+d,110,120,G=>{
  /* the umbrella's pole, planted behind the jar, its hooked handle at the foot */
  K.part(G,()=>L(G,15,-3,1.3,15,-33+d,1.3,C.wood));K.part(G,()=>K.chain(G,[[15,-12,1.5],[15.2,-5,1.5],[16.6,-2,1.5],[19.4,-1.4,1.5],[22.4,-2.4,1.5],[23.6,-5,1.5],[23.6,-7.6,1.5]],(i,j,s,q)=>K.shade(C.red,.72-.4*q,i,j,.1)));
  /* the jar: glass, a heap of coins, a cork lid with a slot */
  K.part(G,()=>K.poly(G,[[-15,-2],[-15.6,-18],[-12,-22],[8,-22],[11.6,-18],[11,-2],[9,0],[-13,0]],(i,j,u)=>K.shade(glas,.62-.35*u,i,j,.12)),{ol:'#3a5a80'});
  const hp=[0,4,7,10,13,16,19][n];if(n)for(let q=0,y=-1;y>-hp;y-=3,q++)for(let k=0;k<5;k++){const x=-10.6+k*4.3+(q&1?1.4:0);if(x>7.6||y-3<-hp&&(k===0||k===4))continue;K.part(G,()=>K.ell(G,x,y-1,2.7,1.8,(i,j,u,v)=>Math.abs(u)<.3&&Math.abs(v)<.5?gold[1]:K.shade(gold,.98-.35*u-.3*v,i,j,.2)),{ol:gold[0]});}
  for(let j=-17;j<=-4;j++)if(j%7)I(G,-13,j,'#ffffff');for(let j=-16;j<=-12;j++)I(G,-11,j,'#ffffff');for(let j=-15;j<=-5;j+=1)if(j%4)I(G,9,j,'#a8d8ec');
  K.part(G,()=>K.rect(G,-13,-26,22,4,(i,j,w)=>K.shade(C.wood,1.05-.55*i/w-.12*j,i,j,.35)));K.rect(G,-5,-26,7,1,C.wood[0]);
  /* the canopy: five panels, scalloped at the hem */
  const y0=-31+d;K.part(G,()=>{for(let i=-22;i<=30;i++){const x=(i+.5-4)/26.5;if(Math.abs(x)>=1)continue;const h=Math.sqrt(1-x*x)*14,s=((i+22)%11-5)/5.5,b=Math.round((1-s*s)*-2.6);for(let j=Math.round(-h);j<=2+b+1;j++){const p=Math.floor((x*1.04+1)*2.5),e=Math.abs(((x*1.04+1)*2.5)%1-.0)<.07;I(G,i,y0+j,e?C.blue[0]:K.shade(p&1?lin:C.blue,1.02-.3*(x+1)-.034*(j+h),i,j,.2));}}},{ol:'#141c40'});
  K.part(G,()=>L(G,4,y0-14,1,4,y0-16,1,C.wood));}),
 /* the stall: a table with a cloth, a mantel clock (p = its pendulum -1, 0, 1), a vase and an old lamp. t = the price tag's swing, w = what is written on it */
 stall:(p,t,w)=>Z('at'+p+','+t+','+w,120,110,G=>{const oak=['#2c1420','#54281c','#8a4a22','#bd7832','#e8ae5c'],por=['#26408a','#7e9ede','#d8e4fa','#f8fbff','#ffffff'];
  for(const x of[-22,20])K.part(G,()=>K.rect(G,x,-14,3,14,(i,j,q)=>K.shade(C.wood,.9-.6*i/q,i,j,.2)));
  K.part(G,()=>{for(let i=-27;i<=27;i++){const f=Math.abs((i+27)%9-4),e=-4+(f<1?1:f>3?-2:0);for(let j=-19;j<=e;j++)I(G,i,j,j===e?C.brass[3]:j===e-1?C.brass[1]:K.shade(C.plum,.92-.42*(i+27)/54-(f>3?.24:f<2?-.08:0)-.008*(j+19),i,j,.15));}});
  K.part(G,()=>K.rect(G,-29,-22,59,3,(i,j,q)=>K.shade(C.wood,1.05-.5*i/q-.16*j,i,j,.2)));
  /* the clock */
  K.part(G,()=>K.rect(G,-26,-25,20,3,(i,j,q)=>K.shade(oak,1-.55*i/q-.12*j,i,j,.2)));
  K.part(G,()=>K.poly(G,[[-24,-25],[-24,-38],[-22,-43],[-18,-46],[-14,-46],[-10,-43],[-8,-38],[-8,-25]],(i,j,u,v)=>K.shade(oak,1.02-.6*u-.2*v,i,j,.3)));
  K.part(G,()=>K.ell(G,-16,-38,6,6,(i,j,u,v)=>Math.hypot(u,v)>.76?C.brass[u+v<0?3:1]:'#fff8e6'),{ol:oak[0]});for(const[a,b]of[[0,-4],[3,0],[0,3],[-4,0]])I(G,-16+a,-38+b,oak[0]);for(const[a,b]of[[0,0],[0,-1],[0,-2],[-1,0],[-2,-1]])I(G,-16+a,-38+b,oak[0]);
  K.part(G,()=>K.rect(G,-20,-31,9,6,'#1c0f1c'),{ol:oak[0]});for(let j=0;j<4;j++)I(G,-16+Math.round(p*j*.5),-31+j,C.brass[2]);K.rect(G,-17+p*2,-28,3,2,(i,j)=>C.brass[j?2:4]);
  /* the porcelain vase */
  K.part(G,()=>K.poly(G,[[-1,-23],[-3,-26],[-4,-31],[-3,-35],[0,-38],[-1,-41],[-2,-43],[8,-43],[7,-41],[6,-38],[9,-35],[10,-31],[9,-26],[7,-23]],(i,j,u,v)=>j===-25||j===-37||(j===-41)?por[0]:K.shade(por.slice(1),1.05-.6*u-.1*v,i,j,.15)),{ol:'#1c2c60'});
  for(const[i,j]of[[2,-34],[1,-33],[3,-33],[4,-32],[0,-32],[2,-32],[2,-31],[1,-30],[3,-30],[5,-30],[6,-31],[-1,-30],[2,-29],[6,-34],[-1,-34],[5,-28],[0,-28]])I(G,i,j,'#3a5ac8');
  /* the lamp, its green glass shade */
  K.part(G,()=>K.rect(G,16,-24,9,2,C.brass[2]));K.part(G,()=>L(G,20.5,-24,1.4,20.5,-34,1.2,C.brass));K.part(G,()=>K.poly(G,[[17,-43],[24,-43],[29,-34],[12,-34]],(i,j,u,v)=>(i+j*(i<20?1:-1)*.4+90)%5<1?C.grn[1]:v>.86?C.brass[3]:K.shade(C.grn,1.08-.5*u-.2*v,i,j,.2)));K.part(G,()=>K.ell(G,20.5,-44.4,1.5,1.3,S(C.brass)));
  /* the tag hangs from the table's edge on its string */
  const x=t*2,W=Math.max(1,String(w).length)*8+15,tx=Math.round(-W/2)+x-1;K.line(G,0,-19,x,-17,'#fff2d8');K.part(G,()=>K.poly(G,[[tx,-3],[tx,-13],[tx+3,-16],[tx+W-3,-16],[tx+W,-13],[tx+W,-3]],(i,j,u,v)=>K.shade(['#c89a50','#f0d090','#fff2c8','#ffffff'],1.05-.35*u-.25*v,i,j,.1)),{ol:'#5a2a10'});K.part(G,()=>K.ell(G,tx+6.5,-9,3.4,3.8,(i,j,u,v)=>Math.abs(u)<.28&&Math.abs(v)<.5?gold[1]:K.shade(gold,1-.35*u-.35*v,i,j,.1)),{ol:gold[0]});SP6.num(G,w,tx+13,-14,'#a3202c','#a3202c');}),
 /* the stove, in teal enamel: f = its flame (0 off, 1, 2). The pan is on it, k = 0 a pancake cooks in it, 1 empty */
 stove:(f,k)=>Z('sv'+f+k,110,90,G=>{for(const d of[-1,1])K.part(G,()=>K.rect(G,d*15-2,-3,4,3,(i)=>iron[3-i]));
  K.part(G,()=>K.rect(G,-19,-22,38,19,(i,j,w)=>j<3?K.shade(enam,1.1-.45*i/w,i,j,.1):K.shade(enam,.9-.5*i/w-.012*j,i,j,.2)));
  K.part(G,()=>K.rect(G,-12,-14,24,9,(i,j,w)=>i<1||j<1||i>w-2||j>7?iron[3]:(i-j+40)%13<2?'#ffd8a0':f?(j>5?'#ff9a3a':j>3?'#c8501e':'#6a2430'):'#2c2646'));K.part(G,()=>K.rect(G,-9,-17,18,1,'#ffffff'),{ol:enam[0]});
  for(const x of[-16,14])K.part(G,()=>K.ell(G,x+.5,-10,1.8,1.8,S(C.red)),{ol:enam[0]});
  K.part(G,()=>K.rect(G,-12,-25,24,3,(i,j)=>(i%5===2)?iron[1]:iron[j?1:3]));if(f)for(const x of[-8,-4,0,4,8]){const h=(x/4+f)&1;I(G,x,-26,'#4cc9f0');I(G,x,-27,h?'#c8f4ff':'#1f7fb0');if(h)I(G,x,-28,'#4cc9f0');}
  /* the pan, its handle to the right */
  K.part(G,()=>L(G,13,-31,1.6,31,-35,1.8,['#54281c','#8a4a22','#bd7832','#e8ae5c']));K.part(G,()=>K.poly(G,[[-15,-33],[14,-33],[11,-28],[-12,-28]],(i,j,u,v)=>K.shade(iron,.86-.55*u-.3*v,i,j,.2)));K.part(G,()=>K.rect(G,-16,-34,31,2,(i,j,w)=>K.shade(iron,1.05-.5*i/w-.3*j,i,j,.1)));
  if(!k)K.part(G,()=>K.poly(G,[[-12,-34],[-13,-36],[-10,-38],[9,-38],[12,-36],[11,-34]],(i,j,u,v)=>v>.6?bat[1]:K.shade(bat,1.1-.35*u-.5*v,i,j,.25)),{ol:bat[0]});}),
 /* the pancake in the air: a = its turn, 0 flat, 1 to 7 round */
 cake:a=>Z('pk'+a,50,50,G=>{const t=a*.785,h=Math.abs(Math.cos(t)),up=Math.cos(t)>0,sk=Math.sin(t)*.35;K.part(G,()=>K.ell(G,0,0,12,2.6+h*4.6,(i,j,u,v)=>{const e=Math.hypot(u,v);return e>.84?bat[1]:up?K.shade(bat,.98-.35*u-.35*v+sk,i,j,.25):K.shade(['#6a3010','#a85a1c','#d0852e','#eda63e'],.85-.35*u-.3*v,i,j,.3);}),{ol:bat[0]});if(h<.3)K.part(G,()=>K.ell(G,0,0,12,3,(i,j,u,v)=>K.shade(bat,.95-.4*u-.3*v,i,j,.2)),{ol:bat[0]});}),
 /* it missed: it hangs over the stove's left corner. s = it still wobbles, m = the pat of butter slides down */
 flop:(s,m)=>Z('pf8'+s+m,60,60,G=>{const w=s?1:0,O=[[-30-w,-7],[-31-w,-14],[-28,-22],[-22,-26],[-12,-27],[-4,-26],[-3,-23.6],[-8,-22],[-11,-19],[-10,-10],[-11+w,-4],[-16+w,0],[-22,1],[-27-w,-2]];K.part(G,()=>K.poly(G,O,bat[1]),{ol:bat[0]});
  K.poly(G,[[-28-w,-7.6],[-29-w,-14],[-26.4,-20.6],[-21,-24],[-12,-25],[-6.6,-24.6],[-11,-22],[-13,-19],[-12,-10],[-13+w,-5],[-17+w,-2],[-22,-1],[-26-w,-3.6]],(i,j,u,v)=>K.shade(bat,1.14-.42*u-.3*v,i,j,.25));for(const[i,j]of[[-24,-7],[-23,-7],[-27,-12],[-16,-9],[-15,-15],[-20,-4],[-18,-4],[-25,-17]])I(G,i,j,bat[1]);
  const y=-21+m*2;K.part(G,()=>K.poly(G,[[-25,y],[-20,y-2],[-17,y+2],[-22,y+4]],(i,j,u,v)=>K.shade(lem,1.1-.4*u-.4*v,i,j,.1)),{ol:'#a86a08'});}),
 /* the lemonade stand: n = glasses filled (0 to 4), a = its awning lifts in the wind, p = the jug: 0 standing, 1 tipped */
 stand:(n,a)=>Z('ld'+n+','+a,120,120,G=>{for(const d of[-1,1])K.part(G,()=>K.rect(G,d*24-(d>0?2:1),-40,3,40,(i,j,w)=>K.shade(C.wood,1-.6*i/w,i,j,.2)));
  /* the counter's planks and the lemon painted on it */
  K.part(G,()=>K.rect(G,-26,-19,52,19,(i,j,w)=>i%10===9?C.wood[1]:K.shade(C.wood,1.06-.5*i/w-.012*j-(i%10===0?-.1:0),i,j,.3)));
  K.part(G,()=>K.poly(G,[[-13,-9],[-10,-11],[-6,-14.6],[6,-14.6],[10,-11],[13,-9],[10,-6.6],[6,-3.4],[-6,-3.4],[-10,-6.6]],(i,j,u,v)=>(i*3+j*5+200)%17===0?lem[1]:K.shade(lem,1.12-.45*u-.45*v,i,j,.2)));K.part(G,()=>K.poly(G,[[7,-14],[11,-18],[16,-17],[13,-13]],(i,j,u,v)=>K.shade(C.grn,1-.4*u-.4*v,i,j,.2)));I(G,-6,-12,'#ffffff');I(G,-5,-12,'#ffffff');I(G,-7,-11,'#ffffff');
  K.part(G,()=>K.rect(G,-28,-22,56,3,(i,j,w)=>K.shade(C.cream,1.1-.4*i/w-.2*j,i,j,.1)));
  /* the four glasses, straws in the full ones */
  for(let q=0;q<4;q++){const x=q*7-3,fl=q<n;K.part(G,()=>K.poly(G,[[x-2.5,-29],[x+2.5,-29],[x+2,-22],[x-2,-22]],(i,j)=>fl&&j>-28?(i<x-1?lem[4]:j>-25?lem[2]:lem[3]):i<x-1?'#ffffff':'#cfe8f6'),{ol:'#4a6a94'});if(fl){K.line(G,x,-28,x+1,-31,C.red[2]);I(G,x+2,-32,C.red[3]);}}
  /* the awning, five stripes */
  for(let q=0;q<7;q++){const x=-28+q*8;K.part(G,()=>K.poly(G,[[x+(q?2.4:3),-46],[x+(q<6?9.4:5),-46],[x+8,-39],[x+8,-38+(a===q%2?1:0)],[x+6,-36+(a===q%2?1:0)],[x+2,-36+(a===q%2?1:0)],[x,-38+(a===q%2?1:0)],[x,-39]],(i,j,u,v)=>K.shade(q&1?lin:lem,1.06-.25*u-.42*v,i,j,.12)));}
  K.part(G,()=>K.rect(G,-25,-48,51,2,(i,j,w)=>K.shade(C.wood,1.1-.5*i/w-.2*j,i,j,.2)));}),
 jug:p=>Z('jg'+p,50,50,G=>{const P=q=>T(q,p?.95:0);K.part(G,()=>{const h=P([[-5,-10],[-9.4,-9],[-9,-3.6],[-5,-3]]);K.chain(G,h.map(q=>[...q,1]),(i,j)=>glas[1]);},{ol:'#4a6a94'});
  K.part(G,()=>K.poly(G,P([[-5.4,-13],[7.6,-14],[5.4,-10],[6,-1],[5,0],[-5,0],[-6,-1]]),(i,j)=>{const lv=p?j>-3:j>-11,x=p?i*.58+j*.81:i;return lv?K.shade(lem,.95-.06*(x+5),i,j,.15):x<-3?'#ffffff':'#d2ecf8';}),{ol:'#4a6a94'});if(!p){K.part(G,()=>K.ell(G,1,-8,2.4,2.4,(i,j,u,v)=>Math.hypot(u,v)>.7?lem[1]:lem[4]),{ol:null});for(let j=-9;j<=-3;j++)I(G,-4,j,'#ffffff');}}),
 /* the little round stickers off shop fruit, two turns of each, and gold flecks */
 stick:(k,f)=>g('st'+k+f,[['.www.','waaaw','wabaw','waaaw','.www.'],['.ww.','waaw','wbbw','waaw','.ww.'],['ww','ab','bb','ww']][f],{w:'#ffffff',a:['#1f9c4a','#e63946','#1f7fb0'][k],b:['#ffe066','#ffffff','#ffd43b'][k]},'#3a2a4a'),
 fleck:f=>g('fl'+f,[['.aa.','abbc','.cc.'],['.a.','abc','.c.'],['ab','bc']][f],{a:'#fff6b8',b:'#ffd43b',c:'#e09600'},'#7a3c08')};})();
Object.assign(FXS,{
 /* the jar fills with what the fund has earned. At the start of a jar the coin of the last one drops in through the slot. Rain runs off the umbrella's hem now and then */
 rainy:{...spRim('rainy',.3,58,1.5,[1,2,4,7,11,16],(c,x,y,g,f,t,n,s)=>{const P=g.P;if(s.jr&&s.p>.9){s.jr=0;if(s.l.v)s.fq=t;}const on=f>=0&&f<18,d=on&&f>5&&f<12?[1,2,1,0,1,0][f-6]:0;if(on&&f<7){const q=[-2,-1,0,1,3,5,7][f];spD(c,SP8.fleck(f%3),x-2*P,y-(30-q)*P,g);}spD(c,SP8.rainy(n,d),x,y,g);if(!RMO)for(let k=0;k<4;k++){const u=(SPX.stp(t,12)/12*.42+k*.31)%1;if(u>.55)continue;const X=[-23,30,-12,20][k],h=Math.round(34*(u/.55)*(u/.55));fxR(c,x+X*P,y-(35-h)*P,P,'#4cc9f0',1,2);fxR(c,x+X*P,y-(36-h)*P,P,'#c8f4ff');}if(on&&f>8&&f<15)fxStar(c,fq(x-2*P,P),fq(y-28*P,P),P,f&1?1:2,'y');}),ev(s,n){if(n==='jar')s.jr=1;}},
 /* the clock ticks. The tag shows what all your charms would sell for; it swings at every merge it counts in, and turns over when the price changes */
 antique:{...spRim('antique',.7,64,1.1,[],(c,x,y,g,f,t,n,s)=>{const v=Math.min(999,Math.round(s.l.v||0)),on=f>=0&&f<12;spD(c,SP8.stall(RMO?0:[-1,0,1,0][SPX.stp(t,4)&3],on&&!RMO?[1,2,1,0,-1,-2,-1,0,1,0,-1,0][f]:0,v),x,y,g);if(on&&f<8)fxStar(c,fq(x+(8-f)*g.P,g.P),fq(y-(18+(f>>1))*g.P,g.P),g.P,f&1?1:2,'y');}),hit(s,o,A){if(s.p>0&&!(s.fq>A.t-.7))s.fq=A.t;},ev(){}},
 /* the first pancake: it cooks until the first merge, is flipped, misses the pan and hangs over the stove for the rest of the jar */
 pancake:{...spRim('pancake',.58,52,1.6,[],(c,x,y,g,f,t,n,s)=>{const P=g.P,on=f>=0&&f<22,dn=s.l.n>0||on,fl=RMO?1:1+(SPX.stp(t,8)&1);spD(c,SP8.stove(dn&&!(on&&f<12)?0:fl,dn?1:0),x,y+(on&&(f===0||f===1)?P:0),g);if(!dn){if(!RMO)for(let k=0;k<2;k++){const u=(SPX.stp(t,8)/8*.6+k*.5)%1;if(u<.8)fxR(c,x+(k*9-6+Math.round(Math.sin(u*7+k)*2))*P,y-Math.round(41+u*13)*P,P,u<.4?'#ffffff':'#dcd4f0',2,1);}return;}
  if(on&&f<13){const u=f/12,X=-20*u*u,Y=-36-(u<.5?1-(1-u*2)*(1-u*2):1-(u*2-1)*(u*2-1))*9+(u>.5?(u-.5)*2*(u-.5)*2*18:0);spD(c,SP8.cake(RMO?0:f%8),x+Math.round(X)*P,y+Math.round(Y)*P,g);}else{spD(c,SP8.flop(on&&f<20&&!RMO?f&1:0,on?Math.min(4,f-13>>1):4),x,y,g);if(on&&f<17)for(const d of[-1,1])fxStar(c,fq(x+(-20+d*(8+f-13))*P,P),fq(y-14*P,P),P,1,'w');}}),ev(s,n,o,A){if(n==='pancake'&&s.p>0)s.fq=A.t;}},
 /* the stand fills a glass each time a boss or a curse has had one of your fruit */
 lemonade:{...spRim('lemonade',.42,62,1.7,[],(c,x,y,g,f,t,n,s)=>{const P=g.P,N=s.l.n||0,k=N?(N-1)%4+1:0,on=f>=0&&f<20,m=on&&f<11?k-1:k;spD(c,SP8.stand(m,RMO?2:SPX.stp(t,2)&1),x,y,g);if(on&&f<13){const q=(k-1)*7-3,h=[0,3,6,8,8,8,8,8,8,6,4,2,0][f];spD(c,SP8.jug(f>2&&f<11?1:0),x+(f>2&&f<11?q-12:-17+(q+5)*h/8)*P,y-(22+h)*P,g);if(f>3&&f<11)fxR(c,x+(q)*P,y-29*P,P,'#ffe968',1,Math.min(6,2+f-4)),fxR(c,x+(q-1)*P,y-29*P,P,'#ffd21e',1,Math.min(5,1+f-4));}else spD(c,SP8.jug(0),x-17*P,y-22*P,g);if(on&&f>10&&f<17)for(const d of[-1,1])fxStar(c,fq(x+((k-1)*7-3+d*6)*P,P),fq(y-(33+(f&1)*2)*P,P),P,f&1?2:1,'y');})},
 /* stickers off the fruit and gold flecks jump out and fall */
 gdel:{ev(s,n,o,A){if(n!=='gdel'||!(s.p>0))return;spBits(A,o.x,o.y,11,{v:195,sp:4.4,G:360,T:1.4},(c,x,y,P,t,k)=>{const f=RMO?0:(Math.floor(t*8)+k)%3;NBK.draw(c,k%3?SP8.fleck(f):SP8.stick(k/3%3,f),x,y,P);});}}
});
