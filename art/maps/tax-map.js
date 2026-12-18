/* ---------- The Taxman's map (art/maps/tax-map.js, 18 Dec 2026): a wet city street at night in the rain, office towers lit up on the skyline, filing cabinets, a post box, parking meters and puddles.
 The ATO tower glares from the boss stop and the Taxman waits beside it with his ledger, both drawn by their own jar scene (FXS.B_tax) at their true size and spacing.
 Rain falls on a steady stream, tax forms blow across and wrap only off the map, windows and lightning run on whole cycles: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,drift,lamp,crate}=MK;
const C={sky:['#1c1f2c','#222636','#292e40','#30364a','#383f55','#424960','#4f566e','#6a6f86','#8a8aa0'],
 cloud:['#6d7287','#5d6276','#4e5266','#404457'],tw:['#3a3f52','#30344a','#262a3c','#1c1f2e'],win:['#ffd43b','#fff2a8','#b08a20','#4a4e62'],
 g1:['#6a6e80','#5e6274','#535668','#474a5c','#3c3f50'],g2:['#5e6274','#535668','#474a5c','#3c3f50','#313443'],g3:['#535668','#474a5c','#3c3f50','#313443','#262836'],
 brick:['#9a6a5a','#7e5548','#644438','#4c342c','#33231e'],pave:['#c8cad6','#b0b2c0','#9698aa','#7a7c8e','#5a5c6c'],path:['#aeb0be','#9698a8','#7e8092','#666878','#4c4e5c'],
 iron:['#8a90a0','#5d6276','#3c4050','#262a36'],red:['#ff6b6b','#e03131','#a51d24','#6b1418'],steel:['#c8ccd8','#a2a8b8','#7c8294','#5a6072','#3c4050'],
 paper:['#f8f4e8','#ddd6c4','#b8b0a0'],coin:['#fff2a8','#ffd43b','#c99a1a','#7a5a10'],wood:['#8a6a4a','#6e5238','#523c28','#3a2a1c','#261a12'],
 cloth:['#4c6ef5','#3b5bdb','#2c46a8','#1e3070'],rain:['#a8b4d0','#7c88a8'],puddle:['#262a3a','#3a4058','#6a7494','#9aa4c4']};
const sp=sprs(),DX=0,DY=75; /* the jar scene's offset onto the map: tower and Taxman keep their jar spacing */

/* a skyline tower: a block with a stepped top and rows of windows, some lit */
function tower(G,x,w,h,b,sd){for(let j=0;j<h;j++)for(let i=0;i<w;i++){const y=b-j,top=j>=h-1&&(i===0||i===w-1);if(top)continue;const wi=i%3===1&&j%3===1&&j<h-2&&i<w-1;
 px(G,x+i,y,wi?(hs(i+sd,j)>.55?(hs(j,i+sd)>.8?C.win[1]:C.win[0]):C.win[3]):i===0?C.tw[1]:i===w-1?C.tw[3]:C.tw[2]);}
 if(hs(sd,5)>.5){px(G,x+Math.floor(w/2),b-h,C.tw[1]);px(G,x+Math.floor(w/2),b-h-1,C.tw[1]);px(G,x+Math.floor(w/2),b-h-2,C.red[1]);}}
/* a red post box with a domed top and a slot */
function postBox(G,x,y){ob(G);for(let j=0;j<9;j++){const w=j===0?3:j===1?5:5;for(let i=0;i<w;i++)px(G,x+i-(w===3?-1:0),y-8+j,j===8?C.red[3]:j===3?C.iron[3]:i===0?C.red[0]:i===w-1?C.red[2]:C.red[1]);}px(G,x+1,y-5,C.coin[1]);px(G,x+3,y-5,C.coin[1]);ol(G);}
/* a grey filing cabinet, drawers with handles, one drawer hanging open with forms in it */
function cabinet(G,x,y,open){ob(G);rect(G,x,y-11,7,12,(i,j)=>j===11?C.steel[4]:i===0?C.steel[1]:i===6?C.steel[3]:j%4===0?C.steel[3]:(i===3&&j%4===2)?C.steel[0]:C.steel[2]);ol(G);
 if(open){ob(G);rect(G,x+1,y-6,7,3,(i,j)=>j===0?C.paper[i%2]:i===6?C.steel[3]:C.steel[2]);ol(G);}}
/* a parking meter */
function meter(G,x,y){ob(G);rect(G,x,y-5,1,6,C.iron[1]);ol(G);ob(G);rect(G,x-1,y-9,3,4,(i,j)=>j===1&&i===1?C.coin[0]:j===0?C.steel[1]:i===2?C.steel[3]:C.steel[2]);ol(G);}
/* a wheelie bin stuffed with paper */
function bin(G,x,y){ob(G);rect(G,x,y-7,6,8,(i,j)=>j===0?C.iron[0]:i===0?'#3e6b4a':i===5?'#1e3a28':'#2c5238');ol(G);ob(G);for(const[a,b]of[[1,-9],[2,-10],[3,-9],[4,-9],[2,-8],[3,-8]])px(G,x+a,y+b,C.paper[(a+b)&1]);ol(G);}
/* a puddle on the pavement with a streak of lamplight in it */
function puddle(G,x,y,rx,ry){for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i/rx)**2+(j/ry)**2;if(d>1.05)continue;px(G,x+i,y+j,d>.72?C.puddle[2]:(i===-1||i===0)&&j<=0?C.puddle[3]:i===2&&j===0?C.win[2]:C.puddle[0]);}}
/* a bench under a little bus-stop roof */
function shelter(G,x,y){ob(G);rect(G,x,y-12,1,13,C.iron[1]);rect(G,x+13,y-12,1,13,C.iron[1]);ol(G);ob(G);rect(G,x-1,y-14,16,2,(i,j)=>j===0?C.cloth[0]:C.cloth[2]);ol(G);ob(G);rect(G,x+1,y-11,12,8,(i,j)=>j===0||i===0?'#7a8aa8':(i+j)%9===0?'#6a7a98':'#56627e');ol(G);ob(G);rect(G,x+2,y-3,10,1,C.wood[1]);rect(G,x+3,y-2,1,2,C.iron[2]);rect(G,x+10,y-2,1,2,C.iron[2]);ol(G);}

function world(){const G=cg();sky(G,C.sky,{pw:1.3});
 /* the skyline: towers of every height along the horizon, windows lit */
 for(let x=-2,k=0;x<W;k++){const w=5+Math.floor(hs(k,1)*5),h=8+Math.floor(hs(k,2)*14)+(k%4===2?8:0);tower(G,x,w,h,mT(x+2)+1,k*7);x+=w+(hs(k,3)>.6?1:0);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:10,ny:6,tint:(x,y,z,col,v,d)=>{if(v<2)return null;const r=Math.floor(y/5),gx=(x+(r%2)*4)%8;return y%5===0||gx===0?C.g3[3]:(gx===1&&y%5===1&&d>.4)?C.g1[1]:null;}});
 wall(G,2,C.brick,{st:'brick',moss:['#556270','#46505c']});wall(G,4,C.brick,{st:'brick',moss:['#556270','#46505c']});
 lane(G,{p:C.path,f:C.pave,st:'flag'});
 /* the top terrace: a bus stop bench, a post box, parking meters and a lamp */
 postBox(G,66,53);meter(G,74,55);meter(G,80,56);lamp(G,88,55,C.iron,[C.win[1],C.win[0]]);cabinet(G,8,52,1);bin(G,16,53);puddle(G,46,50,5,1);puddle(G,84,44,4,1);
 crate(G,30,50,C.wood,'c');for(const[x,y]of[[33,43],[36,51],[60,47]])px(G,x,y,C.paper[0]);
 /* the middle terrace: a bank of filing cabinets, a lamp, a puddle and a fallen in-tray of forms */
 for(let i=0;i<3;i++)cabinet(G,70+i*8,96,i===1);lamp(G,12,98,C.iron,[C.win[1],C.win[0]]);bin(G,58,96);puddle(G,40,92,6,2);shelter(G,18,82);puddle(G,90,74,4,1);
 ob(G);rect(G,44,72,6,2,(i,j)=>j===0?C.wood[1]:C.wood[3]);ol(G);for(const[x,y]of[[43,74],[48,75],[51,73],[46,76]]){px(G,x,y,C.paper[0]);px(G,x+1,y,C.paper[1]);}
 /* the floor: coins dropped on the wet flags, a meter, a lamp and big puddles */
 meter(G,40,126);lamp(G,6,124,C.iron,[C.win[1],C.win[0]]);puddle(G,16,151,8,2);puddle(G,38,156,5,1);puddle(G,64,116,5,1);
 for(const[x,y]of[[30,154],[43,133],[20,140],[58,150]]){px(G,x,y,C.coin[1]);px(G,x+1,y,C.coin[2]);}
 return MK.cv(G);}
/* a kerb of wet flagstones across the front, a puddle in it catching the tower's light */
function fore(){const G=cg();for(let x=0;x<W;x++)for(let y=158;y<H;y++)px(G,x,y,y===158?C.pave[2]:C.pave[4]);for(let i=-6;i<=6;i++)px(G,74+i,159,Math.abs(i)<3?C.win[2]:C.puddle[1]);return MK.cv(G);}
const sign=signs({post:C.iron,board:C.wood,cloth:C.cloth,
 orn:G=>{rect(G,12,0,3,3,(i,j)=>i===1&&j===1?C.coin[0]:C.coin[1]);px(G,13,0,C.coin[0]);},
 born:G=>{rect(G,15,3,3,3,(i,j)=>i===1&&j===1?C.coin[0]:C.coin[1]);}});
/* the office's front steps (18 Dec, the user's second review): the jar cut the tower off at its floor, so three granite steps run across its foot */
const TST=(()=>{const G=cg(36,7);ob(G);for(let k=0;k<3;k++){const x0=4-k*2,x1=31+k*2,y0=k*2+1;for(let y=y0;y<y0+2;y++)for(let x=x0;x<=x1;x++)px(G,x,y,y===y0?C.pave[1]:(x+k)%6===0?C.pave[4]:C.pave[3]);}ol(G);return MK.cv(G);})();
const ato=boss({id:'B_tax',box:[46,24,56,62],at:[45,94],keep:[[56,40,92,80]],q:5,lay:['bg'],n:35,hx:48,bk:1}),
 man=boss({id:'B_tax',box:[6,57,24,24],at:[76,122],q:5,z:143,lay:['front'],n:26,hx:48,bk:1,key:'tx2'});
const FORM=[['aaaa','abba','aaaa','abba'],['.aaa','abba','aaaa','bba.'],['aaaa','abb.','aaaa','.bba']];

MAPS.tax={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,-.5,0],[2,10,-.3,50],[1,17,-.7,20]],C.cloud,sp,'tcl');
  /* lightning: one flash, then a second, every eleven seconds, on a whole cycle */
  {const u=t%11;if(u<.08||(u>.18&&u<.24))b.push({k:'lt',x:0,y:0,w:W,h:30,cv:sp('lt',W,30,G=>{for(let y=0;y<30;y++)for(let x=0;x<W;x++)if((x+y)%2===0&&y<mT(x))px(G,x,y,'#b8bcd8');})});}
  /* far windows switch on and off on whole cycles */
  for(let i=0;i<6;i++)if(Math.floor(t*.5+i*1.7)%4===0){const x=4+Math.floor(hs(i,8)*88),y=mT(x)-3-Math.floor(hs(i,9)*6);b.push({k:'wn',x,y,w:1,h:1,cv:sp('wn',1,1,G=>px(G,0,0,C.win[1]))});}
  /* rain: forty streaks falling and slanting, each wraps at the bottom edge */
  for(let i=0;i<40;i++){const v=55+hs(i,1)*25,span=H+12,y=Math.round(((t*v+hs(i,2)*span)%span))-8,x=Math.round(((hs(i,3)*(W+20)+y*.35)%(W+20))-10);b.push({k:'rn'+(i%2),x,y,w:2,h:4,cv:sp('rn'+(i%2),2,4,G=>{px(G,1,0,C.rain[1]);px(G,1,1,C.rain[i%2]);px(G,0,2,C.rain[i%2]);px(G,0,3,C.rain[0]);})});}
  /* ripples rings in the puddles on whole cycles */
  [[46,50],[40,92],[16,151],[64,116],[38,156],[84,44]].forEach(([x,y],i)=>{const f=Math.floor(t*4+i*3)%6;if(f<2)b.push({k:'rp'+f,x:x-2+((i*3)%3),y:y-1,w:5,h:3,cv:sp('rp'+f,5,3,G=>{if(f===0)px(G,2,1,C.puddle[3]);else{px(G,1,0,C.puddle[2]);px(G,3,0,C.puddle[2]);px(G,0,1,C.puddle[2]);px(G,4,1,C.puddle[2]);px(G,1,2,C.puddle[2]);px(G,3,2,C.puddle[2]);}})});});
  /* tax forms blowing along each terrace, wrapping only while off the map */
  [[48,.0,9],[70,1.1,-7],[118,2.2,6],[140,3.3,-11]].forEach(([y,ph,v],i)=>{const x=drift(t,v,4,ph*40),fr=Math.floor(t*6+i)%3,Y=Math.round(y+Math.sin(t*2.3+ph)*2);b.push({k:'fm'+fr,x,y:Y,w:4,h:4,cv:sp('fm'+fr,4,4,G=>grid(FORM[fr],{a:C.paper[0],b:C.paper[2]},G,0,0))});});
  /* the lamps flicker now and then */
  for(const[x,y,i]of[[89,43,0],[13,86,1],[7,112,2]]){const f=(Math.floor(t*9)+i*4)%23;if(f===0||f===2)b.push({k:'lf',x,y,w:3,h:4,cv:sp('lf',3,4,G=>rect(G,0,0,3,4,(a,c)=>a===1&&c>0&&c<3?C.win[3]:null))});}
  /* the ATO tower and the Taxman */
  b.push(ato.frame(t));b.push({k:'tst',x:50,y:136,w:36,h:7,cv:TST,z:142});b.push(man.frame(t));}};
})();
