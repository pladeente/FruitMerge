/* ---------- Cold Snap's map (art/maps/ice-map.js, 18 Dec 2026): a frozen tundra under the aurora, snow-laden pines, a frozen pond, icicles hanging off the terrace walls and a path trodden through the snow.
 The ice mountain with its glaring face fills the boss stop, drawn by its own jar scene (FXS.B_ice) at its true size.
 Snow falls and wraps off the bottom, the aurora ripples on a whole cycle, glints and breath puffs run on fixed timings: nothing visibly restarts. ---------- */
(function(){const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,ridge,terraces,wall,lane,tufts,signs,boss,rock}=MK;
const C={sky:['#060c1e','#0a1228','#0e1832','#12203c','#182a48','#203654','#2a4460','#38546c','#4a6678'],
 au:['#3affb0','#2ad09a','#5a9aff','#9a6aff'],far:['#c8dcec','#9ab4cc','#6a86a2'],
 g1:['#f4faff','#dceaf6','#c2d6ea','#a6bed8','#8aa4c4'],g2:['#e8f2fc','#cfe0f0','#b4cae2','#98b2d0','#7c98ba'],g3:['#dceaf6','#c2d6ea','#a6bed8','#8aa4c4','#6e88aa'],
 ice:['#e8f8ff','#b8e4f8','#86c6e8','#5aa0cc','#3a78a8'],rock:['#8a96a8','#6e7a8e','#545e72','#3c4458','#282e3e'],
 pine:['#3a7a6a','#2a6458','#1e4e46','#143a34'],bark:['#6a5040','#4e3a2e','#36281e'],snow:['#ffffff','#e4eef8','#c4d4e6'],
 path:['#b4c6da','#9ab0c8','#8298b4','#6a82a0','#526a8a'],wood:['#9a7a5a','#7a5e44','#5a4430','#3e2e20','#281e14'],cloth:['#5ab0ff','#3a8ae0','#2a64b0','#1a4280'],
 scarf:['#ff6b6b','#e03131','#a51d24'],coal:['#2a2a36'],carrot:['#ff9a3a']};
const sp=sprs();
/* a snow-laden pine: three tiers of boughs, snow along each tier's top, a short trunk */
function pine(G,x,y,h,o={}){ob(G);rect(G,x,y-2,1,3,C.bark[1]);ol(G);ob(G);const id=G.n,tiers=3;for(let k=0;k<tiers;k++){const top=Math.round(y-h+k*h*.27),bot=Math.round(top+h*.45),w0=(k+1)*h*.16+1;
  for(let j=top;j<=bot;j++){const w=Math.round((j-top)/(bot-top)*w0);for(let i=-w;i<=w;i++){const e=j-top<=1||(Math.abs(i)>=w-1&&hs(i+x,j)>.4&&(j-top)%3===0);px(G,x+i,j,e?(i<0?C.snow[0]:C.snow[1]):i<-w*.3?C.pine[0]:i>w*.4?C.pine[2]:C.pine[1]);}}}
 for(let j=0;j<h*.3;j++)if(own(G,x+1,y-h+j+1,id)&&hs(x,j)>.6)px(G,x+1,y-h+j+1,C.snow[2]);ol(G,id);}
/* a frozen pond: pale ice with cracks and a rim of snow */
function pond(G,x,y,rx,ry){ob(G);for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const d=(i/rx)**2+(j/ry)**2+(hs(i,j+x)-.5)*.1;if(d>1)continue;px(G,x+i,y+j,d>.8?C.snow[1]:j===-ry+1&&i<0?C.ice[0]:(i-j*2)%9===0&&d<.6?C.ice[3]:hs(i,j)>.85?C.ice[1]:C.ice[2]);}ol(G);}
/* a snowman: two snowballs, coal eyes, a carrot nose and a red scarf */
function snowman(G,x,y){ob(G);ball(G,x,y-3,3.4,3,[C.snow[0],C.snow[1],C.snow[2],C.ice[3]]);ball(G,x,y-8,2.4,2.2,[C.snow[0],C.snow[1],C.snow[2],C.ice[3]]);ol(G);
 px(G,x-1,y-9,C.coal[0]);px(G,x+1,y-9,C.coal[0]);px(G,x+1,y-8,C.carrot[0]);px(G,x+2,y-8,C.carrot[0]);rect(G,x-2,y-6,5,1,C.scarf[1]);px(G,x+2,y-5,C.scarf[2]);px(G,x,y-3,C.coal[0]);px(G,x,y-1,C.coal[0]);
 ob(G);rect(G,x-2,y-11,5,1,C.coal[0]);rect(G,x-1,y-13,3,2,C.coal[0]);ol(G);}
/* icicles hanging under a wall's top edge */
function icicles(G,z){for(let x=1;x<W;x+=2){if(hs(x,z)<.35||mpd(x,(z===2?mEA(x):mEB(x))+4)<3.2)continue;const e=(z===2?mEA(x):mEB(x))+MFH,l=1+Math.floor(hs(x,z+1)*4);for(let j=0;j<l;j++)px(G,x,e+j,j===l-1?C.ice[0]:C.ice[1+(j%2)]);}}
/* a snowdrift mound */
function drift(G,x,y,rx,ry){ob(G);ball(G,x,y,rx,ry,[C.snow[0],C.snow[0],C.snow[1],C.snow[2],C.g1[3]]);ol(G);}
function world(){const G=cg();sky(G,C.sky,{pw:1.1});MK.stars(G,26,['#a8c0e8','#ffffff'],22);
 /* far snowy peaks on the horizon */
 ridge(G,x=>4+Math.abs(((x*.13)%2)-1)*7+vn(x/5,2)*2,C.far,{lit:2});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:5,tint:(x,y,z,col,v,d)=>hs(x,y)>.992?'#ffffff':null});
 wall(G,2,C.rock,{st:'block',moss:[C.snow[0],C.snow[1]]});wall(G,4,C.rock,{st:'block',moss:[C.snow[0],C.snow[1]]});
 for(let x=0;x<W;x++){px(G,x,mEA(x),C.snow[0]);px(G,x,mEB(x),C.snow[0]);}icicles(G,2);icicles(G,4);
 lane(G,{p:C.path,f:C.path,st:'none',stp:C.ice});
 /* footprints along the path */
 for(let y=34;y<H;y+=3)for(let x=0;x<W;x++){const d=mpd(x,y);if(d<.6&&hs(x,y)>.55&&MK.zz(x,y)%2===1)px(G,x+(y%6?0:1),y,C.path[3]);}
 /* the top terrace: pines, a snowman, a frozen pond, drifts */
 for(const[x,y,h]of[[70,52,16],[80,48,13],[90,54,17],[8,44,12],[14,50,14]])pine(G,x,y,h);snowman(G,60,50);pond(G,40,44,8,2);drift(G,30,57,4,2);rock(G,90,58,3,2,C.rock,C.snow[0]);
 /* the middle terrace: a bigger pond, pines, a sled */
 pond(G,78,90,12,4);for(const[x,y,h]of[[8,84,15],[18,80,12],[92,80,14],[64,98,11]])pine(G,x,y,h);drift(G,40,98,5,2);
 ob(G);rect(G,24,95,8,1,C.wood[1]);rect(G,24,96,9,1,C.scarf[2]);px(G,33,95,C.scarf[2]);px(G,23,95,C.wood[2]);ol(G);
 /* the floor, left of the mountain */
 pine(G,6,130,13);drift(G,12,150,5,2);
 return MK.cv(G);}
function fore(){const G=cg();drift(G,50,160,7,2);drift(G,90,160,5,2);return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.cloth,
 orn:G=>{for(let i=-2;i<=2;i++)px(G,13+i,1,C.snow[0]);px(G,13,0,C.snow[0]);px(G,11,2,C.ice[1]);px(G,15,2,C.ice[1]);},
 born:G=>{px(G,16,4,C.ice[0]);px(G,15,3,C.ice[1]);px(G,17,3,C.ice[1]);px(G,15,5,C.ice[1]);px(G,17,5,C.ice[1]);}});
const mtn=boss({id:'B_ice',box:[-40,10,176,72],at:[-2,-6],q:7,mask:(x,y)=>y>=mT(x),enc:{k:'rise',dur:2.4,clip:x=>mT(x)},lay:['bg','front'],n:47,hx:48,bk:1});
/* snowflakes: [x0, speed, sway] */
const FL=Array.from({length:40},(_,i)=>[hs(i,1)*96,5+hs(i,2)*6,hs(i,3)*6]);
MAPS.ice={world,fore,sign,
 fx(b,t,P,st){
  /* the aurora: two ribbons rippling on a 4 s whole cycle (24 frames) */
  const af=Math.floor(t*6)%24;b.push({k:'au'+af,x:0,y:2,w:W,h:20,bk:1,cv:sp('au'+af,W,20,G=>{for(let r=0;r<2;r++)for(let x=0;x<W;x++){const u=af/24*Math.PI*2,yc=6+r*6+Math.sin(x*.09+u+r*2)*3+Math.sin(x*.21-u*2)*1.2,hh=3+Math.sin(x*.05+u+r)*1.5;
   for(let j=0;j<hh+4;j++){const y=Math.round(yc-j);const a=(1-j/(hh+4))*.55;if(by(x,y)>a)continue;px(G,x,y,j<1?C.au[r?2:0]:j<3?C.au[r?3:1]:C.au[r?2:1]);}}})});
  /* snow falls, wrapping from below the map to above it */
  FL.forEach(([x0,v,s],i)=>{const span=H+8,y=Math.round(((t*v+hs(i,5)*span)%span)-4),x=Math.round((x0+Math.sin(t*.7+i)*s/3+W)%W),k=i%3?'sf0':'sf1';b.push({k,x,y,w:i%3?1:2,h:i%3?1:2,cv:sp(k,i%3?1:2,i%3?1:2,G=>{px(G,0,0,'#ffffff');if(!(i%3)){px(G,1,1,'#e4eef8');}})});});
  /* glints on the ponds */
  [[36,43],[44,45],[72,89],[84,91]].forEach(([x,y],i)=>{const u=(t*.5+i*.3)%1;if(u<.1)b.push({k:'ig',x:x-1,y:y-1,w:3,h:3,cv:sp('ig',3,3,G=>{px(G,1,1,'#ffffff');px(G,0,1,C.ice[0]);px(G,2,1,C.ice[0]);px(G,1,0,C.ice[0]);px(G,1,2,C.ice[0]);})});});
  b.push(mtn.frame(t));}};
})();
