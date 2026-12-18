/* ---------- The Storm's map (art/maps/storm-map.js, 18 Dec 2026): a wind-lashed moor in a thunderstorm, low racing clouds, standing stones, trees bent flat by the gale, heather, puddles and a lonely crofter's hut.
 The storm crow spreads its wings over the boss stop, drawn by its own jar scene (FXS.B_storm) at its true size.
 Rain falls in a steady stream, clouds race and wrap off the map, lightning strikes on a whole 7 s cycle, leaves blow across and wrap: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,deadTree}=MK;
const C={sky:['#141824','#1a1e2c','#202636','#262e40','#2e384a','#364254','#404c5e','#4c5868','#5a6672'],
 cloud:['#5a6478','#4a5466','#3c4456','#2e3646'],cloud2:['#3a4254','#30384a','#262c3c','#1e2432'],far:['#2e3a40','#263036','#1e262c'],
 g1:['#5e7a4e','#526c44','#465e3a','#3a5030','#2e4226'],g2:['#526c44','#465e3a','#3a5030','#2e4226','#22341c'],g3:['#465e3a','#3a5030','#2e4226','#22341c','#182814'],
 stone:['#8a909a','#6e747e','#545a64','#3c424a','#282c34'],path:['#8a8270','#766e5e','#625a4c','#4e483c','#3a362c'],
 bark:['#5a4a3e','#463a30','#342a22','#221a14'],heather:['#b07ac8','#8a5aa8','#64408a'],leaf:['#7a9a4a','#5a7a3a'],
 water:['#30384c','#4a5670','#7a88a8'],rain:['#8a9ab8','#6a7a98'],bolt:['#ffffff','#e8f0ff','#a8c0ff'],
 wall:['#7a7468','#625c52','#4c4840','#38342e','#24221e'],thatch:['#a89058','#8a7444','#6a5832','#4a3e22'],win:['#ffd43b','#b08a20'],cloth:['#4c6ef5','#3b5bdb','#2c46a8','#1e3070']};
const sp=sprs();
/* a standing stone, tall and weathered, lichen on its crown */
function menhir(G,x,y,h,w){ob(G);for(let j=0;j<h;j++){const ww=Math.round(w*(1-Math.pow(j/h,3)*.6)),lean=Math.round(j*.08);for(let i=0;i<ww;i++)px(G,x+i+lean-(ww>>1),y-j,i===0?C.stone[1]:i===ww-1?C.stone[3]:(hs(i+x,j)>.8?C.stone[3]:C.stone[2]));}
 for(let i=-1;i<=1;i++)if(hs(x,i)>.3)px(G,x+i+Math.round(h*.08),y-h+1,'#8aa060');ol(G);}
/* a tree flattened by the wind: trunk leaning right, a crown swept to one side */
function bent(G,x,y,h){ob(G);rope(G,[[x,y,1.2],[x+h*.2,y-h*.55,.9],[x+h*.45,y-h*.8,.6]],C.bark);ol(G);ob(G);for(let k=0;k<5;k++)ball(G,x+h*(.12+k*.13),y-h*(.82-k*.06),h*(.26-k*.035),h*(.2-k*.025),['#6a8a4a','#56763e','#446032','#344a26']);ol(G);}
/* heather clumps */
function heath(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*3,Y=y-(k%2);if(mpd(X,Y)<3)continue;px(G,X,Y,C.heather[1]);px(G,X-1,Y,C.heather[2]);px(G,X+1,Y,C.heather[2]);px(G,X,Y-1,C.heather[0]);}}
/* a stone hut with a thatched roof and one lit window */
function hut(G,x,y){ob(G);rect(G,x,y-7,14,8,(i,j)=>j===7?C.wall[4]:i===0?C.wall[1]:i===13?C.wall[3]:(hs(i,j)>.7?C.wall[3]:C.wall[2]));ol(G);
 ob(G);for(let j=0;j<7;j++){const l=Math.round(x+6-j*1.4),r=Math.round(x+7+j*1.4);for(let i=l;i<=r;i++)px(G,i,y-14+j,j===6?C.thatch[3]:i===l?C.thatch[0]:(i+j*2)%4===0?C.thatch[2]:C.thatch[1]);}ol(G);
 ob(G);rect(G,x+3,y-5,3,3,(i,j)=>C.win[i===1&&j===1?0:1]);ol(G);ob(G);rect(G,x+9,y-5,3,6,C.bark[2]);ol(G);}
function puddle(G,x,y,rx){for(let i=-rx;i<=rx;i++){px(G,x+i,y,Math.abs(i)===rx?C.water[1]:i===-1?C.water[2]:C.water[0]);if(Math.abs(i)<rx-1)px(G,x+i,y+1,C.water[0]);}}
function world(){const G=cg();sky(G,C.sky,{pw:1.1});
 ridge(G,x=>3+vn(x/6,4)*4,C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:6,ny:4,tint:(x,y,z,col,v,d)=>vn(x/3,y/2+z)>.7&&d>.5?C.g1[0]:null});
 wall(G,2,C.stone,{st:'stone',moss:['#5e7a4e','#465e3a']});wall(G,4,C.stone,{st:'stone',moss:['#5e7a4e','#465e3a']});
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace: a ring of standing stones, a bent tree, heather, puddles */
 menhir(G,70,52,11,4);menhir(G,78,50,14,5);menhir(G,86,52,10,4);menhir(G,92,57,7,3);bent(G,8,50,16);heath(G,14,56,4);heath(G,60,52,3);puddle(G,44,48,4);puddle(G,24,56,3);
 /* the middle terrace: the crofter's hut, bent trees, heather, a fallen stone */
 hut(G,72,94);bent(G,6,92,18);bent(G,88,84,12);heath(G,20,98,5);heath(G,60,100,3);puddle(G,40,96,4);puddle(G,26,80,3);rock(G,52,98,4,2,C.stone,'#8aa060');
 /* the floor */
 heath(G,4,146,3);puddle(G,12,128,3);
 return MK.cv(G);}
function fore(){const G=cg();heath(G,60,159,3);heath(G,82,159,3);return MK.cv(G);}
const sign=signs({post:C.bark,board:['#8a7458','#6e5a44','#544432','#3c3024','#262016'],cloth:C.cloth,
 orn:G=>{px(G,14,0,C.bolt[0]);px(G,13,1,C.bolt[0]);px(G,14,1,C.bolt[1]);px(G,13,2,C.bolt[0]);px(G,12,3,C.bolt[1]);},
 born:G=>{px(G,17,3,'#ffd43b');px(G,16,4,'#ffd43b');px(G,17,4,'#ffd43b');px(G,16,5,'#ffd43b');px(G,15,6,'#f0a020');}});
const crow=boss({id:'B_storm',box:[-19,24,138,56],keep:[[30,40,66,70]],at:[3,110],enc:{k:'drop',dur:1.2},q:6,lay:['front'],n:112,hx:48,bk:1});
const RN=Array.from({length:60},(_,i)=>[hs(i,1)*(W+30),55+hs(i,2)*25,hs(i,3)]);
const BOLT=[[0,0],[1,1],[1,2],[0,3],[-1,4],[0,5],[1,6],[2,7],[1,8],[1,9],[0,10],[-1,11],[-1,12],[0,13],[1,14]];
MAPS.storm={world,fore,sign,
 fx(b,t,P,st){
  const L=t%7,fl=L<.12||(L>.25&&L<.33);
  /* the lightning: a white sheet over the sky and a jagged bolt on the horizon, twice in a flicker, every 7 s */
  if(fl){b.push({k:'fl',x:0,y:0,w:W,h:34,bk:1,cv:sp('fl',W,34,G=>{for(let y=0;y<34;y++)for(let x=0;x<W;x++)if(y<=mT(x)&&by(x,y)<.2-y/200)px(G,x,y,'#7a8aa8');})});
   b.push({k:'bo',x:62,y:12,w:5,h:17,bk:1,cv:sp('bo',5,17,G=>{for(const[i,j]of BOLT){px(G,2+i,j,C.bolt[0]);px(G,3+i,j,C.bolt[2]);}})});}
  clouds(b,t,[[0,0,3.2,0],[2,8,2.4,60],[1,4,4,30],[0,16,2.8,90]],C.cloud,sp,'stc');
  clouds(b,t,[[2,22,5,20],[1,26,6,70]],C.cloud2,sp,'std');
  /* rain: streaks slanting with the wind, each falling and wrapping */
  RN.forEach(([x0,v,s],i)=>{const span=H+12,u=(t*v+s*span)%span,y=Math.round(u-8),x=Math.round(((x0-u*.35)%(W+30)+W+30)%(W+30))-15,k='rn'+(i%2);b.push({k,x,y,w:2,h:4,cv:sp(k,2,4,G=>{px(G,1,0,C.rain[i%2]);px(G,1,1,C.rain[i%2]);px(G,0,2,C.rain[i%2]);px(G,0,3,C.rain[1]);})});});
  /* leaves torn off in the gale, blown across and wrapping */
  for(let i=0;i<6;i++){const x=MK.drift(t,18+i*3,2,i*41),y=Math.round(30+i*20+Math.sin(t*3+i)*4);b.push({k:'lf'+(i%2),x,y,w:2,h:1,cv:sp('lf'+(i%2),2,1,G=>{px(G,0,0,C.leaf[i%2]);px(G,1,0,C.leaf[1]);})});}
  /* the hut window flickers */
  if(Math.floor(t*5)%7===0)b.push({k:'hw',x:76,y:90,w:1,h:1,cv:sp('hw',1,1,G=>px(G,0,0,C.win[1]))});
  b.push(crow.frame(t));}};
})();
