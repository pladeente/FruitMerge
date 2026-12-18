/* ---------- Slime Mould's map (art/maps/slime-map.js, 18 Dec 2026): a dank pine forest at night under a sickly green moon. Tall black pines hung with moss, mist lying in the hollows, fallen logs crusted with yellow mould, slime trails glistening beside the path, clumps of glowing mushrooms, ferns, and an old owl watching from a dead branch.
 The mouldy stump waits at the boss stop, drawn by its own jar scene (FXS.B_slime) at its true size. Its thread to the score bar is left off the map.
 The mushrooms pulse on a whole 4 s cycle, fireflies wander on closed loops, mould drips on a whole 3 s cycle, the owl blinks and turns its head on whole cycles and the mist creeps and wraps: nothing visibly restarts. ---------- */
(function(){const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,signs,boss,rock,drift,mist,deadTree,shroom}=MK;
const C={sky:['#060e0c','#08130f','#0a1812','#0c1e16','#10241a','#142a1e','#183022','#1c3626','#223c2a'],
 hill:['#14241c','#101e18','#0c1814','#081410','#06100c'],pine:['#0c1a14','#08140f','#040e0a'],moss:['#5a7a3a','#40602c','#2c4620'],
 g1:['#3e5640','#344a36','#2a3e2e','#203226','#18281e'],g2:['#3a503a','#304430','#263828','#1e2e20','#16241a'],g3:['#34483a','#2a3c30','#203026','#18261e','#101c16'],
 stone:['#5a6a60','#46564c','#36443c','#26322c','#18221e'],path:['#8a8a6a','#747458','#5e5e48','#4a4a3a','#36362c'],wood:['#6a5038','#54402c','#3e3022','#2a2018','#1a140e'],
 mould:['#e8e050','#c8b830','#94882a'],slime:['#b8f060','#78c040','#4a8a30'],cap:['#a0ffd0','#58d8a0'],cap2:['#c8a0ff','#8a68d8'],stem:['#d8e0c8'],
 fern:['#4a7a3a','#36602c','#244420'],fly:['#f0ff90','#c0e060'],owl:['#8a7058','#6a5440','#4a3a2c','#e8c040'],mist:['#2c4034','#24382c','#1e3026'],moonc:['#6a8a48','#e8ffb0','#c4e088','#94b464'],
 cloth:['#5c940d','#4a780a','#365a08','#223c04']};
const sp0=sprs(),KB='#06120c',dk=f=>(...a)=>{MK.setK(KB);try{return f(...a);}finally{MK.setK();}},sp=(k,w,h,fn)=>sp0(k,w,h,fn&&dk(fn));
/* a tall pine with moss hanging off its tiers */
function pine(G,x,y,h,mo=1){ob(G);rect(G,x,y-3,1,4,C.wood[3]);const T=Math.max(3,Math.round(h/4)),th=h/T;for(let k=0;k<T;k++){const ty=y-3-k*th,w=Math.round((T-k)*1.7+1);for(let j=0;j<=Math.round(th);j++){const ww=Math.round(w*(j+1)/(th+1));for(let i=-ww;i<=ww;i++)px(G,x+i,Math.round(ty-th+j),j===Math.round(th)&&i<0?C.pine[0]:i<-ww/2?C.pine[0]:i>0?C.pine[2]:C.pine[1]);}
  if(mo)for(let i=-w;i<=w;i+=3)if(hs(i+x,k)>.5){const L=1+Math.floor(hs(k,i+x)*3);for(let q=0;q<L;q++)px(G,x+i,Math.round(ty+1+q),C.moss[q===0?1:2]);}}px(G,x,Math.round(y-3-h-1),C.pine[1]);ol(G);}
/* a fallen log crusted with mould */
function log(G,x,y,w){ob(G);rect(G,x,y-3,w,4,(i,j)=>j===0?C.wood[1]:j===3?C.wood[4]:i===0?C.wood[1]:(i+j*3)%7===0?C.wood[4]:C.wood[2]);rect(G,x+w-1,y-3,1,4,(i,j)=>j===0||j===3?C.wood[2]:C.wood[0]);px(G,x+w-1,y-2,C.wood[3]);
 for(let i=1;i<w-1;i++)if(hs(i,x)>.45){px(G,x+i,y-3,C.mould[hs(x,i)>.5?0:1]);if(hs(i,y)>.6)px(G,x+i,y-4,C.mould[1]);if(hs(y,i)>.7)px(G,x+i,y-2,C.mould[2]);}ol(G);}
/* a fern */
function fern(G,x,y){if(mpd(x,y)<3)return;for(const[a,b,c]of[[0,-3,0],[-1,-2,1],[1,-2,1],[-2,-1,2],[2,-1,2],[-3,0,2],[3,0,2],[0,-2,1],[0,-1,1]])px(G,x+a,y+b,C.fern[c]);}
/* a slime trail beside the path */
function trail(G,pts){for(let k=0;k<pts.length-1;k++){const[a,b]=pts[k],[c,d]=pts[k+1],n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let i=0;i<=n;i++){const X=Math.round(a+(c-a)*i/n),Y=Math.round(b+(d-b)*i/n);px(G,X,Y,i%5===0?C.slime[0]:C.slime[2]);if(i%3===0)px(G,X,Y+1,C.slime[2]);}}}
/* a mould patch on the ground */
function patch(G,x,y,r){for(let i=-r;i<=r;i++)for(let j=-1;j<=1;j++){if(Math.abs(i)/r+Math.abs(j)/1.5>1||hs(i+x,j+y)<.25||mpd(x+i,y+j)<3)continue;px(G,x+i,y+j,C.mould[(i+j)%3===0?0:Math.abs(i)>r/2?2:1]);}}
const world=dk(function(){const G=cg();sky(G,C.sky,{pw:1.2,lx:22,ly:9,lr:26,la:1.5});stars(G,5,['#3a5a40','#6a8a60'],10);
 moon(G,22,9,7,C.moonc,{full:1,cr:[[-2,-1],[2,2],[1,-3]]});
 ridge(G,x=>9+Math.sin(x/12+1)*2+Math.sin(x/4)*.5,C.hill,{lit:1,dn:1});
 /* a dense pine line on the horizon */
 for(let x=-2;x<W;x+=2+Math.floor(hs(x,7)*3))pine(G,x,mT(x)+1,8+Math.floor(hs(x,2)*10),0);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:10,ny:6,tint:(x,y,z,col,v,d)=>{const n=hs(Math.floor(x/2),Math.floor(y/2)*5);if(n>.95&&mpd(x,y)>3)return C.moss[2];return null;}});
 wall(G,2,C.stone,{st:'stone',moss:[C.moss[0],C.mould[2]]});wall(G,4,C.stone,{st:'stone',moss:[C.slime[2],C.moss[1]]});
 lane(G,{p:C.path,f:C.stone,st:'none'});
 /* slime trails creep along beside the path */
 trail(G,[[60,36],[56,40],[50,43],[42,46]]);trail(G,[[28,60],[36,61],[44,62]]);trail(G,[[66,72],[64,78],[60,83]]);trail(G,[[34,99],[32,104],[32,112]]);
 /* the top terrace: pines, a log, ferns, mould */
 pine(G,6,54,20);pine(G,90,52,22);pine(G,80,48,14);log(G,64,52,14);patch(G,70,46,4);for(const[x,y]of[[18,50],[30,44],[46,52],[74,44],[56,48]])fern(G,x,y);
 /* the middle terrace: the owl's dead tree, a log, ferns */
 deadTree(G,80,98,24,C.wood,{sd:13,lean:.1});pine(G,4,96,18);log(G,14,96,12);patch(G,50,96,5);patch(G,26,84,3);for(const[x,y]of[[40,80],[66,90],[60,100],[22,92],[94,92]])fern(G,x,y);
 /* the floor edges */
 pine(G,8,140,22);pine(G,92,134,20);log(G,74,154,14);patch(G,20,124,4);for(const[x,y]of[[16,150],[88,150],[28,138],[6,118]])fern(G,x,y);rock(G,86,116,4,3,C.stone,C.moss[1]);
 return MK.cv(G);});
const fore=dk(function(){const G=cg();pine(G,2,166,20);pine(G,95,168,18);return MK.cv(G);});
const sign=dk(signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let i=0;i<4;i++)px(G,12+i,1+(i%2),C.mould[i%2]);},
 born:G=>{px(G,16,3,C.slime[0]);px(G,17,4,C.slime[1]);px(G,16,5,C.slime[0]);}}));
const stump=boss({id:'B_slime',box:[54,40,50,44],keep:[[64,50,92,76]],at:[44,101],lay:['back'],n:47,hx:48,lv:()=>({pg:.6})});
/* glowing mushroom clumps: each clump is drawn twice, the pulse picks one */
const SH=[[30,52,0],[58,99,1],[12,100,0],[86,148,1],[24,150,0],[90,100,1]];
function clump(k,g){return sp('sm'+k+g,7,5,G=>{const S=k?C.cap2:C.cap;const cap=g?[S[0],S[0]]:[S[1],S[1]];shroom(G,1,4,cap,C.stem,3);shroom(G,4,4,cap,C.stem,4);shroom(G,6,4,cap,C.stem,2);});}
const FLY=Array.from({length:10},(_,i)=>[8+hs(i,3)*80,40+hs(i,4)*110,hs(i,5)*6,4+hs(i,6)*6]);
const MS=dk(mist)(60,8,C.mist,7);
MAPS.slime={world,fore,sign,
 fx(b,t,P,st){
  [[.5,58,0],[.4,104,30],[.55,150,15]].forEach(([v,y,ph])=>b.push({k:'sms',x:drift(t,v,60,ph),y,w:60,h:8,bk:1,cv:MS}));
  /* the mushrooms pulse, each clump a little out of step */
  SH.forEach(([x,y,k],i)=>{const g=Math.sin((t/4+i/6)*Math.PI*2)>0?1:0;b.push({k:'sm'+k+g,x:x-3,y:y-5,w:7,h:5,bk:1,cv:clump(k,g)});});
  /* mould drips from the top log, a whole 3 s cycle */
  {const u=(t%3)/3;const y=Math.round(50+u*u*7);b.push({k:'smd',x:70,y,w:1,h:2,bk:1,cv:sp('smd',1,2,G=>{px(G,0,0,C.mould[1]);px(G,0,1,C.mould[0]);})});}
  /* the owl on its branch: turns its head on a 10 s cycle and blinks every 4 s */
  {const bl=(t%4)>3.8?1:0,hd=Math.sin(t/10*Math.PI*2)>.5?1:Math.sin(t/10*Math.PI*2)<-.5?-1:0,kk='sow'+bl+hd;
   b.push({k:kk,x:83,y:73,w:7,h:9,bk:1,cv:sp(kk,7,9,G=>{ob(G);rect(G,1,2,5,6,(i,j)=>j>3&&i>0&&i<4?C.owl[0]:i===0?C.owl[1]:C.owl[2]);rect(G,1,0,5,3,(i,j)=>i===2&&j===2?C.owl[0]:C.owl[1]);px(G,1,-0,C.owl[2]);px(G,5,0,C.owl[2]);
    const ex=1+hd;if(bl){px(G,ex+0,1,C.owl[2]);px(G,ex+2,1,C.owl[2]);}else{px(G,Math.max(1,ex),1,C.owl[3]);px(G,Math.min(5,ex+2),1,C.owl[3]);}px(G,2,8,C.owl[3]);px(G,4,8,C.owl[3]);ol(G);})});}
  /* fireflies wander on closed loops and blink */
  FLY.forEach(([x0,y0,ph,r],i)=>{const a=t/(5+i%3)*Math.PI*2+ph,x=Math.round(x0+Math.cos(a)*r),y=Math.round(y0+Math.sin(a*2)*r*.5),on=Math.sin(t*1.7+ph*3)>-.2;if(!on)return;const kk='sff'+(i%2);b.push({k:kk,x,y,w:1,h:1,cv:sp(kk,1,1,G=>px(G,0,0,C.fly[i%2]))});});
  b.push(stump.frame(t));}};
})();
