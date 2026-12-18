/* ---------- The Hourglass's map (art/maps/hour-map.js, 18 Dec 2026): a desert of buried time, dunes under a white sun, sandstone terraces, a toppled column, a sundial, half-sunk clock faces and bones.
 The Hourglass stands in its own sandstorm at the boss stop, slit eyes burning in the dust, drawn by its own jar scene (FXS.B_hour) at its true size: it is huge in the jar, so it is huge here.
 Sand streams across and wraps off the map, a tumbleweed rolls through and wraps, vultures circle on whole orbits, grains trickle from the wall lips: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,rock,signs,clouds,boss,drift}=MK;
const C={sky:['#e07a34','#e8863a','#f0a24c','#f4b25c','#f8c26e','#fad084','#fcdb98','#fde2ae','#fde8c0'],sun:['#ffffff','#fff6c8','#ffe890','#ffd060'],
 cloud:['#fff0d0','#fbe0b0','#f0c890','#e0b070'],far:['#e2a45a','#d0944c','#c3863d'],
 g1:['#f0c47a','#e6b267','#d8a058','#c68e4a','#b07a3c'],g2:['#e6b267','#d8a058','#c68e4a','#b07a3c','#966630'],g3:['#d8a058','#c68e4a','#b07a3c','#966630','#7c5226'],
 ss:['#f4d4a0','#e0b880','#c89a62','#a87c48','#845e34'],path:['#c08a4a','#a8763c','#906432','#765028','#5c3e1e'],flag:['#f0dcb0','#d8c08e','#bca070','#9a8054','#76603c'],
 bone:['#fff8ea','#ece0c8','#cfc0a2','#a8987a'],brass:['#fff2a8','#ffd43b','#e09a20','#a86a10','#6a400a'],
 cact:['#9ac86a','#6ea64a','#4a8236','#2e5a24'],wood:['#b07a44','#8a5a30','#684220','#482c14','#2e1a0a'],cloth:['#ffe08a','#f5b840','#c88a20','#8a5a10'],tw:['#c0904c','#9a6e36','#744e22']};
const sp=sprs();
/* a toppled column: drums lying in a row, fluted, one standing stump with a capital */
function column(G,x,y,n){for(let k=0;k<n;k++){ob(G);ball(G,x+k*7,y,3.4,2.6,C.ss);for(let j=-1;j<=1;j++)px(G,x+k*7+j*2,y,C.ss[3]);ol(G);}}
function stump(G,x,y,h){ob(G);rect(G,x-3,y-h,7,h,(i,j)=>i===0?C.ss[0]:i===6?C.ss[4]:i%2?C.ss[1]:C.ss[2]);rect(G,x-5,y-h-2,11,2,(i,j)=>j===0?C.ss[0]:C.ss[2]);ol(G);}
/* a sundial: a round stone face, a bronze gnomon, hour marks */
function sundial(G,x,y){ob(G);ball(G,x,y,6,2.6,C.ss);for(let k=0;k<8;k++){const a=k/8*6.283;px(G,x+Math.round(Math.cos(a)*4.5),y+Math.round(Math.sin(a)*1.8),C.ss[4]);}ol(G);ob(G);for(let j=0;j<4;j++)px(G,x+1-Math.floor(j/2),y-1-j,j?C.brass[2]:C.brass[3]);ol(G);}
/* a clock face half sunk in the sand */
function clockFace(G,x,y,r){ob(G);for(let j=-r;j<=0;j++)for(let i=-r;i<=r;i++){const d=Math.hypot(i,j);if(d>r)continue;px(G,x+i,y+j,d>r-1?C.brass[2]:d>r-2?C.brass[3]:C.bone[i<0?0:1]);}for(let k=0;k<6;k++){const a=Math.PI+k/5*Math.PI;px(G,x+Math.round(Math.cos(a)*(r-2.5)),y+Math.round(Math.sin(a)*(r-2.5)),C.wood[3]);}px(G,x,y-1,C.wood[4]);px(G,x-1,y-2,C.wood[4]);px(G,x+1,y-3,C.wood[4]);px(G,x+2,y-4,C.wood[4]);ol(G);}
/* a saguaro */
function cactus(G,x,y,h){ob(G);rope(G,[[x,y,1.4],[x,y-h,1.3]],C.cact);rope(G,[[x,y-h*.45,1],[x-3,y-h*.5,1],[x-3,y-h*.8,1]],C.cact);rope(G,[[x,y-h*.6,1],[x+3,y-h*.62,1],[x+3,y-h*.9,.9]],C.cact);for(let j=2;j<h;j+=3)px(G,x,y-j,C.cact[0]);ol(G);}
/* bleached bones: a ribcage arching out of the sand, a skull */
function ribs(G,x,y){for(let k=0;k<5;k++){ob(G);const X=x+k*3;rope(G,[[X,y,.6],[X-1,y-4+Math.abs(k-2),.6],[X+1,y-7+Math.abs(k-2)*1.5,.5]],C.bone);ol(G);}ob(G);rope(G,[[x-1,y-1,.7],[x+13,y-1,.7]],C.bone);ol(G);}
function skull(G,x,y){ob(G);ball(G,x,y,2.4,2,C.bone);rect(G,x-1,y+1,3,1,C.bone[2]);ol(G);px(G,x-1,y,C.wood[4]);px(G,x+1,y,C.wood[4]);}

function world(){const G=cg();sky(G,C.sky,{lx:30,ly:12,lr:24,la:3.2,pw:1.1});
 ob(G);ball(G,30,12,5,5,[C.sun[0],C.sun[0],C.sun[1],C.sun[2],C.sun[3]],{lx:0,ly:0});
 /* far dunes in two bands and a lone pyramid */
 ridge(G,x=>4+Math.sin(x/11+1)*2.5+Math.sin(x/5)*1,C.far,{lit:2});for(let j=0;j<8;j++)for(let i=-j;i<=j;i++)px(G,74+i,MK.zt(1,74)-12+j,i<0?C.far[0]:C.far[2]);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:3,tint:(x,y,z,col,v,d)=>{const r=Math.sin(x*.35+y*.9+Math.sin(x*.1)*3);return r>.92&&d>.3?(z===1?C.g1:z===3?C.g2:C.g3)[Math.min(4,v+1)]:r<-.95?(z===1?C.g1:z===3?C.g2:C.g3)[Math.max(0,v-1)]:null;}});
 wall(G,2,C.ss,{st:'block'});wall(G,4,C.ss,{st:'block'});
 /* glyph-cut stones in the walls */
 for(const[x,z]of[[14,2],[78,2],[40,4],[86,4]]){const e=z===2?mEA(x):mEB(x);for(const[i,j]of[[0,2],[1,2],[2,2],[1,3],[1,4],[0,5],[2,5]])px(G,x+i,e+j,C.ss[4]);}
 lane(G,{p:C.path,f:C.flag,st:'flag'});
 /* top terrace: a toppled column, a standing stump, a sundial, a saguaro */
 column(G,64,52,3);stump(G,88,56,9);sundial(G,10,52);cactus(G,55,50,9);
 /* middle terrace: a half-sunk clock face, ribs, a buried small hourglass */
 clockFace(G,76,84,7);ribs(G,6,98);skull(G,48,98);
 ob(G);rect(G,88,92,7,1,C.wood[1]);for(let j=0;j<5;j++){const w=j<2?2-j:j-2;rect(G,91-w,93+j,w*2+1,1,j<2?C.brass[1]:C.bone[1]);}rect(G,88,98,7,1,C.wood[2]);ol(G);
 cactus(G,58,99,7);
 /* the floor: dunes round the Hourglass's foot, a skull, a clock face */
 clockFace(G,10,150,5);skull(G,18,122);cactus(G,6,135,8);
 return MK.cv(G);}
/* sand drifted against the Hourglass's base, in front of it */
function fore(){const G=cg();ob(G);for(let x=57;x<W;x++){const top=Math.round(151-Math.sin((x-57)/39*Math.PI*.5)*4-Math.sin(x*.4)*.8);for(let y=top;y<H;y++)px(G,x,y,y===top?C.g3[0]:y-top<2?C.g3[1]:by(x,y)>.6?C.g3[2]:C.g3[1]);}ol(G);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let j=0;j<5;j++){const w=j<2?2-j:j-2;for(let i=-w;i<=w;i++)px(G,13+i,j,j===0||j===4?C.wood[2]:C.brass[1]);}},
 born:G=>{for(let j=0;j<5;j++){const w=j<2?2-j:j-2;for(let i=-w;i<=w;i++)px(G,16+i,4+j,j===0||j===4?C.wood[2]:C.brass[1]);}}});
const hg=boss({id:'B_hour',box:[2,2,96,86],keep:[[30,20,70,75]],at:[16,92],z:146,enc:{k:'drop',dur:1.1,shake:1},q:6,lay:['bg'],n:71,hx:48,bk:1});
const VUL=[['k.....k','kk...kk','.kkkkk.','...k...'],['.......','kkk.kkk','..kkk..','...k...']];
const TW=[['.aba.','abcba','bcacb','abcba','.aba.'],['.bab.','bacab','acbca','bacab','.bab.']];

MAPS.hour={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[1,6,.4,0],[2,15,.25,80]],C.cloud,sp,'hcl');
  /* two vultures circling high */
  for(let i=0;i<2;i++){const a=t*.4+i*3.1,x=Math.round(60+Math.cos(a)*(14+i*6)),y=Math.round(10+Math.sin(a)*4+i*3),fr=Math.floor(t*3+i)%2;b.push({k:'vu'+fr,x,y,w:7,h:4,cv:sp('vu'+fr,7,4,G=>grid(VUL[fr],{k:'#4a2a14'},G,0,0))});}
  /* streams of sand blowing across each terrace */
  [[36,1.6,0],[44,2.1,40],[78,1.8,20],[92,2.4,70],[120,1.5,50],[140,2,10]].forEach(([y,v,ph],i)=>{const x=drift(t,v*6,9,ph),yy=y+Math.round(Math.sin(t*.7+i)*1.5);b.push({k:'sd'+(i%2),x,y:yy,w:9,h:2,bk:1,cv:sp('sd'+(i%2),9,2,G=>{for(let k=0;k<9;k++)if((k+i)%3!==1)px(G,k,(k>>2)%2,k<3?C.g1[0]:C.sky[8]);})});});
  /* a tumbleweed bouncing across the middle terrace */
  {const x=drift(t,9,5,0),y=88-Math.round(Math.abs(Math.sin(t*2.6))*3),fr=Math.floor(t*6)%2;b.push({k:'tw'+fr,x,y,w:5,h:5,cv:sp('tw'+fr,5,5,G=>grid(TW[fr],{a:C.tw[0],b:C.tw[1],c:C.tw[2]},G,0,0))});}
  /* grains trickling over the wall lips */
  [[30,2],[60,2],[20,4],[70,4]].forEach(([x,z],i)=>{const e=z===2?mEA(x):mEB(x);for(let k=0;k<3;k++){const u=((t*1.5+k/3+i*.17)%1);b.push({k:'gr',x,y:e+1+Math.round(u*7),w:1,h:1,cv:sp('gr',1,1,G=>px(G,0,0,C.g1[0]))});}});
  /* the Hourglass */
  b.push(hg.frame(t));}};
})();
