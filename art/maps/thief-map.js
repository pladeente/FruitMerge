/* ---------- The Thief's map (art/maps/thief-map.js, 18 Dec 2026): the old quarter at midnight, rooftops and chimneys against a crescent moon, brick walls with torn posters, a cobbled lane lit by gas lamps, a shuttered tenement, a market stall, bins and crates.
 The pawn shop itself waits at the boss stop, drawn by its own jar scene (FXS.B_thief) at its true size, its little burglar beside it.
 Windows go dark and light on their own whole cycles, a cat swishes its tail on the wall, a cutpurse runs the rooftops and rats run the gutter, both wrapping off the map, steam curls from a drain: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,boss,crate,lamp,drift}=MK;
const C={sky:['#0c0e1c','#10132a','#141834','#181e3c','#1e2444','#242c4c','#2c3454','#343e5c','#3e4864'],
 cloud:['#3a4262','#2e3654','#242a46','#1c2038'],moon:['#c8c8b0','#fffbe0','#e8e4c0','#a8a48c'],star:['#8890b8','#fff6c8'],
 roof:['#1a1c2c','#141624','#0e101c'],g1:['#3e4256','#383c4e','#323646','#2c303e','#242834'],g2:['#383c4e','#323646','#2c303e','#242834','#1e222c'],g3:['#323646','#2c303e','#242834','#1e222c','#181b24'],
 brick:['#8a4a3a','#74402e','#5e3426','#48281e','#321c14'],path:['#b4a88c','#9c9076','#847a62','#6a624e','#52493a'],
 win:['#ffe08a','#ffc84a','#d8902a'],dark:['#1a2034','#242c44'],iron:['#5a6070','#3e4452','#2a2e38','#1a1c24'],glow:['#3a3420','#2e2a1a'],
 wood:['#8a6440','#6e4e32','#543a24','#3c2818','#281a10'],aw:['#c0392b','#e8e0d0'],bin:['#6a7480','#525a66','#3c424c','#282c34'],
 paper:['#e8dcc0','#c8b890','#a89870'],ink:'#2a2018',cat:'#0a0a12',rat:['#5a5060','#3c3442'],steam:['#6a7090','#525874'],gold:['#ffd43b','#c89a1a'],
 cloth:['#6a3fa0','#5a3088','#46246e','#341a54']};
const sp=sprs();
/* the skyline: pitched roofs and chimney stacks along the horizon, a few lit garret windows */
function skyline(G){for(let x=0;x<W;x++){const b=Math.floor(x/9),seg=x%9,h=6+Math.floor(hs(b,7)*7),pk=Math.min(seg,8-seg)*(hs(b,8)>.5?.7:0),top=Math.round(mT(x)-h-pk);
  for(let y=top;y<=mT(x);y++)px(G,x,y,y===top?C.roof[0]:C.roof[1]);
  if(hs(b,9)>.45&&seg===3){const ch=top-3;for(let y=ch;y<top;y++){px(G,x,y,C.roof[1]);px(G,x+1,y,C.roof[2]);}px(G,x,ch-1,C.roof[0]);px(G,x+1,ch-1,C.roof[0]);}}
 for(let b=0;b<11;b++)if(hs(b,10)>.55){const x=b*9+4,y=Math.round(mT(x)-3);px(G,x,y,C.win[2]);}}
/* a tenement front: bricks, a grid of shuttered or lit windows, a fire escape */
function tenement(G,x,y,w,h){ob(G);rect(G,x,y-h,w,h+1,(i,j)=>j===0?C.brick[0]:i===0?C.brick[1]:i===w-1?C.brick[3]:j%3===0||(i+(Math.floor(j/3)%2)*2)%5===0?C.brick[3]:C.brick[2]);ol(G);
 ob(G);rect(G,x-1,y-h-2,w+2,2,(i,j)=>j===0?C.roof[0]:C.iron[2]);ol(G);
 for(let r=0;r<3;r++)for(let c=0;c<3;c++){const X=x+2+c*5,Y=y-h+3+r*6;ob(G);rect(G,X,Y,3,4,(i,j)=>j===0?C.wood[2]:hs(c,r)>.55?(i===1&&j===1?C.win[0]:C.win[1]):(i===1?C.dark[1]:C.dark[0]));ol(G);}
 ob(G);for(let j=0;j<h-4;j+=6){rect(G,x+w,y-h+8+j,4,1,C.iron[1]);for(let k=0;k<4;k++)px(G,x+w+k,y-h+7+j,k%2?C.iron[2]:C.iron[0]);}for(let j=4;j<h;j++)if(j%2===0)px(G,x+w+3,y-h+j,C.iron[1]);ol(G);
 ob(G);rect(G,x+w-5,y-6,4,7,(i,j)=>j===0?C.wood[1]:i===3?C.wood[4]:C.wood[3]);ol(G);}
/* a torn wanted poster on a wall */
function poster(G,x,y){ob(G);rect(G,x,y,5,6,(i,j)=>(i===4&&j===5)||(i===0&&j===0)?null:j===0?C.paper[0]:i===4?C.paper[2]:C.paper[1]);ol(G);px(G,x+2,y+2,C.ink);px(G,x+1,y+3,C.ink);px(G,x+3,y+3,C.ink);px(G,x+2,y+4,C.ink);px(G,x+1,y+1,C.ink);px(G,x+3,y+1,C.ink);}
/* a dented dustbin with its lid askew */
function bin(G,x,y){ob(G);rect(G,x,y-5,5,6,(i,j)=>j===5?C.bin[3]:j%2===0?C.bin[2]:i===0?C.bin[0]:i===4?C.bin[3]:C.bin[1]);ol(G);ob(G);rect(G,x-1,y-7,6,1,C.bin[0]);rect(G,x+1,y-8,2,1,C.bin[1]);ol(G);}
/* a market stall with a striped awning and a few goods on the counter */
function stall(G,x,y){ob(G);rect(G,x,y-12,1,13,C.wood[2]);rect(G,x+13,y-12,1,13,C.wood[3]);rect(G,x,y-5,14,5,(i,j)=>j===0?C.wood[0]:i%4===0?C.wood[3]:C.wood[2]);ol(G);
 ob(G);for(let j=0;j<4;j++)for(let i=-1-j%2;i<15+j%2;i++)px(G,x+i,y-15+j,j===3&&i%2?null:Math.floor((i+20)/3)%2?C.aw[0]:C.aw[1]);ol(G);
 ob(G);[[2,'#e03131'],[4,'#f08c00'],[7,'#2f9e44'],[10,'#e03131']].forEach(([i,c])=>{px(G,x+i,y-6,c);px(G,x+i+1,y-6,c);px(G,x+i,y-7,c);});ol(G);}
/* a cast-iron drain cover in the cobbles */
function drain(G,x,y){ob(G);rect(G,x,y,6,3,(i,j)=>j===0?C.iron[0]:j===2?C.iron[3]:i%2?C.iron[3]:C.iron[1]);ol(G);}
const TEN=[66,50,16,15];
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:20,ly:8,lr:18,la:2.4});stars(G,16,C.star,14,[20,8,8]);moon(G,20,8,5,C.moon,{});
 skyline(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:4,ny:3,tint:(x,y,z,col,v,d)=>((x+(y%2)*2)%4===0&&d>.3)?C.g1[4]:null});
 wall(G,2,C.brick,{st:'brick'});wall(G,4,C.brick,{st:'brick'});
 lane(G,{p:C.path,f:['#b8ae98','#a49a84','#8e8470','#766e5c','#4a4438'],st:'cobble'});
 /* the top terrace: a tenement with a fire escape, posters, bins and a lamp */
 tenement(G,...TEN);lamp(G,60,48,C.iron,[C.win[0],C.win[2]]);bin(G,88,50);bin(G,8,46);crate(G,12,47,C.wood);drain(G,34,44);
 /* the middle terrace: the market stall, crates, barrels, a lamp */
 stall(G,72,98);crate(G,88,98,C.wood);crate(G,90,91,C.wood);crate(G,4,82,C.wood,'b',C.iron[2]);crate(G,10,83,C.wood);lamp(G,52,96,C.iron,[C.win[0],C.win[2]]);bin(G,20,98);drain(G,44,98);
 /* posters on the walls */
 poster(G,14,61);poster(G,70,61);poster(G,30,104);poster(G,86,103);
 /* the floor */
 bin(G,4,136);crate(G,10,150,C.wood,'b',C.iron[2]);drain(G,20,124);
 return MK.cv(G);}
function fore(){const G=cg();crate(G,0,159,C.wood);bin(G,90,159);return MK.cv(G);}
const sign=signs({post:C.iron,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,13,1,C.gold[0]);px(G,14,1,C.gold[0]);px(G,15,1,C.gold[1]);px(G,13,2,C.gold[1]);px(G,14,2,C.gold[0]);px(G,15,2,C.gold[1]);},
 born:G=>{px(G,16,3,C.gold[0]);px(G,17,4,C.gold[1]);px(G,16,5,C.gold[0]);}});
/* the Den's doorstep (18 Dec, the user's second review): the jar cut the tenement off at its floor, so a kerb of cobbles with bin bags,
   a dented bin and loose newspapers sits along its foot; the thief is kept whole beside it and the jar's stars drop away */
const DS=(()=>{const G=cg(58,10);ob(G);for(let x=0;x<58;x++){const t=6+Math.round(Math.sin(x*.9)*.6+(hs(x,3)>.6?-1:0));for(let y=t;y<10;y++)px(G,x,y,(x+(y>>1)*2)%5===0?C.g1[4]:y===t?C.g1[0]:C.g1[1+((x>>2)+y)%2]);}
 const BG=['#4a5068','#363c52','#262a3c','#1a1d2a','#10121a'];[[22,6,3.5,3],[41,5,4.5,3.5],[48,6,3,2.6],[54,6,3,2.6],[27,7,2.5,2]].forEach(([x,y,rx,ry])=>ball(G,x,y,rx,ry,BG));
 for(let y=1;y<9;y++)for(let x=31;x<37;x++)px(G,x,y,x===31?C.bin[0]:x===36?C.bin[3]:(y%3===0?C.bin[2]:C.bin[1]));for(let x=30;x<38;x++)px(G,x,0,C.bin[0]);
 [[8,8],[15,9],[45,8],[3,9]].forEach(([x,y])=>{px(G,x,y,C.paper[0]);px(G,x+1,y,C.paper[1]);});ol(G);return MK.cv(G);})();
const thief=boss({id:'B_thief',box:[14,8,84,76],at:[10,72],keep:[[40,20,98,82],[14,48,32,82]],z:146,enc:{k:'fade',dur:1.6},lay:['bg','front'],n:108,hx:48,bk:1});
/* the cat on the wall top: sitting, tail swishing on a whole cycle */
const CAT=[['..k.k..','..kkk..','..kak..','...k...','..kkk..','.kkkkk.'],['k.k.k..','k.kkk..','k.kak..','.k.k...','..kkk..','.kkkkk.'],['..k.k.k','..kkk.k','..kak.k','...k.k.','..kkk..','.kkkkk.']];
const RUN=[['.h.','ckc','.k.','k.k'],['.h.','ckc','.k.','.k.']];
const RAT=[['.rr...','rrrrrt','r.r...'],['.rr...','rrrrrt','.r.r..']];
const WIN=[[0,1],[1,2],[2,0],[0,0],[2,2]];
MAPS.thief={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,.8,0],[2,12,.6,50],[1,20,1,80]],C.cloud,sp,'thc');
  /* the lamps: a warm pool of light with a gentle flicker */
  [[61,36],[53,84]].forEach(([x,y],i)=>{const f=(Math.floor(t*6)*3+i)%7?0:1;b.push({k:'lg'+f,x:x-6,y:y-1,w:15,h:15,bk:1,cv:sp('lg'+f,15,15,G=>{for(let j=0;j<15;j++)for(let a=0;a<15;a++){const d=Math.hypot(a-7,j-7);if(d<7.5&&by(a,j)<(7.5-d)/7.5*(f?.4:.55))px(G,a,j,C.glow[0]);}})});});
  /* tenement windows light and go dark, each on its own whole cycle */
  WIN.forEach(([c,r],i)=>{const P=11+i*4,on=((t+i*3.7)%P)<P*.55,X=TEN[0]+2+c*5,Y=TEN[1]-TEN[3]+3+r*6,k='tw'+(on?1:0);b.push({k,x:X,y:Y,w:3,h:4,bk:1,cv:sp(k,3,4,G=>rect(G,0,0,3,4,(a,j)=>j===0?C.wood[2]:on?(a===1&&j===1?C.win[0]:C.win[1]):(a===1?C.dark[1]:C.dark[0])))});});
  /* a cutpurse with a sack runs the rooftops, wrapping off the map */
  {const x=drift(t,7,3,30),fr=Math.floor(t*8)%2;b.push({k:'ru'+fr,x,y:Math.round(mT(Math.max(0,Math.min(W-1,x+1)))-12-(fr?1:0)),w:3,h:4,bk:1,cv:sp('ru'+fr,3,4,G=>grid(RUN[fr],{h:'#1a1c2c',k:C.cat,c:'#2a2a3a'},G,0,0))});}
  /* the cat on the wall top */
  {const f=Math.floor(t*3)%8,fr=f===2?1:f===5?2:0;b.push({k:'ca'+fr,x:88,y:53,w:7,h:6,cv:sp('ca'+fr,7,6,G=>grid(CAT[fr],{k:C.cat,a:'#ffd43b'},G,0,0))});}
  /* rats scurry along the gutters and wrap */
  [[12,108,0],[-9,141,60],[15,66,25]].forEach(([v,y,ph],i)=>{const x=drift(t,Math.abs(v),6,ph),X=v<0?W-6-x:x,fr=Math.floor(t*10+i)%2,k='ra'+fr+(v<0?'l':'r');b.push({k,x:X,y,w:6,h:3,cv:sp(k,6,3,G=>{RAT[fr].forEach((row,j)=>[...row].forEach((ch,a)=>{if(ch!=='.')px(G,v<0?5-a:a,j,ch==='t'?C.rat[1]:C.rat[0]);}));})});});
  /* steam curls up from the drains, three puffs each on a whole cycle */
  [[36,44],[46,98],[22,124]].forEach(([x,y],i)=>{for(let k=0;k<2;k++){const u=((t*.6+k/2+i*.21)%1),X=Math.round(x+1+Math.sin(u*5+i)*1.5),Y=Math.round(y-2-u*8),f=u<.45?0:1;if(u>.85)continue;b.push({k:'st'+f,x:X,y:Y,w:4,h:3,bk:1,cv:sp('st'+f,4,3,G=>{for(let j=0;j<3;j++)for(let a=0;a<4;a++)if((a+j)%2===f&&!(j!==1&&(a===0||a===3)))px(G,a,j,C.steam[f]);})});}});
  /* a coin glints in the gutter now and then */
  {const f=Math.floor(t*4)%11;if(f<2)b.push({k:'gl'+f,x:31,y:129,w:3,h:3,cv:sp('gl'+f,3,3,G=>{px(G,1,1,C.gold[0]);if(!f){px(G,0,1,'#fff');px(G,2,1,'#fff');px(G,1,0,'#fff');px(G,1,2,'#fff');}})});}
  b.push({k:'dstp',x:38,y:139,w:58,h:10,cv:DS,z:146.02});b.push(thief.frame(t));}};
})();
