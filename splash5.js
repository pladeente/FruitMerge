/* splash5.js (v1.275): the scenes of batch 4 (DESIGN.md "Batch 4 of the 64 ideas"). Five fusions throw small bits out of the fruit itself: Wine Cellar, Soufflé, Sourdough Starter, Devilled Eggs, Apple Crumble. Five stand on the jar rim, solid, and act there: Sleepy Hollow, Venus Flytrap, Confetti Cannon, New Year's Eve, Monster Mash.
   SP5 = their poses, made with the kit of splash2.js. Loads after splash4.js. */
const SP5=(()=>{const{Z,S,L,F,T,C}=SP2,K=NBK,I=(G,i,j,c)=>K.put(G,i,j,c),hrs=['#120c22','#262040','#3f3666','#62568e','#9488bc'],clk=['#1c0a2c','#3a1450','#5e2478','#8a42a4','#bc78cc'],fir=['#8a1a10','#d8341a','#ff7a1a','#ffc02e','#fff3a8'],pmk=['#7a2408','#c04a0a','#f07a10','#ffa82e','#ffd880'],trp=['#17401a','#2f6f1c','#57a024','#8fd03a','#d2f27a'],mth=['#4a0a22','#8a1236','#c8264e','#f0567a','#ff9cb0'],ter=['#5c2010','#94391a','#c85a28','#e88a4a','#ffc08a'];
return{
 /* the horseman, the horse's hind feet at -14,0. a = how far it rears (0 to 3), t = the tail and mane blow (0, 1), g = the pumpkin's fire (0 to 2) */
 rider:(a,t,g)=>Z('hr'+a+t+g,120,130,G=>{const w=[0,.24,.5,.62][a],c0=Math.cos(w),s0=Math.sin(w),q=(x,y)=>{const X=x+13,Y=y+15;return[-13+X*c0+Y*s0,-15-X*s0+Y*c0];},l=(R,...P)=>{for(let k=0;k+1<P.length;k++)L(G,...q(P[k][0],P[k][1]),P[k][2],...q(P[k+1][0],P[k+1][1]),P[k+1][2],R);},raw=(R,P)=>{for(let k=0;k+1<P.length;k++)L(G,...P[k],...P[k+1],R);},far=hrs.slice(0,4),hoof=(x,y)=>K.part(G,()=>K.rect(G,Math.round(x)-1,Math.round(y)-2,4,2,(i)=>i<2?'#8a7a68':'#4a3f3a'));
  /* the legs away from us */
  const h1=q(-12,-14),h2=q(-16,-14);K.part(G,()=>raw(far,[[h1[0],h1[1],2.8],[-7,-8,1.9],[-9,-2,1.4]]));hoof(-9,0);
  const f=(x,b,R)=>{const p=a?[[x,-15,2.6],[x+6,-13+b,1.8],[x+4,-7+b,1.4]]:[[x,-14,2.6],[x+.6,-7,1.8],[x,-2,1.4]];K.part(G,()=>l(R,...p));const e=q(p[2][0],p[2][1]+2);hoof(e[0],e[1]);};f(9,2,far);
  /* the tail, then the body */
  K.part(G,()=>{const[x,y]=q(-19,-20);K.chain(G,[[x,y,1.6],[x-4,y-1-t,2.2],[x-7-t,y+5,2],[x-6-t*2,y+12,.8]],(i,j,s)=>s>.75?hrs[2]:K.shade(hrs,.75-.6*s,i,j,.3));});
  K.part(G,()=>{const e=(x,y,r,z)=>{const[p,o]=q(x,y);K.ell(G,p,o,r,z,S(hrs));};e(-13,-18,7,6.6);l(hrs,[-12,-18,6.2],[5,-18,6]);e(6,-18.6,6.8,6.4);l(hrs,[7,-20,5],[13,-29,3.4]);});
  K.part(G,()=>raw(hrs,[[h2[0],h2[1],3.4],[-18,-8,2.1],[-15,-2,1.6]]));hoof(-15,0);f(5,-1,hrs);
  /* the head, an ear, a red eye, the bridle */
  K.part(G,()=>{const[x,y]=q(12,-33);const[u,v]=q(14.6,-38);const[m,n]=q(15.4,-33);K.poly(G,[[x,y],[u,v],[m,n]],(i,j,b)=>hrs[b<.5?3:1]);});
  K.part(G,()=>l(hrs,[13,-31,3.7],[20.4,-26,2.4]));{const[x,y]=q(14.6,-31.6);I(G,x,y,'#ff4a2a');I(G,x+1,y,'#ffd43b');const[u,v]=q(21,-26.6);I(G,u,v,'#120c22');const[p,o]=q(17.6,-30.6),[m,n]=q(16,-25.4);K.line(G,p,o,m,n,C.brass[2]);const[r,s]=q(2,-26);K.line(G,m,n,r,s,C.brass[1]);}
  /* the mane burns */
  K.part(G,()=>{for(let k=0;k<7;k++){const[x,y]=q(11.4-k*1.5,-34+k*2.2),h=4.6-(k+t&1)*1.6;for(let j=0;j<=h;j++)for(let i=0;i<3;i++)I(G,x-j*.9-i,y-j*.5+i*.6,j>h*.66?fir[1]:j>h*.33?fir[2]:fir[3]);}},{ol:'#5a1010'});
  /* the rider: cape, leg, coat, an empty collar */
  K.part(G,()=>{const P=[[-1,-38],[-7,-38],[-12-t,-30],[-20-t*2,-20+t],[-16-t,-18],[-14-t*2,-14+t],[-9,-17],[-3,-20]].map(p=>q(...p));K.poly(G,P,(i,j,u,v)=>K.shade(clk,.35+.5*u-.25*v,i,j,.2));});
  K.part(G,()=>l(['#1c0a2c','#2c2038','#4a3a58','#6e5c80'],[-3,-23,2.8],[2.4,-17,2.2],[1.6,-11,1.8]));K.part(G,()=>{const[x,y]=q(3,-9.6);K.ell(G,x,y,2.6,1.6,S(hrs));});
  K.part(G,()=>{const P=[[-7,-37],[2,-37],[3.4,-30],[2.4,-21],[-7,-21],[-7.6,-30]].map(p=>q(...p));K.poly(G,P,(i,j,u,v)=>K.shade(clk,1-.65*u-.2*v,i,j,.2));});for(const y of[-33,-29,-25]){const[x,z]=q(-1,y);I(G,x,z,'#ffd43b');}
  K.part(G,()=>{const P=[[-8.4,-41],[-5,-38.6],[0,-38.6],[3.6,-41.4],[3,-35.6],[-7.4,-35.6]].map(p=>q(...p));K.poly(G,P,(i,j,u)=>u<.5?clk[4]:clk[2]);});{const[x,y]=q(-2.4,-38);K.ell(G,x,y,3,1.2,()=>'#e8482c');K.ell(G,x,y+.2,1.8,.7,()=>'#120c22');}
  /* his arm holds the pumpkin up: its face is alight */
  const[ax,ay]=q(-5.4,-33.6),px=ax-9.6-(a?1:0),py=ay-3+a*.6;K.part(G,()=>L(G,ax,ay,2.4,px+4,py+5,1.9,clk));K.part(G,()=>K.ell(G,px+3.4,py+5,1.9,1.7,S(['#5a4a3a','#a08868','#d8c49a','#fff0d0'])));
  K.part(G,()=>K.ell(G,px,py,5.6,4.8,(i,j,u,v,z)=>Math.abs(Math.abs(u)-.42)<.09?pmk[1]:K.shade(pmk,K.lit(u,v,z),i,j,.2)));K.part(G,()=>K.rect(G,px-1,py-7,2,2,(i)=>trp[i?1:2]));
  const lt=['#5a1606','#fff3a8','#ffffff'][g];for(const[i,j]of[[-4,-1],[-3,-1],[-3,-2],[-2,-1],[3,-1],[2,-1],[2,-2],[1,-1],[-4,1],[-3,2],[-2,1],[-2,2],[-1,2],[0,1],[0,2],[1,2],[2,1],[2,2],[3,1],[-1,3],[0,3]])I(G,px+i,py+j,lt);if(g)for(const[i,j]of[[-4,0],[-3,0],[-2,0],[1,0],[2,0],[3,0],[-1,1],[1,1],[-3,3],[-2,3],[1,3],[2,3]])I(G,px+i,py+j,'#8a2a08');}),
 /* the flytrap, from the front: o = how far its jaws are open (0 shut to 8), l = it leans, c = what it chews (a colour) */
 trap:(o,l,c)=>Z('tr'+o+','+l+','+(c||''),90,120,G=>{const hx=l,hy=-29;
  K.part(G,()=>K.chain(G,[[0,-9,2],[-1.6+l*.2,-15,1.9],[hx*.8,hy+8,2.2]],(i,j,s,n)=>K.shade(trp,.6-.45*n,i,j,.3)));
  /* a leaf each side, a small trap on its own stalk */
  for(const d of[-1,1]){K.part(G,()=>K.poly(G,[[0,-9],[d*5,-13.6],[d*12,-15],[d*16.4,-11.4],[d*11,-10],[d*5,-8.6]],(i,j,u,v)=>Math.abs(j+10.4+Math.abs(i)*.26)<.6?trp[4]:K.shade(trp,.82-.45*v-(d>0?.2:0),i,j,.2)));
   const X=d*13+l*.3,Y=d<0?-21:-18.6;K.part(G,()=>K.chain(G,[[d*2,-10,1.2],[d*9,-13,1.1],[X,Y+3,1.1]],(i,j,s,n)=>K.shade(trp,.55-.4*n,i,j,.2)));K.part(G,()=>K.ell(G,X,Y,4.2,3.4,(i,j,u,v)=>Math.abs(v+.05)<.2?mth[2]:K.shade(trp,.75-.35*u-.35*v,i,j,.2)));for(let k=-3;k<=3;k+=2)I(G,X+k,Y+(k+3&2?1:-1),'#fff8d0');}
  /* the mouth, its hairs, then the two jaws and their teeth */
  const W=14,u0=hy-1-o*.62,d0=hy+1+o*.62;
  if(o>0){K.part(G,()=>K.ell(G,hx,hy,W-1,o*.62+5,(i,j,u,v)=>K.shade(mth,.62-.5*Math.abs(u)-.28*v*-1-.25*(1-Math.abs(v)),i,j,.3)));for(const[x,y]of[[-5,-1],[0,1],[5,-1]])if(o>4)for(let k=0;k<3;k++)I(G,hx+x,hy+y-k,k===2?'#fff3a8':mth[4]);}
  const jaw=(d,y)=>{K.part(G,()=>{for(let j=0;j<=10;j++)for(let i=-W;i<=W;i++){const b=1.8*(1-(i/W)**2),z=j+b*(o>0?.9:0);if((i/W)**2+(z/9.6)**2>1)continue;const Y=y+d*z;I(G,hx+i,Y,z<b*.9+2.2&&o>0?(i<-2?mth[4]:i>6?mth[2]:mth[3]):K.shade(trp,(d<0?.92:.62)-.3*i/W-(d<0?-.02:.04)*z,i,Math.round(Y),.3));}});};
  jaw(1,d0);jaw(-1,u0);
  for(let k=0;k<7;k++){const x=Math.round((k-3)*3.9),b=1.8*(1-(x/W)**2)*(o>0?.9:0),n=o>0?4:3;if(k%2===0||o>0){for(let j=0;j<n;j++){I(G,hx+x,u0-b+1+j-(o>0?0:1),j===n-1?'#ffffff':'#f6f0b8');}}const x2=x+2;if(k<6)for(let j=0;j<n;j++)I(G,hx+x2,d0+b-1-j+(o>0?0:1),j===n-1?'#ffffff':'#f6f0b8');}
  for(const[x,y]of[[-6,-6.4],[-2,-7.4],[-9,-4]])I(G,hx+x,u0+y,trp[4]);
  if(c)for(const[i,h]of[[-W+3,3],[W-4,4],[1,2]])K.part(G,()=>K.rect(G,hx+i,hy+1,2,h,(a,b)=>a||b===h-1?c:'#ffffff'));
  /* the pot */
  K.part(G,()=>K.poly(G,[[-8,-8],[8,-8],[6,0],[-6,0]],(i,j,u,v)=>K.shade(ter,1-.7*u-.1*v,i,j,.2)));K.part(G,()=>K.rect(G,-10,-11,20,4,(i,j,w)=>K.shade(ter,1.08-.7*i/w-.08*j,i,j,.2)));for(let k=-6;k<=2;k+=4){I(G,k,-5,'#ffe0b0');I(G,k+1,-4,'#ffe0b0');I(G,k+2,-5,'#ffe0b0');}}),
 /* the party cannon: r = how far the barrel has kicked back, m = its mouth (0 loaded with paper, 1 flash, 2 empty) */
 gun:(r,m)=>Z('gn'+r+','+m,110,110,G=>{const a=-.86,c0=Math.cos(a),s0=Math.sin(a),q=(u,v=0)=>[-3+(u-r)*c0-v*s0,-15+(u-r)*s0+v*c0],R=C.red,au=C.brass;
  K.part(G,()=>L(G,-3,-12,2.4,-19,-2.4,1.9,C.wood));K.part(G,()=>K.rect(G,-22,-3,6,3,(i,j)=>C.steel[j?1:3]));
  K.part(G,()=>{const[x,y]=q(-9.6);K.ell(G,x,y,2.5,2.5,S(au));});
  K.part(G,()=>L(G,...q(-3),6.4,...q(19),5.4,R));
  const ring=(u,h,w)=>K.part(G,()=>K.poly(G,[q(u-w,-h),q(u+w,-h),q(u+w,h),q(u-w,h)],(i,j)=>{const v=((i+.5+3)*-s0+(j+.5+15)*c0)/h;return K.shade(au,.62-.5*v,i,j,.2);}));ring(-5,7,1.3);ring(7,6.4,1.1);ring(20,7.4,1.8);
  {const[x,y]=q(13.6);for(const[i,j]of[[0,-3],[0,-2],[-1,-1],[0,-1],[1,-1],[-3,0],[-2,0],[-1,0],[0,0],[1,0],[2,0],[3,0],[-1,1],[0,1],[1,1],[-2,2],[-1,2],[1,2],[2,2]])I(G,x+i,y+j,i+j<0?'#ffffff':'#ffd43b');}
  if(m===0)for(const[u,v,k]of[[23,-4,0],[24,-1,1],[23.4,2,2],[22.6,5,3],[25.6,1,4],[25,-3,3]]){const[x,y]=q(u,v);K.part(G,()=>K.rect(G,x-1,y-1,2,2,['#ff5fa8','#3fd0c0','#ffd43b','#8e5bff','#7bc950'][k]));}
  if(m===1)K.part(G,()=>{const P=[];for(let k=0;k<12;k++){const w=k/12*6.2832,z=k&1?4.4:10;P.push([q(27)[0]+Math.cos(w)*z,q(27)[1]+Math.sin(w)*z]);}K.poly(G,P,(i,j)=>{const d=Math.hypot(i-q(27)[0],j-q(27)[1]);return d<3.4?'#ffffff':d<6?'#fff3a8':'#ffc02e';});},{ol:'#c04a0a'});
  /* the wheel */
  K.part(G,()=>K.ell(G,-3,-9,9.4,9.4,(i,j,u,v)=>{const d=Math.hypot(u,v),t=Math.abs(((Math.atan2(v,u)+r*.12+6.2832)%.7854)-.3927);if(d<.26)return K.shade(au,.7-.6*(u+v),i,j,.2);if(d>.74)return d>.9?C.wood[1]:K.shade(C.wood,.68-.4*(u+v),i,j,.2);return t*d<.085?C.wood[3]:null;}));}),
 /* the board counts the drops to the next Rocket. n = 1 to 6, 0 = it is in your hand; b = which bulbs are lit */
 board:(n,b)=>Z('bd'+n+','+b,90,110,G=>{const D=[['#..#','#..#','#..#','#..#','....','#..#'],['..#.','.##.','..#.','..#.','..#.','.###'],['.##.','#..#','...#','..#.','.#..','####'],['####','...#','.##.','...#','#..#','.##.'],['#..#','#..#','####','...#','...#','...#'],['####','#...','###.','...#','#..#','.##.'],['.##.','#...','###.','#..#','#..#','.##.']][n];
  for(const d of[-1,1]){K.part(G,()=>L(G,d*8,-9,1.6,d*11,-1,1.5,C.steel));K.part(G,()=>K.rect(G,d*11-3,-2,6,2,(i,j)=>C.steel[j?1:2]));}
  K.part(G,()=>K.rect(G,-15,-35,30,28,(i,j,w,h)=>i<4||i>w-5||j<4||j>h-5?K.shade(C.plum,.95-.5*i/w-.012*j,i,j,.2):K.shade(['#0c0818','#181030','#241a44'],.9-.02*j-.01*i,i,j,.2)));
  for(let k=0;k<9;k++)for(const y of[-34,-10]){const x=-14+k*3.4;const on=(k+(y===-10?1:0)+b)%2===0;I(G,x,y+(y===-10?1:0),on?'#ffffff':'#ffb03a');I(G,x+1,y+(y===-10?1:0),on?'#ffe45c':'#a85a12');}
  for(let k=0;k<6;k++)for(const x of[-14,13]){const on=(k+b+(x>0?1:0))%2===0;I(G,x,-30+k*3.4,on?'#ffffff':'#ffb03a');I(G,x,-29+k*3.4,on?'#ffe45c':'#a85a12');}
  D.forEach((r,j)=>{for(let i=0;i<4;i++)if(r[i]==='#'){K.rect(G,-8+i*4,-30+j*3,4,3,(a,z)=>n===0?['#ff9ad8','#ffe45c','#8ae8ff'][j%3]:z===2||a===3?'#ffb03a':z===0||a===0?'#fff3a8':'#ffd43b');}});
  /* a paper party hat sits on its corner */
  K.part(G,()=>K.poly(G,[[-17,-34],[-7,-37],[-14,-43]],(i,j,u,v)=>(i-j+99)%5<2?'#ffd43b':u<.45?'#ff6ab0':'#c02878'));K.part(G,()=>K.ell(G,-14,-43,1.8,1.8,S(C.cream||C.steel)));}),
 /* the bottle the Rocket stands in, and the Rocket */
 bottle:()=>Z('bo',30,50,G=>{K.part(G,()=>K.poly(G,[[-1.8,-19],[1.8,-19],[2,-13],[5,-9.6],[5,0],[-5,0],[-5,-9.6],[-2,-13]],(i,j,u,v)=>K.shade(['#0c2a1c','#14502c','#23803c','#5cc060','#c8f4a8'],.86-.62*u,i,j,.2)));K.part(G,()=>K.rect(G,-2,-20,5,3,(i,j)=>C.brass[4-Math.min(3,i)]));K.part(G,()=>K.rect(G,-5,-8,10,5,(i,j,w)=>j===2&&i>1&&i<8?'#c02878':i<w*.6?'#fff6dc':'#e6cf9c'));}),
 rocket:f=>Z('rk'+f,30,60,G=>{K.part(G,()=>K.rect(G,0,-6,1,18,(i,j)=>j&1?C.wood[3]:C.wood[2]));for(const d of[-1,1])K.part(G,()=>K.poly(G,d<0?[[-3,-10],[-7,-4],[-3,-5]]:[[4,-10],[8,-4],[4,-5]],C.teal[d<0?3:1]));K.part(G,()=>K.rect(G,-3,-19,7,14,(i,j)=>(i+j)%6<2?(i<3?'#ffffff':'#d8d2f0'):i<2?C.red[3]:i<5?C.red[2]:C.red[1]));K.part(G,()=>K.poly(G,[[-5,-19],[.5,-28],[6,-19]],(i,j,u)=>K.shade(C.brass,1.05-.75*u,i,j,.2)));
  if(f)K.part(G,()=>{const h=f===1?7:10;for(let j=0;j<h;j++){const w=2.6*(1-j/h);for(let i=-3;i<=3;i++)if(Math.abs(i)<=w)I(G,i+.5,-4+j,j<h*.35?'#fff3a8':j<h*.7?'#ffc02e':'#ff7a1a');}},{ol:'#a03010'});}),
 /* the laboratory: a steel table, two coils. The melon on it: s = 0 asleep, 1 breathing in, 2 alive (arms up), 3 alive, arms the other way; z = the coils glow */
 lab:(s,z)=>Z('lb'+s+','+z,110,120,G=>{const al=s>1,y=-22-(s===1?1:0)-(al?3:0),sk=trp,hr=['#0c0818','#1c1430','#352a50','#5a4a7a'];
  for(const d of[-1,1]){const X=d*20;K.part(G,()=>K.rect(G,X-1,-31,3,22,(i,j)=>j%3===0?C.brass[1]:C.brass[3-i]));K.part(G,()=>K.poly(G,[[X-3,-13],[X+4,-13],[X+5,-9],[X-4,-9]],(i,j,u)=>K.shade(C.steel,.8-.6*u,i,j,.2)));K.part(G,()=>K.ell(G,X+.5,-34,3.8,3.8,z?((i,j,u,v)=>u*u+v*v<.3?'#ffffff':'#8ae8ff'):S(C.steel)),{ol:z?'#1f6fc0':'#2a1a3a'});}
  /* arms */
  for(const d of[-1,1])if(al){const h=(s===3)===(d>0)?-3:1;K.part(G,()=>{L(G,d*8,y+4,2.6,d*14,y-4+h*.5,2.4,sk);L(G,d*14,y-4+h*.5,2.3,d*13,y-12+h,2,sk);});K.part(G,()=>{K.ell(G,d*13,y-14+h,3,2.8,S(sk));for(const k of[-2,0,2])I(G,d*13+k,y-17+h,sk[3]);});}
  if(al){K.part(G,()=>K.poly(G,[[-6,y+9],[6,y+9],[12,-14],[12.6,-8],[-12.6,-8],[-12,-14]],(i,j,u,v)=>Math.abs(i)<2?'#e8e2f4':K.shade(['#1c1430','#352a50','#54467a','#7c6ca8'],.9-.6*u-.15*v,i,j,.2)));}
  /* the head: a melon with stripes, flat black hair, stitches, bolts */
  K.part(G,()=>K.rect(G,-13,y-1,26,4,(i,j)=>C.steel[j<1?4:j<3?3:1]));
  K.part(G,()=>K.poly(G,[[-10,y-9],[10,y-9],[11,y-3],[10.4,y+5],[7,y+11],[-7,y+11],[-10.4,y+5],[-11,y-3]],(i,j,u,v)=>{const w=Math.abs(((i+40+Math.round(Math.sin(j*.9)))%7)-3);return K.shade(sk,.95-.45*u-.3*v-(w<1?.32:0),i,j,.25);}));
  K.part(G,()=>K.poly(G,[[-11,y-8],[-10,y-13],[10,y-13],[11,y-8],[8.6,y-5],[6,y-8],[3,y-5],[0,y-8],[-3,y-5],[-6,y-8],[-8.6,y-5]],(i,j,u,v)=>K.shade(hr,.8-.4*u-.35*v,i,j,.2)));
  for(const d of[-1,1])if(al){K.rect(G,d*4.6-2,y-2,5,4,(i,j)=>(i===0||i===4)&&(j===0||j===3)?null:'#ffffff');K.rect(G,d*4.6-(d<0?0:0),y-1,2,2,'#c02020');}else for(let k=-2;k<=2;k++)I(G,d*4.6+k,y+(Math.abs(k)===2?0:1),'#0c2a10');
  if(al){K.rect(G,-5,y+4,11,4,(i,j)=>(i===0||i===10)&&j===3?null:j===0&&(i===2||i===7||i===8||i===3)?'#ffffff':'#3a0a20');}else for(let k=-3;k<=3;k++)I(G,k,y+6,'#0c2a10');
  for(let k=0;k<7;k++)I(G,8-(k>3?1:0),y-4+k,'#0c2a10');for(const k of[1,4])for(const d of[-1,1])I(G,8-(k>3?1:0)+d,y-4+k,'#d2f27a');
  /* the table over its chin */
  for(const d of[-1,1])K.part(G,()=>K.rect(G,d*18-1,-6,3,6,(i)=>C.steel[3-i]));K.part(G,()=>K.rect(G,-26,-10,53,5,(i,j,w)=>j===0?'#ffffff':K.shade(C.steel,.85-.5*i/w-.1*j,i,j,.2)));
  if(!al)for(const d of[-1,1])K.part(G,()=>{K.ell(G,d*12,-10.6,3.4,2.4,S(sk));for(const k of[-2,0,2])I(G,d*12+k,-9,sk[0]);});
  K.part(G,()=>K.poly(G,[[-8,-10],[8,-10],[9,-2],[5,-4],[2,-1.6],[-2,-4],[-6,-1.6],[-9,-3]],(i,j,u,v)=>(i+j+90)%7<2?'#c9d4f0':K.shade(['#a8b4d8','#d4dcf0','#ffffff'],.95-.5*u-.2*v,i,j,.2)));}),
 /* small things thrown out of a fruit */
 cork:a=>SPX.keep('ck'+a,()=>SPX.poly(new Map(),[[-2.2,-2],[2.2,-2],[1.7,2.6],[-1.7,2.6]],a*.7854,(x,y)=>y>1.4?'#8e1238':x<-.8?'#f0cc94':x>.9?'#a8743c':'#d4a464')),
 flame:f=>SPX.grid('fm'+f,[['..r..','..o..','.oro.','.oyo.','royor','.owo.'],['.r...','.ro..','..oo.','.oyor','.owyo','..wo.'],['...r.','..or.','.oo..','royo.','oywo.','.ow..']][f],2,5,{r:'#d8341a',o:'#ff7a1a',y:'#ffc02e',w:'#fff3a8'}),
 crumb:k=>SPX.grid('cb'+k,[['.ab.','abbc','.cc.'],['ab.','bbc','.cc'],['ab','bc']][k],1,1,{a:'#ffe9ae',b:'#e0a448',c:'#a8641e'})
 };})();
/* steam: a puff of two or three round lobes, whole cells, it thins out as it climbs */
const spPuf=(c,x,y,P,r,u)=>{const q=u>.75?r-2:u>.45?r-1:r;if(q<1)return;for(const[a,b,m,col]of[[0,1,0,'#a9a4c4'],[0,0,0,'#e8e6f4'],[-1,-1,-1,'#ffffff']]){const R=q+m;if(R<0)continue;for(let j=-R;j<=R;j++){const w=Math.floor(Math.sqrt((R+.35)**2-j*j));fxR(c,x+(a-w)*P,y+(b+j)*P,P,col,2*w+1,1);}}},
/* drops that fly out, hit the glass and run down it */
 spWet=(A,x,y,n,C,o={})=>{if(RMO)n=Math.min(n,3);for(let k=0;k<n;k++){const a=-Math.PI*(.12+.76*((k*61%17)/16)),v=(o.v||230)*(.75+(k*37%10)*.05);A.add({k:'fn',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:820,T:1.7,fa:.8,d:(c,q,g)=>{const P=g.P;if(!q.st&&(q.x<=g.L+2*P||q.x>=g.R-3*P)){q.st=1;q.sx=q.x<=g.L+2*P?g.L+P:g.R-3*P;q.sy=q.y;q.vx=0;q.vy=20+k%4*9;q.g=0;q.T=q.t+1.5;}const X=q.st?q.sx:q.x,l=q.st?Math.max(1,Math.round((q.y-q.sy)/P)):0;if(q.st){fxR(c,X-P,q.sy-P,P,C[0],4,2);for(let j=0;j<l;j++)fxR(c,X,q.sy+j*P,P,j%5===4?C[1]:C[0],2,1);}else if(q.vy>0&&q.y>g.bot-2*P)q.T=q.t;fxR(c,X-P,q.y-P,P,C[0],3,4);fxR(c,X,q.y,P,C[1],1,2);fxR(c,X-P,q.y,P,C[2]);}});}};
Object.assign(FXS,{
 /* the cork pops, red wine splashes and runs down the glass */
 wine:{ev(s,n,o,A,g){if(n!=='wine'||!(s.p>0))return;const y=o.y-o.r*.8;spWet(A,o.x,y,o.k==='mg'||o.top?13:9,['#7a1038','#c8244e','#ff8aa0'],{v:o.top?290:230});
  if(o.k==='up')spBits(A,o.x,y,1,{v:360,sp:0,G:760,T:1.15,a0:-Math.PI/2+(o.x>(g.L+g.R)/2?-.3:.3)},(c,x,y,P,t)=>fxBlob(c,x,y,P,SP5.cork(RMO?0:Math.floor(t*14)&7)));
  spBits(A,o.x,y,7,{v:120,sp:3.2,G:-30,T:.7},(c,x,y,P,t,k)=>{const r=1+(k&1);fxR(c,x,y,P,'#ffd0dc',r,r);});}},
 /* it rises: steam and a little sugar. It is hit: the crust breaks into golden crumbs */
 souffle:{ev(s,n,o,A,g){if(n!=='souffle'||!(s.p>0))return;const y=o.y-o.r*.9;if(o.k==='fall'){spBits(A,o.x,y,15,{v:210,sp:3.4,G:560,T:1.2},(c,x,y,P,t,k)=>fxBlob(c,x,y,P,SP5.crumb(k%3)));spBits(A,o.x,y,5,{v:70,sp:2.6,G:-20,T:.9},(c,x,y,P,t,k)=>spPuf(c,x,y,P,2+(k&1),t/.9));return;}
  spBits(A,o.x,y,o.top?8:5,{v:85,sp:1.5,G:-60,T:1.15,dl:.05},(c,x,y,P,t,k)=>spPuf(c,x+(RMO?0:Math.round(Math.sin(t*6+k*2)*1.5))*P,y,P,2+(k&1),t/1.1));spBits(A,o.x,y,8,{v:170,sp:3,G:430,T:.95},(c,x,y,P,t,k)=>fxR(c,x,y,P,['#ffffff','#ffcf5a','#ffe9ae'][k%3],k%3?2:1,1));}},
 /* a bud: the dough stretches, snaps, flour flies. Its merge: bubbles and flour */
 starter:{ev(s,n,o,A,g){if(n!=='starter'||!(s.p>0))return;if(o.k!=='mg')A.add({k:'fn',x:o.x,y:o.y,T:.5,fa:1,d:(c,q,g)=>{const P=g.P,t=SPX.stp(q.t,16)/16,u=Math.min(1,t/.22),x1=o.x+(o.bx-o.x)*(.55+.75*u),y1=o.y+(o.by-o.y)*(.55+.75*u),x0=o.x+o.d*o.r*.5,y0=o.y-o.r*.4,m=t<.24?1:1-Math.min(1,(t-.24)/.2),n=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)/P));for(const w of[1,0])for(let k=0;k<=n;k++){const v=k/n;if(m<1&&v>m*.45&&v<1-m*.45)continue;const r=Math.max(1,Math.round((o.br/P*.55)*(Math.abs(v-.5)*1.7+.12)*(1-.3*u)));const X=x0+(x1-x0)*v,Y=y0+(y1-y0)*v+(m<1?Math.sin(v*3.14)*2*P:0),q2=r+w;for(let j=-q2;j<=q2;j++){const z=Math.floor(Math.sqrt((q2+.35)**2-j*j));fxR(c,X-z*P,Y+j*P,P,w?'#8a5f30':j>r*.4?'#dcb880':'#f6e3bc',2*z+1,1);}}}});
  const X=o.k==='mg'?o.x:o.bx,Y=o.k==='mg'?o.y:o.by;spBits(A,X,Y,12,{v:140,sp:5.6,G:190,T:.9},(c,x,y,P,t,k)=>fxR(c,x,y,P,['#ffffff','#f3e6cc','#ffffff','#e0c89a'][k&3],1+(k%3===0?1:0),1+(k%3===0?1:0)));
  spBits(A,X,Y,o.k==='mg'?7:4,{v:90,sp:2.8,G:-150,T:.95},(c,x,y,P,t,k)=>{const r=1+(k&1);if(t>.7){fxStar(c,x,y,P,1,'w');return;}for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt((r+.35)**2-j*j));fxR(c,x-w*P,y+j*P,P,Math.abs(j)===r?'#c89a5a':'#fff0d0',2*w+1,1);if(Math.abs(j)<r){fxR(c,x-w*P,y+j*P,P,'#c89a5a');fxR(c,x+w*P,y+j*P,P,'#c89a5a');}}});}},
 /* little flames run along the way to its match, paprika falls behind them */
 eggs:{ev(s,n,o,A,g){if(n!=='eggs'||!(s.p>0)||o.k==='mg')return;const D=Math.hypot(o.tx-o.x,o.ty-o.y),N=o.o?Math.max(3,Math.min(9,Math.round(D/(13*g.K)))):5;for(let k=0;k<(RMO?Math.min(4,N):N);k++){const u=(k+.5)/N,a=k/N*6.2832,X=o.o?o.x+(o.tx-o.x)*u:o.x+Math.cos(a)*o.r,Y=o.o?o.y+(o.ty-o.y)*u:o.y+Math.sin(a)*o.r;A.add({k:'fn',x:X,y:Y,T:.6+k*.04,dl:k*.04,fa:1,d:(c,q,g)=>{const P=g.P,t=SPX.stp(q.t-k*.04,14);if(t<0||t>7)return;if(t>5){fxR(c,X,Y-3*P,P,'#ff7a1a',1,2);return;}fxBlob(c,fq(X,P),fq(Y,P),P,SP5.flame((t+k)%3));}});}
  spBits(A,o.x,o.y,14,{v:190,sp:5.4,G:360,T:1},(c,x,y,P,t,k)=>fxR(c,x,y,P,['#d8341a','#ff7a1a','#a5142a'][k%3],k%4?1:2,1));for(const[x,y]of o.G||[])spBits(A,x,y,7,{v:140,sp:5.8,G:420,T:.8},(c,X,Y,P,t,k)=>fxR(c,X,Y,P,['#ffffff','#ffc62e','#f0e8f0'][k%3],2,1+(k&1)));}},
 /* it falls apart: crumbs drop on the fruit under it, and they steam as they grow */
 crumble:{ev(s,n,o,A,g){if(n!=='crumble'||!(s.p>0))return;spBits(A,o.x,o.y,18,{v:150,sp:5.6,G:640,T:1.25},(c,x,y,P,t,k)=>fxBlob(c,x,y,P,SP5.crumb(k%3)));for(const[x,y,r]of o.G||[]){for(let k=0;k<(RMO?2:6);k++){const X=x+(k-2.5)*r*.3;A.add({k:'fn',x:X,y:y-r,T:.8+k%3*.08,dl:0,fa:.8,d:(c,q,g)=>{const P=g.P,t=SPX.stp(q.t-(k*5%6)*.05,20)/20;if(t<0)return;const Y=Math.min(y-Math.sqrt(Math.max(0,r*r-(X-x)**2)),y-r-46*g.K+520*g.K*t*t);fxBlob(c,fq(X,P),fq(Y,P),P,SP5.crumb((k+1)%3));}});}
   spBits(A,x,y-r,4,{v:75,sp:1.3,G:-50,T:1.3,dl:.09},(c,X,Y,P,t,k)=>spPuf(c,X+(RMO?0:Math.round(Math.sin(t*6+k*2)*1.5))*P,Y,P,2,t/1.1));}}},
 /* the headless horseman: his horse rears at every pop and the pumpkin flares */
 hollow:{x:g=>fxBX('hollow',.7,46,g),ev:spEv('hollow',2,1),back:spBk((c,x,y,g,f,t)=>{const on=f>=0&&f<22,a=on?[1,2,3,3,3,3,3,3,3,3,2,2,3,3,3,3,2,1,1,0,0,0][f]:0,b=RMO?0:SPX.stp(t,on?8:3)&1;spD(c,SP5.rider(a,b,on&&f<18?1+(f&1):RMO?0:SPX.stp(t,5)%7===0?1:0),x,y,g);if(on&&f>17&&f<22)for(const d of[8,14])spD(c,SP2.puff(f>19?1:0,'d'),x+d*g.P,y-2*g.P,g);})},
 /* the flytrap: it opens wider as the hungriest fruit gets close to its meal, then snaps and chews */
 flytrap:{x:g=>fxBX('flytrap',.3,40,g),ev(s,n,o,A){if(n==='flytrap'&&o.k==='eat'&&s.p>0&&!(s.fq>A.t-.8)){s.fq=A.t;s.fc=(FRUIT[(o.G[0]||[])[3]]||FRUIT[0])[0];}},back(c,g,s,t,A){spBk((c,x,y,g,f,t)=>{const on=f>=0&&f<26,h=Math.max(0,Math.min(3,4-(s.l&&s.l.hg||9))),w=RMO?0:[0,0,1,1,0,0,-1,-1][SPX.stp(t,2)&7],o=on?[8,8,4,0,0,0,1,2,0,0,1,2,0,0,1,2,0,0,0,0,1,1,2,2,2,2][f]:2+h*2+(h===3&&!RMO&&SPX.stp(t,5)&1);spD(c,SP5.trap(o,on?(f<3?0:f<20?[0,1,0,-1][f>>1&3]:0):w,on&&f>2&&f<18&&(f&3)<2?s.fc:0),x,y,g);}).call(this,c,g,s,t,A);}},
 /* the cannon kicks back and a cloud of paper comes down over the rim; a little of it flies out of the Cracker too */
 confetti:{x:g=>fxBX('confetti',.14,48,g),ev(s,n,o,A,g){if(n!=='confetti'||!(s.p>0))return;const cs=['#ff5fa8','#3fd0c0','#ffd43b','#8e5bff','#7bc950','#ff8a3c'],bit=(c,x,y,P,t,k)=>{const f=(Math.floor(t*11)+k)&3;fxR(c,x,y,P,cs[k%6],[2,1,2,1][f],[1,2,2,1][f]);};spBits(A,o.x,o.y,9,{v:190,sp:5,G:380,T:1},bit);if(s.fq>A.t-.7)return;s.fq=A.t;const P=Math.max(2,Math.round(fxBP(g)*.75)),X=this.x(g)+12*P,Y=fxRim(g)-36*P;spBits(A,X,Y,16,{v:330,sp:1.5,a0:-.95,G:300,T:1.8,dl:.008},(c,x,y,P,t,k)=>{if(k%4===0)for(let j=0;j<5;j++)fxR(c,x+Math.round(Math.sin(t*9+j*1.1+k)*1.6)*P,y-j*P,P,cs[k%6],2,1);else bit(c,x,y,P,t,k);});},
  back:spBk((c,x,y,g,f,t)=>{const on=f>=0&&f<20,r=on?[0,5,6,6,5,4,3,2,1,1,0,0,0,0,0,0,0,0,0,0][f]:0;spD(c,SP5.gun(r,on?(f<3?1:f<17?2:0):0),x,y,g);if(on&&f>1&&f<9)spD(c,SP2.puff(Math.min(3,f>>1)),x+(12+f)*g.P,y-(34+f)*g.P,g);})},
 /* the board counts down, the Rocket leaves its bottle and bursts over the rim */
 nye:{x:g=>fxBX('nye',.8,52,g),ev:spEv('nye',2.4,1),back(c,g,s,t,A){const m=s.l||{},T=Math.max(1,Math.min(6,m.n||6));spBk((c,x,y,g,f,t)=>{const P=g.P,on=f>=0&&f<30,X=x+17*P,bl=RMO?0:SPX.stp(t,on?8:2)&1;spD(c,SP5.board(m.cu?0:T,bl),x-8*P,y,g);const up=on?(f<9?Math.min(9,f*f*.3):-1):0,bk=on&&f>24?(30-f)*2:0;
   if(up>=0)spD(c,SP5.rocket(on&&up>=0?1+(f&1):m.cu&&!RMO?1+(SPX.stp(t,8)&1):0),X,y-(12+up)*P,g);else if(f>24)spD(c,SP5.rocket(0),X,y-(12+bk)*P,g);spD(c,SP5.bottle(),X,y,g);
   if(on&&f>=9&&f<24){const r=[3,5,7,9,10,10,11,11,11,11,11,11,11,11,11][f-9],Y=y-33*P,q=f-9;for(let k=0;k<16;k++){const a=k/16*6.2832,R=k&1?r:r*.62,dy=q>5?(q-5)*(q-5)*.09:0;if(q>10&&(k+q)%3)continue;const col=['#f0358a','#ff9a1a','#1f9fe0','#3fae3a'][(k>>1)&3];for(let j=0;j<(q<8?3:1);j++){const R2=R-j*1.6;if(R2<1)continue;fxR(c,X+Math.round(Math.cos(a)*R2)*P,Y+Math.round(Math.sin(a)*R2+dy)*P,P,j===2?'#fff3a8':col,j?1:(q<9?2:1),j?1:(q<9?2:1));}}if(q<2)fxStar(c,X,Y,P,3,'y');}}).call(this,c,g,s,t,A);}},
 /* lightning jumps from the coils to the bolts: the melon sits up, alive */
 mash:{x:g=>fxBX('mash',.5,56,g),ev:spEv('mash',2.2,1),back:spBk((c,x,y,g,f,t)=>{const P=g.P,on=f>=0&&f<28,zp=on&&f<14&&(f&3)!==3,tw=!RMO&&!on&&SPX.stp(t,6)%31===0;spD(c,SP5.lab(on&&f>4?(f<24?2+(f>>2&1):1):RMO?0:SPX.stp(t,1.4)&1,zp||tw?1:0),x,y,g);
  if(zp){const Y=f>4?-25:-22;for(const d of[-1,1])for(const[w,col]of[[3,'#1f6fc0'],[1,'#ffffff']]){let a=20,b=-34;for(let k=0;k<7;k++){const u=(k+1)/7,a2=20-9*u,b2=-34+(Y+34)*u+(k<6?((k*5+f*3)%5-2)*1.4:0),n=Math.max(1,Math.ceil(Math.max(Math.abs(a2-a),Math.abs(b2-b))));for(let q=0;q<n;q++)fxR(c,x+(d*Math.round(a+(a2-a)*q/n)-(w>>1))*P,y+(Math.round(b+(b2-b)*q/n)-(w>>1))*P,P,col,w,w);a=a2;b=b2;}}}})}
});
