/* ---------- Helix's map (art/maps/helix-map.js, 21 Dec 2026): a dead hillside on Mount Ida at dusk. Helice, the willow nymph, nursed the infant Zeus here in the
 Idaean Cave, so the cave's mouth opens in the cliff of the top terrace, with a little altar. The whole slope is grey and dry: dead olive trees, a dry stream bed,
 broken and fallen marble columns, a dry lion's-head spring, cracked earth, and Amalthea's goat (the goat who fed Zeus) on a rock, chewing.
 Only round the boss stop does any life show: green shoots ring the cracked ground where the willow waits.
 Helix rises out of that ground at the boss stop, drawn by her own jar scene (FXS.B_helix) at four sevenths of her jar size (q 7), the way Bleak Night's
 moon is shrunk (q 7): she is as big as the Kraken in her jar and would not fit the map whole. On the map she is still nearly dead (a few buds, her eyes
 half open), her DNA branches turning slowly. Her roots stay in her jar.
 Dust drifts and wraps, willow seeds float across on their fluff and wrap, the goat chews on a whole 2 s cycle and blinks every 5 s: nothing visibly restarts. ---------- */
(function(){const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,sprs,sky,ridge,terraces,wall,lane,signs,boss,rock,drift,deadTree,mist}=MK;
const C={sky:['#2e2c38','#36333f','#3e3a46','#48434e','#534d56','#5e575e','#6a6266','#766d6c','#827870'],
 mtn:['#5a5866','#4c4a58','#3e3c4a','#302e3c','#24222e'],snow:['#d8d4dc','#aaa6b4'],
 g1:['#7a7262','#6a6254','#5a5348','#4a443c','#3c3730'],g2:['#726a5a','#625a4e','#524b42','#433d36','#36312c'],g3:['#6a6254','#5a5348','#4a443c','#3c3730','#2e2a26'],
 stone:['#9a9488','#827c72','#6a645c','#544f48','#3e3a36'],path:['#a89c84','#928670','#7c715e','#665d4e','#504940'],
 marble:['#f0ece4','#d8d2c8','#b8b2a8','#8e8a82','#646058'],olive:['#7a6e62','#625850','#4c443e','#383230','#26221e'],
 crack:'#2a2622',shoot:['#9ad860','#5aa040','#3a7a2a'],goat:['#e8e2d6','#c8c0b2','#9a9284','#5e574e','#2e2a26'],horn:['#a89878','#6e6450'],
 dust:['#9a9284','#7a7266'],seed:['#fff8f0','#d8d4cc','#6a4a2a'],cave:['#141016','#0a080c'],cloth:['#5a8a3a','#467030','#335424','#203a18']};
const sp=sprs(),KO='#140b0e',dk=f=>(...a)=>{MK.setK(KO);try{return f(...a);}finally{MK.setK();}};
/* a marble column, standing (h tall, broken at the top) or fallen (lying w long) */
function column(G,x,y,h,brk){ob(G);for(let j=0;j<h;j++){const cut=j>h-3?Math.round(hs(j,x)*2*brk):0;for(let i=-2;i<=2-cut;i++)px(G,x+i,y-j,i===-2?C.marble[1]:i===2?C.marble[3]:i===0?C.marble[2]:C.marble[0]);}
 rect(G,x-3,y,7,1,C.marble[2]);rect(G,x-3,y+1,7,1,C.marble[3]);if(!brk){rect(G,x-3,y-h,7,1,C.marble[1]);rect(G,x-2,y-h-1,5,1,C.marble[0]);}ol(G);}
function fallen(G,x,y,w){ob(G);rect(G,x,y-3,w,4,(i,j)=>j===0?C.marble[0]:j===3?C.marble[3]:i%5===2?C.marble[2]:C.marble[1]);rect(G,x+w,y-4,2,6,(i,j)=>j===0?C.marble[1]:C.marble[2]);ol(G);}
/* a dead olive: a short gnarled trunk and twisted bare limbs */
function olive(G,x,y,h){deadTree(G,x,y,h,C.olive,{sd:x*3+y,lean:hs(x,y)-.5});}
/* cracked earth: a few dark zigzag splits */
function cracks(G,x,y,n){for(let k=0;k<n;k++){let X=x+Math.round((hs(k,x)-.5)*10),Y=y+Math.round((hs(k,y)-.5)*4);for(let s=0;s<5;s++){if(mpd(X,Y)>3)px(G,X,Y,C.crack);X+=hs(k,s)>.5?1:-1;Y+=s%2;}}}
/* the dry spring: a stone basin with a lion's head on a slab */
function spring(G,x,y){ob(G);rect(G,x,y-10,7,10,(i,j)=>i===0?C.stone[1]:i===6?C.stone[3]:j===0?C.stone[0]:C.stone[2]);ol(G);ob(G);ball(G,x+3,y-6,2,2,C.stone);px(G,x+3,y-5,C.crack);ol(G);
 ob(G);rect(G,x-3,y-2,13,3,(i,j)=>j===0?C.stone[0]:i===0||i===12?C.stone[3]:j===2?C.stone[4]:C.stone[2]);ol(G);rect(G,x-2,y-1,11,1,'#4a443c');}
/* the Idaean Cave: a dark mouth in the cliff, an altar stone in front */
function cave(G,x,y){ob(G);ball(G,x,y-6,13,9,C.stone);ol(G);for(let j=-9;j<=0;j++)for(let i=-6;i<=6;i++){const u=i/6,v=(j+9)/9;if(u*u+(1-v)*(1-v)*.9>1)continue;px(G,x+i,y-1+j,v>.75?C.cave[0]:C.cave[1]);}
 ob(G);rect(G,x-3,y,7,3,(i,j)=>j===0?C.marble[0]:i===0?C.marble[1]:C.marble[2]);ol(G);px(G,x,y-1,'#c8a040');}
const world=dk(function(){const G=cg();
 sky(G,C.sky,{pw:1.1,lx:70,ly:12,lr:20,la:.9});
 /* Mount Ida behind, snow on its crown */
 ridge(G,x=>12+9*Math.exp(-(((x-66)/18)**2))+Math.sin(x/9)*1.4+Math.sin(x/3.5)*.5,C.mtn,{lit:1,dn:1});
 for(let x=54;x<80;x++){const top=Math.round(mT(x)-12-9*Math.exp(-(((x-66)/18)**2))-Math.sin(x/9)*1.4-Math.sin(x/3.5)*.5);for(let j=0;j<3-Math.abs(x-66)/6;j++)px(G,x,top+j,C.snow[j?1:0]);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5,tint:(x,y,z,col,v,d)=>{
  /* round the boss stop the dead grass turns green, ragged, as her roots drink */
  if(z===5){const f=1-Math.hypot((x-48)/26,(y-146)/12);if(f>0&&by(x,y)<f*1.6)return f>.55?C.shoot[1]:C.shoot[2];}
  if(hs(Math.floor(x/2),Math.floor(y/2)*7)>.95&&mpd(x,y)>3)return C.crack;return null;}});
 wall(G,2,C.stone,{st:'block',moss:[C.olive[2],C.stone[3]]});wall(G,4,C.stone,{st:'stone',moss:[C.olive[2],C.shoot[2]]});
 lane(G,{p:C.path,f:C.stone,st:'stone'});
 /* the top terrace: the cave, its altar, dead olives, a column */
 cave(G,72,50);olive(G,10,52,16);olive(G,88,46,12);column(G,58,52,12,1);fallen(G,34,52,10);cracks(G,20,46,3);
 /* the middle terrace: the dry spring, a fallen column, more dead olives, the goat's rock (the goat is drawn in fx) */
 spring(G,78,98);fallen(G,10,98,12);column(G,90,96,16,1);olive(G,62,96,14);rock(G,54,82,5,3,C.stone,C.olive[2]);cracks(G,40,94,4);cracks(G,70,84,2);
 /* the floor: a column still standing either side of her ground, dead shrubs, cracks */
 column(G,8,150,20,0);column(G,90,146,14,1);olive(G,18,124,12);olive(G,82,124,10);cracks(G,30,132,3);cracks(G,66,136,3);rock(G,6,124,4,3,C.stone,C.olive[2]);
 /* fresh green shoots round her stop */
 for(let k=0;k<18;k++){const a=k/18*Math.PI*2,x=Math.round(48+Math.cos(a)*(16+hs(k,2)*8)),y=Math.round(146+Math.sin(a)*(5+hs(k,3)*3));if(mpd(x,y)<3)continue;px(G,x,y,C.shoot[0]);px(G,x,y+1,C.shoot[2]);if(hs(k,5)>.5)px(G,x+1,y,C.shoot[1]);}
 return MK.cv(G);});
const fore=dk(function(){const G=cg();olive(G,2,166,14);rock(G,94,164,4,3,C.stone,C.olive[2]);return MK.cv(G);});
const sign=dk(signs({post:C.olive,board:C.olive,cloth:C.cloth,
 orn:G=>{for(let i=0;i<4;i++)px(G,12+i,1+(i%2),C.shoot[i%2]);},
 born:G=>{px(G,16,3,C.marble[0]);px(G,17,4,C.marble[2]);px(G,16,5,C.marble[0]);}}));
/* Helix at the boss stop: captured from her jar scene at four sevenths size, nearly dead; she rises out of the ground */
const tree=boss({id:'B_helix',box:[-18,-28,136,126],at:[9,83],q:7,lay:['back'],n:72,hx:48,t0:3.6,z:138,lv:()=>({lf:.12,nr:2,ro:[null,null]}),enc:{k:'rise',dur:2.4,clip:()=>146},ol:'#140b0e'});
/* Amalthea's goat on its rock: chews on a whole 2 s cycle, blinks every 5 s */
const GT=[['....hh..','...hgg..','.gggggg.','gggggggf','.g.g..g.','.g.g..g.'],['....hh..','...hgg..','.gggggg.','gggggggf','.g.g..g.','.g..g.g.']];
const SEEDS=Array.from({length:5},(_,i)=>[hs(i,3),20+hs(i,4)*90,.8+hs(i,5)*.8]);
MAPS.helix={world,fore,sign,
 fx(b,t,P,st){
  /* grey dust drifts across the dead slope and wraps */
  for(let k=0;k<8;k++){const x=drift(t,1.2+k%3*.4,1,k*13),y=Math.round(40+hs(k,1)*110+Math.sin(t*.8+k)*2),kk='hxd'+(k%2);b.push({k:kk,x,y,w:1,h:1,bk:1,cv:sp(kk,1,1,G=>px(G,0,0,C.dust[k%2]))});}
  /* the goat: head down chewing, then up; blinks */
  {const ch=Math.floor(t*2)%2,bl=(t%5)>4.8?1:0,kk='hxg'+ch+bl;b.push({k:kk,x:51,y:73,w:9,h:7,bk:1,cv:sp(kk,9,7,dk(G=>{ob(G);const g=GT[ch];for(let j=0;j<g.length;j++)for(let i=0;i<8;i++){const c=g[j][i];if(c==='.')continue;px(G,i,j+1,c==='h'?C.horn[0]:c==='f'?C.goat[1]:j===2?C.goat[0]:C.goat[1]);}
   px(G,6,2,bl?C.goat[2]:C.goat[4]);px(G,7,4+ch,C.goat[2]);ol(G);}))});}
  /* willow seeds float across on their fluff and wrap (they come from her) */
  SEEDS.forEach(([ph,y0,v],i)=>{const x=drift(t,v,3,ph*120),y=Math.round(y0+Math.sin(t*1.3+i)*3),kk='hxs';b.push({k:kk,x,y,w:3,h:3,cv:sp(kk,3,3,G=>{px(G,1,2,C.seed[2]);px(G,0,0,C.seed[0]);px(G,2,0,C.seed[0]);px(G,1,1,C.seed[1]);})});});
  b.push(tree.frame(t));}};
})();
