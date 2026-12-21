/* ---------- The Slick's map (art/maps/slick-map.js, 18 Dec 2026): an oil field at night under a smoky sky, a flare stack burning on the skyline, a pumpjack nodding, rusted pipelines and valves, drums leaking into black pools with a rainbow sheen, chain-link fence and a hazard sign.
 The Slick heaves itself out of its own pool at the boss stop, drawn by its own jar scene (FXS.B_slick) at its true size.
 The pumpjack nods, the flare flickers and its smoke drifts, drips fall from a pipe and rings spread on the pools, each on a whole cycle: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,fence,crate,drift}=MK;
const C={sky:['#100c14','#16101a','#1c1420','#241826','#2c1c2a','#38222e','#462830','#562e30','#663630'],
 smoke:['#3a3036','#2e262c','#241e24','#1a161a'],far:['#1c1a20','#141218','#0e0c10'],
 g1:['#4a4a3e','#424236','#3a3a30','#32322a','#2a2a22'],g2:['#424236','#3a3a30','#32322a','#2a2a22','#22221c'],g3:['#3a3a30','#32322a','#2a2a22','#22221c','#1a1a16'],
 conc:['#8a8a84','#74746e','#5e5e5a','#4a4a46','#343432'],path:['#a09a86','#8c8672','#78725e','#625c4c','#4c463a'],
 rust:['#c06a3a','#9a4e2a','#743820','#4e2414'],steel:['#8a9098','#6a707a','#4e545c','#363a40','#22262a'],oil:['#0a0a0e','#14141a','#1e1e26'],sheen:['#6a3aa0','#2a8a8a','#a0a03a','#a04a6a'],
 flame:['#fff6c0','#ffd43b','#ff8a20','#c83a10'],glow:['#3a1e12','#2a160e'],haz:['#ffd43b','#1a1a1a'],weed:['#4a5a2a','#3a4a20'],cloth:['#2b8a3e','#237032','#1a5626','#103a18']};
const sp=sprs();
/* the refinery skyline: tanks, towers and the flare stack */
function refinery(G){for(let x=0;x<W;x++){const h=x>8&&x<20?9:x>22&&x<26?16:x>40&&x<54?6+(Math.abs(x-47)<6?2:0):x>70&&x<74?13:3;const top=Math.round(mT(x)-h);for(let y=top;y<=mT(x);y++)px(G,x,y,y===top?C.far[0]:C.far[1]);}
 for(let x=10;x<20;x+=3)px(G,x,Math.round(mT(x)-5),'#e8a040');px(G,24,Math.round(mT(24)-12),'#e04030');
 for(let y=0;y<14;y++){px(G,72,Math.round(mT(72))-14-y+1,C.far[0]);}}
/* the pumpjack: a frame, the walking beam is animated in fx */
function pjFrame(G,x,y){ob(G);rect(G,x-1,y,22,2,(i,j)=>j?C.conc[3]:C.conc[1]);ol(G);ob(G);rope(G,[[x+6,y,.5],[x+9,y-11,.5]],C.steel);rope(G,[[x+12,y,.5],[x+9,y-11,.5]],C.steel);ol(G);ob(G);rect(G,x+15,y-4,4,4,C.rust[2]);ball(G,x+17,y-5,2,2,C.steel);ol(G);ob(G);rect(G,x+1,y-6,1,6,C.steel[2]);ol(G);}
/* rusted pipeline on stilts with a valve wheel */
function pipe(G,x0,x1,y){ob(G);for(let x=x0;x<=x1;x++){px(G,x,y,C.rust[0]);px(G,x,y+1,C.rust[1]);px(G,x,y+2,C.rust[2]);if((x-x0)%10===0){px(G,x,y,C.rust[3]);px(G,x,y+1,C.rust[3]);px(G,x,y+2,C.rust[3]);}if((x-x0)%12===5)for(let j=3;j<7;j++)px(G,x,y+j,C.steel[3]);}ol(G);}
function valve(G,x,y){ob(G);for(let i=-2;i<=2;i++){px(G,x+i,y-2,C.haz[0]);px(G,x+i,y+2,C.haz[0]);px(G,x-2,y+i,C.haz[0]);px(G,x+2,y+i,C.haz[0]);}px(G,x,y,C.steel[1]);ol(G);}
/* an oil drum, dented, leaking */
function drum(G,x,y,col){ob(G);rect(G,x,y-7,6,8,(i,j)=>j===0?col[0]:j===3||j===6?col[3]:i===0?col[0]:i>=4?col[2]:col[1]);ol(G);}
/* a black pool with a rainbow sheen */
function pool(G,x,y,rx,ry){for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i*i)/(rx*rx)+(j*j)/(ry*ry);if(d>1)continue;px(G,x+i,y+j,d>.72?(j<0?C.g1[4]:C.oil[2]):C.oil[j<0?1:0]);}px(G,x-2,y,C.sheen[0]);px(G,x-1,y,C.sheen[1]);}
/* a hazard sign on a post */
function hazard(G,x,y){ob(G);rect(G,x,y-9,1,10,C.steel[2]);ol(G);ob(G);grid(['...y...','..yky..','..yky..','.yykyy.','.yyyyy.','yyykyyy','yyyyyyy'],{y:C.haz[0],k:C.haz[1]},G,x-3,y-15);ol(G);}
const PJ=[66,98],POOLS=[[58,47,6,2],[84,57,6,2],[12,99,6,3],[38,134,5,2]];
function world(){const G=cg();sky(G,C.sky,{pw:1.1,lx:72,ly:14,lr:30,la:2});
 refinery(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:6,ny:4,tint:(x,y,z,col,v,d)=>vn(x/4+z,y/3)>.74&&mpd(x,y)>3?C.oil[2]:null});
 wall(G,2,C.conc,{st:'block'});wall(G,4,C.conc,{st:'block'});
 lane(G,{p:C.path,f:C.conc,st:'flag'});
 POOLS.forEach(a=>pool(G,...a));
 /* the top terrace: the pipeline, drums, the hazard sign */
 pipe(G,62,95,40);valve(G,74,38);drum(G,66,54,C.rust);drum(G,73,55,C.steel);drum(G,90,52,C.rust);hazard(G,14,48);fence(G,0,20,40,C.steel,{broken:1});
 /* the middle terrace: the pumpjack, drums, a valve */
 pjFrame(G,...PJ);drum(G,8,94,C.steel);drum(G,20,96,C.rust);pipe(G,0,24,78);valve(G,46,78);
 /* the floor */
 drum(G,4,132,C.rust);fence(G,0,18,150,C.steel,{broken:1});
 return MK.cv(G);}
function fore(){const G=cg();drum(G,0,159,C.rust);return MK.cv(G);}
const sign=signs({post:C.steel,board:['#6a6a5e','#56564c','#42423a','#30302a','#1e1e1a'],cloth:C.cloth,
 orn:G=>{px(G,14,0,C.oil[2]);px(G,13,1,C.oil[1]);px(G,14,1,C.oil[0]);px(G,15,1,C.oil[1]);px(G,14,2,C.oil[0]);px(G,13,1,C.sheen[1]);},
 born:G=>{px(G,16,3,C.haz[0]);px(G,17,4,C.haz[0]);px(G,16,5,C.haz[0]);}});
/* the Slick wells up out of a pool of oil (18 Dec): the jar runs it on below the jar's floor, and the pool hides where it stops */
const SP=MK.pool(46,9,[C.oil[0],C.oil[1],C.sheen[1]],[C.sheen[0],C.oil[2],C.oil[1]],2),blob=boss({id:'B_slick',box:[34,26,56,80],at:[41,84],q:5,z:140,keep:[[44,30,84,90]],mask:(x,y)=>x>=41&&x<87&&y>143,lay:['bg','back'],n:144,hx:48,bk:1});
MAPS.slick={world,fore,sign,
 fx(b,t,P,st){
  /* the flare: a glow and a 4-frame flame at the top of the stack */
  {const f=Math.floor(t*8)%4,x=72,y=Math.round(mT(72))-14;b.push({k:'fg',x:x-8,y:y-12,w:17,h:17,bk:1,cv:sp('fg',17,17,G=>{for(let j=0;j<17;j++)for(let a=0;a<17;a++){const d=Math.hypot(a-8,j-8);if(d<8.5&&by(a,j)<(8.5-d)/8.5*.6)px(G,a,j,C.glow[0]);}})});
   b.push({k:'fl'+f,x:x-2,y:y-7,w:5,h:7,cv:sp('fl'+f,5,7,G=>{for(let j=0;j<7;j++){const w=j<2?0:j<4?1:2,o=j<4?((f+j)%3)-1:0;for(let i=-w;i<=w;i++)px(G,2+i+o,j,C.flame[Math.min(3,Math.abs(i)+(j<3?1:0)+(j>5?1:0))]);}})});}
  /* smoke from the flare drifts left, each puff on a whole cycle */
  for(let k=0;k<4;k++){const u=(t*.12+k/4)%1,x=Math.round(70-u*40),y=Math.round(mT(72)-22-u*10),f=u>.5?1:0;if(u>.9)continue;b.push({k:'sm'+f,x,y,w:7,h:4,bk:1,cv:sp('sm'+f,7,4,G=>{for(let j=0;j<4;j++)for(let a=0;a<7;a++){const d=Math.hypot(a-3,(j-1.5)*1.6);if(d<3.4&&by(a,j)<(f?.35:.6))px(G,a,j,C.smoke[f]);}})});}
  /* the pumpjack's walking beam nods on a whole 2 s stroke, its horsehead dipping */
  {const a=Math.sin(t*Math.PI)*.3,f=Math.round(a*20);b.push({k:'pj'+f,x:PJ[0]-2,y:PJ[1]-20,w:26,h:16,cv:sp('pj'+f,26,16,G=>{ob(G);const cx=11,cy=9;for(let i=-10;i<=10;i++){const X=Math.round(cx+i*Math.cos(a)),Y=Math.round(cy+i*Math.sin(a));px(G,X,Y,C.steel[1]);px(G,X,Y+1,C.steel[2]);}const hx=Math.round(cx-10*Math.cos(a)),hy=Math.round(cy-10*Math.sin(a));rect(G,hx-2,hy-1,3,5,C.steel[0]);const rx=Math.round(cx+10*Math.cos(a)),ry=Math.round(cy+10*Math.sin(a));rect(G,rx-1,ry-1,3,3,C.rust[1]);ol(G);ob(G);for(let j=hy+4;j<15;j++)px(G,hx-1,j,C.steel[3]);ol(G);})});}
  /* drips from the pipeline and rings on the pools */
  [[70,43,30,46],[14,81,12,98]].forEach(([x,y,px2,py],i)=>{const u=(t*.5+i*.37)%1,yy=Math.round(y+u*u*10);if(u<.75)b.push({k:'dr',x,y:yy,w:1,h:2,cv:sp('dr',1,2,G=>{px(G,0,0,C.oil[2]);px(G,0,1,C.oil[0]);})});});
  POOLS.forEach(([x,y,rx],i)=>{const u=(t*.4+i*.29)%1,r=Math.round(1+u*(rx-1)),k='rg'+r;if(u<.85)b.push({k,x:x-r,y:y-1,w:2*r+1,h:3,cv:sp(k,2*r+1,3,G=>{for(let a=0;a<=2*r;a+=2){const e=a===0||a===2*r;px(G,a,e?1:0,C.sheen[(a>>1)%2]);if(!e)px(G,a,2,C.sheen[1-(a>>1)%2]);}})});});
  {const f=blob.frame(t);if(f){b.push(f);b.push({k:'spl',x:41,y:138,w:46,h:9,cv:SP,z:146});}}}};
})();
