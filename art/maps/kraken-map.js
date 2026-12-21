/* ---------- The Kraken's map (art/maps/kraken-map.js, 18 Dec 2026): the deep. The whole road runs along the sea bed under green-blue water, light falling in shafts from the surface, reef walls crusted with coral, kelp swaying, a broken galleon on the top shelf with its mast snapped, an anchor, a sunken chest, sea urchins and shells, and an anglerfish lurking on the middle shelf with its lure.
 The Kraken rises out of the black trench on the floor, drawn by its own jar scene (FXS.B_kraken) at its true size, the biggest thing on any map.
 Kelp and light shafts sway on sines, fish schools and a jellyfish drift and wrap off the map, bubbles rise and wrap: nothing visibly restarts. ---------- */
(function(){const{W,H,hs,by,vn,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,signs,boss,rock,drift,zz,own}=MK;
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
/* The Kraken, drawn for the map (18 Dec, second pass) in its jar's palette and design: the egg mantle running coral into violet, the broad violet head,
   two yellow eyes under heavy lids with slit pupils, and eight arms with rows of pale suckers (two curling up, two hanging long, two spreading, two small in front).
   Nothing is cut from the jar, so every arm ends in its own tip. Its arms sway on one 4 s cycle (24 cached frames) and it blinks once a cycle.
   Before the boss stop it is only a dark squid shape jetting across the far water. At the stop it jets in from the right in three strokes, arms trailing,
   stops in a burst of its own ink, and the ink clears on it rearing up over the player. */
const KP={r:['#f28a68','#cc4a3e','#962432','#5a1222','#2a0814'],p:['#cc94e0','#9a58c0','#683092','#3e1a60','#1e0c34'],su:'#f2dccc',e:['#fff09a','#e8b830','#a8700e','#4a2806'],o:'#0e0718',ink:['#1e0c34','#140a24','#0a0612']};
const KW=86,KH=64,KX=43,KPER=4,TAU=Math.PI*2;
/* arm shapes for the left side (the right mirrors them): bend th(s)=a0+k0*s+k1*s*s, swaying more toward the tip */
const KARM=[{l:0,bx:KX-10,by:39,L:29,r:2.3,a0:Math.PI-.15,k0:-.126,k1:.00282,ph:0,sw:.22},
 {l:0,bx:KX-9,by:31,L:27,r:2.1,a0:Math.PI+.25,k0:.02,k1:.0041,ph:1.3,sw:.28},
 {l:1,bx:KX-7,by:40,L:19,r:1.9,a0:2.5,k0:0,k1:.0058,ph:2.4,sw:.3},
 {l:1,bx:KX-3,by:41,L:10,r:1.4,a0:1.75,k0:0,k1:.0142,ph:3.1,sw:.35}];
function kArm(G,P,r0,S1,S2,sil,col){ob(G);const id=G.n,n=P.length,cut=Math.floor(n*.62),R=i=>Math.max(sil?.72:.55,r0*(1-.78*i/(n-1)));
 const seg=(a,b,S)=>rope(G,P.slice(a,b+1).map((p,j)=>[p[0],p[1],R(a+j)]),S,col?{f:()=>col}:{});seg(0,cut,S1);seg(cut,n-1,S2);
 if(!sil){for(let i=2;i<n-2;i+=2){const[x0,y0]=P[i-1],[x1,y1]=P[i+1],dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1,[ax,ay]=P[i-2],[bx2,by2]=P[i+2],cr=(x1-ax)*(by2-y1)-(y1-ay)*(bx2-x1),sg=cr>=0?1:-1,
   nx=-dy/d*sg,ny=dx/d*sg,r=R(i),X=Math.round(P[i][0]+nx*(r-.3)),Y=Math.round(P[i][1]+ny*(r-.3));if(own(G,X,Y,id)&&r>.9)px(G,X,Y,KP.su);}
  ol(G);}}
function kPts(A,sd,ph){const N=Math.ceil(A.L/1.1),ds=A.L/N,P=[];let x=A.bx,y=A.by;for(let i=0;i<=N;i++){const s=i*ds;P.push([sd>0?2*KX-x:x,y]);
  const th=A.a0+A.k0*s+A.k1*s*s+A.sw*Math.sin(ph+A.ph+(sd>0?1.9:0)-s*.2)*(s/A.L)*2;x+=Math.cos(th)*ds;y+=Math.sin(th)*ds;}return P;}
function kBody(G,cx,my,hy,mrx,mry,hrx,hry,sil,col){ob(G);
 for(let y=Math.floor(my-mry);y<=Math.ceil(my+mry);y++)for(let x=Math.floor(cx-mrx-2);x<=Math.ceil(cx+mrx+2);x++){const v=(y+.5-(my-mry))/(2*mry),rx=mrx*(.82+.22*v),u=(x+.5-cx)/rx,w=(y+.5-my)/mry,d=u*u+w*w;if(d>1.02)continue;
  if(sil){px(G,x,y,col);continue;}const L=(u*-.45+w*-.5)*.8+(1-d)*.35+.12+by(x,y)*.22-.11,k=L>.74?0:L>.42?1:L>.05?2:L>-.35?3:4,red=v<.4||(v<.52&&by(x,y)>(v-.4)/.12);
  px(G,x,y,(red?KP.r:KP.p)[k]);if(!red||hs(x,y)<.94)continue;px(G,x,y,KP.r[Math.min(4,k+1)]);}
 if(sil){for(let y=Math.floor(hy-hry);y<=hy+hry;y++)for(let x=Math.floor(cx-hrx);x<=cx+hrx;x++){const u=(x+.5-cx)/hrx,w=(y+.5-hy)/hry;if(u*u+w*w<=1.02)px(G,x,y,col);}return;}
 ball(G,cx,hy,hrx,hry,KP.p);}
function kEye(G,cx,cy,rx,ry,blink,look){ball(G,cx,cy,rx+1.6,ry+1.3,[KP.p[2],KP.p[2],KP.p[3],KP.p[3],KP.p[4]],{hl:0});
 for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const u=(x+.5-cx)/rx,w=(y+.5-cy)/ry,d=u*u+w*w;if(d>1.02)continue;
  const lid=blink?w<.75:w<-.2;if(lid){px(G,x,y,w>(blink?.45:-.5)?KP.p[3]:KP.p[1]);continue;}px(G,x,y,d>.6?KP.e[2]:u<-.2&&w<.3?KP.e[0]:KP.e[1]);}
 if(!blink){const Y=Math.round(cy+ry*.45),X=Math.round(cx+look);for(let i=-2;i<=1;i++)px(G,X+i,Y,i===-2||i===1?KP.e[3]:KP.o);px(G,Math.round(cx-rx*.5),Math.round(cy+ry*.05),'#ffffff');}}
/* the Kraken at rest: arms sway, eyes look down at the player and blink */
function kIdle(ph,blink){MK.setK(KP.o);try{const G=cg(KW,KH);
 for(const A of KARM.filter(a=>!a.l))for(const sd of[-1,1])kArm(G,kPts(A,sd,ph),A.r,KP.r.slice(0,4),KP.p.slice(1,5));
 kBody(G,KX,17,34,11.5,14.5,15,8.8);kEye(G,KX-7.5,34,3.6,3,blink,-.5);kEye(G,KX+7.5,34,3.6,3,blink,.5);ol(G);
 for(const A of KARM.filter(a=>a.l))for(const sd of[-1,1])kArm(G,kPts(A,sd,ph),A.r,A.bx>KX-5?KP.p.slice(0,4):KP.r.slice(0,4),KP.p.slice(1,5));
 return MK.cv(G);}finally{MK.setK();}}
/* the Kraken jetting left: mantle first, head and eye behind it, the eight arms trailing right; open spreads them for a stroke, 0 bunches them for the jet */
const SW_W=70,SW_H=44;
function kSwim(S,open,wv,sil,col){MK.setK(KP.o);try{const w=Math.ceil(SW_W*S)+2,h=Math.ceil(SW_H*S)+2,G=cg(w,h),cy=h/2;
 for(let i=0;i<8;i++){const L=(27+(i%3)*2.5)*S,N=Math.max(4,Math.ceil(L/1.1)),ds=L/N,P=[];let x=35*S,y=cy+(i-3.5)*1.4*S;
  for(let j=0;j<=N;j++){P.push([x,y]);const s=j*ds/S,th=(i-3.5)*(.07+.17*open)+.22*Math.sin(wv+i*.9-s*.3)*(s/27)+(s>20?(i<4?-1:1)*(s-20)*.03:0);x+=Math.cos(th)*ds;y+=Math.sin(th)*ds;}
  if(i%2===0)kArm(G,P,2.6*S,KP.r.slice(0,4),KP.p.slice(1,5),sil,col);}
 if(sil){ob(G);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=(x+.5-17*S)/(13*S),v=(y+.5-cy)/(8.5*S),u2=(x+.5-29*S)/(7*S),v2=(y+.5-cy)/(7.5*S);if(u*u+v*v<=1||u2*u2+v2*v2<=1)px(G,x,y,col);}}
 else{ob(G);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u0=(x+.5-17*S)/(13*S),v0=(y+.5-cy)/(8.5*S),rx=1-.18*Math.max(0,-u0),u=u0/rx,d=u*u+v0*v0;if(d>1.02)continue;
   const L=(u*-.3+v0*-.6)*.8+(1-d)*.35+.12+by(x,y)*.22-.11,k=L>.74?0:L>.42?1:L>.05?2:L>-.35?3:4,hh=(x+.5)/(30*S),red=hh<.45||(hh<.58&&by(x,y)>(hh-.45)/.13);px(G,x,y,(red?KP.r:KP.p)[k]);}
  ball(G,29*S,cy,7*S,7.5*S,KP.p);kEye(G,27.5*S,cy-1.5*S,3*S,2.5*S,0,-.8*S);ol(G);}
 for(let i=1;i<8;i+=2){const L=(27+(i%3)*2.5)*S,N=Math.max(4,Math.ceil(L/1.1)),ds=L/N,P=[];let x=34*S,y=cy+(i-3.5)*1.4*S;
  for(let j=0;j<=N;j++){P.push([x,y]);const s=j*ds/S,th=(i-3.5)*(.07+.17*open)+.22*Math.sin(wv+i*.9-s*.3)*(s/27)+(s>20?(i<4?-1:1)*(s-20)*.03:0);x+=Math.cos(th)*ds;y+=Math.sin(th)*ds;}
  kArm(G,P,2.6*S,KP.r.slice(0,4),KP.p.slice(1,5),sil,col);}
 return MK.cv(G);}finally{MK.setK();}}
const KC={};const kc=(k,f)=>KC[k]||(KC[k]=f());
/* one jet stroke over f in 0..1: the arms open while it coasts, then snap shut and it surges */
const kOpen=f=>f<.45?f/.45:Math.max(0,1-(f-.45)/.18),kMove=f=>f<.45?.1*f/.45:.1+.9*(1-Math.pow(1-(f-.45)/.55,2.2));
/* far off: a dark squid shape crossing the open water above the reef, one stroke a second, 34 strokes a crossing, so it wraps unseen */
function kFar(t){const S=.3,per=34,span=W+30,k=Math.floor(t),f=t-k,p=(((k%per)+kMove(f))/per)%1,op=Math.round(kOpen(f)*4)/4,wv=Math.floor(f*6)/6*TAU;
 const cv=kc('far'+op+'|'+Math.round(wv*10),()=>kSwim(S,op,wv,1,'#06141e'));return{k:'kfar'+op+'|'+Math.round(wv*10),x:Math.round(W+6-p*span),y:Math.round(6+Math.sin(t/per*TAU*2)*2),w:cv.width,h:cv.height,cv,bk:1};}
const KIX=48-KX,KIY=151-KH,KDUR=2.1;
/* the far shape fades out over KFD s once the player reaches the stop; the entrance waits KED s so the two never overlap */
const KFD=.8,KED=1;
function kDis(c,lv){const q=document.createElement('canvas');q.width=c.width;q.height=c.height;const g=q.getContext('2d');g.drawImage(c,0,0);const im=g.getImageData(0,0,q.width,q.height),D=im.data;
 for(let y=0;y<q.height;y++)for(let x=0;x<q.width;x++)if(by(x,y)<lv)D[(y*q.width+x)*4+3]=0;g.putImageData(im,0,0);return q;}
function kEnc(b,ea,t){const sx0=W+2,sx1=48-Math.round(29),sy=KIY+30-SW_H/2;
 if(ea<KDUR){const st=Math.min(2,Math.floor(ea/.7)),f=ea/.7-st,op=Math.round(kOpen(f)*4)/4,wv=Math.floor(ea*10)/10*TAU*1.6,q=(st+kMove(f))/3,x=Math.round(sx0+(sx1-sx0)*q),y=Math.round(sy+Math.sin(ea*3)*2);
  const key='ksw'+op+'|'+Math.round(wv*10)%63,cv=kc(key,()=>kSwim(1,op,wv,0));b.push({k:key,x,y,w:cv.width,h:cv.height,cv,z:146});
  for(let i=0;i<9;i++){const a=(ea*1.8+i/9)%1,bx2=x+46+i*3+Math.round(Math.sin(i*2.3+ea*4)*2),by2=Math.round(y+SW_H/2-a*14+(i%3)*2-2);if(bx2<W)b.push({k:'kb0',x:bx2,y:by2,w:1,h:1,cv:bub1,z:146.1});}}
 const ri=ea-KDUR;if(ri>=-.15){const ph=((t%KPER)+KPER)%KPER/KPER*TAU,fr=Math.floor(ph/TAU*24)%24,bl=fr===21||fr===22?1:0,key='kid'+fr+'b'+bl,cv=kc(key,()=>kIdle(fr/24*TAU,bl)),sh=ri>.15&&ri<.55?((Math.floor(ri*24)%2)?1:-1):0;
  if(ri>.12)b.push({k:key,x:KIX+sh,y:KIY,w:KW,h:KH,cv,z:146});
  if(ri<.75){const u=(ri+.15)/.9,key2='kink'+Math.floor(u*12),c2=kc(key2,()=>kInk(u));b.push({k:key2,x:44-31,y:KIY+2,w:62,h:56,cv:c2,z:146.2});}}}
/* the ink burst: dark violet puffs that swell, then thin out in a dither and are gone */
function kInk(u){const G=cg(62,56);const R=15+u*16,keep=u<.35?1:1-(u-.35)/.65;for(let k=0;k<9;k++){const a=k/9*TAU+.4,d=k?R*.55:0,cx=31+Math.cos(a)*d,cy=30+Math.sin(a)*d*.8,r=R*(k?.5:.7);
  for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){const dd=Math.hypot(x+.5-cx,y+.5-cy)/r;if(dd>1||by(x,y)>=keep*(1.15-dd*.5))continue;px(G,x,y,KP.ink[dd<.45?2:dd<.8?1:0]);}}return MK.cv(G);}
const bub1=(()=>{const G=cg(1,1);px(G,0,0,'#bfe8f0');return MK.cv(G);})();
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
 fx(b,t,P,st){const ea=MK.ST.ea;
  {const k=Math.floor(t*2)%8;b.push({k:'ksh'+k,x:0,y:0,w:W,h:34,bk:1,cv:shaftF(k)});}
  /* at the stop the far shape dissolves in a dither first (KFD s), and only then does the Kraken come in */
  if(!(ea>=0))b.push(kFar(t));else if(ea<KFD){const f=kFar(t),lv=Math.floor(ea/KFD*6+1)/7,key=f.k+'|d'+lv;f.cv=kc(key,()=>kDis(f.cv,lv));f.k=key;b.push(f);}
  {const k=Math.floor(t*3)%12;b.push({k:'kkl'+k,x:0,y:0,w:W,h:H,bk:1,z:150,cv:kelpF(k)});}
  /* the anglerfish, lure glowing */
  {const j=Math.floor(t/4)%2,g=(Math.sin(t/3*Math.PI*2)+1)/2,lc=g>.66?0:g>.33?1:2,kk='ang'+j+lc;b.push({k:kk,x:20,y:86,w:9,h:8,bk:1,cv:sp(kk,9,8,G=>{ob(G);grid(ANG[j],{l:C.lure[lc],d:C.ang[0],a:C.ang[1],b:C.ang[2],e:C.lure[1],w:C.ang[2],t:C.shell[0]},G,0,0);ol(G);})});}
  /* two fish schools swim across and wrap, a jellyfish drifts the other way */
  SCH.forEach(([v,y,ph,S],si)=>{for(let f=0;f<6;f++){const x=drift(t,v,5,ph+f*7+(f%2)*3),Y=Math.round(y+(f%3)*3+Math.sin(t*1.2+f)*1.5),kk='kf'+si;b.push({k:kk,x:x-1,y:Y,w:5,h:3,cv:sp(kk,5,3,G=>grid(FISH,{f:S[0],e:S[1]},G,0,0))});}});
  {const x=W-drift(t,1.2,7,30),bob=Math.sin(t/4*Math.PI*2),y=Math.round(40+bob*3),fr=bob>0?0:1,kk='kj'+fr;b.push({k:kk,x,y,w:7,h:9,cv:sp(kk,7,9,G=>{ob(G);rect(G,1,0,5,1,C.jel[0]);rect(G,0,1,7,2,(i,j)=>j===0?C.jel[0]:C.jel[1]);rect(G,0,3,7,1,C.jel[2]);for(let i=0;i<4;i++)for(let j=0;j<5;j++)if((j+i+fr)%2===0)px(G,1+i*2-(i>1?1:0),4+j,C.jel[j<2?1:2]);ol(G);})});}
  /* bubbles rise from the wreck and the reef and wrap */
  BUB.forEach(([x0,s,v],i)=>{const span=160,u=((t*v*6+s*span)%span),y=Math.round(150-u),x=Math.round(x0+Math.sin(t*1.5+i)*1.2),big=i%3===0,kk=big?'kb1':'kb0';b.push({k:kk,x,y,w:big?3:1,h:big?3:1,cv:sp(kk,big?3:1,big?3:1,G=>{if(big){px(G,1,0,C.bub[1]);px(G,0,1,C.bub[1]);px(G,2,1,C.bub[1]);px(G,1,2,C.bub[1]);px(G,0,0,C.bub[0]);}else px(G,0,0,C.bub[1]);})});});
  if(ea>=KED)kEnc(b,ea-KED,t);}};
})();
