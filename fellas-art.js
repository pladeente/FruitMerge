/* Overripe: the Fellas' pictures (v1.295, the user's idea, 29 Dec). The rules, the scratch card and the pages are in fellas.js, the design in DESIGN.md "Fellas".
   FLA is the list, and a Fella's place in it is its number in every profile: add at the END, never move or take one out.
   {id, n, mk(pose) -> Map 'x,y' -> colour, ey: where its eyes are when it is a curse minion [top row, last row, first column], h: 1 = drawn on half cells (twice the detail, for rare characters)}.
   Poses, each a whole drawing: i idle, b blink, l a look the other way, r ready, a its move. The feet stand on row -1, the middle is column 0.
   A new one keeps its eye whites in EW (#fffffe) and its dark line in FK, so every colour finds them. Needs curses.js, curses2.js. */
const FK='#2a1a3a',EW='#fffffe';
/* stamps a letter grid with its own palette; ln = a dark line round it where it lies on what is there */
function fsS(o,P,x,y,rows,ln){const L=[];rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')L.push([x+i,y+j,r[i]==='K'?FK:r[i]==='W'?EW:P[r[i]]]);});if(ln)for(const[i,j]of L)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(o.g(i+a,j+b))o.s(i+a,j+b,FK);for(const[i,j,c]of L)o.s(i,j,c);return o;}
const FSP={
 spud:{a:'#4e2a20',b:'#7e4a2a',c:'#b27c40',d:'#d9ab64',e:'#f6dc9e',f:'#1f6b3a',g:'#3fa03a',h:'#9bdc5a',r:'#c23c50'},
 boo:{a:'#1e1a56',b:'#343296',c:'#5560d0',d:'#8698f2',e:'#ccd8ff',r:'#c23c74'},
 dill:{a:'#143a26',b:'#24682c',c:'#459634',d:'#7fc442',e:'#d2f08a',s:'#8ddcff',x:'#ffb020',y:'#d07c10',v:'#241636',r:'#c23c50'},
 beat:{a:'#3e0c36',b:'#741650',c:'#b22668',d:'#e2548c',e:'#ffaac0',f:'#1f6b3a',g:'#3fa03a',h:'#9bdc5a',x:'#8a4210',y:'#ffb020',z:'#ffe870',n:'#62d8ee',r:'#5c1036'},
 jam:{a:'#5c1036',b:'#9c1c34',c:'#dc3a38',d:'#ff7848',e:'#ffc890',g:'#d8f2ff',h:'#7fa8d0',l:'#fff2d8',m:'#e2c69a',r:'#e2404c',q:'#a8243c',w:'#ffffff',v:'#d8cce4',t:'#ffc020'},
 butt:{a:'#4e2a20',b:'#8a5434',c:'#c08a54',d:'#e8c08a',e:'#fdeac6',s:'#fff2da',t:'#e0c4a4',u:'#a88068',r:'#c23c50'}};
const FSM={
 /* Spud: a potato. The rest of its eyes sleep until it makes its move */
 spud(p){const o=gpN(),P=FSP.spud,A=p==='a',R=p==='r';
  fsS(o,P,-5,-2,['bba','bba']);fsS(o,P,2,-2,['bba','bba']);
  fsS(o,P,-7,-14,['....cdddcc....','..cdeeeddccc..','.cdeeeddddccb.','.cdeedddddccb.','cddedddddddccb','cddddddddddccb','cdddddddddcccb','ccdddddddccccb','.ccdddddccccb.','.bccccccccbbb.','..bbccccbbba..','....bbbbaa....']);
  fsS(o,P,-1,A?-19:-18,A?['.h...','ghg.h','.gghg','..g..','..f..']:['.....','.hh..','.ghg.','..g..','..f..']);
  if(A){fsS(o,P,-10,-13,['h..','gh.','.g.','.fg','..f'],1);fsS(o,P,7,-13,['..h','.hg','.g.','gf.','f..'],1);}else if(R){fsS(o,P,-9,-9,['hg','.f'],1);fsS(o,P,7,-9,['gh','f.'],1);}else{fsS(o,P,-9,-6,['.f','hg'],1);fsS(o,P,7,-6,['f.','gh'],1);}
  if(p==='b')fsS(o,P,-4,-9,['KKK..KKK']);else if(p==='l')fsS(o,P,-4,-10,['KW...KW','KW...KW']);else fsS(o,P,-4,-10,['.WK..WK','.WK..WK']);
  /* the sleeping eyes */const z=[[-1,-13],[4,-8],[-5,-7]];z.forEach(([x,y],i)=>{if(A||R&&i<1)fsS(o,P,x,y,['aa','WK','WK']);else fsS(o,P,x,y+1,[i?'bb':'cc']);});
  if(A)fsS(o,P,-2,-6,['KKKKK','KrrrK','.KKK.']);else fsS(o,P,-2,-6,R?['.KKK.']:['K...K','.KKK.']);return o.m;},
 /* Boo Berry: a blueberry's ghost, never quite on the ground */
 boo(p){const o=gpN(),P=FSP.boo,A=p==='a',R=p==='r',y=A?-1:R?1:0;
  fsS(o,P,-6,-16+y,A?['....cdddcc...','..cdeeeddccb.','.cdeeedddccbb','.cdeedddddcbb','cddedddddccbb','cdddddddddcbb','cdddddddddcbb','cddddddddccbb','cdddddddcccbb','ccddddddccbbb','ccdddddcccbba','ccddddcccbbba','c.cd.ccc.bb.a','..c...c...b..']:['....cdddcc...','..cdeeeddccb.','.cdeeedddccbb','.cdeedddddcbb','cddedddddccbb','cdddddddddcbb','cdddddddddcbb','cddddddddccbb','cdddddddcccbb','ccddddddccbbb','ccdddddcccbba',p==='l'?'.ccdd.ccc.ba.':'cc.ddd.cc.bba',p==='l'?'..cc...cc..b.':'c...dd..c..ba']);
  fsS(o,P,-3,-18+y,['c.d.d.c','bcdddcb','.babab.']);
  if(A){fsS(o,P,-9,-13+y,['e.e','ded','.dd','..c'],1);fsS(o,P,7,-13+y,['c.c','bcb','bb.','b..'],1);}else{fsS(o,P,-8,-8+y,['.d','dd','c.'],1);fsS(o,P,7,-8+y,['b.','bb','.a'],1);}
  if(p==='b')fsS(o,P,-4,-9,['KKK...KKK']);else{const e=p==='l'?'KKW...KKW':'WKK...WKK';fsS(o,P,-4,-12+y,A?['.KK...KK.',e,e,e,'.KK...KK.']:[e,e,e]);}
  if(A)fsS(o,P,-1,-8+y,['KKK','KrK','KrK','.K.']);else fsS(o,P,-1,-8+y,R?['.K.','.K.']:['K.K','.K.']);return o.m;},
 /* Big Dill: a pickle who knows it. The shades only come up for his move */
 dill(p){const o=gpN(),P=FSP.dill,A=p==='a',R=p==='r';
  fsS(o,P,-4,-2,['bb.','ccb']);fsS(o,P,1,-2,['ba.','bba']);
  fsS(o,P,-5,-18,['...cddc...','..deeddc..','.ddeddddc.','.deedddccb','.ddeddddcb','dedddddccb','dddddcddcb','dedddddccb','ddddddddcb','dddcddddcb','deddddcccb','dddddddccb','cddcdddcb.','cdddddccb.','.ccdcccb..','..bbbbba..']);
  fsS(o,P,-7,-10,['.dc','dc.','c..','.cb'],1);
  if(A)fsS(o,P,5,-13,['.d..','.dd.','cddd','.ccc','cb..'],1);else if(R)fsS(o,P,4,-14,['ddc','ccb','.cb','cb.'],1);else fsS(o,P,5,-10,['cb.','.cb','..b','ba.'],1);
  if(A){fsS(o,P,-4,-19,['xxxxxxxxy','xsvvxsvvy','xvvvxvvvy','.yyy.yyy.'],1);fsS(o,P,-3,-14,['KK...KK','.......','WWK.WWK','WWK.WWK']);fsS(o,P,-2,-9,['KKKKK','KEEEK'.replace(/E/g,'W'),'.KKK.']);}
  else{const l=p==='l';fsS(o,P,l?-5:-4,-14,p==='b'?['xxxxxxxxy','xvsvxvsvy','xsvvxsvvy','.yyy.yyy.']:['xxxxxxxxy','xsvvxsvvy','xvvvxvvvy','.yyy.yyy.']);fsS(o,P,l?-4:-2,-8,l?['K....','.KKK.']:R?['....K','.KKK.']:['.....K','.KKKK.']);}return o.m;},
 /* Beatroot: a beet who can not hear you */
 beat(p){const o=gpN(),P=FSP.beat,A=p==='a',R=p==='r';
  fsS(o,P,-6,-21,A?['.gh......hh..','ghhg...hhg...','fghg..ghgf.hh','.fgg.ghgf.ghg','..fd.dgf.ggf.','...d.d..df...','...dcdcd.....']:R?['......hh.....','..hh..ghg....','.ghhg.ghg.hh.','.fghg.fgf.ghg','..fgd.dg.ggf.','...dd.d.df...','....dcdcd....']:['.............','..hh...hh....','.ghhg.ghhg...','.fghg.fghg.hh','..fgd.dgf.ghg','....d.d.dgf..','....dcdcd....']);
  fsS(o,P,-7,-14,['....cdddccb...','..cddeedddccb.','.cddeeddddcccb','.cdeedddddcccb','cddddddddddccb','cddddddddddccb','cdddddddddcccb','.cddddddddccb.','.ccdddddddccb.','..ccddddcccb..','...bccccbbb...','.....bbba.....','......ba......']);
  fsS(o,P,-7,-15,['..zyyyyyyyyx..','.zy........yx.','zy..........yx']);fsS(o,P,-9,-12,['.zy','zyy','zyy','zyx','yyx','.xx'],1);fsS(o,P,7,-12,['yy.','yyx','yyx','yxx','yxx','xx.'],1);
  if(A||p==='b')fsS(o,P,-4,-9,['.K...K..','K.K.K.K.']);else fsS(o,P,-4,-10,p==='l'?['KKK.KKK','KWW.KWW','KWW.KWW']:['KKK.KKK','WWK.WWK','WWK.WWK']);
  if(A)fsS(o,P,-3,-6,['KKKKK','KrrrK','.KKK.']);else fsS(o,P,-2,-6,R?['.KK.','.KK.']:['K..K','.KK.']);
  if(A){fsS(o,P,9,-20,['.nnnn','.n..n','.n..n','nn.nn']);fsS(o,P,-11,-18,['.nn','.n.','nn.']);}else if(R)fsS(o,P,9,-17,['.nn','.n.','nn.']);return o.m;},
 /* Jammy: a jar of jam with its lid on tight. Mostly */
 jam(p){const o=gpN(),P=FSP.jam,A=p==='a',R=p==='r',up=A?-5:0;
  fsS(o,P,-4,-2,['bb.','bba']);fsS(o,P,1,-2,['bb.','bba']);
  if(A)fsS(o,P,-6,-20,['..d......c..','.dd..dc..cb.','.dcd.dcc.cc.','..dcdccccc..','..ddccccbb..','...dccccb...']);
  fsS(o,P,-6,-14,['.gddccccccb.','gddccccccbbh','gdclllllllbh','gcllllllllmh','gcllllllllmh','gcllllllllmh','gcllllllllmh','gclllllllmmh','gdcmmmmmmbbh','gcccccccbbbh','.hbbbbbbaah.','..hhhhhhhh..']);
  fsS(o,P,-7,-19+up,['...qrrvrrq....','..wrwwrwwrwv..','.rrvrrvrrvrrq.','.tttttttttttt.','wwrwwrwwrwwrwv','r.vr.vr.vr.v.q']);
  if(A){fsS(o,P,-9,-12,['b..','cb.','.bb'],1);fsS(o,P,6,-12,['..b','.bb','ba.'],1);}else if(R){fsS(o,P,-8,-9,['bb','.b'],1);fsS(o,P,6,-9,['bb','b.'],1);}else{fsS(o,P,-8,-8,['.b','b.','b.'],1);fsS(o,P,6,-8,['b.','.b','.b'],1);}
  if(p==='b')fsS(o,P,-3,-10,['KK..KK']);else if(R)fsS(o,P,-3,-10,['K....K','WK..KW']);else fsS(o,P,p==='l'?-4:-3,-11,p==='l'?['KW..KW','KK..KK','KK..KK']:['WK..WK','KK..KK','KK..KK']);
  if(A)fsS(o,P,-1,-8,['KK','KK']);else fsS(o,P,p==='l'?-3:-2,-8,R?['KKKK']:['K..K','.KK.']);return o.m;},
 /* Button: a mushroom with manners. He tips his cap */
 butt(p){const o=gpN(),P=FSP.butt,A=p==='a',R=p==='r',cap=['.....cddddcc.....','...cdeeedddccc...','..cdeeedddddcccb.','.cdeeddddddddccb.','cddedddddddddcccb','cddddddddddddccbb','bcccdddddccccccbb','.bbcccccccccbbba.','..aaaaaaaaaaaaa..'];
  fsS(o,P,-4,-2,['ub.','bbb']);fsS(o,P,2,-2,['ub.','bba']);
  fsS(o,P,-5,-12,['..sssstt..','.ssssssttu','sssssssttu','sssssssttu','sssssssttu','sssssssttu','sssssssttu','sssssssttu','.ssssstttu','..tttttuu.']);
  if(p==='b')fsS(o,P,-3,-7,['KK..KK']);else if(A)fsS(o,P,-4,-9,['.K...K.','K.K.K.K']);else fsS(o,P,-3,-8,p==='l'?['KW.KW.','KW.KW.']:['WK..WK','WK..WK']);
  fsS(o,P,p==='l'?-5:-4,-6,['b......b','bbbKKbbb','.bb..bb.']);
  if(A){fsS(o,P,-2,-14,['a.a','.a.']);fsS(o,P,-5,-23,['.......cdddcc...','....ccdeeddddcc.','..cdeeeedddddccb','.cdeeeddddddcccb','cddeeddddddcccbb','cddddddddccccbb.','bccddddcccccba..','.bbccccccbbaa...','...aaaaaaa......']);fsS(o,P,5,-15,['.st','.st','sst','stu','tu.'],1);fsS(o,P,-7,-6,['.s','s.','st'],1);}
  else{fsS(o,P,-8,R?-16:-17,cap);if(R)fsS(o,P,5,-10,['.st','sst','stu','tu.'],1);else fsS(o,P,5,-6,['t.','.t','tu'],1);fsS(o,P,-7,-6,['.s','s.','st'],1);}return o.m;}};
const FLA=[...[['frost','Slushi',[-7,-6,-9]],['blight','Half Pint',[-7,-6,-9]],['uproot','Stumpy',[-7,-6,-9]],['mealy','Fluff',[-8,-7,-1]],['slugs','Dawdle',[-11,-9,2]],['wlog','Wibbit',[-15,-10,-9]],['owat','Dribble',[-8,-7,-9]],['crot','Your Majesty',[-8,-7,-9]],['cross','Dizzy Daisy',[-12,-11,-9]],['prun','Snippa',[-99,-99,0]]].map(([id,n,ey])=>({id,n,ey,mk:p=>CUM[id].mk(p)})),
 ...[['spud','Civil Spud'],['boo','Boo Berry'],['dill','Chilly Dilly'],['beat','Beatroody'],['jam','Jammy'],['butt','Button']].map(([id,n])=>({id,n,mk:FSM[id]})),
 ...[['worms','Wriggles',[-12,-11,-9]],['mites','Mitey',[-8,-7,-9]],['cuck','Bludger',[-11,-10,-9]],['crab','Squatter',[-13,-11,0]],['udry','Parched',[-6,-5,-9]]].map(([id,n,ey])=>({id,n,ey,mk:p=>CUM[id].mk(p)}))];
/* ==== the colours: 0 normal, 1 gold, 2 cursed, 3 Fusion, 4 Fusion II. A colour maps each cell by how light it is, so the drawing keeps its shades; the eyes stay white, or glow green on a cursed one ==== */
const FLK=['Normal','Gold','Cursed','Fusion','Fusion II'],FLKC=['#fff2d8','#ffd43b','#c98cff','#ff7fb0','#5fe0d2'],
 FLR={gold:['#6a3a08','#b8740f','#eaa81e','#ffd84a','#fff6b8'],cur:['#3f1d6b','#5a2c94','#7a42c4','#a56cf0','#dcbcff'],pk:['#5e1038','#a81f63','#e8468f','#ff8dbd','#ffd9e8'],tl:['#0b3a40','#13707a','#2bb3b0','#6fe6d6','#d2fff4']},FLRB=['#ff4d6d','#ff9a3d','#ffd84a','#6fdc5a','#3fc0f0','#8a6bff','#e86bff'],
 flHx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),flLm=h=>{const[r,g,b]=flHx(h);return r*.3+g*.59+b*.11;},flMx=(a,b,t)=>{const x=flHx(a),y=flHx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('');};
/* f a Fella of FLA, p its pose, k its colour, t the step of a Fusion II's moving bands (0 to 6) */
function flMap0(f,p,k,t=0){const m=f.mk(p);if(!k)return m;const g=(i,j)=>m.get(i+','+j),B=f.ey,wide=B&&B[2]>=0||f.id==='wlog',ks=[...m.values()].filter(c=>c!==FK&&c!==EW).map(flLm).sort((a,b)=>a-b),lo=ks[Math.floor(ks.length*.04)],hi=ks[Math.floor(ks.length*.96)],o=new Map(),D=f.h?2:1;
 for(const[q,c]of m){const[i,j]=q.split(',').map(Number);if(c===FK){o.set(q,c);continue;}if(c===EW||B&&(c==='#ffffff'||c==='#fff6e6')&&j>=B[0]-1&&j<=B[1]+1&&i>=B[2]&&(wide||g(i-1,j)===FK||g(i+1,j)===FK)){o.set(q,k===2?'#9dff4a':'#ffffff');continue;}
  const s=Math.max(0,Math.min(4,Math.round((flLm(c)-lo)/(hi-lo||1)*4)));if(k<3)o.set(q,FLR[k===1?'gold':'cur'][s]);else if(k===3)o.set(q,FLR[i*1.2+j*.5<-3*D?'pk':'tl'][s]);else{const b=FLRB[((Math.floor((i+j)/(3*D))-t)%7+7)%7];o.set(q,s<2?flMx(b,'#2a1040',.6-.25*s):s>2?flMx(b,'#ffffff',(s-2)*.3):b);}}return o;}
/* the dark line round it: every Fella has one, in every colour (v1.298, the user: "some don't have them"). Duet's bring their own (ln), the others get it here: a cell beside every edge cell that is not dark already, under the feet too */
function flLine(m){const o=new Map();for(const[q,c]of m){if(c===FK)continue;const[x,y]=q.split(',').map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const r=(x+a)+','+(y+b);if(!m.has(r))o.set(r,FK);}}for(const[q,c]of m)o.set(q,c);return o;}
const flMap=(f,p,k,t)=>{const m=flMap0(f,p,k,t);return f.ln?m:flLine(m);};
/* ==== the glow of the rare colours (the user, 31 Dec): flat rings of light round the drawing, on whole cells, dimmer outwards, that breathe. t counts eighths of a second; it comes round every FLT steps. The rings are kept a drawing (FLGC): only the colours move ==== */
const FLT=28,FLGC=new Map(),FLGA=['','cc','80','40'],FLGK=[null,['#ffd84a','#ffb020','#e07c10'],['#9dff4a','#8a4ad8','#6a30b4'],0,0];
/* numbers in a flat field, and only from the cells at the edge: the nearest one is always there (v1.298: 10 times quicker for the finer ones) */
function flRing(m,D){const R=5*D,A=[];let a=1e3,b=-1e3,c=1e3,e=-1e3;for(const q of m.keys()){const k=q.indexOf(','),x=+q.slice(0,k),y=+q.slice(k+1);A.push(x,y);a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);e=Math.max(e,y);}
 a-=R;c-=R;const w=b+R-a+1,h=e+R-c+1,F=new Float32Array(w*h).fill(99),K=[],o=[];for(let x=-R;x<=R;x++)for(let y=-R;y<=R;y++){const r=Math.hypot(x,y)/D;if(r<=4.7)K.push([x,y,r]);}for(let n=0;n<A.length;n+=2)F[(A[n+1]-c)*w+A[n]-a]=-1;
 for(let n=0;n<A.length;n+=2){const x=A[n]-a,y=A[n+1]-c,p=y*w+x;if(F[p-1]<0&&F[p+1]<0&&F[p-w]<0&&F[p+w]<0)continue;for(const[u,v,r]of K){const q=p+v*w+u;if(F[q]>r)F[q]=r;}}
 for(let y=0;y<h&&y+c<0;y++)for(let x=0;x<w;x++){const r=F[y*w+x];if(r>=0&&r<9)o.push([x+a,y+c,r]);}return o;}
function flGlow(m,k,t,put,D=1,key){if(!k)return;let L=key&&FLGC.get(key);if(!L){L=flRing(m,D);if(key)FLGC.set(key,L);}const g=[0,.25,.5,.5,.25,0,-.2][Math.floor(t/4)%7];
 for(const[i,j,r]of L){if(r<=1){put(i,j,FK);continue;}const n=r<=2.1+g*.5?1:r<=3.1+g?2:r<=4.1+g?3:0;if(!n)continue;put(i,j,(k<3?FLGK[k][n-1]:k===3?(i*1.2+j*.5<-3*D?['#ff8dbd','#e8468f','#c02c74']:['#6fe6d6','#2bb3b0','#1c8c92'])[n-1]:FLRB[((Math.floor((Math.atan2(j+8*D,i)/Math.PI+1)*3.5)+Math.floor(t/4))%7+7)%7])+FLGA[n]);}}
/* over it: glints on gold and Fusion II, wisps that rise off a cursed one, sparks that jump between the halves of a Fusion */
function flBits(b,k,t,put,D=1){if(!k)return;const[x0,x1,y0,y1]=b,w=x1-x0+1,h=y1-y0+1,P=(x,y,c)=>{for(let a=0;a<D;a++)for(let e=0;e<D;e++)put(Math.round(x)*D+a,Math.round(y)*D+e,c);},X0=x0/D,Y0=y0/D,WW=w/D,HH=h/D;
 if(k===1||k===4)for(let n=0;n<3;n++){const s=(t+n*9)%FLT;if(s>5)continue;const x=X0+[.16,.86,.6][n]*WW,y=Y0+[.22,.42,.02][n]*HH,c=k===1?'#fffbd8':'#ffffff',e=k===1?'#ffd84a':FLRB[(n*3+Math.floor(t/2))%7];P(x,y,c);if(s>0&&s<5)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])P(x+a,y+b,s===2||s===3?c:e);if(s===2||s===3)for(const[a,b]of[[2,0],[-2,0],[0,2],[0,-2]])P(x+a,y+b,e);}
 if(k===2)for(let n=0;n<4;n++){const s=(t+n*7)%FLT/FLT,x=X0+[.05,.35,.7,.98][n]*WW+(Math.floor(s*8)%2?1:0),y=Y0+HH*(.75-s*.95);if(s>.86)continue;P(x,y,s<.5?'#b4ff5a':'#7ac83a');if(s<.6)P(x,y+1,s<.3?'#7ac83a':'#7a42c4');if(s<.3)P(x,y+2,'#7a42c4');}
 if(k===3){const s=t%14;if(s<5){const y=Y0+HH*(t%28<14?.1:.55),x=X0+WW*.5-3;for(let i=0;i<=s+2;i++)P(x+i,y+[0,1,0,-1,0,1,0][i],i<3?'#ffd9e8':'#d2fff4');}}}
/* ==== icons: a Fella of each colour for the tabs, and the scratch card ==== */
const FLCI=['.KKKKKKKKKKKKKKKKKKKKK..','KpppppppppppppppppppqK..','KpKKKKKpKKKKKpKKKKKpqK..','KpKSssKpKSssKpKSssKpqK..','KpKSsSKpKwwwKpKsSsKpqK..','KpKsSsKpKwrwKpKSsSKpqK..','KpKSssKpKwwwKpKsSsKpqK..','KpKKKKKpKKKKKpKKKKKpqK..','KpppppppppppppppppppqK..','KpKKKKKpKKKKKpKKKKKpqK..','KpKSssKpKSssKpKwwwKpqK..','KpKsSsKpKsSsKpKwrwKpqK..','KpKSsSKpKSssKpKwswKpqK..','KpKssSKpKsSsKpKsSKKKqK..','KpKKKKKpKKKKKpKKKyyyKK..','KppppppppppppppKyYYyyoK.','KpKKKKKpKKKKKpKyYyyyyyoK','KpKwwwKpKSssKpKyYyKKyyoK','KpKwrwKpKsSsKpKyyyKyyyoK','KpKwwwKpKSsSKpKyyyyyyyoK','KpKwwwKpKsSsKppKyyyyyoK.','KpKKKKKpKKKKKppqKoooooK.','KqqqqqqqqqqqqqqqqKKKKK..','.KKKKKKKKKKKKKKKKKK.....'],FLCP={p:'#8a5bd6',q:'#5a349c',s:'#a9afc2',S:'#e4e7ef',w:'#fff2d8',r:'#e2404c',y:'#ffc020',Y:'#ffe870',o:'#b8740f'};
if(typeof PXL!=='undefined'){const cv=()=>{const e=document.createElement('canvas');e.width=e.height=24;return e;};
 for(let k=0;k<5;k++)PXL['fel'+k]=()=>{const e=cv(),c=e.getContext('2d'),f=FLA[[12,7,11,14,0][k]],m=flMap0(f,'i',k,2);let a=99,b=99,x=-99,y=-99;for(const q of m.keys()){const[i,j]=q.split(',').map(Number);a=Math.min(a,i);b=Math.min(b,j);x=Math.max(x,i);y=Math.max(y,j);}const X=Math.round((23-x-a)/2),Y=Math.round((23-y-b)/2);c.fillStyle=FK;for(const q of m.keys()){const[i,j]=q.split(',').map(Number);for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])c.fillRect(i+X+u,j+Y+v,1,1);}for(const[q,w]of m){const[i,j]=q.split(',').map(Number);c.fillStyle=w;c.fillRect(i+X,j+Y,1,1);}return e;};
 PXL.felcard=()=>{const e=cv(),c=e.getContext('2d');FLCI.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.'){c.fillStyle=r[i]==='K'?FK:FLCP[r[i]];c.fillRect(i,j,1,1);}});return e;};}
