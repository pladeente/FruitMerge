/* ---------- The Weaver's map (art/maps/weaver-map.js, 19 Dec 2026): The Kitchen Garden at Dawn.
 A dewy kitchen garden just after sunrise, the sun half up over misty hills, pink clouds drifting.
 Top terrace: a broken greenhouse with cobwebs in its smashed panes, a pumpkin patch, a scarecrow wrapped head to boot in silk (her pantry starts here), a watering can.
 Middle terrace: a bean teepee and rows of cabbages, three giant sunflowers whose stalks hold the top of her web.
 The floor: her web, golden silk strung between a sunflower stalk and a tall stake, with silk-wrapped fruit hanging in it (one of them a cherry) and two flies;
 dew glints along the threads, a tiny male orb-weaver creeps along the top thread, cabbage-white butterflies flit round the garden. A wheelbarrow of pumpkins and stacked clay pots on the left.
 The Weaver (weaver.js parts) sits head-down at the hub at 3/4 of her jar size. At the boss stop she drops down a dragline from the tallest sunflower, curled up, then unfolds,
 rubs her feelers, and idles on a whole 8 s loop: breathing, reaching one leg out to feel the web (a tremor runs out along the thread), rubbing her feelers.
 Requires map-kit.js, nb-kit.js, weaver.js and nbmap.js. ---------- */
(function(){const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,signs,rock,bush,clouds}=MK;
const C={sky:['#3a4a86','#4c5c98','#6270aa','#7c86b8','#9c9cc4','#c0aac4','#dcb4b8','#eebfaa','#f6cca0'],sun:['#fff4c0','#ffe090','#f8b878'],
 far:['#a8a2c4','#9692b6','#8482a6'],near:['#7c9a74','#6a8a64','#5a7a56'],cl:['#fff0e8','#f8d4d0','#e8b4bc','#c894a8'],
 g1:['#8ab86a','#74a258','#5e8a48','#4a7238','#385a2c'],g2:['#84b066','#6e9a54','#588444','#446c36','#32562a'],g3:['#7ea862','#689250','#527c40','#3e6432','#2e4e26'],
 soil:['#8a6448','#6e4e38','#563c2c','#3e2a20'],brick:['#b8705a','#9a5a48','#7c4638','#5e342a','#42241e'],stone:['#b4aa98','#9a907e','#807766','#665e50','#4c463a'],
 path:['#d6c4a0','#c0ae8a','#a89676','#8e7e62','#74664e'],wood:['#c89a64','#a87c4c','#886038','#664628','#46301c'],glass:['#e8f4f8','#bcdce8','#8ab8cc','#5a8aa4'],
 frame:['#f4f0e6','#d4cec0','#a8a294'],silk:['#fffbe8','#f4e2a0','#d4b46a'],coc:['#f6f4ee','#dedad0','#bab4a8','#908a7e'],
 pet:['#ffe060','#f4b830','#d08a20'],seed:['#7a4a22','#5a3418','#3e2410'],leaf:['#6aa050','#548a40','#407032','#305a26','#22441c'],
 cab:['#c4e49c','#a2cc7e','#80b064','#62904c'],pump:['#ffa848','#ec862e','#c4621e','#8a4416'],bean:['#8ac85a','#64a440'],clay:['#d8805a','#b8623e','#8e462a','#62301c'],
 hat:['#e8c870','#c8a050','#9a7834'],tin:['#a8c0c8','#86a0aa','#64808c','#4a6270'],fly:['#2e2e3e','#c8dcf0'],bfly:['#ffffff','#e4e6ee','#2e2e3e']};
const sp=sprs(),R=.75,HX=73,HY=114;
/* the web's frame: top-left on a sunflower stalk, top-right on a stake, bottom corners pegged to the ground */
const FA=[53,95],FB=[93,93],FC=[92,152],FD=[62,151],FR=[FA,FB,FC,FD],NR=14;
function rayEnd(a){const dx=Math.cos(a),dy=Math.sin(a);let best=1e9,pt=null;for(let i=0;i<4;i++){const[p,q]=[FR[i],FR[(i+1)%4]],ex=q[0]-p[0],ey=q[1]-p[1],den=dx*ey-dy*ex;if(Math.abs(den)<1e-9)continue;
 const t=((p[0]-HX)*ey-(p[1]-HY)*ex)/den,u=((p[0]-HX)*dy-(p[1]-HY)*dx)/den;if(t>0&&u>=0&&u<=1&&t<best){best=t;pt=[HX+dx*t,HY+dy*t];}}return pt;}
const RAYS=[];for(let i=0;i<NR;i++){const a=(i+.5)/NR*Math.PI*2;RAYS.push(rayEnd(a));}
const lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
function line(G,a,b,col){const n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])));for(let k=0;k<=n;k++){const p=lerp(a,b,k/n);px(G,Math.round(p[0]),Math.round(p[1]),typeof col==='function'?col(k/n):col);}}
/* dew drops: where the capture rings cross the rays, a few of them */
const DEW=[];for(let k=2;k<9;k++)for(let i=0;i<NR;i++)if(hs(i,k*3)>.72){const p=lerp([HX,HY],RAYS[i],k/9.5);DEW.push([Math.round(p[0]),Math.round(p[1]),hs(k,i)]);}
/* -------- still world -------- */
function sunflower(G,x,y,h,tilt){ob(G);const hy=y-h;rope(G,[[x,y,1],[x+tilt*.4,y-h*.5,.9],[x+tilt,hy+3,.8]],[C.leaf[1],C.leaf[2],C.leaf[3],C.leaf[3],C.leaf[4]]);
 for(const[ly,sd]of[[y-h*.3,-1],[y-h*.55,1],[y-h*.75,-1]]){const lx=x+tilt*((y-ly)/h);for(let i=1;i<=4;i++){px(G,lx+sd*i,ly-Math.round(i*.6),C.leaf[i<3?1:2]);px(G,lx+sd*i,ly-Math.round(i*.6)+1,C.leaf[3]);}}ol(G);
 ob(G);const cx=x+tilt,cy=hy;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const d=Math.hypot(i,j*1.1);if(d>5.3)continue;const a=Math.atan2(j,i),pe=d>3?((Math.floor((a+Math.PI)/(Math.PI*2)*12)%2)?C.pet[0]:C.pet[1]):null;
  px(G,cx+i,cy+j,d<=3?(hs(i+9,j+9)>.6?C.seed[0]:d>2.2?C.seed[2]:C.seed[1]):d>4.6&&pe===C.pet[1]?C.pet[2]:pe);}ol(G);}
function greenhouse(G){const x0=62,x1=93,yb=57,yt=41;ob(G);
 for(let y=yt;y<=yb;y++)for(let x=x0;x<=x1;x++){const fr=(x-x0)%6===0||y===yt||y===yb||y===yt+8;let c=fr?(x===x0||y===yb?C.frame[2]:C.frame[0]):(x+y)%9===0?C.glass[0]:y<yt+8?C.glass[1]:C.glass[2];
  /* smashed panes: dark holes with shards round the edge */for(const[bx,by2,br]of[[71,45,2.4],[85,52,2.8],[78,44,1.6]]){const d=Math.hypot(x-bx,(y-by2)*1.2);if(!fr&&d<br)c=d<br-1?'#2c3a3a':C.glass[3];}
  if(x>=74&&x<=79&&y>=yt+9&&!fr)c=y===yt+9?C.frame[1]:C.glass[3];px(G,x,y,c);}
 /* the roof: two slopes to a ridge */for(let y=33;y<yt;y++){const hw=Math.round((y-33)/(yt-33)*16);for(let x=78-hw;x<=78+hw&&x<=x1+1;x++){if(x<x0-1)continue;const fr=x===78||(x-x0)%6===0||y===yt-1;px(G,x,y,fr?C.frame[0]:x<78?C.glass[1]:C.glass[2]);}}
 /* plants inside the glass */for(const[x,h]of[[64,5],[67,7],[82,4],[89,6],[91,3]])for(let j=0;j<h;j++)px(G,x+(j%2),yb-1-j,j>h-3?C.leaf[1]:C.leaf[2]);ol(G);
 /* cobwebs in two corners */ob(G);for(let k=0;k<5;k++){px(G,x0+1+k,yt+1,C.silk[1]);px(G,x0+1,yt+1+k,C.silk[1]);px(G,x0+1+k,yt+1+(4-k),C.silk[0]);}for(let k=0;k<4;k++){px(G,x1-1-k,yt+1,C.silk[1]);px(G,x1-1-k,yt+1+(3-k),C.silk[0]);}}
function scarecrow(G,x,y){ob(G);rect(G,x,y-18,1,19,C.wood[2]);rect(G,x-6,y-16,13,1,C.wood[1]);ol(G);
 /* wrapped up: a silk bundle over the crossbar, two boots poking out, the straw hat still on top */
 ob(G);for(let j=-14;j<=0;j++){const w=j<-11?3:j<-8?5+Math.round((j+11)*.5):5-Math.round((j+8)*.12);for(let i=-w;i<=w;i++){const bd=(j*2+i*3+40)%7===0;px(G,x+i,y-4+j,bd?C.coc[2]:i<-w+2?C.coc[0]:i>w-2?C.coc[2]:C.coc[1]);}}
 for(let i=-7;i<=7;i++)px(G,x+i,y-16,(i+16)%3===0?C.coc[2]:C.coc[1]);rect(G,x-2,y-3,2,2,C.wood[3]);rect(G,x+1,y-3,2,2,C.wood[3]);ol(G);
 ob(G);rect(G,x-4,y-21,9,1,C.hat[1]);rect(G,x-2,y-24,5,3,(i,j)=>j===0?C.hat[0]:j===2?C.hat[2]:C.hat[1]);px(G,x+2,y-22,'#c84848');ol(G);}
function pumpkin(G,x,y,r){ob(G);ball(G,x,y-r*.7,r,r*.75,C.pump);for(let j=-1;j<=1;j++)px(G,x,y-r*.7+j,C.pump[2]);px(G,x,y-r*1.4,C.leaf[3]);px(G,x+1,y-r*1.5,C.leaf[2]);ol(G);}
function cabbage(G,x,y){ob(G);ball(G,x,y-2,2.6,2,C.cab);px(G,x,y-2,C.cab[3]);px(G,x-1,y-3,C.cab[0]);ol(G);}
function beans(G,x,y){ob(G);for(const sd of[-1,0,1])rope(G,[[x+sd*5,y,.5],[x,y-18,.5]],[C.wood[1],C.wood[2],C.wood[3],C.wood[3],C.wood[4]]);
 for(let j=0;j<16;j++){const w=Math.round((16-j)/16*5);for(const sd of[-1,1]){const xx=x+sd*w+(j%3===0?sd:0);if(hs(j,sd+2)>.25)px(G,xx,y-j,j%4===0?C.bean[0]:C.leaf[2]);if(j%5===2)px(G,xx,y-j+1,C.bean[1]);}}ol(G);}
function stake(G,x,y,h){ob(G);rect(G,x,y-h,2,h+1,(i,j)=>i===0?C.wood[1]:C.wood[3]);px(G,x,y-h-1,C.wood[2]);ol(G);}
function can(G,x,y){ob(G);rect(G,x,y-5,6,5,(i,j)=>j===0?C.tin[0]:i===0?C.tin[1]:i>4?C.tin[3]:C.tin[2]);for(let k=0;k<4;k++)px(G,x+6+k,y-3-k,C.tin[2]);px(G,x+10,y-7,C.tin[1]);for(let i=1;i<5;i++)px(G,x+i,y-7+(i===1||i===4?1:0),C.tin[3]);ol(G);}
function barrow(G,x,y){ob(G);for(let j=0;j<5;j++)for(let i=0;i<12-j;i++)px(G,x+j*.5+i,y-8+j,j===0?C.tin[0]:i<1?C.tin[1]:C.tin[2]);rope(G,[[x+11,y-5,.5],[x+16,y-3,.5]],C.wood);px(G,x+4,y-2,C.wood[3]);px(G,x+4,y-1,C.wood[3]);ol(G);
 ob(G);ball(G,x+3,y-2,2.2,2.2,[C.tin[1],C.tin[2],C.tin[3],C.tin[3],'#3a4850']);ol(G);pumpkin(G,x+4,y-8,2.6);pumpkin(G,x+8,y-8,2.2);}
function pots(G,x,y){for(const[dx,dy,w]of[[0,0,5],[6,0,5],[3,-4,5],[3,-7,4]]){ob(G);rect(G,x+dx,y+dy-3,w,1,C.clay[0]);rect(G,x+dx+.5,y+dy-2,w-1,3,(i,j)=>i===0?C.clay[1]:C.clay[2]);ol(G);}}
/* the web: radials from the hub to the frame, capture rings at fractions of each radial, the frame threads and their anchor lines */
function web(G){ob(G);const S=C.silk;
 /* anchor lines to the stalk, the stake and the ground */line(G,FA,[51,86],S[2]);line(G,FB,[94,86],S[2]);line(G,FC,[92,141],S[2]);line(G,FD,[56,141],S[2]);
 for(let i=0;i<4;i++)line(G,FR[i],FR[(i+1)%4],S[1]);
 for(const e of RAYS)line(G,[HX,HY],e,u=>u<.12?S[0]:S[1]);
 for(let k=2;k<9;k++){const f=k/9.5;for(let i=0;i<NR;i++){const a=lerp([HX,HY],RAYS[i],f),b=lerp([HX,HY],RAYS[(i+1)%NR],f);line(G,a,b,k%2?S[1]:S[2]);}}
 /* the gold zig-zag band some orb-weavers weave through the middle */for(let k=-6;k<=6;k++)px(G,HX+(k%2?1:-1),HY+k,S[2]);}
function cocoon(G,x,y,h,leaf){ob(G);px(G,x,y-h-1,C.silk[1]);for(let j=0;j<h;j++){const w=Math.round(Math.sin((j+.5)/h*Math.PI)*h*.32+.4);for(let i=-w;i<=w;i++)px(G,x+i,y-h+j,(i+j*2+20)%5===0?C.coc[2]:i===-w?C.coc[0]:i===w?C.coc[2]:C.coc[1]);}
 if(leaf){px(G,x+1,y-h-1,C.leaf[1]);px(G,x+2,y-h-2,C.leaf[0]);px(G,x,y-h,'#c83440');}ol(G);}
function fly(G,x,y){ob(G);px(G,x,y,C.fly[0]);px(G,x+1,y,C.fly[0]);px(G,x-1,y-1,C.fly[1]);px(G,x+2,y-1,C.fly[1]);ol(G);}
const world=function(){const G=cg();sky(G,C.sky,{pw:1.15,lx:22,ly:31,lr:30,la:1.4});
 /* the sun, half up behind the far hills */for(let j=-7;j<=0;j++)for(let i=-7;i<=7;i++){const d=Math.hypot(i,j);if(d>7)continue;px(G,22+i,27+j,d<4.5?C.sun[0]:d<6?C.sun[1]:C.sun[2]);}
 ridge(G,x=>8+Math.sin(x/13)*2.4+Math.sin(x/5+1)*.7,C.far,{lit:2,dn:1});ridge(G,x=>3.5+Math.sin(x/9+2)*1.6,C.near,{lit:2,dn:1});
 /* far hedgerows and a little farmhouse: cream walls, a red tiled roof, a lit window, a chimney */for(let x=33;x<50;x++)for(let y=mT(x)-3;y<mT(x);y++)px(G,x,y,y===mT(x)-3?C.near[0]:C.near[1]);
 {const b=mT(41)-2;ob(G);for(let x=37;x<=45;x++)for(let y=b-4;y<=b;y++)px(G,x,y,x===45||y===b?C.frame[2]:x>=43?C.frame[1]:C.frame[0]);
  for(let r=0;r<5;r++)for(let x=36+r;x<=46-r;x++)px(G,x,b-5-r,r===0?C.brick[3]:(x+r)%3===0?C.brick[2]:x>41?C.brick[1]:C.brick[0]);
  for(let y=b-10;y<=b-7;y++){px(G,44,y,C.brick[2]);px(G,45,y,C.brick[3]);}
  px(G,39,b-3,C.sun[0]);px(G,39,b-2,C.sun[1]);px(G,42,b-1,C.wood[3]);px(G,42,b-2,C.wood[3]);px(G,42,b,C.wood[4]);ol(G);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:11,ny:7,tint:(x,y,z,col,v,d)=>{
  /* beds of dark soil */if(z===3&&x>=8&&x<=25&&y>=76&&y<=99&&((y-76)%6)<3&&mpd(x,y)>3.4)return(y-76)%6===0?C.soil[0]:C.soil[1];
  /* dew on the grass */if(hs(x,y*7)>.985&&v<3&&mpd(x,y)>3)return'#f4fff0';return null;}});
 wall(G,2,C.brick,{st:'brick',moss:[C.leaf[1],C.leaf[2]]});wall(G,4,C.stone,{st:'stone',moss:[C.leaf[1],C.leaf[2]]});
 lane(G,{p:C.path,f:C.stone,st:'sand'});
 /* top terrace */scarecrow(G,9,55);greenhouse(G);pumpkin(G,44,51,3);pumpkin(G,49,49,2.2);pumpkin(G,47,55,2.5);can(G,84,58);bush(G,57,37,2.2,C.leaf,2);
 /* middle terrace */beans(G,5,95);for(let r=0;r<4;r++)for(let c=0;c<3;c++)cabbage(G,12+c*5+(r%2)*2,80+r*6);
 sunflower(G,52,99,19,-1);sunflower(G,74,95,27,0);sunflower(G,86,97,20,1);bush(G,92,100,2.4,C.leaf,2);
 /* the floor */barrow(G,5,126);pots(G,6,148);rock(G,18,134,2,1.4,C.stone);stake(G,93,141,52);
 web(G);cocoon(G,64,104,6,0);cocoon(G,84,126,7,1);cocoon(G,61,128,5,0);fly(G,80,102);fly(G,66,120);
 return MK.cv(G);};
const fore=function(){const G=cg();
 /* soft clumps of long grass in the two bottom corners, lit from the dawn side, with a dandelion clock and a flower in each */
 const tuft=(cx,w,h,sd)=>{ob(G);for(let i=-w;i<=w;i++){const x=cx+i,u=Math.abs(i)/(w+1),hh=Math.max(1,Math.round(h*(1-u*u)*(.75+hs(x,sd)*.4)));
   for(let j=0;j<hh;j++){const y=159-j,top=j>=hh-1;px(G,x,y,top?C.leaf[0]:j>hh*.55?C.leaf[1]:j>hh*.25?C.leaf[2]:C.leaf[3]);}
   if(hh>3&&hs(x,sd+3)>.55)px(G,x+(i<0?-1:1),160-hh,C.leaf[0]);}ol(G,G.n,C.leaf[4]);};
 tuft(2,4,7,1);tuft(9,3,5,2);tuft(91,5,8,3);tuft(84,3,5,4);
 ob(G);for(let y=148;y<154;y++)px(G,3,y,C.leaf[2]);for(const[i,j]of[[0,-1],[-1,0],[1,0],[0,1],[-1,-1],[1,1],[1,-1],[-1,1],[0,0]])px(G,3+i,146+j,j===0&&i===0?C.frame[1]:'#ffffff');ol(G,G.n,C.frame[2]);
 ob(G);for(let y=150;y<154;y++)px(G,89,y,C.leaf[2]);for(const[i,j]of[[0,-1],[-1,0],[1,0],[0,1]])px(G,89+i,148+j,C.pet[0]);px(G,89,148,C.pet[2]);ol(G);
 return MK.cv(G);};
const sign=signs({post:C.wood,board:C.wood,cloth:[C.coc[1],C.coc[0],C.coc[2],C.coc[3]],orn:G=>{for(let k=0;k<4;k++){px(G,1+k,1,C.silk[1]);px(G,1,1+k,C.silk[1]);px(G,4-k,1+k,C.silk[0]);}},born:G=>{px(G,15,4,C.silk[0]);px(G,15,5,C.silk[1]);px(G,15,6,C.wood[4]);}});
/* -------- live parts -------- */
const BF=[['ww.ww','wwkww','.w.w.'],['..w..','.wkw.','..k..']];
const L0=WV.pose('pluck'),L1=WV.pose('pluck','rest'),LT=WV.pose('tuck');
const spi=(o)=>NBM.mem('wv'+JSON.stringify(o),()=>NBM.shrink(NBM.comp([[WV.body(o),0,0]]),R,{dw:1.1}));
const male=(f,sc)=>NBM.mem('wm'+f+sc,()=>NBM.shrink(NBM.comp([[WV.male(f,sc),0,0]]),R));
/* her idle on a whole 8 s loop at 6 frames a second: breathing every second, one leg reaching out on the web, her feelers rubbing */
function idle(q){const s=q/6,mx=s<3?0:s<3.34?.5:s<4.5?1:s<4.84?.5:0,palp=s>=5.5&&s<6.5?(q%2?'rub2':'rub'):'rest';return{legs:mx===0?L0:mx===1?L1:WV.mix(L0,L1,.5),eyes:'look',look:[-1,1],palp,br:Math.floor(s)%2};}
MAPS.weaver={world,fore,sign,
 fx(b,t,P,st){const q=Math.floor(t*6);
  clouds(b,t,[[0,5,.5,0],[2,12,-.35,40],[1,19,.4,70]],C.cl,sp,'wcl');
  /* dew glints along the threads, each on its own whole 4 s cycle */
  for(let i=0;i<DEW.length;i++){const u=(t/4+DEW[i][2])%1;if(u>.1)continue;b.push({k:'wd'+i,x:DEW[i][0],y:DEW[i][1],w:1,h:1,z:141.5,cv:sp('wdw',1,1,G=>px(G,0,0,'#ffffff'))});}
  /* the little male creeps along the top thread and back, every 16 s */
  {const u=(t/16)%1,tr=u<.5?u*2:2-u*2,x=Math.round(88-tr*26),y=Math.round(FA[1]+(x-FA[0])*(FB[1]-FA[1])/(FB[0]-FA[0]))-2,s=male(q%4,u>=.5&&MK.ST.ea>=0?1:0);b.push({k:'wml',x:x-s.ox,y:y-s.oy,w:s.w,h:s.h,cv:s.cv,z:141.5});}
  /* cabbage whites flutter round the garden on closed loops */
  for(let n=0;n<3;n++){const P2=[9,12,10][n],a=(t/P2+n/3)*Math.PI*2,cx=[24,40,12][n],cy=[64,80,112][n],x=Math.round(cx+Math.cos(a)*10),y=Math.round(cy+Math.sin(a*2)*4+Math.sin(t*5+n)*1),fl=Math.floor(t*8+n)%2;b.push({k:'wbf'+n+fl,x:x-2,y,w:5,h:3,cv:sp('wbf'+fl,5,3,G=>grid(BF[fl],{w:C.bfly[0],k:C.bfly[2]},G,0,0))});}
  /* chimney smoke from the far farmhouse: three puffs rising and thinning on a whole 6 s loop */
  for(let n=0;n<3;n++){const u=(t/6+n/3)%1,y=Math.round(mT(41)-14-u*10),x=Math.round(44+Math.sin(u*5+n)*1+u*3),r=u<.4?0:u<.75?1:2,kk='wsm'+r;b.push({k:kk+n,x,y,w:3,h:2,cv:sp(kk,3,2,G=>{const P=[['.ww','www'],['.w.','w.w'],['..w','w..']][r];grid(P,{w:r?C.cl[1]:C.cl[0]},G,0,0);})});}
  const ea=MK.ST.ea,on=ea>=0;
  /* while the player walks the last stretch her idle frames are built, one a call */
  if(!on){if(st&&st.cur>=1){const n=MAPS.weaver.wn=(MAPS.weaver.wn||0)+1;if(n<=48)spi(idle(n-1));}return;}
  let o,dy=0;if(ea<1.3){const u=ea/1.3;dy=-Math.round(46*(1-u)*(1-u)*(1-u))+(u>.8?Math.round(Math.sin((u-.8)/.2*Math.PI)*2):0);o={legs:LT,eyes:'look',look:[0,1],palp:'rest',br:0};}
  else if(ea<1.8){const k=Math.min(3,Math.floor((ea-1.3)/.17)+1);o={legs:k>=3?L0:WV.mix(LT,L0,k/3),eyes:'look',look:[-1,1],palp:'rest',br:0};}
  else if(ea<2.6)o={legs:L0,eyes:'glad',look:[-1,1],palp:Math.floor(ea*6)%2?'rub2':'rub',br:0};
  else o=idle(q%48);
  const s=spi(o),bx=HX-s.ox,byy=HY+dy-s.oy;
  /* the dragline she came down on, from the tallest sunflower's head */
  {const y1=HY+dy-Math.round(19*R)-1,kk='wdl'+y1;if(y1>70)b.push({k:kk,x:74,y:70,w:1,h:y1-70,z:146,cv:sp(kk,1,y1-70,G=>{for(let y=0;y<y1-70;y++)px(G,0,y,y%5===4?C.silk[2]:C.silk[0]);})});}
  b.push({k:'wboss',x:bx,y:byy,w:s.w,h:s.h,cv:s.cv,z:146});
  /* when she reaches out (2.5 to 4.5 s of her loop), a tremor runs out along the thread under her leg */
  if(ea>=2.6){const s2=(q%48)/6;if(s2>=3.34&&s2<4.5){const k=Math.floor((s2-3.34)*6),e=RAYS[8],p=lerp([HX,HY],e,.35+k*.09);b.push({k:'wtr',x:Math.round(p[0]),y:Math.round(p[1]),w:1,h:1,z:146.5,cv:sp('wdw',1,1,G=>px(G,0,0,'#ffffff'))});}}}};
})();
