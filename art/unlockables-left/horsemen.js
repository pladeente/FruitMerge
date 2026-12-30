/* Overripe profile pictures: the four Horsemen (24 Dec 2026, Dee's line-up). HRS entries in the AVD format of icons.js, like pictures.js: {bg, N:32, F, t, n, d(px,f)}. Needs PFA (kit.js) and AVP (pictures.js).
   Conquest = The Melon Queen, War = The Orchard Queen, Famine = Spawn, Death = The Reaper; each opens for beating that boss 5 times.
   What makes them one set: the same big moon behind every head in the colour of that rider's horse (white, red, black, pale), what the rider carries (crown, sword, scales, scythe),
   the same 16-frame loop (about 2 s), and all four pairs of eyes flare on the same frames (HRE). */
const HRE=[0,0,0,0,0,0,0,0,0,0,1,2,3,3,2,1]; /* the flare, frame by frame */
const HRM=(s,C)=>{for(const[r,c]of[[15.6,C[0]],[14.2,C[1]],[12.4,C[2]]])s.fill(PFA.circ(16,16,r),[c],{ol:0,flat:0});};
/* motes that drift up past the moon: P = [x, start frame offset, sway] */
const HRP=(s,t,C,P)=>{for(const[x,o,w]of P){const u=(t+o)%1,y=31-u*30;s.p(x+Math.sin(u*7+o*9)*w,y,u<.35?C[0]:u<.7?C[1]:C[2]);}};
const HRS={
 /* CONQUEST, the white horse: The Melon Queen, all crown. Heavy lids, a red smirk, a lace collar; she looks you over, blinks, and a shine runs along the crown */
 h_conq:AVP('#8f86b4',16,120,'Conquest',(s,f,t)=>{const{ell,circ,box,poly,U,I,D,R}=PFA,K=PFA.K,gl=HRE[f],cy=20.5;
  HRM(s,['#b9b1d6','#dcd6ee','#ffffff']);
  /* lace collar */
  const pts=[];for(let i=0;i<=8;i++){const a=Math.PI*(1.04-i*.135)+0;pts.push(circ(16+Math.cos(a)*12.6,23+Math.sin(a)*6.6*(1)+0,2.9));}
  s.fill(U(...pts,ell(16,25,12.5,5.5)),['#ffffff','#f4ecf6','#d8c8e0'],{r:2.4});
  /* the melon head: a pale rind with jagged dark stripes along its meridians, broken off round the face */
  const hd=ell(16,cy-.4,11.2,11.4);
  s.fill(hd,['#c4f07a','#9ade5a','#74c44a'],{ix:(x,y)=>{const d=(x-16)*.6+(y-cy)*.8;return d<-6.5?0:d<4.5?1:2;}});
  for(const[x,y]of s.cells(hd)){const v=(y+.9-cy)/11.4,w=Math.sqrt(Math.max(.02,1-v*v)),q=(x+.5-16)/11.2/w,a=Math.asin(Math.max(-1,Math.min(1,q))),z=Math.abs(a)+[.05,.12,0,-.07][y&3];
   const top=y<15,low=y>27;if((z<.15&&(y<14||y>28))||(z>.5&&z<.8&&(top||low))||z>1.02&&z<1.4)s.p(x,y,x<16?'#2f8a3f':'#1f6b33');}
  /* face */
  const P={K,g:'#c8f08a',G:'#7ccc50',p:'#ff8fab',P:'#ff6f98',r:'#e63946',R:'#a3202c',h:'#ff9aa0'},lk=f>=4&&f<10?1:0,bl=f===8;
  s.grid(['...KKK....KKK...','..K..........K..','K.gggg....gggg.K','.KGGGGG..GGGGGK.','.KKKKKK..KKKKKK.'],8,13,P);
  for(const x of[10,17])if(bl)s.grid(['GGGGG','.KKK.'],x,18,P);else{s.grid(['wwwww','.www.'],x,18,{w:gl>1?'#ffe066':'#ffffff'});const q=x+(lk?3:x<16?1:0)-(lk&&x<16?1:0);for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]])s.p(q+i,18+j,gl>1?'#c2182c':'#1a0f24');}
  s.grid(['pp............pp','PP............PP'],8,21,P);
  s.p(15,21,'#3f8c3a');s.p(16,21,'#2f7a34');s.p(15,22,'#2f7a34');s.p(16,22,'#2f7a34');
  s.grid(['............K','....rr.rr..Kr','.K.rhrrrrrrr.','..KKKKKKKKK..','...rrrrrr....','....RRRR.....'],9,23,P);s.p(22,22,K);
  /* the crown: five points tipped with pearls, red velvet behind, a jewelled band */
  s.fill(ell(16,7,7.6,4),['#e63946','#a3202c','#6d1424'],{r:2});
  const cr=U(poly([[6.2,10],[4.6,2.6],[9,6.2],[11,2],[13.5,5.8],[16,.6],[18.5,5.8],[21,2],[23,6.2],[27.4,2.6],[25.8,10]]),box(16,8.6,10,1.5));
  s.fill(cr,['#ffe066','#ffc61a','#e09600'],{ix:(x,y)=>y>9?2:x<11.5?0:x<21?1:2});
  for(let x=6;x<26;x++)if(s.g(x,6)!==K)s.p(x,6,x<20?'#fff8d0':'#ffe066');
  for(const[x,y]of[[4,2],[10,1],[15,0],[20,1],[26,2]]){const X=Math.floor(x);for(const[i,j]of[[-1,0],[2,0],[-1,1],[2,1],[0,2],[1,2]])if(!R.gold.includes(s.g(X+i,y+j)))s.p(X+i,y+j,K);s.p(X,y,'#ffffff');s.p(X+1,y,'#f0dff0');s.p(X,y+1,'#f0dff0');s.p(X+1,y+1,'#c8b4d8');}
  for(const[x,c,d]of[[9,'#4cc9f0','#1f7fb0'],[15,'#ff5a64','#a3202c'],[21,'#4cc9f0','#1f7fb0']]){s.p(x,8,'#ffffff');s.p(x+1,8,c);s.p(x,9,c);s.p(x+1,9,d);}
  if(f>0&&f<4){const p=f<3?[4,2]:[27,2];s.twk(p[0],p[1],f===2?2:3,'#ffffff','#fff0b0');}
  const g=f>7&&f<13?f*4-26:-99;for(let y=0;y<13;y++)for(let x=0;x<32;x++)if(['#ffe066','#ffc61a','#e09600','#fff8d0'].includes(s.g(x,y))&&(x+y-g>>1)===4)s.p(x,y,'#ffffff');
 }),

 /* WAR, the red horse: The Orchard Queen before two crossed swords (she sets two bosses on you). Leafy hair with blossom, a crown of twigs, a golden apple on her brow;
    the edges of the swords glint, then her eyes and the cracks in her bark burn red and her mouth opens to give the order */
 h_war:AVP('#5a0f1e',16,120,'War',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D,R}=PFA,K=PFA.K,gl=HRE[f];
  HRM(s,['#8e1a26','#c92f2c','#f2603a']);
  HRP(s,t,['#ffe066','#fb8500','#a3202c'],[[2,.1,1],[8,.55,1.4],[24,.3,1.2],[30,.8,1]]);
  /* two swords, points up */
  for(const m of[0,1]){const X=x=>m?32-x:x,P=a=>poly(a.map(([x,y])=>[X(x),y]));
   s.fill(P([[5,24.4],[7.8,27.2],[29.6,5.4],[31,1],[26.6,2.4]]),['#ffffff','#c4ccdc','#76809a'],{ix:(x,y)=>{const d=(m?32-x:x)+y-32;return d<-.6?0:d<.8?1:2;}});
   s.fill(P([[4,27],[5,28],[2.4,30.6],[1.4,29.6]]),['#a9713a'],{flat:0});
   s.fill(P([[1.4,24.6],[2.8,23.2],[8.8,29.2],[7.4,30.6]]),['#ffe066','#e09600'],{ix:(x,y)=>y<26?0:1});
   s.fill(circ(X(1.8),30.2,1.2),['#ffe066','#e09600'],{r:1});
   const g=[-1,29,28,27,26,25,24,-1,-1,-1,-1,-1,-1,-1,-1,-1][(f+(m?0:12))%16];if(g>0){const x=m?31-g:g;for(const[i,j]of[[0,0],[m?1:-1,0],[m?-1:1,0],[0,1],[0,-1]])if(['#c4ccdc','#76809a'].includes(s.g(x+i,32-g+j)))s.p(x+i,32-g+j,'#ffffff');if(g>27)s.twk(x,32-g,3,'#ffffff','#ffe9a8');}}
  /* the twig crown */
  for(const[a,b,c,d]of[[13,11,10.6,5],[19,11,21.4,5],[16,10,16,4]])s.fill(seg(a,b,c,d,.8),['#9a6a42','#6e4a2e'],{ix:x=>x<c-.2?0:1});
  for(const[x,y]of[[10,4],[21,4],[15,2]]){const w=x===15?1:0;s.fill(U(box(x+.5+w/2,y+.5,1.5+w/2,.5),box(x+.5+w/2,y+.5,.5+w/2,1.5)),['#ff9ec4','#e8508a'],{ix:(a,b)=>a+b<x+y+1.6+w?0:1});s.p(x,y,'#ffffff');if(w)s.p(x+1,y,'#ffffff');}
  /* leafy hair */
  const hair=U(...[[16,13.4,5.4],[10.4,14.2,4.4],[21.6,14.2,4.4],[8,18.8,4.2],[24,18.8,4.2],[9.4,22.8,3.7],[22.6,22.8,3.7],[11.8,26.6,2.8],[20.2,26.6,2.8]].map(a=>circ(...a)),box(16,20,7,8));
  s.fill(hair,['#8ed858','#4a9c34','#246428'],{ix:(x,y)=>{const e=-hair(x,y),d=(x-16)*.5+(y-18)*.5;return (e<1.5&&d<-1)||PFA.h(Math.floor(x/2)+3,Math.floor((y+x*.5)/2))<.2?0:PFA.h(Math.floor(x/2),Math.floor((y+x*.5)/2))+(d>2?.25:0)<.66?1:2;}});
  for(const[x,y]of[[5,18],[7,23],[25,17],[23,24]]){s.p(x,y,'#ffffff');s.p(x+1,y,'#ff9ec4');s.p(x,y+1,'#ff9ec4');s.p(x+1,y+1,'#e8508a');}
  /* the bark face */
  const fc=ell(16,20.3,7.2,9);
  s.fill(fc,['#c08e58','#94643a','#6e4a2e','#4a2e1c'],{ol:'#24120c',ix:(x,y)=>{const d=x-16+(y-19)*.12;return d<-5.4?0:d<1.4?1:d<5.6?2:3;}});
  for(const[a,b,c,d]of[[10,22,10,25],[13,26,13,28],[18,26,18,28],[21,22,21,24]])s.line(a,b,c,d,'#4a2e1c');
  /* brows, eye hollows, nose */
  const P={K:'#160a08',b:'#c08e58',d:'#3a2016'};
  s.grid(['bbb........bbb','dbbbb....bbbbd','.KKbbbbbbbbKK.','.KKKKKddKKKKK.','.KKKKK..KKKKK.','..KKK....KKK..'],9,14,P);
  const E=[['#ffd86a','#ffffff'],['#ffb040','#fff0a0'],['#ff5a30','#ffd040'],['#ff2a20','#ffe066']][gl];
  for(const x of[11,18]){for(let i=0;i<3;i++)for(let j=0;j<2;j++)s.p(x+i,17+j,E[0]);s.p(x+1,17,E[1]);s.p(x+1,18,E[1]);if(gl>1){s.p(x+1,19,'#ff5a30');s.p(x<16?10:21,17,'#a3202c');}}
  s.line(15,18,15,22,'#c08e58');s.line(16,18,16,22,'#4a2e1c');s.p(14,22,P.K);s.p(17,22,P.K);
  /* the mouth: a hard crack, open on the order */
  if(gl>1)s.grid(['.KKKKKK.','KtKttKtK',gl>2?'KOooooOK':'KOOOOOOK','.KtKKtK.'],12,24,{K:P.K,t:'#e0b884',O:'#c92f2c',o:'#fb8500'});
  else s.grid(['.bbbbbb.','KKKKKKKK','K......K'],12,24,P);
  if(gl)for(const[x,y]of[[9,20],[9,21],[10,22],[22,19],[21,20],[21,21],[13,28],[18,28]])s.p(x,y,gl>2?'#ffd040':gl>1?'#ff8a2a':'#c92f2c');
  /* circlet of blossom, the golden apple */
  for(let x=9;x<23;x++){const y=13-Math.round(1.6*Math.sqrt(Math.max(0,1-((x-15.5)/7.6)**2)));s.p(x,y,x%3?'#ff9ec4':'#fff4f8');s.p(x,y+1,x%2?'#3d8a2a':'#e8508a');}
  s.fill(circ(16,11.6,2.5),['#fff3a0','#ffd43b','#e09600'],{ix:(x,y)=>x+y<26.4?0:x+y<28.8?1:2});s.p(16,8,'#5a3618');s.p(17,8,'#7cc84a');s.p(18,7,'#7cc84a');
 }),

 /* FAMINE, the black horse: Spawn under the empty scales. A cherry lands on the pan, he looks up at it, his tongue takes it, he swallows; the scales swing back empty */
 h_fam:AVP('#0c0a12',16,120,'Famine',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D,R}=PFA,K=PFA.K,gl=HRE[f];
  HRM(s,['#352c42','#4c4260','#6a5d82']);
  const SK=['#e8c878','#c89c48','#9c7232','#6b4a22'],BL=['#fbf0c8','#ecd6a2','#d0b07c'],GD=['#ffe9a0','#f0b93a','#a86a12'];
  const has=f>0&&f<9,tip=[0,1,1.3,1,1,1,1,1,1,-1.3,-1.3,-1,.6,.3,-.3,0][f],up=f>=3&&f<9;
  /* the scales stand on his head: the post, then (after the head) the beam and two pans on cords */
  s.fill(box(16,8,.9,6),GD,{ix:x=>x<16?0:2});
  /* glands behind the jaw */
  for(const[x,a]of[[4.4,0],[27.6,1]])s.fill(ell(x,23.4,3,4),['#d67a40','#a84a30','#702a2a'],{ix:(i,j)=>j<21.6?0:j<25?1:2});
  /* the head: one wide wedge, two heavy brows, a mouth right across it, a pale chin */
  const hd=U(ell(16,23.4,11.8,7.4),circ(9.2,17.4,4.3),circ(22.8,17.4,4.3),box(16,18.6,8,3.4));
  s.fill(hd,SK,{ix:(x,y)=>{const d=(x-16)*.45+(y-20)*.5;return d<-4.6?0:d<1.6?1:d<5?2:3;}});
  const sw=f===11||f===12?1:0;s.fill(I(ell(16,24.4,11,6.2+sw*.4),box(16,28.5,12,4)),BL,{ol:0,ix:(x,y)=>{const d=(x-16)*.4+(y-26)*.7;return d<-.6?0:d<2.4?1:2;}});
  for(const[x,y]of[[11,26],[19,28],[14,29],[22,26]])s.p(x,y,'#b4925e');
  for(const[x,y]of[[15,15],[18,17],[5,21],[25,21]]){s.p(x,y,'#e8c878');s.p(x+1,y+1,'#6b4a22');}
  /* eyes: gold, a level pupil, a brow like a shelf */
  const bl=f===10;
  for(const m of[0,1]){const X=x=>m?31-x:x,p=(x,y,c)=>s.p(X(x),y,c);
   for(let x=6;x<=13;x++)for(let y=16;y<=20;y++)if(!((x===6||x===13)&&(y===16||y===20)))p(x,y,K);
   for(let x=7;x<=12;x++)for(let y=17;y<=19;y++)p(x,y,bl?'#9c7232':gl>1?(y===19?'#ffd43b':'#fff08a'):y===19?'#d08a10':'#f8c828');
   if(!bl){const dx=up?(m?1:-1):0,py=up?17:18;for(const[a,b]of[[9,py],[10,py],[11,py],[10,py+1]])p(a+dx,b,K);if(!up)p(10,17,K);s.p(X(9)+(m?-2:0)+dx*(m?-1:1),17,'#ffffff');}
   for(const[x,y,c]of[[5,14,0],[6,14,0],[7,14,0],[8,14,0],[5,15,1],[6,15,1],[7,15,0],[8,15,0],[9,15,0],[10,15,0],[8,16,1],[9,16,1],[10,16,0],[11,16,0],[12,16,0],[10,17,2],[11,17,1],[12,17,1],[13,17,0],[14,17,0],[13,18,2],[14,18,1]])p(x,y,SK[m?Math.min(3,c+1):c]);
   for(const[x,y]of[[5,16],[6,16],[7,16],[8,17],[9,17],[11,18],[12,18]])p(x,y,K);}
  s.p(14,21,K);s.p(17,21,K);
  /* the mouth */
  for(let x=5;x<=26;x++)s.p(x,23+(x<7||x>24?1:0),K);s.p(4,25,K);s.p(27,25,K);s.p(5,25,K);s.p(26,25,K);
  /* beam, cords, pans, the cherry */
  const L=[4.5,3.6+tip],Q=[27.5,3.6-tip];s.fill(seg(L[0],L[1],Q[0],Q[1],.62),GD,{ix:x=>x<10?0:x<22?1:2});s.fill(circ(16,2.4,1.6),GD,{r:1.2});
  for(const[x,y,l]of[[...L,1],[...Q,0]]){const X=Math.floor(x),y0=Math.round(y),py=y0+6;
   for(let j=1;j<6;j++){const w=Math.round(j*.62);s.p(X-w,y0+j,'#ffe9a0');s.p(X+w,y0+j,'#f0b93a');}
   if(l&&has){const cy=f===1?py-3.4:py-2;s.line(X,cy-3,X+1,cy-4,'#7bc950');s.fill(circ(x,cy,2.5),['#ff9aa0','#e63946','#a3202c'],{ix:(a,b)=>a+b<x+cy-1.6?0:a+b<x+cy+1.4?1:2});}
   s.fill(I(ell(x,py,4.2,2.7),box(x,py+1.6,5,1.6)),GD,{ix:a=>a<x-1?0:a<x+2?1:2});}
  /* the tongue: out, round the cherry, home */
  if(f===7||f===8||f===9){const T=f===7?[[7,24.4],[3.6,21],[3.2,16.5]]:f===8?[[7,24.4],[2.6,18],[3.8,10]]:[[7,24.4],[4,21.4],[4,19]];s.fill(U(seg(...T[0],...T[1],1),seg(...T[1],...T[2],1)),['#ffb3c8','#ff6f98'],{ix:(x,y)=>x<T[1][0]+(y-T[1][1])*.6-.2?0:1});
   if(f===9)s.fill(circ(4.4,17.4,2.5),['#ff9aa0','#e63946','#a3202c'],{ix:(a,b)=>a+b<20.6?0:a+b<23.4?1:2});}
 }),

 /* DEATH, the pale horse: The Reaper, his hood, his crown of keys, his mouth shut; a cold light runs down the scythe and his eyes burn up */
 h_death:AVP('#3f7f70',16,120,'Death',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D,R}=PFA,K=PFA.K,gl=HRE[f];
  HRM(s,['#6fb79c','#a9e6c6','#e6ffec']);
  const PU=['#9a6ae0','#4a2a80','#261440','#150a26'],BN=['#fff6da','#ecd8b0','#c8a684'];
  /* the scythe: the pole up the right side, the blade over his head */
  s.fill(box(29,17,1,14),['#b07a44','#7a4a26'],{ix:x=>x<29?0:1});for(const y of[12,24]){s.p(28,y,'#ffe066');s.p(29,y,'#e09600');}
  const bl=D(ell(20,15,20.5,13.6),ell(19.6,19.6,19.6,14.2));
  s.fill(I(bl,box(15,7,15,7)),['#ffffff','#c9d6e4','#7f8ea8'],{ix:(x,y)=>{const d=bl(x,y+1.1)>0?0:bl(x,y-1.1)>0?2:1;return d;}});
  s.fill(circ(29,4.4,1.9),['#ffe066','#e09600'],{r:1.4});
  const g=f<8?29-f*4:-9;for(let y=0;y<16;y++)for(const x of[g,g+1])if(['#ffffff','#c9d6e4','#7f8ea8'].includes(s.g(x,y)))s.p(x,y,'#d8fff0');
  /* the hood */
  const hood=U(ell(14.5,18.4,9.8,11.4),poly([[1,30.6],[3,27.6],[7,25],[22,25],[25.4,27.4],[26.6,30.6]]));
  s.fill(hood,PU,{ix:(x,y)=>{const e=-hood(x,y),d=(x-14.5)*.5+(y-19)*.2;return e<1.3&&d<1?0:e<2.6&&d<4?1:d>3.5&&e<1.4?1:2;}});
  s.fill(ell(14.5,20,7.6,9.2),['#0c0616'],{ol:0,flat:0});
  /* the skull, shut */
  s.fill(U(ell(14.5,18.6,6.8,6.6),box(14.5,25,4.6,3.6,1.4)),BN,{ol:'#0c0616',ix:(x,y)=>{const d=(x-14.5)*.7+(y-19)*.45;return d<-3?0:d<2.6?1:2;}});
  const P={K:'#0c0616',d:'#c8a684',t:'#8a6a58'};
  s.grid(['KK..........KK','KKKK......KKKK','.KKKKK..KKKKK.','.KKKKK..KKKKK.','..KKKK..KKKK..'],7.6,17,P);
  s.p(14,22,P.K);s.p(15,22,P.K);s.p(13,23,P.K);s.p(16,23,P.K);
  for(let x=11;x<=18;x++){s.p(x,26,P.K);if(x%2)for(const y of[25,27])s.p(x,y,P.t);}
  const E=[['#35c2b4','#bfffe8'],['#4ce0c0','#ffffff'],['#7affd8','#ffffff'],['#c8ffee','#ffffff']][gl];
  for(const x of[10,17]){s.p(x,19,E[0]);s.p(x+1,19,E[1]);s.p(x,20,E[0]);s.p(x+1,20,E[0]);if(gl>1)for(const[a,b]of[[-1,19],[2,19],[0,18],[1,18],[0,21]])if(s.g(x+a,b)===P.K)s.p(x+a,b,gl>2?'#35c2b4':'#1d7d74');}
  /* the crown of keys */
  s.fill(I(D(ell(14.5,19,9.6,9.6),ell(14.5,20.4,9.4,9)),box(14.5,11.5,9,3.6)),['#ffe066','#ffc61a','#e09600'],{ix:x=>x<11?0:x<18?1:2});
  for(const[x,y]of[[7,7],[14.5,5],[22,7]]){s.fill(box(x,y+3,.8,2.4),['#ffc61a','#e09600'],{ix:a=>a<x?0:1});s.fill(D(circ(x,y,2.5),circ(x,y,.8)),['#fff8d0','#ffc61a','#e09600'],{ix:(a,b)=>a+b<x+y-1.6?0:a+b<x+y+1.2?1:2});}
 }),
};
if(typeof module!=='undefined')module.exports=HRS;
