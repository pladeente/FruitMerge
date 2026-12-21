/* ---------- The Audit's map (art/maps/audit-map.js, 18 Dec 2026): a business district on a grey morning, glass towers on the skyline, a paved plaza on two levels between granite walls, box hedges in planters, filing cabinets, stacks of forms, a water cooler, a bench and a big red APPROVED stamp left on a crate.
 The auditor waits at the boss stop with her clipboard, drawn by her own jar scene (FXS.B_audit) at her true size.
 Loose forms blow across and wrap off the map, pigeons peck on a whole cycle, tower windows blink and the cooler bubbles: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,bush,crate,lamp,drift,zt}=MK;
const C={sky:['#c8d0d8','#bcc6d0','#b0bac6','#a4aebc','#98a2b2','#8c96a8','#808a9e','#747e94','#68728a'],
 cloud:['#e0e6ec','#ccd4dc','#b4bec8','#9ca6b2'],tow:['#5a6a7e','#4a5a6e','#3c4a5c','#2e3a4a'],glass:['#8ab0d0','#6a90b4','#4a7098'],
 g1:['#9a9a94','#8e8e88','#82827c','#767670','#6a6a64'],g2:['#8e8e88','#82827c','#767670','#6a6a64','#5e5e58'],g3:['#848480','#787874','#6c6c68','#60605c','#545450'],
 gran:['#b8b4ae','#9e9a94','#84807a','#6a6662','#4e4c48'],path:['#d8d4cc','#c8c4ba','#b4b0a6','#9e9a90','#86827a'],
 hedge:['#4e8a3e','#3e7232','#305a26','#22441a'],plant:['#7a6a5a','#5e5044','#443a30'],cab:['#8a929c','#6e7680','#545c66','#3c424a'],
 paper:['#ffffff','#e8e8e0','#c0c0b8'],ink:'#3a4a6a',red:['#e03131','#a51d1d'],wood:['#a07a52','#866440','#6a4e30','#503a22','#36261a'],
 water:['#a8d8f0','#6ab0e0'],pig:['#8a8e9a','#6a6e7a','#4a4e5a'],cloth:['#1971c2','#1864ab','#145591','#0d3d6e']};
const sp=sprs();
/* glass towers along the horizon, a grid of windows */
const TW=[[2,10,22],[14,8,14],[24,12,26],[40,9,16],[52,7,12],[61,11,24],[74,9,18],[85,10,20]];
function towers(G){for(const[x,w,h]of TW){const base=Math.round(mT(x+w/2))+1;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=x+i,Y=base-j;const win=i%3!==0&&j%3!==0;px(G,X,Y,j===h-1?C.tow[0]:win?(hs(X,Y)>.8?C.glass[0]:i>w*.6?C.glass[2]:C.glass[1]):i===w-1?C.tow[3]:C.tow[1]);}}}
/* a planter box with a clipped hedge */
function planter(G,x,y,w){ob(G);rect(G,x,y-4,w,5,(i,j)=>j===0?C.gran[0]:i===0?C.gran[1]:i===w-1?C.gran[3]:C.gran[2]);ol(G);ob(G);rect(G,x+1,y-8,w-2,4,(i,j)=>j===0?C.hedge[0]:(i+j)%3===0?C.hedge[2]:C.hedge[1]);ol(G);}
/* a filing cabinet with three drawers, one ajar */
function cabinet(G,x,y,open){ob(G);rect(G,x,y-10,6,11,(i,j)=>j===10?C.cab[3]:i===0?C.cab[0]:i===5?C.cab[3]:j%4===3?C.cab[3]:(i===2||i===3)&&j%4===1?C.cab[0]:C.cab[1]);ol(G);if(open){ob(G);rect(G,x+1,y-7,5,2,(i,j)=>j?C.cab[2]:C.paper[1]);ol(G);}}
/* a stack of forms tied with string */
function forms(G,x,y,n){ob(G);for(let j=0;j<n;j++)rect(G,x+(j%2),y-j,6,1,j%2?C.paper[1]:C.paper[0]);ol(G);px(G,x+3,y-n+1,C.red[1]);}
/* the water cooler: a bottle on a stand */
function cooler(G,x,y){ob(G);rect(G,x,y-7,5,8,(i,j)=>j===7?C.cab[3]:i===0?C.paper[0]:i===4?C.paper[2]:C.paper[1]);px(G,x+1,y-4,C.water[1]);ol(G);ob(G);rect(G,x+1,y-13,3,6,(i,j)=>j===0?C.water[1]:i===0?C.water[0]:C.water[1]);ol(G);}
/* a park bench */
function bench(G,x,y){ob(G);rect(G,x,y-3,10,1,C.wood[1]);rect(G,x,y-6,10,1,C.wood[0]);rect(G,x,y-5,10,1,C.wood[2]);px(G,x+1,y-2,C.cab[3]);px(G,x+1,y-1,C.cab[3]);px(G,x+8,y-2,C.cab[3]);px(G,x+8,y-1,C.cab[3]);ol(G);}
/* the approval stamp on a crate */
function stamp(G,x,y){crate(G,x,y,C.wood);ob(G);rect(G,x+2,y-12,4,3,(i,j)=>j===2?C.red[1]:C.red[0]);rect(G,x+3,y-15,2,3,C.wood[2]);rect(G,x+2,y-16,4,1,C.wood[1]);ol(G);}
const COOL=[88,52];
function world(){const G=cg();sky(G,C.sky,{pw:.9,lx:48,ly:10,lr:40,la:.8});
 towers(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5,tint:(x,y,z,col,v,d)=>(x%6===0||(y-zt(z,x))%6===0)&&mpd(x,y)>2.8?C.g1[3]:null});
 wall(G,2,C.gran,{st:'block'});wall(G,4,C.gran,{st:'block'});
 lane(G,{p:C.path,f:C.gran,st:'flag'});
 /* the top terrace: planters, the cooler, cabinets */
 planter(G,62,52,12);cooler(G,...COOL);cabinet(G,8,48,1);cabinet(G,15,48);forms(G,24,40,4);lamp(G,58,46,C.cab,[C.paper[0],C.paper[2]]);
 /* the middle terrace: the bench, the stamp, forms, a planter */
 bench(G,68,98);stamp(G,84,98);forms(G,56,98,6);forms(G,62,99,3);planter(G,4,96,14);cabinet(G,22,84,1);
 /* the floor */
 planter(G,2,140,10);forms(G,16,128,3);
 return MK.cv(G);}
function fore(){const G=cg();planter(G,0,160,10);return MK.cv(G);}
const sign=signs({post:C.cab,board:C.wood,cloth:C.cloth,
 orn:G=>{rect(G,12,0,5,3,(i,j)=>j===2?C.red[1]:C.red[0]);},
 born:G=>{px(G,16,3,C.paper[0]);px(G,17,4,C.paper[1]);px(G,16,5,C.paper[0]);}});
/* the Auditor sits behind her desk (18 Dec): the jar stops her at the waist on the jar's floor, so the desk hides that line */
const DK=MK.desk(42,C.wood,C.paper,{ink:C.ink,red:C.red[1]}),aud=boss({id:'B_audit',box:[20,32,50,52],at:[43,92],z:140,keep:[[30,36,64,82]],lay:['bg','front'],n:27,hx:48,bk:1});
const PG=[['..h.','.bbh','bbb.','.l..'],['....','.bbh','bbbh','.l..']];
/* 19 Dec, Dee: the player stands alone with the Auditor, and when Start jar is pressed her hand shoots over the desk, grabs the fruit,
   hauls it back and tosses it over her shoulder off the map, and the jar starts. MK.ST.go is seconds since the press (map-hooks.js); the game starts the jar at go.dur.
   Her pen arm stretches like a cartoon: navy sleeve, white cuff, her own skin tones, all drawn per frame from a few cached pieces */
const AC={o:'#2a1a3a',sl:'#4b5670',sl2:'#333b4f',sl0:'#6f7c99',cf:'#fbf8ee',cf2:'#c9c4b8',sk:'#ebba96',sk2:'#c78c69',nl:'#d23a4a'};
const SH=[84,127],G0=[48,139],PEN=[80,137],ez=v=>v<0?0:v>1?1:v*v*(3-2*v),lerp=(a,b,v)=>a+(b-a)*v;
const HAND={open:['..ooooo.','.osssssn','osSsssso','osssSso.','.oosoo..'],fist:['.oooo.','osssso','oSsSso','ossssn','.oooo.']};

/* where her hand is at g seconds after the press, whether it is shut, and where the fruit is (null: in its spot; 'gone': off the map) */
function yank(g){if(g<.06)return null;
 if(g<.28){const v=ez((g-.06)/.22);return{h:[lerp(PEN[0],G0[0],v),lerp(PEN[1],G0[1],v)-Math.sin(v*Math.PI)*12],shut:0,f:null};}
 if(g<.38)return{h:G0.slice(),shut:g>.32,f:[0,0]};
 if(g<.5){const v=Math.pow((g-.38)/.12,2),h=[lerp(G0[0],G0[0]-8,v),lerp(G0[1],176,v)];return{h,shut:1,f:h[1]>168?'gone':[h[0]-G0[0],h[1]-G0[1]]};}
 if(g<.56)return{h:[G0[0]-8,176],shut:1,f:'gone'};
 const r=ez((g-.56)/.36);return g>.94?null:{h:[lerp(G0[0]-8,PEN[0],r),lerp(176,PEN[1],r)],shut:r>.15?0:1,f:'gone'};}
function plAudit(){const g=MK.ST.go;if(g==null||g<0)return null;const y=yank(g);if(g>=.5)return{hide:1};if(!y||!y.f)return null;if(y.f==='gone')return{hide:1};return{dx:Math.round(y.f[0]),dy:Math.round(y.f[1])};}
function arm(b,g){const y=yank(g);if(!y)return;const[hx,hy]=y.h.map(Math.round),cx=(SH[0]+hx)/2,cy=Math.min(SH[1],hy)-4-Math.min(10,Math.abs(SH[0]-hx)*.15),
 x0=Math.floor(Math.min(SH[0],hx,cx))-5,y0=Math.floor(Math.min(SH[1],hy,cy))-5,w=Math.ceil(Math.max(SH[0],hx,cx))-x0+6,h=Math.ceil(Math.max(SH[1],hy,cy))-y0+6,key='aa'+hx+','+hy+','+(y.shut?1:0);
 b.push({k:key,x:x0,y:y0,w,h,z:148,cv:sp(key,w,h,G=>{const pts=[];for(let i=0;i<=40;i++){const v=i/40,x=(1-v)*(1-v)*SH[0]+2*(1-v)*v*cx+v*v*hx,yy=(1-v)*(1-v)*SH[1]+2*(1-v)*v*cy+v*v*hy;pts.push([x-x0,yy-y0]);}
  for(const[x,yy]of pts)for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)if(i*i+j*j<=5)px(G,Math.round(x+i),Math.round(yy+j),AC.o);
  for(const[x,yy]of pts)for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(i*i+j*j<=1)px(G,Math.round(x+i),Math.round(yy+j),j>0?AC.sl2:j<0?AC.sl0:AC.sl);
  const[ex,ey]=pts[36];for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)px(G,Math.round(ex+i),Math.round(ey+j),j>0?AC.cf2:AC.cf);
  const k=y.shut?'fist':'open',H=HAND[k],hw=H[0].length,flip=hx>SH[0];for(let j=0;j<5;j++)for(let i=0;i<hw;i++){const ch=H[j][flip?i:hw-1-i];if(ch==='.')continue;px(G,hx-x0-(hw>>1)+i,hy-y0-2+j,{o:AC.o,s:AC.sk,S:AC.sk2,n:AC.nl}[ch]);}})});}
MAPS.audit={world,fore,sign,pl:plAudit,go:{dur:.95},
 fx(b,t,P,st){
  clouds(b,t,[[0,4,1.4,0],[1,12,1,45],[2,20,1.8,80],[0,26,1.2,20]],C.cloud,sp,'auc');
  /* tower windows blink on and off on their own whole cycles */
  for(let i=0;i<8;i++){const[x,w,h]=TW[i],P=7+i*2,on=((t+i*2.3)%P)<P*.4;if(!on)continue;const X=x+1+(i*2)%Math.max(1,w-2),Y=Math.round(mT(x+w/2))+1-1-((i*4)%Math.max(1,h-2));if(X%3===0||Y%3===0)continue;b.push({k:'tw',x:X,y:Y,w:1,h:1,bk:1,cv:sp('tw',1,1,G=>px(G,0,0,'#fff6c0'))});}
  /* loose forms blow across each terrace, fluttering, wrapping off the map */
  [[10,40,0],[8,84,40],[12,122,70],[9,60,20],[7,140,55]].forEach(([v,y,ph],i)=>{const x=drift(t,v,3,ph),f=Math.floor(t*6+i)%3,Y=Math.round(y+Math.sin(t*2+i*2)*3);b.push({k:'pp'+f,x,y:Y,w:3,h:3,cv:sp('pp'+f,3,3,G=>{if(f===0)rect(G,0,1,3,1,C.paper[0]);else if(f===1){px(G,0,0,C.paper[0]);px(G,1,1,C.paper[1]);px(G,2,2,C.paper[0]);}else{px(G,1,0,C.paper[0]);px(G,1,1,C.paper[0]);px(G,1,2,C.paper[1]);}})});});
  /* pigeons peck by the bench on a whole cycle */
  [[78,96,0],[30,54,1.1],[90,138,2.2]].forEach(([x,y,ph],i)=>{const fr=Math.floor(t*3+ph*3)%5===0?1:0,k='pg'+fr;b.push({k,x,y,w:4,h:4,cv:sp(k,4,4,G=>grid(PG[fr],{h:C.pig[0],b:C.pig[1],l:'#c86a4a'},G,0,0))});});
  /* the cooler bubbles */
  {const u=(t*.7)%1;if(u<.6){const Y=Math.round(COOL[1]-8-u*4);b.push({k:'bb',x:COOL[0]+2,y:Y,w:1,h:1,cv:sp('bb',1,1,G=>px(G,0,0,C.paper[0]))});}}
  {const f=aud.frame(t);if(f)b.push(f);b.push({k:'adk',x:51,y:134,w:42,h:12,cv:DK,z:145});}
  if(MK.ST.go>=0)arm(b,MK.ST.go);}};
})();
