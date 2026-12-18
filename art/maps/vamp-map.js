/* ---------- The Leech's map (art/maps/vamp-map.js, 18 Dec 2026): a bayou under a blood moon, bald cypresses hung with moss, black water channels with lily pads and cattails, a shack on stilts with one red lamp, a rotting jetty and fog on the water.
 The leech coils up out of the mire over the boss stop, drawn by its own jar scene (FXS.B_vamp) at its true size.
 Bats flit on closed loops, fog drifts and wraps, frogs puff their throats and ripples spread, each on a whole cycle: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,mist,drift}=MK;
const C={sky:['#100810','#180a14','#220c18','#2e0e1c','#3a1220','#481824','#561e28','#64242a','#70282c'],
 cloud:['#5a2030','#481a28','#381420','#280e18'],moon:['#a01a1a','#ff6a5a','#e03a3a','#7a1414'],far:['#1a1018','#140c12','#0e080c'],
 g1:['#3a4a2e','#344228','#2e3a24','#28321e','#222a1a'],g2:['#344228','#2e3a24','#28321e','#222a1a','#1c2216'],g3:['#2e3a24','#28321e','#222a1a','#1c2216','#161a12'],
 mud:['#4a4030','#3c3428','#2e2820'],water:['#2e2228','#281c22','#5a3a42','#7a4a52'],stone:['#6a6a5a','#585848','#464638','#343428','#22221a'],
 path:['#7a6a4e','#685a42','#564a36','#463c2c','#362e22'],plank:['#6a5a44','#544636','#40342a','#2e241c','#1e1810'],
 bark:['#4a3e34','#3a3028','#2a221c','#1a1410'],moss:['#6a7a5a','#56664a','#42523a'],lily:['#4a8a3a','#366e2a'],flower:['#f0c0d0','#d88aa8'],cat:['#6a5a3a','#4a3e28'],
 lamp:['#ff4a3a','#c82a1a'],glow:['#3a1418','#2a0e12'],bat:'#0a0608',frog:['#5a8a3a','#3e6a28','#e8d870'],mist:['#5a3a44','#4a3038','#3a262e'],
 cloth:['#a51d1d','#8a1616','#6e1010','#520a0a']};
const sp=sprs();
/* a bald cypress: a flared buttressed trunk, a flat crown and veils of hanging moss */
function cypress(G,x,y,h){ob(G);for(let j=0;j<h;j++){const w=Math.round(2+Math.max(0,4-j)*.9);for(let i=-w;i<=w;i++)px(G,x+i,y-j,i===-w?C.bark[1]:i===w?C.bark[3]:C.bark[2]);}ol(G);
 ob(G);for(let k=0;k<4;k++)ball(G,x-6+k*4,y-h-1-(k%2),4,2,['#3e4a2e','#323c24','#262e1c','#1c2214']);ol(G);
 for(let k=0;k<7;k++){const X=x-7+k*2+(k%2),len=3+Math.floor(hs(x,k)*5);for(let j=0;j<len;j++)if(j<len-1||k%2)px(G,X,y-h+1+j,C.moss[j%3===2?2:k%2]);}}
/* black water: a channel of still water with a muddy bank */
function water(G,x,y,rx,ry){for(let j=-ry-1;j<=ry;j++)for(let i=-rx-1;i<=rx+1;i++){const d=(i*i)/(rx*rx)+(j*j)/(ry*ry);if(d>1.25)continue;px(G,x+i,y+j,d>1?C.mud[j<0?0:1]:j===-ry?C.water[2]:C.water[(i+j)&1]);}}
function lily(G,x,y,fl){px(G,x,y,C.lily[0]);px(G,x+1,y,C.lily[1]);px(G,x-1,y,C.lily[0]);if(fl){px(G,x,y-1,C.flower[0]);px(G,x+1,y-1,C.flower[1]);}}
function cattail(G,x,y){for(let j=0;j<6;j++)px(G,x,y-j,j>3?C.cat[0]:C.lily[1]);px(G,x,y-5,C.cat[1]);px(G,x+1,y-1,C.lily[0]);px(G,x-1,y-2,C.lily[0]);}
/* the shack on stilts with a tin roof and a red lamp */
function shack(G,x,y){ob(G);for(let k=0;k<4;k++)rect(G,x+1+k*4,y-3,1,4,C.plank[3]);ol(G);ob(G);rect(G,x,y-11,16,8,(i,j)=>j===7?C.plank[4]:i%3===0?C.plank[3]:C.plank[1+(hs(i,j)>.8?1:0)]);ol(G);
 ob(G);for(let j=0;j<4;j++)for(let i=-1-j;i<17+j;i++)px(G,x+i,y-15+j,j===3?C.stone[3]:(i+j)%3?C.stone[1]:C.stone[2]);ol(G);ob(G);rect(G,x+3,y-9,3,3,'#1a1010');rect(G,x+10,y-9,4,6,C.plank[4]);ol(G);}
const SH=[68,98],LAMP=[71,87];
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:76,ly:10,lr:28,la:2.6});stars(G,8,['#6a3a4a','#c08a8a'],12,[76,10,10]);moon(G,76,10,7,C.moon,{full:1,cr:[[-2,-2],[2,1],[-1,3]]});
 ridge(G,x=>3+vn(x/4,3)*5,C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:7,ny:4,tint:(x,y,z,col,v,d)=>vn(x/4+z*5,y/3)>.7&&mpd(x,y)>3?C.mud[1]:null});
 wall(G,2,C.stone,{st:'stone',moss:C.moss});wall(G,4,C.plank,{st:'plank'});
 /* black water channels before the lane, so the lane crosses on its own planks */
 water(G,74,49,12,4);water(G,14,79,10,3);water(G,82,128,10,4);water(G,10,140,7,3);
 lane(G,{p:C.path,f:C.plank,st:'plank'});
 [[68,50,1],[78,51,0],[84,49,0],[10,79,1],[18,80,0],[80,128,1],[10,140,0]].forEach(a=>lily(G,...a));
 [[62,52],[86,52],[26,81],[4,80],[90,128],[4,141]].forEach(a=>cattail(G,...a));
 /* the top terrace: cypresses */
 cypress(G,10,50,14);cypress(G,92,44,10);
 /* the middle terrace: the shack on stilts, a cypress */
 shack(G,...SH);cypress(G,90,86,12);
 return MK.cv(G);}
function fore(){const G=cg();cattail(G,2,160);cattail(G,6,160);cattail(G,92,160);return MK.cv(G);}
const sign=signs({post:C.plank,board:C.plank,cloth:C.cloth,
 orn:G=>{px(G,14,0,C.moon[1]);px(G,13,1,C.moon[2]);px(G,14,1,C.moon[1]);px(G,15,1,C.moon[2]);px(G,14,2,C.moon[3]);},
 born:G=>{px(G,16,3,C.lamp[0]);px(G,17,4,C.lamp[1]);px(G,16,5,C.lamp[0]);}});
const leech=boss({id:'B_vamp',box:[8,8,90,100],keep:[[30,20,80,80]],q:5,at:[14,70],z:146,enc:{k:'drop',dur:1.0,shake:1},lay:['bg','top'],n:126,hx:48,bk:1});
const BAT=[['b...b','bbkbb','..b..'],['.....','bbkbb','b.b.b'],['.....','.bkb.','bb.bb']];
const FROG=[['.ee.','gggg','g..g'],['.ee.','gyyg','g..g']];
const MI=[];
MAPS.vamp={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,.8,0],[2,14,.6,50],[1,20,1,25]],C.cloud,sp,'vpc');
  /* the shack's red lamp glows and gutters */
  {const f=Math.floor(t*6)%7?0:1;b.push({k:'vg'+f,x:LAMP[0]-6,y:LAMP[1]-6,w:13,h:13,bk:1,cv:sp('vg'+f,13,13,G=>{for(let j=0;j<13;j++)for(let a=0;a<13;a++){const d=Math.hypot(a-6,j-6);if(d<6.5&&by(a,j)<(6.5-d)/6.5*(f?.35:.6))px(G,a,j,C.glow[0]);}})});b.push({k:'vl',x:LAMP[0],y:LAMP[1],w:2,h:2,cv:sp('vl',2,2,G=>{px(G,0,0,C.lamp[0]);px(G,1,0,C.lamp[1]);px(G,0,1,C.lamp[1]);px(G,1,1,C.lamp[0]);})});}
  /* fog drifts over the water and wraps */
  [[44,46,6,.5,0],[50,88,7,-.4,30],[56,126,8,.35,60]].forEach(([w,y,h,v,ph],i)=>{const d=drift(t,Math.abs(v),w,ph);b.push({k:'fg'+i,x:v<0?W-w-d:d,y,w,h,bk:1,cv:MI[i]||(MI[i]=mist(w,h,C.mist,i+3))});});
  /* bats flit across the moon on closed loops */
  for(let i=0;i<4;i++){const a=t*(.9+i*.15)+i*1.6,x=Math.round(60+Math.cos(a)*(14+i*3)),y=Math.round(14+Math.sin(a*2)*(4+i)),fr=Math.floor(t*8+i)%3;b.push({k:'bt'+fr,x,y,w:5,h:3,cv:sp('bt'+fr,5,3,G=>grid(BAT[fr],{b:C.bat,k:C.bat},G,0,0))});}
  /* frogs puff their throats */
  [[70,45],[12,75],[84,124]].forEach(([x,y],i)=>{const fr=(Math.floor(t*2)+i)%3===0?1:0;b.push({k:'fr'+fr,x,y,w:4,h:3,cv:sp('fr'+fr,4,3,G=>grid(FROG[fr],{e:C.frog[2],g:C.frog[1],y:C.frog[2]},G,0,0))});});
  /* ripples spread on the water */
  [[78,51,8],[14,79,7],[84,129,6]].forEach(([x,y,R],i)=>{const u=(t*.5+i*.33)%1,r=Math.round(1+u*R),k='rp'+r;if(u<.8)b.push({k,x:x-r,y,w:2*r+1,h:1,cv:sp(k,2*r+1,1,G=>{for(let a=0;a<=2*r;a+=2)px(G,a,0,C.water[3]);})});});
  b.push(leech.frame(t));}};
})();
