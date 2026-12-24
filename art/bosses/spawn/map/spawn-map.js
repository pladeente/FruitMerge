/* ---------- Spawn's run map (24 Dec 2026): the Cane Fields at Sundown. North Queensland sugar country: a mill smoking on the horizon, a cane train hauling its bins past it, cane in flower on the top terrace,
 cut cane and a toad-crossing sign in the middle, and at the bottom a farm dam gone green. The path ends on its bank.
 On the walk he is asleep in the dam, only his back and his shut eyes above the water, easy to take for a mossy rock. One eye opens a crack now and then.
 At the boss stop the eyes open and find the player, he heaves himself up out of the water, the toxin runs, the fumes climb and he croaks. Young toads hop about on the bank, tadpoles go round in the dam.
 When Start jar is pressed his tongue shoots out, sticks to the player, snaps back, and he gulps (go:{dur}).
 He is drawn by his own kit (CTD, spawn.js), whole poses shrunk once with NBM at 4/7 of his jar size and cached. Everything else is drawn cell by cell on the 96x160 grid. All of it runs on whole cycles.
 Needs map-kit.js, nbmap.js (NBM), boss-maestro.js (NBK) and spawn.js. Without CTD the map still draws, with no Spawn. ---------- */
(()=>{const f=()=>{const{W,H,K,hs,by,vn,cg,px,gt,own,ob,ol,ball,rope,rect,grid,sprs,sky,stars,ridge,terraces,wall,lane,tufts,signs,clouds,rock,mist,drift,zz}=MK;
const C={sky:['#1c0f36','#2a143e','#3c1a48','#56224e','#742c4e','#96384a','#b84a42','#d8643a','#f08a3e','#ffb858'],
 cloud:['#e08a5a','#a04a52','#6a2c50','#461e46'],sun:['#fff0a8','#ffd866','#ffb040','#f08a3e'],far:['#5a2648','#46203e','#341832'],
 g1:['#8a7a34','#74662c','#5e5426','#4a4220','#38321a'],g2:['#9a5c34','#84492c','#6c3a26','#542c20','#3e2018'],g3:['#80602e','#6a4e28','#563e22','#42301c','#302216'],
 brick:['#c07a48','#a05e3a','#7e462e','#5e3224','#40201a'],
 path:['#d0a060','#b48448','#946838','#724e2c','#4e3420'],plank:['#a07848','#84603a','#68482c','#4c3220','#342216'],
 cane:['#a8c050','#7e9a38','#567628','#38561e','#223c16'],stalk:['#c8b060','#9a8a40','#6a6a2c'],plume:['#ffd8b0','#f0b088','#c88068'],
 slime:['#2c4a10','#3e6614','#5a8a1a','#86b826','#b8e23a','#e8ff8a'],scum:['#b8e23a','#86b826'],
 iron:['#c8c0b8','#8e8a8c','#5e5a64','#3a3644'],yel:['#ffe04a','#f0b820','#b07c14'],blk:'#1a1020',mill:['#8a5a58','#6a4048','#4c2c3c','#fff0a8'],
 toad:['#e8c878','#c49448','#946a30','#64441f','#3a2414'],belly:'#f4e0b0',eye:'#ffc030',tong:['#ffa0a8','#e8606c','#a83848'],fume:['#e4e86a','#b8bc38','#82862a','#54581e'],cloth:['#6a8a24','#52701c','#3a5414','#24380c']};
const sp=sprs(),TAU=Math.PI*2,HAS=()=>typeof CTD!=='undefined'&&typeof NBK!=='undefined'&&typeof NBM!=='undefined';
/* the dam: the right of the floor, a wavy bank, never on the path */
const bankX=y=>53+Math.sin(y/6)*1.6+Math.sin(y/2.7+2)*.8+Math.max(0,138-y)*.75+Math.max(0,y-153)*-.8,bankY=x=>121+Math.sin(x/6)*1.4+Math.sin(x/2.7)*.6-Math.max(0,x-78)*.9;
const dam=(x,y)=>zz(x,y)===5&&mpd(x,y)>=4.6&&x>bankX(y)&&y>bankY(x);
const shore=(x,y)=>!dam(x,y)&&zz(x,y)===5&&mpd(x,y)>=3.4&&(dam(x+2,y)||dam(x+1,y)||dam(x,y+2)||dam(x+2,y+1));
/* cane: a clump of jointed stalks with arching leaves, h tall, a flower plume on some */
function cane(G,x,y,h,fl){ob(G);for(const[dx,k]of[[-2,.82],[2,.9],[0,1]]){const n=Math.round(h*k);for(let j=0;j<n;j++){px(G,x+dx,y-j,j%3===2?C.stalk[2]:C.stalk[dx?1:0]);}
  const t=y-n;for(const[s,l,q]of[[-1,5,.5],[1,5,.45],[-1,4,-.35],[1,4,-.3]])for(let i=1;i<=l;i++)px(G,x+dx+s*i,Math.round(t+1-i*(q<0?.8:.9)*1+i*i*(q<0?.12:.24)),C.cane[i===l?2:i>2?1:q<0?0:2]);
  for(const s of[-1,1])for(let i=1;i<4;i++)px(G,x+dx+s*i,Math.round(t+n*.45-i+i*i*.45),C.cane[i>2?3:2]);
  if(fl&&k!==.82)for(let j=0;j<4;j++){px(G,x+dx+(j>2?1:0),t-1-j,C.plume[j===0?2:j<3?0:1]);if(j>0&&j<3)px(G,x+dx+1,t-1-j,C.plume[2]);}}ol(G);}
/* cut cane: a row of short stubs and a trash of dry leaf */
function stubs(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*4;if(mpd(X,y)<4)continue;px(G,X,y,C.stalk[2]);px(G,X+1,y,K);px(G,X,y-1,C.stalk[1]);px(G,X,y-2,C.stalk[0]);px(G,X+1,y-1,C.stalk[2]);px(G,X-1,y+1,C.g2[4]);px(G,X,y+1,C.g2[4]);if(k%2)px(G,X+2,y+1,C.stalk[1]);}}
/* a heap of cut cane, butts to the front */
function heap(G,x,y){ob(G);for(let r=0;r<3;r++)for(let i=0;i<5-r;i++){const X=x+r*1.5+i*3,Y=y-r*3;for(const[a,b,c]of[[0,0,1],[1,0,0],[0,-1,0],[1,-1,1],[2,0,2],[2,-1,2]])px(G,X+a,Y+b,C.stalk[c]);px(G,X+1,Y-(r+i)%2,C.belly);}ol(G);}
/* the toad-crossing sign: a yellow diamond on a post */
const SG=['.....kk','..kkkyk','.kkkkkk','kkkkkk.','kk..kk.'];
function road(G,x,y){ob(G);for(let j=0;j<8;j++){px(G,x+7,y-j,C.iron[1]);px(G,x+8,y-j,C.iron[2]);}for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){const d=Math.abs(i)+Math.abs(j);if(d>7)continue;px(G,x+7+i,y-14+j,d===6?C.blk:i+j>4?C.yel[1]:C.yel[0]);}grid(SG,{k:C.blk,y:C.yel[0]},G,x+4,y-16);ol(G);}
/* a rainwater tank on a stand */
function tank(G,x,y){ob(G);for(const X of[x+1,x+9])for(let j=0;j<6;j++)px(G,X,y-j,C.plank[j%2?2:3]);rect(G,x,y-7,11,1,C.plank[1]);for(let j=0;j<9;j++)for(let i=0;i<11;i++){const u=i/10;px(G,x+i,y-8-j,j%3===2?C.iron[u<.7?2:3]:u<.12?C.iron[1]:u<.36?C.iron[0]:u<.7?C.iron[1]:C.iron[2]);}for(let i=2;i<9;i++)px(G,x+i,y-17,C.iron[1]);px(G,x+3,y-9,'#a05e3a');px(G,x+3,y-10,'#a05e3a');px(G,x+7,y-13,'#a05e3a');ol(G);}
/* the mill: sheds and two stacks on the horizon */
function mill(G,x){const y=mT(x+8)+1;ob(G);for(let i=0;i<19;i++){const r=i<11?Math.abs(i-5)*.45:2;for(let j=0;j<7-r;j++)px(G,x+i,y-j,i===0||i===11?C.mill[2]:j>5-r?C.mill[0]:C.mill[1]);}for(const[X,h]of[[x+13,15],[x+16,12]])for(let j=6;j<h;j++){px(G,X,y-j,C.mill[0]);px(G,X+1,y-j,C.mill[2]);if(j===h-2){px(G,X,y-j,C.mill[2]);px(G,X+1,y-j,C.mill[1]);}}for(const i of[2,5,8,13,16])px(G,x+i,y-2,C.mill[3]);const id=G.n;for(let k=0;k<G.c.length;k++)if(G.o[k]===id)G.o[k]=-3;}
/* reeds at the water */
function reed(G,x,y,n){for(let k=0;k<n;k++){const X=x+k*3,h=6+Math.floor(hs(x,k)*4),s=k%2?1:-1;for(let j=0;j<h;j++){const q=X+(j>h*.6?s:0);px(G,q,y-j,C.cane[j>h-3?0:1]);px(G,q+1,y-j,C.cane[3]);}if(k%2===0){ob(G);for(let j=0;j<4;j++)px(G,X+s,y-h-j,C.plank[j===3?0:j===0?3:1]);ol(G);}}}
function world(){const G=cg();sky(G,C.sky,{pw:1.05,lx:20,ly:29,lr:20,la:2.4});stars(G,8,['#6a4a78','#c8a0b0'],9);
 /* the sun, half down, cut by bands of haze */
 for(let y=17;y<34;y++)for(let x=8;x<34;x++){const d=Math.hypot(x+.5-20,y+.5-27);if(d>8.2||y>mT(x))continue;if((y===27||y===30)&&hs(x>>2,y)>.35)continue;px(G,x,y,C.sun[d>7.2?2:y>28?1:0]);}
 ridge(G,x=>2.5+Math.max(0,8-Math.abs(x-52)*.42)+vn(x/6,3)*2,C.far,{lit:1});mill(G,68);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:9,ny:4,tint:(x,y,z,col,v,d)=>{
  if(z===3&&(y-zt3(x))%6===0&&hs(x>>1,y)>.25&&mpd(x,y)>4)return C.g2[3];/* plough lines */
  if(z===5&&dam(x,y)){const s=vn(x/7,y/2.6),e=dam(x-3,y)&&dam(x,y-3);return e?C.slime[s>.66?2:s<.3?0:1]:C.slime[2];}
  if(z===5&&shore(x,y))return C.g3[(x*3+y)%5===0?2:3];return null;}});
 wall(G,2,C.brick,{st:'stone',moss:C.cane.slice(1,3)});wall(G,4,C.brick,{st:'stone',moss:C.slime.slice(3)});
 lane(G,{p:C.path,f:C.plank,st:'sand'});
 /* scum along the bank */
 for(let y=112;y<H;y++)for(let x=0;x<W;x++)if(dam(x,y)&&(!dam(x-1,y)||!dam(x,y-1)))px(G,x,y,C.scum[(x*2+y)%3?0:1]);
 /* the poison seeps over the wall into the dam: one wet sheet that breaks into runs */
 {const at=(x,j)=>{for(const[c,w,l]of[[81,1.5,7],[86.2,2.2,13],[91,1.6,10]]){const q=j/l,r=w*(1.25-q*.75+(q>.7?(q-.7)*2:0));if(j<l&&Math.abs(x+.5-c)<r)return 1;}return j<2&&x>78&&x<94&&j<1+hs(x>>1,4)*1.6;};
  for(let x=77;x<95;x++)for(let j=0;j<14;j++){if(!at(x,j))continue;const L=!at(x-1,j),R0=!at(x+1,j),B=!at(x,j+1);px(G,x,mEB(x)+j,C.slime[j===0?5:L?4:R0||B?2:x%5===1&&j%6===3?5:3]);}}
 /* the top terrace: cane in flower, both sides of the path */
 for(const[x,y,h,fl]of[[5,44,13,1],[12,42,11,0],[70,41,12,1],[79,40,11,0],[89,42,13,1],[6,55,15,1],[14,56,13,1],[74,54,15,1],[83,56,14,0],[92,55,15,1],[66,57,12,1],[27,57,10,0]])if(mpd(x,y)>6)cane(G,x,y,h,fl);
 for(const[x,y]of[[36,56],[48,40],[56,55]])tufts(G,x,y,C.cane,3);
 /* the middle terrace: cut cane, the heap, the sign, the tank */
 for(const[x,y,n]of[[3,79,4],[52,78,4],[22,100,1],[50,86,6]])stubs(G,x,y,n);heap(G,60,97);tank(G,82,92);road(G,4,97);
 for(const[x,y]of[[24,86],[52,94],[78,100]])tufts(G,x,y,C.cane,2);
 /* the floor */
 reed(G,93,150,1);reed(G,72,119,2);rock(G,8,124,3.4,2.2,C.brick,C.cane[1]);rock(G,20,154,2.6,1.7,C.brick);for(const[x,y]of[[6,140],[20,120],[26,136],[38,156],[4,156]])tufts(G,x,y,C.cane,3);
 /* a string of his eggs lying in the shallows */
 for(let k=0;k<16;k++){const x=58+k,y=157+Math.round(Math.sin(k*.9)*1.2);if(!dam(x,y))continue;px(G,x,y,k%2?C.blk:'#dff0b0');px(G,x,y-1,'#b8d878');px(G,x,y+1,C.slime[1]);}
 return MK.cv(G);}
const zt3=x=>mEA(x)+MFH;
function fore(){const G=cg();ob(G);for(const[x,s,h]of[[0,1,15],[4,1,11],[95,-1,13],[91,-1,9]])for(let q=0;q<3;q++)for(let i=0;i<h;i++){const X=x+s*(i*.35+q*2)+s*i*i*.02*(q+1),Y=161-i+i*i*.03*(q+1);px(G,X,Y,C.cane[i>h-3?1:2+(q&1)]);px(G,X+s,Y,C.cane[3]);}ol(G);return MK.cv(G);}
const sign=signs({post:C.plank,board:C.plank,cloth:C.cloth,orn:G=>{for(const[x,y,c]of[[11,1,0],[12,1,1],[13,2,2],[10,2,1],[12,0,0]])px(G,x,y,C.cane[c]);},born:G=>{for(const[x,y,c]of[[14,4,4],[14,5,4],[14,6,3],[5,4,4],[5,5,3]])px(G,x,y,C.slime[c]);}});
/* ---- small things, hand drawn ---- */
const TL={o:C.toad[4],a:C.toad[0],b:C.toad[1],c:C.toad[2],d:C.toad[3],e:C.eye,w:C.belly,k:C.blk};
const TO={sit:['..oo...oo..','.oeeoooeeo.','.okebbbeko.','oabbbbbbbao','obdddddddbo','obwwwwwwwbo','ocbwwwwwbco','ocoooooooco'],sit2:['...........','..oo...oo..','.oeeoooeeo.','.okebbbeko.','oadddddddao','obwwwwwwwbo','ocwwwwwwwco','ocoooooooco'],bl:['..oo...oo..','.occooocco.','.oddbbbddo.','oabbbbbbbao','obdddddddbo','obwwwwwwwbo','ocbwwwwwbco','ocoooooooco'],
 leap:['........ooo..','.....oooeko..','...ooabbbbbo.','..obbbbbbbbbo','.occcbbwwwwo.','occoooccoooo.','ooo...occo...','.............']};
const td=(k,fl)=>sp('td'+k+(fl?1:0),13,8,G=>{const g=TO[k],w=g[0].length;grid(fl?g.map(r=>[...r].reverse().join('')):g,TL,G,k==='leap'?0:1,0);});
const tad=(k,fl)=>sp('tp'+k+(fl?1:0),6,3,G=>grid((k?['.kk...','kkkkd.','.kk.d.']:['.kk.d.','kkkkd.','.kk...']).map(r=>fl?[...r].reverse().join(''):r),{k:C.blk,d:'#2e2434'},G,0,0));
const puff=(n,q)=>sp('pf'+n+q,13,11,G=>{const r=[1.6,2.6,3.8,4.8][n];ob(G);ball(G,6.5,5.5,r*1.15,r,C.fume);if(n>1){px(G,6+q,5,C.fume[0]);px(G,7+q,4,C.fume[0]);px(G,8,5+q,C.fume[2]);px(G,7,6,C.fume[2]);}if(q===2)for(let k=0;k<G.c.length;k++)if(by(k%13,(k/13)|0)<.5)G.c[k]=null;});
/* the cane train, far off along the horizon: a little loco and nine wire bins */
const train=sp('trn',62,6,G=>{const D=['#3a2034','#5a3040','#ffd866'];rect(G,0,1,7,4,D[1]);rect(G,5,0,4,5,D[1]);px(G,6,1,D[2]);px(G,1,0,D[0]);px(G,0,3,D[2]);for(const x of[1,4,7])px(G,x,5,D[0]);for(let k=0;k<9;k++){const x=11+k*5.6|0;rect(G,x,2,4,3,D[0]);px(G,x,1,C.stalk[1]);px(G,x+1,1,C.stalk[0]);px(G,x+2,1,C.stalk[1]);px(G,x+3,2,D[1]);px(G,x,5,D[0]);px(G,x+3,5,D[0]);px(G,x-1,4,D[0]);}});
/* ---- him ---- */
const R7=4/7,MX=72,MY=151,WL=149;
const base={},bs=(br,sac,mo)=>base[br+'|'+sac+'|'+mo]||(base[br+'|'+sac+'|'+mo]=CTD.base({br,sac,mo}));
/* one pose at the jar's size, then 4/7 of it: br 0..2, s throat 0..3, m mouth 0..9, u toxin 0..1, p its loop 0..7, e eyes */
const EY={shut:{sh:1},crack:{sh:.72,lk:[-1,0]},open:{sh:.34,lk:[-1.5,.5]},half:{sh:.62,lk:[-1,0]},wide:{sh:.1,lk:[-2,.5],bw:2}};
const pose=(br,s,m,u,p,e)=>{const k='sp'+[br,s,m,u,p,e].join();return NBM.fr(k,()=>{const G=CTD.copy(bs(br,s/3,m));if(u)CTD.wet(G,p/8,u,0);CTD.eyes(G,EY[e]);const b=NBK.bake(G);return NBM.shrink(NBM.comp([[b,0,0]]),R7);});};
/* the ragged waterline across him */
const wl=(x,k)=>WL+Math.round(Math.sin(x*.8+k*1.57)*.8+Math.sin(x*.33-k*1.57)*.6);
const CLP={};function wet(c,y,k,key){const kk=key+'@'+y+':'+k;if(CLP[kk])return CLP[kk];const cv=document.createElement('canvas');cv.width=c.w;cv.height=c.h;const x=cv.getContext('2d'),X0=MX-c.ox,Y0=y-c.oy;x.drawImage(c.cv,0,0);for(let i=0;i<c.w;i++){const L=wl(X0+i,k)-Y0;if(L<c.h)x.clearRect(i,Math.max(0,L),1,c.h);}return CLP[kk]={cv,w:c.w,h:c.h,x:X0,y:Y0};}
const ring=(k,w)=>sp('rg'+k+':'+w,w+8,4,G=>{for(let x=0;x<w+8;x++){const e=Math.abs(x-(w+8)/2)/((w+8)/2),Y=1+Math.round(Math.sin(x*.8+k*1.57)*.8);if(e>.97)continue;px(G,x,Y,C.slime[e<.8?5:3]);if((x+k)%4!==0)px(G,x,Y+1,C.slime[e<.7?3:2]);if(e>.7&&(x+k)%3===0)px(G,x,Y-1,C.slime[4]);}});
const drop=(n)=>sp('dr'+n,2,3,G=>{px(G,0,0,C.slime[4]);px(G,0,1,C.slime[5]);if(n){px(G,1,1,C.slime[3]);px(G,0,2,C.slime[3]);}});
const ez=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
/* ---- the tongue: from his mouth to the player and back ---- */
const TM=[61,121],TP=[47,141],DUR=1.3,reach=g=>g<.2?0:g<.32?(g-.2)/.12:g<.44?1:g<.66?1-Math.pow((g-.44)/.22,1.4):0;
function tongue(g){const v=reach(g);if(v<=0)return null;const q=Math.round(v*12)/12;return{k:'tg'+q,x:36,y:112,w:38,h:40,z:160,cv:sp('tg'+q,38,40,G=>{const x0=TM[0]-36,y0=TM[1]-112,x1=x0+(TP[0]-TM[0])*q,y1=y0+(TP[1]-TM[1])*q;ob(G);const P=[];for(let i=0;i<=6;i++){const u=i/6;P.push([x0+(x1-x0)*u-Math.sin(u*Math.PI)*2*q,y0+(y1-y0)*u-Math.sin(u*Math.PI)*3*q,1.1+(u>.8?.8:0)]);}rope(G,P,C.tong);ol(G);})};}
function pl(){const g=MK.ST.go;if(g==null||g<0||g<.32)return null;if(g<.44)return{dx:Math.floor(g*40)%2,dy:0};if(g<.66){const v=1-reach(g);return{dx:Math.round((TM[0]-TP[0])*v),dy:Math.round((TM[1]-TP[1])*v*.9)};}return{hide:1};}
MAPS.spawn={world,fore,sign,pl,go:{dur:DUR},
 fx(b,t,P,ms){const ea=MK.ST.ea,go=MK.ST.go,k4=Math.floor(t*3)%4,q8=Math.floor(t*8);
  clouds(b,t,[[2,5,.6,20],[1,11,.9,70],[0,2,.45,0]],C.cloud,sp,'spc');
  /* mill smoke, two stacks, each puff grows and thins; whole cycles */
  for(const[X,Y,ph]of[[82,16,0],[85,19,.5]])for(let k=0;k<5;k++){const u=((t/7+ph+k/5)%1+1)%1,n=u<.2?0:u<.55?1:2;if(u>.92)continue;b.push({k:'ms'+n+(u>.7?2:0),x:Math.round(X-6-u*20),y:Math.round(Y-6-u*9),w:13,h:11,bk:1,cv:sp('ms'+n+(u>.7?2:0),13,11,G=>{const r=[1.2,2,2.9][n];ball(G,6.5,5.5,r*1.3,r,['#c07868','#96586a','#6e3e5c','#4e2a4c']);if(u>.7)for(let i=0;i<G.c.length;i++)if(by(i%13,(i/13)|0)<.5)G.c[i]=null;})});}
  /* the cane train: 44 s from side to side, seen only while on the map */
  {const x=Math.round(96-((t*4.2)%190));if(x>-62)b.push({k:'trn',x,y:27,w:62,h:6,bk:1,cv:train});}
  /* the skin of the dam: slow glints, 12 steps on a 4 s cycle */
  {const k=Math.floor(t*3)%12;b.push({k:'dm'+k,x:50,y:112,w:46,h:H-112,bk:1,cv:sp('dm'+k,46,H-112,G=>{for(let y=112;y<H;y++)for(let x=50;x<W;x++){if(!dam(x,y)||!dam(x-1,y)||!dam(x+1,y)||!dam(x,y-1))continue;const row=Math.floor(hs(y,5)*12),u=(x+k*(y%2?1:-1)+row+120)%12;if(u<3&&hs(y,9)>.5)px(G,x-50,y-112,C.slime[u===1?4:3]);}})});}
  /* a bubble comes up and bursts, 3 of them on 5 s cycles */
  [[72,155,0],[90,140,1.7],[61,152,3.4]].forEach(([X,Y,ph],i)=>{const u=(t+ph)%5;if(u<1){const n=u<.3?0:u<.75?1:2;b.push({k:'bb'+n,x:X-2,y:Y-2,w:5,h:4,z:Y,cv:sp('bb'+n,5,4,G=>{if(n===2){px(G,0,1,C.slime[5]);px(G,4,1,C.slime[5]);px(G,2,0,C.slime[4]);}else{ob(G);ball(G,2.5,2.5,1+n*.8,1+n*.6,[C.slime[5],C.slime[4],C.slime[3],C.slime[2]]);}})});}});
  /* tadpoles, round and round in the shallows */
  for(let i=0;i<5;i++){const a=t*(.32+i*.03)*TAU/6+i*1.9,X=Math.round(78+Math.cos(a)*(9+i*1.6)),Y=Math.round(155+Math.sin(a)*2.6+(i%2?1:-1)),fl=Math.sin(a)<0;if(dam(X,Y)&&dam(X+5,Y+1)&&X<91)b.push({k:'tp'+(Math.floor(t*6+i)%2)+(fl?1:0),x:X,y:Y,w:6,h:3,z:152+i*.1,cv:tad(Math.floor(t*6+i)%2,!fl)});}
  /* young toads: on the bank, by the cane, on the heap. Each sits, blinks, and hops to its other spot and back on its own 12 to 17 s cycle */
  [[8,139,17,149,13,0],[36,124,42,133,17,6],[62,88,72,90,15,3],[30,83,16,88,14,9],[84,101,74,102,12,5]].forEach(([x0,y0,x1,y1,T,ph],i)=>{const u=((t+ph)%T)/T,j=.55/T;let x=x0,y=y0,k='sit',fl=x1<x0;if(u>=.5){x=x1;y=y1;fl=!fl;}const s=u>=.5?u-.5:u,v=(s-(.5-j))/j;if(v>0){const from=u>=.5?[x1,y1]:[x0,y0],to=u>=.5?[x0,y0]:[x1,y1];x=from[0]+(to[0]-from[0])*v;y=from[1]+(to[1]-from[1])*v-Math.sin(v*Math.PI)*8;k='leap';}else{const w=Math.floor(t*4+i*3)%16;k=w===0?'bl':w%4===1?'sit2':'sit';}
   const lf=k==='leap'&&(u>=.5?x0:x1)<(u>=.5?x1:x0);b.push({k:'td'+k+(lf?1:0),x:Math.round(x)-6,y:Math.round(y)-7,w:13,h:8,z:Math.round(Math.max(y0,y1)),cv:td(k,lf)});});
  if(!HAS())return;
  /* asleep in the dam: his back and his shut eyes. One eye line opens a crack for a second every 11 s */
  const dy=ea>=0?Math.round(29*(1-ez((ea-.55)/.75))-(ea>1.2&&ea<1.36?2:0)):29,up=ea>=1.3;
  let br=[0,0,1,1,2,2,1,1][Math.floor(t*(up?4:2))%8],s=0,m=0,u=0,p=0,e='shut';
  if(!(ea>=0)){br=br>1?1:br;const w=t%11;e=w>9.6&&w<10.8?'crack':'shut';}
  else if(ea<.55){br=0;e=ea<.2?'shut':ea<.36?'crack':'open';}
  else if(ea<1.3){br=0;e='open';}
  else{u=Math.min(1,Math.floor((ea-1.3)/.7*4)/4);p=Math.floor(t*6)%8;const w=(ea-1.9)%8;if(w>=0&&w<.9){s=w<.12?1:w<.24?2:w<.6?3:w<.74?2:1;e='half';br=0;}else e=t%4<.1||t%4>3.9?'half':t%4<.2?'shut':'open';}
  if(go>=0){u=1;br=0;s=0;p=0;e='wide';m=go<.1?4:go<.68?9:0;if(go>=.68){e=go<.8?'half':'shut';s=go<.86?3:go<.98?2:go<1.08?1:0;}}
  const c=pose(br,s,m,u,p,e),Y=MY+dy+(go>=.1&&go<.2?1:0),key=[br,s,m,u,p,e].join(),S=wet(c,Y,k4,key);
  b.push({k:'sb'+key+Y+k4,x:S.x,y:S.y,w:S.w,h:S.h,cv:S.cv,z:146});
  /* the ring where he breaks the water */
  {const w=dy>20?28:dy>8?36:40,sx=MX-w/2+(dy>16?1:3);b.push({k:'rg'+k4+':'+w,x:Math.round(sx),y:WL-2,w:w+8,h:4,cv:ring(k4,w),z:146.5});}
  /* the water he throws up as he rises */
  if(ea>.6&&ea<1.9)for(let i=0;i<14;i++){const v=ea-.6-hs(i,2)*.5;if(v<0||v>.7)continue;const d=(hs(i,5)-.5)*46,x=MX+5+d*(.6+v*.7),y=WL-3-(26+hs(i,7)*26)*v+60*v*v;if(y>WL)continue;b.push({k:'dr'+(i%2),x:Math.round(x),y:Math.round(y),w:2,h:3,cv:drop(i%2),z:147});}
  /* fumes off his back: they start once he is up, climb and curl over his head to the left; 9 puffs on a whole 4.5 s cycle */
  if(ea>1.6){const on=Math.min(1,(ea-1.6)/2),F=[];for(let k=0;k<9;k++){const v=((t/4.5+k/9)%1+1)%1;if(v>on)continue;const a=[[89,130],[92,116],[88,104],[75,98],[59,97],[44,95]],q=v*5,i=Math.min(4,Math.floor(q)),fr=q-i,x=a[i][0]+(a[i+1][0]-a[i][0])*fr+Math.sin(k*2.4)*1.5,y=a[i][1]+(a[i+1][1]-a[i][1])*fr+Math.cos(k*1.7)*1.3,n=v<.12?0:v<.3?1:v<.75?2+(k%2):v<.9?2:1;F.push([v,{k:'pf'+n+(v>.85?2:k%2),x:Math.round(x)-6,y:Math.round(y)-5,w:13,h:11,cv:puff(n,v>.85?2:k%2),z:145+v*.1}]);}F.sort((a,c2)=>c2[0]-a[0]);F.forEach((q,i)=>{q[1].z=145+i*.01;b.push(q[1]);});}
  if(go>=0){const T=tongue(go);if(T)b.push(T);}
  if(ms&&ms.cur>=1&&!(ea>=0))F1();
 }};
/* his poses made ahead of time, one a few frames apart, while the player walks the last leg */
let WQ=null,wn=0;function F1(){if(!WQ){WQ=[];for(const e of['shut','crack','open'])WQ.push([0,0,0,0,0,e]);for(const u of[.25,.5,.75])WQ.push([0,0,0,u,0,'open']);for(let p=0;p<8;p++)WQ.push([[0,0,1,1,2,2,1,1][p],0,0,1,p,'open']);for(const s of[1,2,3])WQ.push([0,s,0,1,0,'half']);WQ.push([0,0,4,1,0,'wide'],[0,0,9,1,0,'wide']);}if(WQ.length&&++wn%4===0)pose(...WQ.shift());}
};if(typeof MPF!=='undefined')MPF.spawn=f;else f();})();
