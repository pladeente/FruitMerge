/* The Weaver: sprite builder (art only, nothing here touches the game). Needs nb-kit.js.
   A giant golden orb-weaver who hangs head-down in the middle of a huge golden web that fills the dawn sky over the jar.
   Body: a long gold-cream abdomen with two rows of white spots above, a silver carapace below it, eight long legs banded gold and black
   with black hair tufts on the shins, two big glossy front eyes (and six small ones), red-brown fangs and two little feelers (pedipalps)
   that she rubs together when she is pleased.
   Personality: patient, polite and very hungry. A dressmaker who measures everything. She plucks her web to feel what lands, rubs her
   feelers when a fruit is caught, flinches when a strand snaps, and in phase 2 she rears up and shows her fangs.
   Every pose is drawn whole from joint angles on the boss grid (one cell = fxBP), never squashed, split or rotated at draw time.
   Coordinates: cells, the origin at the hub of the web (her waist). Head down: the carapace and face sit below the hub, the abdomen above.
   API (each returns a baked image {cv,w,h,ax,ay}, cached by its options):
     WV.body(o)  o: legs  an array of 8 [femur, shin, foot] angles in degrees (0 = right, 90 = down), right side 0..3 = legs I..IV, left 4..7
                       (WV.pose(name) gives them: rest, tuck, threat, pluck, spin, curl; WV.mix(a,b,u) blends two)
                    eyes 'look'|'angry'|'shock'|'glad'|'x', look [-1..1,-1..1], fang 0|1 (fangs open), palp 'rest'|'rub'|'rub2'|'up',
                    br 0|1 (breath: the abdomen swells one cell), hot 0|1 (phase 2: her white spots go red), fade 0..1
     WV.male(f)  a tiny male orb-weaver (they live on the edge of her web), f = walk frame 0..3, scared 0|1
     WV.C        the palette */
(function(root){
if(typeof NBK==='undefined')return;
const K=NBK,{grid,part,put,ell,disc,cap,chain,line,shade,lit,bake,memo}=K;
const C={
 ab:['#3e2606','#7a5210','#b8882a','#e2bc52','#f8e090','#fff6c8'],     /* abdomen gold-cream */
 sp:['#e8dcb4','#ffffff'],spH:['#8a1010','#e03a2a'],                    /* spots, and the spots in phase 2 */
 ce:['#1a1620','#36303e','#625a6e','#9a94a8','#d8d4e4'],               /* carapace silver */
 lg:['#3a2606','#7c5a16','#c09a2c','#e8cc62','#fff0a0'],               /* leg gold */
 lk:['#0e0a10','#221a24','#3a3040','#56485a'],                         /* leg black */
 ch:['#180808','#3a1410','#62261a','#92442c','#c0704a'],               /* fangs and chelicerae */
 ey:['#06040a','#1c1224','#3e2a4c','#6a4a7a'],eyA:['#2a0406','#7a0c10','#d0202a','#ff6a4a'],gl:'#ffffff',
 fg:['#c8b89a','#fff4dc'],k:'#2a1a3a'};
const M=new Map(),cl=(v,a,b)=>v<a?a:v>b?b:v,R=Math.PI/180;
/* the legs: where each joins the carapace (right side), and its three lengths (femur, shin, foot) */
const ATT=[[4.6,10],[6.2,8],[6.8,5.6],[6,3.4]],LEN=[[11.5,11.5,12.5],[11,10.5,11.5],[7,6,6.5],[10.5,10.5,10.5]];
const P={
 rest:  [[62,88,78],[24,44,32],[-12,14,0],[-42,-74,-90]],
 tuck:  [[62,150,215],[22,118,190],[-18,88,160],[-52,30,110]],
 threat:[[-24,-64,-50],[6,22,10],[-12,14,0],[-42,-74,-90]],
 pluck: [[62,88,78],[30,80,124],[-12,14,0],[-42,-74,-90]],
 spin:  [[62,88,78],[24,44,32],[-12,14,0],[-66,-124,-166]],
 throw: [[36,56,44],[22,40,28],[-12,14,0],[-42,-74,-90]],
 curl:  [[78,170,240],[40,150,230],[10,130,210],[-30,60,150]]};
/* a pose for all eight legs: right side as given, the left side mirrored (180 - angle). o.l / o.r override one side */
function pose(n,nl){const r=P[n]||P.rest,l=P[nl||n]||r;return r.map(a=>a.slice()).concat(l.map(a=>a.map(v=>180-v)));}
function mix(a,b,u){return a.map((q,k)=>q.map((v,m)=>v+(b[k][m]-v)*u));}
/* ---- one leg: femur gold with a black knee, a black hairy shin with a gold band, a thin dark foot ---- */
function leg(G,k,ang){const sd=k<4?1:-1,q=k%4,[ax,ay]=ATT[q],[L1,L2,L3]=LEN[q],x0=ax*sd,y0=ay;
 const a1=ang[0]*R,a2=ang[1]*R,a3=ang[2]*R,x1=x0+Math.cos(a1)*L1,y1=y0+Math.sin(a1)*L1,x2=x1+Math.cos(a2)*L2,y2=y1+Math.sin(a2)*L2,x3=x2+Math.cos(a3)*L3,y3=y2+Math.sin(a3)*L3;
 const up=v=>v;/* light: the upper-left edge of each segment a shade brighter */
 part(G,G=>{cap(G,x0,y0,1.15,x1,y1,.85,(i,j,s,n)=>s>.82?shade(C.lk,.5-n*.3,i,j,0):shade(C.lg,.62-n*.32-s*.15,i,j,.3));});
 part(G,G=>{disc(G,x1,y1,1.05,(i,j,u,v)=>shade(C.lk,.6-u*.2-v*.3,i,j,0));});
 const tuft=q!==2;
 part(G,G=>{cap(G,x1,y1,.8,x2,y2,.6,(i,j,s,n)=>{if(s>.28&&s<.42)return shade(C.lg,.7-n*.3,i,j,0);return shade(C.lk,.55-n*.3,i,j,0);});
  if(tuft){const tx=x1+(x2-x1)*.62,ty=y1+(y2-y1)*.62,ex=x1+(x2-x1)*.9,ey=y1+(y2-y1)*.9;cap(G,tx,ty,1.45,ex,ey,1.05,(i,j,s,n)=>shade(C.lk,.42-n*.35+((i+j)%2?.12:0),i,j,0));
   /* hairs sticking out of the tuft, on both sides, every other cell */const nx=-(y2-y1)/L2,ny=(x2-x1)/L2;for(let s=0;s<5;s++){const u=.6+s*.075,hx=x1+(x2-x1)*u,hy=y1+(y2-y1)*u;put(G,hx+nx*2.1*(s%2?1:-1),hy+ny*2.1*(s%2?1:-1),C.lk[1]);}}});
 part(G,G=>{disc(G,x2,y2,.75,C.lk[2]);cap(G,x2,y2,.6,x3,y3,.5,(i,j,s,n)=>s>.55&&s<.66?C.lg[2]:shade(C.lk,.45-n*.3,i,j,0));put(G,x3,y3,C.lk[0]);});
 return[x3,y3];}
/* ---- the whole spider ---- */
function body(o={}){const L=o.legs||pose('rest'),key='b'+L.map(a=>a.map(v=>Math.round(v/4)*4).join(',')).join(';')+'|'+[o.eyes,o.look&&o.look.map(v=>Math.round(v*2)).join(','),o.fang,o.palp,o.br,o.hot,o.fade].join('|');
 return memo(M,key,()=>{const G=grid(112,104,56,50),hot=o.hot?1:0,ab=o.br?.6:0;
  /* the back legs first (IV, III), then the front legs (II, I): front legs read over back ones where they cross */
  for(const q of[3,2,1,0])for(const sd of[0,4])leg(G,q+sd,L[q+sd].map(v=>Math.round(v/4)*4));
  /* the abdomen: long and tall above the waist, gold-cream, a faint dark line down the middle, two rows of big white spots, a sheen top left */
  part(G,G=>{ell(G,0,-10.6-ab*.5,6.4+ab*.3,10.6+ab*.5,(i,j,u,v,w)=>{const L0=lit(u,v,w,.22),mid=Math.abs(u)<.08&&v>-.8&&v<.75;let col=shade(C.ab,L0+(mid?-.22:0),i,j,.35);
    for(const[sx,sy]of[[.36,-.58],[.42,-.28],[.44,.02],[.4,.32],[.3,.6]])for(const sg of[-1,1]){const d=((u-sx*sg)/.19)**2+((v-sy)/.1)**2;if(d<1)col=hot?(d<.4?C.spH[1]:C.spH[0]):(L0>.4&&d<.6?C.sp[1]:C.sp[0]);}
    if(u<-.3&&u>-.52&&v<-.4&&v>-.72&&!hot)col=C.ab[5];return col;});
   /* the spinnerets at the top of the abdomen */ell(G,0,-21.6-ab,1.4,1,(i,j,u,v)=>shade(C.ab,.35-v*.2,i,j,0));});
  /* the waist */part(G,G=>{ell(G,0,.6,1.6,1.4,(i,j,u,v)=>shade(C.ce,.4-v*.2,i,j,0));});
  /* the carapace: silver, a dark groove down the middle and radial grooves; the eye mound low at the front */
  const ey=o.eyes||'look',lk=o.look||[0,0],E=ey==='angry'||hot?C.eyA:C.ey;
  part(G,G=>{ell(G,0,6.4,7,6.2,(i,j,u,v,w)=>{const L0=.78-v*.22-u*.16-(u*u+v*v)*.28,gr=Math.abs(u)<.07&&v<0&&v>-.8||Math.abs(Math.abs(v+.1)-Math.abs(u)*.55)<.07&&Math.abs(u)>.4&&Math.abs(u)<.85;return shade(C.ce,L0+(gr?-.3:0),i,j,.3);});
   /* her brows: a ridge of dark hair over each big eye that shows her mood */
   for(const sd of[-1,1]){const tilt=ey==='angry'||hot?1:ey==='shock'?-1:ey==='glad'?-.5:0;for(let d=0;d<4;d++){const x=sd*(.8+d),y=7.2+(d-1.5)*tilt*.6*(-1)-(ey==='shock'?1:0);put(G,x-(sd<0?1:0),y,C.ce[1]);}}});
  /* the feelers (pedipalps): two short legs from beside the fangs, a dark club at the end */
  const pp=o.palp||'rest';for(const sd of[-1,1]){const P0=[3.6*sd,11.4],P1=pp==='rub'?[2.2*sd,15.4]:pp==='rub2'?[.8*sd,15.2]:pp==='up'?[7*sd,9.6]:[5.2*sd,15],P2=pp==='rub'?[.9*sd,17.4]:pp==='rub2'?[-.9*sd,16.8]:pp==='up'?[8.2*sd,6.6]:[4.8*sd,18];
   part(G,G=>{chain(G,[[P0[0],P0[1],.75],[P1[0],P1[1],.65],[P2[0],P2[1],.65]],(i,j,t,n)=>shade(t<.5?C.lg:C.lk,.6-n*.3,i,j,0));disc(G,P2[0],P2[1],1.2,(i,j,u,v)=>shade(C.lk,.6-u*.2-v*.35,i,j,0));});}
  /* the chelicerae and fangs */
  for(const sd of[-1,1])part(G,G=>{ell(G,1.9*sd,13.6,1.8,2.5,(i,j,u,v,w)=>shade(C.ch,lit(u,v,w,.25)+(u*sd<-.6?-.2:0),i,j,.3));});
  if(o.fang)for(const sd of[-1,1])part(G,G=>{put(G,1.4*sd-(sd<0?1:0),16.3,C.fg[1]);put(G,.9*sd-(sd<0?1:0),17.3,C.fg[1]);put(G,.3*sd-(sd<0?1:0),18.1,C.fg[0]);});
  /* the eyes: two big glossy front eyes, two smaller above them, two at each side */
  for(const sd of[-1,1]){part(G,G=>{const sx=sd<0?-1:0;put(G,1.3*sd+sx,5.4,E[1]);put(G,1.3*sd+sx+(sd<0?1:-1)*0,6.4,E[0]);put(G,5.2*sd+sx,8.2,E[1]);put(G,5.2*sd+sx,9.2,E[0]);put(G,5.6*sd+sx,6.4,E[1]);},{ol:null});
   if(ey==='x'){part(G,G=>{for(const d of[-1.5,-.5,.5,1.5]){put(G,2.45*sd+d-.5,9.9+d,C.k);put(G,2.45*sd-d-.5,9.9+d,C.k);}},{ol:null});continue;}
   part(G,G=>{disc(G,2.45*sd,9.9,2.05,(i,j,u,v)=>{const gx=-.32+lk[0]*.34,gy=-.36+lk[1]*.3,g=(u-gx)**2+(v-gy)**2,g2=(u+gx*.8)**2+(v+gy*.9)**2,r=u*u+v*v;
     if(ey==='shock'?g<.2:g<.09)return C.gl;if(g2<.03&&ey!=='shock')return E[3];if(ey==='glad'&&v>.25)return E[2];if(r>.62)return E[2];return shade(E,.35-v*.4,i,j,0);});},{ol:C.k});}
  return bake(G,{fade:o.fade});},220);}
/* ---- a little male: about a tenth of her size, as real orb-weavers are. Brown, long front legs ---- */
function male(f=0,sc=0){return memo(M,'m'+f+sc,()=>{const G=grid(14,10,7,5),st=[[0,1],[1,0],[0,-1],[-1,0]][f%4];
 part(G,G=>{for(const sd of[-1,1]){line(G,sd*1,0,sd*(4+st[0]),-2+st[1],C.lk[2]);line(G,sd*1,1,sd*(4-st[0]),3-st[1],C.lk[2]);line(G,sd*1,0,sd*(5),1+(sc?-2:0),C.lk[3]);}
  ell(G,0,-1.2,1.3,1.6,(i,j,u,v)=>shade(['#3a2410','#6a4a1c','#9a7230'],.6-v*.4,i,j,0));ell(G,0,1.2,1.1,1.1,(i,j,u,v)=>shade(C.ce,.6-v*.3,i,j,0));
  if(sc){put(G,-1,2,'#ffffff');put(G,0,2,'#ffffff');}},{ol:C.k});return bake(G);});}
root.WV={C,body,male,pose,mix,P,ATT,LEN};
})(typeof window!=='undefined'?window:globalThis);
