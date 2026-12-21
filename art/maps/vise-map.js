/* ---------- The Vise's map (art/maps/vise-map.js, 18 Dec 2026): a red-rock canyon at dusk, banded cliffs and hoodoos against a violet and orange sky, a rope bridge over a dry gorge, cliff dwellings with lit doorways cut into the walls, sagebrush and fallen boulders.
 The canyon's two stone faces close in on the boss stop from both sides, drawn by their own jar scene (FXS.B_vise) at their true size.
 Dust streams blow through and wrap, pebbles trickle from the walls, a condor circles, the bridge sways and the doorways flicker, each on a whole cycle: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,drift}=MK;
const C={sky:['#3a1a3a','#4a1e40','#5c2444','#702a46','#863446','#9c4044','#b45042','#c86240','#e0743a'],
 cloud:['#c0604a','#9a4a3a','#74382e','#502822'],far:['#6a2e3a','#5a2434','#4a1c2c'],sun:['#ffd08a','#ffb060'],
 g1:['#b4664a','#a45a40','#924e38','#7e4230','#6a3628'],g2:['#a45a40','#924e38','#7e4230','#6a3628','#562c22'],g3:['#924e38','#7e4230','#6a3628','#562c22','#44221a'],
 band:['#c8784e','#7a3a2a'],stone:['#d08a5e','#b8704a','#9a5a3a','#7a442c','#5a301e'],path:['#e0b48a','#ccA078','#b48a66','#9a7454','#7e5e44'],
 adobe:['#d8a070','#c08a5c','#a07048','#7a5436'],door:['#2a1410','#ffb84a','#c86a1a'],rope:['#c8a870','#9a7e50','#6e5636'],plank:['#a07a52','#7e5e3e','#5e442c'],
 sage:['#9aa87a','#7a8a5e','#5e6e46'],condor:['#1e1418','#3a2a2e','#e8e0d0'],dust:['#e0a070','#c07848'],cloth:['#c92a2a','#a51d1d','#7e1616','#5a0f0f']};
const sp=sprs();
/* far buttes along the horizon */
function buttes(G){for(let x=0;x<W;x++){const b=Math.floor((x+4)/13),seg=(x+4)%13,h=b%2?11:5,e=Math.min(seg,12-seg),top=Math.round(mT(x)-h+(e<2?(2-e)*3:0));for(let y=top;y<=mT(x);y++)px(G,x,y,y===top?C.far[0]:(y-top)%4===1?C.far[2]:C.far[1]);}}
/* a hoodoo: a tall rock spire with a cap stone */
function hoodoo(G,x,y,h){ob(G);for(let j=0;j<h;j++){const w=Math.round(3+Math.sin(j*.7)*1+(j<3?1:0));for(let i=0;i<w;i++)px(G,x+i-(w>>1),y-j,(j>>1)%3===0?C.band[1]:i===0?C.stone[1]:i===w-1?C.stone[4]:C.stone[2]);}ol(G);ob(G);ball(G,x,y-h-1,3,1.6,[C.stone[0],C.stone[1],C.stone[2],C.stone[3]]);ol(G);}
/* a cliff dwelling: two adobe rooms with dark doorways and a ladder */
const DOORS=[];
function dwelling(G,x,y){ob(G);rect(G,x,y-7,9,8,(i,j)=>j===0?C.adobe[0]:i===0?C.adobe[1]:i===8?C.adobe[3]:C.adobe[(i+j)%5===0?2:1]);rect(G,x+9,y-11,7,12,(i,j)=>j===0?C.adobe[0]:i===6?C.adobe[3]:C.adobe[(i*2+j)%7===0?2:1]);ol(G);
 for(const[i,j,w,h]of[[2,-5,3,5],[11,-8,2,3],[11,-3,2,4]]){ob(G);rect(G,x+i,y+j,w,h,C.door[0]);ol(G);DOORS.push([x+i,y+j,w,h]);}
 ob(G);for(let j=0;j<9;j++){px(G,x+17,y-j,C.plank[1]);px(G,x+19,y-j,C.plank[2]);if(j%2===0)px(G,x+18,y-j,C.plank[0]);}ol(G);
 for(let i=0;i<16;i+=3)px(G,x+i,y-8+(i>8?-4:0),C.plank[2]);}
/* sagebrush */
function sage(G,x,y){if(mpd(x,y)<3)return;ob(G);ball(G,x,y-2,3,2,[C.sage[0],C.sage[1],C.sage[2],C.sage[2]]);ol(G);}
/* the rope bridge's two anchor posts; the deck is drawn in fx so it can sway */
const BR=[66,44,92,44];
function world(){const G=cg();sky(G,C.sky,{pw:1,lx:48,ly:28,lr:44,la:1.4});
 buttes(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:12,ny:3,tint:(x,y,z,col,v,d)=>(y+Math.round(Math.sin(x/9)*2))%7===0&&mpd(x,y)>3?C.band[1]:null});
 wall(G,2,C.stone,{st:'block'});wall(G,4,C.stone,{st:'block'});
 lane(G,{p:C.path,f:C.stone,st:'sand'});
 /* the top terrace: a dry gorge spanned by a rope bridge, hoodoos, sage */
 for(let x=BR[0]+2;x<BR[2]-1;x++)for(let y=BR[1]+2;y<BR[1]+10;y++){const e=Math.min(x-BR[0]-2,BR[2]-2-x);if(y-BR[1]-2<e*2)px(G,x,y,y>BR[1]+7?'#2a1418':C.g1[4]);}
 ob(G);rect(G,BR[0],BR[1]-5,1,6,C.plank[1]);rect(G,BR[2],BR[3]-5,1,6,C.plank[2]);ol(G);
 hoodoo(G,10,50,12);hoodoo(G,18,46,8);for(const[x,y]of[[40,48],[60,54],[26,40],[90,52]])sage(G,x,y);rock(G,74,56,4,2,C.stone);
 /* the middle terrace: the cliff dwellings against the wall, sage, boulders */
 dwelling(G,64,98);hoodoo(G,8,96,9);for(const[x,y]of[[20,80],[50,98],[90,82],[44,84]])sage(G,x,y);rock(G,86,98,3,2,C.stone);
 /* the floor */
 sage(G,10,130);rock(G,18,146,3,2,C.stone);
 return MK.cv(G);}
function fore(){const G=cg();rock(G,46,160,6,3,C.stone);return MK.cv(G);}
const sign=signs({post:C.plank,board:['#a07a52','#866440','#6a4e30','#503a22','#36261a'],cloth:C.cloth,
 orn:G=>{rect(G,12,1,2,2,C.stone[1]);rect(G,15,1,2,2,C.stone[3]);px(G,14,1,C.door[1]);},
 born:G=>{px(G,16,3,C.sun[0]);px(G,17,4,C.sun[1]);px(G,16,5,C.sun[0]);}});
/* the two colossi rise out of the canyon floor on either side of the stop (18 Dec, the user's second review): whole heads, their cliffs running on off the bottom of the map */
const jaws=boss({id:'B_vise',box:[-40,0,180,110],at:[-3,102],q:7,enc:{k:'rise',dur:1.8,shake:1,clip:()=>160},lay:['bg'],n:24,hx:48,bk:1});
const CON=[['c.....c','cc...cc','.ccwcc.','...c...'],['.......','ccccccc','.c.w.c.','...c...']];
MAPS.vise={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[0,6,1.2,0],[1,14,1,50],[2,22,1.5,25]],C.cloud,sp,'vic');
  /* the bridge deck sags and sways on a whole 3 s cycle */
  {const s=Math.round(Math.sin(t*Math.PI*2/3)*1),k='br'+s,w=BR[2]-BR[0]+1;b.push({k,x:BR[0],y:BR[1]-5,w,h:10,bk:1,cv:sp(k,w,10,G=>{for(let i=0;i<w;i++){const u=i/(w-1),sg=Math.round(Math.sin(u*Math.PI)*(3+s));px(G,i,2+sg,C.rope[1]);px(G,i,5+sg,i%2?C.plank[0]:C.plank[1]);px(G,i,6+sg,C.plank[2]);if(i%4===0)for(let j=3+sg;j<5+sg;j++)px(G,i,j,C.rope[2]);}})});}
  /* the dwelling doorways glow and flicker with firelight */
  DOORS.forEach(([x,y,w,h],i)=>{const f=(Math.floor(t*6)+i*2)%5;if(i===2)return;const k='dg'+w+h+(f?0:1);b.push({k,x,y,w,h,bk:1,cv:sp(k,w,h,G=>rect(G,0,0,w,h,(a,j)=>j>=h-2?(f?C.door[1]:C.door[2]):(a+j)%2&&f?C.door[2]:C.door[0]))});});
  /* a condor circles high over the canyon on a closed loop */
  {const a=t*.4,x=Math.round(48+Math.cos(a)*26),y=Math.round(14+Math.sin(a)*5),fr=Math.floor(t*2)%4===0?1:0;b.push({k:'cn'+fr,x,y,w:7,h:4,cv:sp('cn'+fr,7,4,G=>grid(CON[fr],{c:C.condor[0],w:C.condor[2]},G,0,0))});}
  /* dust streams blow down the canyon and wrap */
  [[16,36,0],[12,74,30],[20,116,60],[14,136,15]].forEach(([v,y,ph],i)=>{const x=drift(t,v,10,ph),k='ds'+(i%2);b.push({k,x,y:Math.round(y+Math.sin(t+i)*2),w:10,h:3,bk:1,cv:sp(k,10,3,G=>{for(let a=0;a<10;a++)for(let j=0;j<3;j++)if(by(a,j)<(1-Math.abs(a-5)/5)*.5*(j===1?1:.5))px(G,a,j,C.dust[i%2]);})});});
  /* pebbles trickle off the wall lips, each on its own whole cycle */
  [[30,58],[78,62],[56,104],[14,102]].forEach(([x,y],i)=>{const u=(t*.45+i*.31)%1;if(u<.5){const Y=Math.round(y+u*u*36);b.push({k:'pb',x,y:Y,w:1,h:1,cv:sp('pb',1,1,G=>px(G,0,0,C.stone[3]))});}});
  b.push(jaws.frame(t));}};
})();
