/* ---------- The Mooleywonk's map (art/maps/moo-map.js, 23 Dec 2026): the Hawkesbury at dusk. Sandstone ridges with gum trees, a mangrove mudflat with oyster-lease posts and a beached dinghy,
 and at the bottom the river itself, murky brown-olive water with a drowned gum and ribbon weed, the path ending on a sandstone ledge at the water's edge.
 He is played as the jar plays him, an urban legend: on the walk he is only ever a faint shape gliding under the river, or two eyes in the mangrove shade.
 At the boss stop the shape dissolves, the water beside the ledge goes dark, two eyes open in it and his kelp head rises out of the river in shadow and watches you.
 When Start jar is pressed a lock of his hair lashes out of the water, winds round the player and drags it under (go:{dur}).
 The head, the silhouette and the lock are drawn by his own sprite core (MWK, art/bosses/mooleywonk.js) at one map cell a cell, the jar's true size; the eyes are drawn live and follow the player.
 Everything else is drawn cell by cell on the 96x160 grid. Water shimmer, mist, flying foxes, the shape's 36 s round, the eye glints, his hair (12 frames at 6 fps) and his blink all run on whole cycles: nothing visibly restarts. ---------- */
(()=>{const f=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,ridge,terraces,wall,lane,tufts,signs,clouds,rock,mist,drift,zz}=MK;
const C={sky:['#0e1210','#121812','#161e14','#1c2616','#222e18','#2a361a','#34401c','#40481e','#4e5222'],
 cloud:['#3a3c22','#2e301c','#242616','#1a1c10'],moon:['#e8e2c0','#c8c09a','#a49c78','#7a7456'],far:['#141a10','#10150c','#0c1008'],
 g1:['#5e6630','#525a2a','#464e24','#3a421e','#2e3618'],g2:['#4a4426','#3e3a20','#34301a','#2a2616','#201e12'],g3:['#6a5a36','#5a4c2e','#4a3e26','#3c321e','#2e2618'],
 sand:['#e0bc7a','#c49c5c','#a07c44','#7a5c30','#523e20'],mud:['#3a3220','#2e2818','#221e12'],
 river:['#2e2c16','#28260f','#22200c','#3c3a20','#5a5638'],foam:['#8a8662','#6a6648'],
 path:['#c8a46a','#ac8a54','#8e7042','#6e5634','#4e3c24'],plank:['#8a6e48','#705838','#58442a','#40301e','#2a1e12'],
 gum:['#dcd8c8','#b4ae9c','#8a8674','#5e5a4c'],leaf:['#6a7a40','#56663a','#44522e','#323e22'],
 mang:['#40602c','#324e22','#263c1a','#1c2c12'],root:['#4e3e28','#3a2e1c','#282012'],oyst:['#b0a890','#7e7864'],
 weed:['#5a7a2a','#46621e','#344a16'],fox:'#140e0a',cloth:['#2f6a3a','#25562e','#1b4222','#123018']};
const sp=sprs();
/* the river: the right of the floor and its bottom edge, a wavy bank, never on the path */
const bankX=y=>57+Math.sin(y/8.5)*4+Math.sin(y/3.7+1)*1.6+Math.max(0,118-y)*.9,bankY=x=>153+Math.sin(x/6.5+1)*2.2+Math.sin(x/2.9)*1+Math.max(0,40-x)*.06;
const shoreD=(x,y)=>Math.min(x-bankX(y),y-bankY(x)>0?99:99,y>bankY(x)?99:Math.max(x-bankX(y),-(bankY(x)-y)));
const river=(x,y)=>{if(zz(x,y)!==5||mpd(x,y)<4.5)return false;return x>bankX(y)&&y>113+Math.sin(x/5)*1.5||y>bankY(x);};
/* the mud bank: a strip of wet mud along the water */
const bank=(x,y)=>!river(x,y)&&zz(x,y)===5&&mpd(x,y)>=3.5&&(river(x+2,y)||river(x+3,y)||river(x,y+2)||river(x+2,y+2));
/* a gum: a pale smooth trunk that forks, with clumps of olive leaves */
function gum(G,x,y,h,lean){ob(G);for(let j=0;j<h;j++){const X=Math.round(x+lean*j*j/(h*h)*4),w=j<3?2:1;for(let i=-w;i<=w;i++)px(G,X+i,y-j,i<0?C.gum[0]:i>0?C.gum[2]:C.gum[1]);if(j===Math.floor(h*.6)){for(let k=1;k<5;k++)px(G,X-k,y-j-k,C.gum[k<3?1:2]);for(let k=1;k<4;k++)px(G,X+k,y-j-k-1,C.gum[2]);}}ol(G);
 const tx=Math.round(x+lean*4);ob(G);for(const[dx,dy,r]of[[-6,-h-2,3.4],[-1,-h-4,3.8],[4,-h-2,3.2],[-3,-h+1,2.6],[3,-h+1,2.4]])ball(G,tx+dx,y+dy,r,r*.7,C.leaf);ol(G);}
/* a sandstone outcrop: flat beds stacked, honey to rust, with dark bedding lines */
function crop(G,x,y,w,h){ob(G);for(let j=0;j<h;j++){const sh=Math.round(Math.sin(j*1.3+x)*1.2),l=x+sh+(j===0?1:0),r=x+w+sh-(j===0?1:0);for(let i=l;i<=r;i++){const bed=(j+Math.round(Math.sin(i/3)*.6))%3===2;px(G,i,y-h+j,bed?C.sand[3]:i===l?C.sand[1]:i>=r-1?C.sand[3]:j===0?C.sand[0]:C.sand[(i+j*3)%7===0?2:1]);}}ol(G);}
/* a mangrove: a dark rounded crown over a tangle of arching stilt roots */
function mangrove(G,x,y,s){ob(G);for(const k of[-3,-2,-1,1,2,3]){for(let u=0;u<=8;u++){const f=u/8,X=Math.round(x+k*2.2*f),Y=Math.round(y-5+5*f*f-(1-f)*f*2);px(G,X,Y,C.root[f>.6?2:1]);}}for(let j=4;j<7+s;j++){px(G,x,y-j,C.root[1]);px(G,x+1,y-j,C.root[2]);}ol(G);
 ob(G);ball(G,x,y-8-s,4.6+s,2.8+s*.6,C.mang);ball(G,x-4,y-7-s,2.8,1.9,C.mang);ball(G,x+4,y-7-s,3,2,C.mang);ol(G);}
/* an oyster-lease post: a grey stake crusted with oysters at the water line */
function lease(G,x,y,h){ob(G);rect(G,x,y-h,2,h,(i,j)=>j>h-4?(i?C.oyst[1]:C.oyst[0]):i?C.plank[3]:C.plank[2]);ol(G);}
/* the dinghy beached on the mud, tipped */
function dinghy(G,x,y){ob(G);for(let j=0;j<4;j++){const l=x+j,r=x+13-Math.round(j*.5);for(let i=l;i<=r;i++)px(G,i,y-3+j,j===0?C.plank[0]:j===3?C.plank[4]:(i===l?C.plank[1]:'#3a6a6e'));}ol(G);ob(G);rect(G,x+4,y-4,1,1,C.plank[2]);rect(G,x+9,y-4,1,1,C.plank[2]);ol(G);}
/* the drowned gum: a dead pale trunk leaning out of the river, bare forks */
function drowned(G,x,y){ob(G);for(let j=0;j<16;j++){const X=x+Math.round(j*.55);px(G,X,y-j,C.gum[2]);px(G,X+1,y-j,C.gum[3]);if(j===9){for(let k=1;k<6;k++)px(G,X-k,y-j-Math.round(k*.8),C.gum[2]);}if(j===13){for(let k=1;k<5;k++)px(G,X+1+k,y-j-k,C.gum[3]);}}ol(G);}
/* ribbon weed at the water's edge */
function weed(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*2,h=3+Math.floor(hs(x,k)*3);for(let j=0;j<h;j++)px(G,X+(j>2?(k%2?1:-1):0),y-j,C.weed[j===h-1?0:j%2?1:2]);}}
function world(){const G=cg();sky(G,C.sky,{pw:1.2,lx:22,ly:12,lr:22,la:1.8});stars(G,6,['#4a5040','#8a8a6a'],12,[22,12,9]);moon(G,22,12,5,C.moon,{cr:[[2,-1]]});
 /* the far sandstone ridges and their gum line */
 ridge(G,x=>4+vn(x/7,2)*5+(x>60?2:0),C.far,{lit:1});
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:8,ny:4,tint:(x,y,z,col,v,d)=>{if(z===3&&x>54&&vn(x/5,y/3)>.45&&d>3)return C.mud[v>2?2:v>1?1:0];if(z===5&&river(x,y)){const rp=(Math.floor(x/4)*3+y*5)%11===0&&by(x,y)<.5;return rp?C.river[3]:C.river[vn(x/6,y/2)>.6?0:y>150?2:1];}if(z===5&&bank(x,y))return C.mud[(x+y)%4===0?0:1];return null;}});
 wall(G,2,C.sand,{st:'block',moss:C.leaf.slice(1,3)});wall(G,4,C.sand,{st:'stone',moss:C.weed.slice(1)});
 lane(G,{p:C.path,f:C.plank,st:'plank'});
 /* the water's edge: a pale scum line where the river meets the bank */
 for(let y=110;y<H;y++)for(let x=0;x<W;x++)if(river(x,y)&&(!river(x-1,y)||!river(x,y-1)))px(G,x,y,C.foam[(x+y)%3?1:0]);
 /* the top terrace: gums, sandstone outcrops, scrub */
 gum(G,66,52,12,-.3);gum(G,88,44,11,.4);crop(G,74,58,10,4);crop(G,30,48,7,3);for(const[x,y]of[[22,40],[44,44],[72,40],[52,54],[94,54]])tufts(G,x,y,C.leaf,3);
 /* the middle terrace: the mangrove mudflat, oyster-lease posts, the dinghy */
 mangrove(G,64,96,1);mangrove(G,76,92,0);mangrove(G,90,98,1);for(const x of[54,58,62])lease(G,x,102,6);dinghy(G,10,96);crop(G,26,84,8,3);for(const[x,y]of[[18,80],[40,100],[50,82]])tufts(G,x,y,C.leaf,2);
 /* the floor: the sandstone ledge the path ends on, the drowned gum, ribbon weed */
 crop(G,30,152,10,3);crop(G,8,128,9,4);drowned(G,84,124);weed(G,60,128,3);weed(G,64,152,4);weed(G,90,148,3);for(const[x,y]of[[6,140],[20,118],[16,152]])tufts(G,x,y,C.leaf,2);
 return MK.cv(G);}
function fore(){const G=cg();weed(G,0,160,2);weed(G,88,160,3);return MK.cv(G);}
const sign=signs({post:C.plank,board:C.plank,cloth:C.cloth,
 orn:G=>{px(G,12,1,C.weed[0]);px(G,13,0,C.weed[1]);px(G,14,1,C.weed[0]);px(G,15,0,C.weed[1]);px(G,16,1,C.weed[2]);},
 born:G=>{px(G,16,3,'#d6f04a');px(G,18,3,'#d6f04a');}});
const TAU=Math.PI*2,HAS=()=>typeof MWK!=='undefined';
/* ---- his sprites, drawn by mooleywonk.js at one cell a cell and cached ---- */
const SC={},cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
function mw(key,w,h,fn,po){if(SC[key])return SC[key];const G=MWK.grid(w,h),info=fn(G)||{};MWK.outline(G);const cv=cvs(w,h),x=cv.getContext('2d'),img=x.createImageData(w,h);MWK.paint(G,img,po||{});x.putImageData(img,0,0);return SC[key]=Object.assign({cv,w,h},info);}
/* the head face on, in shadow (he only shows face on in the dark): anchor the middle between the eyes at (23,28) */
const headS=(fr,mo)=>mw('h'+fr+':'+mo,46,60,G=>Object.assign(MWK.head(G,23,28,{fr,mouth:mo}),{ax:23,ay:28}),{shade:1});
/* the shape under the water: the jar's silhouette (flat, two tones a breath darker than the river) */
const silS=(fr,dir)=>{const ax=dir>0?46:16;return mw('v'+fr+':'+dir,62,38,G=>Object.assign(MWK.swim(G,ax,16,{fr,dir,sc:.56,len:46}),{ax,ay:16}),{pal:'sil'});};
/* a sprite clipped to the river cells (and dissolved in a dither when a<1), cached by position */
const CL={};let CLn=0;
function clipR(S,key,x0,y0,a,cut,any){const k=key+'@'+x0+','+y0+':'+a;if(CL[k])return CL[k];if(++CLn>400){for(const q in CL)delete CL[q];CLn=0;}
 const cv=cvs(S.w,S.h),c=cv.getContext('2d');c.drawImage(S.cv,0,0);const im=c.getImageData(0,0,S.w,S.h),D=im.data;
 for(let j=0;j<S.h;j++)for(let i=0;i<S.w;i++){const X=x0+i,Y=y0+j,q=(j*S.w+i)*4;if(!D[q+3])continue;if((!any&&!river(X,Y))||(cut&&cut(X,Y))||by(i,j)>=a)D[q+3]=0;}c.putImageData(im,0,0);return CL[k]={cv,w:S.w,h:S.h};}
/* eyes: the jar's iris, 5 by 3 cells, pupil turned to the player; lid 0 open, 2 shut */
const EYC=['#3a4a06','#9ac21a','#d6f04a','#f6ffb0'],IRIS=[[-1,-1,1],[0,-1,2],[1,-1,1],[-2,0,1],[-1,0,2],[0,0,3],[1,0,2],[2,0,1],[-1,1,0],[0,1,1],[1,1,0]];
const eyeS=(lx,py)=>sp('me'+lx+py,5,4,G=>{for(const[i,j,c]of IRIS)px(G,2+i,1+j,EYC[c]);px(G,2+lx,py,'#050603');px(G,2+lx,py+1,'#050603');if(py===0)px(G,2+(lx>0?-1:lx<0?1:-1),0,'#ffffff');});
/* two irises in the dark, 3 by 2 each, 6 apart (the jar's eyes2) */
const eye2=lid=>sp('m2'+lid,9,2,G=>{for(const d of[1,7]){px(G,d-1,1,EYC[1]);px(G,d,1,EYC[1]);px(G,d+1,1,EYC[1]);if(!lid){px(G,d-1,0,EYC[2]);px(G,d,0,EYC[3]);px(G,d+1,0,EYC[2]);px(G,d,1,'#050603');}}});
/* the dark he comes out of: a churning patch of black silt, dithered at the edge, 3 sizes x 3 churn frames */
const MKC=['#050403','#0a0805','#0e0c07'];
const murk=(R,fr)=>sp('mk'+R+':'+fr,2*R+9,R+9,G=>{const o=R+4,oy=(R+9)>>1;for(let j=0;j<R+9;j++)for(let i=0;i<2*R+9;i++){let d=9;for(const[bx,byy,br]of[[0,0,1],[-.55,.15,.62],[.5,.1,.66],[.15,-.2,.5]]){const dx=(i-o)/R-bx,dy=((j-oy)/R-byy*.5)*2.1;d=Math.min(d,Math.hypot(dx,dy)/br);}
 const an=Math.atan2(j-oy,i-o);d+=.1*Math.sin(an*3+fr*2.1)+.07*Math.sin(an*5-fr*1.3);const b=by(i+fr,j);
 const col=d<.5?MKC[0]:d<.72?(b<.75?MKC[0]:MKC[1]):d<.9?(b<.5?MKC[1]:null):d<1.06?(b<.22?MKC[2]:null):null;if(col&&river(MX-o+i,MY-oy+j))px(G,i,j,col);}});
/* ---- where he is ---- */
const MX=77,MY=138,WL=144,EY=129;
/* the shape's 36 s round under the river: in from the right, a turn under the drowned gum, out again lower down; unseen the rest */
function silAt(t){const u=((t%36)+36)%36,F=Math.floor(t*6)%12;
 if(u<7){const v=u/7;return{x:Math.round(104-v*36),y:126,dir:-1,fr:F,a:Math.min(1,u*2)};}
 if(u<8)return{x:68,y:126,dir:-1,fr:F,a:Math.max(0,8-u)*.999};
 if(u<9)return{x:70,y:143,dir:1,fr:F,a:Math.min(1,u-8)};
 if(u<16){const v=(u-9)/7;return{x:Math.round(70+v*40),y:143,dir:1,fr:F,a:1};}return null;}
/* the waterline across his head: a ragged line, never straight, that moves with the ripples */
const wl=(x,k)=>WL+Math.round(Math.sin(x*.9+k*1.6)*.8+Math.sin(x*.37-k)*.6);
function headF(fr,mo,ey,k){const S=headS(fr,mo),x0=MX-S.ax,y0=ey-S.ay,key='H'+fr+':'+mo+':'+ey+':'+k;
 const R=clipR(S,key,x0,y0,1,(X,Y)=>Y>=wl(X,k),1);return{k:'mH'+key,x:x0,y:y0,w:S.w,h:S.h,cv:R.cv,z:145,S};}
/* the ring of ripples where he breaks the water, 4 frames */
const ringF=(k,w)=>sp('mr'+k+':'+w,w+6,3,G=>{for(let x=0;x<w+6;x++){const e=Math.abs(x-(w+6)/2)/((w+6)/2),Y=1+Math.round(Math.sin(x*.9+k*1.6)*.6);if(e>.95)continue;if((x+k)%3!==0||e<.7)px(G,x,Y,C.foam[e>.75?1:0]);if(e<.8&&(x*2+k)%5===0)px(G,x,Y+1,C.foam[1]);if(e>.6&&e<.9&&(x+k)%4===0)px(G,x,Y-1,C.foam[1]);}});
/* ---- the lock that takes you: a strand of his hair from the water to you, wound round you, dragging you in ---- */
const LR=[70,146],LX0=36,LY0=118,LW=58,LHH=40;
function lockF(g){const st=Math.min(16,Math.floor(g*12)),key='L'+st;if(SC[key])return SC[key];const v=g,pl=plMoo0(v),cx=48+pl.dx-LX0,cy=141+pl.dy-LY0;
 return mw(key,LW,LHH,G=>{const r0=[LR[0]-LX0,LR[1]-LY0];if(pl.hide&&v>1)return{};
  const lash=Math.min(1,v/.14),P=[];for(let u=0;u<=6;u++){const f=u/6;P.push([r0[0]+(cx+4-r0[0])*f,r0[1]+(cy-r0[1])*f-Math.sin(f*Math.PI)*(7-4*Math.min(1,v/.4))+Math.sin(f*7+v*20)*(1-f)*.8]);}
  MWK.strand(G,P,{len:lash,w0:1.6,w1:.9,p:200,tone:0});
  if(v>.14&&!pl.hide)MWK.coil(G,cx,cy,4.5,{turns:Math.min(1.6,(v-.14)/.2*1.6),p:230,tone:0,front:1});
  return{};},{shade:1});}
/* the player: wound, tugged, then dragged down into the river and gone */
const ez=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
function plMoo0(g){if(g<.34)return{dx:0,dy:0};if(g<.42)return{dx:Math.round((g-.34)/.08*2),dy:0};if(g<.9){const v=Math.pow((g-.42)/.48,1.6);return{dx:Math.round(2+v*20),dy:Math.round(v*6)};}return{hide:1,dx:22,dy:6};}
function plMoo(){const g=MK.ST.go;if(g==null||g<0)return null;return plMoo0(g);}
const BAT=[['f...f','ff.ff','.fff.'],['.....','fffff','f.f.f'],['.....','.fff.','ff.ff']];
const MS=[];
MAPS.moo={world,fore,sign,pl:plMoo,go:{dur:1.35},
 fx(b,t,P,st){const ea=MK.ST.ea,go=MK.ST.go,q6=Math.floor(t*6)/6,k4=Math.floor(t*3)%4;
  clouds(b,t,[[0,6,.7,0],[2,16,.5,45],[1,22,.9,20]],C.cloud,sp,'moc');
  /* flying foxes cross the dusk sky and wrap */
  [[3,18,0],[2.6,26,40],[3.4,12,70]].forEach(([v,y,ph],i)=>{const x=drift(t,v,5,ph),fr=Math.floor(t*5+i)%3,Y=Math.round(y+Math.sin(t*.7+i*2)*2);b.push({k:'mf'+fr,x,y:Y,w:5,h:3,cv:sp('mf'+fr,5,3,G=>grid(BAT[fr],{f:C.fox},G,0,0))});});
  /* the river's skin: ripple dashes drifting downstream, 12 frames on a whole 4 s cycle */
  {const k=Math.floor(t*3)%12;b.push({k:'mrv'+k,x:0,y:110,w:W,h:H-110,bk:1,cv:sp('mrv'+k,W,H-110,G=>{for(let y=110;y<H;y++)for(let x=0;x<W;x++){if(!river(x,y)||!river(x-1,y)||!river(x+1,y))continue;const row=Math.floor(hs(y,3)*12),u=(x+k*(y%2?1:-1)+row+120)%12;if(u<2&&hs(y,7)>.45&&by(x,y)<.6)px(G,x,y-110,C.river[u<1?3:0]);}})});}
  /* mist lying on the water, drifting and wrapping */
  [[40,120,7,.35,0],[52,140,8,.25,40]].forEach(([w,y,h,v,ph],i)=>{const d=drift(t,v,w,ph);b.push({k:'mm'+i,x:d,y,w,h,bk:1,cv:MS[i]||(MS[i]=mist(w,h,['#4a4c34','#3e4030','#34362a'],i+5))});});
  /* a bream jumps: a ring of ripples on a whole 9 s cycle */
  {const u=(t%9)/9;if(u<.3){const r=Math.round(1+u/.3*5),kk='mj'+r;b.push({k:kk,x:88-r,y:150,w:2*r+1,h:1,bk:1,cv:sp(kk,2*r+1,1,G=>{for(let a=0;a<=2*r;a+=2)px(G,a,0,C.foam[0]);})});}}
  /* two eyes in the mangrove shade now and then, on a whole 14 s cycle */
  {const u=t%14;if(u>9&&u<11.2&&!(ea>=0)){const lid=u<9.2||u>11||(u>10.1&&u<10.25)?1:0;b.push({k:'mg'+lid,x:72,y:94,w:9,h:2,cv:eye2(lid)});}}
  if(!HAS())return;
  /* the shape under the river; at the stop it dissolves first */
  {const s=silAt(t);if(s){let a=s.a;if(ea>=0)a*=Math.max(0,1-ea/.8);a=Math.floor(a*6)/6;if(a>0){const S=silS(s.fr,s.dir),x0=s.x-S.ax,y0=s.y-S.ay,R=clipR(S,'s'+s.fr+':'+s.dir,x0,y0,a);b.push({k:'ms'+s.fr+s.dir+x0+','+y0+a,x:x0,y:y0,w:S.w,h:S.h,cv:R.cv,bk:1});}}}
  if(!(ea>=0))return;
  /* the stop: the water goes dark, two eyes open in it, then his head rises out of the river in shadow */
  const R=ea<.3?0:ea<1?Math.min(11,Math.round((ea-.3)/.7*11)):ea<2.3?11:9,mf=Math.floor(t*6)%3;
  if(R>=3){const M=murk(R,mf);b.push({k:'mk'+R+':'+mf,x:MX-R-4,y:MY-((R+9)>>1),w:2*R+9,h:R+9,cv:M,bk:1});}
  if(ea>=1&&ea<1.5){const lid=ea<1.1?1:0;b.push({k:'m2'+lid,x:MX-4,y:EY+9,w:9,h:2,cv:eye2(lid),z:145});}
  if(ea>=1.3){const rv=Math.min(1,(ea-1.3)/1),ey=Math.round(EY+31-ez(rv)*31),fr=Math.floor(t*6)%12,gq=go>=0?go:-1,mo=gq>=0?(gq<.14?2:gq<.9?3:1):ea<2.6?1:0,H2=headF(fr,mo,ey,k4);b.push(H2);
   /* his eyes, live: turned to the player, a blink on a whole 4 s cycle */
   const pp=st&&typeof MPP!=='undefined'&&MPP[st.idx]?MPP[st.idx]:[48,147],lx=pp[0]<MX-6?-1:pp[0]>MX+6?1:0,shut=(t%4)<1/6&&gq<0;
   if(!shut)for(const[ex,ey2]of H2.S.eyes){const X=H2.x+ex,Y=H2.y+ey2;if(Y+2<wl(X,k4))b.push({k:'me'+lx+1,x:X-2,y:Y-1,w:5,h:4,cv:eyeS(lx,1),z:145.1});}
   b.push({k:'mr'+k4+':30',x:MX-18,y:WL-1,w:36,h:3,cv:ringF(k4,30),z:145.2});}
  /* Start jar: the lock */
  if(go>=0&&go<1.35){const L=lockF(go);if(L&&L.cv)b.push({k:'ml'+Math.min(16,Math.floor(go*12)),x:LX0,y:LY0,w:LW,h:LHH,cv:L.cv,z:148});
   if(go>.85){const u=(go-.85)/.5,r=Math.round(1+u*6),kk='mp'+r;b.push({k:kk,x:70-r,y:152,w:2*r+1,h:1,z:146,cv:sp(kk,2*r+1,1,G=>{for(let a=0;a<=2*r;a+=2)px(G,a,0,C.foam[0]);})});if(go>1.05)b.push({k:'mbb',x:70,y:Math.round(150-(go-1.05)*20),w:2,h:2,z:146,cv:sp('mbb',2,2,G=>{px(G,0,0,C.foam[0]);px(G,1,1,C.foam[1]);})});}}}};
};if(typeof MPF!=='undefined')MPF.moo=f;else f();})();
