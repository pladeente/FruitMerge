/* ---------- The Padlock's map (art/maps/lock-map.js, 18 Dec 2026): a prison keep by night, cut-block walls with barred windows, a cage on a gibbet, torches on posts.
 The boss stop is the vault gate: chains crossed over its door in an X, as they cross the tool bar in the jar, and the Padlock itself hanging where they meet, at its jar size (the game's own lock sprite).
 The Padlock's gremlin sits on the arch twirling its brass key, drawn by its own scene (FXS.M_lock) at true size.
 Torches flicker on frame cycles, bats and dust drift across and wrap off the map: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,rock,signs,clouds,boss,drift,crate}=MK;
const C={sky:['#15161c','#1b1d24','#22242c','#292b35','#31343f','#3a3d49','#444754','#4f525f','#5a5d68'],
 moon:['#e8e6f0','#c9c3d4','#a8a2b8','#8a8499'],cloud:['#6a6d7a','#565966','#454753','#363842'],far:['#2c2e36','#24262d','#1c1e24'],
 g1:['#6a6d78','#5c5f6a','#4f525c','#43464f','#373a42'],g2:['#5c5f6a','#4f525c','#43464f','#383b43','#2d3037'],g3:['#4f525c','#43464f','#383b43','#2e3138','#24262c'],
 blk:['#9a9eaa','#7e828e','#646874','#4c4f5a','#34363f'],iron:['#7a7e8a','#4c4f5a','#2c2e36','#1a1b21'],
 path:['#6e6a64','#5c5852','#4a4742','#3a3834','#2a2826'],cob:['#a8a49c','#8c887f','#706c64','#56534d','#3c3a36'],
 wood:['#8a6440','#6e4e30','#543a24','#3c2818','#28180e'],brass:['#fff2a8','#ffd43b','#e09a20','#a86a10','#6a400a'],
 fire:['#fff6c8','#ffd43b','#ff9a2a','#e0501c'],moss:['#6a7a4a','#4e5c36'],cloth:['#8f8a99','#6e6878','#4e4a58','#34303c']};
const sp=sprs(),AX=73,AB=142,AR=19; /* the vault arch: centre x, base y, half width */
/* a barred window cut into a wall face */
function bars(G,x,y){ob(G);rect(G,x,y,5,4,(i,j)=>i%2===1?C.iron[2]:'#0c0c10');ol(G);for(let i=0;i<5;i+=2)for(let j=0;j<4;j++)px(G,x+i,y+j,j===0?C.iron[0]:C.iron[1]);}
/* a torch on a post: the flame is a sprite */
function torch(G,x,y){ob(G);rect(G,x,y-9,2,10,(i,j)=>i===0?C.wood[1]:C.wood[3]);rect(G,x-1,y-10,4,2,(i,j)=>j===0?C.iron[0]:C.iron[1]);ol(G);}
/* a hanging cage on a gibbet arm */
function gibbet(G,x,y){ob(G);rect(G,x,y-22,2,23,(i,j)=>i===0?C.wood[1]:C.wood[3]);rect(G,x,y-22,12,2,(i,j)=>j===0?C.wood[1]:C.wood[3]);rope(G,[[x+2,y-18,.6],[x+5,y-21,.6]],C.wood);ol(G);
 ob(G);for(let j=0;j<4;j++)px(G,x+10,y-20+j,C.iron[1]);for(let j=0;j<9;j++)for(let i=0;i<7;i++){if(j>0&&j<8&&i>0&&i<6&&i%2)continue;if((j===0||j===8)&&(i===0||i===6))continue;px(G,x+7+i,y-16+j,j===0?C.iron[0]:i===0?C.iron[0]:C.iron[1]);}ol(G);
 ob(G);for(const[i,j]of[[2,4],[3,4],[2,5],[3,6],[4,6],[2,7]])px(G,x+7+i,y-16+j,'#c9c3b4');ol(G);}
/* the vault arch: cut voussoirs round a dark doorway, an iron-banded door, crossed chains, the lock at the crossing */
function vault(G){ob(G);for(let y=AB-34;y<=AB;y++)for(let x=AX-AR-4;x<=AX+AR+4;x++){const dx=x+.5-AX,inner=y>AB-24?Math.abs(dx)<AR-5:Math.hypot(dx,(y-(AB-24))*1.3)<AR-5,outer=y>AB-24?Math.abs(dx)<AR+3:Math.hypot(dx,(y-(AB-24))*1.3)<AR+3;if(!outer||inner)continue;
  const a=Math.atan2(y-(AB-24),dx),k=y>AB-24?Math.floor((AB-y)/4):Math.floor((a+Math.PI)/.28),edge=y>AB-24?(AB-y)%4===0:Math.abs(((a+Math.PI)/.28)%1)<.18,lit=dx<0;px(G,x,y,edge?C.blk[4]:y===AB-24-Math.round(Math.sqrt(Math.max(0,(AR+3)**2-dx*dx))/1.3)?C.blk[0]:lit?C.blk[1]:C.blk[2]);}
 /* keystone */ rect(G,AX-2,AB-42,5,6,(i,j)=>i===0||j===0?C.blk[0]:i===4?C.blk[3]:C.blk[1]);ol(G);
 ob(G);for(let y=AB-40;y<=AB;y++)for(let x=AX-AR+5;x<AX+AR-4;x++){const dx=x+.5-AX,inner=y>AB-24?true:Math.hypot(dx,(y-(AB-24))*1.3)<AR-5;if(!inner)continue;const band=(AB-y)%9===2||(AB-y)%9===3,plank=((x-AX+30)%4===0);px(G,x,y,band?((AB-y)%9===2?C.iron[0]:C.iron[2]):plank?C.wood[3]:dx<-6?C.wood[1]:C.wood[2]);if(band&&(x-AX+30)%5===0)px(G,x,y,C.brass[2]);}ol(G);
 /* the chains: links alternate across and along, an X from the arch's shoulders to its feet */
 for(const[x0,y0,x1,y1]of[[AX-AR+3,AB-30,AX+AR-3,AB-1],[AX+AR-3,AB-30,AX-AR+3,AB-1]]){ob(G);const n=Math.round(Math.hypot(x1-x0,y1-y0)/2);for(let k=0;k<=n;k++){const x=Math.round(x0+(x1-x0)*k/n),y=Math.round(y0+(y1-y0)*k/n);if(k%2){px(G,x,y,C.blk[0]);px(G,x+1,y,C.blk[2]);}else{px(G,x,y,C.blk[1]);px(G,x,y+1,C.blk[3]);}}ol(G);}}

function world(){const G=cg();sky(G,C.sky,{lx:16,ly:10,lr:16,la:2.5});stars(G,18,['#8a8499','#e8e6f0'],18,[16,10,9]);moon(G,16,10,5,C.moon,{ox:3,oy:-1.5});
 /* the far keep: battlements and two towers on the horizon */
 ridge(G,x=>{const tw=(x>58&&x<66)?11:(x>80&&x<87)?8:0;return 3+tw+((x>>1)%2?1:0);},C.far,{lit:1});for(const[x,y]of[[61,MK.zt(1,61)-10],[83,MK.zt(1,83)-7]])px(G,x,y,'#ffd43b');
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:6,ny:4,tint:(x,y,z,col,v,d)=>((x+(Math.floor(y/4)%2)*3)%6===0||y%4===0)&&v>=1&&v<=3&&mpd(x,y)>3?C.g1[Math.min(4,v+1)]&&(z===1?C.g1:z===3?C.g2:C.g3)[Math.min(4,v+1)]:null});
 wall(G,2,C.blk,{st:'block',moss:C.moss});wall(G,4,C.blk,{st:'block',moss:C.moss});
 for(const x of[8,36,78])bars(G,x,mEA(x)+2);for(const x of[50,64,88])bars(G,x,mEB(x)+2);
 lane(G,{p:C.path,f:C.cob,st:'cobble'});
 /* top terrace: the gibbet cage, a torch, barrels and a stack of crates */
 gibbet(G,76,56);torch(G,38,48);crate(G,6,56,C.wood,'b',C.iron[1]);crate(G,13,56,C.wood,'b',C.iron[1]);crate(G,64,56,C.wood,'c');
 /* middle terrace: torches flanking the stop, a well, chains in a heap */
 torch(G,58,96);torch(G,88,82);
 ob(G);ball(G,16,96,6,2.6,C.blk);for(let i=-4;i<=4;i++)px(G,16+i,95,'#0c0c10');ol(G);ob(G);rect(G,10,85,1,10,C.wood[2]);rect(G,21,85,1,10,C.wood[2]);rect(G,10,85,12,1,C.wood[1]);rope(G,[[16,86,.5],[16,91,.5]],C.iron);ol(G);
 for(let k=0;k<6;k++){px(G,44+k,99-(k%2),C.iron[k%2]);px(G,45+k,100,C.iron[1]);}
 /* the floor: the vault, torches by it, skulls and a dropped key ring */
 vault(G);torch(G,49,150);
 for(const[x,y]of[[14,146],[40,156]]){ob(G);ball(G,x,y,2,1.7,['#f0eadc','#d8d0c0','#b0a898','#888070','#605848']);ol(G);px(G,x-1,y,'#1a1a1a');px(G,x+1,y,'#1a1a1a');}
 ob(G);for(let a=0;a<6.28;a+=.4)px(G,30+Math.round(Math.cos(a)*2),126+Math.round(Math.sin(a)*1.5),C.brass[2]);ol(G);for(const[dx,dy]of[[3,0],[4,0],[5,0],[5,1]])px(G,30+dx,126+dy,C.brass[1]);
 tufts(G,8,128,C.moss.concat(C.moss[1]),2);tufts(G,30,150,C.moss.concat(C.moss[1]),2);
 const c=MK.cv(G),x=c.getContext('2d');fxS(x,'lock',AX,AB-12,1);return c;}
function fore(){return MK.cv(cg(1,1));}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let a=0;a<6.28;a+=.6)px(G,13+Math.round(Math.cos(a)*1.6),2+Math.round(Math.sin(a)*1.6),C.brass[2]);},
 born:G=>{rect(G,14,4,4,3,(i,j)=>i===2&&j===1?C.iron[3]:C.brass[1]);px(G,15,3,C.iron[0]);px(G,16,3,C.iron[0]);}});
const grem=boss({id:'M_lock',box:[40,56,24,26],at:[AX-12,AB-42-25],lay:['bg','back','front'],n:42,hx:48,bk:0});
const BAT=[['k...k','kk.kk','.kkk.'],['.....','kkkkk','.k.k.'],['.....','.kkk.','kk.kk']];
const FL=[['.a.','aba','bcb','.c.'],['a..','aba','bcb','.c.'],['..a','aba','bcb','.c.']];

MAPS.lock={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[2,6,.35,0],[0,16,-.25,60]],C.cloud,sp,'lcl');
  /* the far keep's windows go dark and light */
  /* torch flames */
  [[38,48],[58,96],[88,82],[49,150]].forEach(([x,y],i)=>{const f=(Math.floor(t*8)+i*2)%3;b.push({k:'fl'+f,x:x-1,y:y-14,w:3,h:4,cv:sp('fl'+f,3,4,G=>grid(FL[f],{a:C.fire[1],b:C.fire[2],c:C.fire[3]},G,0,0))});});
  /* bats flitting across */
  [[24,.9,0],[40,-1.2,50],[70,1.4,90]].forEach(([y,v,ph],i)=>{const x=drift(t,v*6,5,ph),yy=Math.round(y+Math.sin(t*3+i)*2),fr=Math.floor(t*8+i)%3;b.push({k:'bt'+fr,x,y:yy,w:5,h:3,cv:sp('bt'+fr,5,3,G=>grid(BAT[fr],{k:'#0c0c12'},G,0,0))});});
  /* the cage swings a little on whole cycles */
  /* dust drifting down past the vault */
  for(let i=0;i<5;i++){const T=5+i,u=((t+i*1.3)%T)/T,x=Math.round(AX-16+hs(i,2)*32+Math.sin(u*6+i)*2),y=Math.round(AB-44+u*42);if(u<.9)b.push({k:'du',x,y,w:1,h:1,cv:sp('du',1,1,G=>px(G,0,0,'#a8a2b8'))});}
  /* the lock's glint */
  if((t%3.3)<.25){const f=Math.min(2,Math.floor((t%3.3)/.08));b.push({k:'gt'+f,x:AX-6,y:AB-26,w:3,h:3,cv:sp('gt'+f,3,3,G=>grid([['...','.a.','...'],['.a.','aba','.a.'],['...','.a.','...']][f],{a:C.brass[1],b:'#fff'},G,0,0))});}
  /* the gremlin on the arch */
  b.push(grem.frame(t));}};
})();
