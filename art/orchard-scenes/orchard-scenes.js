/* Overripe: Orchard scenes inside the jar, batches 1 and 2 (31 Dec 2026). Art only, a drop-in: load it after splash9.js (and after fx.js, engine.js), nothing else changes. NOTES.md has the wiring.
   One cell = g.P, the fruit's own cell (the old diorama's orQ is twice that). Each piece is baked once per state as an image: idle is mixed OSW toward the jar's wall so fruit read in front, a proc shows it in full colour with a yellow ring while it hops. The hop and the ring are the same for every item. */
const OSW=.36, /* how far an idle piece is mixed toward the jar's wall */
 OSH=[0,2,4,5,4,2,0,1,0], /* the hop, in cells, one step each 1/12 s */
 OSL='#2a1a3a',
 /* five shades a material, dark to light, the hue moving */
 OSR={leaf:['#1d5a38','#38862a','#5da63a','#7bc950','#b8ec6e'],will:['#24583a','#3f8038','#6b9c38','#98bf48','#cfe27a'],birch:['#3c7a2c','#5fa032','#8cc040','#b4d850','#e2f08a'],teal:['#0f4a4c','#1d7d74','#2aa094','#35c2b4','#86e3d6'],bram:['#16402c','#23603a','#38862a','#5da63a','#a6d85a'],
  bark:['#40242c','#6e4420','#a9713a','#dca064','#ecd0a6'],pale:['#5f5a6b','#8fa3bd','#c9d2e0','#f2f4fa','#ffffff'],dead:['#1a1026','#3f3a52','#5f5a6b','#8f8a99','#c9c3d4'],vio:['#41247c','#6b3fb0','#8e62d0','#b388eb','#d9c2ff'],red:['#6a1236','#a3202c','#e63946','#ff7a55','#ffc9a8'],crm:['#a08662','#c7b08b','#f0dcb4','#fff2d8','#ffffff'],
  slate:['#2f3854','#5d7189','#8fa3bd','#c4d0e0','#e6eef8'],terra:['#6a3018','#a8481c','#d9662a','#f58c42','#ffc080'],gold:['#a85a12','#e09600','#ffd43b','#fff3a0','#ffffff'],barn:['#4a0f2c','#6a1236','#8e2438','#a83a3c','#c85a4a'],blue:['#1a2c58','#234a86','#1f7fb0','#4cc9f0','#c8f4ff'],hot:['#6a1236','#a3202c','#e63946','#ff7a55','#ffd43b']},
 OSN=()=>{const o=gpN();
  /* a part laid over the others, with a dark line where it crosses them */
  o.on=(f,ln=OSL)=>{const q=OSN();f(q);const e=[];for(const k of q.m.keys()){const[i,j]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(i+a)+','+(j+b);if(!q.m.has(n)&&o.m.has(n))e.push(n);}}for(const n of e)o.m.set(n,ln);for(const[k,v]of q.m)o.m.set(k,v);return o;};
  /* rows of letters: p maps a letter to a colour, . is see-through */
  o.rows=(x,y,R,p,fl)=>{R.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(p[r[i]])o.s(x+(fl?r.length-1-i:i),y+j,p[r[i]]);});return o;};
  /* loose bits (a falling leaf, a spore): no dark line, no ring */o.f=[];o.p=(i,j,c)=>{o.f.push([Math.round(i),Math.round(j),c]);return o;};return o;},
 /* flat bands of light from the upper left */
 OSS=(cx,cy,rx,ry,R)=>(i,j)=>{const u=((i-cx)/rx*.8+(j-cy)/ry)/1.8;return u<-.62?R[4]:u<-.22?R[3]:u<.2?R[2]:u<.58?R[1]:R[0];},
 /* a clump of leaves: an ellipse with a scalloped edge and a few leaf marks */
 OSC=(q,cx,cy,rx,ry,R)=>{const f=OSS(cx,cy,rx,ry,R),J=Math.ceil(ry)+1,I=Math.ceil(rx)+1,M=new Map();for(let j=-J;j<=J;j++)for(let i=-I;i<=I;i++){const a=Math.atan2(j/ry,i/rx),d=Math.hypot(i/rx,j/ry),k=1+.07*Math.cos(a*7);if(d<=k)M.set(Math.round(cx+i)+','+Math.round(cy+j),f(cx+i,cy+j));}
  for(const n of M.keys()){const[i,j]=n.split(',').map(Number);if([[1,0],[-1,0],[0,1],[0,-1]].filter(([x,y])=>M.has((i+x)+','+(j+y))).length>1)q.s(i,j,M.get(n));}};
const OSP={
 /* Corkscrew Willow: two trunks wound round each other, a drooping crown, a steel spring hanging each side. Proc: the springs pull tight, then shoot out */
 cwill:{w:23,h:28,k:'cwill',d(o,k,a){const B=OSR.bark,W=OSR.will,L=a===1?4:a?13:7;
  for(const f of[0,1])for(let j=-1;j>=-18;j--)for(const s of[0,1]){const z=j*.55+s*Math.PI,x=Math.round(Math.sin(z)*2);if((Math.cos(z)>0?1:0)!==f)continue;if(!f)o.s(x-1,j,B[1]).s(x,j,B[1]).s(x+1,j,B[0]);else{o.s(x-2,j,B[0]).s(x+2,j,B[0]).s(x-1,j,B[4]).s(x,j,B[3]).s(x+1,j,B[2]);}}
  o.r(-4,-1,3,1,B[2]).r(2,-1,3,1,B[1]).s(-3,-2,B[3]).s(3,-2,B[1]);
  /* the springs: slanting steel turns with the air showing between them */for(const x of[-7,6])for(let j=0;j<L;j++){const y=-18+j,z=a===1?1:j%2;if(z)o.s(x-1,y,'#ffffff').s(x,y,'#c9c3d4').s(x+1,y,'#8f8a99');else o.s(x+(j%4?1:-1),y,'#5f5a6b');}
  o.on(q=>{for(const[x,n]of[[-11,11],[-10,7],[-3,3],[3,3],[10,7],[11,12]])for(let j=0;j<n;j++){const y=-20+j,dx=k&&j>2?1:0;q.s(x+dx,y,j===n-1?W[2]:(j+x)%3===0?W[4]:W[3]);if(Math.abs(x)===11)q.s(x+dx+(x<0?1:-1),y,(j+x)%3===1?W[2]:W[1]);}OSC(q,0,-22,11,5,W);
   for(const[i,j]of[[-6,-21],[-1,-19],[5,-22],[2,-25],[8,-19],[-9,-19]])q.s(i,j,W[1]).s(i+1,j+1,W[1]);});}},
 /* Silver Birch: a white trunk with black marks that forks into a light green crown. Proc: the crown shakes and leaves fall */
 sbirch:{w:21,h:28,k:'sbirch',d(o,k,a){const P=OSR.pale,L=OSR.birch,s=a?(a===2?-1:1):k,B='#2a1a3a';
  o.on(q=>{for(let j=-9;j>=-19;j--){const d=Math.round((-9-j)*.55);q.s(-2-d,j,P[4]).s(-1-d,j,P[3]).s(-d,j,P[1]);q.s(d,j,P[4]).s(1+d,j,P[3]).s(2+d,j,P[1]);}for(let j=-1;j>=-10;j--)q.s(-2,j,P[4]).s(-1,j,P[4]).s(0,j,P[3]).s(1,j,P[2]).s(2,j,P[1]);q.s(-3,-1,P[3]).s(3,-1,P[1]);});
  o.r(-2,-3,2,1,B).r(1,-5,2,1,B).r(-2,-7,3,1,B).r(0,-9,2,1,B).s(1,-10,B).r(-4,-12,2,1,B).r(3,-13,2,1,B).s(-1,-4,P[1]).s(-5,-14,B);
  o.on(q=>OSC(q,-5+s,-19,5.2,4.2,L));o.on(q=>OSC(q,5+s,-19,5.2,4.2,L),L[0]);o.on(q=>OSC(q,s,-23,7,4.8,L),L[0]);
  for(const[i,j]of[[-3,-21],[3,-23],[1,-19],[-7,-18],[6,-18],[-1,-26]])o.s(i+s,j,L[1]).s(i+s+1,j,L[1]);
  if(a)for(const[i,j,c]of[[-9,-13,3],[-5,-9,4],[8,-14,3],[5,-8,3],[-10,-6,4]])o.p(i-(a&1),j+a*2,L[c]).p(i+1-(a&1),j+a*2,L[c-1]);}},
 /* Haunted Glasshouse: a violet glasshouse, a dead tree inside with one green graft, a ghost at the pane. Proc: the ghost rises out through the roof and the glass flashes */
 ghgl:{w:23,h:26,k:'hglass',d(o,k,a){const V=OSR.vio,D=OSR.dead,G=a?['#8fd8f5','#c8f4ff','#ffffff']:['#4aa8d8','#86d4f0','#c8f4ff'],hw=j=>j<-13?Math.round((j+24)*.95):10;
  for(let j=-23;j<=-3;j++){const w=hw(j);for(let i=-w;i<=w;i++){const z=((i-j)%9+9)%9;o.s(i,j,z<1?G[2]:z<4?G[1]:G[0]);}}
  /* the dead tree and its graft */o.l(-4,-3,-4,-11,D[0]).l(-3,-3,-3,-10,D[1]).l(-4,-10,-7,-13,D[0]).l(-3,-10,0,-14,D[0]).l(-4,-11,-4,-16,D[0]).s(-5,-3,D[0]).s(-2,-3,D[0]).s(-6,-9,D[0]).s(-5,-8,D[0]);o.s(0,-15,'#7bc950').s(1,-15,'#38862a').s(-1,-16,'#b8ec6e').s(0,-16,'#7bc950');
  /* the frame */for(let j=-23;j<=-3;j++){const w=hw(j);o.s(-w,j,V[3]).s(-w+(j>-23?1:0),j,V[2]).s(w,j,V[1]).s(w-(j>-23?1:0),j,V[0]);}for(let i=-10;i<=10;i++)o.s(i,-13,i<0?V[3]:V[2]);for(let i=-9;i<=9;i++)o.s(i,-12,V[0]);
  for(let j=-22;j<=-14;j++)o.s(0,j,V[2]);o.r(-12,-2,25,2,(i,j)=>j===-2?(i<-4?V[4]:V[3]):i<4?V[2]:V[1]);o.s(0,-25,V[4]).s(0,-24,V[2]);
  const gy=a?[0,-17,-20,-18][a]:-10-k;o.on(q=>q.rows(1,gy,['..www..','.wwwww.','wwKwKws','wwKwKws','wwwwwws','wwwwwss','wwwwwss','w.ww.ss'],{w:'#ffffff',s:'#b9b5ff',K:a?'#6b3fb0':'#2a1a3a'}),a?'#6b3fb0':'#2f5f9a');}},
 /* Puffball Vine: a vine with a big cream puffball held on a string like a balloon, a red balloon to the left, an open pod of seeds to the right. Proc: the puffball swells and puffs out spores, the balloon lifts */
 gpuf:{w:23,h:27,k:'pufv',d(o,k,a){const L=OSR.leaf,C=OSR.crm,R=OSR.red,u=a?1:0,bx=a?0:k;
  /* the vine */for(let j=-1;j>=-14;j--){const x=Math.round(Math.sin(j*.55)*1.3);o.s(x,j,L[2]).s(x+1,j,L[0]);}o.l(0,-6,-7,-9,L[1]).l(1,-8,7,-10,L[1]);
  /* leaves at the foot */const lf=(q,x,y,d)=>{q.rows(d<0?x-7:x,y,['..3333..','.3433221','34322211','..22111.'].map(r=>r),{1:L[1],2:L[2],3:L[3],4:L[4]},d>0);};o.on(q=>lf(q,-1,-4,-1));o.on(q=>lf(q,2,-4,1));
  /* the balloon */const by=-13-(a?2:k);o.l(-7,-9,-8,by+4,'#5f5a6b');o.on(q=>{q.e(-8,by,3.4,4,OSS(-8,by,3.4,4,R));q.s(-8,by+5,R[1]).s(-9,by-2,'#ffffff');});
  /* the pod, split open on its seeds */o.on(q=>{q.rows(5,-15,['.33......','344111...','31rr1121.','.21rr1121','..12rr121','...12rr11','....1221.'],{1:L[0],2:L[2],3:L[3],4:L[4],r:'#e63946'});q.s(7,-13,'#ffc9a8').s(8,-12,'#ffc9a8').s(9,-11,'#ffc9a8');});
  /* the puffball */const cy=-21-u;o.l(0,-14,bx,cy+5,'#8f8a99');o.on(q=>{const r=4.6+u*.8;q.e(bx,cy,r,r,OSS(bx,cy,r,r,C));q.r(bx-1,cy+5+u,3,1,C[1]);for(const[i,j]of[[-1,-1],[2,1],[-3,1],[1,-3],[0,3]])q.s(bx+i,cy+j,C[0]);});
  if(a)for(const[i,j]of[[-3,-2],[-2,-4],[0,-5],[2,-4],[3,-2]]){const n=1+a*.5;const X=i*n*1.9,Y=cy+j*n*1.1-1;o.p(X,Y,C[1]).p(X+1,Y,C[2]).p(X,Y-1,C[3]);}}},
 /* Old Henhouse: a sagging timber coop on stilts with a slate roof, a white hen in the door, and in front of it twin eggs in straw, one gone off. Proc: the hen jumps up flapping and the eggs knock together */
 ghen:{w:27,h:24,k:'hhen',d(o,k,a){const W=OSR.barn,S=OSR.slate,B=OSR.bark,G=OSR.gold;
  for(const x of[-10,3])o.r(x,-4,2,4,(i)=>i===x?B[3]:B[1]);
  for(let j=-14;j<=-5;j++)for(let i=-11;i<=5;i++)o.s(i,j,(i+11)%4===3?W[0]:i<-7?W[4]:i<1?W[3]:W[2]);o.r(-11,-5,17,1,B[2]).r(-11,-4,17,1,B[0]);
  /* the roof, sagging in the middle, one slate gone */for(let j=-22;j<=-14;j++){const w=Math.round(3+(j+22)*.95);for(let i=-w;i<=w;i++){const y=j+(Math.abs(i)<3?1:0);o.s(i-3,y,(j%3===0)?S[1]:(i+(j%2)*2+30)%5===0?S[1]:i<-w*.3?S[4]:i<w*.4?S[3]:S[2]);}}o.r(-14,-13,23,1,(i)=>i<-3?S[2]:S[1]);o.r(1,-17,3,2,'#40242c');
  /* the door */for(let j=-12;j<=-6;j++)for(let i=-7;i<=1;i++)if(!(j===-12&&(i===-7||i===1)))o.s(i,j,'#2a1026');
  /* the hen, front on; jumping, her wings are out */const H={r:'#e63946',w:'#ffffff',k:'#2a1a3a',y:'#fb8500',s:'#c9c3d4'};
  if(a)o.on(q=>q.rows(-9,-16,['.....rrr...','.....rrr...','w...wwww...','wwwwwkwkw.w','.wwwwwyywww','..wwwwrwwww','...wwwwwsw.','....wwwss..','.....y.y...'],H));
  else o.on(q=>q.rows(-6,-14-k+1,['..rrr..','..rrr..','.wwww..','.wkwkw.','.wwyyw.','.wwrws.','wwwwwws','wwwwwss'].slice(0,8),H));
  for(let i=-8;i<=2;i++)o.s(i,-5,i%2?G[2]:G[1]);
  /* the twin eggs in their straw */const e=a===2?1:0,EG=['.43..','4433.','44332','43322','33221','.221.'];o.on(q=>q.rows(9-e,-8,EG,{1:'#4c5a1e',2:'#84942c',3:'#bcc83e',4:'#e0e890'}).s(10-e,-5,'#4c5a1e').s(12-e,-6,'#4c5a1e').s(11-e,-4,'#4c5a1e'));o.on(q=>q.rows(4+e,-8,EG,{1:'#c7b08b',2:'#ecd0a6',3:'#fff2d8',4:'#ffffff'}));
  o.on(q=>q.r(2,-3,13,3,(i,j)=>(i===2||i===14)&&j===-3?null:(i*2+j+40)%3===0?G[1]:(i+j)%4===0?G[3]:G[2]));}},
 /* Lizard Thicket: a low bramble with thorns and plums, a chameleon along the top with its tail curled. Proc: it turns from blue to red and shoots its tongue out */
 glzd:{w:25,h:22,k:'lthick',d(o,k,a){const L=OSR.bram,C=a?['#7a0f2c','#c02038','#ff5a3c','#ffb03a']:['#1a2c58','#1f6fae','#3fb4e6','#a8ecff'];
  OSC(o,-5,-5,7,4.6,L);o.on(q=>OSC(q,6,-5,6.4,4.6,L),L[0]);o.on(q=>OSC(q,0,-4,6,4,L),L[0]);for(let i=-12;i<=12;i++)for(let j=0;j<4;j++)o.d(i,j);
  /* bramble canes and thorns */o.l(-11,-2,-6,-7,'#8e2438').l(-6,-7,-2,-3,'#8e2438').l(3,-7,8,-2,'#8e2438').l(8,-2,11,-5,'#8e2438');for(const[i,j,d]of[[-13,-5,-1],[-11,-8,-1],[-13,-2,-1],[12,-8,1],[13,-4,1],[-7,-5,1],[5,-4,1],[0,-5,1]])o.s(i,j,'#fff2d8').s(i-d,j,'#ecd0a6');
  /* plums */for(const[i,j]of[[-9,-4],[-3,-2],[4,-2],[9,-5]])o.on(q=>q.r(i,j,2,2,(x,y)=>x===i&&y===j?'#d9c2ff':y===j?'#b388eb':'#6b3fb0'),L[0]);
  /* the chameleon, facing left: helmet swept back, turret eye, arched back, feet that grip, a tail curled in a spiral */
  o.on(q=>{q.rows(-10,-20,['....333.............','...32223............','..3222223..33333....','.322YY2222322222333.','.322YYY222222222o222','.222YYY22o2222222222','..222222222222o22222','..11111222222222222.','......1122222221111.','.....11.11...11.11..'],{1:C[1],2:C[2],3:C[3],o:a?'#ffd43b':'#fb8500',Y:'#ffd43b'});q.s(-10+(k&&!a?5:4)-0,-16,'#2a1a3a').s(-10+(k&&!a?5:4),-15,'#2a1a3a');});
  o.on(q=>q.rows(8,-15,['1111..','....1.','.111.1','.1.1.1','.1...1','..111.'],{1:C[1]}));
  if(a>1)o.on(q=>q.r(-16,-14,6,1,'#ff8fab').r(-17,-15,2,3,'#ff4d8d'));}},
 /* Bush Garden: a rooster clipped from gum leaves in a clay pot, red bottlebrushes for its comb and tail. Proc: the bottlebrushes stand up and flower */
 fbush:{w:23,h:26,k:'bushg',d(o,k,a){const T=OSR.teal,P=OSR.terra,R=OSR.red,u=a?3:0,bb=(q,x,y,n,d)=>{for(let j=0;j<n;j++){const X=x+Math.round(j*d);q.s(X-1,y-j,R[3]).s(X,y-j,j%2?'#ffd43b':R[2]).s(X+1,y-j,R[1]);if(j%2===0)q.s(X-2,y-j,R[2]).s(X+2,y-j,R[0]);}q.s(x+Math.round(n*d),y-n,'#7bc950');};
  /* the pot */o.r(-6,-8,13,2,(i,j)=>i<-2?P[4]:i<3?P[3]:P[2]);for(let j=-6;j<=-1;j++){const w=5-Math.floor((j+6)/3);for(let i=-w;i<=w;i++)o.s(i,j,j===-6?P[0]:i<-w+2?P[3]:i<w-1?P[2]:P[1]);}
  o.r(-1,-10,3,2,(i)=>i<0?'#f2f4fa':'#c9d2e0');
  o.on(q=>{bb(q,6,-15,7+u,(a?.2:.35)+k*.12);});o.on(q=>{bb(q,8,-13,5+u,a?.45:.6);});
  o.on(q=>{OSC(q,1,-13,7.4,4.2,T);});o.on(q=>{OSC(q,-5,-18,3.4,3.8,T);q.e(-3,-15,3,2.4,T[2]);},T[1]);
  o.on(q=>{for(const[i,h]of[[-7,1],[-5,2],[-3,1]])q.r(i,-22-h-(a?1:0),2,h+1+(a?1:0),(x)=>x===i?R[2]:R[1]);});
  o.s(-6,-19,'#2a1a3a');o.on(q=>q.r(-10,-18,2,2,(i,j)=>j===-18?'#ffd43b':'#e09600'));o.r(-8,-15,2,2,(i,j)=>j===-15?R[2]:R[1]);
  /* the wing, clipped in */o.l(-1,-14,4,-12,T[1]).l(4,-12,6,-14,T[1]).l(0,-12,3,-11,T[1]);for(const[i,j]of[[-3,-12],[3,-15],[6,-12]])o.s(i,j,R[2]);}},
 /* Sanctuary: a gum tree with a school for two nailed to its trunk, a red roof with gold trim, a bird at each window, a gold bell under it. Proc: both birds lean out and the bell rings */
 fsanct:{w:25,h:28,k:'sanct',d(o,k,a){const T=OSR.teal,P=OSR.pale,R=OSR.red,G=OSR.gold,B=OSR.bark,bs=a?(a===2?-1:1):0;
  for(let j=-1;j>=-16;j--){const w=j>-3?2:1;for(let i=-w-1;i<=w;i++)o.s(i,j,i<-w+1?P[4]:i<w?P[3]:P[1]);}o.s(-1,-5,'#dca064').s(-1,-4,'#dca064').s(1,-3,'#8fa3bd');
  o.on(q=>OSC(q,-8,-20,4.6,3.8,T));o.on(q=>OSC(q,8,-20,4.6,3.8,T));o.on(q=>OSC(q,0,-24,7,3.6,T),T[0]);
  /* the house */o.on(q=>{q.r(-9,-15,19,8,(i,j)=>j===-8?B[1]:i<-4?B[4]:i<5?B[3]:B[2]);q.r(-10,-7,21,1,(i)=>i<0?G[2]:G[1]);});
  for(const x of[-5,5]){o.r(x-2,-14,5,5,(i,j)=>(Math.abs(i-x)===2&&(j===-14||j===-10))?null:'#2a1026');}
  /* a chick and a white cockatoo, heads out of the windows */o.on(q=>q.rows(-7,-14,a?['.yyy.','yKyKy','yyoyy','yyoyy','yyyyy']:['.....','.yyy.','yKyKy','yyoyy','yyyyy'],{y:'#ffd43b',K:'#2a1a3a',o:'#d9541a'}),'#2a1026');o.on(q=>q.rows(3,-14,a?['.lll.','.www.','wKwKw','wwDww','wwDww']:k?['.....','..l..','.www.','wKwKw','wwDww']:['..l..','.lww.','wKwKw','wwDww','wwwww'],{w:'#ffffff',l:'#ffd43b',K:'#2a1a3a',D:'#5f5a6b'}),'#2a1026');
  for(const x of[-5,5])o.r(x-2,-9,5,1,G[2]);
  o.on(q=>{for(let j=-22;j<=-16;j++){const w=Math.round(3+(j+22)*1.45);q.r(-w,j,2*w+1,1,(i)=>i<-w*.35?R[3]:i<w*.5?R[2]:R[1]);}q.r(-12,-15,25,1,(i)=>i<0?G[2]:G[1]);});
  o.rows(-2,-20,['w.w.','www.','.w..'].map(r=>r),{w:'#ffffff'}).s(1,-20,'').s(-3,-20,'');
  /* the bell */o.s(6,-6,B[1]);o.on(q=>q.rows(4+bs,-5,['..y..','.ayy.','.ayY.','ayyYY'],{y:G[2],a:G[3],Y:G[1]}));o.s(6+bs*2,-1,G[0]);}},
 /* Spectral Orchard: a violet ghost tree with three skull fruit, broken through the ribs of a glasshouse, a pale lizard on its trunk. Proc: the skulls' eyes and the lizard light up */
 fsporch:{w:25,h:28,k:'sporch',d(o,k,a){const V=OSR.vio,D=OSR.dead,g=a?'#7df9ff':'#2a1a3a';
  /* the broken glasshouse */const gl=(i,j)=>((i-j)%5+5)%5<2?'#c8f4ff':'#86d4f0';for(const s of[-1,1]){for(let j=-9+(s>0?3:0);j<=-2;j++)for(let i=3;i<=10;i++)if(!(j<-6&&i<6)&&!(j<-4&&i<5)&&!(j===-9&&i%3===1))o.s(s*i,j,gl(i*s,j));for(let j=-11+(s>0?3:0);j<=-2;j++)o.s(s*11,j,s<0?D[3]:D[1]);for(let j=-8+(s>0?2:0);j<=-2;j++)o.s(s*7,j,D[2]);for(let i=6;i<=11;i++)o.s(s*i,-6,D[2]);o.r(s<0?-12:2,-1,11,1,s<0?D[3]:D[2]);}
  /* the trunk and its boughs */o.on(q=>{for(let j=-1;j>=-15;j--){const w=j>-3?3:2,x=Math.round(Math.sin(j*.4)*.7);for(let i=-w;i<=w;i++)q.s(x+i,j,i<-w+1?D[3]:i<w-1?D[2]:D[1]);}});
  o.on(q=>OSC(q,-7,-18,5,4.2,V));o.on(q=>OSC(q,7,-18,5,4.2,V));o.on(q=>OSC(q,0,-21,7,4.8,V),V[0]);
  /* the crown frays into wisps */for(const[i,j]of[[-5,-26],[0,-27],[5,-26]])o.s(i+k,j,V[3]).s(i+(k?0:1),j-1,V[2]).s(i+k,j+1,V[3]);
  const sk=(x,y)=>o.on(q=>q.rows(x,y,['.www.','wwwww','wKwKs','wwwws','.wKs.'],{w:'#ffffff',s:'#c9c3d4',K:g}),V[0]);sk(-10,-20);sk(6,-20);sk(-2,-23+(k&&!a?1:0));
  /* the lizard, climbing, seen from above */o.on(q=>q.rows(-3,-14,['...c...','..ccc..','..ccc..','cc.c.cc','..ccc..','..cBc..','..ccc..','cc.c.cc','...c...','...cc..','....cc.','.....c.'],{c:a?'#c8f4ff':'#86e3d6',B:a?'#ffffff':'#35c2b4'}),D[0]);}}
};
/* Northern Lights is weather: it stands on nothing. Curtains of light across the top of the wall behind everything; when a Chameleon drops they flare */
const OSA={k:'aurora',C:[['#7dffb8','#4fe8b8','#3fc8d8','#6a9cf0','#a888f0'],['#ffa0d8','#e88af0','#b088f8','#8c90f8','#7fa8f8']],
 bake(w,h,k,a){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d'),B=FBY,put=(i,j,c,al)=>{x.globalAlpha=al;x.fillStyle=c;x.fillRect(i,j,1,1);};
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=1-j/h;if(B[(i&3)+(j&3)*4]/16<v*1.5-.25)put(i,j,j<h*.4?'#4a5ca8':'#6a7cc0',a?.5:.34);}
  for(const[n,y0,am,sp,C]of[[1,.36,3,.075,this.C[1]],[0,.62,4,.055,this.C[0]]])for(let i=0;i<w;i++){const ph=k*1.05,hem=h*y0+Math.sin(i*sp+ph+n*2)*am+Math.sin(i*sp*2.7-ph)*1.4,ray=(n?9:13)+Math.sin(i*.35+k*1.57)*2+(((i*7+n*3)%5)-2)*1.2+(a?4:0);
   for(let q=0;q<ray;q++){const j=Math.round(hem-q),u=q/ray;if(j<0||j>=h)continue;if(u>.45&&B[(i&3)+(j&3)*4]/16<(u-.45)*1.7)continue;put(i,j,C[Math.min(4,Math.floor(u*5))],(a?.95:.52)*(n?.85:1));}}
  for(const[i,j]of[[.07,.12],[.21,.3],[.38,.08],[.55,.2],[.71,.06],[.86,.24],[.95,.1]])put(Math.round(i*w),Math.round(j*h),'#ffffff',a?1:.8);return cv;}};
Object.assign(OSP,{aurora:{w:0,h:0,k:'aurora',sky:1}});
/* ---- batch 2 (31 Dec 2026) ---- */
Object.assign(OSP,{
 /* Prickly Pear: a cactus the shape of a pear, pale spines, a pink flower at its neck, a small pad with a red fruit on it. Proc: the flower opens wide and spines fly off */
 ppear:{w:20,h:26,k:'ppear',d(o,k,a){const C=['#1d5a38','#38862a','#5da63a','#7bc950','#b8ec6e'],S='#fff2d8',M=['#a01e62','#ff4d8d','#ff8fab','#ffd3de'];
  o.on(q=>{q.e(-8,-9,2.6,3.6,OSS(-8,-9,2.6,3.6,C));q.r(-7,-6,3,3,C[1]);});o.on(q=>q.r(-9,-15,3,3,(i,j)=>i===-9&&j===-15?'#ffc9a8':i===-7||j===-13?'#a3202c':'#e63946'));
  /* the pear: a round belly, a narrow neck */o.on(q=>{const f=OSS(1,-10,8,13,C);for(let j=-22;j<=-1;j++){const t=-j,w=t<2?4:t<3?5:t<5?6:t<10?7:t<12?6:t<14?5:t<16?4:t<20?3:t<22?2:1;for(let i=-w;i<=w;i++)q.s(1+i,j,f(1+i,j));}q.r(1,-25,2,3,(i)=>i<2?'#a9713a':'#6e4420');});
  for(const[i,j]of[[-3,-10],[1,-6],[5,-9],[1,-12],[-2,-4],[5,-4],[0,-17],[3,-15]])o.s(i,j,S).s(i+1,j+1,C[0]);
  o.s(-9,-10,S).s(-7,-7,S).s(6,-6,S).s(3,-19,S);
  o.on(q=>a?q.rows(3,-24,['..mmm..','.mMpMm.','mMpppMm','mppyppm','mMpppMm','.mMpMm.','..mmm..'],{m:M[1],M:M[2],p:M[3],y:'#ffd43b'}):q.rows(4,-21,['.mMm.','mMpMm','MpypM','mMpMm','.mMm.'],{m:M[1],M:M[2],p:M[3],y:'#ffd43b'}));
  if(a)for(const[x,y]of[[-1,-.9],[1,-.5],[-1,-.1],[1,.1],[-1,.5]]){const n=7+a*2.5;for(let q=0;q<2;q++)o.p(1+x*(n+q),-11+y*(n+q),q?S:'#c7b08b');}}},
 /* Pogo Stick: a red stick on a big spring, planted like a sapling with two leaves at the grips. Proc: the spring squashes flat, then throws the stick up */
 pogo:{w:17,h:27,k:'pogo',d(o,k,a){const R=OSR.red,S=OSR.slate,B=['#a85a12','#dca064','#ffc080'],n=a===1?4:a?10:7,y=-3-n;
  /* the foot and the spring */o.r(-2,-2,5,2,(i,j)=>j===-1?'#2f3854':i<0?'#8fa3bd':'#5d7189');for(let j=0;j<n;j++){const z=a===1?1:j%2,Y=-3-j;if(z)o.r(-3,Y,7,1,(i)=>i<-1?B[2]:i<2?B[1]:B[0]);else o.r(-1,Y,3,1,B[0]);}
  /* the pegs, the tube, the grips */o.on(q=>q.r(-6,y-1,13,2,(i,j)=>j===y-1?(i<0?S[3]:S[2]):S[0]));o.on(q=>q.r(-2,y-12,5,11,(i)=>i===-2?R[3]:i<1?R[2]:i<2?R[1]:R[0]));o.r(-1,y-10,1,4,R[4]);
  o.on(q=>q.r(-7,y-15,15,3,(i,j)=>Math.abs(i)>4?(j===y-15?'#86e3d6':j===y-13?'#1d7d74':'#35c2b4'):j===y-15?S[4]:j===y-13?S[1]:S[3]));
  o.on(q=>q.rows(1,y-19,['..433.','.4332.','.332..','2.....'],{2:'#38862a',3:'#7bc950',4:'#b8ec6e'}));o.on(q=>q.rows(-5,y-18+k,['.43..','4332.','.3322','....2'].slice(0,4-k),{2:'#38862a',3:'#7bc950',4:'#b8ec6e'}));}},
 /* Jack-in-the-Box: a violet box with a gold band and a crank, a green chameleon in a jester's hat side on, looking over its edge. Proc: it springs right out, turning red, tongue first */
 jackbox:{w:21,h:27,k:'jackbox',d(o,k,a){const V=OSR.vio,G=OSR.gold,C=a?['#7a0f2c','#c02038','#ff5a3c','#ffb03a']:['#1d5a38','#38862a','#7bc950','#b8ec6e'],u=a===1?2:a?6:-k;
  if(u>1)for(let j=0;j<u+3;j++){const Y=-12-u+2+j;if(Y>-10)break;o.r(-2,Y,5,1,(i)=>j%2?(i<0?'#ffffff':i<2?'#c9c3d4':'#8f8a99'):'#5f5a6b');}
  /* the head, side on: helmet, one big turret eye, a long jaw */const y=-12-u;o.on(q=>q.rows(-7,y-8,['..33333.........','.32222223.......','322222222233....','3222222222223...','32222222222222..','222222222222222.','222222222222222.','.222222kkkkkkk..','..2222222221....','...2222221......'],{1:C[1],2:C[2],3:C[3],k:C[0]}));
  o.on(q=>q.rows(-2,y-7,['.www.','wwwww','wwKKw','wwKKw','.www.'],{w:'#ffd43b',K:'#2a1a3a'}),C[1]);if(a>1)o.on(q=>q.r(8,y-2,2+a,1,'#ff8fab').r(10+a,y-3,2,3,'#ff4d8d'));
  /* the hat: two horns with bells */o.on(q=>q.rows(-9,y-13,['....PPP.rrr....','..PPPPPrrrrr...','.PPPppPrrRRrr..','.Pp..pPrrR..Rr.','.....pprRR.....'],{P:'#b388eb',p:'#6b3fb0',r:'#e63946',R:'#a3202c'}));o.on(q=>q.r(-9,y-9,2,2,(i,j)=>j===y-9?G[3]:G[1]));o.on(q=>q.r(4,y-9,2,2,(i,j)=>j===y-9?G[3]:G[1]));
  /* the box and its crank */o.on(q=>{q.r(-8,-10,17,10,(i)=>i<-4?V[3]:i<4?V[2]:V[1]);q.r(-9,-11,19,2,(i,j)=>j===-11?(i<0?G[3]:G[2]):G[1]);q.r(-8,-1,17,1,V[0]);});o.on(q=>q.rows(-3,-8,['...y...','..yYy..','yyYYYyy','.yYYYy.','.yy.yy.'],{y:G[2],Y:G[3]}),V[0]);
  o.on(q=>q.rows(9,a===2?-7:-5,a===2?['..RR','..RR','..s.','sss.']:['sss.','..s.','..RR','..RR'],{s:'#c9c3d4',R:'#e63946'}));}},
 /* Power Line: two birch poles with a crossbar each, a wire slung between them and a red sneaker thrown over it. Proc: sparks run along the wire and the sneaker swings */
 power:{w:25,h:25,k:'power',d(o,k,a){const P=OSR.pale,T=OSR.teal,B=OSR.bark,sw=a?(a===2?1:-1):0,wy=i=>-19+Math.round(5*(1-((i+1)/8)**2));
  for(const x of[-10,9])o.on(q=>{for(let j=-1;j>=-22;j--)q.s(x-1,j,P[4]).s(x,j,P[3]).s(x+1,j,P[1]);for(const[j,n,d]of[[-4,2,-1],[-8,2,0],[-12,2,-1],[-15,1,0]])q.r(x+d,j,n,1,'#2a1a3a');q.r(x-2,-1,5,1,P[1]);});
  for(const x of[-10,9])o.on(q=>{q.r(x-3,-21,7,2,(i,j)=>j===-21?B[3]:B[1]);q.r(x-3,-24,2,3,(i)=>i===x-3?T[4]:T[2]);q.r(x+2,-24,2,3,(i)=>i===x+2?T[4]:T[2]);});
  for(let i=-7;i<=5;i++)o.p(i,wy(i),a?'#ffd43b':'#3f3a52');
  /* the sneaker on its lace */for(let j=-13;j<=-10;j++)o.p(0+(j>-12?sw:0),j,'#8f8a99');o.on(q=>q.rows(-4+sw*2,-10,['....rrr.','...hrrr.','...wrrr.','hhwrrrR.','hrrrrrRR','wwwwwwww','sssssss.'],{r:'#e63946',R:'#a3202c',h:'#ff7a55',w:'#ffffff',s:'#c9c3d4'},sw>0));
  if(a)for(const i of[-6,-1,4]){const x=i+(a-2)*2;o.p(x,wy(x)-2,'#ffffff').p(x-1,wy(x)-2,'#ffd43b').p(x+1,wy(x)-2,'#ffd43b').p(x,wy(x)-3,'#ffd43b').p(x,wy(x)-1,'#ffd43b');}}},
 /* Wrecking Ball: a rubber tree with one heavy bough, an iron ball hung from it on a chain over the hole it has made. Proc: the ball swings wide */
 wreck:{w:25,h:27,k:'wreck',d(o,k,a){const L=OSR.leaf,D=['#1a1026','#3a3448','#565066','#7c7690','#c9c3d4'],B=['#40242c','#6e4420','#a9713a','#dca064'],sx=a?[0,-3,4,2][a]:0,sy=a&&a<3?-1:0;
  /* the hole */o.on(q=>q.e(5,-1,6.5,1.6,(i,j)=>j<-1?'#6e4420':'#2a1026'));
  /* the trunk, tapped like a rubber tree, and the bough */o.on(q=>{for(let j=-1;j>=-20;j--){const w=j>-3?3:2;for(let i=-w;i<=w-1;i++)q.s(-7+i,j,i<-w+1?B[3]:i<w-2?B[2]:B[1]);}q.r(-6,-21,14,3,(i,j)=>j===-21?B[3]:j===-20?B[2]:B[1]);q.r(8,-20,2,2,B[1]);});o.l(-9,-13,-6,-11,'#ffffff').l(-9,-9,-6,-7,'#ffffff');
  o.on(q=>OSC(q,-7,-22,5.4,3.9,L));o.on(q=>OSC(q,1,-23,4.6,2.8,L),L[0]);
  /* chain and ball */const cx=5+sx,cy=-10+sy;o.on(q=>{for(let j=0;j<3;j++){const X=5+Math.round(sx*j/6);q.s(X,-18+j,j%2?D[3]:D[4]).s(X+1,-18+j,j%2?D[2]:D[3]);}});o.on(q=>{q.r(cx-1,cy-6,3,2,D[3]);q.e(cx,cy,5.3,5.3,OSS(cx,cy,5.3,5.3,D));q.s(cx-2,cy-3,'#ffffff').s(cx-3,cy-2,'#ffffff');});}},
 /* Lava Lamp: a lamp on a tree stump, orange wax going round in violet glass. Proc: the glass lights up and the wax rushes to the top */
 lava:{w:15,h:28,k:'lava',d(o,k,a){const S=OSR.slate,B=OSR.bark,V=a?['#8e2a6a','#c04a9a','#e878c0','#ffb0dc']:['#41247c','#5a35a0','#6b3fb0','#8e62d0'],O=a?['#fb8500','#ffb03a','#fff3a0']:['#c9500e','#fb8500','#ffb03a'];
  o.on(q=>{q.r(-7,-4,15,4,(i,j)=>j===-4?B[4]:i<-3?B[3]:i<4?B[2]:B[1]);q.s(-8,-1,B[2]).s(8,-1,B[1]);});o.r(-3,-4,7,1,B[3]);o.l(-4,-3,-4,-1,B[1]).l(2,-3,2,-1,B[1]);
  const w=j=>j>-9?3:j>-12?4:j>-17?5:j>-21?4:3;o.on(q=>{for(let j=-24;j<=-8;j++){const n=w(j);for(let i=-n;i<=n;i++)q.s(i,j,i===-n?V[3]:i<n*.4?V[2]:i<n?V[1]:V[0]);}});
  const bl=(x,y,r,R)=>{o.e(x,y,r+.35,R+.35,(i,j)=>i<x&&j<y?O[2]:i<=x&&j<=y+1?O[1]:O[0]);};if(a){const u=a*2;bl(0,-15-u,2.4,2.6);bl(1,-10-u*.5,1.6,1.6);bl(-1,-22,1.5,1);}else{bl(0,-10,3,1.6);bl(1,-15-k,2.2,2.2);bl(-1,-21+k,1.6,1.6);}
  for(let j=-20;j<=-13;j++)if(j%4)o.s(-w(j)+1,j,'#d9c2ff');
  o.on(q=>q.r(-2,-28,5,4,(i)=>i<0?S[4]:i<2?S[3]:S[1]));o.on(q=>{q.r(-3,-8,7,1,S[4]);q.r(-4,-7,9,3,(i)=>i<-1?S[4]:i<3?S[3]:S[1]);});}},
 /* Pinata: a striped paper donkey standing on the grass, a sunflower behind its ear. Proc: it bursts, cherries and paper fly out of its back */
 pinata:{w:24,h:25,k:'pinata',d(o,k,a){const st=(j)=>[['#ff8fab','#ff4d8d'],['#86e3d6','#35c2b4'],['#fff3a0','#ffd43b'],['#d9c2ff','#b388eb']][((j%4)+4)%4],F=(i,j,g)=>{const c=st(Math.floor((j+60)/2));return (i+(j&1)+60)%3===0?g||c[1]:j&1?c[1]:c[0];},t=a===2?-1:0;
  /* the legs */for(const[x,d]of[[-6,0],[-2,1],[5,0],[8,1]])o.on(q=>q.r(x,-7,3,7,(i,j)=>j>-3?(d?'#6b3fb0':'#8e62d0'):d?'#d6339a':'#ff8fab'));
  /* the body, the tail */o.on(q=>q.rows(10,-13,['yy..','.yy.','.Yy.','..Y.','..y.'],{y:'#ffd43b',Y:'#e09600'}));o.on(q=>q.r(-7,-14+t,18,8,(i,j)=>(i===-7||i===10)&&(j===-14+t||j===-7+t)?null:F(i,j)));
  /* a sunflower on its side */o.on(q=>q.rows(-3,-13+t,['.yYYy.','yyyyyy','YyNnyY','YyNNyY','yyyyyy','.yYYy.'],{y:'#ffd43b',Y:'#fb8500',N:'#6e4420',n:'#a9713a'}));
  /* ears, then the neck and the head, facing left, a cream muzzle */for(const x of[-3,-6])o.on(q=>q.r(x,-25+t,2,6,(i)=>i===x?'#ff8fab':'#d6339a'));
  o.on(q=>{q.rows(-12,-21+t,['.....XXXXX..','...XXXXXXXX.','..XXXXXXXXXX','mmXXXXXXXXXX','mmmXXXXXXXXX','mmmm.XXXXXXX','.mm...XXXXXX','.......XXXXX'],{X:'#000000',m:'#fff2d8'});for(const[n,c]of[...q.m])if(c==='#000000'){const[i,j]=n.split(',').map(Number);q.s(i,j,F(i,j));}});
  o.s(-11,-17+t,'#a08662').r(-7,-19+t,2,2,(i,j)=>i===-7&&j===-19+t?'#ffffff':'#2a1a3a');
  if(a){o.r(4,-14+t,6,2,'#2a1026').s(4,-15,'#ff8fab').s(9,-15,'#86e3d6');const n=a*2;for(const[x,y]of[[-2,-1.2],[1,-1.9],[4,-1.1]]){const X=Math.round(6+x*(1+a*.35)),Y=Math.round(-15+y*(1.5+n*.7));o.p(X,Y,'#ff7a55').p(X+1,Y,'#e63946').p(X,Y+1,'#e63946').p(X+1,Y+1,'#a3202c').p(X+1,Y-1,'#38862a');}for(const[x,y,c]of[[-1,-1,'#ffd43b'],[3,-1.6,'#35c2b4'],[2,-.6,'#b388eb']])o.p(5+x*(1+a),-16+y*(1+n),c);}}},
 /* Bubble Bath: a white tub on gold feet, heaped with foam, a tap at its end. Proc: the foam swells and big bubbles float off */
 bubble:{w:25,h:21,k:'bubble',d(o,k,a){const W=['#8f8a99','#c9c3d4','#e6e2f0','#ffffff'],G=OSR.gold,F=['#4cc9f0','#8fdcf8','#c8f4ff','#ffffff','#ffffff'],S=OSR.slate,u=a?1.6:0;
  o.on(q=>q.rows(6,-20,['.sss.','sSSSs','s...S','....S','....S','....S','....S','....S'],{s:S[3],S:S[1]}));
  for(const[x,y,r]of[[-6,-12,3],[3,-12,3],[-1,-14,3.8]])o.on(q=>q.e(x,y-(a?1:0),r+u*.6,r+u*.7,OSS(x,y-(a?1:0),r+u*.6,r+u*.7,F)),F[1]);
  o.on(q=>{for(let j=-9;j<=-3;j++){const w=j>-4?8:j>-5?9:10;for(let i=-w;i<=w;i++)q.s(i,j,i<-w+3?W[3]:i<3?W[3]:i<w-2?W[2]:W[1]);}});o.on(q=>q.r(-12,-11,25,2,(i,j)=>j===-11?W[3]:i<4?W[2]:W[1]));
  for(const x of[-9,7])o.on(q=>q.rows(x,-3,['yYY','yYY','YY.'].map((r)=>x>0?r.split('').reverse().join(''):r),{y:G[3],Y:G[1]}));
  const bb=(x,y,r)=>{const n=r*2+1;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const d=Math.hypot(i-r,j-r);if(d<=r+.45)o.p(Math.round(x-r+i),Math.round(y-r+j),d>r-.7?(i+j<r*2-1?'#1f7fb0':'#4cc9f0'):i+j<r*1.4?'#ffffff':'#c8f4ff');}};
  if(a){bb(-8,-15-a*2.5,2);bb(1,-19-a*2,3);bb(8,-18-a*3,1.5);}else bb(-9+k,-18-k,1.5);}},
 /* Nesting Dolls: a big red doll beside a small teal one. Proc: the big one comes apart at the waist and a gold one looks out */
 dolls:{w:23,h:26,k:'dolls',d(o,k,a){const doll=(cx,w,h,C,A,H,gap,big)=>{/* C the shawl's five shades, A the apron, H the hair */
   const hw=t=>t<.1?w*.62:t<.35?w:t<.62?w*.92-(t-.35)*w*.5:t<.95?w*.74:w*.5,wa=Math.round(h*.46);
   o.on(q=>{for(let j=1;j<=wa;j++){const n=Math.round(hw(j/h));for(let i=-n;i<=n;i++)q.s(cx+i,-j,i<-n*.45?C[3]:i<n*.4?C[2]:i<n?C[1]:C[0]);}});
   if(gap){const G=OSR.gold,y=-wa-gap;o.on(q=>{q.r(cx-3,y,7,gap+1,(i)=>i<cx?G[2]:G[1]);q.e(cx,y,3.6,3.4,(i)=>i<cx?G[3]:G[2]);q.r(cx-2,y-1,5,3,'#ffe0c0');q.r(cx-2,y-2,5,1,'#6e4420');q.s(cx-1,y,'#2a1a3a').s(cx+1,y,'#2a1a3a').s(cx,y+1,'#e63946');});}
   o.on(q=>{for(let j=wa+1;j<=h;j++){const n=Math.round(hw(j/h));for(let i=-n;i<=n;i++)q.s(cx+i,-j-(gap?gap+(big?4:0):0),i<-n*.45?C[3]:i<n*.4?C[2]:i<n?C[1]:C[0]);}});
   const g=gap?gap+(big?4:0):0;o.r(cx-Math.round(hw(wa/h)),-wa-1-g,2*Math.round(hw(wa/h))+1,big?2:1,(i)=>i<cx?A[1]:A[0]);
   /* the face */const fy=-Math.round(h*.76)-g,r=big?3:2;o.e(cx,fy,r+.4,r+.3,H);o.r(cx-r+1,fy,2*r-1,r,'#ffe0c0');o.s(cx,fy-(big?1:0),'#ffe0c0');if(big)o.r(cx-1,fy-1,3,1,'#ffe0c0');o.s(cx-1,fy+(big?0:0),'#2a1a3a').s(cx+1,fy+(big?0:0),'#2a1a3a');o.s(cx,fy+(big?2:1),'#e63946');if(big)o.s(cx-2,fy+1,'#ff8fab').s(cx+2,fy+1,'#ff8fab');
   if(big)o.rows(cx-2,-7,['.w.w.','wwyww','.yyy.','wwyww','.w.w.'],{w:'#ffc9a8',y:'#ffd43b'});};
  doll(-4,6,21,OSR.red,['#e09600','#ffd43b'],'#6e4420',a?[0,1,2,2][a]:0,1);doll(7,4,12,OSR.teal,['#e09600','#ffd43b'],'#a9713a',0,0);}},
 /* Disco Ball: a mirrorball grown on a stem like a flower, two leaves at its foot. Proc: the tiles flash pink, blue and gold and squares of light fly off */
 disco:{w:19,h:27,k:'disco',d(o,k,a){const L=OSR.leaf,S=['#3a4465','#5d7189','#8fa3bd','#c4d0e0','#ffffff'],H=['#ff4d8d','#4cc9f0','#ffd43b','#b388eb'],cy=-17,r=8;
  o.on(q=>{for(let j=-1;j>=-9;j--)q.s(0,j,L[3]).s(1,j,L[1]);});for(const d of[-1,1])o.on(q=>q.rows(d<0?-7:1,-5,['..433..','.44332.','4433221','.32211.'],{1:L[0],2:L[1],3:L[3],4:L[4]},d>0));
  o.on(q=>{q.e(0,cy,r+.3,r+.3,(i,j)=>{const v=Math.floor((j-cy+30)/3),hj=(j-cy+30)%3===2;if(hj)return S[1];const off=(v&1)*2,u=(i+30+off)%4;if(u===3)return S[1];const b=Math.floor((i+30+off)/4),z=(b*7+v*5+(a?a*3:k))%11,sh=((i)/r*.8+(j-cy)/r)/1.8;if(a?z<6:z<1)return H[(b+v+a)%4];return z===4&&sh<.3?S[4]:sh<-.35?S[4]:sh<.05?S[3]:sh<.45?S[2]:S[1];});});
  o.on(q=>q.r(-2,cy-r-2,5,2,(i)=>i<0?'#fff3a0':i<2?'#ffd43b':'#e09600'));o.on(q=>q.r(-2,cy+r,5,2,(i)=>i<1?L[2]:L[0]));
  if(a)for(const[x,y,c]of[[-1,-.6,0],[1,-.8,1],[-1,.3,2],[1,.2,3],[.1,-1.1,2]]){const n=r+1+a*2,X=x*n,Y=cy+y*n;o.p(X,Y,H[c]).p(X+1,Y,H[c]).p(X,Y+1,H[c]).p(X+1,Y+1,'#ffffff');}}}
});
/* ---- the shared kit: baking, the proc, who gets the credit, places, drawing ---- */
const OSB=new Map(),OSX=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)),
 osBake=(id,k,a,lit,wash)=>{const key=[id,k,a,lit,wash].join();let e=OSB.get(key);if(e)return e;const o=OSN();OSP[id].d(o,k,a);const m=new Map();for(const[q,c]of o.m)if(c)m.set(q,c);
  const ring=(col)=>{const A=[];for(const q of m.keys()){const[i,j]=q.split(',').map(Number);for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(i+x)+','+(j+y);if(!m.has(n))A.push(n);}}for(const n of A)m.set(n,col);};ring(OSL);if(lit){ring('#ffd43b');ring('#fff3a0');}
  let a0=1e9,b0=1e9,a1=-1e9,b1=-1e9;const P=[...m].map(([q,c])=>[...q.split(',').map(Number),c]).concat(o.f).map(([i,j,c])=>{a0=Math.min(a0,i);b0=Math.min(b0,j);a1=Math.max(a1,i);b1=Math.max(b1,j);return[i,j,c];});
  const cv=document.createElement('canvas');cv.width=a1-a0+1;cv.height=b1-b0+1;const x=cv.getContext('2d'),W=OSX(wash);for(const[i,j,c]of P){let h=c;if(!lit){const v=OSX(c);h='rgb('+v.map((n,q)=>Math.round(n+(W[q]-n)*OSW)).join()+')';}x.fillStyle=h;x.fillRect(i-a0,j-b0,1,1);}
  e={cv,dx:a0,dy:b0};if(OSB.size>400)OSB.delete(OSB.keys().next().value);OSB.set(key,e);return e;},
 /* a fusion of fusions (kp) stands for the item inside it: only the item in your row has a piece */
 osHeld=id=>{const k=OSP[id].k;return typeof RUN!=='undefined'&&RUN&&RUN.or?RUN.or.some(o=>o.id===k):true;},
 osGo=s=>{if(s&&!(s.oa>0&&s.oa<.35))s.oa=1e-3;},
 /* the engine adds up the odds of every item that makes a variant and keeps no record of which one did it, so one of them gets the credit, picked by its share of the odds: one variant, one hop */
 OSCR=new WeakMap(),
 osWho=o=>{let w=OSCR.get(o);if(w!==undefined)return w;w=null;if(!o.mt&&!o.pg&&typeof RUN!=='undefined'&&RUN){const L=(o.dv?DVS:VSP).filter(q=>q[2]===(o.dv||o.sp)&&RG.hz(RUN,q[0]));let n=L.reduce((a,q)=>a+1/q[1],0)*Math.random();for(const q of L){n-=1/q[1];if(n<=0){w=q[0];break;}}if(!w&&L.length)w=L[0][0];}OSCR.set(o,w);return w;},
 osMine=(o,...ids)=>ids.includes(osWho(o)),
 /* when each item has really acted */
 OSE={cwill:(n,o)=>n==='vcoil'||n==='vdrop'&&osMine(o,'cwill'),sbirch:(n,o)=>n==='vbridge'||n==='vdrop'&&osMine(o,'sbirch'),
  ghgl:(n,o)=>n==='vdrop'&&osMine(o,'hglass')||n==='dvx'&&o.dv==='wgl',gpuf:(n,o)=>n==='vdrop'&&osMine(o,'pufv')||n==='dvx'&&o.dv==='puf',
  ghen:(n,o)=>n==='vdrop'&&osMine(o,'hhen')||n==='dvx'&&o.dv==='regg'||n==='vyolk'&&o.f&&o.f.ykn>1,glzd:(n,o)=>n==='vdrop'&&osMine(o,'lthick')||n==='dvx'&&o.dv==='blz',
  aurora:(n,o)=>n==='vdrop'&&o.sp==='cham'||n==='aurmg',fbush:n=>n==='bushg',fsanct:n=>n==='bushg'||n==='school',fsporch:(n,o)=>n==='sporch'||n==='vdrop'&&!o.pg&&osMine(o,'hglass','lthick'),
  ppear:(n,o)=>n==='ppear'||n==='vdrop'&&osMine(o,'ppear'),pogo:(n,o)=>n==='vcoil'||n==='vdrop'&&osMine(o,'pogo'),jackbox:(n,o)=>n==='vcoil'||n==='vdrop'&&osMine(o,'jackbox'),power:(n,o)=>n==='vbridge'||n==='vdrop'&&osMine(o,'power'),
  wreck:n=>n==='wreck'||n==='wkhit',lava:(n,o)=>n==='vdrop'&&o.sp==='ghost'&&!o.dv||n==='lavup'||n==='lavmg',pinata:(n,o)=>n==='pinata'||n==='vdrop'&&osMine(o,'pinata'),bubble:(n,o)=>n==='bubble'||n==='vdrop'&&osMine(o,'bubble'),
  dolls:(n,o)=>n==='dolls'||n==='vdrop'&&osMine(o,'dolls'),disco:(n,o)=>n==='disco'||n==='dscmg'||n==='vdrop'&&osMine(o,'disco')};
for(const id in OSP){const S=FXS[id]||(FXS[id]={}),t0=S.tick,e0=S.ev,h0=S.hit;
 S.tick=function(s,g,dt,A){if(t0)t0.call(S,s,g,dt,A);if(s.oa>0&&(s.oa+=dt)>.75)s.oa=0;};
 S.ev=function(s,n,o,A,g){if(e0)e0.call(S,s,n,o,A,g);if(s.p>0&&OSE[id](n,o))osGo(s);};
 if(id==='fsporch')S.hit=function(s,o,A,g){if(h0)h0.call(S,s,o,A,g);if(s.p>0)osGo(s);}; /* its ×2 */
 S.dio=S.dio||function(){}; /* tells orDio the jar has an orchard, so the wall is painted */}
/* Bush Garden and Sanctuary keep the items inside them working, so the game also showed those items' own older pieces (a gum tree, a bottlebrush, the school) for one held item: they step back for the fusion's piece */
for(const id of['gumt','bbrush','school']){const S=FXS[id],t0=S.tick;S.tick=function(s,g,dt,A){t0.call(S,s,g,dt,A);if(typeof RUN!=='undefined'&&RUN&&RUN.or&&!RUN.or.some(o=>o.id===id)&&RUN.or.some(o=>o.id==='bushg'||o.id==='sanct'))s.p=0;};}
/* places: left to right along the horizon beside the older pieces while there is room, then a row down the field, then another. Nothing overlaps and the cell never shrinks */
const osLay=(A,g)=>{const P=g.P,old=[];let n0=0;for(const id in ORP)if(!OSP[id]&&A.S[id]&&A.S[id].p>0){old.push(id);n0+=ORP[id][1];}
  const U=fxBP(g)*1.5,W=(g.R-g.L)/U*.94,D=A.osd||(A.osd={}),R=[[],[],[]],used=[n0,0,0],ids=Object.keys(OSP).filter(id=>!OSP[id].sky&&A.S[id]&&A.S[id].p>0&&osHeld(id));
  const ord=typeof RUN!=='undefined'&&RUN&&RUN.or?RUN.or.map(o=>o.id):[];ids.sort((a,b)=>ord.indexOf(OSP[a].k)-ord.indexOf(OSP[b].k));
  for(const id in OSP)delete ORP[id];
  for(const id of ids){const w=(OSP[id].w+3)*P/U*1.2;let r=0;while(r<2&&used[r]+w>W)r++;used[r]+=w;R[r].push([id,w]);}
  const Q=orQ(g),hy=orHY(g);R.forEach((L,r)=>{if(!L.length)return;if(!r&&old.length){L.forEach(([id,w],i)=>{ORP[id]=[(i+.5)/L.length,w];});L.forEach(([id])=>{const o=A.dio&&A.dio[id];D[id]={x:o?o.x:g.L+(g.R-g.L)*ORP[id][0],y:0};});return;}
   const tot=L.reduce((a,q)=>a+OSP[q[0]].w*P,0),gap=((g.R-g.L)-tot)/(L.length+1);let x=g.L;L.forEach(([id])=>{x+=gap+OSP[id].w*P/2;D[id]={x:x+(r&1&&L.length<3?P*4:0),y:r};x+=OSP[id].w*P/2;});});
  for(const id of ids){const d=D[id];d.py=(d.y?hy+(orTS(A)?5*Q:0):orGY(g,d.x,A))+3*P+d.y*30*P;}return ids;};
/* a patch of grass each piece stands on; it stays down while the piece hops */
const osGrass=(c,x,y,w,P,al)=>{const F=(i,j,n,col)=>{c.fillStyle=col;c.fillRect(x+i*P,y+j*P,n*P,P);},h=w>>1;c.globalAlpha=al;F(-h,-1,2*h+1,'#a4d47e');F(-h-1,0,2*h+3,'#8fc568');F(-h+1,1,2*h-1,'#7db35a');};
{const d0=orDio;orDio=function(c,g,A,t){d0(c,g,A,t);if(typeof document==='undefined')return;const P=g.P,j=LK.jk,wash=j&&/^#[0-9a-f]{6}/i.test(j.i)?j.i.slice(0,7):'#fffaf3',S=A.S;let any=0;for(const id in OSP)if(S[id]&&S[id].p>0)any=1;if(!any)return;
 c.save();c.beginPath();rr(c,g.L+2,g.top-9,g.R-g.L-4,g.bot-g.top+7,9);c.clip();c.imageSmoothingEnabled=false;
 {const s=S.aurora;if(s&&s.p>0&&osHeld('aurora')){const x0=fq(g.L,P),y0=fq(g.top-8,P),w=Math.ceil((g.R-g.L)/P)+1,h=Math.max(12,Math.round((orHY(g)-y0)/P*.72)),k=RMO?0:fst(t,1.5)%6,a=s.oa>0?1:0,key=['aur',w,h,k,a].join();let e=OSB.get(key);if(!e){e=OSA.bake(w,h,k,a);OSB.set(key,e);}c.globalAlpha=s.p;c.drawImage(e,x0,y0,w*P,h*P);}}
 for(const id of osLay(A,g)){const s=S[id],d=A.osd[id],n=s.oa>0?Math.floor(s.oa*12):-1,go=n>=0&&n<9,lit=go&&n<7?1:0,k=RMO||go?0:fst(t+d.x*.01,1.2)&1,a=go&&!RMO?(n<1?1:n<3?2:n<7?3:0):0,e=osBake(id,k,a,lit,wash),x=fq(d.x,P),y=fq(d.py,P),h=go&&!RMO?OSH[n]:0;
  osGrass(c,x,y,OSP[id].w,P,s.p*.8);c.globalAlpha=s.p;c.drawImage(e.cv,x+e.dx*P,y+(e.dy-h)*P,e.cv.width*P,e.cv.height*P);}
 c.restore();};}
