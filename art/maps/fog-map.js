/* ---------- The Fog's map (art/maps/fog-map.js, 18 Dec 2026): a drowned moor graveyard at dusk, grey-blue under a pale moon.
 The Fog's wraith rises out of a fog pool at the boss stop, lantern in hand, drawn by its own jar scene (FXS.B_fog) at its true size.
 Mist banks drift across the terraces and wrap only while off the map; will-o'-wisps bob on whole sine cycles, so nothing ever visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,ob,ol,ball,rope,rect,grid,zz,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,rock,signs,clouds,boss,deadTree,grave,fence,lamp,bush,mist,drift}=MK;
const C={sky:['#262c33','#2e353d','#383f48','#434b54','#4f5860','#5f6b73','#727e85','#87939a','#a7b2b6'],
 moon:['#f4f8f6','#dbe3e2','#b8c3c4','#93a0a4'],cloud:['#8a959b','#717c83','#5d676e','#4b545b'],
 far:['#7c878d','#6f7a80','#636d73'],near:['#58626a','#4c555b','#40484e'],
 g1:['#7f8c89','#6e7b79','#5e6a69','#4f5a5a','#404a4b'],g2:['#6f7b7a','#5f6b6b','#515c5d','#444e50','#373f42'],g3:['#5c6768','#4e595b','#424c4f','#373f43','#2b3236'],
 tuft:['#93a08f','#788574','#5d685c'],st:['#c4c9c4','#a1a8a5','#7f8786','#5f6767','#3f4647'],lich:['#9fb38a','#748a63'],
 path:['#8b8273','#756c5f','#5f574c','#4a443b','#36312b'],flag:['#adaea6','#90928b','#75786f','#5a5d58','#3e413e'],
 bark:['#8f8b81','#6e6b63','#504e49','#353430'],wood:['#a59a86','#857a68','#685f51','#4c453b','#332e28'],
 iron:['#7d8790','#59626b','#3c434b'],glow:['#e8ffff','#7ff0ff','#3fc6d8','#227f99'],mist:['#c8d1d3','#aab5b8','#8f9a9e'],
 cloth:['#b9c3c6','#8f9a9e','#6a7478','#474f53'],pool:['#9fb1b6','#7f9298','#617479','#47585d']};
const sp=sprs(),MI={},FX=68,FY=139; /* the fog pool the wraith stands in */

function world(){const G=cg();sky(G,C.sky,{lx:80,ly:9,lr:26,la:3.2});stars(G,10,['#c9d2d6','#eef3f2'],16,[80,9,9]);
 moon(G,80,9,6,C.moon,{full:1,cr:[[-2,-1],[1,2],[2,-2]]});
 /* the far moor: a ragged line of dead trees along the horizon, the near rise darker */
 ridge(G,x=>2+vn(x/9,1)*3,C.far,{lit:1});for(let x=3;x<W;x+=7+Math.floor(hs(x,2)*5)){const h=4+Math.floor(hs(x,3)*5),b=MK.zt(1,x)-1;for(let j=0;j<h;j++)px(G,x,b-j,C.far[2]);px(G,x-1,b-h+2,C.far[2]);px(G,x+1,b-h+1,C.far[2]);if(h>6){px(G,x+2,b-h,C.far[2]);px(G,x-2,b-h+1,C.far[2]);}}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:11,ny:7,tint:(x,y,z,col,v,d)=>z===5&&Math.hypot((x-FX)/26,(y-FY)/7)<1?(Math.hypot((x-FX)/26,(y-FY)/7)>.86?C.pool[3]:C.pool[(x+y)%5===0?1:2]):null});
 wall(G,2,C.st,{st:'stone',moss:C.lich});wall(G,4,C.st,{st:'stone',moss:C.lich});
 lane(G,{p:C.path,f:C.flag,st:'flag'});
 /* the top terrace: the old churchyard, headstones leaning in rows, a broken iron fence, a dead tree with a crow's perch */
 deadTree(G,90,55,26,C.bark,{lean:-.15,hollow:1});
 for(const[x,y,k]of[[62,49,0],[69,51,1],[76,48,2],[83,52,0],[41,45,2],[13,40,0],[5,44,1]])grave(G,x,y,C.st,k,C.lich[1]);
 fence(G,58,84,57,C.iron,{broken:1,skip:x=>x>71&&x<75});
 tufts(G,32,52,C.tuft,3);tufts(G,50,44,C.tuft,2);
 /* the middle terrace: a lamp post by the stop, a dead tree, an open grave and its spoil */
 lamp(G,6,95,C.iron,[C.glow[0],C.glow[2]]);deadTree(G,84,96,24,C.bark,{lean:-.2});
 MK.hollow(G,14,79,5,2,['#2b3236','#22282c','#1a1f22','#121518'],[C.path[2],C.path[3]]);for(let i=0;i<6;i++)px(G,20+i,78-(i<3?i>>1:(5-i)>>1),C.path[2-(i%2)]);grave(G,9,76,C.st,2,C.lich[1]);
 grave(G,70,72,C.st,0,C.lich[1]);grave(G,78,74,C.st,1);tufts(G,44,99,C.tuft,3);tufts(G,14,97,C.tuft,2);
 /* the floor: more stones and the fog pool, a broken gate post and a sunk headstone */
 for(const[x,y,k]of[[10,121,0],[6,138,1],[16,152,2],[38,128,0],[88,150,1]])grave(G,x,y,C.st,k,C.lich[1]);
 rock(G,72,152,3.5,2.2,C.st,C.lich[1]);rock(G,40,113,2.4,1.6,C.st);tufts(G,14,132,C.tuft,3);tufts(G,62,156,C.tuft,3);
 return MK.cv(G);}
/* in front of everything: a low bank of fog hugging the pool, so the wraith rises out of it */
function fore(){const G=cg();for(let y=FY-6;y<H;y++)for(let x=46;x<W;x++){const e=Math.hypot((x-FX)/30,(y-FY-3)/7),top=FY-3-Math.sin((x-46)*.31)*1.5-Math.sin(x*.12)*2;if(y<top||e>1.15)continue;const a=1.15-e;if(a<by(x,y)*.6)continue;px(G,x,y,y-top<1.2?C.mist[0]:a>.55?C.mist[1]:C.mist[2]);}return MK.cv(G);}
const sign=signs({post:C.bark,board:C.wood,cloth:C.cloth,
 orn:G=>{rect(G,13,0,1,2,C.iron[1]);rect(G,12,2,3,3,(i,j)=>i===1&&j===1?C.glow[1]:C.iron[1]);},
 born:G=>{px(G,16,3,C.iron[2]);rect(G,15,4,3,3,(i,j)=>i===1&&j===1?C.glow[0]:C.iron[1]);}});
/* the Wraith stands in its own fog (18 Dec): the jar stops its robe on the jar's floor, and a bank of fog rolls in front of that line */
const FB=MK.bank(50,11,C.mist,3),wraith=boss({id:'B_fog',box:[42,38,48,46],at:[44,FY-41],z:139,keep:[[50,45,85,82]],enc:{k:'fade',dur:1.8},lay:['bg','front'],n:71,hx:48,bk:1});
const CROW=[['.kk..','kkkk.','.kkkk','..kk.','..k.k'],['.kk..','kkkk.','.kkkk','..kk.','.k.k.'],['kk...','.kkk.','.kkkk','..kk.','..k.k']];
const WISP=[['..a..','.aba.','.bcb.','.bcb.','..b..'],['.a...','.aba.','.bcb.','.bcb.','..b..'],['...a.','.aba.','.bcb.','.bcb.','..b..']];

MAPS.fog={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,4,.5,0],[2,14,-.35,60],[1,21,.7,30]],C.cloud,sp,'fcl');
  /* the moon's two stars twinkle on whole cycles */
  for(let i=0;i<2;i++)if(Math.floor(t*3+i*5)%11===0){const x=[23,58][i],y=[5,11][i];b.push({k:'tw',x:x-1,y:y-1,w:3,h:3,cv:sp('tw',3,3,G=>grid(['.a.','aba','.a.'],{a:'#8d9aa0',b:'#f4f8f6'},G,0,0))});}
  /* mist banks drift along each terrace behind the signs */
  [[54,40,8,.9,0],[48,96,7,-.7,50],[60,148,9,.5,20],[44,62,6,-.45,80]].forEach(([w,y,h,v,ph],i)=>b.push({k:'mi'+i,x:drift(t,v,w,ph),y,w,h,bk:1,cv:MI[i]||(MI[i]=mist(w,h,C.mist,i+1))}));
  /* the crow on the dead tree: preens, and caws now and then */
  {const f=Math.floor(t*2)%14,fr=f===5||f===6?2:f===11?1:0;b.push({k:'cr'+fr,x:81,y:29,w:5,h:5,cv:sp('cr'+fr,5,5,G=>grid(CROW[fr],{k:'#15191d'},G,0,0))});}
  /* the lamp's lantern flickers */
  {const f=(Math.floor(t*8)*7)%5;if(f<2)b.push({k:'lg'+f,x:6,y:82,w:5,h:6,cv:sp('lg'+f,5,6,G=>{px(G,2,2,C.glow[0]);px(G,2,3,C.glow[f?1:0]);px(G,1,3,C.glow[2]);px(G,3,3,C.glow[2]);})});}
  /* will-o'-wisps bobbing over the graves and the open grave */
  [[24,36,0],[90,62,1.3],[22,72,2.6],[6,112,3.9],[30,138,5.2]].forEach(([x,y,ph],i)=>{const X=Math.round(x+Math.sin(t*.7+ph)*3),Y=Math.round(y+Math.sin(t*1.3+ph*2)*2),fr=Math.floor(t*5+i)%3;b.push({k:'ws'+fr,x:X,y:Y,w:5,h:5,cv:sp('ws'+fr,5,5,G=>grid(WISP[fr],{a:C.glow[3],b:C.glow[1],c:C.glow[0]},G,0,0))});});
  /* the wraith, eyes on the boss stop */
  {const f=wraith.frame(t);if(f){b.push(f);b.push({k:'fbk',x:43,y:FY-6,w:50,h:11,cv:FB,z:141.5,bk:1});}}}};
})();
