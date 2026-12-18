/* ---------- Bleak Night's map (art/maps/bleak-map.js, 18 Dec 2026): a still black-and-white night, everything drained to grey as in the jar. Low hills under a starless sky, rows of black pines, a frosted field, a bare tree with an empty swing hanging from it, a bench under a dead street lamp, a leaning fence and a lone mailbox.
 The tired moon rises at the boss stop, drawn by its own jar scene (FXS.B_bleak) at its true size, with its pines along the rim.
 Almost nothing moves, as Dee asked: mist creeps by and wraps, two far bats glide on long closed loops, the swing sways a little on a whole 7 s cycle, and the lamp flickers once on a whole 23 s cycle. ---------- */
(function(){const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,signs,boss,rock,fence,drift,mist,deadTree,lamp,grave}=MK;
const C={sky:['#060606','#0a0a0a','#0e0e0e','#121212','#171717','#1c1c1c','#222222','#282828','#2e2e2e'],
 hill:['#3a3a3a','#323232','#2a2a2a','#222222','#1a1a1a'],
 g1:['#5e5e5e','#525252','#464646','#3a3a3a','#2e2e2e'],g2:['#565656','#4a4a4a','#3e3e3e','#323232','#262626'],g3:['#4e4e4e','#424242','#363636','#2a2a2a','#1e1e1e'],
 frost:['#8a8a8a','#727272'],stone:['#7a7a7a','#626262','#4c4c4c','#383838','#242424'],path:['#9a9a9a','#868686','#727272','#5e5e5e','#4a4a4a'],
 pine:['#1a1a1a','#121212','#0a0a0a'],wood:['#5a5a5a','#484848','#383838','#282828','#181818'],iron:['#6a6a6a','#4e4e4e','#363636'],rope:['#9a9a9a','#7e7e7e'],
 mist:['#3a3a3a','#2e2e2e','#262626'],bat:['#4a4a4a','#3a3a3a'],star:['#5a5a5a','#7a7a7a'],glass:['#9a9a9a','#cfcfcf'],cloth:['#6a6a6a','#545454','#404040','#2c2c2c']};
const sp0=sprs(),KB='#0a0a0a',mono=f=>(...a)=>{MK.setK(KB);try{return f(...a);}finally{MK.setK();}},sp=(k,w,h,fn)=>sp0(k,w,h,fn&&mono(fn));
/* a black pine: stacked tiers */
function pine(G,x,y,h){ob(G);rect(G,x,y-2,1,3,C.wood[3]);const T=Math.max(3,Math.round(h/4));for(let k=0;k<T;k++){const ty=y-2-k*(h/T),w=Math.round((T-k)*1.6+1);for(let j=0;j<Math.round(h/T)+1;j++){const ww=Math.round(w*(j+1)/(h/T+1));for(let i=-ww;i<=ww;i++)px(G,x+i,Math.round(ty-(h/T)+j),i===-ww?C.pine[0]:j===0?C.pine[0]:i>0?C.pine[2]:C.pine[1]);}}px(G,x,Math.round(y-2-h-1),C.pine[1]);ol(G);}
/* the bare tree with an empty swing on one branch (swing drawn live) */
function swingTree(G,x,y){deadTree(G,x,y,22,C.wood,{sd:31,lean:-.15});ob(G);rope(G,[[x,y-16,1.1],[x+9,y-19,.8],[x+16,y-18,.6]],C.wood);ol(G);}
/* a park bench */
function bench(G,x,y){ob(G);rect(G,x,y-4,11,1,C.wood[0]);rect(G,x,y-6,11,1,C.wood[1]);rect(G,x,y-3,11,1,C.wood[2]);px(G,x+1,y-2,C.iron[1]);px(G,x+1,y-1,C.iron[2]);px(G,x+9,y-2,C.iron[1]);px(G,x+9,y-1,C.iron[2]);px(G,x,y-5,C.iron[1]);px(G,x+10,y-5,C.iron[1]);ol(G);}
/* a mailbox on a post, flag down */
function mailbox(G,x,y){ob(G);rect(G,x,y-5,1,6,C.wood[2]);rect(G,x-2,y-9,6,4,(i,j)=>j===0?C.iron[0]:i===0?C.iron[0]:j===3?C.iron[2]:C.iron[1]);px(G,x+4,y-7,C.iron[2]);ol(G);}
const world=mono(function(){const G=cg();sky(G,C.sky,{pw:1.3,lx:48,ly:160,lr:60,la:.6});stars(G,5,C.star,14);
 /* two lines of low hills, then a dark pine line along the horizon */
 ridge(G,x=>10+Math.sin(x/16)*2.5+Math.sin(x/5)*.6,C.hill,{lit:1,dn:1});
 ridge(G,x=>4+Math.sin(x/9+2)*1.6,[C.hill[2],C.hill[3],C.hill[3],C.hill[4],C.hill[4]],{lit:1,dn:1});
 for(let x=-2;x<W;x+=3+Math.floor(hs(x,9)*3))pine(G,x,mT(x)+1,6+Math.floor(hs(x,3)*6));
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:11,ny:6,tint:(x,y,z,col,v,d)=>{const n=hs(x,y*3);if(n>.975&&mpd(x,y)>3&&v<3)return C.frost[1];return null;}});
 wall(G,2,C.stone,{st:'stone',moss:[C.frost[1],C.g1[3]]});wall(G,4,C.stone,{st:'brick',moss:[C.frost[1],C.g2[3]]});
 lane(G,{p:C.path,f:C.stone,st:'flag'});
 /* the top terrace: a pine stand, the leaning fence, a mailbox */
 pine(G,8,52,16);pine(G,16,48,12);pine(G,90,50,14);pine(G,84,54,10);fence(G,34,52,46,C.wood,{broken:1,skip:x=>x===41||x===42});mailbox(G,64,48);rock(G,74,52,3,2,C.stone);
 /* the middle terrace: the swing tree, the bench under the dead lamp, old graves of the field */
 swingTree(G,74,98);bench(G,14,96);lamp(G,28,98,C.iron,0);pine(G,92,90,12);pine(G,6,82,10);grave(G,48,96,C.stone,0);rock(G,56,98,3,2,C.stone);
 /* the floor edges: pines framing the moon */
 pine(G,2,132,16);pine(G,94,128,18);pine(G,90,150,12);
 return MK.cv(G);});
const fore=mono(function(){const G=cg();pine(G,4,164,14);pine(G,93,166,16);return MK.cv(G);});
const sign=mono(signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{px(G,13,1,C.glass[0]);px(G,15,2,C.glass[0]);},
 born:G=>{px(G,16,3,C.glass[0]);px(G,17,4,C.glass[1]);px(G,16,5,C.glass[0]);}}));
/* the spiral eyes, repainted on the map frame (19 Dec, Dee: the jar's eyes are spirals, and shrinking the jar art blurred them):
   the jar's own hand-drawn 9 x 9 spiral (BKN), a black ring and white band around it, the sad lid and the slow quarter turns read from the jar's live state */
const SPI=['..kkkkk..','.k.....k.','k..kkk..k','k.k...k.k','k.k.k.k.k','k.k.kk..k','k..k...k.','.k..kkk..','..k......'],SPF=[SPI];
for(let f=1;f<4;f++){const p=SPF[f-1];SPF.push(p.map((_,j)=>p.map((r,i)=>p[8-i][j]).join('')));}
const ER=[12,12,16],EW=[242,242,246],ES=[176,176,186],EL=[200,200,208],EC=[164,164,174];
function eyes(D,w,h,S){const st=S||{},lid=Math.max(0,Math.min(1,st.lid==null?.25:st.lid)),gx=Math.max(-1,Math.min(1,Math.round((st.gx||0)*.6))),gy=Math.max(-1,Math.min(1,Math.round((st.gy||0)*.6))),fr0=Math.floor((st.rot||0)*4),dim=!!st.p2;
 const put=(i,j,c)=>{if(i<0||j<0||i>=w||j>=h)return;const p=(j*w+i)*4;if(!D[p+3])return;D[p]=c[0];D[p+1]=c[1];D[p+2]=c[2];};
 for(const[ci,cj,sx]of[[15,19,-1],[45,19,1]]){const ly=u=>-6.5+lid*9+sx*u*.25;
  for(let dj=-7;dj<=7;dj++)for(let di=-7;di<=7;di++){const r=Math.hypot(di,dj);if(r>6.5)continue;const L=ly(di);
   if(dj<L-1)put(ci+di,cj+dj,EL);else if(dj<L-.0)put(ci+di,cj+dj,dj<L-.5&&r<5?EC:ER);else if(r>5.2)put(ci+di,cj+dj,ER);else put(ci+di,cj+dj,dj<L+1.5?ES:EW);}
  const fr=((sx>0?-fr0:fr0)%4+4)%4,sp=SPF[fr];
  for(let j=0;j<9;j++)for(let i=0;i<9;i++){const ii=sx>0?8-i:i;if(sp[j][ii]!=='k')continue;const di=gx+i-4,dj=gy+j-4;if(Math.hypot(di,dj)>5.2||dj<ly(di))continue;put(ci+di,cj+dj,ER);}}}
const moon=boss({id:'B_bleak',box:[-2,8,100,74],at:[19,2],q:7,post:(D,w,h,S)=>eyes(D,w,h,S),mask:(x,y)=>y>=mT(x),enc:{k:'rise',dur:2.4,clip:x=>mT(x)},lay:['bg0','top'],n:124,hx:48,bk:1});
const MS=mono(mist)(60,8,C.mist,4),BAT=[['b.....b','.b...b.','..bdb..'],['.......','bbbdbbb','.......']];
MAPS.bleak={world,fore,sign,
 fx(b,t,P,st){
  /* mist creeps across the middle and floor, very slowly, and wraps off the map */
  [[.6,70,0],[.45,104,40],[.5,124,20]].forEach(([v,y,ph],i)=>{b.push({k:'bms',x:drift(t,v,60,ph),y,w:60,h:8,bk:1,cv:MS});});
  /* two far bats glide on long closed loops, a wing beat now and then */
  [[96,0],[96,48]].forEach(([P2,ph],i)=>{const a=((t+ph)/P2)*Math.PI*2,x=Math.round(48+Math.cos(a)*38),y=Math.round(18+Math.sin(a*2)*5+i*6),fl=((t*3+i*5)%13)<1.2?Math.floor(t*6)%2:1,kk='bbt'+fl;b.push({k:kk,x:x-3,y,w:7,h:3,bk:1,cv:sp(kk,7,3,G=>grid(BAT[fl],{b:C.bat[0],d:C.bat[1]},G,0,0))});});
  /* the swing sways a little */
  {const a=Math.sin(t/7*Math.PI*2),o=Math.round(a*1.5),kk='bsw'+o;b.push({k:kk,x:83,y:80,w:9,h:12,bk:1,cv:sp(kk,9,12,G=>{for(let j=0;j<10;j++){const X=Math.round(4+o*j/10);px(G,X-2,j,C.rope[1]);px(G,X+2,j,C.rope[1]);}rect(G,2+o,10,5,1,C.wood[0]);rect(G,2+o,11,5,1,C.wood[3]);})});}
  /* the dead lamp flickers once, then goes dark again */
  {const u=t%23;if(u>20&&u<20.5&&Math.floor(u*10)%2===0)b.push({k:'blf',x:29,y:85,w:2,h:2,bk:1,cv:sp('blf',2,2,G=>{px(G,0,0,C.glass[1]);px(G,1,0,C.glass[0]);px(G,0,1,C.glass[0]);px(G,1,1,C.glass[0]);})});}
  b.push(moon.frame(t));}};
})();
