/* ---------- The Kraken's map (art/maps/kraken-map.js, 18 Dec 2026): the deep. The whole road runs along the sea bed under green-blue water, light falling in shafts from the surface, reef walls crusted with coral, kelp swaying, a broken galleon on the top shelf with its mast snapped, an anchor, a sunken chest, sea urchins and shells, and an anglerfish lurking on the middle shelf with its lure.
 The Kraken rises out of the black trench on the floor, drawn by its own jar scene (FXS.B_kraken) at its true size, the biggest thing on any map.
 Kelp and light shafts sway on sines, fish schools and a jellyfish drift and wrap off the map, bubbles rise and wrap: nothing visibly restarts. ---------- */
(function(){const{W,H,hs,by,vn,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,signs,boss,rock,drift,zz}=MK;
const C={sea:['#04121c','#061826','#081e2e','#0a2636','#0c2e40','#10384a','#144254','#1a4e60','#22596a'],
 g1:['#6e8a7e','#5e7a70','#4e6a62','#405a54','#324a46'],g2:['#62807a','#52706a','#44605c','#36504e','#2a4040'],g3:['#4a6866','#3c5858','#2e4a4c','#223c40','#162e34'],
 reef:['#7a7c86','#62646e','#4c4e5a','#383a46','#262834'],coral:['#e8705a','#c4504a','#8e3640'],coral2:['#e8a0c8','#b870a0','#7a4a74'],fan:['#f0c050','#c89838','#8a6a2a'],
 path:['#c8b890','#ae9e78','#928462','#766a50','#5a503e'],shell:['#f0e4d0','#c8b8a0','#8e8070'],wood:['#6a5040','#544032','#3e2e26','#2a2018','#1a140e'],
 sail:['#a8a490','#86826e','#625e50'],kelp:['#5a8a3a','#447030','#305626','#20401c'],urch:['#3a2a4a','#24182e'],gold:['#ffe066','#f0b030','#a87420'],
 iron:['#6a7078','#4e545c','#363a42'],light:['#1c5464','#16485a','#123e50'],bub:['#bfe8f0','#6ab0c4'],fish:['#e8c048','#a88228'],fish2:['#a8d8e0','#5e98a8'],
 jel:['#e0b0e0','#b080c0','#7a5a90'],ang:['#3a3040','#2a2230','#1a1420'],lure:['#e8fff0','#a0f0c8','#40c088'],cloth:['#2f9e8a','#217a6a','#165a4e','#0c3a34']};
const sp=sprs();
/* the broken galleon: a tilted hull with gun ports, a snapped mast, a rag of sail */
function galleon(G,x,y){ob(G);for(let j=0;j<9;j++){const l=x+Math.round(j*1.1)+(j<2?2-j:0),r=x+30-Math.round(j*.6)-(j<1?2:0);for(let i=l;i<=r;i++){const tilt=Math.round((i-x)*.08);const Y=y-9+j+tilt;
  px(G,i,Y,j===0?C.wood[0]:j===8?C.wood[4]:j===3&&(i-x)%5===2?C.wood[4]:(j%3===2?C.wood[3]:i===l?C.wood[1]:C.wood[2]));}}
 /* the stern castle */
 for(let j=0;j<6;j++)for(let i=0;i<7;i++)px(G,x+23+i,y-14+j+2,j===0?C.wood[0]:i===0?C.wood[1]:(i+j)%4===0?C.wood[4]:C.wood[2]);
 /* a hole broken in the side */
 ball(G,x+12,y-5,2.6,2,[C.sea[1],C.sea[1],C.sea[0],C.sea[0],C.sea[0]]);ol(G);
 ob(G);rope(G,[[x+15,y-9,1],[x+19,y-24,.8]],C.wood);rope(G,[[x+19,y-24,.6],[x+24,y-26,.5]],C.wood);ol(G);
 ob(G);for(let j=0;j<9;j++)for(let i=0;i<7-Math.floor(j/2);i++){if(hs(i,j*5)>.86)continue;px(G,x+20+i,y-23+j+Math.round(i*.2),j===0?C.sail[0]:i===0?C.sail[0]:C.sail[(i+j)%3?1:2]);}ol(G);}
/* the anchor half buried */
function anchor(G,x,y){ob(G);rect(G,x,y-10,1,10,C.iron[1]);rect(G,x-2,y-9,5,1,C.iron[0]);px(G,x,y-11,C.iron[0]);px(G,x-1,y-12,C.iron[1]);px(G,x+1,y-12,C.iron[1]);px(G,x,y-13,C.iron[1]);
 for(let i=1;i<=4;i++){px(G,x-i,y-Math.max(0,3-i),C.iron[i<3?1:0]);px(G,x+i,y-Math.max(0,3-i),C.iron[i<3?1:2]);}px(G,x-4,y-3,C.iron[0]);px(G,x+4,y-3,C.iron[2]);ol(G);}
/* the sunken chest, lid ajar */
function chest(G,x,y){ob(G);rect(G,x,y-5,9,6,(i,j)=>j===0?C.wood[0]:i===0||i===8||j===5?C.wood[3]:i===4?C.iron[1]:C.wood[2]);rect(G,x,y-8,9,2,(i,j)=>j===0?C.wood[1]:C.wood[3]);
 for(let i=1;i<8;i++)px(G,x+i,y-6,i%3===0?C.gold[0]:C.gold[1]);px(G,x+4,y-3,C.gold[2]);ol(G);}
/* coral: a branching red tree and a pink cluster and a gold fan */
function coralTree(G,x,y,h,S){ob(G);rope(G,[[x,y,1.2],[x,y-h,.6]],S);rope(G,[[x,y-h*.4,.8],[x-3,y-h*.8,.5]],S);rope(G,[[x,y-h*.55,.8],[x+3,y-h*.95,.5]],S);ol(G);}
function coralBall(G,x,y,S){ob(G);ball(G,x,y-2,3,2.2,[S[0],S[0],S[1],S[2],S[2]]);for(let i=-2;i<=2;i+=2)px(G,x+i,y-4,S[0]);ol(G);}
function fan(G,x,y,r){ob(G);for(let a=-1.3;a<=1.3;a+=.18)for(let k=1;k<=r;k++){const X=Math.round(x+Math.sin(a)*k),Y=Math.round(y-Math.cos(a)*k*.9);if(k===r||(k+Math.round(a*5))%3===0)px(G,X,Y,k===r?C.fan[0]:C.fan[1]);}rect(G,x,y-1,1,2,C.fan[2]);ol(G);}
function urchin(G,x,y){ob(G);ball(G,x,y-1,1.6,1.3,[C.urch[0],C.urch[0],C.urch[1],C.urch[1],C.urch[1]]);for(const[a,b]of[[-3,-1],[3,-1],[0,-4],[-2,-3],[2,-3]])px(G,x+a,y+b,C.urch[0]);ol(G);}
function shell(G,x,y){ob(G);px(G,x,y,C.shell[1]);px(G,x+1,y,C.shell[0]);px(G,x+2,y,C.shell[1]);px(G,x+1,y-1,C.shell[0]);px(G,x,y+1,C.shell[2]);px(G,x+2,y+1,C.shell[2]);ol(G);}
function skull(G,x,y){ob(G);rect(G,x,y-3,4,3,C.shell[1]);px(G,x+1,y-2,C.wood[4]);px(G,x+3,y-2,C.wood[4]);px(G,x+1,y,C.shell[2]);px(G,x+3,y,C.shell[2]);ol(G);}
function barrel(G,x,y){ob(G);rect(G,x,y-5,5,6,(i,j)=>j===1||j===4?C.iron[1]:i===0?C.wood[1]:i===4?C.wood[3]:C.wood[2]);ol(G);}
function world(){const G=cg();
 /* the water: dark at the surface edges, brightest where the light falls in */
 sky(G,C.sea.slice().reverse(),{pw:1,lx:46,ly:-6,lr:40,la:1.4});
 /* faint far reef ridge */
 ridge(G,x=>6+Math.sin(x/11)*1.4+Math.sin(x/4)*.5,[C.reef[3],C.reef[3],C.reef[4],C.reef[4],C.reef[4]],{lit:1,dn:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:5,tint:(x,y,z,col,v,d)=>{if(z!==5)return null;
  /* the trench: the floor darkens to black where the Kraken rises */
  const f=(y-112)/40+Math.abs(x-48)/-90;if(f>.2&&by(x,y)<f-.2)return f>.75?C.sea[0]:f>.5?C.g3[4]:C.g3[3];return null;}});
 wall(G,2,C.reef,{st:'stone',moss:['#c4504a','#e8a0c8']});wall(G,4,C.reef,{st:'block',moss:['#f0c050','#5a8a3a']});
 lane(G,{p:C.path,f:C.shell,st:'sand'});
 /* the top shelf: the galleon, its spilled barrels, coral */
 galleon(G,60,52);barrel(G,54,52);barrel(G,92,50);coralTree(G,12,48,9,C.coral);coralBall(G,22,52,C.coral2);fan(G,40,42,5);urchin(G,30,47);shell(G,70,44);shell(G,8,54);skull(G,48,46);
 /* the middle shelf: the anchor, the chest, coral */
 anchor(G,78,98);chest(G,84,98);coralTree(G,90,92,10,C.coral);coralBall(G,70,100,C.coral2);fan(G,8,92,6);fan(G,52,100,4);urchin(G,16,99);urchin(G,62,84);shell(G,26,80);shell(G,44,96);
 /* the floor edge: a few rocks */
 rock(G,6,124,4,3,C.reef,C.coral[1]);rock(G,90,128,4,3,C.reef,C.fan[1]);coralBall(G,8,118,C.coral);
 return MK.cv(G);}
function fore(){const G=cg();rock(G,3,159,5,3,C.reef,C.coral[1]);rock(G,93,158,4,3,C.reef,C.coral2[1]);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let i=0;i<4;i++)px(G,12+i,1+(i%2),C.coral[i%2]);},
 born:G=>{px(G,16,3,C.shell[0]);px(G,17,4,C.shell[1]);px(G,16,5,C.shell[0]);}});
/* the loop: 22.5 s, where the arms' sway and the skin's ripples come back round to where they started. The camouflage drifts through all four colours once in that time
   (the jar takes 28 s), so the last frame leads into the first with no dissolve of colours */
const KLP=22.5,krk=boss({id:'B_kraken',box:[-2,0,100,82],at:[16,80],enc:{k:'side',from:1,dur:1.7,shake:1,far:MK.swim({y:6,w:22,per:45,dir:-1,col:'#123447'})},q:5,lay:['back','front'],n:135,m:3,tk:1,hx:48,bk:1,
 around:f=>{const p=KRK.paint;KRK.paint=(G,img,q)=>p(G,img,q&&q.cyc!=null&&!q.p2?Object.assign({},q,{cyc:q.t*4/KLP}):q);try{return f();}finally{KRK.paint=p;}}});
/* light shafts from the surface: 8 cached frames, the shafts sway together on a whole 8 s cycle */
const SH=[];
function shaftF(k){if(SH[k])return SH[k];const G=cg(W,34),s=Math.sin(k/8*Math.PI*2);
 for(const[x0,w,sl]of[[14,4,.5],[36,6,.3],[58,3,.42],[76,5,.2]])for(let y=0;y<34;y++){const cx=x0+y*sl+s*(y/12),hw=w*(.6+y/40);for(let x=Math.floor(cx-hw);x<=cx+hw;x++){if(x<0||x>=W||y>=mT(x)-1)continue;const e=Math.abs(x-cx)/hw,f=(1-e)*(1-y/40);if(f>.45)px(G,x,y,C.light[1]);else if(f>.25)px(G,x,y,C.light[2]);else if(by(x,y)<f*2.4)px(G,x,y,C.light[2]);}}
 return SH[k]=MK.cv(G);}
/* kelp: three stalks, 12 cached sway frames on a whole 4 s cycle */
const KL=[[4,100,26],[34,148,22],[94,152,24]],KF=[];
function kelpF(k){if(KF[k])return KF[k];const G=cg(W,H),a=k/12*Math.PI*2;
 for(const[x,y,h]of KL){ob(G);for(let j=0;j<h;j++){const sw=Math.sin(a+j*.22)*(j/h)*3,X=Math.round(x+sw);px(G,X,y-j,C.kelp[j%5===0?0:1]);px(G,X+1,y-j,C.kelp[2]);if(j>3&&j%4===1){const s=(j>>2)%2?1:-1;px(G,X+(s>0?2:-1),y-j,C.kelp[0]);px(G,X+(s>0?3:-2),y-j-1,C.kelp[1]);}}ol(G);}
 return KF[k]=MK.cv(G);}
/* the anglerfish half hidden on the middle shelf; its lure pulses on a whole 3 s cycle and its jaw works slowly */
const ANG=[['...l.....','..l......','..d......','.aaaaa...','aaaaaaab.','aewaaaabb','attttaab.','.aaaaa...'],['...l.....','..l......','..d......','.aaaaa...','aaaaaaab.','aewaaaabb','attttaab.','.atatab..']];
const BUB=Array.from({length:14},(_,i)=>[6+hs(i,4)*84,hs(i,5),.6+hs(i,6)*.8]);
const SCH=[[3,26,0,C.fish],[2.4,66,40,C.fish2]],FISH=['f.ff.','fffef','f.ff.'];
MAPS.kraken={world,fore,sign,
 fx(b,t,P,st){
  {const k=Math.floor(t*2)%8;b.push({k:'ksh'+k,x:0,y:0,w:W,h:34,bk:1,cv:shaftF(k)});}
  {const k=Math.floor(t*3)%12;b.push({k:'kkl'+k,x:0,y:0,w:W,h:H,bk:1,z:150,cv:kelpF(k)});}
  /* the anglerfish, lure glowing */
  {const j=Math.floor(t/4)%2,g=(Math.sin(t/3*Math.PI*2)+1)/2,lc=g>.66?0:g>.33?1:2,kk='ang'+j+lc;b.push({k:kk,x:20,y:86,w:9,h:8,bk:1,cv:sp(kk,9,8,G=>{ob(G);grid(ANG[j],{l:C.lure[lc],d:C.ang[0],a:C.ang[1],b:C.ang[2],e:C.lure[1],w:C.ang[2],t:C.shell[0]},G,0,0);ol(G);})});}
  /* two fish schools swim across and wrap, a jellyfish drifts the other way */
  SCH.forEach(([v,y,ph,S],si)=>{for(let f=0;f<6;f++){const x=drift(t,v,5,ph+f*7+(f%2)*3),Y=Math.round(y+(f%3)*3+Math.sin(t*1.2+f)*1.5),kk='kf'+si;b.push({k:kk,x:x-1,y:Y,w:5,h:3,cv:sp(kk,5,3,G=>grid(FISH,{f:S[0],e:S[1]},G,0,0))});}});
  {const x=W-drift(t,1.2,7,30),bob=Math.sin(t/4*Math.PI*2),y=Math.round(40+bob*3),fr=bob>0?0:1,kk='kj'+fr;b.push({k:kk,x,y,w:7,h:9,cv:sp(kk,7,9,G=>{ob(G);rect(G,1,0,5,1,C.jel[0]);rect(G,0,1,7,2,(i,j)=>j===0?C.jel[0]:C.jel[1]);rect(G,0,3,7,1,C.jel[2]);for(let i=0;i<4;i++)for(let j=0;j<5;j++)if((j+i+fr)%2===0)px(G,1+i*2-(i>1?1:0),4+j,C.jel[j<2?1:2]);ol(G);})});}
  /* bubbles rise from the wreck and the reef and wrap */
  BUB.forEach(([x0,s,v],i)=>{const span=160,u=((t*v*6+s*span)%span),y=Math.round(150-u),x=Math.round(x0+Math.sin(t*1.5+i)*1.2),big=i%3===0,kk=big?'kb1':'kb0';b.push({k:kk,x,y,w:big?3:1,h:big?3:1,cv:sp(kk,big?3:1,big?3:1,G=>{if(big){px(G,1,0,C.bub[1]);px(G,0,1,C.bub[1]);px(G,2,1,C.bub[1]);px(G,1,2,C.bub[1]);px(G,0,0,C.bub[0]);}else px(G,0,0,C.bub[1]);})});});
  b.push(krk.frame(t));}};
})();
