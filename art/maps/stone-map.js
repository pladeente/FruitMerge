/* ---------- The Quarry's map (art/maps/stone-map.js, 18 Dec 2026): an open-cut quarry at a dusty sunset, terraces of banded rock cut in big blocks, rail tracks with an ore cart, a timber derrick with a swinging stone, rubble, dynamite and lanterns.
 The miner and his hill of strata stand at the boss stop, drawn by their own jar scene (FXS.B_stone) at their true size.
 The cart rolls out and back, the derrick's stone swings on a sine, dust puffs and pebbles run on fixed periods: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,crate,lamp}=MK;
const C={sky:['#3a2a3a','#4a2e3a','#5e343a','#74403a','#8c4e3a','#a6603c','#c0743e','#d88c44','#eaa650'],
 cloud:['#e8a060','#c47e4e','#9a6044','#704838'],sun:['#fff2c0','#ffd88a','#ffb860'],far:['#9a6a52','#7e5444','#623e34'],
 g1:['#b89a78','#a6886a','#94785c','#80664e','#6a5440'],g2:['#a6886a','#94785c','#80664e','#6a5440','#564434'],g3:['#94785c','#80664e','#6a5440','#564434','#443428'],
 strata:['#c8a882','#a07a5a','#7c5a42'],block:['#c4b4a0','#a89884','#8c7c6a','#6e6052','#504438'],path:['#d0b894','#bca482','#a69070','#8e7a5e','#74624a'],
 wood:['#a0784e','#7e5a38','#5e4028','#402a1a','#2a1a10'],iron:['#9aa0ac','#6e7480','#4a4e58','#2e3038'],red:['#ff6b6b','#e03131','#a51d24','#6b1418'],
 lamp:['#fff2a8','#ffd43b'],dust:['#e8d4b4','#c8b090'],cloth:['#ffd43b','#e0a820','#a87412','#6a4808'],ore:['#5a5a6a','#3a3a46','#7ab0c8']};
const sp=sprs();
/* a heap of rubble */
function rubble(G,x,y,n){for(let k=0;k<n;k++){const rx=1.5+hs(x,k)*2,X=x+(k-(n-1)/2)*2.6+(hs(k,x)-.5)*2,Y=y-(k%2)*1.5;rock(G,X,Y,rx,rx*.75,C.block);}}
/* a timber derrick: two legs, a beam out to the side and a pulley (the rope and stone swing in fx) */
function derrick(G,x,y){ob(G);rope(G,[[x-5,y,.8],[x,y-22,.7]],C.wood);rope(G,[[x+5,y,.8],[x,y-22,.7]],C.wood);rope(G,[[x-3,y-8,.5],[x+3,y-8,.5]],C.wood);rope(G,[[x,y-22,.7],[x-16,y-20,.6]],C.wood);ol(G);
 ob(G);ball(G,x-16,y-19,1.3,1.3,C.iron);ol(G);}
/* a crate of dynamite: red sticks over the lid, a fuse */
function dynamite(G,x,y){crate(G,x,y,C.wood,'c');ob(G);for(let i=0;i<3;i++){rect(G,x+1+i*2,y-10,1,4,(a,j)=>j===0?C.red[0]:C.red[1]);}px(G,x+3,y-11,C.wood[3]);px(G,x+4,y-12,C.wood[3]);ol(G);}
/* a pick stuck in a rock */
function pick(G,x,y){rock(G,x,y,3,2,C.block);ob(G);rope(G,[[x,y-2,.5],[x+3,y-8,.5]],C.wood);rope(G,[[x+1,y-9,.45],[x+6,y-7,.45]],C.iron);ol(G);}
function rails(G,x0,x1,y){for(let x=x0;x<=x1;x++){px(G,x,y,C.iron[1]);px(G,x,y+2,C.iron[1]);if(x%3===0){px(G,x,y+1,C.wood[2]);px(G,x,y+3,C.wood[3]);}}}
const CART=['.aaaaaaa.','abbbbbbba','acccccccb','acccccccb','.bbbbbbb.','..d...d..'];
function world(){const G=cg();sky(G,C.sky,{pw:1.6,lx:24,ly:22,lr:20,la:1.6});
 ob(G);ball(G,24,22,5,5,C.sun);ol(G,G.n,C.sky[6]);
 /* far quarry benches cut in steps on the horizon */
 ridge(G,x=>{const s=Math.floor(x/12);return 3+(s%3)*2+(x%12<2?-1:0)+vn(x/4,1);},C.far,{lit:2});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:12,ny:4,tint:(x,y,z,col,v,d)=>{const s=Math.floor((y+vn(x/9,z)*3)/3)%5;return s===0&&v>=1&&v<=3?C.strata[2]:s===2&&v>=2&&hs(x,y)>.5?C.strata[0]:null;}});
 wall(G,2,C.block,{st:'block',moss:[C.strata[0],C.strata[1]]});wall(G,4,C.block,{st:'block',moss:[C.strata[0],C.strata[1]]});
 lane(G,{p:C.path,f:C.block,st:'none'});
 /* drill marks on the walls: lines of round holes in the blocks */
 for(let x=3;x<W;x+=11){for(const z of[2,4]){const e=z===2?mEA(x):mEB(x);px(G,x,e+3,C.block[4]);px(G,x,e+5,C.block[4]);}}
 /* the top terrace: rails with buffers, a derrick, rubble, dynamite, a lantern */
 rails(G,62,95,40);ob(G);rect(G,62,38,2,5,C.red[2]);ol(G);derrick(G,80,57);rubble(G,92,57,3);dynamite(G,64,56);lamp(G,8,52,C.iron,[C.lamp[0],C.lamp[1]]);rubble(G,16,46,2);pick(G,38,50);
 /* the middle terrace: a big cut block on rollers, rubble, a pick, a lamp */
 ob(G);rect(G,70,84,16,9,(i,j)=>j===0?C.block[0]:i===0?C.block[1]:i===15?C.block[3]:j===8?C.block[3]:j%3===0?C.strata[1]:C.block[2]);ol(G);for(const i of[1,7,13]){ob(G);ball(G,71+i,94,1.2,1.2,C.wood);ol(G);}
 rubble(G,12,84,3);pick(G,24,80);dynamite(G,4,98);lamp(G,88,100,C.iron,[C.lamp[0],C.lamp[1]]);rubble(G,62,100,2);
 return MK.cv(G);}
function fore(){const G=cg();rubble(G,90,160,3);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,12,1,C.iron[0]);px(G,13,0,C.iron[0]);px(G,14,1,C.iron[1]);px(G,13,1,C.iron[1]);px(G,13,2,C.wood[1]);px(G,13,3,C.wood[2]);},
 born:G=>{for(let i=-1;i<=1;i++)px(G,16+i,4,C.block[1]);px(G,16,3,C.block[0]);}});
/* the miner stands on a heap of his own rubble (18 Dec, the user's second review): his jar hill is cut away along his boots, and the heap hides where the jar's floor ran */
const SMX=54,SMY=133,SM=MK.mound(30,9,C.g1,C.block.slice(1,4),4,{fl:.35}),miner=boss({id:'B_stone',box:[60,24,40,54],at:[45,84],cut:(X,Y)=>Y>75.5||(X<70.5&&Y>70),keep:[[64,28,98,77]],mask:(x,y)=>x>=SMX&&x<SMX+30&&y>SMY+SM.top[x-SMX]+1,lay:['bg'],n:29,hx:48,bk:1});
MAPS.stone={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[2,6,.3,20],[1,14,.2,70]],C.cloud,sp,'scl');
  /* the ore cart rolls out along the rails and back (a sine, so it never jumps) */
  const cx=Math.round(78+Math.sin(t*.4)*12);b.push({k:'cart',x:cx-4,y:34,w:9,h:6,cv:sp('cart',9,6,G=>{grid(CART,{a:C.ore[0],b:C.iron[2],c:C.iron[1],d:C.iron[3]},G,0,0);px(G,3,0,C.ore[2]);px(G,6,0,C.ore[1]);})});
  /* the derrick's stone swings on its rope */
  const a=Math.sin(t*1.1)*.25,rx=64+Math.round(Math.sin(a)*12),ry=38+Math.round(Math.cos(a)*12);b.push({k:'drs'+rx+'_'+ry,x:Math.min(64,rx)-2,y:37,w:Math.abs(rx-64)+5,h:ry-37+5,cv:sp('drs'+rx+'_'+ry,Math.abs(rx-64)+5,ry-37+5,G=>{const ox=Math.min(64,rx)-2;
   for(let k=0;k<=12;k++){const u=k/12;px(G,Math.round(64+(rx-64)*u)-ox,Math.round(38+(ry-38)*u)-37,C.wood[3]);}rect(G,rx-ox-2,ry-37,5,4,(i,j)=>j===0?C.block[0]:i===4||j===3?C.block[3]:C.block[1]);})});
  /* dust puffs rise off the rubble on fixed periods */
  [[92,52],[14,80],[62,96],[16,43]].forEach(([x,y],i)=>{const u=(t/3+i*.27)%1;if(u<.5){const f=Math.floor(u*8),r=1+f*.5;b.push({k:'dp'+f,x:x-3,y:y-3-f,w:7,h:5,cv:sp('dp'+f,7,5,G=>{for(let j=0;j<5;j++)for(let i2=0;i2<7;i2++){const d=Math.hypot(i2-3,(j-2)*1.3);if(d<r&&by(i2,j)>f/5)px(G,i2,j,C.dust[f>2?1:0]);}})});}});
  /* the lanterns glow */
  for(const[x,y]of[[8,52],[88,100]]){const f=Math.floor(t*4+x)%2;b.push({k:'lg'+f,x:x+1,y:y-11,w:3,h:4,cv:sp('lg'+f,3,4,G=>{px(G,1,1,f?C.lamp[0]:C.lamp[1]);px(G,1,2,C.lamp[0]);})});}
  b.push(miner.frame(t));b.push({k:'smd',x:SMX,y:SMY,w:30,h:9,cv:SM,z:140});}};
})();
