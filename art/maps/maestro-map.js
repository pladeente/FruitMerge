/* ---------- The Maestro's map (art/maps/maestro-map.js, 19 Dec 2026): Midnight in the Bandstand Park.
 A night park where the music never stops. A violet night sky with a crescent moon and a city skyline, the concert hall's copper dome lit up in the middle of it.
 Top terrace: the bandstand (burgundy roof, gold trim, cream iron posts, a lantern glowing inside), an advertising column with concert posters, gas lamps, a bench, trimmed hedges.
 Middle terrace: a round parquet dance floor under a string of coloured bulbs, where two ghost couples waltz; a grand piano with its lid up plays itself to an empty stool.
 The floor: the orchestra left its chairs, stands, a cello and a scatter of sheet music; on the right, the conductor's podium with five footlights.
 The Maestro (maestro.js parts) stands on the podium at the boss stop, at 2/3 of his jar size: notes spiral in, the footlights come on one by one, he dithers in, then his gloves pop in and he conducts.
 Everything keeps one tempo: a beat every half second, a bar every 2 s (the piano keys, the bulbs, his baton, the notes). His blink comes every third bar, so his loop is a whole 6 s.
 Requires map-kit.js, nb-kit.js, maestro.js and nbmap.js. ---------- */
(function(){const{W,H,hs,by,cg,px,ob,ol,ball,rope,rect,grid,sprs,sky,stars,moon,terraces,wall,lane,signs,rock,bush,lamp,leafTree}=MK;
const C={sky:['#0a0920','#100d2a','#171234','#1e173e','#271c48','#312152','#3d275a','#4b2d62','#5a3468'],star:['#b8b0e0','#fff4c8'],
 moon:['#6a6288','#fff6d8','#e6dab6','#b4a88c'],city:['#2a2048','#211a3e','#1a1534','#140f2a'],win:['#ffd27a','#e8a050','#a8683a'],dome:['#6aa094','#4c8078','#386860','#28504c'],
 g1:['#4a6a54','#3c5c4a','#304e40','#243e34','#1a3028'],g2:['#46644e','#385644','#2c483a','#203a30','#162c26'],g3:['#425e4a','#344f40','#284236','#1d342c','#142620'],glow:['#86a466','#6e8c58','#5c7a4e'],
 stone:['#9a8ca8','#7e7290','#625878','#4a4060','#322a48'],brick:['#8a4a4a','#703a40','#582c36','#40202a','#2a1420'],path:['#b4a698','#9c8e82','#84786e','#6c625a','#544c46'],
 wood:['#c08a54','#9e6c3e','#7c5230','#5a3a24','#3a2418'],park:['#d2a26a','#b4844e','#94683c','#6e4a2a'],iron:['#ece4d4','#c8c0b0','#9c9488','#6c665e'],blk:['#5a5674','#3a3652','#24223a','#14121e'],
 red:['#d24a52','#a83040','#7e2034','#561428'],gold:['#ffe48a','#f0bc48','#c48a2c','#8a5a1c'],lamp:['#fff2b0','#ffc860'],paper:['#f4ecd8','#d8ccb4','#a89c88'],
 bulb:[['#ff7a6a','#a83a3a'],['#ffd25a','#a8802a'],['#7ad4ff','#2a6a9a'],['#9aff8a','#3a8a3a']],leaf:['#4e7a52','#3c6646','#2e5238','#22402c','#163020'],
 note:['#ffe8a0','#d8a84a'],ghost:['#e8f2ff','#b8cce8','#8aa2c8','#5a6e98'],mute:['#7a6a9a','#5a4c7a']};
const sp=sprs(),R=2/3,MX=63,MY=141;
const LAMPS=[[60,46],[4,57],[40,76],[91,150]];
/* -------- still world -------- */
/* the skyline: houses and towers along the horizon, a few warm windows, and the concert hall with its copper dome in the middle */
function skyline(G){const top=x=>{if(x>=52&&x<=80)return null;const b=Math.floor(x/6),h=4+Math.floor(hs(b,7)*7)+(x>=20&&x<=23?7:0);return mT(x)-h;};
 for(let x=0;x<W;x++){const t=top(x);if(t==null)continue;const b=Math.floor(x/6),i=x-b*6;for(let y=t;y<=mT(x);y++){let c=i===0?C.city[3]:y===t?C.city[0]:C.city[1];
  if(y>t+1&&y<mT(x)-1&&i>1&&i<5&&(y-t)%3===1&&hs(x,y)>.55)c=hs(y,x)>.4?C.win[0]:C.win[1];px(G,x,y,c);}}
 /* a spire on one tower */for(let j=0;j<4;j++)px(G,21+(j>2?1:0),top(21)-1-j,C.city[0]);px(G,22,top(21)-5,C.win[0]);
 /* the concert hall: a wide front with lit arched windows, a pediment, and a dome on a drum */
 const hz=mT(66),fx0=54,fx1=78;for(let x=fx0;x<=fx1;x++)for(let y=hz-8;y<=hz;y++){const i=x-fx0;let c=y===hz-8?C.city[0]:(i%4===0?C.city[0]:C.city[1]);
  if(i%4===2&&y>hz-7&&y<hz-1)c=y===hz-6?C.win[1]:C.win[0];if(i%4===2&&y===hz-7)c=C.city[0];px(G,x,y,c);}
 for(let j=0;j<4;j++)for(let x=fx0+2+j*3;x<=fx1-2-j*3;x++)px(G,x,hz-9-j,j===3||x===fx0+2+j*3||x===fx1-2-j*3?C.city[0]:C.city[1]);
 for(let x=60;x<=72;x++)for(let y=hz-17;y<=hz-13;y++)px(G,x,y,(x-60)%3===1&&y>hz-16?C.win[1]:C.city[1]);
 for(let y=-6;y<=0;y++)for(let x=-7;x<=7;x++){const d=Math.hypot(x/7.2,y/6.4);if(d>1)continue;const l=-x*.09-y*.04+(1-d)*.3+by(x,y)*.15;px(G,66+x,hz-18+y,l>.45?C.dome[0]:l>.15?C.dome[1]:l>-.15?C.dome[2]:C.dome[3]);}
 px(G,66,hz-25,C.gold[1]);px(G,66,hz-26,C.gold[0]);px(G,66,hz-27,C.gold[2]);for(let k=0;k<3;k++)px(G,67+k,hz-27,k===2?C.red[1]:C.red[0]);}
/* the bandstand: a stone plinth with steps, cream iron posts and railing, a shadowed inside with a lantern, a scalloped burgundy roof with gold trim */
function bandstand(G){const x0=64,x1=94,cx=79;ob(G);
 /* plinth */rect(G,x0,52,x1-x0+1,5,(i,j)=>j===0?C.stone[0]:i===0||i===x1-x0?C.stone[3]:j===4?C.stone[3]:(i+(j*3))%9===0?C.stone[3]:C.stone[1+(j>2?1:0)]);
 rect(G,cx-4,56,9,2,(i,j)=>j===0?C.stone[1]:C.stone[2]);
 /* inside, in shadow, then the posts and the rail */rect(G,x0+1,38,x1-x0-1,14,(i,j)=>j<2?C.red[3]:'#24142c');
 /* chairs and stands inside, as dark shapes */for(const xx of[70,76,84,89]){px(G,xx,49,'#3a2236');px(G,xx,50,'#3a2236');px(G,xx+1,49,'#3a2236');px(G,xx+1,51,'#3a2236');px(G,xx,51,'#3a2236');}
 for(const xx of[73,87]){for(let y=45;y<=51;y++)px(G,xx,y,'#3a2236');rect(G,xx-1,44,3,2,'#4a2c40');}
 for(const xx of[x0,70,cx,88,x1]){for(let y=38;y<=51;y++)px(G,xx,y,y===38||y===39?C.iron[0]:xx===x0?C.iron[2]:C.iron[1]);px(G,xx-1,39,C.iron[2]);px(G,xx+1,39,C.iron[2]);}
 for(let x=x0+1;x<x1;x++){px(G,x,46,C.iron[1]);px(G,x,51,C.iron[2]);if((x-x0)%2===0&&x!==cx)for(let y=47;y<51;y++)px(G,x,y,C.iron[2]);}
 /* the roof: a gold band with a scalloped valance, the cone above */
 rect(G,x0-1,36,x1-x0+3,2,(i,j)=>j===0?C.gold[1]:C.gold[2]);for(let x=x0-1;x<=x1+1;x++){if(((x-x0+1)%3)!==2)px(G,x,38,C.gold[3]);}
 for(let y=22;y<36;y++){const hw=Math.round((y-22)/13*17);for(let x=cx-hw;x<=cx+hw;x++){const i=x-cx,rib=Math.abs(i)%5===0&&y>24;let c=i<-hw*.4?C.red[0]:i<hw*.3?C.red[1]:C.red[2];if(rib)c=C.red[3];if(y===35)c=C.red[3];px(G,x,y,c);}}
 rect(G,cx,19,1,3,C.gold[2]);px(G,cx,18,C.gold[0]);ball(G,cx,21,1.3,1.2,[C.gold[0],C.gold[1],C.gold[2],C.gold[3],C.gold[3]]);ol(G);
 /* the lantern glowing in the middle */ob(G);px(G,cx,40,C.iron[3]);rect(G,cx-1,41,3,3,(i,j)=>i===1&&j===1?C.lamp[0]:C.lamp[1]);ol(G);}
/* the advertising column: a green iron cap, a cream drum covered in concert posters */
function column(G,x,y){ob(G);const w=8,top=y-17;for(let j=0;j<17;j++)for(let i=0;i<w;i++){const sh=i===0?0:i<5?1:i<7?2:3;px(G,x+i,top+j,C.paper[Math.min(2,sh)]);}
 const posters=[[1,2,3,5,C.red],[4,1,4,6,[C.dome[1],C.dome[2],C.dome[3]]],[0,9,3,6,[C.gold[1],C.gold[2],C.gold[3]]],[3,9,4,5,[C.mute[0],C.mute[1],C.mute[1]]]];
 for(const[a,b2,pw,ph,P]of posters)for(let j=0;j<ph;j++)for(let i=0;i<pw;i++){const X=a+i;px(G,x+X,top+b2+j,X>=6?P[2]:j===0?P[0]:P[1]);}
 px(G,x+2,top+4,C.paper[0]);px(G,x+3,top+3,C.paper[0]);px(G,x+3,top+4,C.paper[0]);px(G,x+5,top+3,C.note[0]);px(G,x+5,top+4,C.note[0]);
 for(let i=-1;i<=w;i++){px(G,x+i,top-1,i<2?C.leaf[1]:C.leaf[3]);px(G,x+i,y,C.leaf[3]);}for(let j=-4;j<-1;j++){const hw=Math.round((j+5)*1.3);for(let i=-hw;i<=hw;i++)px(G,x+3.5+i,top+j,i<0?C.leaf[1]:C.leaf[2]);}px(G,x+3,top-5,C.gold[1]);
 ol(G);}
function bench(G,x,y){ob(G);rect(G,x,y-5,11,1,C.park[0]);rect(G,x,y-4,11,1,C.park[2]);rect(G,x,y-3,11,1,C.park[1]);rect(G,x,y-2,11,1,C.park[3]);for(const xx of[x+1,x+9]){px(G,xx,y-1,C.blk[1]);px(G,xx,y,C.blk[2]);px(G,xx,y-6,C.blk[1]);}ol(G);}
/* the grand piano, seen from the keyboard side: a black case, the keys, the lid propped open on its stick showing the gold frame and strings, three legs, an empty stool */
function piano(G){ob(G);
 /* lid, propped up: a dark wedge rising to the right */for(let x=69;x<=92;x++){const t=Math.round(76-(x-69)*.42);for(let y=t;y<=76;y++)px(G,x,y,y===t?C.blk[0]:x>88?C.blk[3]:C.blk[2]);}
 /* the gold frame and strings in the gap under the lid */for(let x=71;x<=91;x++){px(G,x,77,(x%3===0)?C.gold[2]:C.gold[1]);px(G,x,78,x%2?C.gold[3]:C.gold[2]);}
 /* the case: the long side, curving down at the tail */for(let x=68;x<=93;x++){const cut=x>89?Math.round((x-89)*.8):0;for(let y=79;y<=84-cut;y++)px(G,x,y,y===79?C.blk[0]:y===80?C.blk[1]:x<70?C.blk[1]:C.blk[2]);}
 /* the keyboard on the front, the keybed under it */for(let x=69;x<=83;x++){px(G,x,81,(x-69)%7===1||(x-69)%7===2||(x-69)%7===4||(x-69)%7===5||(x-69)%7===6?C.blk[3]:C.iron[1]);px(G,x,82,C.iron[0]);px(G,x,83,C.blk[3]);}
 rect(G,68,81,1,3,C.blk[1]);rect(G,84,81,1,3,C.blk[1]);
 /* the prop stick */for(let j=0;j<4;j++)px(G,85+Math.round(j*.3),75-j,C.wood[2]);
 /* legs with gold castors */for(const lx of[70,82,92]){for(let y=85;y<=91;y++)px(G,lx,y,y===85?C.blk[1]:C.blk[2]);px(G,lx,92,C.gold[2]);}
 /* pedals */px(G,76,88,C.gold[1]);px(G,77,88,C.gold[1]);for(let y=85;y<88;y++)px(G,76,y,C.blk[2]);ol(G);
 /* the empty stool */ob(G);rect(G,73,87,6,1,C.red[1]);rect(G,73,88,6,1,C.red[3]);for(const lx of[73,78]){for(let y=89;y<=91;y++)px(G,lx,y,C.blk[1]);}ol(G);}
/* the floor: music stands, chairs, a cello against one, a toppled chair */
function stand(G,x,y){ob(G);for(let j=1;j<10;j++)px(G,x,y-j,C.blk[1]);px(G,x-2,y,C.blk[2]);px(G,x-1,y-1,C.blk[2]);px(G,x+2,y,C.blk[2]);px(G,x+1,y-1,C.blk[2]);px(G,x,y,C.blk[2]);
 /* the desk, a ledge, the open music on it */rect(G,x-3,y-10,7,1,C.blk[2]);rect(G,x-3,y-14,7,4,(i,j)=>i===3?C.paper[2]:j%2?C.paper[0]:(i===1||i===5)?C.blk[1]:C.paper[1]);ol(G);}
function chair(G,x,y,f){ob(G);rect(G,x,y-4,5,1,C.red[1]);rect(G,x,y-3,5,1,C.red[3]);const bx=f>0?x+4:x;for(let j=0;j<6;j++)px(G,bx,y-4-j,C.wood[2]);rect(G,bx-(f>0?1:0),y-10,2,1,C.wood[1]);for(const lx of[x,x+4]){px(G,lx,y-2,C.wood[3]);px(G,lx,y-1,C.wood[3]);px(G,lx,y,C.wood[4]);}ol(G);}
function cello(G,x,y){ob(G);ball(G,x,y-4,3,3.4,[C.wood[0],C.wood[1],C.wood[2],C.wood[3],C.wood[4]]);ball(G,x+1,y-9,2.3,2.4,[C.wood[0],C.wood[1],C.wood[2],C.wood[3],C.wood[4]]);
 for(let j=0;j<8;j++)px(G,x+1+Math.round(j*.25),y-11-j,C.blk[2]);px(G,x+3,y-19,C.blk[1]);px(G,x+4,y-19,C.blk[2]);for(let j=-5;j<=0;j++)px(G,x+Math.round(j*-.2),y-3+j,C.paper[1]);px(G,x,y,C.blk[2]);ol(G);}
function toppled(G,x,y){ob(G);rect(G,x,y-1,9,1,C.wood[2]);rect(G,x+3,y-3,1,2,C.wood[3]);rect(G,x+7,y-3,1,2,C.wood[3]);rect(G,x+2,y-4,5,1,C.red[1]);rect(G,x+2,y-5,5,1,C.red[0]);ol(G);}
/* the podium: a round wooden stage with a brass edge, five footlight shells on its front (lit by fx) */
const PRX=20.5,PRY=4.6,PCY=139.8,pbot=x=>{const u=(x+.5-MX)/PRX;return Math.abs(u)>=1?null:Math.round(PCY+PRY*Math.sqrt(1-u*u)-.5);};
function podium(G){ob(G);for(let x=MX-21;x<=MX+21;x++){const yb=pbot(x);if(yb==null)continue;const u=(x+.5-MX)/PRX,yt=Math.round(PCY-PRY*Math.sqrt(1-u*u)+.5);
  /* the top: rings of planks round the middle, lit from the back */for(let y=yt;y<=yb;y++){const d=Math.hypot(u,(y+.5-PCY)/PRY),ring=Math.floor(d*4);px(G,x,y,y===yt?C.wood[0]:(d*4-ring)<.22?C.wood[3]:ring%2?C.wood[1]:C.wood[2]);}
  /* the front: a gold rim, then the dark face the footlights sit in */px(G,x,yb+1,C.gold[1]);px(G,x,yb+2,u<-.6?C.wood[3]:C.wood[4]);px(G,x,yb+3,C.wood[4]);}ol(G);}
const world=function(){const G=cg();sky(G,C.sky,{pw:1.25,lx:17,ly:9,lr:15,la:.9});stars(G,22,C.star,20,[17,9,9]);moon(G,17,9,6,C.moon);
 skyline(G);
 terraces(G,{g1:C.g1,g2:C.g2,g3:C.g3,nx:12,ny:7,tint:(x,y,z,col,v,d)=>{
  /* lamp light pooled on the grass */for(const[lx,ly]of LAMPS){const r=Math.hypot(x-lx-2,(y-ly)*1.5);if(r<7&&(7-r)/7*1.4>d)return v<2?C.glow[0]:v<3?C.glow[1]:C.glow[2];}
  /* the dance floor: herringbone parquet with a brass rim */if(z===3){const u=(x+.5-13)/11.5,w=(y+.5-86)/5;const q=u*u+w*w;if(q<=1){if(q>.82)return C.gold[q>.93?3:2];const hb=((x+(y>>1))>>1)%2;return(y%2?hb:1-hb)?C.park[1]:C.park[2];}}
  /* sheet music dropped on the floor */if(z===5){for(const[sx,sy]of[[6,152],[16,156],[21,150],[34,157]])if(x>=sx&&x<sx+3&&y>=sy&&y<sy+2)return(x-sx===1&&y===sy)?C.paper[2]:C.paper[0];}
  return null;}});
 wall(G,2,C.brick,{st:'brick',moss:[C.leaf[2],C.leaf[3]]});wall(G,4,C.stone,{st:'stone',moss:[C.leaf[2],C.leaf[3]]});
 lane(G,{p:C.path,f:C.stone,st:'cobble'});
 /* the top terrace */bush(G,4,38,3,C.leaf,3);column(G,9,51);bandstand(G);for(const[lx,ly]of LAMPS)lamp(G,lx,ly,[C.blk[0],C.blk[1],C.blk[2],C.blk[3]],C.lamp);bench(G,9,59);bush(G,48,58,2.6,C.leaf,3);
 /* the middle terrace: the bulb string's poles, the piano */for(const[px0,top]of[[1,73],[25,73]]){ob(G);for(let y=top;y<=90;y++)px(G,px0,y,y===top?C.iron[1]:C.blk[1]);px(G,px0,91,C.blk[2]);ol(G);}
 ob(G);for(let x=2;x<25;x++){const y=73+Math.round(Math.sin((x-1)/24*Math.PI)*4);px(G,x,y,C.blk[2]);}ol(G);
 piano(G);bush(G,46,100,2.4,C.leaf,2);leafTree(G,93,96,7,C.leaf,C.wood,{n:6});
 /* the floor */stand(G,7,124);stand(G,15,128);chair(G,2,136,1);cello(G,8,139);chair(G,15,140,-1);toppled(G,4,147);stand(G,19,146);rock(G,90,128,2,1.5,C.stone);
 podium(G);return MK.cv(G);};
const fore=function(){const G=cg();bush(G,4,163,5,C.leaf,3);bush(G,92,164,5,C.leaf,3);return MK.cv(G);};
const sign=signs({post:C.wood,board:C.park,cloth:C.red,orn:G=>{px(G,6,4,C.note[0]);px(G,6,5,C.note[0]);px(G,5,6,C.note[0]);px(G,7,4,C.note[1]);},born:G=>{px(G,13,6,C.note[0]);px(G,13,7,C.note[0]);px(G,12,8,C.note[0]);px(G,14,6,C.note[1]);}});
/* -------- live parts -------- */
const NOTE=[['..ab','..a.','..a.','aaa.','aa..'],['.abbb','.a..b','.a..b','aaaaa','aa.aa']];
const note=(k,i)=>sp('mn'+k+i,5,5,G=>grid(NOTE[i],{a:C.note[0],b:C.note[1]},G,0,0));
/* the boss: every part shrunk to 2/3 once and cached; each frame is composed from them on one canvas (70 x 54, origin at 30,50) */
const OX=30,OY=50,FW=70,FH=54;
const part=(k,b)=>NBM.mem('mp'+k,()=>NBM.shrink(NBM.comp([[b,0,0]]),R));
function put(g,s,x,y){g.drawImage(s.cv,OX+Math.round(x*R)-s.ox,OY+Math.round(y*R)-s.oy);}
/* the baton: too thin to survive shrinking, so it is drawn again on the map grid, a white stick with a dark edge, from the fist along the jar baton's direction */
function baton(g,hx,hy,bat){const L=Math.hypot(bat[0],bat[1]),ux=bat[0]/L,uy=bat[1]/L,x0=OX+Math.round((hx+ux*2)*R),y0=OY+Math.round((hy-4+uy*2)*R),n=13,pts=[];
 for(let i=3;i<=n;i++)pts.push([Math.round(x0+ux*i),Math.round(y0+uy*i)]);const S=new Set(pts.map(p=>p+''));
 g.fillStyle=MK.K;for(const[x,y]of pts)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!S.has([x+a,y+b]+'')&&!(Math.abs(x+a-x0)+Math.abs(y+b-y0)<4))g.fillRect(x+a,y+b,1,1);
 for(const[x,y]of pts){g.fillStyle='#fff6e0';g.fillRect(x,y,1,1);}}
const PAT=[[0,6],[-8,2],[7,1.5],[1,-6]],cl=(v,a,b)=>Math.max(a,Math.min(b,v)),smt=u=>u*u*(3-2*u);
/* o: f (0..15, 8 a second: beat f>>2), blink, eyes, mouth, lh, rh (0/1 visible), fade (dither 0..1) */
function frame(o){const k=JSON.stringify(o);return NBM.mem('mf'+k,()=>{const c=NBM.mk(FW,FH),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const f=o.f,bt=f>>2,sub=f&3,u=smt(sub/4),a=PAT[bt],b=PAT[(bt+1)%4],arc=-2.4*Math.sin(Math.PI*sub/4),rh=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+arc+(sub===0?1.2:0)];
 let bat=[Math.round(cl((b[0]-a[0])*.5+(bt===3?-2:2),-1,1)),Math.round(cl((b[1]-a[1])*.3-.8+(bt===0?.6:0),-1,1))];if(!bat[0]&&!bat[1])bat=[1,-1];
 const eyes=o.eyes||(o.blink?'closed':'open'),mouth=o.mouth||(bt===0&&sub<2?'open':bt===2&&sub<2?'o':'hum');
 const dip=sub<2&&bt%2===0?1:0;
 put(g,part('nk',MAE.neck(0)),0,0);
 {const s=part('b'+eyes+mouth,MAE.bell({mouth,eyes,look:[-1,1],turn:-.25,hot:0,dent:0}));g.drawImage(s.cv,OX-s.ox,OY+Math.round(MAE.BY*R)-s.oy+dip);}
 put(g,part('c'+(f%8)+bt,MAE.cab({lamp:bt,flash:sub===0?1:0,rec:f%8,crank:f%8,arm:'play',hot:0})),0,0);
 if(o.lh)put(g,part('hl'+(sub>1?1:0),MAE.hand({side:-1,pose:'open'})),-31,-31+(sub>1?1:0));
 if(o.rh){const hx=31+Math.round(rh[0]),hy=-34+Math.round(rh[1]);put(g,part('hr'+bat.join(','),MAE.hand({side:1,pose:'baton',bat})),hx,hy);baton(g,hx,hy,bat);}
 if(o.fade<1){const im=g.getImageData(0,0,FW,FH),D=im.data;for(let y=0;y<FH;y++)for(let x=0;x<FW;x++)if(by(x,y)>=o.fade)D[(y*FW+x)*4+3]=0;g.putImageData(im,0,0);}
 return c;});}
/* the ghost couples: the jar's own waltzing pair (MAE.ghost), shrunk to half and made see-through */
const ghost=fr=>NBM.mem('mg'+fr,()=>{const s=NBM.shrink(NBM.comp([[MAE.ghost({fr}),0,0]]),.5),c=NBM.mk(s.w,s.h),g=c.getContext('2d');g.drawImage(s.cv,0,0);const im=g.getImageData(0,0,s.w,s.h),D=im.data;for(let i=3;i<D.length;i+=4)if(D[i])D[i]=200;g.putImageData(im,0,0);return{cv:c,w:s.w,h:s.h,ox:s.ox,oy:s.oy};});
const KEYX=[70,73,74,77,79,80,82],BULB=[3,6,9,12,15,18,21,24];
MAPS.maestro={world,fore,sign,
 fx(b,t,P,st){const q8=Math.floor(t*8),f=q8%16,bt=f>>2,bar=Math.floor(t/2);
  /* notes drifting through the night sky, wrapping off the map */
  [[0,7,.9,0],[1,15,1.3,30],[0,21,1.1,64],[1,11,.7,88]].forEach(([i,y,v,ph],n)=>{const span=W+14,x=Math.round(((t*v+ph)%span+span)%span)-7,yy=y+Math.round(Math.sin((t/4+n/4)*Math.PI*2));b.push({k:'mn'+n,x,y:yy,w:5,h:5,bk:1,cv:note(n,i)});});
  /* the bulb string: one colour of four lights up on each beat */
  BULB.forEach((x,i)=>{const y=73+Math.round(Math.sin((x-1)/24*Math.PI)*4)+1,on=(i%4)===bt,col=C.bulb[i%4];b.push({k:'mb'+i+on,x,y,w:1,h:2,bk:1,cv:sp('mb'+(i%4)+on,1,2,G=>{px(G,0,0,on?col[0]:col[1]);px(G,0,1,on?col[1]:C.blk[2]);})});});
  /* the ghost couples waltz round the floor: one lap every 8 s, half a turn on each beat */
  for(let n=0;n<2;n++){const a=(t/8+n/2)*Math.PI*2,x=Math.round(13+Math.cos(a)*6.5),y=Math.round(87+Math.sin(a)*2.4),fr=(q8>>1)%8,s=ghost(fr);b.push({k:'mg'+n,x:x-s.ox,y:y-s.oy,w:s.w,h:s.h,cv:s.cv,z:y});}
  /* the piano plays itself: two keys dip on every beat, a note rises from the strings and fades out */
  {const k1=KEYX[(bar*3+bt)%7],k2=KEYX[(bar*5+bt*2+3)%7],sb=f&3;if(sb<2)for(const kx of[k1,k2])b.push({k:'mk'+kx,x:kx,y:82,w:1,h:1,z:92.5,cv:sp('mkd',1,1,G=>px(G,0,0,C.iron[2]))});
   for(let j=0;j<2;j++){const u=((t+j)%2)/2,x=74+j*8+Math.round(Math.sin(u*6)*1),y=Math.round(74-u*14);if(u>.7&&by(x,y)<(u-.7)/.3)continue;b.push({k:'mpn'+j,x,y,w:5,h:5,z:92,cv:note('p'+j,j)});}}
  /* fireflies over the park, on closed loops, each blinking on a whole cycle */
  for(let i=0;i<7;i++){const P2=6+(i%3)*3,a=(t/P2+hs(i,2))*Math.PI*2,cx=[30,52,8,44,86,60,30][i],cy=[52,40,64,96,100,120,108][i],x=Math.round(cx+Math.cos(a)*4),y=Math.round(cy+Math.sin(a*2)*2);if((t+i*.7)%3>1.8)continue;b.push({k:'mff'+i,x,y,w:1,h:1,bk:1,cv:sp('mff',1,1,G=>px(G,0,0,'#e8ff9a'))});}
  /* the boss stop: notes spiral in, the footlights come on, the Maestro dithers in, his gloves pop in, then he conducts */
  const ea=MK.ST.ea,on=ea>=0;
  for(let i=0;i<5;i++){const lx=MX-15+i*7,ly=Math.max(pbot(lx),pbot(lx+1))+2,lit=on&&ea>=.8+i*.15,flash=lit&&ea>2.3&&i===((bt*2+bar)%5)&&(f&3)<2;b.push({k:'mfl'+i,x:lx,y:ly,w:2,h:2,z:147,cv:sp('mfl'+(lit?flash?2:1:0),2,2,G=>{const c0=lit?flash?'#ffffff':C.lamp[0]:C.blk[1],c1=lit?C.lamp[1]:C.blk[2];px(G,0,0,c0);px(G,1,0,c0);px(G,0,1,c1);px(G,1,1,c1);})});
   if(lit)b.push({k:'mfg'+i,x:lx-1,y:ly-3,w:4,h:2,z:147,cv:sp('mfg',4,2,G=>{for(let x=0;x<4;x++)for(let y=0;y<2;y++)if(by(x,y)<(y?.5:.3))px(G,x,y,C.lamp[0]);})});}
  /* while the player walks the last stretch, his conducting frames are built one a call, so the stop never stalls */
  if(!on){if(st&&st.cur>=1){const n=MAPS.maestro.wn=(MAPS.maestro.wn||0)+1;if(n<=48){const ff=(n-1)%16,bk=Math.floor((n-1)/16);frame({f:ff,blink:bk===2&&ff>=9&&ff<=10?1:0,eyes:undefined,mouth:undefined,lh:1,rh:1,fade:1});}}return;}
  if(ea<1.1)for(let i=0;i<8;i++){const u=Math.min(1,Math.max(0,(ea-i*.04)/.9)),a=i*.785+u*4,r=(1-u)*34,x=Math.round(MX+Math.cos(a)*r*1.1),y=Math.round(118+Math.sin(a)*r*.8);if(u>=1)continue;b.push({k:'msp'+i,x:x-2,y:y-2,w:5,h:5,cv:note('s'+(i%2),i%2)});}
  if(ea<1)return;
  const fade=ea<1.8?Math.ceil((ea-1)/.8*4)/4:1,lh=ea>=1.9,rh=ea>=2.1,intro=ea<2.4,ff=intro?0:f;
  const cv=frame({f:ff,blink:!intro&&bar%3===2&&f>=9&&f<=10?1:0,eyes:ea<1.6?'closed':undefined,mouth:ea<1.7?'shut':intro?'hum':undefined,lh:lh?1:0,rh:rh?1:0,fade});
  b.push({k:'mboss',x:MX-OX,y:MY-OY,w:FW,h:FH,cv,z:147});
  /* the gloves arrive with a ring of sparkle */
  for(const[t0,hx,hy]of[[1.9,MX-21,MY-21],[2.1,MX+21,MY-23]]){const u=ea-t0;if(u<0||u>.3)continue;for(let k=0;k<8;k++){const a=k*.785+(k%2?.4:0),r=(3+u*26)*(k%2?.7:1);b.push({k:'msk'+t0+k,x:Math.round(hx+Math.cos(a)*r),y:Math.round(hy+Math.sin(a)*r),w:1,h:1,cv:sp('msk',1,1,G=>px(G,0,0,'#fff6c8'))});}}}};
})();
