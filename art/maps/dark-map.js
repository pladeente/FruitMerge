/* ---------- The Blackout's map (art/maps/dark-map.js, 18 Dec 2026): a suburb in a power cut, a moonless overcast night, terraced houses with dead windows, power poles and sagging lines, a burnt-out transformer, dead street lamps, a phone box, hedges and wheelie bins, one candle in one window.
 The thing in the dark rises behind the boss stop, drawn by its own jar scene (FXS.B_dark) at its true size, its violet rim the brightest light on the map.
 The power surges back for a breath on a whole 9 s cycle (lamps and windows flash on, then die), the transformer spits sparks, moths circle the last lamp, fireflies drift on closed loops: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,bush,lamp,drift}=MK;
const C={sky:['#08080e','#0a0a12','#0c0c16','#0e0e1a','#12121e','#141422','#181826','#1c1c2a','#20202e'],
 cloud:['#1e1e2c','#181824','#12121c','#0e0e16'],roof:['#24222e','#1c1a24','#14121a'],
 g1:['#262a30','#22262c','#1e2228','#1a1e22','#16181c'],g2:['#22262c','#1e2228','#1a1e22','#16181c','#121418'],g3:['#1e2228','#1a1e22','#16181c','#121418','#0e1014'],
 brick:['#4a3a3a','#3c2e2e','#302424','#241a1a','#181010'],path:['#3e4048','#34363e','#2a2c34','#22242a','#1a1c20'],flag:['#4a4c54','#40424a','#36383e','#2c2e34','#1e2024'],
 win:['#ffe08a','#ffc84a','#c8902a'],dark:['#14161e','#1c1e28'],iron:['#4a4e58','#363a44','#262a32','#16181e'],wire:'#0a0a0e',glow:['#3a3418','#2a2612'],cand:['#ffb84a','#c86a1a'],
 hedge:['#2a3a2a','#22301e','#1a2618','#121c10'],bin:['#2e4a34','#243c2a','#1a2c1e'],red:['#7a2424','#5a1a1a','#3c1010'],spark:['#ffffff','#a8e0ff','#5aa0ff'],moth:['#a8a090','#6a6458'],fly:['#d8ff7a','#7aa03a'],
 violet:['#6a3aa0','#4a2a78'],cloth:['#5f3dc4','#4c2fa0','#3a2380','#28185c']};
const sp=sprs();
/* a row of terraced houses: brick fronts, gabled roofs, dark windows; LW lists the windows that light when the power surges */
const LW=[];
function houses(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*10;ob(G);rect(G,X,y-10,10,11,(i,j)=>j===10?C.brick[4]:i===0?C.brick[1]:i===9?C.brick[3]:j%3===0||(i+(Math.floor(j/3)%2)*2)%5===0?C.brick[3]:C.brick[2]);ol(G);
  ob(G);for(let j=0;j<5;j++)for(let i=-1+j;i<=10-j;i++)px(G,X+i,y-11-j,j===0?C.roof[2]:i===-1+j?C.roof[0]:C.roof[1]);rect(G,X+7,y-17,2,3,C.roof[1]);ol(G);
  [[2,y-8],[6,y-8],[2,y-4]].forEach(([i,Y],w)=>{ob(G);rect(G,X+i,Y,2,3,(a,j)=>a===0?C.dark[1]:C.dark[0]);ol(G);LW.push([X+i,Y]);});
  ob(G);rect(G,X+6,y-4,2,5,C.red[k%2?2:1]);ol(G);}}
/* a power pole with a crossarm and insulators */
function pole(G,x,y,h){ob(G);rect(G,x,y-h,1,h+1,C.iron[2]);rect(G,x-3,y-h+1,7,1,C.iron[1]);px(G,x-3,y-h,C.iron[0]);px(G,x+3,y-h,C.iron[0]);ol(G);}
/* a sagging wire between two points */
function wire(G,x0,y0,x1,y1,s){for(let x=x0;x<=x1;x++){const u=(x-x0)/(x1-x0),y=Math.round(y0+(y1-y0)*u+Math.sin(u*Math.PI)*s);px(G,x,y,C.wire);}}
/* the transformer box on a plinth, scorched */
function trans(G,x,y){ob(G);rect(G,x,y-7,8,8,(i,j)=>j===7?C.iron[3]:j===0?C.iron[0]:i===0?C.iron[1]:i===7?C.iron[3]:j%3===1?C.iron[3]:C.iron[2]);ol(G);px(G,x+3,y-4,'#c8a020');px(G,x+4,y-4,'#c8a020');px(G,x+3,y-3,'#2a2a2a');px(G,x+5,y-7,'#0a0a0a');px(G,x+6,y-6,'#0a0a0a');}
/* a red phone box, its light out */
function phone(G,x,y){ob(G);rect(G,x,y-12,6,13,(i,j)=>j===0||j===12?C.red[2]:i===0?C.red[0]:i===5?C.red[2]:(j>2&&j<9&&i>0&&i<5)?(j%2?C.dark[1]:C.dark[0]):C.red[1]);rect(G,x+1,y-13,4,1,C.red[1]);ol(G);}
/* a wheelie bin */
function wbin(G,x,y){ob(G);rect(G,x,y-6,5,7,(i,j)=>j===0?C.bin[0]:i===4?C.bin[2]:C.bin[1]);px(G,x,y+1,'#0a0a0a');px(G,x+4,y+1,'#0a0a0a');ol(G);}
const LAMPS=[[56,46],[86,96],[40,82],[16,140]],CAND=[73,40];
function world(){const G=cg();sky(G,C.sky,{pw:.9,lx:48,ly:120,lr:40,la:.6});
 ridge(G,x=>4+Math.floor(hs(Math.floor(x/7),2)*4)+(x%7<2?2:0),C.roof,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5});
 wall(G,2,C.brick,{st:'brick'});wall(G,4,C.brick,{st:'brick'});
 lane(G,{p:C.path,f:C.flag,st:'flag'});
 /* the top terrace: a row of houses, a power pole and its wires, a lamp */
 houses(G,64,51,3);pole(G,6,46,14);pole(G,34,40,14);wire(G,6,33,34,27,2);wire(G,6,34,34,28,3);wire(G,34,27,64,30,3);wire(G,34,28,64,31,4);
 LAMPS.forEach(([x,y])=>lamp(G,x,y,C.iron,[C.dark[1],C.dark[0]]));bush(G,16,52,3,C.hedge,3);wbin(G,92,56);
 /* the middle terrace: the transformer, the phone box, hedges and bins */
 trans(G,62,98);phone(G,74,98);bush(G,8,96,4,C.hedge,4);bush(G,92,84,3,C.hedge,2);wbin(G,44,98);wbin(G,50,98);pole(G,58,82,12);
 /* the floor */
 bush(G,6,124,3,C.hedge,2);
 return MK.cv(G);}
function fore(){const G=cg();bush(G,4,159,4,C.hedge,3);bush(G,92,159,4,C.hedge,2);return MK.cv(G);}
const sign=signs({post:C.iron,board:['#4a4048','#3a3238','#2c262a','#201a1e','#140f12'],cloth:C.cloth,
 orn:G=>{px(G,14,1,C.win[2]);px(G,14,2,C.win[2]);px(G,13,0,C.iron[0]);px(G,15,0,C.iron[0]);},
 born:G=>{px(G,16,3,C.violet[0]);px(G,17,4,C.violet[1]);px(G,16,5,C.violet[0]);}});
/* the Dark rises out of a pool of its own dark (18 Dec): the jar stops it on the jar's floor, and the pool hides that line */
const DP=MK.pool(84,11,['#050508','#0a0a10','#3a2a5a'],[C.violet[0],C.violet[1],'#1a1226'],4),beast=boss({id:'B_dark',box:[0,36,98,48],at:[0,100],z:140,keep:[[20,45,80,82]],enc:{k:'fade',dur:1.8},lay:['bg','front'],n:108,hx:48,bk:1,lv:()=>({dk:0})});
const MOTH=[['m.m','.b.'],['.m.','mbm']];
MAPS.dark={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,.5,0],[2,12,.4,40],[1,20,.6,70]],C.cloud,sp,'dkc');
  /* the surge: for half a second every 9 s every lamp and window flashes on, flickers, then dies */
  const L=t%9,on=L<.18||(L>.3&&L<.55);
  if(on){LAMPS.forEach(([x,y])=>{b.push({k:'sg',x:x-6,y:y-17,w:15,h:15,bk:1,cv:sp('sg',15,15,G=>{for(let j=0;j<15;j++)for(let a=0;a<15;a++){const d=Math.hypot(a-7,j-7);if(d<7.5&&by(a,j)<(7.5-d)/7.5*.6)px(G,a,j,C.glow[0]);}})});b.push({k:'sl',x:x+1,y:y-11,w:3,h:4,cv:sp('sl',3,4,G=>rect(G,0,0,3,4,(i,j)=>j===0?C.iron[0]:i===1&&j<3?C.win[0]:C.win[1]))});});
   LW.forEach(([x,y],i)=>{if(hs(i,5)>.35)b.push({k:'wl',x,y,w:2,h:3,bk:1,cv:sp('wl',2,3,G=>rect(G,0,0,2,3,(a,j)=>a===0&&j===0?C.win[0]:C.win[1]))});});}
  /* one candle burns in one window the whole time */
  {const f=Math.floor(t*6)%3;b.push({k:'cd'+f,x:LW[4][0],y:LW[4][1],w:2,h:3,bk:1,cv:sp('cd'+f,2,3,G=>{px(G,0,f===1?0:1,C.cand[0]);px(G,1,1,C.cand[1]);px(G,0,2,C.cand[1]);px(G,1,2,C.dark[0]);})});}
  /* the transformer spits sparks: a burst on a whole 3 s cycle */
  {const u=t%3;if(u<.5){const f=Math.floor(u*12)%3;b.push({k:'sp'+f,x:64,y:85,w:7,h:6,cv:sp('sp'+f,7,6,G=>{for(let k=0;k<5;k++){const a=k*1.25+f,r=1+f;px(G,3+Math.round(Math.cos(a)*r*1.3),3+Math.round(Math.sin(a)*r),C.spark[k%3]);}px(G,3,3,'#fff');})});}}
  /* moths circle the dead lamp in the middle terrace, on closed loops */
  for(let i=0;i<3;i++){const a=t*(2+i*.4)+i*2.1,x=Math.round(88+Math.cos(a)*(3+i)),y=Math.round(87+Math.sin(a*1.3)*2.5),fr=Math.floor(t*10+i)%2;b.push({k:'mo'+fr,x,y,w:3,h:2,cv:sp('mo'+fr,3,2,G=>grid(MOTH[fr],{m:C.moth[0],b:C.moth[1]},G,0,0))});}
  /* fireflies drift on closed loops over the hedges and the floor */
  [[14,46,0],[90,78,1.3],[10,90,2.6],[30,118,3.9],[20,150,5.2],[70,40,.7]].forEach(([x,y,ph],i)=>{const X=Math.round(x+Math.sin(t*.6+ph)*4),Y=Math.round(y+Math.sin(t*.9+ph*2)*2),lit=Math.sin(t*1.7+ph*3)>.2;if(lit)b.push({k:'ff'+(i%2),x:X,y:Y,w:1,h:1,cv:sp('ff'+(i%2),1,1,G=>px(G,0,0,C.fly[i%2]))});});
  {const f=beast.frame(t);if(f){b.push(f);b.push({k:'dpl',x:6,y:138,w:84,h:11,cv:DP,z:146});}}}};
})();
