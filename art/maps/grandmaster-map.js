/* ---------- The Grandmaster's map (art/maps/grandmaster-map.js, 19 Dec 2026): The Palace Chess Garden at Dusk.
 A formal palace garden just after sunset, the sky violet over orange, the palace on the skyline with its windows lit, a row of cypresses, the evening star.
 Top terrace: a three-tier fountain (water falling bowl to bowl, rings spreading in the basin), clipped cone topiaries, a knot garden of low box hedge, a marble king on a plinth.
 Middle terrace: a giant lawn chessboard mown in two greens with a stone kerb, yew topiary pieces and marble pieces on it, and a stone knight that hops an L across it and back.
 The floor: a chequered marble terrace with the Grandmaster's cabinet on it, a little garden table with an unfinished game, lanterns, an urn of roses.
 The Grandmaster (grandmaster.js parts) sits behind his cabinet at 7/10 of his jar size. On the walk he is wound down, slumped, eyes shut.
 At the boss stop his wind-up key turns three times, his gears start, he sits up, opens his eyes, bows and says "Your move",
 then idles on a whole 8 s loop: gears and key turning, a glance at you, his left hand tapping the cabinet, a blink.
 Requires map-kit.js, nb-kit.js, grandmaster.js and nbmap.js. ---------- */
(function(){const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,signs,rock,bush,lamp,clouds}=MK;
const C={sky:['#262048','#33295a','#45316a','#5c3a72','#784474','#984c70','#b85a68','#d47060','#ea9060','#f6b468'],star:['#fff6d8','#ffd8a0'],
 pal:['#6a5684','#56466e','#43385a','#322a46'],win:['#ffe49a','#f8b860','#c88040'],cyp:['#3a4a52','#2c3a42','#202c34'],
 g1:['#7ea46a','#6a9058','#567a48','#43643a','#33502e'],g2:['#7aa066','#668c54','#527644','#406036','#304c2a'],g3:['#749a62','#608650','#4c7040','#3c5a34','#2c4628'],
 lawn:['#86b070','#5e8a4c'],box:['#3e6a36','#2e5428','#20401e'],yew:['#4a7a42','#386634','#2a5028','#1c3a1c'],
 stone:['#e8e2d4','#ccc4b2','#aaa290','#88806e','#665e50'],mb:['#f4f0e8','#d8d2c6','#2c2836','#3e3a4a'],water:['#d6f0ff','#9ccce8','#6aa4cc','#4a7aa4'],
 path:['#e0d4b8','#cabea0','#b0a486','#948a6e','#7a7058'],wood:['#a87048','#865634','#643e24','#462a18','#2e1c10'],
 iron:['#5a5868','#42404e','#2e2c38','#1e1c26'],lamp:['#fff2b0','#ffc860'],glow:['#c8c070','#a8b060','#8ca056'],
 rose:['#f06a7a','#c8445a','#902e44'],cl:['#f8c8a8','#e8a092','#c07c88','#8c5c7a'],gold:['#fff0a0','#f0c848','#c08a28','#7a5418'],bat:['#2a2236']};
const sp=sprs(),R=.7,OX=74,OY=150,ELB=[18.5,-28.5],HAND=[24,-31];
const LAMPS=[[61,48],[3,118],[22,150]];
/* the lawn chessboard: 7 by 7 squares of 4 cells, top left at (67,72) */
const BX=67,BY=72,SQ=4,sqC=(c,r)=>[BX+c*SQ+1.5,BY+r*SQ+3];
/* -------- still world -------- */
function palace(G){/* the palace across the park: wings, a pedimented centre under a dome, two corner pavilions, lit windows */
 const base=x=>mT(x)+1,pc=(x,y,lt)=>px(G,x,y,lt?C.pal[0]:C.pal[2]);ob(G);
 const blk=(x0,x1,h,lt)=>{for(let x=x0;x<=x1;x++)for(let y=base(x)-h;y<base(x);y++)px(G,x,y,y===base(x)-h?C.pal[0]:x===x0&&lt?C.pal[1]:C.pal[2]);};
 blk(44,95,6,1);blk(60,78,10,1);blk(46,52,8,1);blk(87,93,8,1);
 /* the pediment over the centre */for(let r=0;r<4;r++)for(let x=62+r*2;x<=76-r*2;x++)px(G,x,mT(69)+1-11-r,r===3||x===62+r*2?C.pal[0]:C.pal[1]);
 /* the dome and its lantern */{const cx=69,cy=mT(69)-13;for(let j=-5;j<=0;j++)for(let i=-6;i<=6;i++){if(i*i/36+j*j/25>1)continue;px(G,cx+i,cy+j-1,i<-2?C.pal[0]:i<2?C.pal[1]:C.pal[2]);}for(let y=cy-9;y<cy-5;y++)px(G,cx,y,C.pal[1]);px(G,cx,cy-10,C.gold[1]);}
 for(const cx of[49,90]){const cy=mT(cx)-8;for(let j=-3;j<=0;j++)for(let i=-3;i<=3;i++)if(i*i/9+j*j/9<=1)px(G,cx+i,cy+j-1,i<0?C.pal[0]:C.pal[1]);px(G,cx,cy-5,C.pal[1]);}
 ol(G,G.n,C.pal[3]);
 /* windows: two rows, a few still dark */for(let x=45;x<95;x+=2){const b=base(x);for(const r of[2,4]){if(x>59&&x<79&&r===4)continue;if(hs(x,r)<.22)continue;px(G,x,b-r-1,hs(x,r*3)>.5?C.win[0]:C.win[1]);}}
 for(let x=61;x<78;x+=3){const b=base(x);for(const r of[2,5]){px(G,x,b-r-1,C.win[r===5?1:0]);px(G,x,b-r,C.win[2]);}}
 /* the great door */px(G,69,base(69)-1,C.win[1]);px(G,69,base(69)-2,C.win[0]);}
function cypress(G,x,h){ob(G);const b=mT(x)+1;for(let j=0;j<h;j++){const w=Math.round(Math.sin(Math.min(1,(j+1)/(h*.35))*Math.PI/2)*(j<h*.2?1:2)*(1-Math.pow(j/h,3)*.6));for(let i=-w;i<=w;i++)px(G,x+i,b-h+j,i<0?C.cyp[0]:i===0?C.cyp[1]:C.cyp[2]);}ol(G,G.n,C.cyp[2]);}
/* a clipped cone of box on a terracotta pot */
function cone(G,x,y,h){ob(G);for(let j=0;j<h;j++){const w=Math.round((j+1)/h*2.6);for(let i=-w;i<=w;i++)px(G,x+i,y-3-h+j,i<=-w+1?C.yew[0]:i<1?C.yew[1]:C.yew[2]);}rect(G,x-2,y-3,5,3,(i,j)=>j===0?C.wood[0]:i>2?C.wood[2]:C.wood[1]);ol(G);}
/* a ball-on-ball topiary */
function balls(G,x,y){ob(G);ball(G,x,y-3,3,2.6,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]]);ball(G,x,y-8,2.2,2,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]]);ol(G);}
/* the knot garden: low box hedge in loops and diagonals, cut into the lawn by the terraces' tint (see world) */
const KNOT=(x,y)=>{if(x<2||x>17||y<34||y>45)return 0;const u=x-9.5,v=(y-39.5)*1.4;const d=Math.hypot(u,v);return Math.abs(d-6)<.7||Math.abs(Math.abs(u)-Math.abs(v))<.6&&d<6||(x===2||x===17||y===34||y===45);};
/* the marble king on its plinth */
function king(G,x,y){ob(G);rect(G,x-3,y-4,7,4,(i,j)=>j===0?C.stone[0]:i===0?C.stone[1]:i>4?C.stone[3]:C.stone[2]);ol(G);
 ob(G);const P=['..w..','.wwW.','..w..','.wwW.','wwwWW','.wwW.','.wwW.','.wwW.','..wW.','.wwW.','wwwWW'];grid(P,{w:C.mb[0],W:C.mb[1]},G,x-2,y-4-P.length);ol(G);}
/* the three-tier fountain: a basin with a stone rim, two bowls on a column (the water is in fx) */
const FX=80,FY=51;
function fountain(G){ob(G);for(let y=FY-5;y<=FY+3;y++)for(let x=FX-12;x<=FX+12;x++){const u=(x+.5-FX)/12,v=(y+.5-FY)/4.2,d=u*u+v*v;if(d>1)continue;px(G,x,y,d>.66?(v<-.2?C.stone[1]:v>.4?C.stone[3]:C.stone[2]):d>.5?C.water[2]:(x+y)%5===0?C.water[1]:C.water[2]);}
 for(let x=FX-12;x<=FX+12;x++){const u=(x+.5-FX)/12;if(Math.abs(u)>1)continue;const y=Math.round(FY+4.2*Math.sqrt(1-u*u));px(G,x,y,C.stone[4]);px(G,x,y-1,C.stone[3]);}ol(G);
 ob(G);rect(G,FX-1,FY-11,3,11,(i,j)=>i===0?C.stone[1]:i===1?C.stone[2]:C.stone[3]);for(let i=-5;i<=5;i++){px(G,FX+i,FY-11,Math.abs(i)>3?C.stone[2]:C.water[1]);px(G,FX+i,FY-10,i<0?C.stone[1]:C.stone[3]);}
 for(let i=-3;i<=3;i++)px(G,FX+i,FY-9,C.stone[3]);rect(G,FX,FY-17,1,6,C.stone[1]);for(let i=-3;i<=3;i++){px(G,FX+i,FY-17,Math.abs(i)>1?C.stone[2]:C.water[1]);px(G,FX+i,FY-16,i<0?C.stone[1]:C.stone[3]);}
 for(let i=-1;i<=1;i++)px(G,FX+i,FY-15,C.stone[3]);px(G,FX,FY-18,C.stone[0]);ol(G);}
/* an urn on a short pedestal, with roses when r */
function urn(G,x,y,r){ob(G);rect(G,x-1,y-3,3,3,(i,j)=>i===0?C.stone[1]:i===2?C.stone[3]:C.stone[2]);for(let i=-3;i<=3;i++){px(G,x+i,y-4,Math.abs(i)===3?C.stone[2]:C.stone[1]);px(G,x+i,y-5,i<0?C.stone[1]:C.stone[3]);}
 for(let i=-2;i<=2;i++)px(G,x+i,y-6,i<0?C.stone[1]:C.stone[3]);for(let i=-3;i<=3;i++)px(G,x+i,y-7,C.stone[0]);ol(G);
 if(r){ob(G);ball(G,x,y-9,3.2,2.2,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]]);ol(G);for(const[i,j]of[[-2,-9],[0,-11],[2,-9],[1,-8],[-1,-10]])px(G,x+i,y+j,hs(i,j)>.5?C.rose[0]:C.rose[1]);}}
/* a pawn of clipped yew, a rook of clipped yew, a marble bishop */
function yewPawn(G,x,y){ob(G);ball(G,x,y-7,2.2,2,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]]);rect(G,x-1,y-5,3,2,(i)=>i===0?C.yew[1]:C.yew[2]);for(let j=0;j<3;j++)for(let i=-3+j;i<=3-j;i++)px(G,x+i,y-1-j,i<0?C.yew[1]:i===0?C.yew[2]:C.yew[3]);ol(G);}
function yewRook(G,x,y){ob(G);for(let j=0;j<9;j++)for(let i=-3;i<=3;i++){if(j===0&&(i===-2||i===0||i===2))continue;px(G,x+i,y-9+j,i<=-2?C.yew[0]:i<1?C.yew[1]:i<3?C.yew[2]:C.yew[3]);}for(let i=-3;i<=3;i++)px(G,x+i,y-6,C.yew[3]);ol(G);}
function mbBishop(G,x,y){ob(G);const P=['..w..','.wwW.','.wkW.','.wwW.','..w..','.wwW.','..wW.','..wW.','.wwW.','wwwWW'];grid(P,{w:C.mb[0],W:C.mb[1],k:C.stone[3]},G,x-2,y-P.length);ol(G);}
/* a lantern post: the kit's, in iron */
/* the garden table and its little game */
function table(G,x,y){ob(G);for(let i=-5;i<=5;i++){px(G,x+i,y-6,i<0?C.stone[0]:C.stone[1]);px(G,x+i,y-5,C.stone[3]);}rect(G,x,y-4,1,4,C.stone[2]);for(let i=-2;i<=2;i++)px(G,x+i,y,C.stone[3]);ol(G);
 for(let i=-3;i<=2;i++)px(G,x+i,y-7,(i+3)%2?C.mb[0]:C.mb[2]);for(let i=-3;i<=2;i++)px(G,x+i,y-8,(i+4)%2?C.mb[0]:C.mb[2]);px(G,x-2,y-9,C.mb[0]);px(G,x+1,y-9,C.mb[2]);px(G,x+1,y-10,C.mb[3]);}
function chair(G,x,y,sd){ob(G);for(let j=0;j<8;j++)px(G,x+(sd>0?-2:2),y-7+j,C.iron[1]);for(let i=-2;i<=2;i++)px(G,x+i,y-3,C.iron[0]);px(G,x-2,y-2,C.iron[1]);px(G,x+2,y-2,C.iron[1]);px(G,x-2,y-1,C.iron[2]);px(G,x+2,y-1,C.iron[2]);ol(G);}
const world=function(){const G=cg();sky(G,C.sky,{pw:1.1,lx:70,ly:30,lr:26,la:1.6});
 /* the evening star and a few early ones */px(G,20,8,C.star[0]);px(G,19,8,C.star[1]);px(G,21,8,C.star[1]);px(G,20,7,C.star[1]);px(G,20,9,C.star[1]);for(const[x,y]of[[8,4],[33,11],[44,5],[89,6],[60,3]])px(G,x,y,C.star[hs(x,y)>.5?0:1]);
 for(const[x,h]of[[3,10],[8,13],[13,9],[30,12],[35,15],[40,10]])cypress(G,x,h);palace(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:14,ny:8,tint:(x,y,z,col,v,d)=>{
  for(const[lx,ly]of LAMPS){const r=Math.hypot(x-lx-2,(y-ly)*1.5);if(r<7&&(7-r)/7*1.4>d)return v<2?C.glow[0]:v<3?C.glow[1]:C.glow[2];}
  if(z===1&&KNOT(x,y))return(x+y)%3===0?C.box[0]:C.box[1];
  if(z===1&&x>2&&x<17&&y>35&&y<45&&!KNOT(x,y)&&Math.hypot(x-9.5,(y-39.5)*1.4)<5.2)return hs(x,y)>.6?C.rose[hs(y,x)>.5?0:1]:null;
  /* the lawn chessboard, mown in two greens, a stone kerb round it */
  if(z===3&&x>=BX-1&&x<=BX+7*SQ&&y>=BY-1&&y<=BY+7*SQ){if(x===BX-1||y===BY-1||x===BX+7*SQ||y===BY+7*SQ)return y===BY+7*SQ?C.stone[3]:C.stone[1];const c=Math.floor((x-BX)/SQ),r=Math.floor((y-BY)/SQ),dk=(c+r)%2;return dk?(v<2?C.lawn[1]:C.g2[3]):(v>2?C.g2[1]:C.lawn[0]);}
  /* the marble terrace under the Grandmaster: squares of cream and slate, sunk a shade at the far rows */
  if(z===5&&x>=54&&y>=136){const c=Math.floor((x-54)/5),r=Math.floor((y-136)/3),dk=(c+r)%2,e=(x-54)%5===0||(y-136)%3===0;if(y===136)return C.stone[2];return dk?(e?C.mb[2]:C.mb[3]):(e?C.mb[1]:C.mb[0]);}
  return null;}});
 wall(G,2,C.stone,{st:'block',moss:[C.box[0],C.box[1]]});wall(G,4,C.stone,{st:'block',moss:[C.box[0],C.box[1]]});
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace */cone(G,66,44,7);cone(G,94,44,6);fountain(G);king(G,13,58);balls(G,48,58);cone(G,3,58,6);
 for(const[lx,ly]of LAMPS)lamp(G,lx,ly,[C.iron[0],C.iron[1],C.iron[2],C.iron[3]],C.lamp);
 /* urns along the balustrade */urn(G,40,60,1);
 /* the middle terrace: hedges with an arch into the maze, the lawn chessboard and its pieces */
 /* a clipped yew hedge with a round arch into the maze behind it */ob(G);for(let x=1;x<24;x++)for(let y=70;y<83;y++){const ax=x-12,inA=Math.abs(ax)<=2&&y>=75-(Math.abs(ax)===2?-1:0);
   if(inA)continue;px(G,x,y,y===70?C.yew[0]:y<73?C.yew[1]:(x+y*3)%7===0?C.yew[3]:C.yew[2]);}ol(G);
 for(let x=10;x<=14;x++)for(let y=75;y<83;y++){const ax=x-12;if(Math.abs(ax)===2&&y<76)continue;px(G,x,y,y<78?C.yew[3]:'#16301a');}
 balls(G,4,96);balls(G,20,99);urn(G,12,100,1);
 yewRook(G,...sqC(6,0).map(Math.round));mbBishop(G,...sqC(3,1).map(Math.round));yewPawn(G,...sqC(5,3).map(Math.round));yewPawn(G,...sqC(6,4).map(Math.round));mbBishop(G,...sqC(0,5).map(Math.round));yewRook(G,...sqC(5,6).map(Math.round));
 /* the floor */table(G,10,134);chair(G,4,134,1);chair(G,16,134,-1);urn(G,6,150,1);cone(G,60,124,8);cone(G,93,122,9);bush(G,17,158,2.4,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]],3);
 return MK.cv(G);};
const fore=function(){const G=cg();ob(G);ball(G,3,158,4.5,3.4,[C.yew[0],C.yew[1],C.yew[1],C.yew[2],C.yew[3]]);ol(G);for(const[i,j]of[[1,155],[4,156],[2,158]])px(G,i,j,C.rose[0]);return MK.cv(G);};
const sign=signs({post:C.wood,board:C.wood,cloth:[C.mb[0],C.mb[1],C.stone[2],C.stone[3]],orn:G=>{for(let i=0;i<3;i++)for(let j=0;j<3;j++)px(G,1+i,1+j,(i+j)%2?C.mb[2]:C.mb[0]);},born:G=>{px(G,14,5,C.gold[1]);px(G,13,4,C.gold[1]);px(G,15,4,C.gold[1]);px(G,14,6,C.gold[2]);}});
/* -------- live parts -------- */
const KN=['....kkk..','...kwwwk.','..kwwwwWk','.kwwkwwWk','kwwwwwwWk','kwkkwwwWk','.kk.kwwWk','....kwwWk','...kwwwWk','..kwwwwWk','.kssssssk','.kkkkkkkk'];
const BAT=[['k.....k','kk.k.kk','.kkkkk.'],['...k...','.kkkkk.','k.....k']];
const body=o=>NBM.mem('gmb'+JSON.stringify(o),()=>NBM.shrink(NBM.comp([[GM.body(o),0,0]]),R,{dw:1.2}));
const cab=()=>NBM.mem('gmc',()=>NBM.shrink(NBM.comp([[GM.cab({door:0,mouse:0}),0,0]]),R,{dw:1.2}));
const arm=()=>NBM.mem('gma',()=>{const c=NBM.mk(40,30),x=c.getContext('2d'),ox=2,oy=20;GM.tongs(x,ELB[0]+ox,ELB[1]+oy,HAND[0]+ox,HAND[1]-4+oy,1);
 return NBM.shrink(NBM.comp([[{cv:c,w:40,h:30,ax:-ox,ay:-oy},0,0],[GM.hand({pose:'grip'}),HAND[0],HAND[1]]]),R,{dw:1.2});});
/* his idle on a whole 8 s loop at 8 frames a second */
function idle(q){const s=q/8,g=q%4;return{eyes:s>=7.25&&s<7.5?'closed':'open',look:s>=2&&s<2.25?-.5:s>=2.25&&s<3.5?-1:s>=3.5&&s<3.75?-.5:0,jaw:0,bow:0,gear:g,key:g,lh:s>=5&&s<6.5?(q%2?'tap':'tap2'):'rest',hot:0,slump:0};}
/* the wake-up at the boss stop, from MK.ST.ea */
function wake(ea){const f=Math.floor(ea*8);
 if(ea<1.2)return{eyes:'closed',look:0,jaw:0,bow:0,gear:f%4,key:f%4,lh:'rest',hot:0,slump:1};
 if(ea<1.6)return{eyes:'closed',look:0,jaw:0,bow:0,gear:f%4,key:f%4,lh:'rest',hot:0,slump:0};
 if(ea<1.9)return{eyes:ea<1.75?'closed':'open',look:0,jaw:0,bow:0,gear:f%4,key:f%4,lh:'rest',hot:0,slump:0};
 if(ea<2.9){const u=ea-1.9,bw=u<.15?1:u<.3?2:u<.65?3:u<.8?2:u<.9?1:0;return{eyes:bw>=2?'closed':'open',look:0,jaw:0,bow:bw,gear:f%4,key:f%4,lh:'rest',hot:0,slump:0};}
 return{eyes:'open',look:-1,jaw:f%2,bow:0,gear:f%4,key:f%4,lh:'gest',hot:0,slump:0};}
const DORM={eyes:'closed',look:0,jaw:0,bow:0,gear:0,key:0,lh:'rest',hot:0,slump:1};
MAPS.grandmaster={world,fore,sign,
 fx(b,t,P,st){const q=Math.floor(t*8);
  clouds(b,t,[[0,6,.35,10],[1,14,-.25,60]],C.cl,sp,'gcl');
  /* two bats out over the palace on closed loops */
  for(let n=0;n<2;n++){const a=(t/[7,9][n]+n*.4)*Math.PI*2,x=Math.round([30,88][n]+Math.cos(a)*8),y=Math.round([6,4][n]+Math.sin(a*2)*2),f=Math.floor(t*10+n)%2;b.push({k:'gbt'+n+f,x:x-3,y,w:7,h:3,cv:sp('gbt'+f,7,3,G=>grid(BAT[f],{k:C.bat[0]},G,0,0))});}
  /* the fountain: water falling bowl to bowl on a whole 1 s loop, two rings spreading in the basin on a 2 s loop */
  {const f=q%8,kk='gfw'+f;b.push({k:kk,x:FX-7,y:FY-20,w:15,h:22,cv:sp(kk,15,22,G=>{const fall=(x0,y0,dir,len,ph)=>{for(let k=0;k<len;k++){if((k+ph)%4===3)continue;const xx=x0+dir*Math.round(Math.sqrt(k*1.2)),yy=y0+k;px(G,xx,yy,k%4===0?C.water[0]:C.water[1]);}};
    for(let k=0;k<3;k++){if((k+f)%3===2)continue;px(G,7,2-k+((f>>1)%2),k===0?C.water[0]:C.water[1]);}
    fall(4,4,-1,5,f);fall(10,4,1,5,f);fall(1,10,-1,8,f+1);fall(13,10,1,8,f+1);})});}
  for(let n=0;n<2;n++){const u=(t/2+n/2)%1,rx=Math.round(3+u*7),ry=Math.max(1,Math.round(1+u*2)),kk='gfr'+rx;if(u>.85)continue;b.push({k:'gfr'+n,x:FX-rx,y:FY-ry,w:rx*2+1,h:ry*2+1,cv:sp(kk,rx*2+1,ry*2+1,G=>{for(let a=0;a<32;a++){const x=Math.round(rx+Math.cos(a/32*Math.PI*2)*rx),y=Math.round(ry+Math.sin(a/32*Math.PI*2)*ry);if(a%3)px(G,x,y,C.water[1]);}})});}
  /* lantern flames flicker */for(let i=0;i<LAMPS.length;i++){const[lx,ly]=LAMPS[i];if(hs(q,i)>.7)b.push({k:'glf'+i,x:lx+2,y:ly-10,w:1,h:1,cv:sp('glf',1,1,G=>px(G,0,0,'#ffffff'))});}
  /* the stone knight hops an L across the board and back on a whole 8 s loop */
  {const s=(t%8),A=sqC(2,5),B=sqC(3,3);let p=A,hop=0;if(s>=3&&s<3.6){const u=Math.floor((s-3)/.6*5)/5;p=[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];hop=Math.round(Math.sin(u*Math.PI)*4);}else if(s>=3.6&&s<7)p=B;else if(s>=7&&s<7.6){const u=Math.floor((s-7)/.6*5)/5;p=[B[0]+(A[0]-B[0])*u,B[1]+(A[1]-B[1])*u];hop=Math.round(Math.sin(u*Math.PI)*4);}
   const x=Math.round(p[0]),y=Math.round(p[1]);b.push({k:'gkn',x:x-4,y:y-11-hop,w:9,h:12,z:y+.4,cv:sp('gkn',9,12,G=>grid(KN,{k:'#2a2436',w:C.stone[0],W:C.stone[2],s:C.stone[3]},G,0,0))});
   if(hop)b.push({k:'gks',x:x-3,y:y,w:7,h:1,z:y+.3,cv:sp('gks',7,1,G=>{for(let i=1;i<6;i++)if(i%2)px(G,i,0,C.g2[4]);})});}
  const ea=MK.ST.ea,on=ea>=0;let o;
  if(!on){o=DORM;if(st&&st.cur>=1){const n=MAPS.grandmaster.wn=(MAPS.grandmaster.wn||0)+1;if(n<=64)body(idle(n-1));else if(n<=96)body(wake((n-65)/8));}}
  else o=ea<3.6?wake(ea):idle(Math.floor((ea-3.6)*8)%64);
  const bd=body(o),cb=cab(),am=arm(),z=OY+.6;
  b.push({k:'gmb',x:OX-bd.ox,y:OY-bd.oy,w:bd.w,h:bd.h,cv:bd.cv,z});b.push({k:'gmc',x:OX-cb.ox,y:OY-cb.oy,w:cb.w,h:cb.h,cv:cb.cv,z:z+.01});b.push({k:'gma',x:OX-am.ox,y:OY-am.oy,w:am.w,h:am.h,cv:am.cv,z:z+.02});
  /* the key turning throws a glint each quarter turn while he winds up */
  if(on&&ea<1.2&&q%2===0){const kx=OX-Math.round(26*R),ky=OY-Math.round(30*R);b.push({k:'gkg',x:kx,y:ky,w:1,h:1,z:z+.03,cv:sp('glf',1,1,G=>px(G,0,0,'#ffffff'))});}}};
})();
