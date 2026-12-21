/* ---------- The Wilt's map (art/maps/wilt-map.js, 18 Dec 2026): a parched badland at noon, a white-hot sky over flat-topped mesas, cracked clay terraces between sandstone walls, a dry well, a bleached skull, dead cactus and a row of sunflowers bowed and burnt.
 The Wilt itself, a vast angry sun, hangs low over the boss stop, drawn by its own jar scene (FXS.B_wilt) at its true size.
 Heat haze shimmers on a whole cycle, tumbleweeds roll and dust devils drift and wrap off the map, vultures circle on closed loops: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,rock,deadTree,drift}=MK;
const C={sky:['#f8e8b0','#f6dc9c','#f2cc84','#eebc70','#e8aa5e','#e09850','#d88848','#cc7a40','#c06c3a'],
 mesa:['#e09060','#b4603a','#8a4428'],mesa2:['#e8aa78','#c88058'],
 g1:['#cc8c5c','#bc7c50','#aa6e46','#94603c','#7c5032'],g2:['#bc7c50','#aa6e46','#94603c','#7c5032','#66422a'],g3:['#b47650','#a26844','#8e5a3a','#784c30','#623e28'],
 crack:'#6a3e24',stone:['#e0b07a','#c8945e','#ac7a4a','#8e6038','#6e4628'],path:['#f6e6c4','#ead6ac','#d8c092','#bea478','#9e865e'],
 bone:['#f4ecd8','#d8ccb0','#a89c80'],cac:['#8a8a5a','#6e6e44','#545432'],bark:['#7a5a3e','#5e442e','#44301e'],
 sun:['#3a2a12','#ffd43b','#e8a020'],petal:['#f2c234','#d8961e','#a86a12'],tw:['#a88a5a','#8a6e44','#6a5232'],vul:['#2a201c','#4a3a32','#c84a3a'],haze:['#fff0c0','#f6e0a8'],
 cloth:['#e8590c','#c44a08','#a03a06','#7a2c04'],wood:['#a07a52','#866440','#6a4e30','#503a22','#36261a']};
const sp=sprs();
/* a flat-topped mesa on the horizon */
function mesa(G,x,w,h,s){for(let i=0;i<w;i++){const X=x+i;if(X<0||X>=W)continue;const e=Math.min(i,w-1-i),top=Math.round(mT(X)-h+Math.max(0,3-e)*1.4);for(let y=top;y<=mT(X);y++)px(G,X,y,y===top?s[0]:(i<w*.3?s[0]:s[1])===s[0]&&(y-top)%4===0?s[2]:i>w*.7?s[2]:s[1]);}}
/* cracked clay: a tint that draws a crack network over the terraces */
const crack=(x,y)=>{const a=vn(x/5,y/3.5),b=vn(x/4+9,y/5+3);return Math.abs(a-.5)<.012||Math.abs(b-.5)<.01;};
/* a dead saguaro, dry and grey */
function cactus(G,x,y,h){ob(G);rect(G,x,y-h,3,h+1,(i,j)=>j===0&&i!==1?null:i===0?C.cac[0]:i===2?C.cac[2]:C.cac[1]);rect(G,x-3,y-h+4,3,2,C.cac[1]);rect(G,x-3,y-h+1,2,3,(i,j)=>i?C.cac[1]:C.cac[0]);rect(G,x+3,y-h+6,2,2,C.cac[2]);rect(G,x+4,y-h+3,2,3,(i,j)=>i?C.cac[2]:C.cac[1]);ol(G);}
/* a bleached steer skull with horns */
function skull(G,x,y){ob(G);grid(['b......b','.b....b.','..bbbb..','.bbbbbb.','.bkbbkb.','..bbbb..','..bccb..','...bb...'],{b:C.bone[0],k:'#3a2a1e',c:C.bone[2]},G,x,y-7);ol(G);}
/* a dry stone well with a broken windlass */
function well(G,x,y){ob(G);rect(G,x,y-5,10,6,(i,j)=>j===0?C.stone[0]:i===0?C.stone[1]:i===9?C.stone[3]:(i+j*2)%4===0?C.stone[3]:C.stone[2]);ol(G);ob(G);rect(G,x+1,y-12,1,7,C.wood[2]);rect(G,x+8,y-12,1,7,C.wood[3]);rect(G,x+1,y-12,8,1,C.wood[1]);px(G,x+5,y-11,C.wood[3]);px(G,x+5,y-10,C.wood[3]);ol(G);ob(G);rect(G,x+1,y-6,8,1,'#2a1a10');ol(G);}
/* a sunflower bowed and burnt by the heat */
function sunflower(G,x,y,h,bow){ob(G);rope(G,[[x,y,.6],[x,y-h*.7,.5],[x+bow,y-h,.5]],['#6a6a3a','#525228','#3a3a1c']);ol(G);ob(G);const hx=x+bow+(bow>0?1:-1),hy=y-h+1;for(let i=-3;i<=3;i++)for(let j=-2;j<=3;j++){const r=Math.hypot(i,j-.5);if(r<3.4)px(G,hx+i,hy+j,r<1.7?(j>0?'#3a2412':'#5a3a1a'):C.petal[r>2.8?2:(i+j+9)%2]);}px(G,x-1,y-Math.round(h*.4),C.cac[1]);px(G,x+1,y-Math.round(h*.5),C.cac[2]);ol(G);}
/* a cow-skull warning post: a plank on a stake */
function post(G,x,y){ob(G);rect(G,x,y-8,1,9,C.wood[3]);rect(G,x-3,y-7,7,3,(i,j)=>j===0?C.wood[0]:C.wood[2]);ol(G);}
function world(){const G=cg();sky(G,C.sky,{pw:.8,lx:48,ly:30,lr:60,la:1});
 mesa(G,-4,22,10,C.mesa);mesa(G,30,16,6,C.mesa2);mesa(G,58,26,12,C.mesa);mesa(G,84,14,5,C.mesa2);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:7,ny:5,tint:(x,y,z,col,v,d)=>crack(x,y)&&mpd(x,y)>3?C.crack:null});
 wall(G,2,C.stone,{st:'block'});wall(G,4,C.stone,{st:'block'});
 lane(G,{p:C.path,f:C.stone,st:'sand'});
 /* the top terrace: dead cactus, the skull, a stake */
 cactus(G,72,52,12);cactus(G,90,48,8);skull(G,8,48);rock(G,60,50,4,2,C.stone);post(G,26,38);
 /* the middle terrace: the dry well, a row of burnt sunflowers, a dead tree */
 well(G,74,96);[[62,98,10,2],[66,99,12,3],[86,96,11,-2],[90,98,9,3]].forEach(a=>sunflower(G,...a));deadTree(G,10,94,20,C.bark,{lean:.15});skull(G,40,100);rock(G,52,80,3,2,C.stone);
 /* the floor */
 cactus(G,8,140,10);rock(G,18,126,3,2,C.stone);
 return MK.cv(G);}
function fore(){const G=cg();rock(G,6,159,5,3,C.stone);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,14,0,C.sun[1]);px(G,13,1,C.sun[1]);px(G,14,1,C.sun[2]);px(G,15,1,C.sun[1]);px(G,14,2,C.sun[1]);},
 born:G=>{px(G,16,3,C.petal[0]);px(G,17,4,C.petal[1]);px(G,16,5,C.petal[0]);}});
const sun=boss({id:'B_wilt',box:[-6,10,112,72],keep:[[20,30,80,78]],at:[17,-2],q:7,mask:(x,y)=>y>=mT(x),enc:{k:'rise',dur:2.4,clip:x=>mT(x)},lay:['bg'],n:56,hx:48,bk:1});
/* heat haze: 8 cached frames of wavering bright lines low over the horizon and each terrace */
const HZ=[];
function hazeF(k){if(HZ[k])return HZ[k];const G=cg(W,12);for(let r=0;r<3;r++)for(let x=0;x<W;x++){const y=Math.round(2+r*4+Math.sin(x/5+k/8*Math.PI*2+r*2)*1.2);if(by(x,y)<.2&&(x+r*3)%4===0)px(G,x,y,C.haze[r%2]);}return HZ[k]=MK.cv(G);}
const TW=[['.tt.','tbbt','tbbt','.tt.'],['.tt.','tbtt','ttbt','.tt.'],['.tt.','ttbt','tbbt','.tt.'],['.tt.','tbbt','tbtt','.tt.']];
const VUL=[['v.....v','vv...vv','.vvhvv.','...r...'],['.......','vvvhvvv','.v...v.','...r...']];
MAPS.wilt={world,fore,sign,
 fx(b,t,P,st){
  {const k=Math.floor(t*4)%8;[[0,22],[0,62],[0,104]].forEach(([x,y],i)=>b.push({k:'hz'+k,x,y,w:W,h:12,bk:1,cv:hazeF((k+i*3)%8)}));}
  /* vultures circling on closed loops high over the stop */
  [[30,16,10,0],[66,10,8,2.1],[50,26,12,4]].forEach(([cx,cy,r,ph],i)=>{const a=t*.5+ph,x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r*.35),fr=Math.floor(t*3+i)%2;b.push({k:'vu'+fr,x,y,w:7,h:4,cv:sp('vu'+fr,7,4,G=>grid(VUL[fr],{v:C.vul[0],h:C.vul[1],r:C.vul[2]},G,0,0))});});
  /* tumbleweeds roll and bounce across each terrace, wrapping off the map */
  [[9,48,0],[7,92,40],[11,134,70]].forEach(([v,y,ph],i)=>{const x=drift(t,v,4,ph),fr=Math.floor(t*v/2)%4,Y=y-Math.abs(Math.round(Math.sin(t*5+i)*2));b.push({k:'tw'+fr,x,y:Y,w:4,h:4,cv:sp('tw'+fr,4,4,G=>grid(TW[fr],{t:C.tw[0],b:C.tw[2]},G,0,0))});});
  /* a dust devil wanders the top terrace and wraps */
  {const x=drift(t,4,5,20),f=Math.floor(t*8)%3;b.push({k:'dd'+f,x,y:36,w:5,h:10,bk:1,cv:sp('dd'+f,5,10,G=>{for(let j=0;j<10;j++){const w=1+Math.floor(j/4),o=Math.round(Math.sin(j*.9+f*2)*1);for(let i=-w;i<=w;i++)if((i+j+f)%2===0)px(G,2+i+o,j,C.path[j%2?1:2]);}})});}
  b.push(sun.frame(t));}};
})();
