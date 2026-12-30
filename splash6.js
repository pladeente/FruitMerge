/* splash6.js (v1.278): the scenes of batch 5 (DESIGN.md "Batch 5 of the 64 ideas"). Two throw small bits out of the merge (Herbarium, Odd Couple). Eight stand on the jar rim, solid, and act there: Practice Makes Perfect, Elbow Grease, Window Shopping, Beckoning Cat, Shopping List, Low Profile, Parasitic, Breeder's Licence.
   SP6 = their poses, made with the kit of splash2.js. Loads after splash5.js. */
const SP6=(()=>{const{Z,S,L,F,T,C}=SP2,K=NBK,I=(G,i,j,c)=>K.put(G,i,j,c),
 gold=['#7a3c08','#b86a10','#f0a818','#ffd84a','#fff6b8'],rust=['#3a1a14','#6a3020','#a0502c','#c87840','#e6a870'],chrome=['#26304e','#5a7094','#a8bcd4','#e2ecf6','#ffffff'],slate=['#0e2a26','#16403a','#1e5248','#2c6a5e'],glove=['#8a4a00','#d88a00','#ffc21a','#ffe066','#fff6c0'],denim=['#182850','#28448a','#3f6cc0','#6f9ce6','#b8d4ff'],skin=['#7a3a24','#b8683c','#e09a62','#f6c08a','#ffe0b8'],box=['#5a3418','#8a5628','#bc8244','#dcaa6a','#f2d09a'];
 const D=['111101101101111','010110010010111','111001111100111','111001011001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
 /* a chalk number, 3x5 digits at two cells each, its left top at x,y */
 const num=(G,n,x,y,c,q0='#c8d8d0')=>{[...String(n)].forEach((d,q)=>{for(let k=0;k<15;k++)if(D[+d][k]==='1')for(let a=0;a<2;a++)for(let b=0;b<2;b++)I(G,x+q*8+(k%3)*2+a,y+Math.floor(k/3)*2+b,(a+b+k)%5===0?q0:c);});};
 return{num,C6:{gold,rust,chrome,box},
 /* the blackboard on its easel: n = the count chalked up, m = marks in the last five. The fruit is drawn on it by the scene */
 board:(n,m)=>Z('bb'+n+','+m,80,90,G=>{for(const d of[-1,1])K.part(G,()=>L(G,d*13,-30,1.3,d*17,-1,1.4,C.wood));K.part(G,()=>L(G,0,-42,1.3,0,-34,1.3,C.wood));
  K.part(G,()=>K.rect(G,-23,-38,46,31,(i,j,w)=>i<2||i>w-3||j<2||j>28?K.shade(C.wood,1.02-.55*i/w-.006*j,i,j,.25):slate[(i*7+j*13)%29===0?3:(i+j*2)%23===0?1:2]));
  K.part(G,()=>K.rect(G,-19,-8,38,3,(i,j,w)=>K.shade(C.wood,1.05-.5*i/w-.2*j,i,j,.2)));
  const t=String(Math.min(999,n)),x=Math.round(8-t.length*4);num(G,t,x,-33,'#ffffff');
  for(let q=0;q<m;q++)if(q<4)for(let j=0;j<7;j++)I(G,3+q*3+(j>4?0:0),-19+j,j%6===5?'#c8d8d0':'#ffffff');else for(let k=0;k<14;k++)I(G,1+k,-13-Math.round(k*.42),'#ffe066');
  I(G,-14,-9,'#ffffff');I(G,-13,-9,'#ffffff');I(G,-12,-9,'#dfe8e4');K.rect(G,9,-10,5,2,(i,j)=>j?'#6b6572':'#e63946');}),
 chalk:()=>Z('ck',20,20,G=>{K.part(G,()=>L(G,0,0,1.1,4,-6,1.1,['#b8b4c8','#dedcec','#f6f4ff','#ffffff']));}),
 /* the spanner upright in its block of wood; k = rust, steel, chrome, gold */
 spanner:k=>Z('sn'+k,50,110,G=>{const R=[rust,C.steel,chrome,gold][k];K.part(G,()=>K.poly(G,[[-9,-7],[9,-7],[11,0],[-11,0]],(i,j,u,v)=>K.shade(C.wood,.98-.55*u-.2*v,i,j,.25)));
  K.part(G,()=>K.rect(G,-3,-32,6,27,(i,j,w)=>i===2&&j>3&&j<22||i===3&&j>3&&j<22?R[1]:K.shade(R,1-.75*i/w,i,j,.2)));
  K.part(G,()=>{for(let j=-46;j<=-30;j++)for(let i=-9;i<=8;i++){const x=i+.5,y=j+38.5,d=Math.hypot(x,y);if(d>8.4)continue;if(y<1&&Math.abs(x)<3.2)continue;I(G,i,j,K.shade(R,.62-.06*x-.05*y+(d>7?-.12:0),i,j,.25));}});
  if(k===0)for(const[i,j]of[[-5,-36],[4,-33],[0,-24],[-2,-15],[1,-11],[6,-39]])I(G,i,j,'#ff9a4a');}),
 /* the arm: its elbow rests on the rim, a rolled sleeve, a yellow glove with a cloth in it. h = how high the glove is (0 to 3) */
 arm:h=>Z('am'+h,80,90,G=>{const hx=6,hy=-14-h*5,ex=27,ey=-5;
  K.part(G,()=>L(G,ex-2,ey-1,4,hx+5,hy+1.4,2.9,skin));
  K.part(G,()=>{const a=Math.atan2(hy-ey,hx-ex),c=Math.cos(a),s=Math.sin(a);L(G,ex+1,ey,5,ex+c*9,ey+s*9,5.2,denim);});
  K.part(G,()=>{const a=Math.atan2(hy-ey,hx-ex),c=Math.cos(a),s=Math.sin(a);L(G,ex+c*9-s*4.6,ey+s*9+c*4.6,1.7,ex+c*9+s*4.6,ey+s*9-c*4.6,1.7,denim.slice(1));});
  K.part(G,()=>K.poly(G,[[hx-6,hy-5],[hx+3,hy-6],[hx+4,hy+5],[hx+1,hy+8],[hx-2,hy+5.4],[hx-5,hy+7.6],[hx-7,hy+3]],(i,j,u,v)=>(i+j+90)%5===0?C.red[2]:K.shade(C.cream,1-.4*u-.35*v,i,j,.15)));
  K.part(G,()=>L(G,hx+8,hy+2.4,3.2,hx+4,hy,3.6,glove));for(let q=0;q<4;q++)K.part(G,()=>L(G,hx+3,hy-3+q*2.1,1.1,hx-3.4,hy-3.4+q*2.2,1.1,glove));
  K.part(G,()=>K.poly(G,[[ex-3,ey-1],[ex+6,ey-1],[ex+7,0],[ex-4,0]],(i,j,u)=>K.shade(denim,.6-.4*u,i,j,.2)));}),
 /* the shop window: k = what stands in it, b = how far its blind is down (0 up to 5 shut), l = its bulbs' step */
 shop:(k,b,l)=>Z('sw'+k+','+b+','+l,90,100,G=>{const W=(i,j,w)=>K.shade(C.plum,.98-.5*i/w-.006*j,i,j,.2);
  K.part(G,()=>K.rect(G,-22,-34,44,34,(i,j,w)=>i<3||i>w-4||j>27||j<3?W(i,j,w):j>25?C.brass[2]:(i*.6+j)%19<2&&i<20?'#cfeaf6':j<14?'#8ac8e4':'#a8dcf0'));
  for(const x of[-17,8])K.part(G,()=>K.rect(G,x,-5,10,3,(i,j)=>j===0?C.plum[4]:C.plum[1]),{ol:null});
  const y=-8,P=(p,f,o)=>K.part(G,()=>K.poly(G,p,f),o);K.part(G,()=>K.rect(G,-8,y,17,3,(i,j,w)=>K.shade(C.cream,1-.4*i/w-.15*j,i,j,.1)));
  if(k===0){K.part(G,()=>K.rect(G,-9,y-4,19,3,(i,j,w)=>K.shade(['#1c1428','#352a4a','#54447a','#8070a8'],.9-.6*i/w-.1*j,i,j,.2)));K.part(G,()=>K.rect(G,-5,y-15,11,11,(i,j,w)=>j>6&&j<10?K.shade(C.red,1-.6*i/w,i,j,.1):K.shade(['#1c1428','#352a4a','#54447a','#8070a8'],.95-.75*i/w,i,j,.2)));}
  if(k===1){K.part(G,()=>K.rect(G,-8,y-7,17,7,(i,j,w)=>j<2||(j<4&&(i*5)%3===0)?K.shade(C.pink,1.1-.4*i/w,i,j,.1):j===5?C.pink[2]:K.shade(C.cake,1-.55*i/w,i,j,.2)));K.part(G,()=>K.rect(G,-5,y-12,11,5,(i,j,w)=>j<2||(j<3&&i%3===0)?'#ffffff':K.shade(C.cake,1-.55*i/w,i,j,.2)));K.part(G,()=>K.ell(G,.5,y-14,2.2,2,S(C.red)));I(G,1,y-17,C.grn[2]);I(G,2,y-18,C.grn[3]);}
  if(k===2){K.part(G,()=>L(G,6,y-6,1.3,11,y-10,1.2,C.teal));K.part(G,()=>{L(G,-6,y-9,1.1,-10.4,y-8.4,1.1,C.teal);L(G,-10.4,y-8.4,1.1,-10,y-3.6,1.1,C.teal);L(G,-10,y-3.6,1.1,-6,y-2.6,1.1,C.teal);});K.part(G,()=>K.ell(G,.5,y-5.4,7.4,5.6,S(C.teal)));K.part(G,()=>K.rect(G,-4,y-12,9,2,C.teal[3]));K.part(G,()=>K.ell(G,.5,y-13.4,1.6,1.4,S(C.brass)));for(const[i,j]of[[-3,-6],[1,-4],[4,-7]]){I(G,i,y+j,'#ffffff');I(G,i+1,y+j,C.pink[3]);}}
  if(k===3)for(const d of[-1,1])P([[d*5-3,y-14],[d*5+2,y-14],[d*5+2,y-5],[d*5+5,y-3.4],[d*5+5,y],[d*5-3,y]],(i,j,u,v)=>v>.86?C.wood[0]:v<.16?C.cream[2]:K.shade(C.red,1.02-.5*u-.3*v,i,j,.2));
  if(k===4){K.part(G,()=>K.rect(G,-4,y-2,9,2,C.brass[1]));K.part(G,()=>K.rect(G,0,y-9,2,7,(i)=>C.brass[3-i]));P([[-4,y-17],[5,y-17],[9,y-8],[-8,y-8]],(i,j,u,v)=>(i+60)%5===0?'#ffb03a':K.shade(['#ffb03a','#ffd43b','#fff3a0','#ffffff'],1.1-.5*u-.2*v,i,j,.2));for(const i of[-6,-2,2,6])I(G,i,y-7,C.red[2]);}
  if(b)K.part(G,()=>K.rect(G,-18,-31,36,b*5,(i,j,w)=>j===b*5-1?C.brass[2]:j%4===3?C.cream[0]:K.shade(C.cream,1-.4*i/w,i,j,.1)));
  for(let q=0;q<6;q++){const x=-24+q*8;K.part(G,()=>K.poly(G,[[x+2,-41],[x+8,-41],[x+8,-32],[x+7,-30],[x+1,-30],[x,-32]],(i,j,u,v)=>K.shade(q&1?C.cream:C.red,1.02-.25*u-.35*v,i,j,.15)));}
  K.part(G,()=>K.rect(G,-23,-43,46,3,(i,j,w)=>K.shade(C.brass,1-.6*i/w-.15*j,i,j,.2)));for(let q=0;q<8;q++)I(G,-19+q*5,-33+3,(q+l)&1?'#fff3a0':'#ffb03a');}),
 /* the golden cat, sitting, its left paw up: a = the paw's swing (0 up, 1 half, 2 down), sm = it laughs */
 cat:(a,sm)=>Z('mk'+a+','+(sm?1:0),70,90,G=>{const ink='#4a1c08';
  K.part(G,()=>K.poly(G,[[-13,0],[-14.5,-7],[-11,-17],[-7,-21],[8,-21],[12,-17],[15.5,-7],[14,0]],(i,j,u,v)=>K.shade(gold,1-.58*u-.22*v,i,j,.25)));
  K.part(G,()=>K.poly(G,[[-6,0],[-7,-8],[-3,-14],[4,-14],[8,-8],[7,0]],(i,j,u,v)=>K.shade(gold,1.18-.4*u-.2*v,i,j,.2)),{ol:null});
  for(const d of[-1,1])K.part(G,()=>{K.ell(G,.5+d*9,-2,5,2.6,S(gold));});for(const d of[-1,1])for(const q of[-2,1])I(G,(d<0?-9:9)+q,-1,ink);
  K.part(G,()=>K.poly(G,[[-3,-3],[-4.6,-9],[-2,-15],[3,-15],[5.6,-9],[4,-3]],(i,j,u,v)=>i>=-1&&i<=1&&j>-13&&j<-5?(i===0||j%3===0?C.red[1]:'#fff6b8'):K.shade(['#b86a10','#f0a818','#ffe066','#fff6b8'],1.05-.4*u-.3*v,i,j,.2)));
  K.part(G,()=>L(G,-10,-14,2.8,-4.6,-8.4,2.8,gold));
  const p=[[14,-37],[17,-31],[17.5,-24]][a];K.part(G,()=>L(G,10,-14,3,14,-20,3,gold));K.part(G,()=>L(G,14,-20,3,p[0],p[1]+4,2.9,gold));K.part(G,()=>K.ell(G,p[0]+.4,p[1],4.4,4,S(gold)));for(const q of[-2,0,2])I(G,p[0]+q,p[1]-(a===2?-2:2),ink);
  for(const d of[-1,1])K.part(G,()=>K.poly(G,[[.5+d*11,-32],[.5+d*10.5,-44],[.5+d*2,-38]],(i,j,u,v)=>K.shade(gold,.98-.4*u-.2*v,i,j,.2)));for(const d of[-1,1])K.poly(G,[[.5+d*9,-35],[.5+d*9,-41],[.5+d*4.6,-37.6]],C.pink[2]);
  K.part(G,()=>K.ell(G,.5,-29.5,12.5,10,S(gold)));K.part(G,()=>K.rect(G,-9,-21,19,3,(i,j,w)=>K.shade(C.red,1-.5*i/w-.12*j,i,j,.1)));K.part(G,()=>K.ell(G,.5,-18,2.4,2.4,S(['#8fa3bd','#d2dcea','#ffffff','#ffffff'])));I(G,0,-17,ink);
  for(const d of[-1,1]){const x=.5+d*6;if(sm)for(const[i,j]of[[-2,0],[-1,-1],[0,-2],[1,-1],[2,0]])I(G,x+i-.5,-30+j,ink);else{K.ell(G,x,-31,1.6,2.4,()=>ink);I(G,x-1,-32,'#ffffff');}
   for(const[q,j]of[[0,-27],[1,-24]]){I(G,.5+d*9-.5,j,ink);I(G,.5+d*10-.5,j-(q?-0:0),ink);I(G,.5+d*8-.5,j,ink);}}
  I(G,0,-28,C.pink[1]);I(G,-1,-28,C.pink[2]);I(G,1,-28,C.pink[1]);I(G,0,-27,C.pink[1]);for(const[i,j]of[[0,-26],[-1,-25],[-2,-25],[-3,-26],[1,-25],[2,-25],[3,-26]])I(G,i,j,ink);if(sm){I(G,-1,-24,C.red[2]);I(G,0,-24,C.red[2]);I(G,1,-24,C.red[2]);I(G,0,-25,C.red[1]);}
  for(const d of[-1,1]){I(G,.5+d*8-.5,-28,'#ff9a5a');I(G,.5+d*7-.5,-28,'#ff9a5a');}}),
 /* the pile of old coins at its feet */
 coins:n=>Z('kc'+n,60,30,G=>{for(let q=0;q<n;q++){const r=q<4?0:q<7?1:2,x=[-9,-3,3,9,-6,0,6,-3,3][q],y=-1.6-r*3;K.part(G,()=>K.ell(G,x,y,3.6,2,(i,j,u,v)=>Math.abs(u)<.3&&Math.abs(v)<.5?gold[1]:K.shade(gold,.95-.3*u-.35*v,i,j,.2)));}}),
 /* the shopping list on its clipboard: b = which of its three rows are ticked, done = the PAID stamp. The scene draws the fruit on it */
 list:(b,done)=>Z('sl'+b+','+(done?1:0),60,120,G=>{K.part(G,()=>K.rect(G,-15,-44,30,44,(i,j,w)=>K.shade(C.wood,1-.6*i/w-.004*j,i,j,.25)));
  K.part(G,()=>K.poly(G,[[-12,-40],[12,-40],[12,-6],[8,-2],[-12,-2]],(i,j,u,v)=>(j+40)%12===11&&i<11?'#9cc0e6':i===-10?'#ff9ab8':K.shade(['#c9a878','#ecd8b6','#fff6e2','#ffffff'],1.02-.25*u-.12*v,i,j,.1)),{ol:'#5a4030'});K.part(G,()=>K.poly(G,[[12,-6],[8,-2],[8,-6]],'#d8bc90'),{ol:null});
  K.part(G,()=>K.rect(G,-7,-45,14,4,(i,j,w)=>K.shade(C.steel,1-.6*i/w-.1*j,i,j,.2)));K.part(G,()=>K.rect(G,-3,-47,6,2,(i,j,w)=>K.shade(C.steel,.9-.6*i/w,i,j,.2)));
  for(let q=0;q<3;q++){const y=-37+q*12;K.part(G,()=>K.rect(G,3,y,7,7,'#fffdf6'),{ol:'#6b6572'});if(b>>q&1){for(const[i,j]of[[3,3],[4,4],[5,5],[6,4],[7,2],[8,0],[9,-1],[10,-3]]){I(G,1+i,y+j,'#1f9c4a');I(G,1+i,y+j+1,'#2fc864');}}}
  if(done){K.part(G,()=>K.ell(G,9,-6,6.4,6.4,(i,j,u,v)=>{const d=Math.hypot(u,v);return d>.72?C.red[2]:d>.56?'#ffc9a8':C.red[1];}),{ol:'#6a1236'});for(const[i,j]of[[6,-6],[7,-5],[8,-4],[9,-5],[10,-6],[11,-7],[12,-8]]){I(G,i,j,'#ffffff');I(G,i,j-1,'#ffffff');}}}),
 pencil:()=>Z('pc6',40,40,G=>{const p=T([[0,0],[4,-2],[4,2]],-.8);K.part(G,()=>K.poly(G,p,'#f6d8a0'));K.part(G,()=>K.poly(G,T([[4,-2.2],[14,-2.2],[14,2.2],[4,2.2]],-.8),(i,j)=>i+j<1.2?'#ffe98a':i+j<2.6?'#ffc02e':'#c87a10'));K.part(G,()=>K.poly(G,T([[14,-2.2],[17.4,-2.2],[17.4,2.2],[14,2.2]],-.8),'#ff7a9a'));I(G,0,0,'#3a3450');I(G,1,0,'#3a3450');}),
 /* the cardboard box: who is under it nobody knows. e = its eyes in the hand hole (0 shut, 1 open left, 2 open right, 3 wide), up = lifted by this many cells, w = its feet (0 none, 1, 2), n = the twigs it has stuck on */
 crate:(e,up,w,n)=>Z('cb'+e+','+up+','+w+','+n,80,90,G=>{const y=-up;if(up||w)for(const d of[-1,1]){const s=w===1&&d<0||w===2&&d>0?2:0;K.part(G,()=>K.rect(G,d*7-3+(d>0?1:0),-3-s-(up?up-2:0),3,3+(up?up-2:0),(i)=>i?'#3a2f58':'#54447a'));K.part(G,()=>K.rect(G,d*7-5+(d>0?1:0),-3-s,7,3,(i,j,q)=>j===2?'#ffffff':K.shade(C.red,1-.6*i/q,i,j,.1)));}
  K.part(G,()=>K.poly(G,[[-15,y-21],[13,y-21],[16,y-24],[-11,y-24]],(i,j,u)=>K.shade(box,1.1-.35*u,i,j,.2)));K.part(G,()=>K.poly(G,[[15,y-21],[19,y-25],[19,y-4],[15,y-1]],(i,j,u,v)=>K.shade(box,.42-.2*v,i,j,.2)));
  K.part(G,()=>K.rect(G,-16,y-21,31,20,(i,j,q)=>i>12&&i<18?(j<12&&(i===13||i===17)?box[1]:K.shade(['#a8743a','#d8a860','#f0cc90','#fbe4b8'],.95-.4*i/q,i,j,.1)):K.shade(box,.95-.42*i/q-.012*j,i,j,.25)));
  K.part(G,()=>K.rect(G,-12,y-14,12,6,(i,j)=>'#1b1230'),{ol:box[0]});if(e){const o=e===3?0:e===1?-1:1;for(const x of[-9,-4]){K.rect(G,x-1,y-13+(e===3?0:1),3,e===3?4:3,'#ffffff');I(G,x+(e===3?0:o),y-12+(e===3?0:1)-(e===3?0:0),'#1b1230');if(e===3)I(G,x,y-11,'#1b1230');}}else for(const x of[-9,-4])K.rect(G,x-1,y-11,3,1,'#8a7ab8');
  for(const[i,j]of[[6,-7],[5,-6],[7,-6],[6,-5],[6,-4],[10,-7],[9,-6],[11,-6],[10,-5],[10,-4]])I(G,i,y+j+1,box[0]);
  const tw=[[-13,-24,-1],[12,-25,1],[0,-24,-1],[-7,-24,1],[7,-25,1],[17,-18,1]];for(let q=0;q<n;q++){const[a,b,d]=tw[q];K.part(G,()=>{K.line(G,a,y+b+1,a+d*2,y+b-6,C.wood[1]);});for(const[k,h]of[[1,-3],[-1,-5],[1,-7]])K.part(G,()=>K.poly(G,[[a+d,y+b+h+1],[a+d+k*3,y+b+h-3],[a+d+k*6,y+b+h-2],[a+d+k*4,y+b+h+1]],(i,j,u,v)=>K.shade(C.grn,1.1-.5*u-.4*v,i,j,.2)));}}),
 bang:()=>Z('bg!',20,30,G=>{K.part(G,()=>K.poly(G,[[-2.5,-16],[3.5,-16],[2.4,-6],[-1.4,-6]],(i,j)=>i<0?'#ffb0a0':'#e63946'));K.part(G,()=>K.rect(G,-1,-3,3,3,'#e63946'));}),
 /* the tick from its side, facing right, R = how fat it is, p = 0 sitting, 1 crouched, 2 in the air, 3 drinking, bl = eyes shut */
 tick:(R,p,bl)=>Z('tk'+R+','+p+','+(bl?1:0),110,110,G=>{const M=['#4a0f24','#7e1c38','#b43450','#de6a72','#ffb0a0'],B=['#1c0c1c','#3a1a2c','#5e2c3e','#8a4a50'],hy=p===1?R*.78+1.6:p===2?R+6:R*.92+(R<7?3.6:2.6),cx=-R*.35,cy=-hy,hx=cx+R*.92,yy=cy+R*.16,lg=3.2+R*.36,lr=R<7?.62:.95;
  const leg=(q,far)=>{const x=hx-1.5-q*(1.4+R*.16),k=far?1.3:0,s=[1.1,.5,-.35,-1][q];const kx=x+s*lg*.7+k,ky=p===2?yy+2:R<7&&!far?yy+.6:yy-1.8-lg*.1+(p===1?-1.5:0),fx=x+s*lg*1.25+k,fy=p===2?yy+lg+2:-0.8;K.part(G,()=>{L(G,x,yy+1,lr,kx,ky,lr,far?B:B.slice(1));L(G,kx,ky,lr*.95,fx,fy,lr*.8,far?B:B.slice(1));});};
  for(let q=0;q<4;q++)leg(q,1);
  K.part(G,()=>K.ell(G,cx,cy,R,R*.88,(i,j,u,v,w)=>{const a=Math.abs(u*.9+v*.3+.1);return R>6&&(Math.abs(u+.42)<.045||Math.abs(u+.05)<.04)&&Math.abs(v)<.72?M[1]:K.shade(M,K.lit(u,v,w),i,j,.3);}));if(R>4){I(G,cx-R*.45,cy-R*.5,'#ffffff');I(G,cx-R*.45+1,cy-R*.5,'#ffffff');if(R>7){I(G,cx-R*.45,cy-R*.5+1,'#ffffff');I(G,cx-R*.45-1,cy-R*.5+1,'#ffd8d0');}}
  for(let q=0;q<4;q++)leg(q,0);
  K.part(G,()=>K.ell(G,hx,yy-1,3.2+R*.14,2.9+R*.12,(i,j,u,v,w)=>K.shade(['#3a1a2c','#6a3040','#9a5450','#d89070'],K.lit(u,v,w),i,j,.3)));
  const ex=hx+3.4+R*.12;K.part(G,()=>K.poly(G,[[ex-1,yy-1.6],[ex+4,yy+.4+(p===3?1:0)],[ex+4,yy+1.8+(p===3?1:0)],[ex-1,yy+1.6]],'#ffd8b0'));
  const e=hx+1.5+R*.06,r=1.9+R*.05;K.part(G,()=>K.ell(G,e,yy-3.2,r,r+.3,bl?'#9a5450':'#ffffff'));if(bl)K.rect(G,e-1.4,yy-3,3,1,'#1c0c1c');else{K.rect(G,e,yy-4,2,2,'#1c0c1c');}}),
 /* the licence in its frame on the rim: n = stamps in it (0 to 6), pr = the press of the stamp (the newest one is still wet) */
 lic:n=>Z('lc'+n,90,90,G=>{for(const d of[-1,1])K.part(G,()=>K.poly(G,[[d*13-2,-2],[d*13+3,-2],[d*15+4,0],[d*15-3,0]],(i,j,u)=>K.shade(C.wood,.9-.6*u,i,j,.2)));
  K.part(G,()=>K.rect(G,-25,-35,50,33,(i,j,w)=>i<2||i>w-3||j<2||j>30?K.shade(n>5?gold:C.wood,1.02-.55*i/w-.006*j,i,j,.25):j<8?K.shade(C.blue,.62-.25*i/w,i,j,.1):K.shade(['#c9a878','#ecd8b6','#fff6e2','#ffffff'],1-.2*i/w-.008*j,i,j,.1)));
  [[-20,3],[-16,6],[-9,4],[-4,8],[5,3],[9,7],[17,3]].forEach(([x,w])=>K.rect(G,x,-31,w,2,'#ffffff'));
  K.part(G,()=>K.rect(G,-21,-25,15,18,(i,j)=>(i+j*2)%11===0?'#bfe8f4':'#a0d8ec'),{ol:'#4d6282'});
  for(let q=0;q<6;q++){const x=(q%3)*7.5,y=-21+(q>2?8:0);if(q<n)K.part(G,()=>K.ell(G,x,y,3.7,3.7,(i,j,u,v)=>{const c=[C.red,C.org,C.grn,C.teal,C.plum,C.pink][q],d=Math.hypot(u,v);return Math.abs(i-x+.5)<1&&Math.abs(j-y+.5)<3&&d<.6||Math.abs(j-y+.5)<1&&d<.6?'#ffffff':c[d>.7?1:2];}),{ol:null});else for(let k=0;k<12;k++)if(k%2)I(G,x-.5+Math.cos(k*.5236)*3.4,y-.5+Math.sin(k*.5236)*3.4,'#b8a488');}
  if(n>5){for(const d of[-1,1])K.part(G,()=>K.poly(G,[[25+d*1,-6],[25+d*5,-6],[25+d*6,2],[25+d*3,0],[25+d*1,2]],(i,j,u,v)=>K.shade(C.blue,.9-.5*v,i,j,.1)));K.part(G,()=>{const P=[];for(let q=0;q<20;q++){const a=q/20*6.2832,r=q&1?5.4:7;P.push([25+Math.cos(a)*r,-9+Math.sin(a)*r]);}K.poly(G,P,(i,j,u,v)=>K.shade(gold,1.05-.45*u-.35*v,i,j,.2));});for(const[i,j]of[[22,-9],[23,-8],[24,-7],[25,-8],[26,-9],[27,-10],[28,-11]]){I(G,i,j,'#7a3c08');I(G,i,j-1,'#7a3c08');}}}),
 /* the rubber stamp, its foot at 0,0 */
 stamp:()=>Z('rs6',30,50,G=>{K.part(G,()=>K.rect(G,-5,-3,10,3,(i,j,w)=>j>1?C.red[2]:K.shade(C.wood,.8-.6*i/w,i,j,.1)));K.part(G,()=>K.poly(G,[[-1.8,-11],[1.8,-11],[3.4,-3],[-3.4,-3]],(i,j,u)=>K.shade(C.wood,1-.75*u,i,j,.2)));K.part(G,()=>K.ell(G,0,-13,3.8,3.6,S(C.wood)));}),
 /* a pressed leaf (0, 1) or flower (2) in the colour c, two turns */
 press:(k,f,c)=>Z('pf'+k+f+c,30,30,G=>{const R=[NBK.mix(c,'#1c0c1c',.5),NBK.mix(c,'#1c0c1c',.15),NBK.mix(c,'#ffffff',.25),NBK.mix(c,'#ffffff',.6)];if(k===2){for(let q=0;q<5;q++){const a=q/5*6.2832+f*.6;K.part(G,()=>K.ell(G,Math.cos(a)*3.2,Math.sin(a)*3.2,2.2,2.2,(i,j,u,v)=>R[u+v<0?3:2]),{ol:R[0]});}K.ell(G,0,0,1.6,1.6,'#ffd43b');return;}
  const a=[-.9,.35][f]+(k?1.6:0),q=k?T([[-6,0],[-2,-2.4],[3,-2],[6.4,0],[3,2],[-2,2.4]],a):T([[-6,0],[-3,-3.6],[0,-2.4],[2,-4],[4,-1.6],[7,0],[4,1.6],[2,4],[0,2.4],[-3,3.6]],a);K.part(G,()=>K.poly(G,q,(i,j,u,v)=>R[u+v<.9?2:1]),{ol:R[0]});const e=T([[-8.4,0],[5,0]],a);K.line(G,e[0][0],e[0][1],e[1][0],e[1][1],R[0]);}),
 /* a hat in the colour c, turned by a: 0 a top hat, 1 a bobble cap */
 hat:(k,a,c)=>Z('ht'+k+','+a+c,50,50,G=>{const R=[NBK.mix(c,'#1c0c1c',.6),NBK.mix(c,'#1c0c1c',.3),c,NBK.mix(c,'#ffffff',.4)],an=a*.5,q=P=>T(P,an),lit=(i,j)=>{const x=i*Math.cos(an)+j*Math.sin(an);return R[x<-2.4?3:x<2?2:1];};if(k){K.part(G,()=>K.poly(G,q([[-7,3],[-6,-3],[-3,-7],[3,-7],[6,-3],[7,3]]),(i,j)=>{const x=Math.round(i*Math.cos(an)+j*Math.sin(an));return(x+30)%5===0?R[1]:lit(i,j);}));K.part(G,()=>K.poly(G,q([[-8,2],[8,2],[8,6],[-8,6]]),(i,j)=>(i+j)&1?'#ffffff':'#e6e0f2'));const b=q([[0,-9]])[0];K.part(G,()=>K.ell(G,b[0],b[1],2.7,2.7,(i,j)=>(i+j)&1?'#ffffff':'#e6e0f2'));return;}
  K.part(G,()=>K.poly(G,q([[-5.4,3],[-6,-9],[6,-9],[5.4,3]]),(i,j)=>{const y=-i*Math.sin(an)+j*Math.cos(an);return y>-1.4?'#ffd43b':lit(i,j);}));K.part(G,()=>K.poly(G,q([[-10,3],[10,3],[10,6],[-10,6]]),lit));}),
 };})();
/* spRim (splash4.js) is the frame every rim piece uses. Its level n comes from what the charm has earned this run */
Object.assign(FXS,{
 /* the board shows the size just made, how often it has been made this run and the last five as a tally. The chalk adds a mark */
 practice:{...spRim('practice',.34,48,1.2,[],(c,x,y,g,f,t,n,s)=>{const P=g.P,l=s.pl==null?1:s.pl,N=(s.l.st||{})['made.'+l]||0,m=N?(N-1)%5+1:0,on=f>=0&&f<13;spD(c,SP6.board(on&&f<4?Math.max(0,N-1):N,on&&f<6?Math.max(0,m-1):m),x,y,g);const r=8.4*P;spF(c,l,x-12*P,y-23*P,r*(on&&f<3?[1.16,1.1,1.04][f]:1));if(on&&f<9){const k=Math.max(0,m-1);spD(c,SP6.chalk(),x+(k<4?3+k*3+1:1+(f>4?f-4:0)*3)*P,y+(k<4?-19+Math.max(0,Math.min(6,(f-3)*2)):-13-(f>4?f-4:0))*P,g);}}),ev(s,n,o,A){if(n!=='practice'||!(s.p>0)||o.l<1)return;s.pl=o.l;s.fq=A.t;}},
 /* the glove rubs the spanner up and down. The spanner goes from rust to steel to chrome to gold with what the charm has earned */
 elbow:spRim('elbow',.74,46,1.8,[.2,.8,2],(c,x,y,g,f,t,n)=>{const P=g.P,on=f>=0&&f<21,h=on?[1,2,3,2,1,0][f%6]:1,X=x-12*P;spD(c,SP6.spanner(n),X,y,g);spD(c,SP6.arm(h),X,y,g);if(n>1||on){const q=on?f:RMO?0:SPX.stp(t,4)%14;if(q<3||on&&q%5<3)fxStar(c,fq(X-6*P,P),fq(y-(on?20+(f*7)%22:42)*P,P),P,on&&f&1?2:1,n>2?'y':'w');}}),
 /* what stands in the window changes with every reroll: at the start of a jar the blind goes up on it */
 window:{...spRim('window',.5,52,1.4,[],(c,x,y,g,f,t,n,s)=>{const w=Math.round((s.l.v||0)*10);if(s.jr&&s.p>.9){s.jr=0;if(w)s.fq=t;}const b=f<0||f>12?0:f<4?5:Math.max(0,5-Math.floor((f-3)*.7));spD(c,SP6.shop(w%5,s.jr&&w?5:b,RMO?0:SPX.stp(t,2)&1),x,y,g);if(f>8&&f<16)for(const d of[-1,1])fxStar(c,fq(x+d*15*g.P,g.P),fq(y-(18+d*4)*g.P,g.P),g.P,f&1?1:2,'y');}),ev(s,n){if(n==='jar')s.jr=1;}},
 /* the cat waves its paw, slowly at rest, quickly at a win; its heap of coins grows with what the charm has earned */
 beckon:spRim('beckon',.2,38,1.5,[.04,.12,.28,.5,.8,1.2,1.8,2.6,3.6],(c,x,y,g,f,t,n)=>{const P=g.P,on=f>=0&&f<18,q=RMO?0:SPX.stp(t,3)%12,a=on?[0,1,2,1][f&3]:q<4?[0,1,2,1][q]:0;spD(c,SP6.cat(a,on),x,y,g);if(n)spD(c,SP6.coins(n),x-1*P,y,g);if(on&&f<13){const u=f/12,X=x+(24-u*14)*P,Y=y-Math.round(40-(1-(1-u*1.6)*(1-u*1.6))*-4+u*u*34)*P;fxR(c,fq(X,P)-2*P,fq(Y,P)-2*P,P,'#7a3c08',5,5);fxR(c,fq(X,P)-P,fq(Y,P)-P,P,f&2?'#fff6b8':'#ffd84a',3,3);}}),
 /* the list of this jar, its three fruit drawn on it. The pencil ticks a row, the third tick stamps it */
 slist:{...spRim('slist',.62,34,1.4,[],(c,x,y,g,f,t,n,s)=>{const P=g.P,Q=s.l.L;if(!Q)return;const on=f>=0&&f<16,k=s.k==null?-1:s.k,b=Q.reduce((a,q,i)=>a|(q[1]&&!(on&&f<5&&i===k)?1<<i:0),0);spD(c,SP6.list(b,b===7&&!(on&&f<8)),x,y,g);Q.forEach((q,i)=>spF(c,q[0],x-5*P,y-(34-i*12)*P,5.2*P));if(on&&f<9&&k>=0){const u=[0,1,2,3,4,6,8,9,10][f];spD(c,SP6.pencil(),x+(4+u*.8)*P,y+(-37+k*12+(f<5?3+Math.min(2,f):5-(f-4)*1.6))*P,g);}if(b===7&&on&&f>8)for(const d of[-1,1])fxStar(c,fq(x+(9+d*9)*P,P),fq(y-(6+(f&1)*2)*P,P),P,f&1?2:1,'y');}),ev(s,n,o,A){if(n!=='slist'||!(s.p>0))return;const Q=s.l.L||[];s.k=Q.findIndex((q,i)=>q[1]&&!(s.old&&s.old[i]));s.old=Q.map(q=>q[1]);if(s.k<0)s.k=0;s.fq=A.t;}},
 /* the box creeps along the rim and stops to look. More twigs stick to it the longer it stays low. A big fruit is made: it is caught, jumps, and its twigs are gone */
 lowp:{...spRim('lowp',.44,52,1.6,[.1,.24,.4,.6,.9,1.3],(c,x,y,g,f,t,n,s)=>{const P=g.P,u=RMO?0:SPX.stp(t,6),z=u%96,bk=z>=48,q=z%48,go=q<20,X=x+Math.round((bk?1-Math.min(1,q/20):Math.min(1,q/20))*16-8)*P;if(f>=0&&f<18){const h=[2,6,9,10,10,9,7,4,1,0,0,0,0,0,0,0,0,0][f];spD(c,SP6.crate(3,Math.min(7,h),0,f<2?Math.min(6,s.n0||0):0),X,y-Math.max(0,h-7)*P,g);if(f>1&&f<16)spD(c,SP6.bang(),X-1*P,y-(30+Math.min(7,h)+(f&1))*P,g);return;}s.n0=n;spD(c,SP6.crate(q===30||q===31?0:go?(bk?1:2):q<38?1:2,go?1:0,go?1+(q>>1&1):0,n),X,y,g);}),ev(s,n,o,A){if(n==='lowp'&&o.md&&s.p>0)s.fq=A.t;}},
 /* the tick hops about on the rim. A drink: the colour of the variant runs up to it in drops, it swells, and it stays that fat */
 para:{...spRim('para',.12,60,2,[],(c,x,y,g,f,t,n,s)=>{const P=g.P,e=Math.round((s.l.v||0)/.02),on=f>=0&&f<24,e0=on&&f<13?Math.max(0,e-1):e,R=Math.min(15,5+Math.round(Math.sqrt(e0)*1.5*2)/2)+(on&&f>12&&f<17?[2,1,2,1][f-13]:0);
  const T=RMO?0:SPX.stp(t),k=Math.floor(T/30),z=T%30,w=22-R*.6,at=q=>Math.round((((q*7+3)%5)/4-.5)*2*w),x0=at(k),x1=at(k+1),fl=x1<x0;let p=0,h=0,X=x1;if(on){p=f<13?3:0;X=x1;s.hx=X;}else if(z<3){p=1;X=x0;}else if(z<11){const u=(z-2)/9;p=2;X=Math.round(x0+(x1-x0)*u);h=Math.round((7+12/Math.max(1,R*.3))*4*u*(1-u));}else if(z<13)p=1;
  spD(c,SP6.tick(R,p,!on&&(z===22||z===23)||on&&f>16&&f<22),x+X*P,y-h*P,g,fl);if(on&&f>17&&f<23)fxStar(c,fq(x+(X+(fl?-8:8))*P,P),fq(y-(R*2+6+f-17)*P,P),P,1,'w');}),ev(s,n,o,A,g){if(n!=='para'||!(s.p>0))return;s.fq=A.t;const tx=FXS.para.x(g),ty=fxRim(g)-6*g.P;for(let k=0;k<(RMO?3:9);k++)A.add({k:'fn',x:o.x,y:o.y,T:1.1,dl:.05*k,fa:.95,d:(c,q,g)=>{const P=g.P,t=SPX.stp(q.t-.05*k,20)/20;if(t<0)return;const u=Math.min(1,t/.62);if(u>=1)return;const e=u*u,X=o.x+(tx-o.x)*e+Math.sin(u*3.14)*((k%5)-2)*9*g.K,Y=o.y+(ty-o.y)*e;fxR(c,fq(X,P)-P,fq(Y,P)-P,P,'#4a0f24',4,4);fxR(c,fq(X,P),fq(Y,P),P,o.c||'#de6a72',2,2);fxR(c,fq(X,P),fq(Y,P),P,'#ffffff');}});}},
 /* the licence with the photo of a fruit on it. The stamp comes down for each variant dropped; the sixth turns its frame to gold */
 breeder:spRim('breeder',.66,54,1.3,[],(c,x,y,g,f,t,n,s)=>{const P=g.P,N=s.l.n||0,on=f>=0&&f<15&&N>0,m=on&&f<4?N-1:N;spD(c,SP6.lic(m),x,y,g);spF(c,7,x-13.5*P,y-16*P,6.4*P);if(on&&f<10){const q=N-1,h=[14,8,3,0,0,1,5,10,16,22][f];spD(c,SP6.stamp(),x+((q%3)*7.5)*P,y+(-18+(q>2?8:0)-h)*P,g);}if(m>5&&(on||!RMO&&SPX.stp(t,4)%16<3))for(const d of[-1,1])fxStar(c,fq(x+(25+d*8)*P,P),fq(y-(9+d*5)*P,P),P,f&1?1:2,'y');}),
 /* pressed leaves and flowers in the colours of the variants flutter down */
 herb:{ev(s,n,o,A){if(n!=='herb'||!(s.p>0))return;const L=o.c&&o.c.length?o.c:['#38862a'];spBits(A,o.x,o.y,11,{v:190,sp:4.4,G:150,T:1.9},(c,x,y,P,t,k)=>{const f=RMO?0:(Math.floor(t*5)+k)&1;NBK.draw(c,SP6.press(k%3,f,L[k%L.length]),x+(RMO?0:Math.round(Math.sin(t*5+k)*3))*P,y,P);});}},
 /* two hats, one from each fruit, pop up, turn over and drop */
 couple:{ev(s,n,o,A,g){if(n!=='couple'||!(s.p>0))return;const cs=[SPC[o.a]||'#8e44ec',SPC[o.b||o.a]||'#e09600'];for(const k of o.b?[0,1]:[A.fr&1]){const d=k?1:-1;A.add({k:'fn',x:o.x,y:o.y,T:1.5,fa:.85,d:(c,p,g)=>{const P=g.P,K=g.K,t=SPX.stp(p.t,16)/16,X=o.x+d*(o.r*.35+85*K*t),Y=o.y-o.r*.6-250*K*t+330*K*t*t,a=RMO?0:Math.round(d*t*6);NBK.draw(c,SP6.hat(k,((a%13)+13)%13,cs[k]),fq(Math.max(g.L+10*P,Math.min(g.R-10*P,X)),P),fq(Math.min(g.bot-7*P,Y),P),P);}});}
  spBits(A,o.x,o.y,8,{v:150,sp:5.8,G:300,T:.8},(c,x,y,P,t,k)=>fxStar(c,x,y,P,1,k&1?'y':'w'));}}
});
/* v1.279 the hybrids' own effects (engine.js hyF, d4Mg, d4Up): small bits only, in every jar, whatever is held. fx.ev('hyb',{dv, k: 'go' its rule at work, 'mg' its merge, 'up' it grew}). HB = the bits, each turn drawn whole */
const HB=(()=>{const M=new Map(),g=(k,rows,pal,ol)=>{let v=M.get(k);if(!v)M.set(k,v=VMP.gr('hb'+k,rows,pal,rows[0].length>>1,rows.length>>1,ol));return v;},
 md=['#2fa84f','#e0b020','#d8403a'],mh=['#8ee08a','#ffe680','#ff9a80'];
 return{
 sheet:(f,m)=>g('sh'+f+m,[['.aab.','aabbb','abbbc','b.b.c'],['.aab','aabb','abbc','bb..','.c..'],['..aa.','.abbb','abbcc','b.c..']][f],{a:mh[m],b:md[m],c:'#5a4aa0'}),
 pip:f=>g('pp'+f,[['..a.','.aab','.abb','..c.'],['.aa.','aabc','.bc.'],['.a..','aab.','bbc.','.c..']][f],{a:'#ffe9b0',b:'#c98a3a',c:'#7a4a1c'}),
 xtal:f=>g('xt'+f,[['..w..','.wab.','.wab.','.abb.','.abc.','..c..'],['...ww.','.wwab.','wabbc.','abbc..','.cc...'],['.ww...','.waab.','..abbc','...bc.']][f],{w:'#ffffff',a:'#d9a8ff',b:'#9a48e8',c:'#5a1fa0'}),
 drop:f=>g('dp'+f,[['..k..','..w..','.wab.','.abb.','waabc','.abc.'],['.k...','.ww..','.wab.','waabc','.abbc','..cc.'],['...k.','..ww.','.wab.','aaabc','abbc.','.cc..']][f],{k:'#c8a040',w:'#ffffff',a:'#d4f4ff',b:'#8ad0f0',c:'#3f8fb8'}),
 leaf:(f,c)=>g('lf'+f+c,[['...a...','..aab..','a.aab.b','aaaabbb','.aabbb.','..abb..','...s...','...s...'],['..aa...','.aaab..','aaaabb.','.aabbbb','..abb..','..s.b..','.s.....'],['.......','.aa.bb.','aaaabbb','.aassbb','..a..b.']][f],[{a:'#ffd860',b:'#e8a020',s:'#7a4a1c'},{a:'#ff9a48',b:'#d85a1c',s:'#6a2c10'},{a:'#f06048',b:'#b02a24',s:'#5a1c10'}][c]),
 shell:f=>g('es'+f,[['w..ww.','wwwwws','.wwwss','..sss.'],['.ww.','wwws','.wws','wwss','.ss.'],['.wwws.','wwwsss','w.ss.s']][f],{w:'#fffaf0',s:'#e0c8a0'}),
 paint:(f,m)=>g('pt'+f+m,[['w.wwww','wmwwmw','mwmmwm','.wwwss'],['.wwm','wwmw','wmws','mwws','.mss'],['.mwwm.','mwmmwm','wwwwss','.w.ss.']][f],{w:'#fffaf0',s:'#d8c8b0',m:md[m]}),
 conk:f=>g('ck'+f,[['..aab.','.awabb','.aabbc','.tbbc.','..tt..'],['..aab.','.awbbt','.abbct','..bbc.'],['.tt...','.tabb.','.aabbc','..abc.']][f],{w:'#ffffff',a:'#c06a30',b:'#8a3f18',c:'#5a2408',t:'#f0dcb0'}),
 husk:f=>g('hk'+f,[['g..g..','.gghg.','ghhhhg','.dddd.','d..d..'],['.g.g.','ghhg.','.hhdd','ghhd.','.d.d.'],['g.g..g','.hhhg.','dhhhd.','.dd.d.']][f],{g:'#a8d840',h:'#6aa42a',d:'#38681a'}),
 aril:f=>g('ar'+f,[['.wa.','waab','aabb','.bc.'],['.aa.','wabb','abbc','.bc.'],['.ab.','waab','.abc','.bc.']][f],{w:'#ffd8dc',a:'#ff4a5a',b:'#c81838',c:'#7a0a24'}),
 barb:f=>g('bb'+f,[['w....w','.w..s.','sswsss','.s..k.','s....k'],['w...w','.w.s.','..s..','.s.k.','s...k'],['..w..','..w..','wwssk','..k..','..k..']][f],{w:'#ffffff',s:'#9aa8b8',k:'#4a566a'}),
 snap:f=>g('sn'+f,[['.aab...','....bb.','.bbb...','b......','.aab...','....bc.','.bcc...'],['.a..b.','a.a.b.','a.b.b.','a.b.c.','..b.c.','...c..'],['aa.....','..b....','.b.b...','..b.b..','...b.b.','....b.c','.....cc']][f],{a:'#ffd0a0',b:'#d07c3c',c:'#9a4a1c'}),
 drip:y=>g('dr'+y,['.aa.','aaab','aabb','.bb.'],y?{a:'#ffd43b',b:'#f08c00'}:{a:'#fffdf4',b:'#c8bff0'},'#6b5fb0'),
 tot:f=>g('tt'+f,[['..www..','.wwwww.','.wkykw.','.wwyww.','.wwwwg.','.wwgwg.','.g.g..g'],['..www..','.wwwww.','.wkykw.','.wwyww.','.gwwww.','.gwgww.','g..g.g.']][f],{w:'#fffdf4',g:'#c8bff0',k:'#4a3a7a',y:'#ffb71f'},'#6b5fb0')};})();
{const B=(A,o,n,q,d)=>spBits(A,o.x,o.y,n,q,(c,x,y,P,t,k)=>{const f=RMO?0:(Math.floor(t*9)+k)%3;NBK.draw(c,d(f,k),x,y,P);}),
 /* leaves rock down slowly, side to side */
 L=(A,o,n)=>spBits(A,o.x,o.y,n,{v:150,sp:4.2,G:120,T:1.9},(c,x,y,P,t,k)=>NBK.draw(c,HB.leaf(RMO?0:[0,1,2,1][(Math.floor(t*5)+k)&3],(k+(o.k==='up'?0:1))%3),x+(RMO?0:Math.round(Math.sin(t*4.4+k*1.7)*4))*P,y,P)),
 HYE={dop:(A,o,n)=>B(A,o,n,{v:185,sp:4.6,G:330,T:1.3},(f,k)=>HB.sheet(f,k%3)),
 /* two small spirits go up and fade; the pull leaves a dotted way from the match */
 twn:(A,o)=>{for(const d of[-1,1])A.add({k:'fn',x:o.x,y:o.y,T:1.5,fa:.6,d:(c,q,g)=>{const P=g.P,t=Math.floor(q.t*12)/12;NBK.draw(c,HB.tot(RMO?0:Math.floor(t*6)&1),fq(Math.max(g.L+5*P,Math.min(g.R-5*P,o.x+d*(o.r*.5+(RMO?0:22*Math.sin(t*3.2))*g.K+4*P))),P),fq(o.y-o.r*.3-(RMO?20:85*t)*g.K,P),P);}});
  if(o.tx!=null)for(let k=0;k<(RMO?0:9);k++)A.add({k:'fn',x:o.tx,y:o.ty,T:.75,fa:.6,d:(c,q,g)=>{const P=g.P,u=k/8;if(q.t<u*.32)return;const X=o.tx+(o.x-o.tx)*u,Y=o.ty+(o.y-o.ty)*u+Math.round(Math.sin(k*2.1)*2)*P;NBK.draw(c,HB.drip(k%3?0:1),fq(X,P),fq(Y,P),P);}});},
 pip:(A,o,n)=>B(A,o,Math.ceil(n*.7),{v:140,sp:3.6,G:480,T:1.1},f=>HB.pip(f)),
 geo:(A,o,n)=>{B(A,o,n,{v:205,sp:4.8,G:560,T:1.2},f=>HB.xtal(f));},
 chd:(A,o,n)=>B(A,o,n,{v:195,sp:4.4,G:560,T:1.25},f=>HB.drop(f)),
 aut:(A,o,n)=>L(A,o,n),
 hot:(A,o,n)=>B(A,o,n,{v:165,sp:4.2,G:430,T:1.2},f=>HB.shell(f)),
 pnt:(A,o,n)=>B(A,o,n,{v:185,sp:4.4,G:430,T:1.25},(f,k)=>HB.paint(f,k%3)),
 con:(A,o,n)=>B(A,o,n,{v:180,sp:4,G:560,T:1.2},(f,k)=>k%3?HB.husk(f):HB.conk(f)),
 pom:(A,o,n)=>B(A,o,n+3,{v:200,sp:4.8,G:520,T:1.25},f=>HB.aril(f)),
 brb:(A,o,n)=>B(A,o,n,{v:185,sp:4.8,G:560,T:1.1},f=>HB.barb(f)),
 mse:(A,o,n)=>B(A,o,n,{v:210,sp:4.2,G:600,T:1.1},(f,k)=>k%3?HB.snap(f):HB.husk(f))};
Object.assign(FXS,{hybfx:{ev(s,n,o,A){if(n!=='hyb'||!HYE[o.dv]||o.k==='pass')return;HYE[o.dv](A,o,VM.n(A,o.k==='up'?4:6+VM.sz(A.g,o)));for(const p of o.G||[])A.add({k:'fn',x:p[0],y:p[1],T:.4,d:(c,q,g)=>fxStar(c,fq(p[0],g.P),fq(p[1],g.P),g.P,q.t<.2?2:1,'w')});}}});}
