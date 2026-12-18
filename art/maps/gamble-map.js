/* ---------- The Gambler's map (art/maps/gamble-map.js, 18 Dec 2026): a casino strip at night, a red carpet through green felt terraces, casino fronts with bulb-lit marquees, giant dice, chip stacks, cards and a roulette wheel.
 The Gambler, the slot machine with arms, glares from the boss stop, drawn by its own jar scene (FXS.B_gamble) at its true size.
 Marquee bulbs chase on whole cycles, searchlights sweep and swing back, the roulette wheel turns a whole number of pockets a loop, clouds wrap only off the map: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,drift,lamp}=MK;
const C={sky:['#0e0820','#140a2a','#1c0e34','#26123e','#321648','#401a50','#521e58','#6a265e','#883462'],
 cloud:['#5a2a6a','#4a225a','#3a1a4a','#2c143a'],city:['#2a1640','#221236','#1a0e2c'],
 g1:['#2f7a52','#286a46','#215a3c','#1a4a30','#123a24'],g2:['#286a46','#215a3c','#1a4a30','#123a24','#0c2c1a'],g3:['#215a3c','#1a4a30','#123a24','#0c2c1a','#081e12'],
 wood:['#c47a48','#a05e36','#7c4628','#5a321c','#3a1e10'],gold:['#fff2a8','#ffd43b','#e0a820','#a87412','#6a4808'],
 carpet:['#e8505e','#c83848','#a02a3a','#781e2c','#4e121c'],red:['#ff6b6b','#e03131','#a51d24','#6b1418'],ink:['#3a3448','#26202e','#16121c'],
 card:['#fffaf0','#e8e0d0','#c0b8a8'],chip:{r:['#ff8a8a','#e03131','#8a1a1a'],b:['#7aa2ff','#3b5bdb','#1e3070'],k:['#6a6478','#3a3448','#1a1620'],w:['#ffffff','#d8d8e0','#9a9aa8']},
 bulb:['#fff8d0','#ffe066','#7a5a20'],neon:['#ff8ad8','#ff3fb4','#a01a74'],neon2:['#8af0ff','#3fd0ff','#1a7aa0'],cloth:['#e03131','#b02028','#801820','#501018']};
const sp=sprs();
/* a casino front: a facade of w by h on its baseline y, pillars, a gold door, lit windows, a marquee board over the door (its bulbs are drawn by fx) */
function casino(G,x,y,w,h,wall2){ob(G);rect(G,x,y-h+1,w,h,(i,j)=>i===0?wall2[0]:i===w-1?wall2[3]:j===0?wall2[0]:j===h-1?wall2[3]:(i%6===1&&j>3)?wall2[3]:wall2[1]);
 for(let i=2;i<w-2;i+=6)for(let j=5;j<h-8;j+=5){const lit=hs(i+x,j)>.35;rect(G,x+i+1,y-h+1+j,3,3,(a,b)=>lit?(b===0?C.gold[1]:C.gold[2]):C.ink[1]);}ol(G);
 ob(G);const dx=x+(w>>1)-3;rect(G,dx,y-7,7,8,(i,j)=>j===0?C.gold[1]:i===0||i===6?C.gold[2]:i===3?C.gold[3]:j<3?'#3a1a10':'#2a120a');ol(G);
 ob(G);rect(G,x-1,y-h-2,w+2,3,(i,j)=>j===0?C.wood[0]:j===2?C.wood[3]:C.wood[1]);ol(G);}
/* a die lying on the ground, s cells across, its top face lit; face n pips */
function die(G,x,y,s,n){ob(G);const tp=Math.max(2,s>>1);
 for(let r=1;r<=tp;r++)for(let i=0;i<s;i++)px(G,x+r+i,y-s+1-r,r===tp?C.card[0]:C.card[1]);
 for(let c=0;c<tp;c++)for(let Y=y-s+1-c-1;Y<=y-c-1;Y++)px(G,x+s+c,Y,C.card[2]);
 rect(G,x,y-s+1,s,s,(i,j)=>i===0||j===0?C.card[0]:C.card[1]);
 const P={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.2],[.75,.2],[.25,.5],[.75,.5],[.25,.8],[.75,.8]]}[n];
 for(const[u,v]of P)px(G,x+Math.round(u*(s-1)),y-s+1+Math.round(v*(s-1)),n===1?C.red[1]:C.ink[1]);ol(G);}
/* a stack of n chips of colour c */
function chips(G,x,y,n,c){ob(G);for(let k=0;k<n;k++){const Y=y-k*2;for(let i=0;i<5;i++){px(G,x+i,Y,i===0?c[1]:c[2]);px(G,x+i,Y-1,(i+k)%2?c[0]:C.chip.w[0]);}}for(let i=1;i<4;i++)px(G,x+i,y-n*2,c[0]);ol(G);}
/* a playing card lying flat, a suit pip in the corner and the centre */
function card(G,x,y,red,flip){ob(G);rect(G,x,y,flip?7:5,flip?5:7,(i,j)=>i===0||j===0?C.card[0]:C.card[1]);const cx=x+(flip?3:2),cy=y+(flip?2:3),c=red?C.red[1]:C.ink[1];px(G,cx,cy,c);px(G,cx-1,cy,c);px(G,cx+1,cy,c);px(G,cx,cy+1,c);px(G,x+1,y+1,c);ol(G);}
/* the roulette table: a felt oval on legs, the wheel's bowl (the turning ring is a sprite) */
function roulette(G,x,y){ob(G);ball(G,x,y,11,5,['#3a8a5a','#2f7a4e','#256a42','#1a5232','#103a22']);ol(G);ob(G);for(let i=-11;i<=11;i++)px(G,x+i,y+5,C.wood[2]);rect(G,x-9,y+5,1,4,C.wood[3]);rect(G,x+9,y+5,1,4,C.wood[3]);ol(G);
 ob(G);ball(G,x-4,y-1,5,2.6,[C.wood[0],C.wood[1],C.wood[2],C.wood[3],C.wood[4]]);ol(G);for(let i=1;i<8;i++){px(G,x+1+i,y-1,i%2?C.gold[1]:C.card[1]);}rect(G,x+2,y+1,7,1,C.gold[2]);}
/* a neon suit sign on a pole: k 0 heart 1 spade */
const SUIT=[['.aa.aa.','aaaaaaa','aaaaaaa','.aaaaa.','..aaa..','...a...'],['...a...','..aaa..','.aaaaa.','aaaaaaa','.aa.aa.','...a...','..aaa..']];
function world(){const G=cg();sky(G,C.sky,{pw:1.2,lx:48,ly:44,lr:40,la:1.3});MK.stars(G,14,['#8a6aa8','#fff2a8'],14);
 /* a far skyline of casino towers, some windows lit */
 for(let x=-1,k=0;x<W;k++){const w=4+Math.floor(hs(k,1)*5),h=6+Math.floor(hs(k,2)*11)+(k%5===3?7:0),b=mT(x+2)+1;for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(G,x+i,b-j,(i%2===1&&j%2===1&&j<h-1&&hs(i+k*9,j)>.55)?(hs(j,k)>.5?'#ffd43b':'#ff8ad8'):i===0?C.city[0]:C.city[1]);x+=w+(hs(k,3)>.5?1:0);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:7,tint:(x,y,z,col,v,d)=>v>=1&&v<=3&&(x*3+y*5)%23===0?C.gold[3]:null});
 wall(G,2,C.wood,{st:'plank',moss:[C.gold[2],C.gold[3]]});wall(G,4,C.wood,{st:'plank',moss:[C.gold[2],C.gold[3]]});
 /* gold studs along the wall tops */
 for(let x=1;x<W;x+=4){px(G,x,mEA(x)+1,C.gold[1]);px(G,x,mEB(x)+1,C.gold[1]);}
 lane(G,{p:C.carpet,f:C.gold,st:'sand',stp:C.carpet});
 /* the top terrace: two casino fronts, a neon heart, chip stacks */
 casino(G,66,52,22,17,['#7a2a52','#601e42','#4a1632','#341022']);casino(G,4,46,14,12,['#2a4a7a','#1e3a62','#162c4c','#0e1e36']);
 ob(G);rect(G,90,53-14,1,14,C.ink[0]);ol(G);
 chips(G,58,50,3,C.chip.r);chips(G,92,58,2,C.chip.b);card(G,40,46,1,1);card(G,20,52,0,0);die(G,30,56,5,5);
 /* the middle terrace: the roulette table, a giant die, chip stacks, cards */
 roulette(G,80,86);die(G,12,82,8,3);die(G,24,80,5,6);lamp(G,44,78,C.ink,[C.gold[0],C.gold[1]]);lamp(G,62,99,C.ink,[C.gold[0],C.gold[1]]);chips(G,66,98,4,C.chip.k);chips(G,72,98,2,C.chip.r);card(G,46,94,1,0);card(G,6,96,0,1);
 /* the floor, left of the Gambler: a spilled stack, cards */
 chips(G,6,130,5,C.chip.b);chips(G,12,134,3,C.chip.r);card(G,4,144,1,1);die(G,8,156,6,1);
 return MK.cv(G);}
function fore(){const G=cg();card(G,40,154,0,1);chips(G,52,158,2,C.chip.w);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood.concat(C.gold[4]),cloth:C.cloth,
 orn:G=>{px(G,13,0,C.red[1]);px(G,12,1,C.red[1]);px(G,13,1,C.red[0]);px(G,14,1,C.red[1]);px(G,13,2,C.red[2]);},
 born:G=>{for(let i=-1;i<=1;i++)px(G,16+i,4,C.gold[1]);px(G,16,3,C.gold[0]);px(G,16,5,C.gold[2]);}});
/* the Gambler breaks up through the felt (18 Dec, the user's review: a slot machine has no business falling from the sky). The jar stands it on the jar's floor, so its foot is a straight line:
   on the map that line stays sunk in the heap of earth it has broken out of. Its left arm is drawn whole (the jar reaches 16 cells left of the jar) */
const GY=146,GM=MK.mound(84,14,[C.g1[0],C.wood[1],C.wood[2],C.wood[3],C.wood[4]],['#b8b0a0','#7e786e','#4e4a44'],5,{fl:.3}),gam=boss({id:'B_gamble',box:[-17,13,114,72],at:[2,95],z:140,mask:(x,y)=>x>=7&&x<91&&y>GY-12+GM.top[x-7]+1,enc:{k:'rise',dur:1.5,shake:1,clip:x=>x>=7&&x<91?GY-12+GM.top[x-7]+1:GY+6},keep:[[10,30,80,80]],q:5,lay:['bg','front'],n:24,hx:48,bk:1});
/* bulb rows: [x, y, length, vertical] */
const BULB=[[65,33,24,0],[65,33,20,1],[88,33,20,1],[3,32,16,0]];
MAPS.gamble={world,fore,sign,
 fx(b,t,P,st){
  /* searchlights: two beams swinging slowly from behind the skyline (a sine, so they swing back with no jump) */
  for(const[sx,ph,c]of[[22,0,0],[76,2.1,1]]){const a=Math.round((Math.sin(t*.35+ph)*.5)*8)/8,k='sl'+c+'_'+a;
   b.push({k,x:sx-14,y:0,w:28,h:31,bk:1,cv:sp(k,28,31,G=>{for(let j=0;j<31;j++){const cx=14+a*(31-j)*.9,hw=.6+(31-j)*.12;for(let i=Math.floor(cx-hw);i<=Math.ceil(cx+hw);i++){if(by(i,j)>.12+.5*(j/31))continue;px(G,i,j,Math.abs(i-cx)<hw*.4?'#8a7ab8':'#5e4e8e');}}})});}
  clouds(b,t,[[2,5,.35,10],[1,13,.22,60],[0,20,.5,30]],C.cloud,sp,'gcl');
  /* marquee bulbs: every third lit, the lit set steps along three times a second (a 3-step cycle) */
  const ph=Math.floor(t*3)%3;b.push({k:'mq'+ph,x:0,y:0,w:W,h:60,cv:sp('mq'+ph,W,60,G=>{for(const[x,y,n,v]of BULB)for(let i=0;i<n;i+=2){const X=v?x:x+i,Y=v?y+i:y;px(G,X,Y,((i>>1)+ph)%3===0?C.bulb[0]:C.bulb[2]);}})});
  /* the neon heart buzzes: off for a beat every 5 s */
  const on=(t%5)>.25&&!((t%5)>.5&&(t%5)<.62);b.push({k:'nh'+on,x:87,y:32,w:7,h:6,cv:sp('nh'+on,7,6,G=>grid(SUIT[0],{a:on?C.neon[1]:C.neon[2]},G,0,0))});
  b.push({k:'ns',x:6,y:22,w:7,h:7,cv:sp('ns',7,7,G=>grid(SUIT[1],{a:C.neon2[1]},G,0,0))});
  /* the roulette ring turns a pocket every 1/6 s; 8 pockets, so a whole turn every 4/3 s */
  const rp=Math.floor(t*6)%8;b.push({k:'rr'+rp,x:71,y:83,w:10,h:5,cv:sp('rr'+rp,10,5,G=>{for(let a=0;a<16;a++){const u=a/16*Math.PI*2+rp/8*Math.PI*2/2,X=Math.round(5+Math.cos(u)*4.4),Y=Math.round(2+Math.sin(u)*2);px(G,X,Y,a%2?C.red[1]:C.ink[1]);}px(G,5,2,C.gold[1]);})});
  /* glints hop across the chip stacks and dice */
  [[59,44],[93,54],[67,90],[13,120],[7,120],[30,47],[24,73]].forEach(([x,y],i)=>{const u=(t*.7+i*.37)%1;if(u<.12)b.push({k:'gl'+(u<.06?0:1),x:x-1,y:y-1,w:3,h:3,cv:sp('gl'+(u<.06?0:1),3,3,G=>{px(G,1,1,'#ffffff');if(u<.06){px(G,0,1,C.gold[0]);px(G,2,1,C.gold[0]);px(G,1,0,C.gold[0]);px(G,1,2,C.gold[0]);}})});});
  {const f=gam.frame(t);if(f){b.push(f);b.push({k:'gmd',x:7,y:GY-12,w:84,h:14,cv:GM,z:146});}MK.burst(b,MK.ST.ea,10,GY-6,76,[C.wood[2],C.wood[3],C.g1[1],'#a8a090'],146.2,{n:26});}}};
})();
