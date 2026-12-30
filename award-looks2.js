/* Overripe: the looks of v1.285, each opened by an award of its own (ACH in rogue.js, "the boss and jar awards"). Profile pictures: 14 for the newer bosses (ba_*), the four Horsemen for the final bosses (h_*), one a starting jar (r8_*, a Ripeness 8 win) and the Hardcore Jar's (hard8) with its frame (bones); its moving title is tx-hbb in style.css.
   Drawn by Duet: art/profile/boss-awards on claude/boss-award-pictures-txy0e3 and art/unlockables-left on claude/unlockables-left-art-leaj6a (notes there, never merged whole). Loaded after award-looks.js: PFA, AVP and FMQ are in shop-looks.js, AVD in icons.js. 32x32 cells, frame 0 is the still */
/* ---- the 14 newer bosses: each picture shows its boss and the joke of its award ---- */
const BAU={
 ball:(s,x,y,r,R,ol)=>s.fill(PFA.circ(x,y,r),R,{ol,ix:(a,b)=>{const d=((a-x)+(b-y)*1.1)/r;return R.length>3?(d<-.95?0:d<.15?1:d<.95?2:3):d<-.6?0:d<.7?1:2;}}),
 mix:(a,b,u)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*u).toString(16).padStart(2,'0')).join('');},
 /* a tube through points [x, y, radius]: quick to test, so a picture is built fast on a phone */
 tube(C,W){let a=99,b=-99,c=99,d=-99;for(const[x,y,r=W]of C){a=Math.min(a,x-r);b=Math.max(b,x+r);c=Math.min(c,y-r);d=Math.max(d,y+r);}return(x,y)=>{if(x<a||x>b||y<c||y>d)return 9;let m=9;for(const[i,j,r=W]of C){const u=x-i,v=y-j,e=Math.sqrt(u*u+v*v)-r;if(e<m)m=e;}return m;};},
 GO:['#fffbe0','#ffe066','#f5b81e','#b87408']
};
const BAP={
 /* THE WEAVER, The Fly That Got Away: she lunges out of her web at dawn and her claws close on nothing; the fly is already gone, a torn end of silk on his tail, and pokes his tongue out at her */
 ba_web:AVP('#8f74c4',16,120,'The Fly That Got Away',(s,f,t)=>{const{ell,circ,U,rot}=PFA,K='#2a1730';
  const g=[0,0,-.3,-.6,-1,-1,.6,1,1,.8,.5,.3,.15,0,0,0][f],hx=Math.round(-g*1.4),hy=Math.round(Math.max(0,g)*1.4),dx=[0,0,1,1,1,1,-1,-1,-1,-1,-1,-1,0,0,0,0][f],dy=[0,0,1,1,0,0,1,1,0,-1,-1,0,0,1,1,0][f],tg=f>5&&f<12;
  /* the low sun, her web behind her */
  s.fill(circ(16,16,15.4),['#e8a4b4'],{ol:0,flat:0});s.fill(circ(16,16,13.6),['#ffd9b4'],{ol:0,flat:0});
  const W='#fff0d4',cx=22,cy=8;for(let a=0;a<10;a++){const A=(a+.5)/10*PFA.TAU,B=A+PFA.TAU/10,q=(A,r)=>[cx+Math.cos(A)*r,cy+Math.sin(A)*r],ln=(p,n)=>{for(let i=0;i<=24;i++){const x=p[0]+(n[0]-p[0])*i/24,y=p[1]+(n[1]-p[1])*i/24;if(circ(16,16,14.2)(x+.5,y+.5)<0)s.p(x,y,W);}};ln([cx,cy],q(A,26));for(const r of[12,18,24])ln(q(A,r),q(B,r));}
  /* her legs, black with a gold band at the joints */
  const leg=(P,k=0)=>{const n=P.length-1;for(let i=1;i<=n;i++){const[a,b]=P[i-1],[c,d]=P[i],v=Math.abs(d-b)>Math.abs(c-a);s.line(a,b,c,d,K);if(i<n||k)s.line(a+(v?1:0),b+(v?0:1),c+(v?1:0),d+(v?0:1),i<n?'#54407a':K);}for(let i=1;i<n;i++){s.p(P[i][0],P[i][1],'#ffd84a');s.p(P[i][0]+1,P[i][1],'#e09a20');s.p(P[i][0],P[i][1]-1,K);s.p(P[i][0]+1,P[i][1]-1,K);}};
  const X=22+hx,Y=11+hy;
  leg([[X-4,Y-3],[13,2],[8,4],[6,8]]);leg([[X-5,Y],[12,8],[9,13]]);leg([[X+4,Y-3],[29,3],[31,1]]);leg([[X+5,Y],[29,9],[31,14]]);leg([[X+5,Y+2],[29,16],[30,25]]);
  /* the abdomen: ivory and gold with red spots */
  s.fill(ell(X+.5,Y-7.4,4.6,5),['#fffdf0','#ffeeb0','#f5c850','#b87a20'],{ol:K,ix:(x,y)=>{const d=(x-X)*.9+(y-Y+7)*.35;return d<-2.2?0:d<1.4?1:d<3.4?2:3;}});
  for(const y of[-10,-8,-6])for(const x of[-2,2]){s.p(X+x,Y+y,'#e0344a');if(y>-10)s.p(X,Y+y,'#e8a83a');}
  /* her face: silver fur, eight eyes under a scowl, orange jaws and white fangs */
  s.grid(['....KKKKK....','..KKwwSSSKK..','.KwwSrSrSssK.','KwwSSSSSSSssK','KwKKSSSSSKKsK','KSRRKKSKKRRdK','KSRRhKSKhRRdK','.KSRRKsKRRdK.','.KKKKoOqKKKK.','..KoOOKOOqK..','..KoOK.KOqK..','..KwK...KwK..','...K.....K...'],X-6,Y-4,{K,w:'#ffffff',S:'#c9cfe0',s:'#959db8',d:'#5f6688',R:'#ff2438',h:'#ffe0d8',r:'#ff4a4a',o:'#f0a058',O:'#c86434',q:'#8a3a26'});
  /* the claws: open, then shut on nothing behind his tail */
  const u=(g+1)/2;leg([[X-4,Y+2],[12+u*2,15+u*1],[13.5+u*2.4,20+u*2]],1);leg([[X+3,Y+4],[26,20-u],[24-u*4.6,26-u*3.4]],1);
  if(f===7)for(const[a,b]of[[17,20],[21,21],[18,26],[15,25]])s.p(a,b,'#ffffff');
  /* the fly, off to the left: far wing, near wing, striped tail, thorax, head */
  const x=dx,y=dy-1,A=['#ffd070','#f0a838','#b8681e','#7a3c18'],up=f&1;
  for(const[ox,k]of[[1.6,1],[0,0]])s.fill(rot(ell(10.4+x+ox,17.6+y,2.5,4.9),10+x,23+y,up?.72+k*.34:.3+k*.34),k?['#b8def0','#86bcdc']:['#ffffff','#d8f2ff','#9ad0ee'],{ol:K,ix:(a,b)=>k?0:((a|0)+(b|0)*2)%5===0?2:a<11+x?0:1});
  s.fill(rot(ell(13.6+x,25.6+y,3.5,2.5),13+x,25+y,.35),A,{ol:K,ix:(a,b)=>((a-x|0)%2)?3:b<25.4+y?0:1});
  s.fill(circ(9.6+x,24+y,2.8),A,{ol:K,ix:(a,b)=>{const d=a-9.6-x+b-24-y;return d<-1.6?0:d<1?1:2;}});
  for(const[a,b]of[[8,27],[10,27],[12,28]]){s.p(a+x,b+y,K);s.p(a+x-(a<12?1:0),b+y+1,K);}
  s.grid(['K..K.......','.K..K......','..KKKKKK...','.KyyyyyyK..','KyyyyyyyyK.','KKKKKKyyYK.','KrwwRRKyYK.','KrwwRRRKYK.','KRRRRDKyYK.','.KKKKKyyYK.',tg?'KpPKyyyYK..':'.KyyyyKYK..',tg?'KpPPKKYYK..':'..KKKKYYK..',tg?'.KKK.KKK...':'....KKKK...'],1+x,17+y,{K,y:'#ffd070',Y:'#e09a34',r:'#ff6a70',R:'#e02a48',D:'#96143a',w:'#ffffff',p:'#ff9cc0',P:'#e8588c'});
  /* the torn silk he takes with him */
  const wv=[0,1,1,0][f>>1&3];for(const[a,b]of[[17,26],[18,27],[19,27+wv],[20,28+wv],[21,28],[22,29-wv]])s.p(a+x,b+y,'#fffbe8');
 }),

 /* ANANSI, Nine Tales: the storyteller holds a silk thread with nine fruit caught on it, Strawberry to Rockmelon, small to big; they go dark and he tells them alight one by one, then laughs */
 ba_collect:AVP('#1c1a48',16,120,'Nine Tales',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I}=PFA,K='#120c22',mix=BAU.mix;
  const lit=f<2||f>11?9:f<3?0:f-2,lau=f>11,bob=lau&&f&1?1:0,cy=19;
  /* the night: a low moon behind him, stars */
  s.fill(circ(16,18,13.4),['#2b2a66'],{ol:0,flat:0});s.fill(circ(16,19,10.2),['#3d3a86'],{ol:0,flat:0});
  for(const[x,y,o]of[[1,2,0],[30,3,5],[3,29,9],[28,30,3],[8,1,12],[24,1,7]]){const v=(f+o)%16;s.p(x,y,v<2?'#ffffff':v<9?'#8a8ad8':'#5a5aa8');}
  /* the web between the thread and his cap */
  for(let i=0;i<9;i++){const a=Math.PI*(1.06+i*.11),b=a+Math.PI*.11,W='#8280d8';s.line(16,cy-2,16+Math.cos(a)*13,cy-1+Math.sin(a)*14,W);if(i<8)for(const r of[7.6,10.4])s.line(16+Math.cos(a)*r,cy-1+Math.sin(a)*r*1.08,16+Math.cos(b)*r,cy-1+Math.sin(b)*r*1.08,W);}
  /* the thread */
  for(let q=0;q<=60;q++){const a=Math.PI*(.96+q/60*1.08);s.p(15.5+Math.cos(a)*13.2,cy-1.5+Math.sin(a)*14,'#e8e4ff');}
  /* nine fruit, each its own small sprite: letters l light, m mid, d dark, g leaf, w glint */
  const FR=[ /* x, y, grid, colours */
   [0,20,['.gg.','lmmm','wmmd','.md.'],['#ff8a9a','#ff4a62','#b81e44']],
   [0,14,['.gg.','lmlm','mmmd','lmd.'],['#d8b0ff','#a468ec','#6a34b0']],
   [1,8,['..g..','.lmm.','lwmmd','.mmd.'],['#fff6a0','#ffe02e','#d8a000']],
   [5,3,['..g..','.lmm.','lwmmd','.mdd.'],['#ffc070','#ff8a1e','#c85200']],
   [11,0,['..gg.','.mdm.','lwmmm','mmmmd','.mdd.'],['#ff8078','#e8303e','#9a1430']],
   [17,0,['..k..','.lm..','.lmd.','lwmmd','mmmdd','.mdd.'],['#f0f08a','#c4d83c','#7e9a1e']],
   [22,2,['.g.g.','..g..','.gGg.','lmlmd','mlmdm','lmdmd','.mdm.'],['#ffe07a','#f0a81e','#a8640e']],
   [26,8,['...g..','.lmgg.','lwmmmm','lmmmmd','mmmmdd','.mddd.'],['#ffd8d0','#ff9e98','#d85a70']],
   [26,15,['..gg..','.lmlm.','lwlmmd','mlmmlm','lmmlmd','mmlmdd','.mdmd.'],['#f4f2b8','#c8d888','#86a056']]];
  FR.forEach(([x,y,G,C],i)=>{const on=i<lit,nw=!lau&&f>2&&i===lit-1,hop=nw?-1:lau&&(f+i)%4===0?-1:0,P={g:'#5ac83a',G:'#2f8a2a',k:'#7a4a20',l:C[0],m:C[1],d:C[2],w:'#ffffff'},q=c=>on?nw?mix(c,'#ffffff',.25):c:mix(c,'#1c1a48',.68);
   const S=new Set();G.forEach((r,j)=>{for(let a=0;a<r.length;a++)if(r[a]!=='.')S.add(a+','+j);});for(const k of S){const[a,b]=k.split(',').map(Number);for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])if(!S.has((a+u)+','+(b+v)))s.p(x+a+u,y+b+v+hop,nw?'#fff6b0':K);}
   G.forEach((r,j)=>{for(let a=0;a<r.length;a++)if(r[a]!=='.')s.p(x+a,y+j+hop,q(P[r[a]]));});});
  /* arms: up from the shoulders to the thread's two ends, gold bands */
  const SK=['#b87848','#8a5230','#5e3420','#3c2016'];
  for(const m of[0,1]){const X=x=>m?32-x:x;s.fill(U(seg(X(11),29,X(5.5),30.6,1.5),seg(X(5.5),30.6,X(4),26.6,1.3)),SK,{ol:K,r:1.6});s.fill(circ(X(3.6),25.4,1.5),SK,{ol:K,r:1.4});s.p(X(4)-(m?1:0),28,'#ffd84a');s.p(X(5)-(m?1:0),28,'#e09a20');}
  /* shoulders, the kente cloth over one of them, the bead collar */
  s.fill(I(ell(16,32,8.4,5.6),box(16,29,9,3)),SK,{ol:K,ix:(x,y)=>x<13?1:x<20?1:2});
  for(let y=28;y<32;y++)for(let x=16;x<25;x++)if(SK.includes(s.g(x,y)))s.p(x,y,['#e8363e','#ffc62e','#1f9a52','#ffc62e'][((x+y)>>1)%4]);
  /* head: long, high cheekbones */
  const hy=bob;
  s.fill(U(ell(16,19+hy,5.4,5.4),ell(16,22+hy,4,4.6)),SK,{ol:K,ix:(x,y)=>{const d=(x-16)*.6+(y-20-hy)*.35;return d<-2.4?0:d<1?1:d<3?2:3;}});
  for(const m of[0,1]){const X=m?21:10;s.p(X,20+hy,SK[m?2:1]);s.p(X,21+hy,'#ffd84a');s.p(X+(m?1:-1),20+hy,K);s.p(X+(m?1:-1),21+hy,K);s.p(X,22+hy,K);}
  /* gold eyes that follow the story, one brow up */
  const lk=lau||f<2?0:lit<4?-1:lit<7?0:1,up=!lau&&lit>4;
  const E={K,y:'#ffe23a',Y:'#f09a18',w:'#ffffff',d:'#3c2016',l:'#b87848'};
  if(lau)s.grid(['.K....K.','K.K..K.K'],12,18+hy,{...E});
  else{for(const x of[12,17]){for(let i=0;i<3;i++){s.p(x+i,19,'#ffe23a');s.p(x+i,20,'#f0a81e');s.p(x+i,18,K);s.p(x+i,21,'#5e3420');}s.p(x+1+lk,19,K);s.p(x+1+lk,20,K);}
   for(let i=0;i<3;i++){s.p(12+i,17-(i?1:0)-(up?0:0),'#2a140e');s.p(17+i,17-(i<2?1:0),'#2a140e');}}
  s.p(15,21+hy,SK[2]);s.p(16,21+hy,SK[3]);s.p(15,22+hy,SK[2]);s.p(16,22+hy,SK[3]);
  if(lau)s.grid(['KKKKKK','KwwwwK','KRrrRK','.KKKK.'],13,23+hy,{K,w:'#ffffff',R:'#8a1030',r:'#ff5a6a'});
  else s.grid(f&1?['K....K','KwwwwK','.KRRK.','..KK..']:['K....K','KwwwwK','.KKKK.'],13,23,{K,w:'#ffffff',R:'#8a1030'});
  /* collar */
  for(let x=11;x<21;x++){const y=28+(x>12&&x<19?1:0);s.p(x,y,['#ffd84a','#e8363e','#ffd84a','#1f9a52'][x%4]);s.p(x,y+1,'#e09a20');}
  /* the woven cap */
  s.fill(I(ell(16,16.6+hy,5.6,6.2),box(16,12.6+hy,6,3.6)),['#ff7a4a','#e8363e','#a81c34'],{ol:K,ix:(x,y)=>x<13?0:x<19?1:2});
  for(let x=9;x<23;x++)for(let y=9;y<17;y++){const c=s.g(x,y+hy);if(!['#ff7a4a','#e8363e','#a81c34'].includes(c))continue;const j=y-9;if(j===3||j===6)s.p(x,y+hy,x<18?'#ffd84a':'#e09a20');else if(j===4||j===5)s.p(x,y+hy,((x>>1)+(j&1))%2?'#1f9a52':'#7ce07a');}
  s.p(15,9+hy,'#ffd84a');s.p(16,9+hy,'#e09a20');
  if(f===13||f===14)s.twk(f<14?9:24,f<14?10:12,3,'#ffffff','#ffe07a');
 }),

 /* BLEAK NIGHT, All That Glitters: the whole world is grey, the tired moon and its turning spiral eyes too; only the five fruit are gold. A grey tear falls and goes gold where it lands */
 ba_bleak:AVP('#16161c',16,120,'All That Glitters',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D}=PFA,K='#0a0a0e';
  /* halo and moon */
  s.fill(circ(16,12.5,15.2),['#24242c'],{ol:0,flat:0});s.fill(circ(16,12.5,13.7),['#34343e'],{ol:0,flat:0});
  const M=['#f2f2f4','#d2d2d8','#aeaeb8','#84848f'],mo=circ(16,12,11.8);
  s.fill(mo,M,{ol:K,ix:(x,y)=>{const d=(x-16)*.6+(y-13)*.62;return d<-7?0:d<2.5?1:d<7?2:3;}});
  for(const[x,y,r]of[[15.5,3.6,1.3],[24.5,18.4,1.6],[7,19,1.3],[20.5,4.6,.8],[16.4,8.6,.9]])s.fill(circ(x,y,r),['#7c7c88','#9a9aa6'],{ol:0,ix:(a,b)=>a+b<x+y?0:1});
  /* the eyes: a white ball, a spiral that turns once round a loop, a heavy lid */
  const lid=[0,0,0,0,0,0,1,2,1,0,0,0,0,0,0,0][f];
  for(const m of[0,1]){const X=m?22:10,Y=11;s.fill(circ(X,Y,4),['#ffffff','#e0e0e6'],{ol:K,ix:(a,b)=>b<Y+1.6?0:1});
   for(const[x,y]of s.cells(circ(X,Y,4))){const a=Math.atan2(y+.5-Y,(x+.5-X)*(m?-1:1)),d=Math.hypot(x+.5-X,y+.5-Y),v=((a/PFA.TAU+d/2.7-t-.25)%1+1)%1;if(v<.46)s.p(x,y,'#1c1c24');}
   for(let j=0;j<2+lid*2;j++)for(let i=-4;i<4;i++)if(circ(X,Y,4)(X+i+.5,Y-4+j+.5)<0)s.p(X+i,Y-4+j,j===1+lid*2?K:'#9a9aa6');}
  s.line(6,6,9,5,'#5c5c68');s.line(25,6,22,5,'#5c5c68');
  /* a small sad mouth */
  s.grid(['.KKKK.','K....K'],13,16,{K});
  /* pines */
  for(const[x,y,h]of[[2.5,31,12],[29.5,31,12],[5.6,31,7],[26.4,31,7]])for(let j=0;j<h;j++){const w=(j%4)*.55+j*.17;for(let i=-Math.floor(w);i<=Math.floor(w);i++)s.p(x+i,y-h+j,i<0?'#2c2c36':'#18181f');}
  /* the gold: five fruit, two behind, three in front */
  const G=['#fffce0','#ffe45c','#f7b71c','#b86f08','#6e3a06'],O='#3a2408',P={w:G[0],l:G[1],m:G[2],d:G[3],D:G[4],K:O};
  s.grid(['....KK...','..KKdKKK.','.KmlKdmmK','KllwmmmdK','KlwlmmmdK','KllmmmmdK','KlmmmmddK','KmmmmddDK','.KmmddDK.','..KKKKK..'],5,15,P);
  s.grid(['.K..K..K.','KlKKlKKdK','KdlKlKmdK','.KdlldmK.','..KdlmK..','.KKKdKKK.','KwldmdmdK','KldmdmddK','KdmdmdmDK','KldmdmdDK','KmdmdmdDK','KdmdmdmDK','KldmdmdDK','.KmdmdDK.','..KKKKK..'],19,14,P);
  s.grid(['.....KK..','....KdKK.','.KKKKdlmK','KllmKdKKK.','KwllmdmmdK','KwlllmmmdK','KllllmmmdK','KlllmmmmdK','KmllmmmddK','.KmmmmddK.','.KKdmddKK.','...KKKK...'],0,20,P);
  s.grid(['....KK....','.KKKdlKKK.','KdlmlmldmK','.KlKmdKlK.','KwlKKKKmdK','KwllmdmmdK','KldllmmdDK','.KllmmdmK.','.KmdmmmDK.','..KmmdDK..','...KmDK...','....KK....'],11,20,P);
  s.grid(['....KKK...','.KKKdKKK..','KmlldmmdK.','KwlmlmdmdK','KlwlmldmdK','KmlmlmmdDK','KlmlmdmddK','KmlmmmdmDK','KdmmdmddDK','.KdmmddDK.','..KKKKKK..'],21,21,P);
  /* a shine runs over the gold */
  const g=f*4-10;for(let y=17;y<32;y++)for(let x=1;x<31;x++)if([G[1],G[2],G[3]].includes(s.g(x,y))&&(x+(y>>1)-g>>1)===5)s.p(x,y,s.g(x,y)===G[3]?G[1]:G[0]);
  /* the tear, and what it turns into */
  if(f>7&&f<12){const y=[14,15,17,19][f-8];s.grid(['.K..','KwK.','KwbK','KbbK','.KK.'],2,y-2,{K,w:'#ffffff',b:'#b4c4dc'});}
  if(f===12)s.twk(4,22,3,'#ffffff',G[1]);if(f===13){s.twk(4,22,2,G[0],G[1]);s.p(1,19,G[1]);s.p(7,19,G[1]);}if(f===14){s.p(0,17,G[2]);s.p(8,17,G[2]);}
  if(f<3)s.twk(3,24,[2,3,2][f],'#ffffff',G[1]);if(f>3&&f<7)s.twk(23,25,[2,3,2][f-4],'#ffffff',G[1]);
 }),

 /* THE GRANDMASTER, None Shall Pass: his two crowned Black fruit charge at each other across the board and hit the little knight fruit between them, shield up; they bounce off, his jaw drops, his eye burns red */
 ba_rival:AVP('#5a1626',16,120,'None Shall Pass',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D}=PFA,K='#1c1026';
  const ch=[0,0,-1,-1,-1,2,3,-1,-2,-1,0,0,0,0,0,0][f],hit=f===6,sh=hit||f===7,mad=f>5&&f<13,jaw=f>5&&f<11?2:0,bl=f===14,gz=[0,0,-1,-1,0,0,0,0,0,0,0,0,0,1,0,1][f],fk=[0,.5,.2,.7,.3,0,.9,.6,.3,.6,.2,.5,.1,.6,.3,.7][f];
  /* damask wall in a round of candlelight */
  s.fill(circ(16,13,14.6),['#7a2032'],{ol:0,flat:0});s.fill(circ(16,12,11+fk),['#94303c'],{ol:0,flat:0});s.fill(circ(16,11,8.2+fk),['#b04444'],{ol:0,flat:0});
  /* the green coat with gold frogging, the jabot */
  s.fill(U(ell(8.6,21.8,6,5),ell(23.4,21.8,6,5),box(16,23,8,4.4)),['#4aa85a','#2c7a42','#1c5230','#123822'],{ol:K,ix:(x,y)=>{const d=(x-16)*.4+(y-20)*.5;return d<-4?0:d<0?1:d<3?2:3;}});
  for(const m of[0,1])for(let i=0;i<4;i++)s.p(m?21-(i>>1):10+(i>>1),18+i,m?'#e09a20':'#ffd84a');
  /* the wig: curls over the ears, white with lilac shade */
  const WG=['#ffffff','#eceaf6','#c4c0dc','#9088b4'],wig=U(ell(16,6.8,6.6,5.6),circ(8.4,9.4,2.9),circ(23.6,9.4,2.9),circ(8,13.6,2.7),circ(24,13.6,2.7));
  s.fill(wig,WG,{ol:K,r:2.6});for(const[x,y]of[[7,11],[8,12],[9,11],[22,11],[23,12],[24,11],[12,3],[13,2],[18,2],[19,3],[15,4],[16,4]])s.p(x,y,'#c4c0dc');
  /* the porcelain face */
  s.fill(U(ell(16,11.6,5.2,5),box(16,14.6,3.6,3.4,1)),['#ffffff','#f6f0f4','#dcd2e0','#b4a8c4'],{ol:K,ix:(x,y)=>{const d=(x-16)*.7+(y-12)*.25;return d<1.6?0:d<3.2?1:2;}});
  s.grid(mad?['bK......Kb','.bKK..KKb.','.bbKKKKbb.']:['.KK....KK.','.bbKKKKbb.','.bbb..bbb.'],11,8,{K:'#4a3a5c',b:'#5a8ae0'});
  for(const x of[12,17]){const rd=mad&&x>16;for(let i=0;i<3;i++){s.p(x+i,11,rd?'#ff3a3a':'#3a6ad0');s.p(x+i,12,rd?'#a81224':'#24469a');}const g=x+1+(mad?0:gz);s.p(g,11,rd?'#fff0a0':'#ffffff');s.p(g,12,K);if(bl)for(let i=0;i<3;i++){s.p(x+i,11,'#5a8ae0');s.p(x+i,12,'#24304a');}s.p(x-1+(x>16?4:0),11,K);}
  s.p(15,13,'#dcd2e0');s.p(16,13,'#b4a8c4');s.p(16,12,'#dcd2e0');
  for(const[x,y]of[[11,14],[12,14],[19,14],[20,14]])s.p(x,y,'#ff9cb0');
  /* the puppet jaw */
  for(let y=15;y<18+jaw;y++){s.p(13,y,'#8a7a9c');s.p(18,y,'#8a7a9c');}
  if(jaw){for(let y=15;y<17;y++)for(let x=14;x<18;x++)s.p(x,y,'#3a0f1e');s.grid(['KwwwwK','KwwwdK','.KKKK.'],13,17,{K,w:'#ffffff',d:'#dcd2e0'});for(let x=14;x<18;x++)s.p(x,15,'#e8e0ec');}
  else{s.line(14,15,17,15,'#6a2444');s.p(14,14,'#dcd2e0');s.p(17,16,'#dcd2e0');s.p(15,16,'#dcd2e0');s.p(16,16,'#dcd2e0');}
  if(!jaw){s.grid(['.wwww.','wwllww','.wlww.'],13,18,{w:'#ffffff',l:'#c4c0dc'});}
  /* a crack from the blow */
  if(mad)for(const[x,y]of[[19,6],[18,7],[19,8],[18,9]])s.p(x,y,'#7a6a90');
  /* the board, in steep perspective */
  s.fill(poly([[2.4,24.4],[29.6,24.4],[32.4,31.4],[-.4,31.4]]),['#f2dcae'],{ol:K,flat:0});
  for(let y=25;y<31;y++){const k=(y-24)/7,w=27+k*5,x0=16-w/2,r=y<27?0:y<29?1:2;for(let x=0;x<32;x++){const u=Math.floor((x+.5-x0)/w*8);if(s.g(x,y)==='#f2dcae'&&(u+r)%2)s.p(x,y,'#8a4a28');}}
  for(let x=0;x<32;x++)s.p(x,31,x%4===1?'#ffe066':'#c8860e');
  /* the two Black fruit, gold crowns, angry eyes */
  for(const m of[0,1]){const X=x=>m?31-x:x,x0=1+Math.max(-1,Math.min(1,ch)),y0=hit?-1:f===5||f===7?-1:(f<2||f>10)&&((f>>1)+m)%2?-1:0,cr=f===8?-1:f===7?-2:0;
   ['.K..K..K.','KyKKyKKyK','KyyKyKyyK','KyryyyryK','KYYYYYYYK','.KKKKKKK.','KcbbbbbbK','KcbbbbbdK','KbrRbRrdK','KbbbbbbdK','KbbbbbddK','.KbbbddK.','..KKKKK..'].forEach((r,j)=>{for(let i=0;i<9;i++){const q=r[m?8-i:i];if(q!=='.')s.p(m?30-x0-8+i+1:x0+i,18+y0+j+(j<6?cr:0),{K:'#0c0614',b:'#2c2248',d:'#170e2a',c:'#7e6eb4',r:'#ff3a30',R:'#ffd0a0',y:'#ffe066',Y:'#e09a20'}[q==='r'&&j===3?'r':q]);}});}
  /* the knight: a strawberry in a steel helm with a red plume, shield and planted sword */
  const kx=11,ky=17+(f===12||f===13?-1:0);
  s.grid(['....KKK...','...KrrRK..','..KKKrRKK.','.KwwSSSssK','KwSSSSSSsK','KSKKKKKKKK','KSKyKKyKsK','KwSSKSKssK','.KrrrrrRK.','.KrYrrYRK.','.KrrYrrRK.','..KrrrRK..','...KKKK...'],kx,ky,{K,w:'#ffffff',S:'#c4cedd',s:'#7f8bA4'.toLowerCase(),r:'#ff5a68',R:'#c4203e',y:'#ffe66a',Y:'#ffe0a0'});
  if(sh){for(const m of[0,1]){const x=m?22:9;s.twk(x,24,3,'#ffffff','#ffe066');}s.p(10,20,'#ffffff');s.p(21,20,'#ffffff');}
  if(f===7||f===8)for(const[x,y]of[[8,18],[23,18],[6,21],[25,21]])s.p(x,y-(f-7)*2,'#ffe066');
 }),

 /* MOOLEYWONK, Nice Bit of Bait: a gold apple on a hook hangs in the brown river; the face in the kelp gapes up at it, snaps shut on nothing as somebody jerks the line, and glares */
 ba_moo:AVP('#4a4a2a',16,120,'Nice Bit of Bait',(s,f,t)=>{const{ell,circ,box,poly,U,I,D,h}=PFA,K='#0c1209';
  const op=[2,3,3,4,5,5,5,0,0,0,0,0,1,1,2,2][f],up=[0,0,0,1,1,2,2,3,3,2,1,1,0,0,0,0][f],by=[0,0,1,1,1,1,0,-3,-4,-3,-2,-3,-2,-1,-1,0][f],bx=[0,0,0,0,0,0,0,0,1,0,-1,0,1,0,0,0][f],mad=f>6&&f<12;
  /* light through the water */
  for(const[x,w]of[[4,5],[15,7],[27,5]])for(let y=0;y<32;y++)for(let i=0;i<w;i++)s.p(x+i-(y*.3|0),y,y<11?'#6a683c':y<20?'#5e5c34':'#54522e');
  /* the kelp: locks that part in the middle and hang past his face, each with a lit side and a point; they sway */
  const G=[['#c4e44e','#7cb030','#467a22'],['#8cc038','#548c26','#2c5a1c'],['#5e9a2c','#3a6c20','#1e4416']],B=['#e8a850','#b4702a','#74481a'],y0=13-up;
  s.fill(U(ell(16,y0+9,10.4,9.4),box(16,y0+16,10,7)),['#16240f'],{ol:K,flat:0});
  const lock=(x0,x1,x2,yb,w,R,ph)=>{const n=30,top=y0+(x0-16)*(x0-16)*.045+.2,C=[];for(let i=0;i<=n;i++){const u=i/n,sw=Math.sin(t*PFA.TAU+u*3+ph)*1*u,x=(1-u)*(1-u)*x0+2*u*(1-u)*x1+u*u*x2+sw,y=top+(yb-top)*u;C.push([x,y,w*(u<.72?1:1-(u-.72)/.28*.75)]);}
   s.fill(BAU.tube(C),R,{ol:K,ix:(x,y)=>{let bx=0,bd=9;for(const[a,b]of C){const d=Math.abs(y-b);if(d<bd){bd=d;bx=a;}}const d=x-bx;return d<-.45?0:d<.6?1:2;}});};
  const back=[[9.4,3,2.6,30,1.4,G[2],0],[22.8,29,29.4,30,1.4,G[2],2]];for(const a of back)lock(...a);
  /* the hollow of his face: eyes and a great mouth */
  const ey=y0+7;
  for(const m of[0,1,2,3,4,5,6]){const x=7+m*3,h2=[4,2,3,1,3,2,4][m];for(let y=31-h2;y<32;y++){s.p(x,y,G[1][1]);s.p(x+1,y,G[2][2]);}}
  for(const a of[[11,5,5,31,1.6,G[1],.6],[13.4,7.6,7.6,27,1.4,G[0],1.4],[21.2,27,27,31,1.6,B,2.6],[18.8,24.6,24.4,26.5,1.4,G[1],3.4],[16,15.7,15.5,ey-.4,.8,G[0],4]])lock(...a);
  for(const m of[0,1])s.fill(ell(m?20.5:11.5,ey+.6,3.2,2.5),[K],{ol:0,flat:0});
  for(const m of[0,1]){const x=m?19:10;
   s.grid(mad?['yy...','yyyy.','oKKyy','.oooo']:op>3?['.yyy.','yywyy','yKKyy','yKKyy','.ooo.']:['.....','yyyyy','yKKyy','.ooo.'],m?x-1:x-1,ey-(op>3?1:0)-1,{y:mad?'#ffb03a':'#f0ff5a',o:mad?'#e0561e':'#9cbc22',w:'#ffffff',K});
   if(m&&mad){for(let j=0;j<4;j++)for(let i=0;i<5;i++)s.p(18+i,ey-1+j,K);s.grid(['...yy','.yyyy','yyKKo','oooo.'],18,ey-1,{y:'#ffb03a',o:'#e0561e',K});}}
  const my=y0+12,ht=op?1.8+op*.75:1.2;
  if(op){s.fill(ell(16,my+op*.5,4.4+op*.2,ht),['#c03a44','#701424','#34060f'],{ol:K,ix:(x,y)=>{const d=(y-my-op*.5)/ht;return d>.3?0:d>-.15?1:2;}});
   for(const i of[-3,-1,1,3]){const y=Math.round(my-ht+op*.5+(Math.abs(i)>2?.9:.1));s.p(15+i,y,'#fff6d8');if(i!==1)s.p(15+i,y+1,'#d8c898');}for(const i of[-2,0,2])s.p(15+i,Math.round(my+ht+op*.5-1.4),'#fff6d8');}
  else{for(let i=-4;i<4;i++){s.p(16+i,my+1,i&1?'#fff6d8':'#d8c898');s.p(16+i,my+2,i&1?'#701424':'#fff6d8');}}
  /* line, hook, gold apple */
  const ax=16+bx,ay=5+by;s.line(16,-1,ax,ay-4,'#fffbe0');
  s.grid(['....KK...','..KKgGK..','.KlmKmdK.','KlwlmmmdK','KllmmmmdK','KlmmmmddK','.KmmmddK.','..KKKKK..'],ax-4,ay-4,{K:'#3a2408',l:'#fff08a',w:'#ffffff',m:'#ffc61a',d:'#d08a08',g:'#8ade44',G:'#4a8a22'});
  s.grid(['.S..','.S.S','.SsS'],ax-1,ay+3,{S:'#ffffff',s:'#b4c0d4'});
  if(f<3)s.twk(ax-2,ay-1,[2,3,2][f],'#ffffff','#fff6b0');
  /* bubbles, and the snap */
  if(f===7||f===8)for(const[a,b]of[[8,15],[24,15],[6,11],[26,11]])s.p(a+(f-7)*(a<16?-1:1),b-(f-7),'#e8f0c8');
  for(const[x,o,r]of[[2,0,1],[29,.45,1],[4,.7,0],[28,.2,0]]){const y=Math.round(31-((t+o)%1)*34);if(r){for(const[a,b]of[[0,-1],[-1,0],[1,0],[0,1]])s.p(x+a,y+b,'#ccd0a0');}else s.p(x,y,'#ccd0a0');}
 }),

 /* THE LODESTONE, Opposites Attract: his great horseshoe magnet over his head, a red fruit and a blue one between its tips; they rush together and kiss, he goes cross-eyed with joy, and he flips them apart again */
 ba_lodes:AVP('#d0733e',16,120,'Opposites Attract',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D,h}=PFA,K='#1e1428';
  const gap=[4,4,4,3,3,2,1,0,0,0,0,0,2,5,5,4][f],kiss=f>6&&f<12,rep=f===12||f===13;
  s.fill(circ(16,16,15),['#dd8a4a'],{ol:0,flat:0});s.fill(circ(16,14,11.4),['#eca45c'],{ol:0,flat:0});
  /* the magnet: red arm, blue arm, silver tips */
  const RR=['#ff8a80','#f03a44','#b01c34','#6e1028'],BB=['#8ac8ff','#3a7af0','#2450b4','#16306e'],SV=['#ffffff','#d4dce8','#94a0b8'];
  const mg=U(I(D(circ(16,13.6,13.2),circ(16,13.6,8.2)),(x,y)=>13-y),box(5.3,8.4,2.5,6),box(26.7,8.4,2.5,6)),arc=I(D(circ(16,13.4,13.2),circ(16,13.4,8.2)),(x,y)=>13.4-y);
  s.fill(U(box(5.3,8,2.5,6),box(26.7,8,2.5,6),arc),RR,{ol:K,ix:(x,y)=>{const c=x<16?x-5.3:x-26.7;return y>14?2:c<-.8?0:c<.9?1:2;}});
  for(const[x,y]of s.cells(U(box(5.3,8,2.5,6),box(26.7,8,2.5,6),arc))){const c=s.g(x,y);if(x>15){const i=RR.indexOf(c);if(i>=0)s.p(x,y,BB[i]);}if(y<5&&(x<8||x>23)){const c0=x<16?x+.5-5.3:x+.5-26.7;s.p(x,y,SV[c0<-.8?0:c0<.9?1:2]);}}
  for(const x0 of[3,24])for(let i=0;i<5;i++)s.p(x0+i,5,K);
  /* sparks from tip to tip */
  if(!kiss){const q=f&1;for(let x=9;x<23;x++){if(x>12-gap&&x<19+gap&&0)continue;s.p(x,2+((x+q)%3===0?1:(x+q)%3===1?0:-1),rep?'#ffffff':x&1?'#fff6b0':'#ffe066');}}
  /* the two fruit */
  const y=8+(kiss?0:(f>>1&1));
  for(const m of[0,1]){const C=m?BB:RR,x=m?16+gap/1.6:9-gap/1.6,X=Math.round(m?Math.min(16+gap,18):Math.max(9-gap,7)),G=['..KKKK..','.KlccdK.','KlwccccK','KlccccdK','KccccddK','KcccdddK','.KccddK.','..KKKK..'];
   G.forEach((r,j)=>{for(let i=0;i<8;i++)if(r[i]!=='.')s.p(X-1+i,y-3+j,{K,l:C[0],w:'#ffffff',c:C[1],d:C[2]}[r[i]]);});
   s.p(X+(m?3:2),y-4,'#3a7a2a');s.p(X+(m?2:3),y-5,'#6cc83a');
   const e=m?X:X+2;if(kiss){s.p(e,y,K);s.p(e+1,y-1,K);s.p(e+2,y,K);}else{s.p(e+(m?0:1),y-1,K);s.p(e+(m?0:1),y,K);s.p(e+(m?2:-1),y-1,K);s.p(e+(m?2:-1),y,K);}
   if(kiss)s.p(m?X+2:X+2,y+2,'#ffb0c8');}
  if(kiss){const v=f-7,hy=[4,2,1,1,2][v];s.grid(v<1?['.....','.p.p.','.ppp.','..p..']:['.pp.pp.','pwppppP','ppppppP','.ppppP.','..ppP..','...P...'],v<1?13:12.5,hy-1,{p:'#ff5a9a',P:'#c42a6a',w:'#ffffff'});}
  /* the rock: filings stand up on his head, googly eyes, a mad grin */
  const st=['#a49eb4','#746e86','#4e485e','#322c42'],by2=kiss?-1:0,sp=kiss?1.5:0;
  const spk=[];for(let i=0;i<9;i++){const a=-Math.PI*(.06+i*.11);const L=10.4+(i%2)*1.6+sp;spk.push(poly([[16+Math.cos(a-.12)*7,24+Math.sin(a-.12)*7],[16+Math.cos(a)*L,24.4+Math.sin(a)*L*.98],[16+Math.cos(a+.12)*7,24+Math.sin(a+.12)*7]]));}
  s.fill(U(...spk),['#8c869c','#46405a'],{ol:K,ix:(x,yy)=>x<16?((x+yy)&1?0:1):1});
  s.fill(U(ell(16,25,9.4,7.4),box(16,28,8,4,2)),st,{ol:K,ix:(x,yy)=>{const d=(x-16)*.5+(yy-24)*.6;return d<-4?0:d<.6?1:d<3.8?2:3;}});
  for(const[x,yy,c]of[[8,27,0],[9,28,1],[23,22,0],[24,23,1],[22,29,1],[12,20,0],[21,20,1]])s.p(x,yy,c?'#a85a28':'#d8823c');
  for(const x of[12.4,19.6]){s.fill(circ(x,23.4,2.9),['#ffffff','#dcd8e8'],{ol:K,ix:(a,b)=>b<24.6?0:1});const px=kiss?(x<16?x+1:x-1):x+(f>12?(f&1?.6:-.6):0),py=kiss?21.8:22.4;for(const[a,b]of[[-1,0],[0,0],[-1,1],[0,1]])s.p(px+a+.01,py+b,K);}
  s.grid(['KKKKKKKKKKK','KwKwwKwwKwK','.KrrrrrrrK.','..KwKwKwK..','...KKKKK...'],10.4,27,{K,w:'#fff6e0',r:'#5e101e'});
 }),

 /* HELIX, Set in Stone: her two trunks wind round each other like DNA over the apple her roots hold; the apple turns to stone, the stone climbs her to the top and she stops dead, then it cracks away */
 ba_helix:AVP('#2c5a50',16,120,'Set in Stone',(s,f,t)=>{const{ell,circ,box,U,h}=PFA,K='#1c140e';
  const ln=[99,99,99,26,20,14,8,2,-9,-9,-9,-9,99,99,99,99][f],turn=.2+[0,1,2,3,4,5,6,7,7,7,7,7,8,9,10,11][f]/12,crk=f===11,burst=f===12||f===13;
  const disc=circ(16,15,14.2);s.fill(disc,['#3c7a62'],{ol:0,flat:0});s.fill(circ(16,14,10.8),['#549a70'],{ol:0,flat:0});
  /* willow leaves hang from the top on both sides */
  for(const[x,n,o]of[[2,11,0],[5,15,2],[8,9,5],[24,10,1],[27,16,4],[30,11,3]]){const sw=Math.round(Math.sin(t*PFA.TAU+o));for(let j=0;j<n;j++){const X=x+(j>n*.55?sw:0);s.p(X,j,'#2f8a34');s.p(X+(j%2?1:-1),j,j%4<2?'#8ade5a':'#54b840');}s.p(x+sw,n,'#c8f078');}
  /* the double helix: two strands of bark, coloured rungs between */
  const WD=['#e8bc80','#b87c48','#7e4e2c','#4c2c1a'],RG=[['#ff7ab0','#5ad8e8'],['#ffd84a','#8ade5a'],['#5ad8e8','#ff7ab0'],['#8ade5a','#ffd84a']],P2=22;
  const st=y=>{const a=(y/P2+turn)*PFA.TAU;return[16+Math.cos(a)*6.6,Math.sin(a),16-Math.cos(a)*6.6,-Math.sin(a)];};
  for(let y=-1;y<20;y++){const q0=Math.floor(y+turn*P2+66);if(q0%2)continue;const[a,,b]=st(y),x0=Math.round(Math.min(a,b)),x1=Math.round(Math.max(a,b)),C=RG[(q0>>1)%4];if(x1-x0<4)continue;const md=(x0+x1)/2;for(let x=x0;x<=x1;x++){s.p(x,y,x<md?C[0]:C[1]);if(Math.abs(x-md)<.6)s.p(x,y,'#ffffff');}}
  for(const fr of[0,1])for(const w of[0,1]){const pts=[];for(let y=-2;y<=22;y+=.5){const q=st(y),z=q[w*2+1];if((z>=0)===!!fr)pts.push([q[w*2],y]);}
   if(pts.length)s.fill(BAU.tube(pts,1.3),WD,{ol:K,ix:(x,y)=>{let bx=0,bd=99;for(const[a,b]of pts){const d=Math.hypot(x-a,y-b);if(d<bd){bd=d;bx=a;}}const d=x-bx;return(d<-.5?0:d<.5?1:2)+(fr?0:1);}});}
  /* the apple in the roots */
  const ap=U(circ(13.2,23.6,4.4),circ(18.8,23.6,4.4),ell(16,25,5.9,5));s.fill(ap,['#ff9a8a','#f03a44','#c01c38','#7e1030'],{ol:K,ix:(x,y)=>{const d=(x-16)*.6+(y-23)*.6;return d<-4?0:d<1?1:d<4?2:3;}});
  s.p(11,21,'#ffffff');s.p(12,21,'#ffffff');s.p(11,22,'#ffffff');s.p(15,19,K);s.p(16,19,K);s.p(15,20,'#c01c38');s.p(16,20,'#c01c38');
  s.fill(ell(19.6,17.6,2.4,1.3),['#b8f06a','#5ab83a'],{ol:K,ix:(x,y)=>y<17.6?0:1});s.p(16,18,'#7e4e2c');
  /* roots: round the front and under */
  const root=(P,w)=>s.fill((x,y)=>{let d=9;if(y<15)return d;for(let i=1;i<P.length;i++)d=Math.min(d,PFA.seg(...P[i-1],...P[i],w)(x,y));return d;},WD,{ol:K,r:1.6});
  root([[8.4,18],[7,23],[10,27.4],[16,27.4],[22,24.6]],1.15);root([[23.6,18],[25.6,23.6],[23,29],[17,30.4],[10,30]],1.15);root([[7,24],[3,28],[2,31]],1);root([[25.4,25],[29,28],[30,31]],1);
  /* stone: everything below the line goes grey, a pale edge where it climbs */
  const bgs=new Set(['#3c7a62','#549a70']);
  for(const[k,c]of[...s.M]){const[x,y]=k.split(',').map(Number),e=ln+Math.round(h(x,7)*3-1);if(y<e||bgs.has(c))continue;const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),l=(v[0]*.4+v[1]*.45+v[2]*.15)/255;
   s.M.set(k,y<e+1?'#ffffff':c===K?'#2a2834':l>.72?'#e8e6ee':l>.52?'#c2becc':l>.36?'#9892a6':l>.2?'#6c667c':'#4a4558');}
  if(ln<2){for(const[x,y]of[[14,21],[13,22],[14,23],[13,24],[20,20],[21,21],[8,10],[24,6],[12,3]])if(s.g(x,y))s.p(x,y,'#4a4558');}
  if(crk){for(const P of[[[16,16],[14,20],[17,22],[13,26],[15,30]],[[17,22],[21,24],[23,22]],[[14,20],[9,22]],[[16,16],[20,11],[14,7],[18,2]]])for(let i=1;i<P.length;i++)s.line(...P[i-1],...P[i],'#fff6b0');}
  if(burst){const r=f===12?0:2;for(const[x,y,a,b]of[[5,20,-1,-1],[27,19,1,-1],[4,12,-1,0],[28,11,1,0],[9,5,-1,-1],[23,4,1,-1],[7,27,-1,1],[26,28,1,1]]){const X=x+a*r,Y=y+b*r+r;s.p(X,Y,'#e8e6ee');s.p(X+1,Y,'#9892a6');s.p(X,Y+1,'#6c667c');}}
 }),

 /* THE KRAKEN, A Bigger Boat: it rises behind a very small boat with a very small sailor; the swell runs, the arms curl, and it flushes red */
 ba_kraken:AVP('#0e3c4c',16,120,'A Bigger Boat',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D}=PFA,K='#120a24',T=PFA.TAU,mix=BAU.mix;
  const red=[0,0,0,0,0,0,0,0,.35,.8,1,1,.8,.35,0,0][f],up=[0,0,0,0,1,1,1,2,2,2,2,2,1,1,0,0][f],bob=Math.round(Math.sin(t*T)*1),tl=Math.sin(t*T);
  const PU=['#dca8f0','#a864d0','#7038a0','#451f70','#26103f'],RE=['#ffb890','#f0604a','#b82e3a','#741a34','#3a0c22'],SK=PU.map((c,i)=>red?mix(c,RE[i],red):c),CR=['#ffe8d0','#e8b8a8'];
  s.fill(circ(16,14,14.4),['#14566a'],{ol:0,flat:0});s.fill(circ(16,13,11.4),['#1f7484'],{ol:0,flat:0});
  /* arms behind: up out of the sea and curled over, suckers inside */
  const arm=(m,P,w)=>{const X=x=>m?32-x:x,C=[];for(let i=0;i<=40;i++){const u=i/40,n=P.length-1,j=Math.min(n-1,Math.floor(u*n)),v=u*n-j,g=q=>P[Math.max(0,Math.min(n,q))],cr=(a,b,c,d,z)=>.5*((2*b)+(-a+c)*z+(2*a-5*b+4*c-d)*z*z+(-a+3*b-3*c+d)*z*z*z);C.push([X(cr(g(j-1)[0],g(j)[0],g(j+1)[0],g(j+2)[0],v)),cr(g(j-1)[1],g(j)[1],g(j+1)[1],g(j+2)[1],v),w*(1-u*.62)]);}
   s.fill(BAU.tube(C),SK,{ol:K,ix:(x,y)=>{let k=C[0],bd=99;for(const c of C){const d=Math.hypot(x-c[0],y-c[1]);if(d<bd){bd=d;k=c;}}const d=(m?k[0]-x:x-k[0]);return d<-.5?1:d<.7?(m?3:2):3;}});
   for(let i=4;i<38;i+=5){const c=C[i],n=C[i+1],L=Math.hypot(n[0]-c[0],n[1]-c[1])||1,sg=m?-1:1,a=c[0]-(n[1]-c[1])/L*c[2]*.55*sg,b=c[1]+(n[0]-c[0])/L*c[2]*.55*sg;s.p(Math.floor(a),Math.floor(b),CR[i%2]);}};
  arm(0,[[6,28],[2.6,20],[3.4,12],[6.6,9+tl*.6],[8,12.4+tl],[5.8,13.6+tl*.6]],2.2);arm(1,[[6,28],[2.6,19],[3,11],[6,7.6-tl*.6],[8,10.4-tl],[6,12-tl*.6]],2.2);
  /* the head: a tall mantle, a heavy brow, gold eyes with level pupils */
  const hy=-up;
  s.fill(U(ell(16,8+hy,7.4,9.4),ell(16,16.4+hy,8.6,5.4),box(16,22,6.4,6)),SK,{ol:K,ix:(x,y)=>{const d=(x-16)*.6+(y-10-hy)*.34;return d<-4.2?0:d<-.6?1:d<3?2:d<5?3:4;}});
  for(const[x,y]of[[13,3],[18,5],[15,7],[20,9],[12,9]]){s.p(x,y+hy,SK[3]);s.p(x-1,y-1+hy,SK[0]);}
  const ey=15+hy,nar=red>.5;
  for(const m of[0,1]){const X=x=>m?31-x:x;s.fill(ell(m?21.4:10.6,ey+1,3.6,2.9),SK,{ol:K,ix:(x,y)=>y<ey?1:3});
   for(let i=8;i<13;i++)for(let j=0;j<3;j++)if(!((i===8||i===12)&&j===2))s.p(X(i),ey+j,nar?(j?'#ff9a2a':'#ffe066'):(j===0?'#fff08a':j===1?'#ffd02e':'#e09a18'));
   for(let i=9;i<12;i++)s.p(X(i),ey+1,K);s.p(m?19:9,ey,'#ffffff');
   for(let i=7;i<14;i++)s.p(X(i),ey-1+(i>11?1:0)-(i<8?-1:0)+(nar&&i>10?1:0),K);for(let i=8;i<14;i++)s.p(X(i),ey-2+(i>11?1:0)+(nar&&i>10?1:0),SK[1]);}
  /* the sea: a swell behind the boat */
  const wave=(y0,a,ph,C)=>{for(let x=0;x<32;x++){const y=Math.round(y0+Math.sin((x/16+ph)*T)*a);for(let j=y;j<32;j++)s.p(x,j,j===y?C[0]:j===y+1?C[1]:j<y+4?C[2]:C[3]);}};
  wave(22,1,t,['#c8f8f0','#4cc0c4','#1f8ca0','#176c86']);
  /* the boat and its sailor, a cherry in a cap */
  const bx=10,by=17+bob;
  s.grid(['....KKKK....','...KwwwwK...','...KnnnnnK..','...KrRrRK...','..KrwKrKwK..','..KrrrrrdK..','..KrrKKrdK..','KKKKddddKKKK','KooyyyyyyyoK','.KwwwwwwwwK.','.KbbbbbbbnK.','..KKKKKKKK..'],bx,by-1,{K,w:'#ffffff',n:'#2a4aa0',r:'#ff4a5c',R:'#ff8a90',d:'#b01c3c',o:'#ffd890',y:'#e8a050',b:'#e8303e'});
  wave(28,.8,-t+.3,['#e8fff8','#5ad0cc','#2496a8','#1b7890']);
  for(const o of[0,8,16,24]){const x=(o+f*2)%32;s.p(x,30,'#4cc0c4');s.p(x+1,30,'#4cc0c4');}
 }),

 /* THE SKY WHALE, Perfect Storm: the whale with its island on its back sails through black cloud; four clouds, rain, and one bolt that lights the lot */
 ba_whale:AVP('#33305e',16,120,'Perfect Storm',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D,h}=PFA,K='#120e2a',T=PFA.TAU,mix=BAU.mix;
  const bolt=f===9||f===11,gl=[0,0,0,0,0,0,0,0,0,1,.35,1,.5,.2,0,0][f],bob=Math.round(Math.sin(t*T)*1.2),fl=Math.sin(t*T+1);
  const B=(c,k=.5)=>gl?mix(c,'#d8e4ff',gl*k):c;
  s.fill(circ(16,16,14.8),[B('#4a4684')],{ol:0,flat:0});s.fill(circ(16,18,11.2),[B('#6a5ca0')],{ol:0,flat:0});
  /* rain, slanting, one loop */
  for(let i=0;i<16;i++){const x=(i*7+3)%34,y=((i*11+f*4)%64)/64*40-4;for(let j=0;j<3;j++)s.p(x-j*.5,y+j,j?'#8ab4e8':'#c8e4ff');}
  /* the whale, head to the left, flukes up on the right */
  const y=bob,BK=['#8ab8e0','#4a7cb8','#2c5090','#1c3468'].map(c=>B(c,.35)),BL=['#ffffff','#dce6f4','#a4b4d4'];
  const tail=U(seg(21,21.5+y,26.4,18+y,2.6),seg(26.4,18+y,28,13+y+fl*.5,1.5)),fk=U(rot2(25.4,11.4+y+fl,-.5),rot2(30,11.6+y+fl,.6));
  function rot2(a,b,q){return PFA.rot(ell(a,b,3.2,1.5),a,b,q);}
  s.fill(fk,BK,{ol:K,ix:(a,b)=>a<27?1:2});
  const body=U(ell(12.4,21+y,11.2,6.6),tail);
  s.fill(body,BK,{ol:K,ix:(a,b)=>{const d=(b-20-y)+(a-12)*.12;return d<-4.4?0:d<-.4?1:d<3.4?2:3;}});
  /* the pale throat with its pleats */
  const bel=I(ell(11,24.6+y,10.2,4.2),(a,b)=>22.6+y+(a-4)*.1-b);s.fill(I(bel,ell(12.4,21+y,11.2,6.6)),BL,{ol:0,ix:(a,b)=>((b-y|0)&1)?(a<12?1:2):a<14?0:1});
  s.line(1.6,22+y,9,23+y,K);s.line(9,23+y,11,22+y,K);
  /* eye, scars, flipper */
  const ey=19+y;s.grid(f===4||f===5?['....','KKKK','.bb.']:['.KK.','KwKK','KKKK','.bb.'],8,ey-1,{K,w:gl>.3?'#8affea':'#ffffff',b:BK[0]});
  for(const[a,b]of[[14,17],[15,18],[16,18],[17,16],[18,17]])s.p(a,b+y,gl>.3?'#8affea':BK[0]);
  s.fill(PFA.rot(ell(15,28+y,2,4.2),15,25+y,-.6+fl*.18),BK,{ol:K,ix:(a,b)=>a<14.6?1:2});
  /* the island: turf, a wind-bent pine, a little red shrine */
  s.fill(I(ell(13,15.4+y,6.6,3),box(13,14+y,7,2)),['#a8e85a','#5ab83e','#2f7a34'],{ol:K,ix:(a,b)=>b<14+y?0:b<15.2+y?1:2});
  s.line(16,12+y,17,8+y,K);s.line(15,12+y,16,8+y,'#a06a3c');
  const sw=Math.round(Math.sin(t*T*2)*.6);s.fill(U(ell(17+sw,8+y,3.4,1.3),ell(18.4+sw,5.8+y,2.6,1.2)),['#8ade5a','#3a9a48','#1f6a3c'],{ol:K,ix:(a,b)=>b<6.4+y?(a<18?0:1):b<8+y?1:2});
  s.grid(['K..K..K','KRRRRRK','.KrrrK.','KRRRRRK','.KyKyK.','.KyKyK.'],7,7+y,{K,R:'#ff5a4a',r:'#c02a3a',y:gl>.3?'#ffffff':'#ffe066'});
  /* the bolts: one on each side of him */
  if(bolt){const P=f===9?[[4,7],[2,11],[5,11],[3,17]]:[[25,7],[22,11],[25,11],[22,17]];for(const o of[-1,1,0])for(let i=1;i<P.length;i++)s.line(P[i-1][0]+o,P[i-1][1],P[i][0]+o,P[i][1],o?'#ffd84a':'#ffffff');s.twk(...P[3],3,'#ffffff','#fff6b0');}
  /* four storm clouds */
  const CL=['#b8b4dc','#8480b4','#5a568e','#3c3870'].map(c=>B(c,.6)),dr=Math.sin(t*T)*.8;
  const cloud=(x,yy,k)=>s.fill(U(circ(x-3*k,yy+.6,2.1*k),circ(x,yy-.8*k,2.9*k),circ(x+3.2*k,yy+.4,2.3*k),box(x,yy+1.3*k,4.6*k,1.1*k,1)),CL,{ol:K,ix:(a,b)=>{const d=(b-yy)+(a-x)*.3;return d<-2*k?0:d<-.2?1:d<1.3*k?2:3;}});
  cloud(5+dr,3.6,1);cloud(26.4-dr,4,1.05);cloud(15.6-dr*.6,2,.8);cloud(26+dr,27.6,1);
 }),

 /* THE PORTRAIT, Primary School: somebody small has been at the Duchess; a red hand, a blue one and a yellow one go on her canvas and she can only look at them, then her paint runs and it is clean again */
 ba_paint:AVP('#4a2a26',16,120,'Primary School',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D}=PFA,K='#1c0f14';
  const n=[3,3,0,0,1,1,1,2,2,2,3,3,3,3,3,3][f],hit=f===4||f===7||f===10,wash=f===2,anger=f>9||f<2,lk=n===0?0:n===1?-1:n===2?1:0,bl=f===13;
  /* the canvas: dark green drape and umber */
  s.fill(box(16,16,12.4,12.4),['#5a4030','#3a2a22','#23402f','#183024'],{ol:0,ix:(x,y)=>x-y>4?((x+y*.4|0)%4<2?2:3):x+y<24?0:1});
  /* gown, ruff */
  const VL=['#ff7a7a','#d8303e','#9a1a30','#5e0f22'];
  s.fill(I(ell(16,32,11.6,8.6),box(16,24,12.4,4.6)),VL,{ol:K,ix:(x,y)=>x<8?0:x<15?1:x<22?2:3});
  s.fill(I(box(16,26,2.6,3),box(16,24,12,4.6)),['#ffe066','#e0a020'],{ol:K,ix:x=>x<16?0:1});
  s.fill(ell(16,22.4,8.2,2.9),['#ffffff','#e4e0ec','#b8b0c8'],{ol:K,ix:(x,y)=>((x*1.3|0)%2?0:1)+(y>23.4?1:0)});
  /* hair, face */
  s.fill(U(circ(10.2,13,2.7),circ(21.8,13,2.7),ell(16,9.4,6.2,4.6)),['#7a4a4e','#4e2a34','#301822'],{ol:K,r:2});
  s.fill(U(ell(16,13.4,4.9,5.6),ell(16,16,3.8,4)),['#fff0e0','#ffd8c0','#eab09a','#c0806e'],{ol:K,ix:(x,y)=>{const d=(x-16)*.8+(y-13)*.2;return d<-2?0:d<2?1:d<3.6?2:3;}});
  s.fill(I(ell(16,10,6.4,5.4),box(16,7,6.4,2.4)),['#7a3a5a','#52264a','#341634'],{ol:K,ix:(x,y)=>x<13?0:x<19?1:2});for(let x=10;x<23;x+=2)s.p(x,9,'#fff4d0');s.p(16,6,'#ffe066');s.p(15,6,'#ffe066');
  /* her eyes find each new hand; the brows climb, then come down hard */
  for(const x of[12,17]){const o=x>16;if(bl){s.line(x,13,x+2,13,K);}else{s.p(x,13,'#ffffff');s.p(x+1,13,'#ffffff');s.p(x+2,13,'#ffffff');s.p(x+1+lk,13,'#3a2a5a');s.p(x+1+lk,14,'#3a2a5a');s.p(x,12,K);s.p(x+1,12,K);s.p(x+2,12,K);if(!lk){s.p(x,14,'#eab09a');s.p(x+2,14,'#eab09a');}}
   if(anger){s.p(o?x:x+2,11,K);s.p(x+1,11,K);s.p(o?x+2:x,10,K);}else{s.p(x,10,K);s.p(x+1,10,K);s.p(x+2,10,K);}}
  s.p(15,15,'#eab09a');s.p(16,15,'#c0806e');s.p(16,16,'#c0806e');s.p(11,15,'#ff9a9a');s.p(20,15,'#f08484');
  if(anger)s.grid(['.rrr.','rKKKr','K...K'],13.6,17,{r:'#c42a3e',K});else if(hit||n)s.grid(['.rr.','rKKr','.rr.'],14,17,{r:'#d8303e',K});else s.grid(['.rr.','RRRR'],14,18,{r:'#e84a56',R:'#a3202c'});
  /* the hands, in the three primaries */
  const HD=(x,y,C,m)=>['.a.a.a.','.a.a.a.','.abaaba','aababba','.aaaaab','.abaab.','..aab..'].forEach((r,j)=>{for(let i=0;i<7;i++){const q=r[m?6-i:i];if(q!=='.')s.p(x+i,y+j,q==='a'?C[0]:C[1]);}});
  const HS=[[4,5,['#ff3a3a','#c4182c'],0],[21,4,['#3a86ff','#1a56c8'],1],[20,18,['#ffe02e','#e0a408'],0]];
  for(let i=0;i<(wash?3:n);i++){const[x,y,C,m]=HS[i],w=!wash&&(i===n-1&&hit);if(wash){for(let k=0;k<7;k+=2)for(let j=0;j<5;j++)s.p(x+k,y+4+j+(k%3),C[j>2?1:0]);continue;}HD(x,y,C,m);for(const[k,l]of[[1,3],[4,2]]){const L=Math.min(l,(f+16-[4,7,10][i])%16-1);for(let j=0;j<L;j++)s.p(x+k+(m?1:0),y+7+j-(k===1?1:0),C[j===L-1?0:1]);}
   if(w)for(const[a,b]of[[-1,1],[7,0],[8,5],[-1,6],[3,-1],[5,8]])s.p(x+a,y+b,C[0]);}
  /* the gilt frame */
  const G=['#fff6c8','#ffd84a','#e09a20','#8a5410'];for(let i=0;i<32;i++)for(let j=0;j<32;j++){const e=Math.min(i,j,31-i,31-j);if(e>3)continue;const lt=(j===e||i===e)&&i+j<31;s.p(i,j,e===0||e===3?K:e===1?(lt?G[(i+j)%5===2?0:1]:G[2]):((i+j*3)%4===0?G[lt?0:1]:lt?G[2]:G[3]));}
  for(const[x,y]of[[0,0],[27,0],[0,27],[27,27]])s.grid(['KKKKK','KabbK','KbacK','KbccK','KKKKK'],x,y,{K,a:G[0],b:G[1],c:G[2]});
  const g=f*5-14;for(let i=0;i<32;i++)for(let j=0;j<32;j++)if(Math.min(i,j,31-i,31-j)<3&&s.g(i,j)!==K&&(i+j-g>>1)===2)s.p(i,j,'#ffffff');
 }),

 /* THE MASKS, Laugh Till You Cry: one face, half Comedy in red, half Tragedy in blue; her side shakes with laughter, the other side streams tears */
 ba_masks:AVP('#321a56',16,120,'Laugh Till You Cry',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D,h}=PFA,K='#160c26',T=PFA.TAU;
  const hop=[0,-1,0,-1,0,-1,0,0,0,-1,0,-1,0,0,0,0][f],sob=[0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0][f],sq=hop<0;
  /* the stage: a purple curtain in a gold light */
  for(let y=0;y<32;y++)for(let x=0;x<32;x++)if(Math.hypot(x+.5-16,y+.5-16)<15.2)s.p(x,y,['#5a3490','#4a2a7c','#3e2268','#4a2a7c'][(x>>1)%4]);
  const half=(m,oy,fn)=>{const o=PFA.S(32);fn(o);for(const[k,c]of o.M){const[x,y]=k.split(',').map(Number);if(m?x>15:x<16)s.p(x,y+oy,c);}};
  const face=U(ell(16,15,9.2,9.6),ell(16,20,7,8.4));
  /* left: Comedy, auburn curls, gold trim */
  half(0,hop,o=>{
   o.fill(U(circ(6.4,8.4,3.6),circ(10.4,4.8,3.6),circ(15.4,3.8,3.4),circ(4.8,13.6,3),circ(5,18.6,2.7),circ(6.4,23,2.3)),['#ffb060','#d87430','#a04a20','#6a2c18'],{ol:K,r:2.4});
   for(const[x,y]of[[5,8],[6,9],[9,4],[10,5],[4,13],[5,14],[4,18],[14,3]])o.p(x,y,'#7c3a1c');
   o.fill(face,['#ff8a7a','#f23a44','#c41f3a','#8a1230'],{ol:'#ffd84a',ix:(x,y)=>{const d=(x-16)*.6+(y-14)*.5;return d<-6?0:d<1?1:2;}});
   for(const[x,y]of[[10,6],[13,5],[8,9]])o.p(x,y,'#ffd84a');
   if(sq)o.grid(['.KKK..','K...K.'],8,12,{K});else o.grid(['.KKKK.','KKwwKK','KKwwK.','.KKK..'],8,11,{K,w:'#ffffff'});
   o.grid(['...KK','.KKK.','KK...'],8,8,{K});
   o.grid(sq?['KK.......','KwKKKKKKK','KwwKwwKww','KKwKwwKww','.KRRRRRRR','.KKRrrrrr','..KKRrrrr','....KKKKK']:['KK.......','KwKKKKKKK','KwwKwwKww','.KKKwwKww','..KRRrrrr','...KKKKKK'],7,17,{K,w:'#fffbe8',r:'#ff9ab0',R:'#6a0c24'});
   o.p(8,16,'#ffb0a0');o.p(9,16,'#ffb0a0');o.p(9,15,'#ffb0a0');});
  /* right: Tragedy, dark straight hair, silver trim, tears */
  half(1,sob,o=>{
   o.fill(U(ell(17,8.6,10.4,7.4),box(25.4,16,2.6,9.4,1.6)),['#7a8ae0','#46509a','#2c3270','#1c1e4a'],{ol:K,ix:(x,y)=>{const q=Math.floor(x*1.1);return y>24?3:q%4===0?0:q%2?1:2;}});
   o.fill(face,['#a0dcff','#4a9cf8','#2a68d0','#1a3e94'],{ol:'#e4e8f4',ix:(x,y)=>{const d=(x-16)*.6+(y-14)*.5;return d<1.4?0:d<5?1:2;}});
   o.grid(['KK....','.KKK..','...KK.'],18,8,{K});
   o.grid(['.KKKK.','KKKKKK','KwwKKK','.KKKK.'],18,11,{K,w:'#ffffff'});
   o.grid(['KKKK....','KKKKKK..','ppKKKKK.','PpK..KK.','KK....K.'],16,20,{K,p:'#ff8ab0',P:'#d8507c'});});
  /* the seam and the crack of gold down it */
  for(let y=5;y<29;y++)if(face(16,y+.5)<0){s.p(15,y+0,s.g(15,y)===K?K:'#8a1230');}
  /* tears: two streams down the blue cheek, one great drop on its way */
  for(const[x,o]of[[19,0],[22,6]]){for(let y=15;y<26;y++){const v=((y-15+32-f*2+o)%8+8)%8;if(face(x+.5,y+.5)<-.4&&!(y>18&&x<21&&y<22))s.p(x,y+sob,v<2?'#ffffff':v<5?'#c8f0ff':'#8ad4ff');}}
  for(const o of[0,8]){const u=((f+o)%16)/16,y=26+u*7;if(u<.7){s.p(22,y,'#ffffff');s.p(22,y+1,'#8ad4ff');s.p(23,y+1,'#c8f0ff');}}
  /* ha: gold flecks off the laughing side */
  if(sq)for(const[x,y]of[[1,12],[2,20],[3,4]])s.p(x,y,'#ffe066');
 }),

 /* THE NEGATIVE, Monkey See, Monkey Do: the lyrebird face on, cut down the middle: pale at night on one side, his own brown negative on the other. One wing tosses a rock, and the other copies it a beat later */
 ba_neg:AVP('#10202e',16,120,'Monkey See, Monkey Do',(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D}=PFA,K='#0a1424',T=PFA.TAU;
  /* the left half of him; q = where this side is in the act */
  const side=q=>{const o=PFA.S(16,32),up=[0,0,1,-3,-6,-8,-8,-6,-3,1,0,0,0,0,0,0][q],wg=q===2||q===9||q===10?1:q>2&&q<5?-1:0,look=q>2&&q<9,blk=q===14;
   for(let y=0;y<32;y++)for(let x=0;x<16;x++)o.p(x,y,x===2||x===3||x===11?'#1e4056':'#142c40');
   /* silver threads fanned over his head */
   for(const[x0,x1,y1]of[[15,15,0],[14,12.6,1],[13,10.4,3]])for(let i=0;i<=14;i++){const u=i/14;o.p(x0+(x1-x0)*u*u-.3,14-(14-y1)*u,i%4===3?'#7ab4dc':'#e8fbff');}
   /* the great lyre feather */
   const sw=Math.sin(t*T)*.5,P=[[12.4,23],[7.4,19.4],[5.8,14.4],[7.4,9],[8.2,5],[6,2.2],[2.6,2.6]],C=[];for(let i=0;i<=48;i++){const u=i/48*(P.length-1),j=Math.min(P.length-2,Math.floor(u)),v=u-j,g=k=>P[Math.max(0,Math.min(P.length-1,k))],cr=k=>{const a=g(j-1)[k],b=g(j)[k],c=g(j+1)[k],d=g(j+2)[k];return .5*(2*b+(c-a)*v+(2*a-5*b+4*c-d)*v*v+(3*b-a-3*c+d)*v*v*v);};C.push([cr(0)+sw*i/48,cr(1),1.7]);}
   o.fill(BAU.tube(C),['#ffffff','#a8d8fa','#4a80cc'],{ol:K,ix:(x,y)=>{let bx=0,bd=99;for(const[a,b]of C){const d=Math.hypot(x-a,y-b);if(d<bd){bd=d;bx=a;}}return x>bx+.3&&y>5?((y|0)%3===0?2:0):1;}});
   o.fill(circ(2.8+sw,3.4,1.5),['#4a80cc','#2c4a8a'],{ol:K,ix:(x,y)=>y<3.4?0:1});
   /* body and barred wing, the arm of it out under the rock */
   o.fill(ell(16,25,5.4,5.8),['#ffffff','#d6ecfc','#a4cae8'],{ol:K,ix:(x,y)=>y<23.4?0:y<28?1:2});
   o.fill(PFA.rot(ell(8.4,26+wg,4.4,2.2),12,26,.1),['#8ac0f0','#4a80cc','#2c4a8a'],{ol:K,ix:(x,y)=>(x|0)%3===0?2:y<25.6+wg?0:1});
   for(let y=29;y<32;y++)o.p(13,y,'#ffb070');o.p(12,31,'#ffb070');o.p(11,31,'#ffb070');o.p(14,31,'#ffb070');
   /* head: a crest, a cyan eye under a hard brow, the beak on the cut */
   const y0=12+(q===10||q===13?1:0);
   o.grid(['.....KKK','...KKwww','..Kwwwww','.KwKKKKw','.KwKwEKw','.KwKEEKO','.KbbKKwO','..KbbbOO','...KKboo','.....KKK'],8,y0,{K,w:'#ffffff',b:'#a4cae8',E:'#2adcd0',O:'#ffb050',o:'#d07838'});
   if(look){o.p(12,y0+4,'#2adcd0');o.p(13,y0+4,'#ffffff');}if(blk||q===10){for(let a=11;a<15;a++){o.p(a,y0+3,'#ffffff');o.p(a,y0+4,'#d6ecfc');o.p(a,y0+5,K);o.p(a,y0+6,'#d6ecfc');}}
   o.p(13,y0-1,'#d6ecfc');o.p(14,y0-2,'#ffffff');o.p(12,y0,'#d6ecfc');
   /* the rock */
   const rx=5.4,ry=21.6+up;o.fill(U(ell(rx,ry,3.6,2.9),ell(rx+1,ry+.6,3.2,2.4)),['#f0eaf8','#b4acc4','#7c7490','#4c465c'],{ol:K,ix:(a,b)=>{const d=(a-rx)*.7+(b-ry);return d<-2?0:d<.2?1:d<2?2:3;}});o.p(rx,ry,'#5c566c');o.p(rx+1,ry+1,'#5c566c');
   if(q===9)for(const[a,b]of[[1,19],[10,19],[1,25]])o.p(a,b,'#ffffff');
   return o;};
  const A=side(f),B=side((f+12)%16),inv=c=>'#'+[1,3,5].map(i=>(255-parseInt(c.slice(i,i+2),16)).toString(16).padStart(2,'0')).join(''),W={'#ffffff':'#8a5226','#e8fbff':'#8a5c34','#d6ecfc':'#a86e38','#a8d8fa':'#b87c3e','#a4cae8':'#6a3c1c','#4a80cc':'#d8a050','#7ab4dc':'#b88850','#8ac0f0':'#a86a30','#2c4a8a':'#f0cc88','#ffb050':'#4a4454','#d07838':'#322c3c','#ffb070':'#4a4454','#2adcd0':'#ff3a30'};W[K]='#1c0c08';
  for(const[k,c]of A.M){const[x,y]=k.split(',').map(Number);s.p(x,y,c);}
  for(const[k,c]of B.M){const[x,y]=k.split(',').map(Number);s.p(31-x,y,W[c]||inv(c));}
 }),

 /* THE MAESTRO, Note Perfect: four beats a loop; on each one the horn swells, the baton comes down, the next lamp lights and a gold note jumps out */
 ba_beat:AVP('#221444',16,120,'Note Perfect',(s,f,t)=>{const{ell,circ,box,poly,seg,rot,U,I,D}=PFA,K='#140a1e',T=PFA.TAU,mix=BAU.mix;
  const bt=((f+1)>>2)%4,k=(f+1)&3,pop=[1,.5,0,0][k],cx=14,cy=13.4;
  s.fill(circ(16,15.4,15),['#30205c'],{ol:0,flat:0});for(let y=0;y<30;y++)for(let x=0;x<32;x++)if((x+y)%8===0&&(x-y+64)%8===0&&s.g(x,y)==='#30205c')s.p(x,y,'#46307c');
  /* the horn: twelve petals, brass and lacquer, a bright rim */
  const R=10.6+pop*.7,pet=(x,y)=>{const a=Math.atan2(y-cy,x-cx),d=Math.hypot(x-cx,y-cy);return d-R-Math.abs(Math.cos(a*5))*.9;},GO=['#fff2b0','#ffd048','#d8941c','#8a5210'],RD=['#ff9a5a','#f0502c','#b42420','#641420'];
  s.fill(pet,GO,{ol:K,ix:(x,y)=>null});
  for(const[x,y]of s.cells(pet)){const dx=x+.5-cx,dy=y+.5-cy,a=(Math.atan2(dy,dx)/T+1)%1,d=Math.hypot(dx,dy),n=Math.floor(a*10+.5)%10,e=((a*10+.5)%1),lt=(-dx-dy)/R,C=n%2?RD:GO,ed=-pet(x+.5,y+.5)<1.1;s.p(x,y,ed?(lt>.2?'#fff2b0':lt>-.7?'#ffd048':'#d8941c'):e<.12||e>.93?(n%2?'#641420':'#8a5210'):C[Math.max(0,Math.min(3,(lt>1.05?0:lt>-.25?1:2)+(d<7?1:0)-(pop>.6&&d>7?1:0)))]);}
  /* the throat with its ring of ivory keys, and what lives in it */
  s.fill(circ(cx,cy,6),['#fff8e4'],{ol:K,flat:0});for(const[x,y]of s.cells(circ(cx,cy,6))){const a=Math.atan2(y+.5-cy,x+.5-cx);if(Math.floor((a/T+1)*22)%2)s.p(x,y,'#6a5a6a');}
  s.fill(circ(cx,cy,4.5),['#3a0f24','#1c0812'],{ol:K,ix:(x,y)=>y>cy+1.6?0:1});
  const ey=Math.round(cy)-1;for(const x of[11,15])if(k===0)s.grid(['.y.','y.y'],x-(x<13?0:0),ey,{y:'#ffe066'});else{s.p(x,ey,'#fffbe0');s.p(x+1,ey,'#ffe066');s.p(x,ey+1,'#ffe066');s.p(x+1,ey+1,'#ff9a2a');}
  if(k<2)s.grid(['oooo','.oo.'],12,ey+3,{o:'#ff7a2a'});else s.grid(['oooo'],12,ey+3,{o:'#c2461e'});
  /* the walnut case and its four lamps */
  s.fill(box(14.5,28,12.4,2.9,.6),['#c0703c','#8a4424','#5a2818'],{ol:K,ix:(x,y)=>y<26.2?0:y<30?1:2});for(let x=3;x<27;x++)s.p(x,25,'#ffd048');
  for(let i=0;i<4;i++){const x=3+i*5,on=i===bt,C=on?['#ffffff','#fff08a','#ffb02a']:i<bt?['#ffd048','#d8941c','#a86a14']:['#8a6a5a','#5e4238','#432c28'];s.grid(['.KKK.','KabbK','KbbcK','KbccK','.KKK.'],x-1,26,{K,a:C[0],b:C[1],c:C[2]});if(on&&k<2)for(const[a,b]of[[-2,28],[4,28],[1,25]])s.p(x+a,b,'#fff6b0');}
  /* the white glove with the baton */
  const up=[2,0,-1,-1][k],gx=23,gy=18+up,an=[-.12,.06,.2,.12][k];
  s.fill(rot(seg(gx+1.5,gy+1,gx-1.6,gy-7,.5),gx+3,gy+3,an),['#fff2d0'],{ol:K,flat:0});
  s.grid(['...KKKK...','..KwwwwK..','.KKwwwwsK.','KwwKwwwwsK','KwwKKKKwsK','.KKwwwwKsK','.KwKKKKwsK','.KKwwwwKsK','..KKKKKssK','...KwwwsK.','..KsssssdK','..KKKKKKKK'],gx-1,gy-1,{K,w:'#ffffff',s:'#c8c4e0',d:'#8a84b0'});
  /* the note: jumps out of the horn, bigger, up and away */
  const N=[0,0,['..KKKKKKKK','..KlyyyyyK','..KyyyyyyK','..KyKKKKyK','..KyK..KyK','KKKyK.KKyK','KlyyKKlyyK','KyyoKKyyoK','.KKK..KKK.']];
  const P={K,y:'#ffd43b',l:'#fffbd0',o:'#e09600'};
  if(k)s.grid(N[2],22,[3,1,0][k-1],k===3?{...P,y:'#ffe88a',l:'#ffffff',o:'#ffc62e'}:P);
  if(k===0)for(const[a,b,c,d]of[[24,6,26,4],[26,10,29,9],[21,3,22,1]])s.line(a,b,c,d,'#fff0a0');
  if(k===1){for(const[a,b]of[[19,4],[20,2]])s.p(a,b,'#ffffff');s.twk(30,13,2,'#ffffff','#fff0a0');}if(k===2)for(const[x,y]of[[19,2],[19,9],[31,12]])s.p(x,y,'#fff0a0');
 }),

 /* SLIME MOULD, Slime Doesn't Pay: the stump with its slime behind bars, both hands on them, eyes going side to side; a glob creeps down the bars and drips away */
 ba_slime:AVP('#7c8a90',16,120,"Slime Doesn't Pay",(s,f,t)=>{const{ell,circ,box,poly,seg,U,I,D,h}=PFA,K='#1c140c',T=PFA.TAU;
  const lk=[0,0,-1,-1,-1,-1,0,0,1,1,1,1,0,0,0,0][f],bl=f===13,sh=f===14?1:f===15?-1:0;
  /* the cell: pale bricks */
  for(let y=0;y<32;y++)for(let x=0;x<32;x++){const r=y>>2,o=(r&1)*4;s.p(x,y,(y&3)===3||((x+o)&7)===7?'#66747c':r%3===0&&((x+o)>>3)%3===1?'#8e9ca2':'#84929a');}
  /* the stump: wide as the cell, bark in long plates, a cut top */
  const X=16+sh,WD=['#c89462','#9a663e','#704530','#4a2c1e'];
  s.fill(U(box(X,18,10.4,11,2.4),ell(X,29,13,5)),WD,{ol:K,ix:(x,y)=>{const q=Math.floor((x+Math.sin(y*.5)*.5)*.8),d=(x-X)*.4+(y-16)*.06;return Math.min(3,(q%3===0?1:0)+(d<-2.6?0:d<1.8?1:2));}});
  /* the slime: a thick yellow cap over his head, running down in fingers, orange buds on it */
  const SL=['#fffcc0','#ffe838','#f0b818','#a87010'],Y=6,fl=[[6.4,18,1.5],[10.4,10.6,1.3],[14.6,13,1.2],[18.4,10.4,1.1],[21.8,11.4,1.4],[25.6,20,1.5]].map(([x,y,w],i)=>{const q=y+Math.sin(t*T+i*2)*1.1;return U(seg(x+sh,Y,x+sh,q,w*.8),circ(x+sh,q,w+.35));}),cap=U(ell(X,Y+1,11.6,4),circ(X-6.4,5,3),circ(X+.6,4.4,3.4),circ(X+7,5.6,2.8),...fl);
  s.fill(cap,SL,{ol:K,ix:(x,y)=>{const e=-cap(x,y),l=cap(x-1.1,y-1.1)>0;return l?0:cap(x+1.1,y+.6)>0?2:PFA.h((x|0)>>1,(y|0)>>1)<.16?2:1;}});
  for(const[x,y,w,h]of[[11,6,2,2],[17,8,3,1],[20,5,2,1],[14,9,1,2],[7,8,1,3],[24,9,2,2]])for(let i=0;i<w;i++)for(let j=0;j<h;j++)s.p(x+i+sh,y+j,j===h-1&&h>1?'#f0b818':'#b88414');for(const[x,y]of[[12,9],[19,10],[15,7]]){s.p(x+sh,y,'#f0b818');}
  for(const[x,y]of[[9,4],[16,3],[22,5]]){s.p(x+sh,y,'#ffffff');s.p(x+1+sh,y,'#fffcc0');}
  for(const[x,y]of[[12,1],[19,0],[25,2]])s.grid(['.KK.','KoOK','KOrK'],x-1+sh,y,{K,o:'#ffd0a0',O:'#ff8a3a',r:'#c8501c'});
  s.fill(U(ell(X-9,30,4,2.6),ell(X+8,30.4,5,2.2)),SL,{ol:K,ix:(x,y)=>y<29?0:1});
  /* eyes: green slits in dark hollows, a brow of bark, crooked teeth */
  for(const m of[0,1]){const x=(m?18:9)+sh;s.fill(ell(x+2.5,17,3.1,2.8),['#1c0f0a'],{ol:0,flat:0});if(bl)s.line(x+1,17,x+4,17,'#8ab42a');else{s.grid(['.ggg.','gyyyg','gyyyg','.ggg.'],x,15,{g:'#7ac81e',y:'#dcff5a'});for(let j=0;j<4;j++)s.p(x+2+lk,15+j,K);if(lk<1)s.p(x+3,16,'#ffffff');else s.p(x+1,16,'#ffffff');}
   for(let i=0;i<6;i++)s.p(x+i,(m?13+(i>2?0:1):13+(i>2?1:0))+0,WD[0]),s.p(x+i,(m?14+(i>2?0:1):14+(i>2?1:0)),K);}
  s.grid(['KKKKKKKKKKKK','KwKwwKwKwwKw','KKwKKwKwKKwK','.KKKKKKKKKK.'],X-6,21,{K,w:'#f0e0b4'});
  /* the bars: four up, one across */
  for(const x of[1,7,23,29])for(let y=0;y<32;y++){s.p(x,y,'#f4f8fc');s.p(x+1,y,'#96a4b4');s.p(x+2,y,'#20242c');}
  for(let x=0;x<32;x++){s.p(x,28,'#20242c');s.p(x,29,'#e4ecf4');s.p(x,30,'#8492a2');s.p(x,31,'#20242c');}for(const x of[1,7,23,29])s.p(x,29,'#ffffff');
  /* his hands round the bars */
  for(const m of[0,1]){const x=m?21:5,y=24;s.grid(['.KKKK.','KaabbK','KKKKKK','KabbcK','KKKKKK','KabbcK','.KKKK.'],x,y-2,{K,a:SL[0],b:SL[1],c:SL[2]});}
  /* a glob creeps down a bar, hangs and drops */
  const g=f<11?2+f*1.5:19+(f-11)*3.6,x=29,r=f<11?1.7:1.3;if(g<30){s.fill(U(ell(x+.8,g,r+.4,r+.5),f<11?seg(x+.8,-1,x+.8,g,.8):()=>9),SL,{ol:K,r:1.6});s.p(x,g-1,'#ffffff');}
 }),
};
Object.assign(AVD,BAP);
/* ---- the starting jars, won on Ripeness 8 ---- */
const AVR8=(s,f,F,P=[[2,2],[29,29]])=>{const a=Math.floor(f/F*8)%8,b=(a+4)%8,v=k=>k===0?2:k===1?3:k===2?1:0;s.twk(P[0][0],P[0][1],v(a),'#ffffff','#ffc61a');s.twk(P[1][0],P[1][1],v(b),'#ffffff','#ffc61a');}; /* P: the two corners, where the art needs the usual ones */
Object.assign(AVD,{
 /* Classic Jar: the cherry pair in a little gold crown, bobbing in turn, the crown's gem glinting */
 r8_classic:AVP('#ffc2d1',8,140,'Cherry Royalty',(s,f,t)=>{const{circ,seg,ell,poly,U,R}=PFA,K=PFA.K,bl=[0,1,1,0,0,0,0,0][f],br=[0,0,0,0,0,1,1,0][f];
  s.fill(seg(10.5,15+bl,15.4,7,.75),R.green.slice(1),{r:1});s.fill(seg(21.5,15+br,16.6,7,.75),R.green.slice(1),{r:1});
  s.fill(PFA.rot(ell(21,6.6,4.4,1.8),21,6.6,-.35),R.green,{r:1.5});s.line(18,7.5,23,5.5,'#38862a');
  for(const[x,y]of[[10.5,21.5+bl],[21.5,21.5+br]]){s.fill(circ(x,y,6.2),R.red,{sph:[x,y,6.2]});s.p(x-3,y-3,'#ffffff');s.p(x-2,y-3,'#ffffff');s.p(x-3,y-2,'#ffb3b8');}
  s.fill(poly([[12,7],[20,7],[21,1.5],[18.5,4],[16,0.5],[13.5,4],[11,1.5]]),R.gold,{r:1.5});s.line(12,6,20,6,'#e09600');
  s.p(16,4,f%4===1?'#ffffff':'#e63946');s.p(16,3,'#ff5a64');if(f%4===1)s.twk(16,3,2,'#ffffff','#ffe066');
  AVR8(s,f,8);}),

 /* Tool Kit: a wrench crossed over a hammer in front of a turning gear, a glint running down the tools */
 r8_kit:AVP('#3d4a66',8,120,'Master Mechanic',(s,f,t)=>{const{circ,box,seg,rot,U,D,R}=PFA,K=PFA.K,ga=t*PFA.TAU/8;
  const teeth=[];for(let i=0;i<8;i++){const a=ga+i*PFA.TAU/8;teeth.push(rot(box(16+Math.cos(a)*10.2,16+Math.sin(a)*10.2,2,1.8,.4),16+Math.cos(a)*10.2,16+Math.sin(a)*10.2,a));}
  s.fill(D(U(circ(16,16,9.4),...teeth),circ(16,16,3)),['#8f96a8','#6b7286','#535a6e','#3a4052','#262a38'],{r:3});
  for(let i=0;i<4;i++){const a=ga+i*PFA.TAU/4+.4;s.fill(circ(16+Math.cos(a)*6.4,16+Math.sin(a)*6.4,1.4),['#2c3040'],{ol:0,flat:0});}
  const H=U(seg(26,27,8.5,9.5,1.3)),HH=rot(box(8,9,5.2,2.4,.6),8,9,-PFA.TAU/8);
  const C1=s.fill(H,R.wood,{r:2}),C2=s.fill(HH,R.stone,{r:2});
  const Wr=D(U(seg(7,25,21.5,10.5,1.5),circ(23.5,8.5,3.8),circ(7,25,2.4)),U(rot(box(25.5,6.5,1.4,2.6),25.5,6.5,PFA.TAU/8),circ(7,25,1)));
  const C3=s.fill(Wr,R.silver,{r:2});
  const g=Math.round(t*48)-8;for(const[x,y]of[...C1,...C2,...C3])if(x+y===g+24||x+y===g+25)s.p(x,y,'#ffffff');
  AVR8(s,f,8);}),

 /* Crate Jar: a wooden crate rattles, its lid pops up on a glow and two eyes peek out, then it slams shut */
 r8_bare:AVP('#2f6b4a',10,120,'Crate Diver',(s,f,t)=>{const{box,seg,circ,poly,U,I,R}=PFA,K=PFA.K,lift=[0,0,-1,-3,-4,-4,-3,-1,0,0][f],jx=f===1?1:f===8?-1:0;
  s.fill(PFA.ell(16,30,12,1.6),['#225238'],{ol:0,flat:0});
  if(lift<=-2){for(let k=0;k<5;k++){const x0=9+k*3.5;for(let y=1;y<12+lift;y++)if((y+k+f)%3!==0)s.p(x0+(y*(k-2))/7,y,'#9fe0b0');}}
  s.fill(box(16+jx,21,10.5,8.2,.6),R.wood,{r:2});
  for(const y of[17,21,25])s.line(6+jx,y,26+jx,y,'#6e4420');
  s.fill(I(seg(7+jx,28,25+jx,14,1.4),box(16+jx,21,10,7.6)),['#f6d7a6','#e0a868','#c48a52'],{ol:'#6e4420',r:1});
  if(lift<0){s.fill(box(16+jx,13.5+lift/2,10.5,-lift/2+.5),['#1a1008'],{ol:0,flat:0});if(lift<=-3){s.p(13,12,'#ffe066');s.p(14,12,'#ffe066');s.p(18,12,'#ffe066');s.p(19,12,'#ffe066');s.p(13,11,'#fff8d0');s.p(18,11,'#fff8d0');}}
  s.fill(box(16+jx,11.5+lift,11.5,2.2,.6),R.wood,{r:2});s.line(5+jx,11+lift,27+jx,11+lift,'#e0a868');
  for(const[x,y]of[[7,15],[25,15],[7,27],[25,27]])s.p(x+jx,y,'#c9c3d4');for(const x of[7,25])s.p(x+jx,11+lift,'#c9c3d4');
  if(f===9){for(const[x,y]of[[4,10],[28,12]])s.twk(x,y,2,'#ffffff','#e0a868');}
  AVR8(s,f,10);}),

 /* Seesaw Jar: an Orange rides a tipping plank, rolling down to the low end and back */
 r8_see:AVP('#9fdcff',12,110,'Balancing Act',(s,f,t)=>{const{box,poly,circ,rot,seg,R}=PFA,K=PFA.K,th=Math.sin(t*PFA.TAU)*.26,sp=Math.sin(t*PFA.TAU-.7)*8.5;
  s.fill(box(16,30.5,17,1.6),['#7bc950','#38862a'],{ol:K,flat:0});
  s.fill(poly([[16,19.5],[10.5,29],[21.5,29]]),['#b6e36a','#7bc950','#38862a','#1d4d1a'],{r:3});
  s.fill(rot(box(16,19.2,14.5,1.6,.5),16,19.2,th),R.wood,{r:1});
  const ox=16+Math.cos(th)*sp+Math.sin(th)*5.9,oy=19.2+Math.sin(th)*sp-Math.cos(th)*5.9,ra=sp/4.3;
  s.fill(circ(ox,oy,4.3),R.orange,{sph:[ox,oy,4.3]});const lx=ox+Math.sin(ra)*3.2,ly=oy-Math.cos(ra)*3.2;s.p(lx,ly,'#38862a');s.p(lx+Math.cos(ra),ly+Math.sin(ra),'#7bc950');
  s.p(ox-1.5,oy-1.5,'#ffe0a8');
  if(Math.abs(th)<.06)s.twk(16,10,2,'#ffffff','#ffd43b');
  AVR8(s,f,12);}),

 /* Clockwork Jar: a gold pocket watch on its chain, the second hand sweeping once round, a glint passing over the case */
 r8_clock:AVP('#1d4d5a',12,110,'Right on Time',(s,f,t)=>{const{circ,box,seg,D,R}=PFA,K=PFA.K;
  for(let i=0;i<7;i++){const u=i/6,x=3+u*7,y=2+Math.sin(u*Math.PI)*3+u*0;s.fill(circ(x,y,1),R.gold,{r:1});}
  s.fill(D(circ(16,4.2,2.4),circ(16,4.2,1.1)),R.gold,{r:1});s.fill(box(16,7.2,2,1.4,.4),R.gold,{r:1});
  s.fill(circ(16,18,10.6),R.gold,{sph:[16,18,10.6]});
  s.fill(circ(16,18,8.4),['#ffffff','#fff8ea','#fff2d8','#e9d6b4'],{ol:'#9a5c00',r:2});
  for(let i=0;i<12;i++){const a=i/12*PFA.TAU,r=i%3===0?6.6:7.2;s.p(16+Math.sin(a)*r,18-Math.cos(a)*r,i%3===0?K:'#b8a07c');if(i%3===0)s.p(16+Math.sin(a)*(r+.9),18-Math.cos(a)*(r+.9),K);}
  s.line(16,18,13,15,K);s.line(16,18,20,15.5,K);
  const a=t*PFA.TAU;s.line(16,18,16+Math.sin(a)*7,18-Math.cos(a)*7,'#e63946');s.p(16,18,'#e63946');
  const g=f%12;if(g<4){const ga=-2.4+g*.5;for(let r=9;r<=10.6;r+=.8)s.p(16+Math.cos(ga)*r,18+Math.sin(ga)*r,'#ffffff');}
  AVR8(s,f,12,[[29,2],[2,29]]);}),

 /* Giant Jar: a giant grinning Orange fills the tile, breathing in and out, with a tiny Cherry wobbling on its head */
 r8_giant:AVP('#6b3fb0',10,130,'Big Fruit Energy',(s,f,t)=>{const{circ,ell,seg,R}=PFA,K=PFA.K,b=Math.sin(t*PFA.TAU),rx=12.6+b*.4,ry=12.2-b*.4,cy=19.5+b*.3,w=Math.round(Math.sin(t*PFA.TAU*2)*1);
  s.fill(ell(16,cy,rx,ry),R.orange,{sph:[16,cy,12.4]});
  for(const[x,y]of[[9,14],[12,25],[22,24],[24,15],[19,27],[7,21],[25,20]])s.p(x,y+b*.3,'#c25400');
  s.fill(seg(18,cy-ry+.5,19,cy-ry-1.5,.7),R.green.slice(1),{r:1});
  s.fill(circ(11+w*.5,cy-ry-1.4,2.6),R.red,{sph:[11+w*.5,cy-ry-1.4,2.6]});s.line(11+w*.5,cy-ry-3.6,13+w,cy-ry-6,'#38862a');s.p(10+w*.5,cy-ry-2.5,'#ffffff');
  for(const ex of[11,19]){s.fill(ell(ex+.5,cy-3,1.6,2.4),['#2a1a3a'],{ol:0,flat:0});s.p(ex,cy-4,'#ffffff');}
  for(let x=9;x<=23;x++){const y=cy+3+Math.round(Math.sin((x-9)/14*Math.PI)*3.2);s.p(x,y,K);if(x>10&&x<22)s.p(x,y-1,x%3===0?'#ffffff':'#ffe0a8');}
  s.p(8,cy+2,K);s.p(24,cy+2,K);s.p(7,cy-1,'#ff8f6b');s.p(8,cy-1,'#ff8f6b');s.p(24,cy-1,'#ff8f6b');s.p(25,cy-1,'#ff8f6b');
  s.p(9,cy-8,'#ffe0a8');s.p(10,cy-9,'#ffe0a8');s.p(9,cy-9,'#ffffff');
  AVR8(s,f,10);}),

 /* Moon Jar: a sleepy crescent moon in a nightcap; a Grape drifts slowly up and down in half gravity, stars twinkle and a Z floats off */
 r8_moon:AVP('#1b1029',12,140,'Nightcap',(s,f,t)=>{const{circ,D,ell,poly,U,seg,R}=PFA,K=PFA.K,gy=16+Math.sin(t*PFA.TAU)*5;
  for(const[x,y,ph]of[[24,4,0],[28,11,4],[5,27,8],[20,29,2],[3,8,6]]){const v=(f+ph)%12;if(v<3)s.twk(x,y,v===1?2:1,'#ffffff','#b388eb');else s.p(x,y,'#4a3366');}
  s.fill(D(circ(14,17.5,11),circ(20,13,9.6)),['#fffbe0','#fff07a','#ffd43b','#e0a800','#8a6200'],{r:3});
  s.fill(poly([[2.5,12],[9.5,5],[6,3],[2,5]]),['#ffffff','#e0f6ff','#9fe0ff','#4cc9f0'],{r:2});s.line(3,9,8,4,'#4cc9f0');
  s.fill(circ(2.6,2.6,1.6),['#ffffff','#e4ebff','#bccbf2'],{r:1});
  s.line(6,18,8,19,K);s.line(8,19,10,18,K);s.p(5,17,K);s.p(10,23,K);s.p(11,24,K);s.p(12,24,K);s.p(7,21,'#ff8fab');
  s.fill(circ(25,gy,2.7),R.purple,{sph:[25,gy,2.7]});s.line(25,gy-2.6,26,gy-4.5,'#38862a');s.p(24,gy-1,'#efe0ff');
  const zu=t*2%1,zx=13+zu*5,zy=9-zu*7;if(zu<.75)s.grid(['###','..#','.#.','###'],Math.round(zx),Math.round(zy),{'#':zu<.4?'#d2b4ff':'#6b3fb0'});
  AVR8(s,f,12,[[29,2],[2,30]]);}),

 /* Hourglass Jar: a gold-framed hourglass; fruit-coloured sand trickles through the neck and heaps up below */
 r8_hour:AVP('#5a2e6b',12,100,'Sands of Time',(s,f,t)=>{const{box,ell,seg,U,I,poly,R}=PFA,K=PFA.K,cx=16;
  const glass=U(ell(cx,10.6,7.4,6.3),ell(cx,21.4,7.4,6.3),box(cx,16,1.3,2));
  s.fill(glass,['#f4fbff','#d8f0ff','#b8e2f6','#9ccbe6'],{ol:K,r:3,lift:.1});
  const SA=['#fff0b0','#ffd98a','#f4c066','#d8a040','#a87a2a'];
  s.fill(I(ell(cx,10.6,6.6,5.6),poly([[cx-7,11.5],[cx+7,11.5],[cx,17]])),SA,{ol:0,r:2});
  s.fill(I(ell(cx,21.4,6.6,5.6),poly([[cx-8,27],[cx+8,27],[cx+5,22.5],[cx,20.6],[cx-5,22.5]])),SA,{ol:0,r:2});
  const GC=['#e63946','#ffd43b','#7bc950','#b388eb','#fb8500'];
  for(let k=0;k<6;k++){const y=15+((f+k*2)%12)/12*7;s.p(cx,y,GC[k%5]);}
  for(const[x,y,i]of[[12,24,0],[19,25,1],[15,22,2],[21,23,3],[10,25,4],[14,26,1],[13,13,2],[18,12,0],[16,14,3]])if((f+i)%3!==0||y<17)s.p(x,y,GC[i]);
  s.p(11,8,'#ffffff');s.p(11,9,'#ffffff');s.p(11,20,'#ffffff');
  s.fill(box(cx,3,10.5,1.6,.5),R.gold,{r:1});s.fill(box(cx,29,10.5,1.6,.5),R.gold,{r:1});
  for(const x of[6,26])s.fill(seg(x,4,x,28,.9),R.gold,{r:1});
  AVR8(s,f,12);}),

 /* Greenhouse Jar: a sprout in a clay pot under the greenhouse glass; its flower opens with the sun and closes again, the leaves sway */
 r8_green:AVP('#cdeedd',12,140,'Hothouse Flower',(s,f,t)=>{const{box,poly,circ,ell,seg,rot,U,R}=PFA,K=PFA.K,op=(1-Math.cos(t*PFA.TAU))/2,sw=Math.sin(t*PFA.TAU*2)*.12;
  for(let y=0;y<32;y++){s.p(10,y,'#b0dcc4');s.p(22,y,'#b0dcc4');}for(let x=0;x<32;x++){s.p(x,9,'#b0dcc4');}
  for(let k=0;k<4;k++)s.p(3+k,12+k,'#ffffff');
  s.fill(poly([[8.5,22],[23.5,22],[21.5,30.5],[10.5,30.5]]),['#ffc2a0','#f09070','#d0603a','#9a3a1a','#5a1a0a'],{r:3});s.fill(box(16,22.3,8.4,1.6,.5),['#ffc2a0','#f09070','#d0603a','#9a3a1a'],{r:1});
  s.fill(box(16,21,6.8,.7),['#5a3618'],{ol:0,flat:0});
  s.fill(seg(16,21,16,11,.8),R.green.slice(1),{r:1});
  for(const sd of[-1,1]){const a=sd*(.9+sw*sd);s.fill(rot(ell(16+sd*4,17,4,1.9),16+sd*4,17,sd*-.45+sw),R.green,{r:2});s.line(16,18,16+sd*6,16+(sw*sd*4),'#38862a');}
  const fy=9.5,n=5;for(let i=0;i<n;i++){const a=i/n*PFA.TAU-Math.PI/2,r=1.8+op*2.6;s.fill(circ(16+Math.cos(a)*r,fy+Math.sin(a)*r*.9,1.6+op*1.2),R.pink,{r:1.5});}
  s.fill(circ(16,fy,1.6+op*.6),R.yellow,{r:1});
  if(op>.8){s.twk(25,6,2,'#ffffff','#ffd43b');}
  AVR8(s,f,12);}),

 /* Kennel Jar: a dachshund pup with a gold tag on its collar; its ears flap, it pants and blinks */
 r8_kennel:AVP('#7fc4e0',10,130,'Sausage Dog',(s,f,t)=>{const{circ,ell,box,rot,seg,U,R}=PFA,K=PFA.K,ea=Math.sin(t*PFA.TAU*2)*.14,pant=f%2,bl=f===7;
  s.fill(ell(16,32,11,6),R.brown,{r:3});
  for(const sd of[-1,1])s.fill(rot(ell(16+sd*9,17,3.2,6.8),16+sd*8.5,12,sd*(.28+ea)),['#a06a3a','#7a4a22','#5a3216','#3e2010','#2a140a'],{r:2});
  s.fill(ell(16,14.5,8.6,7.6),R.brown,{r:4});
  s.fill(ell(16,19.3,4.8,3.4),['#fff1e0','#f4d6a8','#e0b07a','#b07a4a'],{r:2});
  s.fill(box(16,24.3,7,1.4,.6),R.red,{r:1});s.fill(circ(16,27,2),R.gold,{r:1});s.p(15,26,f%5===0?'#ffffff':'#fff8d0');
  s.fill(ell(16,17.4,1.8,1.1),['#4a3a3a','#2a1a1a'],{ol:K,r:1});s.p(15,17,'#8a7a7a');
  s.line(16,18.8,16,19.6,K);if(pant){s.line(14,20.6,18,20.6,K);s.fill(ell(16,22,1.6,1.5),R.pink,{r:1});s.p(16,22,'#e0607f');}else{s.p(14,20,K);s.p(15,20.6,K);s.p(17,20.6,K);s.p(18,20,K);}
  for(const ex of[12,20]){if(bl){s.line(ex-1,13.5,ex+1,13.5,K);}else{s.fill(ell(ex,13,1.5,1.9),['#2a1a3a'],{ol:0,flat:0});s.p(ex-1,12,'#ffffff');}}
  s.line(10,10,13,9.5,'#5a3618');s.line(22,10,19,9.5,'#5a3618');
  AVR8(s,f,10);}),

 /* Quarry Jar: a pickaxe swings down and strikes a rock; it cracks, chips fly and gold shows in the crack */
 r8_quarry:AVP('#e8b860',10,100,'Rock Breaker',(s,f,t)=>{const{poly,seg,rot,box,U,R}=PFA,K=PFA.K,TH=[-1.64,-1.58,-1.62,-1.95,-2.38,-2.38,-2.32,-2.15,-1.9,-1.72][f],hit=f>=4&&f<=8;
  s.fill(PFA.ell(16,29.5,12,1.8),['#c8964a'],{ol:0,flat:0});
  s.fill(poly([[6,29],[5,23],[8,18.5],[14,16.5],[20,17],[25.5,20],[27,26],[25,29.5]]),R.stone,{r:3});
  s.line(14,17,12,24,'#8f8a99');s.line(20,17.5,22,25,'#8f8a99');s.line(8,19,6,24,'#e8e4ee');
  if(hit){s.line(17,17,16,21,K);s.line(16,21,18,24,K);s.line(16,21,13,23,K);s.p(17,20,f>=6?'#ffe066':'#5f5a6b');s.p(16,22,f>=6?'#ffc61a':'#5f5a6b');if(f>=6&&f<=8)s.twk(17,21,f===7?2:1,'#ffffff','#ffd43b');}
  if(f===4||f===5){for(const[x,y,c]of[[12,13,'#c9c3d4'],[22,12,'#8f8a99'],[10,15,'#8f8a99'],[24,15,'#c9c3d4'],[17,11,'#ffffff']])s.p(x+(f-4)*(x<17?-1:1),y-(f-4),c);}
  if(f===3)for(let k=0;k<5;k++){const a=-1.62-k*.17;s.p(28+Math.cos(a)*19,31+Math.sin(a)*19,'#fff8e0');}
  const px=28,py=31,L=19,ex=px+Math.cos(TH)*L,ey=py+Math.sin(TH)*L,pr=[-Math.sin(TH),Math.cos(TH)];
  s.fill(seg(px,py,ex,ey,1.1),R.wood,{r:1});
  const a1=[ex+pr[0]*6.8-Math.cos(TH)*2,ey+pr[1]*6.8-Math.sin(TH)*2],a2=[ex-pr[0]*6.8-Math.cos(TH)*2,ey-pr[1]*6.8-Math.sin(TH)*2];
  s.fill(U(seg(ex,ey,a1[0],a1[1],1.5),seg(ex,ey,a2[0],a2[1],1.5),seg(a1[0],a1[1],a1[0]-Math.cos(TH)*1.4,a1[1]-Math.sin(TH)*1.4,.6),seg(a2[0],a2[1],a2[0]-Math.cos(TH)*1.4,a2[1]-Math.sin(TH)*1.4,.6)),R.silver,{r:1.5});
  s.fill(PFA.circ(ex,ey,1.2),R.wood,{r:1});
  AVR8(s,f,10);}),

 /* Jester Jar: a grinning jester whose three-pointed hat swings its gold bells; he winks */
 r8_jester:AVP('#ffd43b',8,130,'Bells On',(s,f,t)=>{const{circ,ell,seg,poly,U,box,R}=PFA,K=PFA.K,sw=Math.sin(t*PFA.TAU)*1.3,wk=f===5;
  const tip=(x0,y0,cx,cy,x1,y1,C)=>{const P=[];for(let i=0;i<=8;i++){const u=i/8,x=(1-u)*(1-u)*x0+2*(1-u)*u*cx+u*u*x1,y=(1-u)*(1-u)*y0+2*(1-u)*u*cy+u*u*y1;P.push(circ(x,y,3.2*(1-u)+.9));}s.fill(U(...P),C,{r:2});};
  tip(11,10,6,6,4+sw,13.5,R.red);tip(21,10,26,6,28+sw,13.5,R.teal);tip(16,9,15,3,17+sw*.6,1.6,R.purple);
  for(const[x,y]of[[4+sw,15],[28+sw,15],[17+sw*.6,2.5]]){s.fill(circ(x,y+.6,1.7),R.gold,{r:1});s.p(x-.5,y,'#ffffff');}
  for(let i=0;i<8;i++){const x=6+i*2.9;s.fill(poly([[x-1.6,26],[x+1.6,26],[x,31]]),i%2?R.gold:R.red,{r:1});}
  s.fill(circ(16,18.5,7.6),['#ffffff','#fff8ea','#fff2d8','#e9d6b4','#b8a07c'],{r:3});
  s.fill(box(16,11.4,8.4,1.4,.6),R.gold,{r:1});
  for(const[ex,c]of[[12.5,'#6b3fb0'],[19.5,'#35c2b4']]){s.p(ex,20,c);s.p(ex,21,c);s.p(ex-.8,20.6,c);s.p(ex+.8,20.6,c);}
  if(wk)s.line(11,17,14,17,K);else{s.p(12,16,K);s.p(13,16,K);s.p(12,17,K);s.p(13,17,K);s.p(12,16,'#ffffff');}
  s.p(19,16,K);s.p(20,16,K);s.p(19,17,K);s.p(20,17,K);s.p(20,16,'#ffffff');
  for(let x=12;x<=20;x++)s.p(x,21+Math.round(Math.sin((x-12)/8*Math.PI)*2),K);s.p(15,23,'#e63946');s.p(16,23,'#e63946');s.p(17,23,'#e63946');
  s.p(10,19,'#ff8fab');s.p(22,19,'#ff8fab');
  AVR8(s,f,8);}),

 /* Relay Jar: a chequered flag ripples on its pole, speed streaks flying past */
 r8_relay:AVP('#d63447',12,90,'Combo Keeper',(s,f,t)=>{const{seg,circ,R}=PFA,K=PFA.K;
  for(const[y,ph]of[[24,0],[27,.4],[21,.7]]){const u=(t*2+ph)%1,x=34-u*44;s.line(x,y,x+5,y,'#ff8a96');}
  const X0=9,X1=28,Y0=5,Hh=13,off=(x)=>Math.sin(x*.42-t*PFA.TAU)*1.7*(x-X0)/(X1-X0);
  for(let x=X0;x<=X1;x++){const o=off(x),sl=Math.cos(x*.42-t*PFA.TAU);for(let y=0;y<Hh;y++){const cx=Math.floor((x-X0)/3),cy=Math.floor(y/3),wh=(cx+cy)%2===0,yy=Y0+y+o;
    s.p(x,yy,wh?(sl>.5?'#ffffff':sl<-.5?'#c9c3d4':'#eeeaf4'):(sl>.5?'#5f5a6b':sl<-.5?'#1c1826':'#3a3644'));}
   s.p(x,Y0-1+o,K);s.p(x,Y0+Hh+o,K);}
  for(let y=0;y<Hh;y++)s.p(X1+1,Y0+y+off(X1),K);
  s.fill(seg(8,4,8,30,.8),R.silver,{r:1});s.fill(circ(8,3,1.6),R.gold,{r:1});
  AVR8(s,f,12);}),

 /* Market Jar: a fat money sack under a striped awning; coins hop out of its neck and drop back in */
 r8_market:AVP('#ffe9a8',10,110,'Market Mogul',(s,f,t)=>{const{ell,box,circ,poly,U,R}=PFA,K=PFA.K;
  for(let x=0;x<32;x++){const st=Math.floor(x/4)%2;for(let y=0;y<5;y++)s.p(x,y,st?'#ffffff':'#e63946');const sy=5+Math.round(Math.sin((x%4+.5)/4*Math.PI)*1.5);for(let y=5;y<sy;y++)s.p(x,y,st?'#ffffff':'#e63946');s.p(x,sy,K);}
  s.fill(ell(16,30,10,1.5),['#e8c878'],{ol:0,flat:0});
  const SK=['#fff1d0','#f0d098','#d8b070','#a8804a','#6a4a22'];
  s.fill(U(ell(16,22.5,9.6,7.4),poly([[11,15],[21,15],[19,18],[13,18]])),SK,{r:4});
  s.fill(U(poly([[10.5,10.5],[13.5,14.5],[16,11],[18.5,14.5],[21.5,10.5],[21,15.5],[11,15.5]])),SK,{r:2});
  s.fill(box(16,15.6,5.4,1.2,.5),R.gold,{r:1});
  s.fill(circ(16,23,3.6),R.gold,{r:2});s.line(16,21,16,25,'#9a5c00');s.line(15,22,17,22,'#9a5c00');s.line(15,24,17,24,'#9a5c00');
  const C=[[13,[12,8,6,8,12]],[19,[13,9,7,9,13]]];const ph=[0,5];
  C.forEach(([x,Y],i)=>{const k=(f+ph[i])%10;if(k<5){const y=Y[k];s.fill(ell(x+(i?1:-1)*k*.3,y,k%2?.9:1.7,1.7),R.gold,{r:1});}});
  AVR8(s,f,10,[[3,10],[29,29]]);}),

 /* Graft Jar: one fruit, half Cherry and half Lemon, hangs from a branch with twine round the graft; a glint runs down the seam */
 r8_graft:AVP('#3a2350',10,130,'Grafted',(s,f,t)=>{const{circ,seg,ell,rot,I,box,U,R}=PFA,K=PFA.K,sw=Math.sin(t*PFA.TAU)*.5;
  s.fill(U(seg(-1,6,33,4,1.4),seg(22,4.5,27,1,.8)),R.wood,{r:1.5});
  s.fill(seg(16,5,16+sw,11,.8),R.wood.slice(1),{r:1});
  s.fill(rot(ell(21,9,3.6,1.6),21,9,.4),R.green,{r:1.5});
  const cx=16+sw,cy=19.5,r=8.4;
  s.fill(I(circ(cx,cy,r),box(cx-5,cy,5,10)),R.red,{sph:[cx,cy,r]});
  s.fill(I(circ(cx,cy,r),box(cx+5,cy,5,10)),R.yellow,{sph:[cx,cy,r],ol:0});
  for(let y=Math.round(cy-r)+1;y<cy+r;y++)s.p(cx+((y%2)?0:-1)+.5,y,'#6e4420');
  for(let y=Math.round(cy-r)+1;y<cy+r;y++){const g=Math.round(t*20)%20;if(Math.abs(y-(cy-r+g))<1)s.p(cx+.5,y,'#ffffff');}
  for(const y of[10,11.5,13])s.line(cx-1.5,y,cx+1.5,y+1,'#c48a52');s.p(cx+2,12,'#c48a52');
  s.p(cx-5,cy-4,'#ffffff');s.p(cx-4,cy-5,'#ffffff');s.p(cx+3,cy-5,'#fffbe0');
  AVR8(s,f,10);}),

 /* Terrarium Jar: a glass dome on a wooden base over moss and a toadstool; the fruit inside flicks through its variants, a glint slides over the glass */
 r8_terra:AVP('#1f3d4a',12,130,'Bottled Garden',(s,f,t)=>{const{circ,ell,box,U,I,D,seg,R}=PFA,K=PFA.K,v=Math.floor(f/3)%4;
  const dome=U(I(circ(16,15,11),box(16,10,12,11)),box(16,21,11,4));
  s.fill(dome,['#e8f6ff','#c8e8f4','#a8d4e4','#88bcd0'],{r:3,lift:.05});
  s.fill(I(ell(16,26,10.5,5.5),box(16,24,11,2.6)),['#b6e36a','#7bc950','#4fa63a','#38862a','#1d4d1a'],{r:2});
  s.fill(seg(9,24,8,19,.6),R.green,{r:1});s.fill(seg(8,19,6,17,.5),R.green,{r:1});s.fill(seg(8,21,10,18,.5),R.green,{r:1});
  s.fill(box(23,21.5,.9,2),R.cream.slice(1),{r:1});s.fill(I(ell(23,20,3,2.4),box(23,19,3.5,1.6)),R.red,{r:1.5});s.p(22,19,'#ffffff');
  const FC=[R.red,R.gold,['#ffffff','#e8f8ff','#bfe8ff','#88c8f0','#5a90c0'],['#d8c8a0','#a89868','#7a6a40','#4e4428','#2e2814']][v];
  s.fill(circ(16,18,3.2),FC,{sph:[16,18,3.2]});s.line(16,15,17,13,'#38862a');if(v===3){s.p(14,17,'#5a7a3a');s.p(17,19,'#5a7a3a');}if(v===1)s.p(15,17,'#ffffff');
  s.fill(box(16,28.5,13,2,.6),R.wood,{r:1});
  const g=f%12;if(g<8){const x=8+g*2;for(let k=0;k<3;k++)s.p(x+k,10-k+Math.abs(x-16)*.25,'#ffffff');}
  s.p(8,9,'#ffffff');s.p(8,10,'#ffffff');s.p(9,8,'#ffffff');
  AVR8(s,f,12);}),

 /* Random Jar: a die tumbles in, spinning through its faces, lands on six and shines */
 r8_rand:AVP('#b388eb',12,100,'Roll the Dice',(s,f0,t)=>{const{box,rot,circ,ell,R}=PFA,K=PFA.K,f=(f0+8)%12,land=f>=8,
   A=[0,.5,1.1,1.6,2.2,2.7,3.2,3.6,PFA.TAU/4*4,0,0,0][f],y=[8,12,17,20,18,20.5,19,20.5,20.5,20.5,20.5,20.5][f],x=[7,10,13,15,17,18,18.5,19,19,19,19,19][f]-3,face=land?6:[1,3,5,2,4,6,1,3][f];
  s.fill(ell(x,27.5,7-(20.5-y)*.25,1.4),['#8a5ec8'],{ol:0,flat:0});
  const sh=rot(box(x,y,7,7,2),x,y,A);s.fill(sh,['#ffffff','#fff8ea','#f2ece0','#d6ccc0','#a89c8c'],{r:3});
  const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[face];
  const c=Math.cos(A),sn=Math.sin(A);for(const[a,b]of P){const dx=a*4,dy=b*4,px=Math.round(x+dx*c-dy*sn),py=Math.round(y+dx*sn+dy*c);s.fill(rot(box(px,py,face===1?1.6:1,face===1?1.6:1),px,py,A),face===1?['#e63946']:[K],{ol:0,flat:0});}
  if(!land)for(let k=1;k<3;k++)s.p(x-4-k*2,y-6+k,'#efe0ff');
  if(f===9||f===10)s.twk(x+7,y-7,f===9?3:2);
  AVR8(s,f0,12);}),

 /* Blender Jar: a blender whirls a pink smoothie with fruit bits going round; its blade spins and the buttons blink */
 r8_blend:AVP('#9fe0ff',8,90,'Smoothie Master',(s,f,t)=>{const{poly,box,circ,ell,seg,I,U,D,R}=PFA,K=PFA.K,a=t*PFA.TAU;
  const jug=poly([[8.5,4.5],[23.5,4.5],[21.5,23],[10.5,23]]);
  s.fill(D(U(seg(22.5,8,26.5,9,1.2),seg(26.5,9,26,18,1.2),seg(26,18,21.5,19,1.2)),jug),R.silver.slice(1),{r:1});
  s.fill(jug,['#f4fbff','#e0f2fa','#c8e4f0','#a8cfe0'],{r:2});
  const lq=I(jug,box(16,16,9,7.4));
  s.fill(lq,['#ffe0ea','#ffb3c8','#ff8fab','#e0607f','#9a3050'],{ol:0,r:2,ix:(x,y)=>{const ang=Math.atan2(y-16,(x-16)*1.6)-a*2+Math.hypot(x-16,y-16)*.5;return Math.sin(ang*2)>.6?1:Math.sin(ang*2)<-.6?3:null;}});
  for(let k=0;k<4;k++){const b=a*2+k*PFA.TAU/4,x=16+Math.cos(b)*4.6,y=16.5+Math.sin(b)*2.4;s.fill(circ(x,y,1),[[R.red,R.yellow,R.green,R.purple][k][2]],{ol:0,flat:0});s.p(x,y,[R.red,R.yellow,R.green,R.purple][k][1]);}
  const bl=f%2;s.line(13+bl,22,19-bl,21,'#c9c3d4');s.line(13+bl*0,21+bl,19,22-bl,'#8f8a99');
  s.p(11,6,'#ffffff');for(let y=6;y<20;y++)s.p(11+(y-6)*.13,y,y<9?'#ffffff':'#f4fbff');
  s.fill(box(16,3.6,8.4,1.6,.6),['#5f5a6b','#46415a','#2c2838'],{r:1});
  s.fill(poly([[8,23],[24,23],[25.5,30.5],[6.5,30.5]]),R.silver,{r:2});
  for(let i=0;i<3;i++)s.p(12+i*4,27,(f+i)%3===0?'#7bc950':(f+i)%3===1?'#ffd43b':'#5f5a6b');
  AVR8(s,f,8);}),

 /* ---------- the Hardcore set: win on Ripeness 8 with the Hardcore Jar (title Bare Bones, frame bones, picture hard8) ---------- */

 /* Bare Bones: a cracked skull over crossed bones; its eyes burn red and brighten, its jaw chatters, one gold tooth glints and embers drift up */
 hard8:AVP('#241422',12,110,'Bare Bones',(s,f,t)=>{const{circ,ell,box,seg,U,D,I,poly,R}=PFA,K=PFA.K,BN=['#ffffff','#f4ecd8','#e0d2b0','#b8a47c','#7a6a4a'],gl=[0,1,2,3,3,2,1,0,1,2,3,2][f],jaw=f===6||f===8?1:0;
  for(let k=0;k<5;k++){const u=(t+k/5)%1,x=5+k*5.5+Math.sin(u*5+k*2)*1.6,y=31-u*30;if(u<.8)s.p(x,y,u<.3?'#ff5a3a':u<.55?'#c0302a':'#6a1a22');}
  for(const sd of[-1,1]){const ax=16-sd*11,bx=16+sd*11;s.fill(U(seg(ax,29,bx,19,1.4),circ(ax-sd*.8,29.8,1.5),circ(ax+sd*.6,30.8,1.4),circ(bx+sd*.8,18.2,1.5),circ(bx-sd*.6,17.2,1.4)),BN,{r:1.5});}
  s.fill(U(circ(16,12.5,9.2),box(16,18.5,6.4,4.2,2.2)),BN,{r:4});
  s.fill(box(16,24.6+jaw,5.4,2.1,1),BN,{r:2,lift:.25});
  for(const ex of[12,20]){s.fill(ell(ex,14.6,2.9,3.3),['#140a10'],{ol:K,flat:0});
   if(gl>0)for(let y=12;y<18;y++)for(let x=ex-3;x<ex+3;x++)if((x+y)%2===0&&Math.hypot(x+.5-ex,(y+.5-14.6)*.9)<1.6+gl*.45&&s.g(x,y)==='#140a10')s.p(x,y,gl>2?'#8a1a1a':'#5a1014');
   const C=['#a3202c','#e63946','#ff5a64','#ffb3b8'][gl];s.p(ex,15,C);s.p(ex-1,15,C);s.p(ex,14,gl>1?'#ffb3b8':C);s.p(ex-1,14,C);}
  s.fill(poly([[16,18.6],[14.6,21],[17.4,21]]),['#140a10'],{ol:0,flat:0});
  for(let x=12;x<=20;x+=2){s.line(x,23.4+jaw,x,26+jaw,'#7a6a4a');}s.line(11,24.4+jaw,21,24.4+jaw,'#7a6a4a');
  s.p(17,25+jaw,'#ffc61a');s.p(17,26+jaw,'#e09600');if(f%6===2)s.twk(18,25+jaw,2,'#ffffff','#ffe066');
  s.line(12,4,11,7,K);s.line(11,7,13,9,K);s.line(13,9,12,11,K);s.p(10,6,'#ffffff');s.p(11,5,'#ffffff');
  AVR8(s,f,12);}),
});
/* ---- the Hardcore Jar's frame ---- */
Object.assign(FMD,{
 bones:FMQ(34,46,8,17,12,'Bare Bones',(s,f,t,G)=>{const{box,circ,ell,seg,U,poly,R}=PFA,K=PFA.K,{cx,cy,X0,X1,Y0,Y1}=G,BN=['#ffffff','#f4ecd8','#e0d2b0','#b8a47c','#7a6a4a'],gl=[0,1,2,3,3,2,1,0,1,2,3,2][f];
  for(let k=0;k<6;k++){const u=(t+k/6)%1,x=2+k*6+Math.sin(u*5+k*2)*1.6,y=45-u*44;if(u<.85)s.p(x,y,u<.3?'#ff5a3a':u<.6?'#c0302a':'#6a1a22');}
  /* chains from the bottom corners */
  for(const sd of[-1,1]){const ax=sd<0?X0-1:X1+1,ay=Y1+2,sw=Math.sin(t*PFA.TAU+(sd>0?1:0))*.25;for(let i=0;i<5;i++){const x=ax+Math.sin(sw)*i*2,y=ay+i*2;
    if(i%2===0)s.fill(ell(x,y+1,1.1,1.6),R.silver,{r:1});else s.fill(ell(x,y+1,.6,1.6),R.silver,{r:1});}}
  s.fill(G.band(2),R.iron,{r:2,lift:.08});
  for(let i=0;i<16;i++){const[x,y]=G.P(i/16+1/32,1.5);s.p(x,y,'#ffc61a');s.p(x+1,y+1,'#9a5c00');}
  for(const[x,y]of[[X0-2,Y0-2],[X1+2,Y0-2],[X0-2,Y1+2],[X1+2,Y1+2]])s.fill(box(x+.5,y+.5,2.2,2.2,.8),R.gold,{r:1.5});
  /* crossed bones and the skull on top */
  const sy=Y0-8;for(const sd of[-1,1])s.fill(U(seg(cx-sd*8,sy+6,cx+sd*8,sy-3,1),circ(cx-sd*8.6,sy+6.6,1.2),circ(cx-sd*7.6,sy+7.4,1.1),circ(cx+sd*8.6,sy-3.6,1.2),circ(cx+sd*7.6,sy-4.4,1.1)),BN,{r:1});
  s.fill(U(circ(cx,sy-.5,6),box(cx,sy+3.5,4,2.6,1.4)),BN,{r:3});s.fill(box(cx,sy+6.2,3.2,1.3,.6),BN,{r:1,lift:.25});
  for(const ex of[cx-2.5,cx+2.5]){s.fill(ell(ex,sy+.6,1.7,2),['#140a10'],{ol:K,flat:0});const C=['#a3202c','#e63946','#ff5a64','#ffb3b8'][gl];s.p(ex,sy+1,C);if(gl>1){s.p(ex-1,sy+1,'#a3202c');s.p(ex,sy,C);}}
  s.p(cx,sy+3.5,'#140a10');for(let x=-2;x<=2;x+=2)s.p(cx+x,sy+6.5,'#7a6a4a');s.p(cx+1,sy+6.5,'#ffc61a');
  s.line(cx-3,sy-5,cx-4,sy-3,K);s.p(cx-3,sy-2,K);
 }),
});
/* ---- the four final bosses as the Horsemen: Conquest, War, Famine, Death ---- */
const HRE=[0,0,0,0,0,0,0,0,0,0,1,2,3,3,2,1]; /* the flare, frame by frame */
const HRM=(s,C)=>{for(const[r,c]of[[15.6,C[0]],[14.2,C[1]],[12.4,C[2]]])s.fill(PFA.circ(16,16,r),[c],{ol:0,flat:0});};
/* motes that drift up past the moon: P = [x, start frame offset, sway] */
const HRP=(s,t,C,P)=>{for(const[x,o,w]of P){const u=(t+o)%1,y=31-u*30;s.p(x+Math.sin(u*7+o*9)*w,y,u<.35?C[0]:u<.7?C[1]:C[2]);}};
Object.assign(AVD,{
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
});
