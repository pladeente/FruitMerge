/* Overripe: the map players, profile pictures and profile frames sold in the Daily shop (v1.245). Drawn in the art packs of 18 and 22 Dec 2026 (claude/overripe-art-pack art/players and art/profile, claude/awesome-heisenberg-64yxr6 art/social). Loaded after maps.js: each is added to the table its kind already uses (PLS, AVD, FMD). Names: COS in rogue.js. Prices: DSP. */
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
});
/* Overripe profile art kit (22 Dec 2026). PFA: small helpers the pictures (pictures.js) and frames (frames.js) draw with.
   Paste it once above AVD / FMD when wiring in (NOTES.md). Everything here is plain math: no canvas, no game globals.
   A surface S(W,H) collects cells in a Map, later parts paint over earlier ones, out(px) hands every cell to the game's px(x,y,colour). */
const PFA={
 K:'#2a1a3a',TAU:Math.PI*2,
 h:(a,b)=>{const v=Math.sin(a*91.3+b*217.9)*43758.5453;return v-Math.floor(v);},
 /* signed distances (negative inside), x and y are cell centres */
 circ:(cx,cy,r)=>(x,y)=>Math.hypot(x-cx,y-cy)-r,
 ell:(cx,cy,rx,ry)=>(x,y)=>(Math.hypot((x-cx)/rx,(y-cy)/ry)-1)*Math.min(rx,ry),
 box:(cx,cy,hw,hh,rr=0)=>(x,y)=>{const qx=Math.abs(x-cx)-hw+rr,qy=Math.abs(y-cy)-hh+rr;return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-rr;},
 seg:(ax,ay,bx,by,r)=>(x,y)=>{const px=x-ax,py=y-ay,dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,(px*dx+py*dy)/(dx*dx+dy*dy||1)));return Math.hypot(px-dx*t,py-dy*t)-r;},
 poly:P=>(x,y)=>{let d=1e9,s=1;for(let i=0,j=P.length-1;i<P.length;j=i++){const[ax,ay]=P[j],[bx,by]=P[i],ex=bx-ax,ey=by-ay,wx=x-ax,wy=y-ay,t=Math.max(0,Math.min(1,(wx*ex+wy*ey)/(ex*ex+ey*ey))),qx=wx-ex*t,qy=wy-ey*t;d=Math.min(d,qx*qx+qy*qy);
   if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)s=-s;}return s*Math.sqrt(d);},
 U:(...F)=>(x,y)=>Math.min(...F.map(f=>f(x,y))),
 I:(...F)=>(x,y)=>Math.max(...F.map(f=>f(x,y))),
 D:(a,b)=>(x,y)=>Math.max(a(x,y),-b(x,y)),
 /* a shape turned by angle a round (cx,cy) */
 rot:(f,cx,cy,a)=>(x,y)=>{const c=Math.cos(-a),s=Math.sin(-a),dx=x-cx,dy=y-cy;return f(cx+dx*c-dy*s,cy+dx*s+dy*c);},
 move:(f,ox,oy)=>(x,y)=>f(x-ox,y-oy),
 /* a surface: W x H cells */
 S(W,H=W){const M=new Map(),L=[-.55,-.68,.48],ln=Math.hypot(...L),Ln=L.map(v=>v/ln),TH={2:[.5],3:[.74,.4],4:[.82,.6,.33],5:[.9,.74,.44,.24],6:[.93,.8,.64,.45,.25]};
  const o={W,H,M,
   p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H&&c)M.set(x+','+y,c);},
   g(x,y){return M.get(Math.round(x)+','+Math.round(y));},
   e(x,y){M.delete(Math.round(x)+','+Math.round(y));},
   /* the cells inside a shape */
   cells(sd){const C=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(sd(x+.5,y+.5)<0)C.push([x,y]);return C;},
   /* fill a shape with a ramp (light to dark), shaded from the upper left by its own bulge.
      q: ol outline colour (default K, 0 none), r bulge depth in cells (default 3), sph [cx,cy,r] a true sphere, flat one colour (index), lift shifts the light (+ brighter), dith dithers band edges, clip a shape it stays inside, ix(x,y) picks the ramp index itself (null: shade as usual) */
   fill(sd,R,q={}){const C=this.cells(q.clip?PFA.I(sd,q.clip):sd),inS=new Set(C.map(([x,y])=>x+','+y)),ol=q.ol===undefined?PFA.K:q.ol,r=q.r||3;
    if(ol)for(const[x,y]of C)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!inS.has((x+a)+','+(y+b)))this.p(x+a,y+b,ol);
    const hf=(x,y)=>{const v=-sd(x,y);return v<=0?0:Math.min(1,Math.sqrt(v/r));},T=TH[R.length]||TH[5];
    for(const[x,y]of C){let c;const ix=q.ix&&q.ix(x+.5,y+.5);if(ix!=null&&ix!==false)c=R[Math.max(0,Math.min(R.length-1,ix))];else if(q.flat!=null)c=R[q.flat];else{let n;
      if(q.sph){const[cx,cy,rr]=q.sph,dx=(x+.5-cx)/rr,dy=(y+.5-cy)/rr,z=Math.sqrt(Math.max(0,1-dx*dx-dy*dy));n=[dx,dy,z];}
      else{const k=1.6,gx=hf(x+1.5,y+.5)-hf(x-.5,y+.5),gy=hf(x+.5,y+1.5)-hf(x+.5,y-.5);n=[-gx*k,-gy*k,1];}
      const nl=Math.hypot(...n);let l=(n[0]*Ln[0]+n[1]*Ln[1]+n[2]*Ln[2])/nl+(q.lift||0);if(q.dith)l+=((x+y)&1?.035:-.035);
      let i=0;while(i<T.length&&l<T[i])i++;c=R[Math.min(i,R.length-1)];}
     this.p(x,y,c);}
    return C;},
   /* a one-cell line */
   line(x0,y0,x1,y1,c){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){this.p(x0,y0,c);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx;}if(e2<=dx){e+=dx;y0+=sy;}}},
   /* a letter grid at x,y: '.' skips, other letters through the palette P */
   grid(G,x,y,P){G.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')this.p(x+i,y+j,P[r[i]]||r[i]);});},
   /* a four-point twinkle: v 0 to 3 (3 = biggest) */
   twk(x,y,v,c1='#ffffff',c2='#ffd43b'){if(v<=0)return;this.p(x,y,c1);if(v>1)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])this.p(x+a,y+b,c2);if(v>2)for(const[a,b]of[[2,0],[-2,0],[0,2],[0,-2]])this.p(x+a,y+b,c2);},
   /* outline every empty cell next to a filled one (for art on no background) */
   olAll(c=PFA.K){const add=[];for(const k of M.keys()){const[x,y]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x2=x+a,y2=y+b;if(x2>=0&&y2>=0&&x2<W&&y2<H&&!M.has(x2+','+y2))add.push([x2,y2]);}}for(const[x,y]of add)this.p(x,y,c);},
   out(px){for(const[k,c]of M){const[x,y]=k.split(',').map(Number);px(x,y,c);}}};
  return o;},
 /* ramps, light to dark */
 R:{
  gold:['#fff8d0','#ffe066','#ffc61a','#e09600','#9a5c00'],silver:['#ffffff','#e4e8f0','#b8bfcc','#7d8696','#4a5060'],
  red:['#ffb3b8','#ff5a64','#e63946','#a3202c','#5e0f1a'],pink:['#ffe0ea','#ffb3c8','#ff8fab','#e0607f','#9a3050'],
  orange:['#ffe0a8','#ffb347','#fb8500','#c25400','#7a3000'],yellow:['#fffbe0','#fff07a','#ffd43b','#e0a800','#8a6200'],
  green:['#e8ffb0','#b6e36a','#7bc950','#38862a','#1d4d1a'],teal:['#d8fff8','#86e3d6','#35c2b4','#1d7d74','#0f4a46'],
  blue:['#e0f6ff','#9fe0ff','#4cc9f0','#1f7fb0','#0f4a70'],purple:['#efe0ff','#d2b4ff','#b388eb','#6b3fb0','#3a1f66'],
  wood:['#f6d7a6','#e0a868','#a9713a','#6e4420','#3e2410'],cream:['#ffffff','#fff8ea','#fff2d8','#e9d6b4','#b8a07c'],
  stone:['#e8e4ee','#c9c3d4','#8f8a99','#5f5a6b','#3a3644'],iron:['#9a95a8','#6b6578','#46415a','#2c2838','#17141f'],
  brown:['#e8c49a','#c48a52','#8a5a2e','#5a3618','#331d0c'],flesh:['#fff1e0','#ffd8b0','#f0b080','#c07848','#7a4224']}
};
const AVP=(bg,F,t,n,fn)=>({bg,N:32,F,t,n,d(px,f){const s=PFA.S(32);fn(s,f,f/F);s.out(px);}});
Object.assign(AVD,{
 /* Piggy Bank: a pink ceramic pig side on; a gold coin drops into the slot on its back, the pig dips under it and blinks, a twinkle where it went in */
 piggy:AVP('#174a4a',10,120,'Piggy Bank',(s,f)=>{const{ell,box,poly,circ,seg,R}=PFA,K=PFA.K,dip=f===5||f===6?1:0,cy=[-2,2,5.5,8.5,10.5][f];
  s.fill(ell(16,29.6,11,1.6),['#0f3636'],{ol:0,flat:0});
  for(const lx of[11,23])s.fill(box(lx,26.5+dip*.4,2,2.6,1),R.pink.slice(2),{r:2});
  if(f<5)s.fill(ell(19,cy,1.2,2.6),R.gold,{r:1.5});
  s.fill(ell(17,18.5+dip,11.2,8.3-dip*.3),R.pink,{r:4});
  s.fill(poly([[13,12.5+dip],[17,12+dip],[15.5,7+dip]]),R.pink.slice(1),{r:1.5});s.fill(poly([[8.5,12.8+dip],[13.5,12+dip],[9.5,6.5+dip]]),R.pink,{r:1.5});s.p(10,10+dip,'#e0607f');s.p(11,11+dip,'#e0607f');s.p(10,11+dip,'#e0607f');s.p(9,7+dip,'#e0607f');
  s.fill(ell(5.6,19.5+dip,2.3,3.1),['#ffe0ea','#ffb3c8','#ff8fab','#e0607f'],{r:2});s.p(5,18.5+dip,'#9a3050');s.p(5,20.5+dip,'#9a3050');
  for(const lx of[8,20])s.fill(box(lx,26.8+dip*.4,2,2.4,1),R.pink,{r:2});
  if(f===8){s.p(9,16+dip,K);s.p(10,16+dip,K);}else{s.p(10,15+dip,K);s.p(10,16+dip,K);s.p(9,15+dip,'#ffffff');}
  s.p(8,19+dip,'#ff8fab');s.p(9,19+dip,'#ff8fab');
  s.line(17,10.6+dip,21,10.6+dip,K);s.p(17,11+dip,'#9a3050');s.p(21,11+dip,'#9a3050');
  for(const[a,b]of[[28,17],[29,16],[30,17],[30,18],[29,19]])s.p(a,b+dip,'#e0607f');s.p(28,18+dip,K);
  if(f===5)s.twk(19,7,3);if(f===6)s.twk(19,7,2);if(f===7)s.twk(19,7,1);
  s.p(13,13+dip,'#ffffff');s.p(14,13+dip,'#ffffff');s.p(13,14+dip,'#ffe0ea');}),
 /* Lucky Clover: a four-leaf clover with a gold edge sways; a dewdrop glints on one leaf, gold sparkles come and go round it */
 clover:AVP('#ffe9a8',12,140,'Lucky Clover',(s,f,t)=>{const{circ,poly,U,rot,seg,R}=PFA,K=PFA.K,sw=Math.sin(t*PFA.TAU)*.07,cx=16,cy=14.5;
  for(let i=0;i<9;i++){const a=i/9;s.p(17+Math.round(Math.sin(a*2.4)*1.6+a*3),18+Math.round(a*12),'#38862a');s.p(18+Math.round(Math.sin(a*2.4)*1.6+a*3),18+Math.round(a*12),'#1d4d1a');}
  s.fill(seg(17,18,18.5,23,.9),R.green.slice(1),{r:1});s.fill(seg(18.5,23,21.5,30,.9),R.green.slice(1),{r:1});
  const leaf=(a)=>{const h=U(circ(-2.4,-8.6,3.5),circ(2.4,-8.6,3.5),poly([[-5.6,-7.6],[5.6,-7.6],[0,-1.2]]));return rot((x,y)=>h(x-cx,y-cy),cx,cy,a);};
  for(const k of[0,1,2,3]){const a=PFA.TAU/8+k*PFA.TAU/4+sw;s.fill(leaf(a),['#e8ffb0','#b6e36a','#7bc950','#4fa63a','#2f7a2a'],{r:3});
   for(let r=2;r<8;r++){const x=cx+Math.sin(a)*r,y=cy-Math.cos(a)*r;s.p(x,y,'#b6e36a');}
   for(const r of[5.5])for(const sd of[-1,1]){const ax=a+sd*.32;s.p(cx+Math.sin(ax)*r,cy-Math.cos(ax)*r,'#e8ffb0');}}
  s.fill(circ(cx,cy,1.6),['#e8ffb0','#7bc950','#38862a'],{r:1});
  const da=PFA.TAU/8+PFA.TAU/4+sw,dx=cx+Math.sin(da)*7.5,dy=cy-Math.cos(da)*7.5;s.fill(circ(dx,dy,1.5),['#ffffff','#d8f4ff','#9fe0ff'],{r:1});if(f%6<2)s.p(dx-.7,dy-.7,'#ffffff');
  for(const[x,y,ph]of[[4,5,0],[27,6,4],[26,24,8],[5,22,2],[10,29,6],[29,14,10]]){const v=(f+ph)%12;s.twk(x,y,v===0?2:v===1?3:v===2?1:0,'#ffffff','#e09600');}}),
 /* Short Fuse: an iron bomb with a hard shine; its fuse spits a spark that flares and throws embers, the bomb shivers when it flares */
 fuse:AVP('#4a1f2e',8,110,'Short Fuse',(s,f,t)=>{const{circ,box,rot,seg,R}=PFA,K=PFA.K,jx=f===3?1:f===7?-1:0;
  s.fill(PFA.ell(15+jx,29.8,9,1.8),['#3a1622'],{ol:0,flat:0});
  s.fill(circ(14.5+jx,19.5,9.6),['#c9c3d4','#8f8a99','#5f5a6b','#3d3850','#262233'],{sph:[14.5+jx,19.5,9.6]});
  for(const[x,y,c]of[[10,14,'#ffffff'],[11,14,'#ffffff'],[10,15,'#ffffff'],[9,16,'#c9c3d4'],[12,13,'#c9c3d4']])s.p(x+jx,y,c);
  s.fill(rot(box(21.6+jx,11.6,2.4,1.9,.5),21.6+jx,11.6,.75),['#e4e8f0','#b8bfcc','#7d8696','#4a5060'],{r:1.5});
  const fp=[[22.5,10],[23.5,8],[24,6],[25.5,5],[27,4.5]];for(let i=0;i<fp.length-1;i++)s.line(fp[i][0]+jx,fp[i][1],fp[i+1][0]+jx,fp[i+1][1],'#c48a52');
  s.p(23+jx,9,'#8a5a2e');s.p(25+jx,5,'#e8c49a');
  const ex=27.5+jx,ey=4,big=f%4===3,mid=f%2===1;
  if(big){s.twk(ex,ey,3,'#ffffff','#ffd43b');for(const[a,b]of[[3,-3],[-3,-3],[3,3],[-3,3]])s.p(ex+a,ey+b,'#fb8500');}
  else if(mid){s.twk(ex,ey,2,'#ffffff','#ffd43b');s.p(ex+2,ey-2,'#fb8500');s.p(ex-2,ey+2,'#fb8500');}
  else{s.p(ex,ey,'#ffffff');s.p(ex+1,ey,'#ffd43b');s.p(ex,ey-1,'#fb8500');}
  for(let k=0;k<5;k++){const u=(t+k/5)%1,a=-1.9+k*.75;const x=ex+Math.cos(a)*(2+u*5),y=ey+Math.sin(a)*(2+u*5)+u*u*4;if(u<.8)s.p(x,y,u<.3?'#ffd43b':u<.55?'#fb8500':'#a3202c');}}),
 /* Money Tree: a round little tree hung with gold coins that glint in turn; one drops, bounces on the grass and lands on the pile */
 mtree:AVP('#9fdcff',10,120,'Money Tree',(s,f,t)=>{const{circ,U,box,seg,ell,R}=PFA,K=PFA.K;
  s.fill(box(16,30,17,3),['#7bc950','#4fa63a','#38862a'],{ol:K,flat:1});for(const x of[2,6,11,21,26,30])s.p(x,27,'#4fa63a');
  s.fill(U(seg(16,29,16,18,2.2),seg(16,21,11,16,1.2),seg(16,20,21,15,1.2)),R.wood,{r:2});
  s.fill(U(circ(10,13,6),circ(22,13,6),circ(16,9,7.2),circ(16,15,6),circ(8,8,4),circ(24,8,4)),['#e8ffb0','#b6e36a','#7bc950','#38862a','#1d4d1a'],{r:4});
  const CO=[[9,10],[15,6],[22,9],[12,15],[19,14],[25,13],[6,14]];
  CO.forEach(([x,y],i)=>{if(i===4&&f>=1)return;s.fill(circ(x+.5,y+.5,1.6),R.gold,{r:1});if((f+i*3)%7===0)s.p(x,y,'#ffffff');});
  for(const[x,y]of[[22,29],[25,29],[23.5,27.6]])s.fill(circ(x,y,1.6),R.gold,{r:1});
  if(f>=1){const P=[[19,14],[19.5,18],[20,23],[21,27],[22,25],[22.5,26.5],[23.5,26.5],[23.5,26.5],[23.5,26.5]][f-1];if(f<8)s.fill(PFA.ell(P[0]+.5,P[1]+.5,f%2?1:1.6,1.6),R.gold,{r:1});if(f===8||f===9)s.twk(23,24,f===8?2:1);}}),
 /* Firefly Glade: a firefly with an orange cap and lacy wings hovers over the grass, its tail glowing brighter and dimmer; three more blink in the dark behind */
 glade:AVP('#2f4f7a',12,120,'Firefly Glade',(s,f,t)=>{const{circ,ell,rot,seg,U,R}=PFA,K=PFA.K,hv=Math.round(Math.sin(t*PFA.TAU)*1),gl=[0,1,2,3,3,2,1,0,0,1,2,1][f],up=f%2===0;
  for(const[x,y,ph]of[[4,6,0],[27,4,5],[28,22,9],[3,20,3]]){const v=(f+ph)%12;if(v<4){s.p(x,y,v===1||v===2?'#fff7a8':'#b8d040');if(v===1||v===2)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])s.p(x+a,y+b,'#3f6a3a');}}
  for(let x=0;x<32;x++){const h=3+Math.round(Math.abs(Math.sin(x*1.7))*3+Math.sin(x*.6)*1.5);for(let y=32-h;y<32;y++)s.p(x,y,y===32-h?'#2a6a4a':'#1d4d3a');}
  const Y=y=>y+hv+3,ax=22.5,ay=Y(17.5);
  if(gl>0)for(let y=0;y<32;y++)for(let x=0;x<32;x++){const d=Math.hypot(x+.5-ax,(y+.5-ay)*1.15);if(d<5+gl*1.3&&d>4&&(x+y)%2===0)s.p(x,y,gl>2?'#a8c868':gl>1?'#7a9a6a':'#4f7070');}
  s.fill(rot(ell(17,Y(7.5),2.6,6),17,Y(12),up?.55:.15),['#ffffff','#e4f4ff','#bfe2ff','#8fb8e0'],{r:2,ol:'#3a5a7a'});
  for(const lx of[11,14,17])s.line(lx,Y(17),lx-1+(lx>13?2:0),Y(20),K);
  s.fill(rot(ell(ax,ay,4.8,3.6),ax,ay,.45),gl>=2?['#ffffff','#fffbc0','#f4ff80','#d8f060','#a8c838']:['#fffbc0','#f4ff80','#d8f060','#a8c838','#6a8a20'],{r:3});
  s.fill(rot(ell(14.5,Y(14),7.2,3.7),14.5,Y(14),.22),['#7a6a5a','#4e4034','#33291f','#231c14','#17120c'],{r:2.5});
  s.line(9,Y(12),20,Y(14.5),'#d8a040');
  s.fill(rot(ell(19,Y(9.5),2.4,5.6),19,Y(13),up?.75:.35),['#ffffff','#eef8ff','#cfe8ff'],{r:2,ol:'#3a5a7a'});s.p(19,Y(6),'#ffffff');
  s.fill(ell(8,Y(12.2),3.4,2.8),['#ffd8a0','#ffb347','#fb8500','#c25400','#7a3000'],{r:2});s.p(8,Y(11),'#3a1f10');s.p(9,Y(11),'#3a1f10');
  s.fill(circ(5.5,Y(15),2.5),['#5a4a40','#3a2e26','#241c16'],{r:2});
  s.p(4,Y(14),'#ffffff');s.p(5,Y(14),'#ffffff');s.p(4,Y(15),'#ffffff');s.p(5,Y(15),K);
  s.line(5,Y(12),3,Y(7),K);s.line(3,Y(7),1,Y(5),K);s.line(7,Y(11),7,Y(5),K);s.line(7,Y(5),8,Y(3),K);
  for(let i=0;i<3;i++)s.p(20+i*1.6,ay-2.4+i*1.2,'#a8c838');}),
 /* Mushroom Ring: a red toadstool in a ring of little ones; its cap bobs, glowing spores drift up and fade */
 mring:AVP('#2b1a40',12,130,'Mushroom Ring',(s,f,t)=>{const{circ,ell,box,I,U,R}=PFA,K=PFA.K,bob=f%6<3?0:1;
  s.fill(ell(16,29.5,15,3),['#3f7a3a','#2f5a2e'],{ol:0,flat:0});
  for(let x=1;x<31;x+=2)s.p(x,27+((x*7)%3===0?0:1),'#5fa84a');
  const small=(x,y,r,cap)=>{s.fill(box(x,y+r*.6,r*.45,r*.7,.6),R.cream.slice(1),{r:1});s.fill(I(ell(x,y,r,r*.75),box(x,y-r*.5,r+1,r*.62)),cap,{r:2});s.p(x-r*.4,y-r*.45,'#ffffff');};
  small(5,25,3.2,R.purple);small(27,25.5,3,R.purple);small(10,27.5,2.2,R.orange);small(23,27.8,2.3,R.orange);
  s.fill(box(16,23.5,3.4,5.2,1.6),R.cream,{r:2});s.fill(ell(16,20.2,5,1.4),['#e9d6b4','#b8a07c'],{ol:0,r:1});
  const cy=17+bob;s.fill(I(ell(16,cy,10.5,7.4),box(16,cy-3.2,12,6.2)),R.red,{r:4});
  for(const[x,y,r]of[[11,cy-3,1.5],[17,cy-5,1.9],[21.5,cy-1.6,1.4],[14,cy-.6,1],[7.5,cy-.5,.9],[24.5,cy-4,.9]])s.fill(circ(x,y,r),['#ffffff','#fff2d8','#e9d6b4'],{ol:0,r:1});
  s.p(14,25,K);s.p(18,25,K);s.p(15,27,K);s.p(16,27,K);s.p(17,27,K);
  for(let k=0;k<7;k++){const u=(t+k/7)%1,x=16+Math.sin(k*2.1+u*4)*(4+k%3*3),y=19-u*19;if(u<.85)s.p(x,y,u<.3?'#fff7a8':u<.6?'#b6e36a':'#5f8a4a');}}),
 /* Battery: a battery cell whose four charge bars fill from the bottom; when full a bolt lights up on it and sparks jump at the terminal */
 battery:AVP('#24305a',10,130,'Battery',(s,f,t)=>{const{box,poly,R}=PFA,K=PFA.K,lv=[1,2,3,4,4,4,4,0,0,1][f],full=f>=3&&f<=6;
  s.fill(box(16,5.5,3.2,1.8,.6),R.gold,{r:1});
  s.fill(box(16,18.5,8,11.5,2.2),['#8a8fa8','#5a5f7a','#3a3e58','#262a40','#181a2c'],{r:3});
  s.fill(box(16,9.6,8,2.6,1.5),R.gold,{r:2});
  s.fill(box(16,20.5,5,8.2,1),['#173a3a'],{ol:K,flat:0});for(let y=13;y<29;y++)s.p(20,y,'#25504e');
  const BC=[R.red,R.orange,R.yellow,R.green];for(let i=0;i<lv;i++){const y=26.6-i*4.1,C=full?R.green:BC[i];s.fill(box(16,y,4,1.4,.4),C,{ol:0,r:1});}
  if(full){const B=poly([[17.5,12.5],[12.5,21],[16,21],[14.5,28],[19.5,19],[16,19]]);s.fill(B,f%2?['#ffffff','#fff8d0','#ffe066']:['#fff8d0','#ffe066','#ffc61a'],{r:1});
   const sp=[[[10,4],[22,3]],[[9,2],[23,5],[21,1]],[[11,2],[24,3]],[[10,5],[22,1],[23,6]]][f-3];for(const[x,y]of sp)s.twk(x,y,2,'#ffffff','#9fe0ff');}
  s.p(9,9,'#ffffff');s.p(9,10,'#fff8d0');for(let y=13;y<27;y++)s.p(9,y,y<16?'#c9cce0':'#8a8fa8');}),
 /* Metronome: a wooden metronome; its arm swings side to side with the gold weight on it, and ticks at each end */
 metro:AVP('#3a2350',12,90,'Metronome',(s,f,t)=>{const{poly,box,seg,rot,circ,R}=PFA,K=PFA.K,th=Math.sin(t*PFA.TAU)*.5,side=f===3?1:f===9?-1:0;
  s.fill(box(16,29.4,10,1.8,.6),R.wood.slice(1),{r:1});
  s.fill(poly([[7,28.5],[25,28.5],[19.6,9],[12.4,9]]),['#d8a068','#a9713a','#7a4a22','#5a3216','#341c0a'],{r:3});
  s.fill(poly([[11.5,26],[20.5,26],[17.5,12],[14.5,12]]),['#fff2d8','#e9d6b4','#d4bc90'],{r:2,ol:'#341c0a',flat:1});
  for(let i=-3;i<=3;i++){const a=i*.1,x=16+Math.sin(a)*11,y=24.5-Math.cos(a)*11;s.p(x,y,i%3===0?'#5a3216':'#b8a07c');}
  const px=16,py=24.5,tx=px+Math.sin(th)*21.5,ty=py-Math.cos(th)*21.5;
  s.fill(seg(px,py,tx,ty,.55),['#7d8696','#4a5060','#2c2838'],{r:1});
  const wx=px+Math.sin(th)*15,wy=py-Math.cos(th)*15;s.fill(rot(box(wx,wy,2.8,2,.6),wx,wy,th),R.gold,{r:1.5});
  s.fill(circ(px,py,1.5),R.gold,{r:1});s.fill(circ(tx,ty,.9),R.silver,{r:1});
  if(side){const x=side>0?28:4;s.twk(x,8,2,'#ffffff','#ffd43b');s.p(x+side*2,6,'#ffd43b');}}),
});
const FMQ=(W,H,X0,Y0,F,n,fn)=>({W,H,X0,Y0,F,n,d(px,f){const s=PFA.S(W,H),cx=X0+9,cy=Y0+9,{box,D}=PFA,
  G={cx,cy,X0,Y0,X1:X0+17,Y1:Y0+17,
   band:(R=2,w=3)=>D(box(cx,cy,9+w,9+w,R+w),box(cx,cy,9,9,R)),
   /* a point on the square path d cells out from the picture's edge, u 0 to 1 clockwise from the top centre */
   P:(u,d)=>{const h=9+d,L=8*h;let q=((u%1)+1)%1*L;if(q<h)return[cx+q,cy-h];q-=h;if(q<2*h)return[cx+h,cy-h+q];q-=2*h;if(q<2*h)return[cx+h-q,cy+h];q-=2*h;if(q<2*h)return[cx-h,cy+h-q];q-=2*h;return[cx-h+q,cy-h];},
   /* 0 to 1 clockwise from the top centre, for a cell */
   ang:(x,y)=>(Math.atan2(y-cy,x-cx)/PFA.TAU+1.25)%1};
  fn(s,f,f/F,G);for(let y=Y0+1;y<Y0+17;y++)for(let x=X0+1;x<X0+17;x++)s.e(x,y); /* nothing covers the picture inside its 1-cell margin */
  s.out(px);}});
const FMK={
 K:'#2a1a3a',TAU:Math.PI*2,
 h:(a,b)=>{const v=Math.sin(a*91.3+b*217.9)*43758.5453;return v-Math.floor(v);},
 /* signed distance from the picture's 18x18 box with corner radius R: 0 on the picture's edge, the band is 0 to 3 */
 rr:(X0,Y0,R)=>{const CX=X0+9,CY=Y0+9;return(x,y)=>{const qx=Math.abs(x+.5-CX)-9+R,qy=Math.abs(y+.5-CY)-9+R;return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-R;};},
 /* where on the loop a cell is, 0 to 1 clockwise from the top centre */
 ang:(X0,Y0)=>{const CX=X0+9,CY=Y0+9;return(x,y)=>(Math.atan2(y+.5-CY,x+.5-CX)/(Math.PI*2)+1.25)%1;},
 /* light from the upper left: 1 lit, -1 shade */
 lit:(X0,Y0)=>{const CX=X0+9,CY=Y0+9;return(x,y)=>-Math.cos(Math.atan2(y+.5-CY,x+.5-CX)-Math.PI/4);},
 /* a set of cells with its own outline */
 set(){const S=new Map();return{S,add(x,y,c){S.set(Math.round(x)+','+Math.round(y),c);},has(x,y){return S.has(x+','+y);},
   draw(px,ol){if(ol)for(const k of S.keys()){const[x,y]=k.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!S.has((x+a)+','+(y+b)))px(x+a,y+b,ol);}
    for(const[k,c]of S){const[x,y]=k.split(',').map(Number);px(x,y,c);}}};},
 /* a letter sprite: rows of letters, L maps letter to colour, '.' empty */
 spr(px,x0,y0,rows,L,fl){rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const ch=r[fl?r.length-1-x:x];if(ch!=='.'&&L[ch])px(x0+x,y0+y,L[ch]);}});}
};
Object.assign(FMD,{
 jack:FMQ(32,42,7,16,12,'Jackpot',(s,f0,t,G)=>{const{box,circ,seg,U,R}=PFA,K=PFA.K,{cx,cy}=G,f=(f0+8)%12,win=f>=8;
  s.fill(G.band(2),R.gold,{r:2});
  for(let i=0;i<24;i++){const[x,y]=G.P(i/24,1.5),on=(i+f0)%3===0;s.p(x,y,on?'#ffffff':'#c25400');if(on&&win)s.p(x,y,'#fff8d0');}
  /* the cabinet */
  s.fill(box(cx,8.2,10.5,6.6,2),win&&f%2?['#ffb3b8','#ff5a64','#e63946','#a3202c','#5e0f1a']:R.red,{r:2});
  s.fill(box(cx,1.6,6,1.3,.6),R.gold,{r:1});for(let i=0;i<5;i++)s.p(cx-4+i*2,1.6,(i+f0)%2?'#fff8d0':'#e09600');
  const SY={7:['#####','...#.','..#..','.#...','.#...'],c:['...g.','..g.g','.g..g','rr.rr','rr.rr'],b:['..y..','.yyy.','.yyy.','yyyyy','..Y..']},
   PAL={'#':'#e63946',g:'#38862a',r:'#e63946',y:'#ffc61a',Y:'#9a5c00'},ORD=['7','c','b'],stop=[4,6,8];
  for(let k=0;k<3;k++){const wx=cx-7+k*6,wy=4.5;s.fill(box(wx+2.5,wy+3.5,2.6,3.6,.3),['#ffffff','#fff8ea','#fff2d8'],{ol:K,r:2});
   if(f>=stop[k])s.grid(SY[7],wx+.5,wy+1.5,PAL);
   else{const off=(f*3+k*2)%7;for(const[j,sym]of[[0,ORD[(f+k)%3]],[1,ORD[(f+k+1)%3]]]){const g=SY[sym],y0=wy+off-7*j;g.forEach((r,ri)=>{const yy=Math.round(y0+ri);if(yy>=wy+.5&&yy<=wy+6.5)for(let i=0;i<5;i++)if(r[i]!=='.')s.p(wx+.5+i,yy,'#c9c3d4');});}}}
  if(win&&f%2===0)for(const[x,y]of[[2,6],[28,13],[3,13]])s.twk(x,y,2);
  /* the lever: pulled down when a spin starts */
  const pull=f===0||f===1;/* f counts from the spin's start: frame 0 of the loop is the win */s.fill(seg(cx+11.5,11,cx+13,pull?9:4,.7),R.silver,{r:1});s.fill(circ(cx+13,pull?8.5:3.5,1.5),R.red,{r:1});
  /* coins below */
  for(const[x,y]of[[cx-3,39],[cx+3,39.4],[cx,38]])s.fill(PFA.ell(x,y,1.8,1.4),R.gold,{r:1});if(f0%4===1)s.p(cx-1,37,'#ffffff');
 }),

 /* Clockwork (Clockwork Jar, Metronome, Overdrive): a riveted brass band; a big gear on the top left corner turns and drives a small one on the top right,
    and a pendulum swings under the bottom edge */
 gear:FMQ(34,44,8,12,12,'Clockwork',(s,f,t,G)=>{const{box,circ,seg,rot,U,D,R}=PFA,K=PFA.K,{cx,cy,X0,Y0}=G,BR=['#ffe9b0','#f0c060','#c8902a','#8a5a14','#4e3008'];
  const gearS=(gx,gy,r,n,a)=>{const T=[];for(let i=0;i<n;i++){const b=a+i*PFA.TAU/n;T.push(rot(box(gx+Math.cos(b)*r,gy+Math.sin(b)*r,1.3,1.2,.3),gx+Math.cos(b)*r,gy+Math.sin(b)*r,b));}return D(U(circ(gx,gy,r-.4),...T),circ(gx,gy,r*.3));};
  /* pendulum, behind the band */
  const pa=Math.sin(t*PFA.TAU)*.42,px0=cx,py0=Y0+20,bx=px0+Math.sin(pa)*9,by=py0+Math.cos(pa)*9;
  s.fill(seg(px0,py0,bx,by,.6),BR,{r:1});s.fill(circ(bx,by,2.4),BR,{sph:[bx,by,2.4]});s.p(bx-1,by-1,'#ffffff');
  s.fill(G.band(1.5),BR,{r:2});
  for(const u of[.125,.375,.625,.875,0,.25,.5,.75]){const[x,y]=G.P(u,1.5);s.p(x,y,'#4e3008');s.p(x-1,y-1,'#ffe9b0');}
  s.fill(gearS(X0-.5,Y0-.5,7,10,t*PFA.TAU/10),['#d8dde6','#b0b8c6','#8a93a6','#5f6678','#3a4050'],{r:2});
  s.fill(gearS(G.X1+2.5,Y0-2,4.6,7,-t*PFA.TAU/7*10/7+.2),BR,{r:2});
  s.fill(circ(X0-.5,Y0-.5,1.2),R.gold,{r:1});s.fill(circ(G.X1+2.5,Y0-2,.9),['#4e3008'],{ol:0,flat:0});
 }),

 /* Honeycomb (Busy Bee, Honey Pot, Pollen Count): a band of honeycomb cells with a straw skep on top; honey runs off the bottom edge in drips that swell and fall,
    and a bee flies a lap round the frame */
 hive:FMQ(32,42,7,14,12,'Honeycomb',(s,f,t,G)=>{const{box,circ,ell,seg,I,U,R}=PFA,K=PFA.K,{cx,cy,Y1}=G,HN=['#fff4b0','#ffd84a','#f4b400','#c27c00','#7a4800'];
  /* drips under the band */
  for(const[x,ph]of[[cx-5,0],[cx+1,5],[cx+6,9]]){const k=(f+ph)%12,len=k<8?k*.55:4.4,y0=Y1+3;s.fill(U(seg(x,y0,x,y0+len,.9),circ(x,y0+len,k<8?1.2+k*.08:1.8)),HN,{r:1});
   if(k>=8){const dy=(k-8)*2.4;s.fill(circ(x,y0+6+dy,1.1),HN,{r:1});}}
  const B=s.fill(G.band(2),HN,{r:2});
  for(const[x,y]of B){const row=Math.floor(y/3),ox=(row%2)*2,edge=y%3===0||(x+ox)%4===0;if(edge)s.p(x,y,'#c27c00');else if((x+ox)%4===1&&y%3===1)s.p(x,y,'#fff4b0');}
  /* skep */
  for(let i=0;i<5;i++)s.fill(ell(cx,G.Y0-2.4-i*2.3,[8.6,8,6.8,5,2.8][i],1.7),['#f6d7a6','#e0a868','#c48a52','#8a5a2e'],{r:1});
  s.fill(PFA.I(ell(cx,G.Y0-2,2,2.4),box(cx,G.Y0-3,3,2.2)),['#2a1a10'],{ol:0,flat:0});
  /* the bee */
  const[bx0,by0]=G.P(t,5),bx=Math.round(bx0),by=Math.round(by0+Math.sin(t*PFA.TAU*6));
  const wu=f%2===0;s.fill(ell(bx-.5,by-2-(wu?1:0),1.4,1.6),['#ffffff','#e4f4ff','#bfe2ff'],{r:1,ol:'#5a6a8a'});
  s.fill(ell(bx,by,2.8,1.9),['#fff4b0','#ffd84a','#f4b400'],{r:1});for(const yy of[-1,0,1]){s.p(bx-1,by+yy,K);s.p(bx+1,by+yy,K);}s.fill(circ(bx+3,by,1.3),['#4a3a2a','#2a1a10'],{r:1});s.p(bx+3,by-1,'#ffffff');
 }),

 /* Event Horizon (Singularity, Black Hole): a black band with a violet glow on its inner edge; a black hole sits on top in its bright ring,
    sparks orbit the frame and stars spiral in from the corners */
 vine:{W:34,H:43,X0:8,Y0:12,F:12,d(px,f){const{K,TAU,h}=FMK,X0=8,Y0=12,CX=X0+9,CY=Y0+9,t=f/12,sd=FMK.rr(X0,Y0,1.5),an=FMK.ang(X0,Y0),li=FMK.lit(X0,Y0),
   WD=['#f4d4a0','#d9a466','#b07a3e','#80522a','#55331a'],GR=['#d4f59a','#8fd45a','#4a9a32','#24622a'],PK=['#fff0f5','#ffb0c8','#ff6f9c','#c02a5c'],
   P=b=>b*80; /* the loop's length in cells, near enough */
  /* the band: two rows of plank, mitred at the corners, a dark line of grain broken in places, a knot on the left side; the inner bevel shaded the other way */
  for(let y=0;y<43;y++)for(let x=0;x<34;x++){const d=sd(x,y);if(d<=-1||d>3)continue;const b=an(x,y),l=li(x,y),ax=Math.abs(x+.5-CX),ay=Math.abs(y+.5-CY);
   if(d>2){px(x,y,K);continue;}
   let s=d>1?(l>.3?1:l<-.3?3:2):d>0?(l>.3?2:l<-.3?3:2):(l>.3?3:l<-.3?1:2);
   if(d>0&&d<=1&&h(Math.floor(P(b)/3),7)>.55)s=Math.min(4,s+1); /* grain on the inner plank */
   if(d>0&&Math.abs(ax-ay)<.6)s=4; /* the mitre joint */
   if(Math.abs(b-.78)<.018&&d>.2&&d<1.9)s=4; if(Math.abs(b-.78)<.008&&d>.8&&d<1.3)s=3; /* the knot */
   px(x,y,WD[s]);
   /* the vine: a strip two cells wide wrapped round the band every 10 cells, lit on its leading edge, a dark cell of shadow after it */
   const v=((P(b)+d*1.1)%10+10)%10;if(d>-.6){if(v<1)px(x,y,GR[1]);else if(v<2)px(x,y,GR[2]);else if(v<2.8)px(x,y,WD[4]);}}
  /* ivy leaves growing out of the band's edge, two a side, turned for each side, two sway poses in turn (the base cell sits on the band's outline) */
  const LA=['..k..','.kak.','kaabk','.kbk.','..k..'],LB=['...k.','..kak','.kabk','.kbk.','..k..'],
   rot=r=>{const H=r.length,W=r[0].length,o=[];for(let x=0;x<W;x++){let s='';for(let y=H-1;y>=0;y--)s+=r[y][x];o.push(s);}return o;},fl=r=>r.map(s=>s.split('').reverse().join(''));
  const leaf=(ax,ay,side,m,sw)=>{let g=sw?LB:LA;if(m)g=fl(g);for(let i=0;i<side;i++)g=rot(g);const o=[[-2,-4],[0,-2],[-2,0],[-4,-2]][side];FMK.spr(px,ax+o[0],ay+o[1],g,{k:K,a:GR[0],b:GR[2]});};
  [[X0+15,Y0-3,0,1],[X0+20,Y0+3,1,0],[X0+20,Y0+12,1,1],[X0+16,Y0+20,2,0],[X0+1,Y0+20,2,1],[X0-3,Y0+14,3,0],[X0-3,Y0+5,3,1]]
   .forEach(([x,y,sd2,m],k)=>leaf(x,y,sd2,m,(Math.floor(f/3)+k)%2));
  /* the sprout on top: a stem out of the band, a leaf either side, a bud that opens into a blossom and closes again */
  const op=[0,0,1,2,3,3,3,3,3,2,1,0][f],sx=CX-1,sw2=Math.floor(f/3)%2;
  for(let y=Y0-6;y<=Y0-3;y++){px(sx-1,y,K);px(sx,y,GR[1]);px(sx+1,y,K);}
  leaf(sx-1,Y0-5,3,1,sw2);leaf(sx+1,Y0-4,1,0,1-sw2);
  const Bd=[['.k.','kpk','kgk'],['.kk.','kpPk','kPpk','.kg.'],['.kkk.','kpypk','kPpPk','.kgk.'],['.k.k.','kpkpk','.kyk.','kpkpk','.k.k.']][op],
   by=op===3?Y0-10:op===0?Y0-9:Y0-10,bx=op>=2?sx-2:op===1?sx-1:sx-1;
  FMK.spr(px,bx,by,Bd,{k:K,p:PK[1],P:PK[2],y:'#ffd43b',g:GR[1]});
  /* the cherry pair on the bottom right corner, bobbing */
  {const bo=[0,0,0,1,1,1,0,0,0,1,1,1][f];FMK.spr(px,CX-7,Y0+18+bo,['.......kkk....','......kgak....','.....kk.k.....','....k....k....','..kkk....kkk..','.kwrrk..kwrrk.','kwrrrRkkwrrrRk','krrrRRkkrrrRRk','kRrRRZkkRrRRZk','.kRRZk..kRRZk.','..kkk....kkk..'],{k:K,g:GR[0],a:GR[2],w:'#ffb3b3',r:'#e63946',R:'#a3202c',Z:'#6d1424'});}
  /* a monarch flutters in a little loop round the top left corner, wings open and shut */
  {const a=t*TAU,bx=Math.round(X0+2+Math.cos(a)*3)-5,by=Math.round(Y0-10+Math.sin(a)*1.5),L={k:K,o:'#ffa940',O:'#c25400',w:'#ffffff'};
   FMK.spr(px,bx,by,f%2===0?['...k...k...','....k.k....','.kkk.k.kkk.','kwook.koowk','koOOkkkOOok','.kOkk.kkOk.','..kk...kk..']:['....k.k....','.....k.....','....kkk....','....kok....','....kOk....','....kOk....','.....k.....'],L);}
 }},
 /* Rind Royale: the band is a watermelon rind (red flesh with black seeds over the picture's margin, a pale rind, then two rows of striped green skin lit from the upper left),
    a glint runs round the skin; a gold crown sits on top with a ruby either side and an emerald in the middle, a shine sweeps across it and its orb twinkles;
    a drop of juice swells under the band and falls. 12 frames */
 rind:{W:30,H:46,X0:6,Y0:16,F:12,d(px,f){const{K,TAU,h}=FMK,X0=6,Y0=16,CX=X0+9,CY=Y0+9,t=f/12,sd=FMK.rr(X0,Y0,3),an=FMK.ang(X0,Y0),li=FMK.lit(X0,Y0),
   SK=['#9ff07a','#4fbf3a','#2a8a2a','#175a22'],RD=['#ff8a9a','#ff4d6a','#d42a4a','#8f1630'],RN=['#f6ffe0','#d6f0a8','#a8d080'];
  for(let y=0;y<46;y++)for(let x=0;x<30;x++){const d=sd(x,y);if(d<=-1||d>4)continue;const b=an(x,y),l=li(x,y),p=b*92;
   if(d>3){px(x,y,K);continue;}
   if(d>1){const st=((p%5)+5)%5<2,gl=Math.abs(((b-t)%1+1)%1-.5)>.486; /* wavy stripes, the glint */
    px(x,y,gl&&d>2?'#ffffff':st?(l>.3?SK[2]:SK[3]):(l>.3?SK[0]:l<-.3?SK[2]:SK[1]));continue;}
   if(d>0){px(x,y,l>.2?RN[0]:l<-.4?RN[2]:RN[1]);continue;}
   /* the flesh, shaded the other way, a seed every 7 cells with a lit cell beside it */
   const sp=((p%7)+7)%7;px(x,y,sp<1?K:l>.3?RD[3]:l<-.3?RD[1]:RD[2]);}
  /* the crown: three spikes with gold orbs, a band with a ruby either side and an emerald in the middle, a shine sweeping left to right */
  const CR=['.......k.......','......kwk......','..k...kyk...k..','.kwk..kyk..kwk.','.kyk.kyyyk.kyk.','.kyykkyyykkyGk.','.kyyyyyyyyyyGk.','kYYYyyyyyyyyGGk','kyrRyyfeEyyrRGk','kyRZyyEEEyyRZGk','kGGGGGGGGGGGGDk','.kkkkkkkkkkkkk.'],
   sh=f*1.5-2,G={k:K,w:'#ffffff',Y:'#fff4c2',y:'#ffd43b',G:'#e09600',D:'#8a5a00',r:'#ffb3b3',R:'#e63946',Z:'#8f1630',f:'#d4ffe0',e:'#5ee08a',E:'#1f8a4a'};
  CR.forEach((r,y)=>{for(let x=0;x<15;x++){const c=r[x];if(c==='.')continue;let col=G[c];if((c==='y'||c==='G'||c==='Y')&&Math.abs(x+y*.35-sh)<.9)col=G.Y;px(CX-8+x,Y0-15+y,col);}});
  if(f>=4&&f<=7){const s2=f===5||f===6?2:1,ox=CX+4,oy=Y0-13;px(ox,oy,'#ffffff');for(let i=1;i<=s2;i++){const c=i===2?'#ffd43b':'#fff4c2';px(ox-i,oy,c);px(ox+i,oy,c);px(ox,oy-i,c);px(ox,oy+i,c);}}
  /* the juice drop: swells under the bottom band, falls, splashes */
  const jx=CX+3,jy=Y0+21,J=RD;
  if(f<5)FMK.spr(px,jx-1,jy,[['.k.','kak','.k.'],['.k.','kak','.k.'],['.k.','kak','kbk','.k.'],['.k.','kak','kak','kbk','.k.'],['.k.','kak','kab','kbk','.k.']][f],{k:K,a:J[1],b:J[2]});
  else if(f<7)FMK.spr(px,jx-1,jy+(f-4)*2,['.k.','kak','kab','.k.'],{k:K,a:J[0],b:J[2]});
  else if(f===7)px(jx,jy+6,J[2]);
 }},
 /* Hellfire: a charred iron frame with cracks of cursed fire that pulse in turn round the loop, a crown of purple hellfire on top (five tongues that rise and fall
    on their own beats, bits of flame breaking off and rising), two curled ivory horns on the top corners and a skull on the bottom whose eyes burn. 12 frames */
});
