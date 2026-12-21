/* ---------- The Lid's map (art/maps/lid-map.js, 18 Dec 2026): a lost temple in the jungle at dusk, a stepped pyramid on the skyline, mossy carved walls, a lane of cracked temple flags, toppled idols, broken pillars wrapped in vines, ferns, and a waterfall spilling off the top terrace into a pool.
 The stone giant's arm reaches down over the boss stop, drawn by its own jar scene (FXS.B_lid) at its true size.
 The waterfall runs on a whole cycle, mist drifts and wraps, fireflies and a parrot fly closed loops, vines sway: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,bush,leafTree,mist,drift}=MK;
const C={sky:['#1e3a3a','#244440','#2c4e46','#36584c','#426252','#506e58','#5e7a5e','#6e8662','#7e9266'],
 cloud:['#7e9a7a','#6a866a','#56725a','#425e4a'],jung:['#2a4a2e','#1e3a22','#142c18'],pyr:['#5a6a5a','#4a5a4a','#3a4a3c'],
 g1:['#4e7a3a','#466e34','#3e622e','#365628','#2e4a22'],g2:['#466e34','#3e622e','#365628','#2e4a22','#263e1c'],g3:['#3e622e','#365628','#2e4a22','#263e1c','#1e3216'],
 stone:['#a8a890','#8e8e78','#747462','#5a5a4c','#424238'],path:['#b0a88c','#9a9278','#847c64','#6c6652','#545040'],moss:['#6a9a3a','#4a7a2a'],
 leaf:['#5aa03a','#46862e','#346a22','#245018'],vine:['#3e7a2a','#2a5a1e'],water:['#a8e0e8','#6ab8cc','#3a88a8','#226080'],foam:['#e8fafc','#c0ecf4'],
 gold:['#ffd43b','#c89a1a'],fly:['#e8ff8a','#a8d040'],par:['#e03c3c','#ffd43b','#1c7ed6','#2a2a2a'],mist:['#a8c0b0','#8aa894','#6e8e7a'],
 cloth:['#2f9e44','#2b8a3e','#237032','#1a5626']};
const sp=sprs();
/* the stepped pyramid on the skyline */
function pyramid(G,x,w){const base=Math.round(mT(x+w/2))+1;for(let s=0;s<6;s++){const y=base-s*3,l=x+s*3,r=x+w-1-s*3;for(let j=0;j<3;j++)for(let X=l;X<=r;X++)px(G,X,y-j,j===2?C.pyr[0]:X<l+2?C.pyr[0]:X>r-2?C.pyr[2]:C.pyr[1]);}const tx=x+w/2-3;rect(G,Math.round(tx),base-22,6,4,(i,j)=>i===2||i===3?(j>1?'#1a2418':C.pyr[1]):C.pyr[0]);}
/* the jungle canopy line along the horizon */
const canopy=x=>4+vn(x/5,1)*5+Math.sin(x/3)*1.2;
/* a toppled idol head, half sunk, mossy */
function idol(G,x,y){ob(G);grid(['.ssssss.','ssssssss','sekssske','ssssssss','sbnnnnbs','ssmmmmss','.ssssss.'],{s:C.stone[2],e:C.stone[0],k:'#1e221c',b:C.stone[3],n:C.stone[4],m:C.moss[1]},G,x,y-7);px(G,x+1,y-7,C.moss[0]);px(G,x+2,y-7,C.moss[0]);px(G,x+6,y-6,C.moss[0]);ol(G);}
/* a broken pillar wrapped in a vine */
function pillar(G,x,y,h){ob(G);rect(G,x,y-h,4,h+1,(i,j)=>i===0?C.stone[1]:i===3?C.stone[3]:j%5===0?C.stone[3]:C.stone[2]);px(G,x+1,y-h-1,C.stone[1]);px(G,x+3,y-h-1,C.stone[2]);ol(G);for(let j=1;j<h;j++){const i=Math.round(1.5+Math.sin(j*.8)*2.2);if(i>=0&&i<4)px(G,x+i,y-j,C.vine[j%2]);}}
/* a fern: fronds fanning from the ground */
function fern(G,x,y){if(mpd(x,y)<3)return;ob(G);for(let k=-2;k<=2;k++){for(let r=1;r<5;r++){const X=Math.round(x+k*r*.6),Y=Math.round(y-r+Math.abs(k)*r*.2);px(G,X,Y,C.leaf[(r+Math.abs(k))%3]);}}ol(G);}
/* the waterfall's lip and the pool it falls into */
const WF=[8,58],WP=[8,74];
function pool(G,x,y){for(let j=-2;j<=2;j++)for(let i=-8;i<=8;i++){if(i*i/64+j*j/4>1)continue;px(G,x+i,y+j,j<0?C.water[2]:C.water[3]);}for(let i=-8;i<=8;i++)if(i*i<56)px(G,x+i,y-3,C.stone[2]);}
function world(){const G=cg();sky(G,C.sky,{pw:1,lx:48,ly:20,lr:40,la:1.2});
 pyramid(G,56,34);ridge(G,canopy,C.jung,{lit:2});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:6,ny:4,tint:(x,y,z,col,v,d)=>vn(x/3+z*3,y/2)>.72&&mpd(x,y)>3?C.leaf[2]:null});
 wall(G,2,C.stone,{st:'block',moss:C.moss});wall(G,4,C.stone,{st:'block',moss:C.moss});
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace: pillars, an idol head, ferns, a palm */
 pillar(G,68,50,14);pillar(G,80,52,9);idol(G,86,54);leafTree(G,24,38,6,C.leaf,['#6a5a3e','#4e4230','#362e22']);for(const[x,y]of[[60,52],[14,46],[40,48],[92,44],[74,40]])fern(G,x,y);
 /* the middle terrace: the pool under the waterfall, a pillar, ferns */
 pool(G,...WP);pillar(G,90,96,10);idol(G,64,98);bush(G,80,92,4,C.leaf,3);for(const[x,y]of[[22,82],[46,96],[72,86],[16,98],[56,84]])fern(G,x,y);
 /* the floor */
 for(const[x,y]of[[6,130],[14,150],[4,118]])fern(G,x,y);rock(G,10,140,3,2,C.stone,C.moss[0]);
 return MK.cv(G);}
function fore(){const G=cg();fern(G,4,159);fern(G,92,159);return MK.cv(G);}
const sign=signs({post:['#7a5a3a','#5e442c','#44301e','#2e1e12'],board:C.stone,cloth:C.cloth,
 orn:G=>{px(G,14,0,C.gold[0]);px(G,13,1,C.gold[0]);px(G,14,1,C.gold[1]);px(G,15,1,C.gold[0]);px(G,14,2,C.gold[1]);},
 born:G=>{px(G,16,3,C.leaf[0]);px(G,17,4,C.leaf[1]);px(G,16,5,C.leaf[0]);}});
const arm=boss({id:'B_lid',box:[24,-90,80,172],at:[32,7],enc:{k:'drop',dur:1.3,shake:1},q:5,lay:['back'],n:28,hx:48,bk:1});
/* the waterfall: 6 cached frames, streaks sliding down a whole cycle, foam at the foot */
const WFC=[];
function wfF(k){if(WFC[k])return WFC[k];const h=WP[1]-WF[1]-2,G=cg(7,h+3);for(let j=0;j<h;j++)for(let i=0;i<7;i++){const e=i===0||i===6,u=(j+k*2+i*3)%6;px(G,i,j,e?C.water[2]:u<1?C.foam[0]:u<3?C.water[0]:C.water[1]);}for(let i=-1;i<8;i++)if((i+k)%2===0)px(G,i,h+1,C.foam[(i+k)%3?1:0]);for(let i=0;i<7;i++)if((i+k)%3===0)px(G,i,h,C.foam[0]);return WFC[k]=MK.cv(G);}
const MI=[];
const PAR=[['.rr..','rrrr.','.yyb.','..bb.'],['.....','rrrr.','yyyb.','.bb..']];
MAPS.lid={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,1,0],[1,12,.8,50],[2,20,1.2,25]],C.cloud,sp,'ldc');
  {const k=Math.floor(t*6)%6;b.push({k:'wf'+k,x:WF[0]-3,y:WF[1]+2,w:7,h:WP[1]-WF[1]+1,cv:wfF(k)});}
  /* mist rises off the pool and drifts along the terraces, wrapping */
  [[40,66,6,.5,0],[48,104,7,-.4,40],[54,124,8,.35,70]].forEach(([w,y,h,v,ph],i)=>b.push({k:'mi'+i,x:drift(t,Math.abs(v),w,ph)*(v<0?-1:1)+(v<0?W-w:0),y,w,h,bk:1,cv:MI[i]||(MI[i]=mist(w,h,C.mist,i+2))}));
  /* vines hang from the wall lip and sway on a whole cycle */
  [[30,58,6],[54,60,5],[76,102,7],[16,104,5]].forEach(([x,y,n],i)=>{const s=Math.round(Math.sin(t*1.2+i*1.7)*1),k='vn'+n+s;b.push({k,x:x-1,y,w:3,h:n,cv:sp(k,3,n,G=>{for(let j=0;j<n;j++){const o=Math.round(s*j/n);px(G,1+o,j,C.vine[j%2]);if(j%3===1)px(G,1+o+(j%2?1:-1),j,C.leaf[1]);}})});});
  /* fireflies over the ferns on closed loops */
  for(let i=0;i<8;i++){const cx=8+hs(i,4)*80,cy=[44,90,128][i%3]+hs(i,5)*8,a=t*(.5+hs(i,6)*.4)+i*.8,x=Math.round(cx+Math.cos(a)*5),y=Math.round(cy+Math.sin(a*1.4)*3);if(Math.sin(t*1.6+i*2)>0)b.push({k:'ff'+(i%2),x,y,w:1,h:1,cv:sp('ff'+(i%2),1,1,G=>px(G,0,0,C.fly[i%2]))});}
  /* a parrot loops between the pillars and the palm */
  {const a=t*.8,x=Math.round(48+Math.cos(a)*30),y=Math.round(26+Math.sin(a*2)*4),fr=Math.floor(t*6)%2,d=-Math.sin(a)<0?1:0,k='pr'+fr+d;b.push({k,x,y,w:5,h:4,cv:sp(k,5,4,G=>PAR[fr].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')px(G,d?4-i:i,j,{r:C.par[0],y:C.par[1],b:C.par[2]}[c]);})))});}
  b.push(arm.frame(t));}};
})();
