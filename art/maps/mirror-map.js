/* ---------- The Mirror's map (art/maps/mirror-map.js, 18 Dec 2026): a carnival after dark, striped tents, a ferris wheel on the skyline, strings of bulbs, balloons rising.
 The boss stop is the funhouse itself: a striped awning over a gilt frame, and in it the Mirror's own hall of mirrors from its jar scene (FXS.B_mirror bg) at true size, its clown slipping from glass to glass.
 The Mirror's barker clown (FXS.M_mirror) stands by the path with its hand mirror. Bulbs chase on whole cycles; balloons rise off the top and come back up from under the bottom edge, so nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,tufts,signs,clouds,boss,drift,crate}=MK;
const C={sky:['#0e0716','#140a1e','#1a0d26','#221230','#2a1638','#321a40','#3a1d4a','#452356','#522a62'],
 far:['#2a1438','#22102e','#1a0c24'],g1:['#4a2a5a','#3f244e','#352042','#2b1a37','#22142c'],g2:['#3f244e','#352042','#2b1a37','#22142c','#1a0f22'],g3:['#352042','#2b1a37','#22142c','#1a0f22','#12091a'],
 brick:['#a07ab8','#83609c','#684a80','#4e3664','#352446'],path:['#9a7ab0','#86689a','#705684','#58446a','#3e3050'],tile:['#e8d8f0','#c9b3ff','#9a86c8','#6e5c98','#463a66'],
 red:['#ffb0b8','#ff5a6a','#d0324a','#9a1e34','#601020'],wht:['#fff8f0','#eee2e8','#c8b8c8','#9a8a9e'],gold:['#fff2a8','#ffd43b','#e0a020','#a86a10','#6a400a'],
 pur:['#d8b8ff','#b388eb','#8a60c8','#603e98','#3e2668'],bulb:['#fffbe0','#ffe066','#ff8fab','#7fd8ff'],wood:['#b08060','#8a6044','#684630','#483020','#2e1e14'],
 cloth:['#ff8fab','#e05a80','#a8385a','#6e2040'],tuft:['#7a5a8a','#5a4068','#3e2a4a']};
const sp=sprs(),MX=47,MY=100,MW2=48,MH2=44; /* the hall of mirrors: top left, size */
/* a striped circus tent: cone roof in stripes, a drum below, a pennant */
function tent(G,x,y,r,h,A,B){ob(G);for(let j=0;j<h;j++){const w=Math.round(r*(j+1)/h);for(let i=-w;i<=w;i++){const st=Math.floor((i/Math.max(1,w)+1)*3)%2;px(G,x+i,y-h-6+j,st?(i<0?A[1]:A[2]):(i<0?B[0]:B[1]));}}
 for(let j=0;j<6;j++)for(let i=-r;i<=r;i++){const st=Math.floor((i+r)/3)%2;px(G,x+i,y-6+j,j===0?A[3]:Math.abs(i)<2&&j>1?'#140a1e':st?(i<0?A[1]:A[2]):(i<0?B[0]:B[2]));}
 for(let i=-r;i<=r;i+=2)px(G,x+i,y-6,A[0]);ol(G);ob(G);rect(G,x,y-h-11,1,5,C.wood[2]);for(let k=0;k<3;k++)px(G,x+1+k,y-h-11+Math.floor(k/2),C.gold[1]);ol(G);}
/* the ferris wheel's silhouette on the skyline, its bulbs are sprites */
function wheel(G,cx,cy,R){for(let a=0;a<6.283;a+=.02){px(G,cx+Math.round(Math.cos(a)*R),cy+Math.round(Math.sin(a)*R),C.far[0]);}for(let k=0;k<8;k++){const a=k/8*6.283;for(let r=0;r<R;r++)px(G,cx+Math.round(Math.cos(a)*r),cy+Math.round(Math.sin(a)*r),C.far[1]);}
 for(let j=0;j<R+6;j++){px(G,cx-Math.round(j*.45),cy+j,C.far[0]);px(G,cx+Math.round(j*.45),cy+j,C.far[0]);}}
/* a popcorn cart */
function cart(G,x,y){ob(G);rect(G,x,y-6,10,6,(i,j)=>j===0?C.red[1]:i%3===0?C.wht[1]:C.red[2]);rect(G,x+1,y-12,8,5,(i,j)=>j===4?C.gold[2]:(i+j)%3?C.wht[0]:C.gold[1]);rect(G,x,y-13,10,1,C.red[1]);ol(G);for(const i of[2,7]){ob(G);ball(G,x+i,y+1,1.4,1.4,[C.wood[0],C.wood[1],C.wood[2],C.wood[3]]);ol(G);}}

function world(){const G=cg();sky(G,C.sky,{lx:30,ly:16,lr:20,la:1.8});stars(G,24,['#8a6ab0','#fff8f0'],22);
 wheel(G,22,24,10);ridge(G,x=>1+((x>50&&x<90)?Math.max(0,4-Math.abs(((x-50)%10)-5)):0),C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:6});
 wall(G,2,C.brick,{st:'brick'});wall(G,4,C.brick,{st:'brick'});
 lane(G,{p:C.path,f:C.tile,st:'flag'});
 /* top terrace: two tents, a balloon cart */
 tent(G,72,54,9,9,C.red,C.wht);tent(G,88,50,6,7,C.pur,C.wht);tent(G,8,53,6,7,C.pur,C.gold);cart(G,38,56);
 /* middle terrace: a strength tester, a tent, a ring-toss stall */
 ob(G);rect(G,8,76,3,22,(i,j)=>j%4===0?C.red[1]:i===0?C.wht[0]:C.wht[2]);ball(G,9.5,74,2.5,2.2,C.gold);rect(G,5,97,9,2,C.wood[2]);ol(G);
 tent(G,80,86,8,8,C.red,C.wht);
 /* the floor: the funhouse awning and its posts (the hall of mirrors is a sprite), a cart */
 ob(G);for(let j=0;j<8;j++)for(let i=-2-j;i<MW2+2+j;i++){const X=MX+i,st=Math.floor((i+30)/4)%2;px(G,X,MY-9+j,j===7?(st?C.red[3]:C.wht[3]):st?C.red[j<3?1:2]:C.wht[j<3?0:1]);}for(let i=-9;i<MW2+9;i+=4)ball(G,MX+i+2,MY-1,2,1.3,Math.floor((i+30)/4)%2?C.red:C.wht.concat(C.wht[3]));ol(G);
 ob(G);rect(G,MX+MW2/2-8,MY-17,16,8,(i,j)=>j===0||j===7||i===0||i===15?C.gold[2]:C.pur[3]);ol(G);
 cart(G,6,156);tufts(G,40,156,C.tuft,2);tufts(G,14,128,C.tuft,3);
 return MK.cv(G);}
/* in front: the hall's gilt frame, its pillars and its step, so the glass sits inside it */
function fore(){const G=cg();ob(G);for(let j=0;j<MH2+2;j++)for(const s of[0,1]){const x0=s?MX+MW2:MX-3;for(let i=0;i<3;i++)px(G,x0+i,MY-1+j,i===0?C.gold[1]:i===1?C.gold[2]:C.gold[3]);}rect(G,MX-3,MY-2,MW2+6,2,(i,j)=>j===0?C.gold[0]:C.gold[2]);rect(G,MX-4,MY+MH2,MW2+8,3,(i,j)=>j===0?C.gold[1]:j===1?C.gold[2]:C.gold[3]);ol(G);
 for(let i=0;i<MW2+6;i+=5){px(G,MX-3+i,MY-1,C.wht[0]);}return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{ball(G,13,2,2,2.2,C.red);px(G,13,5,C.wht[2]);px(G,13,6,C.wht[2]);},
 born:G=>{ball(G,16,5,1.6,2,C.pur);px(G,16,7,C.wht[2]);}});
const hall=boss({id:'B_mirror',box:[26,38,MW2,MH2],at:[MX,MY],lay:['bg'],n:55,bk:1});
const clown=boss({id:'M_mirror',box:[54,55,22,26],at:[2,116],lay:['bg','back','front'],n:24,hx:48,bk:1});
const BAL=[C.red,C.pur,['#bff0ff','#7fd8ff','#3aa0d0','#1e6a98','#0e3a58'],C.gold];

MAPS.mirror={world,fore,sign,
 fx(b,t,P,st){
  /* the ferris wheel's bulbs chase round */
  for(let k=0;k<8;k++){const a=k/8*6.283+t*.25,on=(k+Math.floor(t*3))%3===0;b.push({k:'wb'+on,x:22+Math.round(Math.cos(a)*10),y:24+Math.round(Math.sin(a)*10),w:1,h:1,cv:sp('wb'+on,1,1,G=>px(G,0,0,on?C.bulb[0]:C.bulb[2]))});}
  /* strings of bulbs along the wall tops, chasing */
  for(const[z,x0,x1]of[[2,0,95],[4,0,95]])for(let x=x0+2;x<x1;x+=4){const e=z===2?mEA(x):mEB(x),sag=Math.round(Math.sin((x%16)/16*Math.PI)*2),c=(x/4+Math.floor(t*4))%4|0;b.push({k:'bl'+c,x,y:e-3+sag,w:1,h:1,bk:1,cv:sp('bl'+c,1,1,G=>px(G,0,0,C.bulb[c]))});}
  /* balloons rising past, swaying; each leaves at the top and comes up again from under the map */
  [[14,.9,0],[52,1.2,60],[86,.7,120],[34,1,30]].forEach(([x,v,ph],i)=>{const span=H+20,y=Math.round(H+6-(((t*v*6+ph)%span)+span)%span),X=Math.round(x+Math.sin(t*.8+i)*2),S=BAL[i];b.push({k:'ba'+i,x:X-2,y,w:5,h:9,cv:sp('ba'+i,5,9,G=>{ob(G);ball(G,2.5,2.5,2.3,2.6,S);ol(G);px(G,2,6,C.wht[2]);px(G,3,7,C.wht[2]);px(G,2,8,C.wht[2]);})});});
  /* the funhouse sign's lights */
  for(let i=0;i<5;i++){const on=(i+Math.floor(t*3))%2;b.push({k:'fs'+on,x:MX+MW2/2-6+i*3,y:MY-14,w:1,h:2,cv:sp('fs'+on,1,2,G=>{px(G,0,0,on?C.bulb[0]:C.bulb[2]);px(G,0,1,on?C.bulb[1]:C.bulb[2]);})});}
  /* the hall of mirrors and the barker */
  b.push(hall.frame(t));b.push(clown.frame(t));}};
})();
