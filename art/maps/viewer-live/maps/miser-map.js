/* ---------- The Miser's map (art/maps/miser-map.js, 18 Dec 2026): the goblin hoard deep underground, a cave roof of dripping stalactites, gold veins in the rock, heaps of coins, open chests, money sacks and torches.
 The goblin king and his hoarders sit on their pile at the boss stop, drawn by their own jar scene (FXS.B_miser) at their true size.
 Torches flicker on 3-frame cycles, drips fall on whole periods, glints hop on fixed timings: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,boss,rock}=MK;
const C={sky:['#0a0608','#100a0c','#160e10','#1c1214','#221618','#2a1a1a','#32201c','#3c261e','#4a2e20'],
 roof:['#4a3a30','#3a2c24','#2a1e18','#1c1410'],vein:['#ffe066','#d8a828'],
 g1:['#7a5e40','#6a5036','#5a442e','#4a3826','#3a2c1e'],g2:['#6a5036','#5a442e','#4a3826','#3a2c1e','#2c2016'],g3:['#5a442e','#4a3826','#3a2c1e','#2c2016','#1e160e'],
 stone:['#9a8a78','#7e705e','#645848','#4a4034','#302a22'],gold:['#fff2a8','#ffd43b','#e0a820','#a87412','#6a4808'],wood:['#a0703e','#7e562e','#5e4020','#402a14','#281a0c'],
 sack:['#d8c08a','#b89a64','#8e7448','#62502e'],gem:['#8aff8a','#3fd04a','#1a7a24'],ruby:['#ff8a8a','#e03131','#7a1418'],iron:['#8a8a98','#5e5e6c','#3a3a46'],
 fire:['#fff6c0','#ffd43b','#ff8a20','#d84a10'],glow:['#5a3a1e','#4a2e18'],cloth:['#3fa04a','#2f803a','#20602a','#14401c'],drip:['#7aa0c0','#a8c8e0']};
const sp=sprs();
/* a heap of coins: a dome of gold, coin rims dithered in, a few coins standing on edge */
function heap(G,x,y,rx,ry){ob(G);ball(G,x,y,rx,ry,C.gold);const id=G.n;for(let j=-ry;j<=0;j++)for(let i=-rx;i<=rx;i++)if(own(G,x+i,y+j,id)&&hs(i+x,j)>.8)px(G,x+i,y+j,hs(j,i+x)>.5?C.gold[3]:C.gold[0]);
 for(let k=0;k<3;k++){const X=Math.round(x+(hs(x,k)-.5)*rx*1.6);px(G,X,y+1,C.gold[1]);px(G,X+1,y+1,C.gold[2]);}ol(G,id);}
/* an open chest brimming with gold, a gem on top */
function chest(G,x,y){ob(G);rect(G,x,y-6,11,7,(i,j)=>j===0?C.wood[0]:i===0||i===10?C.iron[1]:j===3?C.iron[1]:j===6?C.wood[3]:C.wood[1+(i+j)%2]);px(G,x+5,y-3,C.gold[1]);px(G,x+5,y-2,C.gold[3]);ol(G);
 ob(G);ball(G,x+5.5,y-7,5,2.4,C.gold);ol(G);ob(G);rect(G,x,y-13,11,5,(i,j)=>j===0?C.wood[0]:i===0||i===10?C.iron[1]:j===4?C.wood[3]:C.wood[2]);ol(G);px(G,x+4,y-9,C.ruby[1]);px(G,x+7,y-8,C.gem[1]);}
/* a money sack tied at the neck, a coin sign stitched on */
function sack(G,x,y,r){ob(G);ball(G,x,y-r,r,r*1.05,C.sack);const id=G.n;rect(G,x-1,y-2*r-1,3,2,C.sack[1]);px(G,x-1,y-2*r-2,C.sack[0]);px(G,x+1,y-2*r-2,C.sack[0]);rect(G,x-1,y-2*r+1,3,1,C.wood[2]);
 px(G,x,y-r,C.gold[2]);px(G,x,y-r-1,C.gold[2]);px(G,x,y-r+1,C.gold[2]);px(G,x-1,y-r-1,C.gold[2]);px(G,x+1,y-r+1,C.gold[2]);ol(G,id);}
/* a torch on a post, a bowl for the flame (the flame is a sprite) */
function torch(G,x,y){ob(G);rect(G,x,y-9,1,10,(i,j)=>j===9?C.wood[3]:C.wood[1]);rect(G,x-1,y-11,3,2,(i,j)=>j===0?C.iron[0]:C.iron[2]);ol(G);}
/* a goblet and a little crown lying in the gold */
function goblet(G,x,y){ob(G);rect(G,x-1,y-5,3,2,(i,j)=>i===0?C.gold[0]:C.gold[2]);px(G,x,y-3,C.gold[2]);px(G,x,y-2,C.gold[3]);rect(G,x-1,y-1,3,1,C.gold[2]);px(G,x,y-5,C.ruby[1]);ol(G);}
function crown(G,x,y){ob(G);rect(G,x,y-2,6,3,(i,j)=>j===2?C.gold[3]:C.gold[1]);for(const i of[0,2,5])px(G,x+i,y-3,C.gold[0]);px(G,x+2,y-1,C.ruby[1]);ol(G);}
const FLM=[['..a..','.aba.','.bcb.','abcba','.bdb.'],['.a...','.ab..','abcb.','.bcba','.bdb.'],['...a.','..ba.','.bcba','abcb.','.bdb.']];
function world(){const G=cg();sky(G,C.sky,{pw:1,lx:48,ly:40,lr:46,la:1.2});
 /* the cave roof: a ragged band of rock and hanging stalactites, gold veins glinting */
 const RD=x=>3+Math.round(vn(x/6,1)*4);for(let x=0;x<W;x++){const d=RD(x);for(let y=0;y<d;y++)px(G,x,y,y===d-1?C.roof[0]:C.roof[2-(y>d-3?1:0)]);if(hs(x,3)>.88)px(G,x,1+Math.floor(hs(x,4)*2),C.vein[hs(x,5)>.5?0:1]);}
 for(let k=0;k<11;k++){const x=4+Math.floor(k*8.6+hs(k,7)*5),d=RD(x),st=4+Math.floor(hs(k,8)*8),w0=1+Math.floor(hs(k,9)*2);ob(G);for(let j=0;j<st;j++){const w=Math.round(w0*(1-j/st));for(let i=-w;i<=w;i++)px(G,x+i,d+j,i<0?C.roof[0]:i>0?C.roof[2]:C.roof[1]);}ol(G);}
 /* the back wall of the cavern: a rock ridge with gold seams */
 ridge(G,x=>4+vn(x/7,3)*6,[C.roof[0],C.roof[1],C.roof[2]],{lit:2,dn:2});
 for(let x=2;x<W;x+=3){const y=mT(x)-2-Math.floor(hs(x,9)*5);if(hs(x,10)>.6){px(G,x,y,C.vein[1]);if(hs(x,11)>.5)px(G,x+1,y-1,C.vein[0]);}}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:6,tint:(x,y,z,col,v,d)=>(hs(x,y)>.993)?C.gold[1]:(hs(x+1,y)>.985&&v>=2)?C.gold[3]:null});
 wall(G,2,C.stone,{st:'block',moss:[C.gold[2],C.gold[3]]});wall(G,4,C.stone,{st:'block',moss:[C.gold[2],C.gold[3]]});
 lane(G,{p:C.g1.map((c,i)=>C.g1[Math.min(4,i)]),f:C.stone,st:'cobble'});
 /* the top terrace: a coin heap, chests, sacks, torches */
 heap(G,80,51,10,6);chest(G,66,54);sack(G,92,57,3);sack(G,58,50,2);torch(G,72,44);torch(G,10,44);heap(G,14,52,6,3);crown(G,36,49);goblet(G,44,46);
 rock(G,4,57,3,2,C.stone);rock(G,90,44,3,2,C.stone);
 /* the middle terrace: a big heap, a chest, sacks, a torch, scattered coins */
 heap(G,78,93,13,8);chest(G,8,80);sack(G,22,82,3);sack(G,28,84,2);torch(G,40,78);torch(G,86,80);goblet(G,66,98);crown(G,10,96);
 for(let k=0;k<24;k++){const x=Math.floor(hs(k,21)*94)+1,y=72+Math.floor(hs(k,22)*28);if(mpd(x,y)>3.5&&zz(x,y)===3)px(G,x,y,C.gold[k%3?2:1]);}
 /* the floor round the hoard */
 heap(G,12,124,9,4);sack(G,6,140,3);for(let k=0;k<20;k++){const x=Math.floor(hs(k,31)*94)+1,y=114+Math.floor(hs(k,32)*44);if(mpd(x,y)>3.5)px(G,x,y,C.gold[k%3?2:1]);}
 return MK.cv(G);}
const zz=MK.zz;
function fore(){const G=cg();heap(G,46,160,8,3);goblet(G,58,159);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,13,1,C.gold[1]);px(G,12,1,C.gold[2]);px(G,14,1,C.gold[2]);px(G,13,0,C.gold[0]);px(G,13,2,C.gold[3]);},
 born:G=>{for(const i of[-2,0,2])px(G,16+i,3,C.gold[0]);for(let i=-2;i<=2;i++)px(G,16+i,4,C.gold[1]);}});
const mis=boss({id:'B_miser',box:[-2,30,100,52],at:[-2,108],lay:['bg','front'],n:46,hx:48,bk:1});
const TOR=[[72,44],[10,44],[40,78],[86,80]],DRIP=[[4+Math.floor(2*8.6+hs(2,7)*5),12],[4+Math.floor(6*8.6+hs(6,7)*5),12],[4+Math.floor(9*8.6+hs(9,7)*5),12]];
MAPS.miser={world,fore,sign,
 fx(b,t,P,st){
  /* torch glow and flames, each on its own 3-frame cycle */
  TOR.forEach(([x,y],i)=>{const f=(Math.floor(t*8)+i)%3;b.push({k:'tg',x:x-5,y:y-17,w:11,h:11,bk:1,cv:sp('tg',11,11,G=>{for(let j=0;j<11;j++)for(let a=0;a<11;a++){const d=Math.hypot(a-5,j-5);if(d<5.5&&by(a,j)<(5.5-d)/5.5*.55)px(G,a,j,C.glow[0]);}})});
   b.push({k:'fl'+f,x:x-2,y:y-16,w:5,h:5,cv:sp('fl'+f,5,5,G=>grid(FLM[f],{a:C.fire[3],b:C.fire[2],c:C.fire[1],d:C.fire[0]},G,0,0))});});
  /* drips fall from stalactite tips, each every 2.5 s */
  DRIP.forEach(([x,y0],i)=>{const u=(t/2.5+i*.37)%1,y=Math.round(y0+u*u*40);if(u<.8&&y<mT(x)-1)b.push({k:'dr',x,y,w:1,h:2,cv:sp('dr',1,2,G=>{px(G,0,0,C.drip[1]);px(G,0,1,C.drip[0]);})});});
  /* glints hop across the gold */
  [[78,48],[84,50],[66,47],[74,89],[86,90],[12,121],[16,49],[46,157],[70,92]].forEach(([x,y],i)=>{const u=(t*.6+i*.29)%1;if(u<.14){const f=u<.07?0:1;b.push({k:'gx'+f,x:x-1,y:y-1,w:3,h:3,cv:sp('gx'+f,3,3,G=>{px(G,1,1,'#ffffff');if(!f){px(G,0,1,C.gold[0]);px(G,2,1,C.gold[0]);px(G,1,0,C.gold[0]);px(G,1,2,C.gold[0]);}})});}});
  b.push(mis.frame(t));}};
})();
