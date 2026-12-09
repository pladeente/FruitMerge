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
const MPK=[[55,30],[52,33],[42,40],[26,46],[24,52],[36,57],[56,59],[61,64],[63,71],[66,80],[68,88],[62,96],[46,101],[33,104],[30,110],[27,118],[25,130],[30,141],[40,146],[48,147],[56,147]],MST=[3,10,19];let MPP=null,MPI=[],MD=null;
function mpPath(){if(MPP)return;MPP=[];for(let s=0;s<MPK.length-1;s++){const p0=MPK[Math.max(0,s-1)],p1=MPK[s],p2=MPK[s+1],p3=MPK[Math.min(MPK.length-1,s+2)];if(MST.includes(s))MPI.push(MPP.length);
  const n=Math.max(4,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])*2));for(let i=0;i<n;i++){const t=i/n,t2=t*t,t3=t2*t,f=(a,b,c,d)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);MPP.push([f(p0[0],p1[0],p2[0],p3[0]),f(p0[1],p1[1],p2[1],p3[1])]);}}
 MD=new Float32Array(MW*MH).fill(99);for(const[px,py]of MPP)for(let y=Math.floor(py-5);y<=py+5;y++)for(let x=Math.floor(px-5);x<=px+5;x++){if(x<0||y<0||x>=MW||y>=MH)continue;const d=Math.hypot(x+.5-px,y+.5-py),k=y*MW+x;if(d<MD[k])MD[k]=d;}}
const mpd=(x,y)=>x<0||y<0||x>=MW||y>=MH?99:MD[y*MW+x];
/* ---- the palette: from the boss's arena ---- */
function mpPal(id){const A=(typeof ARENA!=='undefined'&&ARENA['B_'+id])||{sky:['#1c1230','#5a3a6a'],sk:['#3e2c50','#24182e'],sun:['#ffd6a5',.3,.4,10],sc:'hills'},k0=A.sk[0],k1=A.sk[1],s1=A.sky[1],gr=mmx(k0,s1,.45);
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
/* the cherry who walks the path, 12 x 17, feet at the bottom middle. f: 0 stand, 1 and 2 the two steps */
function mpCh(f,bl){const k='c|'+f+bl;return MPC[k]||(MPC[k]=(()=>{const b=[];
 b.push({g:['.a..','..a.','..a.','...a','...a'],L:{a:['l','g','G']},x:5,y:0,ol:1});b.push({g:['.aaa.','aaaaa','..aaa'],L:{a:['l','g','G']},x:7,y:0,ol:1});
 b.push({g:pkO(10,10,'a'),L:{a:['p','r','R']},x:1,y:4,d2:1,ol:1});b.push({g:['aa','a.'],L:{a:'w'},x:3,y:6,no:1});
 const fy=f?(f===1?[14,15]:[15,14]):[15,15];b.push({g:['aa'],L:{a:'N'},x:3,y:fy[0],ol:1});b.push({g:['aa'],L:{a:'N'},x:7,y:fy[1],ol:1});
 if(!bl)for(const x of[4,7])b.push({g:['w','k'],L:{w:'w',k:'k'},x,y:8,no:1});else for(const x of[4,7])b.push({g:['k'],L:{k:'k'},x,y:9,no:1});
 b.push({g:['kk'],L:{k:'R'},x:5,y:11,no:1});return pkRen(b,12,17);})());}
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
/* clouds and weather from the arena, the same on every map */
function mpFx(b,t,P){const cl=P.cl,tq=Math.floor(t*6)/6;for(let i=0;i<3;i++){const sp=1.2+i*.5,x=Math.round(((tq*sp+i*41)%(MW+30))-24),y=3+i*5;b.push({k:'cl'+i,x,y,w:17,h:6,fn:p=>p.push({g:i===1?['....aaaa......','..aaaaaaaaa...','aaaaaaaaaaaaaa','.bbbbbbbbbbbb.']:['...aaaaa.......','.aaaaaaaaaaa...','aaaaaaaaaaaaaaa','..bbbbbbbbbbb..'],L:{a:cl[0],b:cl[1]||cl[0]},x:1,y:1,no:1})});}
 const f=mFr(t);if(P.st)for(let i=0;i<5;i++)if((f+i*9)%30<4){const x=Math.floor(mh(i,3)*94),y=Math.floor(mh(i,4)*15);b.push({k:'tw',x,y,w:3,h:3,fn:p=>p.push({g:['.a.','aaa','.a.'],L:{a:'#fff6d8'},x:0,y:0,no:1})});}
 const wx=P.wx;if(!wx||!P.wxOn)return;const wc=P.wc,dn=wx==='drip'||wx==='rain',fl=wx==='leaves'||wx==='petals';for(let i=0;i<10;i++){const sp=dn?40:wx==='snow'||wx==='ash'?7:10,u=(tq*sp/150+mh(i,8))%1,x=Math.round((mh(i,9)*MW+(fl?Math.sin(tq*1.3+i)*4:0)+MW)%MW),y=Math.round(20+u*136),c=wc[i%wc.length],o=Math.floor(tq*4+i)%2;
  b.push({k:'wx'+wx+c+o,x,y,w:3,h:3,fn:p=>p.push({g:dn?['a','a']:fl?(o?['aa']:['a','a']):['a'],L:{a:c},x:1,y:0,no:1})});}}
/* draw: the still world, the moving sprites, the signs, the cherry, the pointer */
function mpBg(id){const k='bg|'+id;if(!MPC[k]){mpPath();const P=mpPal(id),b=[];try{mpWorld(b,P);if(!MAPS[id])mDress(b,P);(MAPS[id]||mLair0).bg(b,P);}catch(e){console.error(e);if(typeof errLog!=='undefined')errLog.e=e;}MPC[k]=pkRen(b,MW,MH);MPC['pal|'+id]=P;}return MPC[k];}
function mpDraw(c,s,st){const id=st.id,M=MAPS[id]||mLair0,bg=mpBg(id),P=MPC['pal|'+id],t=st.t;c.imageSmoothingEnabled=false;c.clearRect(0,0,c.canvas.width,c.canvas.height);c.drawImage(bg,0,0,MW*s,MH*s);
 const sp=[];try{mpFx(sp,t,P);M.fx(sp,t,P);}catch(e){console.error(e);}for(const o of sp){const cv=mS(id+'|'+o.k,o.w,o.h,o.fn);c.drawImage(cv,o.x*s,o.y*s,o.w*s,o.h*s);}
 for(let j=0;j<3;j++){if(j===2&&!M.bn)continue;const[x,y]=j===2?M.bn:MPP[MPI[j]],sg=mpSign(st.sg[j]),X=j===2?x:Math.round(x)+3,Y=Math.round(y)+2-sg.h;c.drawImage(sg.cv,X*s,Y*s,sg.w*s,sg.h*s);}
 const[px,py]=MPP[st.idx],fr=mFr(t),bob=st.walk?(fr>>1)%2:0,ch=mpCh(st.walk?1+(fr>>1)%2:0,!st.walk&&fr%48<2?1:0);c.drawImage(ch,(Math.round(px)-6)*s,(Math.round(py)-16-bob)*s,12*s,17*s);
 if(!st.walk&&!st.open){const[ax,ay]=MPP[MPI[st.cur]],d=(fr>>2)%2;c.drawImage(mpArr(),(Math.round(ax)-4)*s,(Math.round(ay)-27-d)*s,9*s,8*s);}}
/* the hub's map: on arrival the cherry walks to the stop that is up next (in from the top on a new depth); a tap on a sign opens its sheet (rgAct 'rmst') */
function mpMount(m){const cv=m.querySelector('.mpc');if(!cv||!RUN)return;mpPath();const id=RG.boss(RUN),key=RUN.depth+'.'+RUN.jar,last=G.mpK;G.mpK=key;
 for(const k in MPC)if(k.includes('|')&&!k.startsWith(id+'|')&&!k.startsWith('s|')&&!k.startsWith('c|')&&k!=='bg|'+id&&k!=='pal|'+id)delete MPC[k];
 const box=m.querySelector('.mpv'),dpr=Math.min(3,window.devicePixelRatio||1),tz=parseFloat(getComputedStyle(m).zoom)||1,aw=Math.min(ui.clientWidth*.96,520)/tz-6,ah=ui.clientHeight*.96/tz-6,s=Math.max(1,Math.min(Math.floor(aw*dpr/MW),Math.floor(ah*dpr/MH)));cv.width=MW*s;cv.height=MH*s;const W=MW*s/dpr+'px',H=MH*s/dpr+'px';cv.style.width=W;cv.style.height=H;box.style.width=W;box.style.height=H;
 const M=MAPS[id]||mLair0;m.querySelectorAll('.mps').forEach(e=>{const j=+e.dataset.j,bn=j===2&&M.bn,[x,y]=bn?M.bn:MPP[MPI[j]],x0=bn?x-2:x-8,y0=y-(bn?32:24),w=bn?26:30,h=bn?36:28;Object.assign(e.style,{left:x0/MW*100+'%',top:y0/MH*100+'%',width:w/MW*100+'%',height:h/MH*100+'%'});});
 const sg=[0,1,2].map(j=>{const c=RG.jarCfg(RUN,j),dn=j<RUN.jar?1:'';return j===2?'b:'+id+':'+dn:c.boss?'m:'+c.boss+':'+dn:'j:'+(j+1)+':'+dn;}),J=Math.min(RUN.jar,2);
 const[ld]=last?last.split('.').map(Number):[0],from=last===key||RMO?J:!last||ld!==RUN.depth?-1:Math.max(0,J-1),a0=from<0?0:MPI[from],a1=MPI[J],dW=from===J?0:Math.min(2.6,.5+(a1-a0)/45);
 const c=cv.getContext('2d'),t0=performance.now()/1000;let lf=-1;
 const fr=()=>{if(!cv.isConnected)return;const T=performance.now()/1000,t=T-t0,F=Math.floor(T*12);if(F!==lf){lf=F;let idx=a1,walk=0;if(dW&&t<dW+.3){const u=Math.max(0,Math.min(1,(t-.3)/dW)),e=u*u*(3-2*u);idx=Math.round(a0+(a1-a0)*e);walk=u>0&&u<1;}
  try{mpDraw(c,s,{id,t:T,idx,walk,sg,cur:J,open:!!m.querySelector('.mpsh.on')});}catch(e){console.error(e);if(typeof errLog!=='undefined')errLog.e=e;}}if(!RMO)requestAnimationFrame(fr);};fr();if(RMO)setTimeout(fr,200);}
