/* The Masks (Comedy and Tragedy), a Duet boss from Dee's drawing: the art core (TMK), the jar scene (FXS.B_masks), its sounds and its map (MPF.masks). The rule is in engine.js (the tm* names). Loads after fx.js, mapset.js and rogue-ui.js; fxlab.html loads it after fx.js.
   TMK: every mask face and every pose of both performers is built here once as a cell map (a Map of 'i,j' -> colour on the boss grid, fxBP) and cached.
   Nothing is rotated, squashed or re-rasterised per frame: the scene only blits cached maps at whole-cell positions, so no pixel ever crawls. */
const TMK=(()=>{
 const K='#2a1a3a',E='#1a0d26';
 /* two lacquers: Comedy red with gold trim, Tragedy blue with silver trim. h highlight, l light, m mid, d dark, x deepest; t1..t4 trim light to dark */
 const PAL={c:{h:'#ffb8b0',l:'#ff6b6b',m:'#e63946',d:'#a3202c',x:'#6d1424',t1:'#fff6b8',t2:'#ffd43b',t3:'#e09600',t4:'#a86a1a',
   cl:['#f0505a','#c42a3a','#8f1a2c','#5e0e1e'],tr:['#fff6b8','#ffd43b','#e09600','#a86a1a'],hr:['#c8743e','#8c4422','#552812'],rb:['#ffd43b','#e09600']},
  t:{h:'#d4f0ff',l:'#7cc4ff',m:'#3a86ff',d:'#2a5cc0',x:'#1a3576',t1:'#ffffff',t2:'#dcd8e8',t3:'#a9a3bd',t4:'#6e6884',
   cl:['#5a6fd0','#3a49a8','#28337e','#1a2156'],tr:['#ffffff','#dcd8e8','#a9a3bd','#6e6884'],hr:['#4e5c96','#323d6e','#1f2648'],rb:['#dcd8e8','#a9a3bd']}};
 /* the mask outline: half width of each row, j=-9 (crown) to 9 (chin). A theatre mask: a high rounded brow, wide cheekbones, a tapering chin */
 const HW=[3,5,6,7,8,8,8,8,8,8,8,7,7,6,6,5,4,3,2];
 const stamp=(m,x,y,rows,map)=>rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch!=='.'&&map[ch]!=null)m.set((x+i)+','+(y+j),map[ch]);}});
 /* features, hand drawn per expression on the mask's own grid (x,y is the stamp's top left). Eyes and brows are drawn for the left side and
    mirrored for the right, because a mask is symmetric. Chars: E hole, w teeth, W tooth shade, q tongue, Q mouth depth, b brow (deep lacquer),
    r the bevel under a hole (deep lacquer), T a painted tear */
 const FEAT={
  /* Comedy: crescent eyes curled up like a smile, brows arched high, a wide grin up to the cheeks */
  grin:{eye:['.EEE.','EEEEE','EE.EE','E...E'],ey:[-6,-4],brow:['..bbb.','.b...b','b.....'],by:[-7,-8],cheek:1,
   mouth:['E.............E','EE...........EE','.EEwwwwwwwwwEE.','..EQQQQQQQQQE..','...EEqqqqqEE...','.....EEEEE.....'],my:[-7,1]},
  laugh:{eye:['.....','.EEE.','EEEEE','E...E'],ey:[-6,-4],brow:['..bbb.','.b...b','b.....'],by:[-7,-9],cheek:1,
   mouth:['E.............E','EE...........EE','.EEwwwwwwwwwEE.','.EQQQQQQQQQQQE.','..EQQqqqqqQQE..','...EEqqqqqEE...','.....EEEEE.....'],my:[-7,1]},
  manic:{eye:['E....','EEE..','.EEEE','..EEE'],ey:[-6,-4],brow:['b.....','.bb...','...bbb'],by:[-7,-7],cheek:1,
   mouth:['E.............E','EE...........EE','.EwEwEwEwEwEwE.','..EQQQQQQQQQE..','...EwEwEwEwE...','.....EEEEE.....'],my:[-7,1]},
  shock:{eye:['.EE.','EEEE','EEEE','.EE.'],ey:[-6,-4],brow:['.bbb.','b...b'],by:[-6,-8],cheek:0,
   mouth:['.EEE.','EEEEE','EQQQE','EEEEE','.EEE.'],my:[-2,2]},
  /* Tragedy: eyes sloping down and out, brows pinched up in the middle, a frown that falls to the chin, painted tears */
  sob:{eye:['...EE','.EEEE','EEEE.','EE...'],ey:[-6,-4],brow:['....bb','..bb..','bb....'],by:[-7,-8],cheek:-1,tear:1,
   mouth:['...EEEEEEE...','..EEEEEEEEE..','.EEEQQQQQEEE.','.EE.......EE.','..E.......E..'],my:[-6,2]},
  wail:{eye:['...EE','.EEEE','EEEEE','EEE..'],ey:[-6,-4],brow:['....bb','..bb..','bb....'],by:[-7,-8],cheek:-1,tear:1,
   mouth:['....EEEEE....','..EEEEEEEEE..','.EEQQQQQQQEE.','.EEQQqqqQQEE.','.EEEEEEEEEEE.','.E.........E.'],my:[-6,1]},
  hush:{eye:['.....','EEEEE','.EEE.','.....'],ey:[-6,-4],brow:['....bb','..bb..','bb....'],by:[-7,-8],cheek:-1,tear:1,
   mouth:['...EEEEEEE...','..EE.....EE..','.E.........E.'],my:[-6,3]},
  tshock:{eye:['.EE.','EEEE','EEEE','.EE.'],ey:[-6,-4],brow:['...bb','.bb..','b....'],by:[-6,-8],cheek:-1,tear:1,
   mouth:['.EEE.','EEEEE','EQQQE','EEEEE','.EEE.'],my:[-2,2]}};
 const CR=[[-1,-9],[-1,-8],[0,-7],[0,-6],[1,-5],[0,-4],[1,-3],[2,-2],[1,-1],[2,0],[3,1],[3,2],[4,3],[3,4],[4,5]]; /* the crack (the defeat), drawn once */
 function face(k,ex,crack){const P=PAL[k],F=FEAT[ex],m=new Map(),n=HW.length,j0=-9;
  for(let r=0;r<n;r++){const j=j0+r,hw=HW[r];for(let i=-hw;i<=hw;i++){let col;const edge=Math.abs(i)===hw||r===0||r===n-1||Math.abs(i)>HW[r-1]||Math.abs(i)>HW[r+1];
    if(edge){const lit=i<0&&j<4||j<-6;col=lit?(((i*3+j*5)&7)===0?P.t1:P.t2):(j>4||i>4?P.t4:P.t3);} /* the trim: lit upper left, dark lower right */
    else{const u=i*.7+j;col=u<-9?P.h:u<-6?P.l:u<-4?(((i+j)&1)?P.l:P.m):u<5?P.m:u<7?(((i+j)&1)?P.m:P.d):P.d;if(i===hw-1&&j>-7)col=P.d;}
    m.set(i+','+j,col);}}
  for(const[a,b]of[[-5,-7],[-4,-7],[-5,-6],[-6,-6]])m.set(a+','+b,P.h); /* the gloss on the brow */
  const map={E,w:'#fff8ec',W:'#e6d6c8',q:'#ff8fab',Q:'#4a1030',b:P.x,T:'#e3f3ff'};if(k==='t')map.Q='#0e1a3a';
  if(F.cheek===1)for(const sd of[-1,1]){for(const[a,b]of[[5,-1],[6,-1],[4,0],[5,0],[6,0],[5,1]])m.set((sd*a)+','+b,P.l);m.set((sd*5)+',-1',P.h);} /* round apple cheeks */
  if(F.cheek===-1)for(const sd of[-1,1])for(const[a,b]of[[6,0],[6,1],[5,2],[6,2]])m.set((sd*a)+','+b,P.d); /* hollow cheeks */
  const st=(rows,x,y,mir)=>{stamp(m,x,y,rows,map);if(mir){const w=rows[0].length;stamp(m,-x-w+1,y,rows.map(r=>r.split('').reverse().join('')),map);}};
  st(F.brow,F.by[0],F.by[1],1);st(F.eye,F.ey[0],F.ey[1],1);st(F.mouth,F.my[0],F.my[1],0);
  for(const[k2,v]of[...m])if(v===E){const[a,b]=k2.split(',').map(Number),u=a+','+(b+1);if(m.has(u)&&m.get(u)!==E&&m.get(u)!==map.w&&m.get(u)!==map.q&&m.get(u)!==map.Q){const c0=m.get(u);if(c0!==P.t1&&c0!==P.t2&&c0!==P.t3&&c0!==P.t4)m.set(u,P.x);}} /* a bevel under every hole: the mask has thickness */
  if(F.tear)for(const sd of[-1,1])for(const[a,b]of[[6,0],[6,1],[7,3]])if(m.get((sd*a)+','+b)!==E)m.set((sd*a)+','+b,'#e3f3ff'); /* painted tears under the outer corners */
  if(crack)for(const[a,b]of CR)if(m.has(a+','+b))m.set(a+','+b,E);
  return m;}
 const FC={};const fm=(k,ex,cr)=>{const key=k+ex+(cr?'x':'');return FC[key]||(FC[key]=face(k,ex,cr));};
 /* the eye glints: for each expression, the hole cells (left eye) a glint may sit on, looking left, ahead, right; the right eye mirrors */
 const GL={grin:[[-5,-2],[-4,-3],[-3,-2]],laugh:[],manic:[[-4,-2],[-3,-2],[-2,-2]],shock:[[-5,-2],[-4,-3],[-4,-2]],tshock:[[-5,-2],[-4,-3],[-4,-2]],sob:[[-5,-2],[-4,-2],[-3,-2]],wail:[[-5,-2],[-4,-2],[-3,-2]],hush:[]};
 /* ---- the performers ----
    Feet at (0,0), up is negative. The mask's centre sits at (0,-35) plus the pose's head offset. Built per pose from drawn parts:
    hair, ribbons, a skirt with folds, a bodice, puffed slashed sleeves, a ruff, the mask, white gloves (hand shapes are drawn grids).
    k: 'c' Comedy (red, gold), 't' Tragedy (blue, silver). */
 const GLV={w:'#ffffff',s:'#dcd6ea',d:'#b0a8c4'};
 const HAND={ /* left hand as drawn; the right hand is its mirror. 'o' glove, 's' glove shade */
  open:['.o.o.','.oooo','ooooo','.ooos','..os.'],fist:['.oo.','oooo','ooos','.ss.'],
  up:['o.o.o','o.o.o','ooooo','.ooos','..os.'],spread:['o.o.o','ooooo','.ooo.','.oos.'],
  pd:['.oo..','oooo.','.ooo.','..oo.','...o.','...o.'], /* a pointing finger, down and out */
  po:['..oo.....','.oooooooo','oooos....','.os......'], /* a finger pointing straight out to the side */
  back:['.ooo.','ooooo','ooooo','.ooo.']}; /* the back of the hand, laid on the brow */
 const D=(m,x,y,r,col)=>{const ri=Math.ceil(r);for(let j=-ri;j<=ri;j++)for(let i=-ri;i<=ri;i++)if(i*i+j*j<=r*r+.3){const v=typeof col==='function'?col(i,j):col;if(v)m.set(Math.round(x+i)+','+Math.round(y+j),v);}};
 const SEG=(m,x0,y0,x1,y1,r,col)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0)*2);for(let k=0;k<=n;k++)D(m,x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,r,col);};
 const PO={
  c:{idle0:{hd:[0,0],mk:'grin',a:[[-12,-17,-8,-14,'fist'],[12,-17,8,-14,'fist']],sk:0},
     idle1:{hd:[0,1],bob:1,mk:'grin',a:[[-12,-16,-8,-13,'fist'],[12,-16,8,-13,'fist']],sk:1},
     laugh0:{hd:[-1,-1],mk:'laugh',a:[[-10,-15,-3,-16,'open'],[12,-22,13,-28,'up']],sk:-1,dx:-1},
     laugh1:{hd:[1,-1],mk:'laugh',a:[[-10,-14,-3,-15,'open'],[12,-23,14,-29,'up']],sk:1,dx:1},
     point0:{hd:[1,0],mk:'grin',a:[[-12,-17,-8,-14,'fist'],[12,-17,15,-12,'pd']],sk:0},
     point1:{hd:[1,1],bob:1,mk:'grin',a:[[-12,-16,-8,-13,'fist'],[12,-16,15,-11,'pd']],sk:1},
     jazz0:{hd:[0,0],mk:'grin',a:[[-12,-24,-14,-30,'spread'],[12,-24,14,-30,'spread']],sk:-1},
     jazz1:{hd:[0,-1],mk:'laugh',a:[[-13,-23,-15,-29,'spread'],[13,-23,15,-29,'spread']],sk:1},
     clap0:{hd:[0,0],mk:'laugh',a:[[-10,-16,-2,-20,'up'],[10,-16,2,-20,'up']],sk:0},
     clap1:{hd:[0,-1],mk:'grin',a:[[-11,-17,-5,-21,'up'],[11,-17,5,-21,'up']],sk:1},
     bow0:{hd:[-2,4],bob:3,wd:2,mk:'grin',a:[[-11,-14,-14,-9,'fist'],[11,-14,14,-9,'fist']],sk:0},
     bow1:{hd:[-3,7],bob:6,wd:3,mk:'grin',a:[[-11,-14,-15,-10,'fist'],[11,-14,15,-10,'fist']],sk:0},
     pose:{hd:[1,-1],mk:'grin',a:[[-11,-27,-11,-33,'up'],[14,-21,19,-22,'open']],sk:-1},
     duet0:{hd:[-1,0],mk:'grin',a:[[-12,-21,-17,-21,'open'],[12,-17,8,-14,'fist']],sk:-1},
     duet1:{hd:[-1,1],bob:1,mk:'laugh',a:[[-12,-20,-17,-20,'open'],[12,-16,8,-13,'fist']],sk:1},
     shock:{hd:[0,0],mk:'shock',a:[[-11,-22,-10,-30,'up'],[11,-22,10,-30,'up']],sk:0},
     cshock:{hd:[0,0],mk:'shock',cr:1,a:[[-11,-22,-10,-30,'up'],[11,-22,10,-30,'up']],sk:0},
     cbow:{hd:[-3,7],bob:6,wd:3,mk:'grin',cr:1,a:[[-11,-14,-15,-10,'fist'],[11,-14,15,-10,'fist']],sk:0}},
  t:{idle0:{hd:[0,0],mk:'sob',a:[[-9,-16,-1,-20,'fist'],[9,-16,1,-19,'fist']],sk:0},
     idle1:{hd:[0,1],bob:1,mk:'sob',a:[[-9,-15,-1,-18,'fist'],[9,-15,1,-20,'fist']],sk:1},
     weep0:{hd:[0,1],bob:1,mk:'wail',a:[[-11,-25,-7,-35,'up'],[11,-25,7,-35,'up']],sk:-1,dx:-1},
     weep1:{hd:[0,1],bob:1,mk:'wail',a:[[-11,-24,-7,-34,'up'],[11,-24,7,-34,'up']],sk:1,dx:1},
     swoon:{hd:[-2,0],mk:'hush',a:[[-13,-15,-16,-9,'open'],[12,-30,4,-41,'back']],sk:1,ln:-2},
     reach0:{hd:[-1,0],mk:'wail',a:[[-13,-22,-19,-25,'open'],[8,-17,2,-20,'open']],sk:-1},
     reach1:{hd:[-1,-1],mk:'wail',a:[[-13,-23,-20,-27,'open'],[8,-17,2,-20,'open']],sk:1},
     point0:{hd:[-1,0],mk:'wail',a:[[-12,-17,-15,-12,'pd'],[9,-16,1,-19,'fist']],sk:0},
     point1:{hd:[-1,1],bob:1,mk:'wail',a:[[-12,-16,-15,-11,'pd'],[9,-15,1,-18,'fist']],sk:1},
     dab0:{hd:[0,1],mk:'sob',a:[[-11,-25,-5,-36,'fist'],[9,-16,1,-19,'fist']],sk:0},
     dab1:{hd:[0,1],bob:1,mk:'sob',a:[[-11,-24,-5,-35,'fist'],[9,-15,1,-18,'fist']],sk:1},
     bow0:{hd:[2,4],bob:3,wd:2,mk:'hush',a:[[-11,-14,-14,-9,'fist'],[11,-14,14,-9,'fist']],sk:0},
     bow1:{hd:[3,7],bob:6,wd:3,mk:'hush',a:[[-11,-14,-15,-10,'fist'],[11,-14,15,-10,'fist']],sk:0},
     pose:{hd:[-1,-1],mk:'sob',a:[[-14,-27,-17,-33,'open'],[8,-17,2,-20,'open']],sk:1},
     duet0:{hd:[1,0],mk:'sob',a:[[-9,-16,-1,-19,'fist'],[12,-21,17,-21,'open']],sk:1},
     duet1:{hd:[1,1],bob:1,mk:'hush',a:[[-9,-15,-1,-18,'fist'],[12,-20,17,-20,'open']],sk:-1},
     shock:{hd:[0,0],mk:'tshock',a:[[-11,-22,-10,-30,'up'],[11,-22,10,-30,'up']],sk:0},
     cshock:{hd:[0,0],mk:'tshock',cr:1,a:[[-11,-22,-10,-30,'up'],[11,-22,10,-30,'up']],sk:0},
     cbow:{hd:[3,7],bob:6,wd:3,mk:'hush',cr:1,a:[[-11,-14,-15,-10,'fist'],[11,-14,15,-10,'fist']],sk:0}}};;
 function body(k,pn,mk2){const P=PAL[k],o0=PO[k][pn],o=mk2?Object.assign({},o0,{mk:mk2}):o0,m=new Map(),S=(i,j,c)=>m.set(Math.round(i)+','+Math.round(j),c),dx=o.dx||0,bob=o.bob||0,ln=o.ln||0,[hx0,hy0]=o.hd,hx=hx0+dx+ln,hy=-35+hy0;
  const sh=-21+bob; /* shoulder line */
  /* the hair behind the head: Comedy a mop of curls, Tragedy long straight hair down the back */
  {if(k==='c'){[[-8,-5,4],[8,-5,4],[-9,0,3.2],[9,0,3.2],[-5,-9,3.6],[5,-9,3.6],[0,-10,3.6],[-10,4,2.4],[10,4,2.4]].forEach(([a,b,r],n)=>D(m,hx+a,hy+b,r,(i,j)=>i+j<-r*.6?P.hr[0]:(i*j>0&&n%2)?P.hr[2]:P.hr[1]));}
   else{D(m,hx,hy-4,8.6,(i,j)=>i<-3&&j<-3?P.hr[0]:(i+40)%3===0?P.hr[2]:P.hr[1]);for(let j=hy;j<=hy+9;j++)for(const sd of[-1,1])for(let i=7;i<=9;i++)S(hx+sd*i,j,i===9?P.hr[2]:P.hr[1]);}}
  /* the skirt: flared, with deep folds and a trimmed hem that swings with the pose */
  const top=-15+bob,hem=0,w0=k==='c'?6:6,w1=(k==='c'?10:11)+(o.wd||0);
  for(let j=top;j<=hem;j++){const u=(j-top)/(hem-top),sw=Math.round((o.sk||0)*u*u*1.4),hw=Math.round(w0+(w1-w0)*u),cx=Math.round(dx*(1-u))+sw;
   for(let i=-hw;i<=hw;i++){const f=(i+hw+40)%4,v=j>=hem-1?(k==='c'?(i<0?P.t2:P.t3):(i<0?P.t2:P.t3)):f===0?P.cl[2]:f===1?P.cl[(i<0?0:1)]:f===2?P.cl[1]:P.cl[(i>2?2:1)];S(cx+i,j,j===hem-2&&((i+40)%3===0)?(k==='c'?P.t1:P.t1):v);}}
  /* the bodice: Comedy red with gold diamonds, Tragedy blue with a silver lace and a dark sash */
  for(let j=sh+1;j<=top;j++){const u=(j-sh)/(top-sh),hw=Math.round(6-u*1.5),cx=Math.round(dx+ln*(1-u));for(let i=-hw;i<=hw;i++){let v=i>hw-2?P.cl[2]:i<-hw+2?P.cl[0]:P.cl[1];
    if(k==='c'&&(Math.abs(i)+Math.abs(j-sh-5))%4===0)v=(i<0?P.t2:P.t3);if(k==='t'&&i===0)v=P.t2;if(k==='t'&&Math.abs(i)===1&&(j&1))v=P.t3;if(k==='t'&&j>=top-1)v=P.x;S(cx+i,j,v);}}
  /* ribbons that tie the mask, trailing out from behind the head */
  if(k==='c')for(const sd of[-1,1]){const rb=P.rb;for(let n=0;n<5;n++)S(hx+sd*(9+Math.floor(n*.6)),hy+1+n+(n>2?1:0),n%2?rb[1]:rb[0]);S(hx+sd*9,hy,rb[0]);}
  /* arms: a puffed, slashed sleeve at the shoulder, a fitted forearm, a white glove */
  const arm=(a,sd,front)=>{const sx=sd*7+dx+ln,sy=sh+1,[ex,ey,hx2,hy2,hs]=a;SEG(m,sx,sy,ex+dx,ey+bob,1.3,P.cl[2]);SEG(m,ex+dx,ey+bob,hx2+dx,hy2+bob,1.1,P.cl[1]);
   D(m,sx,sy-1,3.2,(i,j)=>(i+40)%2===0?(j<-1?P.cl[0]:P.cl[1]):(k==='c'?P.t2:P.t2)); /* the puffed sleeve */
   const g=HAND[hs],gw=g[0].length,gh=g.length,rows=sd>0?g.map(r=>r.split('').reverse().join('')):g,ox=Math.round(hx2+dx-(gw-1)/2),oy=Math.round(hy2+bob-(gh-1)/2);
   rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')S(ox+i,oy+j,r[i]==='o'?GLV.w:GLV.s);});
   S(ex+dx+(sd>0?0:0),ey+bob,P.cl[0]);};
  /* the head: a mask (or in a bow, the crown of the head with the mask's brow showing under it) */
  const ruff=()=>{for(let x=-7;x<=7;x+=2.3)D(m,hx*.4+dx+x,sh-1,1.6,(i,j)=>j>0?'#cfc6e0':'#ffffff');};
  {ruff();
   const f=face(k,o.mk,o.cr);for(const[k2,v]of f){const p=k2.indexOf(',');S(hx+(+k2.slice(0,p)),hy+(+k2.slice(p+1)),v);}
   if(k==='c')[[-6,-9,2],[-2,-10,2],[3,-10,2],[7,-8,1.6]].forEach(([a,b,r])=>D(m,hx+a,hy+b,r,(i,j)=>j<0?P.hr[0]:P.hr[1])); /* curls over the brow */
   else{for(let i=-6;i<=6;i++){S(hx+i,hy-9,P.hr[i<-2?0:1]);if(Math.abs(i)>3)S(hx+i,hy-8,P.hr[1]);} /* a centre part */
    for(const sd of[-1,1])for(let j=hy+2;j<=-15+bob;j++){const u=(j-hy-2)/(-15+bob-hy-2),x0=sd*(8+Math.round(u*1.2)),w=j>-17+bob?1:2;for(let i=0;i<=w;i++){const xx=hx*(1-u)+dx*u+x0+sd*i;S(xx,j,i===w?P.hr[2]:(i===0&&sd<0?P.hr[0]:P.hr[1]));}}} /* long locks falling over the shoulders */
   o.a.forEach((a,n)=>arm(a,n?1:-1));}
  m.hx=hx;m.hy=hy;m.mk=o.mk;return m;}
 const BC={};const bd=(k,pn,mk)=>{const key=k+pn+(mk||'');return BC[key]||(BC[key]=body(k,pn,mk));};
 /* the eye glints for a pose looking left (g -1), ahead (0) or right (1): cells relative to the feet, both eyes. None when the eyes are shut */
 const eyes=(k,pn,g,mk)=>{const m=bd(k,pn,mk),L=GL[m.mk]||[];if(!L.length)return[];const a=L[g+1],b=L[1-g];return[[m.hx+a[0],m.hy+a[1]],[m.hx-b[0],m.hy+b[1]]];};
 /* the dim version of a pose: the performer waiting in the dark wing, frozen. A light change, built once per pose */
 const dk=(c,u)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),a=p(c),b=[26,13,38];return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*u).toString(16).padStart(2,'0')).join('');};
 const DC={};const dim=(k,pn,mk)=>{const key=k+pn+(mk||'');if(DC[key])return DC[key];const m=bd(k,pn,mk),o=new Map();for(const[k2,v]of m)o.set(k2,dk(v,.52));o.hx=m.hx;o.hy=m.hy;o.mk=m.mk;return DC[key]=o;};
 return{PAL,K,E,face:fm,FEAT,GL,HW,stamp,PO,body:bd,dim,eyes,HAND,D,SEG,dk};})();
/* ---------- the scene ----------
   Two masked players on a theatre stage, one game of fruit each. Comedy is a show-off who can't stand still, laughs at her own jokes and claps at your merges; Tragedy is a ham
   who wrings her hands, weeps off her mask and swoons at a big merge. The one whose game is resting freezes in her wing, dimmed, with only her eyes following your fruit.
   Phase 1: a curtain closes over the jar and opens on the other game. Phase 2: the house lights dim, and the jar blacks out just after each drop and comes up on the other game,
   a follow spot on the falling fruit. Phase 3: both games show at once and the two perform hand in hand. Beaten: the masks crack, they curtsy, roses land, the main curtain falls.
   Live state (fxLv): B_masks:{p,ph,done,hx,hy,hr,g,df}: ph 1 to 3, g the game in play (0 Comedy, 1 Tragedy; in phase 3 the one the next drop goes to), df the falling fruit [{f,r}] during a swap.
   Events: tmswap {to,m,d} a swap starts (m 1 the curtain, 2 the lights; d its three times: shut, held, open), tmmerge {g,l} a merge (l = its size, 6 and up is a big one), tmdrop {g} phase 3, a drop went into game g. */
(function(){
ARENA.B_masks={sky:['#170828','#2a1440'],gr:'#1c0c14',jar:['#3a1d4a',.06],vg:.45};
FXBD.masks=3.4;
/* the theatre fades in fast and stays through the curtain call (the generic arena fade would take it away mid-bow) */
const U=s=>Math.min(1,(s.age||0)/.6)*(s.p==null?1:s.p)*(s.dnt!=null?(s.dnt<2.9?1:Math.max(0,1-(s.dnt-2.9)/.5)):1);
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=u=>{u=cl(u,0,1);return u*u*(3-2*u);};
const VR=['#f06070','#c42a3a','#951d2e','#6a1022','#420818'],VP=['#5a3480','#45255f','#34194c','#250f39','#160826'],
 GD=['#fff6b8','#ffd43b','#e09600','#a86a1a','#6a3e0e'],WD=['#b07a48','#8a5a34','#6e4426','#4a2a16'],SF=['#4a1a2a','#36101e','#240a14'],OK='#2a1a3a';
const BY=(i,j)=>FBY[((i+64)&3)*4+((j+64)&3)];
/* tiny masks for the crest, the jar curtain's medallion and the rim plaque: Comedy smiles, Tragedy frowns */
const MINI={c:['.rrr.','rkrkr','rrrrr','krrrk','.kkk.'],t:['.bbb.','bkbkb','bbbbb','.kkk.','kbbbk']},
 MC={r:'#e63946',R:'#ff6b6b',b:'#3a86ff',B:'#7cc4ff',k:OK};
/* the plaque: a gold oval round a tiny mask, 9 by 7 cells */
const PLQ=['..ggggg..','.gGGGGGg.','gG.....Gg','gG.....Gg','gG.....Gg','.gGGGGGg.','..ggggg..'];
const plaq=(k,edge)=>{const m=new Map();if(edge){for(let j=0;j<7;j++){m.set('0,'+j,j<3?GD[1]:GD[2]);}return m;}
 PLQ.forEach((r,j)=>{for(let i=0;i<9;i++){const ch=r[i];if(ch==='g')m.set((i-4)+','+j,j<3&&i<5?GD[1]:GD[2]);else if(ch==='G')m.set((i-4)+','+j,j<2||i<2?GD[0]:GD[3]);}});
 MINI[k].forEach((r,j)=>{for(let i=0;i<5;i++){const ch=r[i];if(ch==='.'){m.set((i-2)+','+(j+1),k==='c'?'#6d1424':'#1a3576');continue;}m.set((i-2)+','+(j+1),ch==='k'?OK:(j===0&&i<3?MC[ch.toUpperCase()]:MC[ch]));}});return m;};
const PQ={c:plaq('c'),t:plaq('t'),e:plaq('c',1)};

FXS.B_masks={
 /* the frame, in world units for its settled zoom (so nothing moves while the camera eases out), like the Kraken's */
 lay(g){const Q=fxBP(g),W=g.W,H=g.H,l0=g.l0!=null?g.l0:g.top,sk=(typeof BSKYB!=='undefined'&&BSKYB.masks)||.9,
   z=Math.min(g.z0||(typeof ZBS!=='undefined'?ZBS:1),H/(sk*W+H-l0)),sl=W/2-(W/2)/z,sr=W/2+(W/2)/z,st=H-H/z,hb=H+(60-H)/z,
   cx=fq((g.L+g.R)/2,Q),rim=fq(fxRim(g),Q),fy=rim+2*Q,ox=fq(sl-4*Q,Q),oy=fq(st-2*Q,Q),gw=Math.ceil((sr-sl+8*Q)/Q),gh=Math.ceil((g.bot+8*Q-oy)/Q),
   ci=Math.round((cx-ox)/Q),fr=Math.round((fy-oy)/Q),vr=Math.round((hb-oy)/Q)+10,lc=Math.round((sl-ox)/Q),rc=Math.round((sr-ox)/Q);
  return{Q,z,sl,sr,st,hb,cx,rim,fy,ox,oy,gw,gh,ci,fr,vr,lc,rc,wr:fr-3,ty:fr-24,k:[W,H,Q,Math.round(sl),g.L,g.R,g.bot].join('|')};},
 /* where each player stands, in cells from centre stage: phase 1 the wings, phase 2 nearer, phase 3 side by side */
 WING:[36,-36],
 /* the theatre, cached in two images: 'back' (drape, stage floor, footlights, the stage's front) and 'frame' (proscenium, side curtains, valance, crest).
    The main curtain and the players go between them. 'dim' is the house lights going down (phase 2): dithered dark over the drape */
 th(g){const Y=this.lay(g);if(this._t&&this._t.k===Y.k)return this._t;const Q=Y.Q,mk=()=>{const B=document.createElement('canvas');B.width=Y.gw*Q;B.height=Y.gh*Q;return B;};
  const bk=mk(),fr=mk(),d1=mk(),d2=mk(),mc=mk(),b=bk.getContext('2d'),f=fr.getContext('2d'),R=(x,i,j,col)=>{x.fillStyle=col;x.fillRect(i*Q,j*Q,Q,Q);};
  const ci=Y.ci,fR=Y.fr,vr=Y.vr,wr=Y.wr,lc=Y.lc,rc=Y.rc,ar=fR+1;
  /* the back drape: deep purple velvet in pleats, darker up into the flies; the stage floor in planks; footlights on the front edge; the panelled stage front */
  for(let j=0;j<Y.gh;j++)for(let i=0;i<Y.gw;i++){let col;const pi=((i-ci)%6+6)%6;
   if(j<wr){col=VP[[1,0,1,2,3,2][pi]];const up=(j-vr)/14;if(up<1&&BY(i,j)/16>up*1.1-.1)col=VP[4];else if(up<1.6&&pi===1&&BY(i,j)>9)col=VP[1];if(j>=wr-2&&pi!==1)col=VP[Math.min(4,[1,0,1,2,3,2][pi]+1)];}
   else if(j<=fR){const r=j-wr;col=r%2===0&&(i+r*3)%11!==0?WD[3]:WD[(i+j*5)%13<2?0:r<2?2:1];}
   else if(j===ar)col=i%2?GD[2]:GD[1];
   else{const pp=((i-ci)%14+14)%14;col=j===ar+3||j===Y.gh-1?GD[3]:pp===0?GD[4]:j===ar+1?SF[2]:pp===1||j===ar+4?SF[0]:SF[1];}
   R(b,i,j,col);}
  for(let i=ci%8;i<Y.gw;i+=8){R(b,i-1,ar-1,OK);R(b,i,ar-1,'#fff6b8');R(b,i+1,ar-1,OK);R(b,i,ar,OK);for(const[a,c2]of[[-1,1],[1,1],[0,2],[-2,2],[2,2],[0,3]])if(((i+a+c2)&1)===0)R(b,i+a,ar-1-c2,c2<2?GD[1]:GD[0]);} /* footlights: a hood, a lamp, a dithered glow on the boards */
  /* the house going dark: two dither levels over the drape and the boards */
  for(const[x,n]of[[d1.getContext('2d'),4],[d2.getContext('2d'),8]])for(let j=vr;j<=fR;j++)for(let i=0;i<Y.gw;i++)if(BY(i,j)<n)R(x,i,j,'#0b0414');
  /* the main curtain: red velvet right across the stage, a gold fringe at its hem */
  {const x=mc.getContext('2d');for(let j=vr-12;j<=fR+1;j++)for(let i=lc+2;i<=rc-2;i++){const pi=((i-ci)%5+5)%5;let col=VR[[1,0,1,2,3][pi]];if(j>=fR)col=j===fR?GD[1]:((i&1)?GD[2]:GD[3]);else if(j<vr+4&&BY(i,j)<(vr+4-j)*3)col=VR[4];R(x,i,j,col);}}
  /* the proscenium: gold pillars at the edges of the view */
  for(const[c0,sd]of[[lc,1],[rc,-1]])for(let j=vr-2;j<=ar+6;j++)for(let k=0;k<4;k++){const i=c0+sd*k;R(f,i,j,k===0?OK:[GD[3],GD[1],GD[2]][k-1]);if(j>=ar+3&&k<4)R(f,i+sd,j,j===ar+3?GD[1]:GD[3]);}
  /* the side curtains: red velvet gathered by a gold rope, folds running into the tie */
  const ty=Y.ty;for(const[c0,sd]of[[lc+4,1],[rc-4,-1]])for(let j=vr;j<=fR;j++){const u=j<ty?(j-vr)/(ty-vr):(j-ty)/(fR-ty),w=Math.round(j<ty?6+8*Math.pow(1-u,1.4):6+5*u*u),nf=3;
   for(let k=0;k<=w;k++){const i=c0+sd*k,fp=Math.floor(k*nf*3/(w+1))%3;let col=k===w?OK:k===w-1?VR[3]:[VR[1],VR[2],VR[3]][fp];if(fp===0&&k<w-1&&((j+k)%9===0))col=VR[0];R(f,i,j,col);}}
  for(const[c0,sd]of[[lc+4,1],[rc-4,-1]]){for(let k=-1;k<=8;k++)for(let d=-1;d<=1;d++)R(f,c0+sd*k,ty+d,d===0?((k+40)%2?GD[1]:GD[2]):d<0?GD[2]:GD[3]); /* the rope */
   for(let d=2;d<=7;d++)for(let k=6;k<=8;k++)R(f,c0+sd*k,ty+d,d===2?GD[1]:d===7&&k!==7?GD[4]:k===8?GD[3]:k===6?GD[1]:GD[2]);} /* the tassel */
  /* the valance: red velvet swags under the gold rod, each swag hanging lowest in its middle, a gold fringe with tassels at the joins */
  for(let i=lc;i<=rc;i++){const loc=(((i-ci+9)%18)+18)%18-9,drop=Math.round(3*(1-(loc/9)**2)),er=vr+drop;
   for(let j=0;j<=er;j++){const d=er-j,col=j<vr-11?VR[4]:j<vr-9?(j===vr-11?OK:(i&1)?GD[1]:GD[2]):VR[[3,1,1,2,3,1,1,2,2,3,2,2,3][Math.min(12,d)]];R(f,i,j,col);}
   R(f,i,er+1,GD[1]);R(f,i,er+2,(i&1)?GD[2]:GD[3]);if((i&1)===0)R(f,i,er+3,GD[3]);
   if(loc===-9)for(let d=1;d<=6;d++)for(let k=-1;k<=1;k++)R(f,i+k,er+d,d===6&&k?GD[4]:k<0?GD[1]:k>0?GD[3]:GD[2]);}
  /* the crest over the stage: a gold oval with the two masks */
  {const cy=Math.max(vr-1,Math.min(vr+5,fR-50)),ow=8,oh=6; /* low on the valance, clear of the status line under the HUD */for(let j=-oh;j<=oh;j++)for(let i=-ow;i<=ow;i++){const e=(i/ow)**2+(j/oh)**2;if(e>1.05)continue;R(f,ci+i,cy-oh+j,e>.72?(j<0&&i<2?GD[1]:GD[3]):(j<-2?GD[2]:GD[3]));}
   for(const[k,ox,oy]of[['t',2,-2],['c',-3,-1]])MINI[k].forEach((r,j)=>{for(let i=0;i<5;i++){const ch=r[i];R(f,ci+ox+i-2,cy-oh+oy+j,ch==='.'?(k==='c'?'#6d1424':'#1a3576'):ch==='k'?OK:(j===0&&i<3?MC[ch.toUpperCase()]:MC[ch]));}});}
  return this._t={k:Y.k,Y,bk,fr,d1,d2,mc};},
 /* landscape: the house either side of the stage: crimson damask, gold pilasters with a lamp on each, two tiers of boxes with somebody watching from every one, and the heads of the stalls below */
 house(Y){const{fr,vr,gh}=Y,ar=fr+1,W=['#1c0612','#2a0a1a','#3a1024','#4e1a30'];const dk=new Map(),dm=c=>{let v=dk.get(c);if(!v){const r=parseInt(c.slice(1),16),q=(x,k)=>Math.round(x*k).toString(16).padStart(2,'0');v='#'+q(r>>16,.56)+q(r>>8&255,.5)+q(r&255,.62);dk.set(c,v);}return v;}; /* the house lights are down: everything out here at about half the stage's brightness */return(P0,sd,n)=>{const P=(d,j,c)=>P0(d,j,dm(c)),H=(a,b)=>{const v=Math.sin(a*91.7+b*47.3+(sd>0?5:0))*43758.5453;return v-Math.floor(v);},R=(x,y,w,h,f)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const c=typeof f==='function'?f(i,j):f;if(c)P(x+i,y+j,c);}};
  R(0,0,n,gh,(d,j)=>{const a=((d+j)%10+10)%10,b=((d-j)%10+10)%10,k=j<vr-6?0:a===0||b===0?2:(a===5&&b===5)?3:1;return W[j>ar?Math.max(0,k-1):k];});
  /* the cornice the ceiling rests on, and the rail level with the stage */
  for(const[y,h]of[[vr-8,5],[ar,4]])R(0,y,n,h,(d,j)=>j===0?GD[1]:j===h-1?GD[4]:j===1?GD[2]:(d%6<3?GD[3]:GD[2]));for(let d=0;d<n;d+=6)R(d,vr-3,4,2,(i,j)=>j?GD[4]:GD[2]);
  /* a box: an arch of dark, a red swag and drapes, whoever sits there, a gold balcony with a mask on it */
  const box=(x,y,w,h,q)=>{const m=(w-1)/2;R(x-1,y-1,w+2,h,(i,j)=>{const u=(i-1-m)/(m+1),top=Math.round(5*(1-Math.sqrt(Math.max(0,1-u*u))));return j<top?null:GD[(i<2||j-top<1)?1:3];});
    R(x,y,w,h,(i,j)=>{const u=(i-m)/m,top=Math.round(5*(1-Math.sqrt(Math.max(0,1-u*u*.98))));if(j<top)return null;const e=Math.min(i,w-1-i),dr=Math.max(2,Math.round(6-j*.28));if(j<top+4+Math.round(2*Math.cos(u*4.5)))return VR[(i%4===0)?3:(i%4===2)?1:2];if(e<dr)return VR[[2,1,3][(e+(j>>3))%3]];return j<h*.45?'#0e0410':'#180818';});
    /* the watchers: two heads and shoulders, one with opera glasses */
    for(const[o,s]of[[-4,0],[4,1]]){const cx=Math.round(x+m+o),cy=y+h-9+s,C=(q+s)%3===0?['#6a4a6e','#48304e','#2e1c36']:(q+s)%3===1?['#4e5a7a','#343e5a','#20263c']:['#7a5040','#54342c','#34201e'];R(cx-2,cy-3,5,5,(i,j)=>(i===0||i===4)&&(j===0||j===4)?null:i<2?C[0]:C[1]);R(cx-3,cy+2,7,6,(i,j)=>j===0&&(i===0||i===6)?null:i<3?C[1]:C[2]);
      if((q+s)%4===0){P(cx-1,cy-1,GD[1]);P(cx+1,cy-1,GD[1]);P(cx-1,cy,GD[3]);P(cx+1,cy,GD[3]);}else if((q+s)%4===2){R(cx-2,cy-5,5,2,C[2]);P(cx+2,cy-6,'#f06070');}else R(cx-2,cy-4,5,1,C[2]);}
    /* the balcony bows out under them */
    R(x-3,y+h-3,w+6,2,(i,j)=>j?GD[2]:GD[0]);R(x-2,y+h-1,w+4,8,(i,j)=>{if(j===7)return GD[4];const k=(i-Math.round(m)-2);if(Math.abs(k)<3&&j>0&&j<6)return Math.abs(k)===2&&(j===1||j===5)?GD[3]:(j===2&&Math.abs(k)===1)?OK:(j===4&&Math.abs(k)<2)?OK:GD[1];return i%5===0?GD[2]:i%5===1?GD[4]:VR[j<2?2:j<5?3:4];});R(x+1,y+h+7,w-2,1,GD[3]);};
  const T1=vr+4,hh=Math.max(16,Math.min(26,Math.floor((ar-vr-14)/2)-7));
  for(let k=0;k*36<n;k++){const x=9+k*36;box(x,T1,19,hh,k*2+(sd>0?1:0));box(x,T1+hh+13,19,Math.max(14,ar-(T1+hh+13)-9),k*2+3+(sd>0?1:0));
   /* the pilaster and its lamp */
   const px=x+25;R(px,vr-2,6,ar-vr+2,(i,j)=>i===0?GD[4]:i===5?GD[4]:i===1?GD[1]:i===2?GD[2]:i===3?GD[3]:GD[2]);R(px-1,vr-2,8,3,(i,j)=>j===0?GD[0]:GD[j+1]);R(px-1,ar-4,8,4,(i,j)=>j===0?GD[1]:GD[3]);
   const ly=T1+hh+2;for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++)if(i*i+j*j<50&&(i+j)%2===0)P(px+3+i,ly+j,i*i+j*j<20?'#a86a1a':'#6a3e0e');R(px+1,ly-2,4,5,(i,j)=>j===0||j===4?GD[2]:(i===1||i===2)?'#fffbe0':'#ffe08a');R(px+2,ly+3,2,3,GD[3]);}
  /* the pilaster the stage is set between */R(0,vr-3,6,ar-vr+7,(i,j)=>i===5?GD[4]:i===0?GD[4]:i===4?GD[1]:i===3?GD[2]:GD[3]);R(0,vr-3,7,4,(i,j)=>j===0?GD[0]:GD[Math.min(4,j+1)]);R(0,ar-2,7,6,(i,j)=>j===0?GD[1]:j===5?GD[4]:GD[3]);R(0,ar+4,4,gh,(i,j)=>i===3?GD[4]:W[i?1:0]);
  /* the stalls, row behind row, heads against the glow off the stage */
  for(let y=ar+12,r=0;y<gh+8;y+=11,r++){for(let k=-1;k*9<n;k++){const x=k*9+(r%2?4:0)+Math.round(H(k,r)*2),C=[['#5a3040','#3a1c2a','#241018'],['#4a3a56','#30243c','#1c1426'],['#5e4432','#3e2a20','#281a14']][Math.floor(H(k,r+9)*3)];R(x,y,5,5,(i,j)=>(i===0||i===4)&&(j===0||j===4)?null:(sd<0?i<2:i>2)?C[0]:C[1]);R(x-1,y+5,7,3,(i,j)=>C[1]);R(x-2,y+7,9,6,(i,j)=>j===0?VR[1]:i===0||i===8?VR[4]:j<3?VR[2]:VR[3]);}}};},
 /* a spotlight: a cone from the flies down to a pool round the feet, flat light with a dithered edge, cached per colour */
 spot(g,k){const Y=this.lay(g),key=Y.k+k;this._s=this._s||{};if(this._s[key])return this._s[key];const Q=Y.Q,top=Y.vr+3,bot=Y.fr,h=bot-top+3,w=36,B=document.createElement('canvas');B.width=w*Q;B.height=h*Q;const x=B.getContext('2d'),
  col=k==='c'?'255,226,200':'214,230,255';
  for(let j=0;j<h;j++){const u=j/(h-3),hw=5+u*9.5;for(let i=0;i<w;i++){const d=Math.abs(i-w/2+.5);let a=0;
   if(j>=h-5){const e=((i-w/2+.5)/16)**2+((j-(h-3))/2.6)**2;if(e<=1)a=e>.7?(BY(i,j)<8?.3:0):.3;}
   if(!a&&d<=hw)a=d>hw-2?(BY(i,j)<8?.15:0):.15;
   if(a){x.fillStyle='rgba('+col+','+a+')';x.fillRect(i*Q,j*Q,Q,Q);}}}
  return this._s[key]={B,w,h,top};},
 tick(s,g,dt,A){bossT(s,dt);const l=s.l||{},F=this,ph=l.ph||1,dead=s.dnt!=null,gi=l.g|0;
  if(!s.P||s.age<=dt*1.01){s.P=['c','t'].map((k,n)=>({k,n,x:F.WING[n],mx:null,pose:'pose',pt:0,act:'frozen',at:0,ad:0,lit:0,on:-9,g:0,nf:2+n*1.7}));s.g=gi;s.tc=null;s.pq={k:gi,f:null,t:0};s.ro=[];s.p3=null;s.p2s=null;}
  const age=s.age,intro=!dead&&age<3.4,FW=F.WING;
  if(ph>2&&s.p3==null)s.p3=0;else if(s.p3!=null)s.p3+=dt;
  /* the swap: whose game it is now. Phase 1 and 2: the player whose game it was backs off, the other comes on. Phase 3: the plaque turns */
  if(gi!==s.g){const was=s.g;s.g=gi;s.pq={k:gi,f:was,t:0};if(!intro&&!dead){const a=s.P[gi],b=s.P[was];a.on=age;
    if(ph===1){F.act(b,'out',.5);F.act(a,'in',.75);}else if(ph===2){F.act(a,'cue',.8);F.act(b,'frozen',0);}else F.act(a,'flr',.7);}}
  if(s.pq)s.pq.t+=dt;
  if(s.tc){s.tc.t+=dt;const d=s.tc.d;if(s.tc.t>d[0]+d[1]+d[2])s.tc=null;}
  /* where each one should stand */
  for(const p of s.P){const n=p.n,act=gi===n;let tx;
   if(dead||(s.p3!=null))tx=n?-15:15;else if(intro)tx=FW[n];else if(ph===2)tx=n?-22:22;else tx=act?0:FW[n];
   if(intro&&age>2.7&&act)tx=0;
   if(p.mx?p.mx.to!==tx:p.x!==tx){const d=Math.abs(tx-p.x);p.mx={fr:p.x,to:tx,t:0,d:cl(d/48,.4,.9)};}
   if(p.mx){p.mx.t+=dt;p.x=p.mx.fr+(p.mx.to-p.mx.fr)*sm(p.mx.t/p.mx.d);if(p.mx.t>=p.mx.d){p.x=p.mx.to;p.mx=null;}}
   /* the eyes: on the held fruit, a little slow to move back to centre */
   const px=F.lay(g).cx+p.x*F.lay(g).Q,dx=(l.hx!=null?l.hx:px)-px,dz=5*fxBP(g);if(dx>dz)p.g=1;else if(dx<-dz)p.g=-1;else if(Math.abs(dx)<dz*.4)p.g=0;
   p.at+=dt;p.pt+=dt;}
  /* who is lit: the one in play; both in phase 3, the intro's bows and the end */
  for(const p of s.P){const n=p.n;let lit;
   if(dead)lit=1;else if(intro)lit=(n===1?age>1.5:age>1.9)&&(age<2.7||gi===n);else if(s.p3!=null)lit=1;else if(s.p2s!=null&&s.p2s<1.6)lit=1;else lit=gi===n;
   if(lit&&!p.lit)p.on=age;p.lit=lit;}
  /* phase 2 starting: the house lights go down, both start in shock, then point at the jar */
  if(s.p2t!=null&&!dead){if(s.p2s==null){s.p2s=0;for(const p of s.P)F.act(p,'shock',.7);}else s.p2s+=dt;
   if(s.p2s>=.7&&s.p2s-dt<.7)for(const p of s.P)F.act(p,'cue',.9);}
  /* phase 3 starting: they turn to each other and take hands */
  if(s.p3!=null&&s.p3<=dt*1.01&&!dead)for(const p of s.P)F.act(p,'duet',0);
  /* the curtain call */
  if(dead){const t=s.dnt;for(const p of s.P){const want=t<.18?'shock':t<.4?'crack':'cbow'/* quick: Jar cleared covers the stage 1.1 s after the target */;if(p.act!==want)F.act(p,want,0);}
   if(t>.12&&t<1.4&&s.ro.length<9&&Math.random()<dt*14){const Y=F.lay(g);s.ro.push({x:(Math.random()*2-1)*30,y:Y.fr+10,vx:(Math.random()-.5)*14,vy:-118-Math.random()*26,land:0,k:s.ro.length});}
   for(const r of s.ro){if(r.land)continue;r.vy+=290*dt;r.x+=r.vx*dt;r.y+=r.vy*dt;const Y=F.lay(g);if(r.vy>0&&r.y>=Y.fr-1-(r.k%3)){r.y=Y.fr-1-(r.k%3);r.land=1;}}}
  /* the intro: both frozen behind the main curtain; it rises; Tragedy's light comes on and she weeps, then Comedy's and she laughs */
  if(intro){const a=s.P[1],c=s.P[0];if(age>1.5&&a.act==='frozen'&&age<2.7)F.act(a,'intro',1.2);if(age>1.9&&c.act==='frozen'&&age<2.7)F.act(c,'intro',.8);
   if(age>=2.7&&age-dt<2.7){const on=s.P[gi],off=s.P[1-gi];F.act(off,'frozen',0);F.act(on,'in',.7);}}
  /* in play, between the beats: idle, with a flourish every few seconds */
  for(const p of s.P){if(dead)continue;if(p.ad&&p.at>=p.ad){const back=(s.p3!=null)?'duet':(p.n===gi||(intro&&p.lit))?'idle':'frozen';F.act(p,back,0);}
   if(p.act==='idle'&&p.at>p.nf){F.act(p,'flr',p.k==='c'?1.3:1.6);}
   if(p.act==='frozen'&&p.n===gi&&!intro&&ph<3)F.act(p,'idle',0);}
  /* the tears and the giggles: timed by the clock so they loop with no reset */
  s.t=(s.t||0)+dt;
  if(s.ro.length&&!dead)s.ro=[];},
 /* start a beat: what the player does, and for how long (0 = until told otherwise) */
 act(p,a,d){p.act=a;p.at=0;p.ad=d;p.pt=0;if(a==='flr')p.fv=(p.fv||0)+1;if(a==='idle')p.nf=3+Math.random()*3;},
 /* the pose for a player now: each beat is a few drawn poses stepped at its own rate */
 pose(s,p){const c=p.k==='c',t=s.t||0,f=(r,a,b)=>Math.floor(t*r)%2?b:a;
  switch(p.act){
   case'frozen':return'pose';
   case'intro':return c?f(6,'laugh0','laugh1'):f(4,'weep0','weep1');
   case'in':return c?f(6,'jazz0','jazz1'):f(4,'reach0','reach1');
   case'out':return p.at<.22?'bow0':c?f(6,'laugh0','laugh1'):f(4,'weep0','weep1');
   case'cue':return c?f(4,'point0','point1'):f(4,'point0','point1');
   case'shock':return'shock';case'crack':return'cshock';case'cbow':return'cbow';
   case'react':return c?f(8,'clap0','clap1'):f(4,'dab0','dab1');
   case'big':return c?f(6,'laugh0','laugh1'):'swoon';
   case'duet':return f(3,'duet0','duet1');
   case'flr':{const v=(p.fv||0)%3;if(c)return[f(6,'laugh0','laugh1'),f(5,'jazz0','jazz1'),f(4,'point0','point1')][v];return[f(4,'weep0','weep1'),f(3,'reach0','reach1'),f(4,'dab0','dab1')][v];}
   default:return c?f(3,'idle0','idle1'):f(2.5,'idle0','idle1');}},
 ev(s,n,o,A,g){if(!s.P)return;const F=this,ph=(s.l&&s.l.ph)||1;
  if(n==='tmswap')s.tc={t:0,d:o.d,ph:o.m,to:o.to};
  if(n==='tmmerge'){const p=s.P[o.g|0];if(p&&p.lit&&p.act!=='in'&&p.act!=='out')F.act(p,(o.l|0)>=6?'big':'react',(o.l|0)>=6?1.6:.8);if((o.l|0)>=6&&A&&A.shakeJar)A.shakeJar(2,.25);}
  if(n==='tmdrop'&&ph>2){const p=s.P[o.g|0];if(p)F.act(p,'flr',.7);}},
 /* the face override in phase 2: Comedy's grin goes manic, Tragedy's sob turns to a wail */
 mk(s,p,pn){if(s.p2t==null||s.dnt!=null)return null;const m=TMK.PO[p.k][pn].mk;if(p.k==='c'&&(m==='grin'||m==='laugh'))return'manic';if(p.k==='t'&&(m==='sob'||m==='hush'))return'wail';return null;},
 bg(c,g,s,t,A){if(!s.P)return;const F=this,T=F.th(g),Y=T.Y,Q=Y.Q,dead=s.dnt!=null,age=s.age;const u=U(s);if(u<=0)return;
  c.save();c.globalAlpha=Math.ceil(u*3)/3;const sm0=c.imageSmoothingEnabled;c.imageSmoothingEnabled=false;
  fxSide(c,g,'masks',Y.k,Q,Y.ox,Y.ox+Y.gw*Q,Y.oy,Y.gh,Y.z,F.house(Y));
  c.drawImage(T.bk,Y.ox,Y.oy);
  /* the house lights: down in phase 2 and 3 */
  if(s.p2t!=null&&!dead){c.drawImage(s.p2t<.15?T.d1:T.d2,Y.ox,Y.oy);}
  /* spotlights on whoever is lit, a brighter flick as each comes on */
  for(const p of s.P){if(!p.lit)continue;const S=F.spot(g,p.k),x=Y.cx+Math.round(p.x)*Q-Math.floor(S.w/2)*Q,y=Y.oy+S.top*Q,fl=age-p.on<.1?2:1;for(let k=0;k<fl;k++)c.drawImage(S.B,x,y);}
  /* the players: the frozen one first, the one in play on top */
  const ord=s.P.slice().sort((a,b)=>(a.lit?1:0)-(b.lit?1:0));
  for(const p of ord){const pn=F.pose(s,p),mk=F.mk(s,p,pn),m=p.lit?TMK.body(p.k,pn,mk):TMK.dim(p.k,pn,mk),x=Y.cx+Math.round(p.x)*Q,y=Y.fy;
   p.cv=p.cv||{keep:1};fxBlobI(c,x,y,Q,m,p.cv);
   /* the eyes: a white glint in each eye, on your fruit */
   for(const[i,j]of TMK.eyes(p.k,pn,p.g,mk)){c.fillStyle=p.lit?'#ffffff':'#c9c3d4';c.fillRect(x+i*Q,y+j*Q,Q,Q);}
   if(!p.lit)continue;
   const mm=TMK.body(p.k,pn,mk),hx=mm.hx,hy=mm.hy,fk=mm.mk;
   /* Tragedy's tears run off her mask: one drop at a time, each eye in turn, a cell a step */
   if(p.k==='t'&&(fk==='sob'||fk==='wail'||fk==='hush')){const T2=s.t*1.25,side=Math.floor(T2)%2?1:-1,ph2=T2%1,stp=Math.floor(ph2*10);if(stp<8){const ex=hx+side*4,ey=hy+2+stp;c.fillStyle='#d4f0ff';c.fillRect(x+ex*Q,y+ey*Q,Q,Q);if(stp>0){c.fillStyle='#7cc4ff';c.fillRect(x+ex*Q,y+(ey-1)*Q,Q,Q);}}}
   /* Comedy's giggles: little gold sparks round her head while she laughs */
   if(p.k==='c'&&(fk==='laugh'||fk==='manic'||pn.startsWith('clap'))){const st=Math.floor(s.t*6);[[-13,-9],[12,-12],[14,-1],[-14,1]].forEach(([a,b],n)=>{if((st+n)%2)return;const sx=x+(hx+a)*Q,sy=y+(hy+b)*Q;c.fillStyle=GD[1];c.fillRect(sx,sy,Q,Q);c.fillStyle=GD[0];for(const[e,f]of[[1,0],[-1,0],[0,1],[0,-1]])c.fillRect(sx+e*Q,sy+f*Q,Q,Q);});}}
  /* roses on the stage at the end */
  for(const r of s.ro){const rx=Y.cx+Math.round(r.x)*Q,ry=Y.oy+Math.round(r.y)*Q;for(const[a,b,col]of[[0,0,'#e63946'],[1,0,'#a3202c'],[0,-1,'#ff6b6b'],[1,-1,'#e63946'],[0,1,'#2f9e44'],[0,2,'#2f9e44'],[-1,1,'#51cf66']]){c.fillStyle=col;c.fillRect(rx+a*Q,ry+b*Q,Q,Q);}}
  /* the main curtain: down at the start, rises; falls again at the end */
  let mu=0;if(!dead&&age<1.5)mu=age<.4?1:1-sm((age-.4)/1.1);if(dead&&s.dnt>1.2)mu=sm((s.dnt-1.2)/.8);
  if(mu>0){const lift=Math.round((1-mu)*(Y.fr-Y.vr+14));c.save();c.beginPath();c.rect(Y.ox,Y.oy+(Y.vr-12)*Q,Y.gw*Q,(Y.fr-Y.vr+14)*Q);c.clip();c.drawImage(T.mc,Y.ox,Y.oy-lift*Q);c.restore();}
  c.drawImage(T.fr,Y.ox,Y.oy);
  c.imageSmoothingEnabled=sm0;c.restore();},
 /* the jar: a faint wash of whose game it is, the jar curtain when it swaps, and the plaque on the rim */
 back(c,g,s,t,A){if(!s.P||s.dnt!=null)return;const u=U(s);if(u<=0)return;c.save();c.globalAlpha=Math.ceil(u*3)/3*.05;c.fillStyle=s.g?'#3a86ff':'#e63946';c.fillRect(g.L,fxRim(g),g.R-g.L,g.bot-fxRim(g));c.restore();},
 front(c,g,s,t,A){if(!s.P)return;const F=this,Y=F.lay(g),Q=Y.Q,u=U(s);if(u<=0)return;c.save();c.globalAlpha=Math.ceil(u*3)/3*(s.dnt!=null?Math.max(0,1-s.dnt/.4):1);
  /* phase 2: a blackout, not the curtain. The lights snap off over the jar mid-drop and come up on the other game; a follow spot keeps the falling fruit in view */
  let rf=null;
  if(s.tc&&s.tc.ph>1){const tc=s.tc,[a,b,d]=tc.d,tt=tc.t,lv=tt<a?Math.ceil(tt/a*4):tt<a+b?4:Math.ceil((1-(tt-a-b)/d)*4);
   if(lv>0){const B=F.bo(g);c.imageSmoothingEnabled=false;c.save();c.beginPath();c.rect(g.L,B.y,g.R-g.L,g.bot-B.y);c.clip();c.drawImage(B.c[lv-1],B.x,B.y);c.restore();if(lv>=4){c.fillStyle='#0c0612';c.fillRect(g.L,B.y,g.R-g.L,g.bot-B.y);}if(lv>=4){const m=PQ[tc.to?'t':'c'];F.pcv=F.pcv||{};fxBlobI(c,Y.cx,B.y+Math.round(B.h*.5)*Q,Q,m,F.pcv);}
    rf=(s.l&&s.l.df)||[];for(const o of rf){const ci=Math.round((o.f.x-B.x)/Q),cj=Math.round((o.f.y-B.y)/Q),rc=Math.ceil(o.r/Q);
     for(let j=-rc-2;j<=rc+2;j++)for(let i=-rc-2;i<=rc+2;i++){const dd=Math.hypot(i,j);if(dd<=rc+.9||(dd<=rc+1.9&&BY(ci+i,cj+j)<8)){c.fillStyle=dd<=rc+.9?'#fff1c8':'#d8b878';c.fillRect(B.x+(ci+i)*Q,B.y+(cj+j)*Q,Q,Q);}}}}}
  else if(s.tc){const tc=s.tc,[a,b,d]=tc.d,tt=tc.t,e=tt<a?sm(tt/a):tt<a+b?1:1-sm((tt-a-b)/d),J=F.jc(g),L=g.L,R0=g.R,hw=Math.round((Y.cx-L)/Q),cl0=Math.round(hw*e);
   if(cl0>0){c.save();c.beginPath();c.rect(L,J.y,R0-L,J.h*Q);c.clip();c.imageSmoothingEnabled=false;c.drawImage(J.l,L+(cl0-J.w)*Q,J.y);c.drawImage(J.r,R0-cl0*Q,J.y);
    if(e>=1){const m=PQ[tc.to?'t':'c'];F.pcv=F.pcv||{};fxBlobI(c,Y.cx,J.y+Math.round(J.h*.42)*Q,Q,m,F.pcv);}c.restore();}}
  /* the plaque on the rim: whose game the next drop goes to. It turns edge-on for a moment when that changes */
  if(s.dnt==null){const pq=s.pq,fr=pq&&pq.f!=null&&pq.t<.24?(pq.t<.08?(pq.f?'t':'c'):pq.t<.16?'e':(pq.k?'t':'c')):(s.g?'t':'c');F.qcv=F.qcv||{};fxBlobI(c,Y.cx,fxRim(g)-2*Q,Q,PQ[fr],F.qcv);}
  if(rf&&g.dF)for(const o of rf)g.dF(o.f,o.f.x,o.f.y);
  c.restore();},
 /* the phase 2 blackout over the jar: four dithered steps to black, on the boss grid, cached */
 bo(g){const Q=fxBP(g),rim=fxRim(g),k=[g.L,g.R,rim,g.bot,Q].join('|');if(this._b&&this._b.k===k)return this._b;const x0=g.L,w=Math.ceil((g.R-x0)/Q),h=Math.ceil((g.bot-rim)/Q),c=[];
  for(let n=1;n<=4;n++){const B=document.createElement('canvas');B.width=w*Q;B.height=h*Q;const b=B.getContext('2d');b.fillStyle='#0c0612';for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(BY(i,j)<n*4)b.fillRect(i*Q,j*Q,Q,Q);c.push(B);}
  return this._b={k,c,x:x0,y:rim,w,h};},
 /* the jar curtain, two panels of the same velvet as the stage's, a gold rod and fringe, cached */
 jc(g){const Q=fxBP(g),rim=fxRim(g),k=[g.L,g.R,rim,g.bot,Q].join('|');if(this._j&&this._j.k===k)return this._j;const w=Math.round(((g.L+g.R)/2-g.L)/Q)+2,h=Math.ceil((g.bot-rim)/Q)+1,mk=()=>{const B=document.createElement('canvas');B.width=w*Q;B.height=h*Q;return B;},l=mk(),r=mk(),xl=l.getContext('2d'),xr=r.getContext('2d');
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const pi=i%5;let col=VR[[1,0,1,2,3][pi]];if(j<2)col=j?GD[2]:GD[1];else if(j>=h-2)col=j===h-2?GD[1]:((i&1)?GD[2]:GD[3]);else if(i>=w-1)col=OK;else if(j<5&&BY(i,j)<(5-j)*3)col=VR[4];
   xl.fillStyle=col;xl.fillRect(i*Q,j*Q,Q,Q);xr.fillStyle=col;xr.fillRect((w-1-i)*Q,j*Q,Q,Q);}
  return this._j={k,l,r,w,h,y:rim};}};
})();

/* its sounds: the curtain's rings running along the rod and the two halves meeting, the house lights thrown off and up again */
Object.assign(SFX,{curtain(){noise(.34,{vol:.1,type:'bandpass',f:1500,f2:500,q:.7});for(let i=0;i<7;i++)tone(2300+(i%3)*260,.03,{type:'square',vol:.018,at:i*.042});tone(88,.2,{vol:.24,slide:.6,at:.3});noise(.1,{vol:.08,f:420,at:.3});noise(.32,{vol:.08,type:'bandpass',f:500,f2:1500,q:.7,at:.44});for(let i=0;i<6;i++)tone(2300+(i%3)*260,.03,{type:'square',vol:.014,at:.46+i*.045});},
 lightsout(){noise(.03,{vol:.26,type:'bandpass',f:1900,q:1.5});tone(130,.12,{type:'square',vol:.08,slide:.5});tone(62,.26,{vol:.2,slide:.7,at:.01});noise(.025,{vol:.14,type:'bandpass',f:2600,q:1.5,at:.16});tone(1180,.1,{type:'triangle',vol:.05,slide:1.15,at:.17});}});
/* the map row the game over picture starts at (OVY, rogue-ui.js) */
if(typeof OVY!=='undefined')OVY.masks=94;
/* ---------- The Masks' map (art/maps/masks-map.js, 18 Dec 2026): the inside of an old theatre at showtime, in the jar's reds, golds and deep house purple.
 Up top, the back of the house: a gilt cornice, a row of boxes with red drapes where the audience's eyes glint in the dark, and a great chandelier.
 The upper circle is red carpet with a ticket booth, a costume rail and velvet ropes along the way. A gilt balcony front drops to the stalls, rows of red seats either side of the aisle, with the ghost light left on.
 The stage at the bottom: bare boards between the proscenium curtains, two spot pools, roses from the last curtain call, footlights along the front.
 Comedy and Tragedy stand in the spots hand in hand, their phase 3 duet, drawn cell by cell from their own jar sprites (TMK) at the jar's boss grid, so they keep their true size. Their eyes follow you down the map.
 Everything that moves loops with no restart: the duet steps at 3 fps, each player flourishes on a whole 10 s cycle, candles and footlights flicker on whole cycles, the audience blinks, rose petals fall from above the map and leave below it. ---------- */
if(typeof MPF!=='undefined')MPF.masks=()=>{const{W,H,hs,by,cg,px,gt,ob,ol,ball,rope,rect,grid,sprs,sky,terraces,wall,lane,signs,zz,zt,zb}=MK;
const C={house:['#0b0414','#120620','#160826','#1c0b30','#250f39','#2c1242','#34194c'],
 velvet:['#f06070','#e63946','#c42a3a','#a3202c','#951d2e','#6a1022','#420818'],
 gold:['#fff6b8','#ffd43b','#e09600','#a86a1a','#6a3e0e'],wood:['#c08a56','#b07a48','#8a5a34','#6e4426','#4a2a16'],
 carpet:['#5a1428','#4e1022','#420c1c','#360a18','#2a0812'],stall:['#34194c','#2c1242','#250f39','#1e0b2e','#160826'],
 board:['#8a5a34','#7a4e2c','#6e4426','#5a3820','#4a2a16'],spot:['#d8b878','#b8925a','#a07a48'],
 cream:['#fff1c8','#ffe39a','#e8c070'],blue:['#7cc4ff','#3a86ff','#1a3576'],red:['#ff6b6b','#e63946','#6d1424'],
 glint:'#ffffff',leaf:['#51cf66','#2f9e44','#1d6a2c'],iron:['#7a6a8a','#54476a','#3a2f4c']};
const sp=sprs();
/* ---- the back of the house: cornice, boxes with drapes and a dark audience, the chandelier ---- */
const BOX=[4,20,36,60,76,92],SP=[[50,142],[74,142]];
function boxes(G){for(let x=0;x<W;x++){const hz=mT(x);
  /* the cornice: gold mouldings with dentils, then a frieze of velvet */
  px(G,x,0,C.gold[3]);px(G,x,1,C.gold[1]);px(G,x,2,x%3===0?C.gold[4]:C.gold[2]);px(G,x,3,C.gold[3]);for(let y=4;y<6;y++)px(G,x,y,(x+y)%4===0?C.velvet[5]:C.velvet[6]);px(G,x,6,C.gold[2]);px(G,x,7,C.gold[4]);
  /* the box tier's gilt front just above the horizon, a velvet top rail */
  const f=hz-5;px(G,x,f,C.velvet[2]);px(G,x,f+1,C.velvet[4]);px(G,x,f+2,C.gold[1]);for(let y=f+3;y<hz;y++)px(G,x,y,(x%6===0)?C.gold[3]:y===hz-1?C.gold[4]:C.gold[2]);if(x%6===3)px(G,x,f+4,C.gold[0]);}
 /* each box: an arched opening into the dark with drapes tied back either side */
 for(const bx of BOX){const top=10,w=12;for(let y=top;y<mT(bx)-5;y++)for(let i=-w/2;i<w/2;i++){const X=bx+i,r=Math.abs(i+.5)/(w/2),arch=y-top<3&&r>Math.sqrt(Math.max(0,(y-top)/3))*1;if(arch)continue;
   const dr=Math.abs(i+.5)>w/2-3.5,lit=i<0;px(G,X,y,dr?((X+y)%3===0?C.velvet[4]:lit?C.velvet[2]:C.velvet[3]):y-top<2?C.house[2]:C.house[0]);}
  /* arch trim and a gold tassel tie at each side */
  for(let i=-w/2;i<w/2;i++){const yy=top-1+(Math.abs(i+.5)>w/2-2?1:0);px(G,bx+i,yy,C.gold[i<0?1:2]);}px(G,bx-w/2+1,top+7,C.gold[1]);px(G,bx+w/2-2,top+7,C.gold[2]);
  /* the audience: a few dark heads against the dark, one shade up */
  for(let k=0;k<2;k++){const hx=bx-2+k*4,hy=mT(bx)-7;ball(G,hx,hy,1.4,1.5,[C.house[3],C.house[2],C.house[2],C.house[1]]);}}
 /* columns between boxes */
 for(let k=0;k<BOX.length-1;k++){const cx=(BOX[k]+BOX[k+1])>>1;for(let y=8;y<mT(cx)-5;y++){px(G,cx-1,y,C.gold[2]);px(G,cx,y,y%5===0?C.gold[4]:C.gold[3]);}px(G,cx-1,8,C.gold[1]);px(G,cx,8,C.gold[1]);}}
function chandelier(G,x){ob(G);rect(G,x,0,1,6,(i,j)=>j%2?C.gold[3]:C.gold[2]);
 /* three tiers of gilt arms and hanging crystal drops */
 const T=[[6,4],[9,8],[12,6]];for(const[y,r]of T){for(let i=-r;i<=r;i++){px(G,x+i,y+(Math.abs(i)>r-2?-1:0),i<0?C.gold[1]:C.gold[2]);if(i%2===0)px(G,x+i,y+1,C.cream[1]);if(i%2===0&&Math.abs(i)<r-1)px(G,x+i,y+2,i%4===0?C.glint:C.cream[2]);}
  for(const s of[-1,1]){px(G,x+s*r,y-2,C.cream[0]);px(G,x+s*r,y-3,C.gold[1]);}}
 ball(G,x+.5,15,2,2,[C.gold[0],C.gold[1],C.gold[2],C.gold[3],C.gold[4]]);px(G,x,18,C.cream[1]);px(G,x,19,C.glint);ol(G);}
/* ---- props ---- */
function stanchion(G,x,y){ob(G);px(G,x,y-6,C.gold[0]);rect(G,x,y-5,1,5,(i,j)=>j===4?C.gold[3]:j===0?C.gold[1]:C.gold[2]);rect(G,x-1,y,3,1,(i)=>i?C.gold[3]:C.gold[2]);ol(G);}
/* velvet ropes: brass posts with a red rope sagging between their tops (the rope drawn first, the posts over it) */
function ropes(G,pts){for(let k=1;k<pts.length;k++){const[a,b]=pts[k-1],[x,y]=pts[k];if(pts[k-1][2]===0)continue;const n=Math.abs(x-a);for(let i=0;i<=n;i++){const u=i/n,X=Math.round(a+(x-a)*u),Y=Math.round(b-5+(y-b)*u+Math.sin(u*Math.PI)*2.2);px(G,X,Y,C.velvet[1]);px(G,X,Y+1,C.velvet[5]);}}
 for(const[x,y]of pts)stanchion(G,x,y);}
function booth(G,x,y){ob(G);rect(G,x,y-16,16,17,(i,j)=>i===0||j===16?C.wood[4]:j<3?(i%2?C.velvet[3]:C.velvet[1]):j>9?((i+j)%4===0?C.wood[3]:C.wood[2]):i<2||i>13?C.wood[1]:null);
 /* the lit window with its grille, and a gold sign plate */
 rect(G,x+2,y-12,12,6,(i,j)=>j===0||i===0||i===11?C.gold[2]:i%3===0?C.gold[3]:C.cream[j<2?0:j<4?1:2]);rect(G,x+4,y-15,8,2,(i,j)=>j===0?C.gold[1]:C.gold[2]);px(G,x+6,y-14,C.velvet[5]);px(G,x+8,y-14,C.velvet[5]);px(G,x+9,y-14,C.velvet[5]);
 rect(G,x+1,y-6,14,1,C.gold[2]);ol(G);}
function rail(G,x,y){ob(G);rect(G,x,y-15,14,1,C.iron[0]);rect(G,x,y-15,1,16,C.iron[1]);rect(G,x+13,y-15,1,16,C.iron[2]);rect(G,x,y-3,14,1,C.iron[2]);rect(G,x-1,y,3,1,C.iron[2]);rect(G,x+12,y,3,1,C.iron[2]);ol(G);
 /* gowns on hangers: Comedy's red, Tragedy's blue, a gold one */
 const W2=[0,2,2,1,1,1,2,2,3,3,3],gown=(gx,S,st)=>{ob(G);px(G,gx,y-15,C.iron[0]);for(let j=0;j<W2.length;j++){const w=W2[j];for(let i=-w;i<=w;i++)px(G,gx+i,y-14+j,j===0?C.iron[0]:st&&j>5&&(i+j)%3===0?st:j===3?st||S[2]:i<0?S[0]:i>0?S[2]:S[1]);}ol(G);};
 gown(x+3,C.red,C.gold[1]);gown(x+10,C.blue,'#d4f0ff');}
function trunk(G,x,y){ob(G);rect(G,x,y-5,10,6,(i,j)=>j===0?C.wood[1]:i===0||i===9?C.gold[2]:j===2?C.gold[3]:C.wood[2+(j>3?1:0)]);ol(G);
 px(G,x+4,y-3,C.gold[1]);px(G,x+5,y-3,C.gold[1]);}
/* tonight's bill on an easel: Comedy's grin and Tragedy's frown in a gilt frame */
function poster(G,x,y){ob(G);rect(G,x+1,y-3,1,4,C.wood[3]);rect(G,x+9,y-3,1,4,C.wood[3]);rect(G,x,y-13,11,11,(i,j)=>i===0||j===0?C.gold[1]:i===10||j===10?C.gold[3]:j>7?C.velvet[3]:C.house[3]);
 grid(['.rr...bb.','rkrr.bkbb','rrrr.bbbb','rkkr.bbbb','.rr...bb.','.........','.kbkbbkb.'],{r:C.red[1],b:C.blue[1],k:C.house[0]},G,x+1,y-12);ol(G);}
function seat(G,x,y){ob(G);grid(['abbc','dddd','e..e'],{a:C.velvet[1],b:C.velvet[2],c:C.velvet[4],d:C.velvet[3],e:C.wood[4]},G,x,y-2);ol(G);}
function ghost(G,x,y){ob(G);rect(G,x,y-11,1,11,C.iron[1]);rect(G,x-2,y,5,1,C.iron[2]);px(G,x-1,y-1,C.iron[1]);px(G,x+1,y-1,C.iron[1]);ol(G);}
function rose(G,x,y,f){ob(G);rope(G,[[x,y,.4],[x+(f?3:-3),y-1,.4]],[C.leaf[1],C.leaf[1],C.leaf[2]]);px(G,x+(f?4:-4),y-1,C.velvet[1]);px(G,x+(f?4:-4),y-2,C.velvet[0]);px(G,x+(f?5:-5),y-1,C.velvet[3]);ol(G);}
function curtain(G,x0,w,y0,y1,side){ob(G);for(let y=y0;y<y1;y++)for(let i=0;i<w;i++){const X=x0+i,fold=(i+(side>0?0:1))%4,pull=y>y0+20&&y<y0+26;
  /* folds of velvet gathered at the tie-back, falling to the boards */
  if(pull&&(side<0?i>w-3:i<2))continue;px(G,X,y,fold===0?C.velvet[1]:fold===1?C.velvet[2]:fold===2?C.velvet[3]:C.velvet[5]);}
 for(let i=0;i<w;i++){px(G,x0+i,y0,C.gold[2]);px(G,x0+i,y0+1,C.gold[3]);}const tx=side<0?x0+w-3:x0;rect(G,tx,y0+22,3,2,(i,j)=>j?C.gold[2]:C.gold[1]);px(G,tx+1,y0+24,C.gold[1]);px(G,tx+1,y0+25,C.gold[3]);ol(G);}
/* ---- the still world ---- */
function world(){const G=cg();
 sky(G,C.house,{pw:1.2});boxes(G);chandelier(G,48);
 /* the floors: carpet in the circle, the dark of the stalls, the stage's boards (a board every 3 rows, joints staggered) */
 terraces(G,{g1:C.carpet,g2:C.stall,g3:C.board,nx:9,ny:5,tint:(x,y,z,col,v,d)=>{
  if(z===1&&v>=1&&v<=3){const a=(x+y*2)%8,b=(x-y*2+64)%8;if((a===0||b===0)&&(x+y)%2===0)return C.gold[4];}
  if(z===5){const j=y-zt(5,x);if(j>=3){const r=Math.floor(j/4);if(j%4===0)return C.board[4];if(((x+r*11)%23)===0)return C.board[3];if(j%4===1&&v>=2)return C.board[1];}}
  return null;}});
 wall(G,2,[C.gold[1],C.gold[2],C.gold[3],C.gold[4],'#3a220a'],{st:'block',moss:[C.velvet[2],C.velvet[4]]});
 wall(G,4,C.wood,{st:'plank',moss:[C.gold[2],C.gold[3]]});
 /* the spot pools on the stage: lighter boards in a dithered ellipse under each player */
 const lit=(x,y,col)=>{const k=y*W+x,o=G.o[k];px(G,x,y,col);G.o[k]=o;}; /* light on the boards: it stays ground, so it never draws over the players */
 for(const[cx,cy]of SP){const y0=zt(5,cx)+1;for(let y=y0;y<=cy+5;y++){const pool=y>cy-4,hw=pool?18:4+(y-y0)/(cy-4-y0)*12;for(let x=Math.floor(cx-hw);x<=cx+hw;x++){if(zz(x,y)!==5)continue;const g=gt(G,x,y),line=g===C.board[4];
   if(pool){const u=(x+.5-cx)/18,v=(y+.5-cy)/(y<cy?4:5.5),d=u*u+v*v;if(d>1)continue;const q=1-d;if(q*1.5>by(x,y))lit(x,y,line?C.board[1]:q>.6?C.spot[0]:q>.3?C.spot[1]:C.spot[2]);}
   else{const e=1-Math.abs(x+.5-cx)/hw;if(e*.7>by(x,y))lit(x,y,line?C.board[2]:C.spot[2]);}}}}
 /* the aisle runner: red carpet with gold edges */
 lane(G,{p:[C.velvet[1],C.velvet[2],C.velvet[3],C.velvet[5],C.velvet[6]],f:C.velvet,st:'none',stp:[C.velvet[1],C.velvet[2],C.velvet[3],C.velvet[4],C.velvet[6]]});
 for(let y=26;y<H;y++)for(let x=0;x<W;x++){const z=zz(x,y);if(z!==1&&z!==3&&z!==5)continue;const d=mpd(x,y);if(d>1.75&&d<=2.15)px(G,x,y,(x+y)%3===0?C.gold[1]:C.gold[2]);}
 /* the circle: ticket booth, costume rail, prop trunk, velvet ropes along the aisle */
 booth(G,78,49);rail(G,58,47);trunk(G,84,57);poster(G,35,53);
 /* the stalls: rows of red seats either side of the aisle, kept off the runner and the signs' strip */
 for(let y=70;y<102;y+=6)for(let x=2;x<W-4;x+=5){let ok=1;for(let j=-3;j<=1&&ok;j++)for(let i=-1;i<=5;i++){const X=x+i,Y=y+j;if(zz(X,Y)!==3||mpd(X,Y)<3.6)ok=0;}if(ok)seat(G,x,y);}
 ghost(G,90,100);
 /* the stage: curtains at either side, roses on the apron */
 curtain(G,0,8,zt(5,4)-1,H,-1);curtain(G,88,8,zt(5,92)-1,H,1);
 rose(G,40,152,1);rose(G,70,154,0);rose(G,82,150,1);rose(G,20,154,0);
 return MK.cv(G);}
/* the footlights along the front of the stage, over everything (lamps lit by fx) */
const FL=[12,22,32,42,52,62,72,82];
function fore(){const G=cg();for(let x=0;x<W;x++){px(G,x,157,C.gold[3]);px(G,x,158,C.wood[3]);px(G,x,159,C.wood[4]);}
 for(const x of FL){ob(G);rect(G,x-2,155,5,2,(i,j)=>j===0?C.gold[1]:C.gold[3]);ol(G);}return MK.cv(G);}
const sign=signs({post:C.wood,board:C.wood,cloth:C.velvet,
 orn:G=>{px(G,13,1,C.gold[1]);px(G,14,1,C.gold[0]);px(G,15,2,C.gold[2]);},
 born:G=>{px(G,15,2,C.red[1]);px(G,16,2,C.red[0]);px(G,17,3,C.blue[1]);px(G,16,3,C.blue[0]);}});
/* ---- Comedy and Tragedy, drawn from their jar sprites: one cached image a pose and gaze ---- */
const PC={},CX=62,FY=142,ST={c:12,t:-12},PW=44,PH=54,OX=22,OY=51;
function pose(k,pn,g){const q=k+pn+g;if(PC[q])return PC[q];const m=TMK.body(k,pn,null),c=document.createElement('canvas');c.width=PW;c.height=PH;const x=c.getContext('2d');
 fxBlobI(x,OX,OY,1,m,{});x.fillStyle=C.glint;for(const[i,j]of TMK.eyes(k,pn,g,null))x.fillRect(OX+i,OY+j,1,1);return PC[q]={cv:c,hx:m.hx,hy:m.hy,mk:m.mk};}
const SPK=['.a.','aba','.a.'],PET=['ab','b.'];
MAPS.masks={world,fore,sign,
 fx(b,t,P,st){const f6=Math.floor(t*6);
  /* the chandelier's candles and the footlights flicker, each on its own whole cycle */
  [[-12,3],[-9,7],[-6,5],[6,5],[9,7],[12,3],[-4,3],[4,3]].forEach(([dx,dy],i)=>{const on=(f6+i*5)%(11+i)<1?0:1,kk='mcf'+on;b.push({k:kk,x:48+dx,y:dy-(on?1:0),w:1,h:2,bk:1,cv:sp(kk,1,2,G=>{px(G,0,0,on?C.cream[0]:C.cream[1]);px(G,0,1,on?C.gold[1]:null);})});});
  FL.forEach((x,i)=>{const on=(f6+i*7)%(19+i)<1?0:1,kk='mfl'+on;b.push({k:kk,x:x-1,y:153,w:3,h:2,cv:sp(kk,3,2,G=>{px(G,1,0,on?C.cream[0]:C.cream[1]);px(G,0,1,on?C.cream[1]:C.cream[2]);px(G,1,1,C.glint);px(G,2,1,on?C.cream[1]:C.cream[2]);})});});
  /* the audience in the boxes: pairs of eyes that open now and then, each on a whole cycle */
  BOX.forEach((bx,i)=>{for(let k=0;k<2;k++){const P2=7+((i*3+k*5)%6),ph=hs(i,k)*P2,u=((t+ph)%P2);if(u>P2*.55)continue;const blink=u<.15,kk='mey'+(blink?1:0);b.push({k:kk,x:bx-3+k*4,y:mT(bx)-8,w:3,h:1,bk:1,cv:sp(kk,3,1,G=>{if(!blink){px(G,0,0,C.cream[1]);px(G,2,0,C.cream[1]);}})});}});
  /* the ghost light's bulb, a slow warm breath in four steps */
  {const s=Math.floor(((t%4)/4)*8),lv=s<4?s:7-s,kk='mgl'+lv;b.push({k:kk,x:88,y:86,w:5,h:5,bk:1,cv:sp(kk,5,5,G=>{for(let j=0;j<5;j++)for(let i=0;i<5;i++){const d=Math.hypot(i-2,j-2);if(d<1)px(G,i,j,C.glint);else if(d<2.3&&(lv+1)/4>by(i+88,j+86))px(G,i,j,C.cream[lv>1?1:2]);}})});}
  /* rose petals fall from above the map and leave below it, swaying with their height, so none ever resets in view */
  for(let i=0;i<7;i++){const P2=18+i*3,y=Math.round(((t/P2+i/7)%1)*176)-8,x=Math.round(8+i*13+hs(i,3)*6+Math.sin(y/9+i)*2),fl=Math.floor(y/3)%2,kk='mpt'+fl;b.push({k:kk,x,y,w:2,h:2,bk:0,cv:sp(kk,2,2,G=>grid(fl?['ab','b.']:['.a','ba'],{a:C.velvet[0],b:C.velvet[2]},G,0,0))});}
  /* Comedy and Tragedy: the duet at 3 fps, a flourish each on a whole 10 s cycle, eyes on you */
  if(typeof TMK==='undefined')return;const pp=MPP[st&&st.idx!=null?st.idx:0]||[48,48],u=t%10,d3=Math.floor(t*3)%2;
  for(const k of['t','c']){const bx=CX+ST[k],dx=pp[0]-bx,g=dx>5?1:dx<-5?-1:0,fl=k==='c'?(u>=2&&u<3.4):(u>=7&&u<8.4),pn=fl?(k==='c'?'laugh':'weep')+d3:'duet'+d3,S=pose(k,pn,g);
   b.push({k:'mp'+k+pn+g,x:bx-OX,y:FY-OY,w:PW,h:PH,bk:1,z:FY,cv:S.cv});
   /* Tragedy's tears: one drop at a time, each eye in turn, a cell a step */
   if(k==='t'&&(S.mk==='sob'||S.mk==='wail'||S.mk==='hush')){const T2=t*1.25,side=Math.floor(T2)%2?1:-1,s=Math.floor((T2%1)*10);if(s<7)b.push({k:'mtr',x:bx+S.hx+side*4,y:FY+S.hy+1+s,w:1,h:2,bk:1,cv:sp('mtr',1,2,G=>{px(G,0,0,C.blue[0]);px(G,0,1,C.blue[1]);})});}
   /* Comedy's sparkles while she laughs */
   if(k==='c'&&fl)[[-9,-44],[8,-46],[12,-30]].forEach(([sx,sy],i)=>{if((f6+i)%3===0)return;b.push({k:'msk',x:bx+sx,y:FY+sy,w:3,h:3,bk:1,cv:sp('msk',3,3,G=>grid(SPK,{a:C.gold[1],b:C.glint},G,0,0))});});}}};
};
