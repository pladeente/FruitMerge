/* ---------- The Swarm's map (art/maps/swarm-map.js, 18 Dec 2026): a stagnant swamp, black water and lily pads, cattails, dead trees hung with moss, a rotten boardwalk.
 The Swarm has no body in the jar, just a roaming cloud of gnats with big bugs flying through. Here its cloud boils round a paper wasp nest hung from a dead tree at the boss stop,
 at the jar's size (about a fifth of the jar wide at its core), drawn gnat by gnat. Every gnat runs on its own orbit and the cloud's centre swings on sine waves; the big bugs wrap off the map: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,drift,deadTree}=MK;
const C={sky:['#232c1c','#2b3622','#344028','#3d4a2e','#475535','#53623c','#5f7046','#6e8052','#8a9a68'],
 cloud:['#7a8a5a','#62724a','#4e5c3c','#3c4830'],far:['#55663f','#43522f','#2e3a22'],
 g1:['#5a6a3a','#4c5c32','#404e2a','#344022','#28321a'],g2:['#4c5c32','#404e2a','#344022','#28321a','#1e2614'],g3:['#404e2a','#344022','#28321a','#1e2614','#141a0c'],
 mud:['#7a6a4a','#5e5038','#463c2a','#30281c','#201a12'],water:['#3e5048','#30403a','#24322c','#1a2420'],lily:['#8ac04a','#62952e','#41701f','#2a4a14'],
 reed:['#a8b060','#7a8440','#4e5828'],cat:['#8a5a30','#603c1c'],moss:['#9aa870','#6e7c4c','#4a5634'],bark:['#7a7060','#5a5244','#3e382e','#28241e'],
 plank:['#9a8460','#7c6848','#604e34','#463826','#2e2418'],nest:['#d8c8a0','#bba882','#9a8866','#76684c','#504632'],
 gnat:['#101208','#8a9878'],wasp:['#ffd43b','#2a2418','#e8f0ff'],cloth:['#a8b060','#7a8440','#4e5828','#2e3418']};
const SWM={},SWI=(k,m)=>{const A=fxI('sw'+k);if(!m||!A)return A;if(SWM[k])return SWM[k];const c=document.createElement('canvas');c.width=A.width;c.height=A.height;const x=c.getContext('2d');x.translate(A.width,0);x.scale(-1,1);x.drawImage(A,0,0);return SWM[k]=c;},sp=sprs(),NX=74,NY=112; /* the nest */
function pond(G,x,y,rx,ry,pads){ob(G);for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i/rx)**2+(j/ry)**2+(hs(i,j+x)-.5)*.15;if(d>1)continue;px(G,x+i,y+j,d>.8?C.water[3]:j<-ry*.3&&(i+j*2)%7===0?C.water[0]:d>.5?C.water[2]:C.water[1]);}ol(G,G.n,C.mud[3]);
 for(const[dx,dy]of pads){ob(G);ball(G,x+dx,y+dy,2.2,1.2,C.lily);px(G,x+dx+1,y+dy,C.water[2]);ol(G);}}
function reeds(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*3-n,h=5+Math.floor(hs(X,y)*6),lean=hs(k,X)>.5?1:-1;for(let j=0;j<h;j++){const xx=X+(j>h*.6?lean:0);px(G,xx,y-j,j>h-3?C.reed[0]:C.reed[1]);px(G,xx+1,y-j,C.reed[2]);}if(k%2===0){const xx=X+lean;for(let j=0;j<3;j++){px(G,xx,y-h-j,C.cat[j===2?1:0]);px(G,xx+1,y-h-j,C.cat[1]);}px(G,xx,y-h-3,C.reed[0]);}else{px(G,X+lean*2,y-h,C.reed[0]);}}}
/* hanging moss under a bough */
function drape(G,x,y,l){for(let j=0;j<l;j++){px(G,x+(j%3===2?1:0),y+j,j===l-1?C.moss[2]:C.moss[j%2]);}}
/* the paper nest: a fat teardrop in wavy grey-tan bands, a dark entrance near the bottom */
function nest(G){ob(G);for(let y=NY-14;y<=NY+12;y++)for(let x=NX-12;x<=NX+12;x++){const v=(y-NY)/(y<NY?14:12),w=Math.sqrt(Math.max(0,1-v*v))*(y<NY?9.5:11)*(1-Math.max(0,v)*.25);const dx=x+.5-NX;if(Math.abs(dx)>w)continue;
  const band=Math.floor((y+Math.sin(x*.7)*1.2)/2.5)%2,lit=dx<-w*.35;px(G,x,y,Math.abs(dx)>w-1?C.nest[4]:band?(lit?C.nest[0]:C.nest[2]):(lit?C.nest[1]:C.nest[3]));}
 ball(G,NX+1,NY+7,2.6,2,['#120e08','#120e08','#1a140c','#0c0804','#060402']);ol(G);ob(G);rope(G,[[NX,NY-14,1],[NX+1,NY-19,.8]],C.bark);ol(G);}

function world(){const G=cg();sky(G,C.sky,{lx:60,ly:12,lr:24,la:1.6,pw:1.2});
 ridge(G,x=>2+vn(x/6,2)*3,C.far,{lit:1});for(let x=5;x<W;x+=11+Math.floor(hs(x,1)*6)){const b=MK.zt(1,x)-2,h=8+Math.floor(hs(x,2)*6);for(let j=0;j<h;j++)px(G,x,b-j,C.far[2]);px(G,x-1,b-h+3,C.far[2]);px(G,x+1,b-h+2,C.far[2]);px(G,x-2,b-h+2,C.far[2]);px(G,x+2,b-h+1,C.far[2]);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:7,ny:5});
 wall(G,2,C.mud,{st:'stone',moss:[C.moss[1],C.moss[2]]});wall(G,4,C.mud,{st:'stone',moss:[C.moss[1],C.moss[2]]});
 lane(G,{p:C.mud,f:C.plank,st:'plank'});
 /* top terrace: a pond with pads, reeds, a dead tree with moss */
 pond(G,74,50,13,4,[[-6,0],[3,-1],[8,1]]);reeds(G,62,52,4);reeds(G,90,48,3);
 deadTree(G,8,56,22,C.bark,{lean:.1});for(const[x,y,l]of[[4,40,5],[13,37,4],[16,42,6]])drape(G,x,y,l);tufts(G,40,55,C.mud,2);
 /* middle terrace: black water, a rotten log, reeds */
 pond(G,16,88,10,3,[[-3,0],[5,1]]);ob(G);rope(G,[[66,82,2],[86,84,1.8]],C.bark);ol(G);for(let x=68;x<86;x+=4)px(G,x,81,C.moss[0]);reeds(G,56,98,3);reeds(G,90,98,4);
 /* the floor: the nest's tree, a pool under it, cattails */
 deadTree(G,92,156,40,C.bark,{lean:-.35});ob(G);rope(G,[[88,128,1.3],[80,96,1],[74,93,.7]],C.bark);ol(G);for(const[x,y,l]of[[82,100,7],[86,110,5],[78,96,4]])drape(G,x,y,l);
 pond(G,68,146,18,5,[[-12,0],[-2,2],[9,-1]]);reeds(G,46,130,3);reeds(G,12,150,5);tufts(G,6,122,C.reed,3);
 nest(G);return MK.cv(G);}
function fore(){return MK.cv(cg(1,1));}
const sign=signs({post:C.bark,board:C.plank,cloth:C.cloth,
 orn:G=>{px(G,13,1,C.gnat[0]);px(G,14,0,C.gnat[1]);px(G,11,3,C.gnat[0]);px(G,15,3,C.gnat[0]);px(G,15,2,C.gnat[1]);},
 born:G=>{ball(G,16,6,1.8,2.4,C.nest);px(G,16,8,'#120e08');}});
/* each gnat: its radius, angle, speed, height squash */
const GN=Array.from({length:150},(_,i)=>{const r=(.2+.8*Math.pow(hs(i,1),.7))*(i<100?14:26);return[r,hs(i,2)*6.283,(.6+hs(i,3)*1.2)*(hs(i,4)>.5?1:-1),.5+hs(i,5)*.35,hs(i,6)*6.283];});
const WASP=[['..c.c..','.c.c...','aaKaaK.','aKaaKaa','.KK.K..'],['.......','..cc...','aaKaaK.','aKaaKaa','.KK.K..']],FLY=[['.cc.','KKKr','.KK.'],['c..c','KKKr','.KK.']];

MAPS.swarm={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,5,-.3,0],[2,13,-.2,60],[1,20,-.45,20]],C.cloud,sp,'wcl');
  /* the cloud: its centre swings round the nest; each gnat circles it and flickers its wings */
  const cx=NX-4+Math.sin(t*.37)*10+Math.sin(t*.91)*3,cy=NY-2+Math.sin(t*.53)*5;
  GN.forEach(([r,a0,w,sq,ph],i)=>{const a=a0+t*w,rr=r*(1+Math.sin(t*.7+ph)*.25),x=Math.round(cx+Math.cos(a)*rr+Math.sin(t*3+ph)*1.2),y=Math.round(cy+Math.sin(a)*rr*sq+Math.cos(t*2.6+ph)),f=(Math.floor(t*12)+i)%2;
   b.push({k:'gn'+f,x,y,w:2,h:2,cv:sp('gn'+f,2,2,G=>{px(G,0,1,C.gnat[0]);px(G,1,1,C.gnat[0]);if(f)px(G,0,0,C.gnat[1]);})});});
  /* a few gnats over the ponds above */
  for(let i=0;i<10;i++){const p=i<5?[74,44]:[16,82],a=t*(1.5+i*.2)+i,x=Math.round(p[0]+Math.cos(a)*(4+i%3*2)),y=Math.round(p[1]+Math.sin(a*1.3)*2);b.push({k:'gn0',x,y,w:2,h:2,cv:sp('gn0',2,2,G=>{px(G,0,1,C.gnat[0]);px(G,1,1,C.gnat[0]);})});}
  /* the Swarm's own big bugs (its jar sprites) fly past on lanes, wings beating, and wrap only off the map */
  [['ws',44,9,0],['fl',30,-6,40],['mo',96,4,90],['dr',118,-14,10],['ws',138,11,70],['lc',62,-5,120]].forEach(([k,y,v,ph],i)=>{const A=fxI('sw'+k+'A');if(!A)return;const w=A.width,h=A.height,x=drift(t,v,w,ph),f=Math.floor(t*12+i)%2?'B':'A',yy=Math.round(y+Math.sin(t*(1.1+i*.3)+i)*(k==='mo'?4:2));
   b.push({k:'sw'+k+f+(v<0?'m':''),x,y:yy,w,h,cv:SWI(k+f,v<0)});});
  /* beetles and crickets crawl along the floor and the middle terrace */
  [['bt',150,2.2,0],['bt',97,-1.6,50],['ck',156,-3,20]].forEach(([k,y,v,ph],i)=>{const A=fxI('sw'+k+'A');if(!A)return;const w=A.width,h=A.height,x=drift(t,v,w,ph),f=Math.floor(t*(k==='ck'?3:6)+i)%2?'B':'A',hop=k==='ck'&&Math.floor(t*3)%4===1?2:0;
   b.push({k:'sw'+k+f+(v<0?'m':''),x,y:y-h-hop,w,h,cv:SWI(k+f,v<0)});});
  /* a spider lowers on its thread from the dead tree and climbs back, a whole cycle every eight seconds */
  {const A=fxI('swspA');if(A){const u=(1-Math.cos(t*Math.PI/4))/2,len=Math.round(4+u*18),f=Math.floor(t*4)%2?'B':'A',w=A.width,h=A.height,x=14-Math.floor(w/2),y0=42;
   b.push({k:'th'+len,x:14,y:y0,w:1,h:len,cv:sp('th'+len,1,len,G=>{for(let j=0;j<len;j++)if(j%2===0)px(G,0,j,'#a8b098');})});b.push({k:'swsp'+f,x,y:y0+len,w,h,cv:SWI('sp'+f,false)});}}
  /* ripples spreading on the ponds */
  [[70,50],[16,88],[60,146],[76,148]].forEach(([x,y],i)=>{const u=((t*.5+i*.27)%1),r=Math.floor(u*3);b.push({k:'rp'+r,x:x-r-1,y,w:2*r+3,h:1,cv:sp('rp'+r,2*r+3,1,G=>{px(G,0,0,C.water[0]);px(G,2*r+2,0,C.water[0]);})});});}};
})();
