/* ---------- The Clock's map (art/maps/clock-map.js, 18 Dec 2026): a clockmaker's town at midnight under a violet sky, a clock tower on the skyline, brass gears set into the terrace walls, cuckoo clocks and pocket watches.
 The Clock's owl hangs on a carved cuckoo-clock case at the boss stop, pendulum swinging, drawn by its own jar scene (FXS.B_clock) at its true size.
 The tower's hands sweep one full turn a minute, the gears turn by one tooth per cycle, the cuckoo pops out on a whole cycle: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,tufts,signs,clouds,boss,drift,lamp,leafTree}=MK;
const C={sky:['#17142c','#1c1834','#221d3e','#2a2448','#2f2b52','#3c355e','#4c426c','#62527e','#7d6494'],
 cloud:['#5c4e7a','#4c406a','#3e345a','#30284a'],far:['#2a2444','#221d38','#1a162c'],win:['#ffd43b','#fff2a8','#b08a20'],
 g1:['#4a5a6a','#41505e','#384654','#2f3c48','#26323c'],g2:['#41505e','#384654','#2f3c48','#26323c','#1e2830'],g3:['#384654','#2f3c48','#26323c','#1e2830','#161e26'],
 stone:['#a89cb8','#8a7ea0','#6e6486','#544c6a','#3a344c'],path:['#c8b48a','#a89470','#887658','#6a5a42','#4a3e2e'],flag:['#b8a88a','#9a8a70','#7c6e58','#5e5242','#40382c'],
 brass:['#fff2a8','#ffd43b','#d4a020','#9a7012','#5e420a'],wood:['#a8703a','#8a5a2c','#6a4420','#4c3016','#30200e'],face:['#fffaf0','#ece0c8','#c8b89a'],
 cloth:['#7d6494','#62527e','#4c426c','#3a3256'],leaf:['#6a8a5a','#4e6e44','#3a5434','#283c26'],red:['#ff6b6b','#e03131','#a51d24']};
const sp=sprs(),OX=60,OY=100,TX=48,TY=10,TR=7; /* the owl's spot; the clock tower's face */

/* a gear: a toothed brass wheel with spokes and a hub, turned by ph (0..1 of one tooth) */
function gear(G,cx,cy,r,n,ph,S){const a0=ph*2*Math.PI/n;for(let y=Math.floor(-r-2);y<=r+2;y++)for(let x=Math.floor(-r-2);x<=r+2;x++){const X=x+.5,Y=y+.5,d=Math.hypot(X,Y),a=Math.atan2(Y,X)-a0,tooth=Math.cos(a*n)>.2;
 if(d>r+(tooth?1.5:0))continue;const ring=d>r*.66,hub=d<Math.max(1.3,r*.3),spoke=d>0&&Math.abs(Math.sin(2*(a+a0*n/4)))*d<.75;if(!ring&&!hub&&!spoke)continue;
 const L=(-X*.6-Y*.8)/(d||1);px(G,cx+x,cy+y,hub&&d<.8?S[4]:ring?(d>r?(L>0?S[1]:S[2]):L>.35?S[0]:L>-.3?S[1]:S[2]):L>0?S[1]:S[2]);}}
/* a cuckoo-clock case: a carved wooden house with a steep roof, a leaf crest and a little door */
function caseHouse(G,x,y,w,h){ob(G);const id=G.n;for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(G,x+i,y-j,i===0?C.wood[1]:i===w-1?C.wood[3]:(j%6===0)?C.wood[3]:(i+j*3)%13===0?C.wood[3]:C.wood[2]);
 const rh=Math.round(w*.45);for(let j=0;j<rh;j++){const half=Math.round(w/2+2-j*(w/2+2)/rh);for(let i=-half;i<=half;i++)px(G,x+w/2+i-.5,y-h-j,j===0||Math.abs(i)>=half-1?C.wood[4]:Math.abs(i)>=half-3?C.wood[0]:C.wood[1]);}ol(G);
 ob(G);for(const s of[-1,1])for(let k=0;k<4;k++){px(G,x+w/2-.5+s*(2+k),y-h-rh-1+k,C.leaf[k%2]);px(G,x+w/2-.5+s*(2+k),y-h-rh+k,C.leaf[2]);}px(G,x+w/2-.5,y-h-rh-2,C.leaf[0]);ol(G);
 ob(G);rect(G,Math.round(x+w/2-2),y-h-rh+4,4,4,(i,j)=>i===0||j===0?C.wood[0]:C.wood[4]);ol(G);return id;}
/* a small cuckoo clock on a post: a peaked case, a round face, two pine-cone weights on chains */
function cuckoo(G,x,y){ob(G);rect(G,x+3,y-16,1,17,C.wood[3]);ol(G);ob(G);for(let j=0;j<8;j++)for(let i=0;i<7;i++)px(G,x+i,y-16-j,i===0?C.wood[1]:i===6?C.wood[3]:C.wood[2]);for(let j=0;j<4;j++)for(let i=-4+j;i<=4-j;i++)px(G,x+3+i,y-24-j,j===0?C.wood[4]:C.wood[1]);ol(G);
 ob(G);ball(G,x+3.5,y-19.5,2.2,2.2,[C.face[0],C.face[0],C.face[1],C.face[2]]);px(G,x+3,y-20,K);px(G,x+3,y-19,K);ol(G);ob(G);rect(G,x+2,y-26,3,2,K);ol(G);
 for(const i of[1,5]){for(let j=0;j<3;j++)px(G,x+i,y-15+j,C.brass[3]);ob(G);rect(G,x+i,y-12,1,2,C.brass[2]);ol(G);}}
/* a grandfather clock: a tall carved case, a face up top and a glass window for the pendulum */
function grandfather(G,x,y){ob(G);rect(G,x,y-21,7,22,(i,j)=>j===21||i===6?C.wood[4]:i===0?C.wood[1]:(j===8||j===18)?C.wood[3]:C.wood[2]);for(let i=-1;i<=7;i++)px(G,x+i,y-22,C.wood[3]);for(let i=1;i<=5;i++)px(G,x+i,y-23,C.wood[1]);px(G,x+3,y-24,C.brass[1]);ol(G);
 ob(G);ball(G,x+3.5,y-17.5,2.4,2.4,[C.face[0],C.face[0],C.face[1],C.face[2]]);px(G,x+3,y-18,K);px(G,x+4,y-17,K);ol(G);ob(G);rect(G,x+2,y-12,3,9,'#1e1830');ol(G);}
/* a pocket watch lying open on the ground, chain curled */
function watch(G,x,y){ob(G);ball(G,x,y,2.4,1.6,[C.brass[0],C.brass[1],C.brass[2],C.brass[3]]);ol(G);ob(G);px(G,x,y,C.face[0]);px(G,x-1,y,C.face[1]);px(G,x+1,y,C.face[1]);ol(G);for(let i=0;i<4;i++)px(G,x+3+i,y+(i%2),C.brass[2]);}

function world(){const G=cg();sky(G,C.sky,{lx:TX,ly:TY,lr:20,la:1.6});stars(G,26,['#9a8ab8','#fff2a8'],20,[TX,TY,11]);
 /* the skyline: gabled roofs with lit windows, and the clock tower rising in the middle */
 ridge(G,x=>2+vn(x/6,7)*2,C.far,{lit:1});
 for(let x=0,k=0;x<W;k++){const w=7+Math.floor(hs(k,1)*5),h=6+Math.floor(hs(k,2)*7),b=mT(x+3)+1;if(Math.abs(x+w/2-TX)<10){x+=w;continue;}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const wi=(i%3===1)&&(j===2||j===5)&&i<w-1;px(G,x+i,b-j,wi?(hs(k+i,j)>.45?C.win[0]:C.far[0]):i===0?C.far[0]:C.far[1]);}
  for(let j=0;j<Math.ceil(w/2);j++)for(let i=j;i<w-j;i++)px(G,x+i,b-h-j,C.far[2]);x+=w+(hs(k,3)>.5?1:0);}
 ob(G);for(let y=TY-TR-6;y<mT(TX)+2;y++)for(let i=-TR-2;i<=TR+2;i++){if(y<TY-TR-2&&Math.abs(i)>(y-(TY-TR-6))*2+0)continue;px(G,TX+i,y,Math.abs(i)===TR+2?C.stone[4]:i<-TR+1?C.stone[2]:i>TR-1?C.stone[4]:y<TY-TR-2?C.wood[3]:(y-TY)%5===0?C.stone[4]:C.stone[3]);}ol(G);
 ob(G);for(let y=-TR;y<=TR;y++)for(let x=-TR;x<=TR;x++){const d=Math.hypot(x,y);if(d>TR+.3)continue;px(G,TX+x,TY+y,d>TR-1?C.brass[2]:d>TR-1.8?C.brass[3]:C.face[d<TR*.5?0:1]);}
 for(let k=0;k<12;k++){const a=k*Math.PI/6,r=TR-2;px(G,TX+Math.round(Math.cos(a)*r),TY+Math.round(Math.sin(a)*r),k%3?C.face[2]:K);}ol(G);
 for(let j=0;j<3;j++)for(let i=-1;i<=1;i++)px(G,TX+i*4,mT(TX)-3-j,j===0?C.win[1]:C.win[0]);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:6,tint:(x,y,z,col,v,d)=>vn(x/5+3,y/4)>.8&&d>.55?'#4c426c':null});
 wall(G,2,C.stone,{st:'block',moss:[C.brass[3],C.brass[4]]});wall(G,4,C.stone,{st:'block',moss:[C.brass[3],C.brass[4]]});
 lane(G,{p:C.path,f:C.flag,st:'cobble'});
 /* top terrace: a cuckoo clock on a post, a lamp, a tree, pocket watches */
 cuckoo(G,66,54);lamp(G,84,54,C.stone,[C.win[1],C.win[0]]);leafTree(G,12,52,9,C.leaf,[C.wood[1],C.wood[2],C.wood[3],C.wood[4]]);watch(G,40,50);watch(G,76,44);
 /* middle terrace: another cuckoo clock, a stack of clock faces, spare cogs */
 cuckoo(G,78,96);lamp(G,8,96,C.stone,[C.win[1],C.win[0]]);watch(G,52,74);watch(G,20,92);
 for(const[x,y,r]of[[90,70,3.5],[62,94,3],[34,80,3]]){ob(G);gear(G,x,y,r,7,0,C.brass);ol(G);}
 grandfather(G,24,96);
 /* the floor: the cuckoo case the owl hangs on, a fallen pendulum weight, more cogs */
 caseHouse(G,OX-3,OY+52,38,46);watch(G,22,150);watch(G,44,128);ob(G);gear(G,12,132,3.5,7,0,C.brass);ol(G);
 return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)if(x||y)px(G,13+x,2+y,C.brass[1]);px(G,13,2,C.face[0]);px(G,13,0,C.brass[0]);},
 born:G=>{for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)if(x||y)px(G,16+x,5+y,C.brass[1]);px(G,16,5,C.face[0]);}});
const owl=boss({id:'B_clock',box:[57,32,37,62],keep:[[66,40,86,80]],at:[OX-3,OY-2],lay:['front'],n:24,hx:48});
/* the gears set into the terrace walls: [x, y, radius, teeth, turn speed in teeth a second] */
const GEARS=[[30,62,5,8,1.5],[38,58,3,6,-2],[46,105,6,10,1],[55,102,3.5,6,-1.7],[16,107,4,7,1.2]];
const CUCK=[['..bb.','.bab.','bbbbc','.bb..'],['.bb..','bab..','bbbb.','.bb..']];

MAPS.clock={world,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,5,.4,10],[2,16,-.3,60],[1,22,.55,30]],C.cloud,sp,'ccl');
  /* stars twinkle on whole cycles */
  for(let i=0;i<4;i++)if(Math.floor(t*2+i*7)%9===0){const x=Math.floor(hs(i,3)*94)+1,y=Math.floor(hs(i,4)*20)+1;b.push({k:'tw',x:x-1,y:y-1,w:3,h:3,cv:sp('tw',3,3,G=>grid(['.a.','aba','.a.'],{a:'#9a8ab8',b:'#fff2a8'},G,0,0))});}
  /* the tower's hands: the minute hand sweeps once a minute, the hour hand once an hour, in sixty steps */
  {const m=Math.floor(t)%60,h=Math.floor(t/60)%60;b.push({k:'th'+m+'_'+h,x:TX-TR,y:TY-TR,w:TR*2+1,h:TR*2+1,cv:sp('th'+m+'_'+h,TR*2+1,TR*2+1,G=>{
   for(const[s,L,c]of[[h,TR-3.5,K],[m,TR-1.8,C.red[2]]]){const a=s*Math.PI/30-Math.PI/2;for(let k=0;k<=L*2;k++){const r=k/2;px(G,TR+Math.round(Math.cos(a)*r),TR+Math.round(Math.sin(a)*r),c);}}px(G,TR,TR,K);})});}
  /* the wall gears turn: one tooth per cycle, so the loop has no seam */
  GEARS.forEach(([x,y,r,n,v],i)=>{const f=((Math.floor(t*6*Math.abs(v)/2)%4)+4)%4,ph=(v>0?f:4-f)%4/4,s=Math.ceil(r+2);b.push({k:'gr'+i+'_'+ph,x:x-s,y:y-s,w:s*2+1,h:s*2+1,cv:sp('gr'+i+'_'+ph,s*2+1,s*2+1,G=>{G.n=1;gear(G,s,s,r,n,ph,C.brass);ol(G,1);})});});
  /* the cuckoo on the top terrace clock pops out every twelve seconds and calls twice */
  {const u=t%12;if(u<1.6){const fr=Math.floor(u*5)%2;b.push({k:'ck'+fr,x:66,y:25,w:5,h:4,cv:sp('ck'+fr,5,4,G=>grid(CUCK[fr],{a:K,b:'#e8d8b0',c:C.brass[1]},G,0,0))});}}
  /* fireflies over the town, wrapping only off the map */
  for(let i=0;i<6;i++){const x=drift(t,(i%2?1:-1)*(1.5+i*.3),1,i*31),y=Math.round(40+hs(i,5)*110+Math.sin(t*.9+i)*3);if(Math.floor(t*3+i)%5)b.push({k:'ff',x,y,w:1,h:1,cv:sp('ff',1,1,G=>px(G,0,0,C.win[1]))});}
  /* the grandfather clock's pendulum swings once every two seconds */
  {const sw=Math.round(Math.sin(t*Math.PI)*1);b.push({k:'gp'+sw,x:25+sw,y:84,w:3,h:9,cv:sp('gp'+sw,3,9,G=>{for(let j=0;j<6;j++)px(G,1,j,C.brass[3]);ball(G,1.5,7,1.4,1.4,[C.brass[0],C.brass[1],C.brass[2],C.brass[3]]);})});}
  /* the owl clock */
  b.push(owl.frame(t));}};
})();
