/* ---------- art/players/players.js: twelve more players for the depth map (22 Dec 2026, art only, not wired in).
 Same format as PLS in maps.js: {w, h in map cells, L the idle loop in frames at 12 fps, nb:1 no bob on the steps, wi:1 gets the frame while walking too, z:2 drawn on half cells, f(b,s,i)}: push the parts for step s (0 stand, 1 and 2 the two steps) and idle frame i. Feet at the bottom middle. Uses the helpers in maps.js (plCh, plEy, plFt, plE, plSph, plStar, plFt2) and pets.js (pkO, pkM), so loading this file after maps.js adds them to PLS. Names and unlocks are the user's to choose (NOTES.md). ---------- */
/* small helpers for this file: pqSp a spark of fire (k 0 to 2), pqPuff a smoke puff (k 0 to 3, it grows and thins), pqHp happy shut eyes (two little arches) */
const pqSp=(b,x,y,k)=>b.push(k===2?{g:['..a..','.aba.','abwba','.aba.','..a..'],L:{a:'o',b:'y',w:'w'},x:x-2,y:y-2,no:1}:k===1?{g:['.a.','awa','.a.'],L:{a:'o',w:'y'},x:x-1,y:y-1,no:1}:{g:['a'],L:{a:'y'},x,y,no:1}),
 pqPuff=(b,x,y,k)=>b.push(k===0?{g:['.a.','aba','.a.'],L:{a:'s',b:'c'},x:x-1,y:y-1,no:1}:k===1?{g:['.aa.','abba','abba','.aa.'],L:{a:'s',b:'c'},x:x-2,y:y-2,no:1}:k===2?{g:['.a.a.','a.b.a','.bab.','a.b.a','.a.a.'],L:{a:'s',b:'c'},x:x-2,y:y-2,no:1}:{g:['a...a','..a..','a...a'],L:{a:'s'},x:x-2,y:y-1,no:1}),
 pqHp=(b,x0,x1,y,c='k')=>{for(const x of[x0,x1])b.push({g:['.a.','a.a'],L:{a:c},x:x-1,y,no:1});};
Object.assign(PLS,{
 /* Green Thumb (the Gardener, Seed Packet, Orchardist): a straw sun hat with a seedling growing out of the crown and a watering can in its hand; it lifts the can and waters its hat, the seedling shoots up, buds and blooms, then the petals drift off and it settles back to a seedling */
 gard:{w:19,h:23,L:84,f(b,s,i){const lift=!s&&i>=28&&i<52,pour=lift&&i>=32,sw=s===1?1:0,Y=3;
  const st=!s?(i<38?0:i<44?1:i<50?2:i<66?3:i<72?4:i<78?1:0):0,hap=!s&&i>=52&&i<66;
  b.push({g:pkO(10,10,'a'),L:{a:['p','r','R']},x:4,y:7+Y,d2:1,ol:1});b.push({g:['aa','a.'],L:{a:'w'},x:5,y:9+Y,no:1});
  if(hap)pqHp(b,7,10,10+Y);else plEy(b,7,10,11+Y,!s&&i<2);b.push({g:hap?['k..k','.kk.']:['kk'],L:{k:'R'},x:hap?7:8,y:14+Y,no:1});if(hap)b.push({g:['a'],L:{a:'q'},x:5,y:13+Y,no:1},{g:['a'],L:{a:'q'},x:12,y:13+Y,no:1});
  const S=['#fff3b0','#e8c26a','#b0802e'];b.push({g:['.aaaaaaaaaaaa.','aaaaaaaaaaaaaa'],L:{a:S},x:2,y:8+Y,ol:1});b.push({g:['.aaaaaa.','aaaaaaaa','aaaaaaaa'],L:{a:S},x:5,y:5+Y,ol:1});
  b.push({g:['aaaaaaaa'],L:{a:'r'},x:5,y:7+Y,no:1},{g:['a.a.a.a.a.a.'],L:{a:'#c99a45'},x:3,y:9+Y,no:1},{g:['.a..a..a'],L:{a:'#c99a45'},x:5,y:6+Y,no:1});
  const G={a:['l','g','G']},sx=8;
  if(st===0)b.push({g:['aa.aa','.a.a.','..a..'],L:G,x:sx-2,y:2+Y,ol:1});
  else{const top=st===1?1:0;b.push({g:Array(4+Y-top).fill('a'),L:{a:'G'},x:sx,y:top+Y-0+(st===1?0:0),ol:1});b.push({g:['aa...aa','..a.a..'],L:G,x:sx-3,y:2+Y,ol:1});if(st>=2)b.push({g:['aa.','.aa'],L:G,x:sx+1,y:Y,ol:1});
   if(st===2)b.push({g:['.a.','aaa','.a.'],L:{a:['p','m','#c22f6a']},x:sx-1,y:top+Y-3,ol:1});
   else if(st===3)b.push({g:['.a.a.','aaaaa','.aba.','aaaaa','.a.a.'],L:{a:['#ffd0e0','m','#c22f6a'],b:'y'},x:sx-2,y:top+Y-5,ol:1});
   else if(st===4){b.push({g:['..a..','.aba.','..a..'],L:{a:['#ffd0e0','m','#c22f6a'],b:'y'},x:sx-2,y:top+Y-4,ol:1});const t=i-66;for(const[dx,d]of[[-1,-1],[1,1]])b.push({g:['a'],L:{a:'m'},x:sx+dx*(2+(t>>1)),y:top+Y-3+t,ol:1});}
   if(st===3&&i<58)plStar(b,sx+(i<54?4:-4),top+Y-3,(i>>1)%2+1);}
  if(lift){const cx=13,cy=Y-1;b.push({g:['aa','aa'],L:{a:['p','r','R']},x:cx+5,y:cy+3,ol:1});b.push({g:['.a.','a.a'],L:{a:'D'},x:cx+4,y:cy+1,ol:1});
   b.push({g:['..aaa','.aaaa','aaaaa','.aaa.'],L:{a:['#9ff0e6','t','T']},x:cx,y:cy+2,d2:1,ol:1});b.push({g:['.a','a.'],L:{a:'T'},x:cx-2,y:cy+4,ol:1},{g:['aa'],L:{a:['#9ff0e6','t','T']},x:cx-4,y:cy+6,ol:1});
   if(pour)for(let k=0;k<3;k++){const t=(i*2+k*4)%8;b.push({g:['a'],L:{a:t<4?'b':'i'},x:cx-4+(k%2),y:cy+7+(t>>1)-2,no:1});}}
  else{const cy=13+sw+Y;b.push({g:['.aa.','a..a'],L:{a:'D'},x:13,y:cy-2,ol:1});b.push({g:['.aaa.','aaaaa','aaaaa','.aaa.'],L:{a:['#9ff0e6','t','T']},x:12,y:cy,d2:1,ol:1});b.push({g:['..a','.a.','a..'],L:{a:'T'},x:17,y:cy-2,ol:1},{g:['aa'],L:{a:['#9ff0e6','t','T']},x:19,y:cy-3,ol:1});}
  plFt(b,s,6,10,18+Y);}},
 /* Short Fuse (Short Fuse, Fireworks, the bombs): a red cherry bomb with a metal cap and a lit fuse; the spark sputters, it trembles, the spark goes out in a puff of smoke, it sighs with relief, then the fuse crackles alight again and it grins */
 bomb:{w:14,h:20,L:84,f(b,s,i){const tr=!s&&i>=30&&i<46,out=!s&&i>=46&&i<64,ox=tr?(i%2?1:-1):0,rl=!s&&i>=64&&i<70;
  b.push({g:pkO(12,11,'a'),L:{a:['p','r','R']},x:1+ox,y:7,d2:1,ol:1});b.push({g:['aa','a.'],L:{a:'w'},x:3+ox,y:9,no:1});
  b.push({g:['aaaa','aaaa'],L:{a:['s','d','D']},x:5+ox,y:5,ol:1},{g:['a..a'],L:{a:'w'},x:5+ox,y:5,no:1});
  b.push({g:['..a','.a.','.a.','a..'],L:{a:['c','E','e']},x:6+ox,y:1,ol:1});
  if(!out){const k=tr?(i%3===0?2:1):rl?2:s?1:(i>>1)%3===0?1:(i>>1)%3===1?0:1;pqSp(b,8+ox,0,k);if(tr&&i%4<2)b.push({g:['a'],L:{a:'o'},x:10+ox,y:-1,no:1},{g:['a'],L:{a:'y'},x:6+ox,y:-2,no:1});}
  else{const k=Math.min(3,(i-46)>>2);pqPuff(b,8,1-Math.min(2,(i-46)>>3),k);}
  if(tr){b.push({g:['.w.','wkw','.w.'],L:{w:'w',k:'k'},x:4+ox,y:10,no:1},{g:['.w.','wkw','.w.'],L:{w:'w',k:'k'},x:8+ox,y:10,no:1});b.push({g:['.kk.','k..k','.kk.'],L:{k:'k'},x:5+ox,y:13,no:1});b.push({g:['a','b'],L:{a:'i',b:'b'},x:12+ox,y:8+((i-30)>>2)%3,ol:1});}
  else if(out&&i>=50){b.push({g:['kk'],L:{k:'k'},x:4,y:12,no:1},{g:['kk'],L:{k:'k'},x:8,y:12,no:1});b.push({g:['.kk.','k..k'],L:{k:'R'},x:5,y:14,no:1});}
  else{plEy(b,5+ox,8+ox,10,(!s&&i<2)||out);b.push(rl||(!s&&i>=70&&i<80)?{g:['k....k','.kkkk.','..ww..'],L:{k:'k',w:'w'},x:4+ox,y:13,no:1}:{g:['k..k','.kk.'],L:{k:'R'},x:5+ox,y:13,no:1});if(rl||(!s&&i>=70&&i<80))b.push({g:['k.','.k'],L:{k:'k'},x:4,y:8,no:1},{g:['.k','k.'],L:{k:'k'},x:8,y:8,no:1});}
  plFt(b,s,4,8,18);}},
 /* Piggy Bank (Piggy Bank, Savings Account, Compound Interest): a glazed pink pig bank with a coin slot, a snout and a curly tail; a coin spins down into the slot, it jiggles with a clink and blushes, pleased */
 piggy:{w:18,h:17,L:84,f(b,s,i){const cf=!s&&i>=36&&i<48,jg=!s&&i>=48&&i<54,hap=!s&&i>=50&&i<70,dy=jg&&i<51?1:0,P=['#ffd0dc','p','#d9567a'];
  b.push({g:['aa','.a','a.'],L:{a:P},x:15,y:7+dy,ol:1});
  b.push({g:['a..','aa.','aaa'],L:{a:P},x:3,y:1+dy,ol:1},{g:['..a','.aa','aaa'],L:{a:P},x:12,y:1+dy,ol:1},{g:['a','aa'],L:{a:'m'},x:4,y:2+dy,no:1},{g:['.a','aa'],L:{a:'m'},x:12,y:2+dy,no:1});
  const lg=s===1?[-1,0]:s===2?[0,-1]:[0,0];b.push({g:['aa','bb'],L:{a:'#d9567a',b:'m'},x:3,y:13+lg[1],ol:1},{g:['aa','bb'],L:{a:'#d9567a',b:'m'},x:13,y:13+lg[0],ol:1});
  b.push({g:pkO(14,11,'a'),L:{a:P},x:2,y:3+dy,d2:1,ol:1});b.push({g:['ww.','w..'],L:{w:'w'},x:4,y:5+dy,no:1},{g:['aaaa'],L:{a:'k'},x:7,y:4+dy,no:1},{g:['aaaa'],L:{a:'#ffd0dc'},x:7,y:5+dy,no:1});
  b.push({g:['aa','bb'],L:{a:'p',b:'m'},x:5,y:14+lg[0],ol:1},{g:['aa','bb'],L:{a:'p',b:'m'},x:11,y:14+lg[1],ol:1});
  if(hap)pqHp(b,6,11,7+dy);else plEy(b,6,11,7+dy,!s&&i<2);
  b.push({g:['.aaaa.','aaaaaa','.aaaa.'],L:{a:['#ffe4ea','#ffb3c6','#c23f66']},x:6,y:9+dy,no:1},{g:['k..k'],L:{k:'#8c2a48'},x:7,y:10+dy,no:1});
  b.push({g:['a'],L:{a:hap?'m':'#ff9fb8'},x:4,y:10+dy,no:1},{g:['a'],L:{a:hap?'m':'#ff9fb8'},x:13,y:10+dy,no:1});if(hap)b.push({g:['k..k','.kk.'],L:{k:'k'},x:7,y:12+dy,no:1});
  if(cf){const t=i-36,y=-2+Math.round(t*.6),sh=[['.aa.','aaaa','aaaa','.aa.'],['aa','aa','aa','aa'],['a','a','a','a'],['aa','aa','aa','aa']][(t>>1)%4],w=sh[0].length,ry=Math.min(y,0);const vis=sh.slice(0,Math.max(0,Math.min(4,4+dy-ry)));
   if(vis.length)b.push({g:vis,L:{a:['h','y','Y']},x:9-(w>>1),y:ry,ol:1});}
  if(jg){b.push({g:['a.a','.a.'],L:{a:'h'},x:8,y:-1,no:1});if(i<51)plStar(b,9,0,1);}if(hap&&i>=54&&i<64)plStar(b,15,2,(i>>1)%2+1);}},
 /* One-Armed Bandit (Slot Machine, Snake Eyes, Double or Nothing): a red and gold slot machine with chasing lights, three reels for a mouth and a lever; it pulls its own lever, the reels spin and stop on three cherries one by one, the lights go wild and coins spill out */
 slot:{w:16,h:22,L:84,f(b,s,i){const pl=!s&&i>=28&&i<34,sp=[46,52,58].map(t=>!s&&i>=30&&i<t),win=!s&&i>=58&&i<76,G2=['h','y','Y'],R3=['q','r','R'];
  b.push({g:['..aaaaaaaaa..','.aaaaaaaaaaa.','aaaaaaaaaaaaa'],L:{a:G2},x:2,y:2,ol:1});
  b.push({g:Array(13).fill('aaaaaaaaaaaaa'),L:{a:R3},x:2,y:5,d2:1,ol:1});
  const bl=[[4,2],[6,2],[8,2],[10,2],[12,2],[3,3],[13,3]];bl.forEach(([x,y],k)=>{const on=win?(i>>1)%2===k%2:(i>>2)%bl.length===k;b.push({g:['a'],L:{a:on?'w':'O'},x:x+.5-.5,y,no:1});});
  if(win)pqHp(b,6,10,6);else{const lk=sp.some(v=>v)?1:0;plEy(b,6,10,6+lk,!s&&i<2&&!lk);}
  b.push({g:['aaaaaaaaaaa','a.........a','a.........a','a.........a','aaaaaaaaaaa'],L:{a:G2},x:3,y:9,ol:1});
  const CH=['.g.','prr','rrR'],SE=['yyy','..o','.o.'],LE=['.h.','yyy','yYy'],strip=[CH,null,SE,null,LE,null],colL={g:'g',p:'p',r:'r',R:'R',y:'y',o:'o',h:'h',Y:'Y'};
  [4,7,10].forEach((x,k)=>{b.push({g:['aaa','aaa','aaa'],L:{a:'c'},x,y:10,no:1});if(sp[k]){const o=(i*2+k*3)%12;for(let r=0;r<3;r++){const q=(o+r)%12,sym=strip[q>>1];if(sym)b.push({g:[sym[(q&1)?2:0].replace(/[^.]/g,'a')],L:{a:colL[sym[1].replace(/\./g,'')[0]]||'d'},x,y:10+r,no:1});}}else b.push({g:CH,L:colL,x,y:10,no:1});});
  b.push({g:['a','a'],L:{a:'Y'},x:6.5-.5,y:10,no:1},{g:['a'],L:{a:'Y'},x:6,y:12,no:1},{g:['a','a','a'],L:{a:'Y'},x:9,y:10,no:1});
  b.push({g:['.kkkkk.'],L:{k:'k'},x:5,y:16,no:1},{g:['aaaaaaa'],L:{a:'Y'},x:5,y:17,no:1});
  const dn=pl;b.push({g:['a','a'],L:{a:'d'},x:15,y:11,ol:1});if(dn)b.push({g:['a','a','a'],L:{a:['s','d','D']},x:16,y:12,ol:1},{g:['aa','aa'],L:{a:['p','r','R']},x:16,y:15,ol:1});else b.push({g:['a','a','a','a','a'],L:{a:['s','d','D']},x:16,y:6,ol:1},{g:['aa','aa'],L:{a:['p','r','R']},x:16,y:4,ol:1});
  if(win){for(const[c0,dx]of[[60,-1],[63,1],[66,-1]]){const t=i-c0;if(t>=0&&t<9){const x=8+Math.round(dx*(1+t*.8)),y=17+Math.round((t-2)*(t-2)/1.5)-3;if(y<19)b.push({g:t%4<2?['aa','aa']:['a','a'],L:{a:['h','y','Y']},x,y,ol:1});}}if(i<70)plStar(b,i%2?1:15,i%2?4:1,1);}
  plFt(b,s,5,9,20);}},
 /* Wild Card (Wild Card, Joker Seed, Masquerade, the Jester Jar): a cherry in a two-pointed jester cap, purple and gold with silver bells, harlequin marks on its cheeks; it juggles a cherry, a lemon and a blueberry high over its head, catches them and winks with a jingle */
 jester:{w:16,h:20,L:84,f(b,s,i){const jg=!s&&i>=30&&i<72,wk=!s&&i>=72&&i<80,hy=s===1?1:0,hz=s===2?1:0;
  b.push({g:pkO(10,10,'a'),L:{a:['p','r','R']},x:3,y:8,d2:1,ol:1});b.push({g:['aa','a.'],L:{a:'w'},x:4,y:10,no:1});
  if(wk){b.push({g:['w','k'],L:{w:'w',k:'k'},x:6,y:11,no:1},{g:['k.k','.k.'],L:{k:'k'},x:8,y:11,no:1});}else plEy(b,6,9,11,!s&&i<2);
  b.push({g:['a'],L:{a:'V'},x:5,y:13,no:1},{g:['a'],L:{a:'Y'},x:10,y:13,no:1});
  b.push({g:jg||wk?['k....k','.kkkk.']:['k..k','.kk.'],L:{k:'k'},x:jg||wk?5:6,y:14,no:1});
  const H=['..aa........bb..','..aaa......bbb..','...aaa....bbb...','...aaaa..bbbb...','...aaaaabbbbb...'];
  b.push({g:H.map(r=>r.replace(/b/g,'.')),L:{a:['P','V','x']},x:0,y:2+hy,ol:1},{g:H.map(r=>r.replace(/a/g,'.')),L:{b:['h','y','Y']},x:0,y:2+hz,ol:1});
  b.push({g:['aaaaaaaaaaaa'],L:{a:['c','c','s']},x:2,y:7,ol:1},{g:['.a..a..a..a.'],L:{a:'m'},x:2,y:7,no:1});
  const bs=wk?(i>>1)%2:0,Bl=['w','s','d'];b.push({g:['aa','aa'],L:{a:Bl},x:0,y:3+hy+bs,ol:1},{g:['aa','aa'],L:{a:Bl},x:14,y:3+hz+(wk?1-bs:0),ol:1},{g:['a'],L:{a:'D'},x:1,y:4+hy+bs,no:1},{g:['a'],L:{a:'D'},x:14,y:4+hz+(wk?1-bs:0),no:1});
  if(jg){const P=20,cx=7.5,cy=8;[['p','r','R'],['h','y','Y'],['b','B','x']].forEach((L,k)=>{const a=((i-30)/P+k/3)*Math.PI*2,x=cx-Math.cos(a)*7,y=cy-Math.sin(a)*9;if(y<14)b.push({g:['aa','aa'],L:{a:L},x:Math.round(x)-1,y:Math.round(y)-1,ol:1});});
   const hl=((i-30)%10)<5?0:1;b.push({g:['aa','aa'],L:{a:['w','c','s']},x:-1,y:13+hl,ol:1},{g:['aa','aa'],L:{a:['w','c','s']},x:15,y:14-hl,ol:1});}
  plFt(b,s,5,9,18);}},
 /* Pet Caterpillar (Pet Caterpillar, Chrysalis, Big Appetite): the game's own green caterpillar, round head, red-tipped feelers, rosy cheeks, its body humping along behind; a leaf drifts down, it chomps it to nothing and is very pleased */
 cater:{w:18,h:17,L:84,f(b,s,i){const lf=!s&&i>=26&&i<66,ch=!s&&i>=38&&i<64,hap=!s&&i>=64&&i<78,G=['l','g','G'],h1=s===1?-1:0,h2=s===2?-1:0;
  b.push({g:pkO(5,5,'a'),L:{a:G},x:0,y:9+h2,d2:1,ol:1},{g:pkO(7,7,'a'),L:{a:G},x:2,y:7+h1,d2:1,ol:1});
  b.push({g:['a.a'],L:{a:'G'},x:1,y:14+h2,ol:1},{g:['a.a'],L:{a:'G'},x:3,y:14+h1,ol:1});
  b.push({g:['k.','.k','.k'],L:{k:'G'},x:7,y:0,ol:1},{g:['.k','k.','k.'],L:{k:'G'},x:13,y:0,ol:1},{g:['a'],L:{a:'r'},x:7,y:-1,ol:1},{g:['a'],L:{a:'r'},x:14,y:-1,ol:1});
  b.push({g:pkO(11,10,'a'),L:{a:G},x:5,y:3,d2:1,ol:1});b.push({g:['ww','w.'],L:{w:'w'},x:7,y:5,no:1});
  if(hap)pqHp(b,8,13,6);else plEy(b,8,13,6,(!s&&i<2)||(ch&&(i>>2)%2));
  b.push({g:['a'],L:{a:'q'},x:6,y:9,no:1},{g:['a'],L:{a:'q'},x:15,y:9,no:1});
  b.push(ch&&(i>>1)%2?{g:['.kk.','kkkk','.kk.'],L:{k:'k'},x:9,y:9,no:1}:{g:['k..k','.kk.'],L:{k:'k'},x:9,y:9,no:1});
  if(lf){const t=i-26,fy=t<12?-2+Math.round(t*.75):7,fx=t<12?16-((t>>2)%2):15,bit=ch?Math.min(4,(i-38)>>2):0;
   const LF=['..aa','.aab','aaba','aba.','ba..'].map((r,y)=>[...r].map((c,x)=>c!=='.'&&x<bit-(y===2?0:1)?'.':c).join(''));
   if(i<62)b.push({g:LF,L:{a:['l','g','G'],b:'H'},x:fx,y:fy,ol:1});if(ch&&(i>>1)%2)b.push({g:['a'],L:{a:'g'},x:14,y:12+((i>>2)%2),no:1});}
  if(hap&&i<72)plStar(b,17,3,(i>>1)%2+1);
  plFt(b,s,8,12,15,'G');}},
 /* Prospector (Prospector, Pay Dirt, Gold Digger, Geode): a cherry in a yellow hard hat with a headlamp, dust on its cheek, a pickaxe on its shoulder; it swings, strikes sparks off the ground, a gold nugget flies up and it catches it under its hat */
 miner:{w:16,h:20,L:84,f(b,s,i){const sw=!s&&i>=30&&i<46,up=sw&&i<38,hit=sw&&i>=38,ng=!s&&i>=40&&i<56,hl=!s&&i>=50&&i<58,hap=!s&&i>=56&&i<72,hy=hl?(i<52?-1:i<56?-3:-1):0,E=['E','e','N'],M=['s','d','D'];
  b.push({g:pkO(10,10,'a'),L:{a:['p','r','R']},x:3,y:8,d2:1,ol:1});b.push({g:['aa','a.'],L:{a:'w'},x:4,y:10,no:1});
  b.push({g:['a.','.a'],L:{a:'#7a2a2a'},x:10,y:13,no:1});
  if(hap)pqHp(b,6,9,11);else if(sw)b.push({g:['kk'],L:{k:'k'},x:5,y:12,no:1},{g:['kk'],L:{k:'k'},x:9,y:12,no:1});else plEy(b,6,9,11,!s&&i<2);
  b.push(hap?{g:['k..k','.kk.'],L:{k:'k'},x:6,y:14,no:1}:sw?{g:['kkkk'],L:{k:'k'},x:6,y:15,no:1}:{g:['kk'],L:{k:'R'},x:7,y:14,no:1});
  b.push({g:['aaaaaaaaaaaa'],L:{a:['h','y','Y']},x:2,y:8+hy,ol:1},{g:['...aaaa...','.aaaaaaaa.','aaaaaaaaaa','aaaaaaaaaa'],L:{a:['h','y','Y']},x:3,y:4+hy,ol:1});
  if(!sw){const o=s===1?1:0;b.push({g:['.aaaa..','....aa.','.....a.','.....a.','.....a.'],L:{a:M},x:12,y:7+o,ol:1},{g:['...a...','..a....','.a.....','a......'],L:{a:E},x:12,y:9+o,ol:1},{g:['a'],L:{a:'w'},x:13,y:7+o,no:1});}
  b.push({g:['a','a','a'],L:{a:'Y'},x:7.5-.5,y:4+hy,no:1});const lp=(i>>2)%9===0||hl;b.push({g:['.aa.','abba','.aa.'],L:{a:'d',b:lp?'w':'h'},x:6,y:5+hy,no:1});
  if(up){b.push({g:['a','a','a','a','a','a','a'],L:{a:E},x:13,y:4,ol:1});b.push({g:['.aaaaa.','a.....a'],L:{a:M},x:10,y:2,ol:1},{g:['aaaaa'],L:{a:M},x:11,y:2,ol:1});}
  if(hit){b.push({g:['aa...','.aaa.','...aa'],L:{a:E},x:12,y:14,ol:1});b.push({g:['.a','aa','a.','a.'],L:{a:M},x:16,y:13,ol:1});if(i<44){pqSp(b,16,18,i<40?2:1);pqSp(b,13,18,i%2);b.push({g:['a'],L:{a:'y'},x:18,y:16-(i-38),no:1});}}
  if(ng&&!(hl&&i>=52)){const t=(i-40)/12,x=Math.round(16+(8-16)*t),y=Math.round(17-22*t+16*t*t);b.push({g:['.a.','aab','.bb'],L:{a:'h',b:'y'},x:x-1,y:y-1,ol:1});if(i%3===0)plStar(b,x+2,y-2,0);}
  if(hl&&i>=54)plStar(b,13,3,(i>>1)%2+1);
  plFt(b,s,5,9,18);}},
 /* Alchemist (Alchemy, Philosopher's Stone, Mutagen): a cherry wizard in a starry pointed hat with a white beard, holding a bubbling flask; it shakes the flask, the potion turns green, purple, then gold, and the cherry itself turns to gold for a moment before a puff turns it back */
 alch:{w:16,h:21,L:84,f(b,s,i){const sh=!s&&i>=30&&i<44,ox=sh?(i%2?1:-1):0,gd=!s&&i>=48&&i<64,pf=!s&&i>=62&&i<70,liq=!s?(i<34?0:i<38?1:i<44?2:i<64?2:0):0,LQ=[['l','g','G'],['P','V','x'],['h','y','Y']][liq];
  const bd=gd?['h','y','Y']:['p','r','R'];b.push({g:pkO(10,10,'a'),L:{a:bd},x:3,y:9,d2:1,ol:1});b.push({g:['aa','a.'],L:{a:'w'},x:4,y:10,no:1});
  if(gd)b.push({g:['.w.','wkw','.w.'],L:{w:'w',k:'k'},x:5,y:11,no:1},{g:['.w.','wkw','.w.'],L:{w:'w',k:'k'},x:8,y:11,no:1});else plEy(b,6,9,12,!s&&i<2);
  b.push({g:['aaaaaa','.aaaa.','..aa..'],L:{a:['w','c','s']},x:5,y:15,ol:1});b.push(gd?{g:['.k.','k.k','.k.'],L:{k:'k'},x:7,y:13,no:1}:{g:['kk'],L:{k:'R'},x:7,y:14,no:1});
  const C=['b','B','#16507a'];b.push({g:['aaaaaaaaaaaaaa'],L:{a:C},x:1,y:8,ol:1});
  b.push({g:['.......aa.','......aa..','.....aaa..','....aaaa..','...aaaaa..','..aaaaaaa.','.aaaaaaaaa','aaaaaaaaaa'],L:{a:C},x:3,y:0,ol:1});
  b.push({g:['a'],L:{a:'y'},x:8,y:3,no:1},{g:['.a.','aya','.a.'].map(r=>r),L:{a:'Y',y:'h'},x:4,y:5,no:1},{g:['a'],L:{a:'h'},x:11,y:6,no:1},{g:['aaaaaaaaaa'],L:{a:'y'},x:3,y:7,no:1});
  const fx=11+ox;b.push({g:['a'],L:{a:'N'},x:fx+2,y:11,ol:1},{g:['a'],L:{a:'j'},x:fx+2,y:12,ol:1});b.push({g:pkO(5,5,'a'),L:{a:['w','i','j']},x:fx,y:13,ol:1});b.push({g:['.aaa.','aaaaa','.aaa.'],L:{a:LQ},x:fx,y:15,no:1},{g:['a'],L:{a:'w'},x:fx+1,y:14,no:1});
  for(let k=0;k<2;k++){const t=((sh?i*2:i)+k*6)%12;if(t<8)b.push({g:['a'],L:{a:t<4?'w':'i'},x:fx+2+((t>>1)%2?1:0)-(k?1:0),y:10-(t>>1),no:1});}
  if(!s&&i>=44&&i<48)plStar(b,fx+2,9,i<46?2:1);if(gd){for(const[x,y,o]of[[1,10,0],[14,8,3],[2,17,6],[13,18,2]]){const q=((i>>1)+o)%6;if(q<3)plStar(b,x,y,q===1?1:0);}}
  if(pf)pqPuff(b,8,13-((i-62)>>2),Math.min(3,(i-62)>>1));
  plFt(b,s,5,9,19);}},
 /* Clockwork (Clockwork Jar, Metronome, Time Machine): a tin toy cherry with a riveted band, a brass gear for a leaf and a wind-up key in its side that turns as it walks; it winds down, slumps and stops, then the key spins, it springs up with a boing and carries on */
 windup:{w:16,h:20,L:84,wi:1,f(b,s,i){const sl=!s&&i>=36&&i<58,stp=!s&&i>=50&&i<58,wd=!s&&i>=58&&i<62,bo=!s&&i>=62&&i<68,dy=sl?(i<44?0:i<50?1:2):bo?(i<65?-2:-1):0,Y=2;
  const kp=stp?0:wd?i%4:sl?(i>>2)%4:s?(i>>1)%4:(i>>2)%4,gp=stp?0:(sl?(i>>3):(i>>2))%2;
  const KB=[['.aa.','a..a','a..a','.aa.'],['.aa.','a..a','.aa.'],['aaaa'],['.aa.','a..a','.aa.']][kp],ky=9+dy+Y-(KB.length>>1);
  b.push({g:['aa'],L:{a:['s','d','D']},x:2,y:9+dy+Y,ol:1},{g:KB,L:{a:['h','y','Y']},x:-2,y:ky,ol:1});
  b.push({g:pkO(10,10,'a'),L:{a:['p','r','R']},x:3,y:4+dy+Y,d2:1,ol:1});b.push({g:['aa','a.'],L:{a:'w'},x:4,y:6+dy+Y,no:1});
  const O=pkO(10,10,'a');b.push({g:O.slice(7,9),L:{a:['s','d','D']},x:3,y:11+dy+Y,ol:1},{g:[O[7].replace(/a/g,(c,k)=>k%3===1?'w':'.')],L:{w:'w'},x:3,y:11+dy+Y,no:1});
  b.push({g:['a','.a','.a'],L:{a:'N'},x:7,y:1+dy+Y,ol:1});b.push({g:gp?['a...a','.aaa.','.aba.','.aaa.','a...a']:['..a..','.aaa.','aabaa','.aaa.','..a..'],L:{a:['h','y','Y'],b:'N'},x:8,y:-2+dy+Y,ol:1});
  const sh=(sl&&i>=48)||stp;if(bo)b.push({g:['.w.','wkw','.w.'],L:{w:'w',k:'k'},x:5,y:6+dy+Y,no:1},{g:['.w.','wkw','.w.'],L:{w:'w',k:'k'},x:8,y:6+dy+Y,no:1});else if(sl&&i>=44&&!sh)b.push({g:['kk','w.'],L:{k:'k',w:'w'},x:5,y:7+dy+Y,no:1},{g:['kk','w.'],L:{k:'k',w:'w'},x:8,y:7+dy+Y,no:1});else plEy(b,6,9,7+dy+Y,(!s&&i<2)||sh);
  b.push({g:bo?['.kk.','k..k','.kk.']:sh?['kkkk']:['kk'],L:{k:bo?'k':'R'},x:bo||sh?6:7,y:9+dy+Y-(bo?1:0)+(sh?0:0),no:1});
  if(stp&&i>=52)b.push({g:['z'],L:{z:'i'},x:13+((i>>1)%2),y:1+Y-((i-52)>>1),no:1});
  if(wd)for(const[x,y]of[[-3,6],[-3,11],[1,4]])b.push({g:['a'],L:{a:'y'},x,y:y+Y+(i%2),no:1});
  if(bo){b.push({g:['a.a.a','.a.a.'],L:{a:'d'},x:5,y:16+Y,no:1});if(i<66)plStar(b,14,2+Y,1);}
  const fy=15+Y;if(bo)b.push({g:['.a.','a.a','.a.','a.a'],L:{a:['s','d','D']},x:5,y:fy-1,no:1},{g:['.a.','a.a','.a.','a.a'],L:{a:['s','d','D']},x:9,y:fy-1,no:1});
  plFt(b,s,5,9,fy+(bo?2:0)-(bo?0:0)+0);}},
 /* Fairy Ring (Mushroom Ring, Puffball Vine, Compost): a toadstool with a red spotted cap and a cream stem for a body; its cap wobbles, it sneezes a cloud of glowing spores, and a tiny toadstool pops up beside it, then sinks back */
 shroom:{w:18,h:18,L:84,f(b,s,i){const wb=!s&&i>=30&&i<38,inh=!s&&i>=38&&i<42,ach=!s&&i>=42&&i<46,cx=wb?(i%2?1:-1):0,cy=inh?-1:ach?1:s===1?1:0;
  b.push({g:['.aaaaaa.','aaaaaaaa','aaaaaaaa','aaaaaaaa','aaaaaaaa','aaaaaaaa','.aaaaaa.'],L:{a:['c','f','F']},x:5,y:8,d2:1,ol:1});
  b.push({g:['aaaaaaaa'],L:{a:'F'},x:5,y:8,no:1});
  if(inh||ach)b.push({g:['k.','.k'],L:{k:'k'},x:6,y:10,no:1},{g:['.k','k.'],L:{k:'k'},x:10,y:10,no:1});else plEy(b,7,10,10,!s&&i<2);
  b.push(ach?{g:['.kk.','kkkk','.kk.'],L:{k:'k'},x:7,y:12,no:1}:inh?{g:['kk'],L:{k:'k'},x:8,y:13,no:1}:{g:['k..k','.kk.'],L:{k:'k'},x:7,y:12,no:1});b.push({g:['a'],L:{a:'p'},x:6,y:12,no:1},{g:['a'],L:{a:'p'},x:11,y:12,no:1});
  b.push({g:['....aaaaaaaa....','..aaaaaaaaaaaa..','.aaaaaaaaaaaaaa.','aaaaaaaaaaaaaaaa','aaaaaaaaaaaaaaaa','.aaaaaaaaaaaaaa.','..aaaaaaaaaaaa..'],L:{a:['q','r','R']},x:1+cx,y:1+cy,d2:1,ol:1});
  b.push({g:['..ff..ffff..ff..'],L:{f:'#ffd9c2'},x:1+cx,y:7+cy,no:1});
  for(const[x,y,g]of[[5,1,['ww','wc']],[10,2,['w']],[2,4,['w','c']],[8,4,['wwc','wcc']],[13,4,['wc']],[12,1,['w']]])b.push({g,L:{w:'w',c:'c'},x:x+cx,y:y+cy,no:1});
  if(!s&&i>=42&&i<72){const t=i-42;for(let k=0;k<9;k++){const a=-Math.PI*(.12+k*.095),v=.45+(k%3)*.12,x=Math.round(8.5+Math.cos(a)*(5+t*v)),y=Math.round(3+Math.sin(a)*(3+t*v*.8)-t*.12+Math.sin(t*.5+k)*.6);if((t<18||(t+k)%2===0)&&x>-3&&x<20&&y>-3)b.push({g:['a'],L:{a:t<10?'#f4ffc2':'#d5f58a'},x,y,no:1});}}
  if(!s&&i>=54&&i<80){const g=i<56?1:i<58?2:i<74?3:i<77?2:1;const MS=[['aa'],['.aa.','aaaa'],['.aa.','aaaa','.bb.']][g-1];b.push({g:MS,L:{a:['q','r','R'],b:['c','f','F']},x:15,y:17-MS.length,ol:1});if(g===3)b.push({g:['a'],L:{a:'w'},x:16,y:14,no:1});}
  plFt(b,s,6,10,16);}},
 /* Dandelion Clock (Dandelion Clock, Dandelion Field, Seed Rain): a fluffy dandelion puff with a face, a green stem and toothed leaves; a breeze blows its seeds away one by one until it is bald and embarrassed, then the fluff grows back with a poof */
 dand:{w:18,h:19,L:96,f(b,s,i){const wn=!s&&i>=28&&i<36,lv=!s&&i>=34&&i<62,bald=!s&&i>=62&&i<74,rg=!s&&i>=74&&i<86;
  const r=!s?(i<38?6:i<46?5.2:i<54?4.4:i<62?3.6:i<74?3:i<78?4:i<82?5:6):6,cx=8.5,cy=7.5;
  const G=['l','g','G'];const st0=Math.min(14,Math.floor(cy+r)-1);b.push({g:Array(17-st0).fill('aa'),L:{a:G},x:8,y:st0,ol:1});const la=s===1?-1:0,ra=s===2?-1:0;
  b.push({g:['a...','aa.a','.aaa','..aa'],L:{a:G},x:3,y:12+la,ol:1},{g:['...a','a.aa','aaa.','aa..'],L:{a:G},x:11,y:12+ra,ol:1});
  const H=[];for(let y=0;y<16;y++){let row='';for(let x=0;x<18;x++){const dx=x+.5-cx,dy=y+.5-cy,d=Math.hypot(dx,dy),an=Math.atan2(dy,dx),sp=((Math.floor((an+Math.PI)/(Math.PI*2)*18))%2===0);row+=d<=r?(r<=3?'n':'a'):(r>=5&&d<=r+1.2&&sp)?'a':'.';}H.push(row);}
  b.push({g:H,L:{a:['w','i','j'],n:['E','e','N']},x:0,y:0,ol:1});
  if(r>3){const T=[];for(let y=0;y<16;y++){let row='';for(let x=0;x<18;x++){const dx=x+.5-cx,dy=y+.5-cy,d=Math.hypot(dx,dy),an=Math.atan2(dy,dx);row+=d>2.5&&d<r-.6&&Math.abs(((an/(Math.PI*2)*12)%1+1)%1-.5)<.06*(d/2)?'j':'.';}T.push(row);}b.push({g:T,L:{j:'j'},x:0,y:0,no:1});}
  else for(const[x,y]of[[7,6],[10,7],[8,9],[9,5]])b.push({g:['a'],L:{a:'N'},x,y,no:1});
  if(wn||(lv&&i<44))b.push({g:['k.','.k'],L:{k:'k'},x:6,y:6,no:1},{g:['.k','k.'],L:{k:'k'},x:10,y:6,no:1});else plEy(b,7,10,6,(!s&&i<2)||(rg&&i<80));
  b.push(bald?{g:['kkkk'],L:{k:'k'},x:7,y:10,no:1}:{g:['k..k','.kk.'],L:{k:'k'},x:7,y:9,no:1});b.push({g:['a'],L:{a:bald?'q':'p'},x:5,y:9,no:1},{g:['a'],L:{a:bald?'q':'p'},x:12,y:9,no:1});
  if(bald&&i>=66)b.push({g:['a','b'],L:{a:'i',b:'b'},x:13,y:3+((i-66)>>2),ol:1});
  if(wn)for(const[y,o]of[[3,0],[8,3],[12,1]]){const x=-2+(i-28)*2+o;if(x<17)b.push({g:['aaa'],L:{a:'i'},x,y,no:1});}
  if(!s&&i>=34&&i<76)for(let k=0;k<10;k++){const t0=34+k*2.6,t=i-t0;if(t<0||t>16)continue;const a=[-1.9,-.4,-1.2,.3,-2.5,-.8,-1.6,0,-2.1,-1],A=a[k],sx=cx+Math.cos(A)*5.5,sy=cy+Math.sin(A)*5.5,vx=.7+.25*(k%3),vy=-.25-.18*((k*7)%3),x=Math.round(sx+t*vx+Math.sin(t*.5+k*2)*1.2),y=Math.round(sy+t*vy+Math.cos(t*.4+k)*.8);if((t<12||(t+k)%2)&&x<20&&x>-2&&y>-2)b.push({g:['w.w','.w.','.N.'],L:{w:'w',N:'N'},x:x-1,y:y-1,no:1});}
  if(rg&&i>=78&&i<86)plStar(b,i%2?2:15,i%2?3:12,(i>>1)%2+1);
  plFt(b,s,6,10,17,'G');}},
 /* Phoenix (the Phoenix legendary, Bonfire, Wildfire), drawn on half cells like the hard-award players: a round fire chick with a flickering crest, flame wings and tail, big eyes and a little beak; it flaps, bursts into a white-hot blaze, collapses into a pile of glowing ash, then a flame stirs and it pops back out of the ashes and shakes itself off */
 phoenix:{w:16,h:20,z:2,L:96,wi:1,f(b,s,i){const ph=i*.9,id=!s,fl=(cx,base,h,w,p,k)=>{const W=w+6,R=[];for(let y=0;y<h;y++){const u=(y+1)/h,hw=Math.max(.6,w/2*Math.pow(u,.75)),sw=Math.round(Math.sin(p+y*.55)*(1-u)*2.2);let r='';for(let x=0;x<W;x++){const d=Math.abs(x+.5-W/2-sw)/hw;r+=d>1?'.':y<2?'r':d<.35&&u>.35?'c':d<.7?'y':'o';}R.push(r);}b.push({g:R,L:{c:'h',y:'y',o:'o',r:'r'},x:cx-W/2,y:base-h,ol:1,...(k||{})});};
  const up=id&&i>=30&&i<40,bz=id&&i>=40&&i<52,ash=id&&i>=52&&i<88,ri=id&&i>=80&&i<88,shk=id&&i>=88&&i<94,ox=shk?((i>>1)%2?1:-1):0,dy=ri?Math.round((88-i)*1.4):0,hot=bz;
  const B=hot?{a:'w',b:'h',c:'y',d:'A'}:{a:'y',b:'A',c:'o',d:'O'};
  if(bz){fl(16,38,36,30,ph);fl(6,36,18,10,ph+2);fl(26,36,18,10,ph+4);}
  const chick=!ash||ri;
  if(chick){const X=ox,Y=dy,n0=b.length;
   fl(7+X,37+Y,8,5,ph+1);fl(25+X,37+Y,8,5,ph+3);
   const wu=up||(s===1);if(wu){b.push({g:pkO(10,6,'a'),L:{a:['A','o','O']},x:-1+X,y:15+Y,ol:1},{g:pkO(10,6,'a'),L:{a:['A','o','O']},x:23+X,y:15+Y,ol:1});b.push({g:['a.a.a'],L:{a:'y'},x:0+X,y:15+Y,ol:1},{g:['a.a.a'],L:{a:'y'},x:27+X,y:15+Y,ol:1});}
   else{b.push({g:pkO(6,10,'a'),L:{a:['A','o','O']},x:2+X,y:20+Y,ol:1},{g:pkO(6,10,'a'),L:{a:['A','o','O']},x:24+X,y:20+Y,ol:1});b.push({g:['a.a','.a.'],L:{a:'y'},x:3+X,y:30+Y,ol:1},{g:['a.a','.a.'],L:{a:'y'},x:26+X,y:30+Y,ol:1});}
   const ch=up?4:hot?12:0;fl(16+X,18+Y,10+ch,8+(ch>>1),ph);fl(11+X,19+Y,7+(ch>>1),5,ph+1.7);fl(21+X,19+Y,7+(ch>>1),5,ph+3.1);
   b.push({g:plSph(20,18),L:B,x:6+X,y:16+Y,ol:1});b.push({g:plSph(12,9),L:hot?{a:'w',b:'w',c:'h',d:'h'}:{a:'w',b:'h',c:'h',d:'y'},x:10+X,y:24+Y,no:1});
   const bl=(id&&i<2)||hot||(ri&&i<84);plE(b,11+X,20+Y,bl);plE(b,17+X,20+Y,bl);
   b.push({g:['aaaa','.aa.'],L:{a:['h','y','O']},x:14+X,y:25+Y,ol:1});b.push({g:['aa'],L:{a:'q'},x:8+X,y:26+Y,no:1},{g:['aa'],L:{a:'q'},x:22+X,y:26+Y,no:1});
   if(!ri)plFt2(b,s,10+X,18+X,34+Y,['y','Y','O']);
   if(shk)for(const[x,y,o]of[[4,22,0],[27,24,1],[9,16,1],[24,17,0]])b.push({g:['a'],L:{a:'d'},x:x+(o?1:-1)*((i-88)>>1),y:y+(i-88),no:1});
   if(id&&i>=90&&i<96)plStar(b,i%2?3:29,i%2?12:8,2);
   if(ri)for(let k=n0;k<b.length;k++){const p=b[k];p.g=p.g.slice(0,Math.max(0,36-Math.round(p.y)));}}
  if(ash){const T=i-52,P0=pkO(24,12,'a').slice(0,6),P=P0.slice(ri?Math.min(6,Math.max(0,(i-83)*1.5|0)):0);
   if(T<6)for(const[x,y]of[[10,26],[22,24],[16,20]])pqPuff(b,x,y-(T>>1),Math.min(3,T>>1));
   if(P.length){b.push({g:P,L:{a:['s','d','D']},x:4,y:37-P.length,d2:1,ol:1});const E=[[8,34],[13,32],[18,33],[23,35],[15,35],[11,36],[21,32]];E.forEach(([x,y],k)=>{if(y>=37-P.length+1){const q=((i>>1)+k*3)%7;b.push({g:['a'],L:{a:q<2?'y':q<4?'o':q<5?'r':'D'},x,y,no:1});}});
    if(T>=6&&i<74&&(i>>2)%3===0)b.push({g:['a','.','a'],L:{a:'s'},x:12+((i>>3)%2)*8,y:22-((i>>1)%4),no:1});
    if(i>=72&&i<82)fl(16,32,4+((i-72)>>1),4+((i-72)>>2),ph);}}
 }},
});
