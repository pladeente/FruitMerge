/* ---------- the depth map (maps.js; v1.165, the user's UI detour, 9 Dec): the screen between the shop and the jar. The map fills the box; tap the sign of the jar that is up next for its Contract, Skip and Start.
 Art direction (the user: "the boss animations look beautiful", the first try was noisy and lazy): calm flat planes in three shades, dark outlines, no pixel noise, one big subject. The depth goes down in three ledges, each a step lower and darker, joined by stairs cut in the rock: Jar 1 on the top ledge, Jar 2 on the middle one, the boss's lair on the floor. Colours come from the boss's arena (ARENA in fx.js), so every boss has its own place; a boss with a set piece of its own (MAPS[id]) adds it over the ledges.
 World 96x160 cells, pets.js pkRen parts, cached: the still world once per boss, moving sprites per pose. A cherry walks down the path to the jar that is up next. ---------- */
const MW=96,MH=160,MPC={};
const mhx=h=>{if(h[0]!=='#')h=FXP[h]||'#ff00ff';h=h.slice(1);if(h.length===3)h=[...h].map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255];},
 mmx=(a,b,t)=>{const A=mhx(a),B=mhx(b);return '#'+A.map((v,i)=>Math.max(0,Math.min(255,Math.round(v+(B[i]-v)*t))).toString(16).padStart(2,'0')).join('');},
 mlu=c=>{const[r,g,b]=mhx(c);return(r*.3+g*.59+b*.11)/255;},
 mL=(c,t)=>mmx(c,'#fff2d8',t),mD=(c,t)=>mmx(c,'#0e0716',t),m3=(c,a=.24,b=.34)=>[mL(c,a),c,mD(c,b)], /* a colour as light, mid, dark */
 mh=(a,b=0)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;},
 mdz=(x,y)=>(x+y)%2===0, /* the one dither: a clean checker on the rows between two bands */
 mG=(f,w,h,x0=0,y0=0)=>{const R=[];for(let y=0;y<h;y++){let r='';for(let x=0;x<w;x++)r+=f(x+x0,y+y0)||'.';R.push(r);}return R;},
 mB=(x0,y0,w,h,f,L,o={})=>Object.assign({g:mG(f,w,h,x0,y0),L,x:x0,y:y0},o), /* a part over a box; f takes world cells */
 mFr=t=>Math.floor(t*12);
/* thick strokes to a part (posts, reeds, the leech's body): segs [x0,y0,x1,y1,thick] */
function mSeg(segs,ch,L,o={}){let X0=1e9,Y0=1e9,X1=-1e9,Y1=-1e9;for(const[a,b,c,d,t]of segs){X0=Math.min(X0,a-t,c-t);Y0=Math.min(Y0,b-t,d-t);X1=Math.max(X1,a+t,c+t);Y1=Math.max(Y1,b+t,d+t);}X0=Math.floor(X0);Y0=Math.floor(Y0);
 const w=Math.ceil(X1)-X0+1,h=Math.ceil(Y1)-Y0+1,G=Array.from({length:h},()=>Array(w).fill('.'));
 for(const[a,b,c,d,t]of segs){const n=Math.ceil(Math.hypot(c-a,d-b)*3)+1,r=t/2;for(let k=0;k<=n;k++){const x=a+(c-a)*k/n,y=b+(d-b)*k/n;for(let j=Math.floor(y-r);j<=Math.ceil(y+r);j++)for(let i=Math.floor(x-r);i<=Math.ceil(x+r);i++)if((i+.5-x)**2+(j+.5-y)**2<=r*r+.15){const gy=j-Y0,gx=i-X0;if(G[gy]&&gx>=0&&gx<w)G[gy][gx]=ch;}}}
 return Object.assign({g:G.map(r=>r.join('')),L,x:X0,y:Y0},o);}
/* ---- the ground: the horizon, two ledge edges, the floor ---- */
const MFH=8,mT=x=>31+Math.round(Math.sin(x*.19)+Math.sin(x*.07+1)*.8),mEA=x=>60+Math.round(Math.sin(x*.09+1)*2+Math.sin(x*.23)*.7),mEB=x=>104+Math.round(Math.sin(x*.11+2)*2+Math.sin(x*.21+1)*.7),
 mZ=(x,y)=>y<mT(x)?0:y<mEA(x)?1:y<mEA(x)+MFH?2:y<mEB(x)?3:y<mEB(x)+MFH?4:5; /* 0 sky, 1 top ledge, 2 its rock face, 3 middle ledge, 4 its face, 5 the floor */
/* the path: a spline through MPK, sampled into MPP; MPI are the samples the three stops stand on; MD the distance of each cell from it */
const MPK=[[55,30],[52,33],[42,40],[26,46],[24,52],[36,57],[56,59],[61,64],[63,71],[58,78],[48,84],[36,90],[30,97],[29,104],[29,112],[27,120],[25,130],[30,141],[40,146],[48,147],[56,147]],MST=[3,11,19];
/* v1.165.5 (the user's mark): jar 2's stop moved to the left of its ledge, clear of the bosses' set pieces. MPCLR are the cherry's boxes on stops 1 and 2: mpBg drops any small set-piece prop there, since the set piece draws over the cherry */
const MPCLR=[[19,29,34,47],[29,73,44,91]];let MPP=null,MPI=[],MD=null;
function mpPath(){if(MPP)return;MPP=[];for(let s=0;s<MPK.length-1;s++){const p0=MPK[Math.max(0,s-1)],p1=MPK[s],p2=MPK[s+1],p3=MPK[Math.min(MPK.length-1,s+2)];if(MST.includes(s))MPI.push(MPP.length);
  const n=Math.max(4,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])*2));for(let i=0;i<n;i++){const t=i/n,t2=t*t,t3=t2*t,f=(a,b,c,d)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);MPP.push([f(p0[0],p1[0],p2[0],p3[0]),f(p0[1],p1[1],p2[1],p3[1])]);}}
 MD=new Float32Array(MW*MH).fill(99);for(const[px,py]of MPP)for(let y=Math.floor(py-5);y<=py+5;y++)for(let x=Math.floor(px-5);x<=px+5;x++){if(x<0||y<0||x>=MW||y>=MH)continue;const d=Math.hypot(x+.5-px,y+.5-py),k=y*MW+x;if(d<MD[k])MD[k]=d;}}
const mpd=(x,y)=>x<0||y<0||x>=MW||y>=MH?99:MD[y*MW+x];
/* ---- the palette: from the boss's arena ---- */
function mpPal(id){const A=(typeof ARENA!=='undefined'&&ARENA['B_'+id])||{sky:['#1c1230','#5a3a6a'],sk:['#3e2c50','#24182e'],sun:['#ffd6a5',.3,.4,10],sc:'hills'},SK=A.sk||[mmx(A.gr||A.sky[1],A.sky[1],.5),mD(A.gr||A.sky[1],.1)],k0=SK[0],k1=SK[1],s1=A.sky[1],gr=mmx(k0,s1,.45);
 return{A,sky:[A.sky[0],mmx(A.sky[0],s1,.5),s1],far:mmx(k0,s1,.35),near:k1,
  l1:m3(mL(gr,.16),.18,.3),l2:m3(gr,.16,.32),l3:m3(mD(gr,.22),.14,.3),fc:[mL(k1,.16),mmx(k1,gr,.4),mD(k1,.2)],fl:[mD(gr,.42),mD(gr,.56),mD(gr,.68)],
  path:m3(mlu(gr)>.42?mmx(gr,'#5a3418',.55):mmx(gr,'#e8c48c',.52),.2,.3),rock:m3(mmx(k1,'#8f8a99',.5),.22,.32),sun:A.sun?A.sun[0]:'#ffd6a5',st:!!A.st,cl:A.cl&&A.cl.c||[mL(s1,.2),s1],wc:A.wc||['#ffffff'],wx:A.wx,sc:A.sc};}
/* ---- skylines: two layers of silhouette on the horizon, by the arena's scenery ---- */
function mSkyL(sc,x,far){const o=far?13:0,X=x+o;switch(sc){
 case'trees':case'leaf':{const p=far?9:7,c=Math.floor(X/p),cx=c*p+p/2,h=(far?10:7)+Math.floor(mh(c,far)*5),d=Math.abs(X+.5-cx);return h-d*1.6-((Math.floor(h-d*1.6))%3===0?1:0);}
 case'mounts':{const p=far?30:22,c=Math.floor(X/p),cx=c*p+p/2+(mh(c,3)-.5)*6,h=(far?15:9)+mh(c,far+5)*5;return h-Math.abs(X+.5-cx)*(far?1:.9);}
 case'mesa':{const p=far?26:20,c=Math.floor(X/p),d=Math.abs(X+.5-(c*p+p/2)),w=p*.3;return d<w?(far?12:8)+Math.round(mh(c)*3):d<w+3?(far?12:8)-(d-w)*3:2;}
 case'dunes':case'waves':return(far?7:4)+Math.sin(X*.13+far)*3+Math.sin(X*.05)*2;
 case'city':case'hall':case'gears':{const p=5,c=Math.floor(X/p);return(far?9:5)+Math.floor(mh(c,far+9)*(far?8:6));}
 case'castle':{const c=Math.floor(X/16),i=X%16;return i<5?(far?14:10)+(i%2?1:0):(far?8:5)+((i&1)?1:0);}
 case'grave':{if(far)return 4+Math.sin(X*.08)*2;const i=X%12;return i>=3&&i<7?(i===3||i===6?5:6):i===9?7:i>=8&&i<11&&i!==9?3:2;}
 case'hedge':{const i=X%14;return i<9?(far?9:6):(far?6:3)+(i===11?4:0);}
 case'swamp':return far?5+Math.sin(X*.1)*2:2+Math.sin(X*.23)*1.2;
 default:return(far?9:5)+Math.sin(X*.09+far*2)*3+Math.sin(X*.21)*1.2;}}
/* ---- still props, hand drawn ---- */
const MPR={rock:['..aaaa..','.aaaaaa.','aaaaaaaa','aaaaaaaa','.aaaaaa.'],rk2:['.aaa.','aaaaa','aaaaa'],tuft:['a.a.a','.aaa.','aaaaa'],
 bone:['a.....a','aaaaaaa','a.....a'],skull:['.aaa.','aaaaa','abaab','.aaa.','.a.a.'],
 reed:['.....c.....','....cc..c..','....cc.cc..','..c.cc.cc..','.cc.cc.cc..','.cc.g..cc..','.cc.g..g...','.g..g..g.l.','.g.lg..g.l.','lg.lg.lg.l.','.gllg.lgll.','..lgggggl..'],
 pine:['....a....','...aaa...','..aaaaa..','...aaa...','..aaaaa..','.aaaaaaa.','..aaaaa..','.aaaaaaa.','aaaaaaaaa','.aaaaaaa.','aaaaaaaaa','....t....','....t....'],
 bush:['..aaaa..','.aaaaaa.','aaaaaaaa','aaaaaaaa','.aaaaaa.'],lamp:['.yyy.','yyyyy','.ddd.','..d..','..d..','..d..','..d..','..d..','..d..','..d..','..d..','..d..','.ddd.','ddddd'],
 crate:['aaaaaa','abaaba','aabbaa','aabbaa','abaaba','aaaaaa'],stone:['.aaaaa.','aaaaaaa','aabbbaa','aaabaaa','aaabaaa','aaaaaaa','aaaaaaa'],cross:['..a..','aaaaa','..a..','..a..','..a..','.aaa.'],
 cactus:['...a...','..aaa..','a.aaa..','a.aaa.a','aaaaa.a','..aaaaa','..aaa..','..aaa..','..aaa..'],
 dtree:['..a.....a..','..a..a..a..','...a.a.a...','a..aaaa..a.','.a..aa..a..','..a.aa.a...','...aaaa....','....aa.....','....aa.....','....aa.....','...aaaa....','..aaaaaa...']};
function mProp(b,k,x,y,L,o={ol:1,d2:1}){b.push(Object.assign({g:MPR[k],L,x,y},o));}
/* set dressing by the arena's scenery, a few hand-drawn props on each ledge, kept off the path and the signs */
function mDress(b,P){const sc=P.sc,G=m3(mmx('#38862a',P.l2[1],.4),.22,.4),W={a:['E','n','N'],b:'N'},S=P.rock,sl=[[8,40],[70,40],[88,52],[48,47],[6,76],[28,86],[50,74],[90,96],[12,124],[80,126],[88,142],[66,138]];
 sl.forEach(([x,y],i)=>{if(mpd(x+3,y+3)<5)return;const k=sc==='trees'||sc==='leaf'?(i%3?'pine':'bush'):sc==='city'||sc==='hall'||sc==='gears'?(i%3===0?'lamp':'crate'):sc==='grave'?(i%2?'stone':'cross'):sc==='dunes'||sc==='mesa'?(i%3?'cactus':'rk2'):sc==='hedge'?'bush':sc==='swamp'?'reed':i%2?'rock':'rk2';
  const g=MPR[k],h=g.length,L=k==='pine'?{a:G,t:['n','N','N']}:k==='bush'?{a:G}:k==='lamp'?{y:['h','y','Y'],d:['d','D','k']}:k==='crate'?W:k==='stone'||k==='cross'?{a:S,b:S[2]}:k==='cactus'?{a:G}:k==='reed'?{c:['#b06a3a','#7a3e1e','#4a2210'],g:G,l:G}:{a:S};
  if(i>=8&&(sc==='trees'||sc==='leaf')&&k==='pine')return;b.push({g,L,x,y:y-h+5,d2:1,ol:1});});}
/* the common world: sky, sun, skyline, the three ledges and their faces, the path with stairs. P the palette */
function mpWorld(b,P){const sk=P.sky;
 b.push(mB(0,0,MW,34,(x,y)=>y<9?(y>=7&&mdz(x,y)?'b':'a'):y<19?(y>=17&&mdz(x,y)?'c':'b'):'c',{a:sk[0],b:sk[1],c:sk[2]},{no:1}));
 if(P.st)for(let i=0;i<16;i++){const x=Math.floor(mh(i,3)*94)+1,y=Math.floor(mh(i,4)*15)+1;b.push({g:['a'],L:{a:'#fff6d8'},x,y,no:1});}
 if(P.A.sun){const[c,u,v,r]=P.A.sun,R=Math.max(7,Math.min(12,Math.round(r*.8))),x=Math.round(u*MW-R/2),y=Math.round(4+v*14-R/2);b.push({g:pkO(R,R,'a'),L:{a:m3(c,.3,.25)},x,y,d2:1,ol:1});b.push({g:['aa...','a....','...a.','.....','..a..'],L:{a:mD(c,.18)},x:x+Math.round(R*.25),y:y+Math.round(R*.3),no:1});}
 for(const far of[1,0]){b.push(mB(0,8,MW,26,(x,y)=>{const h=mSkyL(P.sc,x,far);return y>=mT(x)-Math.round(h)&&y<mT(x)+1?'a':'';},{a:far?P.far:P.near},{no:1}));if(P.sc==='swamp')for(const[x,fl]of far?[[20,0],[58,1],[84,0]]:[[6,1],[40,0],[72,1]])b.push({g:fl?pkR(MPR.dtree):MPR.dtree,L:{a:far?P.far:P.near},x,y:mT(x+5)-11-(far?3:0),no:1});}
 const L1=P.l1,L2=P.l2,L3=P.l3,F=P.fc,Fl=P.fl;
 b.push(mB(0,20,MW,MH-20,(x,y)=>{const z=mZ(x,y);if(!z)return '';
  if(z===1||z===3){const e=z===1?mEA(x):mEB(x),top=z===1?mT(x):mEA(x)+MFH;if(y>=e-1)return z===1?'A':'D';if(y===top)return z===1?'c':'f';return z===1?'b':'e';}
  if(z===2||z===4){const e=z===2?mEA(x):mEB(x),j=y-e,o=z===2?0:3,c=Math.floor((x+o)/5),i=(x+o)%5,dk=y===e+MFH-1;if(dk||j===0)return 'k';if(j===1)return 'm';return i===0?'l':i===4||mh(c,z)>.75&&i===3?'n':'m';}
  const j=y-mEB(x)-MFH;if(j===0)return 'h';return j<20?'g':j<22?(mdz(x,y)?'G':'g'):j<36?'G':j<38?(mdz(x,y)?'K':'G'):'K';},
  {A:L1[0],b:L1[1],c:L1[2],D:L2[0],e:L2[1],f:L2[2],l:F[0],m:F[1],n:F[2],k:mD(F[2],.5),h:L3[2],g:L3[1],G:Fl[0],K:Fl[1]},{no:1}));
 /* the path: packed earth, stairs where it crosses a rock face */
 /* the path: */
 b.push(mB(0,26,MW,MH-26,(x,y)=>{const d=mpd(x,y);if(d>2.1)return '';const z=mZ(x,y);if(z===2||z===4){const e=z===2?mEA(x):mEB(x);return (y-e)%2?'s':'S';}return d>1.3?'q':'p';},{p:P.path[1],q:P.path[2],s:P.path[0],S:P.path[2]},{ol:1}));}
/* the stop signs: a wooden sign for a jar, a pennant with a mini boss, a banner with the boss beside a lair with no set piece */
const MDG={1:['.a.','aa.','.a.','.a.','aaa'],2:['aa.','..a','.a.','a..','aaa'],ck:['....aa','...aa.','aa.aa.','.aaa..','..a...']};
const mIcon=(id,x,y)=>{const s=typeof PXD!=='undefined'&&PXD[icn(id)];if(!s)return null;const g=s.trim().split('\n').map(r=>r.trim()),L={};for(const r of g)for(const ch of r)if(ch!=='.')L[ch]=ch;return{g,L,x,y,no:1};};
/* the sign that is up next blinks a gold outline (a tinted copy drawn one cell out each way) */
function mpGlow(k,sg){return MPC['g|'+k]||(MPC['g|'+k]=(()=>{const c=document.createElement('canvas');c.width=sg.cv.width;c.height=sg.cv.height;const x=c.getContext('2d');x.drawImage(sg.cv,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#ffd43b';x.fillRect(0,0,c.width,c.height);return c;})());}
function mpSign(k){return MPC['s|'+k]||(MPC['s|'+k]=(()=>{const[ty,id,dn]=k.split(':'),b=[],wd={a:['E','n','N']},pl={a:['n','N','N']};let w=16,h=18;
 if(ty==='j'){b.push({g:Array(9).fill('aa'),L:pl,x:7,y:9,ol:1});b.push({g:Array(7).fill('aaaaaaaaaaaa'),L:wd,x:2,y:2,d2:1,ol:1});
  if(dn)b.push({g:MDG.ck,L:{a:['l','g','G']},x:5,y:3,ol:1});else b.push({g:MDG[id],L:{a:'c'},x:6,y:3,no:1});}
 else if(ty==='m'){w=18;h=25;b.push({g:Array(22).fill('aa'),L:pl,x:2,y:2,ol:1});b.push({g:['aaaaaaaaaaaaaaaa'],L:pl,x:1,y:2,ol:1});
  b.push({g:[...Array(14).fill('aaaaaaaaaaaaaa'),'aaaaaa..aaaaaa','aaaaa....aaaaa','aaaa......aaaa'],L:{a:dn?['l','g','G']:['q','r','R']},x:3,y:3,d2:1,ol:1});
  const I=dn?{g:MDG.ck,L:{a:['h','c','s']},x:7,y:8,ol:1}:mIcon(id,4,4);if(I)b.push(I);}
 else{w=22;h=32;for(const x of[1,18])b.push({g:Array(30).fill('aaa'),L:pl,x,y:2,ol:1});b.push({g:['a'.repeat(20)],L:{a:['n','N','N']},x:1,y:3,ol:1});
  b.push({g:[...Array(18).fill('a'.repeat(14)),'aaaaaa..aaaaaa','aaaaa....aaaaa','aaaa......aaaa'],L:{a:['m','r','z']},x:4,y:4,d2:1,ol:1});const I=mIcon(id,5,6);if(I)b.push(I);
  for(const x of[0,17])b.push({g:['.a.','aaa','.a.'],L:{a:['h','y','Y']},x,y:0,ol:1});}
 return{cv:pkRen(b,w,h),w,h};})());}
/* the player who walks the path (v1.166: a look, COS.pl, opened by awards; '' is the cherry). PLS[id] = {w, h, L the idle loop in frames at 12 fps, nb:1 no bob on the steps, q:1 walks twice as fast, wi:1 gets the frame while walking too (the Watermelon's roll), f(b,s,i)}: push the parts for step s (0 stand, 1 and 2 the two steps) and idle frame i (0 to L-1). Feet at the bottom middle. plFt the two feet, plEy two eyes (shut when bl), plCh the cherry's stalk and body */
const plFt=(b,s,x0,x1,y,c='N')=>{const fy=s?(s===1?[y-1,y]:[y,y-1]):[y,y];b.push({g:['aa'],L:{a:c},x:x0,y:fy[0],ol:1});b.push({g:['aa'],L:{a:c},x:x1,y:fy[1],ol:1});},
 plEy=(b,x0,x1,y,bl)=>{for(const x of[x0,x1])b.push(bl?{g:['k'],L:{k:'k'},x,y:y+1,no:1}:{g:['w','k'],L:{w:'w',k:'k'},x,y,no:1});},
 plCh=(b,fl,ox=0,oy=0)=>{const G={a:['l','g','G']};b.push({g:['.a..','..a.','..a.','...a','...a'],L:G,x:5+ox,y:oy,ol:1});b.push({g:fl?['aaaa.','.aaaa','...aa']:['.aaa.','aaaaa','..aaa'],L:G,x:7+ox,y:oy,ol:1});b.push({g:pkO(10,10,'a'),L:{a:['p','r','R']},x:1+ox,y:4+oy,d2:1,ol:1});};
const PLS={
 '':{w:12,h:17,L:48,f(b,s,i){plCh(b);b.push({g:['aa','a.'],L:{a:'w'},x:3,y:6,no:1});plFt(b,s,3,7,15);plEy(b,4,7,8,!s&&i<2);b.push({g:['kk'],L:{k:'R'},x:5,y:11,no:1});}},
 /* Cool Cherry: sunnies with a glint that sweeps across, a smirk, the leaf flicks on the second step; it lifts the shades and winks */
 cool:{w:12,h:17,L:72,f(b,s,i){plCh(b,s===2);plFt(b,s,3,7,15);const up=!s&&i>=40&&i<56,gy=up?(i===40||i===55?6:5):8;
  if(up){const wk=i>=45&&i<51;plEy(b,4,7,8,0);if(wk)b.push({g:['ww','ww'],L:{w:'r'},x:7,y:8,no:1},{g:['kk'],L:{k:'k'},x:7,y:9,no:1});}
  const p=s?-9:i-12,L=(cx,cy)=>cx+cy-1===p||cx+cy===p?'w':cx===0&&cy===1?'V':'x',row=cy=>[0,1,2].map(cx=>L(cx,cy)).join('');
  b.push({g:['kkkkkkkk',row(1)+'..'+row(1),row(2)+'..'+row(2)],L:{k:'k',x:'x',w:'w',V:'V'},x:2,y:gy,no:1});b.push({g:['..k','kk.'],L:{k:'R'},x:5,y:10,no:1});}},
 /* Orange: dimpled peel and a leaf; the dimples shift on each step as it rolls along; it peels a strip off its top that springs back */
 orange:{w:16,h:17,L:72,f(b,s,i){const pe=s?0:i>=36&&i<52?Math.min(4,1+((i-36)>>1)):0,sq=!s&&(i===52||i===53),dy=sq?1:0;
  b.push({g:['a','a'],L:{a:'N'},x:7,y:0+dy,ol:1});b.push({g:s===1?['aaa.','aaaa','.aa.']:['.aaa','aaaa','aa..'],L:{a:['l','g','G']},x:8,y:dy,ol:1});
  const B=pkO(12,12,'a');b.push({g:B,L:{a:['A','o','O']},x:2,y:3+dy,d2:1,ol:1});const dx=s===1?1:s===2?-1:0,on=(x,y)=>B[y]&&B[y][x]==='a'&&B[y][x-1]==='a'&&B[y][x+1]==='a';
  for(const[x,y]of[[1,5],[10,3],[2,9],[10,8],[6,2],[8,10],[3,11],[9,5],[5,6]])if(on(x+dx,y))b.push({g:['a'],L:{a:'O'},x:2+x+dx,y:3+dy+y,no:1});
  b.push({g:['aa','a.'],L:{a:'w'},x:4,y:5+dy,no:1});plEy(b,6,9,8+dy,!s&&i<2);b.push({g:['k..k','.kk.'],L:{k:'k'},x:6,y:11+dy,no:1});plFt(b,s,5,9,15);
  if(pe){const E=[[10,3],[11,4],[12,5],[13,6]],S=[[11,2],[12,1],[13,1],[14,2]];for(let k=0;k<pe;k++){b.push({g:['a'],L:{a:'c'},x:E[k][0],y:E[k][1],no:1});b.push({g:['a'],L:{a:k===pe-1?'O':'o'},x:S[k][0],y:S[k][1],ol:1});}}}},
 /* Sour Lemon: squinting, puckered, pointed ends; a shudder runs through it with sour lines beside its head */
 lemon:{w:16,h:17,L:72,f(b,s,i){const sh=!s&&i>=40&&i<54,ox=sh?(i%2?1:-1):0;
  b.push({g:['a','a'],L:{a:'N'},x:7+ox,y:3,ol:1});b.push({g:['..aa','aaaa','aa..'],L:{a:['l','g','G']},x:8+ox,y:2,ol:1});
  const Y={a:['h','y','Y']};b.push({g:pkO(12,10,'a'),L:Y,x:2+ox,y:5,d2:1,ol:1});b.push({g:['a','a'],L:Y,x:1+ox,y:9,ol:1},{g:['a','a'],L:Y,x:14+ox,y:9,ol:1});
  b.push({g:['aa','a.'],L:{a:'w'},x:4+ox,y:6,no:1});  if(sh)b.push({g:['kk'],L:{k:'k'},x:5+ox,y:10,no:1},{g:['kk'],L:{k:'k'},x:9+ox,y:10,no:1});else b.push({g:['k.','.k','k.'],L:{k:'k'},x:5+ox,y:9,no:1},{g:['.k','k.','.k'],L:{k:'k'},x:9+ox,y:9,no:1});
  b.push({g:['.a.','aka','.a.'],L:{a:'q',k:'z'},x:7+ox,y:11,no:1});plFt(b,s,5,9,16);
  if(sh&&i%4<2)b.push({g:['a.','.a','a.'],L:{a:'d'},x:0,y:4,no:1},{g:['.a','a.','.a'],L:{a:'d'},x:14,y:4,no:1});}},
 /* Strawberry Kid: a leafy cap with a stalk, seeds that twinkle one after another; it tips its cap and bows */
 straw:{w:12,h:17,L:72,f(b,s,i){const t=!s&&i>=40&&i<56,cy=t?(i===40||i===55?-1:-2):0,bw=t&&i>=43&&i<53?1:0;
  const R=['.aaaaaaaa.','aaaaaaaaaa','aaaaaaaaaa','aaaaaaaaaa','aaaaaaaaaa','.aaaaaaaa.','.aaaaaaaa.','..aaaaaa..','..aaaaaa..','...aaaa...','....aa....'];
  b.push({g:R,L:{a:['q','r','R']},x:1,y:5+bw,d2:1,ol:1});const tw=(i>>2)%8;
  [[2,1],[5,1],[8,1],[1,4],[9,4],[2,7],[7,7],[4,9]].forEach(([x,y],k)=>b.push({g:['a'],L:{a:k===tw?'w':'h'},x:1+x,y:5+bw+y,no:1}));
  b.push({g:['aa','a.'],L:{a:'p'},x:2,y:6+bw,no:1});plEy(b,4,7,8+bw,bw||(!s&&i<2));b.push({g:['kk'],L:{k:'R'},x:5,y:11+bw,no:1});
  b.push({g:['...aaaa...','.aaaaaaaa.','aa.aaaa.aa'],L:{a:['l','g','G']},x:1,y:3+cy+bw,ol:1});b.push({g:['.a','.a','a.'],L:{a:['l','g','G']},x:5,y:0+cy+bw,ol:1});plFt(b,s,3,7,16);}},
 /* Grape Gang: three grapes, each with its own face; the right one wanders off on a stretched stalk and gets yanked back */
 grape:{w:18,h:17,L:84,f(b,s,i){const wd=s?0:i>=36&&i<60?(i<42?1+((i-36)>>1):3):i===60?-1:0,jo=!s&&i===60?-1:0,G={a:['l','g','G']},Pu={a:['P','V','x']};
  const gr=(x,y,e,m)=>{b.push({g:pkO(6,6,'a'),L:Pu,x,y,ol:1});plEy(b,x+1+(e>0?1:0),x+4+(e<0?-1:0),y+2,0);b.push(m);};
  const tb=s===1?-1:0;b.push({g:['.a','a.','a.'],L:G,x:8,y:0+tb+jo,ol:1});b.push({g:['aa.','.aa'],L:G,x:10,y:0+tb+jo,ol:1});
  gr(6,3+tb+jo,0,{g:['kk'],L:{k:'k'},x:8,y:7+tb+jo,no:1});gr(3,8,0,{g:['k'],L:{k:'k'},x:5,y:12,no:1});
  if(wd>1)b.push({g:['a'.repeat(wd)],L:{a:'G'},x:11,y:8,no:1});const lk=wd===3&&i>=44&&i<52?(i<48?-1:1):0;
  gr(9+wd,8,lk,{g:['kk','.a'],L:{k:'k',a:'q'},x:11+wd,y:12,no:1});plFt(b,s,4,11,15);}},
 /* Pineapple Punk: a crown worn as a mohawk, a diamond rind, angry brows; it headbangs, eyes shut and yelling */
 pine:{w:12,h:18,L:72,f(b,s,i){const hb=!s&&i>=40&&i<58,d=hb&&(i>>1)%2?1:0,cx=hb?((i>>1)%2?1:-1):0;
  const O=pkO(10,11,'a'),in_=(x,y)=>O[y-1]&&O[y+1]&&O[y-1][x]==='a'&&O[y+1][x]==='a'&&O[y][x-1]==='a'&&O[y][x+1]==='a';b.push({g:O,L:{a:['h','y','Y']},x:1,y:5+d,d2:1,ol:1});b.push({g:O.map((r,y)=>[...r].map((c,x)=>in_(x,y)&&((x+y)%4===1||(x-y+40)%4===1)?'a':'.').join('')),L:{a:'E'},x:1,y:5+d,no:1});
  b.push({g:pkM(['..a.','a.aa','.aaa','..aa','...a']),L:{a:['l','g','G']},x:2+cx,y:0+d,ol:1});
  if(hb)b.push({g:['kk'],L:{k:'k'},x:3,y:10+d,no:1},{g:['kk'],L:{k:'k'},x:7,y:10+d,no:1},{g:['kk','kk'],L:{k:'k'},x:5,y:12+d,no:1});
  else{plEy(b,4,7,9,!s&&i<2);b.push({g:['k.','.k'],L:{k:'k'},x:3,y:7,no:1},{g:['.k','k.'],L:{k:'k'},x:7,y:7,no:1},{g:['kk'],L:{k:'k'},x:5,y:12,no:1});}plFt(b,s,3,7,17);}},
 /* Peach: soft, blushing, a crease and a leaf, fuzz that shimmers; a fly lands on its head, it looks up and shakes it off */
 peach:{w:16,h:17,L:84,f(b,s,i){const fp=s?null:i>=30&&i<42?[15-Math.round((i-30)*5/11),Math.round((i-30)*3/11)+((i>>1)%2)]:i>=42&&i<56?[10,3]:i>=56&&i<66?[10-(i-56),3-Math.round((i-56)*3/10)]:null,sh=!s&&i>=52&&i<56?(i%2?1:-1):0,up=!s&&i>=42&&i<52;
  const B=pkO(12,11,'a').map((r,y)=>[...r].map((c,x)=>c!=='a'?c:x>8||(x>6&&(x+y)%2)?'b':c).join(''));b.push({g:B,L:{a:['c','f','F'],b:['p','p','q']},x:2+sh,y:4,d2:1,ol:1});
  b.push({g:['a','a','.a'],L:{a:'F'},x:7+sh,y:4,no:1});b.push({g:['a','a'],L:{a:'N'},x:8+sh,y:2,ol:1});b.push({g:['.aa','aaa','a..'],L:{a:['l','g','G']},x:9+sh,y:1,ol:1});
  const fz=(i>>2)%4;[[4,6],[11,7],[5,12],[10,11]].forEach(([x,y],k)=>{if(k===fz)b.push({g:['a'],L:{a:'w'},x:x+sh,y,no:1});});
  if(up)for(const x of[6,9])b.push({g:['k','w'],L:{w:'w',k:'k'},x:x+sh,y:8,no:1});else plEy(b,6+sh,9+sh,8,!s&&i<2);b.push({g:['k..k','.kk.'],L:{k:'k'},x:6+sh,y:11,no:1});plFt(b,s,5,9,16);
  if(fp)b.push({g:[(i%2?'a':'.'),'k'],L:{a:'i',k:'k'},x:fp[0],y:fp[1]-1,no:1});}},
 /* Grumpy Rock: no legs, so it hops; heavy brows, a frown, cracks and moss; a pebble crumbles off and it scowls harder */
 rock:{w:16,h:16,L:72,nb:1,f(b,s,i){const oy=s===1?-2:s===2?-1:0,y0=6+oy,pb=!s&&i>=40&&i<58,mad=!s&&i>=46&&i<60;
  b.push({g:['...aaaaa....','..aaaaaaaa..','.aaaaaaaaaa.','aaaaaaaaaaa.','aaaaaaaaaaaa','aaaaaaaaaaaa','aaaaaaaaaaaa','.aaaaaaaaaaa','.aaaaaaaaaa.','..aaaaaaaa..'],L:{a:['s','d','D']},x:1,y:y0,d2:1,ol:1});
  b.push({g:['a.','.a','.a'],L:{a:'D'},x:2,y:y0+5,no:1},{g:['.a','a.'],L:{a:'D'},x:10,y:y0+6,no:1},{g:['.aa.','aaaa'],L:{a:['l','g','G']},x:4,y:y0-1,ol:1});
  const by=mad?1:0;b.push({g:['kk.','..k'],L:{k:'k'},x:3,y:y0+2+by,no:1},{g:['.kk','k..'],L:{k:'k'},x:8,y:y0+2+by,no:1});plEy(b,4,9,y0+4,(!s&&i<2)||mad);
  b.push({g:['.kk.','k..k'],L:{k:'k'},x:5,y:y0+7,no:1});
  if(pb){const py=[0,1,2,4,5,5,5,5,5][Math.min(8,(i-40)>>1)];b.push({g:['aa','aa'],L:{a:['s','d','D']},x:13,y:y0+3+py-(i>=48&&i<50?1:0),ol:1});if(i>=48&&i<52)b.push({g:['a..a'],L:{a:'d'},x:12,y:y0+9,no:1});}}},
 /* Ghost Cherry: a sheet with eye holes and a waving hem, its stalk poking through; it floats, then throws up its arms: boo! */
 ghost:{w:14,h:18,L:72,nb:1,f(b,s,i){const boo=!s&&i>=44&&i<58,dy=s?(s===1?-1:0):boo?-2:[0,-1,-1,0][(i>>3)%4],p=(i>>2)%4,x0=1,y0=5+dy;
  b.push({g:['.a..','..a.','..a.','...a'],L:{a:['l','g','G']},x:5,y:y0-4,ol:1});b.push({g:['.aaa.','aaaaa','..aaa'],L:{a:['l','g','G']},x:7,y:y0-4,ol:1});
  if(boo)b.push({g:['a.','aa','aa'],L:{a:['w','i','j']},x:0,y:y0+3,ol:1},{g:['.a','aa','aa'],L:{a:['w','i','j']},x:12,y:y0+3,ol:1});
  const fr=[0,1].map(r=>[...Array(12)].map((_,x)=>r?((x+p)%4===1?'a':'.'):((x+p)%4===3?'.':'a')).join(''));
  b.push({g:['....aaaa....','..aaaaaaaa..','.aaaaaaaaaa.','.aaaaaaaaaa.','aaaaaaaaaaaa','aaaaaaaaaaaa','aaaaaaaaaaaa','aaaaaaaaaaaa','aaaaaaaaaaaa','aaaaaaaaaaaa',...fr],L:{a:['w','i','j']},x:x0,y:y0,d2:1,ol:1});
  b.push({g:['k','k'],L:{k:'k'},x:x0+3,y:y0+3,no:1},{g:['k','k'],L:{k:'k'},x:x0+8,y:y0+3,no:1});if(!s&&i<2&&!boo)b.push({g:['j','j'],L:{j:'j'},x:x0+3,y:y0+3,no:1},{g:['j','j'],L:{j:'j'},x:x0+8,y:y0+3,no:1});
  b.push(boo?{g:['.kk.','kkkk','.kk.'],L:{k:'k'},x:x0+4,y:y0+6,no:1}:{g:['kk'],L:{k:'k'},x:x0+5,y:y0+6,no:1});if(boo&&i%4<2)b.push({g:['a..','.a.'],L:{a:'d'},x:0,y:y0-2,no:1},{g:['..a','.a.'],L:{a:'d'},x:11,y:y0-2,no:1});}},
 /* Bee Cherry: stripes, antennae and buzzing wings; it hovers along and loops the loop */
 bee:{w:18,h:17,L:72,nb:1,f(b,s,i){const lp=!s&&i>=40&&i<58,a=lp?(i-40)/18*Math.PI*2:0,ox=lp?Math.round(Math.sin(a)*3):0,oy=(lp?Math.round(-Math.sin(a/2)*3):0)+(s?(s===1?-1:0):(i>>3)%2?-1:0),x=4+ox,y=5+oy,up=i%2||s===1;
  for(const wx of[x-2,x+9])b.push({g:up?['.aaa.','aaaaa','aaaaa','.aaa.']:['aaaa','.aa.'],L:{a:['w','i','j']},x:wx+(up?-1:wx<x?0:0),y:up?y-3:y,ol:1});
  b.push({g:pkO(10,10,'a').map((r,j)=>j===6||j===8?r.replace(/a/g,'b'):r),L:{a:['h','y','Y'],b:'x'},x,y,d2:1,ol:1});
  b.push({g:['.k','k.','k.'],L:{k:'k'},x:x+2,y:y-3,no:1},{g:['k.','.k','.k'],L:{k:'k'},x:x+6,y:y-3,no:1});b.push({g:['aa','a.'],L:{a:'w'},x:x+2,y:y+1,no:1});
  plEy(b,x+3,x+6,y+2,!s&&i<2);b.push({g:['kk'],L:{k:'R'},x:x+4,y:y+4,no:1},{g:['k'],L:{k:'k'},x:x+5,y:y+10,no:1});}},
 /* Cherry in a Box: a box with feet and a this-way-up arrow; the flaps open, the cherry peeks out, looks around and ducks back */
 box:{w:16,h:21,L:84,f(b,s,i){const op=!s&&i>=36&&i<62,pk=!s?(i<40?0:i<42?1:i<44?3:i<56?5:i<58?3:i<60?1:0):0,lk=i>=46&&i<50?-1:i>=50&&i<54?1:0;
  if(op){b.push({g:['aaaaaaaaaaaa'],L:{a:'x'},x:2,y:5,no:1});if(pk){const cy=6-pk;plCh(b,0,2,cy-4);if(pk>=3){b.push({g:['aa','a.'],L:{a:'w'},x:5,y:cy+2,no:1});plEy(b,6+(lk<0?-1:0),9+(lk>0?1:0),cy+2,0);}}}
  b.push({g:Array(10).fill('a'.repeat(12)),L:{a:['E','n','N']},x:2,y:6,d2:1,ol:1});b.push({g:['..a..','.aaa.','a.a.a','..a..','..a..'],L:{a:'N'},x:6,y:9,no:1});b.push({g:['aa','aa'],L:{a:'c'},x:3,y:7,no:1});
  if(op)b.push({g:['..a','.aa','aa.'],L:{a:['E','E','n']},x:0,y:3,ol:1},{g:['a..','aa.','.aa'],L:{a:['E','E','n']},x:13,y:3,ol:1});else b.push({g:['.'+'a'.repeat(10)+'.','a'.repeat(12)],L:{a:['f','E','n']},x:2,y:4,ol:1},{g:['a','a'],L:{a:'n'},x:7,y:4,no:1});
  plFt(b,s,5,9,17);for(const p of b)p.y+=3;}},
 /* Speedster: a sweatband with tails that stream behind, motion lines; it walks the map twice as fast and jogs on the spot */
 speed:{w:16,h:17,L:72,q:1,f(b,s,i){const jg=!s&&i>=36&&i<60,js=jg?1+((i>>1)%2):s,d=jg&&(i>>1)%2?1:0,w=(i>>1)%2||s===2;
  plCh(b,s===2,3,d);b.push({g:[pkO(10,10,'a')[2].replace(/a/g,'b')],L:{b:['w','w','s']},x:4,y:6+d,no:1});
  b.push({g:w?['aaaa','..aa','.a..','a...']:['.aa.','a.aa','.aa.','a...'],L:{a:'w'},x:0,y:5+d,ol:1});
  b.push({g:['aa','a.'],L:{a:'w'},x:6,y:7+d,no:1});plEy(b,7,10,8+d,!s&&i<2);b.push({g:['k..k','.kk.'],L:{k:'k'},x:7,y:11+d,no:1});
  if(s)b.push({g:['aaa'],L:{a:'d'},x:0,y:10,no:1},{g:['aa'],L:{a:'d'},x:1,y:13,no:1});if(jg){const sy=5+((i-36)>>2)%4;b.push({g:['a','a'],L:{a:['i','b','B']},x:14,y:sy,ol:1});}plFt(b,js,6,10,15);}},
 /* Munky: the cherry in a monkey suit, ears, a tail, long arms that swing; it scratches its head, then eats a banana */
 munky:{w:16,h:17,L:96,f(b,s,i){const sc=!s&&i>=28&&i<44,bn=!s&&i>=48&&i<80,bt=bn?Math.min(3,(i-48)>>3):0,ch=bn&&(i>>1)%2,E={a:['E','n','N']};
  b.push({g:['..a','.a.','a..','a..','.a.'],L:{a:['n','n','N']},x:13,y:8,ol:1});b.push({g:['.a..','..a.','..a.','...a'],L:{a:['l','g','G']},x:7,y:1,ol:1},{g:['.aaa.','aaaaa'],L:{a:['l','g','G']},x:9,y:1,ol:1});
  b.push({g:pkO(3,3,'a'),L:E,x:1,y:7,ol:1},{g:pkO(3,3,'a'),L:E,x:12,y:7,ol:1},{g:['a'],L:{a:'f'},x:2,y:8,no:1},{g:['a'],L:{a:'f'},x:13,y:8,no:1});
  b.push({g:pkO(10,10,'a'),L:E,x:3,y:4,d2:1,ol:1});b.push({g:['.aaaaaa.','aaaaaaaa','aaaaaaaa','.aaaaaa.'],L:{a:['c','f','F']},x:4,y:8,no:1});
  plEy(b,6,9,8,sc||(!s&&i<2));b.push(ch?{g:['.kk.','.kk.'],L:{k:'k'},x:6,y:10,no:1}:{g:['k..k','.kk.'],L:{k:'k'},x:6,y:10,no:1});
  const la=s===1?-1:0,ra=s===2?-1:0;b.push({g:['a','a','a','b'],L:{a:'N',b:'f'},x:2,y:11+la,ol:1});
  if(sc){const hx=(i>>1)%2;b.push({g:['b.','a.','a.','.a','.a'],L:{a:'N',b:'f'},x:11+hx,y:2,ol:1});}else b.push({g:['a','a','a','b'],L:{a:'N',b:'f'},x:13,y:11+ra,ol:1});
  if(bn)b.push({g:[['..a','.aa','aa.','a..'],['..a','.aa','aa.','b..'],['...','.aa','ab.','b..'],['...','...','bb.','b..']][bt],L:{a:['h','y','Y'],b:'Y'},x:3,y:8,ol:1});plFt(b,s,5,9,15);}},
 /* MC Cherry: a cap on backwards, a gold chain, half-shut eyes; it nods to the beat while notes float up */
 mc:{w:14,h:17,L:72,f(b,s,i){const d=!s&&i%12<3?1:0;plCh(b,0,1,1+d);
  b.push({g:['..aaaaa..','.aaaaaaa.','aaaaaaaaa'],L:{a:['b','b','B']},x:2,y:3+d,ol:1},{g:['aaaa'],L:{a:'B'},x:0,y:5+d,ol:1},{g:['a'],L:{a:'h'},x:6,y:3+d,no:1});
  b.push({g:['k','k'],L:{k:'R'},x:5,y:9+d,no:1},{g:['k','k'],L:{k:'R'},x:8,y:9+d,no:1},{g:['k'],L:{k:'k'},x:5,y:10+d,no:1},{g:['k'],L:{k:'k'},x:8,y:10+d,no:1},{g:['..k','kk.'],L:{k:'R'},x:6,y:11+d,no:1});
  b.push({g:['a......a','.b....b.','..abab..'],L:{a:'y',b:'Y'},x:2,y:11+d,no:1},{g:['aa','ab'],L:{a:'h',b:'y'},x:5,y:14+d,ol:1});plFt(b,s,4,8,16);
  if(!s)for(const o of[0,6]){const t=(i+o)%12;if(t<9)b.push({g:['.a','.a','aa'],L:{a:'w'},x:12,y:7-t+(o?2:0),ol:1});}}},
 /* Deep Diver: a brass helmet with a round window, the cherry's face inside, bolts, boots; bubbles rise from the valve, then a big burst */
 diver:{w:14,h:20,L:72,f(b,s,i){const bu=!s&&i>=44&&i<62;
  b.push({g:['aa','aa'],L:{a:['s','d','D']},x:6,y:2,ol:1});b.push({g:Array(4).fill('a'.repeat(10)),L:{a:['f','F','e']},x:2,y:14,ol:1});b.push({g:pkO(12,12,'a'),L:{a:['h','Y','N']},x:1,y:4,d2:1,ol:1});
  b.push({g:pkO(10,9,'a'),L:{a:['s','d','D']},x:2,y:6,ol:1});b.push({g:pkO(8,7,'a'),L:{a:['p','r','R']},x:3,y:7,no:1});
  for(const[x,y]of[[2,10],[11,10],[6,6],[6,14]])b.push({g:['a'],L:{a:'D'},x:x+(y===6||y===14?0.5:0),y,no:1});
  plEy(b,5,8,9,!s&&i<2);b.push(bu?{g:['kk','kk'],L:{k:'k'},x:6,y:11,no:1}:{g:['kk'],L:{k:'R'},x:6,y:12,no:1});b.push({g:['aa','a.'],L:{a:'i'},x:4,y:8,no:1});
  const ft=s?(s===1?[17,18]:[18,17]):[18,18];b.push({g:['aaa','aaa'],L:{a:['d','D','k']},x:2,y:ft[0],ol:1},{g:['aaa','aaa'],L:{a:['d','D','k']},x:8,y:ft[1],ol:1});
  for(const o of bu?[0,2,4,7]:[0,6]){const t=(i+o*2)%12;if(t<6)b.push({g:[bu&&o%4===0?'aa':'a'],L:{a:'i'},x:7+((t>>1)%2?1:-1)+(o>3?2:0),y:3-Math.floor(t/2),ol:1});}}},
 /* Little Devil: horns, a pitchfork, a pointed tail that flicks, a fanged grin; it cackles while the fork's prongs flame */
 devil:{w:16,h:17,L:72,f(b,s,i){const ck=!s&&i>=40&&i<58,d=ck&&(i>>1)%2?1:0,fl=(i>>3)%2;
  b.push({g:fl?['...a','..aa','.a..','a...']:['..aa','..a.','.a..','a...'],L:{a:['r','R','z']},x:12,y:9,ol:1});
  b.push({g:['a.a','aaa'],L:{a:['s','d','D']},x:0,y:2+d,ol:1},{g:Array(12).fill('a'),L:{a:['n','n','N']},x:1,y:4+d,ol:1});if(ck&&i%4<2)b.push({g:['a.a'],L:{a:'o'},x:0,y:1+d,no:1});
  b.push({g:pkO(10,10,'a'),L:{a:['p','r','R']},x:3,y:4+d,d2:1,ol:1});b.push({g:['a'],L:{a:'R'},x:2,y:10+d,ol:1});
  b.push({g:['a.','aa'],L:{a:['c','s','d']},x:3,y:2+d,ol:1},{g:['.a','aa'],L:{a:['c','s','d']},x:11,y:2+d,ol:1});b.push({g:['aa','a.'],L:{a:'w'},x:5,y:6+d,no:1});
  if(ck)b.push({g:['kk'],L:{k:'k'},x:5,y:9+d,no:1},{g:['kk'],L:{k:'k'},x:9,y:9+d,no:1},{g:['kkkk','kwwk','.kk.'],L:{k:'k',w:'q'},x:6,y:11+d,no:1});
  else{b.push({g:['k.','.k'],L:{k:'k'},x:5,y:7,no:1},{g:['.k','k.'],L:{k:'k'},x:9,y:7,no:1});plEy(b,6,9,8,!s&&i<2);b.push({g:['k....k','.kkkk.','.w....'],L:{k:'k',w:'w'},x:5,y:11,no:1});}plFt(b,s,5,9,15);}},
 /* v1.168 the four hard-award players at double resolution (z:2: parts on half cells, w and h stay in map cells; the silhouette's outline is thickened to a whole cell so it matches the others) */
 /* Golden Cherry: a lit gold ball with a curled gold stalk and veined leaf, big shiny eyes, a shine that sweeps across, twinkles around it and at its feet */
 gold:{w:14,h:17,z:2,L:72,f(b,s,i){b.push({g:['....aa','...aa.','..aa..','..aa..','.aa...','.aa...','.aa...','.aa...','aa....','aa....'],L:{a:['h','Y','n']},x:13,y:0,ol:1});
  b.push({g:['.....aaaa..','...aaaaaaa.','.aabbbbbaaa','aaaaaaaaab.','..aaaaaa...','....aa.....'],L:{a:['h','y','Y'],b:'Y'},x:16,y:s===2?1:0,ol:1});
  const p=!s&&i>=30&&i<50?(i-34)*2:-99;b.push({g:plSph(20,20).map((r,y)=>[...r].map((c,x)=>c==='.'?c:Math.abs(x-y-p)<1.5?'w':Math.abs(x-y-p)<3?'a':c).join('')),L:{a:'h',b:'y',c:'Y',d:'n',w:'w'},x:4,y:8,ol:1});
  b.push({g:['.ww','ww.','w..'],L:{w:'w'},x:8,y:11,no:1});plE(b,9,15,!s&&i<2);plE(b,16,15,!s&&i<2);b.push({g:['o.o'],L:{o:'o'},x:6,y:20,no:1},{g:['o.o'],L:{o:'o'},x:20,y:20,no:1},{g:['k..k','.kk.'],L:{k:'N'},x:12,y:21,no:1});
  plFt2(b,s,8,16,29,['h','Y','n']);const q=(i>>2)%6;if(q<3)plStar(b,24,6,q===1?2:1);else if(q===3||q===4)plStar(b,2,14,q===3?1:2);if(!s&&i%24<4)plStar(b,25,22,0);if(s)plStar(b,s===1?4:24,30,2);}},
 /* Usurper: the Melon Queen's crown (velvet cap, five points with orbs, ruby, sapphire and a little watermelon gem), too big and tilted; a velvet cape with folds and an ermine collar; the crown slips over its eyes and it shoves it back */
 crown:{w:16,h:19,z:2,L:72,f(b,s,i){const sl=!s&&i>=40&&i<56,cy=sl?(i<42?2:i<52?9:-2):0;
  const C=[];for(let y=0;y<34;y++){let r='';for(let x=0;x<32;x++){if(y<16){r+='.';continue;}const w=12+Math.min(4,(y-16)>>2),cx=16,d=Math.abs(x+.5-cx);if(d>w){r+='.';continue;}const hm=y>=34-2&&((x+(s||0)*2)%6<2);if(hm){r+='.';continue;}
   r+=x-cx+w<4?((x+y)%2?'a':'b'):x-cx+w<6?'a':(x%6===2&&y>22)?'c':y>=31?'c':'b';}C.push(r);}b.push({g:C,L:{a:'P',b:'V',c:'x'},x:0,y:3,ol:1});
  b.push({g:['.'+'w'.repeat(26)+'.','w'.repeat(28),'c'.repeat(28)],L:{w:'w',c:'c'},x:2,y:17,ol:1},{g:['..k...k...k...k...k...k...k.','..k...k...k...k...k...k...k.'],L:{k:'k'},x:2,y:17,no:1});
  b.push({g:plSph(20,20),L:{a:'p',b:'r',c:'R',d:'z'},x:6,y:13,ol:1});b.push({g:['.ww','ww.','w..'],L:{w:'w'},x:9,y:16,no:1});
  if(!(sl&&cy>=9)){plE(b,10,21,!s&&i<2);plE(b,18,21,!s&&i<2);b.push({g:['.kk.'],L:{k:'k'},x:10,y:19,no:1},{g:['.kk.'],L:{k:'k'},x:18,y:19,no:1});}
  b.push({g:['q.q'],L:{q:'q'},x:7,y:26,no:1},{g:['q.q'],L:{q:'q'},x:21,y:26,no:1},{g:['k....k','.kkkk.'],L:{k:'k'},x:13,y:27,no:1});
  const P=[[2,5],[7,4],[12,6],[17,4],[22,5]],T=[...Array(17)].map(()=>Array(25).fill('.'));
  for(let x=0;x<25;x++){const sk=Math.max(...P.map(([px,ph])=>ph-Math.abs(x-px)*1.5)),dm=4+Math.round(Math.abs(x-12)/6),sh=x>>3;for(let y=0;y<13;y++){let c='.';if(y>=8)c=y===8||y===12?'n':'y';else if(y>=7-sk)c=x%5===0||Math.abs(x-12)<1?'h':'y';else if(y>=dm)c=x<8?'P':'V';if(c!=='.')T[y+sh][x]=c;}}
  for(const[px,ph]of P){const sh=px>>3,ty=7-ph-1+sh;T[ty][px]=T[ty][px+1]='h';if(ty-1>=0)T[ty-1][px]='w';}
  const gm=(x,g)=>{const sh=x>>3;g.forEach((r,y)=>[...r].forEach((c,k)=>{if(c!=='.')T[9+y+sh][x+k]=c;}));};gm(3,['rw','rr','RR'].map(r=>r));gm(20,['bw','bb','BB']);gm(10,['.lGl.','GlGlG','.GGG.']);
  b.push({g:T.map(r=>r.join('')),L:{h:'h',y:'y',n:'n',P:'P',V:'V',w:'w',r:'r',R:'R',b:'b',B:'B',l:'l',G:'G'},x:4,y:3+cy,ol:1});plFt2(b,s,10,18,33);}},
 /* Tiny Reaper: a hooded cloak with folds and a tattered hem, the cherry's dim red face in the hood with glowing eyes, bony fingers on a wrapped wooden scythe; a glint runs along the long blade as its eyes flare */
 reaper:{w:18,h:19,z:2,L:72,f(b,s,i){const sp=!s&&i>=40&&i<58,p=(i>>2)%4+(s||0)*2,fla=sp&&i>=50;
  b.push({g:Array(36).fill('aa'),L:{a:['E','n','N']},x:31,y:1,ol:1});for(let y=19;y<26;y+=2)b.push({g:['aa'],L:{a:'c'},x:31,y,no:1});
  const g=sp?(i-40)*1.6:-9,BL=[...Array(12)].map(()=>Array(25).fill('.'));for(let k=0;k<=22;k++){const xx=24-k,yc=3+Math.round(7*(k/22)**2),th=Math.max(1,Math.round(3.4*(1-k/22)))+1;for(let j=0;j<th;j++){const y=yc-j;if(y<0)continue;BL[y][xx]=j===0?'w':Math.abs(k-g)<2?'w':j===th-1?'d':'s';}}
  b.push({g:BL.map(r=>r.join('')),L:{w:'w',s:'s',d:'d'},x:9,y:0,ol:1});
  const C=[];for(let y=0;y<32;y++){let r='';const hw=y<8?Math.round(Math.sqrt(Math.max(0,64-(8-y)**2))*1.4):11+Math.min(3,(y-8)>>3);for(let x=0;x<28;x++){const d=x+.5-14;if(Math.abs(d)>hw||(y>=29&&(x+p)%5<2&&y-29>=(x%3?1:0))){r+='.';continue;}
   const fd=y>13&&(Math.abs(d+4-Math.sin(y/5))<.6||Math.abs(d-4-Math.sin(y/6))<.6);r+=d+hw<3?((x+y)%2?'a':'b'):fd?'c':'b';}C.push(r);}b.push({g:C,L:{a:'V',b:'x',c:'k'},x:2,y:6,ol:1});
  b.push({g:pkO(14,11,'a'),L:{a:'P'},x:9,y:11,no:1},{g:pkO(12,10,'a'),L:{a:'k'},x:10,y:12,no:1},{g:pkO(10,7,'a'),L:{a:'z'},x:11,y:15,no:1},{g:['RR'],L:{R:'R'},x:12,y:20,no:1},{g:['RR'],L:{R:'R'},x:18,y:20,no:1});
  const ec=fla?'w':(i>>2)%7?'h':'w';for(const ex of[12,18])b.push({g:['.y.','yhy','.y.'],L:{y:'y',h:ec},x:ex,y:15,no:1});
  b.push({g:['aaaaa','aaaaa','aaaaa'],L:{a:['V','x','k']},x:26,y:20,ol:1},{g:['ccc.','c.cc','ccc.'],L:{c:'c'},x:30,y:20,ol:1});if(sp&&i>=54)plStar(b,10,10,2);}},
 /* The Watermelon: a lit, rolling melon with zigzag stripes, a shine, big eyes and a grin full of red flesh and seeds; it bounces and lands with a squash and a puff of dust */
 melon:{w:20,h:17,z:2,L:72,nb:1,wi:1,f(b,s,i){const ph=s?i*2:0,bo=!s&&i>=40&&i<52?i-40:-1,[W,H,X,Y]=bo<0?[36,28,2,6]:bo<2?[40,24,0,10]:bo<6?[32,31,4,0]:bo<8?[32,30,4,2]:bo<10?[40,22,0,12]:[38,26,1,8];
  const B=plSph(W,H).map((r,y)=>[...r].map((c,x)=>{if(c==='.')return c;const u=(x+.5-W/2)/(W/2),v=(y+.5-H/2)/(H/2),r=Math.sqrt(Math.max(.01,1-v*v)),t=Math.asin(Math.max(-1,Math.min(1,u/r))),q=(((t/Math.PI*22+ph*.25+[0,.5,1,.5][(y>>1)%4])%4)+4)%4;return q<1.7?{a:'c',b:'c',c:'d',d:'d'}[c]:c;}).join(''));
  b.push({g:B,L:{a:'l',b:'g',c:'G',d:'H'},x:X,y:Y,ol:1});b.push({g:['..ww','.ww.','ww..','w...'],L:{w:'w'},x:X+6,y:Y+3,no:1});
  const cx=X+(W>>1),fy=Y+Math.round(H*.32),sh=(!s&&i<2)||(bo>=0&&bo<2)||(bo>=8&&bo<10);plE(b,cx-8,fy,sh);plE(b,cx+4,fy,sh);
  b.push({g:['pp.p'],L:{p:'p'},x:cx-12,y:fy+6,no:1},{g:['p.pp'],L:{p:'p'},x:cx+8,y:fy+6,no:1});b.push({g:sh?['k........k','.kkkkkkkk.']:['kkkkkkkkkk','kqqqqqqqqk','.krkrrkrk.','..kkkkkk..'],L:{k:'k',q:'q',r:'r'},x:cx-5,y:fy+7,no:1});
  if(bo>=8&&bo<10)for(const dx of[-3,W])b.push({g:['.ss.','sdds'],L:{s:'s',d:'d'},x:X+dx,y:Y+H-2,no:1});}},
};
function mpPl(){const id=LK.pl?LK.pl.id:'';return[id,PLS[id]||PLS['']];}
/* double resolution helpers (v1.168): plSph a lit ball (a b c d, light to dark, from the top left, checker dither on the band edges); plE a round eye with a glint, shut a line; plStar a twinkle 0 to 2; plFt2 big feet; plThk thickens the silhouette's outline to a whole map cell */
const plSph=(w,h)=>pkO(w,h,'#').map((r,y)=>[...r].map((c,x)=>{if(c!=='#')return '.';const u=(x+.5-w/2)/(w/2),v=(y+.5-h/2)/(h/2),n=Math.sqrt(Math.max(0,1-u*u-v*v)),l=-.5*u-.6*v+.62*n+((x+y)%2?.05:-.05);return l>.8?'a':l>.45?'b':l>.1?'c':'d';}).join('')),
 plE=(b,x,y,bl,c='k')=>b.push(bl?{g:['.kk.','kkkk'],L:{k:c},x,y:y+2,no:1}:{g:['.kk.','kwkk','kkkk','.kk.'],L:{k:c,w:'w'},x,y,no:1}),
 plStar=(b,x,y,k)=>b.push(k===2?{g:['..a..','..a..','aawaa','..a..','..a..'],L:{a:'h',w:'w'},x:x-2,y:y-2,no:1}:k===1?{g:['.a.','awa','.a.'],L:{a:'h',w:'w'},x:x-1,y:y-1,no:1}:{g:['w'],L:{w:'w'},x,y,no:1}),
 plFt2=(b,s,x0,x1,y,c=['n','N','N'])=>{const fy=s?(s===1?[y-2,y]:[y,y-2]):[y,y];[x0,x1].forEach((x,k)=>b.push({g:['.aa.','aaaa','aaaa'],L:{a:c},x,y:fy[k],ol:1}));},
 plThk=cv=>{const c=cv.getContext('2d'),W=cv.width,H=cv.height,im=c.getImageData(0,0,W,H),d=im.data,a=new Uint8Array(W*H);for(let k=0;k<W*H;k++)a[k]=d[k*4+3]>0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(a[k])continue;if((x&&a[k-1])||(x<W-1&&a[k+1])||(y&&a[k-W])||(y<H-1&&a[k+W])){d[k*4]=0x2a;d[k*4+1]=0x1a;d[k*4+2]=0x3a;d[k*4+3]=255;}}c.putImageData(im,0,0);return cv;};
/* v1.167.1 (the user: some got cut off): every frame is drawn with a margin of PLM cells on each side, so outlines at the edge and anything that moves past it show */
const PLM=4;function mpCh(s,i,id){const P=PLS[id]||PLS[''],z=P.z||1,m=PLM*z;i=s&&!P.wi?0:i%P.L;const k='c|'+id+'|'+s+'|'+i;return MPC[k]||(MPC[k]=(()=>{const b=[];try{P.f(b,s,i);}catch(e){console.error(e);}const cv=pkRen(b.map(p=>({...p,x:p.x+m,y:p.y+m})),P.w*z+2*m,P.h*z+2*m);return z>1?plThk(cv):cv;})());}
/* the pointer over the stop that is up next */
const mpArr=()=>MPC['arr']||(MPC['arr']=pkRen([{g:['.aaaaa.','.aaaaa.','aaaaaaa','.aaaaa.','..aaa..','...a...'],L:{a:['h','y','Y']},x:1,y:1,d2:1,ol:1}],9,8));
/* a sprite from parts, cached under k */
const mS=(k,w,h,fn)=>MPC[k]||(MPC[k]=(()=>{const b=[];try{fn(b);}catch(e){console.error(e);}return pkRen(b,w,h);})());
/* ======== the lairs ======== */
const MAPS={};
/* every boss without a set piece: a rock outcrop with a cave, a torch, eyes in the dark, its banner beside it */
const mLair0={bn:[70,148],bg(b,P){const cx=48,sh=x=>{const u=(x-cx)/27;return Math.abs(u)>1?99:Math.round(116+u*u*16-Math.sin(x*.7)*1.2-(Math.abs(x-cx+6)<4?3:0));};
 b.push(mB(18,96,60,46,(x,y)=>{if(y>141||y<sh(x))return '';const j=y-sh(x);return j===0?'a':(y+(x>>3))%6===0&&j>2?'c':'b';},{a:P.rock[0],b:P.rock[1],c:P.rock[2]},{ol:1}));
 b.push(mB(18,96,60,46,(x,y)=>{if(y>141||sh(x)>140||y<sh(x)+2)return '';const r=Math.abs(x+.5-cx);return r>24-(y-sh(x))*.2?'a':'';},{a:P.rock[2]},{no:1}));
 const mo=(x,y)=>{const u=(x+.5-cx)/9.5,v=(y+.5-142)/16;return u*u+v*v<=1&&y<=141;};
 b.push(mB(36,124,26,18,(x,y)=>mo(x,y)?(mo(x,y-2)&&mo(x-1,y)&&mo(x+1,y)?'k':'d'):'',{k:'#0a0610',d:mD(P.rock[2],.55)},{ol:1}));
 for(const[x,h]of[[42,3],[46,2],[50,4],[54,2]])b.push({g:Array.from({length:h},(_,j)=>j<h-1?'a':'.'),L:{a:P.rock[0]},x,y:127,no:1});
 b.push(mSeg([[30,142,30,130,1.6]],'a',{a:['n','N','N']},{ol:1}));mProp(b,'skull',58,138,{a:['c','s','d'],b:'k'});mProp(b,'bone',20,144,{a:['c','s','d']});},
 fx(b,t,P){const f=mFr(t),fl=Math.floor(t*8)%3;b.push({k:'tch'+fl,x:28,y:124,w:5,h:7,fn:p=>p.push({g:fl===0?['..a..','.aba.','.aba.','..b..']:fl===1?['.a...','..ab.','.aba.','..b..']:['...a.','.ba..','.aba.','..b..'],L:{a:'o',b:'y'},x:0,y:1,ol:1})});
  if(f%40<37)b.push({k:'eyes',x:42,y:134,w:12,h:3,fn:p=>{for(const x of[0,8])p.push({g:['aaa'],L:{a:P.sun},x,y:0,no:1});}});}};
/* The Leech: a blood marsh. Pools on the ledges with leeches swimming in them; on the floor a pool of blood and the giant leech rising out of it, its round mouth full of teeth (as in its boss scene) */
MAPS.vamp={bg(b,P){
 const pool=(cx,cy,rx,ry)=>{const f=(x,y)=>{const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry;return u*u+v*v<=1;};b.push(mB(cx-rx-1,cy-ry-1,rx*2+2,ry*2+2,(x,y)=>!f(x,y)||mpd(x,y)<3?'':!f(x,y-1)?'a':((y-cy+ry)%3===1&&f(x-2,y)&&f(x+2,y)&&(x+y*3)%9<5)?'c':'b',{a:'#1a040a',b:'#5a0e1e',c:'#8a1a2e'},{ol:1}));};
 pool(74,44,13,5);pool(14,76,10,4);pool(40,90,9,3);
 for(const[x,y,fl]of[[58,30,0],[86,34,1],[1,64,0],[22,67,1],[48,82,0],[84,96,1]])b.push({g:fl?pkR(MPR.reed):MPR.reed,L:{c:['#b06a3a','#7a3e1e','#4a2210'],g:['#8aa04a','#5a7030','#34441c'],l:['#a8c060','#6a8a34','#3e5420']},x,y,d2:1,ol:1});
 mProp(b,'rock',6,50,{a:P.rock});for(const[x,y]of[[16,38],[40,48],[88,54],[50,70],[80,96],[8,96],[56,84],[90,74]])b.push({g:['.aa.','aaaa'],L:{a:P.l2},x,y,ol:1});mProp(b,'rk2',84,92,{a:P.rock});mProp(b,'skull',50,52,{a:['c','s','d'],b:'k'});
 const f=(x,y)=>{const u=(x+.5-50)/30,v=(y+.5-134)/12;return u*u+v*v<=1&&mpd(x,y)>3.4;};
 b.push(mB(18,120,64,28,(x,y)=>!f(x,y)?'':!f(x,y-1)?'a':((y-122)%4===1&&f(x-3,y)&&f(x+3,y)&&(x*3+y)%13<6)?'c':'b',{a:'#1a040a',b:'#4a0a18',c:'#7a1628'},{ol:1}));},
 fx(b,t,P){const f=mFr(t);
  /* leeches swimming across their pools and back: a tapered body, a light head, orange spots, the middle undulating */
  for(const[cx,cy,rx,s]of[[74,44,8,0],[14,76,5,1],[40,90,4,2]]){const u=(t*.12+s*.37)%1,go=u<.5,x=Math.round(cx+(go?u*4-1:3-u*4)*rx-7),ph=Math.floor(t*6)%4;
   b.push({k:'lw'+ph+(go?1:0),x,y:cy-3,w:16,h:6,fn:p=>{const T=[1,2,2,3,3,3,3,3,3,3,2,2,2,1],g=Array.from({length:6},()=>Array(16).fill('.'));T.forEach((h,i)=>{const yc=2+Math.round(Math.sin(ph*Math.PI/2+i*.7)*.8),y0=yc-(h>>1);for(let j=0;j<h;j++){const c=i<2?'h':j===0?(i%3===1&&i>2?'o':'b'):j===h-1?'d':'b';g[y0+j][i+1]=c;}});const rows=g.map(r=>r.join(''));p.push({g:go?pkR(rows):rows,L:{h:'#c87a4a',b:'#7a3c1e',d:'#3a180c',o:'#fb8500'},x:0,y:0,ol:1});}});}
  /* ripples */
  for(const[x,y,o]of[[66,46,0],[16,78,5],[34,136,9],[62,132,3]]){const u=(f+o*3)%24;if(u<12){const r=u>>2;b.push({k:'rp'+r,x:x-r-1,y,w:2*r+4,h:1,fn:p=>p.push({g:['a'+'.'.repeat(2*r+1)+'a'],L:{a:'#a8283c'},x:0,y:0,no:1})});}}
  /* mosquitoes full of blood */
  for(let i=0;i<3;i++){const tq=Math.floor(t*8)/8,a=tq*(1.3+i*.2)*(i%2?1:-1)+i*2,x=Math.round([30,80,58][i]+Math.cos(a)*6),y=Math.round([40,70,112][i]+Math.sin(a*2)*3),w=f%2;b.push({k:'mq'+w+(i%2),x,y,w:11,h:6,fn:p=>{const g=w?['....ab.....','...aab.ab..','....aaab...','RrrrKkkkkkk','.K.k.k.k...','...k...k...']:['...........','...........','..aaaabaab.','RrrrKkkkkkk','.K.k.k.k...','...k...k...'];p.push({g:i%2?pkR(g):g,L:{a:'#e3f3ff',b:'#a8cfe8',k:'#140a1e',K:'#3a2a4a',r:'#e63946',R:'#a3202c'},x:0,y:0,no:1});}});}
  /* the giant leech: its body rises from the pool in an arc and sways; the mouth breathes, teeth ringed round a red cross */
  const ph=Math.floor(t*6)%24,sw=Math.round(Math.sin(ph/24*Math.PI*2)*2),op=ph%12<6?0:1;
  b.push({k:'gl'+ph,x:22,y:76,w:56,h:62,fn:p=>{const S=[],pts=[];for(let i=0;i<=14;i++){const u=i/14;pts.push([40-u*16-Math.sin(u*Math.PI)*6+sw*u*u,59-u*44]);}
   for(let i=0;i<14;i++){const[x,y]=pts[i],w=Math.round(13-i*.35),h=Math.round(7-i*.1);p.push({g:pkO(w,h,'a'),L:{a:['#b0663c','#74361a','#3e1a0a']},x:Math.round(x-w/2),y:Math.round(y-h/2),d2:1,ol:1});if(i%2===0&&i>0)p.push({g:['.a.','aaa'],L:{a:'#fb8500'},x:Math.round(x-w/2+2),y:Math.round(y-h/2+1),no:1}),p.push({g:['aa'],L:{a:'#ffd43b'},x:Math.round(x+w/2-4),y:Math.round(y-h/2+2),no:1});}
   const[hx,hy]=pts[14],R=17+op*2;p.push({g:pkO(R,R,'a'),L:{a:['#f6e7e0','#e6c8c0','#b08a86']},x:Math.round(hx-R/2),y:Math.round(hy-R/2),d2:1,ol:1});
   const r2=R-6;p.push({g:pkO(r2,r2,'a'),L:{a:['#7a1628','#5a0e1e','#3a0610']},x:Math.round(hx-r2/2),y:Math.round(hy-r2/2),ol:1});
   for(let k=0;k<12;k++){const a=k/12*Math.PI*2,x=Math.round(hx+Math.cos(a)*(r2/2+1)-.5),y=Math.round(hy+Math.sin(a)*(r2/2+1)-.5);p.push({g:['a'],L:{a:'k'},x,y,no:1});}
   p.push({g:['.a.','aaa','.a.'],L:{a:['#ff6b6b','#e63946','#a3202c']},x:Math.round(hx-1.5),y:Math.round(hy-1.5),ol:1});
   p.push({g:pkO(14,5,'a'),L:{a:['#7a1628','#5a0e1e','#3a0610']},x:Math.round(pts[0][0]-7),y:57,no:1});}});
  const dr=f%20;if(dr<14)b.push({k:'dr'+(dr<10?0:1),x:40+sw,y:dr<10?96+dr:106,w:3,h:2,fn:p=>p.push({g:dr<10?['a','a']:['a.a'],L:{a:'#e63946'},x:0,y:0,no:1})});}};
/* ---- helpers for the set pieces ---- */
const mO=(cx,cy,w,h,L,o={})=>Object.assign({g:pkO(w,h,'a'),L:{a:L},x:Math.round(cx-w/2),y:Math.round(cy-h/2),d2:1,ol:1},o), /* a shaded oval centred on cx,cy */
 mDot=(x,y,c,g=['a'])=>({g,L:{a:c},x:Math.round(x),y:Math.round(y),no:1}),
 mPool=(b,cx,cy,rx,ry,C)=>{const f=(x,y)=>{const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry;return u*u+v*v<=1&&mpd(x,y)>3.2;};b.push(mB(cx-rx-1,cy-ry-1,rx*2+2,ry*2+2,(x,y)=>!f(x,y)?'':!f(x,y-1)?'a':((y-cy+ry)%3===1&&f(x-2,y)&&f(x+2,y)&&(x*3+y)%11<5)?'c':'b',{a:C[0],b:C[1],c:C[2]},{ol:1}));};
/* a striped tent: roof stripes meet at the top, the right side in shade, a dark door, a pennant */
function mTent(b,x,y,w,h,A,B,fl='y'){const rh=Math.round(h*.45),cx=(w-1)/2,g=[];for(let j=0;j<h;j++){let r='';for(let i=0;i<w;i++){let c='.';if(j<rh){const hw=(w/2)*(j+1)/rh,u=(i-cx)/hw;if(Math.abs(u)<=1){c=Math.floor((u+1)*3.5)%2?'b':'a';if(u>.35)c=c.toUpperCase();}}else{const u=(i-cx)/(w/2-1);if(Math.abs(u)<=1){c=Math.floor((i+1)/3)%2?'b':'a';if(u>.35)c=c.toUpperCase();if(Math.abs(i-cx)<2&&j>h-6)c='k';}}r+=c;}g.push(r);}
 b.push({g,L:{a:A[0],A:A[1],b:B[0],B:B[1],k:'k'},x,y,ol:1});b.push(mSeg([[x+cx+.5,y,x+cx+.5,y-4,1]],'a',{a:'D'},{ol:1}));b.push({g:['aa.','aaa','a..'],L:{a:fl},x:Math.round(x+cx+1),y:y-5,ol:1});}
/* The Mirror: a carnival at night. A Ferris wheel turns on the top ledge, tents and bunting on the middle one, fireworks overhead; on the floor his big top, the door his laughing mouth, a mirror each side */
MAPS.mirror={bg(b,P){
 b.push(mSeg([[80,38,71,53,2],[80,38,89,53,2],[69,53,91,53,1.4]],'a',{a:['s','d','D']},{ol:1}));
 b.push(mB(66,24,30,30,(x,y)=>{const d=Math.hypot(x+.5-80,y+.5-38);return d>10.4&&d<11.8?'a':d>8.6&&d<9.5?'b':'';},{a:['s','d','D'],b:'D'},{ol:1}));
 mTent(b,3,72,15,13,['r','R'],['c','s'],'y');mTent(b,48,74,11,10,['b','B'],['c','s'],'m');mTent(b,86,93,10,9,['P','V'],['c','s'],'y');
 for(const[x,y]of[[3,99],[38,92]])b.push(mSeg([[x,y,x,y-13,1.4]],'a',{a:['n','N','N']},{ol:1}));
 b.push({g:['aaaaaaaa','aaaaaaaa','aaaaaaaa'],L:{a:['E','n','N']},x:6,y:44,d2:1,ol:1});b.push({g:['abababab'],L:{a:'r',b:'c'},x:6,y:43,ol:1});for(const x of[7,12])b.push({g:pkO(3,3,'a'),L:{a:['s','D','D']},x,y:47,ol:1});
 /* the big top */
 const cx=55,top=94,hw=y=>y<116?2+21*Math.sqrt((y-top)/22):22;
 b.push(mB(30,top,52,48,(x,y)=>{if(y>141)return '';const w=hw(y),u=(x+.5-cx)/w;if(Math.abs(u)>1)return '';let c=Math.floor((u+1)*(y<116?4.5:6.5))%2?'b':'a';if(u>.45)c=c.toUpperCase();if(y>=116&&y<119)c=(x>>1)%2===(y-116>1?1:0)?'v':c;return c;},{a:'r',A:'R',b:'c',B:'s',v:'y'},{ol:1}));
 b.push(mSeg([[cx,top,cx,top-6,1]],'a',{a:'D'},{ol:1}));
 for(const x of[37,73])b.push(mO(x,131,9,15,['h','y','Y']),mO(x,131,6,12,['i','j','b'],{d2:0}));
 b.push(mO(cx,125,20,16,['w','c','s']));for(const x of[cx-12,cx+12])b.push(mO(x,121,7,9,['y','o','R']));
 b.push(mO(cx,136,12,9,['q','r','R']));b.push(mO(cx,137,8,7,'#1a0a14',{ol:0,no:1,d2:0}));b.push(mDot(cx-3,134,'c',['a.a.a.a']));b.push(mO(cx,127,5,4,['q','r','R']));},
 fx(b,t,P){const f=mFr(t),tq=Math.floor(t*8)/8;
  for(const[t0,x,y,c1,c2]of[[0,22,7,'m','p'],[2,52,5,'y','h'],[1.1,40,10,'b','i']]){const u=((t-t0)%4+4)%4;if(u<.5){const yy=Math.round(22-(22-y)*u/.5);b.push({k:'rk',x,y:yy,w:1,h:3,fn:p=>p.push({g:['a','b','b'],L:{a:'h',b:'o'},x:0,y:0,no:1})});}else if(u<1.6){const v=Math.floor((u-.5)/1.1*8)/8,r=Math.round(1+v*6);b.push({k:'fw'+c1+r+(v>.6?Math.floor(v*10):0),x:x-8,y:y-8,w:17,h:19,fn:p=>{for(let k=0;k<14;k++){if(v>.6&&(k*7+Math.floor(v*10))%3===0)continue;const a=k/14*Math.PI*2;p.push(mDot(8+Math.cos(a)*r,8+Math.sin(a)*r*.85+v*v*3,k%2?c1:c2));if(v<.45)p.push(mDot(8+Math.cos(a)*r*.5,8+Math.sin(a)*r*.45,c2));}}});}}
  const w0=Math.floor(t*6)%12;b.push({k:'wh'+w0,x:66,y:24,w:30,h:30,fn:p=>{for(let k=0;k<8;k++){const a=w0/12*Math.PI/2+k*Math.PI/4,x=14+Math.cos(a)*10,y=14+Math.sin(a)*10;p.push(mSeg([[14,14,x,y,1]],'a',{a:'d'},{no:1}));}for(let k=0;k<8;k++){const a=w0/12*Math.PI/2+k*Math.PI/4,x=14+Math.cos(a)*10,y=14+Math.sin(a)*10;p.push({g:['.a.','aaa','bbb'],L:{a:k%2?'y':'r',b:k%2?'Y':'R'},x:Math.round(x)-1,y:Math.round(y)+1,ol:1});}p.push(mO(14,14,4,4,['h','y','Y']));}});
  for(let k=0;k<12;k++)if((k+f)%3===0){const a=k/12*Math.PI*2;b.push({k:'bl',x:Math.round(80+Math.cos(a)*11.2-.5),y:Math.round(38+Math.sin(a)*11.2-.5),w:1,h:1,fn:p=>p.push(mDot(0,0,'h'))});}
  const fl=(f>>2)%2;b.push({k:'bt'+fl,x:3,y:84,w:37,h:12,fn:p=>{const n=11;for(let k=0;k<=n;k++){const u=k/n,x=Math.round(u*35),y=Math.round(2+u*-6+Math.sin(u*Math.PI)*4)+6;p.push(mDot(x,y,'N'));if(k<n)p.push({g:(k+fl)%2?['aa','a.']:['aa','.a'],L:{a:'rybgm'[k%5]},x:x+1,y:y+1,ol:1});}}});
  for(let k=0;k<4;k++){const x=6+k*2+(k>1?1:0),y=34+Math.round(Math.sin(tq*2+k*1.3))-(k%2)*2;b.push({k:'bn'+k,x,y,w:5,h:11,fn:p=>{p.push(mSeg([[2,5,2,10,.6]],'a',{a:'s'},{no:1}));p.push({g:pkO(4,5,'a'),L:{a:[['p','m','R'],['b','B','B'],['h','y','Y'],['l','g','G']][k]},x:0,y:0,ol:1});}});}
  const lk=Math.round(Math.sin(tq*1.6)*1.4),bl=f%40>37;b.push({k:'ey'+lk+bl,x:47,y:118,w:17,h:7,fn:p=>{for(const x of[0,10]){p.push(mO(x+3,3,6,6,'w'));if(!bl)p.push(mDot(x+2.5+lk,2,'k',['a','a']));else p.push(mDot(x,3,'k',['aaaaaa']));}}});
  for(const x0 of[37,73]){const g=(f*2)%30-8;if(g>-6&&g<12)b.push({k:'gl',x:x0-2,y:125+g,w:5,h:4,fn:p=>p.push(mDot(0,0,'w',['aa...','.aa..','..aa.']))});}
  for(let x=35;x<76;x+=3)if(((x/3|0)+(f>>1))%3===0)b.push({k:'vb',x,y:115,w:1,h:1,fn:p=>p.push(mDot(0,0,'h'))});
  b.push({k:'fg'+((f>>1)%2),x:56,y:85,w:5,h:4,fn:p=>p.push({g:(f>>1)%2?['aaa.','aaaa','a...']:['aaaa','aaa.','a...'],L:{a:'m'},x:0,y:0,ol:1})});}};
/* The Rot: a stinking swamp. Toadstools and lily pads on the ledges; in the pool on the floor squats the fungus frog-ogre, toadstools on its head, eyes glowing, spores on its breath */
MAPS.rot={bg(b,P){const W=['#3a5a2a','#24401e','#14260e'];mPool(b,16,78,10,4,['#0e1a0a',W[1],W[0]]);mPool(b,76,46,12,4,['#0e1a0a',W[1],W[0]]);mPool(b,58,132,34,11,['#0e1a0a','#1e3216','#3a5a2a']);
 for(const[x,y]of[[70,45],[80,47],[12,77],[46,134],[74,138],[64,126]])b.push({g:['.aaaa.','aaa.aa','aaaaaa','.aaaa.'],L:{a:['l','g','G']},x,y,ol:1});
 for(const[x,y,fl]of[[2,66,0],[86,36,1],[40,66,0],[84,98,1]])b.push({g:fl?pkR(MPR.reed):MPR.reed,L:{c:['#b06a3a','#7a3e1e','#4a2210'],g:['#8aa04a','#5a7030','#34441c'],l:['#a8c060','#6a8a34','#3e5420']},x,y,d2:1,ol:1});
 for(const[x,y,c]of[[8,46,0],[46,48,1],[56,84,0],[88,84,1],[6,98,1]])for(const[dx,h,w]of[[0,4,6],[5,3,4]]){b.push({g:Array(h).fill('aa'),L:{a:['c','s','d']},x:x+dx+(w>>1)-1,y:y-h+3,ol:1});b.push({g:pkO(w,3+(w>4),'a'),L:{a:c?['P','V','x']:['q','r','R']},x:x+dx,y:y-h,ol:1});b.push(mDot(x+dx+1,y-h,'c',['a.a']));}},
 fx(b,t,P){const f=mFr(t),br=Math.floor(t*3)%2,bl=f%44>40?1:0;
  b.push({k:'og'+br+bl,x:34,y:94,w:46,h:44,fn:p=>{const y0=6+br;const G=['#8ad050','#4a8a2a','#1e4a16'];
   p.push(mO(5,30+y0,9,13,G));p.push(mO(41,30+y0,9,13,G));for(const x of[1,4,7,37,40,43])p.push(mDot(x,36+y0,'c',['a','a']));
   p.push(mO(23,24+y0,38,26,G));p.push(mO(23,28+y0,22,15,['#f0e8b0','#c8b870','#8a7a40'],{ol:0}));
   for(const[x,y]of[[10,20],[34,18],[8,28],[38,30],[16,14]])p.push(mO(x,y+y0,4,3,'#2e6a1e',{ol:0,d2:0}));for(const[x,y]of[[12,24],[33,24],[29,13],[39,22]])p.push(mDot(x,y+y0,'p',['a']));
   p.push(mO(23,12+y0,28,16,G));p.push(mB(9,8+y0,28,3,()=> 'a',{a:'#1e4a16'},{no:1}));
   for(const x of[15,31])p.push(mO(x,12+y0,7,6,bl?'#1e4a16':['#fff6b8','#b6e36a','#38862a'])),bl||p.push(mDot(x-.5,10+y0,'k',['a','a','a']));
   p.push(mO(23,19+y0,16,5,'#1a0a10',{ol:0}));p.push(mDot(17,17+y0,'c',['a.......a.a','a.......a.a']));p.push(mDot(19,20+y0,'c',['.a...a']));
   for(const[x,w,c]of[[8,10,0],[17,8,1],[28,12,0],[36,7,1]])p.push({g:Array(4).fill('aa'),L:{a:['c','s','d']},x:x+(w>>1)-1,y:y0+1,ol:1}),p.push(mO(x+w/2,y0+1,w,5,c?['P','V','x']:['q','r','R'])),p.push(mDot(x+2,y0,'c',['a..a']));}});
  for(let i=0;i<5;i++){const u=((t*.6+i/5)%1),x=Math.round(57+Math.sin(u*9+i)*3+(i-2)*2),y=Math.round(110-u*30);if(u<.8)b.push({k:'sp'+(u>.5?1:0),x,y,w:2,h:2,fn:p=>p.push(mDot(0,0,u>.5?'g':'l',u>.5?['a']:['aa','aa']))});}
  for(let i=0;i<6;i++){const x=[30,50,66,84,72,14][i],y=[134,140,138,132,124,78][i],u=(f+i*7)%30;if(u<6)b.push({k:'bb'+(u>>1),x,y,w:4,h:4,fn:p=>p.push(mDot(0,0,'#9ed86a',u<2?['a']:u<4?['.a.','a.a','.a.']:['a..a','....','a..a']))});}
  for(let i=0;i<6;i++){const a=Math.floor(t*8)/8*(i%2?2:-2)+i,x=Math.round(mh(i,71)*86+5+Math.cos(a)*3),y=Math.round(mh(i,72)*60+36+Math.sin(a*2)*2);if(((f+i*5)%16)<8)b.push({k:'ff',x,y,w:3,h:3,fn:p=>p.push({g:['.b.','bab','.b.'],L:{a:'h',b:'y'},x:0,y:0,no:1})});}}};
/* The Glutton: the Great Grub arches over the floor, red with a yellow spot on every segment, bristles tipped yellow, munching a giant apple; half-eaten fruit on the ledges */
MAPS.glut={bg(b,P){
 for(const[x,y,c]of[[8,46,0],[86,52,1],[50,86,0],[6,94,1]]){b.push(mO(x+3,y+2,7,6,c?['h','y','Y']:['p','r','R']));b.push(mB(x+3,y-1,4,6,(xx,yy)=>((xx-x-3)*(xx-x-3)+(yy-y-2)*(yy-y-2)<5)?'a':'',{a:P.l2[1]},{no:1}));b.push(mDot(x+3,y-2,'N',['a','a']));}
 for(const[x,y,fl]of[[60,36,0],[2,66,1],[84,74,0]]){const g=['....aa..','..aaaaa.','.aaaaaaa','aaaaaaab','.aaaaab.','..aab...','....b...'];b.push({g:fl?pkR(g):g,L:{a:['l','g','G'],b:'N'},x,y,d2:1,ol:1});}
 b.push(mO(82,138,18,16,['q','r','R']));b.push(mO(86,132,8,10,P.l3[1],{ol:0,d2:0}));b.push(mO(84,134,4,6,['c','f','F'],{ol:0}));b.push(mDot(81,128,'N',['a','a','a']));b.push({g:['.aa','aaa','aa.'],L:{a:['l','g','G']},x:82,y:126,ol:1});},
 fx(b,t,P){const ph=Math.floor(t*6)%8;
  b.push({k:'gr'+ph,x:26,y:80,w:58,h:66,fn:p=>{const n=15,S=[];for(let i=0;i<n;i++){const u=i/(n-1),r=3.4+u*2.8,x=8+u*40,y=60-(u*12)-Math.sin(u*Math.PI)*40+Math.sin(ph/8*Math.PI*2-i*.8)*1.1;S.push([x,y,r]);}
   S.forEach(([x,y,r],i)=>{const d=Math.round(r*2);p.push(mO(x,y,d,d,['#ff8a8a','#e63946','#7a1424']));p.push(mO(x-r*.35,y-r*.35,3,3,['#fff6b8','#ffd43b','#e09600'],{ol:0}));if(i%2===0&&i<n-1){p.push(mSeg([[x,y-r,x-1,y-r-3,1]],'a',{a:'N'},{no:1}));p.push(mDot(x-1,y-r-4,'y'));}});
   const[hx,hy]=S[n-1];p.push(mO(hx+2,hy+2,15,14,['#ff8a8a','#e63946','#7a1424']));for(const dx of[-2,4]){p.push(mO(hx+dx+2,hy,5,6,'w',{d2:0}));p.push(mDot(hx+dx+2,hy+(ph%4<2?0:1),'k',['a','a']));}
   const ch=ph%2;p.push({g:ch?['a...a','.a.a.']:['a...a','a...a'],L:{a:'#2a1a3a'},x:Math.round(hx),y:Math.round(hy+6),no:1});p.push(mSeg([[hx,hy-6,hx-3,hy-11,1],[hx+5,hy-6,hx+7,hy-11,1]],'a',{a:'N'},{no:1}));p.push(mDot(hx-4,hy-12,'y'));p.push(mDot(hx+7,hy-12,'y'));
   for(let i=11;i<n;i++){const[x,y,r]=S[i];p.push(mDot(x-1,y+r,'#2a1a3a',['a.a']));}}});
  const f=mFr(t);if(f%12<4)b.push({k:'cr'+(f%12),x:72,y:128+(f%12),w:6,h:3,fn:p=>p.push(mDot(0,0,'c',['a..a.','..a..']))});}};
/* The Storm: the Thunderbird hovers over the floor, wings of storm cloud beating, a pale head with a dark mask and yellow slit eyes; lightning strikes and rain sweeps the map */
MAPS.storm={bg(b,P){mPool(b,40,142,14,3,['#0c1020','#24304a','#4a5a7a']);mPool(b,78,130,10,3,['#0c1020','#24304a','#4a5a7a']);mPool(b,14,80,8,3,['#0c1020','#24304a','#4a5a7a']);
 for(const[x,y]of[[8,48],[70,44],[84,96],[52,84]])b.push({g:MPR.rock,L:{a:P.rock},x,y,d2:1,ol:1});},
 fx(b,t,P){const f=mFr(t),ph=Math.floor(t*8)%8,TIP=[-9,-6,-2,3,6,4,0,-5][ph];
  b.push({k:'tb'+ph,x:6,y:86,w:86,h:48,fn:p=>{const C=['#9aaccc','#5a6a8a','#2a3450'],cx=43,by=22;
   for(const s of[-1,1]){const g=[];for(let j=0;j<40;j++){let r='';for(let i=0;i<40;i++){const u=i/39,yt=by-4+(TIP-(-4))*u*u,th=(1-u)*11+3+((i>>1)%3===0?1:0),y=j;r+=y>=yt&&y<=yt+th&&!(y>yt+th-3&&(i%4)===0)?(y>yt+th-4?'b':'a'):'.';}g.push(r);}p.push({g:s<0?pkR(g):g,L:{a:C,b:['#7a8aaa','#3e4a66','#1e2438']},x:s<0?cx-40:cx+1,y:0,d2:1,ol:1});}
   p.push({g:['..aaaaa..','.aaaaaaa.','aaaaaaaaa','a.aa.aa.a','..a..a...'],L:{a:['#7a8aaa','#3e4a66','#1e2438']},x:cx-4,y:by+14,ol:1});
   p.push(mO(cx,by+6,14,20,C));p.push(mO(cx,by+9,8,12,['#c8d4e8','#9aaccc','#5a6a8a'],{ol:0}));
   p.push(mO(cx,by-6,12,11,['#f6fbff','#c8d4e8','#7a8aaa']));p.push(mB(cx-6,by-8,13,3,(x,y)=>y===by-8?(x>cx-5&&x<cx+5?'a':''):'a',{a:'#1e2438'},{no:1}));
   for(const x of[cx-4,cx+2])p.push(mDot(x,by-7,'y',['aa']));p.push({g:['aaa','aaa','.aa','..a'],L:{a:['#ffd43b','#e09600','#7a4a00']},x:cx-1,y:by-3,ol:1});
   p.push({g:['a.a..a.a','aaa.aaaa','aaaaaaaa'],L:{a:['#7a8aaa','#3e4a66','#1e2438']},x:cx-4,y:by-14,ol:1});}});
  const u=t%2.6;if(u<.35){const k=Math.floor(u*9)%3,sd=Math.floor(t/2.6)%3,x0=[20,70,46][sd];b.push({k:'lt'+sd+k,x:x0-8,y:100,w:16,h:46,fn:p=>{let x=8,y=0;const S=[];while(y<44){const nx=x+((y*7+sd*3)%5)-2,ny=y+4;S.push([x,y,nx,ny,k===1?2:1.2]);x=nx;y=ny;}p.push(mSeg(S,'a',{a:k===2?'#a8cfe8':['#ffffff','#fff6b8','#ffd43b']},{ol:k!==2}));}});}
  for(let i=0;i<22;i++){const tq=Math.floor(t*10)/10,v=(tq*1.4+mh(i,5))%1,x=Math.round((mh(i,6)*120-12+v*20)),y=Math.round(20+v*138);b.push({k:'rn',x,y,w:2,h:3,fn:p=>p.push(mDot(0,0,'#a8cfe8',['.a','a.']))});}}};
/* The Fog: the hooded wraith rises out of the mist on the floor, a peaked cowl trailing smoke, a black void face with two slanted cyan eyes; bands of fog drift across the map */
MAPS.fog={bg(b,P){for(const[x,y]of[[8,46],[86,50],[48,84],[6,96]])b.push({g:MPR.dtree,L:{a:P.near},x,y:y-10,no:1});},
 fx(b,t,P){const f=mFr(t),sw=Math.round(Math.sin(Math.floor(t*4)/4*1.2)*1.5),bl=f%50>46?1:0;
  b.push({k:'wr'+sw+bl,x:24,y:80,w:60,h:66,fn:p=>{const C=['#eef3f6','#b4bec4','#66727a'],cx=30+sw,hw=y=>y<6?0:y<20?1+(y-6)*.62:y<26?9.7+(y-20)*.9:15+(y-26)*.16+Math.sin(y*.45)*.8,lean=y=>y<14?(14-y)*.35:0;
   for(const s2 of[-1,1])p.push(mB(0,0,60,66,(x,y)=>{if(y<26||y>50)return '';const d=(x+.5-cx)*s2,w0=hw(y)-2,w1=w0+7+(y-26)*.15;return d>w0&&d<w1&&y<44+((x>>1)%2)?'a':'';},{a:C},{d2:1,ol:1}));
   p.push(mB(0,0,60,66,(x,y)=>{const w=hw(y),d=Math.abs(x+.5-cx+lean(y));if(!w||d>w)return '';if(y>56&&((x*3+y)%5===0||y>61))return '';if(y>53&&!mdz(x,y)&&d>w-3)return '';return 'a';},{a:C},{d2:1,ol:1}));
   p.push(mB(0,0,60,66,(x,y)=>{if(y<28||y>58)return '';const d=x-cx;return Math.abs(d)<hw(y)-2&&(d+60)%5===0?'a':'';},{a:'#8a969e'},{no:1}));
   p.push(mB(0,0,60,66,(x,y)=>{const u=(x+.5-cx+lean(y)*.6)/6.5,v=(y+.5-22)/8;return u*u+v*v<=1?'a':'';},{a:'#05070b'},{no:1}));
   for(const s2 of[-1,1])p.push(mDot(cx+(s2<0?-5:2),bl?21:20,'#35c2b4',bl?['aaa']:s2<0?['aa.','.aa']:['.aa','aa.']));p.push(mDot(cx-3,26,'c',['a.a.a.a']));
   for(const s2 of[-1,1])p.push({g:s2<0?['..a.a.a','.aaaaaa','aaaa...','.aa....']:pkR(['..a.a.a','.aaaaaa','aaaa...','.aa....']),L:{a:['#f6fbff','#c8d4e8','#8a969e']},x:Math.round(cx+s2*20-(s2<0?6:0)),y:43+sw*s2,ol:1});}});
  for(let i=0;i<6;i++){const u=((t*.5+i/6)%1),x=Math.round(52+sw-((1-u)*0)+Math.sin(u*6+i)*2-u*6),y=Math.round(86-u*22);b.push({k:'sm'+(u>.5?1:0),x,y,w:2,h:2,fn:p=>p.push(mDot(0,0,u>.5?'#8a969e':'#c8d0d4',u>.5?['a']:['aa','aa']))});}
  for(const[y0,sp,h]of[[40,3,6],[96,-2.4,5],[138,2,6]]){const ox=Math.round(Math.floor(t*6)/6*sp)%MW;b.push({k:'fb'+y0+'|'+((ox%MW+MW)%MW),x:0,y:y0,w:MW,h,fn:p=>p.push(mB(0,0,MW,h,(x,y)=>{const P2=Math.PI*2*(x-ox)/MW,v=.45+.3*Math.sin(P2*2+y*.4+y0)+.25*Math.sin(P2*3-y*.7);return v*(1-Math.abs(y-h/2+.5)/(h/2))>.42&&mdz(x,y)?'a':'';},{a:'#c8d0d4'},{no:1}))});}}};
/* The Taxman: his counting house on the floor, stone columns under a pediment with a coin on it; he stands on the steps writing in his ledger, his sack filling with coins that hop in off the path */
MAPS.tax={bg(b,P){const S=['#e8e6f0','#b8b6c8','#6a6880'],D=['#9a98ae','#6a6880','#3a384e'];
 for(const[x,y]of[[6,48],[88,46],[8,92],[50,84]])b.push({g:MPR.lamp,L:{y:['h','y','Y'],d:['d','D','k']},x,y:y-9,d2:1,ol:1});
 b.push({g:MPR.crate,L:{a:['E','n','N'],b:'N'},x:84,y:94,d2:1,ol:1});b.push({g:MPR.crate,L:{a:['E','n','N'],b:'N'},x:12,y:52,d2:1,ol:1});
 b.push(mB(38,96,52,12,(x,y)=>{const hw=(y-96)*2.3;return Math.abs(x+.5-64)<=hw+1?'a':'';},{a:S},{d2:1,ol:1}));b.push(mO(64,103,7,6,['h','y','Y']));b.push(mDot(63,101,'Y',['.a','aa','.a']));
 b.push(mB(38,108,52,4,()=>'a',{a:D},{ol:1}));for(const x of[41,52,71,82])b.push(mB(x,112,5,24,(xx)=>(xx-x)===0?'l':(xx-x)===4?'d':'m',{l:S[0],m:S[1],d:S[2]},{ol:1}));
 b.push(mB(58,114,12,22,(x,y)=>{const u=(x+.5-64)/6,v=(y-120)/6;return y<120?(u*u+v*v<=1?'a':''):'a';},{a:'#140c1e'},{ol:1}));b.push(mB(36,136,56,3,()=>'a',{a:S},{ol:1}));b.push(mB(34,139,60,3,()=>'a',{a:D},{ol:1}));
 for(const[x,y]of[[44,134],[86,134],[90,138]])b.push(mO(x,y,7,7,['#d9b878','#a87a3a','#5a3a14'])),b.push(mDot(x-1,y-4,'N',['aa']));},
 fx(b,t,P){const f=mFr(t),wr=Math.floor(t*4)%2;
  b.push({k:'tx'+wr,x:66,y:116,w:16,h:26,fn:p=>{p.push(mO(8,22,10,7,['#d9b878','#a87a3a','#5a3a14']));p.push(mDot(6,17,'N',['aaa']));
   p.push(mB(0,0,16,26,(x,y)=>y>=12&&y<22&&Math.abs(x-6.5)<3.5?'a':'',{a:['#5a5a78','#2a2a44','#14142a']},{ol:1}));p.push(mDot(5,22,'k',['a.a','a.a','a.a']));
   p.push(mO(6.5,9,7,7,['#ffe0c4','#f6c79b','#c48a52']));p.push(mDot(7,8,'k',['a']));p.push(mDot(4,8,'y',['aa','aa']));p.push(mDot(4,8,'k',['a']));
   p.push(mB(0,0,16,26,(x,y)=>(y>=0&&y<5&&x>=4&&x<=9)||(y===5&&x>=2&&x<=11)?'a':'',{a:['#3a3a4e','#1a1a2a','#0a0a14']},{ol:1}));p.push(mDot(4,4,'r',['aaaaaa']));
   p.push({g:['aaaa','abba','aaaa'],L:{a:['#a3202c','#6a1420','#3a0a10'],b:'c'},x:9,y:13,ol:1});p.push(mDot(wr?12:13,wr?11:12,'N',['a','a']));}});
  for(let i=0;i<2;i++){const u=((t*.7+i*.5)%1),x=Math.round(36+u*34),y=Math.round(140-Math.sin(u*Math.PI)*14);if(u<.95)b.push({k:'cn',x,y,w:3,h:3,fn:p=>p.push(mO(1.5,1.5,3,3,['h','y','Y']))});}
  for(const[x,y]of[[6,48],[88,46],[8,92],[50,84]])if((f+x)%20<16)b.push({k:'lg',x:x,y:y-10,w:5,h:2,fn:p=>p.push(mDot(0,0,'#fff6b8',['.aaa.','aaaaa']))});}};
/* The Thief: rooftops at night. He creeps along the ridge with his sack, windows light up and go dark, a cat watches from a chimney */
/* v1.174 the burglar on the map, redrawn after the Thief boss (the user: the old one looked cheap): purple beanie, black mask, striped shirt, loot sack over the shoulder. st: 0..3 tiptoe steps, 4 stands and looks out (front face) */
function mThief(p,st){const SK=['#ffe0c4','#f6c79b','#c48a52'],PT=['#4a4a72','#2e2e4e','#16162a'],SA=['#d6a870','#a8763e','#6a4420'],BN=['#9a7ad8','#6a4aa0','#3a2668'],ST={k:'#1c1a2a',w:'#eeecf4',W:'#bdb8cc'};
 const lk=st===4,bob=st===1||st===3?1:0,Y=bob;
 /* sack behind the back, its neck up to the shoulder */
 p.push({g:['....aa..','...aaaa.','..aaaaaa','.aaaaaaa','aaaaaaaa','aaaaaaaa','aaaaaaaa','.aaaaaa.','..aaaa..'],L:{a:SA},x:1,y:9+Y,d2:1});
 p.push({g:['aa','aa'],L:{a:SA},x:5,y:7+Y,ol:1});p.push({g:['.y.','yyy','y..','yyy','..y','yyy','.y.'],L:{y:'#ffd43b'},x:3,y:11+Y,no:1});
 /* legs and shoes */
 const LG=[['...ppppppp','...ppppppp','..ppp..ppp','..pp....ppp','.pp......pp','.pp......pp'],['...ppppppp','...ppppppp','....pppppp','.....ppppp','.....pp.pp','.....pp.pp'],['...ppppppp','...ppppppp','...pp.pppp','..ppp..ppp','..pp....pp','.ppp....pp'],['...ppppppp','...ppppppp','....pppppp','....ppppp.','....pp.pp.','....pp.pp.'],['...ppppppp','...ppppppp','...ppp.ppp','...pp...pp','...pp...pp','...pp...pp']][st];
 p.push({g:LG,L:{p:PT},x:5,y:19+Y,d2:1});
 const SH=[[[0,24,['hh.','.hh']],[11,24,['.hh','hhh']]],[[5,24,['hhh']],[8,24,['hhh']]],[[1,24,['hhh']],[11,24,['hh.','.hh']]],[[4,24,['hhh']],[7,24,['hhh']]],[[6,24,['hhh']],[11,24,['hhh']]]][st];
 for(const[x,y,g]of SH)p.push({g,L:{h:['#8a6a52','#5a4030','#2a1a10']},x:x+1,y:y+1-(g.length>1?1:0),ol:1});
 /* back arm up to the sack's neck */
 p.push({g:['kk.','wwk','.kw','..k'],L:ST,x:6,y:9+Y,no:1});p.push({g:['ss'],L:{s:SK[1]},x:5,y:8+Y,no:1});
 /* striped shirt */
 p.push({g:['kkkkkkk','wwwwwwW','kkkkkkk','wwwwwwW','kkkkkkk','wwwwwwW','kkkkkkk','wwwwwwW'],L:ST,x:8,y:11+Y,ol:1});
 /* front arm: forward and up, fingers down (sneaking), swinging with the step */
 const AR=[[['kw..','.kw.','..kw','...s'],13,11],[['kw.','kw.','.kw','.ss'],13,12],[['kw..','.kw.','..kw','...s'],13,11],[['kw.','kw.','.kw','.ss'],13,12],[['k.','w.','k.','s.'],14,11]][st];
 p.push({g:AR[0],L:Object.assign({s:SK[1]},ST),x:AR[1]+1,y:AR[2]+1+Y,ol:1});
 /* head */
 if(!lk){p.push({g:['aaaaaa..','aaaaaaa.','aaaaaaaa','aaaaaaa.','.aaaaa..','..aaa...'],L:{a:SK},x:9,y:5+Y,ol:1});
  p.push({g:['t.t','.t.'],L:{t:'#c89a84'},x:11,y:9+Y,no:1});
  p.push({g:['mmmmmmmm','m.......','m.......'],L:{m:'#14102a'},x:8,y:6+Y,no:1});p.push({g:['m','m'],L:{m:'#14102a'},x:7,y:6+Y,no:1});p.push({g:['wm'],L:{w:'#ffffff',m:'#14102a'},x:13,y:6+Y,no:1});}
 else{p.push({g:['.aaaaaa.','aaaaaaaa','aaaaaaaa','aaaaaaaa','.aaaaaa.','..aaaa..'],L:{a:SK},x:8,y:5+Y,ol:1});
  p.push({g:['t.t.','.t.t'],L:{t:'#c89a84'},x:10,y:9+Y,no:1});
  p.push({g:['mmmmmmmm'],L:{m:'#14102a'},x:8,y:6+Y,no:1});p.push({g:['wm..wm'],L:{w:'#ffffff',m:'#14102a'},x:9,y:6+Y,no:1});}
 p.push({g:['..aaaa..','.aaaaaa.','aaaaaaaa','bbbbbbbb'],L:{a:BN,b:'#3e2868'},x:8,y:1+Y,ol:1});
 p.push({g:['q.'],L:{q:'#c8b0f0'},x:10,y:2+Y,no:1});}
MAPS.thief={bg(b,P){const R=['#9a7ac8','#6a4e9a','#3a2a5a'],W=['#a89ab8','#7a6a8e','#4a3e5a'];
 for(const[x,y,w,h]of[[30,112,22,30],[50,106,24,36],[72,114,24,28]]){b.push(mB(x,y+8,w,h-8,(xx,yy)=>(yy-y-8)%5===4?'b':'a',{a:W,b:W[2]},{d2:1,ol:1}));b.push(mB(x-2,y-2,w+4,12,(xx,yy)=>{const d=Math.abs(xx+.5-(x+w/2)),hh=(yy-y+2);return d<=hh*1.4+1&&yy<y+10?((yy+(xx>>1))%3===0?'b':'a'):'';},{a:R,b:R[2]},{d2:1,ol:1}));b.push(mB(x+w-7,y-6,4,8,()=>'a',{a:['#8a5a4a','#5a3a34','#2a1a18']},{ol:1}));}
 for(const[x,y]of[[34,124],[44,124],[56,118],[66,118],[56,130],[78,126],[88,126]])b.push(mB(x,y,4,5,(xx,yy)=>xx-x===1||yy-y===2?'b':'a',{a:'#14102a',b:'#2a2236'},{ol:1}));
 b.push(mB(42,132,6,10,()=>'a',{a:'#14102a'},{ol:1}));for(const[x,y]of[[8,48],[84,52],[6,94],[52,86]])b.push({g:MPR.crate,L:{a:['E','n','N'],b:'N'},x,y,d2:1,ol:1});},
 fx(b,t,P){const f=mFr(t),u=(t*.08)%1,go=u<.5,v=go?u:u-.5,lk=v>=.44,w=Math.min(1,v/.44),x=Math.round(46+(go?w:1-w)*28),st=lk?4:Math.floor(t*6)%4;
  b.push({k:'th'+st+(go?1:0),x:x-11,y:78,w:22,h:30,fn:p=>{mThief(p,st);if(!go)for(const o of p)o.g=o.g.map(r=>[...r].reverse().join('')),o.x=22-o.x-Math.max(...o.g.map(r=>r.length));}});
  for(const[x,y,o]of[[34,124,0],[66,118,7],[88,126,13],[56,130,4]])if(((f>>3)+o)%5<2)b.push({k:'wn',x,y,w:4,h:5,fn:p=>p.push(mB(0,0,4,5,(xx,yy)=>xx===1||yy===2?'b':'a',{a:'#ffd43b',b:'#e09600'},{no:1}))});
  const tl=(f>>2)%4;b.push({k:'cat'+tl,x:89,y:102,w:7,h:7,fn:p=>p.push({g:['a.a....','aaa....','awa....','aaaa..b','.aaaaab','.aaaa'+(tl<2?'b.':'.b'),'.a..a..'],L:{a:'#14102a',w:'y',b:'#14102a'},x:0,y:0,ol:1})});}};
/* The Clock: a clock tower on the floor, its hands going round, a pendulum swinging in the window; the brass clockwork owl perched on top turns its head, eyes glowing; gears turn on the ledges */
MAPS.clock={bg(b,P){const B=['#ffd88a','#d9a03a','#7a4a10'],S=['#6a5a8a','#4a3e6a','#2a2240'];
 b.push(mB(46,100,26,42,(x,y)=>(y+(x>>2))%6===0?'b':'a',{a:S,b:S[2]},{d2:1,ol:1}));b.push(mB(43,96,32,5,()=> 'a',{a:B},{ol:1}));b.push(mB(44,138,30,4,()=>'a',{a:S},{ol:1}));
 b.push(mO(59,110,18,18,B));b.push(mO(59,110,14,14,['#fff6e0','#f0e0c0','#b8a080'],{d2:0}));for(let k=0;k<12;k++){const a=k/12*Math.PI*2;b.push(mDot(59+Math.cos(a)*5.6-.5,110+Math.sin(a)*5.6-.5,'#2a1a3a'));}
 b.push(mB(54,122,10,13,(x,y)=>'a',{a:'#140c1e'},{ol:1}));},
 fx(b,t,P){const f=mFr(t),B=['#ffd88a','#d9a03a','#7a4a10'];
  const hm=Math.floor(t*2)%12,hh=Math.floor(t/6)%12;b.push({k:'hd'+hm+'_'+hh,x:52,y:103,w:14,h:14,fn:p=>{const a1=hm/12*Math.PI*2-Math.PI/2,a2=hh/12*Math.PI*2-Math.PI/2;p.push(mSeg([[7,7,7+Math.cos(a1)*5,7+Math.sin(a1)*5,1]],'a',{a:'#2a1a3a'},{no:1}));p.push(mSeg([[7,7,7+Math.cos(a2)*3,7+Math.sin(a2)*3,1.4]],'a',{a:'#7a1424'},{no:1}));}});
  const pe=Math.round(Math.sin(Math.floor(t*8)/8*Math.PI*1.4)*3);b.push({k:'pd'+pe,x:54,y:122,w:10,h:13,fn:p=>{p.push(mSeg([[5,0,5+pe,9,1]],'a',{a:B[1]},{no:1}));p.push(mO(5+pe,10,4,4,B));}});
  const lk=[0,0,1,1,0,0,-1,-1][Math.floor(t*2)%8],bl=f%40>37;b.push({k:'ow'+lk+bl,x:47,y:70,w:24,h:28,fn:p=>{const O=['#e8b860','#b8862a','#6a4410'];
   p.push(mO(12,18,16,16,O));p.push(mO(12,20,9,10,['#ffe8b0','#e8c880','#a8884a'],{ol:0}));for(const s of[-1,1])p.push(mO(12+s*7,18,5,11,['#c89a40','#8a5a1a','#4a2a08']));
   p.push(mO(12+lk,8,14,11,O));for(const s of[-1,1]){p.push(mDot(12+lk+s*5-(s<0?1:0),1,O[2],['a','aa']));p.push(mO(12+lk+s*3.2,8,6,6,['#cfd6dd','#8f8a99','#5f5a6b']));if(!bl)p.push(mO(12+lk+s*3.2,8,3,3,['#fff6b8','#35c2b4','#1f7fb0'],{ol:0}));}
   p.push({g:['aa','a.'],L:{a:['#ffd43b','#e09600','#7a4a00']},x:11+lk,y:10,ol:1});for(const x of[8,14])p.push(mDot(x,25,'#5f5a6b',['a.a']));}});
  for(const[x,y,r,sd]of[[10,50,5,1],[84,46,4,-1],[8,92,4,1],[88,94,5,-1]]){const a0=Math.floor(t*6)%6;b.push({k:'gr'+r+sd+a0,x:x-r-2,y:y-r-2,w:2*r+5,h:2*r+5,fn:p=>{const c=r+2;p.push(mO(c,c,2*r,2*r,['#ffd88a','#d9a03a','#7a4a10']));for(let k=0;k<6;k++){const a=(k+a0*sd/6)/6*Math.PI*2;p.push(mDot(c+Math.cos(a)*(r+.6)-.5,c+Math.sin(a)*(r+.6)-.5,'#d9a03a',['aa','aa']));}p.push(mO(c,c,3,3,'#2a1a3a',{ol:0}));}});}}};
/* The Hourglass: a massive cracked hourglass stands in the dunes, sand running from the top bulb to the bottom; cacti and bleached bones on the ledges */
MAPS.hour={bg(b,P){const Wd=['#c88a4a','#8a5a2a','#4a2a10'],Br=['#ffe08a','#e0a83a','#8a5a10'];
 for(const[x,y,k]of[[8,46,'cactus'],[86,48,'cactus'],[50,88,'cactus'],[6,96,'skull'],[84,96,'cactus']])b.push({g:MPR[k],L:k==='skull'?{a:['c','s','d'],b:'k'}:{a:['#8ad050','#4a8a2a','#1e4a16']},x,y:y-MPR[k].length+5,d2:1,ol:1});
 b.push(mB(40,86,40,6,()=>'a',{a:Wd},{ol:1}));b.push(mB(42,92,36,3,()=>'a',{a:Br},{ol:1}));b.push(mB(40,136,40,6,()=>'a',{a:Wd},{ol:1}));b.push(mB(42,133,36,3,()=>'a',{a:Br},{ol:1}));
 for(const x of[43,75])b.push(mB(x,95,3,38,(xx,yy)=>(yy-95)%8<2?'b':'a',{a:Wd,b:Br},{ol:1}));
 const gl=(x,y)=>{const v=(y-95)/38,hw=v<.5?14*Math.cos(v*Math.PI)+1.5:14*Math.cos((1-v)*Math.PI)+1.5;return Math.abs(x+.5-60)<=hw&&y>=95&&y<133;};
 b.push(mB(44,95,32,38,(x,y)=>gl(x,y)?(gl(x-2,y)?'a':'b'):'',{a:'#7a8aa8',b:'#c8d8f0'},{ol:1}));
 b.push(mB(44,95,32,38,(x,y)=>{if(!gl(x,y))return '';if(y>=100&&y<110&&gl(x,y-2))return 's';if(y>=124)return y===124?'S':'s';return '';},{s:'#e8b860',S:'#ffd88a'},{no:1}));
 b.push(mDot(64,101,'w',['a..','.a.','.aa','..a','.a.','a..']));},
 fx(b,t,P){const f=mFr(t);b.push({k:'st'+(f%3),x:59,y:113,w:2,h:12,fn:p=>{for(let y=0;y<11;y++)if((y+f)%3)p.push(mDot(0+((y+f)%2),y,y%2?'#ffd88a':'#e8b860'));}});
  for(let i=0;i<4;i++){const u=((t*.4+i/4)%1),x=Math.round(20+i*20+Math.sin(u*6)*2),y=Math.round(30+u*120);b.push({k:'ds',x,y,w:2,h:1,fn:p=>p.push(mDot(0,0,'#ffe8b0',['aa']))});}}};
/* The Wilt: a colossal drought sun rises out of the ground at the bottom, eyes burning, rays wheeling; the earth around it cracks, flowers droop on the ledges */
MAPS.wilt={bg(b,P){
 for(const[x,y]of[[8,48],[84,44],[50,86],[6,96],[86,96]]){b.push(mSeg([[x,y,x,y-6,1],[x,y-6,x+3,y-7,1]],'a',{a:['#8aa04a','#5a7030','#34441c']},{ol:1}));b.push({g:['.a.','aaa','.a.'],L:{a:['#e8a060','#b86a30','#6a3a14']},x:x+2,y:y-7,ol:1});}
 b.push(mB(0,112,MW,48,(x,y)=>{const k=(x*7+y*13)%23;return y>116&&(k===0||(x+y*3)%29===0)&&mpd(x,y)>3?'a':'';},{a:mD(P.fl[0],.4)},{no:1}));},
 fx(b,t,P){const f=mFr(t),a0=Math.floor(t*4)%8,bl=f%60>56;
  b.push({k:'sn'+a0+bl,x:6,y:96,w:90,h:64,fn:p=>{const cx=66,cy=58;for(let k=0;k<16;k++){const a=Math.PI+k/16*Math.PI+a0/8*Math.PI/16*2;if(Math.sin(a)>-.05)continue;const r0=36,r1=k%2?46:42;p.push(mSeg([[cx+Math.cos(a)*r0,cy+Math.sin(a)*r0,cx+Math.cos(a)*r1,cy+Math.sin(a)*r1,k%2?2.4:1.6]],'a',{a:['#fff6b8','#ffd43b','#e09600']},{ol:1}));}
   p.push(mB(0,0,90,64,(x,y)=>{const d=Math.hypot(x+.5-cx,y+.5-cy);return d<=34?(d>31?'c':d>26?'b':'a'):'';},{a:['#fff6b8','#ffe066','#ffb020'],b:['#ffd43b','#fb8500','#c45a00'],c:'#c45a00'},{d2:1,ol:1}));
   for(const s of[-1,1]){p.push(mB(0,0,90,64,(x,y)=>{const dx=(x+.5-(cx+s*13))*s,dy=y+.5-38;return Math.abs(dy+dx*.25)<2.2&&Math.abs(dx)<7?'a':'';},{a:'#7a2a00'},{no:1}));if(!bl)p.push(mB(0,0,90,64,(x,y)=>{const dx=(x+.5-(cx+s*13))*s,dy=y+.5-38;return Math.abs(dy+dx*.25)<1&&Math.abs(dx)<5?'a':'';},{a:'#ffffff'},{no:1}));}}});
  for(let i=0;i<6;i++){const u=((t*.5+i/6)%1),x=Math.round(14+i*14+Math.sin(u*8+i)*1.5),y=Math.round(150-u*50);if(u<.8)b.push({k:'hw'+(i%2),x,y,w:1,h:3,fn:p=>p.push(mDot(0,0,'#ffe8b0',i%2?['a','.','a']:['a','a']))});}}};
/* The Padlock: a round vault door in a stone wall on the floor, chains crossed over it and a huge padlock hanging at the cross */
MAPS.lock={bg(b,P){const St=['#9a9cae','#6a6c80','#3a3c4e'],Ir=['#cfd6dd','#8f8a99','#4a4656'];
 b.push(mB(32,100,62,42,(x,y)=>{const u=(x+.5-63)/31,v=(y+.5-142)/42;if(u*u+v*v>1)return '';const r=Math.floor((y-100)/6);return (y-100)%6===5||((x+(r%2)*5)%10===0)?'b':'a';},{a:St,b:'#2a2c3e'},{d2:1,ol:1}));
 b.push(mO(62,123,30,30,Ir));b.push(mO(62,123,24,24,['#b8bcc8','#7a7a8a','#3a3a4a']));for(let k=0;k<12;k++){const a=k/12*Math.PI*2;b.push(mO(62+Math.cos(a)*13.5,123+Math.sin(a)*13.5,3,3,['#fff6e0','#cfd6dd','#5f5a6b'],{d2:0}));}
 b.push(mO(62,123,9,9,['#cfd6dd','#8f8a99','#4a4656']));for(let k=0;k<4;k++){const a=k/4*Math.PI*2+.4;b.push(mSeg([[62,123,62+Math.cos(a)*7,123+Math.sin(a)*7,1.4]],'a',{a:['#cfd6dd','#8f8a99','#4a4656']},{ol:1}));}
 for(const[x0,y0,x1,y1]of[[40,104,84,140],[84,104,40,140]]){const n=14;for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;b.push({g:k%2?['aaa','a.a','aaa']:['.a.','a.a','a.a','.a.'],L:{a:['#e8e0d0','#a8a0a0','#5a5050']},x:Math.round(x-1),y:Math.round(y-1),ol:1});}}
 for(const[x,y]of[[8,48],[84,48],[50,84],[8,94]])b.push({g:MPR.rk2,L:{a:St},x,y,d2:1,ol:1});},
 fx(b,t,P){const f=mFr(t),sw=[0,1,0,-1][Math.floor(t*2)%4];
  b.push({k:'pl'+sw,x:52,y:112,w:22,h:26,fn:p=>{p.push(mB(0,0,22,26,(x,y)=>{const d=Math.hypot(x+.5-11-sw*.5,y+.5-9);return d<=7&&d>=4.2&&y<10?'a':(y>=6&&y<12&&(Math.abs(x+.5-11+7-sw*.5)<1.5||Math.abs(x+.5-11-7-sw*.5)<1.5)?'a':'');},{a:['#e8ecf0','#a8b0b8','#5f5a6b']},{d2:1,ol:1}));
   p.push(mB(0,0,22,26,(x,y)=>y>=11&&y<25&&Math.abs(x+.5-11-sw)<9?'a':'',{a:['#ffe08a','#e0a83a','#8a5a10']},{d2:1,ol:1}));p.push(mDot(10+sw,15,'#2a1a3a',['.aa.','aaaa','.aa.','.aa.','.aa.']));p.push(mDot(4+sw,12,'#fff6b8',['a','a']));}});
  if(f%36<4)b.push({k:'gl'+(f%36),x:60,y:124,w:5,h:5,fn:p=>p.push(mDot(0,0,'w',f%36<2?['..a..','.aaa.','..a..']:['a...a','..a..','a...a']))});}};
/* The Gambler: the living slot machine on the floor, red enamel and chrome, a marquee of chasing bulbs round 777, reel windows for eyes that spin, a lever it pulls; coins and dice spill round it */
MAPS.gamble={bg(b,P){const R=['#ff6b6b','#e63946','#7a1424'],C=['#ffffff','#cfd6dd','#6a7584'];
 b.push(mB(40,108,40,34,(x,y)=>(x-40)%9===0&&y>130?'b':'a',{a:R,b:'#7a1424'},{d2:1,ol:1}));b.push(mB(38,104,44,5,()=>'a',{a:C},{ol:1}));
 b.push(mB(42,92,36,13,(x,y)=>{const u=(x+.5-60)/18,v=(y+.5-105)/13;return u*u+v*v<=1?'a':'';},{a:['#ffe08a','#e0a83a','#8a5a10']},{d2:1,ol:1}));b.push(mB(46,95,28,10,(x,y)=>{const u=(x+.5-60)/14,v=(y+.5-105)/10;return u*u+v*v<=1?'a':'';},{a:'#2a0a1e'},{no:1}));
 for(const x of[52,58,64])b.push(mDot(x,97,'#ff3a4a',['aaaa','...a','..a.','..a.','.a..']));
 b.push(mB(43,124,34,6,(x,y)=>y===124||y===129?'a':((x-43)%4===2?'b':'c'),{a:C[1],b:'#2a1a3a',c:'#140c1e'},{ol:1}));for(let x=45;x<76;x+=4)b.push(mDot(x,124,'c',['aa']));
 b.push(mSeg([[80,118,86,118,2],[86,118,86,104,1.6]],'a',{a:C},{ol:1}));
 for(const[x,y]of[[34,138],[86,136],[90,140],[38,142]])b.push(mO(x,y,4,3,['#fff6b8','#ffd43b','#e09600']));
 const DF={5:['b...b','.....','..b..','.....','b...b'],3:['b....','.....','..b..','.....','....b'],6:['b...b','.....','b...b','.....','b...b'],2:['b....','.....','.....','.....','....b']};for(const[x,y,n]of[[10,46,5],[84,50,3],[50,86,6],[8,96,2]])b.push({g:['.ttttt..','tttttts.',...DF[n].map(r=>'a'+r.replace(/\./g,'a')+'as'),'aaaaaas.'],L:{a:'#ffffff',t:'#cfd6dd',s:'#8a8698',b:'#14121a'},x,y:y-2,ol:1});},
 fx(b,t,P){const f=mFr(t),sp=Math.floor(t*10)%3,pull=(t%3)<.5,syms=['ch','le','sk'];
  for(const[i,x]of[[0,45],[1,62]])b.push({k:'rl'+i+(pull?sp:2)+(f%50>47),x,y:109,w:14,h:13,fn:p=>{p.push(mB(0,0,14,13,()=>'a',{a:['#fff6e0','#e8e0d0','#a8a0a0']},{ol:1}));const s=syms[pull?(sp+i)%3:2];
   if(s==='ch')p.push(mO(5,8,5,5,['#ff6b6b','#e63946','#7a1424']),mO(9,8,5,5,['#ff6b6b','#e63946','#7a1424']),mSeg([[5,6,8,2,1],[9,6,8,2,1]],'a',{a:'G'},{no:1}));else if(s==='le')p.push(mO(7,7,9,7,['#fff6b8','#ffd43b','#e09600']));else{p.push(mO(7,6,8,8,['#ffffff','#e3e0ea','#9a96a8']));p.push(mDot(4,5,'k',['aa.aa','aa.aa']));p.push(mDot(5,9,'k',['a.a.']));}
   p.push(mB(0,0,14,4,(x,y)=>{const d=(i?x:13-x);return y<2+d*.25&&y<4?'a':'';},{a:['#ffffff','#cfd6dd','#6a7584']},{no:1}));}});
  for(let k=0;k<20;k++){const a=k/20,x=a<.5?42+a*72:42+(1-a)*72,y=a<.5?92+Math.abs(a-.25)*0:92;if(((k+(f>>1))%4)===0)b.push({k:'mb',x:Math.round(43+((k*7)%34)),y:k%2?92:93,w:1,h:1,fn:p=>p.push(mDot(0,0,'h'))});}
  b.push({k:'lv'+(pull?1:0),x:83,y:pull?110:98,w:6,h:6,fn:p=>p.push(mO(3,3,5,5,['#ff6b6b','#e63946','#7a1424']))});
  if(pull&&f%4<2)b.push({k:'cj',x:50,y:132,w:20,h:6,fn:p=>{for(let i=0;i<4;i++)p.push(mO(3+i*4.5,3-(i%2),4,3,['#fff6b8','#ffd43b','#e09600']));}});}};
/* The Twins: the two-headed cherry ogre on the floor, joined at the stalk, angry brows and fangs, glowing eyes, thorny arms and roots; Evil Cherries scattered on the ledges */
MAPS.twins={bg(b,P){for(const[x,y]of[[8,46],[84,50],[48,86],[8,94],[88,96]]){b.push(mO(x+3,y+3,7,7,['#5a1d35','#36102a','#1a0614']));b.push(mDot(x+1,y+2,'#ff3a4a',['a.a']));b.push(mSeg([[x+3,y,x+4,y-3,1]],'a',{a:'G'},{no:1}));}
 for(const[x0,x1]of[[44,34],[72,84]])b.push(mSeg([[x0,138,x1,144,2],[x1,144,x1+(x1>50?4:-4),146,1]],'a',{a:['#7a4a2a','#4a2a14','#2a1408']},{ol:1}));},
 fx(b,t,P){const f=mFr(t),ph=Math.floor(t*4)%4,bl=f%44>41;
  b.push({k:'tw'+ph+bl,x:30,y:86,w:60,h:56,fn:p=>{const R=['#ff6b6b','#c41e3a','#5a0a18'];
   p.push(mSeg([[30,6,20,16,2],[30,6,40,16,2]],'a',{a:['#7bc950','#38862a','#1e4a16']},{ol:1}));p.push({g:['..aaa..','.aaaaaa','aaaaaa.','.aa....'],L:{a:['#7bc950','#38862a','#1e4a16']},x:29,y:1,ol:1});
   for(const s of[-1,1]){const bob=(ph+(s>0?2:0))%4<2?0:1,cx=30+s*11,cy=30+bob;
    p.push(mSeg([[cx+s*8,cy+6,cx+s*16,cy+12,3],[cx+s*16,cy+12,cx+s*14,cy+20,2]],'a',{a:['#7bc950','#38862a','#1e4a16']},{ol:1}));for(const k of[0,1,2])p.push(mDot(cx+s*(10+k*2),cy+7+k*2-1,'c',['a']));
    p.push(mO(cx,cy,20,20,R));p.push(mO(cx-4,cy-5,5,4,'#ff9a9a',{ol:0,d2:0}));
    p.push(mDot(cx-6,cy-3,'#1a0614',s<0?['aaa....aaa','..aa..aa..']:['aaa....aaa','..aa..aa..']));if(!bl)for(const dx of[-4,3])p.push(mDot(cx+dx,cy,'#ffd43b',['aa']));
    p.push(mO(cx,cy+6,10,4,'#1a0614',{ol:0}));p.push(mDot(cx-4,cy+5,'c',['a......a']));p.push(mDot(cx-2,cy+6,'c',['a..a']));}
   for(const x of[22,30,38])p.push(mSeg([[x,48,x+(x-30)*.4,54,1.6]],'a',{a:['#7a4a2a','#4a2a14','#2a1408']},{ol:1}));}});}};
/* The Miser: the goblin chief sits on his heap of gold, long ears with a gold hoop, a crown, jowls and slit eyes; his goblins run off with coins */
MAPS.miser={bg(b,P){const Gd=['#fff6b8','#ffd43b','#c47a00'];
 b.push(mB(28,118,64,26,(x,y)=>{const u=(x+.5-60)/31,v=(y+.5-144)/24;return u*u+v*v<=1?(((x*3+y*5)%7===0)?'b':'a'):'';},{a:Gd,b:'#c47a00'},{d2:1,ol:1}));
 for(const[x,y]of[[34,136],[46,128],[78,130],[86,138],[66,124],[40,140]])b.push(mO(x,y,4,3,Gd));
 b.push(mB(80,130,12,9,(x,y)=>y===130||y===133?'b':'a',{a:['#c88a4a','#8a5a2a','#4a2a10'],b:['#ffd43b','#e09600','#7a4a00']},{d2:1,ol:1}));
 for(const[x,y]of[[8,48],[84,48],[50,86],[8,94]])b.push({g:MPR.rock,L:{a:P.rock},x,y,d2:1,ol:1});},
 fx(b,t,P){const f=mFr(t),br=Math.floor(t*2)%2,bl=f%40>37;const G=['#a8d860','#5a9a2a','#24400e'];
  b.push({k:'gc'+br+bl,x:30,y:82,w:60,h:46,fn:p=>{
   p.push(mO(30,34+br,34,22,['#8a3ac8','#5a1a8a','#2a0a4a']));p.push(mO(30,36+br,22,14,G,{ol:0}));
   for(const s of[-1,1]){p.push(mB(0,0,60,46,(x,y)=>{const dx=(x+.5-30)*s;return dx>10&&dx<28&&Math.abs(y+.5-16-(dx-10)*-.35)<(28-dx)*.22+1?'a':'';},{a:G},{d2:1,ol:1}));p.push(mB(0,0,60,46,(x,y)=>{const dx=(x+.5-30)*s;return dx>13&&dx<24&&Math.abs(y+.5-16-(dx-10)*-.35)<(24-dx)*.12?'a':'';},{a:'#ff8fab'},{no:1}));p.push(mO(30+s*19,17,3,4,['#fff6b8','#ffd43b','#c47a00'],{d2:0}));}
   p.push(mO(30,19,22,20,G));p.push(mO(30,26,18,8,G));for(const s of[-1,1]){p.push(mDot(30+s*5-(s<0?3:0),13,'#24400e',s<0?['aaaa.','..aaa']:['.aaaa','aaa..']));if(!bl)p.push(mDot(30+s*5-(s<0?2:0),15,'#ffd43b',['aa']));}
   p.push(mO(30,20,5,4,['#a8d860','#5a9a2a','#24400e']));p.push(mDot(25,25,'#24400e',['aaaaaaaaaa']));p.push(mDot(26,26,'c',['a......a']));
   p.push({g:['a.a.a.a','aaaaaaa','aaaaaaa'],L:{a:['#fff6b8','#ffd43b','#c47a00']},x:27,y:6,ol:1});p.push(mDot(29,8,'#e63946',['a.a']));
   for(const s of[-1,1])p.push(mO(30+s*16,40+br,7,6,G));}});
  for(let i=0;i<3;i++){const u=((t*.15+i/3)%1),go=u<.5,x=Math.round(go?10+u*2*70:80-(u-.5)*2*70),y=[100,88,146][i]-(i===2?0:0),st=Math.floor(t*8)%2;
   b.push({k:'gb'+st+(go?1:0),x,y:y-8,w:9,h:9,fn:p=>{const g=['a.....a','aaaaaaa','.ayaya.','..aaa..','.bbbbo.','.b.b...',st?'.a..a..':'a....a.'];p.push({g:go?g:pkR(g),L:{a:['#a8d860','#5a9a2a','#24400e'],y:'#ffd43b',b:'#5a3a1c',o:['#fff6b8','#ffd43b','#c47a00']},x:1,y:1,ol:1});}});}}};
/* The Quarry: a cliff of layered rock on the floor with a timbered mine entrance, a lantern swinging in the dark, rails out to a mine cart that rolls back and forth with its load */
MAPS.stone={bg(b,P){const R1=['#c8946a','#9a6a4a','#5a3a2a'],R2=['#a87a5a','#7a5242','#4a2a20'];
 b.push(mB(34,96,62,46,(x,y)=>{const top=98+Math.round(Math.sin(x*.3)*2+Math.sin(x*.11)*2);if(y<top)return '';const band=Math.floor((y-top+Math.sin(x*.15)*1.5)/5);return band%2?'b':'a';},{a:R1,b:R2},{d2:1,ol:1}));b.push(mSeg([[40,104,44,112,1],[44,112,42,118,1],[86,102,82,110,1],[88,120,92,128,1]],'a',{a:'#4a2a20'},{no:1}));
 b.push(mB(54,114,20,20,(x,y)=>{const u=(x+.5-64)/9,v=(y+.5-122)/8;return y<122?(u*u+v*v<=1?'a':''):(Math.abs(x+.5-64)<9?'a':'');},{a:'#140c0e'},{ol:1}));
 b.push(mSeg([[54,134,54,116,2.4],[74,134,74,116,2.4],[52,114,76,114,2.6]],'a',{a:['#c88a4a','#8a5a2a','#4a2a10']},{ol:1}));
 b.push(mB(30,138,62,4,(x,y)=>y===139?((x%4===0)?'t':'.'):y===140?'r':'',{r:'#8f8a99',t:'#5a3a1c'},{ol:1}));
 for(const[x,y]of[[8,48],[84,50],[50,86],[86,94],[38,132]])b.push({g:MPR.rock,L:{a:R1},x,y,d2:1,ol:1});b.push(mSeg([[12,98,18,92,1.2]],'a',{a:['#c88a4a','#8a5a2a','#4a2a10']},{ol:1}));b.push({g:['aaaa.','...aa'],L:{a:['#cfd6dd','#8f8a99','#4a4656']},x:16,y:90,ol:1});},
 fx(b,t,P){const f=mFr(t),sw=[0,1,1,0,-1,-1][Math.floor(t*4)%6],u=(t*.12)%1,cx=Math.round(36+(u<.5?u*2:2-u*2)*40),wh=f%2;
  b.push({k:'ln'+sw,x:60,y:116,w:9,h:10,fn:p=>{p.push(mSeg([[4,0,4+sw,4,.8]],'a',{a:'D'},{no:1}));p.push(mO(4+sw,7,5,5,['#fff6b8','#ffd43b','#e09600']));}});
  b.push({k:'ct'+wh,x:cx,y:128,w:16,h:12,fn:p=>{p.push({g:['.aaa.a.aa..','aaaaaaaaaa.'],L:{a:['#c8946a','#9a6a4a','#5a3a2a']},x:2,y:0,ol:1});p.push(mB(0,0,16,12,(x,y)=>y>=2&&y<8&&x>=1&&x<14?'a':'',{a:['#8f8a99','#5f5a6b','#2a2a3a']},{d2:1,ol:1}));for(const x of[4,11])p.push(mO(x,9,4,4,['#5f5a6b','#3a3646','#14121a'])),p.push(mDot(x-.5+(wh?0:0),8.5,'s'));}});
  if(f%30<6)b.push({k:'du'+(f%30>>1),x:Math.round(cx+6),y:122-(f%30>>1),w:3,h:2,fn:p=>p.push(mDot(0,0,'#c8946a',['a.a']))});}};
/* Cold Snap: the mountain itself rises off the floor, snow on its peaks and icy eyes glaring out of its face; avalanches tumble down its flank, snow falls, the ledges are frozen and the pines heavy with snow */
MAPS.ice={bg(b,P){const SN=['#ffffff','#e3f3ff','#a8cfe8'],RK=['#8a9ab8','#5d6f8f','#2e3a54'];
 for(const[x,y]of[[6,46],[84,48],[50,86],[86,96]]){b.push({g:MPR.pine,L:{a:['#5a8a7a','#2e5a4e','#163a30'],t:['n','N','N']},x,y:y-8,d2:1,ol:1});b.push(mDot(x+3,y-8,'w',['.aaa.']));b.push(mDot(x+1,y-4,'w',['aa...aa']));}
 mPool(b,14,78,9,3,['#5d6f8f','#a8cfe8','#e3f3ff']);mPool(b,72,46,10,3,['#5d6f8f','#a8cfe8','#e3f3ff']);
 for(const[x,e]of[[12,0],[30,0],[66,0],[86,0],[20,1],[48,1],[78,1]]){const y=e?mEB(x)+MFH:mEA(x)+MFH;b.push(mDot(x,y,'#e3f3ff',['aaa','aa.','a..']));}
 const pk=x=>{const a=78+Math.abs(x-60)*1.25-Math.max(0,8-Math.abs(x-84))*1.1+Math.sin(x*.7)*1.2;return Math.round(a);};
 b.push(mB(24,74,72,68,(x,y)=>{if(y<pk(x)||y>141)return '';const rx=60+(y-78)*.35+((y>>2)%2?1:-1)+(Math.sin(y*.5)>0?1:0);return x<rx?'b':(x<rx+3&&mdz(x,y))?'b':'a';},{a:RK,b:['#a8b8d0','#7a8aa8','#3e4c68']},{d2:1,ol:1}));
 b.push(mB(24,74,72,68,(x,y)=>{if(y<pk(x))return '';const sn=pk(x)+7+Math.round(Math.sin(x*.9)*2)+((x%7)<2?4:0);return y<sn?'a':'';},{a:SN},{d2:1,ol:1}));
 b.push(mB(24,74,72,68,(x,y)=>{if(y<pk(x)+8||y>140)return '';return(x*7+y*13)%23===0&&y<128?'a':'';},{a:'#e3f3ff'},{no:1}));},
 fx(b,t,P){const f=mFr(t),bl=f%46>43;
  b.push({k:'im'+(f>>1)%3,x:50,y:116,w:22,h:9,fn:p=>{const o=(f>>1)%3;p.push(mB(0,0,22,9,(x,y)=>{const top=2+Math.abs(x-11)*.15,bot=7-Math.abs(x-11)*.25+(o===1?1:0);return y>=top&&y<=bot&&x>1&&x<21?'a':'';},{a:'#141c30'},{ol:1}));p.push(mB(0,0,22,9,(x,y)=>{const top=2+Math.abs(x-11)*.15;return y>=Math.round(top)&&y<Math.round(top)+3-(x%3===1?0:x%3===0?1:2)&&x>2&&x<20?'a':'';},{a:['#ffffff','#e3f3ff','#a8cfe8']},{no:1}));}});
  b.push({k:'ie'+bl,x:48,y:106,w:26,h:8,fn:p=>{for(const s of[-1,1]){p.push(mO(13+s*7,5,8,5,'#141c30',{d2:0}));p.push(mB(0,0,26,8,(x,y)=>{const dx=(x+.5-(13+s*7))*s,dy=y+.5-4;return Math.abs(dy-dx*.3)<1.8&&Math.abs(dx)<5.5?'a':'';},{a:'#1e2a44'},{no:1}));if(!bl)p.push(mB(0,0,26,8,(x,y)=>{const dx=(x+.5-(13+s*7))*s,dy=y+.5-4;return Math.abs(dy-dx*.3)<.8&&Math.abs(dx)<4?'a':'';},{a:'#9ff6ff'},{no:1}));if(!bl)p.push(mDot(12+s*7,5,'#ffffff',['aa']));}}});
  const u=(t%3.5)/3.5;if(u<.6){const v=u/.6;for(let i=0;i<5;i++){const x=Math.round(70+v*20+i*2-(i%2)*3),y=Math.round(92+v*44-i*3+((f+i)%2));b.push({k:'av'+(i%3),x,y,w:5,h:4,fn:p=>p.push(mO(2.5,2,i%3+3,i%3+2,['#ffffff','#e3f3ff','#a8cfe8']))});}}
  for(let i=0;i<18;i++){const tq=Math.floor(t*6)/6,v=(tq*.25+mh(i,5))%1,x=Math.round((mh(i,6)*MW+Math.sin(tq*1.5+i)*2+MW)%MW),y=Math.round(10+v*148);b.push({k:'sf'+(i%3===0),x,y,w:3,h:3,fn:p=>p.push(mDot(0,0,'#ffffff',i%3===0?['.a.','aaa','.a.']:['a']))});}}};
/* The Pruner: a clipped hedge garden; the giant rusty shears hang over the floor, alive, an eye glaring from the bolt, snipping; cut leaves fall */
MAPS.prune={bg(b,P){const H=['#8ad050','#4a8a2a','#1e4a16'];
 for(const[x,y,w,h,r]of[[4,40,12,8,0],[78,38,14,10,1],[2,84,10,12,1],[48,80,12,8,0],[84,92,10,10,0]]){if(r){b.push(mSeg([[x+w/2,y+h,x+w/2,y+h+3,1.4]],'a',{a:['n','N','N']},{ol:1}));b.push(mO(x+w/2,y+h/2,w,h,H));}else b.push(mB(x,y,w,h,(xx,yy)=>(yy-y)%4===3&&(xx-x)%3===1?'b':'a',{a:H,b:'#2e6a1e'},{d2:1,ol:1}));}
 b.push(mB(30,128,66,14,(x,y)=>((x-30)%11===10)?'':(y-128)%4===3&&(x%3===1)?'b':'a',{a:H,b:'#2e6a1e'},{d2:1,ol:1}));},
 fx(b,t,P){const f=mFr(t),op=[0,1,2,3,2,1,0,0][Math.floor(t*8)%8],bl=f%40>37;
  b.push({k:'sh'+op+bl,x:28,y:80,w:64,h:56,fn:p=>{const bx=38,by=26,Rb=['#e8ecf0','#a8b0b8','#4a4656'],Rh=['#e8705a','#a8402a','#5a1a0e'];
   const blade=(a,len,side)=>{const pts=[];for(let i=0;i<=len;i++){const w=(1-i/len)*3.2*(side?1:.8)+.6,cx=bx+Math.cos(a)*i,cy=by+Math.sin(a)*i;pts.push([cx,cy,w*2]);}const S=[];for(let i=0;i<pts.length-1;i++)S.push([pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],pts[i][2]]);return mSeg(S,'a',{a:Rb},{d2:1,ol:1});};
   const a1=Math.PI*.78-op*.09,a2=Math.PI*.78+op*.09;p.push(blade(a2,30,0));p.push(blade(a1,30,1));
   for(const[a,o]of[[a1+Math.PI,1],[a2+Math.PI,-1]]){const ex=bx+Math.cos(a)*18,ey=by+Math.sin(a)*18;p.push(mSeg([[bx,by,ex,ey,3]],'a',{a:Rh},{ol:1}));p.push(mO(ex+Math.cos(a)*4,ey+Math.sin(a)*4,10,8,Rh));p.push(mO(ex+Math.cos(a)*4,ey+Math.sin(a)*4,5,3,'#2a1018',{ol:0,d2:0}));}
   p.push(mO(bx,by,9,9,['#c88a4a','#8a5a2a','#4a2a10']));p.push(mO(bx,by,6,5,'w',{d2:0}));if(!bl)p.push(mDot(bx-1,by-1,'#e63946',['aa','aa']));else p.push(mDot(bx-3,by,'k',['aaaaaa']));
   for(let k=0;k<4;k++)p.push(mDot(bx-14-k*3+((k*7)%3),by+12+k*2,'#7a3a1a',['a']));}});
  for(let i=0;i<5;i++){const u=((t*.35+i/5)%1),x=Math.round(40+i*9+Math.sin(u*7+i)*3),y=Math.round(112+u*30);b.push({k:'lf'+((f>>2)+i)%2,x,y,w:3,h:2,fn:p=>p.push(mDot(0,0,'#7bc950',((f>>2)+i)%2?['aa.','.aa']:['.aa','aa.']))});}}};
/* The Tide: the floor is open sea; the serpent's humps rise and dip through the waves and its finned head rears up; crabs scuttle on the sand ledges */
MAPS.tide={bg(b,P){const W=['#4cc9f0','#1f7fb0','#0c3a66'];
 b.push(mB(0,112,MW,48,(x,y)=>{const top=mEB(x)+MFH+2;if(y<top||mpd(x,y)<3.6)return '';const j=y-top;return j===0?'a':(j%6===3&&(x+j*5)%17<5)?'c':(j%6===4&&(x+j*5)%17>0&&(x+j*5)%17<4)?'e':j>22?'d':'b';},{a:'#e3f3ff',b:'#1f6aa8',c:'#8ae6ff',d:'#18558c',e:'#14487a'},{ol:1}));
 for(const[x,y]of[[8,48],[84,46],[52,86],[88,96]])b.push({g:MPR.rock,L:{a:P.rock},x,y,d2:1,ol:1});b.push({g:['.a.a.','aaaaa','.aaa.'],L:{a:['#ffb88a','#e8705a','#8a3a2a']},x:24,y:94,ol:1});},
 fx(b,t,P){const f=mFr(t),ph=Math.floor(t*6)%12;
  b.push({k:'sp'+ph,x:30,y:96,w:66,h:46,fn:p=>{const G=['#7ae0c0','#2a9a8a','#0e4a4a'];
   for(let h=0;h<3;h++){const r0=7,cx=10+h*16,up=Math.sin((ph/12+h*.33)*Math.PI*2);if(up<-.2)continue;const ht=Math.round(4+up*5);p.push(mB(0,0,66,46,(x,y)=>{const d=x+.5-cx,r=r0;return Math.abs(d)<r&&y>=36-ht*Math.pow(Math.max(0,1-(d/r)**2),.35)&&y<37?'a':'';},{a:G},{d2:1,ol:1}));p.push(mDot(cx-1,35-ht,'#c8f0e0',['aaa']));p.push(mB(0,0,66,46,(x,y)=>{const d=x+.5-cx;return Math.abs(d)<2&&y<36-ht+1&&y>=36-ht-3+Math.abs(d)?'a':'';},{a:['#ff9a8a','#e8705a','#8a3a2a']},{ol:1}));}
   const hb=Math.round(Math.sin(ph/12*Math.PI*2)*1.5);p.push(mSeg([[56,40,58,24+hb,5],[58,24+hb,54,14+hb,4.4]],'a',{a:G},{d2:1,ol:1}));p.push(mO(52,13+hb,12,9,G));p.push({g:['a.a.a','aaaaa','.aaa.'],L:{a:['#ff9a8a','#e8705a','#8a3a2a']},x:55,y:3+hb,ol:1});
   p.push(mDot(48,11+hb,'#ffd43b',['aa']));p.push(mDot(44,15+hb,'#0e2a2a',['aaaaa']));p.push(mDot(45,16+hb,'c',['a.a']));for(let h=0;h<3;h++){const cx=10+h*16;if(Math.sin((ph/12+h*.33)*Math.PI*2)>=-.2)p.push(mDot(cx-9,37,'#e3f3ff',[(ph%2?'aa.a':'a.aa')+'..........'+(ph%2?'a.aa':'aa.a')]));}p.push(mDot(50,40,'#e3f3ff',[ph%2?'aa.....aa':'.aa...aa.']));}});
  for(let i=0;i<4;i++){const x=Math.round(((Math.floor(t*6)/6*(3+i)+i*29)%MW)),y=124+i*6;b.push({k:'wv',x,y,w:6,h:2,fn:p=>p.push(mDot(0,0,'#e3f3ff',['.aaa..','a...aa']))});}
  const cu=(t*.2)%1,cg=cu<.5,cx=Math.round(14+(cg?cu*2:2-cu*2)*24);b.push({k:'cb'+(f>>1)%2,x:cx,y:94,w:7,h:4,fn:p=>p.push({g:(f>>1)%2?['a.a.a.','aaaaaa','.a..a.']:['.a.a.a','aaaaaa','a....a'],L:{a:['#ffb88a','#e8705a','#8a3a2a']},x:0,y:0,ol:1})});}};
/* The Blackout: the floor in darkness; a bare bulb hangs on its cord, and behind it the shadow beast, huge, only its eyes and teeth showing when the light gutters; moths circle the bulb */
MAPS.dark={bg(b,P){b.push(mB(0,108,MW,52,(x,y)=>y>=mEB(x)+MFH&&mpd(x,y)>2.4?(y>130||mdz(x,y)||y>118?'a':''):'',{a:'#04050a'},{no:1}));
 const ins=(x,y)=>{const hx=(x+.5-58)/14,hy=(y+.5-97)/11;if(hx*hx+hy*hy<1)return 1;if(y>=104&&y<142&&Math.abs(x+.5-58)<=14+(y-104)*.55)return 1;for(const s of[-1,1]){const dx=(x+.5-58)*s;const t=(92-y)/14;if(t>0&&t<1&&Math.abs(dx-(10+t*5+t*t*4))<2.2*(1-t)+.6)return 1;}for(const s of[-1,1]){const cx=58+s*30,dy=y-114;if(dy>=0&&dy<6&&Math.abs(x+.5-cx)<5-dy*.4)return 1;if(dy>=-3&&dy<0&&(Math.abs(x+.5-cx+s*2)<.8||Math.abs(x+.5-cx)<.8||Math.abs(x+.5-cx-s*2)<.8))return 1;if(y>=110&&y<120&&Math.abs((x+.5-58)*s-24+ (y-110)*.4)<3.5)return 1;}return 0;};
 b.push(mB(22,80,72,62,(x,y)=>ins(x,y)?(ins(x,y-1)?(ins(x-1,y-1)&&ins(x+1,y-1)?'a':'c'):'b'):'',{a:'#0e1022',b:'#3a3e72',c:'#1e2244'},{no:1}));},
 fx(b,t,P){const f=mFr(t),fl=(t%2.4)>2.05&&(f%3!==0),on=!fl,bl=f%50>47&&on;
  b.push({k:'bk'+(on?1:0)+bl,x:22,y:80,w:72,h:62,fn:p=>{if(on)p.push(mB(0,0,72,62,(x,y)=>{const v=(x+.5-36)/(3+(y-32)*.8);return y>32&&y<61&&Math.abs(v)<1&&(mdz(x,y)||Math.abs(v)<.45)?'a':'';},{a:'#2c2a18'},{no:1}));
   for(const s of[-1,1]){const ex=36+s*6;if(!on)p.push(mDot(ex-3,13,'#5a0a10',['.aaaa.','aaaaaa','.aaaa.']));p.push(mDot(ex-2,14,bl?'#5a0a10':'#ff3a2a',bl?['aaaa']:s<0?['.aaa','aaaa']:['aaa.','aaaa']));if(!bl)p.push(mDot(ex-(s<0?0:1),15,on?'#ffd43b':'#ffffff',['a']));}
   const mo=on?0:2;p.push(mB(0,0,72,62,(x,y)=>Math.abs(x+.5-36)<8-(y-21)*.3&&y>=21&&y<23+mo?'a':'',{a:'#04050a'},{no:1}));for(let k=-3;k<=3;k++){p.push(mDot(36+k*2-1,21,'#e3e0ea',['aa','a.']));if(mo)p.push(mDot(36+k*2,23+mo-1,'#e3e0ea',['.a','aa']));}}});
  b.push({k:'bu'+(on?1:0),x:55,y:104,w:7,h:12,fn:p=>{p.push(mSeg([[3,0,3,5,.8]],'a',{a:'#3a3646'},{no:1}));p.push(mDot(2,5,'#8f8a99',['aaa']));p.push(mO(3.5,8.5,5,5,on?['#ffffff','#fff6b8','#ffd43b']:['#5f5a6b','#3a3646','#1a1820']));}});
  b.push({k:'cd',x:58,y:60,w:1,h:44,fn:p=>p.push(mB(0,0,1,44,()=>'a',{a:'#3a3646'},{no:1}))});
  if(on)for(let i=0;i<4;i++){const a=Math.floor(t*10)/10*(2+i*.4)+i*1.6,x=Math.round(58+Math.cos(a)*(5+i)),y=Math.round(111+Math.sin(a*1.3)*4);b.push({k:'mo'+(f+i)%2,x,y,w:3,h:2,fn:p=>p.push(mDot(0,0,'#e3e0ea',(f+i)%2?['a.a','.a.']:['aaa','.a.']))});}}};
/* The Collector: his gallery. Specimen cases with fruit under glass on the ledges; on the floor the gaunt six-armed curator behind his counter, one slit eye and one huge eye behind a lens, holding a jar, a pin and a glass */
MAPS.collect={bg(b,P){const Wd=['#c88a4a','#8a5a2a','#4a2a10'];
 for(const[x,y,fr]of[[6,40,'r'],[82,40,'y'],[2,86,'o'],[48,80,'g'],[84,90,'P']]){b.push(mB(x,y+9,10,4,()=>'a',{a:Wd},{ol:1}));b.push(mB(x+1,y,8,9,(xx,yy)=>xx===x+1||yy===y?'b':'a',{a:'#3a4a5a',b:'#a8cfe8'},{ol:1}));b.push(mO(x+5,y+5,5,5,fr==='r'?['p','r','R']:fr==='y'?['h','y','Y']:fr==='o'?['#ffc078','o','#a3501a']:fr==='g'?['l','g','G']:['P','V','x']));}
 b.push(mB(30,128,64,14,(x,y)=>y===128?'b':(x-30)%12===0?'c':'a',{a:Wd,b:['#ffd88a','#d9a03a','#7a4a10'],c:'#4a2a10'},{d2:1,ol:1}));},
 fx(b,t,P){const f=mFr(t),ph=Math.floor(t*4)%4,lk=[0,1,0,-1][Math.floor(t*1.5)%4];
  b.push({k:'co'+ph+lk,x:30,y:82,w:62,h:48,fn:p=>{const C=['#5a9a6a','#2a6a3e','#123a20'],cx=31;
   for(const[s,ay,k]of[[-1,18,0],[1,18,1],[-1,26,2],[1,26,3],[-1,34,4],[1,34,5]]){const w=((ph+k)%4<2)?0:2,ex=cx+s*(20+w),ey=ay-6+(k%2?w:-w);p.push(mSeg([[cx+s*8,ay+4,cx+s*15,ay,2],[cx+s*15,ay,ex,ey,1.6]],'a',{a:C},{ol:1}));p.push(mDot(ex-1,ey-1,'#cfd6dd',['aa','aa']));
    if(k===0)p.push(mO(ex-2,ey-4,6,7,['#e3f3ff','#a8cfe8','#5d7189']),mO(ex-2,ey-4,3,3,['p','r','R'],{ol:0}));if(k===1)p.push(mO(ex+3,ey-3,6,6,['#fff6e0','#a8cfe8','#5d7189']),mSeg([[ex,ey,ex+1,ey-1,1]],'a',{a:'N'},{no:1}));if(k===4)p.push(mSeg([[ex,ey,ex-4,ey-6,1]],'a',{a:'#cfd6dd'},{no:1}),mDot(ex-5,ey-7,'r',['a']));}
   p.push(mB(0,0,62,48,(x,y)=>y>=16&&y<46&&Math.abs(x+.5-cx)<9+(y-16)*.15?'a':'',{a:C},{d2:1,ol:1}));p.push(mB(0,0,62,48,(x,y)=>y>=16&&y<34&&Math.abs(x+.5-cx)<3?'a':'',{a:['#ffffff','#e3e0ea','#9a96a8']},{ol:1}));p.push(mDot(cx-1,18,'#c41e3a',['aa','aa']));
   p.push(mO(cx,8,12,14,['#cfd6dd','#8f8a99','#4a4656']));p.push(mDot(cx-5,0,'w',['a.......a','aa.....aa']));p.push(mDot(cx-4,6,'#14121a',['aaa']));p.push(mDot(cx-3,6,'#ffd43b',['a']));
   p.push(mO(cx+3,7,8,8,['#fff6e0','#ffd43b','#8a5a10']));p.push(mO(cx+3,7,6,6,'w',{d2:0}));p.push(mDot(cx+2+lk,6,'k',['aa','aa']));p.push(mDot(cx-2,12,'#14121a',['aaaaa']));p.push(mDot(cx-1,12,'w',['a.a.']));}});}};
/* The Syrup: a pancake stack on the ledge, syrup pooling and dripping off the ledges; on the floor the big bottle with the creature living in the syrup, glaring out through the glass, bubbles rising, a goo tendril curling out of the neck and flinging globs */
MAPS.sticky={bg(b,P){const AM=['#8a4a0a','#e8961e','#ffd27a'],PC=['#f8d898','#d09040','#6a3a10'];
 for(let k=0;k<3;k++)b.push(mO(13,48-k*3,16,5,PC));b.push(mDot(10,38,'#fff0a0',['aaaa','aaaa']));b.push(mDot(10,40,'#b8620e',['.aaaaaa.','aaaaaaaa','a......a','a.......','a.......']));
 mPool(b,76,47,8,2,AM);mPool(b,14,92,7,2,AM);mPool(b,66,141,20,3,AM);
 b.push({g:MPR.rock,L:{a:P.rock},x:86,y:92,d2:1,ol:1});b.push({g:MPR.tuft,L:{a:P.tuft||['#9ad06a','#5a9a3a','#2a5a1a']},x:4,y:96,ol:1});},
 fx(b,t,P){const f=mFr(t),ph=Math.floor(t*6)%12,lk=[0,-1,-1,0,1,1][Math.floor(t*.8)%6],bl=f%44>41;
  b.push({k:'bt'+ph+lk+bl,x:48,y:86,w:36,h:56,fn:p=>{const G='#2a3a4a',ins=(x,y)=>{if(y>=4&&y<15)return Math.abs(x+.5-18)<4;if(y>=15&&y<21)return Math.abs(x+.5-18)<4+(y-15)*2.2;if(y>=21&&y<54){const cr=y>49?(y-49)*1.2:0;return x>=2+cr&&x<34-cr;}return 0;};
   p.push(mB(0,0,36,56,(x,y)=>ins(x,y)?(y<24?(x===6||x===7)&&y>17?'h':'g':'s'):'',{g:['#e8f6fa','#b8dce6','#6a98a8'],h:'#ffffff',s:['#ffc04a','#e08a14','#7a3a06']},{d2:1,ol:1}));
   p.push(mB(0,0,36,56,(x,y)=>ins(x,y)&&y===24?'a':'',{a:'#ffe08a'},{no:1}));
   p.push(mO(18,40+(ph%6<3?0:1),22,18,['#d0781a','#a0500a','#5a2604']));
   for(const s of[-1,1]){const ex=18+s*5;p.push(mO(ex,36,6,5,bl?'#5a2604':['#fff6d0','#ffe08a','#a0500a'],{d2:0}));if(!bl)p.push(mDot(ex-1+lk,36,'#1a0a04',['a','a']));p.push(mSeg([[ex-3*s,32,ex+2*s,34,1]],'a',{a:'#3a1602'},{no:1}));}
   p.push(mB(0,0,36,56,(x,y)=>Math.abs(x+.5-18)<6-(y-43)*1.5&&y>=43&&y<46?'a':'',{a:'#2a0e02'},{no:1}));for(let k=-2;k<=2;k++)p.push(mDot(18+k*2-1,43,'#fff6d0',['aa','.a']));
   for(let i=0;i<4;i++){const u=((ph/12)+i*.27)%1,x=Math.round(6+i*7+Math.sin(u*9+i)*1.5),y=Math.round(52-u*27);p.push(mDot(x,y,'#ffe8a0',u<.5?['.a.','a.a','.a.']:['aa','aa']));}
   for(let y=27;y<50;y+=1)if(y%7<4)p.push(mDot(6,y,'#ffffff',['a']));p.push(mDot(29,27,'#ffffff',['a','a','.']));
   p.push(mB(0,0,36,56,(x,y)=>y>=0&&y<4&&Math.abs(x+.5-18)<5?'a':'',{a:['#e8b878','#a87038','#5a3410']},{ol:1}));}});
  const tp=Math.floor(t*8)%16,pts=[];for(let i=0;i<=10;i++){const a=i/10,sw=Math.sin(tp/16*Math.PI*2+a*3)*a*4;pts.push([66-a*16+sw,88-a*14+a*a*10+Math.cos(tp/16*Math.PI*2+a*2)*a*2]);}
  b.push({k:'tn'+tp,x:44,y:70,w:26,h:22,fn:p=>{const S=[];for(let i=0;i<10;i++)S.push([pts[i][0]-44,pts[i][1]-70,pts[i+1][0]-44,pts[i+1][1]-70,3.4-i*.22]);p.push(mSeg(S,'a',{a:['#ffc04a','#e08a14','#7a3a06']},{d2:1,ol:1}));p.push(mO(pts[10][0]-44,pts[10][1]-70,5,5,['#ffd27a','#e8961e','#8a4a0a']));p.push(mDot(Math.round(pts[3][0]-45),Math.round(pts[3][1]-71),'#fff6d0',['a']));}});
  const gu=(t%2.6)/2.6;if(gu<.5){const v=gu/.5,x=Math.round(pts[10][0]-v*14),y=Math.round(pts[10][1]+v*v*36-Math.sin(v*Math.PI)*8);b.push({k:'gl',x:x-2,y:y-2,w:4,h:4,fn:p=>p.push(mO(2,2,4,4,['#ffd27a','#e8961e','#8a4a0a']))});}
  for(const[x,y,o]of[[83,49,0],[20,94,.5],[9,51,.25]]){const u=(t*.5+o)%1,dy=Math.round(u*u*10);if(u<.85)b.push({k:'dp'+(dy>2),x,y:y+dy,w:2,h:3,fn:p=>p.push(mDot(0,0,'#e8961e',dy>2?['aa','aa','.a']:['aa','aa']))});}}};
/* The Swarm: no face, no body, just the swarm. It pours out of a hollow dead stump on the floor and churns in a cloud; big bugs fly past across the depth, a centipede crawls the ground, crickets hop, a beetle trundles */
MAPS.swarm={bg(b,P){const BK=['#8a6a4a','#5a3e26','#2a1a0e'];
 b.push(mB(56,104,32,38,(x,y)=>{const d=x+.5-72,hw=9+(y>128?(y-128)*.7:0)+(y>134?Math.max(0,3-Math.abs(Math.abs(d)-8))*1.2:0);const top=104+[0,3,1,5,2,0,4,1,3,0,2][(x+11)%11];return Math.abs(d)<hw&&y>=top&&y<141?(((x*3+(y>>3)*2)%7===0&&y%9>1)?'b':'a'):'';},{a:BK,b:'#3a2614'},{d2:1,ol:1}));
 b.push(mO(72,121,10,13,['#2a1a10','#140a06','#060302'],{d2:0}));b.push(mB(56,100,32,10,(x,y)=>{const top=104+[0,3,1,5,2,0,4,1,3,0,2][(x+11)%11];return Math.abs(x+.5-72)<8&&y>=top&&y<top+2?'a':'';},{a:['#c8a070','#a07a4a','#5a3e26']},{no:1}));
 for(const[x,y,c]of[[62,138,'r'],[82,139,'r'],[86,133,'#e8d8b0']])b.push(mDot(x,y,c==='r'?'#c41e3a':c,['.aaa.','aaaaa','..a..','..a..']));
 b.push(mB(38,82,22,6,(x,y)=>{const yy=y-82;return yy>=0&&yy<5&&Math.abs(x+.5-49)<10-(yy===0||yy===4?1:0)?(x%4===0?'b':'a'):'';},{a:BK,b:'#3a2614'},{d2:1,ol:1}));b.push(mO(39,84,4,5,['#2a1a10','#140a06','#060302'],{d2:0}));
 b.push(mB(6,36,14,8,(x,y)=>y>=44-Math.max(0,6-Math.abs(x+.5-13)*.8)?((x+y)%3===0?'b':'a'):'',{a:['#c8a070','#a07a4a','#5a3e26'],b:'#5a3e26'},{ol:1}));b.push(mDot(12,38,'#2a1a10',['aa']));},
 fx(b,t,P){const f=mFr(t),tq=Math.floor(t*12)/12,cx=68+Math.sin(tq*.7)*9,cy=96+Math.cos(tq*.9)*6;
  for(let i=0;i<54;i++){const r=4+mh(i,1)*17,a=tq*(1.2+mh(i,2)*1.6)*(i%3?1:-1)+i*2.4,x=Math.round(cx+Math.cos(a)*r*1.5),y=Math.round(cy+Math.sin(a)*r*.75+Math.sin(tq*3+i)*1.5),w=(f+i)%2;b.push({k:'fl'+w+(i%5===0),x,y,w:3,h:2,fn:p=>{p.push(mDot(1,1,i%5===0?'#3a2a14':'#14101a',['a']));if(w)p.push(mDot(0,0,'#c8d4e0',i%5===0?['a.a']:['a']));}});}
  for(let i=0;i<10;i++){const u=(tq*.6+i/10)%1,a=u*7+i,r=u*14,x=Math.round(72+(cx-72)*u+Math.cos(a)*r*.6),y=Math.round(120+(cy-120)*u+Math.sin(a)*r*.4);b.push({k:'fo'+((f+i)%2),x,y,w:2,h:2,fn:p=>p.push(mDot(0,0,'#14101a',(f+i)%2?['a.','.a']:['a']))});}
  const du=(t*.09)%1;if(du<.6){const v=du/.6,x=Math.round(-10+v*116),y=Math.round(28+Math.sin(v*9)*4),w=f%2;b.push({k:'df'+w,x,y,w:12,h:7,fn:p=>{p.push(mSeg([[1,4,8,4,1.6]],'a',{a:['#7ae0f0','#2a9ab0','#0e4a5a']},{ol:1}));p.push(mO(9.5,4,3,3,['#7ae0f0','#2a9ab0','#0e4a5a']));p.push(mDot(4,w?1:5,'#e3f3ff',w?['aaaa.','.aaaa']:['.aaaa','aaaa.']));}});}
  const bu=(t*.07+.5)%1;if(bu<.55){const v=bu/.55,x=Math.round(102-v*112),y=Math.round(68+Math.cos(v*7)*3),w=f%2;b.push({k:'bb'+w,x,y,w:9,h:7,fn:p=>{if(w)p.push(mDot(1,0,'#e3f3ff',['.aa.aa.','aaa.aaa']));else p.push(mDot(1,1,'#e3f3ff',['aa...aa']));p.push(mO(4.5,4.5,7,5,['#7ad06a','#2a8a3a','#0e3a1a']));p.push(mDot(0,4,'#0e3a1a',['aa']));}});}
  const cu=(t*.05)%1,hx=-6+cu*110;b.push({k:'cp'+(f>>1)%2,x:Math.round(hx)-14,y:mEA(Math.round(Math.max(0,Math.min(95,hx))))+MFH+1,w:16,h:4,fn:p=>{for(let k=0;k<7;k++){const x=k*2,lg=((f>>1)+k)%2;p.push(mDot(x,1,k===6?'#5a1a0e':'#a83a1a',['aa','aa']));p.push(mDot(x,lg?3:0,'#5a1a0e',['a']));}p.push(mDot(14,0,'#5a1a0e',['.a','a.']));}});
  for(let i=0;i<2;i++){const ci=((t*.6+i*.5)%1),hop=ci<.3,x=[16,44][i]+Math.floor(t*.6+i*.5)%3*4,y=mEB(x)+MFH+2-(hop?Math.round(Math.sin(ci/.3*Math.PI)*5):0);b.push({k:'ck'+hop,x,y:y-3,w:6,h:4,fn:p=>{p.push(mDot(0,1,'#5a8a2a',['.aaaa','aaaa.']));p.push(mDot(1,hop?3:3,'#2a4a14',hop?['a...a']:['.a.a.']));p.push(mDot(4,0,'#2a4a14',['.a']));}});}}};
/* The Slick: the floor is an oil spill with a drifting rainbow sheen; the tar leviathan, a hunched living mound, rises out of it with a crown of drooping tendrils and one burning slit eye; tar drips, bubbles swell and pop; rusty barrels leak on the ledges */
MAPS.slick={bg(b,P){const OI=(x,y)=>{const u=(x+.5-62)/34,v=(y+.5-134)/9;return u*u+v*v<1&&mpd(x,y)>3;};
 b.push(mB(26,124,72,20,(x,y)=>OI(x,y)?(!OI(x,y-1)?'b':'a'):(OI(x,y-2)||OI(x-2,y)||OI(x+2,y))&&mdz(x,y)?'a':'',{a:'#0a0a12',b:'#3a3a52'},{no:1}));
 for(const[x,y,r]of[[6,38,0],[84,86,1],[16,84,0]]){b.push(mB(x,y,8,10,(xx,yy)=>(yy-y===2||yy-y===7)?'b':'a',{a:['#c86a3a','#8a3a1a','#4a1a0a'],b:'#3a1408'},{d2:1,ol:1}));b.push(mDot(x+1,y+10,'#0a0a12',r?['aaaaaaa','.aaaaa.']:['.aaaaaaa','..aaaa..']));b.push(mDot(x+2,y-1,'#2a2a3a',['aaaa']));}},
 fx(b,t,P){const f=mFr(t),br=Math.floor(t*3)%4===1?1:0,bl=f%52>48,ph=Math.floor(t*6)%12;
  b.push({k:'sh'+(Math.floor(t*4)%8),x:28,y:124,w:68,h:20,fn:p=>{const o=Math.floor(t*4)%8,SH=['#ff5aa0','#ffd43b','#5ae0a0','#5aa0ff'];for(const[cx,cy,r]of[[16+o,10,9],[48-o,11,7]])p.push(mB(0,0,68,20,(x,y)=>{const u=(x+.5-cx)/r,v=(y+.5-cy)/(r*.3),d=Math.sqrt(u*u+v*v);if(d<.55||d>1.05||(x+y)%2)return '';return 'abcd'[Math.min(3,Math.floor((d-.55)/.13))];},{a:SH[0],b:SH[1],c:SH[2],d:SH[3]},{no:1}));}});
  b.push({k:'lv'+br+bl+(ph>>1)%3,x:34,y:82,w:62,h:52,fn:p=>{const T=['#4a4a66','#1e1e2c','#08080e'],cx=31,ins=(x,y)=>{const d=x+.5-cx,hx=Math.min(1,Math.abs(d)/26),top=12+br+Math.round((1-Math.sqrt(1-hx*hx))*30+Math.sin(x*.8)*1.2);return Math.abs(d)<24+Math.max(0,y-26)*.5&&y>=top&&y<47+(x%4===0?1:0);};
   p.push(mB(0,0,62,52,(x,y)=>ins(x,y)?'a':'',{a:T},{d2:1,ol:1}));
   for(const[x,y,g]of[[16,22,['aa.','a..']],[22,17,['aaa']],[12,30,['a','a']],[39,20,['.a','a.']]])p.push(mDot(x,y+br,'#8a8ab0',g));
   const sw=(ph>>1)%3-1;for(let k=0;k<6;k++){const x0=cx-17+k*6.8,hx0=(x0-cx)/26,y0=14+br+Math.round((1-Math.sqrt(1-hx0*hx0))*30),dir=k<3?-1:1,len=10+(k%2)*6;const S=[];let px=x0,py=y0;for(let i=1;i<=4;i++){const nx=x0+dir*(i===1?2:2+i*.8)+sw*(i>2?1:0),ny=y0+i*len/4-(i===1?3:0);S.push([px,py,nx,ny,2.6-i*.4]);px=nx;py=ny;}p.push(mSeg(S,'a',{a:T},{ol:1}));p.push(mDot(Math.round(px),Math.round(py)+1,'#08080e',['a']));}
   const ey=27+br;p.push(mB(0,0,62,52,(x,y)=>{const u=(x+.5-cx)/9,v=(y+.5-ey)/3.4;return u*u+v*v<1&&mdz(x,y)?'a':'';},{a:'#8a1a0a'},{no:1}));
   if(bl)p.push(mDot(cx-5,ey,'#ff6a1a',['aaaaaaaaaa']));else{p.push(mB(0,0,62,52,(x,y)=>{const u=(x+.5-cx)/5.5,v=(y+.5-ey)/1.8;return u*u+v*v<1?'a':'';},{a:['#fff6b8','#ffa02a','#c83a0a']},{ol:1}));p.push(mDot(cx-1,ey-1,'#2a0a04',['a','a','a']));}}});
  for(let i=0;i<3;i++){const u=(t*.4+i*.37)%1,x=[48,70,84][i],y=132+(i%2)*3;if(u<.7)b.push({k:'bp'+Math.floor(u/.7*4),x:x-2,y:y-3,w:5,h:4,fn:p=>{const s=Math.floor(u/.7*4);p.push(s<3?mO(2.5,3-s*.5,1+s*1.3,1+s,['#5a5a7a','#1e1e2c','#08080e']):mDot(0,1,'#5a5a7a',['a...a','.a.a.']));}});}}};
/* The Lid: a fruit jar stands on the floor; a colossal stone hand comes down out of the sky along its arm and slams its palm flat on the lid, again and again; dust bursts, the ground cracks, pebbles jump */
MAPS.lid={bg(b,P){const GL=['#e8f6fa','#b8dce6','#6a98a8'];
 b.push(mB(44,114,28,26,(x,y)=>{const cr=y>134?(y-134)*1.2:0;return x>=44+cr&&x<72-cr?(y===114?'b':(x===47||x===48)&&y>117&&y<132?'h':'a'):'';},{a:GL,b:'#ffffff',h:'#ffffff'},{d2:1,ol:1}));
 for(const[x,y,c]of[[52,130,['p','r','R']],[63,131,['h','y','Y']],[57,123,['l','g','G']],[66,122,['#ffc078','o','#a3501a']]])b.push(mO(x,y,8,8,c));
 b.push(mB(38,124,40,18,(x,y)=>{const d=Math.abs(x+.5-58);return y===140&&d>16&&d<20&&x%2||((x*3+y*5)%17===0&&d>14&&d<20&&y>136)?'a':'';},{a:'#3a2e22'},{no:1}));
 for(const[x,y]of[[6,40],[84,40],[86,92],[4,88]])b.push({g:MPR.rk2||MPR.rock,L:{a:P.rock},x,y,d2:1,ol:1});},
 fx(b,t,P){const u=(t%3)/3,dy=u<.55?-Math.round(Math.sin(u/.55*Math.PI/2)*10):u<.66?-10+Math.round((u-.55)/.11*10):0,hit=u>=.66&&u<.8;
  b.push({k:'jl'+(hit?1:0),x:42,y:108,w:32,h:7,fn:p=>p.push(mB(0,0,32,7,(x,y)=>y>=1+(hit?1:0)&&y<6&&x>=1&&x<31?(y===3?'b':'a'):'',{a:['#e8c060','#b88a2a','#5a3e10'],b:'#7a5a1a'},{d2:1,ol:1}))});
  b.push({k:'hd',x:36,y:56+dy,w:60,h:54,fn:p=>{const S=['#d8ccb4','#a0927a','#544a3c'];
   p.push(mSeg([[46,22,64,-4,15]],'a',{a:S},{d2:1,ol:1}));p.push(mSeg([[44,25,52,13,14]],'a',{a:['#ffe08a','#d9a03a','#7a4a10']},{ol:1}));p.push(mSeg([[44,25,52,13,1]],'a',{a:'#7a4a10'},{no:1}));
   for(let k=3;k>=0;k--){const y=36+k*3-(k===0?1:0),x0=6+k*1.5;p.push(mSeg([[x0,y,26,y-1,3.6]],'a',{a:S},{d2:1,ol:1}));p.push(mDot(Math.round(x0)+5,y-1,'#544a3c',['a']));p.push(mDot(Math.round(x0)+11,y-1,'#544a3c',['a']));}
   p.push(mB(0,0,60,54,(x,y)=>{const u=(x+.5-36)/14,v=(y+.5-40)/9;return u*u+v*v<1?'a':'';},{a:S},{d2:1,ol:1}));
   p.push(mSeg([[40,44,26,49,4.2],[26,49,18,48,3.4]],'a',{a:S},{d2:1,ol:1}));p.push(mDot(19,47,'#efe6d2',['aa']));
   for(const[x,y]of[[32,34],[40,38],[44,32],[50,20]])p.push(mDot(x,y,'#544a3c',['a.','.a','.a']));p.push(mDot(34,44,'#6a9a3a',['aa.','.aa']));p.push(mDot(54,10,'#6a9a3a',['a.','aa']));}});
  if(u>=.66&&u<.86){const v=(u-.66)/.2,r=Math.round(4+v*10);for(const s of[-1,1])b.push({k:'du'+Math.floor(v*3),x:58+s*(14+r)-3,y:132-Math.floor(v*3),w:7,h:6,fn:p=>p.push(mO(3.5,3,7-Math.floor(v*3)*1.5,6-Math.floor(v*3),['#f0e6d0','#c8bca8','#8f8370'],{d2:0}))});for(const[x,o]of[[34,0],[82,1],[40,2]])b.push({k:'pb',x,y:138-Math.round(Math.sin(v*Math.PI)*(5+o*2)),w:2,h:2,fn:p=>p.push(mDot(0,0,'#8f8370',['aa','aa']))});}}};
/* The Auditor: her office on the floor. Filing cabinets on the ledges; she towers behind her desk, hair in a bun with a pencil through it, glasses on her nose, eyes on her ledger and then on you; her pencil ticks, her stamp comes down, papers fly */
MAPS.audit={bg(b,P){const CB=['#b8c0cc','#7a8494','#3a4252'],WD=['#c88a4a','#8a5a2a','#4a2a10'];
 for(const[x,y]of[[4,34],[82,34],[84,84]]){b.push(mB(x,y,10,14,(xx,yy)=>(yy-y)%5===0&&yy>y?'b':'a',{a:CB,b:'#3a4252'},{d2:1,ol:1}));for(let k=0;k<3;k++)b.push(mDot(x+4,y+2+k*5,'#e8ecf0',['aa']));}
 b.push(mB(8,82,12,6,(x,y)=>'a',{a:['#ffffff','#e8e4d8','#a8a090']},{ol:1}));b.push(mB(9,79,10,3,(x,y)=>'a',{a:['#ffffff','#e8e4d8','#a8a090']},{ol:1}));
 b.push(mB(34,122,60,20,(x,y)=>{if(y<124)return 'b';if(y>=138)return x<38||x>89?'a':'';return (x===62||x===63)?'c':(y===130&&((x>38&&x<58)||(x>67&&x<87)))?'c':'a';},{a:WD,b:['#ffd88a','#d9a03a','#7a4a10'],c:'#4a2a10'},{d2:1,ol:1}));
 for(const x of[47,77])b.push(mDot(x,126,'#ffd43b',['aa']),mDot(x,133,'#ffd43b',['aa']));
 for(let k=0;k<4;k++)b.push(mB(80,116-k*2,12,2,(x,y)=>'a',{a:['#ffffff','#e8e4d8','#a8a090']},{ol:1}));b.push(mB(38,117,12,5,(x,y)=>x===38?'b':'a',{a:['#e85a5a','#a82a2a','#5a0e0e'],b:'#ffd43b'},{ol:1}));},
 fx(b,t,P){const f=mFr(t),cy=Math.floor(t/4)%2,lk=cy?0:1,tk=Math.floor(t*4)%4,bl=f%40>37,su=(t%2.5)/2.5,st=su<.12;
  b.push({k:'au'+lk+bl+tk+st,x:40,y:78,w:52,h:46,fn:p=>{const SU=['#6a7aaa','#3a4674','#1a2040'],SK=['#ffe0c4','#e8a880','#8a5a3a'],HR=['#9a8a9a','#6a5a6a','#2a2030'],cx=26;
   p.push(mB(0,0,52,46,(x,y)=>y>=30&&y<46&&Math.abs(x+.5-cx)<12+(y-30)*.9?'a':'',{a:SU},{d2:1,ol:1}));p.push(mB(0,0,52,46,(x,y)=>y>=30&&y<38&&Math.abs(x+.5-cx)<4-(y-30)*.4?'a':'',{a:['#ffffff','#e8ecf0','#a8b0b8']},{ol:1}));p.push(mDot(cx-1,36,'#c41e3a',['aa','aa','aa']));
   p.push(mO(cx,8,10,9,HR));p.push(mSeg([[cx+4,9,cx+12,2,1.2]],'a',{a:['#ffd43b','#d9a03a','#7a4a10']},{ol:1}));p.push(mDot(cx+11,1,'#e87a9a',['aa']));
   p.push(mO(cx,22,15,17,SK));p.push(mB(0,0,52,46,(x,y)=>{const u=(x+.5-cx)/8,v=(y+.5-18)/5;return u*u+v*v<1&&y<19?'a':'';},{a:HR},{ol:1}));
   for(const s of[-1,1]){const ex=cx+s*4-(s<0?2:1);p.push(mDot(ex-1,21,'#2a2030',['aaaaa','a...a','aaaaa']));p.push(mDot(ex,22,'#e3f3ff',['aaa']));if(!bl)p.push(mDot(ex+1,lk?23:22,'#14121a',['a']));}p.push(mDot(cx-1,22,'#2a2030',['aa']));
   p.push(mDot(cx-2,28,'#8a3a2a',['aaaa']));p.push(mDot(cx-6,24,'#e88a80',['a.......a']));
   const hx=cx+12+[0,2,4,2][tk],hy=40-(tk%2);p.push(mSeg([[cx+10,34,hx,hy,3.6]],'a',{a:SU},{ol:1}));p.push(mO(hx,hy+1,4,4,SK));p.push(mSeg([[hx+1,hy+1,hx+4,hy-4,1]],'a',{a:['#ffd43b','#d9a03a','#7a4a10']},{no:1}));
   const sy=st?40:33;p.push(mSeg([[cx-10,34,cx-14,sy,3.6]],'a',{a:SU},{ol:1}));p.push(mO(cx-14,sy,4,4,SK));p.push(mB(0,0,52,46,(x,y)=>Math.abs(x+.5-(cx-14))<3&&y>=sy+1&&y<sy+4?(y===sy+3?'b':'a'):'',{a:['#8a5a2a','#5a3a1a','#2a1a0a'],b:'#c41e3a'},{ol:1}));}});
  if(su<.4){const v=su/.4;b.push({k:'sp'+Math.floor(v*4),x:46,y:117,w:10,h:6,fn:p=>p.push(mDot(1,1,v<.5?'#c41e3a':'#e86a6a',v<.25?['aaaaaa','aaaaaa']:['a.aa.a','.a..a.']))});}
  const pu=(t*.22)%1;if(pu<.6){const v=pu/.6,x=Math.round(82-v*50+Math.sin(v*12)*3),y=Math.round(114-Math.sin(v*Math.PI)*20+v*14),w=(f>>1)%2;b.push({k:'pf'+w,x,y,w:5,h:4,fn:p=>p.push(mDot(0,0,'#ffffff',w?['aaaa.','aaaa.','.aaaa']:['.aaa.','aaaaa','aaaaa']))});}}};
/* The Vise: two sandstone colossi carved into the cliffs face each other across the floor; they grind slowly together on an apple caught between them, eyes burning as they close, grit trickling from their cracks, then ease apart */
MAPS.vise={bg(b,P){for(const[x,y]of[[6,40],[84,40],[4,88],[50,84]])mProp(b,'rk2',x,y,{a:['#f0c890','#c89058','#6a4220']});
 b.push(mB(28,128,68,14,(x,y)=>y>=139-Math.round(Math.abs(Math.sin(x*.4))*2)&&mpd(x,y)>3?'a':'',{a:['#f0c890','#c89058','#6a4220']},{ol:1}));},
 fx(b,t,P){const u=(t%5)/5,cl=u<.4?u/.4:u<.6?1:1-(u-.6)/.4,o=Math.round(cl*5),hot=cl>.8,f=mFr(t);
  for(const s of[-1,1])b.push({k:'cl'+s+hot,x:s<0?32+o:72-o,y:84,w:24,h:56,fn:p=>{const SS=['#f8d8a0','#c89058','#6a4220'],m=x=>s<0?x:23-x;
    const face=y=>{const P2=[[0,7],[8,8],[11,11],[14,13],[15,10],[19,10],[23,17],[25,17],[26,12],[28,14],[30,13],[31,14],[33,11],[36,13],[39,8],[56,7]];for(let i=0;i<P2.length-1;i++){const[a,c]=P2[i],[b2,d]=P2[i+1];if(y>=a&&y<b2)return Math.round(c+(d-c)*(y-a)/(b2-a));}return 9;};
    p.push(mB(0,0,24,56,(x,y)=>{const X=m(x);if(X>face(y)+8)return '';if(y<9&&X<(9-y)*1.4)return '';return (y%10===4&&X<face(y)-4&&(X+y)%5!==0)?'b':(y===26&&X>face(y)-4)?'c':(y===31&&X>face(y)-3)?'c':'a';},{a:SS,b:'#a06a38',c:'#3a2210'},{d2:1,ol:1}));
    const ex=s<0?15:6;p.push(mDot(ex,16,'#6a4220',['aaa']));p.push(mDot(ex,17,hot?'#ff6a1a':'#1a0e06',['aaa']));if(hot)p.push(mDot(ex+1,17,'#fff6b8',['a']));p.push(mDot(s<0?8:12,20,'#a06a38',['aaaa']));
    for(const[x,y]of[[4,6],[7,15],[3,44],[10,48]]){const X=s<0?x:23-x;p.push(mDot(X,y,'#6a4220',['a','.a','a']));}}});
  const sq=Math.round(cl*3);b.push({k:'ap'+sq,x:58,y:122,w:16,h:16,fn:p=>{p.push(mO(8,10,13-sq,12+Math.floor(sq/2),['p','r','R']));p.push(mDot(5,6,'w',['a','a']));p.push(mSeg([[8,5-Math.floor(sq/2),9,1,1]],'a',{a:'N'},{no:1}));p.push(mDot(9,1,'g',['aa.','.aa']));}});
  if(cl>.5)for(let i=0;i<4;i++){const v=(t*1.4+i*.25)%1,s=i%2?1:-1,x=s<0?47+o+(i>>1)*2:84-o-(i>>1)*2,y=Math.round(86+v*50);b.push({k:'gr',x,y,w:1,h:2,fn:p=>p.push(mDot(0,0,'#c89058',['a','a']))});}}};
/* The Melon Queen: her throne room on the floor. Melon banners hang on the ledges, little melon guards march; she sits on a gold throne, watermelon head under her crown, a slice for a grin and seeds for teeth, sceptre in hand; she taps it, looks about and spits a seed */
MAPS.melon={bg(b,P){const GO=['#ffe08a','#d9a03a','#7a4a10'];
 for(const[x,y]of[[8,32],[80,32],[86,80]]){b.push(mSeg([[x+3,y,x+3,y+15,1]],'a',{a:'#4a2a10'},{no:1}));b.push(mB(x,y+2,8,11,(xx,yy)=>yy-y-2>8&&Math.abs(xx-x-3.5)<yy-y-10?'':(yy===y+2?'g':'a'),{a:['#ff8aa0','#e83a5a','#8a0e2a'],g:GO},{d2:1,ol:1}));b.push(mO(x+4,y+7,5,5,['#9ae07a','#2a8a3a','#0e3a1a']));b.push(mDot(x+3,y+6,'#e83a5a',['aa']));}
 b.push(mB(40,96,52,46,(x,y)=>{const d=Math.abs(x+.5-66);if(y<126){const top=96+Math.round(d*d*.06);return d<16&&y>=top?(d<12&&y>top+2?'c':'a'):'';}return d<20&&y<141?(y===126||y===127?'a':d>16?'a':'b'):'';},{a:GO,b:['#ff6a8a','#c8284a','#6a0e22'],c:['#ff6a8a','#c8284a','#6a0e22']},{d2:1,ol:1}));
 for(const s of[-1,1])b.push(mO(66+s*16,95+Math.round(16*16*.06)-14,5,5,['#ff8aa0','#e83a5a','#8a0e2a']));
 b.push(mB(30,140,66,2,(x,y)=>mpd(x,y)>3?'a':'',{a:'#c8284a'},{no:1}));},
 fx(b,t,P){const f=mFr(t),lk=[0,-1,0,1][Math.floor(t*.7)%4],tp=Math.floor(t*2)%4===0,bl=f%46>43,sp=(t%3.2)/3.2;
  b.push({k:'mq'+lk+tp+bl+(sp<.08),x:44,y:76,w:44,h:58,fn:p=>{const cx=22,DR=['#ff8ac0','#e8408a','#8a0e4a'],SK=['#9ae07a','#2a8a3a','#0e3a1a'];
   p.push(mB(0,0,44,58,(x,y)=>y>=30&&y<58&&Math.abs(x+.5-cx)<7+(y-30)*.45?'a':'',{a:DR},{d2:1,ol:1}));p.push(mB(0,0,44,58,(x,y)=>{const d=x+.5-cx;return y>=40&&y<57&&Math.abs(d)>3&&Math.abs(d)<6+(y-30)*.45&&Math.round(Math.abs(d)-(y-40)*.18)%5===0?'a':'';},{a:'#a82a64'},{no:1}));p.push(mB(0,0,44,58,(x,y)=>y>=55&&y<57&&Math.abs(x+.5-cx)<7+(y-30)*.45?'a':'',{a:'#ffffff'},{no:1}));p.push(mB(0,0,44,58,(x,y)=>y>=30&&y<58&&Math.abs(x+.5-cx)<1.5?'a':'',{a:['#ffe08a','#d9a03a','#7a4a10']},{no:1}));
   p.push(mSeg([[cx-7,33,cx-12,44,3],[cx-12,44,cx-15,46,2.6]],'a',{a:DR},{ol:1}));p.push(mSeg([[cx+7,33,cx+12,42,3]],'a',{a:DR},{ol:1}));
   const sy=tp?2:0;p.push(mSeg([[cx+13,46+sy,cx+15,20+sy,1.6]],'a',{a:['#ffe08a','#d9a03a','#7a4a10']},{ol:1}));p.push(mB(0,0,44,58,(x,y)=>{const u=x+.5-(cx+15),v=y-(16+sy);return v>=0&&v<5&&Math.abs(u)<5-v*.2&&v<=Math.sqrt(Math.max(0,25-u*u))?(v<1?'g':'a'):'';},{a:['#ff8aa0','#e83a5a','#8a0e2a'],g:['#9ae07a','#2a8a3a','#0e3a1a']},{ol:1}));p.push(mO(cx+12,42,4,4,['#9ae07a','#4aa04a','#1a5a1a']));
   p.push(mB(0,0,44,58,(x,y)=>{const u=(x+.5-cx)/10,v=(y+.5-20)/9;if(u*u+v*v>=1)return '';const st=Math.floor((x-cx+lk+40)/3)%2;return st?'b':'a';},{a:SK,b:['#5ac05a','#1a6a2a','#0a2a10']},{d2:1,ol:1}));
   for(const s of[-1,1]){const ex=cx+s*4+lk;p.push(mO(ex,18,4,bl?1:4,['#ffffff','#fff6e0','#c8b890'],{d2:0}));if(!bl)p.push(mDot(ex-(lk<0?1:0),18,'#14121a',['a','a']));}
   const mo=sp<.08?1:0;p.push(mB(0,0,44,58,(x,y)=>{const u=x+.5-cx-lk;return y>=23&&y<25+mo+Math.round(2-Math.abs(u)*.35)&&Math.abs(u)<6?(y===23?'w':'a'):'';},{a:'#e83a5a',w:'#fff6e0'},{ol:1}));for(const k of[-3,0,3])p.push(mDot(cx+lk+k,24,'#1a0e06',['a']));
   p.push(mB(0,0,44,58,(x,y)=>{const u=x+.5-cx;return y>=6&&y<12&&Math.abs(u)<7&&(y>=9||[0,1,1,0,1,1,0][Math.min(6,Math.floor((u+7)/2))])?'a':'';},{a:['#fff6b8','#ffd43b','#a87a10']},{d2:1,ol:1}));p.push(mDot(cx-1,9,(f>>2)%4===0?'#ffffff':'#e83a5a',['aa']));p.push(mDot(cx-5,10,'#5ae0f0',['a']));p.push(mDot(cx+4,10,'#5ae0f0',['a']));}});
  if(sp<.35){const v=sp/.35;b.push({k:'sd',x:Math.round(66-v*30),y:Math.round(100-Math.sin(v*Math.PI)*10+v*20),w:2,h:2,fn:p=>p.push(mDot(0,0,'#1a0e06',['a.','aa']))});}
  for(let i=0;i<2;i++){const u=(t*.08+i*.5)%1,x=Math.round(i?96-u*30:4+u*28),y=mEB(Math.max(0,Math.min(95,x)))+MFH+3,w=(f>>1)%2;b.push({k:'mg'+w+i,x,y:y-9,w:8,h:10,fn:p=>{p.push(mO(4,4,7,7,['#9ae07a','#2a8a3a','#0e3a1a']));p.push(mDot(3,3,'#14121a',['a.a'].map(r=>i?r:r)));p.push(mDot(2+(w?0:1),8,'#0e3a1a',['a..a']));p.push(mSeg([[i?0:7,7,i?0:7,1,.8]],'a',{a:'#cfd6dd'},{no:1}));}});}}};
/* The Orchard Queen: the orchard itself. One vast old tree grows on the floor, a face in its trunk, roots spread through the ground, branches full of every fruit and a crown of blossom; the boughs sway, fruit ripens and falls, petals drift */
MAPS.queen={bg(b,P){const BK=['#a07a5a','#6a4a30','#2e1e10'],LF=['#8ad860','#3a9a3a','#164a1a'];
 b.push(mB(28,118,68,24,(x,y)=>{for(const[x0,dx]of[[60,-1.6],[64,-.6],[70,.7],[74,1.8]]){const yy=y-122,xx=x0+dx*yy;if(yy>=0&&Math.abs(x+.5-xx)<2.4-yy*.08&&mpd(x,y)>3)return 'a';}return '';},{a:BK},{d2:1,ol:1}));
 b.push(mB(54,96,26,32,(x,y)=>{const hw=7+Math.max(0,y-114)*.5;return Math.abs(x+.5-67)<hw&&((x*5+(y>>2)*3)%9===0?'b':'a')?(((x*5+(y>>2)*3)%9===0&&y%6>1)?'b':'a'):'';},{a:BK,b:'#3e2a18'},{d2:1,ol:1}));
 for(const[x0,y0,x1,y1]of[[62,100,44,90],[72,100,90,88],[66,98,58,84],[68,98,80,82]])b.push(mSeg([[x0,y0,x1,y1,3]],'a',{a:BK},{ol:1}));
 for(const[x,y]of[[8,38],[84,88],[6,86]]){b.push(mSeg([[x+3,y+12,x+3,y+7,1.6]],'a',{a:BK},{ol:1}));b.push(mO(x+3,y+4,9,8,LF));b.push(mDot(x+1,y+3,'r',['a...a']));}},
 fx(b,t,P){const f=mFr(t),sw=[0,1,1,0,-1,-1][Math.floor(t*2)%6],bl=f%50>47,mo=Math.floor(t*1.2)%5===0;
  b.push({k:'qc'+sw,x:30,y:64,w:72,h:40,fn:p=>{const LF=['#8ad860','#3a9a3a','#164a1a'];for(const[x,y,w,h]of[[14+sw,26,18,12],[54+sw,24,18,12],[24+sw,14,20,14],[44+sw,12,20,14],[34+sw,6,22,14],[36+sw,22,22,12]])p.push(mO(x,y,w,h,LF));
   for(const[x,y]of[[16,22],[28,10],[48,8],[56,20],[38,4],[22,28],[60,28],[42,16]])p.push(mDot(x+sw,y,'#ffd0e0',['.a.','aga','.a.'].map(r=>r.replace('g','a'))),mDot(x+1+sw,y+1,'#ffd43b',['a']));
   for(const[x,y,c]of[[12,30,['p','r','R']],[30,20,['h','y','Y']],[52,14,['#ffc078','o','#a3501a']],[62,26,['P','V','x']],[40,26,['l','g','G']],[24,8,['p','r','R']],[50,30,['h','y','Y']]])p.push(mO(x+sw,y,5,5,c));}});
  b.push({k:'qf'+bl+mo,x:58,y:100,w:18,h:16,fn:p=>{for(const s of[-1,1]){const ex=9+s*4;p.push(mO(ex,4,5,bl?2:4,'#1e1208',{d2:0}));if(!bl)p.push(mDot(ex-1,3,'#9ff06a',['aa']));}p.push(mO(9,11,mo?6:7,mo?4:2,'#1e1208',{d2:0}));p.push(mDot(3,1,'#2e1e10',['aa.....aa'.replace(/\./g,'.')]));}});
  const fu=(t%3)/3;if(fu<.4){const v=fu/.4,x=[44,90,58][Math.floor(t/3)%3],y=Math.round(90+v*v*44);b.push({k:'ff'+Math.floor(t/3)%3,x:x-2,y,w:5,h:5,fn:p=>p.push(mO(2.5,2.5,5,5,[['p','r','R'],['h','y','Y'],['#ffc078','o','#a3501a']][Math.floor(t/3)%3]))});}
  for(let i=0;i<6;i++){const u=(t*.12+i/6)%1,x=Math.round(30+i*11+Math.sin(u*8+i)*4),y=Math.round(80+u*60);b.push({k:'pt'+(f+i)%2,x,y,w:2,h:2,fn:p=>p.push(mDot(0,0,'#ffd0e0',(f+i)%2?['a.','.a']:['aa']))});}}};
/* The Reaper: a graveyard on the floor behind an iron fence, crosses and stones on the ledges; the hooded reaper floats over it, skull in the dark of the hood, eyes burning, tattered robe trailing, the scythe swinging slowly; ghost wisps drift and a crow watches */
MAPS.reaper={bg(b,P){const ST=['#b8b4c4','#7a7688','#3a3646'];
 for(const[x,y,k]of[[6,40,'cross'],[84,38,'stone'],[4,86,'stone'],[86,90,'cross'],[52,82,'stone']])mProp(b,k,x,y,{a:ST});
 b.push(mB(32,124,64,18,(x,y)=>{const yy=y-124;if(yy===4||yy===10)return x%1===0&&mpd(x,y)>3?'a':'';return (x%4===0&&yy>=2&&yy<14&&mpd(x,y)>3)?(yy<3?'b':'a'):'';},{a:'#2a2632',b:'#5f5a6b'},{no:1}));
 for(const[x,y,c]of[[40,128,1],[52,132,0],[82,130,1],[88,136,0],[66,136,0]]){if(c)b.push(mB(x,y,7,10,(xx,yy)=>{const u=xx-x;return yy-y<3?(u>=0&&u<7&&(yy-y)>=1):Math.abs(u-3)<1.5;},{a:ST},{d2:1,ol:1}));else b.push(mB(x-1,y-3,10,12,(xx,yy)=>{const u=(xx+.5-x-4)/5,v=(yy-y-1)/4;return yy-y>=1||u*u+v*v<1?((yy===y+2&&xx>x+1&&xx<x+6)||(yy===y+4&&xx>x+2&&xx<x+5)?'b':'a'):'';},{a:ST,b:'#4a4656'},{ol:1}));}},
 fx(b,t,P){const f=mFr(t),fl=Math.round(Math.sin(t*1.6)*2),sc=[0,1,2,3,3,2,1,0][Math.floor(t*3)%8],bl=f%54>51;
  b.push({k:'rp'+fl+sc+bl+(f>>1)%3,x:38,y:72+fl,w:56,h:56,fn:p=>{const RB=['#4a4458','#2a2636','#100e18'],cx=28,tr=(f>>1)%3;
   p.push(mB(0,0,56,56,(x,y)=>{const d=Math.abs(x+.5-cx),hw=y<20?0:6+(y-20)*.42;if(y<20||y>=50)return '';if(d>=hw)return '';if(y>44){const k=Math.floor((x+tr*2)/3)%3;return y<44+[6,3,5][k]?'a':'';}return 'a';},{a:RB},{d2:1,ol:1}));
   p.push(mSeg([[cx-6,26,cx-14,36,3.4],[cx+6,26,cx+13,30,3.4]],'a',{a:RB},{ol:1}));p.push(mDot(cx-16,36,'#e8e4d8',['aa','a.']));
   p.push(mB(0,0,56,56,(x,y)=>{const u=(x+.5-cx)/9,v=(y+.5-16)/12;return u*u+v*v<1&&y<26?'a':'';},{a:RB},{d2:1,ol:1}));p.push(mB(0,0,56,56,(x,y)=>{const u=(x+.5-cx)/6,v=(y+.5-18)/8;return u*u+v*v<1&&y<25?'a':'';},{a:'#06050a'},{no:1}));
   p.push(mO(cx,18,8,8,['#f0ece0','#c8c4b4','#6a6658']));for(const s of[-1,1]){p.push(mDot(cx+s*2-(s<0?1:0),17,'#06050a',['aa','aa']));if(!bl)p.push(mDot(cx+s*2-(s<0?0:0),17,'#ff3a2a',['a']));}p.push(mDot(cx-2,21,'#06050a',['a.a.a']));
   const tx=36+sc,ty=6,S0=[[46-sc*.5,54,tx,ty,1.6]];p.push(mSeg(S0,'a',{a:['#a07a5a','#6a4a30','#2e1e10']},{ol:1}));p.push(mDot(Math.round(41-sc*.2),28,'#e8e4d8',['aa','aa']));const pts=[];for(let i=0;i<=8;i++){const a=i/8;pts.push([tx-a*19,ty+a*a*11-Math.sin(a*Math.PI)*4]);}const S=[];for(let i=0;i<8;i++)S.push([pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],3.4-i*.36]);p.push(mSeg(S,'a',{a:['#f0f4f8','#a8b0c0','#4a5060']},{d2:1,ol:1}));p.push(mDot(Math.round(tx)-6,ty+1,'#ffffff',['aaa']));}});
  for(let i=0;i<4;i++){const a=Math.floor(t*8)/8*.6+i*1.6,x=Math.round(60+Math.cos(a)*26),y=Math.round(110+Math.sin(a*1.3)*12),w=(f+i)%2;b.push({k:'ws'+w,x,y,w:4,h:6,fn:p=>p.push(mDot(0,0,'#9ff6c8',w?['.a..','aaa.','aaaa','.aa.','..a.','...a']:['..a.','.aaa','aaaa','.aa.','.a..','a...']))});}
  const cw=Math.floor(t*1.5)%6;b.push({k:'cr'+(cw===0),x:85,y:31,w:7,h:7,fn:p=>{p.push(mO(3,4,5,5,['#3a3a4e','#1a1a26','#06060a']));p.push(mDot(cw===0?0:5,2,'#ffd43b',['a']));p.push(mDot(cw===0?-1:6,3,'#e8a01a',['a']));}});}};
/* clouds and weather from the arena, the same on every map */
function mpFx(b,t,P){const cl=P.cl,tq=Math.floor(t*6)/6;for(let i=0;i<3;i++){const sp=1.2+i*.5,x=Math.round(((tq*sp+i*41)%(MW+30))-24),y=3+i*5;b.push({k:'cl'+i,x,y,w:17,h:6,fn:p=>p.push({g:i===1?['....aaaa......','..aaaaaaaaa...','aaaaaaaaaaaaaa','.bbbbbbbbbbbb.']:['...aaaaa.......','.aaaaaaaaaaa...','aaaaaaaaaaaaaaa','..bbbbbbbbbbb..'],L:{a:cl[0],b:cl[1]||cl[0]},x:1,y:1,no:1})});}
 const f=mFr(t);if(P.st)for(let i=0;i<5;i++)if((f+i*9)%30<4){const x=Math.floor(mh(i,3)*94),y=Math.floor(mh(i,4)*15);b.push({k:'tw',x,y,w:3,h:3,fn:p=>p.push({g:['.a.','aaa','.a.'],L:{a:'#fff6d8'},x:0,y:0,no:1})});}
 const wx=P.wx;if(!wx||!P.wxOn)return;const wc=P.wc,dn=wx==='drip'||wx==='rain',fl=wx==='leaves'||wx==='petals';for(let i=0;i<10;i++){const sp=dn?40:wx==='snow'||wx==='ash'?7:10,u=(tq*sp/150+mh(i,8))%1,x=Math.round((mh(i,9)*MW+(fl?Math.sin(tq*1.3+i)*4:0)+MW)%MW),y=Math.round(20+u*136),c=wc[i%wc.length],o=Math.floor(tq*4+i)%2;
  b.push({k:'wx'+wx+c+o,x,y,w:3,h:3,fn:p=>p.push({g:dn?['a','a']:fl?(o?['aa']:['a','a']):['a'],L:{a:c},x:1,y:0,no:1})});}}
/* draw: the still world, the moving sprites, the signs, the cherry, the pointer */
function mpHit(o){const g=o.g;if(!g||!g.length||g.length*g[0].length>400)return 0;for(const[x0,y0,x1,y1]of MPCLR){if(o.x>=x1||o.y>=y1||o.x+g[0].length<=x0||o.y+g.length<=y0)continue;for(let j=0;j<g.length;j++)for(let i=0;i<g[j].length;i++){const x=o.x+i,y=o.y+j;if(g[j][i]!=='.'&&g[j][i]!==' '&&x>=x0&&x<x1&&y>=y0&&y<y1)return 1;}}return 0;}
function mpBg(id){const k='bg|'+id;if(!MPC[k]){mpPath();const P=mpPal(id),b=[],q=[];try{mpWorld(b,P);if(!MAPS[id])mDress(b,P);(MAPS[id]||mLair0).bg(q,P);for(let i=q.length-1;i>=0;i--)if(mpHit(q[i]))q.splice(i,1);}catch(e){console.error(e);if(typeof errLog!=='undefined')errLog.e=e;}MPC[k]=pkRen(b,MW,MH);MPC['bq|'+id]=pkRen(q,MW,MH);MPC['pal|'+id]=P;}return MPC[k];}
/* v1.165.4 (the user: move the sign too, in case the cherry is lost behind the boss): a sign on stop 1 or 2 stands where the set piece leaves it clear. The still art and its moving sprites over six moments are painted once into a mask; of eight spots round the stop (right, left, a step up or down, further out) the one with the fewest covered pixels wins, the usual spot on a tie; where no spot is clear (The Orchard Queen's canopy) the sign draws in front of the boss */
function mpSP(id,j,w,h){const k='sp|'+id+'|'+j+'|'+w+'x'+h;if(MPC[k])return MPC[k];const M=MAPS[id]||mLair0;let mk=MPC['mk|'+id];if(!mk){const cv=document.createElement('canvas');cv.width=MW;cv.height=MH;const c=cv.getContext('2d');mpBg(id);const bq=MPC['bq|'+id];if(bq)c.drawImage(bq,0,0);for(const t of[.2,.9,1.6,2.3,3,3.7]){const sm=[];try{M.fx(sm,t,MPC['pal|'+id]);}catch(e){}for(const o of sm)c.drawImage(mS(id+'|'+o.k,o.w,o.h,o.fn),o.x,o.y);}const d=c.getImageData(0,0,MW,MH).data;mk=new Uint8Array(MW*MH);for(let i=0;i<MW*MH;i++)mk[i]=d[i*4+3]>40?1:0;MPC['mk|'+id]=mk;}
 const[x,y]=MPP[MPI[j]],rx=Math.round(x),ry=Math.round(y)+2-h;let best=null,bn=1e9;for(const[dx,dy]of[[3,0],[-7-w,0],[3,-8],[-7-w,-8],[3,6],[-7-w,6],[10,0],[-14-w,0]]){const X=rx+dx,Y=ry+dy;if(X<1||X+w>MW-1||Y<1)continue;let n=0;for(let yy=Y;yy<Y+h;yy++)for(let xx=X;xx<X+w;xx++)n+=mk[yy*MW+xx]||0;if(n<bn){bn=n;best=[X,Y];}}best=best||[rx+3,ry];best[2]=bn>w*h*.08?1:0;return MPC[k]=best;}
/* draw order (v1.165.3, the user: the cherry and the signs sit under the boss; v1.166: a player wider than the cherry stands at a stop with the edge nearest its sign where the cherry's edge is, so it covers no more of the sign): the world, sky effects, the signs of stops 1 and 2 and the cherry while it is up on the ledges, then the set piece (still art, then its moving sprites) over them, then the boss sign and the cherry once it is down on the floor in front of the lair, then the pointer */
function mpDraw(c,s,st){const id=st.id,M=MAPS[id]||mLair0,bg=mpBg(id),bq=MPC['bq|'+id],P=MPC['pal|'+id],t=st.t,fr=mFr(t);c.imageSmoothingEnabled=false;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(bg,0,0,MW*s,MH*s);
 const spr=o=>{const cv=mS(id+'|'+o.k,o.w,o.h,o.fn);c.drawImage(cv,o.x*s,o.y*s,o.w*s,o.h*s);},sa=[],sm=[];try{mpFx(sa,t,P);}catch(e){console.error(e);}try{M.fx(sm,t,P);}catch(e){console.error(e);}for(const o of sa)spr(o);
 const sign=(j,fr2)=>{if(j===2&&!M.bn)return;const[x,y]=j===2?M.bn:MPP[MPI[j]],sg=mpSign(st.sg[j]),[X,Y,F]=j===2?[x,y+2-sg.h,1]:mpSP(id,j,sg.w,sg.h);if(!!F!==!!fr2)return;if(j===st.cur&&!st.walk&&!st.open&&(fr>>3)%2===0){const gl=mpGlow(st.sg[j],sg);for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])c.drawImage(gl,(X+dx)*s,(Y+dy)*s,sg.w*s,sg.h*s);}c.drawImage(sg.cv,X*s,Y*s,sg.w*s,sg.h*s);};
 const[px,py]=MPP[st.idx],front=py>=138,chr=()=>{const[pid,P]=mpPl(),sf=P.q?fr:fr>>1,bob=st.walk&&!P.nb?sf%2:0,ch=mpCh(st.walk?1+sf%2:0,fr,pid);let ax=Math.round(px)-(P.w>>1);if(P.w>12&&!st.walk&&st.cur<2&&st.idx===MPI[st.cur]){const sg=mpSign(st.sg[st.cur]),[X]=mpSP(id,st.cur,sg.w,sg.h);ax=X+sg.w/2>px?Math.round(px)+6-P.w:Math.round(px)-6;}c.drawImage(ch,(ax-PLM)*s,(Math.round(py)-P.h+1-bob-PLM)*s,ch.width*s/(P.z||1),ch.height*s/(P.z||1));};
 const cF=!front&&!st.walk&&st.cur<2&&st.idx===MPI[st.cur]&&(sg=>mpSP(id,st.cur,sg.w,sg.h)[2])(mpSign(st.sg[st.cur])); /* v1.170.4 (the user: the draw order looked wrong, signs over the player): a player standing at a sign drawn in front of the set piece is drawn in front too, after it */
 sign(0);sign(1);if(!front&&!cF)chr();if(bq)c.drawImage(bq,0,0,MW*s,MH*s);for(const o of sm)spr(o);sign(0,1);sign(1,1);if(cF)chr();sign(2,1);if(front)chr();
 if(!st.walk&&!st.open){const[ax,ay]=MPP[MPI[st.cur]],d=(fr>>2)%2;c.drawImage(mpArr(),(Math.round(ax)-4)*s,(Math.round(ay)-27-d)*s,9*s,8*s);}}
/* the hub's map: on arrival the cherry walks to the stop that is up next (in from the top on a new depth); a tap on a sign opens its sheet (rgAct 'rmst') */
function mpMount(m){const cv=m.querySelector('.mpc');if(!cv||!RUN)return;mpPath();const id=RG.boss(RUN),key=RUN.depth+'.'+RUN.jar,last=G.mpK;G.mpK=key;
 for(const k in MPC)if(k.includes('|')&&!k.startsWith(id+'|')&&!k.startsWith('s|')&&!k.startsWith('c|')&&!k.endsWith('|'+id))delete MPC[k]; /* v1.169.5: keep every layer of this boss (bg, bq, pal, mk): deleting bq hid the boss after jar 1 */
 const box=m.querySelector('.mpv'),dpr=Math.min(3,window.devicePixelRatio||1),tz=parseFloat(getComputedStyle(m).zoom)||1,aw=Math.min(ui.clientWidth*.96,520)/tz-6,ah=ui.clientHeight*.96/tz-6,s=Math.max(1,Math.min(Math.floor(aw*dpr/MW),Math.floor(ah*dpr/MH)));cv.width=MW*s;cv.height=MH*s;const W=MW*s/dpr+'px',H=MH*s/dpr+'px';cv.style.width=W;cv.style.height=H;box.style.width=W;box.style.height=H;
 const M=MAPS[id]||mLair0;m.querySelectorAll('.mps').forEach(e=>{const j=+e.dataset.j,bn=j===2&&M.bn,[x,y]=bn?M.bn:MPP[MPI[j]],x0=bn?x-2:j===2?18:x-8,y0=j===2&&!bn?92:y-(bn?32:24),w=bn?26:j===2?70:30,h=bn?36:j===2?60:28;let X0=x0,Y0=y0,X1=x0+w,Y1=y0+h;if(j<2){const sg=mpSign((()=>{const c=RG.jarCfg(RUN,j),dn=j<RUN.jar?1:'';return c.boss?'m:'+c.boss+':'+dn:'j:'+(j+1)+':'+dn;})()),[sx,sy]=mpSP(id,j,sg.w,sg.h);X0=Math.min(x-8,sx-1);Y0=Math.min(y-24,sy-1);X1=Math.max(x+8,sx+sg.w+1);Y1=Math.max(y+4,sy+sg.h+1);}Object.assign(e.style,{left:X0/MW*100+'%',top:Y0/MH*100+'%',width:(X1-X0)/MW*100+'%',height:(Y1-Y0)/MH*100+'%'});});
 const sg=[0,1,2].map(j=>{const c=RG.jarCfg(RUN,j),dn=j<RUN.jar?1:'';return j===2?'b:'+id+':'+dn:c.boss?'m:'+c.boss+':'+dn:'j:'+(j+1)+':'+dn;}),J=Math.min(RUN.jar,2);
 const[ld]=last?last.split('.').map(Number):[0],from=last===key||RMO?J:!last||ld!==RUN.depth?-1:Math.max(0,J-1),a0=from<0?0:MPI[from],a1=MPI[J],dW=from===J?0:Math.min(2.6,.5+(a1-a0)/45)*(mpPl()[1].q?.5:1);
 const c=cv.getContext('2d'),t0=performance.now()/1000;let lf=-1;
 const fr=()=>{if(!cv.isConnected)return;const T=performance.now()/1000,t=T-t0,F=Math.floor(T*12);if(F!==lf){lf=F;let idx=a1,walk=0;if(dW&&t<dW+.3){const u=Math.max(0,Math.min(1,(t-.3)/dW)),e=u*u*(3-2*u);idx=Math.round(a0+(a1-a0)*e);walk=u>0&&u<1;}
  try{mpDraw(c,s,{id,t:T,idx,walk,sg,cur:J,open:!!m.querySelector('.mpsh.on')});}catch(e){console.error(e);if(typeof errLog!=='undefined')errLog.e=e;}}if(!RMO)requestAnimationFrame(fr);};fr();if(RMO)setTimeout(fr,200);}
