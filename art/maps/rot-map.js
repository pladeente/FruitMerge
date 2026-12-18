/* ---------- The Rot's map (art/maps/rot-map.js, 18 Dec 2026): a fetid toadstool bog, giant red and violet caps, rotten logs crusted with shelf fungus, bubbling pools, spores in the air.
 The Rot squats at the boss stop under its crown of toadstools, drawn by its own jar scene (FXS.B_rot) at its true size; on the map it keeps to its spot (its leap is a jar move), breathing and blinking.
 Spores drift up and wrap off the top and bottom edges, bubbles swell and burst on whole cycles: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,clouds,boss,drift,deadTree,shroom}=MK;
const C={sky:['#141a0e','#192012','#1e2616','#242e1a','#2b361e','#334022','#3c4a28','#47552e','#556536'],
 cloud:['#4a5834','#3e4a2c','#323c24','#2a3420'],far:['#36422a','#2a3420','#1c2412'],
 g1:['#46562c','#3c4a26','#334020','#2a341a','#202814'],g2:['#3c4a26','#334020','#2a341a','#202814','#181e0e'],g3:['#334020','#2a341a','#202814','#181e0e','#10140a'],
 mud:['#6a6040','#524a30','#3e3824','#2c2818','#1c1a10'],rwood:['#8a7a5a','#6a5c42','#4e4430','#342e20'],stone:['#8a9070','#6e7458','#555a44','#3e4232','#2a2c22'],
 cap:['#ff9a9a','#e63946','#a3202c','#6d1424'],vcap:['#d8b8ff','#b388eb','#7a58c0','#4e3488'],stem:['#f0ecd8','#c8c4a8','#9a967e'],
 bog:['#7a9a3a','#5a7a2a','#3e5a1e','#283c12'],spore:['#b6e36a','#b388eb','#7bc950'],shelf:['#d8b070','#b08a50','#806238'],cloth:['#b388eb','#8a60c8','#603e98','#3e2668']};
const sp=sprs(),RX=50,RY=116;
/* a giant toadstool: a thick stem with a ring, a domed cap lit from the left, white warts in a loose ring, a dark gill line under the rim */
function toad(G,x,y,r,h,S){ob(G);rope(G,[[x,y,r*.3],[x+.4,y-h,r*.22]],C.stem);for(let i=-Math.ceil(r*.3);i<=Math.ceil(r*.3);i++)px(G,x+i,y-Math.round(h*.6),C.stem[2]);ol(G);ob(G);const ch=Math.max(3,Math.round(r*.8));
 for(let j=-ch;j<=1;j++)for(let i=-r;i<=r;i++){const v=(j-.5)/(ch+.5),d=(i/r)**2+(j<=0?v*v:0);if(d>1.05)continue;const L=(-i/r)*.55+(-v)*.45+(1-d)*.4+(by(i+x,j)-.5)*.15;
  px(G,x+i,y-h+j,j===1?C.stem[2]:j===0?(Math.abs(i)>r-2?S[3]:S[2]):L>.75?S[0]:L>.25?S[1]:L>-.15?S[2]:S[3]);}
 const sp=[[-.55,-.45,1],[.1,-.75,1],[.55,-.4,1],[-.15,-.25,0],[.35,-.15,0],[-.75,-.1,0],[.78,-.05,0]];
 for(const[u,v,big]of sp){const X=Math.round(x+u*r),Y=Math.round(y-h+v*ch);if(!own(G,X,Y))continue;px(G,X,Y,'#fff6ee');if(big&&r>4){if(own(G,X+1,Y))px(G,X+1,Y,'#e6dcd2');if(own(G,X,Y+1))px(G,X,Y+1,'#e6dcd2');}}ol(G);}
/* a rotten log: a fat barky trunk with a broken end, moss on its back and a stack of shelf fungus */
function log(G,x0,y,x1){ob(G);rope(G,[[x0,y,2.6],[x1,y-1,2.2]],C.rwood,{f:(i,j,c)=>(i*3+j*5)%7===0&&c!==C.rwood[0]?C.rwood[3]:null});ol(G);
 for(let x=x0+1;x<x1;x++)if(hs(x,y)>.35)px(G,x,Math.round(y-2.6-(x-x0)/(x1-x0)),C.bog[1+(x%2)]);
 ob(G);ball(G,x0-.3,y,1.6,2.4,[C.rwood[0],C.rwood[1],C.rwood[2],C.rwood[3]]);px(G,x0-.3,y,C.rwood[3]);ol(G);
 for(let k=0;k<2;k++){const fx=Math.round(x0+(x1-x0)*(.35+k*.3)),fy=y+(k?-1:0);ob(G);for(let i=-2;i<=2;i++){px(G,fx+i,fy-1,i<0?C.shelf[0]:C.shelf[1]);if(Math.abs(i)<2)px(G,fx+i,fy-2,C.shelf[0]);}for(let i=-1;i<=1;i++)px(G,fx+i,fy,C.shelf[2]);ol(G);}}
/* a bog pool: black water, a sheen, a ring of green scum and a few bubbles of it on the water */
function bogPool(G,x,y,rx,ry){ob(G);for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i/rx)**2+(j/ry)**2+(hs(i,j*3+x)-.5)*.2;if(d>1)continue;
  px(G,x+i,y+j,d>.78?(hs(i,j)>.45?C.bog[1]:C.bog[2]):j===-ry+1&&i<0&&i>-rx*.6?'#5a6a48':(hs(i+x,j)>.93?C.bog[1]:j<0?'#1a2416':'#121a10'));}ol(G);}

function world(){const G=cg();sky(G,C.sky,{lx:70,ly:10,lr:18,la:1.4});MK.stars(G,8,['#6a7a4a','#b6e36a'],12);
 MK.moon(G,70,10,5,['#e8f0c0','#c8d898','#a0b070','#7a8a50'],{ox:-3,oy:-1});
 ridge(G,x=>2+vn(x/5,4)*3,C.far,{lit:1});for(let x=4;x<W;x+=9+Math.floor(hs(x,3)*6)){const b=MK.zt(1,x)-2,r=2+Math.floor(hs(x,4)*2);for(let i=-r;i<=r;i++)px(G,x+i,b-4,C.far[2]);for(let i=1-r;i<r;i++)px(G,x+i,b-5,C.far[2]);for(let j=0;j<4;j++)px(G,x,b-j,C.far[2]);}
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:6,tint:(x,y,z,col,v,d)=>vn(x/4+9,y/3)>.84&&d>.72?(hs(x,y)>.7?'#4e3a6a':'#4e5e26'):null});
 wall(G,2,C.mud,{st:'stone',moss:[C.bog[1],C.bog[2]]});wall(G,4,C.mud,{st:'stone',moss:[C.bog[1],C.bog[2]]});
 /* slime running down the walls */
 for(const[x,z]of[[12,2],[48,2],[86,2],[6,4],[44,4],[66,4]]){const e=z===2?mEA(x):mEB(x),l=3+Math.floor(hs(x,z)*4);for(let j=0;j<l;j++)px(G,x,e+j,j===l-1?C.bog[0]:C.bog[1]);}
 lane(G,{p:C.mud,f:C.stone,st:'cobble'});
 /* top terrace: toadstools, a rotten log, a bog pool */
 toad(G,72,54,7,9,C.cap);toad(G,84,52,5,7,C.vcap);toad(G,8,52,5,6,C.cap);log(G,34,52,48);bogPool(G,62,42,8,3);
 for(const[x,y]of[[92,56],[18,56],[57,50]])shroom(G,x,y,[C.cap[1],C.cap[2],'#fff6ee'],C.stem,2);
 /* middle terrace: a big violet toadstool, a dead tree, a bog pool */
 toad(G,82,92,8,11,C.vcap);deadTree(G,10,98,20,C.rwood,{lean:.2});bogPool(G,22,82,7,2);log(G,52,98,66);
 for(const[x,y]of[[70,98],[46,74],[6,74]])shroom(G,x,y,[C.vcap[1],C.vcap[2],'#fff6ee'],C.stem,2);
 /* the floor: toadstools ringing the Rot, a bog pool, bones of something it ate */
 toad(G,8,140,6,9,C.cap);toad(G,92,118,5,8,C.cap);bogPool(G,16,152,9,3);
 for(const[x,y,c]of[[44,124,0],[40,130,1],[90,154,0],[36,156,1]])shroom(G,x,y,c?[C.vcap[1],C.vcap[2],'#fff6ee']:[C.cap[1],C.cap[2],'#fff6ee'],C.stem,3);
 return MK.cv(G);}
/* two small caps in front of the Rot's feet */
function fore(){const G=cg();for(const[x,y,c]of[[54,160,0],[92,160,1]])shroom(G,x,y,c?[C.vcap[1],C.vcap[2],'#fff6ee']:[C.cap[1],C.cap[2],'#fff6ee'],C.stem,3);return MK.cv(G);}
const sign=signs({post:C.rwood,board:C.rwood.concat(C.mud[4]),cloth:C.cloth,
 orn:G=>{for(let i=-2;i<=2;i++)px(G,13+i,1,i<0?C.cap[0]:C.cap[1]);for(let i=-1;i<=1;i++)px(G,13+i,0,C.cap[1]);px(G,13,0,'#fff6ee');px(G,13,2,C.stem[0]);px(G,13,3,C.stem[1]);},
 born:G=>{for(let i=-2;i<=2;i++)px(G,16+i,5,i<0?C.vcap[0]:C.vcap[1]);px(G,16,4,C.vcap[1]);px(G,16,6,C.stem[0]);px(G,16,7,C.stem[1]);}});
const rot=boss({id:'B_rot',box:[-2,38,50,48],keep:[[10,50,36,78]],at:[42,98],lay:['bg','front'],n:41,hx:48,bk:1,fix:S=>{if(S.st!=='idle'||S.tm>3){S.st='idle';S.tm=0;S.hy=0;}}});
const BUB=[['.a.','a.a','.a.'],['.aa.','a..a','a..a','.aa.'],['a..a','....','....','a..a']];

MAPS.rot={world,fore,sign,
 fx(b,t,P,st){
  clouds(b,t,[[2,4,-.4,0],[0,12,-.25,40],[1,19,-.55,70]],C.cloud,sp,'rcl');
  /* spores rising: each climbs, sways, leaves at the top and comes back from under the map */
  for(let i=0;i<16;i++){const span=H+10,v=1.2+hs(i,1)*1.6,y=Math.round(H+4-(((t*v+hs(i,2)*span)%span)+span)%span),x=Math.round(hs(i,3)*94+Math.sin(t*.8+i)*3),c=i%3;b.push({k:'sp'+c,x,y,w:1,h:1,cv:sp('sp'+c,1,1,G=>px(G,0,0,C.spore[c]))});}
  /* bubbles swelling and bursting in the bog pools */
  [[62,41],[24,82],[14,151],[19,152]].forEach(([x,y],i)=>{const u=((t*.45+i*.31)%1),f=u<.5?0:u<.8?1:u<.9?2:-1;if(f>=0){const w=f?4:3;b.push({k:'bb'+f,x:x-1,y:y-(f?3:2),w,h:w,cv:sp('bb'+f,w,w,G=>grid(BUB[f],{a:C.bog[0]},G,0,0))});}});
  /* the Rot */
  b.push(rot.frame(t));}};
})();
