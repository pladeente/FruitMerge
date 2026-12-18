/* ---------- The Lodestone's map (art/maps/lode-map.js, 18 Dec 2026): a scrapyard at dusk. A tangerine sky over a skyline of crushed-car stacks, chain-link fencing with barbed wire, junk heaps of tyres, fridges and pipes, a yard crane whose electromagnet swings on its cable, Old Rusty the junk car watching you with its headlight eyes, oil drums, a NO MAGNETS sign swinging on one nail, and a dog kennel.
 The Lodestone and his horseshoe magnet hover at the boss stop, drawn by his own jar scene (FXS.B_lode) at his true size: a small boss.
 The crane swings, the sign swings and the headlights blink on whole cycles, sparks spit from a cutting torch on a whole 5 s cycle, crows drift and wrap: nothing visibly restarts. ---------- */
(function(){const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,signs,clouds,boss,rock,crate,fence,drift,tufts}=MK;
const C={sky:['#2a1a3a','#3a1e40','#4e2444','#682c44','#843842','#a24a3e','#c0603a','#dc7a3a','#f09a44'],cloud:['#a84a4a','#86384a','#642c46','#4a2440'],
 g1:['#7e6c5c','#6c5c4e','#5a4c42','#4a3e36','#3a302a'],g2:['#74645a','#62544a','#52463e','#423832','#342c28'],g3:['#6a5c52','#584c44','#483e38','#3a322e','#2c2624'],
 oil:['#2a2430','#3a3444','#5a5070'],stone:['#8a8a90','#707078','#585860','#424248','#2c2c32'],path:['#d8c8a4','#c0ae8a','#a49270','#86765a','#665a46'],grav:['#a09080','#7a6c5e','#5a5048'],
 rust:['#d07040','#a8542e','#7e3c22','#562814','#341a0e'],iron:['#9aa0a8','#7a808a','#5a6068','#3e424a','#26282e'],car1:['#5a8aa8','#3e6e8e','#2a5270','#1c3a52'],car2:['#a8b048','#868c34','#626626','#40441a'],
 tyre:['#4a4a52','#34343c','#222228'],fridge:['#e8e4d8','#c8c2b4','#9a9488'],yel:['#ffd43b','#f0a820','#a87010'],red:['#e03c3c','#a82828'],lamp:['#fff6c0','#ffe066','#f0b030'],
 spark:['#fff8c0','#ffc040','#ff7a20'],crow:['#1a1420','#3a3040'],chain:['#8a8e96','#5e626a'],wood:['#8a6a48','#6e543a','#54402e','#3c2e22','#261c16'],cloth:['#e8590c','#c04a0a','#8a3608','#5a2406']};
const sp=sprs();
/* a stack of crushed cars on the skyline */
function stack(G,x,w,n){for(let k=0;k<n;k++){const S=[C.car1,C.car2,C.rust,C.iron][Math.floor(hs(x,k)*4)],y=mT(x+(w>>1))-1-k*3,o=Math.round((hs(k,x)-.5)*3);ob(G);rect(G,x+o,y-2,w,3,(i,j)=>j===0?S[0]:i===0||j===2?S[3]:hs(i+x,k*j)>.85?C.rust[2]:S[1]);ol(G);}}
/* a junk heap: tyres, a fridge, pipe ends and scrap */
function heap(G,x,y,r){const ry=Math.round(r*.9);ob(G);
 /* a mound built from rows of scrap pieces, wide at the base and narrowing to the top */
 for(let row=0;row<ry;row+=2){const hw=Math.round(r*Math.sqrt(1-Math.pow(row/ry,1.6))),Y=y-row;let X=x-hw,k=0;
  while(X<x+hw){const S=[C.rust,C.iron,C.car1,C.rust,C.car2,C.iron][Math.floor(hs(X,row*7+x)*6)],w=Math.min(x+hw-X,2+Math.floor(hs(k,row+y)*4));
   rect(G,X,Y-2,w,3,(q,b2)=>b2===0?S[0]:q===0?S[1]:b2===2?S[3]:S[2]);X+=w;k++;}}
 ol(G);
 /* pipes and a bent rail sticking out at angles */
 ob(G);rope(G,[[x-r*.3,y-ry+1,.6],[x-r*.7,y-ry-4,.5]],C.iron);rope(G,[[x+r*.2,y-ry+1,.6],[x+r*.45,y-ry-4,.5],[x+r*.8,y-ry-5,.5]],C.rust);ol(G);
 /* a tyre on top */
 ob(G);rect(G,x-2,y-ry-1,5,2,(i,j)=>i===0||i===4?C.tyre[2]:j===0?C.tyre[0]:C.tyre[1]);px(G,x,y-ry-1,C.tyre[2]);ol(G);}
function tyres(G,x,y,n){for(let k=0;k<n;k++){ob(G);rect(G,x,y-2-k*2,7,2,(i,j)=>i===0||i===6?C.tyre[2]:j===0?C.tyre[0]:C.tyre[1]);px(G,x+3,y-2-k*2,C.tyre[2]);ol(G);}}
function fridge(G,x,y){ob(G);rect(G,x,y-10,6,11,(i,j)=>i===0?C.fridge[0]:i===5||j===10?C.fridge[2]:j===4?C.fridge[2]:C.fridge[1]);px(G,x+4,y-8,C.iron[3]);px(G,x+4,y-2,C.iron[3]);px(G,x+2,y-1,C.rust[2]);px(G,x+3,y-7,C.rust[1]);ol(G);}
function drum(G,x,y,S){ob(G);rect(G,x,y-6,5,7,(i,j)=>j===0?S[0]:j===2||j===5?S[3]:i===0?S[0]:i===4?S[2]:S[1]);ol(G);}
/* Old Rusty: a junk car on blocks, bonnet to you, headlights are its eyes (drawn live) */
function rusty(G,x,y){ob(G);rect(G,x,y-9,18,4,(i,j)=>j===0?C.rust[0]:i===0||i===17?C.rust[3]:C.rust[1]);rect(G,x+3,y-13,12,4,(i,j)=>j===0?C.rust[0]:i<2||i>9?C.rust[2]:C.iron[3]);
 rect(G,x+5,y-12,8,2,(i,j)=>(i+j)%3===0?C.iron[1]:C.iron[2]);rect(G,x,y-5,18,2,C.iron[2]);rect(G,x+6,y-4,6,1,C.iron[3]);for(let i=0;i<5;i++)px(G,x+6+i,y-5,C.iron[i%2]);
 for(let i=0;i<18;i+=3)if(hs(i,x)>.5)px(G,x+i,y-8,C.rust[3]);ol(G);
 ob(G);rect(G,x+1,y-3,4,3,C.stone[3]);rect(G,x+13,y-3,4,3,C.stone[3]);ol(G);}
/* the crane: a lattice jib on a tower */
function crane(G,x,y){ob(G);for(let j=0;j<30;j++){px(G,x,y-j,C.yel[1]);px(G,x+3,y-j,C.yel[2]);if(j%3===0){px(G,x+1,y-j,C.yel[1]);px(G,x+2,y-j,C.yel[1]);}else px(G,x+1+(j%3===1?0:1),y-j,C.yel[2]);}
 rect(G,x-2,y-34,8,4,(i,j)=>j===0?C.yel[0]:i===0||i===7?C.yel[2]:C.yel[1]);rect(G,x,y-33,3,2,C.iron[3]);
 for(let i=-20;i<6;i++){px(G,x+i,y-35,C.yel[1]);px(G,x+i,y-37,C.yel[i%2?1:2]);if(i%3===0)px(G,x+i,y-36,C.yel[2]);else px(G,x+i,y-36,(i%3===1)?C.yel[1]:null);}
 rect(G,x+3,y-39,4,4,(i,j)=>C.iron[j===0?1:3]);ol(G);}
/* the kennel */
function kennel(G,x,y){ob(G);rect(G,x,y-6,9,7,(i,j)=>i===0?C.wood[1]:i===8?C.wood[3]:j%2?C.wood[2]:C.wood[1]);for(let i=0;i<6;i++){px(G,x+4-i,y-7-Math.min(i,4)+4,null);}
 for(let i=0;i<5;i++){px(G,x+4-i,y-11+i,C.rust[1]);px(G,x+4+i,y-11+i,C.rust[2]);}rect(G,x+3,y-4,3,5,C.wood[4]);ol(G);}
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:70,ly:20,lr:30,la:1.8});stars(G,6,['#6a4a6a','#9a7a9a'],8);
 /* the setting sun behind the stacks */
 ob(G);ball(G,70,24,7,7,[C.lamp[0],C.lamp[1],C.lamp[1],C.lamp[2],C.lamp[2]]);ol(G);
 ridge(G,x=>4+Math.sin(x/7)*.8,[C.rust[3],C.rust[3],C.rust[4],C.rust[4],C.rust[4]],{lit:1,dn:1});
 for(const[x,w,n]of[[2,9,3],[14,8,2],[46,9,4],[58,8,2],[84,10,3]])stack(G,x,w,n);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:10,ny:5,tint:(x,y,z,col,v,d)=>{const n=hs(Math.floor(x/3),Math.floor(y/2)*7);if(n>.93&&mpd(x,y)>3)return C.grav[1];if(n<.03&&mpd(x,y)>3)return C.grav[2];return null;}});
 wall(G,2,C.stone,{st:'block',moss:[C.rust[2],C.rust[3]]});wall(G,4,C.iron,{st:'plank',moss:[C.rust[1],C.rust[3]]});
 lane(G,{p:C.path,f:['#c8b494','#a89676','#8a7a60','#6c604c','#4e4638'],st:'cobble'});
 /* oil slicks on the ground */
 for(const[x,y,w]of[[38,46,5],[72,92,6],[12,128,5],[70,140,4]]){for(let i=-w;i<=w;i++)for(let j=-1;j<=1;j++){if(Math.abs(i)/w+Math.abs(j)/1.6>1||mpd(x+i,y+j)<3)continue;px(G,x+i,y+j,j<0&&i>-2&&i<2?C.oil[2]:C.oil[(i+j*3)%5===0?1:0]);}}
 /* the top terrace: chain-link fence with barbed wire, the crane, heaps */
 fence(G,0,26,40,C.chain,{skip:x=>x%2===1});fence(G,70,95,42,C.chain,{skip:x=>x%2===1});
 for(let x=0;x<27;x++)if(x%3!==1)px(G,x,36,C.iron[2]);for(let x=70;x<96;x++)if(x%3!==1)px(G,x,38,C.iron[2]);
 crane(G,82,54);heap(G,12,52,9);heap(G,62,50,6);tyres(G,44,44,3);fridge(G,30,50);drum(G,72,54,C.car1);
 /* the middle terrace: Old Rusty, kennel, heaps, drums */
 rusty(G,66,96);kennel(G,8,90);heap(G,30,98,7);tyres(G,88,98,2);drum(G,48,94,C.red.concat(C.rust));drum(G,54,96,C.car2);crate(G,20,98,C.wood,'c');
 /* the floor: scrap */
 heap(G,10,138,9);heap(G,86,128,7);tyres(G,80,152,3);fridge(G,14,154);
 return MK.cv(G);}
function fore(){const G=cg();heap(G,92,162,7);tyres(G,0,160,2);return MK.cv(G);}
const sign=signs({post:C.iron,board:C.rust,cloth:C.cloth,
 orn:G=>{px(G,12,1,C.yel[0]);px(G,13,1,C.iron[1]);px(G,14,1,C.yel[0]);px(G,15,1,C.iron[1]);},
 born:G=>{px(G,16,3,C.iron[0]);px(G,17,4,C.iron[1]);px(G,16,5,C.iron[0]);}});
const lod=boss({id:'B_lode',box:[12,24,64,58],keep:[[30,42,62,78]],at:[26,85],enc:{k:'drop',dur:1.1,shake:1},lay:['front','top'],n:61,hx:48});
const CROW=[['c...c','.c.c.','..d..'],['.....','ccdcc','.....']];
/* the NO MAGNETS sign: 5 angles */
function nomag(a){return sp('nm'+a,11,9,G=>{ob(G);const o=a-2;for(let i=0;i<9;i++){const dy=Math.round(o*(i-4)*.2);for(let j=0;j<6;j++)px(G,1+i,2+j+dy,j===0||j===5||i===0||i===8?C.red[1]:(j===2||j===3)&&i>1&&i<7&&(i+j)%2===0?C.red[0]:C.fridge[0]);}px(G,5,0,C.iron[1]);px(G,5,1,C.iron[2]);ol(G);});}
MAPS.lode={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,1.2,0],[1,12,.9,50],[2,18,1.5,20]],C.cloud,sp,'ldc');
  /* the crane's magnet swings on its cable over the top yard, a whole 6 s cycle */
  {const a=Math.sin(t/6*Math.PI*2),mx=Math.round(66+a*5),my=26,kk='lmg';for(let j=17;j<my;j++){const X=Math.round(66+a*5*(j-17)/(my-17));b.push({k:'lcb',x:X,y:j,w:1,h:1,cv:sp('lcb',1,1,G=>px(G,0,0,C.iron[3]))});}
   b.push({k:kk,x:mx-5,y:my,w:11,h:5,cv:sp(kk,11,5,G=>{ob(G);rect(G,4,0,3,1,C.iron[2]);rect(G,0,1,11,3,(i,j)=>j===0?C.iron[0]:i===0||i===10?C.iron[3]:j===2?C.iron[3]:C.iron[1]);rect(G,1,4,9,1,C.rust[2]);px(G,3,2,C.yel[0]);px(G,7,2,C.yel[0]);ol(G);})});}
  /* Old Rusty's headlight eyes look at the path and blink every 5 s */
  {const bl=(t%5)>4.75,lk=Math.round(Math.sin(t/8*Math.PI*2)),kk='rye'+(bl?'b':lk);b.push({k:kk,x:67,y:89,w:16,h:3,bk:1,cv:sp(kk,16,3,G=>{for(const ex of[0,13]){if(bl){px(G,ex,1,C.lamp[2]);px(G,ex+1,1,C.lamp[2]);px(G,ex+2,1,C.lamp[2]);}else{rect(G,ex,0,3,3,C.lamp[0]);px(G,ex+1+lk,1,C.iron[4]);}}})});}
  /* the NO MAGNETS sign swings on its nail */
  {const a=Math.round(2+Math.sin(t/3*Math.PI*2)*2);b.push({k:'nm'+a,x:36,y:84,w:11,h:9,bk:1,cv:nomag(a)});}
  /* sparks from a cutting torch at the heap, bursts on a whole 5 s cycle */
  {const u=t%5;if(u<1.4)for(let i=0;i<7;i++){const q=(u*1.6+i/7)%1,x=Math.round(36+Math.cos(i*1.7)*q*7),y=Math.round(92-q*6+q*q*9),c=q<.4?0:q<.7?1:2,kk='lsp'+c;b.push({k:kk,x,y,w:1,h:1,cv:sp(kk,1,1,G=>px(G,0,0,C.spark[c]))});}}
  /* crows drift and wrap */
  [[3,14,0],[4,30,60]].forEach(([v,y,ph],i)=>{const x=drift(t,v,5,ph),fr=Math.floor(t*3+i)%2,Y=Math.round(y+Math.sin(t*.7+i)*2),kk='lcr'+fr;b.push({k:kk,x,y:Y,w:5,h:3,cv:sp(kk,5,3,G=>grid(CROW[fr],{c:C.crow[0],d:C.crow[1]},G,0,0))});});
  b.push(lod.frame(t));}};
})();
