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
const MAPS={},MPF={},mpM=id=>{const f=MPF[id];if(f){delete MPF[id];try{MK.ST.L.length=0;f();MAPS[id].pre=MK.ST.L.splice(0);}catch(e){console.error(e);if(typeof errLog!=='undefined')errLog.e=e;}}return MAPS[id];}; /* v1.188: the maps themselves are in mapset.js, each run once by mpM when first asked for */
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
/* clouds and weather from the arena, the same on every map */
function mpFx(b,t,P){const cl=P.cl,tq=Math.floor(t*6)/6;for(let i=0;i<3;i++){const sp=1.2+i*.5,x=Math.round(((tq*sp+i*41)%(MW+30))-24),y=3+i*5;b.push({k:'cl'+i,x,y,w:17,h:6,fn:p=>p.push({g:i===1?['....aaaa......','..aaaaaaaaa...','aaaaaaaaaaaaaa','.bbbbbbbbbbbb.']:['...aaaaa.......','.aaaaaaaaaaa...','aaaaaaaaaaaaaaa','..bbbbbbbbbbb..'],L:{a:cl[0],b:cl[1]||cl[0]},x:1,y:1,no:1})});}
 const f=mFr(t);if(P.st)for(let i=0;i<5;i++)if((f+i*9)%30<4){const x=Math.floor(mh(i,3)*94),y=Math.floor(mh(i,4)*15);b.push({k:'tw',x,y,w:3,h:3,fn:p=>p.push({g:['.a.','aaa','.a.'],L:{a:'#fff6d8'},x:0,y:0,no:1})});}
 const wx=P.wx;if(!wx||!P.wxOn)return;const wc=P.wc,dn=wx==='drip'||wx==='rain',fl=wx==='leaves'||wx==='petals';for(let i=0;i<10;i++){const sp=dn?40:wx==='snow'||wx==='ash'?7:10,u=(tq*sp/150+mh(i,8))%1,x=Math.round((mh(i,9)*MW+(fl?Math.sin(tq*1.3+i)*4:0)+MW)%MW),y=Math.round(20+u*136),c=wc[i%wc.length],o=Math.floor(tq*4+i)%2;
  b.push({k:'wx'+wx+c+o,x,y,w:3,h:3,fn:p=>p.push({g:dn?['a','a']:fl?(o?['aa']:['a','a']):['a'],L:{a:c},x:1,y:0,no:1})});}}
/* draw: the still world, the moving sprites, the signs, the cherry, the pointer */
function mpHit(o){const g=o.g;if(!g||!g.length||g.length*g[0].length>400)return 0;for(const[x0,y0,x1,y1]of MPCLR){if(o.x>=x1||o.y>=y1||o.x+g[0].length<=x0||o.y+g.length<=y0)continue;for(let j=0;j<g.length;j++)for(let i=0;i<g[j].length;i++){const x=o.x+i,y=o.y+j;if(g[j][i]!=='.'&&g[j][i]!==' '&&x>=x0&&x<x1&&y>=y0&&y<y1)return 1;}}return 0;}
function mpBg(id){const k='bg|'+id;if(!MPC[k]){mpPath();const M=mpM(id),P=mpPal(id);
 if(M&&M.world){try{MPC[k]=M.world(P);MPC['bq|'+id]=M.fore?M.fore(P):null;}catch(e){console.error(e);if(typeof errLog!=='undefined')errLog.e=e;}MPC['pal|'+id]=P;if(MPC[k])return MPC[k];}
 const b=[],q=[];try{mpWorld(b,P);if(!M)mDress(b,P);(M||mLair0).bg(q,P);for(let i=q.length-1;i>=0;i--)if(mpHit(q[i]))q.splice(i,1);}catch(e){console.error(e);if(typeof errLog!=='undefined')errLog.e=e;}MPC[k]=pkRen(b,MW,MH);MPC['bq|'+id]=pkRen(q,MW,MH);MPC['pal|'+id]=P;}return MPC[k];}
const mpSpr=(id,o)=>o.cv||mS(id+'|'+o.k,o.w,o.h,o.fn);
const mpSg=(id,k)=>{const M=mpM(id);if(!M||!M.sign||k[0]==='b')return mpSign(k);const q='s|'+id+'|'+k;return MPC[q]||(MPC[q]=M.sign(k));};
/* v1.165.4 (the user: move the sign too, in case the cherry is lost behind the boss): a sign on stop 1 or 2 stands where the set piece leaves it clear. The still art and its moving sprites over six moments are painted once into a mask; of eight spots round the stop (right, left, a step up or down, further out) the one with the fewest covered pixels wins, the usual spot on a tie; where no spot is clear (The Orchard Queen's canopy) the sign draws in front of the boss */
function mpSP(id,j,w,h){const k='sp|'+id+'|'+j+'|'+w+'x'+h;if(MPC[k])return MPC[k];const M=mpM(id)||mLair0;let mk=MPC['mk|'+id];if(!mk){const cv=document.createElement('canvas');cv.width=MW;cv.height=MH;const c=cv.getContext('2d');mpBg(id);const bq=MPC['bq|'+id];if(bq)c.drawImage(bq,0,0);for(const t of[.2,.9,1.6,2.3,3,3.7]){const sm=[];try{M.fx(sm,t,MPC['pal|'+id],{idx:MPI[j]});}catch(e){}for(const o of sm)if(o)c.drawImage(mpSpr(id,o),o.x,o.y);}const d=c.getImageData(0,0,MW,MH).data;mk=new Uint8Array(MW*MH);for(let i=0;i<MW*MH;i++)mk[i]=d[i*4+3]>40?1:0;MPC['mk|'+id]=mk;}
 const[x,y]=MPP[MPI[j]],rx=Math.round(x),ry=Math.round(y)+2-h;let best=null,bn=1e9;for(const[dx,dy]of M.world?[[8,0],[-8-w,0],[8,-8],[-8-w,-8],[8,6],[-8-w,6],[13,0],[-14-w,0]]:[[3,0],[-7-w,0],[3,-8],[-7-w,-8],[3,6],[-7-w,6],[10,0],[-14-w,0]]){const X=rx+dx,Y=ry+dy;if(X<1||X+w>MW-1||Y<1)continue;let n=0;for(let yy=Y;yy<Y+h;yy++)for(let xx=X;xx<X+w;xx++)n+=mk[yy*MW+xx]||0;if(n<bn){bn=n;best=[X,Y];}}best=best||[rx+3,ry];best[2]=bn>w*h*.08?1:0;return MPC[k]=best;}
/* draw order (v1.165.3, the user: the cherry and the signs sit under the boss; v1.166: a player wider than the cherry stands at a stop with the edge nearest its sign where the cherry's edge is, so it covers no more of the sign): the world, sky effects, the signs of stops 1 and 2 and the cherry while it is up on the ledges, then the set piece (still art, then its moving sprites) over them, then the boss sign and the cherry once it is down on the floor in front of the lair, then the pointer */
function mpDraw0(c,s,st){const id=st.id,M=MAPS[id]||mLair0,bg=mpBg(id),bq=MPC['bq|'+id],P=MPC['pal|'+id],t=st.t,fr=mFr(t);c.imageSmoothingEnabled=false;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(bg,0,0,MW*s,MH*s);
 const spr=o=>{const cv=mS(id+'|'+o.k,o.w,o.h,o.fn);c.drawImage(cv,o.x*s,o.y*s,o.w*s,o.h*s);},sa=[],sm=[];try{mpFx(sa,t,P);}catch(e){console.error(e);}try{M.fx(sm,t,P);}catch(e){console.error(e);}for(const o of sa)spr(o);
 const sign=(j,fr2)=>{if(j===2&&!M.bn)return;const[x,y]=j===2?M.bn:MPP[MPI[j]],sg=mpSign(st.sg[j]),[X,Y,F]=j===2?[x,y+2-sg.h,1]:mpSP(id,j,sg.w,sg.h);if(!!F!==!!fr2)return;if(j===st.cur&&!st.walk&&!st.open&&(fr>>3)%2===0){const gl=mpGlow(st.sg[j],sg);for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])c.drawImage(gl,(X+dx)*s,(Y+dy)*s,sg.w*s,sg.h*s);}c.drawImage(sg.cv,X*s,Y*s,sg.w*s,sg.h*s);};
 const[px,py]=MPP[st.idx],front=py>=138,chr=()=>{const[pid,P]=mpPl(),sf=P.q?fr:fr>>1,bob=st.walk&&!P.nb?sf%2:0,ch=mpCh(st.walk?1+sf%2:0,fr,pid);let ax=Math.round(px)-(P.w>>1);if(P.w>12&&!st.walk&&st.cur<2&&st.idx===MPI[st.cur]){const sg=mpSign(st.sg[st.cur]),[X]=mpSP(id,st.cur,sg.w,sg.h);ax=X+sg.w/2>px?Math.round(px)+6-P.w:Math.round(px)-6;}c.drawImage(ch,(ax-PLM)*s,(Math.round(py)-P.h+1-bob-PLM)*s,ch.width*s/(P.z||1),ch.height*s/(P.z||1));};
 const cF=!front&&!st.walk&&st.cur<2&&st.idx===MPI[st.cur]&&(sg=>mpSP(id,st.cur,sg.w,sg.h)[2])(mpSign(st.sg[st.cur])); /* v1.170.4 (the user: the draw order looked wrong, signs over the player): a player standing at a sign drawn in front of the set piece is drawn in front too, after it */
 sign(0);sign(1);if(!front&&!cF)chr();if(bq)c.drawImage(bq,0,0,MW*s,MH*s);for(const o of sm)spr(o);sign(0,1);sign(1,1);if(cF)chr();sign(2,1);if(front)chr();
 if(!st.walk&&!st.open){const[ax,ay]=MPP[MPI[st.cur]],d=(fr>>2)%2;c.drawImage(mpArr(),(Math.round(ax)-4)*s,(Math.round(ay)-27-d)*s,9*s,8*s);}}
/* ---------- depth and encounters (18 Dec, the user's review: the cherry walked over the bosses and through the props) ----------
 For a map with world(): everything that stands on the ground is drawn in order of the row its foot stands on, so the player passes behind a sign, a prop or the boss when it is further away and in front when nearer.
  The still world: world() and fore() canvases carry __z, the foot row of every standing thing in them (map-kit.js). After the player, a sign or a boss is drawn, the still things whose foot is nearer than its own are drawn over it again.
  Sprites from fx: give z (the foot row) to stand in that order; bk without z stays behind everything (sky, far things), and no bk, no z stays over everything (weather, petals).
 A map may give pl(ea,t,st) for the boss stop: {dx,dy} moves the player, {hide:1} takes it off (carried off, fallen in), so an encounter can take the player into it.
 A map may also give go:{dur} for a gag that plays when Start jar is pressed: the game passes st.go (seconds since the press, else leave it out) and starts the jar dur seconds later; MK.ST.go reads it.  The boss stop: MK.ST.ea is how long the player has stood there (below 0 before they arrive); a boss with an encounter comes on then (map-kit.js enc). */
const MPEN={};
const mpOcc=(id,z)=>{const k='oc|'+id+'|'+z;if(MPC[k])return MPC[k];let Zm=MPC['z|'+id];if(!Zm){const w=MPC['bg|'+id],f=MPC['bq|'+id];Zm=new Int16Array(MW*MH).fill(-1);for(const c of[w,f])if(c&&c.__z)for(let i=0;i<Zm.length;i++)if(c.__z[i]>Zm[i])Zm[i]=c.__z[i];MPC['z|'+id]=Zm;}
 const cv=document.createElement('canvas');cv.width=MW;cv.height=MH;const x=cv.getContext('2d');x.drawImage(MPC['bg|'+id],0,0);if(MPC['bq|'+id])x.drawImage(MPC['bq|'+id],0,0);const im=x.getImageData(0,0,MW,MH),D=im.data;let any=0;
 for(let i=0;i<Zm.length;i++){if(Zm[i]>z&&D[i*4+3])any=1;else D[i*4+3]=0;}x.putImageData(im,0,0);return MPC[k]=any?cv:1;};
function mpDraw(c,s,st){const id=st.id,M=mpM(id);if(!M||!M.world)return mpDraw0(c,s,st);
 const bg=mpBg(id),bq=MPC['bq|'+id],P=MPC['pal|'+id],t=st.t,fr=mFr(t);c.imageSmoothingEnabled=false;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(bg,0,0,MW*s,MH*s);if(bq)c.drawImage(bq,0,0,MW*s,MH*s);
 const at=st.cur===2&&!st.walk&&st.idx===MPI[2],ek=id;if(at){if(MPEN[ek]==null)MPEN[ek]=t;}else MPEN[ek]=null;const ea=at?t-MPEN[ek]:-1;if(typeof MK!=='undefined')MK.ST.ea=st.ea!=null?st.ea:ea;MK.ST.go=st.go!=null?st.go:-1;
 const sm=[];try{M.fx(sm,t,P,st);}catch(e){console.error(e);}const S=sm.filter(Boolean);
 const spr=o=>c.drawImage(mpSpr(id,o),o.x*s,o.y*s,o.w*s,o.h*s);
 const stamp=(z,x,y,w,h)=>{const oc=mpOcc(id,Math.floor(z));if(oc===1)return;x=Math.max(0,Math.floor(x));y=Math.max(0,Math.floor(y));w=Math.min(MW-x,Math.ceil(w)+1);h=Math.min(MH-y,Math.ceil(h)+1);if(w>0&&h>0)c.drawImage(oc,x,y,w,h,x*s,y*s,w*s,h*s);};
 for(const o of S)if(o.bk&&o.z==null)spr(o);
 const L=[];for(const o of S)if(o.z!=null)L.push({z:o.z,d:()=>{spr(o);stamp(o.z,o.x,o.y,o.w,o.h);}});
 for(const j of[0,1,2]){if(j===2&&!M.bn)continue;const[x,y]=j===2?M.bn:MPP[MPI[j]],sg=mpSg(id,st.sg[j]),[X,Y]=j===2?[x,y+2-sg.h]:mpSP(id,j,sg.w,sg.h);
  L.push({z:Y+sg.h-1,d:()=>{if(j===st.cur&&!st.walk&&!st.open&&(fr>>3)%2===0){const gl=mpGlow(id+'|'+st.sg[j],sg);for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])c.drawImage(gl,(X+dx)*s,(Y+dy)*s,sg.w*s,sg.h*s);}c.drawImage(sg.cv,X*s,Y*s,sg.w*s,sg.h*s);stamp(Y+sg.h-1,X-1,Y-1,sg.w+2,sg.h+2);}});}
 const[px,py]=MPP[st.idx];L.push({z:py+.5,d:()=>{const[pid,Pp]=mpPl(),sf=Pp.q?fr:fr>>1,bob=st.walk&&!Pp.nb?sf%2:0,ch=mpCh(st.walk?1+sf%2:0,fr,pid);let ax=Math.round(px)-(Pp.w>>1);
  if(Pp.w>12&&!st.walk&&st.cur<2&&st.idx===MPI[st.cur]){const sg=mpSign(st.sg[st.cur]),[X]=mpSP(id,st.cur,sg.w,sg.h);ax=X+sg.w/2>px?Math.round(px)+6-Pp.w:Math.round(px)-6;}
  const po=M.pl&&MK.ST.ea>=0?M.pl(MK.ST.ea,t,st):null;if(po&&po.hide)return;const X=ax-PLM+(po&&po.dx|0),Y=Math.round(py)-Pp.h+1-bob-PLM+(po&&po.dy|0),w=ch.width/(Pp.z||1),h=ch.height/(Pp.z||1);c.drawImage(ch,X*s,Y*s,w*s,h*s);stamp(Math.round(py)+(po&&po.dy|0),X,Y,w,h);}});
 L.sort((a,b)=>a.z-b.z);for(const e of L)e.d();
 for(const o of S)if(!o.bk&&o.z==null)spr(o);
 if(!st.walk&&!st.open){const[ax,ay]=MPP[MPI[st.cur]],d=(fr>>2)%2;c.drawImage(mpArr(),(Math.round(ax)-4)*s,(Math.round(ay)-27-d)*s,9*s,8*s);}}
/* v1.192 the game over frame: a boss at home on its own map, no signs and no player. s = pixels a cell, [X,Y] the map cell at the frame's top left */
function mpLair(c,s,id,t,X,Y){mpPath();const M=mpM(id);if(!M||!M.world)return 0;const bg=mpBg(id),bq=MPC['bq|'+id],P=MPC['pal|'+id],st={id,t,cur:2,idx:MPI[2],walk:0,open:1,sg:[],ea:99};MK.ST.ea=99;MK.ST.go=-1;c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=false;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.translate(-X*s,-Y*s);c.drawImage(bg,0,0,MW*s,MH*s);if(bq)c.drawImage(bq,0,0,MW*s,MH*s);
 const sm=[];try{M.fx(sm,t,P,st);}catch(e){console.error(e);}const S=sm.filter(Boolean),spr=o=>c.drawImage(mpSpr(id,o),o.x*s,o.y*s,o.w*s,o.h*s);
 for(const o of S)if(o.bk&&o.z==null)spr(o);for(const o of S.filter(o=>o.z!=null).sort((a,b)=>a.z-b.z)){spr(o);const oc=mpOcc(id,Math.floor(o.z));if(oc!==1){const x=Math.max(0,Math.floor(o.x)),y=Math.max(0,Math.floor(o.y)),w=Math.min(MW-x,Math.ceil(o.w)+1),h=Math.min(MH-y,Math.ceil(o.h)+1);if(w>0&&h>0)c.drawImage(oc,x,y,w,h,x*s,y*s,w*s,h*s);}}
 for(const o of S)if(!o.bk&&o.z==null)spr(o);return 1;}
/* the hub's map: on arrival the cherry walks to the stop that is up next (in from the top on a new depth); a tap on a sign opens its sheet (rgAct 'rmst') */
function mpMount(m){const cv=m.querySelector('.mpc');if(!cv||!RUN)return;mpPath();const id=RG.boss(RUN),key=RUN.depth+'.'+RUN.jar,last=G.mpK;G.mpK=key;
 for(const k in MPC)if(k.includes('|')&&!k.startsWith(id+'|')&&!k.startsWith('s|')&&!k.startsWith('c|')&&!k.endsWith('|'+id))delete MPC[k]; /* v1.169.5: keep every layer of this boss (bg, bq, pal, mk): deleting bq hid the boss after jar 1 */
 const box=m.querySelector('.mpv'),dpr=Math.min(3,window.devicePixelRatio||1),tz=parseFloat(getComputedStyle(m).zoom)||1,aw=Math.min(ui.clientWidth*.96,520)/tz-6,ah=ui.clientHeight*.96/tz-6,s=G.wuO?wuMpS:Math.max(1,Math.min(Math.floor(aw*dpr/MW),Math.floor(ah*dpr/MH)));cv.width=MW*s;cv.height=MH*s;const W=MW*s/dpr+'px',H=MH*s/dpr+'px';cv.style.width=W;cv.style.height=H;box.style.width=W;box.style.height=H;
 const M=mpM(id)||mLair0;m.querySelectorAll('.mps').forEach(e=>{const j=+e.dataset.j,bn=j===2&&M.bn,[x,y]=bn?M.bn:MPP[MPI[j]],x0=bn?x-2:j===2?18:x-8,y0=j===2&&!bn?92:y-(bn?32:24),w=bn?26:j===2?70:30,h=bn?36:j===2?60:28;let X0=x0,Y0=y0,X1=x0+w,Y1=y0+h;if(j<2){const sg=mpSign((()=>{const c=RG.jarCfg(RUN,j),dn=j<RUN.jar?1:'';return c.boss?'m:'+c.boss+':'+dn:'j:'+(j+1)+':'+dn;})()),[sx,sy]=mpSP(id,j,sg.w,sg.h);X0=Math.min(x-8,sx-1);Y0=Math.min(y-24,sy-1);X1=Math.max(x+8,sx+sg.w+1);Y1=Math.max(y+4,sy+sg.h+1);}Object.assign(e.style,{left:X0/MW*100+'%',top:Y0/MH*100+'%',width:(X1-X0)/MW*100+'%',height:(Y1-Y0)/MH*100+'%'});});
 const sg=[0,1,2].map(j=>{const c=RG.jarCfg(RUN,j),dn=j<RUN.jar?1:'';return j===2?'b:'+id+':'+dn:c.boss?'m:'+c.boss+':'+dn:'j:'+(j+1)+':'+dn;}),J=Math.min(RUN.jar,2);
 const[ld]=last?last.split('.').map(Number):[0],from=last===key||RMO?J:!last||ld!==RUN.depth?-1:Math.max(0,J-1),a0=from<0?0:MPI[from],a1=MPI[J],dW=from===J?0:Math.min(2.6,.5+(a1-a0)/45)*(mpPl()[1].q?.5:1);
 const c=cv.getContext('2d'),t0=performance.now()/1000;let lf=-1;
 const fr=()=>{if(!cv.isConnected)return;const T=performance.now()/1000,t=T-t0,F=Math.floor(T*12);if(F!==lf){lf=F;let idx=a1,walk=0;if(dW&&t<dW+.3){const u=Math.max(0,Math.min(1,(t-.3)/dW)),e=u*u*(3-2*u);idx=Math.round(a0+(a1-a0)*e);walk=u>0&&u<1;}
  try{mpDraw(c,s,{id,t:T,idx,walk,sg,cur:J,open:!!m.querySelector('.mpsh.on')||G.mpGo!=null,ea:RMO&&J===2?9:null,go:G.mpGo!=null?T-G.mpGo:null});}catch(e){console.error(e);if(typeof errLog!=='undefined')errLog.e=e;}}if(!RMO)requestAnimationFrame(fr);};fr();if(RMO)setTimeout(fr,200);if(typeof scpMap==='function')scpMap(m,id,J);if(typeof npMap==='function')npMap(m,id,J);}
/* Start jar on a map with a gag of its own (go.dur seconds, the Auditor stamps you): the sheet closes, it plays, then the jar starts. Only once the player stands at the boss stop */
function mpGo(f){const m=ui.querySelector('.mapm')||ui.querySelector('.msg'),cv=ui.querySelector('.mpc'),id=RUN&&RG.boss(RUN),M=cv&&mpM(id);if(!M||!M.go||RMO||RUN.jar<2||MPEN[id]==null)return f();if(G.mpGo!=null)return;const sh=ui.querySelector('.mpsh');if(sh)sh.classList.remove('on');const gb=ui.querySelector('.mpgo');if(gb)gb.style.visibility='hidden';m.style.pointerEvents='none';G.mpGo=performance.now()/1000;setTimeout(()=>{G.mpGo=null;m.style.pointerEvents='';if(cv.isConnected)f();},M.go.dur*1000);}
/* gets the next map ready while the shop is open, a few ms at a time (v1.188): a boss's own scene has to run a while before its first frame, a tenth of a second or more that would otherwise hold the map up as it opens */
/* v1.216: R a saved run, on the main menu: the map Continue opens */
function mpWarm(R){const mn=!!R;R=R||RUN;if(!R)return;const id=RG.boss(R),w=G.mpW=(G.mpW||0)+1,on=()=>mn?pwMn():RUN&&RUN.at==='shop'&&RG.boss(RUN)===id;let k=0;const go=()=>{if(w!==G.mpW||!on()||MPC['mk|'+id])return;try{const M=mpM(id),q=M&&M.pre;if(k===0){k=1;mpBg(id);}else if(q&&k<=q.length){if(q[k-1](mn&&SPL.on?24:6))k++;}else{mpSP(id,0,16,18);return;}}catch(e){console.error(e);return;}setTimeout(go,mn&&SPL.on?0:40);};setTimeout(go,mn&&SPL.on?0:500);}
