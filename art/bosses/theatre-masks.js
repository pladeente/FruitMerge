/* Overripe boss art: The Masks (Comedy and Tragedy). NOT wired into the game yet: see theatre-masks-notes.md.
   Load after fx.js. Exposes TMK, the art core: every mask face and every pose of both performers is built here once as a cell map
   (a Map of 'i,j' -> colour on the boss grid, fxBP) and cached. Nothing is rotated, squashed or re-rasterised per frame: the scene only
   blits cached maps at whole-cell positions, so no pixel ever crawls. */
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
