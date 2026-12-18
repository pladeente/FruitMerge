/* ---------- The Tide's map (art/maps/tide-map.js, 18 Dec 2026): a storm coast at night, rain over a black sea, a striped lighthouse sweeping its beam, sand dunes held by marram grass behind old sea walls, nets drying on posts, an upturned boat, lobster pots and a jetty running into the surf.
 The sea serpent rises out of the shallows at the boss stop, drawn by its own jar scene (FXS.B_tide) at its true size.
 The tide rolls in and out on a whole 8 s cycle, the beam turns on a whole 6 s turn, rain falls and gulls wheel and wrap off the map: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,crate,drift,zz}=MK;
const C={sky:['#0a1428','#0c1a32','#10203a','#142842','#1a304c','#203854','#28425e','#304c68','#3a5672'],
 cloud:['#2e4060','#24344e','#1c2a40','#141e30'],sea:['#1c3a5e','#163050','#102642','#0c1c34'],foam:['#d8ecf4','#9ac4dc','#5e90b4'],
 g1:['#9a9484','#888274','#767064','#645e54','#524c44'],g2:['#888274','#767064','#645e54','#524c44','#423e38'],g3:['#7e786a','#6c665a','#5a564c','#4a463e','#3a3732'],
 wet:['#4e4c48','#44423e','#3a3834'],stone:['#7e8a94','#66727c','#505a64','#3c444e','#282e36'],path:['#8a7a5e','#76684e','#625640','#4e4434','#3a3228'],
 plank:['#9a7a54','#806446','#664e36','#4c3a28','#32261a'],grass:['#6a8a4a','#56763a','#42602e'],red:['#e03c3c','#b02a2a','#7a1c1c'],white:['#e8eef0','#c0cad0','#8e9aa4'],
 lamp:['#fff6c0','#ffd43b'],beam:['#a8a890','#6e7470'],net:['#4a5a5a','#3a4646'],rope:['#c8a870','#9a7e50'],rain:['#7a9ac0','#5a7aa0'],gull:['#e8eef0','#5a6470'],
 cloth:['#1c7ed6','#1864ab','#104a80','#0a3058']};
const sp=sprs();
/* the striped lighthouse with its lamp room and gallery */
function lighthouse(G,x,y,h){ob(G);for(let j=0;j<h;j++){const w=Math.round(5+(j/h)*3),band=Math.floor(j/4)%2;for(let i=0;i<w;i++){const X=x+i-(w>>1),sh=i===0?0:i>=w-2?2:1;px(G,X,y-j,band?C.red[sh]:C.white[sh]);}}ol(G);
 ob(G);rect(G,x-4,y-h,9,1,C.stone[3]);rect(G,x-2,y-h-4,5,4,(i,j)=>i===0||i===4?C.stone[2]:j===0?C.stone[1]:C.lamp[i===2?0:1]);rect(G,x-3,y-h-5,7,1,C.red[1]);rect(G,x-1,y-h-6,3,1,C.red[2]);px(G,x,y-h-7,C.stone[2]);ol(G);
 ob(G);rect(G,x-1,y-3,2,3,C.plank[3]);ol(G);}
/* an upturned rowboat on the sand */
function boat(G,x,y){ob(G);for(let j=0;j<5;j++){const l=x+Math.round(j*.4)+(j===0?2:0),r=x+15-Math.round(j*.4)-(j===0?2:0);for(let i=l;i<=r;i++)px(G,i,y-4+j,j===0?C.plank[0]:j===4?C.plank[4]:i===l?C.plank[1]:(j%2?C.plank[2]:C.plank[1]));}ol(G);ob(G);rect(G,x+3,y+1,10,1,C.plank[4]);ol(G);}
/* nets strung between two posts, sagging */
function nets(G,x,y,w){ob(G);rect(G,x,y-9,1,10,C.plank[2]);rect(G,x+w,y-9,1,10,C.plank[3]);ol(G);ob(G);for(let i=1;i<w;i++){const s=Math.round(Math.sin(i/w*Math.PI)*2);for(let j=0;j<6;j++)if((i+j)%2===0)px(G,x+i,y-8+s+j,j===0?C.rope[1]:C.net[j%2]);}ol(G);}
/* a lobster pot: a little slatted dome */
function pot(G,x,y){ob(G);for(let j=0;j<4;j++){const w=j===0?3:5;for(let i=0;i<w;i++)px(G,x+i+(w===3?1:0),y-3+j,i%2?C.plank[3]:C.plank[1]);}ol(G);}
/* a rope coil */
function coil(G,x,y){ob(G);for(let i=-3;i<=3;i++){px(G,x+i,y,C.rope[Math.abs(i)%2]);if(Math.abs(i)<3)px(G,x+i,y-1,C.rope[(Math.abs(i)+1)%2]);}ol(G);}
/* the jetty: planks on piles running out over the floor */
function jetty(G,x0,x1,y){ob(G);for(let x=x0;x<=x1;x++){px(G,x,y,C.plank[0]);px(G,x,y+1,x%4===0?C.plank[4]:C.plank[2]);px(G,x,y+2,C.plank[3]);}for(let x=x0+1;x<=x1;x+=5)for(let j=3;j<9;j++)px(G,x,y+j,j<5?C.plank[3]:C.plank[4]);ol(G);}
/* marram grass tufts on the dunes */
function marram(G,x,y){if(mpd(x,y)<3)return;px(G,x,y,C.grass[1]);px(G,x-1,y-1,C.grass[0]);px(G,x+1,y-1,C.grass[2]);px(G,x,y-2,C.grass[0]);px(G,x-2,y-2,C.grass[1]);}
/* the shoreline on the floor: sea where the tide reaches, L in -1..1 */
const shore=(x,y,L)=>{const w=Math.sin(x/6)*1.2+Math.sin(y/5+x/9)*1.1,dx=(x-106)/(45+L*1.5),dy=(y-136)/28;return y>152-L*2+w||dx*dx+dy*dy<1+w*.04;};
function world(){const G=cg();sky(G,C.sky,{pw:1.15,lx:30,ly:16,lr:24,la:1.6});stars(G,8,['#4a6080','#8aa0c0'],10);
 /* the open sea below the horizon */
 ridge(G,x=>5+Math.sin(x/9)*.6,C.sea,{lit:2,dn:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:4,tint:(x,y,z,col,v,d)=>z===5&&shore(x,y,1.4)?C.wet[v>2?2:v>1?1:0]:null});
 wall(G,2,C.stone,{st:'stone',moss:['#4a7a5a','#2e5a44']});wall(G,4,C.stone,{st:'block',moss:['#4a7a5a','#2e5a44']});
 lane(G,{p:C.path,f:C.plank,st:'plank'});
 /* the top terrace: the lighthouse, nets and the boat */
 lighthouse(G,84,53,20);nets(G,64,50,10);boat(G,44,52);coil(G,30,47);for(const[x,y]of[[18,40],[40,42],[70,40],[94,48],[60,52],[12,54]])marram(G,x,y);
 /* the middle terrace: lobster pots, rope, a mooring post, dune grass */
 pot(G,74,96);pot(G,80,97);pot(G,77,92);coil(G,88,98);nets(G,6,82,12);ob(G);rect(G,60,92,2,6,C.plank[2]);ol(G);for(const[x,y]of[[24,76],[44,82],[70,84],[90,80],[54,100],[16,98]])marram(G,x,y);
 /* the floor: the jetty, rocks at the tide line */
 jetty(G,46,66,146);rock(G,8,140,4,3,C.stone,'#3e6a4a');rock(G,16,150,3,2,C.stone,'#3e6a4a');for(const[x,y]of[[6,118],[16,126],[4,154]])marram(G,x,y);
 return MK.cv(G);}
function fore(){const G=cg();rock(G,4,159,5,3,C.stone,'#3e6a4a');return MK.cv(G);}
const sign=signs({post:C.plank,board:C.plank,cloth:C.cloth,
 orn:G=>{for(let i=0;i<4;i++)px(G,12+i,1+(i%2),C.foam[i%2]);},
 born:G=>{px(G,16,3,C.foam[0]);px(G,17,4,C.foam[1]);px(G,16,5,C.foam[0]);}});
/* the serpent rises out of a swell of its own sea (18 Dec): keep only its coils (the jar's moon and water line drop away), and the swell hides where the jar cut it */
const WL=139,ser=boss({id:'B_tide',box:[16,34,82,48],at:[36,108],q:5,keep:[[30,58,98,81]],cut:(X,Y)=>Y>78,mask:(x,y)=>x<65||y>WL,enc:{k:'rise',dur:1.8,clip:()=>WL+1},lay:['back','front'],n:83,hx:48,bk:1});
/* the foam where its neck leaves the sea, 4 frames */
const FM=[];function foamF(k,x0,x1){const key=k+':'+x0+':'+x1;if(FM[key])return FM[key];const G=cg(x1-x0+8,4);for(let x=0;x<x1-x0+8;x++){const e=Math.abs(x-(x1-x0+8)/2)/((x1-x0+8)/2),h=hs(x,k)<.5?1:0;px(G,x,2,C.foam[e>.8?2:e>.5?1:0]);if(e<.85)px(G,x,3,C.foam[(x+k)%3===0?0:1]);if(e<.6&&(x+k)%3!==1||h&&e<.75)px(G,x,1,C.foam[e<.3?0:1]);if(e<.35&&(x*3+k)%5===0)px(G,x,0,C.foam[0]);}return FM[key]=MK.cv(G);}
/* the sea on the floor, 16 cached frames: the tide line swells and falls and the surf rolls in */
const SEA=[],WY=112;
function seaF(k){if(SEA[k])return SEA[k];const L=Math.sin(k/16*Math.PI*2),G=cg(W,H-WY);
 for(let y=WY;y<H;y++)for(let x=0;x<W;x++){if(zz(x,y)!==5||!shore(x,y,L))continue;const e=shore(x,y-1,L)&&shore(x-1,y,L)&&shore(x+1,y,L)?shore(x,y-2,L)&&shore(x-2,y,L)?2:1:0,u=(x*.7+y*2.3+k*1.5)%9;
  px(G,x,y-WY,e===0?C.foam[0]:e===1?C.foam[(x+k)%3===0?0:1]:u<1?C.foam[2]:(y+Math.floor((x+k)/3))%5===0?C.sea[0]:C.sea[1+((y>>2)&1)]);}
 return SEA[k]=MK.cv(G);}
/* the lighthouse beam: 12 cached angles turning once every 6 s */
const BM=[];
function beamF(k){if(BM[k])return BM[k];const G=cg(W,34),a=k/12*Math.PI*2,cx=84,cy=28,lx=Math.cos(a),ly=Math.sin(a);if(ly<.35){for(let r=3;r<90;r++){const hw=1+r*.09*Math.max(.25,Math.abs(ly)+.15);for(let w=-hw;w<=hw;w+=.5){const X=Math.round(cx+lx*r),Y=Math.round(cy-r*.08+w*.5+ly*r*.1);if(Y<0||Y>=34||X<0||X>=W||Y>mT(X)-1)continue;if(by(X,Y)<.6-r/150)px(G,X,Y,r<25?C.beam[0]:C.beam[1]);}}}return BM[k]=MK.cv(G);}
const RN=Array.from({length:40},(_,i)=>[hs(i,1)*(W+20),60+hs(i,2)*20,hs(i,3)]);
const GULL=[['g...g','.g.g.','..d..'],['.....','ggdgg','.....'],['.....','.gdg.','g...g']];
MAPS.tide={world,fore,sign,
 fx(b,t,P,st){
  {const k=Math.floor(t*2)%12;b.push({k:'bm'+k,x:0,y:0,w:W,h:34,bk:1,cv:beamF(k)});}
  clouds(b,t,[[0,2,1.6,0],[1,10,1.2,40],[2,18,2,70]],C.cloud,sp,'tdc');
  /* the tide on the floor */
  {const k=Math.floor(t*2)%16;b.push({k:'sea'+k,x:0,y:WY,w:W,h:H-WY,bk:1,cv:seaF(k)});}
  /* the lamp blinks bright as the beam faces you */
  if(Math.floor(t*2)%12<2)b.push({k:'lb',x:83,y:29,w:3,h:3,bk:1,cv:sp('lb',3,3,G=>{px(G,1,0,'#fff');px(G,0,1,'#fff');px(G,1,1,'#fff');px(G,2,1,'#fff');px(G,1,2,'#fff');})});
  /* rain */
  RN.forEach(([x0,v,s],i)=>{const span=H+10,u=(t*v+s*span)%span,y=Math.round(u-6),x=Math.round(((x0-u*.25)%(W+20)+W+20)%(W+20))-10,k='tr'+(i%2);b.push({k,x,y,w:1,h:3,cv:sp(k,1,3,G=>{px(G,0,0,C.rain[i%2]);px(G,0,1,C.rain[i%2]);px(G,0,2,C.rain[1]);})});});
  /* gulls wheel across and wrap */
  [[5,20,0],[4,38,50],[6,70,25]].forEach(([v,y,ph],i)=>{const x=drift(t,v,5,ph),fr=Math.floor(t*4+i)%3,Y=Math.round(y+Math.sin(t*.8+i*2)*3);b.push({k:'gu'+fr,x,y:Y,w:5,h:3,cv:sp('gu'+fr,5,3,G=>grid(GULL[fr],{g:C.gull[0],d:C.gull[1]},G,0,0))});});
  {const f=ser.frame(t);if(f){b.push(f);const e=MK.ST.ea;if(e>=0){const n=ser.span?ser.span(f):null;const x0=67,x1=80,k=Math.floor(t*6)%4;b.push({k:"tfm"+k,x:x0-4,y:WL-1,w:x1-x0+8,h:4,cv:foamF(k,x0,x1),z:146});}}}}};
})();
