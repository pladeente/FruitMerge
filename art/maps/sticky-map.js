/* ---------- The Syrup's map (art/maps/sticky-map.js, 18 Dec 2026): a maple wood in late autumn, the trees tapped with spouts and buckets, a sugar shack steaming, syrup oozing over the walls.
 The Syrup's imp leers out of its bottle on a sawn stump at the boss stop, drawn by its own jar scene (FXS.B_syrup) at its true size.
 Leaves blow across and wrap off the map, drops form, fall and vanish into the buckets, steam puffs fade as they rise: every cycle ends out of sight. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,tufts,rock,signs,clouds,boss,drift,leafTree,crate,bush}=MK;
const C={sky:['#4a1e08','#5c2a0c','#6e3410','#84400f','#9a4e14','#b2611e','#c6732a','#d98538','#e89a4c'],
 cloud:['#f0b070','#e8a060','#c07838','#9a5a28'],far:['#a85a26','#8a4618','#6a3010'],
 g1:['#8a5a24','#76491c','#623a16','#4e2e12','#3c220c'],g2:['#74461a','#623a16','#523012','#42260e','#321c0a'],g3:['#5e3814','#4e2e10','#40240c','#331c0a','#261406'],
 tuft:['#d89a3c','#b0782a','#8a5a1e'],maple:['#ffb060','#f07a2a','#d0521c','#a03414','#6e200c'],maple2:['#ffd070','#f0a030','#c87818','#94520e','#643408'],
 bark:['#8a6a52','#6a4e3c','#4c3628','#32221a'],st:['#d6b48a','#b4926a','#92724e','#705438','#4e3826'],
 syr:['#ffd890','#f0a828','#d48410','#a85e08','#744004'],
 path:['#a07042','#865a34','#6c4628','#52341e','#3a2414'],plank:['#e0b47a','#c4955a','#a07444','#7a5430','#54381e'],
 wood:['#d8a868','#b4844c','#8e6234','#6a4624','#462c16'],tin:['#e6ecf0','#b8c2ca','#8a96a2','#5e6a76'],cloth:['#ffc060','#f0a030','#c47818','#8a500c'],
 roof:['#b04a2a','#8a361e','#662414','#44160c']};
const sp=sprs();
/* a sap bucket hung on a trunk with its spout */
function bucket(G,x,y){ob(G);rect(G,x-1,y-2,3,1,C.tin[1]);px(G,x+2,y-2,C.tin[2]);ol(G);ob(G);for(let j=0;j<4;j++)for(let i=0;i<5-(j===3?1:0);i++)px(G,x-2+i+(j===3?.5:0),y+j,j===0?C.tin[0]:i===0?C.tin[1]:i>=3?C.tin[3]:C.tin[2]);px(G,x-1,y,C.syr[1]);px(G,x,y,C.syr[2]);ol(G);}
/* a maple: a stout trunk and a crown of blazing clumps */
function maple(G,x,y,r,L,o={}){leafTree(G,x,y,r,L,C.bark,{n:o.n||6,sd:o.sd||x});if(o.tap)bucket(G,x+2,y-Math.round(r*.55));}
/* the sugar shack: a plank hut, a steep shingle roof, a stone chimney, one lit window */
function shack(G,x,y){ob(G);rect(G,x,y-9,14,10,(i,j)=>i===0?C.plank[1]:i===13?C.plank[4]:j===9?C.plank[4]:i%3===0?C.plank[3]:C.plank[2]);rect(G,x+3,y-6,3,3,(i,j)=>i===1&&j===1?C.syr[0]:C.syr[1]);rect(G,x+8,y-6,3,7,(i,j)=>i===0?C.plank[3]:C.plank[4]);ol(G);
 ob(G);for(let j=0;j<7;j++)for(let i=-j-1;i<15+j-(6-j)*0;i++){const X=x+i,Y=y-16+j;if(i<-j-1||i>14+j)continue;px(G,X,Y,j===0?C.roof[0]:(i+j)%3===0?C.roof[3]:j<3?C.roof[1]:C.roof[2]);}ol(G);
 ob(G);rect(G,x+10,y-20,3,5,(i,j)=>j===0?C.st[0]:i===0?C.st[1]:i===2?C.st[3]:(j%2?C.st[2]:C.st[1]));ol(G);}
/* a flat pool of spilled syrup */
function pool(G,x,y,rx,ry){ob(G);for(let j=Math.floor(-ry);j<=ry;j++)for(let i=Math.floor(-rx);i<=rx;i++){const d=(i/rx)**2+(j/ry)**2+(hs(i,j+x)-.5)*.12;if(d>1)continue;px(G,x+i,y+j,d>.75?C.syr[3]:j<0&&d<.35?C.syr[1]:C.syr[2]);}px(G,x-Math.round(rx*.4),y-1,C.syr[0]);ol(G);}

function world(){const G=cg();sky(G,C.sky,{lx:70,ly:14,lr:30,la:2.5,pw:1.3});
 /* the far wood: a line of maple crowns on the horizon */
 for(let x=-4;x<W+6;x+=7){const r=3+hs(x,1)*2.5,b=MK.zt(1,Math.max(0,Math.min(W-1,x)))-1;for(let j=-Math.ceil(r);j<=r;j++)for(let i=-Math.ceil(r);i<=r;i++){if(i*i+j*j*1.3>r*r)continue;px(G,x+i,b-r+j,(i+j<-r*.6)?C.far[0]:j>r*.3?C.far[2]:C.far[1]);}px(G,x,b,C.bark[3]);}
 ridge(G,x=>1+vn(x/8,5)*2,C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:10,ny:7,tint:(x,y,z,col,v,d)=>vn(x/5,y/4)>.7&&d>.6?C.maple[3]:null});
 wall(G,2,C.st,{st:'stone'});wall(G,4,C.st,{st:'stone'});
 /* syrup oozing over the wall lips in long runs */
 for(const[x,z,w]of[[4,2,9],[68,2,12],[86,2,6],[36,4,8],[56,4,11],[14,4,5]]){ob(G);for(let i=0;i<w;i++){const X=x+i,e=z===2?mEA(X):mEB(X),hh=hs(X,z),l=i===0||i===w-1?0:hh>.8?4+Math.floor(hh*5):hh>.45?1+Math.floor(hh*3):1;px(G,X,e,C.syr[1]);for(let j=1;j<=l;j++)px(G,X,e+j,i%3===0?C.syr[1]:C.syr[2]);if(l>3){px(G,X,e+l+1,C.syr[3]);px(G,X,e+l,C.syr[0]);}}ol(G);}
 lane(G,{p:C.path,f:C.plank,st:'plank'});
 /* top terrace: the sugar shack, tapped maples, a woodpile */
 shack(G,64,52);maple(G,52,52,6,C.maple,{tap:1});maple(G,89,55,7,C.maple2,{tap:1});
 for(let k=0;k<3;k++)for(let i=0;i<3-k;i++){ob(G);ball(G,80+i*2.4+k*1.2,56-k*2.2,1.3,1.1,[C.plank[0],C.plank[1],C.plank[2],C.plank[3],C.plank[4]]);ol(G);px(G,80+i*2.4+k*1.2,56-k*2.2,C.plank[3]);}
 tufts(G,28,56,C.tuft,3);
 /* middle terrace: maples with buckets, a barrel, a syrup spill */
 maple(G,88,82,7,C.maple,{tap:1,sd:2});maple(G,8,97,7,C.maple2,{tap:1});crate(G,44,99,C.wood,'b',C.tin[3]);pool(G,20,82,6,3);tufts(G,44,74,C.tuft,3);
 /* the floor: the stump the bottle stands on, a spilled pool round it, a fallen branch */
 pool(G,70,148,17,4);
 ob(G);for(let j=0;j<9;j++){const w=8+(j>6?j-6:0);for(let i=-w;i<=w;i++)px(G,70+i,141+j,j===0?(Math.hypot(i,0)%3<1?C.plank[1]:C.plank[0]):i<-w+2?C.bark[1]:i>w-3?C.bark[3]:C.bark[2]);}for(const s of[-1,1])rope(G,[[70+s*8,148,1.2],[70+s*12,151,.7]],C.bark);ol(G);
 for(let i=-6;i<=6;i+=3)px(G,70+i,142,C.plank[2]);
 rope(G,[[6,124,1],[16,128,.8],[22,127,.5]],C.bark);maple(G,9,152,7,C.maple,{sd:4});tufts(G,40,156,C.tuft,3);tufts(G,92,140,C.tuft,2);
 return MK.cv(G);}
/* nothing stands in front on this map but the stump's rim of syrup, so the bottle sits in it */
function fore(){const G=cg();ob(G);for(let i=-7;i<=7;i++){px(G,70+i,141,C.syr[i%3===0?1:2]);if(Math.abs(i)<6&&hs(i,1)>.6)px(G,70+i,142,C.syr[3]);}ol(G);return MK.cv(G);}
const sign=signs({post:C.bark,board:C.wood,cloth:C.cloth,
 orn:G=>{for(const[i,j]of[[13,0],[12,1],[13,1],[14,1],[11,2],[13,2],[15,2],[13,3]])px(G,i,j,j===1&&i===13?C.maple[1]:C.maple[2]);},
 born:G=>{rect(G,15,4,3,4,(i,j)=>j===0?C.tin[1]:C.syr[i===0?1:2]);}});
const imp=boss({id:'B_sticky',box:[5,24,46,60],keep:[[18,35,40,75]],at:[42,85],lay:['bg','front','top'],n:111,hx:48,bk:1});
const LF=[['a.a.','bab.','.bb.','..c.'],['.a..','abab','.bb.','.c..'],['..a.','.bab','abb.','c...']];

MAPS.sticky={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[1,5,-.5,0],[0,12,-.3,50],[2,19,-.7,90]],C.cloud,sp,'scl');
  /* maple leaves blowing across, tumbling */
  [[26,-1,0,0],[70,-.8,30,1],[112,-1.2,70,0],[138,-.9,10,1],[46,-1.1,55,1]].forEach(([y,v,ph,c],i)=>{const x=drift(t,v*6,4,ph),yy=Math.round(y+Math.sin(t*.8+i*2)*3),fr=Math.floor(t*4+i)%3,L=c?C.maple2:C.maple;b.push({k:'ml'+c+fr,x,y:yy,w:4,h:4,cv:sp('ml'+c+fr,4,4,G=>grid(LF[fr],{a:L[1],b:L[2],c:C.bark[2]},G,0,0))});});
  /* steam from the shack chimney: puffs rise, swell and thin out */
  for(let i=0;i<3;i++){const u=((t/3+i/3)%1),f=Math.min(3,Math.floor(u*4)),x=Math.round(75+u*5+Math.sin(u*6+i)),y=Math.round(31-u*14);b.push({k:'st'+f,x,y,w:5,h:4,cv:sp('st'+f,5,4,G=>grid([['.aa..','abba.','.aa..','....'],['.aaa.','abbba','.aba.','.....'],['.a.a.','a.b.a','.a.a.','.....'],['..a..','a...a','..a..','.....']][f],{a:'#f0d8b8',b:'#fff2e0'},G,0,0))});}
  /* drops falling from each tap into its bucket */
  [[56,47,0],[93,49,.7],[92,76,1.4],[12,91,2.1]].forEach(([x,y,ph])=>{const u=((t+ph*2)%2.8)/2.8;if(u<.5){const s=u<.3?0:1;b.push({k:'dp'+s,x,y:y+(s?1:0),w:1,h:2,cv:sp('dp'+s,1,2,G=>{px(G,0,0,C.syr[1]);if(s)px(G,0,1,C.syr[2]);})});}else if(u<.62){b.push({k:'dp2',x,y:y+Math.round((u-.5)/.12*3)+1,w:1,h:1,cv:sp('dp2',1,1,G=>px(G,0,0,C.syr[1]))});}});
  /* glints moving over the syrup pools */
  [[66,147],[74,149],[22,81]].forEach(([x,y],i)=>{if(Math.floor(t*2+i*3)%7<2)b.push({k:'gl',x,y,w:1,h:1,cv:sp('gl',1,1,G=>px(G,0,0,C.syr[0]))});});
  /* the Syrup */
  b.push(imp.frame(t));}};
})();
