/* ---------- The Pruner's map (art/maps/prune-map.js, 18 Dec 2026): a clipped formal garden at a soft spring dusk, the terraces walled with trimmed hedges, topiary balls, cones and a spiral, tulip beds, a stone birdbath, a wheelbarrow of clippings and a gnome.
 The garden shed and the snapping shears wait at the boss stop, drawn by their own jar scene (FXS.B_prune) at their true size.
 Clippings drift across and wrap only off the map, butterflies flit on loops, the sprinkler sweeps and swings back: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,bush,leafTree}=MK;
const C={sky:['#3a3a6a','#46407a','#564888','#6a5294','#82609c','#9c70a0','#b884a2','#d09aa4','#e4b4a8'],
 cloud:['#f0c0b8','#d8a0a8','#b884a0','#90688c'],far:['#4a6a5a','#3e5a4c','#324a3e'],
 g1:['#7ac25a','#68ae4c','#589840','#488234','#386a28'],g2:['#68ae4c','#589840','#488234','#386a28','#2a5420'],g3:['#589840','#488234','#386a28','#2a5420','#1e4018'],
 hedge:['#5ab04a','#46963c','#347a30','#265e24','#1a4418'],top:['#6ac85a','#52ac48','#3e8e3a','#2c702c','#1e5220'],
 gravel:['#e8dcc4','#d4c6aa','#bcae92','#a0927a','#827462'],stone:['#d8d4c8','#bcb6a8','#9c968a','#7a746a','#58544c'],
 tulip:[['#ff8a8a','#e03131'],['#ffe066','#f0a020'],['#d8a0ff','#9a5ad8'],['#ffffff','#d8d8e8']],stem:['#4a9a3a'],
 wood:['#b08058','#8e6240','#6c482e','#4c321e','#301e12'],iron:['#9aa0ac','#6e7480','#4a4e58'],gnome:['#e03131','#4c6ef5','#ffd8b0','#ffffff'],
 water:['#a8e0ff','#6ab8e8','#3a88c0'],cloth:['#e03131','#b02028','#801820','#501018'],bfly:[['#ffd43b','#f08c00'],['#a8d8ff','#4c6ef5'],['#ffffff','#d8c8f0']]};
const sp=sprs();
/* a hedge wall: the terrace face as a clipped hedge, leaf texture, a lit top edge */
function hedge(G,z){for(let x=0;x<W;x++){const e=z===2?mEA(x):mEB(x);for(let j=0;j<MFH;j++){const n=vn(x/2.2+z*5,j/1.8),d=by(x,e+j);px(G,x,e+j,j===0?C.hedge[0]:j===MFH-1?C.hedge[4]:n>.62&&d<.7?C.hedge[1]:n<.3?C.hedge[3]:C.hedge[2]);}}}
/* topiary: kind 0 a ball on a stem, 1 a cone, 2 a spiral cone, in a terracotta pot */
function topiary(G,x,y,kind,s=1){ob(G);rect(G,x-2,y-3,5,4,(i,j)=>j===0?'#e08a5a':i===0?'#d07a4a':i===4?'#8a4a2a':'#b0623a');ol(G);
 ob(G);const id=G.n;if(kind===0){rect(G,x,y-6,1,3,C.wood[2]);ball(G,x+.5,y-10*s,4.5*s,4.5*s,C.top);}
 else{const h=Math.round(16*s);for(let j=0;j<h;j++){const w=Math.round((j+1)/h*5*s);for(let i=-w;i<=w;i++){const sp2=kind===2&&((j+Math.round(i*.5))%5===0);px(G,x+i,y-4-h+j,sp2?C.top[3]:i<-w*.3?C.top[0]:i>w*.4?C.top[2]:C.top[1]);}}}
 ol(G,id);}
/* a tulip bed: a raised soil strip with rows of tulips */
function tulips(G,x,y,n,c){ob(G);rect(G,x-1,y,n*2+1,2,(i,j)=>j===0?'#7a5a3e':'#5a402a');ol(G);for(let i=0;i<n;i++){const X=x+i*2,col=C.tulip[(c+i)%4];px(G,X,y-1,C.stem[0]);px(G,X,y-2,C.stem[0]);px(G,X,y-3,col[1]);px(G,X,y-4,col[0]);if(i%2)px(G,X+1,y-1,C.stem[0]);}}
/* a stone birdbath (its water glints in fx) */
function birdbath(G,x,y){ob(G);rect(G,x-1,y-5,3,6,(i,j)=>i===0?C.stone[0]:i===2?C.stone[3]:C.stone[1]);rect(G,x-3,y,7,1,C.stone[2]);ol(G);ob(G);ball(G,x,y-7,5,2,C.stone);ol(G);rect(G,x-3,y-8,7,1,C.water[1]);px(G,x-2,y-8,C.water[0]);}
/* a wheelbarrow full of clippings */
function barrow(G,x,y){ob(G);for(let j=0;j<4;j++)for(let i=j;i<12-j*.5;i++)px(G,x+i,y-5+j,j===0?C.iron[0]:C.iron[1+(j>2?1:0)]);rope(G,[[x+11,y-4,.4],[x+15,y-1,.4]],C.wood);ol(G);ob(G);ball(G,x+4,y,1.6,1.6,[C.iron[2],'#2a2a32','#2a2a32','#1a1a22']);ol(G);
 ob(G);ball(G,x+5,y-6,5,2,C.top);ol(G);rect(G,x+1,y,1,0,C.wood[2]);}
/* a garden gnome */
function gnome(G,x,y){ob(G);rect(G,x-1,y-3,3,3,C.gnome[1]);rect(G,x-1,y-5,3,2,C.gnome[2]);px(G,x,y-4,C.gnome[3]);for(let j=0;j<4;j++)for(let i=-Math.floor((4-j)/2);i<=Math.floor((4-j)/2);i++)px(G,x+i,y-9+j,C.gnome[0]);rect(G,x-1,y-3,3,1,C.gnome[3]);ol(G);}
const BF=['a.a','.b.'],BF2=['.a.','.b.'];
function world(){const G=cg();sky(G,C.sky,{pw:1.4,lx:70,ly:28,lr:24,la:1.2});
 /* a far row of poplars and a wood on the horizon */
 ridge(G,x=>3+vn(x/4,7)*3,C.far,{lit:2});for(let x=3;x<W;x+=7+Math.floor(hs(x,2)*5)){const b=mT(x)-2,h=6+Math.floor(hs(x,3)*6);for(let j=0;j<h;j++){const w=j<2||j>h-2?0:1;for(let i=-w;i<=w;i++)px(G,x+i,b-j,i<0?C.far[0]:C.far[1]);}}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:10,ny:6,tint:(x,y,z,col,v,d)=>(Math.floor(x/6)+Math.floor(y/6))%2===0&&v>=1&&v<=3?C.g1[Math.min(4,v-1+(z>1?1:0))]:null});
 hedge(G,2);hedge(G,4);
 lane(G,{p:C.gravel,f:C.gravel,st:'sand',stp:C.stone});
 /* the top terrace: topiary in pots, tulip beds, the birdbath */
 topiary(G,70,52,1);topiary(G,82,54,0);topiary(G,92,52,2,.8);tulips(G,62,58,6,0);birdbath(G,40,48);topiary(G,8,48,0,.8);tulips(G,4,56,5,1);gnome(G,18,52);
 /* the middle terrace: a long tulip bed, a spiral topiary, the barrow, a pear tree */
 tulips(G,66,98,11,2);topiary(G,88,92,2);barrow(G,64,86);leafTree(G,14,86,8,C.top,C.wood);tulips(G,4,98,6,3);topiary(G,30,82,0,.8);gnome(G,46,96);
 /* the floor, left of the shed */
 tulips(G,2,152,4,1);bush(G,8,136,3,C.hedge,2);
 return MK.cv(G);}
function fore(){const G=cg();tulips(G,40,159,5,2);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,13,0,C.tulip[0][0]);px(G,13,1,C.tulip[0][1]);px(G,13,2,C.stem[0]);px(G,12,2,C.stem[0]);px(G,13,3,C.stem[0]);},
 born:G=>{px(G,15,3,C.top[0]);px(G,16,3,C.top[1]);px(G,17,4,C.top[1]);px(G,16,4,C.top[2]);px(G,15,4,C.top[1]);}});
const pr=boss({id:'B_prune',box:[40,28,68,60],keep:[[60,40,90,70]],at:[36,90],enc:{k:'side',from:1,dur:1.3},lay:['bg','front'],n:47,hx:48,bk:1});
const CLIP=Array.from({length:7},(_,i)=>[8+i*21,.9+hs(i,1)*.8,hs(i,2)*30]);
MAPS.prune={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[1,6,.25,30],[2,14,.18,80]],C.cloud,sp,'pcl');
  /* clippings tumble across on the breeze, wrapping off the map */
  CLIP.forEach(([y0,v,ph],i)=>{const x=MK.drift(t,3*v,3,ph+i*17),y=Math.round(y0+Math.sin(t*1.3+i)*3),f=Math.floor(t*4+i)%2;b.push({k:'cp'+f,x,y,w:3,h:3,cv:sp('cp'+f,3,3,G=>{if(f){px(G,0,1,C.top[1]);px(G,1,1,C.top[0]);px(G,2,1,C.top[2]);}else{px(G,1,0,C.top[0]);px(G,1,1,C.top[1]);px(G,1,2,C.top[2]);}})});});
  /* butterflies flit on loops around flower beds */
  [[66,52,0],[10,92,1],[80,94,2],[30,140,0]].forEach(([x,y,c],i)=>{const u=t*.8+i*2,X=Math.round(x+Math.sin(u)*7),Y=Math.round(y+Math.sin(u*2)*3-4),f=Math.floor(t*8+i)%2;b.push({k:'bf'+c+f,x:X-1,y:Y,w:3,h:2,cv:sp('bf'+c+f,3,2,G=>grid(f?BF:BF2,{a:C.bfly[c][0],b:C.bfly[c][1]},G,0,0))});});
  /* the birdbath water glints */
  if((t%2.4)<.25)b.push({k:'bbg',x:37,y:40,w:1,h:1,cv:sp('bbg',1,1,G=>px(G,0,0,'#ffffff'))});
  b.push(pr.frame(t));}};
})();
